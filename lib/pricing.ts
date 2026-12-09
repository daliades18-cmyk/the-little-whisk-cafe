import { DRINK_BASES, LETTERING_CHARGE, SIZES, TOPPINGS, type DrinkConfig } from './customizer'
import { getMenuItem } from './data'

export function resolveDrink(config: DrinkConfig) {
  const base = DRINK_BASES[config.base]
  const item = config.menuItemId ? getMenuItem(config.menuItemId) : undefined
  return {
    label: item?.name ?? base.label,
    price: item?.price ?? base.price,
    layers: item?.customize?.layers ?? base.layers,
  }
}

export type PriceLine = { label: string; amount: number; kind: 'base' | 'size' | 'topping' | 'extra' }

export function getBreakdown(config: DrinkConfig) {
  const drink = resolveDrink(config)
  const size = SIZES[config.size]
  const lines: PriceLine[] = [
    { label: `${drink.label} (base)`, amount: drink.price, kind: 'base' },
    { label: `${size.label} size (${size.volume})`, amount: size.upcharge, kind: 'size' },
    ...config.toppings.map((id) => ({ label: TOPPINGS[id].label, amount: TOPPINGS[id].price, kind: 'topping' as const })),
  ]
  if (config.text.trim()) {
    lines.push({ label: 'Personalized cup lettering', amount: LETTERING_CHARGE, kind: 'extra' })
  }
  const total = lines.reduce((sum, line) => sum + line.amount, 0)
  return { lines, total }
}
