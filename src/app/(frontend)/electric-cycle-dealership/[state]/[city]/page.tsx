import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { DealershipCityView } from '@/components/dealership/DealershipCityView'
import { getLiveModels } from '@/data/cmsModels'
import { getVerifiedDealersByCity } from '@/data/dealers'
import {
  getDealershipCities,
  getDealershipCity,
  isDealershipCityIndexable,
} from '@/data/dealershipCities'
import { getCityDealershipSeo, getCityTierFitReason } from '@/data/dealershipConfig'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{
    state: string
    city: string
  }>
}

export async function generateStaticParams() {
  return getDealershipCities({ includeNonIndexable: true }).map((c) => ({
    state: c.state_slug,
    city: c.slug,
  }))
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { state, city } = await paramsPromise
  const cityData = getDealershipCity(state, city)

  if (!cityData) {
    return {
      title: 'Dealership City Not Found | Eparv',
      robots: { index: false, follow: false },
    }
  }

  const baseUrl = getServerSideURL()
  const canonicalUrl = `${baseUrl}/electric-cycle-dealership/${cityData.state_slug}/${cityData.slug}`
  const isIndexable = isDealershipCityIndexable(cityData)
  const dealers = getVerifiedDealersByCity(cityData.slug)
  const { title, description } = getCityDealershipSeo(
    cityData.city,
    cityData.state,
    cityData.territory_status,
    dealers.length,
  )

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    // Strict indexing gate (Section 3): cities without verified unique data stay noindex,follow
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: mergeOpenGraph({
      title,
      description,
      url: canonicalUrl,
    }),
  }
}

export default async function DealershipCityPage({ params: paramsPromise }: Args) {
  const { state, city } = await paramsPromise
  const cityData = getDealershipCity(state, city)

  if (!cityData) {
    notFound()
  }

  const tierFitReason = getCityTierFitReason({
    city: cityData.city,
    state: cityData.state,
    populationTier: cityData.population_tier,
    recommendedTier: cityData.recommended_tier,
  })

  const models = await getLiveModels()

  return <DealershipCityView cityData={cityData} tierFitReason={tierFitReason} models={models} />
}
