import React, { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../CartContext.jsx";
import { PRODUCTS, findProduct, rupees, MAX_QTY, SHIPPING } from "../products.js";
import ProductCard from "../ProductCard.jsx";
import Qty from "../Qty.jsx";

export default function ProductPage() {
  const { id } = useParams();
  return <Product key={id} id={id} />;
}

function Product({ id }) {
  const navigate = useNavigate();
  const { add, setQty: setCartQty } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const product = findProduct(id);

  if (!product) return <Navigate to="/" replace />;

  return (
    <>
      <p className="crumbs"><Link to="/">Shop</Link> / {product.name}</p>
      <div className="card detail">
        <div className="photo big">
          <img src={product.image} alt={product.name} />
        </div>
        <div>
          <span className="tag">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="price big">{rupees(product.price)} <small className="muted">inclusive of all taxes</small></p>
          <p>{product.description}</p>
          <ul>
            {product.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <Qty value={qty} max={MAX_QTY} onChange={(n) => setQty(Math.max(1, n))} />
          <div className="actions">
            <button className="btn outline" onClick={() => { add(product.id, qty); setAdded(true); }}>
              Add to cart
            </button>
            <button className="btn" onClick={() => { setCartQty(product.id, qty); navigate("/checkout"); }}>
              Buy now
            </button>
          </div>
          {added && <p className="ok">Added to cart. <Link to="/cart">View cart</Link></p>}
          <ul className="assure">
            <li>Free shipping on orders of {rupees(SHIPPING.freeAbove)} or more</li>
            <li>7 day replacement for damaged or defective items</li>
            <li>Secure payment through Razorpay</li>
          </ul>
        </div>
      </div>

      <h2 className="section-title">You may also like</h2>
      <div className="grid">
        {PRODUCTS.filter((p) => p.id !== product.id)
          .sort((a, b) => (b.category === product.category) - (a.category === product.category))
          .slice(0, 4)
          .map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
