import type { Metadata } from 'next'
import React from 'react'

import { IntentHubView } from '@/components/intent/IntentHubView'
import { getLiveModels } from '@/data/cmsModels'
import { INTENT_HUBS } from '@/data/intents'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

export const dynamic = 'force-dynamic'

const intent = INTENT_HUBS['under-25000']

export const metadata: Metadata = {
  title: intent.title,
  description: intent.directAnswer,
  alternates: {
    canonical: `${getServerSideURL()}${intent.url}`,
  },
  openGraph: mergeOpenGraph({
    title: intent.title,
    description: intent.directAnswer,
    url: `${getServerSideURL()}${intent.url}`,
  }),
}

export default async function ElectricCycleUnder25000Page() {
  const models = await getLiveModels()
  return <IntentHubView intent={intent} models={models} />
}
