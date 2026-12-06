import { useEffect, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { bySlug, FREE_SHIPPING_FROM, inr, products } from "../data/products";
import { photos } from "../lib/photos";
import { ProductCard } from "../components/ProductCard";
import { Reviews } from "../components/Reviews";
import { Accordion, Breadcrumb, FlowerIcon, Icon, Img, Reveal, Stars } from "../components/ui";
import { useStore } from "../store/store";
import NotFound from "./NotFound";

const views = ["#ebc4c9", "#f5d9d6", "#f7e3d8", "#e8d5de"];

export default function Product() {
  const { slug = "" } = useParams();
  const product = bySlug(slug);
  const { add, wishlist, toggleWish, reviews } = useStore();
  const [size, setSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setSize(product && product.sizes.length > 1 ? 1 : 0);
    setQty(1);
    setView(0);
  }, [slug, product]);

  if (!product) return <NotFound />;
  const s = product.sizes[size] ?? product.sizes[0];
  const mine = reviews.filter((r) => r.slug === product.slug);
  const avg = mine.length ? mine.reduce((n, r) => n + r.rating, 0) / mine.length : 0;
  const saved = wishlist.includes(product.slug);
  const related = products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.family === product.family) - Number(a.family === product.family) || Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);
  const lifestyle = [photos.rose, photos.blossoms, photos.jasmine][products.indexOf(product) % 3];

  return (
    <>
      <section className="pdp">
        <div className="container">
          <Breadcrumb trail={[{ label: "Home", to: "/" }, { label: "Shop", to: "/shop" }, { label: product.name }]} />
          <div className="pdp-grid">
            <div className="gallery">
              <div
                className={`gallery-main ${zoom ? "is-zoom" : ""}`}
                style={{ background: view < 3 ? views[(views.indexOf(product.tile) + view) % 4] : "#f5d9d6", "--zx": `${zoom?.x ?? 50}%`, "--zy": `${zoom?.y ?? 50}%` } as CSSProperties}
                onPointerMove={(e) => {
                  if (view === 3) return;
                  const r = e.currentTarget.getBoundingClientRect();
                  setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
                }}
                onPointerLeave={() => setZoom(null)}
              >
                {product.badge && <span className="pc-badge">{product.badge}</span>}
                {view === 3 ? (
                  <Img photo={lifestyle} tile="#f5d9d6" className="gallery-photo" />
                ) : (
                  <img key={view} src={product.image} alt={product.name} className={`gallery-img v${view}`} />
                )}
                {view < 3 && <span className="zoom-hint">Hover to zoom</span>}
              </div>
              <div className="thumbs">
                {[0, 1, 2, 3].map((i) => (
                  <button
                    key={i}
                    className={view === i ? "is-active" : ""}
                    style={{ background: i < 3 ? views[(views.indexOf(product.tile) + i) % 4] : "#f5d9d6" }}
                    onClick={() => setView(i)}
                    aria-label={`View ${i + 1}`}
                  >
                    {i === 3 ? <Img photo={lifestyle} tile="#f5d9d6" /> : <img src={product.image} alt="" className={`v${i}`} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-info">
              <span className="eyebrow">
                {product.category} · {product.family}
              </span>
              <h1>{product.name}</h1>
              <a href="#reviews" className="pdp-rating">
                <Stars value={avg} />
                <span>{mine.length ? `${mine.length} review${mine.length > 1 ? "s" : ""}` : "No reviews yet — write the first"}</span>
              </a>
              <div className="pdp-price">
                {inr(s.price)}
                <small>Taxes included</small>
              </div>
              <p className="pdp-short">{product.short}</p>

              {product.sizes.length > 1 && (
                <div className="pdp-field">
                  <span className="label">Size</span>
                  <div className="size-chips" role="radiogroup" aria-label="Size">
                    {product.sizes.map((z, i) => (
                      <button key={z.label} role="radio" aria-checked={size === i} className={size === i ? "is-active" : ""} onClick={() => setSize(i)}>
                        {z.label}
                        <small>{inr(z.price)}</small>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="buy-row">
                <div className="qty qty-lg">
                  <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>
                    <Icon name="minus" size={14} />
                  </button>
                  <output>{qty}</output>
                  <button aria-label="Increase quantity" onClick={() => setQty(Math.min(10, qty + 1))}>
                    <Icon name="plus" size={14} />
                  </button>
                </div>
                <button className="btn btn-lg grow" onClick={() => add(product.slug, s.label, qty)}>
                  Add to bag · {inr(s.price * qty)}
                </button>
                <button className={`btn btn-lg btn-save ${saved ? "is-saved" : ""}`} onClick={() => toggleWish(product.slug)} aria-pressed={saved}>
                  <Icon name={saved ? "heart-fill" : "heart"} size={17} />
                  {saved ? "Saved" : "Save"}
                </button>
              </div>

              <Accordion
                items={[
                  { q: `Free shipping over ${inr(FREE_SHIPPING_FROM)}`, a: "Orders ship from our studio in 1–2 working days and arrive in 2–5 working days across India. Orders below ₹2,999 ship for ₹99." },
                  { q: "Refill available", a: "Every bottle is refillable. Order a refill pouch when you run low and save 25% compared with a new bottle." },
                  { q: "Returns within 14 days", a: "Unopened products can be returned within 14 days of delivery for a full refund. Opened? Talk to us — we'll always try to help." },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="band band-peach">
        <div className="container">
          <Reveal className="section-head center">
            <h2>The scent story</h2>
            <p>How {product.name} unfolds on your skin</p>
          </Reveal>
          <div className="notes-grid">
            {[
              { t: "Top notes", v: product.notes.top, sub: "The first impression · 15 minutes" },
              { t: "Heart notes", v: product.notes.heart, sub: "The soul of the scent · 3–4 hours" },
              { t: "Base notes", v: product.notes.base, sub: "What stays with you · all day" },
            ].map((n, i) => (
              <Reveal className="note-card" key={n.t} delay={i * 110}>
                <span className={`promise-icon t${i}`}>
                  <FlowerIcon />
                </span>
                <h3>{n.t}</h3>
                <p className="note-v">{n.v}</p>
                <small>{n.sub}</small>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <Reveal className="section-head center">
            <h2>Details</h2>
          </Reveal>
          <Accordion
            defaultOpen={0}
            items={[
              { q: "Description", a: product.description },
              { q: "Ingredients", a: product.ingredients },
              { q: "How to wear", a: product.howToWear },
              { q: "Shipping and returns", a: `Free shipping on orders over ${inr(FREE_SHIPPING_FROM)}, otherwise ₹99. Dispatched within 1–2 working days. Unopened items can be returned within 14 days.` },
            ]}
          />
        </div>
      </section>

      <Reviews slug={product.slug} title="Customer reviews" />

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <h2>You may also like</h2>
          </Reveal>
          <div className="grid-4">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="center mt-l">
            <Link to="/shop" className="btn btn-ghost">
              Explore the collection
            </Link>
          </div>
        </div>
      </section>

      <div className="sticky-buy">
        <span>
          <strong>{product.name}</strong>
          <small>
            {s.label} · {inr(s.price)}
          </small>
        </span>
        <button className="btn" onClick={() => add(product.slug, s.label, qty)}>
          Add to bag
        </button>
      </div>
    </>
  );
}
