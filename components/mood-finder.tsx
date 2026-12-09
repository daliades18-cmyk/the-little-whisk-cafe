'use client'

import { Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { MOODS, getMenuItem } from '@/lib/data'
import { cn } from '@/lib/utils'
import { useCafe } from './cafe-provider'
import { Price, SectionHeading, primaryButtonClass } from './ui-bits'

export function MoodFinder() {
  const { customizeMenuItem } = useCafe()
  const [moodId, setMoodId] = useState<string | null>(null)
  const mood = MOODS.find((m) => m.id === moodId)
  const item = mood ? getMenuItem(mood.itemId) : undefined

  return (
    <section aria-labelledby="mood-title" className="relative overflow-hidden bg-lavender/50 py-24 md:py-28">
      <div className="dot-pattern absolute inset-0 -z-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-5 md:px-8">
        <div id="mood-title">
          <SectionHeading eyebrow="the mood menu" title="What are we sipping today? ♡" subtitle="Tell us how you feel and we will pour the perfect match." />
        </div>

        <div role="radiogroup" aria-label="Your mood" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {MOODS.map((m) => {
            const selected = m.id === moodId
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setMoodId(m.id)}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-3xl border-2 bg-card px-3 py-5 transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                  selected ? 'border-primary shadow-lg shadow-primary/15' : 'border-transparent',
                )}
              >
                <span className="text-3xl" aria-hidden="true">
                  {m.symbol}
                </span>
                <span className="text-sm font-semibold">{m.label}</span>
              </button>
            )
          })}
        </div>

        <div aria-live="polite">
          {mood && item ? (
            <div key={mood.id} className="toast-in grid items-center gap-6 rounded-[2rem] border border-border bg-card p-5 shadow-xl shadow-primary/10 md:grid-cols-[18rem_1fr] md:p-6">
              <div className="relative aspect-square overflow-hidden rounded-3xl">
                <Image src={item.image} alt={item.name} fill sizes="(min-width: 768px) 18rem, 90vw" className="object-cover" />
              </div>
              <div className="flex flex-col gap-3">
                <span className="font-hand text-2xl text-primary">
                  {mood.label} {mood.symbol}? We recommend
                </span>
                <h3 className="font-serif text-3xl font-medium">{item.name}</h3>
                <p className="text-lg leading-relaxed text-pretty">{mood.message}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
                <Price inr={item.price} large />
                <button type="button" onClick={() => customizeMenuItem(item.id)} className={primaryButtonClass('self-start')}>
                  <Sparkles className="size-4" aria-hidden="true" />
                  Customize This Drink
                </button>
              </div>
            </div>
          ) : (
            <p className="text-center font-hand text-2xl text-muted-foreground">Pick a mood above to get your little recommendation</p>
          )}
        </div>
      </div>
    </section>
  )
}
