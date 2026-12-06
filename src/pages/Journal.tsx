import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { articleBySlug, articles, journalCategories, type JournalCategory } from "../data/journal";
import { bySlug } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { Breadcrumb, Icon, Img, Reveal } from "../components/ui";
import NotFound from "./NotFound";

export default function Journal() {
  const [cat, setCat] = useState<"All" | JournalCategory>("All");
  const featured = articles[0];
  const list = articles.filter((a) => cat === "All" || a.category === cat);
  return (
    <>
      <section className="page-head">
        <div className="container">
          <Breadcrumb trail={[{ label: "Home", to: "/" }, { label: "Journal" }]} />
          <h1 className="fade-up">The Bloom Journal</h1>
          <p className="lead fade-up" style={{ animationDelay: "120ms" }}>
            Notes on scent, flowers and slow living.
          </p>
          <Link to={`/journal/${featured.slug}`} className="featured-article fade-up" style={{ animationDelay: "220ms" }}>
            <Img photo={featured.photo} tile={featured.tile} ratio="5 / 3" />
            <div>
              <span className="eyebrow">Featured · {featured.readTime}</span>
              <h2>{featured.title}</h2>
              <p>{featured.teaser}</p>
              <span className="btn">Read article</span>
            </div>
          </Link>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="chips mb-l" role="radiogroup" aria-label="Category">
            {journalCategories.map((c) => (
              <button key={c} role="radio" aria-checked={cat === c} className={`chip ${cat === c ? "is-active" : ""}`} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="grid-3 journal-grid" key={cat}>
            {list.map((a, i) => (
              <div className="pop-in" style={{ animationDelay: `${i * 70}ms` }} key={a.slug}>
                <Link to={`/journal/${a.slug}`} className="article-card">
                  <Img photo={a.photo} tile={a.tile} ratio="16 / 10" />
                  <span className="pc-meta">
                    {a.category} · {a.readTime}
                  </span>
                  <h3>{a.title}</h3>
                  <p>{a.teaser}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const picks: Record<string, string[]> = {
  "choosing-a-signature-scent": ["the-discovery-set", "blush-petal"],
  "how-to-layer-fragrance": ["rose-milk-body-mist", "midnight-bloom"],
  "the-flowers-behind-peony-haze": ["peony-haze", "peony-haze-candle"],
  "scent-and-memory": ["blush-petal", "soft-amber"],
  "caring-for-your-perfume": ["wild-iris", "the-gift-edit"],
  "refill-reuse-repeat": ["blush-petal", "golden-pear"],
};

export function Article() {
  const { slug = "" } = useParams();
  const a = articleBySlug(slug);
  if (!a) return <NotFound />;
  const next = articles[(articles.indexOf(a) + 1) % articles.length];
  return (
    <>
      <article className="article">
        <div className="container narrow">
          <Breadcrumb trail={[{ label: "Home", to: "/" }, { label: "Journal", to: "/journal" }, { label: a.title }]} />
          <span className="eyebrow fade-up">
            {a.category} · {a.readTime} · {a.date}
          </span>
          <h1 className="fade-up" style={{ animationDelay: "100ms" }}>
            {a.title}
          </h1>
          <p className="lead fade-up" style={{ animationDelay: "180ms" }}>
            {a.teaser}
          </p>
        </div>
        <div className="container article-hero fade-up" style={{ animationDelay: "260ms" }}>
          <Img photo={a.photo} tile={a.tile} ratio="21 / 9" />
        </div>
        <div className="container narrow article-body">
          {a.body.map((b, i) => (
            <Reveal key={i}>
              {b.heading && <h2>{b.heading}</h2>}
              <p className={i === 0 ? "dropcap" : ""}>{b.text}</p>
            </Reveal>
          ))}
        </div>
      </article>
      <section className="band band-peach">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Shop the story</h2>
          </Reveal>
          <div className="grid-2 narrow-grid">
            {(picks[a.slug] ?? []).map((s) => {
              const p = bySlug(s);
              return p ? <ProductCard key={s} product={p} /> : null;
            })}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container narrow center">
          <span className="eyebrow next-label">Next in the journal</span>
          <Link to={`/journal/${next.slug}`} className="next-article">
            {next.title} <Icon name="arrow" size={26} />
          </Link>
        </div>
      </section>
    </>
  );
}
