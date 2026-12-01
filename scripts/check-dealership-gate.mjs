#!/usr/bin/env node
/**
 * Validate data/dealership_cities.json against the strict Indexing Gate.
 *
 * Usage:
 *   node scripts/check-dealership-gate.mjs
 *   node scripts/check-dealership-gate.mjs --include-all
 */
import fs from 'node:fs'
import path from 'node:path'

const includeAll = process.argv.includes('--include-all')
const dataPath = path.resolve('data/dealership_cities.json')
const records = JSON.parse(fs.readFileSync(dataPath, 'utf8'))

const VALID_STATUS = new Set(['available', 'reserved', 'taken'])
const VALID_TIERS = new Set(['retailer', 'experience-center', 'master-distributor'])

function evaluate(r) {
  const reasons = []
  if (r.indexable !== true) reasons.push('indexable !== true')
  if (!VALID_STATUS.has(r.territory_status)) reasons.push('territory_status unset')
  if (!VALID_TIERS.has(r.recommended_tier)) reasons.push('recommended_tier unset')

  const signals = (r.local_demand_signals || []).filter(
    (s) => s?.text?.trim() && s?.source?.trim() && s?.date?.trim(),
  )
  const notes = (r.local_market_notes || []).filter((n) => n?.text?.trim() && n?.source?.trim())
  if (signals.length + notes.length < 2) {
    reasons.push(`needs >=2 sourced signals/notes (has ${signals.length + notes.length})`)
  }

  let blocks = 0
  if (VALID_STATUS.has(r.territory_status)) blocks++
  if (signals.length > 0) blocks++
  if (notes.length > 0) blocks++
  if (VALID_TIERS.has(r.recommended_tier)) blocks++
  if (blocks < 3) reasons.push(`needs >=3 distinct data blocks (has ${blocks})`)

  return { passes: reasons.length === 0, reasons, blocks }
}

let passCount = 0
let failCount = 0

for (const rec of records) {
  const res = evaluate(rec)
  if (res.passes) passCount++
  else failCount++

  if (includeAll || res.passes) {
    console.log(
      `${res.passes ? 'PASS' : 'FAIL'}  ${rec.state_slug}/${rec.slug}  (${res.passes ? 'indexable' : res.reasons.join('; ')})`,
    )
  }
}

console.log(`\nSummary: ${passCount} PASS, ${failCount} FAIL (total ${records.length} cities)`)
