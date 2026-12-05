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
import { getVerifiedDealersByCity, getVerifiedDealersByState } from '@/data/dealers'
import {
  DEALERSHIP_WHO_CAN_APPLY,
  getDealershipGeneralFaqs,
  getDealershipOnboardingSteps,
  getDealershipTiers,
  getStateDealershipIntro,
  type DealershipFaqItem,
  type DealershipStateMeta,
} from '@/data/dealershipConfig'
import { type DealershipCityRecord } from '@/data/dealershipCities'
import { type EparvModel } from '@/data/models'
import { getServerSideURL } from '@/utilities/getURL'

export interface DealershipStateViewProps {
  stateMeta: DealershipStateMeta
  cities: DealershipCityRecord[]
  stateIntro?: string | null
  stateFaqs?: DealershipFaqItem[]
  models?: EparvModel[]
}

export const DealershipStateView: React.FC<DealershipStateViewProps> = ({
  stateMeta,
  cities,
  stateIntro,
  stateFaqs = [],
  models,
}) => {
  const baseUrl = getServerSideURL()
  const pageUrl = `${baseUrl}/electric-cycle-dealership/${stateMeta.stateSlug}`
  const tiers = getDealershipTiers()
  const steps = getDealershipOnboardingSteps()
  const faqs = [...stateFaqs, ...getDealershipGeneralFaqs()]

  const stateDealers = getVerifiedDealersByState(stateMeta.stateSlug)
  const tierMap = new Map(tiers.map((t) => [t.id, t]))
  const resolvedIntro =
    stateIntro?.trim() ||
    getStateDealershipIntro(
      stateMeta,
      cities.map((c) => c.city),
      stateDealers.length,
    )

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
        name: stateMeta.state,
        item: pageUrl,
      },
    ],
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Electric Cycle Dealership in ${stateMeta.state}`,
    url: pageUrl,
    isPartOf: { '@id': `${baseUrl}/#website` },
    about: { '@id': `${baseUrl}/#organization` },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }

  return (
    <article className="pb-16 pt-16">
      {/* Breadcrumb */}
      <div className="bg-muted/30 border-b border-border/40 py-3">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Become a Dealer', href: '/become-a-dealer' },
              { label: stateMeta.state },
            ]}
          />
        </div>
      </div>

      <div className="container max-w-6xl pt-10 space-y-16">
        {/* Hero / Intro */}
        <header className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <Building2 className="size-3.5 text-energy" />
            <span>{stateMeta.state} Dealership Opportunity</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Electric Cycle Dealership in {stateMeta.state}
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{resolvedIntro}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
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
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            <div className="rounded-xl border border-border bg-card p-3.5">
              <span className="text-[11px] text-muted-foreground block">Priority Cities</span>
              <strong className="text-lg font-extrabold text-foreground">{cities.length}</strong>
            </div>
            <div className="rounded-xl border border-border bg-card p-3.5">
              <span className="text-[11px] text-muted-foreground block">Open Territories</span>
              <strong className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                {cities.filter((c) => c.territory_status === 'available').length}
              </strong>
            </div>
            <div className="rounded-xl border border-border bg-card p-3.5">
              <span className="text-[11px] text-muted-foreground block">Active Showrooms</span>
              <strong className="text-lg font-extrabold text-foreground">{stateDealers.length}</strong>
            </div>
            <div className="rounded-xl border border-border bg-card p-3.5">
              <span className="text-[11px] text-muted-foreground block">Starting Capital</span>
              <strong className="text-lg font-extrabold text-primary">₹1.5 Lakh</strong>
            </div>
          </div>
        </header>

        {/* Territory Availability Table */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              City Territory Availability in {stateMeta.state}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Current territory status across priority launch cities in {stateMeta.state}.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="py-3 px-4 font-bold">City</th>
                  <th className="py-3 px-4 font-bold">Market Tier</th>
                  <th className="py-3 px-4 font-bold">Status</th>
                  <th className="py-3 px-4 font-bold">Recommended Tier</th>
                  <th className="py-3 px-4 font-bold text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {cities.map((c) => {
                  const tierInfo = c.recommended_tier ? tierMap.get(c.recommended_tier) : undefined
                  const cityDealerCount = getVerifiedDealersByCity(c.slug).length
                  return (
                    <tr key={c.slug} className="hover:bg-muted/20">
                      <td className="py-3 px-4 font-semibold text-foreground">
                        <Link
                          href={`/electric-cycle-dealership/${stateMeta.stateSlug}/${c.slug}`}
                          className="text-primary hover:underline inline-flex items-center gap-1.5"
                        >
                          <MapPin className="size-3.5 shrink-0" />
                          <span>{c.city}</span>
                          {cityDealerCount > 0 && (
                            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                              {cityDealerCount} Listed Dealer{cityDealerCount === 1 ? '' : 's'}
                            </span>
                          )}
                        </Link>
                      </td>
                      <td className="py-3 px-4 uppercase text-[11px] font-semibold text-muted-foreground">
                        {c.population_tier ?? 'Priority'}
                      </td>
                      <td className="py-3 px-4 capitalize text-muted-foreground">
                        {c.territory_status ?? 'Contact us'}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {tierInfo ? tierInfo.name : 'To be confirmed'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          href={`/electric-cycle-dealership/${stateMeta.stateSlug}/${c.slug}`}
                          className="text-xs font-semibold text-primary hover:underline"
                        >
                          View city →
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {stateDealers.length > 0 && (
          <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-primary">
              <Store className="size-4" />
              <span>Active Authorized Showrooms in {stateMeta.state}</span>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {stateDealers.map((dealer) => (
                <Link
                  key={dealer.id}
                  href={`/dealers/${dealer.slug}`}
                  className="rounded-xl border border-border bg-muted/20 p-4 hover:border-primary/50 transition-colors space-y-1"
                >
                  <h3 className="font-bold text-sm text-foreground">{dealer.businessName}</h3>
                  <p className="text-xs text-muted-foreground">{dealer.city}</p>
                  <span className="text-xs font-semibold text-primary block pt-1">
                    {dealer.phone}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 5-Model Product Lineup */}
        <DealerProductLineup locationLabel={stateMeta.state} compact models={models} />

        {/* Partner Launch Kit & Support */}
        <DealerLaunchEcosystem compact />

        {/* 3 Dealership Tiers */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Dealership Investment Tiers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    {tier.badge}
                  </span>
                  <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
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
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#apply"
                  className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary text-xs font-bold text-white hover:bg-primary/90 transition-colors"
                >
                  Apply for {tier.name}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Who Can Apply */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Who Can Apply</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DEALERSHIP_WHO_CAN_APPLY.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <h3 className="font-bold text-sm text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Onboarding Steps */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">How Onboarding Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s) => (
              <div key={s.step} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-primary">
                  <span>Step {s.step}</span>
                  <span className="text-muted-foreground">{s.timeframe}</span>
                </div>
                <h3 className="font-bold text-sm text-foreground">{s.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Server-Rendered FAQs */}
        <section className="space-y-4 max-w-3xl">
          <h2 className="text-2xl font-bold text-foreground">
            {stateMeta.state} Dealership FAQs
          </h2>
          <div className="divide-y rounded-2xl border border-border bg-card">
            {faqs.map((faq) => (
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

        {/* Application Form */}
        <section id="apply" className="scroll-mt-24 max-w-3xl rounded-3xl border border-primary/30 bg-card p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Apply for an Eparv Dealership in {stateMeta.state}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Submit your business details below to check territory availability in{' '}
              {stateMeta.state}.
            </p>
          </div>

          <LeadForm
            type="dealer"
            defaultState={stateMeta.state}
            pageType="dealership_state"
            submitLabel="Apply for Dealership"
          />

          <div className="pt-4 border-t border-border flex flex-wrap items-center gap-3 text-xs">
            <a
              href={COMPANY_DETAILS.contact.phoneTel}
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
            >
              <PhoneCall className="size-3.5" />
              <span>{COMPANY_DETAILS.contact.phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/91${COMPANY_DETAILS.contact.phone}?text=${encodeURIComponent(
                `Hello Eparv Team, I want to check dealership availability in ${stateMeta.state}.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 hover:underline"
            >
              <MessageCircle className="size-3.5" />
              <span>WhatsApp Partnerships Desk</span>
            </a>
          </div>
        </section>

        {/* Up-link to national page */}
        <div className="pt-4 border-t border-border text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
          <Link href="/become-a-dealer" className="font-semibold text-primary hover:underline">
            ← Back to National Dealership Program
          </Link>
          <Link href={stateMeta.customerHubSlug} className="hover:text-foreground">
            Looking to buy a cycle in {stateMeta.state}? See customer page →
          </Link>
        </div>
      </div>

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
    </article>
  )
}
