import { Link } from "react-router-dom";
import { bySlug } from "../data/products";
import { photos } from "../lib/photos";
import { Botanical, Breadcrumb, Counter, FlowerIcon, Img, Reveal } from "../components/ui";
import { promises, stats } from "./Home";

// Replace the years, milestones and founder note with the brand's real story.
const journey = [
  { year: "2021", title: "The first garden", text: "A small balcony garden of roses, jasmine and one stubborn peony bush — and a notebook full of scent ideas." },
  { year: "2023", title: "The first blend", text: "After eleven versions, Blush Petal was born and shared with friends, who kept asking for more." },
  { year: "2025", title: "Our first studio", text: "A sunlit studio where every bottle is now blended, filled and boxed by hand." },
];

const florals = [
  { photo: photos.rose, tile: "#ebc4c9", name: "Rose", place: "Kannauj, Uttar Pradesh", text: "India's perfume capital, where roses have been distilled for centuries." },
  { photo: photos.jasmine, tile: "#e8d5de", name: "Jasmine", place: "Madurai, Tamil Nadu", text: "Hand-picked at dawn, when the blossoms are at their most fragrant." },
  { photo: photos.starJasmine, tile: "#f5d9d6", name: "Tuberose", place: "Coastal Karnataka", text: "Night-blooming flowers that give Midnight Bloom its creamy heart." },
];

export default function Story() {
  return (
    <>
      <section className="page-head story-hero">
        <div className="container split">
          <div>
            <Breadcrumb trail={[{ label: "Home", to: "/" }, { label: "Our Story" }]} />
            <h1 className="fade-up">Our story</h1>
            <p className="lead fade-up" style={{ animationDelay: "120ms" }}>
              Blush &amp; Bloom began in a small garden with one idea: perfume that feels like the first warm day of spring.
            </p>
            <Link to="/shop" className="btn fade-up" style={{ animationDelay: "240ms" }}>
              Shop the collection
            </Link>
          </div>
          <div className="story-art fade-up" style={{ animationDelay: "200ms" }}>
            <Img photo={photos.gate} tile="#f5d9d6" ratio="5 / 4" />
            <img src={bySlug("blush-petal")!.image} alt="" className="story-bottle" />
          </div>
        </div>
      </section>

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

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Our journey</h2>
          </Reveal>
          <div className="timeline">
            <span className="timeline-line" />
            {journey.map((j, i) => (
              <Reveal className="milestone" key={j.year} delay={i * 160}>
                <span className="year">{j.year}</span>
                <span className={`promise-icon t${i}`}>
                  <FlowerIcon />
                </span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-rose">
        <div className="container split">
          <Reveal className="founder-art">
            <div className="founder-tile">
              <Botanical kind="rose" className="f-bot" />
              <img src={bySlug("rose-milk")!.image} alt="" />
            </div>
          </Reveal>
          <Reveal className="founder-copy" delay={120}>
            <span className="eyebrow">A note from our founder</span>
            <blockquote>
              “I wanted to make perfume that feels like a deep breath in a garden — soft, honest and made with real care. Every bottle we send out is
              one I'd be proud to wear myself.”
            </blockquote>
            <span className="sig">With love,</span>
            <strong>Founder, Blush &amp; Bloom</strong>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Where our florals come from</h2>
            <p>Responsibly sourced, thoughtfully blended</p>
          </Reveal>
          <div className="grid-3">
            {florals.map((f, i) => (
              <Reveal className="floral-card" key={f.name} delay={i * 110}>
                <Img photo={f.photo} tile={f.tile} ratio="4 / 3.4" />
                <div className="floral-caption">
                  <span className="pc-meta">{f.place}</span>
                  <h3>{f.name}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-peach">
        <div className="container split">
          <Reveal className="why-copy">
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
          <Reveal className="why-art" delay={120}>
            <div className="why-tile alt">
              <Botanical kind="sprig" className="why-bot" />
              <img src={bySlug("midnight-bloom")!.image} alt="" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
