import { Flower2, Heart } from 'lucide-react'
import Image from 'next/image'
import { primaryButtonClass, secondaryButtonClass } from '@/lib/button-classes'
import { Bow, Sparkle } from './ui-bits'

const HEARTS = [
  { left: '6%', bottom: '18%', delay: '0s', size: 'size-4' },
  { left: '18%', bottom: '6%', delay: '2.4s', size: 'size-3' },
  { left: '44%', bottom: '10%', delay: '4.1s', size: 'size-5' },
  { left: '62%', bottom: '4%', delay: '1.2s', size: 'size-3' },
  { left: '88%', bottom: '14%', delay: '3.3s', size: 'size-4' },
]

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-24 md:pt-28">
      <div className="paper-texture absolute inset-0 -z-10" aria-hidden="true" />
      <div className="dot-pattern absolute inset-x-0 top-0 -z-10 h-80 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {HEARTS.map((h, i) => (
          <Heart
            key={i}
            className={`float-heart absolute fill-primary/40 text-primary/40 ${h.size}`}
            style={{ left: h.left, bottom: h.bottom, animationDelay: h.delay }}
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
        <div className="relative flex flex-col items-start gap-6">
          <p className="flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-sm font-medium shadow-sm">
            <Flower2 className="size-4 text-primary" aria-hidden="true" />
            Hey sweetness! Welcome to our little café ♡
          </p>

          <div className="flex flex-col gap-2">
            <span className="font-hand text-3xl text-primary md:text-4xl">Little treats, big happiness.</span>
            <h1 id="hero-title" className="font-serif text-5xl font-medium leading-[1.05] text-balance sm:text-6xl lg:text-7xl">
              The Little Whisk <span className="text-primary">♡</span>
            </h1>
          </div>

          <p className="font-serif text-2xl italic leading-snug text-foreground/90 md:text-3xl">
            {'"Life is sweeter with a little coffee."'}
          </p>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            Your cozy little corner for coffee, cakes and happy moments.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#menu" className={primaryButtonClass('px-7 py-3.5 text-base')}>
              Explore Our Menu
            </a>
            <a href="#customize" className={secondaryButtonClass('px-7 py-3.5 text-base')}>
              Create Your Drink ♡
            </a>
          </div>

          <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-sage-foreground" aria-hidden="true" />
              Baked fresh daily
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-lavender-foreground" aria-hidden="true" />
              Design your own cup
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Bow className="drift absolute -left-4 -top-6 z-10 w-16 text-primary/70 md:-left-8" />
          <Sparkle className="twinkle absolute -right-2 top-10 z-10 size-7 text-primary/70" />
          <Sparkle className="twinkle absolute bottom-24 -left-6 z-10 size-5 text-lavender-foreground/70" style={{ animationDelay: '1.5s' }} />

          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2.5rem] border-8 border-card shadow-2xl shadow-primary/20">
            <Image
              src="/images/hero.png"
              alt="An iced strawberry latte, strawberry cake and pastel macarons on a sunny café table"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-6 -right-2 flex items-center gap-3 rounded-3xl border border-border bg-card p-3 pr-5 shadow-xl md:-right-8">
            <div className="relative flex size-14 items-end justify-center rounded-2xl bg-blush" aria-hidden="true">
              <svg viewBox="0 0 40 40" className="absolute -top-5 h-8 w-10 text-primary/60">
                <path className="steam-line" d="M14 34 C10 26 18 22 14 14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path className="steam-line" style={{ animationDelay: '0.8s' }} d="M20 34 C16 26 24 22 20 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path className="steam-line" style={{ animationDelay: '1.6s' }} d="M26 34 C22 26 30 22 26 14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 40 30" className="mb-2 w-9">
                <path d="M6 4 H30 V16 C30 23 25 27 18 27 C11 27 6 23 6 16Z" fill="var(--primary)" />
                <path d="M30 8 C37 8 37 18 30 18" stroke="var(--primary)" strokeWidth="3" fill="none" />
                <path d="M14 13 C14 10 18 10 18 13 C18 10 22 10 22 13 C22 16 18 18 18 19 C18 18 14 16 14 13Z" fill="var(--card)" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-hand text-xl leading-none text-primary">freshly whisked</span>
              <span className="text-sm font-semibold">A little cup of happiness</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
