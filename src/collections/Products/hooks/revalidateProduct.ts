import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Product } from '../../../payload-types'

const productPathsToRevalidate = (slug: string): string[] => {
  const paths = new Set<string>([
    '/',
    '/electric-cycles',
    '/electric-cycle-under-20000',
    '/electric-cycle-under-25000',
    '/electric-cycle-for-delivery',
    '/electric-cycle-for-students',
    '/electric-cycle-for-senior-citizens',
    '/become-a-dealer',
    '/book-test-ride',
  ])

  if (slug) {
    const clean = slug.replace(/-electric-bike$/, '')
    paths.add(`/electric-cycles/${slug}`)
    paths.add(`/electric-cycles/${clean}`)
    paths.add(`/compare/${slug}`)
    paths.add(`/compare/${clean}`)

    if (clean === 'eparv-visakka' || clean === 'eparv-visalka') {
      paths.add('/electric-cycles/eparv-visalka')
      paths.add('/electric-cycles/eparv-visakka')
      paths.add('/compare/eparv-visalka')
      paths.add('/compare/eparv-visakka')
    }
  }

  return Array.from(paths)
}

const safeRevalidate = (slug: string, logger?: { info: (msg: string) => void }) => {
  try {
    for (const path of productPathsToRevalidate(slug)) {
      logger?.info(`Revalidating product at path: ${path}`)
      revalidatePath(path)
    }
    revalidateTag('products-sitemap', 'max')
  } catch {
    // Outside Next.js request/static generation context (e.g. CLI seed scripts or Vitest)
  }
}

export const revalidateProduct: CollectionAfterChangeHook<Product> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      safeRevalidate(doc.slug, payload.logger)
    }

    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      safeRevalidate(previousDoc.slug)
    }
  }

  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Product> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    safeRevalidate(doc?.slug ?? '')
  }

  return doc
}
