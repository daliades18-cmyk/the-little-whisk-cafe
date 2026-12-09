'use client'

import { Eye, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { CATEGORY_LABEL, type MenuItem } from '@/lib/data'
import { cn } from '@/lib/utils'
import { useCafe } from '../cafe-provider'
import { Price } from '../ui-bits'

export function Badge({ label }: { label: NonNullable<MenuItem['badge']> }) {
  return (
    <span
      className={cn(
        'rounded-full px-3 py-1 text-xs font-semibold shadow-sm',
        label === 'Bestseller' && 'bg-primary text-primary-foreground',
        label === 'New Arrival' && 'bg-lavender text-lavender-foreground',
        label === 'Staff Pick' && 'bg-sage text-sage-foreground',
      )}
    >
      {label}
    </span>
  )
}

export function MenuCard({ item, onExplore }: { item: MenuItem; onExplore: (item: MenuItem) => void }) {
  const { customizeMenuItem } = useCafe()
  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10">
      <button
        type="button"
        onClick={() => onExplore(item)}
        className="relative aspect-square overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="sr-only">View details for {item.name}</span>
        <span className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
            {CATEGORY_LABEL[item.category]}
          </span>
        </span>
        {item.badge && (
          <span className="absolute right-3 top-3">
            <Badge label={item.badge} />
          </span>
        )}
      </button>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-col gap-1">
          <h3 className="font-serif text-xl font-medium leading-tight">{item.name}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        </div>
        <Price inr={item.price} className="mt-auto" />
        <div className="flex gap-2">
          {item.customize ? (
            <button
              type="button"
              onClick={() => customizeMenuItem(item.id)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:shadow-md hover:shadow-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Sparkles className="size-4" aria-hidden="true" />
              Customize
              <span className="sr-only"> {item.name}</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => onExplore(item)}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-full border border-primary/30 px-4 py-2.5 text-sm font-semibold transition hover:border-primary hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              !item.customize && 'flex-1',
            )}
          >
            <Eye className="size-4" aria-hidden="true" />
            Explore
            <span className="sr-only"> {item.name}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
