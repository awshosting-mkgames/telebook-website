import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext.jsx";
import { rupees } from "./products.js";

export default function ProductCard({ product: p }) {
  const { add, lines } = useCart();

  return (
    <article className="product">
      <Link to={`/product/${p.id}`} className="photo">
        <img src={p.image} alt={p.name} loading="lazy" />
      </Link>
      <div className="info">
        <span className="tag">{p.category}</span>
        <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
        <p className="muted">{p.tagline}</p>
        <strong className="price">{rupees(p.price)}</strong>
        {lines.some((l) => l.id === p.id) ? (
          <Link className="btn outline full" to="/cart">Go to cart</Link>
        ) : (
          <button className="btn full" onClick={() => add(p.id)}>Add to cart</button>
        )}
      </div>
    </article>
  );
}
