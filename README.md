# Blush & Bloom

The Blush & Bloom perfume website, built from the client's Figma frames (Home, Shop, Product, Our Story, Journal, Contact). React + TypeScript + Vite, with React Router, Lenis smooth scrolling and no UI library.

## Run it

You need Node.js 20 or newer (https://nodejs.org). Then, in this folder:

```bash
npm install
npm run dev        # open http://localhost:5173
```

Production build: `npm run build` creates a `dist/` folder you can host anywhere.

**Deploying:** drag the `dist` folder onto Netlify, or import the project on Vercel. SPA routing is already configured (`public/_redirects` for Netlify, `vercel.json` for Vercel), so links like `/product/blush-petal` work on refresh.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, promises, bestsellers, why choose us, scent families, featured ingredient, collection tabs, gift sets, reviews, journal, Instagram, newsletter |
| `/shop` | Collection with scent-family and category filters, sorting, load more (`?family=Floral`, `?category=Candles`) |
| `/product/:slug` | Gallery with zoom, sizes, quantity, add to bag, save, scent story, details, reviews, related |
| `/our-story` | Story, promises, journey timeline, founder note, floral origins, stats |
| `/journal`, `/journal/:slug` | Journal with category filter and six full articles |
| `/contact` | Contact form, details, FAQ |
| `/checkout`, `/order-confirmed` | Demo checkout and order confirmation |

Plus a bag drawer with promo code (`BLOOM10`) and free-shipping meter, search overlay, account modal and a 404 page.

## Where to edit content

| What | File |
| --- | --- |
| Products: names, notes, prices, sizes, tile colours, badges | `src/data/products.ts` |
| Promo code, free-shipping threshold, shipping fee | bottom of `src/data/products.ts` |
| Journal articles | `src/data/journal.ts` |
| Photos | `src/lib/photos.ts` |
| Product bottle / candle / gift-box artwork | `src/lib/art.ts` |
| Founder note, journey years, floral origins | `src/pages/Story.tsx` |
| Contact details and FAQ | `src/pages/Contact.tsx` |
| Colours, fonts, spacing | top of `src/styles.css` (`:root`) |

## Before going live: replace these placeholders

- **Contact details** (`Contact.tsx`): the email, phone and address are examples.
- **Founder note and journey years** (`Story.tsx`): written as a starting point. Use the brand's real story and add the founder's name.
- **Product photography**: products currently use drawn bottle artwork. To use real photos, put them in `public/images/` and set `image: "/images/blush-petal.webp"` on a product.
- **Reviews**: there are no pre-written reviews. Shoppers can write one, and it's saved in their browser. Connect a real reviews service (Judge.me, Yotpo, etc.) for live reviews.
- **Checkout**: a demo. No payment is taken. Connect a payment gateway (e.g. Razorpay) in `src/pages/Checkout.tsx`.
- **Newsletter, contact form, account**: front-end demos. Connect them to an email or CRM service.
