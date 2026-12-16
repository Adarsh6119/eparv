import Link from 'next/link'
import React from 'react'
import { ArrowRight, BatteryCharging, Gauge, ShieldCheck, Zap } from 'lucide-react'

import { getModelBySlug, MODEL_LIST, type EparvModel } from '@/data/models'
import { findStudioImage, studioSrcSet } from '@/data/studioImages'
import { DealerModelImage } from './DealerModelImage'

interface DealerProductLineupProps {
  locationLabel?: string
  compact?: boolean
  models?: EparvModel[]
}

export const DealerProductLineup: React.FC<DealerProductLineupProps> = ({
  locationLabel,
  compact = false,
  models = MODEL_LIST,
}) => {
  const prices = models
    .map((m) => m.priceSelling)
    .filter((p): p is number => typeof p === 'number' && p > 0)
  const minPrice = prices.length > 0 ? Math.min(...prices) : 18999
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 24999
  const priceBand = `₹${minPrice.toLocaleString('en-IN')} to ₹${maxPrice.toLocaleString('en-IN')}`
  const priceBandCompact = `₹${minPrice.toLocaleString('en-IN')} – ₹${maxPrice.toLocaleString('en-IN')}`

  const heading = locationLabel
    ? `Eparv Electric Cycle Lineup for ${locationLabel} Showrooms`
    : `${models.length}-Model Electric Cycle Portfolio You Will Sell`

  const subheading = locationLabel
    ? `Stock and retail Eparv's complete 250W CMVR-compliant lineup across ${priceBand} — engineered for commuters, students, traders, and families in ${locationLabel}.`
    : `Every authorized partner gets access to our complete ${models.length}-model electric bicycle range priced from ${priceBand}, covering urban commuters, all-terrain MTB, long-range cruisers, and utility roadsters.`

  return (
    <section className={compact ? 'space-y-6' : 'py-20 bg-background border-t border-border/50'}>
      <div className={compact ? 'space-y-6' : 'container max-w-6xl space-y-10'}>
        <div className={compact ? 'space-y-2' : 'text-center max-w-3xl mx-auto space-y-3'}>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <Zap className="size-3.5 text-energy" />
            <span>Complete Retail Lineup · {priceBandCompact}</span>
          </div>
          <h2
            className={
              compact
                ? 'text-2xl font-bold text-foreground'
                : 'text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground'
            }
          >
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{subheading}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {models.map((model) => {
            const studio = findStudioImage(model.slug, model.name)
            const staticFallback =
              studio?.card ??
              getModelBySlug(model.cleanSlug || model.slug || model.id)?.image ??
              '/cycles/panther.png'
            const primarySrc = studio?.card ?? (model.image || staticFallback)
            const primarySrcSet = studio ? studioSrcSet(studio) : undefined

            return (
              <div
                key={model.id}
                className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4 shadow-sm hover:border-primary/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      {model.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${model.badgeColor}`}
                    >
                      {model.badge}
                    </span>
                  </div>

                  <div className="relative h-36 w-full rounded-xl bg-[radial-gradient(120%_100%_at_50%_30%,#ffffff_0%,#f1f5f8_60%,#e5ecf1_100%)] border border-border/60 overflow-hidden flex items-center justify-center p-3">
                    <DealerModelImage
                      src={primarySrc}
                      srcSet={primarySrcSet}
                      sizes={studio ? '(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw' : undefined}
                      fallbackSrc={staticFallback}
                      alt={`${model.name} electric cycle`}
                      className="h-full w-auto max-w-full object-contain mix-blend-multiply"
                    />
                  </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-foreground">{model.name}</h3>
                  {model.priceSelling !== null && (
                    <div className="text-right">
                      <span className="text-base font-black text-primary">
                        ₹{model.priceSelling.toLocaleString('en-IN')}
                      </span>
                      {model.priceMrp !== null && model.priceMrp > model.priceSelling && (
                        <span className="block text-[10px] text-muted-foreground line-through">
                          MRP ₹{model.priceMrp.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">{model.tagline}</p>

                <div className="grid grid-cols-2 gap-2 text-[11px] rounded-xl bg-muted/30 p-3 border border-border/50">
                  <div className="flex items-center gap-1.5 text-foreground">
                    <Gauge className="size-3.5 text-primary shrink-0" />
                    <span>
                      {model.id === 'conversion-kit'
                        ? `${model.motorPowerW ?? 250}W BLDC Hub Kit`
                        : `${model.rangePasKm ?? '—'} km PAS / ${model.rangeThrottleKm ?? '—'} km Throttle`}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-foreground">
                    <BatteryCharging className="size-3.5 text-emerald-500 shrink-0" />
                    <span>
                      {model.batteryVoltageV ?? 36}V {model.batteryCapacityAh ?? '6.6/7.8'}Ah Li-ion
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground col-span-2">
                    <ShieldCheck className="size-3.5 text-energy shrink-0" />
                    <span>
                      {model.id === 'conversion-kit'
                        ? `Warranty: ${model.warrantyMotorMonths ?? 24}m Motor · ${model.warrantyBatteryMonths ?? 12}m Battery · 6m Ctrl/Charger`
                        : `Warranty: ${model.warrantyFrameMonths ?? 60}m Frame · ${model.warrantyMotorMonths ?? 24}m Motor · ${model.warrantyBatteryMonths ?? 12}m Battery`}
                    </span>
                  </div>
                </div>

                {model.whoShouldBuy[0] && (
                  <p className="text-[11px] text-muted-foreground">
                    <strong className="text-foreground">Key Buyer Fit:</strong>{' '}
                    {model.whoShouldBuy[0]}
                  </p>
                )}
              </div>

              <Link
                href={`/electric-cycles/${model.slug}`}
                className="inline-flex items-center justify-between rounded-xl border border-border bg-muted/30 px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors"
              >
                <span>View Full Specs</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
