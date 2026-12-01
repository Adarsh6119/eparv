import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { ArrowRight, MapPin } from 'lucide-react'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { DealerDirectory, type DirectoryDealerItem } from '@/components/dealers/DealerDirectory'
import { JsonLd } from '@/components/JsonLd'
import { VERIFIED_DEALERS } from '@/data/dealers'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

type Args = {
  searchParams: Promise<{
    state?: string
    city?: string
  }>
}

export default async function DealersPage({ searchParams }: Args) {
  const { state, city } = await searchParams
  const payload = await getPayload({ config: configPromise })

  // overrideAccess: false — the dealers read access rule means the public
  // only ever sees verified + publicly listed dealerships.
  const result = await payload.find({
    collection: 'dealers',
    depth: 0,
    limit: 500,
    overrideAccess: false,
    pagination: false,
    sort: 'businessName',
    where: {
      and: [
        { isDemoData: { not_equals: true } },
        { applicationStatus: { equals: 'verified' } },
        { publicListing: { equals: true } },
        ...(state ? [{ state: { equals: state } }] : []),
        ...(city ? [{ city: { equals: city } }] : []),
      ],
    },
  })

  const dbDealers: DirectoryDealerItem[] = result.docs.map((d) => ({
    id: d.id,
    slug: d.slug,
    businessName: d.businessName,
    city: d.city,
    state: d.state,
    address: d.address,
    phone: d.phone,
    openingHours: d.openingHours,
  }))
  const seenSlugs = new Set(dbDealers.map((d) => d.slug).filter(Boolean))
  const staticDealers: DirectoryDealerItem[] = VERIFIED_DEALERS.filter(
    (d) =>
      d.isPublicListing &&
      !seenSlugs.has(d.slug) &&
      (!state || d.state.toLowerCase() === state.toLowerCase()) &&
      (!city || d.city.toLowerCase() === city.toLowerCase()),
  ).map((d) => ({
    id: d.id,
    slug: d.slug,
    businessName: d.businessName,
    city: d.city,
    state: d.state,
    address: d.address,
    phone: d.phone,
    openingHours: d.hours,
    modelsStocked: d.modelsStocked,
  }))
  const dealers = [...dbDealers, ...staticDealers]
  const anyDemo = result.docs.some((dealer) => dealer.isDemoData)

  // Group states and cities from live verified dealers for filter controls.
  const byState = new Map<string, DirectoryDealerItem[]>()
  const citySet = new Set<string>()
  for (const dealer of dealers) {
    const key = dealer.state ?? 'Other'
    byState.set(key, [...(byState.get(key) ?? []), dealer])
    if (dealer.city) {
      citySet.add(dealer.city)
    }
  }
  const states = Array.from(byState.keys()).sort()
  const cities = Array.from(citySet).sort()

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
        name: 'Dealers',
        item: `${baseUrl}/dealers`,
      },
    ],
  }

  return (
    <article className="pb-16 pt-16">
      {/* Top Breadcrumb Bar */}
      <div className="bg-muted/30 border-b border-border/40 py-3">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Dealers' }]} />
        </div>
      </div>

      {/* Customer-Focused Directory Header */}
      <header className="container pt-10 pb-2 max-w-5xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary mb-3">
          <MapPin className="size-3.5 text-energy" />
          <span>Authorized Dealer Directory</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Find an Eparv Dealer Near You
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
          Locate an authorized Eparv electric cycle showroom in your city or state for local
          availability, pricing, and support.
        </p>
      </header>

      {/* Demo data notice only in local development */}
      {process.env.NODE_ENV !== 'production' && anyDemo && (
        <div className="container py-2">
          <p className="text-xs text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-lg border border-border inline-block">
            Note: Dealerships marked “demo data” are placeholder entries for development.
          </p>
        </div>
      )}

      {/* Dealer Directory + City/State Filters */}
      <DealerDirectory
        dealers={dealers}
        states={states}
        cities={cities}
        selectedState={state}
        selectedCity={city}
      />

      {/* Small Secondary Link to Franchise Page */}
      <section className="container max-w-5xl pt-4">
        <div className="rounded-2xl border border-border bg-muted/30 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Want to become a dealer?</span>{' '}
            Explore dealership requirements and submit a partner application.
          </p>
          <Link
            href="/become-a-dealer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline shrink-0"
          >
            <span>Become a Dealer</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <JsonLd data={breadcrumbsSchema} />
    </article>
  )
}

export const metadata: Metadata = {
  alternates: {
    canonical: `${getServerSideURL()}/dealers`,
  },
  description:
    'Find an Eparv electric cycle dealer near you by city or state. Get direct showroom availability, pricing, and support via phone or WhatsApp today.',
  openGraph: mergeOpenGraph({
    description:
      'Find an Eparv electric cycle dealer near you by city or state. Get direct showroom availability, pricing, and support via phone or WhatsApp today.',
    title: 'Eparv Dealer Near Me: Check City Availability | Eparv',
    url: '/dealers',
  }),
  title: 'Eparv Dealer Near Me: Check City Availability | Eparv',
}
