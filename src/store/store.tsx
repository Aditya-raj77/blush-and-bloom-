import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { bySlug, FREE_SHIPPING_FROM, PROMO, SHIPPING_FEE, type Product } from "../data/products";

export type Line = { key: string; product: Product; size: string; price: number; qty: number };
export type Review = { slug: string; name: string; rating: number; text: string; date: string };
export type Order = {
  id: string;
  name: string;
  email: string;
  city: string;
  payment: string;
  lines: { name: string; size: string; qty: number; price: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
};

type Store = {
  lines: Line[];
  count: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoApplied: boolean;
  applyPromo: (code: string) => boolean;
  add: (slug: string, size: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  wishlist: string[];
  toggleWish: (slug: string) => void;
  reviews: Review[];
  addReview: (r: Omit<Review, "date">) => void;
  order: Order | null;
  setOrder: (o: Order) => void;
  toast: string;
  notify: (msg: string) => void;
  bagOpen: boolean;
  setBagOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  accountOpen: boolean;
  setAccountOpen: (v: boolean) => void;
};

const Ctx = createContext<Store | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>(() => load("bb-cart", {}));
  const [wishlist, setWishlist] = useState<string[]>(() => load("bb-wishlist", []));
  const [reviews, setReviews] = useState<Review[]>(() => load("bb-reviews", []));
  const [promoApplied, setPromoApplied] = useState<boolean>(() => load("bb-promo", false));
  const [order, setOrderState] = useState<Order | null>(() => load("bb-last-order", null));
  const [toast, setToast] = useState("");
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  useEffect(() => save("bb-cart", cart), [cart]);
  useEffect(() => save("bb-wishlist", wishlist), [wishlist]);
  useEffect(() => save("bb-reviews", reviews), [reviews]);
  useEffect(() => save("bb-promo", promoApplied), [promoApplied]);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(id);
  }, [toast]);

  const notify = useCallback((msg: string) => {
    setToast("");
    requestAnimationFrame(() => setToast(msg));
  }, []);

  const lines = useMemo<Line[]>(
    () =>
      Object.entries(cart)
        .map(([key, qty]) => {
          const [slug, size] = key.split("|");
          const product = bySlug(slug);
          const s = product?.sizes.find((z) => z.label === size);
          return product && s && qty > 0 ? { key, product, size, price: s.price, qty } : null;
        })
        .filter((x): x is Line => x !== null),
    [cart],
  );
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.qty * l.price, 0);
  const discount = promoApplied ? Math.round((subtotal * PROMO.percent) / 100) : 0;
  const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal - discount + shipping;

  const value: Store = {
    lines,
    count,
    subtotal,
    discount,
    shipping,
    total,
    promoApplied,
    applyPromo: (code) => {
      const ok = code.trim().toUpperCase() === PROMO.code;
      if (ok) setPromoApplied(true);
      return ok;
    },
    add: (slug, size, qty = 1) => {
      const key = `${slug}|${size}`;
      setCart((c) => ({ ...c, [key]: Math.min(10, (c[key] ?? 0) + qty) }));
      notify(`${bySlug(slug)?.name} · ${size} added to your bag`);
    },
    setQty: (key, qty) =>
      setCart((c) => {
        const next = { ...c };
        if (qty <= 0) delete next[key];
        else next[key] = Math.min(10, qty);
        return next;
      }),
    clear: () => {
      setCart({});
      setPromoApplied(false);
    },
    wishlist,
    toggleWish: (slug) => {
      const has = wishlist.includes(slug);
      setWishlist(has ? wishlist.filter((s) => s !== slug) : [...wishlist, slug]);
      notify(has ? "Removed from your saved scents" : "Saved to your scents ♡");
    },
    reviews,
    addReview: (r) => setReviews((all) => [{ ...r, date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) }, ...all]),
    order,
    setOrder: (o) => {
      setOrderState(o);
      save("bb-last-order", o);
    },
    toast,
    notify,
    bagOpen,
    setBagOpen,
    searchOpen,
    setSearchOpen,
    accountOpen,
    setAccountOpen,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
}
