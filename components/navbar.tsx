'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { CurrencyMode } from '@/lib/config'
import { NAV_LINKS } from '@/lib/data'
import { cn } from '@/lib/utils'
import { useCafe } from './cafe-provider'
import { primaryButtonClass } from './ui-bits'

export function WhiskLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="var(--blush)" />
      <g fill="none" stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M16 5 C10 9 10 16 16 19 C22 16 22 9 16 5Z" />
        <path d="M16 5 C12.5 9 12.5 15 16 19 C19.5 15 19.5 9 16 5Z" />
        <path d="M16 5 V19" />
      </g>
      <rect x="14.6" y="18.5" width="2.8" height="9" rx="1.4" fill="var(--primary)" />
    </svg>
  )
}

const CURRENCY_OPTIONS: { value: CurrencyMode; label: string; aria: string }[] = [
  { value: 'both', label: '₹ + $', aria: 'Show both INR and USD' },
  { value: 'inr', label: '₹ INR', aria: 'Show INR as primary currency' },
  { value: 'usd', label: '$ USD', aria: 'Show USD as primary currency' },
]

export function CurrencySwitcher({ className }: { className?: string }) {
  const { currency, setCurrency } = useCafe()
  return (
    <div role="group" aria-label="Currency" className={cn('flex rounded-full border border-border bg-card p-0.5', className)}>
      {CURRENCY_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          aria-pressed={currency === opt.value}
          aria-label={opt.aria}
          onClick={() => setCurrency(opt.value)}
          className={cn(
            'rounded-full px-2.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-primary',
            currency === opt.value ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

export function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open ? 'border-b border-border bg-background/90 shadow-sm backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-18 md:px-8">
        <a href="#home" className="flex items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-primary">
          <WhiskLogo className="size-9" />
          <span className="font-serif text-lg font-semibold leading-none">
            The Little Whisk <span className="text-primary">♡</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-3 py-2 text-sm font-medium transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary',
                  active === link.id ? 'text-primary' : 'text-foreground/80',
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary transition-transform duration-300',
                    active === link.id ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <CurrencySwitcher className="hidden sm:flex" />
          <a href="#customize" className={primaryButtonClass('hidden px-5 py-2.5 md:inline-flex')}>
            Create Your Drink ♡
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card lg:hidden focus-visible:outline-2 focus-visible:outline-primary"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background px-5 pb-6 pt-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={cn(
                    'block rounded-2xl px-4 py-3 font-serif text-lg transition hover:bg-blush',
                    active === link.id && 'bg-blush text-primary',
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <CurrencySwitcher className="self-start sm:hidden" />
            <a href="#customize" onClick={() => setOpen(false)} className={primaryButtonClass()}>
              Create Your Drink ♡
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
