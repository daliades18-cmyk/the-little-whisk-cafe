import { Coffee, Flower2, Heart } from 'lucide-react'
import Image from 'next/image'
import { Bow, Reveal, SectionHeading, Sparkle } from './ui-bits'

const VALUES = [
  { icon: Coffee, label: 'Every cup made by hand' },
  { icon: Heart, label: 'Little treats, baked daily' },
  { icon: Flower2, label: 'A cozy spot to slow down' },
]

export function OurStory() {
  return (
    <section id="story" aria-labelledby="story-title" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-lg">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border-8 border-card shadow-2xl shadow-primary/15">
            <Image src="/images/cafe-interior.png" alt="Inside The Little Whisk: pastel walls, an arched window and flowers on small tables" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-4 aspect-square w-40 overflow-hidden rounded-full border-[6px] border-card shadow-xl md:w-48">
            <Image src="/images/coffee-prep.png" alt="Heart latte art being poured" fill sizes="12rem" className="object-cover" />
          </div>
          <Bow className="drift absolute -left-5 top-10 w-14 text-primary/60" />
          <Sparkle className="twinkle absolute -top-4 right-12 size-6 text-lavender-foreground/70" />
        </Reveal>

        <Reveal delay={150} className="flex flex-col gap-6">
          <div id="story-title">
            <SectionHeading align="left" eyebrow="our story" title="A Little Place Full of Love." />
          </div>
          <div className="flex flex-col gap-4 text-lg leading-relaxed text-foreground/85">
            <p className="text-pretty">
              Welcome to The Little Whisk, a tiny corner of happiness where every cup is made with love and every little treat makes an ordinary day feel special.
            </p>
            <p className="text-pretty">
              We believe happiness comes in little things – a warm cup of coffee, a sweet dessert, a cozy conversation and moments worth remembering.
            </p>
            <p className="text-pretty">So take a little break, treat yourself and make yourself at home.</p>
          </div>
          <p className="font-hand text-3xl text-primary">with love, the Little Whisk team ♡</p>
          <ul className="flex flex-wrap gap-3">
            {VALUES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-sm font-medium text-sage-foreground">
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
