'use client'

import { Copy, Heart, PencilLine, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { CUP_COLORS, SIZES, TOPPINGS } from '@/lib/customizer'
import { getBreakdown, resolveDrink } from '@/lib/pricing'
import { cn } from '@/lib/utils'
import { useCafe } from '../cafe-provider'
import { Price } from '../ui-bits'
import { CupPreview } from './cup-preview'

const iconButton =
  'flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:-translate-y-0.5 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary'

export function MyCreations() {
  const { creations, removeCreation, toggleFavorite, duplicateCreation, loadIntoCustomizer, notify } = useCafe()
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const shown = favoritesOnly ? creations.filter((c) => c.favorite) : creations
  const favoriteCount = creations.filter((c) => c.favorite).length

  return (
    <div id="my-creations" className="flex flex-col gap-6 rounded-[2rem] border border-border bg-card/80 p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-hand text-2xl text-primary">saved with love</span>
          <h3 className="font-serif text-3xl font-medium">My Creations</h3>
          <p className="text-sm text-muted-foreground">Saved on this device only. They stay here after a refresh.</p>
        </div>
        <div className="flex gap-1 rounded-full bg-muted p-1" role="group" aria-label="Filter creations">
          {[
            { value: false, label: `All (${creations.length})` },
            { value: true, label: `Favorites (${favoriteCount})` },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              aria-pressed={favoritesOnly === opt.value}
              onClick={() => setFavoritesOnly(opt.value)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-primary',
                favoritesOnly === opt.value ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-3xl border border-dashed border-border px-6 py-10 text-center">
          <Heart className="size-6 text-primary" aria-hidden="true" />
          <p className="font-serif text-lg">{favoritesOnly ? 'No favorites yet' : 'No saved drinks yet'}</p>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {favoritesOnly
              ? 'Tap the heart on any saved drink to keep it here.'
              : 'Design a drink above and press “Save My Creation” to keep it here.'}
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((creation) => {
            const { config } = creation
            const drink = resolveDrink(config)
            const total = getBreakdown(config).total
            const name = config.name.trim() || `My ${drink.label}`
            return (
              <li
                key={creation.id}
                className="group flex gap-4 rounded-3xl border border-border bg-background p-4 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="h-36 w-24 shrink-0 rounded-2xl bg-blush/50 p-1">
                  <CupPreview config={config} compact />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-serif text-lg font-medium leading-tight text-pretty">{name}</h4>
                    <button
                      type="button"
                      onClick={() => {
                        toggleFavorite(creation.id)
                        notify(creation.favorite ? 'Removed from favorites' : 'Added to favorites ♡')
                      }}
                      aria-pressed={creation.favorite}
                      className="shrink-0 rounded-full p-1 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <Heart className={cn('size-5', creation.favorite ? 'fill-primary text-primary' : 'text-muted-foreground')} aria-hidden="true" />
                      <span className="sr-only">{creation.favorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}</span>
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {drink.label} · {CUP_COLORS[config.cupColor].label} · {SIZES[config.size].label}
                    {config.toppings.length > 0 && <> · {config.toppings.map((t) => TOPPINGS[t].label).join(', ')}</>}
                  </p>
                  {config.text.trim() && <p className="truncate font-hand text-lg text-primary">“{config.text.trim()}”</p>}
                  <Price inr={total} className="text-sm" />
                  <div className="mt-auto flex gap-2">
                    <button type="button" onClick={() => loadIntoCustomizer(config)} className={iconButton} title="Customize again">
                      <PencilLine className="size-4" aria-hidden="true" />
                      <span className="sr-only">Customize {name} again</span>
                    </button>
                    <button type="button" onClick={() => duplicateCreation(creation.id)} className={iconButton} title="Duplicate">
                      <Copy className="size-4" aria-hidden="true" />
                      <span className="sr-only">Duplicate {name}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCreation(creation.id)}
                      className={cn(iconButton, 'hover:border-destructive hover:text-destructive')}
                      title="Remove"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      <span className="sr-only">Remove {name}</span>
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
