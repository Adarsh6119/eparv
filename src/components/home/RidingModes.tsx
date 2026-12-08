'use client'

import React, { useId, useState } from 'react'
import { BatteryCharging, Check, Gauge, Route } from 'lucide-react'

import { isClaimVerified } from '@/data/claims'
import { cn } from '@/utilities/ui'

import { SectionHeader } from './SectionHeader'

interface ModeInfo {
  id: string
  title: string
  shortName: string
  subtitle: string
  description: string
  effortLevel: string
  effortPercent: number
  topSpeed: string
  maxRange: string
  batteryDrain: string
  bestFor: string
  features: string[]
}

const MODES: ModeInfo[] = [
  {
    id: 'throttle',
    title: 'Throttle mode',
    shortName: 'Twist & go',
    subtitle: '100% electric — no pedalling needed',
    description:
      'Turn the twist throttle and ride off like a scooter. Smooth 250W acceleration carries you forward without breaking a sweat.',
    effortLevel: 'Effortless',
    effortPercent: 0,
    topSpeed: '25 km/h',
    maxRange: 'Up to 50 km',
    batteryDrain: 'Standard',
    bestFor: 'Daily traffic, office commutes in formal clothes',
    features: [
      'Instant hub torque from standstill',
      'Twist throttle with safety cut-off',
      isClaimVerified('noLicenseRto')
        ? 'No licence or registration required by law'
        : 'Built within CMVR 250W / 25 km/h limits',
    ],
  },
  {
    id: 'pas',
    title: '5-level pedal assist',
    shortName: 'Pedal assist',
    subtitle: 'Multiplies your leg power by up to 3×',
    description:
      'Cadence sensors detect when you pedal and add electric boost seamlessly. Choose from five assist levels to flatten every flyover and bridge.',
    effortLevel: 'Very light',
    effortPercent: 25,
    topSpeed: '25 km/h',
    maxRange: 'Up to 110 km',
    batteryDrain: 'Most efficient',
    bestFor: 'Long distances, steep flyovers, headwinds',
    features: [
      '5 adjustable assist levels',
      'Stretches battery range up to 110 km',
      'Smooth power ramp-up without jerks',
    ],
  },
  {
    id: 'manual',
    title: 'Pedal-only mode',
    shortName: 'Manual',
    subtitle: 'A classic bicycle ride for fitness',
    description:
      'Switch the assist off and pedal like a traditional geared cycle — ideal for your morning workout.',
    effortLevel: 'Full workout',
    effortPercent: 100,
    topSpeed: 'Rider powered',
    maxRange: 'Unlimited',
    batteryDrain: 'None',
    bestFor: 'Morning cardio, weekend fitness rides',
    features: [
      'Zero battery consumption',
      'Low-friction sealed bottom bracket',
      'Keep riding even with a flat battery',
    ],
  },
  {
    id: 'walk',
    title: '6 km/h walk assist',
    shortName: 'Walk assist',
    subtitle: 'Roll up ramps and slopes without pushing',
    description:
      'Hold the button and the cycle moves forward at a gentle 6 km/h walking pace — no more struggling up basement or mall ramps.',
    effortLevel: 'Guiding only',
    effortPercent: 5,
    topSpeed: '6 km/h',
    maxRange: 'As needed',
    batteryDrain: 'Minimal',
    bestFor: 'Basement ramps, footbridges, crowded markets',
    features: [
      'Gentle 6 km/h walking-speed assist',
      'Stops the cycle rolling back on inclines',
      'One-touch thumb button',
    ],
  },
]

export const RidingModes: React.FC = () => {
  const [activeId, setActiveId] = useState(MODES[0].id)
  const activeMode = MODES.find((m) => m.id === activeId) ?? MODES[0]
  const baseId = useId()

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + MODES.length) % MODES.length
    setActiveId(MODES[next].id)
    document.getElementById(`${baseId}-tab-${MODES[next].id}`)?.focus()
  }

  const metrics = [
    { icon: Gauge, label: 'Assisted speed', value: activeMode.topSpeed },
    { icon: Route, label: 'Expected range', value: activeMode.maxRange },
    { icon: BatteryCharging, label: 'Battery use', value: activeMode.batteryDrain },
  ]

  return (
    <section aria-labelledby="modes-heading" className="bg-background py-20 sm:py-24">
      <div className="container">
        <SectionHeader
          id="modes-heading"
          eyebrow="Riding modes"
          title={
            <>
              One cycle. <SectionHeader.Accent>Four ways to ride.</SectionHeader.Accent>
            </>
          }
          description="A sweat-free commute, a morning workout or a long assisted ride — switch styles at the press of a button."
          className="mb-10"
        />

        <div className="mb-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Riding modes"
            className="flex max-w-full overflow-x-auto rounded-full border border-border bg-card p-1 [scrollbar-width:none]"
          >
            {MODES.map((mode, i) => {
              const selected = mode.id === activeMode.id
              return (
                <button
                  key={mode.id}
                  id={`${baseId}-tab-${mode.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(mode.id)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={cn(
                    'cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:px-5',
                    selected
                      ? 'bg-foreground text-background shadow-sm'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {mode.shortName}
                </button>
              )
            })}
          </div>
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeMode.id}`}
          className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-border bg-background lg:grid-cols-5"
        >
          <div className="p-6 sm:p-10 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {activeMode.title}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {activeMode.subtitle}
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{activeMode.description}</p>

            <ul className="mt-6 space-y-3">
              {activeMode.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm text-foreground">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {feat}
                </li>
              ))}
            </ul>

            <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Best for: </span>
              {activeMode.bestFor}
            </p>
          </div>

          <div className="border-t border-border bg-card/60 p-6 sm:p-10 lg:col-span-2 lg:border-l lg:border-t-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Mode profile
            </p>

            <div className="mt-6">
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-muted-foreground">Rider effort</span>
                <span className="font-semibold text-foreground">{activeMode.effortLevel}</span>
              </div>
              <div
                className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted"
                role="meter"
                aria-label="Rider effort"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={activeMode.effortPercent}
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-500"
                  style={{ width: `${Math.max(activeMode.effortPercent, 3)}%` }}
                />
              </div>
            </div>

            <dl className="mt-6 divide-y divide-border">
              {metrics.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon className="size-4 text-primary" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="text-sm font-semibold text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
