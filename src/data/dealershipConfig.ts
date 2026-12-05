import { getConfirmedClaimOrFallback, isClaimVerified } from './claims'

export type DealershipStateSlug = 'delhi-ncr' | 'uttar-pradesh' | 'bihar' | 'madhya-pradesh'

export type DealershipTierId = 'retailer' | 'experience-center' | 'master-distributor'

export interface DealershipStateMeta {
  state: string
  stateSlug: DealershipStateSlug
  customerHubSlug: string
}

export const DEALERSHIP_STATES: DealershipStateMeta[] = [
  {
    state: 'Delhi NCR',
    stateSlug: 'delhi-ncr',
    customerHubSlug: '/electric-cycle-in-delhi-ncr',
  },
  {
    state: 'Uttar Pradesh',
    stateSlug: 'uttar-pradesh',
    customerHubSlug: '/electric-cycle-in-uttar-pradesh',
  },
  {
    state: 'Bihar',
    stateSlug: 'bihar',
    customerHubSlug: '/electric-cycle-in-bihar',
  },
  {
    state: 'Madhya Pradesh',
    stateSlug: 'madhya-pradesh',
    customerHubSlug: '/electric-cycle-in-madhya-pradesh',
  },
]

export interface DealershipTierConfig {
  id: DealershipTierId
  name: string
  badge: string
  investmentRange: string
  spaceRequirement: string
  initialInventory: string
  targetProfile: string
  marginLabel: string
  territoryLabel: string
  royaltyLabel: string
  features: string[]
}

export function getDealershipTiers(): DealershipTierConfig[] {
  const marginText = getConfirmedClaimOrFallback(
    'dealerMargin25_35',
    '25%–35% gross retail margin',
    'Contact us for terms',
  )
  const territoryText = getConfirmedClaimOrFallback(
    'territoryExclusivity',
    'Exclusive pin-code / territory protection',
    'Contact us for terms',
  )
  const leadRoutingText = getConfirmedClaimOrFallback(
    'leadPassThrough',
    '100% website lead pass-through',
    'Contact us for terms',
  )
  const royaltyText = getConfirmedClaimOrFallback(
    'zeroRoyalty',
    '0% franchise royalty',
    'Contact us for terms',
  )

  return [
    {
      id: 'retailer',
      name: 'Authorized Retailer',
      badge: 'Store-in-Store Model',
      investmentRange: '₹1.5 L – ₹3 Lakh',
      spaceRequirement: '150 – 200 sq.ft.',
      initialInventory: '4 to 6 Display Cycles',
      targetProfile: 'Existing bicycle, two-wheeler, auto, or electronics shop owners adding an EV line',
      marginLabel: marginText,
      territoryLabel: territoryText,
      royaltyLabel: royaltyText,
      features: [
        'Low initial capital commitment inside an existing retail outlet',
        'Branded floor display and wall signage kit',
        `Retail margins: ${marginText}`,
        'Technician maintenance manuals and product orientation',
      ],
    },
    {
      id: 'experience-center',
      name: 'Exclusive Experience Center',
      badge: 'Dedicated Showroom',
      investmentRange: '₹5 L – ₹10 Lakh',
      spaceRequirement: '350 – 600 sq.ft.',
      initialInventory: '10 to 15 Cycles + Demo Fleet',
      targetProfile: 'Entrepreneurs opening a dedicated Eparv electric cycle showroom',
      marginLabel: marginText,
      territoryLabel: territoryText,
      royaltyLabel: royaltyText,
      features: [
        `Territory allotment terms: ${territoryText}`,
        'Storefront LED signage and interior display podiums',
        `Lead routing terms: ${leadRoutingText}`,
        `Retail margins: ${marginText}`,
      ],
    },
    {
      id: 'master-distributor',
      name: 'District Master Distributor',
      badge: 'Regional & Fleet Scale',
      investmentRange: '₹15 Lakh+',
      spaceRequirement: '800+ sq.ft. (Showroom + Storage)',
      initialInventory: '25+ Cycles + Spare Parts Depot',
      targetProfile: 'Distribution houses and B2B / commercial fleet suppliers',
      marginLabel: marginText,
      territoryLabel: territoryText,
      royaltyLabel: royaltyText,
      features: [
        `District-level territory terms: ${territoryText}`,
        'Sub-dealer onboarding capability (subject to partner agreement)',
        'B2B commercial delivery fleet supply support',
        `Royalty terms: ${royaltyText}`,
      ],
    },
  ]
}

export const DEALERSHIP_WHO_CAN_APPLY: Array<{ title: string; description: string }> = [
  {
    title: 'Bicycle & Sports Retailers',
    description:
      'Existing cycle store owners looking to expand into electric bicycles with minimal layout changes.',
  },
  {
    title: 'Two-Wheeler & Auto Accessory Dealers',
    description:
      'Showroom and spare-parts operators adding entry-level urban electric mobility options.',
  },
  {
    title: 'Consumer Electronics & Appliance Stores',
    description:
      'Multi-brand retail shop owners seeking a high-visibility store-in-store EV category.',
  },
  {
    title: 'First-Time EV Entrepreneurs & Distributors',
    description:
      'Local investors with commercial retail space ready to establish a dedicated Eparv outlet.',
  },
]

export interface DealershipOnboardingStep {
  step: string
  title: string
  timeframe: string
  description: string
}

export function getDealershipOnboardingSteps(): DealershipOnboardingStep[] {
  const launchWindow = isClaimVerified('launch14Days') ? 'Day 12+' : 'Schedule confirmed on approval'
  const leadSupport = getConfirmedClaimOrFallback(
    'leadPassThrough',
    'Direct enquiries from eparvmotors.com routed to your showroom',
    'Contact us for terms',
  )
  const territoryNote = getConfirmedClaimOrFallback(
    'territoryExclusivity',
    'Pin-code exclusivity terms confirmed in agreement',
    'Territory scope shared during review — contact us for terms',
  )

  return [
    {
      step: '01',
      title: 'Submit Dealership Application',
      timeframe: 'Step 1',
      description:
        'Share your city, available retail space, business background, and preferred investment tier.',
    },
    {
      step: '02',
      title: 'Territory & Profile Review',
      timeframe: 'Step 2',
      description: `Our partnerships desk evaluates city availability and reviews commercial terms. ${territoryNote}.`,
    },
    {
      step: '03',
      title: 'Showroom Setup & Inventory Dispatch',
      timeframe: 'Step 3',
      description:
        'Receive store display guidelines, signage assets, product stock, and technician orientation.',
    },
    {
      step: '04',
      title: 'Directory Listing & Sales Launch',
      timeframe: launchWindow,
      description: `Your showroom goes live on the Eparv dealer directory. Lead routing policy: ${leadSupport}.`,
    },
  ]
}

export interface DealershipFaqItem {
  question: string
  answer: string
}

export function getDealershipGeneralFaqs(): DealershipFaqItem[] {
  const marginAnswer = isClaimVerified('dealerMargin25_35')
    ? 'Authorized Eparv dealers earn 25% to 35% gross retail margin on electric cycle sales.'
    : 'Dealer margins depend on the selected partnership tier and order volume — contact us for terms.'

  const territoryAnswer = isClaimVerified('territoryExclusivity')
    ? 'Eparv assigns protected pin-code territories to authorized experience centers and master distributors.'
    : 'Territory allocation rules are defined per city and partnership tier during onboarding — contact us for terms.'

  const royaltyAnswer = isClaimVerified('zeroRoyalty')
    ? 'Eparv charges 0% ongoing franchise royalty on dealer sales.'
    : 'Royalty and commercial fee structures are detailed in the partner term sheet — contact us for terms.'

  const roiAnswer = isClaimVerified('roi4to6Months')
    ? 'Break-even timelines depend on monthly unit throughput, with historical benchmarks around 4 to 6 months.'
    : 'Break-even timelines depend on local rent, tier capital, and monthly sales volume — contact us for terms.'

  return [
    {
      question: 'What is the minimum investment and space required for an Eparv dealership?',
      answer:
        'The Authorized Retailer tier starts from ₹1.5 Lakh with 150–200 sq. ft. of display area inside an existing store. Dedicated Experience Centers require 350–600 sq. ft. and ₹5–10 Lakh, while Master Distributorships require 800+ sq. ft. and ₹15 Lakh+.',
    },
    {
      question: 'What profit margins and royalty terms apply to Eparv dealers?',
      answer: `${marginAnswer} ${royaltyAnswer}`,
    },
    {
      question: 'How does Eparv handle territory allocation for dealers?',
      answer: territoryAnswer,
    },
    {
      question: 'What is the expected break-even timeline and launch schedule?',
      answer: `${roiAnswer} Onboarding timelines are finalized once your business profile and city availability are reviewed.`,
    },
    {
      question: 'How do spare parts and servicing work for dealers in regional cities?',
      answer:
        'Eparv cycles use standard bicycle mechanical hardware (brakes, tyres, tubes, chains) that any local cycle technician can service immediately, while electric components (250W BLDC motor, controller, lithium battery, and frame) are backed by manufacturer warranty and genuine spares dispatch.',
    },
    {
      question: 'Do Eparv dealers get support for buyer EMI and B2B bulk orders?',
      answer:
        'Yes. Customers have access to eligible card and partner financing options at checkout, and authorized experience centers and master distributors can also work with our partnerships desk on local institutional, campus, and delivery-fleet enquiries.',
    },
    {
      question: 'How are online website enquiries and orders handled in a dealer territory?',
      answer:
        'Riders submitting city enquiries or test-ride requests on eparvmotors.com are matched against active showroom territories. Exact online-order fulfillment and lead-routing rules are documented in your partner commercial agreement during onboarding.',
    },
  ]
}

export interface TierComparisonRow {
  metric: string
  retailer: string
  experienceCenter: string
  masterDistributor: string
}

export const TIER_COMPARISON_ROWS: TierComparisonRow[] = [
  {
    metric: 'Initial Capital',
    retailer: '₹1.5 L – ₹3 Lakh',
    experienceCenter: '₹5 L – ₹10 Lakh',
    masterDistributor: '₹15 Lakh+',
  },
  {
    metric: 'Minimum Floor Space',
    retailer: '150 – 200 sq.ft. (Store-in-Store)',
    experienceCenter: '350 – 600 sq.ft. (Dedicated Showroom)',
    masterDistributor: '800+ sq.ft. (Showroom + Storage)',
  },
  {
    metric: 'Opening Stock & Demo',
    retailer: '4 – 6 Display Cycles',
    experienceCenter: '10 – 15 Cycles + Demo Fleet',
    masterDistributor: '25+ Cycles + Spare Parts Depot',
  },
  {
    metric: 'Ideal Partner Profile',
    retailer: 'Cycle, auto, or electronics shop owners',
    experienceCenter: 'Dedicated EV showroom entrepreneurs',
    masterDistributor: 'Regional distributors & fleet suppliers',
  },
  {
    metric: 'Territory Scope',
    retailer: 'Local retail catchment / pin-code',
    experienceCenter: 'Protected city zone / cluster',
    masterDistributor: 'District-wide master territory',
  },
  {
    metric: 'Branding & Display Kit',
    retailer: 'Floor display & wall branding kit',
    experienceCenter: '3D LED storefront signage & podiums',
    masterDistributor: 'Flagship branding + regional kits',
  },
  {
    metric: 'Website Leads & Directory',
    retailer: 'Authorized dealer directory listing',
    experienceCenter: 'Priority showroom listing & local leads',
    masterDistributor: 'District lead routing + fleet referrals',
  },
  {
    metric: 'B2B & Sub-Dealer Rights',
    retailer: 'Retail customer sales',
    experienceCenter: 'Local B2B & campus orders',
    masterDistributor: 'Sub-dealer onboarding + B2B fleets',
  },
]

export interface DealerLaunchPillar {
  title: string
  subtitle: string
  items: string[]
}

export const DEALER_LAUNCH_PILLARS: DealerLaunchPillar[] = [
  {
    title: 'Showroom Branding & Display Assets',
    subtitle: 'Turnkey physical merchandising',
    items: [
      'Illuminated exterior fascia designs and branded wall backdrops',
      'Model display stands, spec placards, and comparison sheets',
      'Test-ride handover checklists and buyer walkthrough guides',
    ],
  },
  {
    title: 'Technical Training & Spares Architecture',
    subtitle: 'Low-friction service operations',
    items: [
      'Standard bicycle mechanical parts keep routine repairs local and fast',
      'Warranty-backed coverage on frames (60m), motors (24m), and batteries (12m)',
      'Technician orientation manuals and fast-moving electrical spares kits',
    ],
  },
  {
    title: 'Digital Demand & Local Directory SEO',
    subtitle: 'Built-in local buyer discovery',
    items: [
      'Dedicated showroom page on eparvmotors.com/dealers with phone & WhatsApp CTA',
      'Cross-links from city and state electric cycle landing pages',
      'Direct capture of local test-ride and quote requests in your catchment',
    ],
  },
  {
    title: 'Multiple Revenue Streams & B2B Fleet Channel',
    subtitle: 'Beyond single-cycle margins',
    items: [
      '5-model lineup spanning ₹18,999 to ₹24,999 across commuter, MTB, and utility segments',
      'Repeat revenue from helmets, locks, rear carriers, batteries, and periodic servicing',
      'Commercial B2B opportunities for delivery riders, campuses, factories, and townships',
    ],
  },
]

export const DEALER_APPLICATION_CHECKLIST: Array<{ label: string; detail: string }> = [
  {
    label: 'Retail Space & Frontage',
    detail: '150–200 sq.ft. (Retailer), 350–600 sq.ft. (Experience Center), or 800+ sq.ft. (Distributor)',
  },
  {
    label: 'Exact City & Pin-Code',
    detail: 'Target market area and main road / market landmark for territory feasibility review',
  },
  {
    label: 'Business Registration / GST / PAN',
    detail: 'Existing proprietorship, partnership, or company registration details for commercial billing',
  },
  {
    label: 'Preferred Partnership Tier',
    detail: 'Capital range alignment from ₹1.5 Lakh (Retailer) up to ₹15 Lakh+ (Master Distributor)',
  },
  {
    label: 'Service & Demo Readiness',
    detail: 'Basic space to store demo bikes, charge removable 36V batteries, and host customer test rides',
  },
]

export function getCityTierFitReason(params: {
  city: string
  state: string
  populationTier: string | null
  recommendedTier: DealershipTierId | null
}): string | null {
  const { city, state, populationTier, recommendedTier } = params
  if (!recommendedTier) return null

  if (recommendedTier === 'master-distributor') {
    return `${city} acts as a regional commercial hub in ${state}, making a District Master Distributorship suited for supplying sub-dealers, corporate fleets, and multi-pin-code retail demand.`
  }

  if (recommendedTier === 'experience-center') {
    const tierNote = populationTier === 'metro' ? 'metro commuter density' : 'strong urban catchment'
    return `${city}'s ${tierNote} and diverse buyer mix (daily commuters, students, and local traders) favor an Exclusive Experience Center carrying all 5 Eparv models with a dedicated test-ride demo fleet.`
  }

  return `${city}'s compact daily commute corridors and active local cycle/two-wheeler market make the Authorized Retailer store-in-store model a fast, capital-efficient way to launch Eparv sales from ₹1.5 Lakh.`
}

export interface CityBuyerSegment {
  segment: string
  recommendedModels: string
  demandDriver: string
}

export function getCityBuyerSegments(city: string, state: string): CityBuyerSegment[] {
  return [
    {
      segment: 'Daily Office & Market Commuters',
      recommendedModels: 'Eparv Panther (₹19,999) · Eparv Satya (₹21,000)',
      demandDriver: `Short 4–12 km daily trips across ${city} where 250W pedal assist replaces petrol two-wheeler costs without RTO registration or driving license requirements.`,
    },
    {
      segment: 'Students & Coaching / Campus Riders',
      recommendedModels: 'Eparv Panther (₹19,999) · Eparv Visalka (₹24,999)',
      demandDriver: `College, hostel, and coaching commutes across ${city}, ${state} benefit from removable 36V indoor-chargeable batteries and zero licensing barriers.`,
    },
    {
      segment: 'Shopkeepers, Traders & Delivery Riders',
      recommendedModels: 'Eparv Savitri (₹18,999) · Eparv Lahari (₹21,999)',
      demandDriver: `Extended 110 km PAS range and heavy-duty rear carrier support (140 kg payload on Savitri) for parcel drops, mandi runs, and gig delivery shifts.`,
    },
    {
      segment: 'Families, Senior Citizens & Fitness Riders',
      recommendedModels: 'Eparv Savitri (₹18,999) · Eparv Visalka (₹24,999)',
      demandDriver: `Upright roadster comfort for neighborhood errands and front-suspension trail capability for broken roads, speed bumps, and weekend rides.`,
    },
  ]
}

export function getStateDealershipSeo(
  stateMeta: DealershipStateMeta,
  cityCount: number,
  verifiedDealerCount: number,
): { title: string; description: string } {
  const titleByState: Record<DealershipStateSlug, string> = {
    'delhi-ncr': 'Electric Cycle Dealership in Delhi NCR | Eparv Motors', // 53 chars
    'uttar-pradesh': 'Electric Cycle Dealership in Uttar Pradesh | Eparv', // 50 chars
    bihar: 'Electric Cycle Dealership in Bihar: 3 Tiers | Eparv', // 51 chars
    'madhya-pradesh': 'Electric Cycle Dealership in Madhya Pradesh | Eparv', // 51 chars
  }

  const dealerSuffix =
    verifiedDealerCount > 0 ? ` (${verifiedDealerCount} listed dealers)` : ''

  const rawDescriptionByState: Record<DealershipStateSlug, string> = {
    'delhi-ncr': `Planning an e-cycle dealership in Delhi NCR? Explore 3 investment tiers starting from ₹1.5 Lakh across ${cityCount} priority NCR cities. Check availability now.`,
    'uttar-pradesh': `Planning an e-cycle dealership in Uttar Pradesh? Check 3 investment tiers from ₹1.5 Lakh across ${cityCount} UP cities${dealerSuffix}. Check availability today.`,
    bihar: `Planning an e-cycle dealership in Bihar? Review 3 investment tiers starting from ₹1.5 Lakh across ${cityCount} Bihar cities. Check territory availability now.`,
    'madhya-pradesh': `Planning an e-cycle dealership in Madhya Pradesh? Explore 3 investment tiers from ₹1.5 Lakh across ${cityCount} MP cities. Check territory availability today.`,
  }

  return {
    title: titleByState[stateMeta.stateSlug],
    description: rawDescriptionByState[stateMeta.stateSlug],
  }
}

export function getStateDealershipIntro(
  stateMeta: DealershipStateMeta,
  cityNames: string[],
  verifiedDealerCount: number,
): string {
  const cityList = cityNames.join(', ')
  const dealerNote =
    verifiedDealerCount > 0
      ? ` Currently, ${verifiedDealerCount} dealer listing${verifiedDealerCount === 1 ? ' is' : 's are'} active in the ${stateMeta.state} directory.`
      : ''

  return `Explore Eparv electric cycle dealership and distribution opportunities in ${stateMeta.state}. Priority launch coverage spans ${cityNames.length} cities (${cityList}) with 3 partnership tiers starting from ₹1.5 Lakh.${dealerNote} Commercial margins, territory scope, and launch timelines are confirmed directly during partner review — contact us for terms.`
}

export function getCityDealershipSeo(
  cityName: string,
  stateName: string,
  territoryStatus: string | null,
  verifiedDealerCount: number,
): { title: string; description: string } {
  const candidateTitles = [
    `Electric Cycle Dealership in ${cityName} | Eparv Enquiry`,
    `Electric Cycle Dealership in ${cityName} – 3 Tiers | Eparv`,
    `Electric Cycle Dealership in ${cityName} | Eparv Motors`,
    `Electric Cycle Dealership in ${cityName} | Eparv EV`,
    `Electric Cycle Dealership in ${cityName} | Eparv`,
  ]
  const title =
    candidateTitles.find((t) => t.length >= 50 && t.length <= 60) ??
    candidateTitles.find((t) => t.length <= 60) ??
    candidateTitles[candidateTitles.length - 1]

  const statusText =
    territoryStatus === 'taken'
      ? 'territory allocated'
      : territoryStatus === 'reserved'
      ? 'territory under review'
      : 'territory open'

  const proofPoint =
    verifiedDealerCount > 0
      ? `${verifiedDealerCount} listed dealers and 3 investment tiers from ₹1.5 Lakh`
      : `3 investment tiers starting from ₹1.5 Lakh (${statusText})`

  const candidateDescriptions = [
    `Planning an e-cycle dealership in ${cityName}, ${stateName}? Explore ${proofPoint}. Apply online today.`,
    `Planning an e-cycle dealership in ${cityName}? Explore ${proofPoint}. Check territory availability today.`,
    `Start an e-cycle dealership in ${cityName}, ${stateName}. Review 3 tiers from ₹1.5 Lakh (${statusText}). Check availability today.`,
  ]

  const description =
    candidateDescriptions.find((d) => d.length >= 140 && d.length <= 155) ??
    candidateDescriptions.find((d) => d.length <= 155) ??
    candidateDescriptions[candidateDescriptions.length - 1]

  return { title, description }
}

export function getCitySpecificFaqs(params: {
  city: string
  state: string
  territoryStatus: string | null
  nearbyCityNames: string[]
  verifiedDealerNames: string[]
  customerCityPageUrl: string | null
}): DealershipFaqItem[] {
  const { city, state, territoryStatus, nearbyCityNames, verifiedDealerNames, customerCityPageUrl } =
    params

  const territoryDirect =
    territoryStatus === 'taken'
      ? `Primary dealership territory in ${city} is currently allocated, though sub-dealer or nearby zones may be open.`
      : territoryStatus === 'reserved'
      ? `Dealership applications for ${city} are currently under review on a first-come priority basis.`
      : `Eparv dealership territory in ${city}, ${state} is currently marked open for new retail and experience-center applications.`

  const dealerOrNearbySentence =
    verifiedDealerNames.length > 0
      ? `Listed Eparv partners in ${city} include ${verifiedDealerNames.join(', ')}. Additional retail zones are evaluated during onboarding — contact us for terms.`
      : nearbyCityNames.length > 0
      ? `Priority launch cities tracked nearby in ${state} include ${nearbyCityNames.slice(0, 4).join(', ')}.${
          customerCityPageUrl
            ? ` Riders can already view Eparv cycle availability on the ${city} customer page.`
            : ''
        }`
      : `Contact our partnerships desk with your shop address and pin-code in ${city} to verify local zone availability.`

  const cityFaq1: DealershipFaqItem = {
    question: `Is the Eparv electric cycle dealership territory available in ${city}?`,
    answer: `${territoryDirect} ${dealerOrNearbySentence}`,
  }

  const cityFaq2: DealershipFaqItem = {
    question: `How can shop owners in ${city}, ${state} apply for an Eparv dealership?`,
    answer: `Submit the ${city} dealership enquiry form below with your contact details, city, and preferred investment tier from ₹1.5 Lakh. Our partnerships team reviews retail space and shares commercial terms directly with shortlisted applicants.`,
  }

  const general = getDealershipGeneralFaqs()
  return [cityFaq1, cityFaq2, general[0], general[1], general[3]]
}
