import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { bySlug, categories, familyList, fromPrice, inr, products, type Category } from "../data/products";
import { articles } from "../data/journal";
import { photos } from "../lib/photos";
import { ProductCard } from "../components/ProductCard";
import { Reviews } from "../components/Reviews";
import { Botanical, Counter, FlowerIcon, Icon, Img, Reveal } from "../components/ui";
import { useStore } from "../store/store";

export const promises = [
  { title: "Real florals", text: "Responsibly sourced rose, jasmine and tuberose at the heart of every blend." },
  { title: "Small batch", text: "Blended and bottled by hand in our studio, a few hundred bottles at a time." },
  { title: "Skin-kind", text: "Vegan, cruelty-free and made without parabens or phthalates." },
  { title: "Refillable", text: "Heavy glass made to last. Refill any bottle and save 25%." },
];

export const stats = [
  { n: 100, suffix: "%", label: "Vegan & cruelty-free" },
  { n: 25, suffix: "%", label: "Saved on every refill" },
  { n: 12, suffix: "h+", label: "Of soft, lasting wear" },
];

const familyArt: Record<string, { slug: string; tile: string; line: string }> = {
  Floral: { slug: "peony-haze", tile: "#f5d9d6", line: "Peony, rose, jasmine" },
  Fruity: { slug: "golden-pear", tile: "#ebc4c9", line: "Pear, fig, lychee" },
  Woody: { slug: "wild-iris", tile: "#f7e3d8", line: "Cedar, iris, vetiver" },
  Amber: { slug: "soft-amber", tile: "#e8d5de", line: "Amber, vanilla, tonka" },
};

export default function Home() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [cat, setCat] = useState<Category>("Eau de Parfum");
  const { add } = useStore();
  const hero = bySlug("blush-petal")!;
  const collection = products.filter((p) => p.category === cat).slice(0, 3);
  const gifts = [bySlug("the-discovery-set")!, bySlug("the-gift-edit")!];
  const insta = [
    { photo: photos.rose, tile: "#f5d9d6" },
    { product: bySlug("midnight-bloom")! },
    { photo: photos.jasmine, tile: "#f7e3d8" },
    { product: bySlug("rose-milk")! },
    { photo: photos.silk, tile: "#e8d5de" },
    { product: bySlug("peony-haze-candle")! },
  ];

  return (
    <>
      {/* Hero */}
      <section
        className="hero"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
        }}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ "--tx": tilt.x, "--ty": tilt.y } as CSSProperties}
      >
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow fade-up" style={{ animationDelay: "100ms" }}>
              New season · Eau de parfum
            </span>
            <h1>
              {["A scent you’ll", "remember, softly", "spoken"].map((l, i) => (
                <span className="hl" key={l}>
                  <span style={{ animationDelay: `${250 + i * 140}ms` }}>{i === 2 ? <em>{l}</em> : l}</span>
                </span>
              ))}
            </h1>
            <p className="lead fade-up" style={{ animationDelay: "750ms" }}>
              Fragrances inspired by first light and garden petals, blended by hand in small batches.
            </p>
            <div className="hero-cta fade-up" style={{ animationDelay: "900ms" }}>
              <Link to="/shop" className="btn btn-lg">
                Shop the collection
              </Link>
              <Link to="/our-story" className="play-link">
                <span className="play">
                  <Icon name="play" size={13} />
                </span>
                Watch the story
              </Link>
            </div>
            <ul className="hero-trust fade-up" style={{ animationDelay: "1050ms" }}>
              <li>
                <Icon name="leaf" size={16} /> Vegan &amp; cruelty-free
              </li>
              <li>
                <Icon name="refill" size={16} /> Refillable glass
              </li>
              <li>
                <Icon name="truck" size={16} /> Free shipping over ₹2,999
              </li>
            </ul>
          </div>
          <div className="hero-art">
            <div className="hero-panel">
              <Img photo={photos.rose} tile="#f5d9d6" className="hero-photo" />
              <div className="hero-glow" />
            </div>
            <Botanical kind="peony" className="hero-bot b1" />
            <Botanical kind="sprig" className="hero-bot b2" />
            <img className="hero-bottle" src={hero.image} alt="Blush Petal eau de parfum" />
            <div className="hero-badge" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
                </defs>
                <text>
                  <textPath href="#circ">HAND BLENDED · SMALL BATCH · MADE IN INDIA ·</textPath>
                </text>
              </svg>
              <FlowerIcon />
            </div>
            <Link to={`/product/${hero.slug}`} className="hero-chip">
              <span className="chip-img" style={{ background: hero.tile }}>
                <img src={hero.image} alt="" />
              </span>
              <span>
                <strong>Blush Petal</strong>
                <small>Pear · Peony · White musk</small>
              </span>
              <b>{inr(fromPrice(hero))}</b>
            </Link>
          </div>
        </div>
      </section>

      {/* Values strip (in place of press logos) */}
      <div className="marquee" aria-label="Our promises">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} aria-hidden={k === 1}>
              {["Real florals", "Small batch", "Hand blended", "Refillable glass", "Vegan", "Cruelty-free", "Made in India"].map((t) => (
                <span key={t}>
                  {t} <FlowerIcon />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <section className="section about">
        <div className="container split">
          <Reveal className="about-art">
            <Img photo={photos.blossoms} tile="#ebc4c9" ratio="1 / 1" />
            <img className="about-bottle" src={bySlug("peony-haze")!.image} alt="" />
          </Reveal>
          <Reveal className="about-copy" delay={120}>
            <span className="eyebrow">About us</span>
            <h2>Perfume that feels like the first warm day of spring.</h2>
            <p>
              Blush &amp; Bloom began with one idea: perfume that feels like the first warm day of spring. Every bottle is blended by hand with
              responsibly sourced florals and a skin-soft musk.
            </p>
            <Link to="/our-story" className="btn">
              Read more
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Promises */}
      <section className="section-tight">
        <div className="container promise-grid">
          {promises.map((p, i) => (
            <Reveal className="promise" key={p.title} delay={i * 90}>
              <span className={`promise-icon t${i}`}>
                <FlowerIcon />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Bestsellers</h2>
            <p>Our most-loved scents</p>
          </Reveal>
          <div className="grid-4">
            {products
              .filter((p) => p.bestseller)
              .map((p, i) => (
                <Reveal key={p.slug} delay={i * 90}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
          </div>
          <div className="center mt-l">
            <Link to="/shop" className="btn btn-ghost">
              View all fragrances <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="band band-peach">
        <div className="container split">
          <Reveal className="why-art">
            <div className="why-tile">
              <Botanical kind="rose" className="why-bot" />
              <img src={bySlug("rose-milk")!.image} alt="" />
            </div>
          </Reveal>
          <Reveal className="why-copy" delay={120}>
            <span className="eyebrow">Why choose us</span>
            <h2>Crafted with care, worn with joy</h2>
            <p>Small batches, honest ingredients and bottles made to be refilled.</p>
            <div className="stats">
              {stats.map((s, i) => (
                <div className="stat" key={s.label}>
                  <span className={`stat-ring t${i}`}>
                    <Counter to={s.n} suffix={s.suffix} />
                  </span>
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Scent families */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Shop by scent family</h2>
            <p>Find the mood that feels like you</p>
          </Reveal>
          <div className="family-grid">
            {familyList.map((f, i) => {
              const a = familyArt[f];
              return (
                <Reveal key={f} delay={i * 90}>
                  <Link to={`/shop?family=${f}`} className="family">
                    <span className="family-circle" style={{ background: a.tile }}>
                      <img src={bySlug(a.slug)!.image} alt="" />
                    </span>
                    <strong>{f}</strong>
                    <small>{a.line}</small>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured ingredient */}
      <section className="band band-rose">
        <div className="container split reverse">
          <Reveal className="ingredient-copy">
            <span className="eyebrow">Featured ingredient</span>
            <h2>Peony</h2>
            <p>
              The flower that refuses to give up its oil. We rebuilt its fresh, rosy scent over eleven versions, pairing it with dewy lychee and
              cashmere musk. It sits at the heart of Peony Haze and our signature, Blush Petal.
            </p>
            <div className="ingredient-facts">
              <div>
                <small>Scent</small>Fresh, rosy, dewy
              </div>
              <div>
                <small>Found in</small>Peony Haze · Blush Petal
              </div>
            </div>
            <Link to="/journal/the-flowers-behind-peony-haze" className="btn">
              Discover the note
            </Link>
          </Reveal>
          <Reveal className="ingredient-art" delay={120}>
            <div className="ingredient-tile">
              <Botanical kind="peony" className="ing-bot" />
              <img src={bySlug("peony-haze")!.image} alt="Peony Haze eau de parfum" />
              <span className="ing-label">Paeonia lactiflora</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our collection */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Our collection</h2>
            <p>Perfume, mists, candles and gifts</p>
          </Reveal>
          <div className="collection">
            <div className="collection-tabs" role="tablist" aria-label="Collection">
              {categories.map((c) => (
                <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "is-active" : ""} onClick={() => setCat(c)}>
                  {c}
                  <small>{products.filter((p) => p.category === c).length}</small>
                </button>
              ))}
              <Link to={`/shop?category=${cat}`} className="link">
                Shop all {cat.toLowerCase()} <Icon name="arrow" size={14} />
              </Link>
            </div>
            <div className="grid-3" key={cat}>
              {collection.map((p, i) => (
                <div className="pop-in" style={{ animationDelay: `${i * 80}ms` }} key={p.slug}>
                  <ProductCard product={p} compact />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gift sets */}
      <section className="band band-peach">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Gift sets</h2>
            <p>Beautifully boxed, ready to give</p>
          </Reveal>
          <div className="gift-grid">
            {gifts.map((g, i) => (
              <Reveal className="gift-card" key={g.slug} delay={i * 120}>
                <Link to={`/product/${g.slug}`} className="gift-img" style={{ background: g.tile }}>
                  <img src={g.image} alt={g.name} />
                </Link>
                <div>
                  <h3>{g.name}</h3>
                  <p>{g.short}</p>
                  <span className="price">{inr(fromPrice(g))}</span>
                  <div className="gift-actions">
                    <button className="btn btn-sm" onClick={() => add(g.slug, g.sizes[0].label)}>
                      Add to bag
                    </button>
                    <Link to="/shop?category=Gifts" className="link">
                      Shop gifts
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      {/* Journal */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <h2>From the journal</h2>
            <p>Notes on scent, flowers and slow living</p>
          </Reveal>
          <div className="grid-3">
            {articles.slice(1, 4).map((a, i) => (
              <Reveal key={a.slug} delay={i * 90}>
                <Link to={`/journal/${a.slug}`} className="article-card">
                  <Img photo={a.photo} tile={a.tile} ratio="4 / 3" />
                  <span className="pc-meta">
                    {a.category} · {a.readTime}
                  </span>
                  <h3>{a.title}</h3>
                  <p>{a.teaser}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="section-tight insta">
        <div className="container">
          <Reveal className="section-head center">
            <h2>@blushandbloom</h2>
            <p>
              Share your bloom with <strong>#BlushAndBloom</strong>
            </p>
          </Reveal>
        </div>
        <div className="insta-grid">
          {insta.map((it, i) => (
            <a key={i} href="https://instagram.com/blushandbloom" target="_blank" rel="noreferrer" className="insta-item" aria-label="Blush & Bloom on Instagram">
              {it.photo ? (
                <Img photo={it.photo} tile={it.tile} ratio="1 / 1" />
              ) : (
                <div className="img-tile insta-product" style={{ background: it.product!.tile, aspectRatio: "1 / 1" }}>
                  <img src={it.product!.image} alt="" />
                </div>
              )}
              <span className="insta-hover">
                <Icon name="insta" size={26} />
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
