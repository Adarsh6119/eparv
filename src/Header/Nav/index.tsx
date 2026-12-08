'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, MessageCircle, Phone, SearchIcon, X } from 'lucide-react'

import type { Header as HeaderType } from '@/payload-types'

import { ContactLink } from '@/components/ContactCta'
import { CMSLink } from '@/components/Link'
import { PHONE_DISPLAY } from '@/utilities/contactLinks'
import { cn } from '@/utilities/ui'

type NavLink = NonNullable<HeaderType['navItems']>[number]['link']

/** Mirrors CMSLink's href resolution so the nav can highlight the current page. */
const resolveHref = (link: NavLink): string | null => {
  if (link?.type === 'reference' && typeof link.reference?.value === 'object') {
    const { relationTo, value } = link.reference
    if (!value?.slug) return null
    return `${relationTo !== 'pages' ? `/${relationTo}` : ''}/${value.slug}`
  }
  return link?.url ?? null
}

const isActivePath = (pathname: string, href: string | null) =>
  !!href && href !== '/' && (pathname === href || pathname.startsWith(`${href}/`))

const desktopLinkClass = (active: boolean) =>
  cn(
    'relative whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm',
    'after:absolute after:inset-x-2 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-transform after:duration-200 xl:after:inset-x-3',
    active
      ? 'text-foreground after:scale-x-100'
      : 'text-foreground/65 after:scale-x-0 hover:text-foreground',
  )

const mobileLinkClass = (active: boolean) =>
  cn(
    'block w-full rounded-xl px-4 py-3 text-base font-medium transition-colors',
    active ? 'bg-primary/10 text-primary' : 'text-foreground/80 hover:bg-muted hover:text-foreground',
  )

export const HeaderNav: React.FC<{ data: HeaderType; scrolled?: boolean }> = ({ data }) => {
  const navItems = data?.navItems || []
  const pathname = usePathname() || '/'
  const [mobileOpen, setMobileOpen] = useState(false)

  const hasAbout = navItems.some(
    (n) =>
      n.link?.url === '/about' ||
      n.link?.url === '/about-us' ||
      n.link?.label?.toLowerCase().includes('about'),
  )

  // Close the mobile menu with Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const closeMenu = () => setMobileOpen(false)

  return (
    <>
      {/* Desktop Navigation */}
      <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
        {navItems.map(({ link }, i) => (
          <CMSLink
            key={i}
            {...link}
            appearance="inline"
            className={desktopLinkClass(isActivePath(pathname, resolveHref(link)))}
          />
        ))}

        {!hasAbout && (
          <Link href="/about" className={desktopLinkClass(isActivePath(pathname, '/about'))}>
            About Us
          </Link>
        )}

        <span className="mx-1.5 h-5 w-px bg-border xl:mx-2" aria-hidden="true" />

        <Link
          href="/search"
          className="flex size-9 items-center justify-center rounded-lg text-foreground/65 transition-colors hover:bg-muted hover:text-foreground"
        >
          <span className="sr-only">Search</span>
          <SearchIcon className="size-[18px]" aria-hidden="true" />
        </Link>
        <ContactLink
          kind="call"
          placement="header"
          aria-label={`Call Eparv on ${PHONE_DISPLAY}`}
          className="ml-0.5 inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-xl px-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted xl:ml-1 xl:px-2.5"
        >
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Phone className="size-3.5" aria-hidden="true" />
          </span>
          <span className="hidden xl:inline">{PHONE_DISPLAY}</span>
        </ContactLink>
        <ContactLink
          kind="whatsapp"
          placement="header"
          className="ml-1 inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#15803d] px-3 text-sm xl:px-4 font-semibold text-white shadow-[0_6px_18px_-8px_rgba(21,128,61,0.8)] transition-all hover:-translate-y-px hover:bg-[#166534]"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp
        </ContactLink>
      </nav>

      {/* Mobile Hamburger Button */}
      <button
        type="button"
        onClick={() => setMobileOpen((open) => !open)}
        className="relative z-50 flex size-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted lg:hidden"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav"
      >
        {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {/* Mobile Navigation Overlay */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div
            id="mobile-nav"
            className="fixed right-0 top-0 z-40 flex h-full w-[300px] max-w-[85vw] flex-col border-l border-border bg-background shadow-2xl lg:hidden"
          >
            <div className="h-16 shrink-0 md:h-18" />
            <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-4">
              {navItems.map(({ link }, i) => (
                // Clicks bubble up from the CMS link, so the menu closes on navigation.
                <div key={i} onClick={closeMenu}>
                  <CMSLink
                    {...link}
                    appearance="inline"
                    className={mobileLinkClass(isActivePath(pathname, resolveHref(link)))}
                  />
                </div>
              ))}

              {!hasAbout && (
                <Link
                  href="/about"
                  onClick={closeMenu}
                  className={mobileLinkClass(isActivePath(pathname, '/about'))}
                >
                  About Us
                </Link>
              )}

              <hr className="my-3 border-border" />
              <Link
                href="/search"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
              >
                <SearchIcon className="size-5 text-muted-foreground" aria-hidden="true" />
                Search
              </Link>
              <div className="mt-3 grid gap-2">
                <ContactLink
                  kind="whatsapp"
                  placement="mobile_menu"
                  onClick={closeMenu}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#15803d] text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp us
                </ContactLink>
                <ContactLink
                  kind="call"
                  placement="mobile_menu"
                  onClick={closeMenu}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  Call {PHONE_DISPLAY}
                </ContactLink>
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  )
}
