'use client'

import { Candy, Check, Cherry, Coffee, Leaf } from 'lucide-react'
import { useRef } from 'react'
import {
  CUP_COLORS,
  CUTE_SYMBOLS,
  DRINK_BASES,
  FONTS,
  SIZES,
  TEXT_COLORS,
  TEXT_IDEAS,
  TEXT_MAX_LENGTH,
  TEXT_POSITIONS,
  TEXT_SIZE_MAX,
  TEXT_SIZE_MIN,
  TOPPINGS,
  type CupColorId,
  type DrinkBaseId,
  type DrinkConfig,
  type FontId,
  type SizeId,
  type TextColorId,
  type TextPositionId,
  type ToppingId,
} from '@/lib/customizer'
import { getMenuItem } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Price } from '../ui-bits'

const BASE_ICONS: Record<DrinkBaseId, React.ComponentType<{ className?: string }>> = {
  coffee: Coffee,
  matcha: Leaf,
  strawberry: Cherry,
  chocolate: Candy,
}

type ControlsProps = {
  config: DrinkConfig
  update: (patch: Partial<DrinkConfig>) => void
}

function Step({ letter, title, hint, children }: { letter: string; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm shadow-primary/5 md:p-6">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blush font-serif text-sm font-semibold text-primary">
          {letter}
        </span>
        <div className="flex flex-col">
          <span className="font-serif text-lg font-medium leading-tight">{title}</span>
          {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
        </div>
      </div>
      {children}
    </fieldset>
  )
}

const optionBase =
  'relative flex cursor-pointer items-center gap-3 rounded-2xl border-2 bg-background p-3 text-left transition hover:-translate-y-0.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary'

export function CustomizerControls({ config, update }: ControlsProps) {
  const textRef = useRef<HTMLInputElement>(null)
  const menuItem = config.menuItemId ? getMenuItem(config.menuItemId) : undefined

  const insertSymbol = (symbol: string) => {
    const input = textRef.current
    const start = input?.selectionStart ?? config.text.length
    const end = input?.selectionEnd ?? config.text.length
    const next = config.text.slice(0, start) + symbol + config.text.slice(end)
    if (next.length > TEXT_MAX_LENGTH) return
    update({ text: next })
    requestAnimationFrame(() => {
      input?.focus()
      input?.setSelectionRange(start + symbol.length, start + symbol.length)
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <Step letter="A" title="Select your drink" hint={menuItem ? `Starting from ${menuItem.name}` : 'Pick your favorite base'}>
        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(DRINK_BASES) as DrinkBaseId[]).map((id) => {
            const base = DRINK_BASES[id]
            const Icon = BASE_ICONS[id]
            const selected = config.base === id
            return (
              <label key={id} className={cn(optionBase, selected ? 'border-primary bg-blush/60' : 'border-transparent')}>
                <input
                  type="radio"
                  name="drink-base"
                  value={id}
                  checked={selected}
                  onChange={() => update({ base: id, menuItemId: null })}
                  className="sr-only"
                />
                <span
                  className="flex size-11 shrink-0 items-center justify-center rounded-full"
                  style={{ background: `linear-gradient(160deg, ${base.layers[2]}, ${base.layers[0]})` }}
                  aria-hidden="true"
                >
                  <Icon className="size-5 text-foreground/80" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-sm font-semibold leading-tight">{base.label}</span>
                  <Price inr={base.price} className="text-xs" />
                </span>
                {selected && <Check className="absolute right-3 top-3 size-4 text-primary" aria-hidden="true" />}
              </label>
            )
          })}
        </div>
      </Step>

      <Step letter="B" title="Choose your cup color" hint={CUP_COLORS[config.cupColor].label}>
        <div className="flex flex-wrap gap-3">
          {(Object.keys(CUP_COLORS) as CupColorId[]).map((id) => {
            const color = CUP_COLORS[id]
            const selected = config.cupColor === id
            return (
              <label
                key={id}
                title={color.label}
                className={cn(
                  'flex cursor-pointer flex-col items-center gap-2 rounded-2xl p-1 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary',
                )}
              >
                <input
                  type="radio"
                  name="cup-color"
                  value={id}
                  checked={selected}
                  onChange={() => update({ cupColor: id })}
                  className="sr-only"
                />
                <span
                  className={cn(
                    'flex size-12 items-center justify-center rounded-full border-4 shadow-inner transition hover:scale-110',
                    selected ? 'border-primary scale-110' : 'border-card',
                  )}
                  style={{ background: `radial-gradient(circle at 35% 30%, #fffdfa, ${color.fill} 55%, ${color.deep})` }}
                  aria-hidden="true"
                >
                  {selected && <Check className="size-4 text-foreground" />}
                </span>
                <span className="text-xs font-medium">{color.label}</span>
              </label>
            )
          })}
        </div>
      </Step>

      <Step letter="C" title="Choose your cup size">
        <div className="grid grid-cols-3 gap-3">
          {(Object.keys(SIZES) as SizeId[]).map((id) => {
            const size = SIZES[id]
            const selected = config.size === id
            return (
              <label key={id} className={cn(optionBase, 'flex-col gap-1 text-center', selected ? 'border-primary bg-blush/60' : 'border-transparent')}>
                <input type="radio" name="cup-size" value={id} checked={selected} onChange={() => update({ size: id })} className="sr-only" />
                <Coffee aria-hidden="true" className="text-primary" style={{ width: 14 + size.scale * 12, height: 14 + size.scale * 12 }} />
                <span className="text-sm font-semibold">{size.label}</span>
                <span className="text-xs text-muted-foreground">{size.volume}</span>
                <span className="text-xs font-medium text-primary">
                  {size.upcharge === 0 ? 'Included' : <>+ <Price inr={size.upcharge} className="text-xs" /></>}
                </span>
              </label>
            )
          })}
        </div>
      </Step>

      <Step letter="D" title="Choose your toppings" hint={`${config.toppings.length} selected · pick as many as you like`}>
        <div className="grid gap-2 sm:grid-cols-2">
          {(Object.keys(TOPPINGS) as ToppingId[]).map((id) => {
            const topping = TOPPINGS[id]
            const selected = config.toppings.includes(id)
            return (
              <label
                key={id}
                className={cn(optionBase, 'justify-between py-2.5', selected ? 'border-primary bg-blush/60' : 'border-transparent')}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() =>
                    update({ toppings: selected ? config.toppings.filter((t) => t !== id) : [...config.toppings, id] })
                  }
                  className="sr-only"
                />
                <span className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      'flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition',
                      selected ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-card',
                    )}
                    aria-hidden="true"
                  >
                    {selected && <Check className="size-3" strokeWidth={3} />}
                  </span>
                  <span className="text-sm font-medium">{topping.label}</span>
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  + <Price inr={topping.price} className="text-xs" />
                </span>
              </label>
            )
          })}
        </div>
      </Step>

      <Step letter="E" title="Personalize your cup" hint="Your words appear on the cup as you type">
        <div className="flex flex-col gap-2">
          <label htmlFor="cup-text" className="text-sm font-medium">
            Cup lettering
          </label>
          <div className="relative">
            <input
              ref={textRef}
              id="cup-text"
              type="text"
              value={config.text}
              maxLength={TEXT_MAX_LENGTH}
              onChange={(e) => update({ text: e.target.value })}
              placeholder="Write something cute on your cup... ♡"
              aria-describedby="cup-text-count"
              className="w-full rounded-2xl border-2 border-input bg-background px-4 py-3 pr-16 text-base outline-none transition placeholder:text-muted-foreground/70 focus:border-primary"
            />
            <span
              id="cup-text-count"
              className={cn(
                'absolute right-4 top-1/2 -translate-y-1/2 text-xs tabular-nums',
                config.text.length >= TEXT_MAX_LENGTH ? 'font-semibold text-primary' : 'text-muted-foreground',
              )}
            >
              {config.text.length}/{TEXT_MAX_LENGTH}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Add a symbol:</span>
            {CUTE_SYMBOLS.map((symbol) => (
              <button
                key={symbol}
                type="button"
                onClick={() => insertSymbol(symbol)}
                disabled={config.text.length + symbol.length > TEXT_MAX_LENGTH}
                className="flex size-8 items-center justify-center rounded-full bg-blush text-base text-primary transition hover:scale-110 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"
              >
                <span aria-hidden="true">{symbol}</span>
                <span className="sr-only">Insert {symbol}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Ideas:</span>
            {TEXT_IDEAS.map((idea) => (
              <button
                key={idea}
                type="button"
                onClick={() => update({ text: idea.slice(0, TEXT_MAX_LENGTH) })}
                className="rounded-full border border-border bg-background px-3 py-1 font-hand text-base transition hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              >
                {idea}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium" id="font-label">
            Font style
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-labelledby="font-label">
            {(Object.keys(FONTS) as FontId[]).map((id) => {
              const font = FONTS[id]
              const selected = config.font === id
              return (
                <label key={id} className={cn(optionBase, 'flex-col gap-0 py-2 text-center', selected ? 'border-primary bg-blush/60' : 'border-transparent')}>
                  <input type="radio" name="cup-font" value={id} checked={selected} onChange={() => update({ font: id })} className="sr-only" />
                  <span className="text-2xl leading-tight" style={{ fontFamily: font.family, fontWeight: font.weight }} aria-hidden="true">
                    Aa
                  </span>
                  <span className="text-xs font-medium">{font.label}</span>
                </label>
              )
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium" id="text-color-label">
              Text color · <span className="text-muted-foreground">{TEXT_COLORS[config.textColor].label}</span>
            </span>
            <div className="flex gap-2" role="radiogroup" aria-labelledby="text-color-label">
              {(Object.keys(TEXT_COLORS) as TextColorId[]).map((id) => {
                const color = TEXT_COLORS[id]
                const selected = config.textColor === id
                return (
                  <label key={id} title={color.label} className="cursor-pointer rounded-full has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary">
                    <input type="radio" name="text-color" value={id} checked={selected} onChange={() => update({ textColor: id })} className="sr-only" />
                    <span className="sr-only">{color.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn('block size-9 rounded-full border-2 transition hover:scale-110', selected ? 'scale-110 ring-2 ring-primary ring-offset-2 ring-offset-card' : '')}
                      style={{ background: color.value, borderColor: color.outline === '#fffaf5' ? '#efdcd6' : color.outline }}
                    />
                  </label>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="text-size" className="text-sm font-medium">
              Text size · <span className="text-muted-foreground tabular-nums">{config.textSize}px</span>
            </label>
            <input
              id="text-size"
              type="range"
              min={TEXT_SIZE_MIN}
              max={TEXT_SIZE_MAX}
              value={config.textSize}
              onChange={(e) => update({ textSize: Number(e.target.value) })}
              className="h-9 w-full cursor-pointer accent-primary"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium" id="text-position-label">
            Text position
          </span>
          <div className="flex gap-2 rounded-full bg-muted p-1" role="radiogroup" aria-labelledby="text-position-label">
            {(Object.keys(TEXT_POSITIONS) as TextPositionId[]).map((id) => {
              const selected = config.textPosition === id
              return (
                <label
                  key={id}
                  className={cn(
                    'flex-1 cursor-pointer rounded-full py-2 text-center text-sm font-medium transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary',
                    selected ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <input type="radio" name="text-position" value={id} checked={selected} onChange={() => update({ textPosition: id })} className="sr-only" />
                  {TEXT_POSITIONS[id].label}
                </label>
              )
            })}
          </div>
        </div>
      </Step>
    </div>
  )
}
