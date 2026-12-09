import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

import { isAdminOrEditor } from '@/access/roles'
import { syncCatalogProducts } from '@/services/syncCatalog'

export async function POST(): Promise<Response> {
  const payload = await getPayload({ config })
  const requestHeaders = await headers()

  let user: unknown = null
  try {
    const authResult = await payload.auth({ headers: requestHeaders })
    user = authResult.user
  } catch {
    user = null
  }

  if (!isAdminOrEditor(user as Parameters<typeof isAdminOrEditor>[0])) {
    return Response.json(
      { error: 'Only administrators or content editors can import catalog products.' },
      { status: 403 },
    )
  }

  try {
    const result = await syncCatalogProducts(payload)
    return Response.json({ success: true, ...result })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to sync catalog products.'
    return Response.json({ error: message }, { status: 500 })
  }
}
