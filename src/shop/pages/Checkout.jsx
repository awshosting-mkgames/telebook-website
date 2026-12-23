import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext.jsx";
import { pay } from "../payment.js";
import { rupees } from "../products.js";
import Summary from "../Summary.jsx";

const FIELDS = [
  { name: "name", label: "Full name", autoComplete: "name", maxLength: 80 },
  { name: "phone", label: "Mobile number", type: "tel", autoComplete: "tel-national", maxLength: 10, pattern: "[6-9][0-9]{9}", title: "10 digit Indian mobile number" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 120, pattern: "\\S+@\\S+\\.\\S+" },
  { name: "address", label: "Address (house no, street, area)", autoComplete: "street-address", maxLength: 250, wide: true },
  { name: "city", label: "City", autoComplete: "address-level2", maxLength: 60 },
  { name: "state", label: "State", autoComplete: "address-level1", maxLength: 60 },
  { name: "pincode", label: "PIN code", inputMode: "numeric", autoComplete: "postal-code", maxLength: 6, pattern: "[0-9]{6}", title: "6 digit PIN code" },
];

export default function Checkout() {
  const { lines, shipping, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  // `done` — clear() ke baad khali cart wala redirect success page ko na roke
  if (!lines.length && !done) return <Navigate to="/cart" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const customer = Object.fromEntries(FIELDS.map((f) => [f.name, (form[f.name] || "").trim()]));
      const order = await pay({ lines, customer });
      if (!order) return setError("Payment was not completed. You can try again.");
      setDone(true);
      clear();
      navigate(`/order-success/${order.orderId}`, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h1>Checkout</h1>
      <div className="split">
        <form className="card" onSubmit={submit}>
          <h2>Delivery details</h2>
          <div className="fields">
            {FIELDS.map(({ name, label, wide, ...input }) => (
              <label key={name} className={wide ? "wide" : ""}>
                {label}
                <input
                  {...input}
                  required
                  value={form[name] || ""}
                  onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                />
              </label>
            ))}
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn full" disabled={busy}>
            {busy ? "Please wait…" : `Pay ${rupees(total)}`}
          </button>
          <p className="muted">
            By paying you agree to our <Link to="/shop/terms">Terms</Link> and{" "}
            <Link to="/cancellation-refund">Cancellation &amp; Refund Policy</Link>.
          </p>
        </form>
        <aside className="card">
          <h2>Order summary</h2>
          <Summary lines={lines} shipping={shipping} total={total} />
          <Link to="/cart">Edit cart</Link>
        </aside>
      </div>
    </>
  );
}
