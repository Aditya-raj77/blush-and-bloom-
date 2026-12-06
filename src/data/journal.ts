// Journal articles. Each has a slug used in /journal/:slug.
import { photos, type Photo } from "../lib/photos";

export type JournalCategory = "Guides" | "Ingredients" | "Stories" | "Care";
export type Article = {
  slug: string;
  title: string;
  category: JournalCategory;
  teaser: string;
  readTime: string;
  date: string;
  photo: Photo;
  tile: string;
  body: { heading?: string; text: string }[];
};

export const articles: Article[] = [
  {
    slug: "choosing-a-signature-scent",
    title: "Choosing a signature scent",
    category: "Guides",
    teaser: "A gentle guide to finding the fragrance that feels like you.",
    readTime: "5 min read",
    date: "28 November 2026",
    photo: photos.blossoms,
    tile: "#f5d9d6",
    body: [
      { text: "A signature scent is less about finding the 'best' perfume and more about finding the one that feels like home on your skin. It should make you feel more like yourself, not like someone else." },
      { heading: "Start with what you already love", text: "Think about smells that make you happy: fresh flowers, a cup of chai, rain on warm earth, clean laundry. These are clues. Florals like Blush Petal and Peony Haze suit people who love gardens; warm scents like Soft Amber suit lovers of cosy evenings." },
      { heading: "Test on skin, not paper", text: "Perfume changes as it meets your skin. Spray one scent on each wrist and live with it for a few hours. The opening is only the first chapter: the heart and base notes are what you will wear all day." },
      { heading: "Give it time", text: "Our Discovery Set exists for exactly this reason. Wear one scent a day for five days, then go back to the one you kept thinking about. That's usually your answer." },
    ],
  },
  {
    slug: "how-to-layer-fragrance",
    title: "How to layer fragrance",
    category: "Guides",
    teaser: "Build a scent that's entirely your own, one soft layer at a time.",
    readTime: "4 min read",
    date: "14 November 2026",
    photo: photos.silk,
    tile: "#ebc4c9",
    body: [
      { text: "Layering is the art of wearing two or more scents together to create something unique. It sounds complicated, but the rules are simple." },
      { heading: "Lightest first", text: "Begin with the lightest texture, a body mist, then follow with eau de parfum. Our Rose Milk body mist under Midnight Bloom is a quiet favourite in the studio." },
      { heading: "Share a note", text: "Scents that share a note blend beautifully. Peony Haze and Blush Petal both have peony at the heart, so they layer without clashing." },
      { heading: "Less is more", text: "Two scents are usually enough. Spray each once, let them dry, and see how they settle together over the next hour." },
    ],
  },
  {
    slug: "the-flowers-behind-peony-haze",
    title: "The flowers behind Peony Haze",
    category: "Ingredients",
    teaser: "Why peony, a flower that refuses to give up its oil, sits at our heart.",
    readTime: "6 min read",
    date: "2 November 2026",
    photo: photos.rose,
    tile: "#f7e3d8",
    body: [
      { text: "Peony is one of perfumery's great paradoxes. It smells extraordinary in the garden, but the flower gives up almost no essential oil. So how do you capture it?" },
      { heading: "Recreating a flower", text: "Perfumers rebuild the scent of peony from many materials: rosy, fresh and slightly citrus facets that together create the impression of a fresh-cut bloom. Our accord took eleven versions to get right." },
      { heading: "Lifted by lychee", text: "We pair peony with dewy lychee and freesia for lightness, and wrap it in cashmere musk so it lingers softly on skin rather than shouting." },
      { text: "The result is Peony Haze: airy, rosy and quietly addictive, the scent of a garden in morning mist." },
    ],
  },
  {
    slug: "scent-and-memory",
    title: "Scent and memory",
    category: "Stories",
    teaser: "Why a single breath of perfume can carry you back years in a second.",
    readTime: "4 min read",
    date: "20 October 2026",
    photo: photos.linen,
    tile: "#e8d5de",
    body: [
      { text: "Have you ever caught a passing scent and suddenly been somewhere else entirely, a grandmother's cupboard, a summer holiday, a first date? You're not imagining it." },
      { heading: "A direct line", text: "Smell is processed close to the parts of the brain linked with emotion and memory. That is why scent memories feel so vivid and arrive so suddenly." },
      { heading: "Make new memories", text: "Wearing a fragrance during an important moment, a wedding, a trip, a new job, ties that scent to the memory forever. Years later, one spray can take you right back." },
    ],
  },
  {
    slug: "caring-for-your-perfume",
    title: "Caring for your perfume",
    category: "Care",
    teaser: "Simple habits that keep every bottle smelling beautiful for longer.",
    readTime: "3 min read",
    date: "8 October 2026",
    photo: photos.jasmine,
    tile: "#f5d9d6",
    body: [
      { text: "Fragrance is delicate. Heat, light and air are its biggest enemies, but a few simple habits will keep it smelling as it should." },
      { heading: "Keep it cool and dark", text: "Store bottles away from windows and out of the bathroom, where heat and humidity change the scent. A drawer or wardrobe shelf is ideal." },
      { heading: "Don't rub your wrists", text: "Rubbing breaks down the top notes faster. Spray and let it dry naturally." },
      { heading: "Close the cap", text: "Always replace the cap to stop the fragrance from oxidising." },
    ],
  },
  {
    slug: "refill-reuse-repeat",
    title: "Refill, reuse, repeat",
    category: "Stories",
    teaser: "How our refill programme keeps beautiful glass in use for years.",
    readTime: "3 min read",
    date: "24 September 2026",
    photo: photos.starJasmine,
    tile: "#ebc4c9",
    body: [
      { text: "Every Blush & Bloom bottle is designed to be refilled. The glass is heavy, beautiful and made to last, so it seemed wrong to make it disposable." },
      { heading: "How it works", text: "When your bottle is empty, order a refill pouch from the product page. Unscrew the spray head, pour, and screw it back on. Refills cost less than a new bottle." },
      { heading: "Send it back", text: "Finished with a bottle for good? Send it back to our studio with any order and we'll clean and reuse it." },
    ],
  },
];

export const journalCategories: ("All" | JournalCategory)[] = ["All", "Guides", "Ingredients", "Stories", "Care"];
export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
