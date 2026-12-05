import React from 'react'
import {
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react'

import { COMPANY_DETAILS } from '@/data/company'
import {
  DEALER_APPLICATION_CHECKLIST,
  DEALER_LAUNCH_PILLARS,
  TIER_COMPARISON_ROWS,
} from '@/data/dealershipConfig'

export const DealerTierComparison: React.FC = () => {
  return (
    <section className="py-16 bg-background border-t border-border/50">
      <div className="container max-w-6xl space-y-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <Layers className="size-3.5 text-energy" />
            <span>Side-by-Side Comparison</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Compare All 3 Dealership Models
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Evaluate capital, showroom footprint, stock allocation, branding support, and B2B scope
            before choosing your partnership tier.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="py-3.5 px-4 font-bold text-foreground">Parameter</th>
                <th className="py-3.5 px-4 font-bold text-foreground">Authorized Retailer</th>
                <th className="py-3.5 px-4 font-bold text-primary">
                  Exclusive Experience Center
                </th>
                <th className="py-3.5 px-4 font-bold text-foreground">District Master Distributor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {TIER_COMPARISON_ROWS.map((row) => (
                <tr key={row.metric} className="hover:bg-muted/20">
                  <td className="py-3 px-4 font-semibold text-foreground">{row.metric}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.retailer}</td>
                  <td className="py-3 px-4 font-medium text-foreground bg-primary/[0.03]">
                    {row.experienceCenter}
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{row.masterDistributor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export const DealerLaunchEcosystem: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <section className={compact ? 'space-y-6' : 'py-16 bg-muted/20 border-t border-border/50'}>
      <div className={compact ? 'space-y-6' : 'container max-w-6xl space-y-10'}>
        <div className={compact ? 'space-y-1.5' : 'text-center max-w-2xl mx-auto space-y-2.5'}>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <Wrench className="size-3.5 text-energy" />
            <span>Launch Kit &amp; Operational Support</span>
          </div>
          <h2
            className={
              compact
                ? 'text-2xl font-bold text-foreground'
                : 'text-3xl sm:text-4xl font-extrabold text-foreground'
            }
          >
            What You Receive as an Authorized Partner
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            From storefront branding and technician orientation to digital lead routing and B2B
            fleet referrals, Eparv equips your outlet to start selling rapidly.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {DEALER_LAUNCH_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-border bg-card p-6 space-y-3 shadow-sm"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {pillar.subtitle}
                </span>
                <h3 className="text-lg font-bold text-foreground mt-0.5">{pillar.title}</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                {pillar.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export const DealerTerritoryCoordinationNote: React.FC = () => {
  return (
    <section className="container max-w-5xl py-6" aria-label="Territory and channel coordination">
      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <ShieldCheck className="size-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm sm:text-base font-bold text-foreground">
            Transparent Territory &amp; Online Enquiry Coordination
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Pin-code allocation, local showroom lead routing, and online order fulfillment rules
            within your assigned catchment are finalized clearly in your partner agreement before
            stock dispatch — so your showroom and eparvmotors.com work together rather than
            competing.
          </p>
        </div>
      </div>
    </section>
  )
}

export const DealerEligibilityAndCredentials: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  return (
    <section className={compact ? 'space-y-6' : 'py-16 bg-background border-t border-border/50'}>
      <div className={compact ? 'space-y-6' : 'container max-w-6xl'}>
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <ClipboardCheck className="size-4" />
              <span>Pre-Application Checklist</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Keep These Details Ready Before Applying
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm">
              {DEALER_APPLICATION_CHECKLIST.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2.5 rounded-xl bg-muted/30 p-3 border border-border/60"
                >
                  <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-foreground block">{item.label}</strong>
                    <span className="text-muted-foreground">{item.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-border bg-muted/20 p-6 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Building2 className="size-4" />
                <span>About Eparv Ingenuity</span>
              </div>
              <h3 className="text-xl font-bold text-foreground">{COMPANY_DETAILS.legalName}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Founded in {COMPANY_DETAILS.foundedYear} and headquartered in Dwarka, New Delhi,
                Eparv designs practical 250W CMVR-compliant electric cycles built for Indian road
                conditions, domestic socket charging, and bicycle-grade local serviceability.
              </p>
            </div>

            <div className="space-y-2 rounded-xl border border-border bg-card p-4 text-xs">
              <div>
                <span className="text-muted-foreground">Registered HQ: </span>
                <strong className="text-foreground">{COMPANY_DETAILS.registeredAddress.full}</strong>
              </div>
              <div>
                <span className="text-muted-foreground">GSTIN: </span>
                <strong className="text-foreground">{COMPANY_DETAILS.gstin}</strong>
              </div>
              <div>
                <span className="text-muted-foreground">Track Record: </span>
                <strong className="text-foreground">
                  {COMPANY_DETAILS.metrics.cyclesServedLabel} ·{' '}
                  {COMPANY_DETAILS.metrics.experienceYears}
                </strong>
              </div>
              <div>
                <span className="text-muted-foreground">Partnerships Desk: </span>
                <strong className="text-foreground">
                  {COMPANY_DETAILS.contact.phoneFormatted} ({COMPANY_DETAILS.contact.hours})
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
