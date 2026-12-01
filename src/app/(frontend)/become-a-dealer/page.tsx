import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { DealerHero } from '@/components/dealers/DealerHero'
import { DealerBenefits } from '@/components/dealers/DealerBenefits'
import { DealerTiers } from '@/components/dealers/DealerTiers'
import { DealerOnboarding } from '@/components/dealers/DealerOnboarding'
import { DealerApplicationSection } from '@/components/dealers/DealerApplicationSection'
import { getDealershipCitiesByState } from '@/data/dealershipCities'
import { DEALERSHIP_STATES } from '@/data/dealershipConfig'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

export default function BecomeADealerPage() {
  const baseUrl = getServerSideURL()
  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Become a Dealer',
        item: `${baseUrl}/become-a-dealer`,
      },
    ],
  }

  return (
    <article className="pb-12 pt-16">
      {/* Top Breadcrumb Bar */}
      <div className="bg-muted/30 border-b border-border/40 py-3">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Become a Dealer' }]} />
        </div>
      </div>

      {/* Hero Showcase with Dealership & Franchise Pillars */}
      <DealerHero />

      {/* Core Business Advantages (Margins, Territory, Support) */}
      <DealerBenefits />

      {/* Dealership Investment Tiers */}
      <DealerTiers />

      {/* TODO: Channel conflict policy pending confirmation — online-order-in-dealer-territory rule */}
      <section className="container max-w-4xl py-4" aria-label="Channel policy note">
        <div className="rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 px-5 py-3 text-xs text-muted-foreground">
          <strong className="text-foreground">TODO (Channel Conflict Policy):</strong> Final policy
          wording for online customer orders placed inside an authorized dealer&apos;s protected
          territory is pending confirmation.
        </div>
      </section>

      {/* 4-Step Launch Timeline, Server-Rendered FAQs + FAQPage JSON-LD, Expansion Desk */}
      <DealerOnboarding />

      {/* Dealership by State Internal Links */}
      <section className="container max-w-5xl py-10 space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-foreground">Dealership by State</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Explore state-wise territory availability and priority launch cities across India.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEALERSHIP_STATES.map((st) => {
            const count = getDealershipCitiesByState(st.stateSlug, {
              includeNonIndexable: true,
            }).length
            return (
              <Link
                key={st.stateSlug}
                href={`/electric-cycle-dealership/${st.stateSlug}`}
                className="rounded-2xl border border-border bg-card p-5 hover:border-primary/50 hover:shadow-sm transition-all flex flex-col justify-between gap-2"
              >
                <div>
                  <h3 className="font-bold text-base text-foreground">{st.state}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {count} priority launch {count === 1 ? 'city' : 'cities'}
                  </p>
                </div>
                <span className="text-xs font-semibold text-primary">
                  View {st.state} territories →
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Confidential Dealership Application Form */}
      <DealerApplicationSection />

      {/* Footer-area secondary customer links (max 1 test-ride mention per SEO policy) */}
      <div className="container max-w-5xl pt-2 text-center text-xs text-muted-foreground">
        Looking to buy an Eparv cycle instead?{' '}
        <Link href="/dealers" className="font-semibold text-primary hover:underline">
          Find a dealer near you
        </Link>{' '}
        or{' '}
        <Link href="/book-test-ride" className="font-semibold text-primary hover:underline">
          schedule a test ride
        </Link>
        .
      </div>

      <JsonLd data={breadcrumbsSchema} />
    </article>
  )
}

export const metadata: Metadata = {
  alternates: {
    canonical: `${getServerSideURL()}/become-a-dealer`,
  },
  description:
    'Start an Eparv electric cycle dealership or franchise with 3 investment tiers starting at ₹1.5 Lakh. Check territory availability and apply online today.',
  openGraph: mergeOpenGraph({
    description:
      'Start an Eparv electric cycle dealership or franchise with 3 investment tiers starting at ₹1.5 Lakh. Check territory availability and apply online today.',
    title: 'Electric Cycle Dealership: 3 Tiers From ₹1.5L | Eparv',
    url: '/become-a-dealer',
  }),
  title: 'Electric Cycle Dealership: 3 Tiers From ₹1.5L | Eparv',
}
