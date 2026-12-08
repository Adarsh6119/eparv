'use client'

import React from 'react'
import { FileCheck2, ShieldCheck, Truck, Umbrella, Wrench } from 'lucide-react'

import { isClaimVerified } from '@/data/claims'
import { cn } from '@/utilities/ui'

const STATS = [
  { value: '250W', label: 'BLDC hub motor', sub: 'Instant pickup' },
  { value: '55–110 km', label: 'Range options', sub: 'On a single charge' },
  { value: '2–4 hrs', label: 'Home charging', sub: 'Standard 5A socket' },
  { value: '110–140 kg', label: 'Payload capacity', sub: 'Reinforced frame' },
]

export interface TrustBadgesProps {
  /** Pull the stats card up over the bottom of the preceding hero. Only use directly below a hero. */
  overlap?: boolean
}

export const TrustBadges: React.FC<TrustBadgesProps> = ({ overlap = false }) => {
  const verifiedLicense = isClaimVerified('noLicenseRto')
  const verifiedFrame = isClaimVerified('frame5yr')
  const verifiedIp65 = isClaimVerified('ip65')

  const trustItems = [
    {
      icon: ShieldCheck,
      title: verifiedFrame ? '5-year frame warranty' : 'Factory-direct warranty',
      description: verifiedFrame
        ? 'Tensile steel & alloy durability guarantee'
        : 'Covers frame, motor and battery',
    },
    {
      icon: FileCheck2,
      title: verifiedLicense ? 'No licence or RTO needed' : 'CMVR low-speed design',
      description: verifiedLicense
        ? 'Compliant with 25 km/h e-cycle rules'
        : 'Built within 250W and 25 km/h limits',
    },
    {
      icon: Umbrella,
      title: verifiedIp65 ? 'IP65 water & dust resistant' : 'Weather-sealed electronics',
      description: verifiedIp65
        ? 'Certified for heavy monsoon riding'
        : 'Sealed wiring and hub-motor casing',
    },
    {
      icon: Truck,
      title: '95% pre-assembled',
      description: 'Ready to ride in about 10 minutes',
    },
    {
      icon: Wrench,
      title: 'Authorised dealer network',
      description: 'Showroom partners & genuine spares',
    },
  ]

  return (
    <section
      aria-label="Eparv at a glance"
      className={cn('container relative z-20 mb-6', overlap ? '-mt-12 sm:-mt-16' : 'mt-16')}
    >
      <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-background shadow-[0_30px_60px_-35px_rgba(10,35,55,0.35)] md:grid-cols-4">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={cn(
              'flex flex-col px-5 py-6 sm:px-7 sm:py-7',
              i % 2 === 1 && 'border-l border-border',
              i >= 2 && 'border-t border-border md:border-t-0',
              i === 2 && 'md:border-l',
            )}
          >
            <dt className="order-2 mt-1 text-sm font-medium text-foreground">{stat.label}</dt>
            <dd className="order-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {stat.value}
            </dd>
            <dd className="order-3 mt-0.5 text-xs text-muted-foreground">{stat.sub}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
        {trustItems.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-[18px]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
