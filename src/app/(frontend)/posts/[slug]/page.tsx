import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  User,
} from 'lucide-react'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { DirectAnswer, FaqBlock, RelatedLinks } from '@/components/seo'
import { JsonLd } from '@/components/JsonLd'
import { GUIDES, type GuidePost } from '@/data/guides'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import RichText from '@/components/RichText'
import { PostHero } from '@/heros/PostHero'
import { renderGuideText } from '@/utilities/renderGuideText'

type Args = {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const guideSlugs = Object.keys(GUIDES).map((slug) => ({ slug }))

  try {
    const payload = await getPayload({ config: configPromise })
    const posts = await payload.find({
      collection: 'posts',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: { slug: true },
    })

    const payloadSlugs = posts.docs.map(({ slug }) => ({ slug }))
    // Merge without duplicates
    const allSlugs = new Set([...guideSlugs.map((g) => g.slug), ...payloadSlugs.map((p) => p.slug)])
    return Array.from(allSlugs).map((slug) => ({ slug }))
  } catch (e) {
    return guideSlugs
  }
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)

  if (decodedSlug in GUIDES) {
    const guide = GUIDES[decodedSlug]
    const canonical = `${getServerSideURL()}/posts/${guide.slug}`
    const metaTitle = guide.metaTitle || `${guide.title} | Eparv Guide`
    const metaDescription = guide.metaDescription || guide.directAnswer

    return {
      title: metaTitle,
      description: metaDescription,
      alternates: {
        canonical,
      },
      openGraph: mergeOpenGraph({
        title: metaTitle,
        description: metaDescription,
        url: canonical,
      }),
    }
  }

  // Fallback to Payload Post
  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({
      collection: 'posts',
      limit: 1,
      where: { slug: { equals: decodedSlug } },
    })
    const doc = result.docs?.[0]
    if (doc) {
      return {
        title: `${doc.title} | Eparv Blog`,
        description: (doc.meta as any)?.description || '',
        alternates: {
          canonical: `${getServerSideURL()}/posts/${decodedSlug}`,
        },
      }
    }
  } catch (e) {
    // ignore
  }

  return {
    title: 'Article Not Found | Eparv',
  }
}

export default async function GuidePostPage({ params: paramsPromise }: Args) {
  const { slug } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)

  // 1. Check if slug is in typed GUIDES
  if (decodedSlug in GUIDES) {
    const guide = GUIDES[decodedSlug]
    const siblings = guide.siblingPostSlugs.map((s) => GUIDES[s]).filter(Boolean)

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.metaTitle || guide.title,
      description: guide.metaDescription || guide.directAnswer,
      datePublished: guide.lastReviewedDate,
      dateModified: guide.lastReviewedDate,
      author: {
        '@type': 'Person',
        name: guide.author,
        jobTitle: guide.authorRole,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Eparv Ingenuity Pvt Ltd',
        url: getServerSideURL(),
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${getServerSideURL()}/posts/${guide.slug}`,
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
          name: 'Knowledge Hub',
          item: `${getServerSideURL()}/blog`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: guide.title,
          item: `${getServerSideURL()}/posts/${guide.slug}`,
        },
      ],
    }

    const relatedLinks = [
      ...siblings.map((sib) => ({
        title: sib.title,
        url: `/posts/${sib.slug}`,
        category: 'guide' as const,
        description: sib.directAnswer.slice(0, 80) + '...',
      })),
      {
        title: 'Explore All Electric Cycles',
        url: '/electric-cycles',
        category: 'model' as const,
        description: 'View full lineup with specs and on-road prices',
      },
      {
        title: 'Call or WhatsApp Our Sales Team',
        url: '/contact',
        category: 'intent' as const,
        description: 'Price, offers and delivery details for your city',
      },
    ]

    return (
      <article className="pb-20 pt-16">
        <div className="container max-w-4xl">
          {/* Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Knowledge Hub', href: '/blog' },
              { label: guide.title },
            ]}
          />

          {/* Header */}
          <header className="mb-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                <BookOpen className="size-3.5 text-energy" />
                {guide.isPillar ? 'Pillar Knowledge Guide' : 'Technical Research Guide'}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="size-3.5" /> {guide.readTimeMinutes} min read
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl leading-tight">
              {guide.title}
            </h1>

            {/* Byline / Author metadata */}
            <div className="flex flex-wrap items-center gap-4 pt-2 pb-4 border-b border-border text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5 font-medium text-foreground">
                <User className="size-3.5 text-primary" />
                <span>{guide.author}</span>
                <span className="text-muted-foreground font-normal">({guide.authorRole})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="size-3.5 text-muted-foreground" />
                <span>Last Reviewed: {guide.lastReviewedDate}</span>
              </div>
            </div>
          </header>

          {/* Editorial Disclosure */}
          {guide.disclosure && (
            <div className="my-6 rounded-xl border border-border/80 bg-muted/40 p-4 text-xs text-muted-foreground leading-relaxed">
              <span className="font-bold text-foreground">Disclosure: </span>
              {guide.disclosure}
            </div>
          )}

          {/* Direct Answer Block (Under 60 words, upfront) */}
          <DirectAnswer
            text={guide.directAnswer}
            keyPoints={guide.directAnswerKeyPoints}
            className="my-8"
          />

          {/* Commercial / Money Page Intent CTAs */}
          {guide.moneyPageLinks.length > 0 && (
            <div className="my-8 rounded-xl border border-primary/20 bg-primary/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <span className="font-semibold text-foreground">
                Ready to upgrade your daily commute with zero petrol expenses?
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {guide.moneyPageLinks.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.url}
                    className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                  >
                    {link.anchor} <ArrowRight className="size-3" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Guide Sections */}
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 my-10">
            {guide.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  {section.heading}
                </h2>
                {section.body && (
                  <p className="text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                    {renderGuideText(section.body)}
                  </p>
                )}
                {section.table && (
                  <div className="my-6 overflow-x-auto rounded-xl border border-border shadow-sm">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead className="bg-muted/70 text-xs uppercase tracking-wider text-muted-foreground font-semibold border-b border-border">
                        <tr>
                          {section.table.headers.map((th, hIdx) => (
                            <th key={hIdx} className="px-4 py-3.5 whitespace-nowrap">
                              {th}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border bg-card">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-muted/30 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 text-sm ${
                                  cIdx === 0
                                    ? 'font-bold text-foreground'
                                    : cIdx === 1
                                    ? 'font-semibold text-primary'
                                    : 'text-muted-foreground'
                                }`}
                              >
                                {renderGuideText(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {section.table.caption && (
                      <div className="bg-muted/30 px-4 py-2.5 text-xs text-muted-foreground border-t border-border/60">
                        {section.table.caption}
                      </div>
                    )}
                  </div>
                )}
                {section.afterTableBody && (
                  <p className="text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                    {renderGuideText(section.afterTableBody)}
                  </p>
                )}
                {section.subsections && section.subsections.length > 0 && (
                  <div className="space-y-4 pt-2">
                    {section.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="space-y-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {sub.subheading}
                        </h3>
                        <p className="text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                          {renderGuideText(sub.body)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Guide FAQs with Schema */}
          {guide.faqs.length > 0 && (
            <FaqBlock
              heading="Frequently Asked Questions"
              subheading="Key technical questions answered by our engineering team."
              faqs={guide.faqs}
              id="guide-faq"
            />
          )}

          {/* Sibling Articles & Commercial Links */}
          <RelatedLinks
            heading="Explore Related Guides & Models"
            subheading="Deepen your technical knowledge or compare models in our catalog."
            links={relatedLinks}
          />
        </div>

        <JsonLd data={articleSchema} />
        <JsonLd data={breadcrumbsSchema} />
      </article>
    )
  }

  // 2. Fallback to Payload CMS Post
  let cmsPost: any = null
  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({
      collection: 'posts',
      limit: 1,
      where: { slug: { equals: decodedSlug } },
    })
    cmsPost = result.docs?.[0] || null
  } catch (_err) {
    // ignore
  }

  if (cmsPost) {
    return (
      <article className="pb-16 pt-16">
        <div className="container max-w-4xl">
          <PostHero post={cmsPost as any} />
          <div className="mt-8">
            <RichText data={cmsPost.content as any} enableGutter={false} />
          </div>
        </div>
      </article>
    )
  }

  notFound()
}
