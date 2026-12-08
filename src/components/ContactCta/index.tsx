'use client'

import React from 'react'
import { MessageCircle, Phone } from 'lucide-react'

import {
  CALL_HREF,
  PHONE_DISPLAY,
  callButtonClass,
  whatsappButtonClass,
  whatsappHref,
  whatsappMessage,
  type ContactButtonSize,
  type ContactTone,
  type WhatsAppContext,
} from '@/utilities/contactLinks'
import { cn } from '@/utilities/ui'

export type ContactKind = 'call' | 'whatsapp'

type Gtag = (command: 'event', action: string, params: Record<string, string>) => void

/** Sends the same `call_click` / `whatsapp_click` events the mobile sticky bar has always used. */
export function trackContactClick(kind: ContactKind, placement: string): void {
  if (typeof window === 'undefined') return
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  gtag?.('event', kind === 'call' ? 'call_click' : 'whatsapp_click', {
    event_category: 'engagement',
    event_label: placement,
    page_location: window.location.href,
  })
}

export interface ContactLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> {
  kind: ContactKind
  /** Analytics label for where the link sits, e.g. "home_hero". */
  placement: string
  /** Prefills the WhatsApp message with a model and/or city. */
  context?: WhatsAppContext
  /** Overrides the generated WhatsApp message. */
  message?: string
}

export const ContactLink: React.FC<ContactLinkProps> = ({
  kind,
  placement,
  context,
  message,
  onClick,
  children,
  ...rest
}) => {
  const isWhatsApp = kind === 'whatsapp'

  return (
    <a
      {...rest}
      href={isWhatsApp ? whatsappHref(message ?? whatsappMessage(context)) : CALL_HREF}
      {...(isWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={(event) => {
        trackContactClick(kind, placement)
        onClick?.(event)
      }}
    >
      {children}
    </a>
  )
}

export interface ContactCtaGroupProps {
  placement: string
  context?: WhatsAppContext
  tone?: ContactTone
  size?: ContactButtonSize
  /** Show the phone number on the call button instead of "Call now". */
  showNumber?: boolean
  /** Stretch both buttons to fill the row (stacked on very small screens). */
  fullWidth?: boolean
  whatsappLabel?: React.ReactNode
  className?: string
}

/** The standard pair of lead buttons: WhatsApp (primary) and Call. */
export const ContactCtaGroup: React.FC<ContactCtaGroupProps> = ({
  placement,
  context,
  tone = 'light',
  size = 'lg',
  showNumber = false,
  fullWidth = false,
  whatsappLabel = 'WhatsApp us',
  className,
}) => {
  const stretch = fullWidth ? 'w-full sm:flex-1' : ''

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <ContactLink
        kind="whatsapp"
        placement={placement}
        context={context}
        className={cn(whatsappButtonClass(size), stretch)}
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        {whatsappLabel}
      </ContactLink>
      <ContactLink
        kind="call"
        placement={placement}
        aria-label={`Call Eparv on ${PHONE_DISPLAY}`}
        className={cn(callButtonClass(size, tone), stretch)}
      >
        <Phone className={cn('size-4', tone === 'dark' ? 'text-white' : 'text-primary')} aria-hidden="true" />
        {showNumber ? PHONE_DISPLAY : 'Call now'}
      </ContactLink>
    </div>
  )
}
