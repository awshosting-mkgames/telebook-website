import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext.jsx";
import { rupees, MAX_QTY } from "../products.js";
import Qty from "../Qty.jsx";
import Summary from "../Summary.jsx";

export default function Cart() {
  const { lines, shipping, total, setQty } = useCart();

  if (!lines.length) {
    return (
      <div className="card empty">
        <h1>Your cart is empty</h1>
        <Link className="btn" to="/">Continue shopping</Link>
      </div>
    );
  }

  return (
    <>
      <h1>Your cart</h1>
      <div className="split">
        <div>
          {lines.map((l) => (
            <div className="card line" key={l.id}>
              <img className="mini" src={l.image} alt={l.name} />
              <div className="grow">
                <Link to={`/product/${l.id}`}><strong>{l.name}</strong></Link>
                <p className="muted">{rupees(l.price)} each</p>
              </div>
              <Qty value={l.qty} max={MAX_QTY} onChange={(n) => setQty(l.id, n)} />
              <button className="link danger" onClick={() => setQty(l.id, 0)}>Remove</button>
            </div>
          ))}
        </div>
        <aside className="card">
          <h2>Order summary</h2>
          <Summary lines={lines} shipping={shipping} total={total} />
          <Link className="btn full" to="/checkout">Proceed to checkout</Link>
        </aside>
      </div>
    </>
  );
}
