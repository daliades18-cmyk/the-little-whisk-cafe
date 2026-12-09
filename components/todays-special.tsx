'use client'

import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { SPECIALS, getMenuItem } from '@/lib/data'
import { cn } from '@/lib/utils'
import { useCafe } from './cafe-provider'
import { Bow, Price, SectionHeading, primaryButtonClass } from './ui-bits'
import { Badge } from './menu/menu-card'

export function TodaysSpecial() {
  const { customizeMenuItem } = useCafe()
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const special = SPECIALS[index]
  const item = getMenuItem(special.itemId)!

  useEffect(() => {
    if (!playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % SPECIALS.length), 7000)
    return () => window.clearInterval(timer)
  }, [playing])

  const go = (delta: number) => setIndex((i) => (i + delta + SPECIALS.length) % SPECIALS.length)

  return (
    <section aria-labelledby="special-title" aria-roledescription="carousel" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="relative grid overflow-hidden rounded-[2.5rem] border border-border bg-card shadow-xl shadow-primary/10 md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto md:min-h-[32rem]">
            {SPECIALS.map((s, i) => {
              const it = getMenuItem(s.itemId)!
              return (
                <Image
                  key={s.itemId}
                  src={it.image}
                  alt={i === index ? it.name : ''}
                  aria-hidden={i !== index}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={cn('object-cover transition-opacity duration-700', i === index ? 'opacity-100' : 'opacity-0')}
                />
              )
            })}
          </div>
          <div className="relative flex flex-col justify-center gap-6 p-8 md:p-12">
            <Bow className="absolute right-8 top-8 w-12 text-primary/50" />
            <div id="special-title">
              <SectionHeading align="left" eyebrow="a little rotating pick" title="Today's Little Happiness ♡" />
            </div>
            <div className="flex flex-col gap-3" aria-live="polite">
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-3xl font-medium">{item.name}</h3>
                {item.badge && <Badge label={item.badge} />}
              </div>
              <p className="leading-relaxed text-muted-foreground">{special.note}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.longDescription}</p>
              <Price inr={item.price} large />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {item.customize ? (
                <button type="button" onClick={() => customizeMenuItem(item.id)} className={primaryButtonClass()}>
                  <Sparkles className="size-4" aria-hidden="true" />
                  Customize
                </button>
              ) : (
                <a href="#menu" className={primaryButtonClass()}>
                  See it on the menu
                </a>
              )}
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => go(-1)} className="flex size-10 items-center justify-center rounded-full border border-border transition hover:bg-blush focus-visible:outline-2 focus-visible:outline-primary">
                  <ChevronLeft className="size-5" aria-hidden="true" />
                  <span className="sr-only">Previous special</span>
                </button>
                <button type="button" onClick={() => setPlaying((p) => !p)} className="flex size-10 items-center justify-center rounded-full border border-border transition hover:bg-blush focus-visible:outline-2 focus-visible:outline-primary">
                  {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
                  <span className="sr-only">{playing ? 'Pause rotation' : 'Resume rotation'}</span>
                </button>
                <button type="button" onClick={() => go(1)} className="flex size-10 items-center justify-center rounded-full border border-border transition hover:bg-blush focus-visible:outline-2 focus-visible:outline-primary">
                  <ChevronRight className="size-5" aria-hidden="true" />
                  <span className="sr-only">Next special</span>
                </button>
              </div>
            </div>
            <div className="flex gap-2" aria-hidden="true">
              {SPECIALS.map((s, i) => (
                <span key={s.itemId} className={cn('h-1.5 rounded-full transition-all', i === index ? 'w-8 bg-primary' : 'w-3 bg-border')} />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Specials rotate from a small hand-picked list, not live availability.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
