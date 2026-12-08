'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { ArrowRight, Fuel, Leaf, MessageCircle, Phone, Timer } from 'lucide-react'

import { ContactLink } from '@/components/ContactCta'
import { callButtonClass, whatsappButtonClass } from '@/utilities/contactLinks'
import { cn } from '@/utilities/ui'

import { SectionHeader } from './SectionHeader'

// Assumptions for Indian urban commuting (shown to the user below the result).
const DAYS_PER_MONTH = 25
const PETROL_PRICE = 102 // ₹ / litre
const PETROL_MAINTENANCE_PER_KM = 0.55 // oil, servicing, spark plugs
// 36V 10Ah ≈ 0.36 kWh; ~₹3.40 per full charge for ~50 km ≈ ₹0.07/km at ₹7.50/unit
const EPARV_ELECTRICITY_PER_KM = 0.07
const EPARV_MAINTENANCE_PER_KM = 0.08
const CO2_KG_PER_KM = 0.12 // petrol two-wheeler
const AVERAGE_CYCLE_PRICE = 22000

const VEHICLES = {
  scooter: { label: 'Petrol scooter', detail: '~35 km/l + servicing', mileage: 35 },
  bike: { label: '100–125cc bike', detail: '~45 km/l + maintenance', mileage: 45 },
} as const

type VehicleType = keyof typeof VEHICLES

const inr = (value: number) => `₹${value.toLocaleString('en-IN')}`

export const SavingsCalculator: React.FC = () => {
  const [dailyKm, setDailyKm] = useState<number>(20)
  const [vehicleType, setVehicleType] = useState<VehicleType>('scooter')

  const monthlyKm = dailyKm * DAYS_PER_MONTH
  const yearlyKm = monthlyKm * 12

  const petrolCostPerKm = PETROL_PRICE / VEHICLES[vehicleType].mileage + PETROL_MAINTENANCE_PER_KM
  const eparvCostPerKm = EPARV_ELECTRICITY_PER_KM + EPARV_MAINTENANCE_PER_KM

  const monthlyPetrolSpend = Math.round(monthlyKm * petrolCostPerKm)
  const monthlyEparvSpend = Math.round(monthlyKm * eparvCostPerKm)
  const monthlySavings = monthlyPetrolSpend - monthlyEparvSpend
  const yearlySavings = monthlySavings * 12

  const yearlyCo2SavedKg = Math.round(yearlyKm * CO2_KG_PER_KM)
  const treesEquivalent = Math.max(1, Math.round(yearlyCo2SavedKg / 20))
  const paybackMonths = Math.max(3, Math.ceil(AVERAGE_CYCLE_PRICE / Math.max(monthlySavings, 1)))

  const sliderPercent = ((dailyKm - 5) / (60 - 5)) * 100

  return (
    <section
      aria-labelledby="savings-heading"
      className="border-y border-border/60 bg-card/50 py-20 sm:py-24"
    >
      <div className="container">
        <SectionHeader
          id="savings-heading"
          eyebrow="Savings calculator"
          title={
            <>
              See how much you save <SectionHeader.Accent>every year</SectionHeader.Accent>
            </>
          }
          description="Petrol is past ₹100 a litre. Move your daily office or college commute to an Eparv electric cycle and keep that money."
          className="mb-12 lg:mb-14"
        />

        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-border bg-background shadow-[0_40px_80px_-50px_rgba(10,35,55,0.45)] lg:grid-cols-2">
          {/* Inputs */}
          <div className="p-6 sm:p-10">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="commute-slider" className="text-sm font-semibold text-foreground">
                Daily distance
              </label>
              <span className="text-2xl font-bold tracking-tight text-foreground">
                {dailyKm} <span className="text-base font-medium text-muted-foreground">km</span>
              </span>
            </div>
            <input
              id="commute-slider"
              type="range"
              min={5}
              max={60}
              step={1}
              value={dailyKm}
              aria-valuetext={`${dailyKm} kilometres per day`}
              onChange={(e) => setDailyKm(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full accent-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md"
              style={{
                background: `linear-gradient(to right, var(--primary) ${sliderPercent}%, var(--muted) ${sliderPercent}%)`,
              }}
            />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>5 km</span>
              <span>60 km</span>
            </div>

            <fieldset className="mt-8">
              <legend className="text-sm font-semibold text-foreground">Your current ride</legend>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {(Object.keys(VEHICLES) as VehicleType[]).map((key) => {
                  const v = VEHICLES[key]
                  const selected = vehicleType === key
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setVehicleType(key)}
                      className={cn(
                        'cursor-pointer rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
                        selected
                          ? 'border-primary bg-primary/[0.06] ring-1 ring-primary'
                          : 'border-border hover:border-foreground/25',
                      )}
                    >
                      <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <Fuel
                          className={cn('size-4', selected ? 'text-primary' : 'text-muted-foreground')}
                          aria-hidden="true"
                        />
                        {v.label}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground">{v.detail}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <dl className="mt-8 divide-y divide-border rounded-xl border border-border text-sm">
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted-foreground">Monthly distance</dt>
                <dd className="font-medium text-foreground">
                  {monthlyKm.toLocaleString('en-IN')} km
                  <span className="ml-1 text-xs text-muted-foreground">· {DAYS_PER_MONTH} days</span>
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted-foreground">Petrol running cost</dt>
                <dd className="font-medium text-foreground">{inr(monthlyPetrolSpend)} / mo</dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted-foreground">Eparv running cost</dt>
                <dd className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {inr(monthlyEparvSpend)} / mo
                </dd>
              </div>
            </dl>
          </div>

          {/* Result */}
          <div className="relative flex flex-col bg-[#0b1b2b] p-6 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/25 blur-3xl"
            />
            <div className="relative">
              <p className="text-sm font-medium text-white/60">Estimated yearly savings</p>
              <p
                aria-live="polite"
                className="mt-2 text-5xl font-bold tracking-[-0.03em] sm:text-6xl"
              >
                {inr(yearlySavings)}
              </p>
              <p className="mt-2 text-sm text-white/70">
                That&apos;s about{' '}
                <span className="font-semibold text-white">{inr(monthlySavings)} every month</span>{' '}
                back in your pocket.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="flex items-center gap-1.5 text-xs text-white/60">
                    <Timer className="size-3.5 text-[#7fd3f3]" aria-hidden="true" />
                    Payback period
                  </p>
                  <p className="mt-1.5 text-xl font-semibold">~{paybackMonths} months</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="flex items-center gap-1.5 text-xs text-white/60">
                    <Leaf className="size-3.5 text-emerald-400" aria-hidden="true" />
                    CO₂ avoided / year
                  </p>
                  <p className="mt-1.5 text-xl font-semibold">{yearlyCo2SavedKg} kg</p>
                  <p className="text-[11px] text-white/50">≈ {treesEquivalent} trees planted</p>
                </div>
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-8">
              <ContactLink
                kind="whatsapp"
                placement="savings_calculator"
                message={`Hi Eparv, the savings calculator shows I could save ${inr(yearlySavings)} a year. Please share the price and delivery details for your electric cycles.`}
                className={whatsappButtonClass('md')}
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Get price on WhatsApp
              </ContactLink>
              <ContactLink
                kind="call"
                placement="savings_calculator"
                className={callButtonClass('md', 'dark')}
              >
                <Phone className="size-4" aria-hidden="true" />
                Call now
              </ContactLink>
              <Link
                href="/electric-cycles"
                className="inline-flex h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                Explore models
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-5xl text-center text-xs text-muted-foreground">
          Estimate assumes petrol at ₹{PETROL_PRICE}/litre, {DAYS_PER_MONTH} riding days a month,
          electricity at ~₹7.50/unit and an average cycle price of {inr(AVERAGE_CYCLE_PRICE)}.
        </p>
      </div>
    </section>
  )
}
