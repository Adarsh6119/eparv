import { CATALOG_BY_ID, type CatalogProductEntry } from './catalog'

export interface ModelConflict {
  field: string
  sourceA: { source: string; value: unknown }
  sourceB: { source: string; value: unknown }
  note: string
}

export interface EparvModel {
  id: string
  slug: string
  cleanSlug: string // always without -electric-bike
  legacySlugAliases: string[]
  name: string
  positioning:
    | 'commuter'
    | 'trail-mtb'
    | 'cruiser'
    | 'roadster'
    | 'foldable'
    | 'cargo'
    | 'conversion-kit'
    | 'TBD'
  category: string
  neutralCategoryLabel: string
  tagline: string
  shortDescription: string
  whoShouldBuy: string[]
  whoShouldNotBuy: string[]
  // Pricing
  priceMrp: number | null
  priceSelling: number | null
  // Electrical Specs
  motorPowerW: number | null
  motorTorqueNm: number | null
  motorType: string
  batteryVoltageV: number | null
  batteryCapacityAh: number | null
  batteryCapacityWh: number | null
  chargeTimeHours: number | null
  controller: string | null
  // Range Rule: Never a single "max range"
  rangePasKm: number | null
  rangeThrottleKm: number | null
  rangeTestNote: string
  topSpeedKmh: number | null
  // Mechanical Specs
  brakes: string
  fork: string | null
  frameMaterial: string
  wheelSizeInches: string
  tyres: string
  weightKg: number | null
  payloadKg: number | null
  colour: string | null
  // Warranty Split
  warrantyFrameMonths: number | null
  warrantyMotorMonths: number | null
  warrantyBatteryMonths: number | null
  warrantyGeneralMonths: number | null
  // Visuals & Badges
  image: string
  badge: string
  badgeColor: string
  highlights: string[]
  // Audited Conflicts (where sources disagree, field is null until human resolves)
  conflicts: ModelConflict[]
}

const WHO_SHOULD_BUY_MAP: Record<string, { buy: string[]; avoid: string[] }> = {
  satya: {
    buy: [
      'Daily city riders and students looking for an easy step-through frame.',
      'Riders wanting dual disc brakes, LED lighting, and anti-theft key ignition.',
      'Commuters covering up to 35–55 km per charge on pedal assist.',
    ],
    avoid: [
      'Riders needing single-charge range above 80 km without recharging.',
      'Heavy-load commercial cargo haulers needing front and rear steel racks.',
    ],
  },
  panther: {
    buy: [
      'Daily office and college commuters seeking an all-black step-through e-bike.',
      'City riders wanting double 8-magnet PAS response and quick 2–3 hour charging.',
      'Riders looking for an affordable CMVR-compliant cycle under ₹20,000.',
    ],
    avoid: [
      'Off-road downhill trail riders requiring telescopic front suspension.',
      'Long-distance touring riders needing over 60 km on a single charge.',
    ],
  },
  'fold-x': {
    buy: [
      'Travellers and apartment dwellers who need a compact foldable frame for storage or car boots.',
      'Riders tackling mixed city tarmac, speed bumps, and rough roads on fat tyres.',
      'Commuters seeking up to 80 km PAS range with the 14.5Ah battery option.',
    ],
    avoid: [
      'Riders wanting a classic full-size 28-inch upright roadster geometry.',
      'Buyers needing an integrated heavy-duty rear passenger/cargo rack.',
    ],
  },
  cargo: {
    buy: [
      'Small business owners, shopkeepers, and delivery riders carrying up to 150 kg total load.',
      'Family utility riders needing both a front steel basket and rear carrier with backrest.',
      'Daily utility commuters wanting up to 80 km PAS range on the 16Ah battery option.',
    ],
    avoid: [
      'Riders looking for a compact foldable frame for car trunk transport.',
      'Trail/MTB riders wanting lightweight off-road agility.',
    ],
  },
  ziva: {
    buy: [
      'Riders wanting a sporty step-through frame with a bold frame-mounted battery look.',
      'Daily commuters and fitness riders needing wide MTB tyres and up to 80 km PAS range.',
      'Riders seeking easy mount/dismount comfort paired with sturdy steel build.',
    ],
    avoid: [
      'Riders who need a folding frame for compact indoor or car storage.',
      'Delivery riders needing heavy front and rear cargo racks.',
    ],
  },
  m1: {
    buy: [
      'MTB-style riders who want manual gear shifting (rear derailleur) alongside 250W electric assist.',
      'Commuters and fitness riders who appreciate a digital handlebar display.',
      'Daily riders covering up to 55 km PAS on a reliable 36V 10.4Ah battery.',
    ],
    avoid: [
      'Riders preferring a low step-through frame geometry.',
      'Touring riders requiring 80–110 km single-charge range.',
    ],
  },
  booty: {
    buy: [
      'Urban commuters wanting a compact foldable e-bike with a long cushioned seat and backrest.',
      'Long-range city riders needing up to 110 km PAS range (20Ah battery variant).',
      'Riders storing their e-bike in compact spaces using the folding frame and stem.',
    ],
    avoid: [
      'Riders wanting traditional 26T/28T full-frame roadster styling.',
      'Off-road trail riders needing 27.5-inch knobby mountain tyres.',
    ],
  },
  'conversion-kit': {
    buy: [
      'Existing bicycle owners looking to electrify their current cycle with a 250W BLDC hub motor.',
      'DIY enthusiasts and local cycle mechanics installing a complete 36V Li-ion kit.',
      'Riders with mechanical dual disc brakes compatible with the e-brake cut-off levers.',
    ],
    avoid: [
      'Buyers looking for a complete factory-assembled electric bicycle.',
      'Cycles without compatible disc brake or rear hub dropout mounting.',
    ],
  },
}

function catalogEntryToModel(
  entry: CatalogProductEntry,
  overrides: Partial<EparvModel> = {},
): EparvModel {
  const fit = WHO_SHOULD_BUY_MAP[entry.id] ?? {
    buy: ['Daily riders seeking reliable 250W BLDC electric mobility.'],
    avoid: [],
  }
  const isKit = entry.id === 'conversion-kit'

  return {
    id: entry.id,
    slug: entry.slug,
    cleanSlug: entry.slug,
    legacySlugAliases: isKit ? ['conversion-kit'] : [`${entry.slug}-electric-bike`],
    name: entry.name,
    positioning: entry.positioning,
    category: entry.displayCategory,
    neutralCategoryLabel: entry.displayCategory,
    tagline: entry.tagline,
    shortDescription: entry.shortDescription,
    whoShouldBuy: fit.buy,
    whoShouldNotBuy: fit.avoid,
    priceMrp: entry.priceMrp,
    priceSelling: entry.price,
    motorPowerW: entry.motorPowerW,
    motorTorqueNm: null,
    motorType: `${entry.motorPower} Hub Motor`,
    batteryVoltageV: entry.batteryVoltageV,
    batteryCapacityAh: entry.batteryCapacityAh,
    batteryCapacityWh: entry.batteryCapacityWh,
    chargeTimeHours: entry.chargingTimeHours,
    controller: isKit ? 'DC 36V, 17A Controller (6 months warranty)' : '36V Intelligent Controller',
    rangePasKm: entry.claimedRangeKm,
    rangeThrottleKm: entry.rangeThrottleKm,
    rangeTestNote: isKit
      ? 'Range and top speed depend on donor bicycle weight, tyre setup, and battery capacity selected (6.6Ah / 7.8Ah).'
      : 'Tested on paved roads with a standard 70 kg rider; real-world range varies with terrain, rider weight, and battery variant.',
    topSpeedKmh: entry.topSpeedKmh,
    brakes: entry.brakes,
    fork: entry.fork,
    frameMaterial: entry.frameMaterial,
    wheelSizeInches: entry.wheelSizeInches,
    tyres: entry.tyres ?? 'Compatible with standard cycle tyres',
    weightKg: entry.weightKg,
    payloadKg: entry.payloadKg,
    colour: entry.colour,
    warrantyFrameMonths: entry.warrantyFrameMonths,
    warrantyMotorMonths: entry.warrantyMotorMonths,
    warrantyBatteryMonths: entry.warrantyBatteryMonths,
    warrantyGeneralMonths: entry.warrantyMonths,
    image: entry.fallbackImage,
    badge: entry.badge,
    badgeColor: entry.badgeColor,
    highlights: entry.highlights,
    conflicts: [],
    ...overrides,
  }
}

export const EPARV_MODELS: Record<string, EparvModel> = {
  panther: catalogEntryToModel(CATALOG_BY_ID.panther, {
    legacySlugAliases: ['eparv-panther-electric-bike', 'panther'],
    motorTorqueNm: 35,
    controller: '36V Intelligent Sine Wave Controller',
  }),

  visalka: {
    id: 'visalka',
    slug: 'eparv-visalka',
    cleanSlug: 'eparv-visalka',
    legacySlugAliases: [
      'eparv-visakka',
      'eparv-visakka-electric-bike',
      'eparv-visalka-electric-bike',
      'visalka',
      'visakka',
    ],
    name: 'Eparv Visalka',
    positioning: 'trail-mtb',
    category: 'Off-Road / Trail MTB',
    neutralCategoryLabel: 'All-Terrain Suspension Electric Cycle',
    tagline: 'Built to dominate broken roads, potholes, and steep flyovers with front suspension',
    shortDescription:
      'The Eparv Visalka is an all-terrain electric MTB featuring front suspension, 250W high-torque hub motor, double-wall 27.5 alloy rims, and responsive dual disc brakes.',
    whoShouldBuy: [
      'Riders facing rough city tarmac, potholes, unpaved roads, and speed bumps.',
      'Fitness riders seeking weekend trail adventures and gravel paths.',
      'Commuters who navigate steep overpasses, flyovers, and elevated gradients.',
      'Riders desiring extra wrist and shoulder comfort via telescopic suspension.',
    ],
    whoShouldNotBuy: [
      'Riders seeking a featherweight sub-20 kg cycle for carrying upstairs.',
      'Delivery personnel requiring an integrated heavy steel pannier rack.',
    ],
    priceMrp: 26000,
    priceSelling: 24999,
    motorPowerW: 250,
    motorTorqueNm: 42,
    motorType: '250W High-Torque BLDC Hub Motor',
    batteryVoltageV: 36,
    batteryCapacityAh: 10.4,
    batteryCapacityWh: 374.4, // 36V * 10.4Ah
    chargeTimeHours: 4,
    controller: '36V Weather-Sealed Intelligent Controller',
    rangePasKm: 60,
    rangeThrottleKm: 40,
    rangeTestNote: 'Tested on mixed pavement and packed dirt road with 72 kg rider at 22 km/h in PAS level 2.',
    topSpeedKmh: 25,
    brakes: 'Dual Ventilated Disc Brakes with Automatic Motor Disconnect',
    fork: 'Front Telescopic Suspension Fork with 80mm Travel',
    frameMaterial: 'High-Tensile Reinforced Hardtail MTB Frame (27.5T)',
    wheelSizeInches: '27.5" Double-Wall Aluminum Alloy Rims',
    tyres: '27.5 x 2.35" All-Terrain Knobby Tyres',
    weightKg: 24,
    payloadKg: 120,
    colour: 'Deep Crimson & Stealth Grey',
    warrantyFrameMonths: 60,
    warrantyMotorMonths: 24,
    warrantyBatteryMonths: 12,
    warrantyGeneralMonths: null,
    image: '/cycles/visakka.png',
    badge: 'Best Seller Trail',
    badgeColor: 'bg-primary text-white',
    highlights: ['Front Suspension Fork', 'Dual Disc Brakes', 'Key Ignition & Lock'],
    conflicts: [],
  },

  lahari: {
    id: 'lahari',
    slug: 'eparv-lahari',
    cleanSlug: 'eparv-lahari',
    legacySlugAliases: ['eparv-lahari-electric-bike'],
    name: 'Eparv Lahari',
    positioning: 'cruiser',
    category: 'Long-Range Cruiser',
    neutralCategoryLabel: 'Extended Range Touring Electric Cycle',
    tagline: 'Unstoppable 110 km ultra long-distance touring with high-capacity battery',
    shortDescription:
      'The Eparv Lahari is designed for extended commutes and touring, equipped with an extended-capacity 36V battery pack delivering up to 110 km range in pedal assist.',
    whoShouldBuy: [
      'Long-distance commuters travelling 30–50+ km daily without daily recharging.',
      'Delivery gig riders looking for maximum uptime across lunch and dinner shifts.',
      'Inter-city and suburban transit riders connecting satellite towns.',
      'Touring cyclists seeking relaxed ergonomics and cushioned saddle geometry.',
    ],
    whoShouldNotBuy: [
      'Casual campus riders with commutes under 3 km.',
      'Riders wanting sub-₹20,000 price point.',
    ],
    priceMrp: 27999,
    priceSelling: 21999,
    motorPowerW: 250,
    motorTorqueNm: 40,
    motorType: '250W High-Efficiency Brushless Motor',
    batteryVoltageV: 36,
    batteryCapacityAh: 10.4,
    batteryCapacityWh: 374.4,
    chargeTimeHours: 4,
    controller: '36V Efficiency-Tuned Controller',
    rangePasKm: 110,
    rangeThrottleKm: 65,
    rangeTestNote: 'Tested in economy pedal-assist mode (level 1) on flat tarmac with 68 kg rider and continuous pedal cadence.',
    topSpeedKmh: 25,
    brakes: 'Dual Disc Brakes with Motor Disconnect',
    fork: 'Comfort Damped Front Suspension Fork',
    frameMaterial: 'Touring Geometry Ergonomic Steel Frame',
    wheelSizeInches: '27.5" Touring Rims',
    tyres: '27.5 x 2.10" Low-Drag Touring Tyres',
    weightKg: 25,
    payloadKg: 125,
    colour: 'Metallic Gunmetal Silver',
    warrantyFrameMonths: 60,
    warrantyMotorMonths: 24,
    warrantyBatteryMonths: 12,
    warrantyGeneralMonths: null,
    image: '/cycles/lahari.png',
    badge: 'Longest 110 KM Range',
    badgeColor: 'bg-emerald-500 text-white',
    highlights: ['110 km PAS Range', 'Comfort Touring Saddle', 'Front Suspension'],
    conflicts: [
      {
        field: 'category',
        sourceA: { source: 'homepage/hub', value: 'Long-Range Cruiser' },
        sourceB: { source: 'page fallback', value: 'cargo' },
        note: 'Fallback data labelled Lahari as cargo while homepage and branding position it as long-range touring cruiser.',
      },
    ],
  },

  savitri: {
    id: 'savitri',
    slug: 'eparv-savitri',
    cleanSlug: 'eparv-savitri',
    legacySlugAliases: ['eparv-savitri-electric-bike'],
    name: 'Eparv Savitri',
    positioning: 'roadster',
    category: 'Comfort Roadster',
    neutralCategoryLabel: 'Classic Utility Roadster Electric Cycle',
    tagline: 'The classic Indian commuter, electrified with 110 km range and heavy-duty carrier',
    shortDescription:
      'The Eparv Savitri electrifies the quintessential Indian roadster with a 250W BLDC hub motor, heavy-duty rear steel carrier, upright posture, and full wrap mudguards.',
    whoShouldBuy: [
      'Senior citizens and family riders who require an upright, strain-free back posture.',
      'Small business owners, shopkeepers, and delivery workers carrying parcels on the rear rack.',
      'Riders who prioritize reliability, full steel mudguards, and classic Indian roadster comfort.',
    ],
    whoShouldNotBuy: [
      'Riders wanting aggressive athletic geometry for fast trail riding.',
      'Riders needing quick-release foldability for car trunk transport.',
    ],
    priceMrp: 21500,
    priceSelling: 18999,
    motorPowerW: 250,
    motorTorqueNm: 38,
    motorType: '250W BLDC Hub Motor',
    batteryVoltageV: 36,
    batteryCapacityAh: 10.4,
    batteryCapacityWh: 374.4,
    chargeTimeHours: 3,
    controller: '36V Utility Sine Wave Controller',
    rangePasKm: 110,
    rangeThrottleKm: 60,
    rangeTestNote: 'Tested in pedal assist level 1 with 70 kg rider + 15 kg rear rack ballast over flat paved terrain.',
    topSpeedKmh: 25,
    brakes: 'High-Friction Caliper / Dual Braking with Motor Cut-off',
    fork: 'Rigid Heavy-Duty Traditional Roadster Fork',
    frameMaterial: '22" Traditional Reinforced Tubular Steel Frame',
    wheelSizeInches: '28" Traditional Roadster Rims',
    tyres: '28 x 1.50" Classic Commuter Tyres',
    weightKg: 26,
    payloadKg: 140, // high utility carrier payload
    colour: 'Gloss Classic Black with Chrome Decals',
    warrantyFrameMonths: 60,
    warrantyMotorMonths: 24,
    warrantyBatteryMonths: 12,
    warrantyGeneralMonths: null,
    image: '/cycles/savitri.png',
    badge: 'Upright Comfort',
    badgeColor: 'bg-sky-500 text-white',
    highlights: ['Heavy Carrier Included', 'Full Mudguards', 'Relaxed Upright Ride'],
    conflicts: [],
  },

  satya: catalogEntryToModel(CATALOG_BY_ID.satya, {
    legacySlugAliases: ['eparv-satya-electric-bike', 'satya'],
    motorTorqueNm: 36,
    controller: '36V Controller with Key Lock',
  }),

  'fold-x': catalogEntryToModel(CATALOG_BY_ID['fold-x']),
  cargo: catalogEntryToModel(CATALOG_BY_ID.cargo),
  ziva: catalogEntryToModel(CATALOG_BY_ID.ziva),
  m1: catalogEntryToModel(CATALOG_BY_ID.m1),
  booty: catalogEntryToModel(CATALOG_BY_ID.booty),
}

export const CONVERSION_KIT_MODEL: EparvModel = catalogEntryToModel(CATALOG_BY_ID['conversion-kit'])

// Backward-compatibility alias
;(EPARV_MODELS as Record<string, EparvModel>).visakka = EPARV_MODELS.visalka

// Core 5 flagship cycle models (used by dealership & city comparison pages)
export const MODEL_LIST: EparvModel[] = [
  EPARV_MODELS.panther,
  EPARV_MODELS.visalka,
  EPARV_MODELS.lahari,
  EPARV_MODELS.savitri,
  EPARV_MODELS.satya,
]

// Complete catalog including new cycle models and conversion kit
export const ALL_MODEL_LIST: EparvModel[] = [
  ...Object.values(EPARV_MODELS).filter(
    (m, idx, arr) => arr.findIndex((x) => x.id === m.id) === idx,
  ),
  CONVERSION_KIT_MODEL,
]

export function getModelBySlug(slug: string): EparvModel | undefined {
  const clean = slug.replace(/-electric-bike$/, '').toLowerCase()
  return (
    ALL_MODEL_LIST.find((m) => m.slug === clean || m.cleanSlug === clean || m.id === clean) ||
    ALL_MODEL_LIST.find((m) => m.legacySlugAliases.includes(slug.toLowerCase()))
  )
}
