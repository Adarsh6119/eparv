import Link from 'next/link'
import React from 'react'
import { ArrowRight, Building2 } from 'lucide-react'

import { ALL_DEALERSHIP_CITIES } from '@/data/dealershipCities'

interface CustomerCityDealershipBannerProps {
  citySlug: string
  cityName: string
}

/**
 * Section 7 cross-link banner for customer city pages that have a live dealership page.
 * Renders nothing for cities outside the priority dealership launch set.
 */
export const CustomerCityDealershipBanner: React.FC<CustomerCityDealershipBannerProps> = ({
  citySlug,
  cityName,
}) => {
  const match = ALL_DEALERSHIP_CITIES.find(
    (c) => c.slug.toLowerCase() === citySlug.toLowerCase(),
  )

  if (!match) {
    return null
  }

  return (
    <section className="my-8 rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5">
          <Building2 className="size-5" />
        </div>
        <div>
          <h2 className="text-base font-bold text-foreground">
            Want to open a dealership in {cityName}?
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Explore Eparv electric cycle franchise tiers, territory status, and onboarding in{' '}
            {cityName}.
          </p>
        </div>
      </div>

      <Link
        href={`/electric-cycle-dealership/${match.state_slug}/${match.slug}`}
        className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-bold text-white hover:bg-primary/90 transition-colors"
      >
        <span>View Dealership Opportunity</span>
        <ArrowRight className="size-3.5" />
      </Link>
    </section>
  )
}
