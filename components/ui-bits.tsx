'use client'

import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { formatInr, formatUsd } from '@/lib/config'
import { cn } from '@/lib/utils'
import { useCafe } from './cafe-provider'

export function Price({ inr, className, large }: { inr: number; className?: string; large?: boolean }) {
  const { currency } = useCafe()
  const primary = currency === 'usd' ? formatUsd(inr) : formatInr(inr)
  const secondary = currency === 'usd' ? formatInr(inr) : formatUsd(inr)
  return (
    <span className={cn('inline-flex items-baseline gap-1.5 tabular-nums', className)}>
      <span className={cn('font-semibold', large && 'text-2xl')}>{primary}</span>
      {currency === 'both' ? (
        <span className={cn('font-medium text-muted-foreground', large ? 'text-base' : 'text-sm')}>/ {secondary}</span>
      ) : (
        <span className="text-xs text-muted-foreground">{`≈ ${secondary}`}</span>
      )}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
}) {
  return (
    <div className={cn('flex flex-col gap-3', align === 'center' ? 'items-center text-center' : 'items-start')}>
      <span className="font-hand text-2xl text-primary">{eyebrow}</span>
      <h2 className="font-serif text-4xl font-medium leading-tight text-balance md:text-5xl">{title}</h2>
      {subtitle && <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">{subtitle}</p>}
    </div>
  )
}

export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className={cn('reveal', className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function Modal({
  open,
  onClose,
  label,
  children,
  className,
}: {
  open: boolean
  onClose: () => void
  label: string
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className={cn(
        'm-auto w-[min(92vw,44rem)] max-h-[90vh] overflow-y-auto rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl',
        className,
      )}
    >
      {open && (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full bg-card/90 text-foreground shadow-md transition hover:bg-blush focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X className="size-5" aria-hidden="true" />
            <span className="sr-only">Close</span>
          </button>
          {children}
        </div>
      )}
    </dialog>
  )
}

export function Bow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true">
      <path d="M32 20 C22 6 6 4 6 16 C6 28 22 28 32 20Z" fill="currentColor" opacity="0.9" />
      <path d="M32 20 C42 6 58 4 58 16 C58 28 42 28 32 20Z" fill="currentColor" opacity="0.9" />
      <path d="M30 21 L22 38 L28 36 L31 39Z M34 21 L42 38 L36 36 L33 39Z" fill="currentColor" opacity="0.75" />
      <circle cx="32" cy="20" r="5" fill="currentColor" />
    </svg>
  )
}

export function Sparkle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="currentColor" />
    </svg>
  )
}

export { primaryButtonClass, secondaryButtonClass } from '@/lib/button-classes'
