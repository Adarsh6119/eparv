import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import BecomeADealerPage from '@/app/(frontend)/become-a-dealer/page'
import { GET as getDealershipSitemap } from '@/app/(frontend)/(sitemaps)/dealership-sitemap.xml/route'
import { generateMetadata as generateCityMetadata } from '@/app/(frontend)/electric-cycle-dealership/[state]/[city]/page'
import { DealershipCityView } from '@/components/dealership/DealershipCityView'
import { DealershipStateView } from '@/components/dealership/DealershipStateView'
import {
  ALL_DEALERSHIP_CITIES,
  evaluateDealershipCityGate,
  getDealershipCities,
  getDealershipCitiesByState,
} from '@/data/dealershipCities'
import { DEALERSHIP_STATES, getCityTierFitReason } from '@/data/dealershipConfig'

describe('Dealership pages & sitemap', () => {
  it('passes the strict indexing gate for all 23 dealership cities', () => {
    expect(ALL_DEALERSHIP_CITIES).toHaveLength(23)
    for (const city of ALL_DEALERSHIP_CITIES) {
      const result = evaluateDealershipCityGate(city)
      expect(result.passes, `${city.state_slug}/${city.slug}: ${result.reasons.join(', ')}`).toBe(
        true,
      )
    }
    expect(getDealershipCities({ includeNonIndexable: false })).toHaveLength(23)
  })

  it('includes all 4 state pages and all 23 city pages in dealership-sitemap.xml', async () => {
    const response = await getDealershipSitemap()
    expect(response.status).toBe(200)
    const xml = await response.text()

    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    expect(locs).toHaveLength(DEALERSHIP_STATES.length + ALL_DEALERSHIP_CITIES.length)

    for (const state of DEALERSHIP_STATES) {
      expect(locs.some((loc) => loc.endsWith(`/electric-cycle-dealership/${state.stateSlug}`))).toBe(
        true,
      )
    }

    for (const city of ALL_DEALERSHIP_CITIES) {
      expect(
        locs.some((loc) =>
          loc.endsWith(`/electric-cycle-dealership/${city.state_slug}/${city.slug}`),
        ),
      ).toBe(true)
    }
  })

  it('marks all 23 city dealership pages as indexable in metadata', async () => {
    for (const city of ALL_DEALERSHIP_CITIES) {
      const meta = await generateCityMetadata({
        params: Promise.resolve({ state: city.state_slug, city: city.slug }),
      })
      expect(meta.robots).toEqual({ index: true, follow: true })
    }
  })

  it('renders rich product, comparison, support, and city links on /become-a-dealer without TODO text', async () => {
    const element = await BecomeADealerPage()
    const html = renderToStaticMarkup(element)
    expect(html).not.toContain('TODO (Channel Conflict Policy)')
    expect(html).toContain('Compare All 3 Dealership Models')
    expect(html).toMatch(/\d+-Model Electric Cycle Portfolio You Will Sell/)
    expect(html).toMatch(/Eparv Vis(?:al|ak)ka/)
    expect(html).toContain('Eparv Panther')
    expect(html).toContain('Eparv Savitri')
    expect(html).toContain('What You Receive as an Authorized Partner')
    expect(html).toContain('Keep These Details Ready Before Applying')
    expect(html).toContain('/electric-cycle-dealership/uttar-pradesh/lucknow')
    expect(html).toContain('/electric-cycle-dealership/bihar/patna')
  })

  it('renders enriched state and city dealership views', () => {
    const upMeta = DEALERSHIP_STATES.find((s) => s.stateSlug === 'uttar-pradesh')!
    const upCities = getDealershipCitiesByState('uttar-pradesh', { includeNonIndexable: false })
    const stateHtml = renderToStaticMarkup(
      React.createElement(DealershipStateView, { stateMeta: upMeta, cities: upCities }),
    )
    expect(stateHtml).toContain('Open Territories')
    expect(stateHtml).toContain('Eparv Electric Cycle Lineup for Uttar Pradesh Showrooms')
    expect(stateHtml).toContain('Active Authorized Showrooms in Uttar Pradesh')

    const lucknow = ALL_DEALERSHIP_CITIES.find((c) => c.slug === 'lucknow')!
    const cityHtml = renderToStaticMarkup(
      React.createElement(DealershipCityView, {
        cityData: lucknow,
        tierFitReason: getCityTierFitReason({
          city: lucknow.city,
          state: lucknow.state,
          populationTier: lucknow.population_tier,
          recommendedTier: lucknow.recommended_tier,
        }),
      }),
    )
    expect(cityHtml).toContain('Local Demand Signals in Lucknow')
    expect(cityHtml).toContain('Local Market Notes')
    expect(cityHtml).toContain('Key Customer &amp; Fleet Segments in Lucknow')
    expect(cityHtml).toContain('Eparv Electric Cycle Lineup for Lucknow Showrooms')
    expect(cityHtml).toContain('What to Keep Ready for Your Lucknow Application')
  })

  it('renders dealer lineup images directly without /_next/image optimization URLs', () => {
    const delhiMeta = DEALERSHIP_STATES.find((s) => s.stateSlug === 'delhi-ncr')!
    const delhiCities = getDealershipCitiesByState('delhi-ncr', { includeNonIndexable: true })
    const html = renderToStaticMarkup(
      React.createElement(DealershipStateView, { stateMeta: delhiMeta, cities: delhiCities }),
    )

    expect(html).not.toContain('/_next/image')
    expect(html).toContain('/cycles/hero/visalka-card.webp')
    expect(html).toContain('/cycles/hero/panther-card.webp')
    expect(html).toContain('/cycles/hero/lahari-card.webp')
    expect(html).toContain('/cycles/hero/savitri-card.webp')
    expect(html).toContain('/cycles/hero/satya-card.webp')
  })
})
