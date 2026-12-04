import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import BookPurchasePanel from "../components/BookPurchasePanel";
import { getBundleById, getBundleForSale } from "../data/bundles";

export default function BundleDetail() {
  const { id } = useParams();

  const bundle = useMemo(
    () => getBundleForSale(getBundleById(id)),
    [id]
  );

  if (!bundle) {
    return (
      <div style={{ padding: 24 }}>
        <h2>Pachetul nu există.</h2>
        <Link to="/carti">← Înapoi la cărți</Link>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: 60 }}>
      <style>{`
        .bundle-page {
          max-width: 980px;
          margin: 0 auto;
        }

        .bundle-hero {
          display: grid;
          grid-template-columns: minmax(240px, 360px) 1fr;
          gap: 34px;
          align-items: start;
          margin-top: 24px;
        }

        .bundle-cover {
          width: 100%;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid #eee;
          box-shadow: 0 8px 22px rgba(0,0,0,.08);
          background: #fafafa;
        }

        .bundle-cover img {
          width: 100%;
          display: block;
        }

        .bundle-includes {
          display: grid;
          gap: 12px;
          margin-top: 14px;
        }

        .bundle-book {
          display: grid;
          grid-template-columns: 54px 1fr;
          gap: 12px;
          align-items: center;
          padding: 10px;
          border: 1px solid #ece7df;
          border-radius: 12px;
          text-decoration: none;
          color: inherit;
          background: #fff;
        }

        .bundle-book:hover {
          border-color: #2a9d8f;
        }

        .bundle-book img {
          width: 54px;
          height: 76px;
          object-fit: cover;
          border-radius: 5px;
        }

        @media (max-width: 720px) {
          .bundle-hero {
            grid-template-columns: 1fr;
          }

          .bundle-cover {
            max-width: 340px;
            margin: 0 auto;
          }
        }
      `}</style>

      <div className="bundle-page">
        <p style={{ margin: "20px 0 0" }}>
          <Link
            to="/carti"
            style={{
              display: "inline-flex",
              padding: "8px 12px",
              borderRadius: 999,
              border: "1px solid var(--accent)",
              color: "var(--secondary)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            ← Înapoi la toate cărțile
          </Link>
        </p>

        <div className="bundle-hero">
          <div className="bundle-cover">
            <img src={bundle.coverUrl} alt={bundle.title} />
          </div>

          <div>
            <div
              style={{
                display: "inline-block",
                padding: "5px 10px",
                borderRadius: 999,
                background: "#f8e8e8",
                color: "#a23b3b",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: ".04em",
                textTransform: "uppercase",
              }}
            >
              Colecție promoțională
            </div>

            <h1 style={{ margin: "12px 0 6px" }}>{bundle.title}</h1>

            <p style={{ margin: 0, color: "#666", fontStyle: "italic" }}>
              {bundle.subtitle}
            </p>

            <div style={{ marginTop: 18, lineHeight: 1.75 }}>
              {bundle.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <section
              style={{
                marginTop: 22,
                padding: 16,
                border: "1px solid #ece7df",
                borderRadius: 16,
                background: "#fffef9",
              }}
            >
              <h2 style={{ margin: 0, fontSize: 20 }}>
                Include în prezent {bundle.includedBooks.length} cărți
              </h2>

              <div className="bundle-includes">
                {bundle.includedBooks.map((book) => (
                  <Link
                    className="bundle-book"
                    key={book.id}
                    to={`/carti/${book.slug || book.id}`}
                  >
                    <img src={book.coverUrl} alt="" />
                    <div>
                      <strong>{book.title}</strong>
                      <div style={{ marginTop: 3, color: "#666", fontSize: 14 }}>
                        {book.subtitle}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <BookPurchasePanel
  book={bundle}
  formats={["PDF", "EPUB", "PAPERBACK"]}
  afterPaymentText="Pentru PDF și EPUB primești linkurile de descărcare pe email, valabile 48 de ore. Pentru cartea tipărită, taxa de curier se adaugă la checkout."
/>
          </div>
        </div>
      </div>
    </div>
  );
}