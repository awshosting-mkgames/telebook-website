import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getOrders } from "../payment.js";
import Summary from "../Summary.jsx";

export default function OrderSuccess() {
  const { orderId } = useParams();
  const order = getOrders().find((o) => o.orderId === orderId);

  if (!order) return <Navigate to="/orders" replace />;

  const c = order.customer;
  return (
    <div className="card narrow">
      <h1 className="ok">✓ Payment successful</h1>
      <p>Thank you, {c.name}. Your order has been placed.</p>
      <p className="muted">
        Order ID: {order.orderId}<br />
        Payment ID: {order.paymentId}
      </p>
      <Summary lines={order.items} shipping={order.shipping} total={order.total} />
      <h2>Delivering to</h2>
      <p>{c.address}, {c.city}, {c.state} - {c.pincode}<br />{c.phone}</p>
      <div className="actions">
        <Link className="btn" to="/">Continue shopping</Link>
        <Link className="btn outline" to="/orders">My orders</Link>
      </div>
    </div>
  );
}
