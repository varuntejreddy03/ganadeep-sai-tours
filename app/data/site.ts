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
  hours: "Open 24/7, 365 days",
  hoursShort: "Open 24/7",
  instagram: "https://www.instagram.com/ganadeep_sai_tours",
  facebook: "",
  linkedin: "",
  // TODO: confirm the live domain with the client
  siteUrl: "https://www.ganadeepsaitours.in",
};

export const navLinks: { to: string; label: string }[] = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/fleet", label: "Fleet" },
  { to: "/packages", label: "Packages" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export const howItWorks: { step: string; title: string; text: string }[] = [
  { step: "01", title: "Send your trip", text: "Pickup, drop, date, time and how many people." },
  { step: "02", title: "Get your fare", text: "We suggest a vehicle and confirm the fare before you book." },
  { step: "03", title: "Get picked up", text: "Your driver arrives at the agreed time and place." },
];

export const facts = [
  site.hours,
  "AC vehicles, 4 to 20 seats",
  "Airport pickups at RGIA",
  "Based in KPHB Colony",
];
