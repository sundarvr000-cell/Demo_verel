export type Trip = {
  id: string;
  title: string;
  slug: string;
  destination: string;
  shortDescription: string;
  durationDays: number;
  startDates: string[]; // ISO dates
  priceFrom: number;
  seatsLeft: number;
  difficulty: "easy" | "moderate" | "hard";
  tags: string[];
  coverImage: string;
  gallery: string[];
  itinerary: { day: number; title: string; desc: string }[];
  inclusions: string[];
  exclusions: string[];
  pickupPoints: string[];
  status: "upcoming" | "soldout" | "completed";
};

export const trips: Trip[] = [
  {
    id: "t1",
    title: "Valparai Tea Hills & Waterfalls",
    slug: "valparai-tea-hills",
    destination: "Valparai, Tamil Nadu",
    shortDescription: "Scenic weekend in the lush tea estates and misty viewpoints.",
    durationDays: 2,
    startDates: ["2025-11-22", "2025-12-06", "2025-12-20"],
    priceFrom: 3499,
    seatsLeft: 12,
    difficulty: "easy",
    tags: ["Nature", "Hill", "Photography"],
    coverImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    gallery: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e"
    ],
    itinerary: [
      { day: 1, title: "Depart & Waterfall visit", desc: "Early start, Athirappilly/Monkey Falls, tea gardens sunset." },
      { day: 2, title: "Dams & Viewpoints", desc: "Aliyar Dam, Balaji Temple view, return by evening." }
    ],
    inclusions: ["Transport", "Stay sharing", "Breakfast (Day 2)", "Guide"],
    exclusions: ["Lunch/Dinner", "Personal expenses", "Entry fees"],
    pickupPoints: ["Coimbatore Railway Station", "Ukkadam Bus Stand"],
    status: "upcoming"
  },
  {
    id: "t2",
    title: "Rameswaram & Pamban Bridge",
    slug: "rameswaram-pamban-bridge",
    destination: "Rameswaram, Tamil Nadu",
    shortDescription: "Spiritual sea breeze, iconic bridges, and sunrise at Dhanushkodi.",
    durationDays: 2,
    startDates: ["2025-11-29", "2025-12-13"],
    priceFrom: 3999,
    seatsLeft: 5,
    difficulty: "easy",
    tags: ["Temple", "Beach", "Sunrise"],
    coverImage: "https://images.unsplash.com/photo-1519682337058-a94d519337bc",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    ],
    itinerary: [
      { day: 1, title: "Temple Darshan", desc: "Ramanathaswamy Temple, Agni Theertham." },
      { day: 2, title: "Dhanushkodi", desc: "Pamban Bridge views, beach time, return." }
    ],
    inclusions: ["Transport", "Stay sharing", "Breakfast (Day 2)", "Coordinator"],
    exclusions: ["Lunch/Dinner", "Boating", "Personal expenses"],
    pickupPoints: ["Madurai Airport", "Mattuthavani Bus Stand"],
    status: "upcoming"
  }
];
