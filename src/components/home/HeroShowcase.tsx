'use client'

import Link from 'next/link'
import React, { useMemo, useState } from 'react'
import {
  ArrowRight,
  BatteryCharging,
  CalendarCheck,
  Gauge,
  MapPin,
  ShieldCheck,
  Wallet,
  Zap,
} from 'lucide-react'

import { isClaimVerified } from '@/data/claims'
import { STUDIO_IMAGES, findStudioImage, isHighResUpload } from '@/data/studioImages'
import { cn } from '@/utilities/ui'

import { mapCmsProductToCycle } from './CycleLineup'

export interface HeroModel {
  id: string
  name: string
  slug: string
  tagline: string
  category: string
  range: string
  topSpeed: string
  motor: string
  battery: string
  image: string
  /** Small render for the model switcher; falls back to `image`. */
  thumb?: string
  alt: string
  accentColor: string
  badge: string
  startingPrice?: string
}

/**
 * Studio renders built by `scripts/build-hero-images.mjs`: background cleaned,
 * catalogue labels removed, Lanczos-upscaled to 1400×800 and centred on white so
 * they blend into the light product stage with `mix-blend-multiply`.
 */
const HERO_MODELS: HeroModel[] = [
  {
    id: 'visalka',
    name: 'Eparv Visalka',
    slug: 'eparv-visalka',
    tagline: 'Built to dominate every terrain with high-tensile power',
    category: 'Off-Road / Trail MTB',
    range: '60 km',
    topSpeed: '25 km/h',
    motor: '250W High-Torque BLDC',
    battery: '36V Detachable Li-ion',
    image: STUDIO_IMAGES.visalka.src,
    thumb: STUDIO_IMAGES.visalka.thumb,
    alt: 'Eparv Visalka electric cycle side profile',
    accentColor: '#13a5de',
    badge: 'Popular All-Terrain',
  },
  {
    id: 'panther',
    name: 'Eparv Panther',
    slug: 'eparv-panther',
    tagline: 'Stealth urban performance with featherlight alloy agility',
    category: 'City Commuter',
    range: '55 km',
    topSpeed: '25 km/h',
    motor: '250W BLDC Hub Motor',
    battery: '36V Quick-Charge Battery',
    image: STUDIO_IMAGES.panther.src,
    thumb: STUDIO_IMAGES.panther.thumb,
    alt: 'Eparv Panther electric cycle stealth black finish',
    accentColor: '#faa435',
    badge: 'Best for Daily Office Commute',
    startingPrice: '₹21,000',
  },
  {
    id: 'lahari',
    name: 'Eparv Lahari',
    slug: 'eparv-lahari',
    tagline: 'Unstoppable 110 km long-distance touring and adventure',
    category: 'Long-Range Cruiser',
    range: '110 km',
    topSpeed: '25 km/h',
    motor: '250W High-Efficiency BLDC',
    battery: '36V Extended Capacity',
    image: STUDIO_IMAGES.lahari.src,
    thumb: STUDIO_IMAGES.lahari.thumb,
    alt: 'Eparv Lahari long range electric cycle',
    accentColor: '#10b981',
    badge: 'Longest 110 KM Range',
  },
  {
    id: 'savitri',
    name: 'Eparv Savitri',
    slug: 'eparv-savitri',
    tagline: 'Classic comfort roadster with modern electric endurance',
    category: 'Comfort Roadster',
    range: '110 km',
    topSpeed: '25 km/h',
    motor: '250W BLDC Motor',
    battery: '36V Detachable Pack',
    image: STUDIO_IMAGES.savitri.src,
    thumb: STUDIO_IMAGES.savitri.thumb,
    alt: 'Eparv Savitri classic electric cycle',
    accentColor: '#38bdf8',
    badge: 'Classic City Comfort',
  },
  {
    id: 'satya',
    name: 'Eparv Satya',
    slug: 'eparv-satya',
    tagline: 'Rugged frame and all-weather endurance for Indian roads',
    category: 'Rugged MTB',
    range: '55 km',
    topSpeed: '25 km/h',
    motor: '250W BLDC Motor',
    battery: '36V Li-ion Key Lock',
    image: STUDIO_IMAGES.satya.src,
    thumb: STUDIO_IMAGES.satya.thumb,
    alt: 'Eparv Satya rugged trail electric cycle',
    accentColor: '#a855f7',
    badge: 'Heavy-Duty Explorer',
  },
]

type CmsProductLike = {
  featuredImage?: { url?: string | null; width?: number | null } | number | string | null
} & Record<string, unknown>

export interface HeroShowcaseProps {
  cmsProducts?: CmsProductLike[]
}

/** Warm the browser cache so switching models swaps the stage image instantly. */
const prefetchImage = (src: string) => {
  if (typeof window === 'undefined') return
  const img = new window.Image()
  img.decoding = 'async'
  img.src = src
}

const shortName = (name: string) => name.replace(/^Eparv\s+/i, '')

const matchHeroModel = (slug: string, name: string): HeroModel | undefined => {
  const s = slug.toLowerCase()
  const n = name.toLowerCase()
  return HERO_MODELS.find(
    (h) =>
      s.includes(h.id) ||
      n.includes(shortName(h.name).toLowerCase()) ||
      (h.id === 'visalka' && /visak|visal/.test(`${s} ${n}`)),
  )
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ cmsProducts }) => {
  const models = useMemo<HeroModel[]>(() => {
    if (!cmsProducts || cmsProducts.length === 0) return HERO_MODELS

    return cmsProducts.map((product) => {
      const cycle = mapCmsProductToCycle(product)
      const canonical = matchHeroModel(cycle.slug, cycle.name)
      // Prefer a CMS photo only when it is genuinely high resolution; otherwise the
      // cleaned studio render keeps the hero crisp.
      const studio = isHighResUpload(product.featuredImage, cycle.image)
        ? undefined
        : findStudioImage(cycle.slug, cycle.name)

      return {
        id: cycle.id,
        name: cycle.name,
        slug: cycle.slug,
        tagline: cycle.tagline,
        category: cycle.category,
        range: cycle.range,
        topSpeed: cycle.topSpeed,
        motor: cycle.motor,
        battery: cycle.battery,
        image: studio?.src ?? cycle.image,
        thumb: studio?.thumb ?? cycle.image,
        alt: `${cycle.name} electric cycle side profile`,
        accentColor: canonical?.accentColor ?? '#13a5de',
        badge: cycle.badge,
        startingPrice: cycle.price,
      }
    })
  }, [cmsProducts])

  const [activeId, setActiveId] = useState<string | null>(null)
  const activeModel = models.find((m) => m.id === activeId) ?? models[0] ?? HERO_MODELS[0]
  const activeShortName = shortName(activeModel.name)

  const highlights = [
    { icon: Wallet, label: 'Running cost', value: '₹0.05 / km' },
    isClaimVerified('noLicenseRto')
      ? { icon: ShieldCheck, label: 'Licence & RTO', value: 'Not required' }
      : { icon: ShieldCheck, label: 'Compliance', value: 'CMVR · under 250W' },
    isClaimVerified('frame5yr')
      ? { icon: BatteryCharging, label: 'Frame warranty', value: '5 years' }
      : { icon: BatteryCharging, label: 'Warranty', value: 'Factory backed' },
  ]

  const motorWatts = activeModel.motor.match(/(\d{2,4})\s*W\b/i)?.[1]
  const specs = [
    { icon: Gauge, label: 'Range', value: activeModel.range },
    { icon: Zap, label: 'Motor', value: motorWatts ? `${motorWatts}W BLDC` : activeModel.motor },
    { icon: BatteryCharging, label: 'Battery', value: activeModel.battery },
    { icon: ShieldCheck, label: 'Top speed', value: activeModel.topSpeed },
  ]

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-clip bg-gradient-to-b from-card via-background to-background"
    >
      {/* Quiet backdrop: one soft brand glow and a faint dot grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-48 right-[-12%] h-[560px] w-[560px] rounded-full bg-primary/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35] [mask-image:linear-gradient(to_bottom,black,transparent_75%)] dark:opacity-[0.12]"
          style={{
            backgroundImage: 'radial-gradient(rgba(15,40,60,0.18) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>

      <div className="container relative pt-10 pb-24 sm:pt-14 lg:pt-16 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* ── Copy ─────────────────────────────────────────── */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary sm:text-xs">
              <span className="size-1.5 rounded-full bg-energy" aria-hidden="true" />
              Electric cycles · Engineered for India
            </p>

            <h1
              id="hero-heading"
              className="mt-6 text-[2.75rem] font-bold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl xl:text-[4.5rem]"
            >
              Ride further.
              <br />
              <span className="text-primary">Spend less.</span>
              <br />
              Emit nothing.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Smart electric mobility for everyday India — high-torque 250W BLDC motors, 55 to
              110 km of range and zero petrol bills.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`/electric-cycles/${activeModel.slug}`}
                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_rgba(19,165,222,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
              >
                Explore {activeShortName}
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={`/book-test-ride?model=${activeModel.slug}`}
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-background px-6 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-muted focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
              >
                <CalendarCheck className="size-4 text-primary" aria-hidden="true" />
                Book a free test ride
              </Link>
            </div>

            <Link
              href="/dealers"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <MapPin className="size-4" aria-hidden="true" />
              Find a dealer near you
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
              {highlights.map(({ icon: Icon, label, value }) => (
                <div key={label} className="min-w-0">
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Icon className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground sm:text-[15px]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ── Product stage ────────────────────────────────── */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-7">
            <div className="relative overflow-clip rounded-[1.75rem] border border-black/[0.06] bg-[radial-gradient(120%_95%_at_50%_30%,#ffffff_0%,#f2f6f9_55%,#e4ebf1_100%)] shadow-[0_40px_80px_-40px_rgba(10,35,55,0.45)]">
              {/* Oversized model name watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[22%] select-none text-center text-[clamp(3.5rem,10vw,8.5rem)] font-black uppercase leading-none tracking-[-0.06em] text-[#0b2233]/[0.045]"
              >
                {activeShortName}
              </span>

              <div className="relative flex items-start justify-between gap-4 p-5 sm:p-7">
                <div className="min-w-0">
                  {activeModel.badge && (
                    <span className="inline-flex items-center rounded-full bg-[#13a5de]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0a6e96]">
                      {activeModel.badge}
                    </span>
                  )}
                  <p className="mt-2 truncate text-xl font-bold tracking-tight text-[#0b1620] sm:text-2xl">
                    {activeModel.name}
                  </p>
                  <p className="text-sm text-[#5b6b78]">{activeModel.category}</p>
                </div>
                {activeModel.startingPrice && (
                  <div className="shrink-0 text-right">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#5b6b78]">
                      Starting at
                    </p>
                    <p className="text-xl font-bold tracking-tight text-[#0b1620] sm:text-2xl">
                      {activeModel.startingPrice}
                    </p>
                  </div>
                )}
              </div>

              <div className="relative mx-auto -mt-2 aspect-[7/4] w-full max-w-[680px] px-4 sm:px-8">
                {/* eslint-disable-next-line @next/next/no-img-element -- CMS images may live on any storage host */}
                <img
                  key={activeModel.id}
                  src={activeModel.image}
                  alt={activeModel.alt}
                  width={1400}
                  height={800}
                  fetchPriority="high"
                  decoding="async"
                  className={cn(
                    'h-full w-full object-contain mix-blend-multiply',
                    // Animate only on a user switch: fading the first paint would delay LCP.
                    activeId !== null && 'animate-in fade-in zoom-in-95 duration-500',
                  )}
                />
              </div>

              {/* 2 columns on phones and in the narrower lg stage, 4 where there is room */}
              <ul
                aria-label={`${activeModel.name} key specifications`}
                className="relative grid grid-cols-2 border-t border-black/[0.06] bg-white/70 backdrop-blur sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
              >
                {specs.map(({ icon: Icon, label, value }, i) => (
                  <li
                    key={label}
                    className={cn(
                      'flex min-w-0 items-center gap-3 border-black/[0.06] px-4 py-4 sm:px-5',
                      i % 2 === 1 && 'border-l',
                      i >= 2 && 'border-t sm:border-t-0 lg:border-t xl:border-t-0',
                      i === 2 && 'sm:border-l lg:border-l-0 xl:border-l',
                    )}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#13a5de]/10 text-[#0a8fc2]">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#5b6b78]">
                        {label}
                      </p>
                      <p className="truncate text-sm font-semibold text-[#0b1620]" title={value}>
                        {value}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Model switcher */}
            {models.length > 1 && (
              <div
                role="group"
                aria-label="Choose a model"
                className="mt-4 flex snap-x gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {models.map((m) => {
                  const selected = m.id === activeModel.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveId(m.id)}
                      onPointerEnter={() => prefetchImage(m.image)}
                      onFocus={() => prefetchImage(m.image)}
                      className={cn(
                        'group flex min-w-[7.5rem] flex-1 snap-start cursor-pointer flex-col items-center rounded-2xl border bg-white px-2.5 pt-1.5 pb-2.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25',
                        selected
                          ? 'border-[#13a5de] shadow-[0_8px_24px_-12px_rgba(19,165,222,0.8)]'
                          : 'border-black/[0.07] hover:-translate-y-0.5 hover:border-black/15 hover:shadow-md',
                      )}
                    >
                      <span className="block aspect-[7/4] w-full">
                        {/* eslint-disable-next-line @next/next/no-img-element -- see main stage image */}
                        <img
                          src={m.thumb ?? m.image}
                          alt=""
                          width={140}
                          height={80}
                          decoding="async"
                          fetchPriority="low"
                          className={cn(
                            'h-full w-full object-contain mix-blend-multiply transition-opacity',
                            selected ? 'opacity-100' : 'opacity-75 group-hover:opacity-100',
                          )}
                        />
                      </span>
                      <span
                        className={cn(
                          'text-xs font-semibold',
                          selected ? 'text-[#0a8fc2]' : 'text-[#0b1620]',
                        )}
                      >
                        {shortName(m.name)}
                      </span>
                      {m.startingPrice && (
                        <span className="text-[11px] text-[#5b6b78]">{m.startingPrice}</span>
                      )}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
