import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getServerSideURL } from '@/utilities/getURL'

const getProductsSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL = getServerSideURL()

    // overrideAccess: false means the collection's read access applies —
    // only published products are ever returned.
    const results = await payload.find({
      collection: 'products',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        isDemoData: true,
        updatedAt: true,
      },
    })

    const dateFallback = new Date().toISOString()

    const dbItems = (results.docs ?? [])
      .filter(
        (product) =>
          Boolean(product?.slug) &&
          !product.slug.endsWith('-electric-bike') &&
          product.slug !== 'smoke-test-cycle' &&
          product.isDemoData !== true,
      )
      .map((product) => ({
        slug: product.slug === 'eparv-visakka' ? 'eparv-visalka' : product.slug,
        updatedAt: product.updatedAt || dateFallback,
      }))

    const fallbackSlugs = [
      'eparv-panther',
      'eparv-visalka',
      'eparv-lahari',
      'eparv-savitri',
      'eparv-satya',
      'eparv-fold-x',
      'eparv-cargo',
      'eparv-ziva',
      'eparv-m1',
      'eparv-booty',
      'eparv-electric-cycle-conversion-kit',
    ]

    const items =
      dbItems.length > 0
        ? dbItems
        : fallbackSlugs.map((slug) => ({ slug, updatedAt: dateFallback }))

    const deduped = Array.from(new Map(items.map((item) => [item.slug, item])).values())

    return deduped.map((item) => ({
      loc: `${SITE_URL}/electric-cycles/${item.slug}`,
      lastmod: item.updatedAt,
    }))
  },
  ['products-sitemap'],
  {
    tags: ['products-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getProductsSitemap()

  return getServerSideSitemap(sitemap)
}
