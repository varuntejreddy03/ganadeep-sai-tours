import type { LucideIcon } from "lucide-react";
import { Briefcase, Bus, Car, Heart, Landmark, Map, Plane, Route } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  included: string[];
  bestFor: string;
  faqs: { q: string; a: string }[];
  fleetSlugs: string[];
};

export const services: Service[] = [
  {
    slug: "local-cab",
    title: "Local Cab Rentals (8 hrs/80 km)",
    short: "Hourly cab hire within Hyderabad for city errands, visits and day trips.",
    description:
      "Hire a clean, air-conditioned cab with a local driver for your work inside Hyderabad — shopping, hospital visits, family functions or a full day of sightseeing. Local hire is sold as simple fixed bundles such as 4 hrs/40 km, 8 hrs/80 km and 12 hrs/120 km, so you always know what the trip costs before you start. Extra hours and kilometres, if any, are charged as quoted in advance.",
    icon: Car,
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Cab driving through a city street in Hyderabad",
    included: [
      "Fixed hourly bundles — 4 hrs/40 km, 8 hrs/80 km, 12 hrs/120 km",
      "Clean AC car with an experienced local driver",
      "Pickup and drop anywhere within Hyderabad",
      "Multiple stops within the booked hours",
      "Fare confirmed on WhatsApp before the trip",
    ],
    bestFor: "City errands, hospital visits, shopping, family functions and Hyderabad sightseeing.",
    faqs: [
      {
        q: "What does the 8 hrs/80 km package include?",
        a: "It includes the car with driver for up to 8 hours and 80 kilometres within Hyderabad. If you go beyond either limit, the extra hours or kilometres are charged at the rate quoted to you before the trip.",
      },
      {
        q: "Can I make multiple stops during a local booking?",
        a: "Yes. Within your booked hours you can stop at as many places as you like — the driver waits while you finish your work at each stop.",
      },
      {
        q: "How do I extend my local booking?",
        a: "Just tell the driver, or message us on WhatsApp, and we extend the booking at the same quoted extra-hour rate. We confirm the extra charge before extending.",
      },
    ],
    fleetSlugs: ["sedan", "suv", "innova-crysta"],
  },
  {
    slug: "outstation-trips",
    title: "Outstation Trips",
    short: "One-way and round-trip cabs from Hyderabad to anywhere in Telangana and Andhra Pradesh.",
    description:
      "Travel out of Hyderabad in comfort, whether it is a weekend break, a family function in your hometown, or a business visit to another city. We run one-way drops and round trips with a per-km fare and a minimum distance per day, and the driver stays with you for the whole trip. Share your destination and dates and we send a written quote with everything included.",
    icon: Route,
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Vehicle on an open highway at golden hour",
    included: [
      "One-way drops and round trips from Hyderabad",
      "Per-km fare with minimum distance per day, quoted upfront",
      "Driver stays with you for the full trip",
      "Comfortable AC vehicles for long distances",
      "Pickup and drop at your doorstep",
    ],
    bestFor: "Weekend getaways, hometown visits, family functions and business travel outside Hyderabad.",
    faqs: [
      {
        q: "Is the fare per km or a fixed package?",
        a: "Outstation trips are charged per km with a minimum distance per day. One-way drops are quoted separately. We send the full quote — per-km rate, minimum kilometres and driver allowance — before you confirm.",
      },
      {
        q: "Does the driver stay with us for a multi-day trip?",
        a: "Yes. For round trips the same driver and vehicle stay with you for the whole trip, including sightseeing and local travel at your destination.",
      },
      {
        q: "What about tolls and inter-state permits?",
        a: "Tolls, parking and any inter-state permits are charged extra at actual cost. We estimate them in your quote wherever the route is known.",
      },
    ],
    fleetSlugs: ["sedan", "suv", "innova-crysta", "tempo-traveller"],
  },
  {
    slug: "airport-transfer",
    title: "Airport Pickup & Drop (RGIA Shamshabad)",
    short: "On-time airport transfers to and from Rajiv Gandhi International Airport, day or night.",
    description:
      "Never worry about reaching the airport on time. We run pickups and drops to Rajiv Gandhi International Airport (RGIA), Shamshabad, at any hour — early-morning flights, late-night arrivals and everything in between. Your driver reaches your door on time, helps with luggage, and tracks your flight timing when you share it, so a delayed landing does not become a problem.",
    icon: Plane,
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Car on an open road on the way to the airport",
    included: [
      "24/7 airport pickup and drop, including night hours",
      "Driver arrives early and waits for delayed flights",
      "Help with luggage at pickup and drop",
      "Fixed airport fare quoted before the trip",
      "Sedan, SUV and Innova options for families with luggage",
    ],
    bestFor: "Early-morning departures, late-night arrivals, and families travelling with lots of luggage.",
    faqs: [
      {
        q: "Do you operate airport transfers at night?",
        a: "Yes, we are open 24/7. Night airport trips are common for us — just book in advance so we can assign a driver for your exact pickup time.",
      },
      {
        q: "What if my flight is delayed?",
        a: "Share your flight number when you book. The driver waits for delayed arrivals, and we adjust the pickup time so you are not left waiting at the airport.",
      },
      {
        q: "Which vehicle should I choose for airport travel?",
        a: "A sedan suits 2–3 people with light luggage. For a family with large bags, an SUV or Innova Crysta gives you the extra luggage space.",
      },
    ],
    fleetSlugs: ["sedan", "suv", "innova-crysta"],
  },
  {
    slug: "tempo-traveller",
    title: "Tempo Traveller Hire",
    short: "12 and 17-seater tempo travellers for group trips, outings and events.",
    description:
      "Travelling as a group is far better when everyone rides together. Our tempo travellers seat 12 or 17 passengers with space for luggage, push-back seats and air conditioning, making them ideal for family outings, pilgrimages, school and college trips, and corporate day trips. The driver is experienced on outstation routes, and the fare is quoted per km or per day before you confirm.",
    icon: Bus,
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Tempo traveller bus parked and ready for a group trip",
    included: [
      "12-seater and 17-seater tempo travellers",
      "Push-back seats and air conditioning",
      "Luggage space for group travel",
      "Experienced driver for outstation routes",
      "Per-km or per-day fare, quoted upfront",
      "Suitable for local and outstation group trips",
    ],
    bestFor: "Family outings, pilgrimages, school and college trips, and corporate group travel.",
    faqs: [
      {
        q: "How many people can a tempo traveller carry?",
        a: "We have 12-seater and 17-seater tempo travellers. Tell us your group size and luggage and we will suggest the right one — for larger groups, ask about our mini bus.",
      },
      {
        q: "Is a tempo traveller good for a long outstation trip?",
        a: "Yes. The seats, legroom and air conditioning are built for long distances, and the driver is experienced on outstation routes such as Tirupati, Srisailam and Araku.",
      },
      {
        q: "How is the fare calculated for a tempo traveller?",
        a: "It is quoted per km or per day depending on the trip, with a minimum distance per day for outstation travel. Driver allowance, tolls and parking are explained in the quote before you confirm.",
      },
    ],
    fleetSlugs: ["tempo-traveller", "urbania", "mini-bus"],
  },
  {
    slug: "tour-packages",
    title: "Tour Packages",
    short: "Ready-made and custom tour packages from Hyderabad — one day to multi-day trips.",
    description:
      "Choose from our popular packages — Hyderabad city sightseeing, Ramoji Film City, Tirupati, Srisailam, Yadagirigutta, Vijayawada, Araku Valley and Goa — or tell us where you want to go and we build a custom package around your dates, budget and pace. Every package includes the vehicle with driver, a planned itinerary, and clear inclusions, so you can relax and enjoy the trip instead of planning it.",
    icon: Map,
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Travellers exploring a historic destination in India",
    included: [
      "Vehicle with driver for the full trip",
      "Planned day-wise itinerary",
      "Popular packages and fully custom trips",
      "Help with darshan and sightseeing timings",
      "Clear inclusions and exclusions before booking",
    ],
    bestFor: "Families and groups who want a planned trip without the hassle of arranging transport and routes.",
    faqs: [
      {
        q: "Can I customise a tour package?",
        a: "Yes. Tell us your destination, dates, group size and budget and we plan the itinerary around you — extra days, extra places or a slower pace are all possible.",
      },
      {
        q: "Does the package price include hotels and food?",
        a: "Our packages cover the vehicle with driver and the planned itinerary. Hotels and food are usually arranged by you, unless the package says otherwise — we explain the inclusions clearly before you book.",
      },
      {
        q: "How far in advance should I book a tour package?",
        a: "For weekends, festivals and darshan trips, book as early as you can so the vehicle of your choice is available. For a weekday trip, a few days' notice is usually enough.",
      },
    ],
    fleetSlugs: ["sedan", "suv", "innova-crysta", "tempo-traveller"],
  },
  {
    slug: "pilgrimage-tours",
    title: "Pilgrimage Tours",
    short: "Comfortable, unhurried temple trips — Tirupati, Srisailam, Yadagirigutta and more.",
    description:
      "Pilgrimage trips need patience, planning and a driver who understands temple timings. We run regular trips to Tirupati, Srisailam, Yadagirigutta, Vijayawada Kanaka Durga and other temples, with the route and darshan timings planned around your group — including elderly travellers and children. The vehicle stays with you for the whole trip, so there is no rushing between darshans.",
    icon: Landmark,
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Temple architecture in India at sunrise",
    included: [
      "Trips to Tirupati, Srisailam, Yadagirigutta and more",
      "Itinerary planned around darshan timings",
      "Comfortable pace for elderly travellers and children",
      "Same vehicle and driver for the whole trip",
      "Early-morning departures arranged",
    ],
    bestFor: "Families, elderly travellers and groups planning temple visits from Hyderabad.",
    faqs: [
      {
        q: "Do you help with darshan ticket timings?",
        a: "We plan the departure and route around the darshan timings you have, and the driver guides you on the local flow at the temple. Darshan tickets themselves are booked by you.",
      },
      {
        q: "Can elderly people travel comfortably on these trips?",
        a: "Yes. We keep the pace unhurried, plan rest stops, and suggest vehicles with easy entry and comfortable seats, such as the Innova Crysta.",
      },
      {
        q: "Are pilgrimage trips one day or multi-day?",
        a: "Both. Yadagirigutta works as a day trip, while Tirupati and Srisailam are usually two days. We will suggest the right duration for your temple and group.",
      },
    ],
    fleetSlugs: ["sedan", "suv", "innova-crysta", "tempo-traveller"],
  },
  {
    slug: "corporate-transport",
    title: "Corporate & Employee Transport",
    short: "Reliable employee transport, airport runs and client pickups for Hyderabad businesses.",
    description:
      "Businesses in and around KPHB and Hyderabad trust us for employee pickups and drops, airport transfers for visiting clients, and transport for team outings and events. We offer regular monthly arrangements as well as one-off bookings, with clean vehicles, punctual drivers and a single point of contact on WhatsApp. Ask about GST billing for your company bookings.",
    icon: Briefcase,
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Car ready for a corporate pickup in the city",
    included: [
      "Employee pickup and drop, daily or on demand",
      "Airport transfers for clients and staff",
      "Monthly transport arrangements available",
      "Clean vehicles and punctual, professional drivers",
      "Single WhatsApp contact for all bookings",
      "GST billing available on request",
    ],
    bestFor: "Offices, startups and businesses needing dependable daily or occasional employee and client transport.",
    faqs: [
      {
        q: "Can we arrange a monthly employee transport contract?",
        a: "Yes. Share your routes, timings and headcount on WhatsApp or call us, and we will work out a monthly arrangement with fixed vehicles and drivers.",
      },
      {
        q: "Do you provide GST invoices?",
        a: "Yes, GST billing is available for corporate bookings on request. Please mention it when you book so we can arrange the invoice correctly.",
      },
      {
        q: "Can you handle transport for a team outing or event?",
        a: "Yes. We arrange sedans, Innovas and tempo travellers together for team outings, so the whole team travels in one coordinated convoy.",
      },
    ],
    fleetSlugs: ["sedan", "suv", "innova-crysta", "tempo-traveller", "mini-bus"],
  },
  {
    slug: "wedding-cars",
    title: "Wedding & Event Cars",
    short: "Decorated cars for weddings, receptions and special events across Hyderabad.",
    description:
      "Make the big day smooth and special. We provide well-maintained, decorated cars for the bride and groom, family pickups and guest transport for weddings, receptions, engagements and other events across Hyderabad. Book a single car or a full fleet for the day, and we coordinate timings and routes with your event schedule so nobody is left waiting.",
    icon: Heart,
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "A polished car ready for a wedding event",
    included: [
      "Decorated cars for the bride and groom",
      "Family and guest pickup and drop",
      "Single car or full fleet for the day",
      "Coordination with your event schedule",
      "Clean, polished vehicles with experienced drivers",
    ],
    bestFor: "Weddings, receptions, engagements and family events in Hyderabad.",
    faqs: [
      {
        q: "Can the car be decorated for the wedding?",
        a: "Yes. Let us know the decoration you want when you book and we will arrange it. Decoration charges, if any, are confirmed in the quote.",
      },
      {
        q: "Can I book multiple cars for guests?",
        a: "Yes. We can arrange a mix of sedans, SUVs and Innovas for guest pickups, and a tempo traveller if a large group needs to travel together.",
      },
      {
        q: "How far in advance should I book wedding cars?",
        a: "Wedding dates, especially in the season, get booked early. Reserve as soon as your date is fixed, with a small advance, to block the vehicles you want.",
      },
    ],
    fleetSlugs: ["sedan", "suv", "innova-crysta", "tempo-traveller"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
