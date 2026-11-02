// Singapore sun-protection competitive set, eleven brands.
//
// Each brand is the AGGREGATE of its whole range plus how consumers perceive it,
// not a single product — so SUNPLAY blends the Skin Aqua daily line with the
// SPF120-130 Sport line rather than appearing twice.
//
// Axes, all 0-10 (the 3D view recentres these so 5 sits at the origin, giving
// the axes-crossing-in-the-middle look of a traditional perceptual map):
//   price — positioning tier, normalised to a 50ml/g basis (pack sizes run 35g-175ml)
//   perf  — UV protection robustness: SPF/PA, water + sweat resistance, film longevity
//   eleg  — Cosmetic Elegance: white cast, greasiness in humidity, absorption, layerability
//
// share — INDICATIVE share of the Singapore sun-care category, as a percentage.
//   Read this one with particular suspicion. Nobody publishes brand-level share
//   for Singapore sun care for free: Euromonitor's "Sun Care in Singapore" and
//   MarketLine's suncare summary both paywall it. These figures are reasoned
//   estimates from retail shelf breadth at Watsons/Guardian, Shopee and editorial
//   "best sunscreen" rankings, and price tier — not measured data. They control
//   sphere size, so if your group can get real numbers, changing them here is the
//   single highest-value correction you can make. The eleven sum to ~80%; the
//   remainder is La Roche-Posay, Cetaphil, Avène, Vaseline and supermarket labels.
//
// Colours are stepped for a dark scene: on a near-black background the light-mode
// steps (notably green and violet) sink into the surface.
export interface Brand {
  id: string
  name: string
  parent: string
  /** file basename expected at /brand-logos/<slug>.png */
  slug: string
  color: string
  price: number
  perf: number
  eleg: number
  /** indicative % of the SG sun-care category — see the caveat above */
  share: number
  note: string
  hero?: boolean
}

export const BRANDS: Brand[] = [
  { id: "SUNPLAY", name: "SUNPLAY", parent: "Rohto / Mentholatum", slug: "sunplay",
    color: "#4d94ea", price: 3.5, perf: 7.8, eleg: 6.0, share: 8, hero: true,
    note: "Skin Aqua daily gels (S$21-30/80g) blended with Sport & Ultra Shield SPF120-130 (S$19-24). The high-SPF halo lifts perceived protection; Sport textures pull elegance down." },
  { id: "Bioré", name: "Bioré UV", parent: "Kao", slug: "biore",
    color: "#f07a45", price: 4.0, perf: 5.5, eleg: 9.0, share: 12,
    note: "UV Aqua Rich range, ~S$20/50ml. The category's texture benchmark: absorbs in 30-45s, no white cast, layers under makeup. Daily-focused, 3-4h in humidity." },
  { id: "Anessa", name: "Anessa", parent: "Shiseido", slug: "anessa",
    color: "#24c088", price: 7.5, perf: 9.0, eleg: 6.5, share: 11,
    note: "Perfect UV Milk / Mild Milk / Gel, ~S$36/60ml. Aqua Booster EX strengthens on sweat, 80-min water resistance. Heavier feel, can pill under primer." },
  { id: "Nivea Sun", name: "Nivea Sun", parent: "Beiersdorf", slug: "nivea-sun",
    color: "#ef6b6a", price: 2.0, perf: 6.5, eleg: 4.0, share: 13,
    note: "Mass body/face lotions and sprays in large formats, ~S$6/50ml equivalent. Solid water resistance, beach-first; heavier finish and cast on the face." },
  { id: "Banana Boat", name: "Banana Boat", parent: "Edgewell", slug: "banana-boat",
    color: "#b5c334", price: 2.0, perf: 7.5, eleg: 2.0, share: 8,
    note: "Ultra Protect 175ml and Sport 90ml, ~S$5.50/50ml equivalent. Beach and sport lotion: genuinely water-resistant, but thick with a pronounced white cast." },
  { id: "Neutrogena", name: "Neutrogena", parent: "Kenvue", slug: "neutrogena",
    color: "#ef92b4", price: 4.5, perf: 6.5, eleg: 6.0, share: 7,
    note: "Ultra Sheer / Dry-Touch / Hydro Boost, ~S$22/50ml. Mass-prestige middle: reasonable protection, decent but not J-beauty finish." },
  { id: "Senka", name: "Senka", parent: "FineToday (ex-Shiseido)", slug: "senka",
    color: "#35b035", price: 3.5, perf: 5.0, eleg: 7.0, share: 4,
    note: "Perfect UV Gentle Milk / Aqua Gel, ~S$20/50ml. Alcohol- and fragrance-free, light milk texture. Daily protection only, no outdoor claim." },
  { id: "Hada Labo", name: "Hada Labo", parent: "Rohto", slug: "hada-labo",
    color: "#9085e9", price: 4.5, perf: 5.0, eleg: 7.5, share: 5,
    note: "UV Perfect Gel SPF50+ PA++++ S$37.25/90g (≈S$21/50g) plus Shirojyun UV. Moisturiser-first hybrid: convenient and comfortable, but not an outdoor product." },
  { id: "B. of Joseon", name: "Beauty of Joseon", parent: "Korean indie", slug: "beauty-of-joseon",
    color: "#f0b429", price: 5.0, perf: 4.5, eleg: 8.5, share: 3.5,
    note: "Relief Sun Rice + Probiotics, ~S$25/50ml. Skincare-like hydrating feel with a strong texture reputation. Daily K-beauty routine product." },
  { id: "SKIN1004", name: "SKIN1004", parent: "Korean indie", slug: "skin1004",
    color: "#2bb8dc", price: 6.0, perf: 5.0, eleg: 8.5, share: 3,
    note: "Centella Air-Fit Suncream and Hyalu-Cica Water-Fit Sun Serum, S$29.08/50ml at Watsons SG. Very light 'air-fit' texture, no cast, skincare-forward." },
  { id: "Shiseido", name: "Shiseido", parent: "Shiseido", slug: "shiseido",
    color: "#c76aa6", price: 9.5, perf: 8.5, eleg: 8.0, share: 6,
    note: "Perfect Sun Protector Lotion S$70, Urban Environment S$68, BB for Sports S$58. Prestige tier: elegant finishes and high protection, priced out of the target segment." },
]

export const AXES = {
  price: { name: "Price", lo: "Budget", hi: "Premium" },
  perf:  { name: "Performance", lo: "Everyday", hi: "Maximum" },
  eleg:  { name: "Cosmetic Elegance", lo: "Heavy", hi: "Invisible" },
} as const

export type AxisKey = keyof typeof AXES
