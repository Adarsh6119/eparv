import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { DirectAnswer, FaqBlock } from '@/components/seo'
import { getGuideBySlug, GUIDE_LIST, GUIDES } from '@/data/guides'
import { renderGuideText } from '@/utilities/renderGuideText'

describe('Guide post: best-electric-cycle-under-30000', () => {
  it('registers SEO metadata, quick answer, comparison tables, and FAQs in GUIDES', () => {
    const guide = GUIDES['best-electric-cycle-under-30000']
    expect(guide).toBeDefined()
    expect(getGuideBySlug('/posts/best-electric-cycle-under-30000')).toBe(guide)

    expect(guide.title).toBe('Best Electric Cycle Under ₹30,000 in India (2026)')
    expect(guide.metaTitle).toBe('Best Electric Cycle Under ₹30,000 in India (2026) | Eparv')
    expect(guide.metaDescription).toBe(
      'Looking for the best electric cycle under 30000? Compare price, range and warranty of top e-cycles in India and book a free Eparv test ride.',
    )
    expect(guide.url).toBe('/posts/best-electric-cycle-under-30000')
    expect(guide.author).toBe('Eparv Product Team')
    expect(guide.directAnswerKeyPoints).toHaveLength(4)
    expect(guide.sections[0].table?.rows).toHaveLength(8)
    expect(guide.faqs).toHaveLength(5)
  })

  it('renders quick answer, clickable internal/WhatsApp links, and FAQs without raw markdown', () => {
    const guide = GUIDES['best-electric-cycle-under-30000']
    const html = renderToStaticMarkup(
      React.createElement(
        'div',
        null,
        React.createElement(DirectAnswer, {
          text: guide.directAnswer,
          keyPoints: guide.directAnswerKeyPoints,
        }),
        ...guide.sections.map((section, idx) =>
          React.createElement(
            'section',
            { key: idx },
            React.createElement('h2', null, section.heading),
            section.body ? React.createElement('p', null, renderGuideText(section.body)) : null,
          ),
        ),
        React.createElement(FaqBlock, {
          heading: 'Frequently Asked Questions',
          faqs: guide.faqs,
        }),
      ),
    )

    expect(html).toContain('Best for daily commuting: Eparv Satya or Eparv Panther, ₹24,999, 55 km range')
    expect(html).toContain('href="/electric-cycles/eparv-satya"')
    expect(html).toContain('href="/electric-cycles/eparv-panther"')
    expect(html).toContain('href="/electric-cycles/eparv-savitri"')
    expect(html).toContain('href="/electric-cycles/eparv-visalka"')
    expect(html).toContain('href="/electric-cycles/eparv-lahari"')
    expect(html).toContain('href="/electric-cycle-under-25000"')
    expect(html).toContain('href="/posts/best-electric-cycle-in-india"')
    expect(html).toContain('href="/book-test-ride"')
    expect(html).toContain('href="https://wa.me/919968984030"')
    expect(html).not.toContain('[See the Eparv Satya]')
    expect(html).not.toContain('[Book a free Eparv test ride]')
  })

  it('is listed in GUIDE_LIST for /blog and blog-sitemap.xml generation', () => {
    expect(GUIDE_LIST.some((g) => g.slug === 'best-electric-cycle-under-30000')).toBe(true)
    expect(GUIDES['best-electric-cycle-in-india'].siblingPostSlugs).toContain(
      'best-electric-cycle-under-30000',
    )
  })
})

describe('Guide post: best-range-electric-cycle-in-india', () => {
  it('registers SEO metadata, comparison tables, and FAQs in GUIDES', () => {
    const guide = GUIDES['best-range-electric-cycle-in-india']
    expect(guide).toBeDefined()
    expect(getGuideBySlug('/posts/best-range-electric-cycle-in-india')).toBe(guide)

    expect(guide.title).toBe('Highest Range Electric Cycles in India (2026): Claimed vs Real')
    expect(guide.metaTitle).toBe('Best Range Electric Cycle in India (2026): Claimed vs Real')
    expect(guide.metaDescription).toBe(
      'Which is the best range electric cycle in India? Compare claimed range and price, understand real-world range and pick the right e-cycle for your commute.',
    )
    expect(guide.url).toBe('/posts/best-range-electric-cycle-in-india')
    expect(guide.sections[0].table?.rows).toHaveLength(9)
    expect(guide.sections[1].table?.rows).toHaveLength(4)
    expect(guide.sections[5].table?.rows).toHaveLength(4)
    expect(guide.faqs).toHaveLength(4)
    expect(GUIDE_LIST.some((g) => g.slug === 'best-range-electric-cycle-in-india')).toBe(true)
    expect(GUIDES['best-electric-cycle-in-india'].siblingPostSlugs).toContain(
      'best-range-electric-cycle-in-india',
    )
  })

  it('renders body and table-cell links cleanly without raw markdown', () => {
    const guide = GUIDES['best-range-electric-cycle-in-india']
    const html = renderToStaticMarkup(
      React.createElement(
        'div',
        null,
        ...guide.sections.map((section, idx) =>
          React.createElement(
            'section',
            { key: idx },
            React.createElement('h2', null, section.heading),
            section.body ? React.createElement('p', null, renderGuideText(section.body)) : null,
            section.table
              ? React.createElement(
                  'table',
                  null,
                  React.createElement(
                    'tbody',
                    null,
                    section.table.rows.map((row, rIdx) =>
                      React.createElement(
                        'tr',
                        { key: rIdx },
                        row.map((cell, cIdx) =>
                          React.createElement('td', { key: cIdx }, renderGuideText(cell)),
                        ),
                      ),
                    ),
                  ),
                )
              : null,
          ),
        ),
        React.createElement(FaqBlock, {
          heading: 'Frequently Asked Questions',
          faqs: guide.faqs,
        }),
      ),
    )

    expect(html).toContain('href="https://motovolt.co/products/kivo-1"')
    expect(html).toContain('href="https://epochindia.com/electric-cycle/"')
    expect(html).toContain('href="/posts/electric-cycle-real-range-pas-vs-throttle"')
    expect(html).toContain('href="/posts/best-electric-cycle-in-india"')
    expect(html).toContain('href="/book-test-ride"')
    expect(html).toContain('href="https://wa.me/919968984030"')
    expect(html).not.toContain('([Motovolt]')
    expect(html).not.toContain('[pedal assist vs throttle range]')
  })
})
