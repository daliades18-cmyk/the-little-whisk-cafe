import { Star } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Reveal, SectionHeading } from './ui-bits'

const HUE_CLASS = {
  blush: 'bg-blush text-primary',
  lavender: 'bg-lavender text-lavender-foreground',
  sage: 'bg-sage text-sage-foreground',
} as const

function Avatar({ name, hue }: { name: string; hue: keyof typeof HUE_CLASS }) {
  return (
    <span className={cn('relative flex size-12 items-center justify-center rounded-full', HUE_CLASS[hue])} aria-hidden="true">
      <svg viewBox="0 0 48 48" className="size-12">
        <circle cx="24" cy="20" r="9" fill="currentColor" opacity="0.35" />
        <path d="M10 42 C12 32 36 32 38 42" fill="currentColor" opacity="0.35" />
        <circle cx="20.5" cy="20" r="1.3" fill="currentColor" />
        <circle cx="27.5" cy="20" r="1.3" fill="currentColor" />
        <path d="M21 24 Q24 26.5 27 24" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
      <span className="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full bg-card font-serif text-[10px] font-semibold text-foreground shadow-sm">
        {name[0]}
      </span>
    </span>
  )
}

export function Testimonials() {
  return (
    <section aria-labelledby="love-title" className="py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div id="love-title">
          <SectionHeading eyebrow="kind words" title="A Little Love From Our Visitors ♡" subtitle="Sample reviews written for this demo café. They are fictional and not from real customers." />
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <li key={t.name}>
              <Reveal delay={i * 120} className="h-full">
                <figure className={cn('relative flex h-full flex-col gap-5 rounded-[2rem] border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10', i === 1 && 'md:-rotate-1')}>
                  <span className="absolute right-6 top-6 rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Sample review
                  </span>
                  <div className="flex gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, s) => (
                      <Star key={s} className="size-4 fill-primary text-primary" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="font-serif text-lg leading-relaxed text-pretty">{`"${t.quote}"`}</blockquote>
                  <figcaption className="mt-auto flex items-center gap-3">
                    <Avatar name={t.name} hue={t.hue} />
                    <span className="flex flex-col">
                      <span className="font-semibold">{t.name}</span>
                      <span className="text-sm text-muted-foreground">{t.role} · fictional</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
