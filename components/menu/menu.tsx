'use client'

import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { INR_PER_USD } from '@/lib/config'
import { CATEGORIES, CATEGORY_LABEL, MENU, type Category, type MenuItem } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Reveal, SectionHeading } from '../ui-bits'
import { MenuCard } from './menu-card'
import { ProductDialog } from './product-dialog'

export function Menu() {
  const [category, setCategory] = useState<'all' | Category>('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<MenuItem | null>(null)

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU.filter((item) => {
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      return [item.name, item.description, CATEGORY_LABEL[item.category], ...(item.notes ?? [])].some((text) =>
        text.toLowerCase().includes(q),
      )
    })
  }, [category, query])

  return (
    <section id="menu" aria-labelledby="menu-title" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8">
        <div id="menu-title">
          <SectionHeading
            eyebrow="freshly made, every day"
            title="Our Little Menu"
            subtitle="Hand-whisked drinks and baked-this-morning treats. Tap any drink to make it your own."
          />
        </div>

        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((c) => {
              const count = c.id === 'all' ? MENU.length : MENU.filter((m) => m.category === c.id).length
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={category === c.id}
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                    category === c.id
                      ? 'border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20'
                      : 'border-border bg-card hover:border-primary/50 hover:bg-blush',
                  )}
                >
                  {c.label} <span className="opacity-70">({count})</span>
                </button>
              )
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="menu-search" className="sr-only">
              Search the menu
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search matcha, cake, caramel..."
              className="w-full rounded-full border-2 border-input bg-card py-2.5 pl-11 pr-10 text-sm outline-none transition focus:border-primary [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-blush hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
                <span className="sr-only">Clear search</span>
              </button>
            )}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {items.length} {items.length === 1 ? 'item' : 'items'} shown
        </p>

        {items.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item, i) => (
              <Reveal key={item.id} delay={(i % 4) * 80}>
                <MenuCard item={item} onExplore={setSelected} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border py-16 text-center">
            <p className="font-serif text-xl">Nothing matches “{query}” yet</p>
            <p className="text-sm text-muted-foreground">Try another word, or design something brand new in the studio.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('all')
              }}
              className="rounded-full bg-blush px-5 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              Show the full menu
            </button>
          </div>
        )}

        <p className="text-center text-xs text-muted-foreground">
          Prices in Indian Rupees. USD shown as an approximate conversion at 1 USD = ₹{INR_PER_USD}.
        </p>
      </div>

      <ProductDialog item={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
