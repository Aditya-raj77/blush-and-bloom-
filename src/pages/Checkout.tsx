import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { inr, PROMO } from "../data/products";
import { Breadcrumb, Icon } from "../components/ui";
import { useStore } from "../store/store";

const states = ["Andhra Pradesh", "Delhi", "Goa", "Gujarat", "Haryana", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal", "Other"];

export default function Checkout() {
  const s = useStore();
  const nav = useNavigate();
  const [payment, setPayment] = useState("UPI");
  const [gift, setGift] = useState(false);
  const [placing, setPlacing] = useState(false);

  if (!s.lines.length)
    return (
      <section className="page-head center">
        <div className="container narrow">
          <h1>Your bag is empty</h1>
          <p className="lead">Add a scent or two, then come back to check out.</p>
          <Link to="/shop" className="btn">
            Shop the collection
          </Link>
        </div>
      </section>
    );

  return (
    <section className="checkout-page">
      <div className="container">
        <Breadcrumb trail={[{ label: "Home", to: "/" }, { label: "Bag" }, { label: "Checkout" }]} />
        <div className="checkout-grid">
          <form
            className="form checkout-form"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              setPlacing(true);
              setTimeout(() => {
                s.setOrder({
                  id: "BB-" + Math.floor(100000 + Math.random() * 900000),
                  name: String(f.get("name")),
                  email: String(f.get("email")),
                  city: String(f.get("city")),
                  payment,
                  lines: s.lines.map((l) => ({ name: l.product.name, size: l.size, qty: l.qty, price: l.price })),
                  subtotal: s.subtotal,
                  discount: s.discount,
                  shipping: s.shipping,
                  total: s.total,
                });
                s.clear();
                nav("/order-confirmed");
              }, 1400);
            }}
          >
            <h1>Checkout</h1>
            <div className="demo-note">
              <Icon name="lock" size={15} /> This is a demo checkout. No payment is taken and no order is sent — use any test details.
            </div>
            <fieldset>
              <legend>
                <span>1</span> Contact
              </legend>
              <div className="row">
                <label>
                  Full name
                  <input name="name" required autoComplete="name" />
                </label>
                <label>
                  Phone
                  <input name="phone" required inputMode="tel" pattern="[0-9+ ]{10,14}" placeholder="98765 43210" />
                </label>
              </div>
              <label>
                Email
                <input name="email" type="email" required autoComplete="email" />
              </label>
            </fieldset>
            <fieldset>
              <legend>
                <span>2</span> Delivery
              </legend>
              <label>
                Address
                <input name="address" required autoComplete="street-address" placeholder="House no., street, area" />
              </label>
              <div className="row three">
                <label>
                  City
                  <input name="city" required />
                </label>
                <label>
                  State
                  <select name="state" defaultValue="Tamil Nadu">
                    {states.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                <label>
                  PIN code
                  <input name="pin" required inputMode="numeric" pattern="[0-9]{6}" placeholder="600001" />
                </label>
              </div>
              <label className="check">
                <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} />
                <span>This is a gift — add complimentary gift wrap and a handwritten note</span>
              </label>
              {gift && (
                <label>
                  Gift message
                  <textarea name="note" rows={3} maxLength={200} placeholder="Happy birthday, with love…" />
                </label>
              )}
            </fieldset>
            <fieldset>
              <legend>
                <span>3</span> Payment
              </legend>
              <div className="pay-options">
                {[
                  { id: "UPI", sub: "GPay, PhonePe, Paytm" },
                  { id: "Card", sub: "Credit or debit card" },
                  { id: "Net banking", sub: "All major banks" },
                  { id: "Cash on delivery", sub: "Pay when it arrives" },
                ].map((m) => (
                  <label key={m.id} className={payment === m.id ? "is-active" : ""}>
                    <input type="radio" name="payment" value={m.id} checked={payment === m.id} onChange={() => setPayment(m.id)} />
                    <strong>{m.id}</strong>
                    <small>{m.sub}</small>
                  </label>
                ))}
              </div>
              <p className="fine left">In the live store, this step hands off to a secure payment gateway such as Razorpay.</p>
            </fieldset>
            <button className={`btn btn-lg btn-block ${placing ? "is-loading" : ""}`} disabled={placing}>
              {placing ? "Placing your order…" : `Place order · ${inr(s.total)}`}
            </button>
          </form>

          <aside className="summary">
            <h2>Order summary</h2>
            {s.lines.map((l) => (
              <div className="sum-line" key={l.key}>
                <span className="sum-img" style={{ background: l.product.tile }}>
                  <img src={l.product.image} alt="" />
                  <b>{l.qty}</b>
                </span>
                <span>
                  {l.product.name}
                  <small>{l.size}</small>
                </span>
                <strong>{inr(l.qty * l.price)}</strong>
              </div>
            ))}
            {!s.promoApplied && (
              <button className="link" onClick={() => s.notify(s.applyPromo(PROMO.code) ? `${PROMO.code} applied — ${PROMO.percent}% off` : "")}>
                Have a code? Apply {PROMO.code} for {PROMO.percent}% off
              </button>
            )}
            <dl className="totals">
              <div>
                <dt>Subtotal</dt>
                <dd>{inr(s.subtotal)}</dd>
              </div>
              {s.discount > 0 && (
                <div>
                  <dt>Discount ({PROMO.code})</dt>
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
            <ul className="perks">
              <li>
                <Icon name="truck" size={16} /> Dispatched in 1–2 working days
              </li>
              <li>
                <Icon name="gift" size={16} /> Free 2 ml sample with every order
              </li>
              <li>
                <Icon name="refill" size={16} /> 14-day returns on unopened items
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function OrderConfirmed() {
  const { order } = useStore();
  if (!order)
    return (
      <section className="page-head center">
        <div className="container narrow">
          <h1>No recent order</h1>
          <Link to="/shop" className="btn">
            Shop the collection
          </Link>
        </div>
      </section>
    );
  return (
    <section className="confirm">
      <div className="petals" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.35}s`, animationDuration: `${4 + (i % 4)}s` }} />
        ))}
      </div>
      <div className="container narrow center">
        <span className="sent-icon">
          <Icon name="check" size={30} />
        </span>
        <span className="eyebrow">Order {order.id}</span>
        <h1>Thank you, {order.name.split(" ")[0]}!</h1>
        <p className="lead">
          Your order is blooming. A confirmation would be sent to {order.email}, and your parcel would reach {order.city} in 2–5 working days.
        </p>
        <div className="confirm-card">
          {order.lines.map((l) => (
            <div key={l.name + l.size}>
              <span>
                {l.qty} × {l.name} <small>{l.size}</small>
              </span>
              <strong>{inr(l.qty * l.price)}</strong>
            </div>
          ))}
          {order.discount > 0 && (
            <div>
              <span>Discount</span>
              <strong>−{inr(order.discount)}</strong>
            </div>
          )}
          <div>
            <span>Shipping</span>
            <strong>{order.shipping ? inr(order.shipping) : "Free"}</strong>
          </div>
          <div className="grand">
            <span>Paid via {order.payment}</span>
            <strong>{inr(order.total)}</strong>
          </div>
        </div>
        <Link to="/shop" className="btn btn-lg">
          Continue shopping
        </Link>
        <p className="fine">This was a demo checkout. No payment was taken and no order was sent.</p>
      </div>
    </section>
  );
}
