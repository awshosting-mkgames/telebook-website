import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../ProductCard.jsx";
import { PRODUCTS, CATEGORIES, SHIPPING, findProduct, rupees } from "../products.js";

const SORTS = {
  featured: () => 0,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
};

export default function Store() {
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState("featured");
  const category = params.get("category") || "";
  const query = (params.get("q") || "").trim().toLowerCase();

  const list = PRODUCTS.filter(
    (p) =>
      (!category || p.category === category) &&
      (!query || `${p.name} ${p.category} ${p.tagline}`.toLowerCase().includes(query))
  ).sort(SORTS[sort]);

  const home = !category && !query;
  const showAll = () => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {home && (
        <>
          <section className="hero">
            <div>
              <span className="eyebrow">Work and gaming accessories</span>
              <h1>Upgrade your desk setup</h1>
              <p>Keyboards, mice, audio and video gear, delivered across India.</p>
              <div className="actions">
                <button className="btn light" onClick={showAll}>Shop now</button>
                <Link className="btn ghost" to="/product/keyboard">
                  Keyboard at {rupees(findProduct("keyboard").price)}
                </Link>
              </div>
            </div>
            <img src="/products/keyboard.jpg" alt="Keyboard with RGB backlight" />
          </section>

          <section className="perks">
            <div><strong>Free shipping</strong><span>On orders of {rupees(SHIPPING.freeAbove)}+</span></div>
            <div><strong>Secure payment</strong><span>UPI, cards, net banking</span></div>
            <div><strong>7 day replacement</strong><span>For damaged or defective items</span></div>
            <div><strong>Email support</strong><span>Reply within 2 business days</span></div>
          </section>

          <h2 className="section-title">Shop by category</h2>
          <div className="categories">
            {CATEGORIES.map((c) => {
              const items = PRODUCTS.filter((p) => p.category === c);
              return (
                <Link key={c} to={`/?category=${encodeURIComponent(c)}`} className="category">
                  <img src={items[0].image} alt="" />
                  <span>
                    <strong>{c}</strong>
                    {items.length} {items.length === 1 ? "product" : "products"}
                  </span>
                </Link>
              );
            })}
          </div>
        </>
      )}

      <div className="toolbar" id="products">
        <h2 className="section-title">
          {query ? `Results for “${params.get("q")}”` : category || "All products"}
        </h2>
        <div className="row">
          {!home && <button className="link" onClick={() => setParams({})}>Clear filter</button>}
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>

      {list.length ? (
        <div className="grid">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="card empty">No products found.</div>
      )}
    </>
  );
}
