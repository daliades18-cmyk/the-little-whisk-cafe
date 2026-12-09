'use client'

import { INR_PER_USD } from '@/lib/config'
import type { PriceLine } from '@/lib/pricing'
import { Price } from '../ui-bits'

export function PriceBreakdown({ lines, total }: { lines: PriceLine[]; total: number }) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-dashed border-primary/30 bg-background/70 p-5">
      <h3 className="font-serif text-lg font-medium">Price breakdown</h3>
      <ul className="flex flex-col gap-2 text-sm" aria-live="polite">
        {lines.map((line, i) => (
          <li key={`${line.label}-${i}`} className="flex items-baseline justify-between gap-3">
            <span className={line.kind === 'base' ? 'font-medium' : 'text-muted-foreground'}>
              {line.kind === 'topping' ? `+ ${line.label}` : line.label}
            </span>
            <span className="h-px flex-1 translate-y-[-3px] border-b border-dotted border-border" aria-hidden="true" />
            {line.amount === 0 ? <span className="text-muted-foreground">Included</span> : <Price inr={line.amount} className="text-sm" />}
          </li>
        ))}
      </ul>
      <div className="flex items-baseline justify-between border-t border-border pt-3">
        <span className="font-serif text-lg font-semibold">Total</span>
        <Price inr={total} large className="text-primary" />
      </div>
      <p className="text-xs text-muted-foreground">
        USD prices are approximate, converted at 1 USD = ₹{INR_PER_USD}.
      </p>
    </div>
  )
}
