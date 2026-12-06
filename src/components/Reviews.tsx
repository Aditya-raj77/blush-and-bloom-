import { useState } from "react";
import { bySlug, products } from "../data/products";
import { useStore } from "../store/store";
import { Icon, Reveal, Stars } from "./ui";

/**
 * Customer reviews. There are no pre-written reviews: shoppers can write one,
 * and it is saved in their browser. Connect this to a reviews service
 * (e.g. Judge.me, Yotpo) when the store goes live.
 */
export function Reviews({ slug, title = "Loved by our customers" }: { slug?: string; title?: string }) {
  const { reviews } = useStore();
  const [open, setOpen] = useState(false);
  const list = slug ? reviews.filter((r) => r.slug === slug) : reviews;
  const avg = list.length ? list.reduce((n, r) => n + r.rating, 0) / list.length : 0;
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <Reveal className="section-head center">
          <h2>{title}</h2>
          <p>
            {list.length ? (
              <>
                {avg.toFixed(1)} average · based on {list.length} review{list.length > 1 ? "s" : ""}
              </>
            ) : (
              "Every bottle is new to the world — share how yours wears on you."
            )}
          </p>
        </Reveal>
        <div className="review-grid">
          {list.slice(0, 6).map((r, i) => (
            <Reveal className="review-card" key={r.date + r.name + i} delay={i * 80}>
              <Stars value={r.rating} />
              <blockquote>“{r.text}”</blockquote>
              <footer>
                <strong>{r.name}</strong>
                {!slug && <span>on {bySlug(r.slug)?.name}</span>}
                <span>{r.date}</span>
              </footer>
            </Reveal>
          ))}
          {list.length < 3 &&
            Array.from({ length: 3 - list.length }, (_, i) => (
              <Reveal className="review-card is-empty" key={"e" + i} delay={(list.length + i) * 80}>
                <Stars value={0} />
                <blockquote>{i === 0 && !list.length ? "Be the first to leave a review." : "Your words could bloom here."}</blockquote>
                <button className="link" onClick={() => setOpen(true)}>
                  Write a review <Icon name="arrow" size={14} />
                </button>
              </Reveal>
            ))}
        </div>
        {list.length >= 3 && (
          <div className="center mt-l">
            <button className="btn btn-ghost" onClick={() => setOpen(true)}>
              Write a review
            </button>
          </div>
        )}
      </div>
      <ReviewForm open={open} onClose={() => setOpen(false)} slug={slug} />
    </section>
  );
}

function ReviewForm({ open, onClose, slug }: { open: boolean; onClose: () => void; slug?: string }) {
  const { addReview, notify } = useStore();
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  return (
    <>
      <div className={`scrim ${open ? "is-open" : ""}`} onClick={onClose} />
      <div className={`modal ${open ? "is-open" : ""}`} role="dialog" aria-label="Write a review" aria-hidden={!open}>
        <button className="icon-btn modal-close" aria-label="Close" onClick={onClose}>
          <Icon name="close" />
        </button>
        <h2>Write a review</h2>
        <p className="muted">Tell us how it wears, how long it lasts and who it reminds you of.</p>
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            addReview({
              slug: slug ?? String(f.get("product")),
              name: String(f.get("name")),
              rating,
              text: String(f.get("text")),
            });
            e.currentTarget.reset();
            onClose();
            notify("Thank you — your review has been added");
          }}
        >
          <div className="rating-pick" role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((i) => (
              <button
                type="button"
                key={i}
                role="radio"
                aria-checked={rating === i}
                aria-label={`${i} stars`}
                className={i <= (hover || rating) ? "on" : ""}
                onMouseEnter={() => setHover(i)}
                onClick={() => setRating(i)}
              >
                ★
              </button>
            ))}
          </div>
          {!slug && (
            <label>
              Scent
              <select name="product" required defaultValue="blush-petal">
                {products.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            Your name
            <input name="name" required maxLength={40} />
          </label>
          <label>
            Your review
            <textarea name="text" required rows={4} maxLength={400} />
          </label>
          <button className="btn btn-block">Post review</button>
        </form>
      </div>
    </>
  );
}
