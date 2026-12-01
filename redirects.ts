import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all IE browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  // The homepage lives at "/" — a CMS page at /home would duplicate it.
  const homeRedirect = {
    destination: '/',
    statusCode: 301,
    source: '/home',
  }

  const dealershipRootRedirect = {
    source: '/electric-cycle-dealership',
    destination: '/become-a-dealer',
    statusCode: 301,
  }

  // Canonical Fix: 301-redirect any -electric-bike or legacy Visakka model URL to clean canonical URL
  const modelElectricBikeRedirects = [
    {
      source: '/electric-cycles/eparv-panther-electric-bike',
      destination: '/electric-cycles/eparv-panther',
      statusCode: 301,
    },
    {
      source: '/electric-cycles/eparv-visakka-electric-bike',
      destination: '/electric-cycles/eparv-visalka',
      statusCode: 301,
    },
    {
      source: '/electric-cycles/eparv-visakka',
      destination: '/electric-cycles/eparv-visalka',
      statusCode: 301,
    },
    {
      source: '/electric-cycles/eparv-visalka-electric-bike',
      destination: '/electric-cycles/eparv-visalka',
      statusCode: 301,
    },
    {
      source: '/electric-cycles/eparv-lahari-electric-bike',
      destination: '/electric-cycles/eparv-lahari',
      statusCode: 301,
    },
    {
      source: '/electric-cycles/eparv-savitri-electric-bike',
      destination: '/electric-cycles/eparv-savitri',
      statusCode: 301,
    },
    {
      source: '/electric-cycles/eparv-satya-electric-bike',
      destination: '/electric-cycles/eparv-satya',
      statusCode: 301,
    },
  ]

  // Consolidate parallel /electric-cycle-in/:slug URLs into canonical /electric-cycle-in-:slug
  const citySubpathRedirects = [
    {
      source: '/electric-cycle-in/:slug',
      destination: '/electric-cycle-in-:slug',
      statusCode: 301,
    },
  ]

  // Fix dead links / calculator aliases / comparison routes
  const guideAliases = [
    {
      source: '/posts/electric-cycle-running-cost-calculator',
      destination: '/posts/electric-cycle-running-cost-per-km',
      statusCode: 301,
    },
    {
      source: '/compare/eparv-vs-emotorad',
      destination: '/posts/eparv-vs-emotorad-electric-cycle',
      statusCode: 301,
    },
    {
      source: '/eparv-vs-emotorad',
      destination: '/posts/eparv-vs-emotorad-electric-cycle',
      statusCode: 301,
    },
    {
      source: '/blog/best-electric-cycle-in-india',
      destination: '/posts/best-electric-cycle-in-india',
      statusCode: 301,
    },
    {
      source: '/best-electric-cycle-in-india',
      destination: '/posts/best-electric-cycle-in-india',
      statusCode: 301,
    },
    {
      source: '/compare/best-electric-cycle-in-india',
      destination: '/posts/best-electric-cycle-in-india',
      statusCode: 301,
    },
  ]

  // Apex domain enforcement for www & legacy eparvingenuity.com -> https://eparvmotors.com
  const domainRedirects = [
    {
      source: '/:path*',
      has: [
        {
          type: 'host' as const,
          value: 'www.eparvmotors.com',
        },
      ],
      destination: 'https://eparvmotors.com/:path*',
      statusCode: 301,
    },
    {
      source: '/:path*',
      has: [
        {
          type: 'host' as const,
          value: 'eparvingenuity.com',
        },
      ],
      destination: 'https://eparvmotors.com/:path*',
      statusCode: 301,
    },
    {
      source: '/:path*',
      has: [
        {
          type: 'host' as const,
          value: 'www.eparvingenuity.com',
        },
      ],
      destination: 'https://eparvmotors.com/:path*',
      statusCode: 301,
    },
  ]

  return [
    internetExplorerRedirect,
    homeRedirect,
    dealershipRootRedirect,
    ...domainRedirects,
    ...modelElectricBikeRedirects,
    ...citySubpathRedirects,
    ...guideAliases,
  ]
}
