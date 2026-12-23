import React from "react";
import { Link } from "react-router-dom";
import { getOrders } from "../payment.js";
import { rupees } from "../products.js";

export default function Orders() {
  const orders = getOrders();

  return (
    <>
      <h1>My orders</h1>
      <p className="muted">Orders placed from this browser.</p>
      {!orders.length && (
        <div className="card empty">
          <p>No orders yet.</p>
          <Link className="btn" to="/">Start shopping</Link>
        </div>
      )}
      {orders.map((o) => (
        <Link className="card line" to={`/order-success/${o.orderId}`} key={o.orderId}>
          <div className="grow">
            <strong>{o.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}</strong>
            <p className="muted">{new Date(o.date).toLocaleDateString("en-IN", { dateStyle: "medium" })} · {o.orderId}</p>
          </div>
          <strong>{rupees(o.total)}</strong>
        </Link>
      ))}
    </>
  );
}
