'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const [theme, setTheme] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    // Syncs React state with the header theme provider — an external system.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  // Scroll detection for glassmorphism effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll() // check initial position
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[box-shadow,border-color] duration-300 ${
        scrolled
          ? 'border-border/70 shadow-[0_8px_30px_-18px_rgba(10,35,55,0.35)]'
          : 'border-border/50'
      }`}
      {...(theme ? { 'data-theme': theme } : {})}
    >
      {/* Glass background lives on its own layer: a backdrop-filter on <header> itself
          would become the containing block for the fixed mobile menu and clip it. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-colors duration-300 ${
          scrolled ? 'bg-background/85 backdrop-blur-xl' : 'bg-background'
        }`}
      />
      <div className="container">
        <div className="flex h-16 items-center justify-between md:h-18">
          <Link href="/" className="relative z-10 shrink-0">
            <Logo loading="eager" priority="high" />
          </Link>
          <HeaderNav data={data} scrolled={scrolled} />
        </div>
      </div>
    </header>
  )
}
