'use client'

import React, { useId, useState } from 'react'
import { Battery, Check, Cpu, Gauge, Layers, Shield, Zap } from 'lucide-react'

import { isClaimVerified } from '@/data/claims'
import { STUDIO_IMAGES } from '@/data/studioImages'
import { cn } from '@/utilities/ui'

import { SectionHeader } from './SectionHeader'

interface TechFeature {
  id: string
  title: string
  highlight: string
  icon: React.ComponentType<{ className?: string }>
  badge: string
  specs: string[]
  description: string
  image: string
  /** Full-bike renders fill the stage; small close-up photos are shown at native size. */
  imageKind: 'bike' | 'detail'
}

const ip65 = isClaimVerified('ip65')
const motor24m = isClaimVerified('motor24m')
const frame5yr = isClaimVerified('frame5yr')

const TECH_FEATURES: TechFeature[] = [
  {
    id: 'motor',
    title: '250W BLDC hub motor',
    highlight: 'Instant 45 Nm torque, whisper-quiet',
    icon: Zap,
    badge: ip65 ? 'IP65 rated' : 'Sealed hub motor',
    specs: [
      '250W continuous power',
      '45 Nm peak torque',
      'Brushless & maintenance-free',
      motor24m ? '24-month motor warranty' : 'Factory motor warranty',
    ],
    description:
      'Tuned for stop-and-go city traffic and steep flyover climbs. The brushless hub motor delivers power the moment you twist the throttle or turn the pedals.',
    image: STUDIO_IMAGES.panther.card,
    imageKind: 'bike',
  },
  {
    id: 'battery',
    title: 'Detachable Li-ion battery',
    highlight: 'Charge at home or office in 2–3 hours',
    icon: Battery,
    badge: 'Grade-A cells',
    specs: ['36V high-energy pack', '2–3 hr charging', 'Key-lock anti-theft', 'Smart BMS protection'],
    description:
      'No charging station needed. Unlock the battery, carry it to your flat or desk and plug it into any standard 5A socket — just like a laptop.',
    image: '/visakka-images/03-visakka-battery-closeup.png',
    imageKind: 'detail',
  },
  {
    id: 'brakes',
    title: 'Dual disc brakes with cut-off',
    highlight: 'Confident stopping with an electronic fail-safe',
    icon: Shield,
    badge: 'Wet-weather safe',
    specs: ['160 mm dual rotors', '0.1 s motor cut-off', 'High heat dissipation', 'All-weather pads'],
    description:
      'Touching either brake lever cuts power to the motor within 100 ms, for controlled, skid-free stops — even in a monsoon downpour.',
    image: STUDIO_IMAGES.visalka.card,
    imageKind: 'bike',
  },
  {
    id: 'display',
    title: 'Digital LCD cockpit',
    highlight: 'Readable even in harsh afternoon sun',
    icon: Gauge,
    badge: 'Day & night display',
    specs: ['Live speedometer', 'Battery level meter', '5-level PAS selector', 'LED lamp switch'],
    description:
      'Speed, trip distance and battery level at a glance, plus one-click headlamp control on a weather-resistant console.',
    image: '/panther-images/04-panther-handlebar-closeup.png',
    imageKind: 'detail',
  },
  {
    id: 'suspension',
    title: 'Front suspension fork',
    highlight: 'Smooths out potholes, gravel and speed humps',
    icon: Layers,
    badge: '80 mm travel',
    specs: ['80 mm damping travel', 'Preload adjustment', 'Alloy crown & stanchions', 'Less wrist fatigue'],
    description:
      'The fork absorbs shocks from potholes, speed breakers and unpaved roads, so your wrists and shoulders don’t have to.',
    image: STUDIO_IMAGES.lahari.card,
    imageKind: 'bike',
  },
  {
    id: 'frame',
    title: 'Reinforced 150 kg chassis',
    highlight: frame5yr
      ? 'Tensile steel & alloy with a 5-year warranty'
      : 'High-tensile steel & alloy, built for heavy loads',
    icon: Cpu,
    badge: frame5yr ? '60-month warranty' : '150 kg rated',
    specs: ['150 kg load tested', 'Multi-coat anti-rust finish', 'Precision-welded joints', 'Rear-carrier ready'],
    description:
      'Structurally tested to carry a rider plus heavy cargo up to 150 kg without flex, and protected by a corrosion-resistant powder coat.',
    image: STUDIO_IMAGES.savitri.card,
    imageKind: 'bike',
  },
]

export const TechAnatomy: React.FC = () => {
  const [selectedId, setSelectedId] = useState(TECH_FEATURES[0].id)
  const selected = TECH_FEATURES.find((f) => f.id === selectedId) ?? TECH_FEATURES[0]
  const baseId = useId()

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const step = e.key === 'ArrowDown' ? 1 : -1
    const next = TECH_FEATURES[(index + step + TECH_FEATURES.length) % TECH_FEATURES.length]
    setSelectedId(next.id)
    document.getElementById(`${baseId}-tab-${next.id}`)?.focus()
  }

  return (
    <section
      aria-labelledby="tech-heading"
      className="border-y border-border/60 bg-card/50 py-20 sm:py-24"
    >
      <div className="container">
        <SectionHeader
          id="tech-heading"
          eyebrow="Engineering"
          title={
            <>
              Built for the realities of <SectionHeader.Accent>Indian roads</SectionHeader.Accent>
            </>
          }
          description="45°C summers, waterlogged monsoon streets, steep flyovers and potholes — every component is chosen to keep going."
          className="mb-12 lg:mb-14"
        />

        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Components"
            className="flex flex-col gap-1.5 lg:col-span-5"
          >
            {TECH_FEATURES.map((feat, i) => {
              const isSelected = feat.id === selected.id
              return (
                <button
                  key={feat.id}
                  id={`${baseId}-tab-${feat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedId(feat.id)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={cn(
                    'group relative flex w-full cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
                    isSelected
                      ? 'border-border bg-background shadow-[0_12px_30px_-20px_rgba(10,35,55,0.45)]'
                      : 'border-transparent hover:bg-background/70',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                      isSelected ? 'bg-primary text-white' : 'bg-background text-muted-foreground ring-1 ring-border',
                    )}
                  >
                    <feat.icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-foreground">
                      {feat.title}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                      {feat.highlight}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${selected.id}`}
            className="overflow-hidden rounded-3xl border border-border bg-background lg:col-span-7"
          >
            <div className="flex aspect-[16/8] items-center justify-center bg-[radial-gradient(120%_100%_at_50%_30%,#ffffff_0%,#f1f5f8_60%,#e5ecf1_100%)] px-8 py-6">
              {/* eslint-disable-next-line @next/next/no-img-element -- static asset of mixed sizes */}
              <img
                key={selected.id}
                src={selected.image}
                alt={selected.title}
                loading="lazy"
                decoding="async"
                className={cn(
                  'object-contain mix-blend-multiply animate-in fade-in duration-300',
                  selected.imageKind === 'bike' ? 'h-full w-full' : 'max-h-full max-w-[260px]',
                )}
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {selected.badge}
                </span>
              </div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">{selected.highlight}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{selected.description}</p>

              <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {selected.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5 text-sm text-foreground">
                    <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
