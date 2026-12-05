'use client'

import React, { useState } from 'react'
import { toast } from '@payloadcms/ui'

export const RestoreSavitriButton: React.FC = () => {
  const [loading, setLoading] = useState(false)

  const handleRestore = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)

    try {
      const res = await fetch('/api/restore-savitri', {
        method: 'POST',
        credentials: 'include',
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        toast.error(data?.error || 'Could not restore Eparv Savitri.')
        return
      }
      if (data.restored) {
        toast.success('Eparv Savitri restored! Refresh Products to view it.')
      } else if (data.repaired) {
        toast.success('Eparv Savitri record repaired & published.')
      } else {
        toast.info('Eparv Savitri already exists in CMS.')
      }
    } catch {
      toast.error('Network error while restoring Eparv Savitri.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleRestore}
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
      {loading ? 'Restoring Eparv Savitri…' : 'Restore Eparv Savitri cycle'}
    </button>
  )
}
