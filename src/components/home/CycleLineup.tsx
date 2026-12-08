'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import {
  ArrowRight,
  Gauge,
  LayoutGrid,
  MessageCircle,
  Phone,
  Route,
  Table,
  Zap,
} from 'lucide-react'

import { ContactLink } from '@/components/ContactCta'

import {
  findStudioImage,
  isHighResUpload,
  studioSrcSet,
  type StudioImage,
} from '@/data/studioImages'
import { formatInrPrice, resolveCmsProductPrice } from '@/utilities/productPricing'

import { SectionHeader } from './SectionHeader'

export interface CycleModel {
  id: string
  name: string
  slug: string
  tagline: string
  idealFor: string
  category: string
  categorySlug: 'city-commute' | 'trail' | 'long-range'
  range: string
  rangeKm: number
  topSpeed: string
  motor: string
  battery: string
  brakes: string
  suspension: string
  wheelSize: string
  price: string
  originalPrice?: string
  image: string
  badge: string
  badgeColor: string
  highlights: string[]
}

export const CYCLE_MODELS: CycleModel[] = [
  {
    id: 'visalka',
    name: 'Eparv Visalka',
    slug: 'eparv-visalka',
    tagline: 'Built to dominate every terrain with high-tensile power',
    idealFor: 'Potholes, steep flyovers, broken roads & weekend trails',
    category: 'Off-Road / Trail MTB',
    categorySlug: 'trail',
    range: '60 km',
    rangeKm: 60,
    topSpeed: '25 km/h',
    motor: '250W High-Torque BLDC Hub',
    battery: '36V Detachable Lithium-ion',
    brakes: 'Dual Disc Brakes + Auto Cut-off',
    suspension: 'Tough-Terrain Front Suspension',
    wheelSize: '27.5" Double-Wall Alloy',
    price: '₹24,999',
    originalPrice: '₹26,000',
    image: '/cycles/visakka.png',
    badge: 'Best Seller Trail',
    badgeColor: 'bg-primary text-white',
    highlights: ['Front Suspension Fork', 'Dual Disc Brakes', 'Key Ignition & Lock'],
  },
  {
    id: 'panther',
    name: 'Eparv Panther',
    slug: 'eparv-panther',
    tagline: 'Stealth urban performance with lightweight agility',
    idealFor: 'Daily office commutes, college runs & fast city cruising',
    category: 'City Commuter',
    categorySlug: 'city-commute',
    range: '55 km',
    rangeKm: 55,
    topSpeed: '25 km/h',
    motor: '250W BLDC Hub Motor',
    battery: '36V Quick-Charge Li-ion',
    brakes: 'Dual Disc Brakes + Electronic Cut-off',
    suspension: 'Rigid Aerodynamic Alloy Fork',
    wheelSize: '26" Urban Alloy Wheels',
    price: '₹19,999',
    originalPrice: '₹21,000',
    image: '/cycles/panther.png',
    badge: 'Popular Commuter',
    badgeColor: 'bg-energy text-[#0a1628]',
    highlights: ['Matte Stealth Black', '2-3h Fast Charging', 'Lightweight Frame'],
  },
  {
    id: 'lahari',
    name: 'Eparv Lahari',
    slug: 'eparv-lahari',
    tagline: 'Unstoppable 110 km ultra long-distance touring',
    idealFor: 'Long daily commutes, cross-city deliveries & touring',
    category: 'Long-Range Cruiser',
    categorySlug: 'long-range',
    range: '110 km',
    rangeKm: 110,
    topSpeed: '25 km/h',
    motor: '250W High-Efficiency BLDC',
    battery: '36V Extended Capacity Li-ion',
    brakes: 'Dual Mechanical Disc Brakes',
    suspension: 'Comfort Suspension Fork',
    wheelSize: '27.5" Touring Rims',
    price: '₹21,999',
    originalPrice: '₹27,999',
    image: '/cycles/lahari.png',
    badge: 'Longest 110 KM Range',
    badgeColor: 'bg-emerald-500 text-white',
    highlights: ['110 km PAS Range', 'Comfort Touring Saddle', 'Front Suspension'],
  },
  {
    id: 'savitri',
    name: 'Eparv Savitri',
    slug: 'eparv-savitri',
    tagline: 'The classic Indian commuter, electrified with long range',
    idealFor: 'Family utility, relaxed upright posture & grocery runs',
    category: 'Comfort Roadster',
    categorySlug: 'city-commute',
    range: '110 km',
    rangeKm: 110,
    topSpeed: '25 km/h',
    motor: '250W BLDC Hub Motor',
    battery: '36V Detachable Battery Pack',
    brakes: 'High-Friction Dual Brakes',
    suspension: 'Upright Comfort Roadster Setup',
    wheelSize: '28" Traditional Roadster Rims',
    price: '₹18,999',
    originalPrice: '₹21,500',
    image: '/cycles/savitri.png',
    badge: 'Upright Comfort',
    badgeColor: 'bg-sky-500 text-white',
    highlights: ['Heavy Carrier Included', 'Full Mudguards', 'Relaxed Upright Ride'],
  },
  {
    id: 'satya',
    name: 'Eparv Satya',
    slug: 'eparv-satya',
    tagline: 'Rugged all-weather trail MTB built for tough Indian roads',
    idealFor: 'Potholes, broken village roads, gravel & fitness training',
    category: 'Rugged Trail MTB',
    categorySlug: 'trail',
    range: '55 km',
    rangeKm: 55,
    topSpeed: '25 km/h',
    motor: '250W BLDC Motor',
    battery: '36V Li-ion Anti-Theft Lock',
    brakes: 'Dual Disc Brakes',
    suspension: 'Heavy-Duty Coil Fork',
    wheelSize: '27.5" All-Terrain Tyres',
    price: '₹21,000',
    originalPrice: '₹22,999',
    image: '/cycles/satya.png',
    badge: 'Heavy-Duty Durability',
    badgeColor: 'bg-purple-600 text-white',
    highlights: ['Purple Metallic Finish', 'Dual Disc Brakes', 'Knobby Trail Tyres'],
  },
]

export interface CycleLineupProps {
  badgeText?: string
  title?: string
  subtitle?: string
  initialFilter?: 'all' | 'city-commute' | 'trail' | 'long-range'
  initialViewMode?: 'cards' | 'compare'
  id?: string
  className?: string
  hideHeader?: boolean
  cmsProducts?: any[]
}

export function mapCmsProductToCycle(product: any): CycleModel {
  const pSlug = (product.slug || '').toLowerCase()
  const pName = (product.name || '').trim()

  // Match against canonical CYCLE_MODELS by slug or name for badges, clean cutouts, and rich defaults
  const canonical = CYCLE_MODELS.find(
    (m) =>
      pSlug.includes(m.id) ||
      m.slug.toLowerCase() === pSlug ||
      pName.toLowerCase().includes(m.name.toLowerCase().replace('eparv ', '')) ||
      (m.id === 'visalka' &&
        (pSlug.includes('visak') ||
          pSlug.includes('visal') ||
          pName.toLowerCase().includes('visak') ||
          pName.toLowerCase().includes('visal'))),
  )

  // Clean transparent PNG fallback cutouts for guaranteed visual fidelity
  const fallbackCutout =
    pSlug.includes('visak') || pSlug.includes('visal') || pName.toLowerCase().includes('visak') || pName.toLowerCase().includes('visal')
      ? '/cycles/visakka.png'
      : pSlug.includes('panther') || pName.toLowerCase().includes('panther')
      ? '/cycles/panther.png'
      : pSlug.includes('lahari') || pName.toLowerCase().includes('lahari')
      ? '/cycles/lahari.png'
      : pSlug.includes('savitri') || pName.toLowerCase().includes('savitri')
      ? '/cycles/savitri.png'
      : pSlug.includes('satya') || pName.toLowerCase().includes('satya')
      ? '/cycles/satya.png'
      : null

  const isSpecSheetUrl = (url: unknown): boolean =>
    typeof url === 'string' && /spec[-_]?sheet/i.test(url)

  // If featuredImage is uploaded in Payload media (skip spec sheets as card thumbnails)
  const uploadedImage =
    typeof product.featuredImage === 'object' &&
    product.featuredImage?.url &&
    !isSpecSheetUrl(product.featuredImage.url) &&
    !isSpecSheetUrl(product.featuredImage.filename)
      ? product.featuredImage.url
      : null

  const validGalleryItem = Array.isArray(product.gallery)
    ? product.gallery.find(
        (g: any) =>
          g?.image &&
          typeof g.image === 'object' &&
          g.image.url &&
          !isSpecSheetUrl(g.image.url) &&
          !isSpecSheetUrl(g.image.filename),
      )
    : null
  const galleryImage = validGalleryItem ? validGalleryItem.image.url : null

  // Priority: Uploaded media / gallery > Clean Cutout PNG > imageUrl (if not spec sheet) > Canonical > Default
  const hasValidCustomImageUrl =
    product.imageUrl &&
    typeof product.imageUrl === 'string' &&
    !isSpecSheetUrl(product.imageUrl)

  const resolvedImage =
    uploadedImage ||
    galleryImage ||
    fallbackCutout ||
    (hasValidCustomImageUrl ? product.imageUrl : null) ||
    canonical?.image ||
    '/cycles/panther.png'

  // Pricing formatting (CMS Price column is authoritative)
  const cmsSellingPrice = resolveCmsProductPrice(product)
  const canonicalSellingNum = canonical
    ? parseInt(canonical.price.replace(/[^\d]/g, ''), 10)
    : null

  const sellingPrice = cmsSellingPrice ?? canonicalSellingNum ?? 19999
  const price = formatInrPrice(sellingPrice)
  const originalPrice =
    cmsSellingPrice === null && canonicalSellingNum !== null && sellingPrice === canonicalSellingNum
      ? canonical?.originalPrice
      : undefined

  // Category mapping
  const categoryLabelMap: Record<string, string> = {
    'city-commuter': 'City Commuter',
    'off-road': 'Off-Road / Trail MTB',
    foldable: 'Foldable E-Bike',
    cargo: 'Cargo / Utility',
    kids: 'Kids E-Bike',
  }
  const category = categoryLabelMap[product.category] || canonical?.category || 'Electric Cycle'

  const isLongRange =
    Number(product.claimedRangeKm) >= 100 ||
    canonical?.categorySlug === 'long-range' ||
    pSlug.includes('lahari')

  const categorySlug: 'city-commute' | 'trail' | 'long-range' = isLongRange
    ? 'long-range'
    : product.category === 'off-road'
    ? 'trail'
    : canonical?.categorySlug || 'city-commute'

  const displayName =
    pName || canonical?.name || 'Eparv Electric Cycle'

  return {
    id: String(product.id || pSlug || canonical?.id || 'cycle'),
    name: displayName,
    slug: canonical?.slug || product.slug || 'eparv-cycle',
    tagline:
      product.tagline ||
      canonical?.tagline ||
      product.shortDescription ||
      'Engineered for Indian commutes and trails',
    idealFor:
      canonical?.idealFor ||
      product.shortDescription ||
      'Daily office commutes, errands & city cruising',
    category,
    categorySlug,
    range: product.claimedRangeKm ? `${product.claimedRangeKm} km` : canonical?.range || '55 km',
    rangeKm: Number(product.claimedRangeKm) || canonical?.rangeKm || 55,
    topSpeed: product.topSpeedKmh ? `${product.topSpeedKmh} km/h` : canonical?.topSpeed || '25 km/h',
    motor: product.motorPower || canonical?.motor || '250W BLDC Hub Motor',
    battery: product.batteryCapacity || canonical?.battery || '36V Detachable Lithium-ion',
    brakes: canonical?.brakes || 'Dual Disc Brakes + Auto Cut-off',
    suspension:
      canonical?.suspension ||
      (product.category === 'off-road' ? 'Tough-Terrain Front Suspension' : 'Comfort Fork'),
    wheelSize: canonical?.wheelSize || '26" / 27.5" Alloy Wheels',
    price,
    originalPrice,
    image: resolvedImage,
    badge:
      canonical?.badge ||
      (isLongRange
        ? 'Longest 110 KM Range'
        : product.category === 'off-road'
        ? 'Best Seller Trail'
        : 'Popular Commuter'),
    badgeColor:
      canonical?.badgeColor ||
      (isLongRange
        ? 'bg-emerald-500 text-white'
        : product.category === 'off-road'
        ? 'bg-primary text-white'
        : 'bg-energy text-[#0a1628]'),
    highlights: canonical?.highlights || [
      `${product.motorPower || '250W BLDC Hub Motor'}`,
      `${product.batteryCapacity || 'Detachable Lithium-ion'}`,
      'Dual Disc Brakes + Auto Cut-off',
    ],
  }
}

type LineupFilter = 'all' | 'city-commute' | 'trail' | 'long-range'

const FILTERS: { id: LineupFilter; label: string }[] = [
  { id: 'all', label: 'All models' },
  { id: 'city-commute', label: 'City' },
  { id: 'trail', label: 'Trail & MTB' },
  { id: 'long-range', label: 'Long range' },
]

type LineupCycle = CycleModel & { studio?: StudioImage }

const shortModelName = (name: string) => name.replace(/^Eparv\s+/i, '')
const motorWatts = (motor: string) => {
  const match = motor.match(/(\d{2,4})\s*W\b/i)
  return match ? `${match[1]}W` : motor
}

const segmentClass = (active: boolean) =>
  `cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
    active ? 'bg-foreground text-background shadow-sm' : 'text-muted-foreground hover:text-foreground'
  }`

const CycleImage: React.FC<{ cycle: LineupCycle; sizes: string; className?: string }> = ({
  cycle,
  sizes,
  className,
}) => (
  // eslint-disable-next-line @next/next/no-img-element -- CMS images may live on any storage host
  <img
    src={cycle.studio?.card ?? cycle.image}
    srcSet={cycle.studio ? studioSrcSet(cycle.studio) : undefined}
    sizes={cycle.studio ? sizes : undefined}
    alt={`${cycle.name} electric cycle`}
    width={700}
    height={400}
    loading="lazy"
    decoding="async"
    className={className}
  />
)

export const CycleLineup: React.FC<CycleLineupProps> = ({
  badgeText = 'The lineup',
  title = 'Explore Eparv electric cycles',
  subtitle = 'Five models, one platform: a 250W high-torque hub motor, a detachable lithium battery and a reinforced frame. Pick the one that fits your commute.',
  initialFilter = 'all',
  initialViewMode = 'cards',
  id = 'cycle-lineup',
  className = '',
  hideHeader = false,
  cmsProducts,
}) => {
  const [activeFilter, setActiveFilter] = useState<LineupFilter>(initialFilter)
  const [viewMode, setViewMode] = useState<'cards' | 'compare'>(initialViewMode)

  const cycles = React.useMemo<LineupCycle[]>(() => {
    const withStudio = (cycle: CycleModel, featuredImage?: unknown): LineupCycle => {
      // Keep a genuinely high-resolution CMS upload; otherwise use the cleaned render
      // (this also replaces mislabelled uploads such as spec sheets).
      if (isHighResUpload(featuredImage as Parameters<typeof isHighResUpload>[0], cycle.image)) {
        return cycle
      }
      return { ...cycle, studio: findStudioImage(cycle.slug, cycle.name) }
    }

    if (cmsProducts && cmsProducts.length > 0) {
      return cmsProducts.map((p) => withStudio(mapCmsProductToCycle(p), p?.featuredImage))
    }
    return CYCLE_MODELS.map((c) => withStudio(c))
  }, [cmsProducts])

  const filteredCycles = cycles.filter((m) => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'long-range') return m.rangeKm >= 100
    return m.categorySlug === activeFilter
  })

  const controls = (
    <div className="flex flex-wrap items-center gap-3">
      <div
        role="group"
        aria-label="Filter models"
        className="flex max-w-full overflow-x-auto rounded-full border border-border bg-card p-1 [scrollbar-width:none]"
      >
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={activeFilter === f.id}
            onClick={() => setActiveFilter(f.id)}
            className={segmentClass(activeFilter === f.id)}
          >
            {f.label}
            {f.id === 'all' && <span className="ml-1 opacity-60">{cycles.length}</span>}
          </button>
        ))}
      </div>

      <div role="group" aria-label="View" className="flex rounded-full border border-border bg-card p-1">
        <button
          type="button"
          aria-pressed={viewMode === 'cards'}
          onClick={() => setViewMode('cards')}
          className={`${segmentClass(viewMode === 'cards')} inline-flex items-center gap-1.5`}
        >
          <LayoutGrid className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Cards</span>
          <span className="sr-only sm:hidden">Card view</span>
        </button>
        <button
          type="button"
          aria-pressed={viewMode === 'compare'}
          onClick={() => setViewMode('compare')}
          className={`${segmentClass(viewMode === 'compare')} inline-flex items-center gap-1.5`}
        >
          <Table className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Compare</span>
          <span className="sr-only sm:hidden">Compare view</span>
        </button>
      </div>
    </div>
  )

  return (
    <section
      id={id}
      aria-labelledby={hideHeader ? undefined : `${id}-heading`}
      className={`relative bg-background py-20 sm:py-24 ${className}`}
    >
      <div className="container">
        {!hideHeader && (
          <SectionHeader
            id={`${id}-heading`}
            eyebrow={badgeText}
            title={title}
            description={subtitle}
            align="left"
            actions={controls}
            className="mb-10 lg:mb-12"
          />
        )}

        {filteredCycles.length === 0 && (
          <p className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            No models match this filter yet.{' '}
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="cursor-pointer font-medium text-primary hover:underline"
            >
              Show all models
            </button>
          </p>
        )}

        {/* ── Cards ── */}
        {viewMode === 'cards' && filteredCycles.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCycles.map((cycle) => {
              const href = `/electric-cycles/${cycle.slug}`
              const specs = [
                { icon: Route, label: 'Range', value: cycle.range },
                { icon: Zap, label: 'Motor', value: motorWatts(cycle.motor) },
                { icon: Gauge, label: 'Top speed', value: cycle.topSpeed },
              ]
              return (
                <article
                  key={cycle.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-foreground/15 hover:shadow-[0_28px_50px_-30px_rgba(10,35,55,0.45)]"
                >
                  <Link
                    href={href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block bg-[radial-gradient(120%_100%_at_50%_30%,#ffffff_0%,#f1f5f8_60%,#e5ecf1_100%)]"
                  >
                    <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#0a6e96] ring-1 ring-black/5">
                      {cycle.badge}
                    </span>
                    <div className="aspect-[7/4] px-6 pt-10 pb-3">
                      <CycleImage
                        cycle={cycle}
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {cycle.category}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-foreground">
                      <Link href={href} className="transition-colors hover:text-primary">
                        {cycle.name}
                      </Link>
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {cycle.tagline}
                    </p>

                    <dl className="mt-5 grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-card/60">
                      {specs.map(({ icon: Icon, label, value }) => (
                        <div key={label} className="min-w-0 px-2 py-3 text-center">
                          <dt className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground">
                            <Icon className="size-3 text-primary" aria-hidden="true" />
                            {label}
                          </dt>
                          <dd className="mt-0.5 truncate text-sm font-semibold text-foreground" title={value}>
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-auto pt-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs text-muted-foreground">Starting at</span>
                        <span className="text-xl font-bold tracking-tight text-foreground">
                          {cycle.price}
                        </span>
                        {cycle.originalPrice && (
                          <s className="text-sm text-muted-foreground">{cycle.originalPrice}</s>
                        )}
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <ContactLink
                          kind="whatsapp"
                          placement="lineup_card"
                          context={{ model: cycle.name }}
                          aria-label={`Ask about ${cycle.name} on WhatsApp`}
                          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#15803d] text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                        >
                          <MessageCircle className="size-4" aria-hidden="true" />
                          WhatsApp
                        </ContactLink>
                        <Link
                          href={href}
                          aria-label={`View ${cycle.name} details`}
                          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-border text-sm font-medium text-foreground transition-colors hover:border-foreground/25 hover:bg-muted"
                        >
                          Details
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}

            {activeFilter === 'all' && (
              <div className="flex flex-col justify-between rounded-2xl border border-dashed border-primary/30 bg-primary/[0.04] p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    Need help choosing?
                  </p>
                  <p className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                    Compare every model side by side, or ask our team for a recommendation.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Tell us your daily distance and terrain — we&apos;ll suggest the right range,
                    frame and battery for you.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('compare')}
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-foreground px-4 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                  >
                    <Table className="size-4" aria-hidden="true" />
                    Compare specs
                  </button>
                  <ContactLink
                    kind="whatsapp"
                    placement="lineup_help"
                    message="Hi Eparv, please help me choose the right electric cycle for my daily commute."
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#15803d] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Ask on WhatsApp
                  </ContactLink>
                  <ContactLink
                    kind="call"
                    placement="lineup_help"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <Phone className="size-4 text-primary" aria-hidden="true" />
                    Call an expert
                  </ContactLink>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Compare ── */}
        {viewMode === 'compare' && filteredCycles.length > 0 && (
          <div className="overflow-hidden rounded-2xl border border-border bg-background">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Side-by-side comparison of Eparv electric cycles</caption>
                <thead>
                  <tr className="border-b border-border">
                    <th
                      scope="col"
                      className="sticky left-0 z-10 min-w-[140px] bg-background p-4 text-xs font-medium uppercase tracking-wider text-muted-foreground sm:p-5"
                    >
                      Model
                    </th>
                    {filteredCycles.map((c) => (
                      <th key={c.id} scope="col" className="min-w-[180px] p-4 align-bottom sm:p-5">
                        <div className="mb-3 flex h-20 w-36 items-center justify-center rounded-xl bg-[#f1f5f8]">
                          {/* eslint-disable-next-line @next/next/no-img-element -- see CycleImage */}
                          <img
                            src={c.studio?.thumb ?? c.image}
                            alt=""
                            width={140}
                            height={80}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain mix-blend-multiply"
                          />
                        </div>
                        <span className="block text-base font-semibold text-foreground">
                          {shortModelName(c.name)}
                        </span>
                        <span className="text-sm font-medium text-muted-foreground">{c.price}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(
                    [
                      ['Range (PAS)', (c: LineupCycle) => c.range],
                      ['Motor', (c: LineupCycle) => c.motor],
                      ['Battery', (c: LineupCycle) => c.battery],
                      ['Brakes', (c: LineupCycle) => c.brakes],
                      ['Suspension', (c: LineupCycle) => c.suspension],
                      ['Wheels / tyres', (c: LineupCycle) => c.wheelSize],
                      ['Best for', (c: LineupCycle) => c.idealFor],
                    ] as const
                  ).map(([label, get]) => (
                    <tr key={label}>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-background p-4 text-xs font-medium uppercase tracking-wider text-muted-foreground sm:p-5"
                      >
                        {label}
                      </th>
                      {filteredCycles.map((c) => (
                        <td key={c.id} className="p-4 text-foreground sm:p-5">
                          {get(c)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="sticky left-0 z-10 bg-background p-4 sm:p-5">
                      <span className="sr-only">Actions</span>
                    </th>
                    {filteredCycles.map((c) => (
                      <td key={c.id} className="p-4 sm:p-5">
                        <Link
                          href={`/electric-cycles/${c.slug}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                          View {shortModelName(c.name)}
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
