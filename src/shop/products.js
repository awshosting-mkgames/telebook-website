// Static catalogue — sirf dikhane ke liye. Asli daam backend
// (src/config/shopProducts.js) tay karta hai: badlein to DONO jagah badlein.
export const PRODUCTS = [
  {
    id: "mouse",
    category: "Computer Accessories",
    image: "/products/mouse.jpg",
    name: "Wireless Mouse",
    price: 599,
    tagline: "Silent clicks, smooth tracking",
    description: "A comfortable 2.4 GHz wireless mouse with a USB receiver and quiet buttons for work and study.",
    features: ["2.4 GHz wireless with USB receiver", "Adjustable DPI up to 1600", "Silent left and right buttons", "Runs on 1 AA battery"],
  },
  {
    id: "keyboard",
    category: "Computer Accessories",
    image: "/products/keyboard.jpg",
    name: "Mechanical Keyboard",
    price: 2499,
    tagline: "Tactile keys with backlight",
    description: "A compact mechanical keyboard with tactile switches, backlight and a detachable USB-C cable.",
    features: ["Tactile mechanical switches", "RGB backlight", "Detachable USB-C cable", "Compact 87-key layout"],
  },
  {
    id: "headphones",
    category: "Audio",
    image: "/products/headphones.jpg",
    name: "Bluetooth Headphones",
    price: 1799,
    tagline: "Over-ear, up to 30 hours",
    description: "Soft over-ear headphones with deep bass, a built-in mic and long battery life.",
    features: ["Bluetooth 5.3", "Up to 30 hours playback", "Built-in microphone", "Foldable design"],
  },
  {
    id: "webcam",
    category: "Video",
    image: "/products/webcam.jpg",
    name: "Full HD Webcam",
    price: 1499,
    tagline: "1080p video calls",
    description: "A 1080p USB webcam with a built-in microphone and a clip that fits most screens.",
    features: ["1080p at 30 fps", "Built-in microphone", "Plug and play USB", "Universal screen clip"],
  },
  {
    id: "speaker",
    category: "Audio",
    image: "/products/speaker.jpg",
    name: "Portable Speaker",
    price: 999,
    tagline: "Small size, big sound",
    description: "A pocket-friendly Bluetooth speaker with clear sound and a splash-resistant body.",
    features: ["Bluetooth 5.0", "Up to 10 hours playback", "Splash resistant", "USB-C charging"],
  },
  {
    id: "mousepad",
    category: "Computer Accessories",
    image: "/products/mousepad.jpg",
    name: "Mouse Pad",
    price: 349,
    tagline: "Smooth surface, non-slip base",
    description: "A standard-size mouse pad with a smooth cloth surface and a non-slip rubber base.",
    features: ["Standard size", "Smooth cloth surface", "Non-slip rubber base", "Easy to wipe clean"],
  },
];

export const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];
export const SHIPPING = { fee: 49, freeAbove: 999 };
export const MAX_QTY = 5;

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const rupees = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
