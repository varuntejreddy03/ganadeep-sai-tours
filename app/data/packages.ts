export type Package = {
  slug: string;
  title: string;
  duration: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  startingPrice?: number;
  itinerary: { day: string; title: string; text: string }[];
  inclusions: string[];
  exclusions: string[];
  faqs: { q: string; a: string }[];
};

export const packages: Package[] = [
  {
    slug: "hyderabad-city-tour",
    title: "Hyderabad City Sightseeing",
    duration: "1 day",
    highlights: ["Charminar and Old City", "Golconda Fort", "Hussain Sagar and Tank Bund", "Salar Jung Museum"],
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Tomb_of_Hayath_Bakshi_Begum_01.jpg/1280px-Tomb_of_Hayath_Bakshi_Begum_01.jpg",
    imageAlt: "Qutb Shahi tomb in Hyderabad",
    itinerary: [
      {
        day: "Morning",
        title: "Old City and Charminar",
        text: "Start at Charminar and the Old City, walk the lanes around Laad Bazaar, see Mecca Masjid, and enjoy the morning buzz of the city.",
      },
      {
        day: "Afternoon",
        title: "Golconda Fort and museums",
        text: "Visit Golconda Fort for its history and views over the city, then stop at Salar Jung Museum or Chowmahalla Palace depending on your pace.",
      },
      {
        day: "Evening",
        title: "Hussain Sagar and return",
        text: "End the day at Hussain Sagar and Tank Bund as the lights come on, with time for snacks and photos, before the drop back home.",
      },
    ],
    inclusions: [
      "AC vehicle with driver for the full day",
      "Pickup and drop within Hyderabad",
      "Planned route covering the main sights",
      "Flexible stops within the booked hours",
    ],
    exclusions: ["Entry tickets to forts and museums", "Food and shopping", "Guide charges, if required"],
    faqs: [
      {
        q: "How long does the Hyderabad city tour take?",
        a: "It is a full-day trip, usually 8 hours. You can extend it if you want to add more places, extra hours are charged at the rate quoted before the trip.",
      },
      {
        q: "Can we choose which places to visit?",
        a: "Yes. The itinerary above is a popular route, but you can swap places in or out. Tell us your list when you book and we plan the route around it.",
      },
      {
        q: "Is this tour suitable for elderly travellers?",
        a: "Yes. We keep the pace relaxed and plan the stops so there is time to rest. Golconda involves climbing, so we can shorten that stop if needed.",
      },
    ],
  },
  {
    slug: "ramoji-film-city",
    title: "Ramoji Film City",
    duration: "1 day",
    highlights: ["Full day at Ramoji Film City", "Film sets and studio tour", "Live shows and gardens", "Family-friendly day out"],
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Garden_Ramoji_17_03_2012.JPG/1280px-Garden_Ramoji_17_03_2012.JPG",
    imageAlt: "Gardens at Ramoji Film City",
    itinerary: [
      {
        day: "Morning",
        title: "Pickup and arrival",
        text: "Early pickup from your home in Hyderabad and a comfortable drive to Ramoji Film City, reaching in time for the gates to open.",
      },
      {
        day: "Afternoon",
        title: "Sets, shows and gardens",
        text: "Spend the day exploring the film sets, studio tour, live shows and gardens at your own pace, the vehicle stays parked for the day.",
      },
      {
        day: "Evening",
        title: "Return to Hyderabad",
        text: "Drive back to Hyderabad in the evening and drop at your home after a full day out.",
      },
    ],
    inclusions: [
      "AC vehicle with driver for the full day",
      "Pickup and drop within Hyderabad",
      "Vehicle waits at Ramoji Film City all day",
    ],
    exclusions: ["Ramoji Film City entry tickets", "Food and shopping inside the park", "Guide charges, if required"],
    faqs: [
      {
        q: "Are Ramoji Film City tickets included?",
        a: "No, entry tickets are booked by you directly, so you can choose the ticket type you want. We cover the transport and the vehicle for the day.",
      },
      {
        q: "What time should we leave Hyderabad?",
        a: "An early start is best so you get a full day inside. We usually suggest leaving by 8–9 am, but the timing is yours to choose.",
      },
      {
        q: "Which vehicle is best for a family going to Ramoji?",
        a: "A sedan suits a small family, while an SUV or Innova Crysta is more comfortable for 5–7 people. For a large group, a tempo traveller works best.",
      },
    ],
  },
  {
    slug: "tirupati-darshan",
    title: "Tirupati Darshan",
    duration: "2 days 1 night",
    highlights: ["Tirumala Balaji darshan", "Padmavathi Temple, Tiruchanur", "Kapila Theertham", "Comfortable overnight halt"],
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Tirumala_temple_231.jpg/1280px-Tirumala_temple_231.jpg",
    imageAlt: "Tirumala Venkateswara temple",
    itinerary: [
      {
        day: "Day 1",
        title: "Hyderabad to Tirupati",
        text: "Early-morning departure from Hyderabad, with breakfast and rest stops on the way. Reach Tirupati by afternoon and visit Padmavathi Temple at Tiruchanur.",
      },
      {
        day: "Day 1 (evening)",
        title: "Climb to Tirumala",
        text: "Drive up to Tirumala in the evening, check in to your stay, and rest before the darshan day.",
      },
      {
        day: "Day 2",
        title: "Balaji darshan",
        text: "Early darshan of Lord Venkateswara at Tirumala, followed by nearby temples such as Kapila Theertham if time permits.",
      },
      {
        day: "Day 2 (evening)",
        title: "Return to Hyderabad",
        text: "Drive back to Hyderabad after darshan and reach home late in the evening.",
      },
    ],
    inclusions: [
      "AC vehicle with driver for the full trip",
      "Route planned around your darshan timings",
      "Same vehicle and driver for both days",
    ],
    exclusions: ["Darshan tickets and accommodation", "Food", "Tolls, parking and driver allowance"],
    faqs: [
      {
        q: "Do you arrange darshan tickets?",
        a: "Darshan tickets are booked by you through the official TTD system. We plan the travel around the darshan slot you have, and the driver guides you locally.",
      },
      {
        q: "Is accommodation included?",
        a: "No, the stay is arranged by you. We can suggest the timings that work best and drop you at the accommodation of your choice in Tirupati or Tirumala.",
      },
      {
        q: "Can elderly people manage this trip?",
        a: "Yes, this is one of our most-booked trips for elderly travellers. We keep the pace unhurried, plan rest stops, and the vehicle is with you throughout.",
      },
    ],
  },
  {
    slug: "srisailam",
    title: "Srisailam",
    duration: "2 days 1 night",
    highlights: ["Mallikarjuna Jyotirlinga darshan", "Srisailam Dam and reservoir", "Nallamala forest drive", "Sakshi Ganapathi Temple"],
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Srisailam_Dam_%28Perspective%29.jpg/1280px-Srisailam_Dam_%28Perspective%29.jpg",
    imageAlt: "Srisailam Dam",
    itinerary: [
      {
        day: "Day 1",
        title: "Hyderabad to Srisailam",
        text: "Morning departure through the Nallamala forest, with stops at viewpoints on the way. Reach Srisailam by afternoon and visit Sakshi Ganapathi Temple.",
      },
      {
        day: "Day 1 (evening)",
        title: "Srisailam Dam",
        text: "Visit the Srisailam Dam and reservoir viewpoint in the evening, then settle in for the night.",
      },
      {
        day: "Day 2",
        title: "Mallikarjuna darshan",
        text: "Early darshan at the Mallikarjuna Jyotirlinga temple, one of the twelve Jyotirlingas, followed by local temples around Srisailam.",
      },
      {
        day: "Day 2 (evening)",
        title: "Return to Hyderabad",
        text: "Drive back through the forest in the afternoon and reach Hyderabad by evening.",
      },
    ],
    inclusions: [
      "AC vehicle with driver for the full trip",
      "Route planned around darshan timings",
      "Stops at viewpoints on the forest road",
    ],
    exclusions: ["Accommodation and food", "Darshan or entry tickets", "Tolls, parking and driver allowance"],
    faqs: [
      {
        q: "Can Srisailam be done in one day?",
        a: "It is a long drive, so we recommend two days to keep it comfortable, especially with elderly travellers or children. A one-day trip is possible if you leave very early, ask us and we will plan it.",
      },
      {
        q: "Is the forest road safe?",
        a: "The road runs through the Nallamala forest. Night driving on the forest stretch is restricted, so we plan the timings accordingly.",
      },
      {
        q: "What is the best time to visit Srisailam?",
        a: "The cooler months are the most comfortable. Avoid peak festival crowds if you prefer a quieter darshan, or tell us and we will plan around the rush.",
      },
    ],
  },
  {
    slug: "yadagirigutta",
    title: "Yadagirigutta",
    duration: "1 day",
    highlights: ["Sri Lakshmi Narasimha Swamy Temple", "Hilltop temple views", "Easy day trip from Hyderabad", "Suitable for all ages"],
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Yadagirigutta_temple_main_Gopuram.jpg/1280px-Yadagirigutta_temple_main_Gopuram.jpg",
    imageAlt: "Golden gopuram of the Yadagirigutta temple",
    itinerary: [
      {
        day: "Morning",
        title: "Hyderabad to Yadagirigutta",
        text: "Morning pickup and a drive of about two hours to Yadagirigutta, reaching in time for darshan.",
      },
      {
        day: "Afternoon",
        title: "Temple darshan",
        text: "Darshan of Sri Lakshmi Narasimha Swamy at the hilltop temple, with time to see the temple complex and the views from the hill.",
      },
      {
        day: "Evening",
        title: "Return to Hyderabad",
        text: "Drive back to Hyderabad in the evening and drop at your home.",
      },
    ],
    inclusions: [
      "AC vehicle with driver for the full day",
      "Pickup and drop within Hyderabad",
      "Flexible timings for darshan",
    ],
    exclusions: ["Darshan tickets, if any", "Food", "Tolls and parking"],
    faqs: [
      {
        q: "Is Yadagirigutta a one-day trip?",
        a: "Yes, it is an easy day trip from Hyderabad, about two hours each way, and you are back home by evening.",
      },
      {
        q: "Is the temple climb difficult?",
        a: "The hilltop temple is reachable by road and steps, and there is transport up the hill. We plan the stop so elderly travellers are comfortable.",
      },
      {
        q: "Can we combine Yadagirigutta with another place?",
        a: "Yes, nearby places such as Bhongir Fort or Kolanupaka can be added if time permits. Tell us when you book and we will plan the route.",
      },
    ],
  },
  {
    slug: "vijayawada-kanaka-durga",
    title: "Vijayawada Kanaka Durga",
    duration: "1 day",
    highlights: ["Kanaka Durga Temple darshan", "Prakasam Barrage", "Krishna River views", "Bhavani Island (optional)"],
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Indrakeeladri_and_Prakasam_Barrage_from_Tadepalli_%2802%29.jpg/1280px-Indrakeeladri_and_Prakasam_Barrage_from_Tadepalli_%2802%29.jpg",
    imageAlt: "Indrakeeladri hill and Prakasam Barrage, Vijayawada",
    itinerary: [
      {
        day: "Morning",
        title: "Early departure to Vijayawada",
        text: "Early-morning pickup from Hyderabad and a drive to Vijayawada, with a breakfast stop on the highway.",
      },
      {
        day: "Afternoon",
        title: "Kanaka Durga darshan",
        text: "Darshan at the Kanaka Durga Temple on Indrakeeladri hill, followed by a visit to Prakasam Barrage and the Krishna River.",
      },
      {
        day: "Evening",
        title: "Return to Hyderabad",
        text: "Drive back to Hyderabad in the evening after darshan and sightseeing.",
      },
    ],
    inclusions: [
      "AC vehicle with driver for the full day",
      "Pickup and drop within Hyderabad",
      "Route planned around darshan timings",
    ],
    exclusions: ["Darshan tickets, if any", "Food", "Tolls, parking and driver allowance"],
    faqs: [
      {
        q: "Is Vijayawada possible as a one-day trip?",
        a: "Yes, with an early start it works as a long day trip. If you prefer a relaxed pace, we can plan it as two days with an overnight stay.",
      },
      {
        q: "Is this trip good during festivals?",
        a: "The temple is very crowded during Dasara and other festivals. We recommend booking early and keeping extra time for darshan on those days.",
      },
      {
        q: "Can we add Bhavani Island to the trip?",
        a: "Yes, if time permits after darshan. Tell us when you book and we will fit it into the plan and adjust the return time.",
      },
    ],
  },
  {
    slug: "araku-valley",
    title: "Araku Valley",
    duration: "3 days 2 nights",
    highlights: ["Araku Valley and coffee gardens", "Borra Caves", "Vizag beaches and RK Beach", "Eastern Ghats train-route views"],
    // TODO: replace with client photos
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Araku_Valley%2C_Visakhapatnam.jpg/1280px-Araku_Valley%2C_Visakhapatnam.jpg",
    imageAlt: "Araku Valley hills",
    itinerary: [
      {
        day: "Day 1",
        title: "Hyderabad to Vizag",
        text: "Early departure from Hyderabad and a full-day drive to Visakhapatnam, with rest stops on the way. Evening at RK Beach.",
      },
      {
        day: "Day 2",
        title: "Vizag to Araku Valley",
        text: "Drive up the Eastern Ghats to Araku Valley, stopping at Borra Caves and viewpoints on the way. Explore the coffee gardens and tribal museum.",
      },
      {
        day: "Day 3",
        title: "Araku to Vizag and return",
        text: "Morning in Araku Valley, then drive back down to Vizag and start the return journey to Hyderabad, reaching home late in the evening.",
      },
    ],
    inclusions: [
      "AC vehicle with driver for the full trip",
      "Planned route covering Vizag, Borra Caves and Araku",
      "Same vehicle and driver for all three days",
    ],
    exclusions: ["Accommodation and food", "Entry tickets to caves and attractions", "Tolls, parking and driver allowance"],
    faqs: [
      {
        q: "How many days do I need for Araku Valley?",
        a: "Three days works well from Hyderabad, one day to reach Vizag, one day in Araku, and one day to return. We can extend it if you want more time in Vizag.",
      },
      {
        q: "Is the ghat road to Araku safe?",
        a: "It is a ghat road. We drive it in daylight and plan the timings so the climb is unhurried.",
      },
      {
        q: "What is the best season for Araku?",
        a: "The cooler months from October to February are the most pleasant, when the valley is green and the weather is comfortable for sightseeing.",
      },
    ],
  },
  {
    slug: "goa-trip",
    title: "Goa",
    duration: "3 days 2 nights",
    highlights: ["North Goa beaches, Baga and Calangute", "Old Goa churches", "Cruise and water activities (optional)", "Relaxed beach evenings"],
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Beach in Goa with palm trees",
    itinerary: [
      {
        day: "Day 1",
        title: "Hyderabad to Goa",
        text: "Early departure from Hyderabad for the long drive to Goa, with rest stops on the way. Reach North Goa by evening and settle in near the beach.",
      },
      {
        day: "Day 2",
        title: "Beaches and Old Goa",
        text: "A full day in Goa, Baga and Calangute beaches in the morning, the churches of Old Goa in the afternoon, and a relaxed evening by the beach.",
      },
      {
        day: "Day 3",
        title: "Last morning and return",
        text: "A slow morning at the beach or local markets, then the drive back to Hyderabad, reaching home late in the evening.",
      },
    ],
    inclusions: [
      "AC vehicle with driver for the full trip",
      "Planned route covering beaches and Old Goa",
      "Same vehicle and driver for all three days",
    ],
    exclusions: ["Accommodation and food", "Water activities and cruise tickets", "Tolls, parking and driver allowance"],
    faqs: [
      {
        q: "Is Goa a road trip or should we fly?",
        a: "Both work. This package is a road trip from Hyderabad, which suits groups who want the vehicle with them in Goa. If you prefer to fly, we can arrange airport transfers in Hyderabad and a vehicle in Goa, ask us.",
      },
      {
        q: "Can we customise the Goa itinerary?",
        a: "Yes. Tell us whether you prefer beaches, churches, markets or water activities, and how many days you have, and we will plan the trip around you.",
      },
      {
        q: "Is the Goa trip suitable for families with children?",
        a: "Yes. We keep the pace relaxed, choose comfortable vehicles, and plan beach time around the heat of the day so children are comfortable.",
      },
    ],
  },
];

export function getPackage(slug: string): Package | undefined {
  return packages.find((pkg) => pkg.slug === slug);
}
