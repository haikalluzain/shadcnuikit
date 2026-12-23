export interface RealEstateMetric {
  label: string;
  value: string;
  change: number;
  positive: boolean;
  icon: "users" | "dollar" | "building" | "check";
}

export interface PerformancePoint {
  label: string;
  revenue: number;
  visit: number;
}

export interface RealEstateReminder {
  id: string;
  month: string;
  day: string;
  title: string;
  description: string;
  avatars: string[];
}

export interface LeadContact {
  id: string;
  name: string;
  location: string;
  avatar: string;
}

export interface SalesChannelPoint {
  key: "online" | "offline" | "agent" | "marketing";
  label: string;
  value: number;
  color: string;
}

export interface RealEstateCalendarTask {
  id: number;
  title: string;
  address: string;
  date: { year: number; month: number; day: number };
  type: "schedule" | "assigned" | "all";
}

export type PropertyRowStatus =
  | "On rent"
  | "On sell"
  | "Renovation"
  | "On Construction";

export type ListingStatus = "Available" | "Occupied" | "Sold Out";

export interface RealEstateProperty {
  id: number;
  listingCode: string;
  name: string;
  title: string;
  thumbnailImage: string;
  image: string;
  address: string;
  location: string;
  status: PropertyRowStatus;
  priceMin: number;
  priceMax: number;
  sqft: number;
  complain: number;
  rooms: number;
  beds: number;
  baths: number;
  price: number;
  originalPrice?: number;
  priceType: string;
  rating: number;
  isFavorite: boolean;
  propertyType: "house" | "medical" | "office" | "shophouse" | "apartment";
  amenities: string[];
  isActive: boolean;
  type: string;
  units: number;
  cost: string;
  leads: {
    count: number;
    avatars: string[];
  };
  views: number;
  listingStatus: ListingStatus;
  isFeatured?: boolean;
  featuredSold?: number;
  featuredRented?: number;
  featuredViews?: string;
  featuredLeads?: number;
}

export interface MarketHistoryPoint {
  year: string;
  month: string;
  sales: number;
  rent: number;
  buy: number;
}

export const REAL_ESTATE_METRICS: RealEstateMetric[] = [
  {
    label: "Active Leads",
    value: "120",
    change: 12,
    positive: true,
    icon: "users",
  },
  {
    label: "Total Revenue",
    value: "$96.7M",
    change: 12,
    positive: true,
    icon: "dollar",
  },
  {
    label: "Active Listing",
    value: "23",
    change: -12,
    positive: false,
    icon: "building",
  },
  {
    label: "Total Closed",
    value: "42",
    change: 12,
    positive: true,
    icon: "check",
  },
];

export const PERFORMANCE_SERIES: Record<
  "weekly" | "monthly" | "yearly",
  PerformancePoint[]
> = {
  weekly: [
    { label: "Mon", revenue: 45, visit: 30 },
    { label: "Tue", revenue: 52, visit: 38 },
    { label: "Wed", revenue: 48, visit: 35 },
    { label: "Thu", revenue: 70, visit: 55 },
    { label: "Fri", revenue: 65, visit: 48 },
    { label: "Sat", revenue: 58, visit: 42 },
    { label: "Sun", revenue: 60, visit: 50 },
  ],
  monthly: [
    { label: "Jan", revenue: 48, visit: 36 },
    { label: "Feb", revenue: 51, visit: 39 },
    { label: "Mar", revenue: 54, visit: 41 },
    { label: "Apr", revenue: 58, visit: 44 },
    { label: "May", revenue: 57, visit: 43 },
    { label: "Jun", revenue: 61, visit: 47 },
    { label: "Jul", revenue: 59, visit: 45 },
    { label: "Aug", revenue: 63, visit: 49 },
    { label: "Sep", revenue: 62, visit: 48 },
    { label: "Oct", revenue: 66, visit: 51 },
    { label: "Nov", revenue: 65, visit: 50 },
    { label: "Dec", revenue: 69, visit: 54 },
  ],
  yearly: [
    { label: "2019", revenue: 35, visit: 25 },
    { label: "2020", revenue: 42, visit: 32 },
    { label: "2021", revenue: 55, visit: 45 },
    { label: "2022", revenue: 68, visit: 52 },
    { label: "2023", revenue: 78, visit: 62 },
    { label: "2024", revenue: 85, visit: 70 },
    { label: "2025", revenue: 92, visit: 78 },
  ],
};

export const REAL_ESTATE_REMINDERS: RealEstateReminder[] = [
  {
    id: "rem-1",
    month: "Oct",
    day: "08",
    title: "Follow up with client",
    description: "Follow up with Mr. Aditya about payment status.",
    avatars: ["/avatars/toby.jpg", "/avatars/hally.jpg"],
  },
  {
    id: "rem-2",
    month: "Oct",
    day: "12",
    title: "Upload new photos",
    description: "Upload new listing photos for the new villa launch.",
    avatars: ["/avatars/sofia.jpg"],
  },
  {
    id: "rem-3",
    month: "Oct",
    day: "17",
    title: "Review sales contract",
    description: "Review and sign contract draft for The Somerset sale.",
    avatars: ["/avatars/jackson.jpg", "/avatars/toby.jpg"],
  },
  {
    id: "rem-4",
    month: "Oct",
    day: "21",
    title: "Schedule property viewing",
    description: "Arrange a viewing of Cheery Castle for the Chen family.",
    avatars: ["/avatars/sofia.jpg"],
  },
  {
    id: "rem-5",
    month: "Oct",
    day: "28",
    title: "Renew listing agreement",
    description: "Renew the exclusive listing agreement for Summer House.",
    avatars: ["/avatars/hally.jpg", "/avatars/jackson.jpg"],
  },
];

export const REAL_ESTATE_LEADS: LeadContact[] = [
  {
    id: "lead-1",
    name: "Jessica Chen",
    location: "New York, Albany",
    avatar: "/avatars/sofia.jpg",
  },
  {
    id: "lead-2",
    name: "John Doe",
    location: "California, LA",
    avatar: "/avatars/toby.jpg",
  },
  {
    id: "lead-3",
    name: "Hailee S.",
    location: "New York, Troy",
    avatar: "/avatars/hally.jpg",
  },
  {
    id: "lead-4",
    name: "Evan Chris",
    location: "Ohio, Columbus",
    avatar: "/avatars/jackson.jpg",
  },
];

export const SALES_ANALYTICS_MONTHS = [
  { value: "jan-2022", label: "Jan, 2022" },
  { value: "feb-2022", label: "Feb, 2022" },
  { value: "mar-2022", label: "Mar, 2022" },
] as const;

export const SALES_ANALYTICS_DATA: Record<string, SalesChannelPoint[]> = {
  "jan-2022": [
    {
      key: "online",
      label: "Online Sale",
      value: 3425,
      color: "var(--primary)",
    },
    {
      key: "offline",
      label: "Offline Sale",
      value: 3120,
      color: "color-mix(in oklab, var(--primary) 65%, transparent)",
    },
    {
      key: "agent",
      label: "Agent Sale",
      value: 2472,
      color: "color-mix(in oklab, var(--primary) 38%, transparent)",
    },
    {
      key: "marketing",
      label: "Marketing Sale",
      value: 5120,
      color: "color-mix(in oklab, var(--primary) 18%, transparent)",
    },
  ],
  "feb-2022": [
    {
      key: "online",
      label: "Online Sale",
      value: 3560,
      color: "var(--primary)",
    },
    {
      key: "offline",
      label: "Offline Sale",
      value: 2980,
      color: "color-mix(in oklab, var(--primary) 65%, transparent)",
    },
    {
      key: "agent",
      label: "Agent Sale",
      value: 2610,
      color: "color-mix(in oklab, var(--primary) 38%, transparent)",
    },
    {
      key: "marketing",
      label: "Marketing Sale",
      value: 5040,
      color: "color-mix(in oklab, var(--primary) 18%, transparent)",
    },
  ],
  "mar-2022": [
    {
      key: "online",
      label: "Online Sale",
      value: 3350,
      color: "var(--primary)",
    },
    {
      key: "offline",
      label: "Offline Sale",
      value: 3260,
      color: "color-mix(in oklab, var(--primary) 65%, transparent)",
    },
    {
      key: "agent",
      label: "Agent Sale",
      value: 2550,
      color: "color-mix(in oklab, var(--primary) 38%, transparent)",
    },
    {
      key: "marketing",
      label: "Marketing Sale",
      value: 5280,
      color: "color-mix(in oklab, var(--primary) 18%, transparent)",
    },
  ],
};

export const REAL_ESTATE_CALENDAR_TASKS: RealEstateCalendarTask[] = [
  {
    id: 1,
    title: "Visit Client Michael Reynolds",
    address: "742 Oak Street, Denver, CO 80220",
    date: { year: 2025, month: 5, day: 2 },
    type: "schedule",
  },
  {
    id: 2,
    title: "Visit Client Sarah Thompson",
    address: "1256 Maple Ave, Austin, TX 78704",
    date: { year: 2025, month: 5, day: 2 },
    type: "schedule",
  },
  {
    id: 3,
    title: "Follow Up Aaliyah Lovato",
    address: "aaliyah123@listify.com | (512) 555-0398",
    date: { year: 2025, month: 5, day: 2 },
    type: "assigned",
  },
  {
    id: 4,
    title: "Property Inspection - The Orchid",
    address: "450 Park Ave, Ohio, Columbus",
    date: { year: 2025, month: 5, day: 8 },
    type: "schedule",
  },
  {
    id: 5,
    title: "Contract Review Meeting",
    address: "Online - Zoom Call",
    date: { year: 2025, month: 5, day: 8 },
    type: "assigned",
  },
  {
    id: 6,
    title: "Open House - Echelon West",
    address: "123 Main St, Ohio, Columbus",
    date: { year: 2025, month: 5, day: 9 },
    type: "all",
  },
  {
    id: 7,
    title: "Client Callback - John Doe",
    address: "john.doe@email.com | (555) 123-4567",
    date: { year: 2025, month: 5, day: 9 },
    type: "assigned",
  },
  {
    id: 8,
    title: "Site Visit - La Residence",
    address: "789 Elm Street, Ohio, Columbus",
    date: { year: 2025, month: 5, day: 15 },
    type: "schedule",
  },
  {
    id: 9,
    title: "Team Meeting",
    address: "Office Conference Room A",
    date: { year: 2025, month: 5, day: 20 },
    type: "all",
  },
  {
    id: 10,
    title: "Closing Meeting - Maison Sterling",
    address: "Legal Office, New York, Albany",
    date: { year: 2025, month: 5, day: 25 },
    type: "schedule",
  },
];

export const PROPERTIES: RealEstateProperty[] = [
  {
    id: 1,
    listingCode: "ID4567",
    name: "The Somerset",
    title: "The Somerset",
    thumbnailImage: "/images/real-estate/prop-01.jpg",
    image: "/images/real-estate/prop-01.jpg",
    address: "Jl. Klan Aldebaran Ou, Jakarta",
    location: "jakarta",
    status: "On rent",
    priceMin: 610000,
    priceMax: 630000,
    sqft: 50000,
    complain: 70,
    rooms: 8,
    beds: 4,
    baths: 3,
    price: 19999,
    priceType: "year",
    rating: 4.6,
    isFavorite: false,
    propertyType: "house",
    amenities: ["Garden", "Swimming Pool", "Garage"],
    isActive: false,
    type: "House",
    units: 48,
    cost: "$ 622K",
    leads: { count: 18, avatars: ["/avatars/hally.jpg", "/avatars/toby.jpg"] },
    views: 312,
    listingStatus: "Available",
    isFeatured: true,
    featuredSold: 175,
    featuredRented: 125,
    featuredViews: "2K+",
    featuredLeads: 14,
  },
  {
    id: 2,
    listingCode: "ID3321",
    name: "Happy Lagoon Farm",
    title: "Old Trafford Homes",
    thumbnailImage: "/images/real-estate/prop-02.jpg",
    image: "/images/real-estate/prop-02.jpg",
    address: "Jl. The Central Of Edelweis",
    location: "jakarta",
    status: "On sell",
    priceMin: 880000,
    priceMax: 930000,
    sqft: 45000,
    complain: 44,
    rooms: 4,
    beds: 3,
    baths: 2,
    price: 22396,
    priceType: "year",
    rating: 5,
    isFavorite: false,
    propertyType: "house",
    amenities: ["Garden", "Backyard", "Fireplace"],
    isActive: false,
    type: "House",
    units: 36,
    cost: "$ 905K",
    leads: {
      count: 26,
      avatars: ["/avatars/jackson.jpg", "/avatars/sofia.jpg"],
    },
    views: 445,
    listingStatus: "Occupied",
  },
  {
    id: 3,
    listingCode: "ID2345",
    name: "Green Hangout Place",
    title: "Maple Ridge Residence",
    thumbnailImage: "/images/real-estate/prop-03.jpg",
    image: "/images/real-estate/prop-03.jpg",
    address: "Jl. Pegangsaan Timur, Jakarta",
    location: "jakarta",
    status: "Renovation",
    priceMin: 650000,
    priceMax: 690000,
    sqft: 95000,
    complain: 53,
    rooms: 6,
    beds: 4,
    baths: 2,
    price: 15000,
    priceType: "year",
    rating: 4.9,
    isFavorite: true,
    propertyType: "house",
    amenities: ["Garden", "Gym", "Laundry"],
    isActive: false,
    type: "House",
    units: 14,
    cost: "$ 672K",
    leads: { count: 41, avatars: ["/avatars/toby.jpg", "/avatars/sofia.jpg"] },
    views: 156,
    listingStatus: "Sold Out",
  },
  {
    id: 4,
    listingCode: "ID9980",
    name: "Summer House",
    title: "Bougenville House",
    thumbnailImage: "/images/real-estate/prop-05.jpg",
    image: "/images/real-estate/prop-05.jpg",
    address: "Jl. Mencari Cinta Sejati, Jakarta",
    location: "jakarta",
    status: "On Construction",
    priceMin: 640000,
    priceMax: 670000,
    sqft: 100000,
    complain: 10,
    rooms: 9,
    beds: 5,
    baths: 3,
    price: 18989,
    originalPrice: 20000,
    priceType: "year",
    rating: 4.8,
    isFavorite: false,
    propertyType: "house",
    amenities: ["Swimming Pool", "Surveillance Cameras", "Garage"],
    isActive: true,
    type: "House",
    units: 52,
    cost: "$ 655K",
    leads: {
      count: 9,
      avatars: ["/avatars/hally.jpg", "/avatars/jackson.jpg"],
    },
    views: 267,
    listingStatus: "Available",
  },
  {
    id: 5,
    listingCode: "ID1144",
    name: "Cheery Castle",
    title: "Sunset Villa Bali",
    thumbnailImage: "/images/real-estate/prop-07.jpg",
    image: "/images/real-estate/prop-07.jpg",
    address: "Jl. Pantai Kuta, Bali",
    location: "bali",
    status: "On rent",
    priceMin: 580000,
    priceMax: 620000,
    sqft: 80000,
    complain: 90,
    rooms: 5,
    beds: 3,
    baths: 2,
    price: 25000,
    priceType: "year",
    rating: 4.7,
    isFavorite: false,
    propertyType: "house",
    amenities: ["Swimming Pool", "Garden", "Backyard"],
    isActive: true,
    type: "House",
    units: 28,
    cost: "$ 602K",
    leads: { count: 52, avatars: ["/avatars/sofia.jpg", "/avatars/hally.jpg"] },
    views: 891,
    listingStatus: "Occupied",
  },
  {
    id: 6,
    listingCode: "ID0987",
    name: "Lazy Shore Palace",
    title: "Medical Center Plaza",
    thumbnailImage: "/images/real-estate/prop-08.jpg",
    image: "/images/real-estate/prop-08.jpg",
    address: "Jl. Sudirman, Jakarta",
    location: "jakarta",
    status: "On sell",
    priceMin: 820000,
    priceMax: 860000,
    sqft: 170000,
    complain: 0,
    rooms: 12,
    beds: 0,
    baths: 4,
    price: 45000,
    priceType: "year",
    rating: 4.5,
    isFavorite: false,
    propertyType: "medical",
    amenities: ["Surveillance Cameras", "Laundry"],
    isActive: true,
    type: "Medical",
    units: 140,
    cost: "$ 842K",
    leads: {
      count: 6,
      avatars: ["/avatars/jackson.jpg", "/avatars/toby.jpg"],
    },
    views: 124,
    listingStatus: "Available",
  },
  {
    id: 7,
    listingCode: "ID5467",
    name: "Willow Creek Villa",
    title: "Modern Office Tower",
    thumbnailImage: "/images/real-estate/prop-10.jpg",
    image: "/images/real-estate/prop-10.jpg",
    address: "Jl. Gatot Subroto, Jakarta",
    location: "jakarta",
    status: "On rent",
    priceMin: 729000,
    priceMax: 765000,
    sqft: 115000,
    complain: 44,
    rooms: 20,
    beds: 0,
    baths: 6,
    price: 55000,
    priceType: "year",
    rating: 4.3,
    isFavorite: false,
    propertyType: "office",
    amenities: ["Gym", "Surveillance Cameras"],
    isActive: true,
    type: "Office",
    units: 64,
    cost: "$ 748K",
    leads: { count: 33, avatars: ["/avatars/toby.jpg", "/avatars/hally.jpg"] },
    views: 502,
    listingStatus: "Available",
  },
  {
    id: 8,
    listingCode: "ID2953",
    name: "Bright Forest Camp",
    title: "Cozy Apartment Surabaya",
    thumbnailImage: "/images/real-estate/prop-11.jpg",
    image: "/images/real-estate/prop-11.jpg",
    address: "Jl. Darmo, Surabaya",
    location: "surabaya",
    status: "On sell",
    priceMin: 630000,
    priceMax: 690000,
    sqft: 55000,
    complain: 10,
    rooms: 3,
    beds: 2,
    baths: 1,
    price: 8500,
    priceType: "year",
    rating: 4.4,
    isFavorite: false,
    propertyType: "apartment",
    amenities: ["Laundry", "Gym"],
    isActive: false,
    type: "Apartment",
    units: 120,
    cost: "$ 662K",
    leads: {
      count: 29,
      avatars: ["/avatars/sofia.jpg", "/avatars/jackson.jpg"],
    },
    views: 338,
    listingStatus: "Occupied",
  },
  {
    id: 9,
    listingCode: "ID8989",
    name: "Mountain Fabric",
    title: "Shophouse Heritage",
    thumbnailImage: "/images/real-estate/prop-12.jpg",
    image: "/images/real-estate/prop-12.jpg",
    address: "Jl. Malioboro, Jakarta",
    location: "jakarta",
    status: "On rent",
    priceMin: 910000,
    priceMax: 960000,
    sqft: 200000,
    complain: 53,
    rooms: 4,
    beds: 2,
    baths: 2,
    price: 12000,
    priceType: "year",
    rating: 4.2,
    isFavorite: false,
    propertyType: "shophouse",
    amenities: ["Backyard", "Garage"],
    isActive: false,
    type: "Shophouse",
    units: 18,
    cost: "$ 936K",
    leads: { count: 37, avatars: ["/avatars/hally.jpg", "/avatars/sofia.jpg"] },
    views: 673,
    listingStatus: "Sold Out",
  },
  {
    id: 10,
    listingCode: "ID4554",
    name: "Restful House",
    title: "Luxury Penthouse Bali",
    thumbnailImage: "/images/real-estate/prop-13.jpg",
    image: "/images/real-estate/prop-13.jpg",
    address: "Jl. Seminyak Beach, Bali",
    location: "bali",
    status: "Renovation",
    priceMin: 860000,
    priceMax: 940000,
    sqft: 110000,
    complain: 44,
    rooms: 7,
    beds: 4,
    baths: 3,
    price: 35000,
    priceType: "year",
    rating: 4.9,
    isFavorite: true,
    propertyType: "apartment",
    amenities: ["Swimming Pool", "Garden", "Gym", "Fireplace"],
    isActive: false,
    type: "Apartment",
    units: 44,
    cost: "$ 902K",
    leads: {
      count: 14,
      avatars: ["/avatars/jackson.jpg", "/avatars/hally.jpg"],
    },
    views: 221,
    listingStatus: "Available",
  },
  {
    id: 11,
    listingCode: "ID2132",
    name: "Hillside House",
    title: "Green Valley Estate",
    thumbnailImage: "/images/real-estate/prop-14.jpg",
    image: "/images/real-estate/prop-14.jpg",
    address: "Jl. Raya Ubud, Bali",
    location: "bali",
    status: "On rent",
    priceMin: 700000,
    priceMax: 745000,
    sqft: 75000,
    complain: 10,
    rooms: 6,
    beds: 3,
    baths: 2,
    price: 28000,
    priceType: "year",
    rating: 4.8,
    isFavorite: false,
    propertyType: "house",
    amenities: ["Garden", "Backyard", "Swimming Pool"],
    isActive: false,
    type: "House",
    units: 32,
    cost: "$ 724K",
    leads: { count: 48, avatars: ["/avatars/toby.jpg", "/avatars/sofia.jpg"] },
    views: 418,
    listingStatus: "Available",
  },
  {
    id: 12,
    listingCode: "ID0988",
    name: "Relaxed House",
    title: "City Center Apartment",
    thumbnailImage: "/images/real-estate/prop-15.jpg",
    image: "/images/real-estate/prop-15.jpg",
    address: "Jl. Tunjungan, Surabaya",
    location: "surabaya",
    status: "On Construction",
    priceMin: 950000,
    priceMax: 990000,
    sqft: 125000,
    complain: 70,
    rooms: 2,
    beds: 1,
    baths: 1,
    price: 6500,
    priceType: "year",
    rating: 4.1,
    isFavorite: false,
    propertyType: "apartment",
    amenities: ["Laundry", "Surveillance Cameras"],
    isActive: true,
    type: "Apartment",
    units: 86,
    cost: "$ 972K",
    leads: { count: 22, avatars: ["/avatars/hally.jpg", "/avatars/toby.jpg"] },
    views: 155,
    listingStatus: "Occupied",
  },
  {
    id: 13,
    listingCode: "DSH-001",
    name: "Maison Sterling",
    title: "Maison Sterling",
    thumbnailImage: "/images/real-estate/prop-16.jpg",
    image: "/images/real-estate/prop-16.jpg",
    address: "New York, Albany",
    location: "new-york",
    status: "On sell",
    priceMin: 1450000,
    priceMax: 1550000,
    sqft: 4200,
    complain: 55,
    rooms: 10,
    beds: 5,
    baths: 4,
    price: 125000,
    priceType: "year",
    rating: 4.8,
    isFavorite: false,
    propertyType: "house",
    amenities: ["Garden", "Garage", "Fireplace"],
    isActive: true,
    type: "House",
    units: 12,
    cost: "$ 1.5M",
    leads: {
      count: 32,
      avatars: ["/avatars/jackson.jpg", "/avatars/sofia.jpg"],
    },
    views: 125,
    listingStatus: "Occupied",
  },
  {
    id: 14,
    listingCode: "DSH-002",
    name: "The Orchid",
    title: "The Orchid",
    thumbnailImage: "/images/real-estate/prop-17.jpg",
    image: "/images/real-estate/prop-17.jpg",
    address: "Ohio, Columbus",
    location: "ohio",
    status: "On sell",
    priceMin: 500000,
    priceMax: 540000,
    sqft: 6800,
    complain: 30,
    rooms: 14,
    beds: 6,
    baths: 5,
    price: 95000,
    priceType: "year",
    rating: 4.9,
    isFavorite: true,
    propertyType: "house",
    amenities: ["Swimming Pool", "Garden", "Garage"],
    isActive: true,
    type: "Villa",
    units: 9300,
    cost: "$ 520K",
    leads: { count: 15, avatars: ["/avatars/sofia.jpg", "/avatars/toby.jpg"] },
    views: 930,
    listingStatus: "Available",
  },
  {
    id: 15,
    listingCode: "DSH-003",
    name: "Echelon West",
    title: "Echelon West",
    thumbnailImage: "/images/real-estate/prop-18.jpg",
    image: "/images/real-estate/prop-18.jpg",
    address: "Ohio, Columbus",
    location: "ohio",
    status: "On sell",
    priceMin: 670000,
    priceMax: 730000,
    sqft: 5100,
    complain: 42,
    rooms: 8,
    beds: 4,
    baths: 3,
    price: 78000,
    priceType: "year",
    rating: 4.7,
    isFavorite: false,
    propertyType: "house",
    amenities: ["Garden", "Gym"],
    isActive: false,
    type: "House",
    units: 25,
    cost: "$ 700K",
    leads: { count: 40, avatars: ["/avatars/hally.jpg", "/avatars/sofia.jpg"] },
    views: 355,
    listingStatus: "Available",
  },
  {
    id: 16,
    listingCode: "DSH-004",
    name: "La Residence",
    title: "La Residence",
    thumbnailImage: "/images/real-estate/prop-19.jpg",
    image: "/images/real-estate/prop-19.jpg",
    address: "Ohio, Columbus",
    location: "ohio",
    status: "On sell",
    priceMin: 680000,
    priceMax: 720000,
    sqft: 3800,
    complain: 88,
    rooms: 6,
    beds: 3,
    baths: 2,
    price: 62000,
    priceType: "year",
    rating: 4.5,
    isFavorite: false,
    propertyType: "apartment",
    amenities: ["Laundry", "Gym", "Surveillance Cameras"],
    isActive: false,
    type: "Apartment",
    units: 17,
    cost: "$ 700K",
    leads: {
      count: 11,
      avatars: ["/avatars/jackson.jpg", "/avatars/hally.jpg"],
    },
    views: 425,
    listingStatus: "Sold Out",
  },
];

export const ACTIVE_LISTINGS = PROPERTIES.filter((p) => p.isActive).map((p) => ({
  id: p.id,
  property: p.name,
  location: p.address,
  image: p.thumbnailImage,
  type: p.type,
  units: p.units,
  cost: p.cost,
  leads: p.leads,
  views: p.views,
  status: p.listingStatus,
}));

export const FEATURED_PROPERTY =
  PROPERTIES.find((p) => p.isFeatured) ?? PROPERTIES[0];

export const PROPERTY_DETAIL = {
  breadcrumbs: ["For Sale", "PA", "Harrisburg", "4430 Brighton Ct"],
  photos: [
    {
      url: "/images/real-estate/prop-04.jpg",
      alt: "Main interior living room view",
    },
    {
      url: "/images/real-estate/prop-06.jpg",
      alt: "Living room with fireplace",
    },
    {
      url: "/images/real-estate/prop-19.jpg",
      alt: "Bedroom with natural light",
    },
    {
      url: "/images/real-estate/prop-09.jpg",
      alt: "Kitchen with island",
    },
    {
      url: "/images/real-estate/prop-20.jpg",
      alt: "Backyard pool and exterior",
    },
  ],
  badge: "House for sale",
  price: "$659,000",
  address: "4430 Brighton Ct, Harrisburg, PA 17112",
  beds: 4,
  baths: 4,
  sqft: "3,824",
  estMonthly: "$4,370/mo",
  specs: [
    { label: "Property type", value: "Single Family Residence" },
    { label: "Price per sqft", value: "$172" },
    { label: "Floorplan", value: "Parker" },
    { label: "Builder", value: "Yingst Homes" },
    { label: "Garage", value: "2 Cars" },
    { label: "Areas", value: "0.36 Acres lot" },
  ],
  agent: {
    name: "Carolina Vassalo Coimbra",
    phone: "(305) 851-2820",
    email: "carolina45@gmail.com",
    message: "Hi Carolina, I would like to know more about this listing.",
  },
  specialFeatures: [
    "Fish pond",
    "Mature gardens",
    "Open concept",
    "Finished basement",
    "Custom large built-in",
    "Large family room",
    "Large walk-in pantry",
  ],
  description:
    "This gorgeous custom Yingst built home is located in the sought-after Fairway Estates neighborhood. Situated on a cul-de-sac overlooking the Colonial Club Golf Course, the views from this home do not disappoint. The first floor has hardwood flooring and tile throughout. The kitchen boasts custom solid birch cabinets, granite countertops, a six burner Viking stove, a second wall oven and built-in microwave. A large walk-in pantry provides generous space for your family. Upstairs, the primary suite features a spa-like bath with a soaking tub and a large walk-in closet, plus three additional bedrooms that share two full baths. The finished basement adds a family room, a home office and plenty of storage. Outside, a fish pond and mature gardens frame a private patio with views across the fairway.",
  marketValue: {
    title: "Estimated market value",
    stats: {
      zestimate: "$639,600",
      salesRange: "$608k-672k",
      rent: "$3,246/mo",
    },
    history: [
      { year: "2023", month: "Jan", sales: 48, rent: 24, buy: 12 },
      { year: "2023", month: "Feb", sales: 54, rent: 32, buy: 18 },
      { year: "2023", month: "Mar", sales: 62, rent: 40, buy: 24 },
      { year: "2023", month: "Apr", sales: 68, rent: 46, buy: 28 },
      { year: "2023", month: "May", sales: 74, rent: 52, buy: 34 },
      { year: "2023", month: "Jun", sales: 78, rent: 58, buy: 40 },
      { year: "2023", month: "Jul", sales: 72, rent: 50, buy: 30 },
      { year: "2023", month: "Aug", sales: 80, rent: 56, buy: 38 },
      { year: "2023", month: "Sep", sales: 66, rent: 42, buy: 26 },
      { year: "2023", month: "Oct", sales: 70, rent: 44, buy: 22 },
      { year: "2023", month: "Nov", sales: 76, rent: 48, buy: 28 },
      { year: "2023", month: "Dec", sales: 84, rent: 54, buy: 36 },
      { year: "2024", month: "Jan", sales: 52, rent: 30, buy: 14 },
      { year: "2024", month: "Feb", sales: 90, rent: 60, buy: 10 },
      { year: "2024", month: "Mar", sales: 108, rent: 78, buy: 24 },
      { year: "2024", month: "Apr", sales: 120, rent: 88, buy: 30 },
      { year: "2024", month: "May", sales: 112, rent: 98, buy: 42 },
      { year: "2024", month: "Jun", sales: 108, rent: 92, buy: 48 },
      { year: "2024", month: "Jul", sales: 104, rent: 70, buy: 20 },
      { year: "2024", month: "Aug", sales: 136, rent: 80, buy: 26 },
      { year: "2024", month: "Sep", sales: 70, rent: 44, buy: 32 },
      { year: "2024", month: "Oct", sales: 102, rent: 50, buy: 8 },
      { year: "2024", month: "Nov", sales: 74, rent: 38, buy: 18 },
      { year: "2024", month: "Dec", sales: 82, rent: 56, buy: 48 },
      { year: "2025", month: "Jan", sales: 88, rent: 54, buy: 22 },
      { year: "2025", month: "Feb", sales: 94, rent: 58, buy: 28 },
      { year: "2025", month: "Mar", sales: 102, rent: 66, buy: 36 },
      { year: "2025", month: "Apr", sales: 110, rent: 74, buy: 42 },
      { year: "2025", month: "May", sales: 118, rent: 84, buy: 48 },
      { year: "2025", month: "Jun", sales: 124, rent: 90, buy: 56 },
      { year: "2025", month: "Jul", sales: 116, rent: 82, buy: 44 },
      { year: "2025", month: "Aug", sales: 130, rent: 88, buy: 52 },
      { year: "2025", month: "Sep", sales: 108, rent: 70, buy: 40 },
      { year: "2025", month: "Oct", sales: 114, rent: 72, buy: 34 },
      { year: "2025", month: "Nov", sales: 120, rent: 78, buy: 38 },
      { year: "2025", month: "Dec", sales: 128, rent: 86, buy: 46 },
    ] satisfies MarketHistoryPoint[],
  },
};
