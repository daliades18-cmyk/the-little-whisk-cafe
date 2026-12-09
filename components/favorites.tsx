'use client'

import { Heart, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { FAVORITES, getMenuItem } from '@/lib/data'
import { useCafe } from './cafe-provider'
import { Price, Reveal, SectionHeading } from './ui-bits'

export function Favorites() {
  const { customizeMenuItem } = useCafe()
  return (
    <section aria-labelledby="favorites-title" className="bg-blush/40 py-24 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div id="favorites-title">
          <SectionHeading eyebrow="our little favorites" title="Loved Around Here" subtitle="The three treats we find ourselves recommending again and again." />
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {FAVORITES.map(({ itemId, label }, i) => {
            const item = getMenuItem(itemId)!
            return (
              <Reveal key={itemId} delay={i * 120}>
                <article className={`group flex flex-col gap-5 ${i === 1 ? 'md:translate-y-8' : ''}`}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] border-[6px] border-card shadow-xl shadow-primary/10">
                    <Image src={item.image} alt={item.name} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-card/95 px-4 py-1.5 font-hand text-xl text-primary shadow-sm">
                      <Heart className="size-4 fill-primary" aria-hidden="true" />
                      {label}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-center">
                    <h3 className="font-serif text-2xl font-medium">{item.name}</h3>
                    <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    <Price inr={item.price} />
                    {item.customize ? (
                      <button
                        type="button"
                        onClick={() => customizeMenuItem(item.id)}
                        className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-card px-5 py-2 text-sm font-semibold transition hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary"
                      >
                        <Sparkles className="size-4" aria-hidden="true" />
                        Customize <span className="sr-only">{item.name}</span>
                      </button>
                    ) : (
                      <a href="#menu" className="mt-1 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                        Find it on the menu
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
