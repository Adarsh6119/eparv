'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Menu, SearchIcon, X } from 'lucide-react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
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
    'relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm',
    'after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-transform after:duration-200 xl:after:inset-x-3',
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

        <span className="mx-2 h-5 w-px bg-border" aria-hidden="true" />

        <Link
          href="/search"
          className="flex size-9 items-center justify-center rounded-lg text-foreground/65 transition-colors hover:bg-muted hover:text-foreground"
        >
          <span className="sr-only">Search</span>
          <SearchIcon className="size-[18px]" aria-hidden="true" />
        </Link>
        <Link
          href="/electric-cycles"
          className="group ml-2 inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-[0_6px_18px_-8px_rgba(19,165,222,0.8)] transition-all hover:-translate-y-px hover:bg-primary/90"
        >
          Shop Now
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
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
              <Link
                href="/electric-cycles"
                onClick={closeMenu}
                className="mt-3 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
              >
                Shop Now
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </nav>
          </div>
        </>
      )}
    </>
  )
}
