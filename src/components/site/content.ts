// Page content. Facts come from WB's own pages on wongbros.com (Home, About, Panels, Type of Cold Rooms,
// Doors, Projects, Contact; read 14 Dec 2026), which Alex has confirmed can be used as published.
// Alex's later corrections win (Jack's 1142 landline, Batu 3 address, the top-five line).
// Where WB's pages contradict themselves, the disputed detail is left out here and logged in the
// review record (Websites/Wong Brothers Demo/Review 14 Dec - controlling brief/).

/* ------------------------------------------------------------------ enquiry choices */

import { asset } from "@/lib/base";
import { GALLERY_EXTRA } from "./wb-media";

export type ServiceKey = "cold-room" | "warehouse" | "system" | "process" | "specialist" | "technical" | "support" | "unsure";

/** The one question the form asks, with optional help, by what the buyer chose. Items and industries
 *  override this (see ITEM_ASK and APP_ASK); the service is the fallback. */
export type Ask = { q: string; hint: string };
export const SERVICE_ASK: Record<ServiceKey, Ask> = {
  "cold-room": { q: "What will you keep in the room?", hint: "Say whether it arrives chilled or frozen, and roughly how much space you have." },
  warehouse: { q: "How many pallets do you need to store?", hint: "Tell us how often you pick stock and how it arrives." },
  system: { q: "How many rooms or temperature zones need cooling?", hint: "Say whether the rooms are new or already built." },
  process: { q: "What equipment or production line needs cooling?", hint: "Add the temperature you need, and whether it uses chilled water, if you know." },
  specialist: { q: "What will happen inside the space?", hint: "Roughly how large it is and where it will be built both help." },
  technical: { q: "Which product do you need, and where will it be used?", hint: "Include sizes and quantities if you know them." },
  support: { q: "What has changed, and which equipment is affected?", hint: "Include your site location and when you first noticed it." },
  unsure: { q: "What would you like help with?", hint: "Describe the problem in your own words." },
};
export const APP_ASK: Partial<Record<AppKey, Ask>> = {
  restaurant: { q: "What do you need to store on your busiest day?", hint: "Mention deliveries, available space or how often staff open the door." },
  processing: { q: "What do you need to chill or freeze, and how quickly?", hint: "Approximate batch weight and starting temperature help." },
  distribution: SERVICE_ASK.warehouse,
};

/** The Contact heading follows the visitor's task, so the page, form and WhatsApp draft agree. */
export const SERVICE_HEADING: Record<ServiceKey, string> = {
  "cold-room": "Request a cold room quote",
  warehouse: "Plan your refrigerated warehouse",
  system: "Request a refrigeration quote",
  process: "Tell us what needs cooling",
  specialist: "Tell us about your space",
  technical: "Request a door, panel or window quote",
  support: "Get help with an existing system",
  unsure: "Tell us about your project.",
};

/** What the "You're asking about" summary shows for a service alone. */
export const SERVICE_SUMMARY: Partial<Record<ServiceKey, string>> = { unsure: "Help me choose" };

export const SERVICES: { key: ServiceKey; label: string; hint: string }[] = [
  { key: "cold-room", label: "Cold room", hint: "What will you store, and how often will the door open? Include the approximate room size and temperature if you know them." },
  { key: "warehouse", label: "Refrigerated warehouse or cold store", hint: "Roughly how many pallets, and how will stock be received and dispatched? Mention racking (conventional, mobile or automated) if you have a preference." },
  { key: "system", label: "Refrigeration system", hint: "Is this for a new room or an existing one? How many rooms or temperature zones are involved?" },
  { key: "process", label: "Water chiller or process cooling", hint: "What needs cooling (water, product or equipment), how much, and to what temperature?" },
  { key: "specialist", label: "Clean room or specialist space", hint: "What will the space be used for, and roughly how large is it?" },
  { key: "technical", label: "Panels, doors or windows", hint: "Tell us the item, the opening or panel size and where it will be used." },
  { key: "support", label: "Maintenance or service", hint: "What equipment do you have, and what is it doing (or not doing)?" },
  { key: "unsure", label: "Not sure yet", hint: "Describe what arrives, how you store it and how it leaves. We'll suggest a starting point." },
];

export function isServiceKey(v: unknown): v is ServiceKey {
  return typeof v === "string" && SERVICES.some((s) => s.key === v);
}

/** Buyer situations, for visitors who don't know the technical name for what they need. */
export type AppKey = "restaurant" | "catering" | "processing" | "distribution" | "manufacturing" | "specialist";

export const APPLICATIONS: { key: AppKey; label: string; formLabel: string; short: string; service: ServiceKey; phrase: string }[] = [
  { key: "restaurant", label: "Restaurants and kitchens", formLabel: "Restaurant or commercial kitchen", short: "Walk-in chiller and freezer rooms for restaurants, quick-service outlets and central kitchens.", service: "cold-room", phrase: "a cold room for a restaurant kitchen" },
  { key: "catering", label: "Airline and central catering", formLabel: "Airline or central catering", short: "Many rooms at different temperatures, run from shared plant with recorded temperatures.", service: "system", phrase: "cold rooms for a catering kitchen" },
  { key: "processing", label: "Food processing", formLabel: "Food processing", short: "Sorting, blast freezing and frozen storage for seafood, bakery and other food production.", service: "cold-room", phrase: "blast freezing and cold storage for food processing" },
  { key: "distribution", label: "Cold storage and distribution", formLabel: "Cold storage or distribution", short: "Refrigerated warehouses with conventional, mobile or automated racking and insulated loading.", service: "warehouse", phrase: "a refrigerated warehouse" },
  { key: "manufacturing", label: "Factories and process cooling", formLabel: "Factory or process cooling", short: "Water chillers and process cooling for production lines, and hygienic panel enclosures.", service: "process", phrase: "water chilling or process cooling for a factory" },
  { key: "specialist", label: "Clean rooms and specialist spaces", formLabel: "Clean room or specialist space", short: "Clean-room enclosures, environmental chambers, indoor snow centres and telecom cabins.", service: "specialist", phrase: "a clean room or specialist space" },
];

export function isAppKey(v: unknown): v is AppKey {
  return typeof v === "string" && APPLICATIONS.some((a) => a.key === v);
}

/* ------------------------------------------------------------------ images */

export type ImageSource = "wb-gallery" | "wb-homepage" | "illustration";
export type SiteImage = { src: string; alt: string; caption: string; source: ImageSource; group?: string };

// Every photo below is one of WB's own, as published on wongbros.com. The caption names the WB gallery
// a photo appears in when WB published it under a project name; homepage photos have no job named.
// food-processing-refrigeration.webp was not found on WB's site and looks computer-generated, so it is
// only ever shown labelled as an illustration.
export const IMG = {
  hero: { src: asset("/images/hero-havi-aisle.jpg"), alt: "Long cold store aisle between orange and blue racking stacked with cartons", caption: "Racked cold store aisle, HAVI Logistics", source: "wb-gallery", group: "havi-logistics" },
  corridor: { src: asset("/images/hero-cold-room-corridor.jpg"), alt: "Corridor lined with insulated doors with vision panels", caption: "Insulated corridor and cold room doors", source: "wb-homepage" },
  burgerKing: { src: asset("/images/qsr-burger-king-cold-room.jpg"), alt: "Two walk-in cold rooms with a refrigeration unit mounted on the panel wall and a control box beside them", caption: "Walk-in cold rooms for Burger King", source: "wb-gallery", group: "burger-king" },
  agilitic: { src: asset("/images/panels-agilitic-cold-room.jpg"), alt: "Tall cold room under construction inside a warehouse, with insulated panels stacked on the floor", caption: "Panel installation for Agilitic Logistic, 2011", source: "wb-gallery", group: "agilitic-logistic" },
  havi: { src: asset("/images/work-2.jpg"), alt: "Cold store aisle with pallets on tall racking and blue crates stacked along the wall", caption: "Racked cold store aisle, HAVI Logistics", source: "wb-gallery", group: "havi-logistics" },
  goldColdDock: { src: asset("/images/logistics-loading-dock.jpg"), alt: "Refrigerated container and truck at a covered loading bay beside an insulated building", caption: "Loading bay, Gold Cold Logistic, 2004", source: "wb-gallery", group: "gold-cold-logistic" },
  goldColdBuilding: { src: asset("/images/work-3.jpg"), alt: "Large cold store building with blue roof and external refrigeration plant on a raised platform", caption: "Cold store building, Gold Cold Logistic, 2004", source: "wb-gallery", group: "gold-cold-logistic" },
  blueBuilding: { src: asset("/images/work-1.jpg"), alt: "Long insulated building clad in blue panels with a curved roof", caption: "Insulated building clad in blue panels", source: "wb-homepage" },
  blueCladding: { src: asset("/images/work-4.jpg"), alt: "Building wall clad in bright blue insulated panels under construction", caption: "Blue insulated panel cladding", source: "wb-homepage" },
  plantIllustration: { src: asset("/images/food-processing-refrigeration.webp"), alt: "Row of refrigeration compressors with copper pipework and condensers", caption: "Compressor rack and condensers", source: "wb-homepage" },
} satisfies Record<string, SiteImage>;

/** Photos for the general gallery. Where each was published is kept in the internal image register. */
export const GALLERY_PHOTOS: SiteImage[] = [IMG.havi, IMG.burgerKing, IMG.agilitic, IMG.goldColdDock, IMG.goldColdBuilding, IMG.corridor, IMG.blueBuilding, IMG.blueCladding];

/* ------------------------------------------------------------------ case studies */

export type Project = {
  id: string;
  title: string;
  client: string;
  place: string;
  /** Date exactly as WB gives it. Omitted where WB gives none. */
  when?: string;
  type: ServiceKey;
  application: AppKey;
  /** Natural phrase for an opening WhatsApp line: "similar to your …". */
  ref: string;
  figure: [string, string];
  summary: string;
  /** Standalone search and share text. */
  description: string;
  challenge: string;
  role: string;
  result: string;
  /** WB's historical statements, kept with their time and context. */
  context?: string[];
  schedule: [string, string][];
};

export const PROJECTS: Project[] = [
  {
    id: "gold-cold-mobile-rack",
    title: "Mobile-rack cold store",
    client: "Gold Cold Transport Sdn Bhd",
    place: "Shah Alam",
    when: "Completed June 2003",
    type: "warehouse",
    application: "distribution",
    ref: "mobile-rack cold store for Gold Cold Transport",
    figure: ["4,000", "pallet positions in a freezer store"],
    summary: "How do you fit more frozen stock on the same floor? Moving racks opened an aisle only where the team needed it, in a −20 °C to −28 °C freezer store.",
    description: "See how Wong Brothers built a 4,000-pallet mobile-rack freezer store for Gold Cold Transport in Shah Alam, with a chilled area for checking stock.",
    challenge: "Mobile racking packs far more pallets into a store than fixed racking, which pays off where land is expensive. But the racks roll on the floor, concentrating their weight on the wheels, and reach trucks need a flat surface to work.",
    role: "We designed and built the freezer store and its adjoining ante room, with a floor built for the racks' point loads and flat enough for reach trucks. The refrigeration runs on six compressors in two ammonia circuits.",
    result: "The freezer store held 4,000 pallets. A separate chilled area gave staff space to check stock before moving it into storage.",
    context: ["Built to comply with HACCP. It was Wong Brothers' third mobile-rack cold store."],
    schedule: [
      ["Design temperature", "−20 °C to −28 °C"],
      ["Storage capacity", "4,000 pallets"],
      ["Freezer (W × L × H)", "78.7 × 30.0 × 11.4 m"],
      ["Chilled checking area, or ante room (W × L × H)", "78.7 × 24.0 × 5.0 m"],
      ["Floor", "Built for point loads (the racks' weight concentrated on their wheels) and flat enough for reach trucks"],
      ["Insulation", "150 mm Wong Brothers polyurethane panels, CFC-free, injected at 42 kg/m³"],
      ["Facing", "0.55 mm polyester-coated galvanised steel"],
      ["Doors", "8 manual sliding, 6 hinged, 10 rolled-up sectional"],
      ["Compressors", "6, in two ammonia circuits"],
      ["Evaporators", "14"],
      ["Completed", "June 2003"],
    ],
  },
  {
    id: "nitto-denko-asrs",
    title: "Automated (ASRS) cold store",
    client: "Nitto Denko",
    place: "Shah Alam",
    when: "Completed March 2004",
    type: "warehouse",
    application: "distribution",
    ref: "automated (ASRS) cold store for Nitto Denko",
    figure: ["1,300", "pallet positions in a 21.9 m high-bay store"],
    summary: "When floor space was tight, storage went up. In this automated cold store, machines stored and retrieved every pallet.",
    description: "See how Wong Brothers built a 21.9 m high-bay automated cold store for Nitto Denko in Shah Alam, holding 1,300 pallets at −5 °C.",
    challenge: "Floor space was limited, so the store had to use the building's height. In an automated storage and retrieval system (ASRS), cranes in the aisles store and fetch every pallet, and the cold room had to be built around that automation and the main contractor's programme.",
    role: "We built the insulated high-bay store, floor insulation and refrigeration, working to a safe operating procedure set to the requirements of the main contractor, Kajima.",
    result: "With limited floor space, the team used the building’s height to fit 1,300 pallets. Wong Brothers built the insulated store and refrigeration around the automated racks.",
    context: ["It was Wong Brothers' second automated (ASRS) cold store."],
    schedule: [
      ["Design temperature", "−5 °C"],
      ["Storage capacity", "1,300 pallets"],
      ["External size (W × L × H)", "9.3 × 46.2 × 21.9 m"],
      ["Internal volume", "9,080 m³"],
      ["Insulation", "100 mm Wong Brothers polyurethane panels, CFC-free, injected at 42 kg/m³"],
      ["Facing", "0.55 mm polyester-coated galvanised steel"],
      ["Doors", "2 automatic vertical sliding, 4 hinged"],
      ["Floor", "100 mm polyurethane slab under 200 mm reinforced concrete"],
      ["Evaporators", "6 unit coolers, 51.6 kW each"],
      ["Condensing units", "4 sets, 40 hp, water-cooled"],
      ["Main contractor", "Kajima"],
      ["Completed", "March 2004"],
    ],
  },
  {
    id: "davids-distribution-warehouse",
    title: "Turnkey refrigerated warehouse",
    client: "David's Distribution",
    place: "Shah Alam",
    type: "warehouse",
    application: "distribution",
    ref: "refrigerated warehouse for David's Distribution",
    figure: ["46,000 m³", "refrigerated warehouse, built turnkey"],
    summary: "A refrigerated warehouse this size needed its building, doors, floor, electrical work and cooling delivered together.",
    description: "See how Wong Brothers delivered a 46,000 m³ refrigerated warehouse in Shah Alam as turnkey contractor: panels, 27 doors, a super-flat floor and ammonia refrigeration.",
    challenge: "A store this size needs the building envelope, doors, refrigeration, electrical work and a very flat floor delivered together, so that one contractor answers for the whole.",
    role: "As turnkey contractor we designed, supplied, built and commissioned the panels, doors, ammonia refrigeration system, a super-flat floor (±3 mm over a 3 m radius) and the electrical work.",
    result: "One contractor coordinated the insulated building, 27 doors, floor, electrical work and refrigeration.",
    context: ["Wong Brothers described the facility at completion as the largest cold store in Malaysia. The contract was worth RM 6.0 million at the time."],
    schedule: [
      ["Size (L × W × H)", "135 × 36 × 9.5 m"],
      ["Volume", "46,000 m³"],
      ["Insulation", "150 mm Wong Brothers polyurethane panels, 0.6 mm polyester-coated steel"],
      ["Doors", "6 manual sliding, 2 automatic sliding, 2 wrapped-up, 10 rolled-up, 7 hinged"],
      ["Evaporators", "16"],
      ["Compressors", "4 × 55 kW and 3 × 110 kW"],
      ["Condenser", "1 evaporative condenser"],
      ["Floor", "Super-flat, ±3 mm over a 3 m radius"],
      ["Scope", "Design, supply, construction and commissioning, including electrical work"],
    ],
  },
  {
    id: "klia-flight-kitchen",
    title: "Flight kitchen cold rooms",
    client: "MAS Catering (MCSB)",
    place: "KLIA, Sepang",
    when: "Operational June 1998",
    type: "system",
    application: "catering",
    ref: "flight kitchen cold rooms for MAS Catering at KLIA",
    figure: ["50+", "cold rooms on one centralised system"],
    summary: "Fruit had to stay chilled and meals frozen across three floors. At KLIA, one centralised system served every room and recorded temperatures automatically.",
    description: "See how Wong Brothers connected more than 50 cold rooms at KLIA’s flight kitchen and recorded temperatures across three floors.",
    challenge: "The in-flight kitchen was designed to produce 35,000 meals a day in its first phase, expandable to 70,000, and had to be running for the opening of KLIA in June 1998. Airline hygiene audits require temperatures to be recorded.",
    role: "We designed and built a centralised refrigeration system serving over 200 evaporators (1.1 kW to 30 kW) on three floors through high- and low-temperature circuits. Each cold room has its own microprocessor control and can be run from a PC in the building control room, which records temperatures automatically for audits.",
    result: "The kitchen opened with KLIA in June 1998. More than 50 cold rooms shared a refrigeration system that recorded temperatures for audits.",
    context: ["At completion Wong Brothers described it as the largest and most complex refrigeration system in South East Asia, worth RM 12.0 million."],
    schedule: [
      ["Cold rooms", "50 chiller rooms, 6 freezer rooms, 3 butchery rooms"],
      ["Blast chilling and freezing", "2 pass-through blast chillers, 14 roll-in blast chillers, 3 roll-in blast freezers"],
      ["Refrigerated cabinets", "60 roll-in"],
      ["Water chillers", "4"],
      ["Ice", "2 tube ice machines, 9 tonnes each"],
      ["Compressors", "3 × 200 kW and 2 × 160 kW screw"],
      ["Condensers", "2, chilled-water-cooled"],
      ["Evaporators", "Over 200, 1.1 kW to 30 kW, on HT and LT circuits"],
      ["Doors", "68 hinged, 38 sliding"],
      ["Panels", "Wong Brothers polyurethane panels with 304 stainless steel finish"],
      ["Temperature range", "8 °C to −35 °C"],
      ["Controls", "Microprocessor per room, central PC with automatic temperature records"],
      ["Design output", "35,000 meals a day (phase I), expandable to 70,000"],
      ["Build standard", "As Wong Brothers described it in 1998: ISO 9001 and oil-and-gas practice, with X-rayed welds, to keep operating and maintenance costs down"],
    ],
  },
  {
    id: "kg-pastry-cold-store",
    title: "Frozen storage for KG Pastry",
    client: "KG Pastry Sdn Bhd",
    place: "Shah Alam",
    when: "Completed August 2000",
    type: "system",
    application: "processing",
    ref: "frozen store with parallel compressors for KG Pastry",
    figure: ["3", "compressors sharing the cooling load"],
    summary: "A 7,100 m³ frozen store at −20 °C for a bakery in Shah Alam, completed in August 2000.",
    description: "See how Wong Brothers kept KG Pastry’s 7,100 m³ frozen store cooling while a compressor was serviced.",
    challenge: "A large frozen store needs capacity that follows the load, and plant that keeps running while one machine is serviced.",
    role: "We built the store and its refrigeration plant: three semi-hermetic screw compressors in parallel, water-cooled condensers and a cooling tower. Wong Brothers was one of the first Malaysian refrigeration companies to design, install and commission a parallel screw compressor system.",
    result: "The bakery needed cooling to continue during servicing. Three compressors shared the load so the others could run while one was being serviced.",
    schedule: [
      ["Temperature", "−20 °C"],
      ["Capacity", "7,100 m³"],
      ["Insulation", "125 mm Wong Brothers polyurethane panels"],
      ["Compressors", "3 × 60 kW semi-hermetic screw, in parallel"],
      ["Condensers", "2, water-cooled"],
      ["Evaporators", "6 × 30 kW"],
      ["Cooling tower", "1 × 225 TR"],
      ["Completed", "August 2000"],
    ],
  },
  {
    id: "maldives-food-processing",
    title: "Tuna processing: blast freezers and cold store",
    client: "Island processing plant",
    place: "Funaddoo, Maldives",
    type: "cold-room",
    application: "processing",
    ref: "blast freezers and cold store in the Maldives",
    figure: ["5 months", "from order to a running plant"],
    summary: "Tuna had to be sorted cold and frozen quickly on a remote island, with every piece of equipment shipped in.",
    description: "See how Wong Brothers built blast freezers, a flake ice plant and 1,000 tonnes of frozen storage for a tuna processor on a remote Maldives island in five months.",
    challenge: "Funaddoo has its own power and desalination plants and can be cut off by weather for days in the monsoon. Nothing could be sourced on the island, so everything was imported. To fetch first-grade prices in Europe, tuna has to be sorted cold and frozen fast.",
    role: "We designed systems to be simple, easy to maintain and very reliable: a temperature-controlled ante room for sorting, high air-velocity blast freezers that bring tuna to −20 °C core temperature, digitally controlled freezer rooms and a flake ice plant.",
    result: "Equipment had to be shipped to a remote island. Within five months, the plant could sort tuna, freeze it in batches and store up to 1,000 tonnes.",
    schedule: [
      ["Freezer capacity", "1,000 tonnes"],
      ["Blast freezers", "5 × 8,000 kg/day, each with its own 75 hp semi-hermetic screw compressor and a high air-velocity unit cooler"],
      ["Freezer room compressors", "2 × 75 hp semi-hermetic screw"],
      ["Evaporators", "6 heavy-duty unit coolers"],
      ["Freezing target", "−20 °C core temperature"],
      ["Insulation", "100 mm Wong Brothers polyurethane panels, CFC-free, injected at 42 kg/m³"],
      ["Flake ice plant", "30 tonnes a day"],
    ],
  },
];

export const projectById = (id: string | undefined) => (id ? PROJECTS.find((p) => p.id === id) : undefined);

/** Earlier aviation work WB lists alongside the KLIA flight kitchen. */
export const AVIATION_REFERENCES: { year: string; name: string; place: string }[] = [
  { year: "1989", name: "MCSB flight kitchen", place: "Subang Airport" },
  { year: "1995", name: "MAS Cargo", place: "Subang Airport" },
  { year: "1998", name: "MAS Advanced Cargo Complex", place: "KLIA, Sepang" },
  { year: "1998", name: "MAS Catering flight kitchen", place: "KLIA, Sepang" },
];

/* ------------------------------------------------------------------ WB's nine project galleries */

// WB's Projects page groups photos under these nine headings, exactly as written there. Every photo WB
// published in each group is included: lead photos here, the rest from wb-media.ts.
const GALLERY_LEADS: { id: string; label: string; photosOnWb: number; photos: SiteImage[]; note?: string; app?: AppKey }[] = [
  { id: "agilitic-logistic", label: "Agilitic Logistic, October 2011", photosOnWb: 6, photos: [IMG.agilitic], app: "distribution" },
  { id: "burger-king", label: "Burger King", photosOnWb: 5, photos: [IMG.burgerKing], app: "restaurant" },
  { id: "gold-cold-logistic", label: "Gold Cold Logistic Sdn Bhd, 2004", photosOnWb: 4, photos: [IMG.goldColdDock, IMG.goldColdBuilding], note: "A separate job from the Gold Cold Transport mobile-rack store completed in June 2003.", app: "distribution" },
  { id: "havi-logistics", label: "Havi Logistics (M) Sdn Bhd", photosOnWb: 10, photos: [IMG.havi], app: "distribution" },
  { id: "litt-tatt", label: "Litt Tatt Enterprise Sdn Bhd", photosOnWb: 4, photos: [] },
  { id: "mcd", label: "MCD", photosOnWb: 9, photos: [], app: "restaurant" },
  { id: "nestle-chembong-2013", label: "Nestlé Chembong, 2013 (clean room)", photosOnWb: 14, photos: [], note: "A separate record from the 1998 factory enclosure at Chembong.", app: "specialist" },
  { id: "oversea-projects", label: "Overseas projects", photosOnWb: 5, photos: [] },
  { id: "thai-chia", label: "Thai Chia Marketing Sdn Bhd", photosOnWb: 5, photos: [] },
];

export const GALLERY_GROUPS = GALLERY_LEADS.map((g) => ({ ...g, photos: [...g.photos, ...(GALLERY_EXTRA[g.id] ?? [])] }));

/** Customers named on WB's pages. Customers, not equipment brands. */
export const CLIENT_NAMES = ["MAS Catering", "Nestlé", "Burger King", "HAVI Logistics", "Nitto Denko", "KG Pastry", "Gold Cold", "Agilitic Logistic"];

// From Jack at the 11 Dec 2026 meeting; Alex asked for it to be used as the claim (14 Dec). WB gave no ranking body.
export const RANKING_CLAIM = "One of the top five cold room contractors in Malaysia";

// Private preview only. No relationship with WB verified; remove or replace before launch.
export const SAMPLE_BRANDS = ["BITZER", "Copeland", "Danfoss", "CAREL"];

export const STEPS = [
  { t: "Design", d: "We plan the room, doors, insulation and refrigeration around what you store and how it moves." },
  { t: "Manufacture", d: "We make the insulated panels in our own plant, to the sizes the design calls for." },
  { t: "Installation", d: "Our team builds the room and installs the refrigeration system and controls." },
  { t: "Testing and commissioning", d: "Systems are tested to ASHRAE and industry standards before handover." },
];

/* ------------------------------------------------------------------ cold rooms */

export const ROOM_TYPES = [
  { id: "chiller-rooms", t: "Chiller rooms", d: "Chilled storage for fresh food, ingredients and produce, sized for your product and delivery pattern." },
  { id: "freezer-rooms", t: "Freezer rooms", d: "Holding stock that is already frozen at a steady temperature. Doors and airflow are planned around how often staff go in." },
  { id: "blast-freezers", t: "Blast chillers and freezers", d: "Bringing warm product down to temperature quickly, as a production step. Sized around batch weight and the time available." },
  { id: "cold-stores", t: "Cold stores", d: "Larger chilled or frozen stores, usually with a chilled area for checking deliveries, which keeps warm air and sorting work away from the main store." },
];

export const ROOM_SIZES = [
  { t: "Cooler boxes and reach-in rooms", d: "Compact insulated boxes and rooms reached from the door." },
  { t: "Walk-in rooms", d: "Chiller and freezer rooms staff walk into, the usual choice for restaurants and kitchens." },
  { t: "Drive-in stores", d: "Rooms large enough for pallet trucks and forklifts, up to full cold stores." },
];

/** Buying guidance adapted from WB's homepage, without its blanket promises. */
export const COLD_ROOM_FAQ: { q: string; a: string; link?: { to: string; hash?: string; label: string } }[] = [
  { q: "Why a cold room instead of more fridges and freezers?", a: "Staff can see and reach all the stock in one place, instead of opening fridge after fridge. Where a kitchen or store holds a lot of stock and the door opens often, one room is usually cheaper to run than a row of fridges, and it is held at the temperature your product needs." },
  { q: "Which door should we choose?", a: "It depends on traffic. Swing doors suit busy corridors and kitchens, sliding doors suit wide openings and pallet traffic, sectional doors suit loading bays, and hinged doors suit most walk-ins.", link: { to: "/technical", hash: "doors", label: "Compare door sizes" } },
  { q: "Can the temperature be set to what our product needs?", a: "Yes. Each room is controlled to its own set point, so rooms can run at different temperatures from shared plant." },
  { q: "What about alarms and power cuts?", a: "Tell us how critical the stock is and what back-up power the site has. We'll suggest temperature alarms, records and door options to suit." },
];

export const SIZING_QUESTIONS = [
  "What you will store, and whether it arrives already chilled or frozen",
  "How often the door opens during a working day",
  "The floor space and ceiling height you have",
  "The temperature you need to hold",
];

/* ------------------------------------------------------------------ warehouses */

export const COLD_CHAIN = [
  { t: "Receiving", d: "Insulated loading bays and dock doors that limit warm air while trucks unload." },
  { t: "Chilled staging", d: "Ante rooms where pallets are checked and sorted, kept cold and separate from the main store." },
  { t: "Storage", d: "Chiller or freezer stores with conventional, mobile or automated racking, held at a steady temperature." },
  { t: "Dispatch", d: "Staging and loading areas planned so outgoing orders stay cold until they leave." },
];

export const STORAGE_TYPES = [
  { id: "conventional", t: "Conventional racking", best: "Many product lines picked every day", d: "Every pallet can be reached directly from an aisle. Simple and flexible, but aisles take up a lot of the cold floor space.", example: "davids-distribution-warehouse" },
  { id: "mobile-racking", t: "Mobile racking", best: "Dense storage where land is expensive", d: "Racks sit on mobile bases and roll apart to open one aisle at a time, so far more pallets fit in the same room. The floor must take high point loads and stay flat for reach trucks.", example: "gold-cold-mobile-rack" },
  { id: "asrs", t: "Automated (ASRS)", best: "High-bay stores with demanding stock control", d: "An automated storage and retrieval system moves pallets in and out. Usually over 20 m tall to be cost-effective, and built around the automation supplier's equipment.", example: "nitto-denko-asrs" },
];

/* ------------------------------------------------------------------ refrigeration systems */

export const SYSTEM_TYPES = [
  { id: "single-room", t: "One room, one system", d: "A dedicated condensing unit for a single chiller or freezer room. Simple to install, and a fault affects only that room.", example: undefined as string | undefined },
  { id: "centralised", t: "One system for several rooms", d: "One centralised system serving many rooms at different temperatures through separate circuits, with the plant kept out of working areas.", example: "klia-flight-kitchen" },
  { id: "parallel", t: "Cooling during servicing", d: "Parallel compressors on one system for a large store, so capacity follows the load and one machine can be serviced while the others run.", example: "kg-pastry-cold-store" },
  { id: "ammonia", t: "Industrial ammonia plant", d: "Ammonia refrigeration for large cold stores. We have built ammonia systems for refrigerated warehouses in Shah Alam.", example: "gold-cold-mobile-rack" },
];

export const EQUIPMENT: [string, string][] = [
  ["Compressors", "Semi-hermetic and screw compressors, single or in parallel"],
  ["Condensers", "Air-cooled, water-cooled and evaporative condensers, with cooling towers"],
  ["Evaporators", "Unit coolers from 1.1 kW to over 50 kW, including high air-velocity units for blast freezing"],
  ["Water chillers", "Chilled water for process cooling and water-cooled condensers"],
  ["Blast chillers and freezers", "Pass-through and roll-in units, and blast freezer rooms"],
  ["Refrigerated cabinets", "Roll-in cabinets for kitchens and catering"],
  ["Ice machines", "Tube ice and flake ice plants"],
  ["Controls and monitoring", "Each room has its own controller, and a central computer keeps temperatures in check and records them automatically"],
];

/* ------------------------------------------------------------------ specialist work */

export const SNOW_CENTRES: { name: string; place: string; year?: string; d: string }[] = [
  { name: "Four Season Environment Controlled Chamber", place: "Shah Alam", year: "1990", d: "The environmental chamber described above. Artificial snow is introduced in its winter season, July to September." },
  { name: "Snow House, Mines Wonderland", place: "Sungai Besi, Kuala Lumpur", year: "1994", d: "A 1,000 m² recreational winter environment with a permanent ice-carving display, an ice slide and a falling-snowflake area." },
  { name: "Snowland, MegaMall", place: "Butterworth", year: "1998", d: "A 1,600 m² centre with a 42 m curved slope and a snow play area, described by Wong Brothers as the country's first indoor ski centre." },
  { name: "Snow World", place: "Genting Highlands", d: "Designed for snow play and skiing, with man-made snow similar to a winter ski resort's, suitable for skiing, snowboarding and snow blades." },
];

export const SNOW_FACILITIES = ["A 45 m slope for skiing, toboggans and tube slides", "Curved slopes for children's slides and beginner skiing", "A mini ice-skating rink", "Snow play areas", "Ice-carving exhibitions"];

export const TELECOM_CABIN = {
  clients: ["Maxis", "Celcom", "Digi"],
  features: ["Installed directly outdoors", "Easy to transport and quick to install", "Suitable for difficult weather", "Sizes made to the customer's requirements"],
  uses: ["Roadside and traffic routes", "Scenic and remote sites", "Commercial centres", "Construction sites"],
};

/* ------------------------------------------------------------------ technical */

export const PANEL_SPECS: [string, string][] = [
  ["Construction", "Modular panels made to BS 4840, each interlocked with its neighbour and drawn tight by cam-locks"],
  ["Core", "Polyurethane foamed in place by high-pressure injection; CFC-free and self-extinguishing (BS 4735, ASTM D-635)"],
  ["Foam structure", "95% closed cells"],
  ["Thermal conductivity", "0.020 W/m·K"],
  ["Foam density", "45 kg/m³ in our published panel schedule. Panels for the cold stores in our case studies were injected at 42 kg/m³. The density for your panels is confirmed in the quotation."],
  ["Thickness", "50, 75, 100, 125 and 150 mm, chosen for temperature, structure and use"],
  ["Widths", "300, 900 and 1,200 mm, with 300 × 300 mm corner panels"],
  ["Lengths", "2,400 and 2,700 mm standard, up to 12 m in a single piece"],
  ["Facing", "0.50 mm colour-bond steel as standard, roll-formed at 107 mm spacing for strength"],
  ["Optional facings", "304/2B stainless steel, stucco aluminium or PVC-coated steel, in various thicknesses"],
  ["Manufacture", "Formed in a temperature-controlled hydraulic steel mould"],
];

export const CLEAN_ROOM_PANEL_OPTIONS: [string, string][] = [
  ["Thickness", "50 to 150 mm"],
  ["Length", "Up to 12 m in one piece"],
  ["Finishes", "Polyester, PVC or PVF2-coated steel, aluminium or stainless steel, in various thicknesses"],
  ["Locking", "Cam-lock, H-lock and other systems"],
  ["Ceiling suspension", "Mushroom head, custom aluminium profile and other systems"],
  ["Coving", "PVC or aluminium wall coving to reduce dust collection"],
  ["Windows", "Fixed or openable, single or double glazed"],
];

export const PANEL_USES = ["Reach-in, walk-in and drive-in cold rooms", "Refrigerated warehouses", "Clean rooms", "Hot rooms", "Burn-in rooms", "Telecom cabins"];

export type Door = {
  id: string;
  name: string;
  code?: string;
  opening: string;
  leaf: string;
  facing: string;
  use: string;
  features: string[];
};

// Each door's own published figures. Model-specific: not a promise for every door.
export const DOORS: Door[] = [
  { id: "standard-hinged-door", name: "Standard hinged", code: "SHD", opening: "Single leaf up to 1,080 × 2,100 mm", leaf: "100 mm", facing: "0.55 mm polyester-coated galvanised steel; stainless on request", use: "Heavy-duty chiller and freezer rooms, down to −30 °C", features: ["Semi-recessed leaf", "Ergonomic pull handle with fail-safe internal push release", "Self-closing edge-mounted hinges", "Anti-condensate frame heater", "Option: kicker plate"] },
  { id: "manual-sliding-door", name: "Manual sliding", code: "MSD", opening: "Up to 3,000 × 7,500 mm", leaf: "100 mm", facing: "0.55 mm polyester-coated galvanised steel; stainless or GRP on request", use: "Chill and freezer stores and distribution areas, down to −30 °C", features: ["300 mm aluminium checker plate", "Lever handle to open, fixed handle to close, internal safety handle", "Rust-proof aluminium track that closes tight", "Anti-condensate frame heater", "Option: automated version"] },
  { id: "auto-sliding-door", name: "Automatic sliding", code: "ASD", opening: "Up to 3,000 × 7,500 mm", leaf: "100 mm", facing: "0.55 mm polyester-coated galvanised steel; stainless or GRP on request", use: "Busy cold store openings", features: ["Heavy-duty motor with self-learning microprocessor", "Battery back-up on this model", "Push button outside with selectable auto-close, pull cord inside", "300 mm aluminium chequer plate", "Anti-condensate frame heater"] },
  { id: "swing-door", name: "Swing", code: "SD", opening: "Single leaf up to 1,080 × 2,400 mm; single or double", leaf: "40 mm", facing: "Stainless steel", use: "High-traffic corridors: production, ante rooms, kitchens, supermarkets", features: ["Opens 180°, spring-loaded and self-closing", "Break-resistant plexiglass window", "500 mm low-level bumper for trolleys"] },
  { id: "sectional-rolled-up-door", name: "Sectional rolled-up", opening: "Up to 3,600 × 6,000 mm", leaf: "50 mm", facing: "0.55 mm polyester-coated galvanised steel; aluminium or GRP on request", use: "Loading bays and large openings", features: ["Published heat transfer: 0.338 W/m²·°C", "Portholes or fully glazed sections on request", "Balanced for manual use; motor for frequent opening", "Option: small hinged service door"] },
  { id: "office-type-door", name: "Office type", opening: "Single leaf up to 1,080 × 2,400 mm", leaf: "40 mm", facing: "Polyester-coated steel", use: "Offices and rooms inside a panel building", features: ["40 mm injected polyurethane core", "Durable and maintenance-free", "Option: window"] },
];

/** Door options WB lists without a full specification sheet. */
export const DOOR_VARIANTS: { id: string; name: string; d: string }[] = [
  { id: "hinged-variants", name: "Double hinged and flush hinged", d: "Hinged doors also come as double-leaf and flush versions." },
  { id: "hatch-door", name: "Hatch door", d: "Small insulated hatches for passing product through a wall." },
  { id: "glass-door", name: "Glass door", d: "Part of Wong Brothers' door range. Send the opening size and where the door will be used." },
  { id: "window", name: "Windows", d: "Fixed or openable, single or double glazed, for panel walls, clean rooms and office doors." },
];

export const DOOR_NOTE = "Door sizes are set to the customer's opening, or we use a standard size for each cold room. Doors come with accessories such as door heater wire and PVC strip curtains.";

/** Things a buyer can choose by name: a product to quote, or a specific need within a service.
 *  `quote` is a complete noun phrase used after "Request a quote for" and in the WhatsApp draft, so no
 *  sentence is ever assembled from a catalogue label. Product names and model codes stay on the page. */
export type EnquiryItem = { id: string; label: string; service: ServiceKey; kind: "product" | "need"; quote: string; ask: Ask };
const DOOR_ASK: Ask = { q: "What needs to pass through the doorway?", hint: "Include the width, height and number of doors if known." };
const DOOR_QUOTE: Record<string, string> = {
  "standard-hinged-door": "a standard hinged door", "manual-sliding-door": "a manual sliding door", "auto-sliding-door": "an automatic sliding door",
  "swing-door": "a swing door", "sectional-rolled-up-door": "a sectional overhead door", "office-type-door": "an office door",
};
export const TECH_ITEMS: EnquiryItem[] = [
  { id: "panels", label: "Insulated panels", service: "technical", kind: "product", quote: "insulated panels", ask: { q: "Where will the panels be used?", hint: "A rough wall or ceiling area is useful." } },
  { id: "clean-room-panels", label: "Clean-room panels", service: "technical", kind: "product", quote: "clean-room panels", ask: { q: "Where will the panels be used?", hint: "A rough wall or ceiling area is useful." } },
  ...DOORS.map((d): EnquiryItem => ({ id: d.id, label: `${d.name} door`, service: "technical", kind: "product", quote: DOOR_QUOTE[d.id]!, ask: DOOR_ASK })),
  { id: "hinged-variants", label: "Double or flush hinged doors", service: "technical", kind: "product", quote: "double or flush hinged doors", ask: DOOR_ASK },
  { id: "hatch-door", label: "Hatch door", service: "technical", kind: "product", quote: "a hatch door", ask: { q: "What needs to pass through the hatch?", hint: "Include the opening size and the wall it goes in, if known." } },
  { id: "glass-door", label: "Glass door", service: "technical", kind: "product", quote: "a glass door", ask: { q: "Where will the glass door be used?", hint: "Include the opening size and the room temperature, if known." } },
  { id: "window", label: "Windows", service: "technical", kind: "product", quote: "windows", ask: { q: "Where will the window go?", hint: "Add the opening size and whether it needs to open." } },
  { id: "clean-rooms", label: "Clean room", service: "specialist", kind: "need", quote: "a clean room", ask: { q: "What needs to stay separate from the rest of your production area?", hint: "Start with the work inside and how people and materials enter." } },
  { id: "environmental-chambers", label: "Environmental chamber", service: "specialist", kind: "need", quote: "an environmental chamber", ask: { q: "What will you test or grow in the chamber?", hint: "The temperature, light or humidity range helps if you know it." } },
  { id: "indoor-snow", label: "Indoor snow", service: "specialist", kind: "need", quote: "an indoor snow area", ask: { q: "What would visitors do in the snow area?", hint: "For example, snow play, sliding or skiing. Include the location if known." } },
  { id: "telecom-cabins", label: "Telecom cabins", service: "specialist", kind: "need", quote: "telecom cabins", ask: { q: "Where will the equipment sit?", hint: "The number of cabins and the equipment inside help if known." } },
  { id: "chiller-rooms", label: "Chiller room", service: "cold-room", kind: "need", quote: "a chiller room", ask: { q: "What will you keep chilled, and how much on a busy day?", hint: "Roughly how much space you have and how often the door opens both help." } },
  { id: "freezer-rooms", label: "Freezer room", service: "cold-room", kind: "need", quote: "a freezer room", ask: { q: "What will you keep frozen, and how much on a busy day?", hint: "Roughly how much space you have and how often the door opens both help." } },
  { id: "cold-stores", label: "Cold store for pallets", service: "cold-room", kind: "need", quote: "a cold store for pallets", ask: { q: "How many pallets do you need to store?", hint: "Say whether the stock is chilled or frozen and how it arrives." } },
  { id: "blast-freezers", label: "Blast freezing", service: "cold-room", kind: "need", quote: "a blast freezer for warm batches", ask: { q: "What do you need to chill or freeze, and how quickly?", hint: "Approximate batch weight and starting temperature help." } },
  { id: "water-chillers", label: "Water chiller", service: "process", kind: "need", quote: "a water chiller", ask: { q: "What equipment needs chilled water?", hint: "Add the required temperature if known." } },
  { id: "process-cooling", label: "Process cooling", service: "process", kind: "need", quote: "cooling for a production line", ask: { q: "What needs cooling while the line runs?", hint: "Say whether it's a product, a liquid or a machine, and the temperature you need." } },
  { id: "conventional", label: "Cold store with conventional racking", service: "warehouse", kind: "need", quote: "a cold store with conventional racking", ask: SERVICE_ASK.warehouse },
  { id: "mobile-racking", label: "Cold store with mobile racking", service: "warehouse", kind: "need", quote: "a cold store with mobile racking", ask: SERVICE_ASK.warehouse },
  { id: "asrs", label: "Automated (ASRS) cold store", service: "warehouse", kind: "need", quote: "an automated (ASRS) cold store", ask: SERVICE_ASK.warehouse },
];
export const techItem = (id: string | undefined) => (id ? TECH_ITEMS.find((t) => t.id === id) : undefined);

/* ------------------------------------------------------------------ company */

export const HISTORY: [string, string][] = [
  ["1964", "Wong Brothers starts in refrigeration in Kuala Lumpur."],
  ["1973", "Wong Brothers is incorporated."],
  ["1989", "MCSB flight kitchen, Subang Airport."],
  ["1990", "Four Season Environment Controlled Chamber, Shah Alam, the first of four indoor snow projects."],
  ["1998", "MAS Catering flight kitchen and MAS Advanced Cargo Complex at KLIA; factory enclosure for Nestlé at Chembong."],
  ["2000–2004", "KG Pastry frozen store, Gold Cold Transport mobile-rack store and Nitto Denko ASRS store, all in Shah Alam."],
  ["2011–2013", "Agilitic Logistic (October 2011) and the Nestlé Chembong clean room (2013)."],
  ["Today", "One of the top five cold room contractors in Malaysia."],
];

export const GROUP_COMPANY = {
  name: "Composites Truck Body Sdn Bhd",
  href: "https://www.composites.com.my/",
  d: "Our group company makes insulated refrigerated truck bodies, built mainly for multi-stop refrigerated distribution.",
};
