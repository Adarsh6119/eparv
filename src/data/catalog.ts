import rawCatalogProducts from './catalog-products.json'

export interface CatalogImageItem {
  file: string
  alt: string
}

export interface CatalogSpecRow {
  label: string
  value: string
}

export type CmsProductCategory = 'city-commuter' | 'foldable' | 'off-road' | 'cargo' | 'kids'

export interface CatalogProductEntry {
  id: string
  slug: string
  name: string
  category: CmsProductCategory
  displayCategory: string
  positioning:
    | 'commuter'
    | 'trail-mtb'
    | 'cruiser'
    | 'roadster'
    | 'foldable'
    | 'cargo'
    | 'conversion-kit'
    | 'TBD'
  badge: string
  badgeColor: string
  tagline: string
  shortDescription: string
  fullDescription: string
  availability: 'in-stock' | 'pre-order' | 'out-of-stock' | 'discontinued'
  price: number
  priceMrp: number | null
  isFeatured: boolean
  batteryCapacity: string
  batteryVoltageV: number
  batteryCapacityAh: number | null
  batteryCapacityWh: number | null
  motorPower: string
  motorPowerW: number
  claimedRangeKm: number | null
  rangeThrottleKm: number | null
  chargingTimeHours: number | null
  topSpeedKmh: number | null
  weightKg: number | null
  payloadKg: number | null
  warrantyMonths: number | null
  warrantyFrameMonths: number | null
  warrantyMotorMonths: number | null
  warrantyBatteryMonths: number | null
  colour: string | null
  frameMaterial: string
  fork: string | null
  tyres: string | null
  wheelSizeInches: string
  brakes: string
  highlights: string[]
  additionalSpecifications: CatalogSpecRow[]
  metaTitle: string
  metaDescription: string
  imagesDir: string
  fallbackImage: string
  images: CatalogImageItem[]
}

export const CATALOG_PRODUCTS = rawCatalogProducts as CatalogProductEntry[]

export const CATALOG_BY_ID: Record<string, CatalogProductEntry> = Object.fromEntries(
  CATALOG_PRODUCTS.map((item) => [item.id, item]),
)

export function findCatalogProduct(slugOrId?: string | null, name?: string | null): CatalogProductEntry | undefined {
  const s = (slugOrId || '').trim().toLowerCase()
  const n = (name || '').trim().toLowerCase()

  return CATALOG_PRODUCTS.find(
    (entry) =>
      (s && (entry.slug.toLowerCase() === s || entry.id.toLowerCase() === s || s.includes(entry.id))) ||
      (n && (entry.name.toLowerCase() === n || n.includes(entry.id.replace('-', ' ')))),
  )
}
