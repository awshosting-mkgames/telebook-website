import React from "react";
import { Link } from "react-router-dom";
import { SHOP } from "../config.js";
import { SHIPPING, rupees } from "../products.js";

// Razorpay activation ke liye zaroori pages. Din/shart (cancel, refund,
// delivery) business ke hisaab se confirm karke badlein.

const Email = () => <a href={`mailto:${SHOP.email}`}>{SHOP.email}</a>;

const Page = ({ title, children }) => (
  <article className="card narrow policy">
    <h1>{title}</h1>
    <p className="muted">Last updated: {SHOP.policyDate}</p>
    {children}
    <h2>Contact</h2>
    <p>{SHOP.legalName}, {SHOP.address}. Email: <Email /></p>
  </article>
);

export const ContactUs = () => (
  <article className="card narrow policy">
    <h1>Contact Us</h1>
    <p>Questions about an order, payment or refund? Write to us and include your order ID.</p>
    <h2>Business name</h2>
    <p>{SHOP.legalName}</p>
    <h2>Address</h2>
    <p>{SHOP.address}</p>
    <h2>Email</h2>
    <p><Email /></p>
    {SHOP.phone && (
      <>
        <h2>Phone</h2>
        <p><a href={`tel:${SHOP.phone}`}>{SHOP.phone}</a></p>
      </>
    )}
    <h2>Grievance Officer</h2>
    <p>{SHOP.grievanceOfficer}, <Email /></p>
    <p>We reply within 2 business days.</p>
  </article>
);

export const Terms = () => (
  <Page title="Terms & Conditions">
    <p>
      This website is operated by {SHOP.legalName}. By browsing {SHOP.name} or placing an order you
      agree to these terms.
    </p>
    <h2>Orders</h2>
    <ul>
      <li>You must be 18 or older, or order with a parent or guardian's consent.</li>
      <li>You must give a correct name, phone number, email and delivery address.</li>
      <li>An order is confirmed only after payment is successfully verified.</li>
      <li>We may cancel an order for unavailable stock, a pricing error or suspected fraud. Any amount paid is refunded in full.</li>
    </ul>
    <h2>Prices and payment</h2>
    <p>
      All prices are in Indian Rupees (INR) and include applicable taxes. Shipping is shown before
      you pay. Payments are processed by Razorpay; we do not see or store your card, UPI PIN or
      bank password.
    </p>
    <h2>Products</h2>
    <p>Product images are illustrations. Small differences in colour or finish are possible.</p>
    <h2>Delivery, cancellation and refunds</h2>
    <p>
      See our <Link to="/shipping-policy">Shipping Policy</Link> and{" "}
      <Link to="/cancellation-refund">Cancellation &amp; Refund Policy</Link>.
    </p>
    <h2>Liability and law</h2>
    <p>
      To the extent permitted by law, our liability for any order is limited to the amount paid for
      it. These terms are governed by the laws of India, with courts in Haryana having
      jurisdiction.
    </p>
  </Page>
);

export const Privacy = () => (
  <Page title="Privacy Policy">
    <p>
      This policy covers the {SHOP.name} website. The Telebook messaging app has its{" "}
      <Link to="/privacy">own privacy policy</Link>.
    </p>
    <h2>What we collect</h2>
    <ul>
      <li>Name, mobile number, email and delivery address that you enter at checkout.</li>
      <li>The items, amount, order ID and payment ID of your order.</li>
      <li>Technical data such as IP address, used to protect the service from abuse.</li>
    </ul>
    <h2>How we use it</h2>
    <p>To take payment, deliver your order, handle refunds, answer support requests and prevent fraud.</p>
    <h2>Who we share it with</h2>
    <p>
      Razorpay (payment processing, which also keeps your order details) and delivery partners who
      need your address and phone number. We share data with authorities only when the law requires
      it. We do not sell your data.
    </p>
    <h2>Stored in your browser</h2>
    <p>
      Your cart and order history, including delivery details, are saved in this browser's local
      storage. Clearing your browser data removes them. Razorpay may set its own cookies.
    </p>
    <h2>Retention and your rights</h2>
    <p>
      We keep order records as long as tax and accounting laws require. To access, correct or delete
      your data, email <Email />.
    </p>
  </Page>
);

export const Refunds = () => (
  <Page title="Cancellation & Refund Policy">
    <h2>Cancellation</h2>
    <p>
      You can cancel an order within 24 hours of placing it, if it has not been shipped. Email us
      with your order ID. The full amount is refunded.
    </p>
    <h2>Returns and replacement</h2>
    <p>
      If a product arrives damaged, defective or different from what you ordered, email us within 7
      days of delivery with your order ID and photos. We will replace it or refund you. Products
      must be unused, with their original packaging and accessories.
    </p>
    <h2>Refund timeline</h2>
    <p>
      Approved refunds are made to the original payment method within 5–7 business days. Your bank
      may take additional time to show the amount.
    </p>
    <h2>Failed payments</h2>
    <p>
      If money was deducted but the order was not confirmed, it is normally reversed automatically
      within 5–7 business days. If it is not, contact us with your payment ID.
    </p>
  </Page>
);

export const Shipping = () => (
  <Page title="Shipping Policy">
    <ul>
      <li>We deliver within India only.</li>
      <li>Orders are dispatched within 2 business days.</li>
      <li>Delivery usually takes 3–7 business days after dispatch.</li>
      <li>Shipping is free on orders of {rupees(SHIPPING.freeAbove)} or more; otherwise {rupees(SHIPPING.fee)}.</li>
      <li>Tracking details are sent to your email or phone once the order is dispatched.</li>
    </ul>
  </Page>
);
