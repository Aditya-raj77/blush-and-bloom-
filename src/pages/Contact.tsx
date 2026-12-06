import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { bySlug } from "../data/products";
import { Accordion, Botanical, Breadcrumb, Icon, Reveal } from "../components/ui";
import { useStore } from "../store/store";

// Replace with the brand's real contact details.
const contact = {
  email: "hello@blushandbloom.in",
  phone: "+91 98765 43210",
  address: "Blush & Bloom Studio, Chennai, Tamil Nadu",
  hours: "Mon–Sat, 10 am – 7 pm IST",
};

export const faqs = [
  { q: "How long does shipping take?", a: "We dispatch within 1–2 working days. Delivery takes 2–5 working days across India, depending on your location. You'll receive tracking by email and SMS." },
  { q: "Can I return a fragrance?", a: "Unopened products can be returned within 14 days of delivery for a full refund. If you've opened a bottle and it isn't right for you, write to us — we'll always try to help, and the Discovery Set is a great way to try first." },
  { q: "Do you offer refills?", a: "Yes. Every eau de parfum has a refill pouch that costs 25% less than a new bottle. Simply unscrew the spray head, pour, and screw it back on." },
  { q: "Do you ship internationally?", a: "Right now we ship across India. International shipping is coming soon — join the Bloom list to hear first." },
  { q: "Are your perfumes vegan and cruelty-free?", a: "Yes. All our fragrances are vegan, never tested on animals and made without parabens or phthalates." },
];

export default function Contact() {
  const { notify } = useStore();
  const [sent, setSent] = useState<string | null>(null);
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#faq") setTimeout(() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" }), 300);
  }, [hash]);
  return (
    <>
      <section className="page-head">
        <div className="container">
          <Breadcrumb trail={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <h1 className="fade-up">Say hello</h1>
          <p className="lead fade-up" style={{ animationDelay: "120ms" }}>
            Questions about a scent, an order or a gift? We would love to hear from you.
          </p>
          <div className="contact-grid">
            <div className="fade-up" style={{ animationDelay: "220ms" }}>
              {sent ? (
                <div className="sent">
                  <span className="sent-icon">
                    <Icon name="check" size={28} />
                  </span>
                  <h2>Thank you, {sent}!</h2>
                  <p>Your message has bloomed its way to us. We usually reply within one working day.</p>
                  <button className="btn btn-ghost" onClick={() => setSent(null)}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  className="form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const name = String(new FormData(e.currentTarget).get("name")).split(" ")[0];
                    setSent(name);
                    notify("Message sent (demo)");
                  }}
                >
                  <label>
                    Name
                    <input name="name" required autoComplete="name" />
                  </label>
                  <label>
                    Email
                    <input name="email" type="email" required autoComplete="email" />
                  </label>
                  <label>
                    Subject
                    <select name="subject" defaultValue="A question about a scent">
                      <option>A question about a scent</option>
                      <option>My order</option>
                      <option>Gifting &amp; corporate orders</option>
                      <option>Something else</option>
                    </select>
                  </label>
                  <label>
                    Message
                    <textarea name="message" rows={6} required />
                  </label>
                  <button className="btn btn-lg">Send message</button>
                </form>
              )}
            </div>
            <aside className="visit fade-up" style={{ animationDelay: "320ms" }}>
              <span className="eyebrow">Visit or write</span>
              <ul>
                <li>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
                <li>
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
                </li>
                <li>{contact.address}</li>
                <li>{contact.hours}</li>
              </ul>
              <div className="visit-tile">
                <Botanical kind="peony" className="v-bot" />
                <img src={bySlug("peony-haze")!.image} alt="" />
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="band band-peach" id="faq">
        <div className="container narrow">
          <Reveal className="section-head center">
            <h2>Frequently asked questions</h2>
          </Reveal>
          <Accordion items={faqs} />
        </div>
      </section>
    </>
  );
}
