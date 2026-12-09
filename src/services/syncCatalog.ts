import fs from 'node:fs'
import path from 'node:path'
import type { Payload } from 'payload'

import { CATALOG_PRODUCTS, type CatalogProductEntry } from '@/data/catalog'
import type { Media, Product } from '@/payload-types'
import { plainTextToLexical } from '@/services/csvImport'

const MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
}

function resolveDiskDir(imagesDir: string): string | null {
  const candidates = [
    path.resolve(process.cwd(), 'public', imagesDir),
    path.resolve(process.cwd(), imagesDir),
  ]
  for (const dir of candidates) {
    if (fs.existsSync(dir)) return dir
  }
  return null
}

function collectProductImageFiles(
  entry: CatalogProductEntry,
): Array<{ diskPath: string; fileName: string; alt: string }> {
  const dir = resolveDiskDir(entry.imagesDir)
  if (!dir) return []

  if (entry.images.length > 0) {
    return entry.images
      .map((img) => {
        const diskPath = path.join(dir, img.file)
        if (!fs.existsSync(diskPath)) return null
        return { diskPath, fileName: img.file, alt: img.alt }
      })
      .filter((x): x is { diskPath: string; fileName: string; alt: string } => Boolean(x))
  }

  // Dynamic fallback for folders like conversion-kit-images if user adds images later.
  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !/spec[-_]?sheet/i.test(f))
    .sort()

  return files.map((fileName, idx) => ({
    diskPath: path.join(dir, fileName),
    fileName,
    alt: `${entry.name} - product view ${idx + 1}`,
  }))
}

async function ensureCatalogMedia(
  payload: Payload,
  diskPath: string,
  fileName: string,
  alt: string,
): Promise<{ id: number; created: boolean } | null> {
  const existing = await payload.find({
    collection: 'media',
    limit: 1,
    overrideAccess: true,
    where: {
      filename: { equals: fileName },
    },
  })

  const existingDoc = existing.docs?.[0] as Media | undefined
  if (existingDoc?.id) {
    return { id: existingDoc.id, created: false }
  }

  try {
    const fileBuffer = fs.readFileSync(diskPath)
    const ext = path.extname(fileName).toLowerCase()
    const mimetype = MIME_BY_EXT[ext] ?? 'image/png'

    const created = await payload.create({
      collection: 'media',
      overrideAccess: true,
      file: {
        data: fileBuffer,
        mimetype,
        name: fileName,
        size: fileBuffer.length,
      },
      data: { alt },
    })

    return { id: created.id, created: true }
  } catch {
    return null
  }
}

export interface SyncCatalogResult {
  created: string[]
  updated: string[]
  mediaUploaded: number
  warnings: string[]
}

/**
 * Idempotently imports or updates the 8 catalog products (Satya, Panther,
 * Fold X, Cargo, Ziva, M1, Booty, and Conversion Kit) into Payload CMS,
 * uploading images from `public/<imagesDir>/` while preserving any positive
 * prices already configured in the CMS.
 */
export async function syncCatalogProducts(payload: Payload): Promise<SyncCatalogResult> {
  const created: string[] = []
  const updated: string[] = []
  const warnings: string[] = []
  let mediaUploaded = 0

  for (const entry of CATALOG_PRODUCTS) {
    const diskImages = collectProductImageFiles(entry)
    let featuredImageId: number | null = null
    const gallery: Array<{ image: number; altText: string }> = []

    for (let i = 0; i < diskImages.length; i++) {
      const img = diskImages[i]
      const mediaRes = await ensureCatalogMedia(payload, img.diskPath, img.fileName, img.alt)
      if (!mediaRes) {
        warnings.push(`Could not upload ${img.fileName} for ${entry.name}.`)
        continue
      }
      if (mediaRes.created) mediaUploaded++
      if (i === 0) {
        featuredImageId = mediaRes.id
      } else {
        gallery.push({ image: mediaRes.id, altText: img.alt })
      }
    }

    if (diskImages.length === 0) {
      warnings.push(`No images found in public/${entry.imagesDir}/ for ${entry.name}.`)
    }

    const existingResult = await payload.find({
      collection: 'products',
      draft: true,
      depth: 1,
      limit: 1,
      overrideAccess: true,
      where: {
        slug: { equals: entry.slug },
      },
    })

    const existing = existingResult.docs?.[0] as Product | undefined
    const description = plainTextToLexical(entry.fullDescription) as unknown as Product['description']

    const baseData: Partial<Product> = {
      name: entry.name,
      slug: entry.slug,
      category: entry.category,
      tagline: entry.tagline,
      shortDescription: entry.shortDescription,
      description,
      availability: entry.availability,
      isFeatured: entry.isFeatured,
      isDemoData: false,
      batteryCapacity: entry.batteryCapacity,
      motorPower: entry.motorPower,
      claimedRangeKm: entry.claimedRangeKm ?? undefined,
      chargingTimeHours: entry.chargingTimeHours ?? undefined,
      topSpeedKmh: entry.topSpeedKmh ?? undefined,
      weightKg: entry.weightKg ?? undefined,
      warrantyMonths: entry.warrantyMonths ?? undefined,
      additionalSpecifications: entry.additionalSpecifications,
      meta: {
        title: entry.metaTitle,
        description: entry.metaDescription,
        ...(featuredImageId ? { image: featuredImageId } : {}),
      },
      _status: 'published',
    }

    if (existing) {
      const keepPrice =
        typeof existing.price === 'number' && existing.price > 0 ? existing.price : entry.price

      await payload.update({
        collection: 'products',
        id: existing.id,
        overrideAccess: true,
        data: {
          ...baseData,
          price: keepPrice,
          ...(featuredImageId ? { featuredImage: featuredImageId } : {}),
          ...(gallery.length > 0 ? { gallery } : {}),
        },
      })
      updated.push(entry.slug)
    } else {
      await payload.create({
        collection: 'products',
        overrideAccess: true,
        data: {
          ...(baseData as Omit<Product, 'id' | 'createdAt' | 'updatedAt'>),
          price: entry.price,
          ...(featuredImageId ? { featuredImage: featuredImageId } : {}),
          ...(gallery.length > 0 ? { gallery } : {}),
        },
      })
      created.push(entry.slug)
    }
  }

  return { created, updated, mediaUploaded, warnings }
}
