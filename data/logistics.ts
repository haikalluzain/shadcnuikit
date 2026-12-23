import rawRoutes from "@/data/logistics-routes.json";

export const NOW = new Date("2026-11-24T10:00:00");

export const number = new Intl.NumberFormat("en-US");
export const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function clock(minutes: number): string {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

export function generateAvatarFallback(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export type Place = {
  id: string;
  name: string;
  area: string;
  lng: number;
  lat: number;
};

export const places: Record<string, Place> = {
  redhook: { id: "redhook", name: "Red Hook DC", area: "Brooklyn", lng: -74.011, lat: 40.676 },
  maspeth: { id: "maspeth", name: "Maspeth Yard", area: "Queens", lng: -73.912, lat: 40.725 },
  secaucus: { id: "secaucus", name: "Secaucus Hub", area: "New Jersey", lng: -74.057, lat: 40.79 },
  jfk: { id: "jfk", name: "JFK Cargo Center", area: "Queens", lng: -73.79, lat: 40.656 },
  newark: { id: "newark", name: "Port Newark", area: "New Jersey", lng: -74.15, lat: 40.69 },
  times: { id: "times", name: "W 44th St", area: "Midtown", lng: -73.9855, lat: 40.758 },
  uws: { id: "uws", name: "Amsterdam Ave", area: "Upper West Side", lng: -73.975, lat: 40.787 },
  harlem: { id: "harlem", name: "Frederick Douglass Blvd", area: "Harlem", lng: -73.944, lat: 40.809 },
  huntspoint: { id: "huntspoint", name: "Hunts Point Market", area: "Bronx", lng: -73.88, lat: 40.813 },
  williamsburg: { id: "williamsburg", name: "Bedford Ave", area: "Williamsburg", lng: -73.957, lat: 40.714 },
  bushwick: { id: "bushwick", name: "Knickerbocker Ave", area: "Bushwick", lng: -73.921, lat: 40.694 },
  parkslope: { id: "parkslope", name: "7th Ave", area: "Park Slope", lng: -73.98, lat: 40.671 },
  jamaica: { id: "jamaica", name: "Jamaica Ave", area: "Jamaica", lng: -73.8, lat: 40.702 },
  flushing: { id: "flushing", name: "Main St", area: "Flushing", lng: -73.83, lat: 40.759 },
  stgeorge: { id: "stgeorge", name: "St George Terminal", area: "Staten Island", lng: -74.077, lat: 40.643 },
  jerseycity: { id: "jerseycity", name: "Newport Mall", area: "Jersey City", lng: -74.043, lat: 40.718 },
  hoboken: { id: "hoboken", name: "Washington St", area: "Hoboken", lng: -74.032, lat: 40.744 },
  lic: { id: "lic", name: "Vernon Blvd", area: "Long Island City", lng: -73.944, lat: 40.745 },
  jackson: { id: "jackson", name: "37th Ave", area: "Jackson Heights", lng: -73.883, lat: 40.755 },
  corona: { id: "corona", name: "Roosevelt Ave", area: "Corona", lng: -73.862, lat: 40.749 },
};

export const warehouses: Place[] = [
  "redhook",
  "maspeth",
  "secaucus",
  "jfk",
  "newark",
].map((id) => places[id]);

export type Driver = {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  rating: number;
  team: "Brooklyn" | "Queens" | "New Jersey";
};

export const drivers: Driver[] = [
  { id: "d1", name: "Ethan Brooks", avatar: "/avatars/jackson.jpg", phone: "+1 (347) 555-0182", rating: 4.8, team: "Brooklyn" },
  { id: "d2", name: "Olivia Reed", avatar: "/avatars/hally.jpg", phone: "+1 (718) 555-0127", rating: 4.6, team: "Queens" },
  { id: "d3", name: "Maya Chen", avatar: "/avatars/sofia.jpg", phone: "+1 (201) 555-0164", rating: 4.9, team: "New Jersey" },
  { id: "d4", name: "Lucas Ward", avatar: "/avatars/toby.jpg", phone: "+1 (347) 555-0109", rating: 4.7, team: "Brooklyn" },
  { id: "d5", name: "Noah Patel", avatar: "/avatars/jackson.jpg", phone: "+1 (718) 555-0151", rating: 4.5, team: "Queens" },
  { id: "d6", name: "Ava Kim", avatar: "/avatars/hally.jpg", phone: "+1 (973) 555-0196", rating: 4.8, team: "New Jersey" },
  { id: "d7", name: "Liam Garcia", avatar: "/avatars/toby.jpg", phone: "+1 (718) 555-0173", rating: 4.4, team: "Queens" },
  { id: "d8", name: "Sofia Rossi", avatar: "/avatars/sofia.jpg", phone: "+1 (201) 555-0138", rating: 4.9, team: "New Jersey" },
  { id: "d9", name: "James Rodri", avatar: "/avatars/jackson.jpg", phone: "+1 (347) 555-0145", rating: 4.6, team: "Brooklyn" },
];

export function driverById(id: string | null): Driver | null {
  return drivers.find((d) => d.id === id) ?? null;
}

type RouteGeometryEntry = {
  coordinates: [number, number][];
  km: number;
  minutes: number;
  legs: { km: number; min: number }[];
  waypoints: [number, number][];
};

const routesMap = rawRoutes as unknown as Record<string, RouteGeometryEntry>;

export type VehicleStatus =
  | "on-route"
  | "delayed"
  | "completed"
  | "idle"
  | "maintenance";

export type RouteStop = {
  place: Place;
  planned: number;
  eta: number;
  done: boolean;
  packages: number;
};

export type VehicleRoute = {
  coordinates: [number, number][];
  km: number;
  progress: number;
  stops: RouteStop[];
  shipmentId: string;
};

export type Vehicle = {
  id: string;
  type: "Box truck" | "Reefer truck" | "Cargo van" | "Semi trailer";
  plate: string;
  driverId: string | null;
  status: VehicleStatus;
  home: string;
  route?: VehicleRoute;
  location: { lng: number; lat: number };
  speedKmh: number;
  loadKg: number;
  capacityKg: number;
  fuel: number;
  engineTempC: number;
  mileageKm: number;
  nextServiceKm: number;
  lastServiced: string;
  insuranceExpiry: string;
  registrationExpiry: string;
};

function interpolateLocation(
  coords: [number, number][],
  progress: number
): { lng: number; lat: number } {
  const segLen = (idx: number) => {
    const [lng1, lat1] = coords[idx];
    const [lng2, lat2] = coords[idx + 1];
    return Math.hypot((lng2 - lng1) * Math.cos((lat1 * Math.PI) / 180), lat2 - lat1);
  };
  let total = 0;
  for (let i = 0; i < coords.length - 1; i += 1) {
    total += segLen(i);
  }
  let target = Math.min(1, Math.max(0, progress)) * total;
  for (let i = 0; i < coords.length - 1; i += 1) {
    const len = segLen(i);
    if (target <= len && len > 0) {
      const ratio = target / len;
      return {
        lng: coords[i][0] + (coords[i + 1][0] - coords[i][0]) * ratio,
        lat: coords[i][1] + (coords[i + 1][1] - coords[i][1]) * ratio,
      };
    }
    target -= len;
  }
  const [lng, lat] = coords[coords.length - 1];
  return { lng, lat };
}

function buildVehicleRoute(
  vehicleKey: string,
  stopPlaceIds: string[],
  opts: {
    delay: number;
    progress: number;
    shipmentId: string;
    packages: number[];
  }
): { route: VehicleRoute; location: { lng: number; lat: number } } {
  const entry = routesMap[vehicleKey];
  const coords = entry.coordinates;
  const legDurations = entry.legs.map((leg) => Math.round(1.8 * leg.min) + 12);
  const totalLegDuration = legDurations.reduce((a, b) => a + b, 0);
  const startMinute = Math.round(
    600 -
      opts.delay -
      opts.progress * totalLegDuration -
      95 * (opts.progress >= 1 ? 1 : 0)
  );
  const totalLegKm = entry.legs.reduce((a, b) => a + b.km, 0);
  let elapsed = startMinute;
  let coveredKm = 0;

  const stops: RouteStop[] = stopPlaceIds.map((placeId, idx) => {
    if (idx > 0) {
      elapsed += legDurations[idx - 1];
      coveredKm += entry.legs[idx - 1].km;
    }
    const kmRatio = totalLegKm ? coveredKm / totalLegKm : 0;
    const done = kmRatio <= opts.progress + 1e-9;
    const eta = done
      ? elapsed + Math.round(opts.delay * kmRatio)
      : elapsed + opts.delay;
    return {
      place: places[placeId],
      planned: elapsed,
      eta,
      done,
      packages: opts.packages[idx] ?? 0,
    };
  });

  return {
    route: {
      coordinates: coords,
      km: entry.km,
      progress: opts.progress,
      stops,
      shipmentId: opts.shipmentId,
    },
    location: interpolateLocation(coords, opts.progress),
  };
}

const DEFAULT_MAINT = {
  lastServiced: "2026-09-14",
  insuranceExpiry: "2027-06-30",
  registrationExpiry: "2027-03-31",
};

export const vehicles: Vehicle[] = [
  {
    ...DEFAULT_MAINT,
    id: "TRK-208",
    type: "Box truck",
    plate: "NY 84-KLM",
    driverId: "d1",
    status: "delayed",
    home: "redhook",
    ...buildVehicleRoute(
      "TRK-208",
      ["redhook", "parkslope", "williamsburg", "lic", "jackson", "corona", "flushing"],
      { delay: 25, progress: 0.42, shipmentId: "SHP-2026-00847", packages: [0, 6, 9, 4, 7, 5, 8] }
    ),
    speedKmh: 18,
    loadKg: 2140,
    capacityKg: 4500,
    fuel: 54,
    engineTempC: 94,
    mileageKm: 84210,
    nextServiceKm: 85000,
  },
  {
    ...DEFAULT_MAINT,
    id: "TRK-115",
    type: "Reefer truck",
    plate: "NY 21-RFT",
    driverId: "d2",
    status: "delayed",
    home: "maspeth",
    ...buildVehicleRoute(
      "TRK-115",
      ["maspeth", "huntspoint", "harlem"],
      { delay: 40, progress: 0.48, shipmentId: "SHP-2026-00851", packages: [0, 14, 10] }
    ),
    speedKmh: 9,
    loadKg: 3820,
    capacityKg: 6000,
    fuel: 61,
    engineTempC: 97,
    mileageKm: 121480,
    nextServiceKm: 122000,
  },
  {
    ...DEFAULT_MAINT,
    id: "VAN-014",
    type: "Cargo van",
    plate: "NJ 55-VNA",
    driverId: "d3",
    status: "on-route",
    home: "secaucus",
    ...buildVehicleRoute(
      "VAN-014",
      ["secaucus", "hoboken", "times", "uws"],
      { delay: 0, progress: 0.71, shipmentId: "SHP-2026-00849", packages: [0, 5, 7, 6] }
    ),
    speedKmh: 24,
    loadKg: 410,
    capacityKg: 1400,
    fuel: 72,
    engineTempC: 88,
    mileageKm: 46320,
    nextServiceKm: 60000,
  },
  {
    ...DEFAULT_MAINT,
    id: "VAN-021",
    type: "Cargo van",
    plate: "NY 70-WRD",
    driverId: "d4",
    status: "completed",
    home: "redhook",
    ...buildVehicleRoute(
      "VAN-021",
      ["redhook", "bushwick", "williamsburg"],
      { delay: 0, progress: 1, shipmentId: "SHP-2026-00838", packages: [0, 8, 6] }
    ),
    speedKmh: 0,
    loadKg: 0,
    capacityKg: 1400,
    fuel: 48,
    engineTempC: 88,
    mileageKm: 58740,
    nextServiceKm: 60000,
  },
  {
    ...DEFAULT_MAINT,
    id: "TRK-302",
    type: "Box truck",
    plate: "NY 33-PTL",
    driverId: "d5",
    status: "on-route",
    home: "jfk",
    ...buildVehicleRoute(
      "TRK-302",
      ["jfk", "jamaica", "flushing"],
      { delay: 0, progress: 0.34, shipmentId: "SHP-2026-00852", packages: [0, 11, 9] }
    ),
    speedKmh: 31,
    loadKg: 2960,
    capacityKg: 4500,
    fuel: 81,
    engineTempC: 88,
    mileageKm: 67110,
    nextServiceKm: 75000,
  },
  {
    ...DEFAULT_MAINT,
    id: "TRK-417",
    type: "Semi trailer",
    plate: "NJ 47-KIM",
    driverId: "d6",
    status: "on-route",
    home: "newark",
    ...buildVehicleRoute(
      "TRK-417",
      ["newark", "jerseycity", "stgeorge"],
      { delay: 0, progress: 0.63, shipmentId: "SHP-2026-00848", packages: [0, 18, 22] }
    ),
    speedKmh: 46,
    loadKg: 11800,
    capacityKg: 18000,
    fuel: 66,
    engineTempC: 88,
    mileageKm: 203560,
    nextServiceKm: 210000,
  },
  {
    ...DEFAULT_MAINT,
    id: "VAN-033",
    type: "Cargo van",
    plate: "NY 09-GRC",
    driverId: "d7",
    status: "on-route",
    home: "maspeth",
    ...buildVehicleRoute(
      "VAN-033",
      ["maspeth", "williamsburg", "parkslope"],
      { delay: 0, progress: 0.18, shipmentId: "SHP-2026-00853", packages: [0, 4, 6] }
    ),
    speedKmh: 21,
    loadKg: 620,
    capacityKg: 1400,
    fuel: 88,
    engineTempC: 88,
    mileageKm: 31980,
    nextServiceKm: 45000,
  },
  {
    ...DEFAULT_MAINT,
    id: "TRK-520",
    type: "Box truck",
    plate: "NJ 62-RSS",
    driverId: "d8",
    status: "on-route",
    home: "secaucus",
    ...buildVehicleRoute(
      "TRK-520",
      ["secaucus", "harlem", "huntspoint"],
      { delay: 0, progress: 0.86, shipmentId: "SHP-2026-00850", packages: [0, 12, 9] }
    ),
    speedKmh: 28,
    loadKg: 1180,
    capacityKg: 4500,
    fuel: 43,
    engineTempC: 88,
    mileageKm: 98400,
    nextServiceKm: 100000,
  },
  {
    ...DEFAULT_MAINT,
    id: "VAN-009",
    type: "Cargo van",
    plate: "NY 18-IDL",
    driverId: null,
    status: "idle",
    home: "maspeth",
    location: { lng: -73.9135, lat: 40.7262 },
    speedKmh: 0,
    loadKg: 0,
    capacityKg: 1400,
    fuel: 92,
    engineTempC: 0,
    mileageKm: 22410,
    nextServiceKm: 30000,
  },
  {
    id: "TRK-611",
    type: "Reefer truck",
    plate: "NY 76-SRV",
    driverId: "d9",
    status: "maintenance",
    home: "redhook",
    location: { lng: -74.0098, lat: 40.6772 },
    speedKmh: 0,
    loadKg: 0,
    capacityKg: 6000,
    fuel: 35,
    engineTempC: 0,
    mileageKm: 160220,
    nextServiceKm: 160000,
    lastServiced: "2026-05-02",
    insuranceExpiry: "2027-06-30",
    registrationExpiry: "2026-12-12",
  },
];

export function vehicleById(id: string | null): Vehicle | undefined {
  return vehicles.find((v) => v.id === id);
}

export function nextStop(v: Vehicle): RouteStop | null {
  return v.route?.stops.find((s) => !s.done) ?? null;
}

export function delayMinutes(v: Vehicle): number {
  const s = nextStop(v);
  return s ? Math.max(0, s.eta - s.planned) : 0;
}

export function remainingKm(v: Vehicle): number {
  return v.route ? Math.round(v.route.km * (1 - v.route.progress) * 10) / 10 : 0;
}

export type ShipmentStatus =
  | "scheduled"
  | "in-transit"
  | "out-for-delivery"
  | "delivered"
  | "exception"
  | "returned";

export type ShipmentService = "Same day" | "Next day" | "Freight";

export type ShipmentEvent = {
  at: string;
  title: string;
  detail: string;
  done: boolean;
};

export type Shipment = {
  id: string;
  client: string;
  origin: string;
  destination: string;
  vehicleId: string | null;
  status: ShipmentStatus;
  packages: number;
  weightKg: number;
  value: number;
  service: ShipmentService;
  created: string;
  eta: string;
  events: ShipmentEvent[];
};

const isoAtMinute = (minute: number) => `2026-11-24T${clock(minute)}:00`;
const makeEvent = (
  at: string,
  title: string,
  detail: string,
  done = true
): ShipmentEvent => ({ at, title, detail, done });

function buildShipmentTimeline(
  vehicleId: string,
  createdAt: string,
  orderDetail: string,
  delayNote?: string
): { events: ShipmentEvent[]; eta: string } {
  const v = vehicles.find((item) => item.id === vehicleId)!;
  const stops = v.route!.stops;
  const drv = driverById(v.driverId);
  const firstStop = stops[0];
  const lastStop = stops[stops.length - 1];
  const totalPkgs = stops.reduce((sum, s) => sum + s.packages, 0);

  const events: ShipmentEvent[] = [
    makeEvent(createdAt, "Order received", orderDetail),
    makeEvent(
      isoAtMinute(firstStop.planned - 25),
      `Loaded at ${firstStop.place.name}`,
      `${totalPkgs} packages`
    ),
    makeEvent(
      isoAtMinute(firstStop.eta),
      "Departed",
      `${v.id} with ${drv?.name ?? "unassigned"}`
    ),
  ];

  stops.slice(1).forEach((s, idx) => {
    if (!s.done) return;
    const isFinal = s === lastStop;
    events.push(
      makeEvent(
        isoAtMinute(s.eta),
        isFinal ? "Delivered" : `Stop ${idx + 1} completed`,
        isFinal
          ? "Proof of delivery received"
          : `${s.place.name}, ${s.place.area}`
      )
    );
  });

  const pending = stops.find((s) => !s.done);
  const lateMins = Math.max(
    0,
    (pending?.eta ?? 0) - (pending?.planned ?? 0)
  );
  if (lateMins > 0) {
    events.push(
      makeEvent(
        isoAtMinute(580),
        "Delay reported",
        `${delayNote ?? "Traffic"}, +${lateMins} min`
      )
    );
  }
  if (pending && pending !== lastStop) {
    events.push(
      makeEvent(
        isoAtMinute(pending.eta),
        "Next stop",
        `${pending.place.name}, ${pending.place.area}`,
        false
      )
    );
  }
  if (!lastStop.done) {
    events.push(
      makeEvent(
        isoAtMinute(lastStop.eta),
        "Final drop",
        `${lastStop.place.name}, ${lastStop.place.area}`,
        false
      )
    );
  }

  events.sort((a, b) => a.at.localeCompare(b.at));
  return { events, eta: isoAtMinute(lastStop.eta) };
}

export const shipments: Shipment[] = [
  {
    id: "SHP-2026-00847",
    client: "Northwind Grocers",
    origin: "redhook",
    destination: "flushing",
    vehicleId: "TRK-208",
    status: "exception",
    packages: 39,
    weightKg: 2140,
    value: 18400,
    service: "Same day",
    created: "2026-11-23T16:20:00",
    ...buildShipmentTimeline(
      "TRK-208",
      "2026-11-23T16:20:00",
      "Created via EDI 204",
      "Traffic on the BQE"
    ),
  },
  {
    id: "SHP-2026-00848",
    client: "Harbor Home Goods",
    origin: "newark",
    destination: "stgeorge",
    vehicleId: "TRK-417",
    status: "in-transit",
    packages: 40,
    weightKg: 11800,
    value: 52300,
    service: "Freight",
    created: "2026-11-23T12:10:00",
    ...buildShipmentTimeline(
      "TRK-417",
      "2026-11-23T12:10:00",
      "Booked by Harbor Home Goods"
    ),
  },
  {
    id: "SHP-2026-00849",
    client: "Urban Pharmacy Co.",
    origin: "secaucus",
    destination: "uws",
    vehicleId: "VAN-014",
    status: "out-for-delivery",
    packages: 18,
    weightKg: 410,
    value: 9600,
    service: "Same day",
    created: "2026-11-24T06:45:00",
    ...buildShipmentTimeline(
      "VAN-014",
      "2026-11-24T06:45:00",
      "Priority, temperature controlled"
    ),
  },
  {
    id: "SHP-2026-00850",
    client: "Bronx Fresh Market",
    origin: "secaucus",
    destination: "huntspoint",
    vehicleId: "TRK-520",
    status: "out-for-delivery",
    packages: 21,
    weightKg: 1180,
    value: 7300,
    service: "Next day",
    created: "2026-11-23T14:05:00",
    ...buildShipmentTimeline(
      "TRK-520",
      "2026-11-23T14:05:00",
      "Recurring weekly order"
    ),
  },
  {
    id: "SHP-2026-00851",
    client: "Coldline Foods",
    origin: "maspeth",
    destination: "harlem",
    vehicleId: "TRK-115",
    status: "exception",
    packages: 24,
    weightKg: 3820,
    value: 21100,
    service: "Same day",
    created: "2026-11-23T18:30:00",
    ...buildShipmentTimeline(
      "TRK-115",
      "2026-11-23T18:30:00",
      "Reefer, keep at 2 to 4 °C",
      "Lane closure on Bruckner Blvd"
    ),
  },
  {
    id: "SHP-2026-00852",
    client: "Queens Medical Supply",
    origin: "jfk",
    destination: "flushing",
    vehicleId: "TRK-302",
    status: "in-transit",
    packages: 20,
    weightKg: 2960,
    value: 34800,
    service: "Same day",
    created: "2026-11-24T05:50:00",
    ...buildShipmentTimeline(
      "TRK-302",
      "2026-11-24T05:50:00",
      "Air freight transfer"
    ),
  },
  {
    id: "SHP-2026-00853",
    client: "Slope Coffee Roasters",
    origin: "maspeth",
    destination: "parkslope",
    vehicleId: "VAN-033",
    status: "in-transit",
    packages: 10,
    weightKg: 620,
    value: 4200,
    service: "Next day",
    created: "2026-11-23T11:00:00",
    ...buildShipmentTimeline("VAN-033", "2026-11-23T11:00:00", "Web order"),
  },
  {
    id: "SHP-2026-00838",
    client: "Kings County Books",
    origin: "redhook",
    destination: "williamsburg",
    vehicleId: "VAN-021",
    status: "delivered",
    packages: 14,
    weightKg: 380,
    value: 3100,
    service: "Next day",
    created: "2026-11-23T09:15:00",
    ...buildShipmentTimeline("VAN-021", "2026-11-23T09:15:00", "Web order"),
  },
  {
    id: "SHP-2026-00854",
    client: "Hudson Office Supply",
    origin: "secaucus",
    destination: "hoboken",
    vehicleId: null,
    status: "scheduled",
    packages: 16,
    weightKg: 540,
    value: 2800,
    service: "Next day",
    created: "2026-11-24T08:20:00",
    eta: "2026-11-25T09:30:00",
    events: [
      makeEvent("2026-11-24T08:20:00", "Order received", "Awaiting carrier assignment"),
      makeEvent("2026-11-25T07:30:00", "Pickup", "Secaucus Hub", false),
    ],
  },
  {
    id: "SHP-2026-00855",
    client: "Northwind Grocers",
    origin: "redhook",
    destination: "bushwick",
    vehicleId: null,
    status: "scheduled",
    packages: 28,
    weightKg: 1650,
    value: 11200,
    service: "Next day",
    created: "2026-11-24T09:05:00",
    eta: "2026-11-25T11:00:00",
    events: [
      makeEvent("2026-11-24T09:05:00", "Order received", "Created via EDI 204"),
      makeEvent("2026-11-25T08:00:00", "Pickup", "Red Hook DC", false),
    ],
  },
  {
    id: "SHP-2026-00836",
    client: "Atlas Electronics",
    origin: "jfk",
    destination: "lic",
    vehicleId: null,
    status: "delivered",
    packages: 9,
    weightKg: 260,
    value: 26700,
    service: "Same day",
    created: "2026-11-23T07:30:00",
    eta: "2026-11-23T13:40:00",
    events: [
      makeEvent("2026-11-23T07:30:00", "Order received", "High value, signature required"),
      makeEvent("2026-11-23T10:10:00", "Departed JFK Cargo Center", "VAN-021 with Lucas Ward"),
      makeEvent("2026-11-23T13:40:00", "Delivered", "Signed by M. Okafor"),
    ],
  },
  {
    id: "SHP-2026-00832",
    client: "Brooklyn Bike Co.",
    origin: "redhook",
    destination: "parkslope",
    vehicleId: null,
    status: "returned",
    packages: 3,
    weightKg: 95,
    value: 1900,
    service: "Next day",
    created: "2026-11-22T15:00:00",
    eta: "2026-11-23T12:00:00",
    events: [
      makeEvent("2026-11-22T15:00:00", "Order received", "Web order"),
      makeEvent("2026-11-23T10:30:00", "Delivery attempted", "Business closed"),
      makeEvent("2026-11-23T16:10:00", "Returned to origin", "Back at Red Hook DC"),
    ],
  },
];

export function shipmentById(id: string): Shipment | undefined {
  return shipments.find((s) => s.id === id);
}

const deliveredTodayPackages = vehicles.reduce(
  (sum, v) =>
    sum +
    (v.route?.stops
      .slice(1)
      .filter((s) => s.done)
      .reduce((acc, s) => acc + s.packages, 0) ?? 0),
  0
);

const lateTodayPackages = vehicles.reduce(
  (sum, v) =>
    sum +
    (v.route?.stops
      .slice(1)
      .filter((s) => s.done && s.eta - s.planned > 5)
      .reduce((acc, s) => acc + s.packages, 0) ?? 0),
  0
);

export const remainingPackagesOnBoard = vehicles.reduce(
  (sum, v) =>
    sum +
    (v.route?.stops
      .filter((s) => !s.done)
      .reduce((acc, s) => acc + s.packages, 0) ?? 0),
  0
);

export const deliveryTrend = [
  { day: "Nov 11", delivered: 142, late: 9 },
  { day: "Nov 12", delivered: 156, late: 11 },
  { day: "Nov 13", delivered: 149, late: 7 },
  { day: "Nov 14", delivered: 171, late: 12 },
  { day: "Nov 15", delivered: 98, late: 4 },
  { day: "Nov 16", delivered: 64, late: 2 },
  { day: "Nov 17", delivered: 158, late: 10 },
  { day: "Nov 18", delivered: 166, late: 8 },
  { day: "Nov 19", delivered: 174, late: 6 },
  { day: "Nov 20", delivered: 181, late: 9 },
  { day: "Nov 21", delivered: 177, late: 7 },
  { day: "Nov 22", delivered: 104, late: 3 },
  { day: "Nov 23", delivered: 71, late: 2 },
  { day: "Nov 24", delivered: deliveredTodayPackages, late: lateTodayPackages },
];

export const zoneOnTimeRates = [
  { zone: "Brooklyn", rate: 94 },
  { zone: "Queens", rate: 89 },
  { zone: "Manhattan", rate: 91 },
  { zone: "Bronx", rate: 82 },
  { zone: "New Jersey", rate: 96 },
];

export type AlertItem = {
  id: string;
  severity: "critical" | "warning" | "info";
  title: string;
  detail: string;
  vehicleId: string;
  at: number;
};

export const alertsSeed: AlertItem[] = [
  {
    id: "al1",
    severity: "critical",
    title: "Engine temperature high",
    detail: "TRK-115 at 97 °C on Bruckner Blvd",
    vehicleId: "TRK-115",
    at: 592,
  },
  {
    id: "al2",
    severity: "warning",
    title: "Running 25 min late",
    detail: "TRK-208 stuck in traffic on the BQE",
    vehicleId: "TRK-208",
    at: 580,
  },
  {
    id: "al3",
    severity: "warning",
    title: "Service overdue",
    detail: "TRK-611 is 220 km past its service interval",
    vehicleId: "TRK-611",
    at: 485,
  },
  {
    id: "al4",
    severity: "info",
    title: "Low fuel",
    detail: "TRK-520 at 43%, refuel after Hunts Point",
    vehicleId: "TRK-520",
    at: 587,
  },
  {
    id: "al5",
    severity: "info",
    title: "Registration renewal",
    detail: "TRK-611 registration expires Dec 12",
    vehicleId: "TRK-611",
    at: 420,
  },
];

export type AppointmentStatus =
  | "scheduled"
  | "checked-in"
  | "completed"
  | "no-show"
  | "cancelled";

export type DockAppointment = {
  id: string;
  date: string;
  time: string;
  shipmentId: string;
  facility: string;
  dock: string;
  type: "Pickup" | "Delivery";
  carrier: string;
  status: AppointmentStatus;
};

export const appointmentsSeed: DockAppointment[] = [
  { id: "a1", date: "2026-11-24", time: "08:00", shipmentId: "SHP-2026-00847", facility: "redhook", dock: "D3", type: "Pickup", carrier: "In-house fleet", status: "completed" },
  { id: "a2", date: "2026-11-24", time: "08:00", shipmentId: "SHP-2026-00848", facility: "newark", dock: "B1", type: "Pickup", carrier: "In-house fleet", status: "completed" },
  { id: "a3", date: "2026-11-24", time: "09:00", shipmentId: "SHP-2026-00852", facility: "jfk", dock: "C4", type: "Pickup", carrier: "In-house fleet", status: "completed" },
  { id: "a4", date: "2026-11-24", time: "10:30", shipmentId: "SHP-2026-00851", facility: "maspeth", dock: "A2", type: "Delivery", carrier: "J.B. Hunt", status: "checked-in" },
  { id: "a5", date: "2026-11-24", time: "13:00", shipmentId: "SHP-2026-00854", facility: "secaucus", dock: "D1", type: "Delivery", carrier: "FedEx Freight", status: "scheduled" },
  { id: "a6", date: "2026-11-24", time: "14:00", shipmentId: "SHP-2026-00855", facility: "redhook", dock: "D2", type: "Delivery", carrier: "Schneider", status: "scheduled" },
  { id: "a7", date: "2026-11-24", time: "15:30", shipmentId: "SHP-2026-00836", facility: "jfk", dock: "C1", type: "Delivery", carrier: "Estes", status: "cancelled" },
  { id: "a8", date: "2026-11-23", time: "11:00", shipmentId: "SHP-2026-00838", facility: "redhook", dock: "D1", type: "Pickup", carrier: "In-house fleet", status: "completed" },
  { id: "a9", date: "2026-11-23", time: "15:00", shipmentId: "SHP-2026-00832", facility: "redhook", dock: "D4", type: "Delivery", carrier: "Swift", status: "no-show" },
  { id: "a10", date: "2026-11-25", time: "07:30", shipmentId: "SHP-2026-00854", facility: "secaucus", dock: "D2", type: "Pickup", carrier: "In-house fleet", status: "scheduled" },
  { id: "a11", date: "2026-11-25", time: "08:00", shipmentId: "SHP-2026-00855", facility: "redhook", dock: "D3", type: "Pickup", carrier: "In-house fleet", status: "scheduled" },
  { id: "a12", date: "2026-11-25", time: "13:00", shipmentId: "SHP-2026-00849", facility: "secaucus", dock: "D1", type: "Delivery", carrier: "XPO", status: "scheduled" },
  { id: "a13", date: "2026-11-26", time: "09:00", shipmentId: "SHP-2026-00850", facility: "maspeth", dock: "A1", type: "Delivery", carrier: "J.B. Hunt", status: "scheduled" },
  { id: "a14", date: "2026-11-27", time: "10:30", shipmentId: "SHP-2026-00853", facility: "maspeth", dock: "A3", type: "Pickup", carrier: "Swift", status: "scheduled" },
  { id: "a15", date: "2026-11-26", time: "14:00", shipmentId: "SHP-2026-00848", facility: "newark", dock: "B2", type: "Delivery", carrier: "Schneider", status: "scheduled" },
  { id: "a16", date: "2026-11-27", time: "07:30", shipmentId: "SHP-2026-00852", facility: "jfk", dock: "C2", type: "Pickup", carrier: "In-house fleet", status: "scheduled" },
  { id: "a17", date: "2026-11-28", time: "09:00", shipmentId: "SHP-2026-00847", facility: "redhook", dock: "D1", type: "Delivery", carrier: "Estes", status: "scheduled" },
];

export const carriers = [
  "J.B. Hunt",
  "FedEx Freight",
  "Schneider",
  "Swift",
  "Estes",
  "XPO",
  "In-house fleet",
];

export const slotTimes = [
  "07:00",
  "07:30",
  "08:00",
  "09:00",
  "10:30",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "15:30",
  "16:30",
];

export const vehicleStatusMeta: Record<
  VehicleStatus,
  { label: string; dot: string; color: string }
> = {
  "on-route": { label: "On route", dot: "bg-emerald-500", color: "#10b981" },
  delayed: { label: "Delayed", dot: "bg-amber-500", color: "#f59e0b" },
  completed: { label: "Completed", dot: "bg-sky-500", color: "#0ea5e9" },
  idle: { label: "Idle", dot: "bg-muted-foreground/50", color: "#a1a1aa" },
  maintenance: { label: "In workshop", dot: "bg-rose-500", color: "#f43f5e" },
};

export const shipmentStatusMeta: Record<
  ShipmentStatus,
  { label: string; dot: string }
> = {
  scheduled: { label: "Scheduled", dot: "bg-muted-foreground/50" },
  "in-transit": { label: "In transit", dot: "bg-primary" },
  "out-for-delivery": { label: "Out for delivery", dot: "bg-violet-500" },
  delivered: { label: "Delivered", dot: "bg-emerald-500" },
  exception: { label: "Exception", dot: "bg-amber-500" },
  returned: { label: "Returned", dot: "bg-rose-500" },
};

export const appointmentStatusMeta: Record<
  AppointmentStatus,
  { label: string; dot: string }
> = {
  scheduled: { label: "Scheduled", dot: "bg-primary" },
  "checked-in": { label: "Checked in", dot: "bg-violet-500" },
  completed: { label: "Completed", dot: "bg-emerald-500" },
  "no-show": { label: "No show", dot: "bg-amber-500" },
  cancelled: { label: "Cancelled", dot: "bg-rose-500" },
};
