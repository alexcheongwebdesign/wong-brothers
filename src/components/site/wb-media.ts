// Photos recovered from wongbros.com on 14 Dec 2026 (through Alex's own browser), served unchanged from /images/wb.
// Captions describe what a buyer sees; where WB published each photo is in the internal image register.
// Nothing here names a job WB did not name itself.
import { asset } from "@/lib/base";
import type { SiteImage } from "./content";

const g = (group: string, label: string, files: [file: string, alt: string][]): SiteImage[] =>
  files.map(([file, alt]) => ({
    src: asset(`/images/wb/gallery/${group}/${file}`),
    alt,
    // The client and date are in the gallery heading and the viewer's label, so captions name only the subject.
    caption: `${alt}.`,
    source: "wb-gallery",
    group,
  }));

/** Extra photos per gallery group, after the lead photo(s) already defined in content.ts. */
export const GALLERY_EXTRA: Record<string, SiteImage[]> = {
  "agilitic-logistic": g("agilitic-logistic", "Agilitic Logistic (Oct 2011)", [
    ["6.jpg", "The whole insulated hall under the warehouse roof, with panel stock and a scissor lift on the floor"],
    ["2.jpg", "Stacks of yellow-edged insulated panels delivered to the warehouse floor"],
    ["3.jpg", "Finished white panel wall rising to the warehouse roof, with panel stock in front"],
    ["4.jpg", "Installers and a reach truck at the foot of a full-height panel wall"],
    ["5.jpg", "Tall plain panel wall and corner, with a pallet of panels waiting to be fitted"],
  ]),
  "burger-king": g("burger-king", "Burger King", [
    ["1.jpg", "Walk-in cold room with its refrigeration unit mounted on top of the panel wall"],
    ["dsc04677.jpg", "Cold room door open, showing its insulated edge and hinge side"],
    ["dsc04666.jpg", "Inside a walk-in: bare white walls and the evaporator mounted high on the wall"],
    ["dsc04678_meitu_1.jpg", "Clear PVC strip curtain hanging in a cold room doorway"],
  ]),
  "gold-cold-logistic": g("gold-cold-logistic", "Gold Cold Logistic Sdn Bhd (2004)", [
    ["dscn0071.jpg", "Large insulated door with a red frame and warning sign inside the cold store"],
    ["img0067.jpg", "Tall racking filled with cartons under warm lighting inside the store"],
  ]),
  "havi-logistics": g("havi-logistics", "Havi Logistics (M) Sdn Bhd", [
    ["dsc04615.jpg", "Long aisle between orange and blue racking stacked high with cartons"],
    ["havi_food_cold_room_2.jpg", "Racked aisle of boxed food stock, seen from the aisle end"],
    ["dsc04498.jpg", "Cold store aisle with wrapped pallets on tall racking under bright lights"],
    ["dsc04487.jpg", "Empty chamber with two ceiling evaporators and a large insulated door in the end wall"],
    ["dsc04492.jpg", "Reach truck in front of racking, with an evaporator mounted above"],
    ["dsc04507.jpg", "Wide empty loading hall with strip curtains over a row of doors"],
    ["dsc04511.jpg", "Insulated sectional doors with yellow guards along the loading side"],
    ["dsc04515.jpg", "Sliding cold room door with a yellow frame and hazard-striped floor marking"],
    ["dsc04516.jpg", "Outside view of the loading bays with roller shutters and dock levellers"],
  ]),
  "litt-tatt": g("litt-tatt", "Litt Tatt Enterprise Sdn Bhd", [
    ["20081224_002.jpg", "Refrigerated trucks parked at a row of loading bays"],
    ["20081023_003.jpg", "Tall insulated store under construction, with a reach truck and a wall panel being raised"],
    ["20081103_005.jpg", "Large white insulated sliding door"],
    ["20081118_002.jpg", "Hanger rods at the wall and ceiling junction"],
  ]),
  mcd: g("mcd", "MCD", [
    ["img20141203wa0005.jpg", "Walk-in cold room with a ceiling-mounted evaporator above shelves of boxed stock"],
    ["img20141203wa0007.jpg", "Two stainless steel cold room doors in a kitchen corridor with chequer-plate wall protection"],
    ["img20141203wa0008.jpg", "Inside a walk-in: evaporator above empty wire shelving"],
    ["img20141203wa0006.jpg", "Stainless steel door set into a white panel wall with chequer-plate kick protection"],
    ["img20141203wa0004.jpg", "Single stainless cold room door, closed, seen straight on"],
    ["3.jpg", "Panel wall with chequer-plate protection beside a stainless door frame"],
    ["dsc04632_meitu_1.jpg", "Stainless steel door with a small window and chequer-plate lower panel"],
    ["dsc04639_meitu_2.jpg", "Stainless cold room door standing open, showing its thickness"],
    ["mcd3.jpg", "The restaurant front where the cold rooms were installed"],
  ]),
  "nestle-chembong-2013": g("nestle-chembong-2013", "Nestlé Chembong (2013, clean room)", [
    ["dsc04685.jpg", "Long clean production hall lined with white insulated panels, with ducting along the ceiling"],
    ["dsc04699.jpg", "Clean room store with crates stacked on blue pallets under white panel walls"],
    ["dsc04689.jpg", "Panel-lined corridor with lights along the wall and a pass-through hatch"],
    ["dsc04696.jpg", "Corridor with red pipework along the floor and a panel wall with an inspection window"],
    ["dsc04695.jpg", "Panel ceiling with a high-bay light, ducting and the top of blue racking"],
    ["dsc04701.jpg", "Bright room with ceiling light rows and two panel doors marked as exits"],
    ["dsc04688.jpg", "Panel ceiling run with lights and cable tray along one edge"],
    ["dsc04693.jpg", "Close view of a panel ceiling, with a light and a ceiling beam"],
    ["dsc04710.jpg", "Coved junction where panel walls meet the panel ceiling"],
    ["dsc04717.jpg", "Tall panel wall under the factory roof, with louvres at floor level"],
    ["dsc04718.jpg", "Long panel wall with a row of ventilation louvres along its base"],
    ["dsc04723.jpg", "The factory gatehouse and entrance with flags"],
  ]),
  "oversea-projects": g("oversea-projects", "Overseas projects", [
    ["img0184.jpg", "Building with blue insulated walls and a forklift outside, under palm trees, dated 30.04.2004"],
    ["img0185.jpg", "Blue-walled cold store building seen across open ground"],
    ["img0187.jpg", "Large empty cold store with white panel walls and doors, dated 30.04.2004"],
    ["img0179.jpg", "Long panel corridor with stacked trolleys at the far end"],
    ["img0189.jpg", "Panel doors with trolleys and racks waiting by the wall"],
  ]),
  "thai-chia": g("thai-chia", "Thai Chia Marketing Sdn Bhd", [
    ["20051006_03.jpg", "Workers on a boom lift fixing blue ceiling panels inside a tall insulated store"],
    ["20051006_04.jpg", "The blue panel ceiling nearly complete, seen from the floor"],
    ["20050927_09.jpg", "Panel walls going up inside the building, with a boom lift and panel stacks"],
    ["img20050919_05.jpg", "Stacks of insulated panels on the floor of a large store under construction"],
    ["img20050919_04.jpg", "Finished white wall with a blue base strip, and panels on the floor"],
  ]),
};

const s = (file: string, alt: string, caption: string): SiteImage => ({ src: asset(`/images/wb/sections/${file}`), alt, caption, source: "wb-gallery" });

/** Small photos WB published beside each write-up on its Type of Cold Rooms page. */
export const SECTION_PHOTOS = {
  snow: [
    s("snow1.jpg", "Visitors in an indoor snow park with snow-covered trees and a large penguin figure", "Snow play area with trees and a penguin figure"),
    s("snow2.jpg", "Skiers on an indoor snow slope under ceiling lights", "Skiing on an indoor slope"),
    s("genting.jpg", "Snow-covered trees in a dark indoor snow attraction", "Snow-covered trees under low light"),
    s("genting2.jpg", "Indoor snow scene with a slide and wooden chalet", "A slide beside a wooden chalet"),
  ],
  chembong1998: s("nestle.jpg", "Long factory building with insulated panel walls behind a fence and trees", "The 1998 Chembong factory"),
  cabin: s("cabin.jpg", "Small insulated panel cabin inside a fenced telecom compound", "Telecom equipment cabin"),
  warehouse: [
    s("rwarehouse.jpg", "Refrigerated truck at the loading bay of an insulated warehouse", "Refrigerated warehouse and racking"),
    s("rwarehouse2.jpg", "Tall empty pallet racking inside a cold store", "Refrigerated warehouse and racking"),
  ],
} satisfies Record<string, SiteImage | SiteImage[]>;

/** Photos WB published alongside each case on its Type of Cold Rooms page. */
export const CASE_PHOTOS: Record<string, SiteImage[]> = {
  "nitto-denko-asrs": [s("nitto.jpg", "Tall windowless cold store building, photo dated 04.03.2004", "The Nitto Denko cold store and its automated racks"), s("nitto2.jpg", "Narrow aisle between very tall automated racks", "The Nitto Denko cold store and its automated racks")],
  "gold-cold-mobile-rack": [s("mobilerack.jpg", "Insulated cold store building with a truck at the entrance", "The Gold Cold mobile-rack store"), s("mobilerack2.jpg", "Pallets of boxed stock on mobile racking", "The Gold Cold mobile-rack store")],
  "klia-flight-kitchen": [s("fkitchen.jpg", "Kitchen corridor lined with cold room doors and roll-in cabinets", "Flight kitchen corridor with cold room doors")],
  "kg-pastry-cold-store": [s("coldstore1-r2.jpg", "Compressor rack with green pipework", "The compressor rack")],
  "maldives-food-processing": [s("foodp.jpg", "Refrigeration compressors and pipework in an open-sided plant room", "The refrigeration plant")],
};

const d = (id: string, alt: string): SiteImage => ({ src: asset(`/images/wb/doors/${id}.jpg`), alt, caption: alt, source: "wb-gallery" });

export const DOOR_PHOTOS: Record<string, SiteImage> = {
  "standard-hinged-door": d("standard-hinged-door", "White hinged cold room door with a chequer-plate kick panel"),
  "manual-sliding-door": d("manual-sliding-door", "White manual sliding cold room door on a top track"),
  "auto-sliding-door": d("auto-sliding-door", "Automatic bi-parting sliding doors standing open"),
  "swing-door": d("swing-door", "Stainless double swing doors with oval vision panels and kick plates"),
  "sectional-rolled-up-door": d("sectional-rolled-up-door", "Sectional door with two windows, closed"),
  "office-type-door": d("office-type-door", "Office-type door with a vision panel in a clean corridor"),
};
