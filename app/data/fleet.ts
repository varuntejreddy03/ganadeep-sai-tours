export type FleetVehicle = {
  slug: string;
  name: string;
  models: string;
  seats: number;
  seatsLabel: string;
  bags: number;
  ac: boolean;
  bestFor: string;
  image: string;
  imageAlt: string;
  startingPrice?: number;
  features: string[];
};

export const fleet: FleetVehicle[] = [
  {
    slug: "sedan",
    name: "Sedan",
    models: "Dzire / Etios",
    seats: 4,
    seatsLabel: "4+1",
    bags: 2,
    ac: true,
    bestFor: "City rides, airport transfers and small families.",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Sedan car parked on a city road",
    features: ["Air conditioning", "Comfortable for 4 passengers", "Boot space for 2 bags", "Good mileage for city and outstation"],
  },
  {
    slug: "suv",
    name: "SUV",
    models: "Ertiga",
    seats: 6,
    seatsLabel: "6+1",
    bags: 3,
    ac: true,
    bestFor: "Families of 5–6 with luggage, and comfortable outstation trips.",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "SUV car on the road",
    features: ["Air conditioning", "Seats 6 passengers", "Extra luggage space", "Higher seating, easy entry"],
  },
  {
    slug: "innova-crysta",
    name: "Innova Crysta",
    models: "Innova Crysta",
    seats: 7,
    seatsLabel: "7+1",
    bags: 4,
    ac: true,
    bestFor: "Premium family travel, long outstation trips and airport runs with luggage.",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Innova Crysta on a highway",
    features: ["Air conditioning", "Premium comfort for 7 passengers", "Captain seats and generous legroom", "Large luggage space"],
  },
  {
    slug: "tempo-traveller",
    name: "Tempo Traveller",
    models: "12 / 17 seater",
    seats: 12,
    seatsLabel: "12+1",
    bags: 12,
    ac: true,
    bestFor: "Group trips, pilgrimages and family outings of 12 or more.",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Tempo traveller ready for a group trip",
    features: ["Air conditioning", "Push-back seats", "Luggage space for the whole group", "Ideal for outstation group travel"],
  },
  {
    slug: "urbania",
    name: "Urbania",
    models: "Force Urbania (premium)",
    seats: 12,
    seatsLabel: "12+1",
    bags: 12,
    ac: true,
    bestFor: "Premium group travel — weddings, corporate trips and VIP guest movement.",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Premium Urbania vehicle driving on a road",
    features: ["Air conditioning", "Premium interiors and comfortable seats", "Smooth, quiet ride", "Best for weddings and corporate groups"],
  },
  {
    slug: "mini-bus",
    name: "Mini Bus",
    models: "Mini Bus (on request)",
    seats: 20,
    seatsLabel: "20+1",
    bags: 20,
    ac: true,
    bestFor: "Large groups — school trips, corporate outings and big family events.",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Mini bus for large group travel",
    features: ["Air conditioning", "Seats around 20 passengers", "Ample luggage space", "Available on request — book early"],
  },
];

export function getVehicle(slug: string): FleetVehicle | undefined {
  return fleet.find((vehicle) => vehicle.slug === slug);
}
