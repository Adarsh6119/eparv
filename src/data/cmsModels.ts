import configPromise from '@payload-config'
import { getPayload, type Payload } from 'payload'

import type { Product } from '@/payload-types'
import { EPARV_MODELS, MODEL_LIST, type EparvModel } from './models'

const isSpecSheetPath = (value: string): boolean => /spec[-_]?sheet/i.test(value)

function findFallbackModel(doc: Partial<Product>): EparvModel | undefined {
  const slug = (doc.slug || '').toLowerCase()
  const name = (doc.name || '').toLowerCase()

  return (
    MODEL_LIST.find(
      (m) =>
        m.slug.toLowerCase() === slug ||
        m.cleanSlug.toLowerCase() === slug ||
        m.id.toLowerCase() === slug ||
        m.legacySlugAliases.includes(slug) ||
        name.includes(m.id.toLowerCase()),
    ) ||
    (slug.includes('visak') || slug.includes('visal') || name.includes('visak') || name.includes('visal')
      ? EPARV_MODELS.visalka
      : undefined)
  )
}

function resolveCmsImage(doc: Partial<Product>, fallback?: EparvModel): string {
  const featured =
    doc.featuredImage && typeof doc.featuredImage === 'object' && 'url' in doc.featuredImage
      ? doc.featuredImage.url
      : null

  if (typeof featured === 'string' && featured && !isSpecSheetPath(featured)) {
    return featured
  }

  if (Array.isArray(doc.gallery)) {
    for (const item of doc.gallery) {
      const img =
        item?.image && typeof item.image === 'object' && 'url' in item.image
          ? item.image.url
          : null
      if (typeof img === 'string' && img && !isSpecSheetPath(img)) {
        return img
      }
    }
  }

  const imageUrl = (doc as { imageUrl?: string | null }).imageUrl
  if (typeof imageUrl === 'string' && imageUrl && !isSpecSheetPath(imageUrl)) {
    return imageUrl
  }

  return fallback?.image || '/cycles/panther.png'
}

function resolvePricing(
  doc: Partial<Product>,
  fallback?: EparvModel,
): { priceSelling: number | null; priceMrp: number | null } {
  const cmsPrice = typeof doc.price === 'number' && doc.price > 0 ? doc.price : null
  const cmsPromo =
    typeof doc.promotionalPrice === 'number' && doc.promotionalPrice > 0
      ? doc.promotionalPrice
      : null

  if (cmsPrice !== null && cmsPromo !== null && cmsPromo < cmsPrice) {
    return { priceSelling: cmsPromo, priceMrp: cmsPrice }
  }

  if (cmsPromo !== null && cmsPrice === null) {
    return {
      priceSelling: cmsPromo,
      priceMrp: fallback?.priceMrp && fallback.priceMrp > cmsPromo ? fallback.priceMrp : null,
    }
  }

  if (cmsPrice !== null) {
    // Keep static MRP only when CMS price matches the static selling price and MRP is higher,
    // or if static MRP is already higher than the CMS selling price.
    const keepStaticMrp =
      fallback?.priceMrp &&
      fallback.priceMrp > cmsPrice &&
      fallback.priceSelling === cmsPrice
        ? fallback.priceMrp
        : null
    return { priceSelling: cmsPrice, priceMrp: keepStaticMrp }
  }

  return {
    priceSelling: fallback?.priceSelling ?? null,
    priceMrp: fallback?.priceMrp ?? null,
  }
}

const CATEGORY_LABELS: Record<string, string> = {
  'city-commuter': 'City Commuter',
  'off-road': 'Off-Road / Trail MTB',
  foldable: 'Foldable Electric Cycle',
  cargo: 'Cargo / Utility Electric Cycle',
  kids: 'Kids Electric Cycle',
}

export function mergeCmsProductWithModel(doc: Partial<Product>): EparvModel {
  const fallback = findFallbackModel(doc)
  const { priceSelling, priceMrp } = resolvePricing(doc, fallback)

  const cmsSlug = (doc.slug || fallback?.cleanSlug || 'eparv-cycle').trim()
  const cleanSlug = fallback?.cleanSlug || cmsSlug.replace(/-electric-bike$/, '')
  const cmsName = doc.name?.trim() || fallback?.name || 'Eparv Electric Cycle'
  const rangePasKm =
    typeof doc.claimedRangeKm === 'number' && doc.claimedRangeKm > 0
      ? doc.claimedRangeKm
      : (fallback?.rangePasKm ?? 55)
  const chargeTimeHours =
    typeof doc.chargingTimeHours === 'number' && doc.chargingTimeHours > 0
      ? doc.chargingTimeHours
      : (fallback?.chargeTimeHours ?? null)
  const topSpeedKmh =
    typeof doc.topSpeedKmh === 'number' && doc.topSpeedKmh > 0
      ? doc.topSpeedKmh
      : (fallback?.topSpeedKmh ?? 25)
  const weightKg =
    typeof doc.weightKg === 'number' && doc.weightKg > 0
      ? doc.weightKg
      : (fallback?.weightKg ?? null)

  const category =
    fallback?.category || (doc.category ? CATEGORY_LABELS[doc.category] : undefined) || 'Electric Cycle'

  const legacyAliases = Array.from(
    new Set([
      ...(fallback?.legacySlugAliases ?? []),
      ...(cmsSlug !== cleanSlug ? [cmsSlug] : []),
    ]),
  )

  return {
    id: fallback?.id || cmsSlug,
    slug: cleanSlug,
    cleanSlug,
    legacySlugAliases: legacyAliases,
    name: cmsName,
    positioning: fallback?.positioning ?? 'commuter',
    category,
    neutralCategoryLabel: fallback?.neutralCategoryLabel ?? category,
    tagline: doc.tagline?.trim() || fallback?.tagline || 'Electric cycle engineered for Indian roads',
    shortDescription:
      doc.shortDescription?.trim() ||
      fallback?.shortDescription ||
      '250W BLDC electric bicycle with detachable lithium-ion battery.',
    whoShouldBuy: fallback?.whoShouldBuy ?? [
      'Daily commuters seeking low running cost and zero RTO paperwork.',
    ],
    whoShouldNotBuy: fallback?.whoShouldNotBuy ?? [],
    priceMrp,
    priceSelling,
    motorPowerW: fallback?.motorPowerW ?? 250,
    motorTorqueNm: fallback?.motorTorqueNm ?? null,
    motorType: doc.motorPower?.trim() || fallback?.motorType || '250W BLDC Hub Motor',
    batteryVoltageV: fallback?.batteryVoltageV ?? 36,
    batteryCapacityAh: fallback?.batteryCapacityAh ?? null,
    batteryCapacityWh: fallback?.batteryCapacityWh ?? null,
    chargeTimeHours,
    controller: fallback?.controller ?? null,
    rangePasKm,
    rangeThrottleKm: fallback?.rangeThrottleKm ?? null,
    rangeTestNote:
      fallback?.rangeTestNote ??
      'Range depends on pedal-assist level, rider weight, road surface, and tyre pressure.',
    topSpeedKmh,
    brakes: fallback?.brakes ?? 'Dual Disc Brakes with Motor Cut-off',
    fork: fallback?.fork ?? null,
    frameMaterial: fallback?.frameMaterial ?? 'Reinforced High-Tensile Steel Frame',
    wheelSizeInches: fallback?.wheelSizeInches ?? '26" / 27.5" Alloy Rims',
    tyres: fallback?.tyres ?? 'All-Weather Commuter Tyres',
    weightKg,
    payloadKg: fallback?.payloadKg ?? 110,
    colour: fallback?.colour ?? null,
    warrantyFrameMonths: fallback?.warrantyFrameMonths ?? 60,
    warrantyMotorMonths:
      typeof doc.warrantyMonths === 'number' && doc.warrantyMonths > 0
        ? doc.warrantyMonths
        : (fallback?.warrantyMotorMonths ?? 24),
    warrantyBatteryMonths: fallback?.warrantyBatteryMonths ?? 12,
    warrantyGeneralMonths:
      typeof doc.warrantyMonths === 'number' && doc.warrantyMonths > 0
        ? doc.warrantyMonths
        : (fallback?.warrantyGeneralMonths ?? null),
    image: resolveCmsImage(doc, fallback),
    badge: fallback?.badge ?? (doc.isFeatured ? 'Featured Model' : 'Eparv Official'),
    badgeColor: fallback?.badgeColor ?? 'bg-primary text-white',
    highlights: fallback?.highlights ?? [
      doc.motorPower?.trim() || '250W BLDC Hub Motor',
      doc.batteryCapacity?.trim() || 'Detachable Lithium Battery',
      `${rangePasKm} km PAS Range`,
    ],
    conflicts: fallback?.conflicts ?? [],
  }
}

export async function fetchPublishedCmsProducts(existingPayload?: Payload): Promise<Product[]> {
  try {
    const payload = existingPayload ?? (await getPayload({ config: configPromise }))
    const result = await payload.find({
      collection: 'products',
      depth: 2,
      limit: 50,
      overrideAccess: false,
      draft: false,
      pagination: false,
      where: {
        _status: { equals: 'published' },
      },
      sort: 'createdAt',
    })

    return (result.docs ?? []).filter(
      (doc): doc is Product =>
        Boolean(doc?.slug) && doc.slug !== 'smoke-test-cycle' && doc.isDemoData !== true,
    )
  } catch {
    return []
  }
}

export async function getLiveModels(existingPayload?: Payload): Promise<EparvModel[]> {
  const docs = await fetchPublishedCmsProducts(existingPayload)
  if (docs.length === 0) {
    return MODEL_LIST
  }

  const merged = docs.map((doc) => mergeCmsProductWithModel(doc))

  // Preserve canonical lineup order first when matched, followed by any new CMS models
  const order = ['visalka', 'panther', 'lahari', 'savitri', 'satya']
  return merged.sort((a, b) => {
    const idxA = order.indexOf(a.id)
    const idxB = order.indexOf(b.id)
    if (idxA !== -1 && idxB !== -1) return idxA - idxB
    if (idxA !== -1) return -1
    if (idxB !== -1) return 1
    return a.name.localeCompare(b.name)
  })
}

export async function getLiveModelBySlug(
  slug: string,
  existingPayload?: Payload,
): Promise<{ model: EparvModel; cmsDoc?: Product; hasCmsCatalog: boolean } | null> {
  const clean = slug.replace(/-electric-bike$/, '').toLowerCase()
  const docs = await fetchPublishedCmsProducts(existingPayload)

  if (docs.length > 0) {
    const matchedDoc = docs.find((doc) => {
      const merged = mergeCmsProductWithModel(doc)
      return (
        doc.slug.toLowerCase() === slug.toLowerCase() ||
        doc.slug.toLowerCase() === clean ||
        merged.cleanSlug.toLowerCase() === clean ||
        merged.id.toLowerCase() === clean ||
        merged.legacySlugAliases.includes(slug.toLowerCase()) ||
        merged.legacySlugAliases.includes(clean)
      )
    })

    if (matchedDoc) {
      return {
        model: mergeCmsProductWithModel(matchedDoc),
        cmsDoc: matchedDoc,
        hasCmsCatalog: true,
      }
    }

    return null
  }

  const fallback =
    MODEL_LIST.find((m) => m.slug === clean || m.cleanSlug === clean || m.id === clean) ||
    MODEL_LIST.find((m) => m.legacySlugAliases.includes(slug.toLowerCase()))

  return fallback ? { model: fallback, hasCmsCatalog: false } : null
}
