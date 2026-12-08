import React from 'react'

import { cn } from '@/utilities/ui'

export interface SectionHeaderProps {
  /** Short uppercase label above the title. */
  eyebrow: string
  /** Section title; wrap the key phrase in <SectionHeader.Accent> for brand colour. */
  title: React.ReactNode
  description?: React.ReactNode
  align?: 'center' | 'left'
  /** Use on dark surfaces. */
  tone?: 'default' | 'inverted'
  /** id for the <h2>, so the section can use aria-labelledby. */
  id?: string
  /** Optional actions rendered beside a left-aligned header (e.g. "View all"). */
  actions?: React.ReactNode
  className?: string
}

/**
 * Shared heading block for homepage sections — one type scale, one eyebrow style,
 * solid brand-colour emphasis instead of gradient text.
 */
export const SectionHeader: React.FC<SectionHeaderProps> & {
  Accent: React.FC<{ children: React.ReactNode }>
} = ({ eyebrow, title, description, align = 'center', tone = 'default', id, actions, className }) => {
  const inverted = tone === 'inverted'

  const heading = (
    <div className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl')}>
      <p
        className={cn(
          'text-xs font-semibold uppercase tracking-[0.16em]',
          inverted ? 'text-[#7fd3f3]' : 'text-primary',
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          'mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]',
          inverted ? 'text-white' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            inverted ? 'text-white/70' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )

  if (actions && align === 'left') {
    return (
      <div
        className={cn(
          'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
          className,
        )}
      >
        {heading}
        <div className="shrink-0">{actions}</div>
      </div>
    )
  }

  return <div className={className}>{heading}</div>
}

const Accent: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-primary">{children}</span>
)
SectionHeader.Accent = Accent
