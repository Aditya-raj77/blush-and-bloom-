// The Blush & Bloom catalogue. Edit names, notes, prices and colours here —
// the shop, product pages, search, bag and checkout all read from this file.
// To use a real product photo, replace `image` with a path such as
// "/images/blush-petal.webp" (put the file in /public/images).
import { bottle, candle, giftBox, mist, type Tint } from "../lib/art";

export type Category = "Eau de Parfum" | "Body Mist" | "Discovery Sets" | "Candles" | "Gifts";
export type Family = "Floral" | "Fruity" | "Woody" | "Amber";
export type Size = { label: string; price: number };

export type Product = {
  slug: string;
  name: string;
  category: Category;
  family: Family;
  short: string;
  description: string;
  notes: { top: string; heart: string; base: string };
  ingredients: string;
  howToWear: string;
  sizes: Size[];
  tile: string;
  image: string;
  badge?: "Bestseller" | "New" | "Limited" | "Gift favourite";
  bestseller?: boolean;
};

const BASE_INGREDIENTS =
  "Alcohol denat. (perfumer's grade, from sugarcane), parfum (fragrance), aqua, natural floral extracts. Free from parabens and phthalates. Vegan and cruelty-free.";

const tints: Record<string, Tint> = {
  blush: { glass: ["#f6cfd2", "#fde9ea", "#e3a3ac"], liquid: "#e38d9a", cap: "gold" },
  midnight: { glass: ["#5a2236", "#8e4a62", "#2f101b"], liquid: "#3d1322", cap: "gold" },
  peony: { glass: ["#f3d4dc", "#fdeef1", "#dda5b4"], liquid: "#d77d95", cap: "rose" },
  amber: { glass: ["#f0c79c", "#fbe4c8", "#cf8e52"], liquid: "#c97b3c", cap: "plum" },
  milk: { glass: ["#f8ece8", "#ffffff", "#e5cfc9"], liquid: "#efd6cf", cap: "gold" },
  iris: { glass: ["#ddcbe0", "#f2eaf4", "#b49bbc"], liquid: "#a487ae", cap: "pearl" },
  fig: { glass: ["#d8dcc2", "#eef0e0", "#a9b08a"], liquid: "#98a074", cap: "gold" },
  pear: { glass: ["#f3e3b5", "#fcf3d9", "#d8bd72"], liquid: "#d6b35a", cap: "rose" },
  oud: { glass: ["#7a4b3a", "#a8735c", "#4a2a1f"], liquid: "#4a2318", cap: "plum" },
};

const p = (x: Omit<Product, "image"> & { art: () => string }): Product => {
  const { art, ...rest } = x;
  return { ...rest, image: art() };
};

const edp = (a: number, b: number, c: number): Size[] => [
  { label: "30 ml", price: a },
  { label: "50 ml", price: b },
  { label: "100 ml", price: c },
];

export const products: Product[] = [
  p({
    slug: "blush-petal",
    name: "Blush Petal",
    category: "Eau de Parfum",
    family: "Floral",
    short: "Pear, peony and white musk. A soft, sunlit floral that settles into skin.",
    description:
      "Our signature. Juicy pear and a flicker of pink pepper open onto a bouquet of peony and rose, before white musk and cedar settle close to the skin like warm sunlight on a petal.",
    notes: { top: "Pear, pink pepper", heart: "Peony, rose", base: "White musk, cedar" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "Spray once on each wrist and once at the base of the neck. For a softer trail, mist the air and walk through.",
    sizes: edp(1650, 2450, 3850),
    tile: "#ebc4c9",
    badge: "Bestseller",
    bestseller: true,
    art: () => bottle("Blush Petal", tints.blush, "arch"),
  }),
  p({
    slug: "midnight-bloom",
    name: "Midnight Bloom",
    category: "Eau de Parfum",
    family: "Amber",
    short: "Dark plum, tuberose and vanilla. A velvet floral for after dusk.",
    description:
      "A floral that comes alive after sunset. Ripe plum and saffron glow over creamy tuberose and night-blooming jasmine, sinking into vanilla and smoky patchouli.",
    notes: { top: "Plum, saffron", heart: "Tuberose, night jasmine", base: "Vanilla, patchouli" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "Two sprays on the pulse points in the evening. Layer over Rose Milk body mist for extra depth.",
    sizes: edp(1850, 2750, 4250),
    tile: "#e8d5de",
    badge: "Bestseller",
    bestseller: true,
    art: () => bottle("Midnight Bloom", tints.midnight, "round"),
  }),
  p({
    slug: "peony-haze",
    name: "Peony Haze",
    category: "Eau de Parfum",
    family: "Floral",
    short: "Lychee, peony and cashmere musk. Airy, rosy and quietly addictive.",
    description:
      "Like walking through a garden in soft morning mist. Dewy lychee lifts armfuls of pink peony and freesia, wrapped in a cloud of cashmere musk.",
    notes: { top: "Lychee, bergamot", heart: "Peony, freesia", base: "Cashmere musk" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "Perfect for daytime. Spray generously on clothes and hair for a scent that lingers all day.",
    sizes: edp(1650, 2450, 3850),
    tile: "#f7e3d8",
    bestseller: true,
    art: () => bottle("Peony Haze", tints.peony, "arch"),
  }),
  p({
    slug: "soft-amber",
    name: "Soft Amber",
    category: "Eau de Parfum",
    family: "Amber",
    short: "Mandarin, warm amber and sandalwood. Golden, cosy, glowing.",
    description:
      "Golden hour, bottled. Sparkling mandarin melts into a warm heart of amber and benzoin, resting on creamy Mysore-style sandalwood.",
    notes: { top: "Mandarin, cardamom", heart: "Amber, benzoin", base: "Sandalwood, tonka" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "Wear on cooler evenings. One spray behind each ear lasts for hours.",
    sizes: edp(1750, 2650, 4050),
    tile: "#e8d5de",
    bestseller: true,
    art: () => bottle("Soft Amber", tints.amber, "square"),
  }),
  p({
    slug: "rose-milk",
    name: "Rose Milk",
    category: "Eau de Parfum",
    family: "Floral",
    short: "Pink pepper, rose and milk accord. Creamy, comforting, skin-like.",
    description:
      "A tender, milky rose inspired by rose-scented kheer. Pink pepper brightens Damask rose petals stirred into a soft milk accord and rice musk.",
    notes: { top: "Pink pepper, cardamom", heart: "Damask rose, milk accord", base: "Rice musk, vanilla" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "A close, comforting scent. Spray on the wrists and inner elbows.",
    sizes: edp(1650, 2450, 3850),
    tile: "#f5d9d6",
    badge: "New",
    art: () => bottle("Rose Milk", tints.milk, "round"),
  }),
  p({
    slug: "wild-iris",
    name: "Wild Iris",
    category: "Eau de Parfum",
    family: "Woody",
    short: "Bergamot, powdery iris and vetiver. Elegant and quietly confident.",
    description:
      "Cool, powdery and poised. Bergamot and violet leaf open onto orris and iris, grounded by earthy vetiver and smooth cedarwood.",
    notes: { top: "Bergamot, violet leaf", heart: "Iris, orris", base: "Vetiver, cedarwood" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "A great everyday scent. Two sprays on the chest and neck.",
    sizes: edp(1750, 2650, 4050),
    tile: "#ebc4c9",
    art: () => bottle("Wild Iris", tints.iris, "square"),
  }),
  p({
    slug: "fig-garden",
    name: "Fig Garden",
    category: "Eau de Parfum",
    family: "Fruity",
    short: "Green fig, fig leaf and coconut milk. Sun-warm and green.",
    description:
      "An afternoon under a fig tree. Juicy green fig and crushed leaves blend with creamy coconut milk and a dry, woody cedar finish.",
    notes: { top: "Green fig, grapefruit", heart: "Fig leaf, coconut milk", base: "Cedar, white woods" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "Fresh enough for summer heat. Reapply over the day as you like.",
    sizes: edp(1650, 2450, 3850),
    tile: "#f7e3d8",
    badge: "New",
    art: () => bottle("Fig Garden", tints.fig, "arch"),
  }),
  p({
    slug: "golden-pear",
    name: "Golden Pear",
    category: "Eau de Parfum",
    family: "Fruity",
    short: "Pear, freesia and honey. Bright, juicy and joyful.",
    description:
      "Pure happiness. Crisp pear and nectarine glisten over freesia and honeyed osmanthus, softening into a warm blond musk.",
    notes: { top: "Pear, nectarine", heart: "Freesia, osmanthus", base: "Honey, blond musk" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "Spray on the wrists and neck for a cheerful daytime lift.",
    sizes: edp(1550, 2350, 3650),
    tile: "#f5d9d6",
    art: () => bottle("Golden Pear", tints.pear, "round"),
  }),
  p({
    slug: "cedar-rose",
    name: "Cedar Rose",
    category: "Eau de Parfum",
    family: "Woody",
    short: "Cardamom, rose and oud. A rose with smoky, woody depth.",
    description:
      "Rose with a darker side. Cardamom and saffron warm a heart of rose absolute, wrapped in cedar, oud and a trace of leather.",
    notes: { top: "Cardamom, saffron", heart: "Rose absolute", base: "Cedar, oud, leather" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "Rich and long-lasting. One spray on each wrist is plenty.",
    sizes: edp(1950, 2950, 4550),
    tile: "#e8d5de",
    badge: "Limited",
    art: () => bottle("Cedar Rose", tints.oud, "arch"),
  }),
  p({
    slug: "blush-petal-body-mist",
    name: "Blush Petal Body Mist",
    category: "Body Mist",
    family: "Floral",
    short: "A light, all-over veil of our signature pear and peony.",
    description:
      "Everything you love about Blush Petal in a lighter, refreshing mist. Made to be sprayed generously on skin, hair and clothes, any time of day.",
    notes: { top: "Pear", heart: "Peony", base: "White musk" },
    ingredients: "Aqua, alcohol denat., parfum, glycerin, aloe barbadensis leaf juice. Vegan and cruelty-free.",
    howToWear: "Mist all over after a shower, or layer under Blush Petal eau de parfum.",
    sizes: [{ label: "150 ml", price: 950 }],
    tile: "#f5d9d6",
    art: () => mist("Blush Petal", tints.blush),
  }),
  p({
    slug: "rose-milk-body-mist",
    name: "Rose Milk Body Mist",
    category: "Body Mist",
    family: "Floral",
    short: "Creamy rose and soft milk, in a hydrating all-over mist.",
    description: "A soft, milky rose mist with aloe to refresh skin. Lovely on its own or layered under Midnight Bloom.",
    notes: { top: "Pink pepper", heart: "Rose, milk accord", base: "Rice musk" },
    ingredients: "Aqua, alcohol denat., parfum, glycerin, aloe barbadensis leaf juice. Vegan and cruelty-free.",
    howToWear: "Spray on skin and hair whenever you need a soft lift.",
    sizes: [{ label: "150 ml", price: 950 }],
    tile: "#ebc4c9",
    art: () => mist("Rose Milk", tints.milk),
  }),
  p({
    slug: "peony-haze-candle",
    name: "Peony Haze Candle",
    category: "Candles",
    family: "Floral",
    short: "Hand-poured soy wax candle with lychee and peony. 45-hour burn.",
    description: "Our Peony Haze scent in a hand-poured soy wax candle with a cotton wick, in a reusable glass jar.",
    notes: { top: "Lychee", heart: "Peony", base: "Cashmere musk" },
    ingredients: "Natural soy wax, fragrance oil, cotton wick. Glass jar and wooden lid are reusable.",
    howToWear: "Trim the wick to 5 mm before lighting. Burn for 2–3 hours the first time so the wax melts evenly.",
    sizes: [{ label: "200 g", price: 1450 }],
    tile: "#f7e3d8",
    art: () => candle("Peony Haze", tints.peony),
  }),
  p({
    slug: "soft-amber-candle",
    name: "Soft Amber Candle",
    category: "Candles",
    family: "Amber",
    short: "Warm amber and sandalwood soy candle. 45-hour burn.",
    description: "Golden, cosy Soft Amber in a hand-poured soy candle for slow evenings at home.",
    notes: { top: "Mandarin", heart: "Amber", base: "Sandalwood" },
    ingredients: "Natural soy wax, fragrance oil, cotton wick. Glass jar and wooden lid are reusable.",
    howToWear: "Trim the wick to 5 mm before lighting. Never leave a burning candle unattended.",
    sizes: [{ label: "200 g", price: 1450 }],
    tile: "#e8d5de",
    art: () => candle("Soft Amber", tints.amber),
  }),
  p({
    slug: "the-discovery-set",
    name: "The Discovery Set",
    category: "Discovery Sets",
    family: "Floral",
    short: "Five 2 ml minis of our most-loved scents. Find your signature.",
    description:
      "Try before you commit. Five 2 ml sprays: Blush Petal, Midnight Bloom, Peony Haze, Soft Amber and Rose Milk. Includes a ₹500 voucher towards a full-size bottle.",
    notes: { top: "Five scents", heart: "To discover", base: "At your own pace" },
    ingredients: BASE_INGREDIENTS,
    howToWear: "Wear one scent a day for a few days before you decide. Each mini lasts around 25 sprays.",
    sizes: [{ label: "5 × 2 ml", price: 1250 }],
    tile: "#ebc4c9",
    badge: "Gift favourite",
    art: () => giftBox("The Discovery Set", tints.blush, 5),
  }),
  p({
    slug: "the-gift-edit",
    name: "The Gift Edit",
    category: "Gifts",
    family: "Floral",
    short: "Blush Petal 50 ml, body mist and candle, beautifully boxed.",
    description:
      "Our most giftable set: Blush Petal eau de parfum 50 ml, Blush Petal body mist 150 ml and a Peony Haze candle, in a keepsake box with a handwritten note.",
    notes: { top: "Eau de parfum", heart: "Body mist", base: "Scented candle" },
    ingredients: "See individual products.",
    howToWear: "Add your message at checkout and we will handwrite it on the card.",
    sizes: [{ label: "Gift box", price: 4250 }],
    tile: "#f7e3d8",
    art: () => giftBox("The Gift Edit", tints.peony, 3),
  }),
];

export const categories: Category[] = ["Eau de Parfum", "Body Mist", "Discovery Sets", "Candles", "Gifts"];
export const familyList: Family[] = ["Floral", "Fruity", "Woody", "Amber"];

export const bySlug = (slug: string) => products.find((x) => x.slug === slug);
export const fromPrice = (x: Product) => Math.min(...x.sizes.map((s) => s.price));

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export const FREE_SHIPPING_FROM = 2999;
export const SHIPPING_FEE = 99;
export const PROMO = { code: "BLOOM10", percent: 10 };
