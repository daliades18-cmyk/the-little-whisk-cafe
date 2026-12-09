'use client'

import { Heart, Save } from 'lucide-react'
import { CUP_COLORS, FONTS, SIZES, TOPPINGS, type DrinkConfig } from '@/lib/customizer'
import { resolveDrink } from '@/lib/pricing'
import { Modal, Price, Sparkle, primaryButtonClass, secondaryButtonClass } from '../ui-bits'
import { CupPreview } from './cup-preview'

const BURST = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2
  const distance = 110 + (i % 3) * 40
  return {
    tx: `${Math.cos(angle) * distance}px`,
    ty: `${Math.sin(angle) * distance}px`,
    heart: i % 2 === 0,
    delay: (i % 4) * 60,
  }
})

export function CreationDialog({
  open,
  onClose,
  config,
  total,
  onSave,
}: {
  open: boolean
  onClose: () => void
  config: DrinkConfig
  total: number
  onSave: () => void
}) {
  const drink = resolveDrink(config)
  const details = [
    { label: 'Drink', value: drink.label },
    { label: 'Cup', value: `${CUP_COLORS[config.cupColor].label}, ${SIZES[config.size].label} (${SIZES[config.size].volume})` },
    { label: 'Toppings', value: config.toppings.length ? config.toppings.map((t) => TOPPINGS[t].label).join(', ') : 'None, keeping it simple' },
    { label: 'Lettering', value: config.text.trim() ? `"${config.text.trim()}" in ${FONTS[config.font].label.toLowerCase()}` : 'No lettering' },
  ]

  return (
    <Modal open={open} onClose={onClose} label="Your drink is ready">
      <div className="grid gap-6 p-6 md:grid-cols-[1fr_1.1fr] md:p-8">
        <div className="relative flex items-center justify-center rounded-3xl bg-blush/60 p-4">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
            {BURST.map((piece, i) => (
              <span
                key={i}
                className="burst-piece absolute"
                style={{ '--tx': piece.tx, '--ty': piece.ty, animationDelay: `${piece.delay}ms` } as React.CSSProperties}
              >
                {piece.heart ? (
                  <Heart className="size-4 fill-primary text-primary" />
                ) : (
                  <Sparkle className="size-4 text-lavender-foreground" />
                )}
              </span>
            ))}
          </div>
          <div className="aspect-[2/3] w-full max-w-56">
            <CupPreview config={config} />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1 pr-10">
            <span className="font-hand text-2xl text-primary">Ta-da! Your little happiness is ready</span>
            <h2 className="font-serif text-3xl font-medium text-balance">{config.name.trim() || `My ${drink.label}`}</h2>
          </div>
          <dl className="flex flex-col gap-3 text-sm">
            {details.map((d) => (
              <div key={d.label} className="flex flex-col gap-0.5 rounded-2xl bg-muted/70 px-4 py-2.5">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{d.label}</dt>
                <dd className="font-medium leading-relaxed">{d.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-baseline justify-between">
            <span className="font-serif text-lg">Total</span>
            <Price inr={total} large className="text-primary" />
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            This is a design studio preview, not a real order. Show your creation at the counter (or just admire it).
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onSave()
                onClose()
              }}
              className={primaryButtonClass()}
            >
              <Save className="size-4" aria-hidden="true" />
              Save My Creation
            </button>
            <button type="button" onClick={onClose} className={secondaryButtonClass()}>
              Keep customizing
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
