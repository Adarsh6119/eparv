import fs from 'node:fs'
import path from 'node:path'
import type { Payload } from 'payload'

import type { Media, Product } from '@/payload-types'

const SAVITRI_SPECS: Array<{ label: string; value: string }> = [
  { label: 'Frame', value: '22" Heavy Duty Hi-Tensile Steel Frame (60 months warranty)' },
  { label: 'Paint', value: 'Metallic Paint' },
  { label: 'Stickers', value: 'UV 3D Stickers' },
  { label: 'Fork', value: '22" PH/Type Fork' },
  { label: 'Bottom Bracket', value: 'Set of 8 (BB Axle)' },
  { label: 'Crank Set', value: '44T Without Guard Cottered BCP' },
  { label: 'Freewheel', value: 'Noiseless Imported 18T' },
  { label: 'Rims', value: '36*36 Hole Steel BCP 28*11/2' },
  { label: 'Pedal', value: 'Pedal PVC (ISI Reflectors)' },
  { label: 'Tires & Tube', value: '28*11/2 Ralson/Speedways Nylon' },
  { label: 'Handle Bar', value: 'Brut Black ED Coated 640/660mm' },
  { label: 'Handle Grip', value: 'Leather Finish Handlegrip' },
  { label: 'Saddle', value: 'Black Comfo PU Finish' },
  { label: 'Seat Clamp', value: 'Bolt Type' },
  { label: 'Seat Pillar', value: '6" 25.40mm Zinc' },
  { label: 'Hub', value: 'Hub PH/T 36*36 BCP 7" Axle Black' },
  { label: 'Brakes', value: 'V-Brake with E-Brake Auto Cut' },
  { label: 'Mudguard', value: 'Steel Mudguard' },
  { label: 'Stand', value: 'Double Stand' },
  { label: 'Carrier', value: 'Heavy Duty in Steel Chrome' },
  { label: 'Cable Routing', value: 'Fully Inner Cables' },
  { label: 'Controller', value: 'DC 36 Volt with 17A (6 months warranty)' },
  { label: 'Pedal Assistance', value: 'Double 8 Magnet Sensor' },
  { label: 'Battery', value: '36V / 6.6Ah / 10.4Ah / 14.5Ah Li-Ion NMC (12 months warranty)' },
  { label: 'Throttle', value: 'Full Grip with LED Indicator & Key Ignition' },
  { label: 'Light', value: 'LED Light' },
  { label: 'Horn', value: 'Distructive Horn' },
  { label: 'Charger', value: '42V 2A (6 months warranty)' },
  { label: 'Range (Throttle - 6.6Ah)', value: '28–30 km' },
  { label: 'Range (Throttle - 10.4Ah)', value: '50–60 km' },
  { label: 'Range (Throttle - 14.5Ah)', value: '95–100 km' },
  { label: 'Range (PAS - 6.6Ah)', value: '35 km' },
  { label: 'Range (PAS - 10.4Ah)', value: '70 km' },
  { label: 'Range (PAS - 14.5Ah)', value: '110 km' },
  { label: 'Load Capacity', value: '150 kg' },
  { label: 'Key Ignition', value: 'Anti-theft Feature in Battery and Bicycle' },
  { label: 'Cruise Control', value: 'Available on 7 sec stability' },
  { label: 'Hilong Casing', value: 'QR High Quality Imported' },
  { label: 'Battery Life', value: 'Up to 30,000–75,000 km (1,000 cycles)' },
  { label: 'Colors', value: 'Crafted Grey / Metallic Grey / Scary Night Black / Air Blue' },
]

function resolveDiskImagePath(fileName: string): string | null {
  const candidates = [
    path.resolve(process.cwd(), 'savitri-images', fileName),
    path.resolve(process.cwd(), 'public', 'savitri-images', fileName),
    path.resolve(process.cwd(), 'public', 'cycles', 'savitri.png'),
  ]
  for (const p of candidates) {
    if (fs.existsSync(p)) return p
  }
  return null
}

async function ensureSavitriMedia(
  payload: Payload,
  fileName: string,
  alt: string,
): Promise<number | null> {
  const existing = await payload.find({
    collection: 'media',
    limit: 1,
    overrideAccess: true,
    where: {
      filename: { equals: fileName },
    },
  })

  const doc = existing.docs?.[0] as Media | undefined
  if (doc?.id) {
    return doc.id
  }

  const diskPath = resolveDiskImagePath(fileName)
  if (!diskPath) {
    return null
  }

  try {
    const fileBuffer = fs.readFileSync(diskPath)
    const created = await payload.create({
      collection: 'media',
      overrideAccess: true,
      file: {
        data: fileBuffer,
        mimetype: 'image/png',
        name: fileName,
        size: fileBuffer.length,
      },
      data: {
        alt,
      },
    })
    return created.id
  } catch {
    return null
  }
}

export interface RestoreSavitriResult {
  restored: boolean
  repaired: boolean
  productId: number | string
  slug: string
  price: number
}

export async function restoreSavitriProduct(payload: Payload): Promise<RestoreSavitriResult> {
  const existingResult = await payload.find({
    collection: 'products',
    draft: true,
    depth: 1,
    limit: 1,
    overrideAccess: true,
    where: {
      slug: { equals: 'eparv-savitri' },
    },
  })

  const sideProfileId = await ensureSavitriMedia(
    payload,
    '01-savitri-side-profile.png',
    'Eparv Savitri electric cycle - full side profile showing classic black roadster frame with carrier and mudguard',
  )

  const existing = existingResult.docs?.[0] as Product | undefined

  if (existing) {
    const currentImageFilename =
      existing.featuredImage && typeof existing.featuredImage === 'object'
        ? existing.featuredImage.filename || existing.featuredImage.url || ''
        : ''
    const needsImageFix =
      (!existing.featuredImage || /spec[-_]?sheet/i.test(currentImageFilename)) &&
      sideProfileId !== null
    const needsPriceFix = typeof existing.price !== 'number' || existing.price <= 0

    if (needsImageFix || needsPriceFix || existing._status !== 'published') {
      const updated = await payload.update({
        collection: 'products',
        id: existing.id,
        overrideAccess: true,
        data: {
          ...(needsImageFix && sideProfileId ? { featuredImage: sideProfileId } : {}),
          ...(needsPriceFix ? { price: 18999 } : {}),
          _status: 'published',
        },
      })
      return {
        restored: false,
        repaired: true,
        productId: updated.id,
        slug: updated.slug,
        price: updated.price,
      }
    }

    return {
      restored: false,
      repaired: false,
      productId: existing.id,
      slug: existing.slug,
      price: existing.price,
    }
  }

  const brandingId = await ensureSavitriMedia(
    payload,
    '03-savitri-branding-closeup.png',
    'Eparv Savitri electric cycle - close-up of frame branding and battery pack',
  )
  const handlebarId = await ensureSavitriMedia(
    payload,
    '04-savitri-handlebar-closeup.png',
    'Eparv Savitri electric cycle - handlebar close-up showing LED light and controls',
  )

  const gallery = [
    ...(brandingId
      ? [
          {
            image: brandingId,
            altText: 'Eparv Savitri electric cycle - close-up of frame branding and battery pack',
          },
        ]
      : []),
    ...(handlebarId
      ? [
          {
            image: handlebarId,
            altText: 'Eparv Savitri electric cycle - handlebar close-up showing LED light and controls',
          },
        ]
      : []),
  ]

  const created = await payload.create({
    collection: 'products',
    overrideAccess: true,
    data: {
      name: 'Eparv Savitri',
      slug: 'eparv-savitri',
      category: 'city-commuter',
      tagline: 'The classic commuter, electrified',
      shortDescription:
        'The Eparv Savitri is a classic roadster-style electric cycle with a 22" heavy-duty steel frame, 250W BLDC motor, three battery options (6.6/10.4/14.5Ah) with up to 110 km PAS range, V-brakes, carrier, mudguard, and double stand.',
      ...(sideProfileId ? { featuredImage: sideProfileId } : {}),
      ...(gallery.length > 0 ? { gallery } : {}),
      price: 18999,
      availability: 'in-stock',
      isFeatured: true,
      isDemoData: false,
      batteryCapacity: '36V 6.6Ah / 10.4Ah / 14.5Ah Li-Ion NMC',
      motorPower: '250W 36V BLDC Hub High Power',
      claimedRangeKm: 110,
      chargingTimeHours: 3,
      topSpeedKmh: 25,
      warrantyMonths: 24,
      additionalSpecifications: SAVITRI_SPECS,
      meta: {
        title: 'Eparv Savitri Electric Cycle - Classic Roadster E-Bike | Up to 110 km Range',
        description:
          'Buy the Eparv Savitri electric cycle — a classic roadster e-bike with 250W BLDC motor, 22" heavy-duty steel frame, three battery options (6.6/10.4/14.5Ah), up to 110 km range, V-brakes, steel carrier and mudguard.',
      },
      _status: 'published',
    },
  })

  return {
    restored: true,
    repaired: false,
    productId: created.id,
    slug: created.slug,
    price: created.price,
  }
}
