export type FleetVehicle = {
  slug: string;
  name: string;
  models?: string;
  onRequest?: boolean;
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
    models: "Dzire, Etios",
    seats: 4,
    seatsLabel: "4+1",
    bags: 2,
    ac: true,
    bestFor: "City rides, airport runs and small families.",
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Maruti_Suzuki_Dzire_VXi_VVT_-_Subcompact_Car_-_Kolkata_2018-01-17_7574.JPG/1280px-Maruti_Suzuki_Dzire_VXi_VVT_-_Subcompact_Car_-_Kolkata_2018-01-17_7574.JPG",
    imageAlt: "Silver Maruti Suzuki Dzire sedan",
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
    bestFor: "Families of 5 or 6 with luggage.",
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/2022_Maruti_Suzuki_Ertiga_LXi.jpg/1280px-2022_Maruti_Suzuki_Ertiga_LXi.jpg",
    imageAlt: "White Maruti Suzuki Ertiga",
    features: ["Air conditioning", "Seats 6 passengers", "Extra luggage space", "Higher seating, easy entry"],
  },
  {
    slug: "innova-crysta",
    name: "Innova Crysta",
    models: "Toyota",
    seats: 7,
    seatsLabel: "7+1",
    bags: 4,
    ac: true,
    bestFor: "Long outstation trips with family and luggage.",
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg/1280px-Toyota_Innova_Crysta_2.4_Z_front_right.jpg",
    imageAlt: "White Toyota Innova Crysta",
    features: ["Air conditioning", "Premium comfort for 7 passengers", "Captain seats and generous legroom", "Large luggage space"],
  },
  {
    slug: "tempo-traveller",
    name: "Tempo Traveller",
    seats: 12,
    seatsLabel: "12 or 17",
    bags: 12,
    ac: true,
    bestFor: "Pilgrimages and family outings.",
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Force_Traveller_Luxury.jpg/1280px-Force_Traveller_Luxury.jpg",
    imageAlt: "White Force Traveller",
    features: ["Air conditioning", "Push-back seats", "Luggage space for the whole group", "Ideal for outstation group travel"],
  },
  {
    slug: "urbania",
    name: "Urbania",
    models: "Force Urbania",
    seats: 12,
    seatsLabel: "12+1",
    bags: 12,
    ac: true,
    bestFor: "Weddings, corporate trips and guests.",
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Force_Traveller%2C_Leh-Manali_Highway.jpg/1280px-Force_Traveller%2C_Leh-Manali_Highway.jpg",
    imageAlt: "White Force passenger van (representative photo)",
    features: ["Air conditioning", "Premium interiors and comfortable seats", "Smooth, quiet ride", "Best for weddings and corporate groups"],
  },
  {
    slug: "mini-bus",
    name: "Mini Bus",
    onRequest: true,
    seats: 20,
    seatsLabel: "20+1",
    bags: 20,
    ac: true,
    bestFor: "School trips, outings and big family events.",
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Private_Bus_Asanang_Tura_Oct24_A7CR_03808.jpg/1280px-Private_Bus_Asanang_Tura_Oct24_A7CR_03808.jpg",
    imageAlt: "White Tata minibus",
    features: ["Air conditioning", "Seats around 20 passengers", "Ample luggage space", "Available on request, book early"],
  },
];

export function getVehicle(slug: string): FleetVehicle | undefined {
  return fleet.find((vehicle) => vehicle.slug === slug);
}
