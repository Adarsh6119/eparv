import { COMPANY_DETAILS } from '@/data/company'

/**
 * Call and WhatsApp are the primary lead channels across the site.
 * Server-safe helpers: links, prefilled WhatsApp messages and shared button styles.
 */

export const CALL_HREF = COMPANY_DETAILS.contact.phoneTel
export const PHONE_DISPLAY = COMPANY_DETAILS.contact.phoneFormatted
export const CONTACT_HOURS = COMPANY_DETAILS.contact.hours

export interface WhatsAppContext {
  /** Model name, e.g. "Eparv Satya". */
  model?: string
  /** City name, e.g. "Lucknow". */
  city?: string
}

export function whatsappMessage({ model, city }: WhatsAppContext = {}): string {
  const subject = model ? `the ${model} electric cycle` : 'Eparv electric cycles'
  const where = city ? ` in ${city}` : ''
  return `Hi Eparv, I am interested in ${subject}${where}. Please share the price, offers and delivery details.`
}

export function whatsappHref(message: string = whatsappMessage()): string {
  return `https://wa.me/91${COMPANY_DETAILS.contact.phone}?text=${encodeURIComponent(message)}`
}

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-4'

export const contactButtonSize = {
  md: 'h-11 px-5',
  lg: 'h-12 px-6',
} as const

export type ContactButtonSize = keyof typeof contactButtonSize
export type ContactTone = 'light' | 'dark'

/** Solid WhatsApp-green button (white text, 5:1 contrast). */
export function whatsappButtonClass(size: ContactButtonSize = 'lg'): string {
  return `${buttonBase} ${contactButtonSize[size]} bg-[#15803d] text-white shadow-[0_10px_30px_-12px_rgba(21,128,61,0.75)] hover:-translate-y-0.5 hover:bg-[#166534] focus-visible:ring-[#15803d]/30`
}

/** Call button: solid brand on light backgrounds when `solid`, otherwise outline. */
export function callButtonClass(
  size: ContactButtonSize = 'lg',
  tone: ContactTone = 'light',
  solid = false,
): string {
  if (solid) {
    return `${buttonBase} ${contactButtonSize[size]} bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:ring-primary/30`
  }
  return tone === 'dark'
    ? `${buttonBase} ${contactButtonSize[size]} border border-white/30 text-white hover:bg-white/10 focus-visible:ring-white/30`
    : `${buttonBase} ${contactButtonSize[size]} border border-border bg-background text-foreground hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-muted focus-visible:ring-primary/20`
}
