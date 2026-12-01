export interface VerifiedDealer {
  id: string
  businessName: string
  contactPerson?: string | null
  slug: string
  address: string | null
  city: string
  state: string
  pincode: string | null
  phone: string
  hours: string | null
  modelsStocked: string[]
  email: string | null
  mapUrl: string | null
  lat: number | null
  lng: number | null
  verifiedDate: string | null
  isPublicListing: boolean
}

/**
 * Verified Dealers Only:
 * Per ground rules: NEVER invent data. Unknown = null.
 * No fake reviews, fake dealers, fake phone numbers, fake addresses or fake hours.
 * Each record uses only details explicitly provided by Eparv.
 */
export const VERIFIED_DEALERS: VerifiedDealer[] = [
  {
    id: 'bablu-cycle-store-varanasi',
    businessName: 'Bablu Cycle Store',
    contactPerson: null,
    slug: 'bablu-cycle-store-varanasi',
    address: null,
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    pincode: null,
    phone: '+91 77058 26607',
    hours: null,
    modelsStocked: [],
    email: null,
    mapUrl: null,
    lat: null,
    lng: null,
    verifiedDate: '2026-12-01',
    isPublicListing: true,
  },
  {
    id: 'durga-cycle-varanasi',
    businessName: 'Durga Cycle',
    contactPerson: 'Suresh Singh',
    slug: 'durga-cycle-varanasi',
    address: null,
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    pincode: null,
    phone: '+91 73551 81879',
    hours: null,
    modelsStocked: [],
    email: null,
    mapUrl: null,
    lat: null,
    lng: null,
    verifiedDate: '2026-12-01',
    isPublicListing: true,
  },
  {
    id: 'yadav-cycle-varanasi',
    businessName: 'Yadav Cycle',
    contactPerson: null,
    slug: 'yadav-cycle-varanasi',
    address: null,
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    pincode: null,
    phone: '+91 96163 02327',
    hours: null,
    modelsStocked: [],
    email: null,
    mapUrl: null,
    lat: null,
    lng: null,
    verifiedDate: '2026-12-01',
    isPublicListing: true,
  },
]

export function getVerifiedDealersByCity(citySlug: string): VerifiedDealer[] {
  return VERIFIED_DEALERS.filter(
    (d) => d.isPublicListing && d.city.toLowerCase().replace(/\s+/g, '-') === citySlug.toLowerCase(),
  )
}

export function getVerifiedDealersByState(stateSlug: string): VerifiedDealer[] {
  return VERIFIED_DEALERS.filter(
    (d) =>
      d.isPublicListing &&
      d.state.toLowerCase().replace(/\s+/g, '-') === stateSlug.toLowerCase(),
  )
}

export function getVerifiedDealerBySlug(slug: string): VerifiedDealer | undefined {
  return VERIFIED_DEALERS.find((d) => d.isPublicListing && d.slug === slug)
}
