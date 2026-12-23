// Policy pages ko asli HTML banata hai (vite build ke baad chalta hai).
// Play Store / Razorpay ke checker JavaScript na bhi chalayein to poora
// text unhe dikhe — sirf khali <div id="root"> nahi.
import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const outDir = path.resolve(process.argv[2] || "dist");
const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

// SSR me react-router ki useLayoutEffect warning bekaar ka shor hai
const realError = console.error;
console.error = (msg, ...rest) => String(msg).includes("useLayoutEffect does nothing") || realError(msg, ...rest);

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
try {
  const load = (file) => vite.ssrLoadModule(file);
  const { MemoryRouter } = await load("react-router-dom");
  const privacy = (await load("/src/pages/PrivacyPolicy.jsx")).default;
  const terms = (await load("/src/pages/TermsAndConditions.jsx")).default;
  const about = (await load("/src/pages/AboutApp.jsx")).default;
  const remove = (await load("/src/pages/DeleteAccount.jsx")).default;
  const shop = await load("/src/shop/pages/Policies.jsx");
  const inShop = (Page) => () => React.createElement("div", { className: "shop" }, React.createElement("main", { className: "wrap" }, React.createElement(Page)));

  const pages = {
    "privacy": ["Telebook – Privacy Policy", privacy],
    "privacy-policy": ["Telebook – Privacy Policy", privacy],
    "terms": ["Telebook – Terms & Conditions", terms],
    "terms-and-conditions": ["Telebook – Terms & Conditions", terms],
    "delete-account": ["Telebook – Delete Account", remove],
    "about": ["Telebook – About", about],
    "contact-us": ["Contact Us", inShop(shop.ContactUs)],
    "shop/terms": ["Shop Terms & Conditions", inShop(shop.Terms)],
    "shop/privacy-policy": ["Shop Privacy Policy", inShop(shop.Privacy)],
    "cancellation-refund": ["Cancellation & Refund Policy", inShop(shop.Refunds)],
    "shipping-policy": ["Shipping Policy", inShop(shop.Shipping)],
  };

  for (const [route, [title, Page]] of Object.entries(pages)) {
    const body = renderToStaticMarkup(React.createElement(MemoryRouter, null, React.createElement(Page)));
    const html = template
      .replace(/<title>.*?<\/title>/, () => `<title>${title.replace(/&/g, "&amp;")}</title>`)
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    const dir = path.join(outDir, route);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
  }
  console.log(`prerendered ${Object.keys(pages).length} pages`);
} finally {
  await vite.close();
}
