import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { ArrowRight, LayoutGrid, MessageCircle, Phone, Plus, Store, Zap } from 'lucide-react'

import { Card } from '@/components/Card'
import { ContactLink } from '@/components/ContactCta'
import { CONTACT_HOURS, PHONE_DISPLAY } from '@/utilities/contactLinks'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { GUIDES } from '@/data/guides'
import { cn } from '@/utilities/ui'

import { HeroShowcase } from '@/components/home/HeroShowcase'
import { TrustBadges } from '@/components/home/TrustBadges'
import { CycleLineup } from '@/components/home/CycleLineup'
import { SavingsCalculator } from '@/components/home/SavingsCalculator'
import { RidingModes } from '@/components/home/RidingModes'
import { TechAnatomy } from '@/components/home/TechAnatomy'
import { OwnershipJourney } from '@/components/home/OwnershipJourney'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { ContactBanner } from '@/components/home/ContactBanner'
import { SectionHeader } from '@/components/home/SectionHeader'

export const dynamic = 'force-dynamic'

const FAQS = [
  {
    question: 'How do I buy an Eparv electric cycle?',
    answer:
      `Browse our catalogue online and compare models, then call or WhatsApp our sales team on ${PHONE_DISPLAY}. The team confirms pricing, custom accessories, and doorstep delivery for your city before anything is finalized.`,
  },
  {
    question: 'Do I need a driving license or RTO registration to ride an Eparv cycle?',
    answer:
      'No! Eparv electric cycles comply with the Central Motor Vehicles Rules (CMVR) for low-speed electric bicycles (under 250W power and maximum speed capped at 25 km/h). No driving license, road tax, or RTO registration is required by Indian law.',
  },
  {
    question: 'How long does the battery take to charge, and where do I charge it?',
    answer:
      'Every Eparv cycle comes with a portable, key-detachable Lithium-ion battery. You can unlock the battery and charge it inside your home, apartment, or office using any standard 5A wall socket in just 2 to 3 hours.',
  },
  {
    question: 'Can I try an Eparv cycle before making a purchase?',
    answer:
      `Yes. Call or WhatsApp our team on ${PHONE_DISPLAY} with your city and preferred model, and we will arrange a ride at your nearest authorised dealer or at your doorstep where available.`,
  },
  {
    question: 'What warranty and after-sales service does Eparv provide?',
    answer:
      'Every cycle is backed by a 60-month (5-year) frame warranty, a 24-month BLDC motor warranty, and a 12-month battery warranty. We provide nationwide direct doorstep delivery, certified technician video assistance, genuine spare parts dispatch, and an expanding authorized dealership network across key hubs.',
  },
  {
    question: 'How does the cycle arrive, and is assembly difficult?',
    answer:
      'Your cycle is delivered 95% pre-assembled in a reinforced carton. All major components including motor, wiring, brakes, and rear wheel are factory-installed. You only need to attach the pedals and align the handlebar using the complimentary toolkit provided.',
  },
  {
    question: 'How do I become an authorized Eparv dealer or franchise partner?',
    answer:
      'Visit our Become a Dealer page and fill out your business profile, city, and planned investment scale. Our partnerships team verifies applications within 48 hours and provides showroom branding, demo units, and technician training.',
  },
]

const NEXT_STEPS = [
  {
    icon: LayoutGrid,
    title: 'Explore all models',
    description:
      'Compare motor power, battery capacity, range and pricing side by side to find the right cycle for your commute.',
    links: [{ href: '/electric-cycles', label: 'Open the catalogue' }],
    featured: false,
  },
  {
    icon: Store,
    title: 'Find a dealer near you',
    description:
      'Showroom visits, doorstep delivery, genuine accessories and servicing through our authorised dealer network.',
    links: [{ href: '/dealers', label: 'Browse dealers' }],
    featured: false,
  },
  {
    icon: Zap,
    title: 'Partner with Eparv',
    description:
      'Add a fast-growing EV brand to your showroom, or equip your delivery fleet with electric cycles.',
    links: [
      { href: '/become-a-dealer', label: 'Become a dealer' },
      { href: '/bulk-orders', label: 'Bulk fleet orders' },
    ],
    featured: true,
  },
]

export default async function HomePage() {
  const payload = await getPayload({ config: configPromise })

  const [latestPosts, productsResult] = await Promise.all([
    payload
      .find({
        collection: 'posts',
        depth: 1,
        limit: 3,
        overrideAccess: false,
        draft: false,
        pagination: false,
        where: {
          _status: { equals: 'published' },
        },
        sort: '-publishedAt',
      })
      .catch(() => null),
    payload
      .find({
        collection: 'products',
        depth: 2,
        limit: 50,
        overrideAccess: false,
        draft: false,
        pagination: false,
        where: {
          _status: { equals: 'published' },
        },
        sort: 'createdAt',
      })
      .catch(() => null),
  ])

  const posts = latestPosts?.docs ?? []
  const rawProducts = productsResult?.docs ?? []
  const filteredProducts = rawProducts.filter(
    (p: any) => p && p.slug && p.slug !== 'smoke-test-cycle' && p.isDemoData !== true,
  )
  const serializableProducts = JSON.parse(JSON.stringify(filteredProducts))

  return (
    <article className="overflow-x-clip">
      {/* 1. HERO SHOWCASE WITH MODEL SWITCHER (100% REAL CYCLE PHOTOS) */}
      <HeroShowcase cmsProducts={serializableProducts} />

      {/* 2. STATS & TRUST PILLARS BAR */}
      <TrustBadges overlap />

      {/* 3. UNIFIED ELECTRIC CYCLE LINEUP (REAL PHOTOS + FILTERS + COMPARISON TOGGLE) */}
      <CycleLineup cmsProducts={serializableProducts} />

      {/* 4. INTERACTIVE FUEL SAVINGS CALCULATOR */}
      <SavingsCalculator />

      {/* 5. 4-IN-1 INTELLIGENT RIDING MODES */}
      <RidingModes />

      {/* 6. TECHNOLOGY & ANATOMY DEEP DIVE */}
      <TechAnatomy />

      {/* 7. 4-STEP EFFORTLESS OWNERSHIP JOURNEY */}
      <OwnershipJourney />

      {/* 8. CALL / WHATSAPP LEAD BANNER */}
      <ContactBanner />

      {/* 9. SOCIAL PROOF & CUSTOMER REVIEWS */}
      <TestimonialsSection />

      {/* 10. NEXT STEPS */}
      <section aria-labelledby="next-steps-heading" className="bg-background py-20 sm:py-24">
        <div className="container">
          <SectionHeader
            id="next-steps-heading"
            eyebrow="Next steps"
            title="Choose how you'd like to get started"
            align="left"
            className="mb-10"
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {NEXT_STEPS.map(({ icon: Icon, title, description, links, featured }) => (
              <div
                key={title}
                className={cn(
                  'flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-32px_rgba(10,35,55,0.45)]',
                  featured
                    ? 'border-primary/25 bg-primary/[0.05]'
                    : 'border-border bg-background hover:border-foreground/15',
                )}
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {links.map((link, i) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        'inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition-colors',
                        i === 0 && featured
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                          : 'border border-border bg-background text-foreground hover:bg-muted',
                      )}
                    >
                      {link.label}
                      {i === 0 && <ArrowRight className="size-4" aria-hidden="true" />}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section
        aria-labelledby="faq-heading"
        className="border-y border-border/60 bg-card/50 py-20 sm:py-24"
      >
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                id="faq-heading"
                eyebrow="FAQ"
                title="Questions, answered"
                description="Charging, warranty, range and legal compliance — everything you need to know before you ride."
                align="left"
              />
              <div className="mt-8 rounded-2xl border border-border bg-background p-5">
                <p className="flex items-center gap-2 font-semibold text-foreground">
                  <MessageCircle className="size-4 text-primary" aria-hidden="true" />
                  Still have a question?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Talk to our team about models, pricing and delivery in your city.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <ContactLink
                    kind="whatsapp"
                    placement="home_faq"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#15803d] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    WhatsApp
                  </ContactLink>
                  <ContactLink
                    kind="call"
                    placement="home_faq"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    <Phone className="size-4 text-primary" aria-hidden="true" />
                    Call now
                  </ContactLink>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group px-5 sm:px-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                    <span className="text-[15px] sm:text-base">{faq.question}</span>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform duration-200 group-open:rotate-45 group-open:border-primary group-open:text-primary">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="-mt-1 pb-6 pr-0 text-sm leading-relaxed text-muted-foreground sm:pr-12">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. BLOG & EV GUIDES */}
      <section aria-labelledby="blog-heading" className="bg-background py-20 sm:py-24">
        <div className="container">
          <SectionHeader
            id="blog-heading"
            eyebrow="Guides & news"
            title="Electric mobility insights"
            align="left"
            className="mb-10"
            actions={
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                View all articles
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            }
          />

          <Link
            href={GUIDES['best-electric-cycle-in-india'].url}
            className="group mb-8 flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card/60 p-6 transition-all hover:border-primary/30 hover:bg-card sm:flex-row sm:items-center sm:p-8"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Featured buyer&apos;s guide · 2026
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                {GUIDES['best-electric-cycle-in-india'].title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                {GUIDES['best-electric-cycle-in-india'].metaDescription}
              </p>
            </div>
            <span className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-xl bg-foreground px-5 text-sm font-semibold text-background transition-opacity group-hover:opacity-90 sm:self-center">
              Read the comparison
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>

          {posts.length > 0 && (
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <Card key={post.id} doc={post} relationTo="posts" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 13. FINAL CTA */}
      <section aria-labelledby="final-cta-heading" className="bg-background pb-20 sm:pb-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#0b78a6_0%,#0a5a82_100%)] px-6 py-16 text-center text-white sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }}
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
                Zero-emission commuting
              </p>
              <h2
                id="final-cta-heading"
                className="mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-5xl"
              >
                Ready to upgrade your daily commute?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white sm:text-lg">
                Join riders across India who save on petrol, skip the traffic and breathe cleaner
                air. Call or WhatsApp us for today&apos;s price and offers in your city.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <ContactLink
                  kind="whatsapp"
                  placement="home_final_cta"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-7 text-sm font-semibold text-[#0a5a82] shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="size-4 text-[#15803d]" aria-hidden="true" />
                  WhatsApp us
                </ContactLink>
                <ContactLink
                  kind="call"
                  placement="home_final_cta"
                  aria-label={`Call Eparv on ${PHONE_DISPLAY}`}
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/40 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Call {PHONE_DISPLAY}
                </ContactLink>
              </div>
              <p className="mt-4 text-sm text-white/80">
                {CONTACT_HOURS} ·{' '}
                <Link
                  href="/electric-cycles"
                  className="font-medium text-white underline underline-offset-4 hover:no-underline"
                >
                  Explore all cycles
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </article>
  )
}

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  description:
    'Eparv builds dependable electric cycles for daily commutes, weekend rides and delivery fleets across India. 250W BLDC motor, 110km range, 5-year frame warranty. Call or WhatsApp us today.',
  openGraph: mergeOpenGraph({
    description:
      'Eparv builds dependable electric cycles for daily commutes, weekend rides and delivery fleets across India. 250W BLDC motor, up to 110km range.',
    title: 'Eparv — Next-Gen Electric Cycles for India',
    url: '/',
  }),
  title: 'Eparv — Next-Gen Electric Cycles for India',
}
