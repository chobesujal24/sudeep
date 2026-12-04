/*
 * Unique, category-specific marketing/engineering copy for category pages.
 * Keyed by Supabase category slug, with name-keyword matching as a fallback so
 * renamed categories still get specific copy instead of a boilerplate paragraph.
 */

const COPY = {
  "led-street-light": {
    intro:
      "A road luminaire lives or dies on two numbers: lux on the carriageway and uniformity between poles. The SELMN-W series is built around exactly those — asymmetric Type II/III optics that put light across the road instead of into the sky, in an IP66, IK07 housing that stays sealed through monsoon dust and spray. Models run 24W to 200W under BIS licence R-71015989 and operate on 90–300 VAC, because semi-urban feeders rarely hold 230 V.",
    applications: [
      "National & state highways",
      "Urban arterial and collector roads",
      "Residential colony and estate streets",
      "Smart-city LED retrofit programmes",
      "MDR, PMGSY and village roads",
      "Expressway service roads & medians",
    ],
    standards: "IS 10322 (Part 5/Sec 3): 2012 · BIS R-71015989 · IP66 / IK07 · LM-79 test records on request",
  },
  "led-flood-light": {
    intro:
      "A flood light is judged at the aiming point, not on the datasheet. SEFLDW models pair a die-cast aluminium body with narrow, medium and wide beam options, so one 150W unit can light a godown aisle or a facade at 25 m. The range covers 50W to 1000W under BIS licence R-71029483, and 5 kV surge protection is standard — most flood-light failures we investigate in the field are driver deaths from lightning-induced surges, not LED decay.",
    applications: [
      "Stadiums & sports grounds",
      "Warehouse yards and loading bays",
      "Railway platforms & goods sheds",
      "Construction and mining sites",
      "Facade, monument & signage lighting",
      "Port, shipyard and container aprons",
    ],
    standards: "IS 10322 (Part 5/Sec 5): 2013 · BIS R-71029483 · IP65/66 · 5 kV surge protection",
  },
  "led-high-bay-light": {
    intro:
      "Above six metres of mounting height, every lumen lost to glare or poor beam control lands straight on your electricity bill. The SEHBLW series offers 60°, 90° and 120° optics with a deep-recess reflector option, so racking aisles get vertical illuminance on the labels instead of glare in the picker's eyes. 80W to 250W under BIS licence R-71028037, with a finned body that holds lumen output in 45 °C sheds without derating.",
    applications: [
      "Manufacturing shops & assembly halls",
      "Warehouse racking aisles",
      "Logistics and e-commerce hubs",
      "Aircraft hangars & maintenance bays",
      "Exhibition and convention halls",
      "Cold stores and food processing",
    ],
    standards: "IS 10322 (Part 5/Sec 1): 2012 · BIS R-71028037 · IP65 · 50,000 h L70",
  },
  "solar-street-light": {
    intro:
      "Off-grid lighting fails on the battery, not the panel. Our all-in-one, integrated and split-type systems are therefore sized on three nights of autonomy with a lithium iron phosphate pack and a genuine MPPT controller — and we publish the panel wattage, battery capacity and autonomy figure for every model so you can check the maths against your site's sun hours before you float a tender.",
    applications: [
      "Village, PMGSY and rural roads",
      "Highway stretches without a feeder",
      "Campus, estate and factory premises",
      "Parks, pathways and cycle tracks",
      "Border, forest and remote installations",
      "Coastal and island roads",
    ],
    standards: "MNRE specifications · LiFePO4 packs · IP66 luminaire · 3-night autonomy sizing",
  },
  "solar-high-mast": {
    intro:
      "A solar highmast has to survive two engineering problems at once: wind loading on a 12–20 m structure and a battery bank that must ride out a week of monsoon overcast. Our solar highmast systems combine a galvanised mast designed to IS 875 wind loads with a ground-level battery enclosure for easy maintenance — no climbing, no crane, no lane closure.",
    applications: [
      "Toll plazas & highway junctions",
      "Remote parking and container yards",
      "Port and ICD aprons without grid supply",
      "Defence and BSF perimeter lighting",
      "Large rural haats and market yards",
    ],
    standards: "IS 875 wind loading · IS 4759 galvanising · MNRE-compliant solar subsystem",
  },
  "high-mast-pole": {
    intro:
      "A highmast is a structure first and a luminaire second. Our 15 m to 35 m masts are designed to IS 875 wind loading, fabricated from IS 2062 plate and hot-dip galvanised to ISO 1461, and the raising–lowering carriage is winch-operated from ground level — relamping a 30 m mast takes one technician and a hand winch, not a cherry picker and a lane closure.",
    applications: [
      "Highway interchanges & flyovers",
      "Toll plazas",
      "Airport aprons & cargo yards",
      "Railway yards and stations",
      "Stadium perimeters",
      "Container and parking yards",
    ],
    standards: "IS 875 (wind) · IS 2062 (steel) · IS 4759 / ISO 1461 (galvanising) · IS 2713 (tube)",
  },
  "octagonal-pole": {
    intro:
      "Pole failures in India are almost always corrosion or weld failures, not bending failures. Our octagonal poles are formed from IS 2062 steel on CNC press brakes, welded to controlled procedure, and hot-dip galvanised to IS 4759 with a minimum 65-micron coating. Single-piece construction up to 12 m means no site welds and no weak point at the joint.",
    applications: [
      "Street and road lighting",
      "Highway median lighting",
      "MIDC and industrial estate roads",
      "Campus and township roads",
      "CCTV and sign gantry mounting",
    ],
    standards: "IS 2713 · IS 2062 · IS 4759 (hot-dip galvanising) · IS 875 wind loading",
  },
  "conical-pole": {
    intro:
      "Where a municipal corporation wants a clean visual line instead of a faceted shaft, the conical and swaged pole is the answer. We roll tapered shafts from a single sheet, swage the joints and galvanise the finished pole — so the taper is true, the weld seam is one continuous line, and the coating covers it end to end.",
    applications: [
      "Smart-city and heritage streetscapes",
      "Garden, park and pathway lighting",
      "Residential premium townships",
      "Institutional campuses",
      "Riverfront and promenade lighting",
    ],
    standards: "IS 2713 · IS 2062 · IS 4759 (hot-dip galvanising)",
  },
  "street-light-pole": {
    intro:
      "The pole is the cheapest part of a street-lighting project and the most expensive to replace. We manufacture bracket-integrated poles with the bracket angle set to your luminaire's optics, base plates drilled to your foundation bolt template, and a door position that faces away from traffic — details that decide whether maintenance crews can actually service the fitting.",
    applications: [
      "Municipal street lighting",
      "Highway and expressway lighting",
      "MIDC and industrial plots",
      "Township and colony roads",
    ],
    standards: "IS 2713 · IS 4759 (galvanising) · custom foundation bolt templates",
  },
  "led-tube-light": {
    intro:
      "Retrofit tubes are bought by the hundred and judged by the driver. Our retrofit tubes use BIS-licensed SELCG controlgear (R-71029130) with THD under 10%, so a 500-fixture office retrofit does not attract harmonic penalties from the utility — and the diffuser is UV-stabilised polycarbonate so it does not yellow in year three the way commodity tubes do.",
    applications: [
      "Office and institutional retrofits",
      "Schools, colleges and hospitals",
      "Retail chains and showrooms",
      "Residential common areas",
      "Railway and PSU building retrofits",
    ],
    standards: "IS 15885 (Part 2/Sec 13) drivers · BIS R-71029130 · THD < 10% · PF > 0.95",
  },
  "stadium-mast": {
    intro:
      "Sports lighting is an aiming exercise: the lux belongs on the pitch, and none of it belongs in the spectators' eyes or the neighbours' windows. We supply stadium masts with asymmetric sports optics and an aiming drawing for each installation, sized to the class your federation requires — practice ground, club competition or broadcast — for football, hockey, cricket and athletics.",
    applications: [
      "Football & hockey grounds",
      "Cricket stadiums and practice nets",
      "Athletic tracks and sports complexes",
      "Tennis, basketball & kho-kho courts",
      "Municipal and school sports facilities",
    ],
    standards: "Aiming drawings per lux class · IS 875 mast design · IS 4759 galvanising",
  },
  "decorative-pole": {
    intro:
      "Decorative poles carry two loads: the luminaire and the streetscape. Our decorative range keeps the structural core — IS 2062 steel, galvanised to IS 4759 — under powder-coated finishes and cast detailing, so a heritage promenade gets its look without giving up the 20-year service life the municipality actually pays for.",
    applications: [
      "Heritage precincts & promenades",
      "Garden and landscape lighting",
      "Premium township entrances",
      "Temple, fort and monument precincts",
    ],
    standards: "IS 2062 · IS 4759 · powder-coat finish over galvanising",
  },
};

/* Keyword matching so categories renamed in Supabase still get specific copy. */
const KEYWORD_RULES = [
  { test: /street\s*light(?!.*solar)/i, key: "led-street-light" },
  { test: /solar\s*street/i, key: "solar-street-light" },
  { test: /solar\s*high\s*mast/i, key: "solar-high-mast" },
  { test: /flood/i, key: "led-flood-light" },
  { test: /high\s*bay|highbay/i, key: "led-high-bay-light" },
  { test: /high\s*mast|highmast/i, key: "high-mast-pole" },
  { test: /octagonal/i, key: "octagonal-pole" },
  { test: /conical|swaged/i, key: "conical-pole" },
  { test: /tube/i, key: "led-tube-light" },
  { test: /stadium|sports|floodlight\s*mast/i, key: "stadium-mast" },
  { test: /decorative|garden/i, key: "decorative-pole" },
  { test: /pole/i, key: "street-light-pole" },
];

export function getCategoryCopy(category = {}) {
  const slug = typeof category.slug === "string" ? category.slug : "";
  const name = typeof category.name === "string" ? category.name : "";

  let entry = COPY[slug];
  if (!entry) {
    const rule = KEYWORD_RULES.find((r) => r.test.test(name) || r.test.test(slug));
    entry = rule ? COPY[rule.key] : null;
  }
  if (entry) return entry;

  // Grammatically safe generic copy — never "Our <name> are designed …".
  return {
    intro: `The ${name || "product"} range from Sudeep Engineers is manufactured in-house at our Waluj MIDC plant: SMT placement, driver potting, assembly, burn-in and photometric verification on one line. Every unit ships with its electrical and photometric test record, and OEM variants can be built to your wattage, CCT, optics and mounting requirement.`,
    applications: [
      "Government & municipal projects",
      "PSU plants and townships",
      "Industrial estates and MIDC plots",
      "Private infrastructure developers",
    ],
    standards: "Manufactured under ISO 9001:2015 · BIS-licensed components · test records on request",
  };
}
