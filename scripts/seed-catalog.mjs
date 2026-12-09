#!/usr/bin/env node
/**
 * Import / sync all 8 Eparv catalog products into Payload CMS via /api/sync-catalog.
 *
 * Usage:
 *   node scripts/seed-catalog.mjs
 *   BASE_URL=https://eparvmotors.com ADMIN_EMAIL=... ADMIN_PASSWORD=... node scripts/seed-catalog.mjs
 */

const BASE_URL = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '')
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@eparv.local'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'EparvAdmin!2026'

async function main() {
  console.log(`\nSyncing Eparv product catalog → ${BASE_URL}\n`)

  const loginRes = await fetch(`${BASE_URL}/api/users/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  })
  const loginJson = await loginRes.json().catch(() => null)

  if (!loginRes.ok || !loginJson?.token) {
    throw new Error(`Admin login failed (${loginRes.status}): ${JSON.stringify(loginJson)}`)
  }

  const syncRes = await fetch(`${BASE_URL}/api/sync-catalog`, {
    method: 'POST',
    headers: { Authorization: `JWT ${loginJson.token}` },
  })
  const syncJson = await syncRes.json().catch(() => null)

  if (!syncRes.ok) {
    throw new Error(`Catalog sync failed (${syncRes.status}): ${JSON.stringify(syncJson)}`)
  }

  console.log('✓ Created:', syncJson.created?.join(', ') || 'none')
  console.log('✓ Updated:', syncJson.updated?.join(', ') || 'none')
  console.log('✓ Media uploaded:', syncJson.mediaUploaded ?? 0)
  if (Array.isArray(syncJson.warnings) && syncJson.warnings.length > 0) {
    console.log('⚠ Warnings:', syncJson.warnings.join(' | '))
  }
  console.log('\nDone!\n')
}

main().catch((err) => {
  console.error('Seed catalog failed:', err.message)
  process.exit(1)
})
