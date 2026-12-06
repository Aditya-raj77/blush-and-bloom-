import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { bySlug, categories, familyList, fromPrice, products, type Category, type Family } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { Botanical, Breadcrumb, Reveal } from "../components/ui";

const PAGE = 8;

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const family = (params.get("family") as Family | null) ?? "All";
  const category = (params.get("category") as Category | null) ?? "All";
  const [sort, setSort] = useState("featured");
  const [shown, setShown] = useState(PAGE);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === "All") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
    setShown(PAGE);
  };

  const list = useMemo(() => {
    const l = products.filter((p) => (family === "All" || p.family === family) && (category === "All" || p.category === category));
    if (sort === "low") l.sort((a, b) => fromPrice(a) - fromPrice(b));
    if (sort === "high") l.sort((a, b) => fromPrice(b) - fromPrice(a));
    if (sort === "az") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [family, category, sort]);

  const gift = bySlug("the-gift-edit")!;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Breadcrumb trail={[{ label: "Home", to: "/" }, { label: "Shop" }]} />
          <h1 className="fade-up">The collection</h1>
          <p className="lead fade-up" style={{ animationDelay: "120ms" }}>
            Fragrances for every mood, each blended in small batches.
          </p>
          <div className="toolbar fade-up" style={{ animationDelay: "220ms" }}>
            <div className="chips" role="radiogroup" aria-label="Scent family">
              {(["All", ...familyList] as const).map((f) => (
                <button key={f} role="radio" aria-checked={family === f} className={`chip ${family === f ? "is-active" : ""}`} onClick={() => set("family", f)}>
                  {f}
                </button>
              ))}
            </div>
            <label className="select">
              <span>Sort:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price, low to high</option>
                <option value="high">Price, high to low</option>
                <option value="az">Name, A–Z</option>
              </select>
            </label>
          </div>
          <div className="subchips">
            {(["All", ...categories] as const).map((c) => (
              <button key={c} className={category === c ? "is-active" : ""} onClick={() => set("category", c)}>
                {c === "All" ? "All products" : c}
              </button>
            ))}
            <span className="count">{list.length} products</span>
          </div>
        </div>
      </section>

      <section className="section-tight shop-list">
        <div className="container">
          {list.length ? (
            <div className="grid-4" key={family + category + sort}>
              {list.slice(0, shown).map((p, i) => (
                <div className="pop-in" style={{ animationDelay: `${(i % PAGE) * 60}ms` }} key={p.slug}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Botanical kind="sprig" />
              <h3>No scents here yet</h3>
              <button className="btn btn-ghost" onClick={() => setParams({})}>
                Clear filters
              </button>
            </div>
          )}
          {shown < list.length && (
            <div className="center mt-l">
              <button className="btn" onClick={() => setShown(shown + PAGE)}>
                Load more
              </button>
              <p className="fine">
                Showing {Math.min(shown, list.length)} of {list.length}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="band band-peach">
        <div className="container split">
          <Reveal className="gift-banner-art">
            <div className="gb-tile" style={{ background: gift.tile }}>
              <Botanical kind="peony" className="gb-bot" />
              <img src={gift.image} alt={gift.name} />
            </div>
          </Reveal>
          <Reveal className="gift-banner-copy" delay={120}>
            <span className="eyebrow">Gift sets</span>
            <h2>Give a scent they will remember</h2>
            <p>Beautifully boxed, ready to give — with a handwritten note and complimentary gift wrap.</p>
            <Link to="/shop?category=Gifts" className="btn" onClick={() => window.scrollTo(0, 0)}>
              Shop gifts
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
