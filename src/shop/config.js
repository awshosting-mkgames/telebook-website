// Shop ki business details — policy aur contact pages yahin se padhte hain.
// Razorpay approval: yeh naam WAHI hona chahiye jo Razorpay account me diya hai.
// Poori website, policy pages aur payment popup isi ek naam ko dikhate hain.
const BUSINESS_NAME = "Telebook Services";

export const SHOP = {
  name: BUSINESS_NAME,
  legalName: BUSINESS_NAME,
  address: "Bapda Bhut Majra Road, Ladwa, Haryana 136132, India",
  email: "telebookservices@gmail.com",
  phone: "", // TODO: business phone number (Razorpay Contact Us page par zaroori)
  grievanceOfficer: "Vijay",
  policyDate: "December 23, 2026",
};

// Dev me "" → Vite proxy (vite.config.js). Production me live API.
// VITE_API_BASE_URL se dono override ho sakte hain.
export const API_BASE =
  import.meta.env.VITE_API_BASE_URL ??
  (import.meta.env.DEV ? "" : "https://api.telebookservices.com");
