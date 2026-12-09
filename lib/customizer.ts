export type DrinkBaseId = 'coffee' | 'matcha' | 'strawberry' | 'chocolate'
export type CupColorId = 'pink' | 'lavender' | 'cream' | 'mint' | 'blue'
export type SizeId = 'small' | 'medium' | 'large'
export type ToppingId =
  | 'whipped'
  | 'pearls'
  | 'strawberries'
  | 'sprinkles'
  | 'chips'
  | 'marshmallows'
  | 'cookie'
  | 'caramel'
export type FontId = 'handwritten' | 'elegant' | 'playful' | 'classic'
export type TextColorId = 'cocoa' | 'rose' | 'plum' | 'sage' | 'white'
export type TextPositionId = 'top' | 'middle' | 'bottom'

/** Liquid layers are listed bottom to top. */
export const DRINK_BASES: Record<DrinkBaseId, { label: string; price: number; layers: string[]; note: string }> = {
  coffee: { label: 'Coffee', price: 160, layers: ['#8a5a3b', '#c99a73', '#f3e2cf'], note: 'Espresso & milk' },
  matcha: { label: 'Matcha', price: 180, layers: ['#f5efe1', '#b7cf8f', '#7fa65a'], note: 'Ceremonial matcha' },
  strawberry: { label: 'Strawberry Milk', price: 150, layers: ['#e9879c', '#f6b9c6', '#fde8ec'], note: 'Real berry milk' },
  chocolate: { label: 'Chocolate', price: 160, layers: ['#5a3527', '#8b5a44', '#c99a82'], note: 'Dark chocolate' },
}

export const CUP_COLORS: Record<CupColorId, { label: string; fill: string; deep: string }> = {
  pink: { label: 'Pastel Pink', fill: '#f7c9d3', deep: '#e79aac' },
  lavender: { label: 'Lavender', fill: '#dcd3f2', deep: '#b2a3dc' },
  cream: { label: 'Warm Cream', fill: '#f6e9d6', deep: '#dfc7a6' },
  mint: { label: 'Mint Green', fill: '#cfe8d8', deep: '#9fcdb0' },
  blue: { label: 'Baby Blue', fill: '#cfe2f3', deep: '#9ec2e3' },
}

export const SIZES: Record<SizeId, { label: string; volume: string; upcharge: number; scale: number }> = {
  small: { label: 'Small', volume: '250 ml', upcharge: 0, scale: 0.82 },
  medium: { label: 'Medium', volume: '350 ml', upcharge: 30, scale: 0.92 },
  large: { label: 'Large', volume: '450 ml', upcharge: 60, scale: 1 },
}

export const TOPPINGS: Record<ToppingId, { label: string; price: number }> = {
  whipped: { label: 'Whipped Cream', price: 30 },
  pearls: { label: 'Tapioca Pearls', price: 40 },
  strawberries: { label: 'Fresh Strawberries', price: 35 },
  sprinkles: { label: 'Colorful Sprinkles', price: 15 },
  chips: { label: 'Chocolate Chips', price: 25 },
  marshmallows: { label: 'Marshmallows', price: 20 },
  cookie: { label: 'Cookie Crumbs', price: 25 },
  caramel: { label: 'Caramel Drizzle', price: 20 },
}

export const FONTS: Record<FontId, { label: string; family: string; weight: number }> = {
  handwritten: { label: 'Handwritten', family: 'var(--font-hand)', weight: 700 },
  elegant: { label: 'Elegant', family: 'var(--font-script)', weight: 400 },
  playful: { label: 'Playful', family: 'var(--font-playful)', weight: 400 },
  classic: { label: 'Classic', family: 'var(--font-serif)', weight: 600 },
}

export const TEXT_COLORS: Record<TextColorId, { label: string; value: string; outline: string }> = {
  cocoa: { label: 'Cocoa', value: '#4b3434', outline: '#fffaf5' },
  rose: { label: 'Rose', value: '#c2456a', outline: '#fffaf5' },
  plum: { label: 'Plum', value: '#5e4f86', outline: '#fffaf5' },
  sage: { label: 'Sage', value: '#4f6b47', outline: '#fffaf5' },
  white: { label: 'Snow', value: '#fffdfa', outline: '#6b4a4a' },
}

export const TEXT_POSITIONS: Record<TextPositionId, { label: string }> = {
  top: { label: 'Top' },
  middle: { label: 'Middle' },
  bottom: { label: 'Bottom' },
}

export const TEXT_MAX_LENGTH = 22
export const TEXT_SIZE_MIN = 16
export const TEXT_SIZE_MAX = 34
export const LETTERING_CHARGE = 20
export const CUTE_SYMBOLS = ['♡', '☆', '✿', '✧', '♪', '❀']
export const TEXT_IDEAS = ['Mahitha ♡', 'Stay magical', 'You are my sunshine', 'Just a little happiness', 'Sweet like you']

export type DrinkConfig = {
  name: string
  base: DrinkBaseId
  /** Set when the drink was opened from a menu item; overrides base price, label and layers. */
  menuItemId: string | null
  cupColor: CupColorId
  size: SizeId
  toppings: ToppingId[]
  text: string
  font: FontId
  textColor: TextColorId
  textSize: number
  textPosition: TextPositionId
}

export const DEFAULT_CONFIG: DrinkConfig = {
  name: '',
  base: 'strawberry',
  menuItemId: null,
  cupColor: 'pink',
  size: 'medium',
  toppings: ['whipped'],
  text: 'Sweet like you ♡',
  font: 'handwritten',
  textColor: 'rose',
  textSize: 26,
  textPosition: 'middle',
}

export type SavedCreation = {
  id: string
  config: DrinkConfig
  total: number
  favorite: boolean
  createdAt: number
}
