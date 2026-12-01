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
  ]
}
