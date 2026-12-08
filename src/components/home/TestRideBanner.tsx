'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { CalendarCheck, Check, MapPin } from 'lucide-react'

import { STATE_HUBS, CITIES, type StateHubSlug } from '@/data/cities'
import { cn } from '@/utilities/ui'

import { SectionHeader } from './SectionHeader'

const PERKS = ['20-minute dedicated ride', 'No purchase required', 'At your doorstep or a showroom']

export const TestRideBanner: React.FC = () => {
  const [activeStateHub, setActiveStateHub] = useState<StateHubSlug>('delhi-ncr')
  const [selectedCity, setSelectedCity] = useState<string>('Delhi')

  const currentHub = STATE_HUBS[activeStateHub]
  const currentCityList = currentHub.cities.map((slug) => CITIES[slug]).filter(Boolean)

  const selectHub = (hubKey: StateHubSlug) => {
    setActiveStateHub(hubKey)
    const firstCity = STATE_HUBS[hubKey].cities[0]
    if (firstCity && CITIES[firstCity]) setSelectedCity(CITIES[firstCity].displayName)
  }

  return (
    <section id="test-ride-banner" aria-labelledby="test-ride-heading" className="py-16 sm:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0b1b2b] p-6 text-white sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-primary/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                id="test-ride-heading"
                tone="inverted"
                align="left"
                eyebrow="Free test ride"
                title={
                  <>
                    Feel the difference.{' '}
                    <span className="text-[#7fd3f3]">Book a free test ride.</span>
                  </>
                }
                description="Feel the 250W motor pull, test the dual disc brakes and check how the frame fits you. Doorstep slots or showroom rides across our service cities."
              />
              <ul className="mt-8 flex flex-col gap-3 text-sm text-white/80 sm:flex-row sm:flex-wrap sm:gap-x-6">
                {PERKS.map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <span className="flex size-5 items-center justify-center rounded-full bg-white/10">
                      <Check className="size-3 text-[#7fd3f3]" aria-hidden="true" />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm sm:p-6 lg:col-span-5">
              <p className="text-sm font-semibold">Where would you like to ride?</p>

              <div
                role="group"
                aria-label="Region"
                className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-black/25 p-1"
              >
                {(Object.keys(STATE_HUBS) as StateHubSlug[]).map((hubKey) => {
                  const isActive = activeStateHub === hubKey
                  return (
                    <button
                      key={hubKey}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => selectHub(hubKey)}
                      className={cn(
                        'cursor-pointer rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7fd3f3]/50',
                        isActive ? 'bg-white text-[#0b1b2b]' : 'text-white/70 hover:bg-white/10 hover:text-white',
                      )}
                    >
                      {STATE_HUBS[hubKey].displayName}
                    </button>
                  )
                })}
              </div>

              <div role="group" aria-label="City" className="mt-4 flex max-h-28 flex-wrap gap-1.5 overflow-y-auto pr-1">
                {currentCityList.map((city) => {
                  const isCityActive = selectedCity.toLowerCase() === city.displayName.toLowerCase()
                  return (
                    <button
                      key={city.slug}
                      type="button"
                      aria-pressed={isCityActive}
                      onClick={() => setSelectedCity(city.displayName)}
                      className={cn(
                        'cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7fd3f3]/50',
                        isCityActive
                          ? 'border-[#7fd3f3] bg-[#7fd3f3]/15 text-white'
                          : 'border-white/15 text-white/70 hover:border-white/30 hover:text-white',
                      )}
                    >
                      {city.displayName}
                    </button>
                  )
                })}
              </div>

              <p className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/60">
                <MapPin className="size-3.5 text-[#7fd3f3]" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-white">{selectedCity}</span>, {currentHub.displayName} ·
                  doorstep or showroom slot on your preferred date
                </span>
              </p>

              <Link
                href={`/book-test-ride?city=${encodeURIComponent(selectedCity)}`}
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
              >
                <CalendarCheck className="size-4" aria-hidden="true" />
                Book test ride in {selectedCity}
              </Link>
              <Link
                href="/dealers"
                className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-xl text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                Browse authorised dealers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
