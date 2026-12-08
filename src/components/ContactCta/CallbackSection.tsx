import React from 'react'
import { PhoneCall } from 'lucide-react'

import { LeadForm } from '@/components/LeadForm'
import { CONTACT_HOURS } from '@/utilities/contactLinks'
import { cn } from '@/utilities/ui'

import { ContactCtaGroup } from './index'

type ProductOption = { slug: string; name: string }

export interface CallbackSectionProps {
  /** City or state name: used in the heading, WhatsApp message and copy. */
  place: string
  /** Prefills the form's city field (leave empty on state pages). */
  defaultCity?: string
  products?: ProductOption[]
  /** Analytics label for the Call / WhatsApp buttons. */
  placement: string
  description?: React.ReactNode
  id?: string
  className?: string
}

/**
 * Location lead block: Call / WhatsApp first, with a call-back form (retail lead) as the
 * fallback for visitors who prefer to be contacted.
 */
export const CallbackSection: React.FC<CallbackSectionProps> = ({
  place,
  defaultCity,
  products,
  placement,
  description,
  id = 'get-price',
  className,
}) => {
  const headingId = `${id}-heading`

  return (
    <section id={id} aria-labelledby={headingId} className={cn('scroll-mt-24', className)}>
      <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 text-left sm:p-8 lg:grid-cols-5 lg:gap-10 lg:p-10">
        <div className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Talk to our sales team
          </p>
          <h2
            id={headingId}
            className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Get the best price in {place}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {description ??
              `Call or WhatsApp our sales team for the on-road price, current offers and delivery timeline in ${place}.`}
          </p>
          <ContactCtaGroup
            placement={placement}
            context={{ city: place }}
            size="md"
            showNumber
            className="mt-6"
          />
          <p className="mt-4 text-xs text-muted-foreground">{CONTACT_HOURS}</p>
        </div>

        <div className="rounded-xl border border-border bg-background p-5 sm:p-6 lg:col-span-3">
          <p className="flex items-center gap-2 font-semibold text-foreground">
            <PhoneCall className="size-4 text-primary" aria-hidden="true" />
            Prefer a call back?
          </p>
          <p className="mb-5 mt-1 text-sm text-muted-foreground">
            Leave your number and our team will call you with the on-road price, offers and
            delivery date for {place}.
          </p>
          <LeadForm
            type="retail"
            products={products}
            defaultCity={defaultCity}
            submitLabel="Request a call back"
          />
        </div>
      </div>
    </section>
  )
}
