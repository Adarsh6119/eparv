import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'
import {
  ArrowRight,
  BookOpen,
  Building2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'

import { allStatePages, getIndexableCitiesForStatePage, isCityOrStateIndexable } from '@/cities'
import { COMPANY_DETAILS } from '@/data/company'
import { DEALERSHIP_STATES } from '@/data/dealershipConfig'
import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { ContactLink } from '@/components/ContactCta'
import { Logo } from '@/components/Logo/Logo'

export async function Footer() {
  const footerData = await getCachedGlobal('footer', 1)()
  const navItems = footerData?.navItems || []

  return (
    <footer className="mt-auto border-t border-border bg-[#061220] text-slate-300">
      <div className="container py-14">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-white/10">
          {/* Brand & About Column */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <Link className="inline-block" href="/">
              <Logo />
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Engineering India&apos;s next-generation electric bicycles for daily urban commutes,
              active lifestyles, and commercial delivery fleets. 100% CMVR compliant, zero RTO
              registration, and zero emissions.
            </p>

            <div className="space-y-2 pt-2 text-xs text-slate-300">
              <ContactLink
                kind="call"
                placement="footer"
                className="flex items-center gap-2 text-slate-300 hover:text-primary transition-colors"
              >
                <Phone className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>{COMPANY_DETAILS.contact.phoneFormatted}</span>
              </ContactLink>
              <ContactLink
                kind="whatsapp"
                placement="footer"
                className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="size-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>WhatsApp {COMPANY_DETAILS.contact.phoneFormatted}</span>
              </ContactLink>
              <a
                href={`mailto:${COMPANY_DETAILS.contact.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-primary transition-colors"
              >
                <Mail className="size-3.5 text-primary shrink-0" />
                <span>{COMPANY_DETAILS.contact.email}</span>
              </a>
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="size-3.5 text-energy shrink-0 mt-0.5" />
                <span className="leading-snug">{COMPANY_DETAILS.registeredAddress.full}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Electric Cycles Lineup */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <Zap className="size-3.5 text-energy" />
              <span>Electric Cycles</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/electric-cycles/eparv-panther"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Eparv Panther (City Commuter)
                </Link>
              </li>
              <li>
                <Link
                  href="/electric-cycles/eparv-visalka"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Eparv Visalka (Trail MTB)
                </Link>
              </li>
              <li>
                <Link
                  href="/electric-cycles/eparv-lahari"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Eparv Lahari (110 km Cruiser)
                </Link>
              </li>
              <li>
                <Link
                  href="/electric-cycles/eparv-savitri"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Eparv Savitri (Comfort Roadster)
                </Link>
              </li>
              <li>
                <Link
                  href="/electric-cycles/eparv-satya"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Eparv Satya (Everyday Rugged)
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  href="/electric-cycles"
                  className="text-primary font-bold hover:underline inline-flex items-center gap-1"
                >
                  <span>Compare All Models</span>
                  <ArrowRight className="size-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Intent Hubs (Shop by Purpose & Budget) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-primary" />
              <span>Shop by Need</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/electric-cycle-under-20000"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  E-Cycle Under ₹20,000
                </Link>
              </li>
              <li>
                <Link
                  href="/electric-cycle-under-25000"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  E-Cycle Under ₹25,000
                </Link>
              </li>
              <li>
                <Link
                  href="/electric-cycle-for-delivery"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  For Delivery Riders &amp; Fleets
                </Link>
              </li>
              <li>
                <Link
                  href="/electric-cycle-for-students"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  For College Students
                </Link>
              </li>
              <li>
                <Link
                  href="/electric-cycle-for-senior-citizens"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  For Senior Citizens
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-orders"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Bulk &amp; Fleet Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Location Hubs (State & City Showrooms) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <Building2 className="size-3.5 text-energy" />
              <span>State &amp; City Hubs</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/electric-cycle-in"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white font-medium"
                >
                  All India Location Hub
                </Link>
              </li>
              {allStatePages()
                .filter((hub) => isCityOrStateIndexable(hub.slug))
                .map((hub) => {
                  const liveCount = getIndexableCitiesForStatePage(hub).length
                  return (
                    <li key={hub.slug}>
                      <Link
                        href={`/${hub.slug}`}
                        className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                      >
                        {hub.state} ({liveCount} {liveCount === 1 ? 'City' : 'Cities'})
                      </Link>
                    </li>
                  )
                })}
              <li>
                <Link
                  href="/dealers"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Find Nearest Dealer
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Knowledge Hub & EV Guides */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <BookOpen className="size-3.5 text-primary" />
              <span>EV Guides &amp; Help</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/posts/best-electric-cycle-in-india"
                  className="hover:text-primary transition-colors text-slate-300 font-medium hover:text-white"
                >
                  Best Electric Cycle in India 2026
                </Link>
              </li>
              <li>
                <Link
                  href="/posts/electric-cycles-explained"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Electric Cycles Explained (Pillar)
                </Link>
              </li>
              <li>
                <Link
                  href="/posts/electric-cycle-real-range-pas-vs-throttle"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  PAS vs Throttle Real Range
                </Link>
              </li>
              <li>
                <Link
                  href="/posts/electric-cycle-license-rto-rules-india"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  CMVR Laws &amp; License Rules
                </Link>
              </li>
              <li>
                <Link
                  href="/posts/electric-cycle-running-cost-per-km"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Running Cost Per KM Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/posts/eparv-vs-emotorad-electric-cycle"
                  className="hover:text-primary transition-colors text-slate-400 hover:text-white"
                >
                  Eparv vs eMotorad Comparison
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  href="/blog"
                  className="text-primary font-bold hover:underline inline-flex items-center gap-1"
                >
                  <span>All Knowledge Hub Posts</span>
                  <ArrowRight className="size-3" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Quick Links Secondary Bar */}
        <div className="py-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
              About Us
            </Link>
            <Link href="/become-a-dealer" className="text-slate-400 hover:text-white transition-colors">
              Become a Dealer
            </Link>
            <ContactLink
              kind="whatsapp"
              placement="footer_links"
              className="text-slate-400 hover:text-white transition-colors"
            >
              WhatsApp Us
            </ContactLink>
            <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
              Contact Us
            </Link>
            {navItems.map(({ link }, i) => (
              <CMSLink
                key={i}
                className="text-slate-400 hover:text-white transition-colors"
                {...link}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="size-4 text-emerald-400" />
            <span>5-Year Frame Warranty • 100% CMVR Compliant</span>
          </div>
        </div>

        {/* Dealership by State Links */}
        <div className="py-5 border-b border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-white">
            Dealership by State:
          </span>
          {DEALERSHIP_STATES.map((st) => (
            <Link
              key={st.stateSlug}
              href={`/electric-cycle-dealership/${st.stateSlug}`}
              className="text-slate-400 hover:text-primary transition-colors"
            >
              {st.state} Dealership
            </Link>
          ))}
        </div>

        {/* Bottom Bar: Copyright & Theme */}
        <div className="pt-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="space-y-1 text-center sm:text-left">
            <div>
              © {new Date().getFullYear()} {COMPANY_DETAILS.legalName}. All rights reserved. Made with pride in India 🇮🇳
            </div>
            <div className="text-[11px] text-slate-400">
              CIN: {COMPANY_DETAILS.cin ?? 'U34300DL2021PTC379435'} • GSTIN: {COMPANY_DETAILS.gstin} • Founded on {COMPANY_DETAILS.foundingDateDisplay} by {COMPANY_DETAILS.founder.name}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ThemeSelector />
          </div>
        </div>
      </div>
    </footer>
  )
}
