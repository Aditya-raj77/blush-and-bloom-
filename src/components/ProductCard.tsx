import { Link } from "react-router-dom";
import { fromPrice, inr, type Product } from "../data/products";
import { useStore } from "../store/store";
import { Icon } from "./ui";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { add, wishlist, toggleWish } = useStore();
  const saved = wishlist.includes(product.slug);
  const size = product.sizes.length > 1 ? product.sizes[1] : product.sizes[0];
  return (
    <article className={`product-card ${compact ? "is-compact" : ""}`}>
      <Link to={`/product/${product.slug}`} className="pc-media" style={{ background: product.tile }} aria-label={product.name}>
        {product.badge && <span className="pc-badge">{product.badge}</span>}
        <img src={product.image} alt={`${product.name} — ${product.category}`} />
        <span className="pc-view">View details</span>
      </Link>
      <button
        className={`pc-wish ${saved ? "is-saved" : ""}`}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
        onClick={() => toggleWish(product.slug)}
      >
        <Icon name={saved ? "heart-fill" : "heart"} size={17} />
      </button>
      <div className="pc-body">
        <span className="pc-meta">
          {product.category} · {product.family}
        </span>
        <h3>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        {!compact && <p className="pc-notes">{product.notes.top} · {product.notes.heart}</p>}
        <div className="pc-foot">
          <span className="pc-price">
            {product.sizes.length > 1 && <small>from </small>}
            {inr(fromPrice(product))}
          </span>
          <button className="btn btn-sm" onClick={() => add(product.slug, size.label)}>
            Add to bag
          </button>
        </div>
      </div>
    </article>
  );
}
