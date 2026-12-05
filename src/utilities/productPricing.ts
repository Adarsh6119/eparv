const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/**
 * Resolves the authoritative selling price (in INR) for a CMS product.
 * Always prioritizes the CMS `price` field (shown in the CMS Products table)
 * when positive, falling back to `promotionalPrice` only if `price` is unset.
 */
export function resolveCmsProductPrice(product: {
  price?: number | string | null
  promotionalPrice?: number | string | null
}): number | null {
  const regularPrice = typeof product.price === 'number' ? product.price : Number(product.price)
  if (Number.isFinite(regularPrice) && regularPrice > 0) {
    return regularPrice
  }

  const promoPrice =
    typeof product.promotionalPrice === 'number'
      ? product.promotionalPrice
      : Number(product.promotionalPrice)
  if (Number.isFinite(promoPrice) && promoPrice > 0) {
    return promoPrice
  }

  return null
}

export function formatInrPrice(amount: number): string {
  return inrFormatter.format(amount)
}
