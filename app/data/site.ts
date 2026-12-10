export const site = {
  name: "Ganadeep Sai Tours & Travels",
  shortName: "Ganadeep Sai Tours",
  tagline: "Your Journey, Our Responsibility",
  phones: ["+91 70957 45037", "+91 99665 55467"],
  primaryPhone: "+91 70957 45037",
  whatsapp: "917095745037",
  // TODO: confirm with client — form said ".co"
  email: "manikantasuri03457@gmail.com",
  address: "KPHB Colony, Hyderabad, Telangana",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=KPHB+Colony+Hyderabad+Telangana",
  hours: "Open 24/7 — 365 days",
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

// TODO: confirm numbers with client
export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 5000, suffix: "+", label: "Happy Travellers" },
  { value: 24, suffix: "/7", label: "Support, 365 days" },
  { value: 50, suffix: "+", label: "Destinations" },
  { value: 100, suffix: "%", label: "Safe Rides" },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "How is the fare calculated for a trip?",
    a: "Your fare is quoted upfront on call or WhatsApp before you confirm, based on the vehicle, distance, duration and route. The quote you agree to is the fare you pay for the trip itself — there is no surge pricing and no last-minute change to the agreed fare.",
  },
  {
    q: "Is there a driver allowance (driver bata) to pay?",
    a: "For outstation and multi-day trips, a driver allowance applies in addition to the vehicle fare, to cover the driver's food and stay while away from Hyderabad. The amount is told to you in the quote before you confirm, so it is never a surprise at the end of the trip.",
  },
  {
    q: "Are tolls, parking and state permits included in the fare?",
    a: "Tolls, parking charges and any inter-state permits are charged extra at actual cost, because they depend on the exact route you take. Your driver will show you the toll and parking receipts, and we mention the expected tolls for your route in the quote wherever we can.",
  },
  {
    q: "How much advance do I need to pay to confirm a booking?",
    a: "A small advance confirms your booking and blocks the vehicle for your date. The exact advance amount is confirmed when you book, since it depends on the trip, and the balance is paid at the end of the trip. You can pay the advance by UPI — we never ask for full payment in advance.",
  },
  {
    q: "What is the cancellation policy?",
    a: "If your plans change, tell us as early as you can on call or WhatsApp and we will try to move your trip to another date at no extra cost. The advance is refundable as per the cancellation terms shared at booking — please read the cancellation policy page or ask us when you confirm.",
  },
  {
    q: "Is there a night charge for late-night or early-morning trips?",
    a: "A night charge may apply for pickups or drops in the late night and early morning hours, for example airport runs. If it applies to your trip, we include it in the quote before you confirm — it is never added afterwards.",
  },
  {
    q: "How do outstation trips work — is there a per-km rate or a minimum distance?",
    a: "Outstation trips are charged on a per-km basis with a minimum distance per day, which covers the return journey of the vehicle to Hyderabad. One-way drops are quoted separately. Share your destination and dates on WhatsApp and we will send a written quote with the per-km rate, the minimum kilometres and everything that is included.",
  },
  {
    q: "How do I book — do I need to pay online?",
    a: "No online payment or app is needed. Call or WhatsApp us with your pickup, drop, date and time, choose your vehicle, and confirm the fare. We send the driver and vehicle details on WhatsApp before your trip, and you pay the balance after the trip.",
  },
];

// TODO: placeholder reviews — replace with real Google reviews from the client
export const testimonials: { name: string; trip: string; rating: number; text: string }[] = [
  {
    name: "Ramesh K.",
    trip: "Hyderabad City Tour",
    rating: 5,
    text: "The driver reached on time, the car was clean, and he knew all the places well. Our family had a relaxed day without worrying about routes or parking.",
  },
  {
    name: "Sravani M.",
    trip: "Airport Drop, RGIA",
    rating: 5,
    text: "Booked late at night for an early morning flight. The cab was at our door before time and the fare was exactly what was quoted on WhatsApp.",
  },
  {
    name: "Anil & Priya",
    trip: "Tirupati Darshan",
    rating: 5,
    text: "A comfortable two-day trip with good planning for darshan timings. The driver was polite and patient throughout, and the Innova was very comfortable.",
  },
  {
    name: "Kiran Reddy",
    trip: "Tempo Traveller, Family Outing",
    rating: 5,
    text: "Took a tempo traveller for 14 of us to Srisailam. Plenty of space, clean seats, and the trip went exactly as planned. Will book again for our next family trip.",
  },
];

export const whyChooseUs: { title: string; text: string }[] = [
  {
    title: "Open 24/7, 365 days",
    text: "Early-morning airport runs, late-night pickups, festival days — we are reachable and running every day of the year.",
  },
  {
    title: "Experienced local drivers",
    text: "Our drivers know Hyderabad and the outstation routes well, drive carefully, and help with timings, stops and local guidance.",
  },
  {
    title: "Well-maintained vehicles",
    text: "Clean, air-conditioned vehicles that are checked and serviced regularly, so your trip is comfortable from pickup to drop.",
  },
  {
    title: "No hidden charges",
    text: "The fare, driver allowance, tolls and parking are explained in the quote before you confirm. What we quote is what you pay.",
  },
  {
    title: "On-time pickup",
    text: "We plan for traffic and reach your pickup point on time, and we share the driver and vehicle details on WhatsApp in advance.",
  },
  {
    title: "Customised trips",
    text: "Tell us your places, timings and budget and we plan the route around you — family trips, pilgrimages, weddings and corporate travel.",
  },
];

export const howItWorks: { step: string; title: string; text: string }[] = [
  {
    step: "01",
    title: "Call or WhatsApp us",
    text: "Share your pickup, drop, date and time, and how many people are travelling.",
  },
  {
    step: "02",
    title: "Confirm vehicle & fare",
    text: "We suggest the right vehicle, send a clear quote, and block it with a small advance.",
  },
  {
    step: "03",
    title: "Enjoy your trip",
    text: "Your driver arrives on time. Travel comfortably and pay the balance after the trip.",
  },
];
