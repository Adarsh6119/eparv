import Link from 'next/link'
import React from 'react'
import { ArrowRight, Bike, CalendarCheck, PackageCheck, PlugZap, ShieldCheck } from 'lucide-react'

import { isClaimVerified } from '@/data/claims'

import { SectionHeader } from './SectionHeader'

const frame5yr = isClaimVerified('frame5yr')
const fullWarrantyClaims = frame5yr && isClaimVerified('motor24m') && isClaimVerified('noLicenseRto')

const STEPS = [
  {
    title: 'Choose your model',
    subtitle: 'Online, or on a free test ride',
    description:
      'Compare range, motor and frame style online — or book a free 20-minute test ride at home or at your nearest authorised dealer.',
    icon: Bike,
  },
  {
    title: 'Doorstep delivery',
    subtitle: '95% pre-assembled, toolkit included',
    description:
      'Your cycle arrives in a heavy-duty carton. Straighten the handlebar, fit the pedals with the included tool and you are ready.',
    icon: PackageCheck,
  },
  {
    title: 'Charge from any 5A socket',
    subtitle: 'No special charger or setup',
    description:
      'Detach the key-locked battery and plug it in at home or work. A full 0–100% charge takes 2–3 hours and costs under ₹3.50.',
    icon: PlugZap,
  },
  {
    title: frame5yr ? 'Ride with 5 years of cover' : 'Ride with peace of mind',
    subtitle: 'Warranty and service support',
    description: fullWarrantyClaims
      ? 'Skip traffic with zero emissions, zero petrol and zero RTO paperwork — backed by a 60-month frame and 24-month motor warranty.'
      : 'Skip traffic with zero emissions and zero petrol spend — backed by a factory warranty, technical support and genuine spare parts.',
    icon: ShieldCheck,
  },
]

export const OwnershipJourney: React.FC = () => {
  return (
    <section aria-labelledby="journey-heading" className="bg-background py-20 sm:py-24">
      <div className="container">
        <SectionHeader
          id="journey-heading"
          eyebrow="How it works"
          title={
            <>
              Going electric is <SectionHeader.Accent>this simple</SectionHeader.Accent>
            </>
          }
          description="From picking a model to your first commute — a simple, transparent process with no surprises."
          className="mb-14"
        />

        <ol className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s, idx) => (
            <li key={s.title} className="relative">
              {idx < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-16 right-0 top-6 hidden border-t border-dashed border-border lg:block"
                />
              )}
              <div className="flex items-center gap-3">
                <span className="relative flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                  <s.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Step {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{s.title}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{s.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-card/60 px-6 py-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-semibold text-foreground">Ready for your first ride?</p>
            <p className="text-sm text-muted-foreground">
              Doorstep test rides and an authorised dealer network across India.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-2">
            <Link
              href="/dealers"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Find a dealer
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/book-test-ride"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <CalendarCheck className="size-4" aria-hidden="true" />
              Book a free test ride
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
