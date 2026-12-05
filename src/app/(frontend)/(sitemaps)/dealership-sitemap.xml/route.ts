import { getServerSideSitemap } from 'next-sitemap'

import { getDealershipCities } from '@/data/dealershipCities'
import { DEALERSHIP_STATES } from '@/data/dealershipConfig'
import { getServerSideURL } from '@/utilities/getURL'

export async function GET() {
  const SITE_URL = getServerSideURL()
  const lastmod = '2026-12-04T00:00:00.000Z'

  const entries: {
    loc: string
    lastmod: string
    changefreq: 'daily' | 'weekly' | 'monthly'
    priority: number
  }[] = []

  // 1. State Dealership Pages (4 priority states)
  for (const stateMeta of DEALERSHIP_STATES) {
    entries.push({
      loc: `${SITE_URL}/electric-cycle-dealership/${stateMeta.stateSlug}`,
      lastmod,
      changefreq: 'weekly',
      priority: 0.8,
    })
  }

  // 2. City Dealership Pages — ONLY cities passing the strict Section 3 indexing gate
  const indexableCities = getDealershipCities({ includeNonIndexable: false })
  for (const city of indexableCities) {
    entries.push({
      loc: `${SITE_URL}/electric-cycle-dealership/${city.state_slug}/${city.slug}`,
      lastmod: city.last_reviewed ? `${city.last_reviewed}T00:00:00.000Z` : lastmod,
      changefreq: 'weekly',
      priority: 0.7,
    })
  }

  return getServerSideSitemap(entries)
}
