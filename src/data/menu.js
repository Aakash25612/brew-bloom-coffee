export const CATEGORIES = [
  { id: 'all', label: 'All', icon: '✨' },
  { id: 'hot', label: 'Hot Coffee', icon: '☕' },
  { id: 'cold', label: 'Cold Brew', icon: '🧊' },
  { id: 'tea', label: 'Tea', icon: '🍵' },
  { id: 'pastry', label: 'Pastries', icon: '🥐' },
  { id: 'food', label: 'Light Bites', icon: '🥑' },
]

export const SIZES = [
  { id: 'small', label: 'Small', priceDelta: 0 },
  { id: 'medium', label: 'Medium', priceDelta: 0.75 },
  { id: 'large', label: 'Large', priceDelta: 1.5 },
]

export const MILK_OPTIONS = [
  { id: 'whole', label: 'Whole Milk', priceDelta: 0 },
  { id: 'oat', label: 'Oat Milk', priceDelta: 0.6 },
  { id: 'almond', label: 'Almond Milk', priceDelta: 0.6 },
  { id: 'soy', label: 'Soy Milk', priceDelta: 0.5 },
  { id: 'none', label: 'No Milk', priceDelta: 0 },
]

export const EXTRAS = [
  { id: 'espresso', label: 'Extra Shot', priceDelta: 0.85 },
  { id: 'vanilla', label: 'Vanilla Syrup', priceDelta: 0.5 },
  { id: 'caramel', label: 'Caramel Drizzle', priceDelta: 0.5 },
  { id: 'whip', label: 'Whipped Cream', priceDelta: 0.4 },
  { id: 'decaf', label: 'Decaf', priceDelta: 0 },
]

export const PICKUP_TIMES = [
  'ASAP (~10 min)',
  '15 minutes',
  '30 minutes',
  '45 minutes',
  '1 hour',
]

export const MENU_ITEMS = [
  {
    id: 'espresso',
    name: 'Classic Espresso',
    description: 'Rich, bold single-origin shot with a golden crema.',
    basePrice: 3.25,
    category: 'hot',
    popular: true,
    image: 'https://images.unsplash.com/photo-1510707573826-6a52a4d2a804?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: false,
    hasExtras: true,
  },
  {
    id: 'latte',
    name: 'Caramel Latte',
    description: 'Silky steamed milk layered over espresso with caramel notes.',
    basePrice: 4.95,
    category: 'hot',
    popular: true,
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: true,
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and velvety foam.',
    basePrice: 4.75,
    category: 'hot',
    image: 'https://images.unsplash.com/photo-1572442388796-11668b64a0d9?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: true,
  },
  {
    id: 'americano',
    name: 'Americano',
    description: 'Espresso diluted with hot water for a smooth, clean cup.',
    basePrice: 3.75,
    category: 'hot',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: false,
    hasExtras: true,
  },
  {
    id: 'mocha',
    name: 'Dark Chocolate Mocha',
    description: 'Espresso blended with dark chocolate and steamed milk.',
    basePrice: 5.45,
    category: 'hot',
    popular: true,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: true,
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    description: 'Microfoam milk over a double ristretto — bold and creamy.',
    basePrice: 4.85,
    category: 'hot',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c598?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: true,
  },
  {
    id: 'iced-latte',
    name: 'Iced Vanilla Latte',
    description: 'Chilled espresso and milk over ice with a hint of vanilla.',
    basePrice: 5.25,
    category: 'cold',
    popular: true,
    image: 'https://images.unsplash.com/photo-1517701603779-8fc3279661a5?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: true,
  },
  {
    id: 'cold-brew',
    name: 'Nitro Cold Brew',
    description: 'Slow-steeped 18-hour cold brew infused with nitrogen.',
    basePrice: 5.75,
    category: 'cold',
    popular: true,
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: false,
    hasExtras: true,
  },
  {
    id: 'frappuccino',
    name: 'Mocha Frappé',
    description: 'Blended ice, espresso, and chocolate — indulgent and frosty.',
    basePrice: 6.25,
    category: 'cold',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: true,
  },
  {
    id: 'iced-mocha',
    name: 'Iced Mocha',
    description: 'Espresso, chocolate, and cold milk over ice.',
    basePrice: 5.45,
    category: 'cold',
    image: 'https://images.unsplash.com/photo-1572490122747-3964b3326a48?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: true,
  },
  {
    id: 'chai',
    name: 'Spiced Chai Latte',
    description: 'Black tea with cinnamon, cardamom, and steamed milk.',
    basePrice: 4.95,
    category: 'tea',
    popular: true,
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: false,
  },
  {
    id: 'matcha',
    name: 'Ceremonial Matcha',
    description: 'Stone-ground Japanese matcha whisked to perfection.',
    basePrice: 5.5,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c046caae?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: false,
  },
  {
    id: 'earl-grey',
    name: 'Earl Grey',
    description: 'Classic bergamot-infused black tea, hot or iced.',
    basePrice: 3.5,
    category: 'tea',
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&h=400&fit=crop',
    hasSize: true,
    hasMilk: true,
    hasExtras: false,
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    description: 'Flaky, golden layers baked fresh every morning.',
    basePrice: 3.95,
    category: 'pastry',
    popular: true,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop',
    hasSize: false,
    hasMilk: false,
    hasExtras: false,
  },
  {
    id: 'muffin',
    name: 'Blueberry Muffin',
    description: 'Bursting with wild blueberries and a sugar-crystal top.',
    basePrice: 3.75,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1607958996338-0106d7370c05?w=400&h=400&fit=crop',
    hasSize: false,
    hasMilk: false,
    hasExtras: false,
  },
  {
    id: 'cinnamon-roll',
    name: 'Cinnamon Roll',
    description: 'Warm, gooey center with cream cheese frosting.',
    basePrice: 4.5,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&h=400&fit=crop',
    hasSize: false,
    hasMilk: false,
    hasExtras: false,
  },
  {
    id: 'banana-bread',
    name: 'Banana Bread Slice',
    description: 'Moist loaf with walnuts — a house favorite.',
    basePrice: 3.5,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8a58096?w=400&h=400&fit=crop',
    hasSize: false,
    hasMilk: false,
    hasExtras: false,
  },
  {
    id: 'avocado-toast',
    name: 'Avocado Toast',
    description: 'Sourdough, smashed avocado, chili flakes, and microgreens.',
    basePrice: 8.95,
    category: 'food',
    popular: true,
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=400&fit=crop',
    hasSize: false,
    hasMilk: false,
    hasExtras: false,
  },
  {
    id: 'granola-bowl',
    name: 'Granola & Yogurt Bowl',
    description: 'Greek yogurt, house granola, honey, and seasonal berries.',
    basePrice: 7.5,
    category: 'food',
    image: 'https://images.unsplash.com/photo-1488477181941-7818ab536800?w=400&h=400&fit=crop',
    hasSize: false,
    hasMilk: false,
    hasExtras: false,
  },
]

export function calculateItemPrice(item, options = {}) {
  let total = item.basePrice

  if (item.hasSize && options.size) {
    const size = SIZES.find((s) => s.id === options.size)
    if (size) total += size.priceDelta
  }

  if (item.hasMilk && options.milk) {
    const milk = MILK_OPTIONS.find((m) => m.id === options.milk)
    if (milk) total += milk.priceDelta
  }

  if (item.hasExtras && options.extras?.length) {
    options.extras.forEach((extraId) => {
      const extra = EXTRAS.find((e) => e.id === extraId)
      if (extra) total += extra.priceDelta
    })
  }

  return total
}

export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`
}
