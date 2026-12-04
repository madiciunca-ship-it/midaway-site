// /api/create-checkout-session.mjs
import Stripe from "stripe";
import { BOOKS } from "../src/data/books.js";
import { BUNDLES, getBundleForSale } from "../src/data/bundles.js";

const STRIPE_KEY = process.env.STRIPE_SECRET_KEY || "";
const SITE = process.env.SITE_URL || "https://midaway.ro";
const stripe = new Stripe(STRIPE_KEY);

// ─────────────────────────────────────────────────────────────────────────────
//  Config
// ─────────────────────────────────────────────────────────────────────────────
const COURIER_FEE_RON = Number(process.env.COURIER_FEE_RON ?? 30);
const COURIER_FEE_EUR = Number(process.env.COURIER_FEE_EUR ?? 10);

// Harta cărți + whitelist fișiere disponibile (ex: "carte-id:PDF")
const BOOK_MAP = new Map();
const ALLOWED_KEYS = new Set();
for (const b of BOOKS) {
  BOOK_MAP.set(b.id, b);
  if (b.files) {
    for (const k of Object.keys(b.files)) {
      const up = k.toUpperCase();
      if (b.availability?.[up]) ALLOWED_KEYS.add(`${b.id}:${up}`);
    }
  }
}const BUNDLE_MAP = new Map(
  BUNDLES.map((bundle) => [bundle.id, bundle])
);

// ─────────────────────────────────────────────────────────────────────────────
//  Helpers
// ─────────────────────────────────────────────────────────────────────────────
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (c) => (data += c));
    req.on("end", () => {
      try {
        resolve(JSON.parse(data || "{}"));
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

const isServiceItem = (it) =>
  String(it?.format || it?.fulfillment || "").toUpperCase() === "SERVICE" ||
  String(it?.id || "").startsWith("svc-");

const isPaperbackFmt = (fmt) => String(fmt || "").toUpperCase() === "PAPERBACK";
function splitBundleAmount(totalCents, books, format) {
  const weights = books.map((book) =>
    Math.max(1, Math.round(Number(book.prices?.[format] || 0) * 100))
  );

  const totalWeight = weights.reduce((sum, value) => sum + value, 0);
  let remaining = totalCents;

  return weights.map((weight, index) => {
    if (index === weights.length - 1) return remaining;

    const amount = Math.round((totalCents * weight) / totalWeight);
    remaining -= amount;
    return amount;
  });
}

// Acceptă ambele forme de meta din front-end și normalizează pt. Stripe metadata
function buildSessionMeta(rawMeta) {
  if (!rawMeta || typeof rawMeta !== "object") return {};
  // Noua formă: { type:"company", name, taxId, ... }
  if (rawMeta.type === "company") {
    const safe = (v) =>
      typeof v === "string" ? v.slice(0, 240) : v ? String(v).slice(0, 240) : "";
    return {
      invoice_requested: "yes",
      company_name: safe(rawMeta.name),
      company_cui: safe(rawMeta.taxId),
      company_regcom: safe(rawMeta.reg || ""),
      company_address: safe(rawMeta.address || ""),
      company_city: safe(rawMeta.city || ""),
      company_state: safe(rawMeta.state || ""),
      company_country: safe(rawMeta.country || "RO"),
    };
  }
  // Vechi: { wantCompanyInvoice, company:{ name, cui, regCom, ... } }
  const c = rawMeta.company || {};
  const safe = (v) =>
    typeof v === "string" ? v.slice(0, 240) : v ? String(v).slice(0, 240) : "";
  return {
    invoice_requested: rawMeta.wantCompanyInvoice ? "yes" : "no",
    company_name: safe(c.name),
    company_cui: safe(c.cui),
    company_regcom: safe(c.regCom),
    company_address: safe(c.address),
    company_city: safe(c.city),
    company_state: safe(c.county),
    company_country: safe(c.country || "RO"),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
//  Handler
// ─────────────────────────────────────────────────────────────────────────────
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ error: "Method Not Allowed" }));
  }

  try {
    if (!STRIPE_KEY) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
      return res.end(JSON.stringify({ error: "Missing STRIPE_SECRET_KEY" }));
    }

    const { items = [], customerMeta = null } = await readBody(req);
    const sessionMeta = buildSessionMeta(customerMeta);

    if (!Array.isArray(items) || items.length === 0) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json");
      return res.end(JSON.stringify({ error: "Empty cart" }));
    }

    // Curățăm coșul
    const cleaned = [];
    const rejected = [];

    for (const it of items) {
      const id = String(it.id || "");
      const fmt = String(it.format || "").toUpperCase();

      if (isServiceItem(it)) {
        cleaned.push({
          kind: "service",
          title: it.title || "Serviciu",
          unit_amount: Math.round(Number(it.price || 0) * 100),
          quantity: Math.max(1, Number(it.qty) || 1),
          currency: String(it.currency || "RON").toLowerCase(),
        });
        continue;
      }

      const rawBundle = BUNDLE_MAP.get(id);

      if (rawBundle) {
        const bundle = getBundleForSale(rawBundle);
        const quantity = Math.max(1, Number(it.qty) || 1);
        const includedBooks = bundle?.includedBooks || [];
      
        const supportedFormat = ["PDF", "EPUB", "PAPERBACK"].includes(fmt);
      
        if (
          !bundle ||
          !supportedFormat ||
          !bundle.availability?.[fmt] ||
          includedBooks.length === 0
        ) {
          rejected.push(`${id}:${fmt}`);
          continue;
        }
      
        // Pentru ebook-uri verificăm fișierul real al fiecărei cărți din pachet.
        if (fmt !== "PAPERBACK") {
          const missingFile = includedBooks.find(
            (bundleBook) => !ALLOWED_KEYS.has(`${bundleBook.id}:${fmt}`)
          );
      
          if (missingFile) {
            rejected.push(`${missingFile.id}:${fmt}`);
            continue;
          }
        }
      
        const totalCents = Math.round(Number(bundle.prices?.[fmt] || 0) * 100);
        const amounts = splitBundleAmount(totalCents, includedBooks, fmt);
      
        includedBooks.forEach((bundleBook, index) => {
          cleaned.push({
            kind: "book",
            book: bundleBook,
            format: fmt,
            unit_amount: amounts[index],
            quantity,
            currency: String(bundle.currency || "RON").toLowerCase(),
            fileKey: fmt === "PAPERBACK" ? null : `${bundleBook.id}:${fmt}`,
            bundleId: bundle.id,
            bundleTitle: bundle.title,
          });
        });
      
        continue;
      }

      const book = BOOK_MAP.get(id);
      if (!book) {
        rejected.push(`${id}:${fmt}`);
        continue;
      }

      if (isPaperbackFmt(fmt)) {
        cleaned.push({
          kind: "book",
          book,
          format: fmt,
          unit_amount: Math.round(Number(it.price || 0) * 100),
          quantity: Math.max(1, Number(it.qty) || 1),
          currency: String(book.currency || "RON").toLowerCase(),
          fileKey: null,
        });
        continue;
      }

      const key = `${id}:${fmt}`;
      if (!ALLOWED_KEYS.has(key)) {
        rejected.push(key);
        continue;
      }

      cleaned.push({
        kind: "book",
        book,
        format: fmt,
        unit_amount: Math.round(Number(it.price || 0) * 100),
        quantity: Math.max(1, Number(it.qty) || 1),
        currency: String(book.currency || "RON").toLowerCase(),
        fileKey: key,
      });
    }

    if (cleaned.length === 0) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json");
      return res.end(
        JSON.stringify({
          error:
            "Momentan nu sunt disponibile fișiere pentru produsele selectate.",
          rejected,
        })
      );
    }

    // Monedă unică în tot coșul
    const currencies = [...new Set(cleaned.map((x) => x.currency.toUpperCase()))];
    if (currencies.length > 1) {
      res.statusCode = 409;
      res.setHeader("Content-Type", "application/json");
      return res.end(
        JSON.stringify({
          error: "Finalizează separat comenzile pentru RON (RO) și EUR (EN).",
          currencies,
        })
      );
    }
    const currency = currencies[0].toLowerCase();

    // Line items Stripe
    const line_items = cleaned.map((x) => {
      if (x.kind === "service") {
        return {
          price_data: {
            currency,
            unit_amount: x.unit_amount,
            product_data: {
              name: x.title,
              metadata: { type: "service" },
            },
          },
          quantity: x.quantity,
        };
      }
      return {
        price_data: {
          currency,
          unit_amount: x.unit_amount,
          product_data: {
            name: `${
              x.bundleTitle ? `${x.bundleTitle} · ${x.book.title}` : x.book.title
            } — ${x.format}`,
            metadata: {
              type: "book",
              id: x.book.id,
              format: x.format,
              ...(x.fileKey ? { fileKey: x.fileKey } : {}),
            },
          },
        },
        quantity: x.quantity,
      };
    });

    // Taxă curier dacă există paperback
    const hasPaperback = cleaned.some(
      (x) => x.kind === "book" && x.format === "PAPERBACK"
    );
    if (hasPaperback) {
      const fee =
        currency === "ron"
          ? Math.round(COURIER_FEE_RON * 100)
          : Math.round(COURIER_FEE_EUR * 100);
      line_items.push({
        price_data: {
          currency,
          unit_amount: fee,
          product_data: {
            name: "Taxă curier",
            metadata: { type: "courier_fee" },
          },
        },
        quantity: 1,
      });
    }

    // URL-uri corecte (BrowserRouter, fără #)
    const success_url = `${SITE}/thanks?session_id={CHECKOUT_SESSION_ID}`;
    const cancel_url = `${SITE}/carti`;
    console.log("CHK urls:", { SITE, success_url, cancel_url });

    
    const checkoutLocale =
  cleaned.some((x) => String(x?.book?.lang || "").toUpperCase() === "EN")
    ? "en"
    : "auto";
      // Sesiune Stripe
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      metadata: sessionMeta,
      success_url,
      cancel_url,
      locale: checkoutLocale,
      customer_creation: "always",
      billing_address_collection: "required",
      phone_number_collection: {           // ← ADĂUGAT
        enabled: true
      },
    
      allow_promotion_codes: true,
      shipping_address_collection: hasPaperback
        ? {
            allowed_countries: [
              "RO", "DE", "FR", "IT", "ES", "NL", "GB", "AT", "BE", "IE",
            ],
          }
        : undefined,
    });

    console.log("✅ create-checkout-session OK:", session.id);
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ id: session.id, url: session.url }));
  } catch (err) {
    console.error("create-checkout-session error:", err);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        error:
          err?.message ||
          "A apărut o eroare la inițierea plății (server-side).",
      })
    );
  }
}
