import { API_BASE, SHOP } from "./config.js";

const ORDERS_KEY = "tb-shop-orders";
const SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

async function post(path, body) {
  let res;
  try {
    res = await fetch(`${API_BASE}/api/shop${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Could not reach the server. Check your internet connection and try again.");
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.success) {
    throw new Error(json.message || "Something went wrong. Please try again.");
  }
  return json.data;
}

const loadCheckout = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.onload = resolve;
    script.onerror = () => {
      script.remove();
      reject(new Error("Could not load the payment window. Please try again."));
    };
    document.body.appendChild(script);
  });

export const getOrders = () => {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
  } catch {
    return [];
  }
};

/**
 * Order → Razorpay popup → server par signature verify.
 * Success par order return karta hai; popup band karne par null.
 */
export async function pay({ lines, customer }) {
  await loadCheckout();
  const order = await post("/order", {
    items: lines.map(({ id, qty }) => ({ id, qty })),
    customer,
  });

  const response = await new Promise((resolve) => {
    const checkout = new window.Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amountInPaise,
      currency: order.currency,
      name: SHOP.name,
      description: `${order.items.length} item(s)`,
      prefill: { name: customer.name, email: customer.email, contact: customer.phone },
      theme: { color: "#2563eb" },
      // Fail hone par Razorpay popup me hi "retry" deta hai, isliye yahan sirf
      // success ya popup band hona handle karte hain.
      handler: resolve,
      modal: { ondismiss: () => resolve(null) },
    });
    checkout.open();
  });
  if (!response) return null;

  try {
    await post("/verify", response);
  } catch (err) {
    throw new Error(
      `${err.message} If money was deducted, do not pay again — contact us with payment ID ${response.razorpay_payment_id}.`
    );
  }

  const placed = {
    orderId: order.orderId,
    paymentId: response.razorpay_payment_id,
    date: new Date().toISOString(),
    items: order.items,
    shipping: order.shipping,
    total: order.total,
    customer,
  };
  localStorage.setItem(ORDERS_KEY, JSON.stringify([placed, ...getOrders()].slice(0, 20)));
  return placed;
}
