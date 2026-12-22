export type ProductStatus = "active" | "out-of-stock" | "closed-for-sale";

export interface ProductRecord {
  id: number;
  name: string;
  image: string;
  description: string;
  category: string;
  sku: string;
  stock: number;
  price: number;
  rating: number;
  status: ProductStatus;
  createdAt: string;
}

export const PRODUCTS_KPI_STATS = [
  { title: "Total sales", value: "$30,230", change: "+20.1%", positive: true },
  { title: "Number of sales", value: "982", change: "+5.02%", positive: true },
  { title: "Affiliate", value: "$4,530", change: "+3.1%", positive: true },
  { title: "Discounts", value: "$2,230", change: "-3.58%", positive: false },
];

export const PRODUCTS_DATA: ProductRecord[] = [
  {
    id: 1,
    name: "Heavyweight Pullover Hoodie",
    image: "/images/products/01.jpeg",
    description:
      "Heavyweight fleece pullover hoodie in gray with kangaroo pocket and adjustable drawstring hood",
    category: "Hoodies",
    sku: "HDX-4821",
    stock: 12,
    price: 64.9,
    rating: 4.8,
    status: "active",
    createdAt: "2026-07-18",
  },
  {
    id: 2,
    name: "Classic Crew Neck T-Shirt",
    image: "/images/products/02.jpeg",
    description:
      "Classic crew neck t-shirt in black, 100% combed cotton with a regular fit",
    category: "T-Shirts",
    sku: "TSH-1174",
    stock: 34,
    price: 24.5,
    rating: 4.6,
    status: "active",
    createdAt: "2026-07-02",
  },
  {
    id: 3,
    name: "Tapered Fleece Joggers",
    image: "/images/products/03.jpeg",
    description:
      "Tapered fleece joggers in black with zip pockets, elastic waistband and ribbed cuffs",
    category: "Pants",
    sku: "PNT-3308",
    stock: 0,
    price: 49.9,
    rating: 4.4,
    status: "out-of-stock",
    createdAt: "2026-06-21",
  },
  {
    id: 4,
    name: "Six-Panel Baseball Cap",
    image: "/images/products/04.jpeg",
    description:
      "Six-panel baseball cap in red with curved brim and adjustable strap closure",
    category: "Accessories",
    sku: "ACC-2296",
    stock: 48,
    price: 19.99,
    rating: 4.7,
    status: "active",
    createdAt: "2026-06-09",
  },
  {
    id: 5,
    name: "Fleece Sweatpants",
    image: "/images/products/05.jpeg",
    description:
      "Fleece sweatpants in red with drawstring waist, side pockets and cuffed ankles",
    category: "Pants",
    sku: "PNT-7712",
    stock: 7,
    price: 44.5,
    rating: 4.2,
    status: "active",
    createdAt: "2026-05-27",
  },
  {
    id: 6,
    name: "Pro Wireless Game Controller",
    image: "/images/products/06.jpeg",
    description:
      "Pro wireless game controller in white and orange with textured grips and remappable buttons",
    category: "Electronics",
    sku: "ELC-5521",
    stock: 0,
    price: 89,
    rating: 4.5,
    status: "out-of-stock",
    createdAt: "2026-05-15",
  },
  {
    id: 7,
    name: "Urban Electric City Bike",
    image: "/images/products/07.jpeg",
    description:
      "Urban electric city bike with 250W hub motor, removable battery and 60 km range",
    category: "Sports",
    sku: "SPT-8830",
    stock: 3,
    price: 1249,
    rating: 4.9,
    status: "active",
    createdAt: "2026-05-02",
  },
  {
    id: 8,
    name: "Relaxed Fit Hoodie",
    image: "/images/products/01.jpeg",
    description:
      "Relaxed fit hoodie in gray, brushed fleece interior with dropped shoulders",
    category: "Hoodies",
    sku: "HDX-6642",
    stock: 15,
    price: 59.9,
    rating: 4.7,
    status: "active",
    createdAt: "2026-04-19",
  },
  {
    id: 9,
    name: "Premium Cotton T-Shirt",
    image: "/images/products/02.jpeg",
    description:
      "Premium cotton t-shirt in black with reinforced collar and pre-shrunk fabric",
    category: "T-Shirts",
    sku: "TSH-9917",
    stock: 62,
    price: 29.99,
    rating: 4.6,
    status: "active",
    createdAt: "2026-04-07",
  },
  {
    id: 10,
    name: "Slim Fit Track Pants",
    image: "/images/products/03.jpeg",
    description:
      "Slim fit track pants in black with ankle zips and moisture wicking fabric",
    category: "Pants",
    sku: "PNT-2481",
    stock: 3,
    price: 39.99,
    rating: 4.1,
    status: "closed-for-sale",
    createdAt: "2026-03-25",
  },
  {
    id: 11,
    name: "Curved Brim Dad Cap",
    image: "/images/products/04.jpeg",
    description:
      "Curved brim dad cap in red, unstructured crown with brass buckle closure",
    category: "Accessories",
    sku: "ACC-7745",
    stock: 9,
    price: 21.5,
    rating: 4.8,
    status: "active",
    createdAt: "2026-03-11",
  },
  {
    id: 12,
    name: "Cuffed Jogger Sweatpants",
    image: "/images/products/05.jpeg",
    description:
      "Cuffed jogger sweatpants in red, midweight fleece with tapered leg",
    category: "Pants",
    sku: "PNT-1109",
    stock: 0,
    price: 42,
    rating: 4.9,
    status: "out-of-stock",
    createdAt: "2026-02-28",
  },
];

export interface ProductReview {
  id: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  title: string;
  body: string;
}

export const PRODUCT_GALLERY_IMAGES = [
  "/images/products/01.jpeg",
  "/images/products/02.jpeg",
  "/images/products/03.jpeg",
  "/images/products/04.jpeg",
  "/images/products/05.jpeg",
  "/images/products/06.jpeg",
];

export const PRODUCT_KEY_FEATURES = [
  "Premium cotton blend fabric",
  "Relaxed, true-to-size fit",
  "Machine washable at 30°C",
  "Ethically made in certified factories",
];

export const PRODUCT_COLORS = [
  { value: "gray", label: "Heather gray", swatch: "oklch(0.72 0 0)" },
  { value: "black", label: "Black", swatch: "oklch(0.2 0 0)" },
  { value: "white", label: "Off white", swatch: "oklch(0.97 0.005 90)" },
];

export const PRODUCT_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

export const PRODUCT_DETAIL_REVIEWS: ProductReview[] = [
  {
    id: "rev-1",
    author: "Chris T.",
    initials: "CT",
    rating: 5,
    date: "1 day ago",
    title: "Great for everyday use",
    body: "Perfect for daily use. It’s simple, efficient, and does exactly what it promises. Definitely worth the money.",
  },
  {
    id: "rev-2",
    author: "Michael B.",
    initials: "MB",
    rating: 5,
    date: "4 days ago",
    title: "Satisfied with my purchase",
    body: "I’m really happy with this purchase. The quality is great, and it works just as described. No complaints so far!",
  },
  {
    id: "rev-3",
    author: "Mark P.",
    initials: "MP",
    rating: 3,
    date: "5 days ago",
    title: "Decent but could be better",
    body: "The product is okay, but I expected more for the price. A few minor flaws, but overall, it's acceptable.",
  },
  {
    id: "rev-4",
    author: "Anna M.",
    initials: "AM",
    rating: 2,
    date: "6 days ago",
    title: "Could be improved",
    body: "The product works, but there’s room for improvement. It does its job, but the build quality feels a bit cheap.",
  },
  {
    id: "rev-5",
    author: "Jessica K.",
    initials: "JK",
    rating: 5,
    date: "2 weeks ago",
    title: "Beautiful design",
    body: "I love the sleek design and the ease of use. Haven’t come across such a stylish product in a long time. Highly satisfied!",
  },
  {
    id: "rev-6",
    author: "Lisa G.",
    initials: "LG",
    rating: 4,
    date: "3 weeks ago",
    title: "Not worth the price",
    body: "The product does the job, but I feel it’s overpriced for what it offers. There are better options available at a similar price.",
  },
  {
    id: "rev-7",
    author: "David L.",
    initials: "DL",
    rating: 5,
    date: "1 month ago",
    title: "Highly functional and stylish",
    body: "This product is both functional and stylish. It fits perfectly with my needs, and I’m really impressed with the overall quality.",
  },
  {
    id: "rev-8",
    author: "Rachel W.",
    initials: "RW",
    rating: 5,
    date: "1 month ago",
    title: "Warm and heavyweight",
    body: "The fleece feels substantial without being bulky. Washed twice already and zero pilling or shrinkage.",
  },
  {
    id: "rev-9",
    author: "Daniel S.",
    initials: "DS",
    rating: 4,
    date: "2 months ago",
    title: "Solid everyday staple",
    body: "True to size with comfortable cuffs and hood structure. Would love to see a forest green colorway next.",
  },
  {
    id: "rev-10",
    author: "Emily R.",
    initials: "ER",
    rating: 5,
    date: "2 months ago",
    title: "Fast delivery and great fit",
    body: "Arrived quickly in minimal packaging and fit right out of the box. Bought a second one in black.",
  },
  {
    id: "rev-11",
    author: "Kevin H.",
    initials: "KH",
    rating: 4,
    date: "3 months ago",
    title: "Soft brushed interior",
    body: "Super comfortable for chilly mornings. Stitching around the kangaroo pocket is clean and durable.",
  },
  {
    id: "rev-12",
    author: "Sofia N.",
    initials: "SN",
    rating: 5,
    date: "3 months ago",
    title: "Exceeded expectations",
    body: "Easily my favorite pullover in the closet. Great drape and holds its shape well after repeated wears.",
  },
];

export type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";

export interface OrderRecord {
  id: number;
  customer: {
    name: string;
    email: string;
  };
  product_name: string;
  image: string;
  price: number;
  type: "Sale" | "Refund";
  status: OrderStatus;
  date: string;
}

export const ORDERS_DATA: OrderRecord[] = [
  {
    id: 84231,
    customer: { name: "Liam Johnson", email: "liam.johnson@example.com" },
    product_name: "Heavyweight Pullover Hoodie",
    image: "/images/products/01.jpeg",
    price: 64.9,
    type: "Sale",
    status: "delivered",
    date: "2026-11-24",
  },
  {
    id: 84230,
    customer: { name: "Emma Brown", email: "emma.brown@example.com" },
    product_name: "Urban Electric City Bike",
    image: "/images/products/07.jpeg",
    price: 1249,
    type: "Sale",
    status: "pending",
    date: "2026-11-22",
  },
  {
    id: 84229,
    customer: { name: "Noah Fischer", email: "noah.fischer@example.com" },
    product_name: "Classic Crew Neck T-Shirt",
    image: "/images/products/02.jpeg",
    price: 24.5,
    type: "Sale",
    status: "shipped",
    date: "2026-11-21",
  },
  {
    id: 84228,
    customer: { name: "Olivia Martin", email: "olivia.martin@example.com" },
    product_name: "Pro Wireless Game Controller",
    image: "/images/products/06.jpeg",
    price: 89,
    type: "Sale",
    status: "delivered",
    date: "2026-11-19",
  },
  {
    id: 84227,
    customer: { name: "Ava Wilson", email: "ava.wilson@example.com" },
    product_name: "Six-Panel Baseball Cap",
    image: "/images/products/04.jpeg",
    price: 19.99,
    type: "Refund",
    status: "cancelled",
    date: "2026-11-17",
  },
  {
    id: 84226,
    customer: { name: "James Miller", email: "james.miller@example.com" },
    product_name: "Tapered Fleece Joggers",
    image: "/images/products/03.jpeg",
    price: 49.9,
    type: "Sale",
    status: "delivered",
    date: "2026-11-15",
  },
  {
    id: 84225,
    customer: { name: "Sophia Davis", email: "sophia.davis@example.com" },
    product_name: "Fleece Sweatpants",
    image: "/images/products/05.jpeg",
    price: 44.5,
    type: "Sale",
    status: "shipped",
    date: "2026-11-13",
  },
  {
    id: 84224,
    customer: { name: "Mia Garcia", email: "mia.garcia@example.com" },
    product_name: "Relaxed Fit Hoodie",
    image: "/images/products/01.jpeg",
    price: 59.9,
    type: "Sale",
    status: "pending",
    date: "2026-11-11",
  },
  {
    id: 84223,
    customer: { name: "Lucas Rodriguez", email: "lucas.rodriguez@example.com" },
    product_name: "Premium Cotton T-Shirt",
    image: "/images/products/02.jpeg",
    price: 29.99,
    type: "Sale",
    status: "delivered",
    date: "2026-11-08",
  },
  {
    id: 84222,
    customer: { name: "Isabella Martinez", email: "isabella.martinez@example.com" },
    product_name: "Slim Fit Track Pants",
    image: "/images/products/03.jpeg",
    price: 39.99,
    type: "Refund",
    status: "cancelled",
    date: "2026-11-05",
  },
  {
    id: 84221,
    customer: { name: "Ethan Anderson", email: "ethan.anderson@example.com" },
    product_name: "Curved Brim Dad Cap",
    image: "/images/products/04.jpeg",
    price: 21.5,
    type: "Sale",
    status: "delivered",
    date: "2026-11-02",
  },
  {
    id: 84220,
    customer: { name: "Charlotte Thomas", email: "charlotte.thomas@example.com" },
    product_name: "Cuffed Jogger Sweatpants",
    image: "/images/products/05.jpeg",
    price: 42,
    type: "Sale",
    status: "shipped",
    date: "2026-10-31",
  },
  {
    id: 84219,
    customer: { name: "Henry Clark", email: "henry.clark@example.com" },
    product_name: "Pro Wireless Game Controller",
    image: "/images/products/06.jpeg",
    price: 89,
    type: "Sale",
    status: "pending",
    date: "2026-10-28",
  },
  {
    id: 84218,
    customer: { name: "Amelia Lewis", email: "amelia.lewis@example.com" },
    product_name: "Heavyweight Pullover Hoodie",
    image: "/images/products/01.jpeg",
    price: 64.9,
    type: "Sale",
    status: "delivered",
    date: "2026-10-25",
  },
  {
    id: 84217,
    customer: { name: "Benjamin Walker", email: "benjamin.walker@example.com" },
    product_name: "Urban Electric City Bike",
    image: "/images/products/07.jpeg",
    price: 1249,
    type: "Sale",
    status: "delivered",
    date: "2026-10-22",
  },
];

export interface OrderDetailData {
  id: number;
  status: OrderStatus;
  placedOn: string;
  trackingNumber: string;
  paymentMethod: string;
  timeline: {
    label: string;
    date: string;
    completed: boolean;
  }[];
  items: {
    id: number;
    name: string;
    sku: string;
    image: string;
    quantity: number;
    price: number;
  }[];
  discount: number;
  shipping: number;
  taxRate: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}

export const DEFAULT_ORDER_DETAIL: OrderDetailData = {
  id: 84232,
  status: "shipped",
  placedOn: "Nov 20, 2026",
  trackingNumber: "1Z 999 AA1 0123 4567 84",
  paymentMethod: "Visa ending in 1234",
  timeline: [
    { label: "Processing", date: "Nov 20", completed: true },
    { label: "Shipped", date: "Nov 22", completed: true },
    { label: "Out for delivery", date: "Est. Nov 25", completed: false },
    { label: "Delivered", date: "Est. Nov 26", completed: false },
  ],
  items: [
    {
      id: 1,
      name: "Heavyweight Pullover Hoodie",
      sku: "HDX-4821",
      image: "/images/products/01.jpeg",
      quantity: 1,
      price: 64.9,
    },
    {
      id: 2,
      name: "Classic Crew Neck T-Shirt",
      sku: "TSH-1174",
      image: "/images/products/02.jpeg",
      quantity: 2,
      price: 24.5,
    },
  ],
  discount: 10,
  shipping: 10,
  taxRate: 0.08,
  customer: {
    name: "Alice Johnson",
    email: "alice@example.com",
    phone: "+1 701 555 1122",
    address: "123 Main St, Anytown, AN 12345",
  },
};
