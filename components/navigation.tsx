'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/for-founders', label: 'FOR FOUNDERS' },
  { href: '/for-investors', label: 'FOR INVESTORS' },
  { href: '/pricing', label: 'PRICING' },
  { href: '/faq', label: 'FAQ' },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy-50/80 backdrop-blur-md border-b border-navy-200">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-xl tracking-tight text-navy-950">PEGASUS</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-wider text-navy-600 transition-colors hover:text-navy-950"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex lg:items-center lg:gap-4">
            <Link
              href="/login"
              className="text-xs font-medium tracking-wider text-navy-600 transition-colors hover:text-navy-950"
            >
              LOGIN
            </Link>
            <Button 
              asChild
              className="bg-navy-900 text-navy-50 hover:bg-navy-800 text-xs tracking-wider font-medium px-5"
            >
              <Link href="/waitlist">JOIN WAITLIST</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-navy-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Open menu</span>
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-navy-200 py-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-navy-600 hover:text-navy-950"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-navy-200">
                <Link
                  href="/login"
                  className="text-sm font-medium text-navy-600 hover:text-navy-950"
                >
                  LOGIN
                </Link>
                <Button 
                  asChild
                  className="bg-navy-900 text-navy-50 hover:bg-navy-800 text-sm font-medium w-full"
                >
                  <Link href="/waitlist">JOIN WAITLIST</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
