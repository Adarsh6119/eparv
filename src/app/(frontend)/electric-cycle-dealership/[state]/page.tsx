import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { DealershipStateView } from '@/components/dealership/DealershipStateView'
import { getLiveModels } from '@/data/cmsModels'
import { getVerifiedDealersByState } from '@/data/dealers'
import { getDealershipCitiesByState } from '@/data/dealershipCities'
import {
  DEALERSHIP_STATES,
  getStateDealershipSeo,
} from '@/data/dealershipConfig'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{
    state: string
  }>
}

export async function generateStaticParams() {
  return DEALERSHIP_STATES.map((s) => ({ state: s.stateSlug }))
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { state } = await paramsPromise
  const stateMeta = DEALERSHIP_STATES.find((s) => s.stateSlug === state)

  if (!stateMeta) {
    return {
      title: 'Dealership State Not Found | Eparv',
      robots: { index: false, follow: false },
    }
  }

  const baseUrl = getServerSideURL()
  const canonicalUrl = `${baseUrl}/electric-cycle-dealership/${stateMeta.stateSlug}`
  const cities = getDealershipCitiesByState(stateMeta.stateSlug, { includeNonIndexable: true })
  const dealers = getVerifiedDealersByState(stateMeta.stateSlug)
  const { title, description } = getStateDealershipSeo(stateMeta, cities.length, dealers.length)

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: { index: true, follow: true },
    openGraph: mergeOpenGraph({
      title,
      description,
      url: canonicalUrl,
    }),
  }
}

export default async function DealershipStatePage({ params: paramsPromise }: Args) {
  const { state } = await paramsPromise
  const stateMeta = DEALERSHIP_STATES.find((s) => s.stateSlug === state)

  if (!stateMeta) {
    notFound()
  }

  const cities = getDealershipCitiesByState(stateMeta.stateSlug, { includeNonIndexable: true })
  const models = await getLiveModels()

  return <DealershipStateView stateMeta={stateMeta} cities={cities} models={models} />
}
