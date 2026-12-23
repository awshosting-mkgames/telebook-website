import React from "react";
import { rupees } from "./products.js";

export default function Summary({ lines, shipping, total }) {
  return (
    <table className="summary">
      <tbody>
        {lines.map((l) => (
          <tr key={l.id}><td>{l.name} × {l.qty}</td><td>{rupees(l.price * l.qty)}</td></tr>
        ))}
        <tr><td>Shipping</td><td>{shipping ? rupees(shipping) : "Free"}</td></tr>
        <tr className="total"><td>Total</td><td>{rupees(total)}</td></tr>
      </tbody>
    </table>
  );
}
