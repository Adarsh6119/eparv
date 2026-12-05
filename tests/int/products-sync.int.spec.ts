import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { describe, expect, it } from 'vitest'

import { mapCmsProductToCycle } from '@/components/home/CycleLineup'
import { getLiveModelBySlug, getLiveModels, mergeCmsProductWithModel } from '@/data/cmsModels'
import type { Product } from '@/payload-types'
import { restoreSavitriProduct } from '@/services/restoreSavitri'

describe('CMS product & price synchronization', () => {
  it('merges updated CMS price without showing a stale lower MRP strikethrough', () => {
    const mockCmsProduct: Partial<Product> = {
      id: 10,
      name: 'Eparv Panther',
      slug: 'eparv-panther',
      category: 'city-commuter',
      price: 23500,
      promotionalPrice: null,
      claimedRangeKm: 62,
      tagline: 'Updated CMS tagline',
      _status: 'published',
    }

    const merged = mergeCmsProductWithModel(mockCmsProduct)
    expect(merged.priceSelling).toBe(23500)
    expect(merged.priceMrp).toBeNull()
    expect(merged.rangePasKm).toBe(62)
    expect(merged.tagline).toBe('Updated CMS tagline')

    const cardCycle = mapCmsProductToCycle(mockCmsProduct)
    expect(cardCycle.price).toBe('₹23,500')
    expect(cardCycle.originalPrice).toBeUndefined()
  })

  it('uses promotionalPrice as selling price and price as MRP when both are set', () => {
    const mockCmsProduct: Partial<Product> = {
      id: 7,
      name: 'Eparv Visalka',
      slug: 'eparv-visakka',
      category: 'off-road',
      price: 27000,
      promotionalPrice: 23999,
      _status: 'published',
    }

    const merged = mergeCmsProductWithModel(mockCmsProduct)
    expect(merged.cleanSlug).toBe('eparv-visalka')
    expect(merged.priceSelling).toBe(23999)
    expect(merged.priceMrp).toBe(27000)

    const cardCycle = mapCmsProductToCycle(mockCmsProduct)
    expect(cardCycle.price).toBe('₹23,999')
    expect(cardCycle.originalPrice).toBe('₹27,000')
  })

  it('ignores spec-sheet featuredImage and falls back to cycle cutout image', () => {
    const mockSavitriWithSpecSheet = {
      id: 9,
      name: 'Eparv Savitri',
      slug: 'eparv-savitri',
      category: 'city-commuter',
      price: 18999,
      featuredImage: {
        id: 29,
        filename: '02-savitri-spec-sheet.png',
        url: '/api/media/file/02-savitri-spec-sheet.png',
      },
      _status: 'published',
    } as unknown as Partial<Product>

    const merged = mergeCmsProductWithModel(mockSavitriWithSpecSheet)
    expect(merged.image).toBe('/cycles/savitri.png')

    const cardCycle = mapCmsProductToCycle(mockSavitriWithSpecSheet)
    expect(cardCycle.image).toBe('/cycles/savitri.png')
  })

  it('loads live CMS models including Savitri from Payload and resolves alias slugs', async () => {
    const payload = await getPayload({ config: configPromise })
    const restoreRes = await restoreSavitriProduct(payload)
    expect(restoreRes.slug).toBe('eparv-savitri')
    expect(restoreRes.price).toBeGreaterThan(0)

    const models = await getLiveModels(payload)
    expect(models.length).toBeGreaterThanOrEqual(5)

    const savitri = models.find((m) => m.cleanSlug === 'eparv-savitri')
    expect(savitri).toBeDefined()
    expect(savitri?.priceSelling).toBeGreaterThan(0)
    expect(savitri?.image).not.toMatch(/spec[-_]?sheet/i)

    const satya = models.find((m) => m.cleanSlug === 'eparv-satya')
    expect(satya?.priceSelling).toBe(21000)

    const visalka = await getLiveModelBySlug('eparv-visalka', payload)
    expect(visalka).not.toBeNull()
    expect(visalka?.model.cleanSlug).toBe('eparv-visalka')
  })
})
