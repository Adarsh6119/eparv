import Link from 'next/link'
import React from 'react'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PhoneCall,
  Store,
} from 'lucide-react'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { DealerProductLineup } from '@/components/dealers/DealerProductLineup'
import { DealerLaunchEcosystem } from '@/components/dealers/DealerSupportAndMatrix'
import { JsonLd } from '@/components/JsonLd'
import { LeadForm } from '@/components/LeadForm'
import { COMPANY_DETAILS } from '@/data/company'
import { getVerifiedDealerBySlug, getVerifiedDealersByCity } from '@/data/dealers'
import {
  DEALER_APPLICATION_CHECKLIST,
  DEALERSHIP_WHO_CAN_APPLY,
  getCityBuyerSegments,
  getCitySpecificFaqs,
  getDealershipOnboardingSteps,
  getDealershipTiers,
  type DealershipFaqItem,
} from '@/data/dealershipConfig'
import {
  getDealershipCity,
  type DealershipCityRecord,
} from '@/data/dealershipCities'
import { type EparvModel } from '@/data/models'
import { getServerSideURL } from '@/utilities/getURL'

export interface SampleEconomicsAssumptions {
  avgSellingPriceInr: number
  unitsPerMonth: number
  marginNote: string
}

export interface DealershipCityViewProps {
  cityData: DealershipCityRecord
  tierFitReason?: string | null
  cityFaqs?: DealershipFaqItem[]
  sampleEconomics?: SampleEconomicsAssumptions | null
  models?: EparvModel[]
}

export const DealershipCityView: React.FC<DealershipCityViewProps> = ({
  cityData,
  tierFitReason,
  cityFaqs = [],
  sampleEconomics = null,
  models,
}) => {
  const baseUrl = getServerSideURL()
  const statePath = `/electric-cycle-dealership/${cityData.state_slug}`
  const pageUrl = `${baseUrl}${statePath}/${cityData.slug}`

  const tiers = getDealershipTiers()
  const steps = getDealershipOnboardingSteps()
  const explicitRecommendedTier = cityData.recommended_tier
    ? (tiers.find((t) => t.id === cityData.recommended_tier) ?? null)
    : null

  const matchedDealers = [
    ...(cityData.existing_dealer_id
      ? [getVerifiedDealerBySlug(cityData.existing_dealer_id)].filter(Boolean)
      : []),
    ...getVerifiedDealersByCity(cityData.slug),
  ].filter((d, idx, arr) => d && arr.findIndex((x) => x?.id === d.id) === idx)

  const liveNearbyCities = cityData.nearby_cities
    .map((slug) => getDealershipCity(cityData.state_slug, slug))
    .filter((c): c is DealershipCityRecord => Boolean(c))
    .slice(0, 5)

  const validSignals = (cityData.local_demand_signals ?? []).filter(
    (s) => Boolean(s?.text?.trim()) && Boolean(s?.source?.trim()) && Boolean(s?.date?.trim()),
  )
  const validNotes = (cityData.local_market_notes ?? []).filter(
    (n) => Boolean(n?.text?.trim()) && Boolean(n?.source?.trim()),
  )
  const buyerSegments = getCityBuyerSegments(cityData.city, cityData.state)
  const populationLabel =
    cityData.population_tier === 'metro'
      ? 'Metro Market'
      : cityData.population_tier === 'tier-2'
      ? 'Tier-2 Growth Hub'
      : cityData.population_tier === 'tier-3'
      ? 'Tier-3 Market'
      : null

  const combinedFaqs =
    cityFaqs.length > 0
      ? [...cityFaqs, ...getCitySpecificFaqs({
          city: cityData.city,
          state: cityData.state,
          territoryStatus: cityData.territory_status,
          nearbyCityNames: liveNearbyCities.map((c) => c.city),
          verifiedDealerNames: matchedDealers
            .map((d) => d?.businessName)
            .filter((name): name is string => Boolean(name)),
          customerCityPageUrl: cityData.customer_city_page_url,
        })].slice(0, 5)
      : getCitySpecificFaqs({
          city: cityData.city,
          state: cityData.state,
          territoryStatus: cityData.territory_status,
          nearbyCityNames: liveNearbyCities.map((c) => c.city),
          verifiedDealerNames: matchedDealers
            .map((d) => d?.businessName)
            .filter((name): name is string => Boolean(name)),
          customerCityPageUrl: cityData.customer_city_page_url,
        })

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Become a Dealer',
        item: `${baseUrl}/become-a-dealer`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: cityData.state,
        item: `${baseUrl}${statePath}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: cityData.city,
        item: pageUrl,
      },
    ],
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Electric Cycle Dealership in ${cityData.city}`,
    url: pageUrl,
    isPartOf: { '@id': `${baseUrl}/#website` },
    about: { '@id': `${baseUrl}/#organization` },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: combinedFaqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }

  const territoryStatusLabel =
    cityData.territory_status === 'taken'
      ? 'Territory Taken'
      : cityData.territory_status === 'reserved'
      ? 'Territory Reserved'
      : 'Territory Available'

  return (
    <article className="pb-16 pt-16">
      {/* Breadcrumb */}
      <div className="bg-muted/30 border-b border-border/40 py-3">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Become a Dealer', href: '/become-a-dealer' },
              { label: cityData.state, href: statePath },
              { label: cityData.city },
            ]}
          />
        </div>
      </div>

      <div className="container max-w-5xl pt-10 space-y-14">
        {/* Above the fold */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
              <MapPin className="size-3.5 text-energy" />
              <span>
                {cityData.city}, {cityData.state}
              </span>
            </span>
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              {territoryStatusLabel}
            </span>
            {populationLabel && (
              <span className="inline-flex items-center rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-semibold text-muted-foreground">
                {populationLabel}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Electric Cycle Dealership in {cityData.city}
          </h1>

          {/* 3 Config Bullets: Tier fit, Space requirement, Investment range */}
          <ul className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            <li className="rounded-xl border border-border bg-card p-3.5">
              <span className="text-muted-foreground block text-[11px]">
                {explicitRecommendedTier ? 'Recommended Tier' : 'Partnership Options'}
              </span>
              <strong className="text-foreground">
                {explicitRecommendedTier ? explicitRecommendedTier.name : '3 Tiers Available'}
              </strong>
            </li>
            <li className="rounded-xl border border-border bg-card p-3.5">
              <span className="text-muted-foreground block text-[11px]">Space Requirement</span>
              <strong className="text-foreground">
                {explicitRecommendedTier
                  ? explicitRecommendedTier.spaceRequirement
                  : '150 – 800+ sq.ft.'}
              </strong>
            </li>
            <li className="rounded-xl border border-border bg-card p-3.5">
              <span className="text-muted-foreground block text-[11px]">Investment Range</span>
              <strong className="text-foreground">
                {explicitRecommendedTier ? explicitRecommendedTier.investmentRange : 'From ₹1.5 Lakh'}
              </strong>
            </li>
          </ul>

          {/* Primary CTA + Config Phone / WhatsApp */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#apply"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white shadow-sm hover:bg-primary/90 transition-colors"
            >
              <span>Check Territory Availability</span>
              <ArrowRight className="size-4" />
            </a>
            <a
              href={COMPANY_DETAILS.contact.phoneTel}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              <PhoneCall className="size-4 text-primary" />
              <span>{COMPANY_DETAILS.contact.phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/91${COMPANY_DETAILS.contact.phone}?text=${encodeURIComponent(
                `Hello Eparv Team, I want to check dealership availability in ${cityData.city}, ${cityData.state}.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="size-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </header>

        {/* (a) Territory Status OR Showroom Already Open */}
        <section className="rounded-2xl border border-border bg-card p-6 space-y-3">
          {matchedDealers.length > 0 ? (
            <>
              <div className="flex items-center gap-2 text-sm font-bold text-primary">
                <Store className="size-4" />
                <span>Showroom already open in {cityData.city}</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Authorized showroom listing(s) in {cityData.city}:
              </p>
              <ul className="space-y-2 text-sm">
                {matchedDealers.map((d) =>
                  d ? (
                    <li
                      key={d.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/60 bg-muted/20 px-4 py-2.5"
                    >
                      <div>
                        <Link
                          href={`/dealers/${d.slug}`}
                          className="font-semibold text-primary hover:underline"
                        >
                          {d.businessName}
                        </Link>
                        {d.contactPerson && (
                          <span className="text-xs text-muted-foreground ml-2">
                            (Contact: {d.contactPerson})
                          </span>
                        )}
                      </div>
                      <a
                        href={`tel:${d.phone.replace(/\s+/g, '')}`}
                        className="text-xs font-semibold text-foreground hover:text-primary"
                      >
                        {d.phone}
                      </a>
                    </li>
                  ) : null,
                )}
              </ul>
              <p className="text-xs text-muted-foreground pt-1">
                Interested in opening an Eparv showroom in {cityData.city}? Submit your enquiry
                below to check adjacent pin-code and sub-dealer availability.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold text-foreground">
                Territory Status for {cityData.city}: {territoryStatusLabel}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {cityData.territory_status === 'taken'
                  ? `Primary territory in ${cityData.city} is currently allocated. Submit an enquiry below to check sub-dealer or adjacent zone availability.`
                  : cityData.territory_status === 'reserved'
                  ? `An application for ${cityData.city} is currently under review. Submit your enquiry to join the priority review queue.`
                  : `${cityData.city} is open for dealership applications. Submit the form below so our partnerships desk can confirm pin-code availability and commercial terms.`}
              </p>
            </>
          )}
        </section>

        {/* (b) Local Demand Proof (hidden if empty) */}
        {validSignals.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Local Demand Signals in {cityData.city}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {validSignals.map((sig, i) => (
                <div key={i} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                  <p className="text-sm font-medium text-foreground">{sig.text}</p>
                  <p className="text-[11px] text-muted-foreground">
                    Source: {sig.source} • Date: {sig.date}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* (c) Local Market Notes (hidden if empty) */}
        {validNotes.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Local Market Notes — {cityData.city}
            </h2>
            <ul className="space-y-2.5">
              {validNotes.map((note, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-border bg-card p-4 text-xs sm:text-sm text-foreground space-y-1"
                >
                  <p>{note.text}</p>
                  <span className="block text-[11px] text-muted-foreground">
                    Source: {note.source}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* (d) Recommended Dealership Tier (or 3 Tier Options when city tier is pending decision) */}
        {explicitRecommendedTier ? (
          <section className="rounded-2xl border border-primary/20 bg-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <Building2 className="size-4" />
              <span>Recommended Dealership Tier for {cityData.city}</span>
            </div>
            <h2 className="text-2xl font-bold text-foreground">{explicitRecommendedTier.name}</h2>
            {tierFitReason && (
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {tierFitReason}
              </p>
            )}
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-muted/40 p-3">
                <span className="text-muted-foreground block">Investment</span>
                <strong className="text-foreground">
                  {explicitRecommendedTier.investmentRange}
                </strong>
              </div>
              <div className="rounded-xl bg-muted/40 p-3">
                <span className="text-muted-foreground block">Space</span>
                <strong className="text-foreground">
                  {explicitRecommendedTier.spaceRequirement}
                </strong>
              </div>
              <div className="rounded-xl bg-muted/40 p-3">
                <span className="text-muted-foreground block">Initial Inventory</span>
                <strong className="text-foreground">
                  {explicitRecommendedTier.initialInventory}
                </strong>
              </div>
            </div>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {explicitRecommendedTier.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Building2 className="size-4" />
                <span>Dealership Tiers for {cityData.city}</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground mt-1">
                3 Partnership Models (Recommended Tier Confirmed on Review)
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="rounded-2xl border border-border bg-card p-5 space-y-3"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {tier.badge}
                    </span>
                    <h3 className="text-lg font-bold text-foreground">{tier.name}</h3>
                  </div>
                  <div className="rounded-xl bg-muted/40 p-3 space-y-1 text-xs">
                    <div>
                      <span className="text-muted-foreground">Investment: </span>
                      <strong className="text-foreground">{tier.investmentRange}</strong>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Space: </span>
                      <strong className="text-foreground">{tier.spaceRequirement}</strong>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Initial Stock: </span>
                      <strong className="text-foreground">{tier.initialInventory}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* (e) Sample Economics (only if assumptions provided) */}
        {sampleEconomics && (
          <section className="rounded-2xl border border-border bg-muted/20 p-6 space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              Sample Economics (Illustrative, Not Guaranteed)
            </h2>
            <p className="text-xs text-muted-foreground">
              Assumptions: Average selling price ₹
              {sampleEconomics.avgSellingPriceInr.toLocaleString('en-IN')},{' '}
              {sampleEconomics.unitsPerMonth} units/month, {sampleEconomics.marginNote}.
            </p>
          </section>
        )}

        {/* (f) Local Customer & Fleet Demand Segments */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Key Customer &amp; Fleet Segments in {cityData.city}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Primary retail and commercial buyer groups served by an Eparv showroom in{' '}
              {cityData.city}.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {buyerSegments.map((seg) => (
              <div key={seg.segment} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <h3 className="font-bold text-sm sm:text-base text-foreground">{seg.segment}</h3>
                <span className="text-[11px] font-semibold text-primary block">
                  Top Models: {seg.recommendedModels}
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">{seg.demandDriver}</p>
              </div>
            ))}
          </div>
        </section>

        {/* (f2) 5-Model Product Portfolio */}
        <DealerProductLineup locationLabel={cityData.city} compact models={models} />

        {/* (f3) Partner Launch Kit & Support */}
        <DealerLaunchEcosystem compact />

        {/* (g) Who Should Apply */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Who Should Apply</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {DEALERSHIP_WHO_CAN_APPLY.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-card p-5 space-y-1">
                <h3 className="font-bold text-sm text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* (g2) Pre-Application Checklist */}
        <section className="rounded-2xl border border-border bg-muted/20 p-6 space-y-4">
          <h2 className="text-xl font-bold text-foreground">
            What to Keep Ready for Your {cityData.city} Application
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DEALER_APPLICATION_CHECKLIST.map((item) => (
              <div key={item.label} className="rounded-xl border border-border bg-card p-3.5 text-xs">
                <strong className="text-foreground block mb-0.5">{item.label}</strong>
                <span className="text-muted-foreground">{item.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* (g) Onboarding Steps */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Onboarding Steps</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s) => (
              <div key={s.step} className="rounded-2xl border border-border bg-card p-5 space-y-1.5">
                <div className="text-xs font-bold text-primary">
                  Step {s.step} • {s.timeframe}
                </div>
                <h3 className="font-bold text-sm text-foreground">{s.title}</h3>
                <p className="text-xs text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* (h) Server-Rendered FAQs */}
        <section className="space-y-4 max-w-3xl">
          <h2 className="text-2xl font-bold text-foreground">
            {cityData.city} Dealership FAQs
          </h2>
          <div className="divide-y rounded-2xl border border-border bg-card">
            {combinedFaqs.map((faq) => (
              <details key={faq.question} className="group px-5 py-4">
                <summary className="cursor-pointer font-semibold text-sm sm:text-base text-foreground list-none flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-muted-foreground group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* (i) Nearby Cities + State Hub Up-link */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            Other Dealership Cities in {cityData.state}
          </h2>
          <div className="flex flex-wrap gap-2">
            <Link
              href={statePath}
              className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-colors"
            >
              All {cityData.state} Dealerships
            </Link>
            {liveNearbyCities.map((nc) => (
              <Link
                key={nc.slug}
                href={`/electric-cycle-dealership/${nc.state_slug}/${nc.slug}`}
                className="rounded-xl border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:border-primary transition-colors"
              >
                {nc.city}
              </Link>
            ))}
          </div>
        </section>

        {/* (j) Application Form */}
        <section id="apply" className="scroll-mt-24 max-w-3xl rounded-3xl border border-primary/30 bg-card p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Apply for an Eparv Dealership in {cityData.city}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              City and state are pre-filled below. Submit your application for territory review.
            </p>
          </div>

          <LeadForm
            type="dealer"
            defaultCity={cityData.city}
            defaultState={cityData.state}
            defaultTier={cityData.recommended_tier ?? undefined}
            pageType="dealership_city"
            submitLabel={`Apply for ${cityData.city} Dealership`}
          />

          <div className="pt-4 border-t border-border flex flex-wrap items-center gap-4 text-xs">
            <a
              href={COMPANY_DETAILS.contact.phoneTel}
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
            >
              <PhoneCall className="size-3.5" />
              <span>{COMPANY_DETAILS.contact.phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/91${COMPANY_DETAILS.contact.phone}?text=${encodeURIComponent(
                `Hello Eparv Team, I am applying for the ${cityData.city} dealership.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 hover:underline"
            >
              <MessageCircle className="size-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </section>

        {/* Footer-level secondary link to customer city page */}
        {cityData.customer_city_page_url && (
          <div className="pt-4 border-t border-border text-xs text-muted-foreground">
            Looking to buy a cycle in {cityData.city}?{' '}
            <Link
              href={cityData.customer_city_page_url}
              className="font-semibold text-primary hover:underline"
            >
              See customer page
            </Link>
            .
          </div>
        )}
      </div>

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
    </article>
  )
}
