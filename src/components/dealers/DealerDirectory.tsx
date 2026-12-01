'use client'

import Link from 'next/link'
import React, { useMemo, useState } from 'react'
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Store,
} from 'lucide-react'

import { COMPANY_DETAILS } from '@/data/company'

export interface DirectoryDealerItem {
  id: string | number
  slug?: string | null
  businessName: string
  city?: string | null
  state?: string | null
  address?: string | null
  phone?: string | null
  openingHours?: string | null
  modelsStocked?: string[] | null
}

interface DealerDirectoryProps {
  dealers: DirectoryDealerItem[]
  states: string[]
  cities: string[]
  selectedState?: string
  selectedCity?: string
}

export const DealerDirectory: React.FC<DealerDirectoryProps> = ({
  dealers,
  states,
  cities,
  selectedState,
  selectedCity,
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeState, setActiveState] = useState<string>(selectedState ?? '')
  const [activeCity, setActiveCity] = useState<string>(selectedCity ?? '')

  const availableCities = useMemo(() => {
    const source = activeState
      ? dealers.filter((d) => d.state?.toLowerCase() === activeState.toLowerCase())
      : dealers
    const set = new Set<string>()
    for (const d of source) {
      if (d.city) set.add(d.city)
    }
    return source.length > 0 ? Array.from(set).sort() : cities
  }, [dealers, activeState, cities])

  const filteredDealers = useMemo(() => {
    return dealers.filter((d) => {
      const matchState = !activeState || d.state?.toLowerCase() === activeState.toLowerCase()
      const matchCity = !activeCity || d.city?.toLowerCase() === activeCity.toLowerCase()
      const q = searchQuery.toLowerCase().trim()
      if (!q) return matchState && matchCity
      const matchQuery =
        d.businessName.toLowerCase().includes(q) ||
        d.city?.toLowerCase().includes(q) ||
        d.state?.toLowerCase().includes(q) ||
        d.address?.toLowerCase().includes(q)
      return matchState && matchCity && matchQuery
    })
  }, [dealers, activeState, activeCity, searchQuery])

  const hasLiveDealers = dealers.length > 0

  return (
    <section className="py-12 relative overflow-hidden bg-background" id="directory">
      <div className="container relative z-10 max-w-5xl">
        {/* Section Subheader — only show "Verified Showroom Network" once >=1 real dealer exists */}
        {hasLiveDealers && (
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary mb-3">
              <Store className="size-4 text-energy" />
              <span>Verified Showroom Network</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Authorized Eparv Showrooms
            </h2>
          </div>
        )}

        {/* Search Bar & City / State Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Box */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by city, state, or showroom name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search dealers by city, state, or name"
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-border bg-card text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
              />
            </div>

            {/* City Filter Dropdown */}
            <div>
              <select
                aria-label="Filter by city"
                value={activeCity}
                onChange={(e) => setActiveCity(e.target.value)}
                className="h-11 px-4 rounded-xl border border-border bg-card text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
              >
                <option value="">All Cities</option>
                {availableCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* State Pills */}
          {states.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveState('')
                  setActiveCity('')
                }}
                className={`cursor-pointer px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  !activeState
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                All States ({dealers.length})
              </button>
              {states.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setActiveState(activeState === st ? '' : st)
                    setActiveCity('')
                  }}
                  className={`cursor-pointer px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeState.toLowerCase() === st.toLowerCase()
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dealers Grid or Honest Empty State */}
        {filteredDealers.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDealers.map((dealer) => (
              <article
                key={dealer.id}
                className="rounded-3xl border border-border bg-card p-6 flex flex-col justify-between shadow-md hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                      Authorized Dealer
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                      <MapPin className="size-3 text-primary" />
                      <span>{dealer.city}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-foreground">
                    {dealer.slug ? (
                      <Link
                        href={`/dealers/${dealer.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {dealer.businessName}
                      </Link>
                    ) : (
                      dealer.businessName
                    )}
                  </h3>

                  <p className="text-xs font-semibold text-primary mt-0.5">
                    {dealer.city}
                    {dealer.state ? `, ${dealer.state}` : ''}
                  </p>

                  {dealer.address ? (
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      {dealer.address}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      Address &amp; hours available on call.
                    </p>
                  )}

                  {dealer.phone && (
                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-foreground font-medium">
                      <Phone className="size-3 text-primary shrink-0" />
                      <a href={`tel:${dealer.phone}`} className="hover:text-primary">
                        {dealer.phone}
                      </a>
                    </div>
                  )}

                  {dealer.openingHours && (
                    <div className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <Clock className="size-3 text-energy shrink-0" />
                      <span>{dealer.openingHours}</span>
                    </div>
                  )}

                  {dealer.modelsStocked && dealer.modelsStocked.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {dealer.modelsStocked.map((m) => (
                        <span
                          key={m}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-muted text-foreground"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-2">
                  {dealer.slug && (
                    <Link
                      href={`/dealers/${dealer.slug}`}
                      className="grow inline-flex h-9 items-center justify-center gap-1 rounded-xl bg-primary text-xs font-bold text-white hover:bg-primary/90 transition-all shadow-sm"
                    >
                      <span>View Showroom</span>
                      <ArrowRight className="size-3" />
                    </Link>
                  )}
                  {dealer.phone && (
                    <a
                      href={`tel:${dealer.phone}`}
                      className="grow inline-flex h-9 items-center justify-center gap-1 rounded-xl border border-border bg-card text-xs font-bold text-foreground hover:bg-muted transition-colors"
                    >
                      <Phone className="size-3 text-primary" />
                      <span>Call</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-border bg-card p-8 sm:p-10 text-center space-y-5 shadow-sm">
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <MapPin className="size-6" />
            </div>
            <div className="space-y-2 max-w-xl mx-auto">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                No showroom in your city yet – call or WhatsApp us for availability
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our team can confirm direct doorstep delivery, pricing, and nearest showroom
                support for your pin code.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={COMPANY_DETAILS.contact.phoneTel}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-6 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-primary/90 transition-colors"
              >
                <Phone className="size-4" />
                <span>Call {COMPANY_DETAILS.contact.phoneFormatted}</span>
              </a>
              <a
                href={`https://wa.me/91${COMPANY_DETAILS.contact.phone}?text=${encodeURIComponent(
                  'Hello Eparv Team, I would like to check electric cycle availability in my city.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-600 px-6 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="size-4" />
                <span>WhatsApp for Availability</span>
              </a>
              <Link
                href="/become-a-dealer"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-background px-5 text-xs sm:text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <span>Want to become a dealer?</span>
                <ArrowRight className="size-4 text-primary" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
