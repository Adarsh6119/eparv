import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { MapPin } from 'lucide-react'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactLink } from '@/components/ContactCta'
import { JsonLd } from '@/components/JsonLd'
import { DealerApplicationSection } from '@/components/dealers/DealerApplicationSection'
import { DealerBenefits } from '@/components/dealers/DealerBenefits'
import { DealerHero } from '@/components/dealers/DealerHero'
import { DealerOnboarding } from '@/components/dealers/DealerOnboarding'
import { DealerProductLineup } from '@/components/dealers/DealerProductLineup'
import {
  DealerEligibilityAndCredentials,
  DealerLaunchEcosystem,
  DealerTerritoryCoordinationNote,
  DealerTierComparison,
} from '@/components/dealers/DealerSupportAndMatrix'
import { DealerTiers } from '@/components/dealers/DealerTiers'
import { getVerifiedDealersByCity } from '@/data/dealers'
import { getLiveModels } from '@/data/cmsModels'
import { getDealershipCitiesByState } from '@/data/dealershipCities'
import { DEALERSHIP_STATES } from '@/data/dealershipConfig'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

export const dynamic = 'force-dynamic'

export default async function BecomeADealerPage() {
  const models = await getLiveModels()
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

      {/* Side-by-Side Comparison Matrix */}
      <DealerTierComparison />

      {/* Territory & Online Enquiry Coordination */}
      <DealerTerritoryCoordinationNote />

      {/* Product Lineup Dealers Will Sell */}
      <DealerProductLineup models={models} />

      {/* Partner Launch Kit, Serviceability, Lead Routing & B2B Ecosystem */}
      <DealerLaunchEcosystem />

      {/* 4-Step Launch Timeline, Server-Rendered FAQs + FAQPage JSON-LD, Expansion Desk */}
      <DealerOnboarding />

      {/* Pre-Application Checklist & Company Credentials */}
      <DealerEligibilityAndCredentials />

      {/* Dealership by State & City Internal Links */}
      <section className="container max-w-6xl py-12 space-y-8 border-t border-border/50">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Dealership Territories by State &amp; City
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Explore state-wise territory availability and priority launch cities across India.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEALERSHIP_STATES.map((st) => {
            const stateCities = getDealershipCitiesByState(st.stateSlug, {
              includeNonIndexable: true,
            })
            return (
              <Link
                key={st.stateSlug}
                href={`/electric-cycle-dealership/${st.stateSlug}`}
                className="rounded-2xl border border-border bg-card p-5 hover:border-primary/50 hover:shadow-sm transition-all flex flex-col justify-between gap-2"
              >
                <div>
                  <h3 className="font-bold text-base text-foreground">{st.state}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stateCities.length} priority launch{' '}
                    {stateCities.length === 1 ? 'city' : 'cities'}
                  </p>
                </div>
                <span className="text-xs font-semibold text-primary">
                  View {st.state} territories →
                </span>
              </Link>
            )
          })}
        </div>

        <div className="rounded-2xl border border-border bg-muted/20 p-6 space-y-5">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              Priority City Dealership Pages
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Select a city to view territory status, local market demand signals, recommended
              investment tier, and city-specific onboarding details.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {DEALERSHIP_STATES.map((st) => {
              const stateCities = getDealershipCitiesByState(st.stateSlug, {
                includeNonIndexable: true,
              })
              if (stateCities.length === 0) return null
              return (
                <div key={st.stateSlug} className="space-y-2.5">
                  <Link
                    href={`/electric-cycle-dealership/${st.stateSlug}`}
                    className="text-xs font-bold uppercase tracking-wider text-primary hover:underline inline-block"
                  >
                    {st.state}
                  </Link>
                  <div className="flex flex-wrap gap-2">
                    {stateCities.map((city) => {
                      const listedCount = getVerifiedDealersByCity(city.slug).length
                      return (
                        <Link
                          key={city.slug}
                          href={`/electric-cycle-dealership/${city.state_slug}/${city.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                        >
                          <MapPin className="size-3 text-primary shrink-0" />
                          <span>{city.city}</span>
                          {listedCount > 0 && (
                            <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                              {listedCount} active
                            </span>
                          )}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Confidential Dealership Application Form */}
      <DealerApplicationSection />

      {/* Footer-area secondary customer links */}
      <div className="container max-w-5xl pt-2 text-center text-xs text-muted-foreground">
        Looking to buy an Eparv cycle instead?{' '}
        <Link href="/dealers" className="font-semibold text-primary hover:underline">
          Find a dealer near you
        </Link>{' '}
        or{' '}
        <ContactLink
          kind="whatsapp"
          placement="become_a_dealer_buyer"
          className="font-semibold text-primary hover:underline"
        >
          WhatsApp our sales team
        </ContactLink>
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