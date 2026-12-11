export const site = {
  name: "Ganadeep Sai Tours & Travels",
  shortName: "Ganadeep Sai Tours",
  phones: ["+91 70957 45037", "+91 99665 55467"],
  primaryPhone: "+91 70957 45037",
  whatsapp: "917095745037",
  // TODO: confirm with client, form said ".co"
  email: "manikantasuri03457@gmail.com",
  address: "KPHB Colony, Hyderabad, Telangana",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=KPHB+Colony+Hyderabad+Telangana",
  // Opens the business on Google Maps, where its reviews are. Swap for the direct review link when the client has it.
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ganadeep+Sai+Tours+and+Travels+KPHB+Colony+Hyderabad",
  hours: "Open 24/7, 365 days",
  hoursShort: "Open 24/7",
  instagram: "https://www.instagram.com/ganadeep_sai_tours",
  facebook: "",
  linkedin: "",
  // TODO: confirm the live domain with the client
  siteUrl: "https://www.ganadeepsaitours.in",
};

export const navLinks: { to: string; label: string; hash?: boolean }[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/fleet", label: "Our Fleet" },
  { to: "/packages", label: "Tour Packages" },
  { to: "/#gallery", label: "Gallery", hash: true },
  { to: "/#reviews", label: "Reviews", hash: true },
  { to: "/contact", label: "Contact" },
];

/** From the client's brief, shown large on the home page. */
export const serving = "Serving Across Andhra Pradesh & Telangana | All India Tourist Services";

/** Five claims the client put in their own design brief. */
export const whyUs = [
  "Well Maintained Vehicles",
  "Professional & Experienced Drivers",
  "Transparent Pricing",
  "24/7 Customer Support",
  "Safe & Hassle-Free Travel",
];

/** Real customer reviews go here (name, text). The section shows a Google link until some are added. */
export const reviews: { name: string; text: string }[] = [];

export const howItWorks: { step: string; title: string; text: string }[] = [
  { step: "01", title: "Send your trip", text: "Pickup, drop, date, time and how many people." },
  { step: "02", title: "Get your fare", text: "We suggest a vehicle and confirm the fare before you book." },
  { step: "03", title: "Get picked up", text: "Your driver arrives at the agreed time and place." },
];
