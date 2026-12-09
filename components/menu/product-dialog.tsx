'use client'

import { Sparkles } from 'lucide-react'
import Image from 'next/image'
import { INR_PER_USD } from '@/lib/config'
import { CATEGORY_LABEL, type MenuItem } from '@/lib/data'
import { useCafe } from '../cafe-provider'
import { Modal, Price, primaryButtonClass, secondaryButtonClass } from '../ui-bits'
import { Badge } from './menu-card'

export function ProductDialog({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
  const { customizeMenuItem } = useCafe()
  return (
    <Modal open={item !== null} onClose={onClose} label={item ? `${item.name} details` : 'Product details'}>
      {item && (
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto md:min-h-[26rem]">
            <Image src={item.image} alt={item.name} fill sizes="(min-width: 768px) 22rem, 92vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-4 p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">{CATEGORY_LABEL[item.category]}</span>
              {item.badge && <Badge label={item.badge} />}
            </div>
            <h2 className="font-serif text-3xl font-medium leading-tight text-balance">{item.name}</h2>
            <p className="leading-relaxed text-muted-foreground">{item.longDescription}</p>
            {item.notes && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Flavor notes</span>
                <ul className="flex flex-wrap gap-2">
                  {item.notes.map((note) => (
                    <li key={note} className="rounded-full bg-blush px-3 py-1 text-sm font-medium">
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex flex-col gap-1">
              <Price inr={item.price} large />
              <span className="text-xs text-muted-foreground">USD is an approximate conversion at 1 USD = ₹{INR_PER_USD}.</span>
            </div>
            <div className="mt-auto flex flex-wrap gap-3">
              {item.customize ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    customizeMenuItem(item.id)
                  }}
                  className={primaryButtonClass()}
                >
                  <Sparkles className="size-4" aria-hidden="true" />
                  Customize this drink
                </button>
              ) : (
                <a href="#customize" onClick={onClose} className={primaryButtonClass()}>
                  Pair it with a custom drink
                </a>
              )}
              <button type="button" onClick={onClose} className={secondaryButtonClass()}>
                Back to menu
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
