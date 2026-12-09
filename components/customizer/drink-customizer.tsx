'use client'

import { RotateCcw, Save, Shuffle, Sparkles } from 'lucide-react'
import { useCallback, useState } from 'react'
import {
  CUP_COLORS,
  DEFAULT_CONFIG,
  DRINK_BASES,
  FONTS,
  SIZES,
  TEXT_COLORS,
  TEXT_IDEAS,
  TEXT_POSITIONS,
  TOPPINGS,
  type DrinkConfig,
  type ToppingId,
} from '@/lib/customizer'
import { getBreakdown, resolveDrink } from '@/lib/pricing'
import { useCafe } from '../cafe-provider'
import { Bow, SectionHeading, Sparkle, primaryButtonClass, secondaryButtonClass } from '../ui-bits'
import { CreationDialog } from './creation-dialog'
import { CustomizerControls } from './controls'
import { CupPreview } from './cup-preview'
import { MyCreations } from './my-creations'
import { PriceBreakdown } from './price-breakdown'

function randomOf<T>(values: readonly T[]): T {
  return values[Math.floor(Math.random() * values.length)]
}

function surpriseConfig(): DrinkConfig {
  const base = randomOf(Object.keys(DRINK_BASES) as (keyof typeof DRINK_BASES)[])
  const allToppings = Object.keys(TOPPINGS) as ToppingId[]
  const count = 2 + Math.floor(Math.random() * 3)
  const toppings = [...allToppings].sort(() => Math.random() - 0.5).slice(0, count)
  return {
    ...DEFAULT_CONFIG,
    name: `Surprise ${DRINK_BASES[base].label}`,
    base,
    menuItemId: null,
    cupColor: randomOf(Object.keys(CUP_COLORS) as (keyof typeof CUP_COLORS)[]),
    size: randomOf(Object.keys(SIZES) as (keyof typeof SIZES)[]),
    toppings,
    text: randomOf(TEXT_IDEAS),
    font: randomOf(Object.keys(FONTS) as (keyof typeof FONTS)[]),
    textColor: randomOf((Object.keys(TEXT_COLORS) as (keyof typeof TEXT_COLORS)[]).filter((c) => c !== 'white')),
    textPosition: randomOf(Object.keys(TEXT_POSITIONS) as (keyof typeof TEXT_POSITIONS)[]),
  }
}

export function DrinkCustomizer() {
  const { config, setConfig, saveCreation, notify } = useCafe()
  const [celebrating, setCelebrating] = useState(false)
  const { lines, total } = getBreakdown(config)
  const drink = resolveDrink(config)

  const update = useCallback((patch: Partial<DrinkConfig>) => setConfig((prev) => ({ ...prev, ...patch })), [setConfig])

  const save = () => {
    saveCreation({ ...config, name: config.name.trim() || `My ${drink.label}` }, total)
  }

  return (
    <section id="customize" aria-labelledby="customize-title" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
      <div className="paper-texture absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="relative">
          <Bow className="absolute -top-8 left-1/2 w-12 -translate-x-1/2 text-primary/60" />
          <div id="customize-title">
            <SectionHeading
              eyebrow="the drink studio"
              title="Build Your Own Drink ♡"
              subtitle="Your little creation, your little happiness."
            />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="order-2 flex flex-col gap-5 lg:order-1">
            <div className="flex flex-col gap-2 rounded-3xl border border-border bg-card p-5 md:p-6">
              <label htmlFor="creation-name" className="font-serif text-lg font-medium">
                Name your creation
              </label>
              <input
                id="creation-name"
                type="text"
                maxLength={40}
                value={config.name}
                onChange={(e) => update({ name: e.target.value })}
                placeholder={`My ${drink.label}`}
                className="w-full rounded-2xl border-2 border-input bg-background px-4 py-3 text-base outline-none transition focus:border-primary"
              />
            </div>
            <CustomizerControls config={config} update={update} />
          </div>

          <div className="order-1 lg:sticky lg:top-24 lg:order-2">
            <div className="flex flex-col gap-5 rounded-[2rem] border border-border bg-card p-5 shadow-xl shadow-primary/10 md:p-6">
              <div className="relative flex items-center justify-center overflow-hidden rounded-3xl bg-blush/50 dot-pattern px-4 pb-4 pt-8">
                <Sparkle className="twinkle absolute left-6 top-6 size-5 text-primary/60" />
                <Sparkle className="twinkle absolute bottom-10 right-8 size-4 text-lavender-foreground/60" style={{ animationDelay: '1.2s' }} />
                <div className="absolute right-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
                  {SIZES[config.size].label} · {SIZES[config.size].volume}
                </div>
                <div className="aspect-[2/3] w-full max-w-64 md:max-w-72">
                  <CupPreview config={config} />
                </div>
              </div>
              <div className="flex flex-col items-center gap-0.5 text-center">
                <span className="font-serif text-xl font-medium">{config.name.trim() || `My ${drink.label}`}</span>
                <span className="text-sm text-muted-foreground">
                  {drink.label} in {CUP_COLORS[config.cupColor].label.toLowerCase()}
                </span>
              </div>

              <PriceBreakdown lines={lines} total={total} />

              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setCelebrating(true)} className={primaryButtonClass('col-span-2 py-3.5 text-base')}>
                  <Sparkles className="size-4" aria-hidden="true" />
                  Create My Drink ♡
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfig(surpriseConfig())
                    notify('Surprise! A brand new combo ♡')
                  }}
                  className={secondaryButtonClass('px-3')}
                >
                  <Shuffle className="size-4" aria-hidden="true" />
                  Surprise Me!
                </button>
                <button type="button" onClick={save} className={secondaryButtonClass('px-3')}>
                  <Save className="size-4" aria-hidden="true" />
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfig(DEFAULT_CONFIG)
                    notify('Fresh start! Everything is reset')
                  }}
                  className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full py-2 text-sm font-medium text-muted-foreground transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Start Over
                </button>
              </div>
            </div>
          </div>
        </div>

        <MyCreations />
      </div>

      <CreationDialog open={celebrating} onClose={() => setCelebrating(false)} config={config} total={total} onSave={save} />
    </section>
  )
}
