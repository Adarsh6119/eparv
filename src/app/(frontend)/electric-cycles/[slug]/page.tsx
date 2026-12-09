import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React, { cache } from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import {
  ArrowRight,
  Battery,
  Calculator,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Gauge,
  HelpCircle,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TableProperties,
  ThumbsDown,
  ThumbsUp,
  TrendingDown,
  Zap,
} from 'lucide-react'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { LeadForm } from '@/components/LeadForm'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import { DirectAnswer, FaqBlock, RelatedLinks, SpecTable } from '@/components/seo'
import type { Product } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import {
  getModelBySlug,
  type EparvModel,
} from '@/data/models'
import { findCatalogProduct } from '@/data/catalog'
import { getLiveModelBySlug, getLiveModels } from '@/data/cmsModels'
import { MODEL_LINK_GRAPH, getRelatedLinksForModel } from '@/data/linkGraph'
import { ContactCtaGroup, ContactLink } from '@/components/ContactCta'
import { PHONE_DISPLAY, callButtonClass, whatsappButtonClass } from '@/utilities/contactLinks'

export const dynamic = 'force-dynamic'

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export async function generateStaticParams() {
  const officialSlugs = [
    'eparv-panther',
    'eparv-visalka',
    'eparv-lahari',
    'eparv-savitri',
    'eparv-satya',
    'eparv-fold-x',
    'eparv-cargo',
    'eparv-ziva',
    'eparv-m1',
    'eparv-booty',
    'eparv-electric-cycle-conversion-kit',
  ]

  try {
    const payload = await getPayload({ config: configPromise })
    const products = await payload.find({
      collection: 'products',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: { slug: true },
    })

    const dbSlugs =
      products?.docs
        ?.map(({ slug }) => slug)
        .filter(
          (s): s is string =>
            Boolean(s) &&
            !s.endsWith('-electric-bike') &&
            s !== 'eparv-visakka' &&
            s !== 'smoke-test-cycle',
        ) ?? []
    const allSlugs = Array.from(new Set([...officialSlugs, ...dbSlugs]))
    return allSlugs.map((slug) => ({ slug }))
  } catch (e) {
    return officialSlugs.map((slug) => ({ slug }))
  }
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const liveMatch = await getLiveModelBySlug(decodedSlug)
  const typedModel = liveMatch?.model ?? (!liveMatch ? getModelBySlug(decodedSlug) : undefined)
  const base = getServerSideURL()

  if (typedModel) {
    const cmsDoc = liveMatch?.cmsDoc
    const catalogMatch = findCatalogProduct(typedModel.cleanSlug, typedModel.name)
    const isKit = typedModel.id === 'conversion-kit'
    const canonical = `${base}/electric-cycles/${typedModel.cleanSlug}`
    const title =
      cmsDoc?.meta?.title?.trim() ||
      catalogMatch?.metaTitle ||
      `${typedModel.name}${isKit ? '' : ' Electric Cycle'}: Price, Specs & Range | Eparv`
    const description =
      cmsDoc?.meta?.description?.trim() ||
      catalogMatch?.metaDescription ||
      `Buy ${typedModel.name}${isKit ? '' : ' Electric Cycle'} in India. Starting at ₹${typedModel.priceSelling?.toLocaleString('en-IN')}. ${typedModel.motorPowerW}W BLDC motor${typedModel.rangePasKm ? `, ${typedModel.rangePasKm} km range` : ''}, detachable lithium battery.`

    return {
      title,
      description,
      alternates: {
        canonical,
      },
      openGraph: mergeOpenGraph({
        title,
        description,
        url: canonical,
        images: [{ url: `${base}${typedModel.image}` }],
      }),
    }
  }

  // Fallback to Payload Product
  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({
      collection: 'products',
      limit: 1,
      where: { slug: { equals: decodedSlug } },
    })
    const doc = result.docs?.[0]
    if (doc) {
      const title = doc.meta?.title ? `${doc.meta.title} | Eparv` : `${doc.name} | Eparv`
      const description = doc.meta?.description ?? doc.shortDescription ?? undefined
      return {
        title,
        description,
        alternates: {
          canonical: `${base}/electric-cycles/${doc.slug}`,
        },
      }
    }
  } catch (e) {
    // ignore
  }

  return { title: 'Electric Cycle Not Found | Eparv' }
}

export default async function ProductPage({ params: paramsPromise }: Args) {
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const payload = await getPayload({ config: configPromise })
  const liveMatch = await getLiveModelBySlug(decodedSlug, payload)
  const typedModel = liveMatch?.model
  const url = `/electric-cycles/${decodedSlug}`

  // If matched to official/CMS model, render the authoritative 10-section layout with live CMS values
  if (typedModel) {
    const cmsDoc = liveMatch?.cmsDoc
    const catalogMatch = findCatalogProduct(typedModel.cleanSlug, typedModel.name)
    const isKit = typedModel.id === 'conversion-kit'
    const headingTitle = isKit ? typedModel.name : `${typedModel.name} Electric Cycle`

    const isSpecSheet = (url?: string | null, filename?: string | null) =>
      Boolean((url && /spec[-_]?sheet/i.test(url)) || (filename && /spec[-_]?sheet/i.test(filename)))

    const cmsGalleryImages: Array<{ url: string; alt: string }> = Array.isArray(cmsDoc?.gallery)
      ? cmsDoc.gallery
          .map((item) => {
            const mediaObj = item?.image && typeof item.image === 'object' ? item.image : null
            const url = mediaObj?.url
            if (!url || isSpecSheet(url, mediaObj?.filename)) return null
            return { url, alt: item.altText || headingTitle }
          })
          .filter((x): x is { url: string; alt: string } => Boolean(x))
      : []

    const fallbackGalleryImages: Array<{ url: string; alt: string }> =
      cmsGalleryImages.length > 0
        ? cmsGalleryImages
        : (catalogMatch?.images ?? [])
            .map((img) => ({
              url: `/${catalogMatch?.imagesDir}/${img.file}`,
              alt: img.alt,
            }))
            .filter((img) => img.url !== typedModel.image)

    const galleryImages = fallbackGalleryImages.filter((img) => img.url !== typedModel.image)
    const additionalSpecs =
      cmsDoc?.additionalSpecifications && cmsDoc.additionalSpecifications.length > 0
        ? cmsDoc.additionalSpecifications
        : catalogMatch?.additionalSpecifications ?? null

    const directAnswer = isKit
      ? `${typedModel.name} is priced at ₹${typedModel.priceSelling?.toLocaleString('en-IN')}${
          typedModel.priceMrp ? ` (MRP ₹${typedModel.priceMrp.toLocaleString('en-IN')})` : ''
        }, featuring a ${typedModel.motorPowerW}W BLDC hub motor, 36V 6.6Ah / 7.8Ah Li-ion NMC battery, 36V 17A DC controller, 42V 2A smart charger, brake levers, throttle, LED light and PAS sensor.`
      : `${typedModel.name} Electric Cycle is priced at ₹${typedModel.priceSelling?.toLocaleString('en-IN')}${
          typedModel.priceMrp ? ` (MRP ₹${typedModel.priceMrp.toLocaleString('en-IN')})` : ''
        }, featuring a ${typedModel.motorPowerW}W BLDC hub motor and a ${typedModel.batteryVoltageV}V ${typedModel.batteryCapacityAh ?? ''}Ah${
          typedModel.batteryCapacityWh ? ` (${typedModel.batteryCapacityWh} Wh)` : ''
        } detachable lithium battery. It delivers up to ${typedModel.rangePasKm} km in pedal assist${
          typedModel.rangeThrottleKm ? ` and ${typedModel.rangeThrottleKm} km on throttle` : ''
        }, engineered for ${typedModel.tagline.toLowerCase()}.`

    // Running cost calculations
    const batteryKwh = (typedModel.batteryCapacityWh ?? 360) / 1000
    const electricityRate = 7.0 // ₹7.00 per unit benchmark
    const costPerFullCharge = (batteryKwh * electricityRate).toFixed(2)
    const pasRange = typedModel.rangePasKm ?? 55
    const costPerKm = (Number(costPerFullCharge) / pasRange).toFixed(2)
    const dailyCommuteKm = 25
    const monthlyCostEparv = (Number(costPerKm) * dailyCommuteKm * 30).toFixed(0)
    // Petrol scooter benchmark: 45 km/L @ 106.5 = ~2.37/km
    const monthlyCostPetrol = ((106.5 / 45) * dailyCommuteKm * 30).toFixed(0)
    const monthlySavings = (Number(monthlyCostPetrol) - Number(monthlyCostEparv)).toLocaleString('en-IN')

    // Sibling models for comparison (using live CMS prices)
    const liveModels = await getLiveModels(payload)
    const siblingSlugs = MODEL_LINK_GRAPH[typedModel.id]?.siblings ?? []
    const siblingModels = siblingSlugs
      .map((s) => liveModels.find((m) => m.id === s))
      .filter((m): m is EparvModel => Boolean(m))

    // FAQs for model
    const faqs = isKit
      ? [
          {
            question: `What is included in the ${typedModel.name}?`,
            answer:
              'The kit includes a 250W BLDC hub motor, internal 36V Li-ion NMC battery (6.6Ah / 7.8Ah) with key, 36V 17A DC controller, 42V 2A smart charger, brake levers, throttle grip, LED light, pedal-assist sensor and fasteners.',
          },
          {
            question: `What warranty comes with the ${typedModel.name}?`,
            answer:
              'It includes 24 months warranty on the 250W BLDC motor, 12 months warranty on the 36V Li-ion NMC battery, and 6 months warranty on the 17A controller and 42V 2A smart charger.',
          },
          {
            question: 'Which brake systems are compatible with this conversion kit?',
            answer:
              'The kit is compatible with mechanical dual disc brake systems and includes e-brake cut-off levers for safe motor disconnect while braking.',
          },
          {
            question: 'How long does the battery take to charge?',
            answer:
              'Using the supplied 42V 2A smart charger (AC 100-240V 50/60Hz input), the 36V Li-ion battery pack charges in approximately 2 to 3 hours.',
          },
        ]
      : [
          {
            question: `What is the real-world range of ${typedModel.name}?`,
            answer: `${typedModel.name} delivers up to ${typedModel.rangePasKm} km per charge on Pedal Assist (PAS)${
              typedModel.rangeThrottleKm ? ` and up to ${typedModel.rangeThrottleKm} km on Pure Throttle mode` : ''
            }. Real range may vary slightly depending on rider payload, tyre pressure, and road slope (${typedModel.rangeTestNote}).`,
          },
          {
            question: `How do I charge the battery of ${typedModel.name}?`,
            answer: `The ${typedModel.batteryVoltageV}V ${typedModel.batteryCapacityAh ?? ''}Ah lithium-ion battery pack charges via any standard 5A household 220V wall socket in approximately ${typedModel.chargeTimeHours ?? 3} hours.`,
          },
          ...(typedModel.payloadKg
            ? [
                {
                  question: `What is the maximum rider weight or payload capacity?`,
                  answer: `${typedModel.name} is engineered with a reinforced high-tensile frame designed to safely support a maximum payload of ${typedModel.payloadKg} kg.`,
                },
              ]
            : []),
          {
            question: `Can I ride ${typedModel.name} in the rain and waterlogged roads?`,
            answer: `Yes. All core electronic components, including the ${typedModel.motorPowerW}W BLDC hub motor, battery casing, and wiring harness, are water-resistant for heavy monsoon riding. Avoid submerging the motor hub in standing deep flood waters.`,
          },
          {
            question: `What is the warranty coverage for ${typedModel.name}?`,
            answer: `Eparv provides a ${typedModel.warrantyFrameMonths ?? 60}-month frame warranty, a ${typedModel.warrantyMotorMonths ?? 24}-month motor warranty, and a ${typedModel.warrantyBatteryMonths ?? 12}-month replacement warranty on the lithium battery pack.`,
          },
          {
            question: `Can I get a doorstep test ride of ${typedModel.name}?`,
            answer: `Yes, you can schedule a free doorstep test ride. Our regional coordinator will arrange a test ride slot at your doorstep or nearest authorized showroom in your city.`,
          },
          ...(typedModel.id === 'lahari'
            ? [
                {
                  question: 'How is Eparv Lahari different from Eparv Savitri?',
                  answer:
                    'While both Lahari and Savitri share high-efficiency 250W BLDC powertrains and 110 km extended range, they serve distinct rider profiles. Lahari is an ergonomic touring cruiser with a front telescopic suspension fork, relaxed riding posture, and 27.5-inch alloy wheels designed for long-distance commutes and touring. Savitri is a classic heavy-duty utility roadster with a rigid frame, upright seating posture, full-wrap mudguards, and an integrated heavy-duty steel rear cargo carrier designed for shopkeepers, senior citizens, and delivery transport.',
                },
                {
                  question: 'Is EMI or financing available for Eparv Lahari?',
                  answer:
                    'Yes, EMI options are available on leading credit cards, debit cards, and through authorized dealer finance partners. Monthly instalments start from approximately ₹1,950/month. Enquire below or connect via WhatsApp for instant eligibility verification.',
                },
              ]
            : []),
        ]

    const relatedLinks = getRelatedLinksForModel(typedModel.id)

    // Schemas
    const productSchema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${typedModel.name} Electric Cycle`,
      image: [
        `${getServerSideURL()}${typedModel.image}`,
        `${getServerSideURL()}/eparv-og.png`,
      ],
      description: typedModel.shortDescription,
      sku: `EPARV-${typedModel.cleanSlug.toUpperCase()}`,
      mpn: `EP-${typedModel.cleanSlug.toUpperCase()}`,
      brand: {
        '@type': 'Brand',
        name: 'Eparv',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: typedModel.priceSelling,
        itemCondition: 'https://schema.org/NewCondition',
        availability: 'https://schema.org/InStock',
        url: `${getServerSideURL()}/electric-cycles/${typedModel.cleanSlug}`,
        priceValidUntil: '2026-12-31',
        shippingDetails: {
          '@type': 'OfferShippingDetails',
          shippingRate: {
            '@type': 'MonetaryAmount',
            value: '0',
            currency: 'INR',
          },
          shippingDestination: {
            '@type': 'DefinedRegion',
            addressCountry: 'IN',
          },
          deliveryTime: {
            '@type': 'ShippingDeliveryTime',
            handlingTime: {
              '@type': 'QuantitativeValue',
              minValue: 1,
              maxValue: 2,
              unitCode: 'DAY',
            },
            transitTime: {
              '@type': 'QuantitativeValue',
              minValue: 3,
              maxValue: 5,
              unitCode: 'DAY',
            },
          },
        },
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: 'IN',
          returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
          merchantReturnDays: 7,
          returnMethod: 'https://schema.org/ReturnByMail',
          returnFees: 'https://schema.org/FreeReturn',
        },
      },
    }

    const breadcrumbsSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: getServerSideURL(),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Electric Cycles',
          item: `${getServerSideURL()}/electric-cycles`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: typedModel.name,
          item: `${getServerSideURL()}/electric-cycles/${typedModel.cleanSlug}`,
        },
      ],
    }

    return (
      <article className="pb-24 pt-16">
        <PayloadRedirects disableNotFound url={url} />

        <div className="container max-w-5xl">
          {/* 1. Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Electric Cycles', href: '/electric-cycles' },
              { label: typedModel.name },
            ]}
          />

          {/* 2. Model Header & Gallery Grid */}
          <div className="grid gap-10 lg:grid-cols-2 my-8">
            {/* Image Showcase */}
            <div className="space-y-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-white to-slate-100 flex items-center justify-center p-4">
                <img
                  src={typedModel.image}
                  alt={headingTitle}
                  className="w-full h-full object-contain max-h-[380px] mix-blend-multiply transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-bold text-primary">
                  {typedModel.badge}
                </span>
              </div>
              {galleryImages.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                  {galleryImages.map((img, idx) => (
                    <div
                      key={`${img.url}-${idx}`}
                      className="aspect-[4/3] overflow-hidden rounded-xl border border-border bg-white p-2 flex items-center justify-center"
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        loading="lazy"
                        className="h-full w-full object-contain mix-blend-multiply"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Title, Pricing & Highlights */}
            <div className="space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    In Stock & Ready to Ship
                  </span>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    {typedModel.category}
                  </span>
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  {headingTitle}
                </h1>
                <p className="mt-1 text-base text-muted-foreground">{typedModel.tagline}</p>

                {/* Price Block */}
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-foreground">
                    ₹{typedModel.priceSelling?.toLocaleString('en-IN')}
                  </span>
                  {typedModel.priceMrp &&
                    typedModel.priceSelling !== null &&
                    typedModel.priceMrp > typedModel.priceSelling && (
                      <>
                        <span className="text-lg text-muted-foreground line-through">
                          ₹{typedModel.priceMrp.toLocaleString('en-IN')}
                        </span>
                        <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          Save ₹{(typedModel.priceMrp - typedModel.priceSelling).toLocaleString('en-IN')}
                        </span>
                      </>
                    )}
                </div>

                <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                  {typedModel.shortDescription}
                </p>

                {/* Key Spec Badges */}
                <div className="grid grid-cols-2 gap-2 mt-5 text-xs">
                  {isKit ? (
                    <>
                      <div className="rounded-xl border border-border bg-card p-3">
                        <div className="text-[10px] text-muted-foreground font-semibold">Motor Power</div>
                        <div className="font-bold text-foreground">{typedModel.motorPowerW}W BLDC Hub</div>
                      </div>
                      <div className="rounded-xl border border-border bg-card p-3">
                        <div className="text-[10px] text-muted-foreground font-semibold">Battery Pack</div>
                        <div className="font-bold text-foreground">
                          {cmsDoc?.batteryCapacity || '36V 6.6Ah / 7.8Ah Li-ion'}
                        </div>
                      </div>
                      <div className="rounded-xl border border-border bg-card p-3">
                        <div className="text-[10px] text-muted-foreground font-semibold">Controller</div>
                        <div className="font-bold text-foreground">DC 36V, 17A</div>
                      </div>
                      <div className="rounded-xl border border-border bg-card p-3">
                        <div className="text-[10px] text-muted-foreground font-semibold">Motor Warranty</div>
                        <div className="font-bold text-foreground">{typedModel.warrantyMotorMonths ?? 24} Months</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="rounded-xl border border-border bg-card p-3">
                        <div className="text-[10px] text-muted-foreground font-semibold">PAS Range</div>
                        <div className="font-bold text-foreground">{typedModel.rangePasKm} km per charge</div>
                      </div>
                      <div className="rounded-xl border border-border bg-card p-3">
                        <div className="text-[10px] text-muted-foreground font-semibold">Throttle Range</div>
                        <div className="font-bold text-foreground">
                          {typedModel.rangeThrottleKm ? `${typedModel.rangeThrottleKm} km per charge` : 'Included'}
                        </div>
                      </div>
                      <div className="rounded-xl border border-border bg-card p-3">
                        <div className="text-[10px] text-muted-foreground font-semibold">Motor Power</div>
                        <div className="font-bold text-foreground">{typedModel.motorPowerW}W BLDC Hub</div>
                      </div>
                      <div className="rounded-xl border border-border bg-card p-3">
                        <div className="text-[10px] text-muted-foreground font-semibold">Charging Time</div>
                        <div className="font-bold text-foreground">
                          {typedModel.chargeTimeHours ?? 3} Hours (5A Socket)
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <ContactLink
                  kind="whatsapp"
                  placement="product_page"
                  message={`Hi Eparv, I am interested in ${typedModel.name} (₹${typedModel.priceSelling?.toLocaleString('en-IN')}). Please share the price, offers, availability and delivery details.`}
                  className={whatsappButtonClass('md')}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>WhatsApp for best price</span>
                </ContactLink>
                <ContactLink
                  kind="call"
                  placement="product_page"
                  aria-label={`Call Eparv on ${PHONE_DISPLAY}`}
                  className={callButtonClass('md')}
                >
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  <span>Call {PHONE_DISPLAY}</span>
                </ContactLink>
                <a
                  href="#enquire"
                  className="inline-flex h-11 items-center justify-center px-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Enquire online
                </a>
              </div>
            </div>
          </div>

          {/* 3. Direct Answer Block */}
          <DirectAnswer text={directAnswer} className="my-10" />

          {/* 3b. Full Product Overview */}
          {(cmsDoc?.description || catalogMatch?.fullDescription) && (
            <section className="my-10 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Overview</div>
              <h2 className="text-2xl font-bold text-foreground">About {typedModel.name}</h2>
              {cmsDoc?.description ? (
                <RichText data={cmsDoc.description} enableGutter={false} className="text-sm text-muted-foreground" />
              ) : (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {catalogMatch?.fullDescription}
                </p>
              )}
            </section>
          )}

          {/* 4. Complete Technical Spec Table */}
          <section className="my-14 space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Technical Specs</div>
              <h2 className="text-2xl font-bold text-foreground">
                {typedModel.name} Specifications
              </h2>
            </div>
            <SpecTable model={typedModel} additionalSpecifications={additionalSpecs} />
          </section>

          {/* 5. Who Should Buy / Who Should Not Buy */}
          <section className="my-14 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6">
            <h2 className="text-2xl font-bold text-foreground">
              Is the {typedModel.name} Right For You?
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Who Should Buy */}
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5 space-y-3">
                <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400 text-sm">
                  <ThumbsUp className="size-4" />
                  <span>Who Should Buy This Cycle</span>
                </div>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  {typedModel.whoShouldBuy.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Who Should Not Buy */}
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-5 space-y-3">
                <div className="flex items-center gap-2 font-bold text-rose-700 dark:text-rose-400 text-sm">
                  <ThumbsDown className="size-4" />
                  <span>Who Should Consider Other Models</span>
                </div>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  {typedModel.whoShouldNotBuy.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ShieldAlert className="size-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Running Cost Block */}
          {!isKit && typedModel.rangePasKm && (
            <section className="my-14 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-background p-6 sm:p-8 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                <Calculator className="size-3.5" />
                <span>Electricity vs Petrol Maths</span>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Running Cost: Less Than ₹{costPerKm} Per Kilometer
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Formula: Battery ({typedModel.batteryCapacityWh ?? 360} Wh = {batteryKwh.toFixed(3)} kWh) × Electricity (₹7.00/unit) ÷ Range ({pasRange} km) = ₹{costPerKm}/km
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 pt-2">
                <div className="rounded-xl border border-border bg-card p-4">
                  <div className="text-[11px] text-muted-foreground">Full Charge Cost</div>
                  <div className="text-2xl font-extrabold text-foreground mt-1">₹{costPerFullCharge}</div>
                  <div className="text-[10px] text-muted-foreground mt-1">0.3 units electricity</div>
                </div>

                <div className="rounded-xl border border-border bg-card p-4">
                  <div className="text-[11px] text-muted-foreground">Monthly E-Cycle Cost (25 km/day)</div>
                  <div className="text-2xl font-extrabold text-foreground mt-1">₹{monthlyCostEparv}</div>
                  <div className="text-[10px] text-muted-foreground mt-1">Negligible power bill impact</div>
                </div>

                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                  <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">Monthly Petrol Savings</div>
                  <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                    ₹{monthlySavings}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">Compared to 100cc petrol scooter</div>
                </div>
              </div>
            </section>
          )}

          {/* 7. Compare vs Sibling Models */}
          {siblingModels.length > 0 && (
            <section className="my-14 space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-primary">Family Comparison</div>
                <h2 className="text-2xl font-bold text-foreground">
                  Compare {typedModel.name} With Sibling Models
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-border bg-card">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="py-3 px-4 font-bold">Model</th>
                      <th className="py-3 px-4 font-bold">Selling Price</th>
                      <th className="py-3 px-4 font-bold">Motor</th>
                      <th className="py-3 px-4 font-bold">PAS Range</th>
                      <th className="py-3 px-4 font-bold">Suspension</th>
                      <th className="py-3 px-4 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr className="bg-primary/5 font-semibold">
                      <td className="py-3 px-4 text-foreground">{typedModel.name} (Current)</td>
                      <td className="py-3 px-4 text-foreground">₹{typedModel.priceSelling?.toLocaleString('en-IN')}</td>
                      <td className="py-3 px-4 text-muted-foreground">{typedModel.motorPowerW}W</td>
                      <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400">
                        {typedModel.rangePasKm ? `${typedModel.rangePasKm} km` : '—'}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{typedModel.fork ?? '—'}</td>
                      <td className="py-3 px-4 text-xs text-primary font-bold">Viewing Now</td>
                    </tr>
                    {siblingModels.map((sib) => (
                      <tr key={sib.cleanSlug} className="hover:bg-muted/30">
                        <td className="py-3 px-4 font-medium text-foreground">{sib.name}</td>
                        <td className="py-3 px-4 text-foreground">₹{sib.priceSelling?.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-4 text-muted-foreground">{sib.motorPowerW}W</td>
                        <td className="py-3 px-4 text-muted-foreground">
                          {sib.rangePasKm ? `${sib.rangePasKm} km` : '—'}
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">{sib.fork ?? 'Rigid'}</td>
                        <td className="py-3 px-4">
                          <Link
                            href={`/electric-cycles/${sib.cleanSlug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                          >
                            <span>Compare</span>
                            <ArrowRight className="size-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 8. FAQ Block */}
          <FaqBlock
            heading={`Frequently Asked Questions About ${typedModel.name}`}
            subheading="Clear answers regarding range testing, battery life, rain protection, and warranty coverage."
            faqs={faqs}
            id="model-faq"
          />

          {/* 9. Call / WhatsApp + Enquiry Form */}
          <section id="enquire" className="my-14 scroll-mt-24">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                Get the best price for {typedModel.name}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground">
                Call or WhatsApp our sales team for the on-road price, current offers and delivery
                in your city.
              </p>
              <ContactCtaGroup
                placement="product_page_enquire"
                context={{ model: typedModel.name }}
                size="md"
                showNumber
              />
              <p className="mb-5 mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
                Prefer a call back? Enter your city and phone number — our team will confirm the
                on-road price, delivery and warranty registration.
              </p>
              <LeadForm
                type="retail"
                products={[{ slug: typedModel.cleanSlug, name: typedModel.name }]}
                defaultProductSlug={typedModel.cleanSlug}
                submitLabel="Send Official Enquiry"
              />
            </div>
          </section>

          {/* 10. Related Internal Links */}
          <RelatedLinks
            heading={`Related Guides, Categories & Cities for ${typedModel.name}`}
            subheading="Explore buyer intent guides, state hubs, or read battery care tips."
            links={relatedLinks}
          />
        </div>

        <JsonLd data={productSchema} />
        <JsonLd data={breadcrumbsSchema} />
      </article>
    )
  }

  // Fallback to Payload CMS Product if not a standard model
  let fallbackProduct: Product | undefined
  try {
    const fallbackPayload = await getPayload({ config: configPromise })
    const result = await fallbackPayload.find({
      collection: 'products',
      limit: 1,
      where: { slug: { equals: decodedSlug } },
    })
    fallbackProduct = result.docs?.[0]
  } catch {
    fallbackProduct = undefined
  }

  if (fallbackProduct) {
    return (
      <article className="pb-24 pt-16">
        <PayloadRedirects disableNotFound url={url} />
        <div className="container max-w-5xl">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Electric Cycles', href: '/electric-cycles' },
              { label: fallbackProduct.name },
            ]}
          />
          <div className="mt-8">
            <h1 className="text-3xl font-bold">{fallbackProduct.name}</h1>
            {fallbackProduct.shortDescription && (
              <p className="mt-2 text-muted-foreground">{fallbackProduct.shortDescription}</p>
            )}
          </div>
        </div>
      </article>
    )
  }

  notFound()
}
