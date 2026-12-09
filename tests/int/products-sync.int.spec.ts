// @vitest-environment node
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { describe, expect, it } from 'vitest'

import { mapCmsProductToCycle } from '@/components/home/CycleLineup'
import { getLiveModelBySlug, getLiveModels, mergeCmsProductWithModel } from '@/data/cmsModels'
import type { Product } from '@/payload-types'
import { restoreSavitriProduct } from '@/services/restoreSavitri'
import { syncCatalogProducts } from '@/services/syncCatalog'
import { formatInrPrice, resolveCmsProductPrice } from '@/utilities/productPricing'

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

  it('uses CMS price column over stale promotionalPrice when price is positive', () => {
    const mockCmsProducts: Partial<Product>[] = [
      {
        id: 7,
        name: 'Visalka',
        slug: 'eparv-visakka',
        category: 'off-road',
        price: 26999,
        promotionalPrice: 24999,
        _status: 'published',
      },
      {
        id: 8,
        name: 'Lahari',
        slug: 'eparv-lahari',
        category: 'city-commuter',
        price: 26999,
        promotionalPrice: 25999,
        _status: 'published',
      },
      {
        id: 9,
        name: 'Savitri',
        slug: 'savitri',
        category: 'city-commuter',
        price: 25000,
        promotionalPrice: 18999,
        _status: 'published',
      },
    ]

    const [visalka, lahari, savitri] = mockCmsProducts

    expect(resolveCmsProductPrice(visalka)).toBe(26999)
    expect(formatInrPrice(26999)).toBe('₹26,999')

    const mergedVisalka = mergeCmsProductWithModel(visalka)
    expect(mergedVisalka.cleanSlug).toBe('eparv-visalka')
    expect(mergedVisalka.priceSelling).toBe(26999)
    expect(mergedVisalka.priceMrp).toBeNull()

    const cardVisalka = mapCmsProductToCycle(visalka)
    expect(cardVisalka.price).toBe('₹26,999')
    expect(cardVisalka.originalPrice).toBeUndefined()

    const cardLahari = mapCmsProductToCycle(lahari)
    expect(cardLahari.price).toBe('₹26,999')
    expect(cardLahari.originalPrice).toBeUndefined()

    const cardSavitri = mapCmsProductToCycle(savitri)
    expect(cardSavitri.price).toBe('₹25,000')
    expect(cardSavitri.originalPrice).toBeUndefined()
  })

  it('falls back to promotionalPrice only when CMS price is unset or zero', () => {
    const unpricedWithPromo: Partial<Product> = {
      id: 12,
      name: 'Eparv Panther',
      slug: 'eparv-panther',
      category: 'city-commuter',
      price: 0,
      promotionalPrice: 19999,
      _status: 'published',
    }

    expect(resolveCmsProductPrice(unpricedWithPromo)).toBe(19999)
    const merged = mergeCmsProductWithModel(unpricedWithPromo)
    expect(merged.priceSelling).toBe(19999)
    expect(merged.priceMrp).toBeNull()

    const card = mapCmsProductToCycle(unpricedWithPromo)
    expect(card.price).toBe('₹19,999')
    expect(card.originalPrice).toBeUndefined()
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

  it('syncs all 8 catalog products with SEO images and preserves positive prices', async () => {
    const payload = await getPayload({ config: configPromise })
    const res = await syncCatalogProducts(payload)

    expect(res.created.length + res.updated.length).toBe(8)

    const expectedSlugs = [
      'eparv-satya',
      'eparv-panther',
      'eparv-fold-x',
      'eparv-cargo',
      'eparv-ziva',
      'eparv-m1',
      'eparv-booty',
      'eparv-electric-cycle-conversion-kit',
    ]

    for (const slug of expectedSlugs) {
      const match = await getLiveModelBySlug(slug, payload)
      expect(match).not.toBeNull()
      expect(match?.model.cleanSlug).toBe(slug)
      expect(match?.model.image).toBeTruthy()
      expect(match?.model.image).not.toMatch(/spec[-_]?sheet/i)
      expect(match?.model.priceSelling).toBeGreaterThan(0)
    }

    const satya = await getLiveModelBySlug('eparv-satya', payload)
    expect(satya?.model.priceSelling).toBe(21000)

    const kit = await getLiveModelBySlug('eparv-electric-cycle-conversion-kit', payload)
    expect(kit?.model.rangePasKm).toBeNull()
    expect(kit?.model.topSpeedKmh).toBeNull()
  })
})
