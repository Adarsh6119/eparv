'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { MessageCircle, Phone } from 'lucide-react'

import { ContactLink } from '@/components/ContactCta'
import { PHONE_DISPLAY } from '@/utilities/contactLinks'

export const MobileStickyBar: React.FC = () => {
  const pathname = usePathname()

  // Do not render on admin panel
  if (pathname?.startsWith('/admin')) {
    return null
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background/95 backdrop-blur-md border-t border-border px-3 py-2 grid grid-cols-2 gap-2 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick Actions"
    >
      <ContactLink
        kind="call"
        placement="mobile_sticky_bar"
        aria-label={`Call Eparv on ${PHONE_DISPLAY}`}
        className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-colors hover:bg-primary/90"
      >
        <Phone className="size-4" aria-hidden="true" />
        Call now
      </ContactLink>

      <ContactLink
        kind="whatsapp"
        placement="mobile_sticky_bar"
        aria-label="Chat with Eparv on WhatsApp"
        className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#15803d] text-sm font-semibold text-white shadow-md shadow-[#15803d]/20 transition-colors hover:bg-[#166534]"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        WhatsApp
      </ContactLink>
    </div>
  )
}
