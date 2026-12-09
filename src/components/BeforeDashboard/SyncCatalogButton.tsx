'use client'

import React, { useState } from 'react'
import { toast } from '@payloadcms/ui'

export const SyncCatalogButton: React.FC = () => {
  const [loading, setLoading] = useState(false)

  const handleSync = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)

    try {
      const res = await fetch('/api/sync-catalog', {
        method: 'POST',
        credentials: 'include',
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        toast.error(data?.error || 'Could not import catalog products.')
        return
      }

      const createdCount = Array.isArray(data.created) ? data.created.length : 0
      const updatedCount = Array.isArray(data.updated) ? data.updated.length : 0
      const mediaCount = typeof data.mediaUploaded === 'number' ? data.mediaUploaded : 0

      toast.success(
        `Catalog synced: ${createdCount} created, ${updatedCount} updated, ${mediaCount} images uploaded.`,
      )
    } catch {
      toast.error('Network error while importing catalog products.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleSync}
      disabled={loading}
      style={{
        cursor: loading ? 'not-allowed' : 'pointer',
        background: 'none',
        border: 'none',
        padding: 0,
        textDecoration: 'underline',
        color: 'inherit',
        fontWeight: 600,
      }}
    >
      {loading ? 'Importing Eparv product catalog…' : 'Import / Sync Eparv product catalog (8 products)'}
    </button>
  )
}
