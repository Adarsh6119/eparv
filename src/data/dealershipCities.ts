import rawCities from '../../data/dealership_cities.json'
import type { DealershipStateSlug, DealershipTierId } from './dealershipConfig'

export type PopulationTier = 'metro' | 'tier-2' | 'tier-3'
export type TerritoryStatus = 'available' | 'reserved' | 'taken'

export interface LocalDemandSignal {
  text: string
  source: string
  date: string
}

export interface LocalMarketNote {
  text: string
  source: string
}

export interface DealershipCityRecord {
  slug: string
  city: string
  state: string
  state_slug: DealershipStateSlug
  region_group: string
  customer_city_page_url: string | null
  population_tier: PopulationTier | null
  territory_status: TerritoryStatus | null
  existing_dealer_id: string | null
  recommended_tier: DealershipTierId | null
  local_demand_signals: LocalDemandSignal[]
  local_market_notes: LocalMarketNote[]
  nearby_cities: string[]
  indexable: boolean
  last_reviewed: string | null
}

export interface IndexingGateResult {
  passes: boolean
  reasons: string[]
  distinctBlockCount: number
}

const VALID_TERRITORY_STATUSES = new Set<TerritoryStatus>(['available', 'reserved', 'taken'])
const VALID_TIERS = new Set<DealershipTierId>([
  'retailer',
  'experience-center',
  'master-distributor',
])

/**
 * Strict programmatic indexing gate (Section 3):
 * A city page is indexable = true ONLY IF all of the following hold:
 * 1. Flagged `indexable === true` in data/dealership_cities.json
 * 2. At least 2 valid local_demand_signals (with text, source, date) OR local_market_notes (with text, source)
 * 3. territory_status is set ('available' | 'reserved' | 'taken')
 * 4. recommended_tier is set ('retailer' | 'experience-center' | 'master-distributor')
 * 5. At least 3 material content blocks on the page differ from other cities (not just city-name swaps)
 */
export function evaluateDealershipCityGate(record: DealershipCityRecord): IndexingGateResult {
  const reasons: string[] = []

  if (record.indexable !== true) {
    reasons.push('indexable flag is false')
  }

  if (!record.territory_status || !VALID_TERRITORY_STATUSES.has(record.territory_status)) {
    reasons.push('territory_status is missing or invalid')
  }

  if (!record.recommended_tier || !VALID_TIERS.has(record.recommended_tier)) {
    reasons.push('recommended_tier is missing or invalid')
  }

  const validSignals = (record.local_demand_signals ?? []).filter(
    (s) => Boolean(s?.text?.trim()) && Boolean(s?.source?.trim()) && Boolean(s?.date?.trim()),
  )
  const validNotes = (record.local_market_notes ?? []).filter(
    (n) => Boolean(n?.text?.trim()) && Boolean(n?.source?.trim()),
  )

  const totalUniqueItems = validSignals.length + validNotes.length
  if (totalUniqueItems < 2) {
    reasons.push(
      `requires at least 2 sourced local_demand_signals or local_market_notes (found ${totalUniqueItems})`,
    )
  }

  // Count distinct data-backed content blocks available for rendering:
  // Block 1: territory_status / existing_dealer_id block
  // Block 2: local_demand_signals block
  // Block 3: local_market_notes block
  // Block 4: recommended_tier + tier-fit rationale block
  let distinctBlockCount = 0
  if (record.territory_status && VALID_TERRITORY_STATUSES.has(record.territory_status)) {
    distinctBlockCount++
  }
  if (validSignals.length > 0) {
    distinctBlockCount++
  }
  if (validNotes.length > 0) {
    distinctBlockCount++
  }
  if (record.recommended_tier && VALID_TIERS.has(record.recommended_tier)) {
    distinctBlockCount++
  }

  if (distinctBlockCount < 3) {
    reasons.push(
      `requires at least 3 data-backed distinct content blocks (found ${distinctBlockCount})`,
    )
  }

  return {
    passes: reasons.length === 0,
    reasons,
    distinctBlockCount,
  }
}

export function isDealershipCityIndexable(record: DealershipCityRecord): boolean {
  return evaluateDealershipCityGate(record).passes
}

export const ALL_DEALERSHIP_CITIES: DealershipCityRecord[] = rawCities as DealershipCityRecord[]

export function getDealershipCities(options?: {
  includeNonIndexable?: boolean
}): DealershipCityRecord[] {
  const includeNonIndexable = options?.includeNonIndexable ?? false
  if (includeNonIndexable) {
    return ALL_DEALERSHIP_CITIES
  }
  return ALL_DEALERSHIP_CITIES.filter(isDealershipCityIndexable)
}

export function getDealershipCitiesByState(
  stateSlug: string,
  options?: { includeNonIndexable?: boolean },
): DealershipCityRecord[] {
  return getDealershipCities(options).filter((c) => c.state_slug === stateSlug)
}

export function getDealershipCity(
  stateSlug: string,
  citySlug: string,
): DealershipCityRecord | undefined {
  return ALL_DEALERSHIP_CITIES.find((c) => c.state_slug === stateSlug && c.slug === citySlug)
}
