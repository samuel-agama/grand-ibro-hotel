export type BranchId = "main" | "annex";
export type RoomCategory = "Standard" | "Executive" | "Suite";
export type RoomFilter = "all" | BranchId;

export interface HotelBranch {
  id: BranchId;
  counter: string;
  shortName: string;
  fullName: string;
  name: string;
  address: string;
  district: string;
  tagline: string;
  headlineAccent: string;
  directions: string;
  driveTimes: {
    cbd: string;
    jabi: string;
    airport: string;
  };
}

export interface HotelRoom {
  id: string;
  branch: BranchId;
  name: string;
  tier: string;
  category: RoomCategory;
  priceNaira: number;
  specs: string;
  sizeSqm: number;
  guests: number;
  description: string;
  amenities: string[];
  image: string;
}

export const HOTEL_DATA: {
  branches: Record<BranchId, HotelBranch>;
  rooms: HotelRoom[];
  landmarks: { id: "cbd" | "jabi" | "airport"; label: string; shortLabel: string }[];
  images: Record<string, string>;
} = {
  branches: {
    main: {
      id: "main",
      counter: "01 / 02",
      shortName: "Main",
      fullName: "Grand Ibro Main Hotel",
      name: "Grand Ibro Main Hotel",
      address: "1960/2121 Michael Okpara Street, Wuse Zone 5, Abuja",
      district: "Wuse Zone 5",
      tagline:
        "Our flagship Wuse Zone 5 address featuring executive suites and immediate access to Abuja’s Central Business District.",
      headlineAccent: "Michael Okpara St.",
      directions:
        "Located directly along Michael Okpara Street in Wuse Zone 5, minutes from Sky Memorial Complex and the Zone 5 intersection, with gated valet parking and rapid expressway connections.",
      driveTimes: { cbd: "7 Minutes", jabi: "10 Minutes", airport: "30 Minutes" },
    },
    annex: {
      id: "annex",
      counter: "02 / 02",
      shortName: "Annex",
      fullName: "Grand Ibro Annex",
      name: "Grand Ibro Annex",
      address: "Plot 36 Sokode Crescent, Wuse Zone 5 / Jabi Corridor, Abuja",
      district: "Wuse Zone 5 / Jabi Corridor",
      tagline:
        "A tranquil executive retreat on Sokode Crescent with swift access to Jabi Lake Mall and Utako.",
      headlineAccent: "Sokode Crescent.",
      directions:
        "Positioned along tranquil Sokode Crescent just off the Wuse Zone 5 – Jabi link road. Ideal for guests arriving from Jabi Lake Mall, Utako, or Berger who want quick expressway access and a serene executive atmosphere.",
      driveTimes: { cbd: "9 Minutes", jabi: "6 Minutes", airport: "28 Minutes" },
    },
  },
  rooms: [
    {
      id: "main-standard",
      branch: "main",
      name: "Standard Classic Room",
      tier: "Essential Comfort",
      category: "Standard",
      priceNaira: 38000,
      specs: "28 sqm • Queen Bed • Wuse Zone 5",
      sizeSqm: 28,
      guests: 2,
      description:
        "Crisp, restful accommodation along Michael Okpara Street featuring silent split AC, high-speed fiber Wi-Fi, smart TV, and 24/7 uninterrupted power.",
      amenities: ["24/7 Power", "Fiber Wi-Fi", "Work Desk", "Complimentary Breakfast"],
      image:
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "main-executive",
      branch: "main",
      name: "Executive Business Room",
      tier: "Corporate Choice",
      category: "Executive",
      priceNaira: 55000,
      specs: "36 sqm • King Bed • Wuse Zone 5",
      sizeSqm: 36,
      guests: 2,
      description:
        "Designed for corporate travelers and diplomats needing generous workspace, plush king bedding, and rapid access to Abuja’s Central Business District.",
      amenities: ["King Bed", "Executive Desk", "24/7 Room Service", "Gated Valet Parking"],
      image:
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "main-royal",
      branch: "main",
      name: "Royal Diplomatic Suite",
      tier: "Flagship Suite",
      category: "Suite",
      priceNaira: 95000,
      specs: "68 sqm • Separate Lounge • Wuse Zone 5",
      sizeSqm: 68,
      guests: 3,
      description:
        "Our premier Main Hotel residence featuring a private reception parlor, dining nook, luxury bath amenities, and VIP concierge check-in.",
      amenities: [
        "Private Lounge",
        "VIP Check-In",
        "Complimentary Breakfast",
        "Airport Protocol Option",
      ],
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "annex-deluxe",
      branch: "annex",
      name: "Annex Deluxe Room",
      tier: "Quiet Retreat",
      category: "Standard",
      priceNaira: 35000,
      specs: "26 sqm • Queen Bed • Sokode Crescent",
      sizeSqm: 26,
      guests: 2,
      description:
        "Tucked along serene Plot 36 Sokode Crescent, offering peaceful rest minutes from Jabi Lake Mall and Utako with full 24/7 generator backup.",
      amenities: ["Quiet Crescent", "24/7 Power", "Fiber Wi-Fi", "Breakfast Included"],
      image:
        "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "annex-executive",
      branch: "annex",
      name: "Annex Executive Suite",
      tier: "Business Plus",
      category: "Executive",
      priceNaira: 52000,
      specs: "42 sqm • King Bed • Sokode Crescent",
      sizeSqm: 42,
      guests: 2,
      description:
        "Spacious executive suite in Grand Ibro Annex combining residential calm with an ergonomic business corner and curated dining service.",
      amenities: ["King Bed", "Seating Area", "High-Speed Wi-Fi", "Armed Security"],
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "annex-studio",
      branch: "annex",
      name: "Annex Extended Stay Studio",
      tier: "Long-Stay Residence",
      category: "Suite",
      priceNaira: 68000,
      specs: "54 sqm • Lounge & Kitchenette • Sokode Crescent",
      sizeSqm: 54,
      guests: 3,
      description:
        "Tailored for multi-week Abuja assignments and consultants, complete with an extended lounge, kitchenette prep bar, and express laundry.",
      amenities: ["Lounge & Prep Bar", "Laundry Express", "24/7 Power", "Dedicated Parking"],
      image:
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85",
    },
  ],
  landmarks: [
    { id: "cbd", label: "Abuja CBD", shortLabel: "ABUJA CBD" },
    { id: "jabi", label: "Jabi Lake Mall", shortLabel: "JABI LAKE MALL" },
    { id: "airport", label: "ABV Airport", shortLabel: "ABV AIRPORT" },
  ],
  images: {
    hero: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85",
    editorial:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=400&q=80",
    events:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1800&q=85",
    lounge:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85",
    mainProperty:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    annexProperty:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    elegantRooms:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
    premiumSuites:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
    exclusiveServices:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
    footer:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1800&q=80",
  },
};

export const BRANCHES = HOTEL_DATA.branches;
export const ROOMS = HOTEL_DATA.rooms;
export const LANDMARKS = HOTEL_DATA.landmarks;

export function formatNaira(value: number) {
  return `₦${value.toLocaleString("en-NG")}`;
}
