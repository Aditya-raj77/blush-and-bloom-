import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { botanicals } from "../lib/art";
import type { Photo } from "../lib/photos";

/** Fades/slides children in when they scroll into view. */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
  style,
  ...rest
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  [k: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? "is-in" : ""} ${className}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Photo on a pastel backing, with a gentle zoom on hover. */
export function Img({ photo, tile = "#f5d9d6", className = "", ratio }: { photo: Photo; tile?: string; className?: string; ratio?: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`img-tile ${loaded ? "is-loaded" : ""} ${className}`} style={{ backgroundColor: tile, aspectRatio: ratio }}>
      <img src={photo.src} alt={photo.alt} loading="lazy" onLoad={() => setLoaded(true)} onError={(e) => (e.currentTarget.style.display = "none")} />
    </div>
  );
}

export function Stars({ value = 5, size = 14, label }: { value?: number; size?: number; label?: string }) {
  return (
    <span className="stars" aria-label={label ?? `${value} out of 5 stars`} style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= Math.round(value) ? "on" : ""}>
          ★
        </span>
      ))}
    </span>
  );
}

export function Accordion({ items, defaultOpen = -1 }: { items: { q: string; a: ReactNode }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="accordion">
      {items.map((it, i) => (
        <div className={`acc-item ${open === i ? "is-open" : ""}`} key={it.q}>
          <button className="acc-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{it.q}</span>
            <span className="acc-icon" aria-hidden="true" />
          </button>
          <div className="acc-a">
            <div>
              <div className="acc-inner">{it.a}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Botanical({ kind, className = "" }: { kind: keyof typeof botanicals; className?: string }) {
  return <span className={`botanical ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: botanicals[kind] }} />;
}

export function Breadcrumb({ trail }: { trail: { label: string; to?: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {trail.map((t, i) => (
        <span key={t.label}>
          {t.to ? <Link to={t.to}>{t.label}</Link> : <span aria-current="page">{t.label}</span>}
          {i < trail.length - 1 && <span className="sep">/</span>}
        </span>
      ))}
    </nav>
  );
}

/** Counts up to a number when it first appears. */
export function Counter({ to, suffix = "", duration = 1600 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function FlowerIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <circle cx="12" cy="12" r="2.4" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="12" cy="6.4" rx="3" ry="4.2" transform={`rotate(${a} 12 12)`} />
      ))}
    </svg>
  );
}

export function Icon({ name, size = 18 }: { name: "search" | "user" | "bag" | "heart" | "heart-fill" | "close" | "arrow" | "menu" | "check" | "lock" | "truck" | "gift" | "refill" | "leaf" | "play" | "minus" | "plus" | "insta" | "mail"; size?: number }) {
  const p: Record<string, ReactNode> = {
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
    bag: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
    "heart-fill": <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill="currentColor" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    menu: <path d="M4 8h16M4 16h16" />,
    check: <path d="m5 12 4.5 4.5L19 7" />,
    lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
    truck: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.6" /><circle cx="17" cy="17.5" r="1.6" /></>,
    gift: <><rect x="4" y="9" width="16" height="11" rx="1" /><path d="M12 9v11M4 13h16M12 9c-2-4-6-4-6-1.5S10 9 12 9Zm0 0c2-4 6-4 6-1.5S14 9 12 9Z" /></>,
    refill: <><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8" /><path d="M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16" /><path d="M20 20v-4h-4" /></>,
    leaf: <><path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15Z" /><path d="M5 19 13 11" /></>,
    play: <path d="M8 5v14l11-7L8 5Z" />,
    minus: <path d="M6 12h12" />,
    plus: <path d="M12 6v12M6 12h12" />,
    insta: <><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r="0.6" fill="currentColor" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p[name]}
    </svg>
  );
}
