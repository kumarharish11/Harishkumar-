import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Midnight Jasmine',
    brand: 'Lumière',
    price: 120,
    description: 'A captivating blend of night-blooming jasmine and warm amber wood. Perfect for evening wear, this scent evokes mystery and elegance.',
    image: 'https://picsum.photos/id/1011/800/800',
    category: 'Floral',
    gender: 'Female',
    rating: 4.8,
    reviews: 124,
    notes: ['Jasmine', 'Amber', 'Sandalwood', 'Bergamot']
  },
  {
    id: '2',
    name: 'Oud Noir',
    brand: 'Noir Atelier',
    price: 185,
    originalPrice: 220,
    description: 'An intense and rich agarwood fragrance with hints of leather and spices. A bold statement for the modern connoisseur.',
    image: 'https://picsum.photos/id/1025/800/800',
    category: 'Woody',
    gender: 'Unisex',
    rating: 4.9,
    reviews: 85,
    notes: ['Oud', 'Leather', 'Black Pepper', 'Vetiver']
  },
  {
    id: '3',
    name: 'Citrus Breeze',
    brand: 'Azure',
    price: 95,
    description: 'Fresh Mediterranean citrus fruits blended with sea salt and white musk. Light, airy, and invigorating.',
    image: 'https://picsum.photos/id/1050/800/800',
    category: 'Citrus',
    gender: 'Unisex',
    rating: 4.5,
    reviews: 210,
    notes: ['Lemon', 'Sea Salt', 'White Musk', 'Basil']
  },
  {
    id: '4',
    name: 'Velvet Rose',
    brand: 'Lumière',
    price: 140,
    description: 'A romantic bouquet of damask roses with a touch of sweet vanilla and patchouli.',
    image: 'https://picsum.photos/id/106/800/800',
    category: 'Floral',
    gender: 'Female',
    rating: 4.7,
    reviews: 156,
    notes: ['Rose', 'Vanilla', 'Patchouli', 'Iris']
  },
  {
    id: '5',
    name: 'Cedar & Smoke',
    brand: 'Wilderness',
    price: 110,
    description: 'Raw cedarwood wrapped in tobacco leaf and smoky incense. A grounding scent for the adventurous spirit.',
    image: 'https://picsum.photos/id/119/800/800',
    category: 'Woody',
    gender: 'Male',
    rating: 4.6,
    reviews: 98,
    notes: ['Cedar', 'Tobacco', 'Incense', 'Pine']
  },
  {
    id: '6',
    name: 'Spiced Vanilla',
    brand: 'Gourmandise',
    price: 105,
    description: 'Warm Madagascar vanilla bean with cinnamon bark and nutmeg. Comforting and sweet.',
    image: 'https://picsum.photos/id/312/800/800',
    category: 'Oriental',
    gender: 'Unisex',
    rating: 4.4,
    reviews: 300,
    notes: ['Vanilla', 'Cinnamon', 'Nutmeg', 'Cream']
  },
  {
    id: '7',
    name: 'Oceanic Drift',
    brand: 'Azure',
    price: 89,
    description: 'Cool aquatic notes meeting sun-bleached driftwood. The scent of an endless summer.',
    image: 'https://picsum.photos/id/324/800/800',
    category: 'Fresh',
    gender: 'Male',
    rating: 4.3,
    reviews: 112,
    notes: ['Sea Water', 'Driftwood', 'Mint', 'Lavender']
  },
  {
    id: '8',
    name: 'Golden Amber',
    brand: 'Noir Atelier',
    price: 160,
    description: 'Rich, resinous amber with a heart of labdanum and tonka bean. Luxurious and long-lasting.',
    image: 'https://picsum.photos/id/366/800/800',
    category: 'Oriental',
    gender: 'Unisex',
    rating: 4.8,
    reviews: 67,
    notes: ['Amber', 'Labdanum', 'Tonka Bean', 'Benzoin']
  }
];

export const SALES_DATA = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 2000 },
  { name: 'Apr', sales: 2780 },
  { name: 'May', sales: 1890 },
  { name: 'Jun', sales: 2390 },
  { name: 'Jul', sales: 3490 },
];
