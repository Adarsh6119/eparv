'use client'

import React, { useState } from 'react'

interface DealerModelImageProps {
  src: string
  srcSet?: string
  sizes?: string
  fallbackSrc: string
  alt: string
  className?: string
}

/**
 * Renders a model image with automatic fallback to a committed static asset
 * when a CMS upload URL is missing or unreachable.
 */
export const DealerModelImage: React.FC<DealerModelImageProps> = ({
  src,
  srcSet,
  sizes,
  fallbackSrc,
  alt,
  className,
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const useFallback = failedSrc === src && Boolean(fallbackSrc) && fallbackSrc !== src

  return (
    // eslint-disable-next-line @next/next/no-img-element -- CMS uploads and static cycle assets may come from any storage host or local path
    <img
      src={useFallback ? fallbackSrc : src}
      srcSet={useFallback ? undefined : srcSet}
      sizes={useFallback ? undefined : sizes}
      alt={alt}
      width={260}
      height={140}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (fallbackSrc && fallbackSrc !== src) {
          setFailedSrc(src)
        }
      }}
      className={className}
    />
  )
}
