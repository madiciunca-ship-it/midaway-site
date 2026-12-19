import { BOOKS } from "./books.js";

export const BUNDLE_FORMATS = ["PDF", "EPUB", "PAPERBACK"];

export const BUNDLES = [
  {
    id: "pachet-india-ro",
    slug: "pachet-india-ro",
    lang: "RO",
    currency: "RON",
    addedAt: "2026-12-04T00:00:00Z",
    isBundle: true,
    isNew: true,

    title: "Pachet India",
    seoTitle: "Pachet India | Mida Malena",
    seoDescription:
      "Pachet promoțional cu povești din India de Mida Malena, disponibil în PDF, EPUB sau ediție fizică.",
    subtitle: "Povești din India, la un loc.",
    author: "Mida Malena",
    publisher: "Editura Midaway",
    year: 2026,
    genre: "Pachet promoțional",
    location: "India",
    tags: ["India", "pachet promoțional", "Mida Malena"],

    // Schimbi acest drum după ce urci coperta făcută în Canva.
    coverUrl: "/assets/books/pachet-india-cover.png",

    description: [
      "Un pachet promoțional care reunește poveștile mele din India, de la întâlniri improbabile și drumuri care se schimbă din mers până la camere verificate personal și încercarea de a înțelege după ce criterii poate fi considerată bună o viață.",
      "În prezent, pachetul include titlurile de mai jos. Colecția va crește pe măsură ce apar noi cărți din India.",
    ],

    // AICI vei adăuga ulterior doar ID-ul noii cărți India.
    bookIds: [
      "maya-bro-si-hakuna-matata-ro",
      "maya-bedsheet-certification-ro",
      "maya-life-certification-ro",
    ],

    // Reducerea se aplică automat la toate cărțile care intră ulterior.
    discounts: {
      PDF: 0.25,
      EPUB: 0.25,
      PAPERBACK: 0.2,
    },
},

{
  id: "pachet-indonezia-ro",
  slug: "pachet-indonezia-ro",
  lang: "RO",
  currency: "RON",
  addedAt: "2026-12-03T23:59:00Z",
  isBundle: true,
  isNew: true,

  title: "Pachet Indonezia",
  seoTitle: "Pachet Indonezia | Mida Malena",
  seoDescription:
    "Pachet promoțional cu trei cărți de Mida Malena legate de Indonezia, disponibil în PDF, EPUB sau ediție fizică.",
  subtitle: "Povești din Indonezia, la un loc.",
  author: "Mida Malena",
  publisher: "Editura Midaway",
  year: 2026,
  genre: "Pachet promoțional",
  location: "Indonezia",
  tags: ["Indonezia", "Bali", "Java", "pachet promoțional", "Mida Malena"],

  // Urcăm ulterior coperta Canva cu acest nume.
  coverUrl: "/assets/books/pachet-indonezia-cover.png",

  description: [
    "Un pachet promoțional care adună trei cărți despre drumuri prin Indonezia, locuri care rămân cu tine și ce se poate schimba în tine atunci când pleci fără să știi prea bine ce cauți.",
    "În prezent, pachetul include titlurile de mai jos. Colecția va crește pe măsură ce apar noi cărți legate de Indonezia.",
  ],

  bookIds: [
    "indonezia-1-ro",
    "indonezia-2-ro",
    "iubeste-ma-dar-nu-ma-poseda-ro",
  ],

  discounts: {
    PDF: 0.25,
    EPUB: 0.25,
    PAPERBACK: 0.2,
  },
},

{
    id: "pachet-midaway-ro",
    slug: "pachet-midaway-ro",
    lang: "RO",
    currency: "RON",
    addedAt: "2026-12-05T00:00:00Z",
    isBundle: true,
    isNew: true,

    // Ascuns până la lansarea campaniei de Crăciun.
    hidden: false, 

    title: "Pachet MIDAWAY",
    seoTitle: "Pachet MIDAWAY | Mida Malena",
    seoDescription:
    "Pachetul complet MIDAWAY: cărțile românești de Mida Malena, disponibile în PDF, EPUB sau ediție fizică.",
    subtitle: "Toate poveștile MIDAWAY, la un loc.",
    author: "Mida Malena",
    publisher: "Editura Midaway",
    year: 2026,
    genre: "Pachet promoțional",
    location: "Asia",
    tags: ["Asia", "pachet promoțional", "colecție completă", "experiențe reale", "Mida Malena"],

    // O urcăm înainte de lansarea campaniei.
    coverUrl: "/assets/books/pachet-midaway-cover.png",

    description: [
        "Pachetul complet MIDAWAY reunește cărțile scrise de Mida Malena: drumuri prin Asia, locuri care rămân în memorie, oameni care schimbă direcția unei povești și întrebările care apar, uneori, abia după ce pleci.",
      "Include toate titlurile românești disponibile în prezent. Colecția va fi actualizată pe măsură ce apar noi cărți MIDAWAY.",
    ],

    bookIds: [
      "o-zi-ro",
      "vietnam-ro",
      "indonezia-1-ro",
      "indonezia-2-ro",
      "focuri-care-nu-ating-ro",
      "vietnam-2-ro",
      "thailanda-1-ro",
      "iubeste-ma-dar-nu-ma-poseda-ro",
      "maya-bro-si-hakuna-matata-ro",
      "maya-bedsheet-certification-ro",
      "maya-life-certification-ro",
    ],

    discounts: {
      PDF: 0.25,
      EPUB: 0.25,
      PAPERBACK: 0.2,
    },
  },
];

export function getBundleById(id) {
  const value = String(id || "");
  return BUNDLES.find((bundle) => bundle.id === value || bundle.slug === value) || null;
}

function roundToFive(value) {
  return Math.round(Number(value || 0) / 5) * 5;
}

export function getBundleForSale(bundle) {
  if (!bundle) return null;

  const includedBooks = bundle.bookIds
    .map((id) => BOOKS.find((book) => book.id === id))
    .filter(Boolean);

  const prices = {};
  const availability = {};

  BUNDLE_FORMATS.forEach((format) => {
    const total = includedBooks.reduce(
      (sum, book) => sum + Number(book.prices?.[format] || 0),
      0
    );

    const override = Number(bundle.priceOverrides?.[format]);

prices[format] =
  Number.isFinite(override) && override > 0
    ? override
    : roundToFive(total * (1 - Number(bundle.discounts?.[format] || 0)));
    availability[format] =
      includedBooks.length > 0 &&
      includedBooks.every((book) => book.availability?.[format] === true);
  });

  return {
    ...bundle,
    includedBooks,
    prices: {
      ...prices,
      AUDIOBOOK: 0,
    },
    availability: {
      ...availability,
      AUDIOBOOK: false,
    },
  };
}