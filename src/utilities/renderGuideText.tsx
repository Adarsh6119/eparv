import Link from 'next/link'
import React from 'react'

const SITE_ORIGIN_PREFIX = 'https://eparvmotors.com'

/**
 * Renders guide body copy with inline markdown links (`[label](href)`),
 * converting internal `eparvmotors.com` URLs to Next.js `<Link>` routes.
 */
export function renderGuideText(text: string): React.ReactNode {
  const linkPattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g
  const nodes: React.ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const [, label, rawHref] = match
    const internalHref = rawHref.startsWith(SITE_ORIGIN_PREFIX)
      ? rawHref.slice(SITE_ORIGIN_PREFIX.length) || '/'
      : rawHref.startsWith('/')
        ? rawHref
        : null

    if (internalHref) {
      nodes.push(
        <Link
          key={`${match.index}-${internalHref}`}
          href={internalHref}
          className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
        >
          {label}
        </Link>,
      )
    } else {
      nodes.push(
        <a
          key={`${match.index}-${rawHref}`}
          href={rawHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
        >
          {label}
        </a>,
      )
    }

    lastIndex = linkPattern.lastIndex
  }

  if (lastIndex === 0) {
    return text
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }

  return nodes
}
