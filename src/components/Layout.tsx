import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import Lenis from "lenis";
import { FREE_SHIPPING_FROM, inr, products, PROMO } from "../data/products";
import { articles } from "../data/journal";
import { useStore } from "../store/store";
import { Icon } from "./ui";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/our-story", label: "Our Story" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

let lenis: Lenis | null = null;

function useSmoothScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis?.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
}

/** Stop background scrolling while an overlay is open. */
function useLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    lenis?.stop();
    document.documentElement.classList.add("is-locked");
    return () => {
      lenis?.start();
      document.documentElement.classList.remove("is-locked");
    };
  }, [active]);
}

function AnnouncementBar() {
  const msgs = [
    `Use code ${PROMO.code} for ${PROMO.percent}% off your first order · Free shipping over ${inr(FREE_SHIPPING_FROM)}`,
    "Complimentary gift wrap and a 2 ml sample with every order",
    "Refill any Blush & Bloom bottle and save 25%",
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % msgs.length), 4500);
    return () => clearInterval(id);
  }, [msgs.length]);
  return (
    <div className="announce" role="status">
      <span key={i}>{msgs[i]}</span>
    </div>
  );
}

function Header() {
  const { count, setBagOpen, setSearchOpen, setAccountOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [bump, setBump] = useState(false);
  const prev = useRef(count);
  const { pathname } = useLocation();
  useEffect(() => setMenu(false), [pathname]);
  useLock(menu);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (count > prev.current) {
      setBump(true);
      const id = setTimeout(() => setBump(false), 600);
      prev.current = count;
      return () => clearTimeout(id);
    }
    prev.current = count;
  }, [count]);
  return (
    <>
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner">
        <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setMenu(true)}>
          <Icon name="menu" />
        </button>
        <Link to="/" className="logo" aria-label="Blush & Bloom — home">
          Blush <em>&amp;</em> Bloom
        </Link>
        <nav className="main-nav" aria-label="Main">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-tools">
          <button onClick={() => setSearchOpen(true)} aria-label="Search">
            <Icon name="search" />
            <span>Search</span>
          </button>
          <button onClick={() => setAccountOpen(true)} aria-label="Account">
            <Icon name="user" />
            <span>Account</span>
          </button>
          <button className={bump ? "bump" : ""} onClick={() => setBagOpen(true)} aria-label={`Bag, ${count} items`}>
            <Icon name="bag" />
            <span>Bag ({count})</span>
            {count > 0 && <b className="bag-dot">{count}</b>}
          </button>
        </div>
      </div>
    </header>
      <div className={`mobile-menu ${menu ? "is-open" : ""}`} aria-hidden={!menu}>
        <div className="mm-head">
          <span className="logo">
            Blush <em>&amp;</em> Bloom
          </span>
          <button className="icon-btn" aria-label="Close menu" onClick={() => setMenu(false)}>
            <Icon name="close" />
          </button>
        </div>
        <nav>
          {nav.map((n, i) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} style={{ transitionDelay: `${80 + i * 60}ms` }}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <p className="mm-foot">Fragrance inspired by first light and garden petals.</p>
      </div>
    </>
  );
}

export function Newsletter() {
  const { notify } = useStore();
  const [done, setDone] = useState(false);
  return (
    <section className="newsletter">
      <div className="container nl-inner">
        <div>
          <h2>Join the Bloom list</h2>
          <p>
            Early access, fragrance tips and <strong>{PROMO.percent}% off</strong> your first order.
          </p>
        </div>
        {done ? (
          <div className="nl-done">
            <Icon name="check" size={22} />
            <span>
              You're on the list. Your code is <strong>{PROMO.code}</strong>.
            </span>
          </div>
        ) : (
          <form
            className="nl-form"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
              notify("Welcome to the Bloom list ✿");
            }}
          >
            <label>
              Email
              <input type="email" required placeholder="you@example.com" autoComplete="email" />
            </label>
            <button className="btn">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  const shopLinks = [
    { label: "Eau de Parfum", to: "/shop?category=Eau de Parfum" },
    { label: "Body Mist", to: "/shop?category=Body Mist" },
    { label: "Discovery Sets", to: "/shop?category=Discovery Sets" },
    { label: "Gifts", to: "/shop?category=Gifts" },
  ];
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo">
            Blush <em>&amp;</em> Bloom
          </Link>
          <p>Fragrance inspired by first light and garden petals.</p>
        </div>
        <div>
          <h4>Shop</h4>
          {shopLinks.map((l) => (
            <Link key={l.label} to={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h4>Help</h4>
          <Link to="/contact#faq">Shipping</Link>
          <Link to="/contact#faq">Returns</Link>
          <Link to="/contact#faq">FAQ</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Follow</h4>
          <a href="https://instagram.com/blushandbloom" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://tiktok.com/@blushandbloom" target="_blank" rel="noreferrer">
            TikTok
          </a>
          <a href="mailto:hello@blushandbloom.in">hello@blushandbloom.in</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Blush &amp; Bloom</span>
        <span>Hand-blended in small batches · Made in India</span>
      </div>
      <div className="footer-word" aria-hidden="true">
        Blush &amp; Bloom
      </div>
    </footer>
  );
}

function BagDrawer() {
  const s = useStore();
  const nav = useNavigate();
  const [code, setCode] = useState("");
  useLock(s.bagOpen);
  const left = FREE_SHIPPING_FROM - (s.subtotal - s.discount);
  return (
    <>
      <div className={`scrim ${s.bagOpen ? "is-open" : ""}`} onClick={() => s.setBagOpen(false)} />
      <aside className={`drawer ${s.bagOpen ? "is-open" : ""}`} aria-hidden={!s.bagOpen} aria-label="Your bag">
        <div className="drawer-head">
          <h2>
            Your bag <sup>{s.count}</sup>
          </h2>
          <button className="icon-btn" aria-label="Close bag" onClick={() => s.setBagOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        {s.lines.length ? (
          <>
            <div className={`ship-meter ${left <= 0 ? "is-free" : ""}`}>
              <span>
                <Icon name="truck" size={16} />
                {left > 0 ? <>You're {inr(left)} away from free shipping</> : <>You've unlocked free shipping</>}
              </span>
              <i style={{ width: `${Math.min(100, ((s.subtotal - s.discount) / FREE_SHIPPING_FROM) * 100)}%` }} />
            </div>
            <div className="drawer-lines">
              {s.lines.map((l) => (
                <div className="line" key={l.key}>
                  <Link to={`/product/${l.product.slug}`} className="line-img" style={{ background: l.product.tile }} onClick={() => s.setBagOpen(false)}>
                    <img src={l.product.image} alt="" />
                  </Link>
                  <div className="line-info">
                    <h3>{l.product.name}</h3>
                    <span>
                      {l.size} · {inr(l.price)}
                    </span>
                    <div className="qty">
                      <button aria-label="Decrease" onClick={() => s.setQty(l.key, l.qty - 1)}>
                        <Icon name="minus" size={14} />
                      </button>
                      <output>{l.qty}</output>
                      <button aria-label="Increase" onClick={() => s.setQty(l.key, l.qty + 1)} disabled={l.qty >= 10}>
                        <Icon name="plus" size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="line-end">
                    <strong>{inr(l.price * l.qty)}</strong>
                    <button className="link" onClick={() => s.setQty(l.key, 0)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="drawer-foot">
              <form
                className="promo"
                onSubmit={(e) => {
                  e.preventDefault();
                  s.notify(s.applyPromo(code) ? `${PROMO.code} applied — ${PROMO.percent}% off` : `That code isn't valid. Try ${PROMO.code}`);
                }}
              >
                <input
                  value={s.promoApplied ? PROMO.code : code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={`Promo code (try ${PROMO.code})`}
                  aria-label="Promo code"
                  disabled={s.promoApplied}
                />
                <button className="btn btn-ghost btn-sm" disabled={s.promoApplied}>
                  {s.promoApplied ? "Applied" : "Apply"}
                </button>
              </form>
              <dl className="totals">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{inr(s.subtotal)}</dd>
                </div>
                {s.discount > 0 && (
                  <div>
                    <dt>Discount</dt>
                    <dd>−{inr(s.discount)}</dd>
                  </div>
                )}
                <div>
                  <dt>Shipping</dt>
                  <dd>{s.shipping ? inr(s.shipping) : "Free"}</dd>
                </div>
                <div className="grand">
                  <dt>Total</dt>
                  <dd>{inr(s.total)}</dd>
                </div>
              </dl>
              <button
                className="btn btn-block"
                onClick={() => {
                  s.setBagOpen(false);
                  nav("/checkout");
                }}
              >
                <Icon name="lock" size={16} /> Checkout · {inr(s.total)}
              </button>
              <p className="fine">Taxes included · Demo store, no real payment is taken</p>
            </div>
          </>
        ) : (
          <div className="drawer-empty">
            <div className="empty-art">
              <img src={products[0].image} alt="" />
            </div>
            <h3>Your bag is waiting to bloom</h3>
            <p>Find a scent you'll remember.</p>
            <button
              className="btn"
              onClick={() => {
                s.setBagOpen(false);
                nav("/shop");
              }}
            >
              Shop the collection
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

function SearchOverlay() {
  const s = useStore();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useLock(s.searchOpen);
  useEffect(() => {
    if (s.searchOpen) setTimeout(() => input.current?.focus(), 150);
    else setQ("");
  }, [s.searchOpen]);
  const term = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (!term) return { p: products.filter((x) => x.bestseller), a: [] as typeof articles };
    const hay = (x: string) => x.toLowerCase().includes(term);
    return {
      p: products.filter((x) => hay(`${x.name} ${x.category} ${x.family} ${x.notes.top} ${x.notes.heart} ${x.notes.base} ${x.short}`)),
      a: articles.filter((a) => hay(`${a.title} ${a.teaser} ${a.category}`)),
    };
  }, [term]);
  const go = (to: string) => {
    s.setSearchOpen(false);
    nav(to);
  };
  return (
    <div className={`search ${s.searchOpen ? "is-open" : ""}`} aria-hidden={!s.searchOpen} role="dialog" aria-label="Search">
      <div className="container">
        <div className="search-bar">
          <Icon name="search" size={24} />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search scents, notes or stories…"
            onKeyDown={(e) => e.key === "Escape" && s.setSearchOpen(false)}
          />
          <button className="icon-btn" aria-label="Close search" onClick={() => s.setSearchOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="search-tags">
          {["Peony", "Rose", "Vanilla", "Amber", "Fig", "Gift", "Candle"].map((t) => (
            <button key={t} onClick={() => setQ(t)}>
              {t}
            </button>
          ))}
        </div>
        <p className="search-label">{term ? `${results.p.length + results.a.length} results for “${q}”` : "Bestsellers"}</p>
        <div className="search-results">
          {results.p.map((x) => (
            <button key={x.slug} className="sr-item" onClick={() => go(`/product/${x.slug}`)}>
              <span className="sr-img" style={{ background: x.tile }}>
                <img src={x.image} alt="" />
              </span>
              <span>
                <strong>{x.name}</strong>
                <small>
                  {x.category} · {x.notes.heart}
                </small>
              </span>
            </button>
          ))}
          {results.a.map((a) => (
            <button key={a.slug} className="sr-item" onClick={() => go(`/journal/${a.slug}`)}>
              <span className="sr-img sr-journal" style={{ background: a.tile }}>
                J
              </span>
              <span>
                <strong>{a.title}</strong>
                <small>Journal · {a.category}</small>
              </span>
            </button>
          ))}
          {term && !results.p.length && !results.a.length && <p className="search-empty">Nothing yet. Try “peony”, “rose” or “gift”.</p>}
        </div>
      </div>
    </div>
  );
}

function AccountModal() {
  const s = useStore();
  const [mode, setMode] = useState<"in" | "up">("in");
  useLock(s.accountOpen);
  return (
    <>
      <div className={`scrim ${s.accountOpen ? "is-open" : ""}`} onClick={() => s.setAccountOpen(false)} />
      <div className={`modal ${s.accountOpen ? "is-open" : ""}`} role="dialog" aria-label="Account" aria-hidden={!s.accountOpen}>
        <button className="icon-btn modal-close" aria-label="Close" onClick={() => s.setAccountOpen(false)}>
          <Icon name="close" />
        </button>
        <h2>{mode === "in" ? "Welcome back" : "Create an account"}</h2>
        <p className="muted">{mode === "in" ? "Sign in to see your orders and saved scents." : "Save your favourite scents and check out faster."}</p>
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            s.setAccountOpen(false);
            s.notify("Accounts are a demo here — nothing was saved");
          }}
        >
          {mode === "up" && (
            <label>
              Name
              <input required autoComplete="name" />
            </label>
          )}
          <label>
            Email
            <input type="email" required autoComplete="email" />
          </label>
          <label>
            Password
            <input type="password" required autoComplete={mode === "in" ? "current-password" : "new-password"} />
          </label>
          <button className="btn btn-block">{mode === "in" ? "Sign in" : "Create account"}</button>
        </form>
        <button className="link center" onClick={() => setMode(mode === "in" ? "up" : "in")}>
          {mode === "in" ? "New here? Create an account" : "Already have an account? Sign in"}
        </button>
        {s.wishlist.length > 0 && (
          <div className="saved-list">
            <span className="eyebrow">Your saved scents</span>
            <div>
              {s.wishlist.map((slug) => {
                const p = products.find((x) => x.slug === slug);
                return p ? (
                  <Link key={slug} to={`/product/${slug}`} onClick={() => s.setAccountOpen(false)} style={{ background: p.tile }}>
                    <img src={p.image} alt={p.name} />
                  </Link>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function Toast() {
  const { toast } = useStore();
  return (
    <div className={`toast ${toast ? "is-on" : ""}`} role="status" aria-live="polite">
      {toast}
    </div>
  );
}

export function Layout() {
  useSmoothScroll();
  const { pathname } = useLocation();
  const showNewsletter = !["/checkout", "/order-confirmed"].includes(pathname);
  const { setBagOpen, setSearchOpen, setAccountOpen } = useStore();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBagOpen(false);
        setSearchOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setBagOpen, setSearchOpen, setAccountOpen]);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      {showNewsletter && <Newsletter />}
      <Footer />
      <BagDrawer />
      <SearchOverlay />
      <AccountModal />
      <Toast />
    </>
  );
}
