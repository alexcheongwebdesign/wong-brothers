// Single editable contact config. Phone and address are from Jack's email signature,
// confirmed by Alex (14 Dec 2026) as current; the old wongbros.com contact page is out of date.
export const BRAND = "Wong Brothers Refrigeration";
export const COMPANY = "Wong Brothers Refrigeration Sdn Bhd";
export const PHONE_HREF = "tel:+60340411142";
export const PHONE_LABEL = "+60 3-4041 1142";
export const ADDRESS = "429, Batu 3, Jalan Ipoh, 51200 Kuala Lumpur, Malaysia";
export const HOURS = "Monday to Friday, 8.30am to 6.15pm";
export const WHATSAPP_HREF = "https://wa.me/601118840825";
export const WHATSAPP_LABEL = "+60 11-1884 0825";
export const EMAIL = "info@wongbros.com";
// From WB's previous Contact page (company registration and fax), restored as the brief asks.
export const REGISTRATION = "366710-X";
export const FAX_LABEL = "+60 3-4041 1517";
export const POSTCODE_AREA = "51200 Kuala Lumpur";
// Map search for the street address. No personal data; opens Google Maps.
export const DIRECTIONS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Wong Brothers Refrigeration, 429 Jalan Ipoh, 51200 Kuala Lumpur")}`;
export const WHATSAPP_CHAT_HREF = `${WHATSAPP_HREF}?text=${encodeURIComponent("Hi Wong Brothers Refrigeration, I'd like to ask about a project. What details do you need for a quote?")}`;

// Main navigation: one Solutions menu, then Projects and About. The enquiry page is reached through
// "Request a quote", so it is not repeated here.
export const SOLUTIONS = [
  { label: "Cold rooms", to: "/cold-rooms", d: "Chiller, freezer and blast freezer rooms" },
  { label: "Warehouses and cold chain", to: "/warehouses", d: "Cold stores with conventional, mobile or automated racking" },
  { label: "Refrigeration systems", to: "/refrigeration-systems", d: "Supply, installation, water chillers and process cooling" },
  { label: "By industry", to: "/applications", d: "Restaurants, catering, food processing, distribution, factories" },
  { label: "Clean rooms and specialist spaces", to: "/specialist", d: "Clean rooms, environmental chambers, indoor snow, telecom cabins" },
  { label: "Technical specifications", to: "/technical", d: "Panels, doors and windows" },
] as const;

export const NAV = [
  { label: "Projects", to: "/projects" },
  { label: "About Wong Brothers", to: "/about" },
] as const;

// Live domain, used for social-share images and canonical links.
export const SITE_URL = "https://www.wongbros.com";

// true while the site is a private preview for WB: shows the preview notes, the sample
// brand row and keeps the enquiry form from sending anything. Set to false for launch
// (and remove noindex in src/routes/__root.tsx).
export const PREVIEW = true;

// Quote form delivery once PREVIEW is false. Leave empty and the form hands the enquiry
// to WhatsApp or email (the visitor presses Send there). Paste a Web3Forms access key
// (web3forms.com, registered to WB's enquiry inbox) to send straight from the site.
export const WEB3FORMS_KEY = "";
