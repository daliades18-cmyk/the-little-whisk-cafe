import type { DrinkBaseId, ToppingId } from './customizer'

export type Category = 'coffee' | 'matcha' | 'milk' | 'dessert'

export type MenuItem = {
  id: string
  name: string
  price: number
  category: Category
  description: string
  longDescription: string
  image: string
  badge?: 'Bestseller' | 'New Arrival' | 'Staff Pick'
  /** Drinks open in the customizer on this base, with these layers and toppings. */
  customize?: {
    base: DrinkBaseId
    layers?: string[]
    toppings?: ToppingId[]
  }
  notes?: string[]
}

export const CATEGORIES: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'matcha', label: 'Matcha' },
  { id: 'milk', label: 'Milk Drinks' },
  { id: 'dessert', label: 'Desserts' },
]

export const CATEGORY_LABEL: Record<Category, string> = {
  coffee: 'Coffee',
  matcha: 'Matcha',
  milk: 'Milk Drink',
  dessert: 'Dessert',
}

export const MENU: MenuItem[] = [
  {
    id: 'caramel-cloud-coffee',
    name: 'Caramel Cloud Coffee',
    price: 160,
    category: 'coffee',
    description: 'Creamy coffee with dreamy caramel sweetness.',
    longDescription:
      'Our signature espresso shaken with house-made caramel, finished with a soft cloud of cream and a golden drizzle. Sweet, mellow and endlessly cozy.',
    image: '/images/caramel-cloud-coffee.png',
    badge: 'Bestseller',
    customize: { base: 'coffee', layers: ['#b9773f', '#e9c9a1', '#f8ecdc'], toppings: ['caramel', 'whipped'] },
    notes: ['Espresso', 'Caramel', 'Cream'],
  },
  {
    id: 'strawberry-matcha',
    name: 'Strawberry Matcha',
    price: 180,
    category: 'matcha',
    description: 'Fresh matcha layered with sweet strawberry milk.',
    longDescription:
      'Ceremonial-grade matcha floated over velvety strawberry milk made with real berries. Earthy, fruity and almost too pretty to stir.',
    image: '/images/strawberry-matcha.png',
    badge: 'Bestseller',
    customize: { base: 'matcha', layers: ['#ef9fb1', '#fbeef0', '#8fb36a'], toppings: ['strawberries'] },
    notes: ['Matcha', 'Strawberry', 'Milk'],
  },
  {
    id: 'vanilla-cream-latte',
    name: 'Vanilla Cream Latte',
    price: 170,
    category: 'coffee',
    description: 'Smooth espresso with silky vanilla cream.',
    longDescription:
      'Double espresso with Madagascar vanilla and steamed milk, crowned with a velvety vanilla cream top. A gentle hug in a cup.',
    image: '/images/vanilla-cream-latte.png',
    customize: { base: 'coffee', layers: ['#a8774e', '#e8d3b8', '#fbf2e4'] },
    notes: ['Espresso', 'Vanilla', 'Steamed milk'],
  },
  {
    id: 'chocolate-dream',
    name: 'Chocolate Dream',
    price: 160,
    category: 'milk',
    description: 'Rich chocolate milk topped with a creamy finish.',
    longDescription:
      'Melted dark chocolate whisked into creamy milk, topped with soft cream and chocolate shavings. Pure comfort, any time of day.',
    image: '/images/chocolate-dream.png',
    customize: { base: 'chocolate', toppings: ['whipped', 'chips'] },
    notes: ['Dark chocolate', 'Milk', 'Cream'],
  },
  {
    id: 'iced-mocha-bliss',
    name: 'Iced Mocha Bliss',
    price: 190,
    category: 'coffee',
    description: 'A perfect blend of coffee and chocolate.',
    longDescription:
      'Espresso and chocolate sauce poured over ice and cold milk, with chocolate swirled down the glass. Bold, sweet and refreshing.',
    image: '/images/iced-mocha-bliss.png',
    badge: 'New Arrival',
    customize: { base: 'coffee', layers: ['#6b4330', '#a9795a', '#e8d2bd'], toppings: ['chips'] },
    notes: ['Espresso', 'Chocolate', 'Iced milk'],
  },
  {
    id: 'strawberry-milk',
    name: 'Strawberry Milk',
    price: 150,
    category: 'milk',
    description: 'Sweet, creamy strawberry goodness.',
    longDescription:
      'Fresh strawberry compote at the bottom, chilled creamy milk on top. Give it a swirl and watch it turn the prettiest pink.',
    image: '/images/strawberry-milk.png',
    badge: 'Staff Pick',
    customize: { base: 'strawberry', toppings: ['strawberries'] },
    notes: ['Strawberry', 'Milk'],
  },
  {
    id: 'strawberry-dream-cake',
    name: 'Strawberry Dream Cake',
    price: 150,
    category: 'dessert',
    description: 'Soft sponge layered with strawberry cream.',
    longDescription:
      'Light vanilla sponge layered with whipped strawberry cream and fresh berries, finished with piped rosettes.',
    image: '/images/strawberry-dream-cake.png',
    badge: 'Bestseller',
  },
  {
    id: 'chocolate-brownie',
    name: 'Chocolate Brownie',
    price: 120,
    category: 'dessert',
    description: 'Fudgy, gooey and deeply chocolatey.',
    longDescription:
      'Baked fresh every morning with dark chocolate and brown butter, dusted with powdered sugar. Crackly top, fudgy middle.',
    image: '/images/chocolate-brownie.png',
  },
  {
    id: 'berry-macarons',
    name: 'Berry Macarons',
    price: 100,
    category: 'dessert',
    description: 'Delicate shells with berry ganache.',
    longDescription:
      'A trio of almond macarons filled with raspberry, blueberry and strawberry ganache. Crisp outside, chewy inside.',
    image: '/images/berry-macarons.png',
    badge: 'New Arrival',
  },
  {
    id: 'vanilla-cloud-cupcake',
    name: 'Vanilla Cloud Cupcake',
    price: 130,
    category: 'dessert',
    description: 'Fluffy vanilla with a cloud of frosting.',
    longDescription:
      'Buttery vanilla cupcake topped with a tall swirl of whipped vanilla frosting and pastel sprinkles.',
    image: '/images/vanilla-cloud-cupcake.png',
  },
]

export const getMenuItem = (id: string) => MENU.find((item) => item.id === id)

export const SPECIALS: { itemId: string; note: string }[] = [
  { itemId: 'strawberry-matcha', note: 'Our prettiest pour, layered by hand for slow afternoons.' },
  { itemId: 'strawberry-dream-cake', note: 'A soft little slice of happiness to share (or not).' },
  { itemId: 'caramel-cloud-coffee', note: 'Caramel, cream and coffee: the cozy classic everyone comes back for.' },
  { itemId: 'iced-mocha-bliss', note: 'Our newest sip, for days that need a little extra chocolate.' },
]

export const FAVORITES: { itemId: string; label: string }[] = [
  { itemId: 'strawberry-matcha', label: 'Team favorite' },
  { itemId: 'caramel-cloud-coffee', label: 'Most requested' },
  { itemId: 'strawberry-dream-cake', label: 'Sweetest pick' },
]

export type Mood = {
  id: string
  label: string
  symbol: string
  itemId: string
  message: string
}

export const MOODS: Mood[] = [
  {
    id: 'happy',
    label: 'Happy',
    symbol: '☀️',
    itemId: 'strawberry-milk',
    message: 'Sunshine mood calls for something sweet and pink. Keep glowing, sweetness!',
  },
  {
    id: 'sleepy',
    label: 'Sleepy',
    symbol: '💤',
    itemId: 'iced-mocha-bliss',
    message: 'A little espresso and a lot of chocolate. Your wake-up hug is ready.',
  },
  {
    id: 'romantic',
    label: 'Romantic',
    symbol: '💗',
    itemId: 'vanilla-cream-latte',
    message: 'Silky, warm and a little dreamy, just like you right now.',
  },
  {
    id: 'stressed',
    label: 'Stressed',
    symbol: '🌷',
    itemId: 'chocolate-dream',
    message: 'Take a deep breath. Warm chocolate makes everything feel softer.',
  },
  {
    id: 'cute',
    label: 'Feeling Cute',
    symbol: '🎀',
    itemId: 'strawberry-matcha',
    message: 'Pink, green and photo-ready. You and this drink are a perfect match.',
  },
  {
    id: 'motivation',
    label: 'Need Motivation',
    symbol: '✨',
    itemId: 'caramel-cloud-coffee',
    message: 'A caramel boost for your big plans. You have totally got this!',
  },
]

export type GalleryImage = { src: string; alt: string; caption: string; tall?: boolean }

export const GALLERY: GalleryImage[] = [
  { src: '/images/iced-mocha-bliss.png', alt: 'Iced mocha with chocolate swirls and ice', caption: 'Iced mocha moments' },
  { src: '/images/cafe-interior.png', alt: 'Cozy pastel café interior with arched window', caption: 'Our little corner', tall: true },
  { src: '/images/strawberry-matcha.png', alt: 'Layered strawberry matcha latte', caption: 'Strawberry matcha' },
  { src: '/images/strawberry-dream-cake.png', alt: 'Slice of strawberry cream cake', caption: 'Strawberry dream cake' },
  { src: '/images/coffee-prep.png', alt: 'Barista pouring heart latte art', caption: 'Made with love', tall: true },
  { src: '/images/cafe-counter.png', alt: 'Pastel cups stacked on a café shelf', caption: 'Our cute cups' },
  { src: '/images/berry-macarons.png', alt: 'Pastel berry macarons on a plate', caption: 'Berry macarons' },
  { src: '/images/pastries.png', alt: 'Flat lay of croissants, tarts and macarons', caption: 'Fresh from the oven' },
  { src: '/images/caramel-cloud-coffee.png', alt: 'Iced caramel coffee with whipped cream', caption: 'Caramel clouds' },
  { src: '/images/vanilla-cloud-cupcake.png', alt: 'Vanilla cupcake with swirled frosting', caption: 'Cloud cupcakes' },
]

export const TESTIMONIALS = [
  {
    name: 'Ananya',
    role: 'Matcha devotee',
    quote: 'The strawberry matcha is unreal. I came for one drink and stayed for three hours with a book.',
    hue: 'blush',
  },
  {
    name: 'Rohan',
    role: 'Weekend regular',
    quote: 'Cozy, calm and the brownies are dangerously good. Designing my own cup was the cutest touch.',
    hue: 'lavender',
  },
  {
    name: 'Meera',
    role: 'Dessert hunter',
    quote: 'Every corner is photo-worthy and the staff wrote my name on my cup with a little heart. Melted.',
    hue: 'sage',
  },
] as const

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'customize', label: 'Customize' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]
