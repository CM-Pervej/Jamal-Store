export type Division = 'mudi' | 'poultry' | 'lifestyle' | 'electronics' | 'furniture' | 'beauty' | 'sports' | 'baby' | 'books' | 'garden'

export interface DivisionItem {
    id: Division
    label: string
    icon: string
    description: string
}

export interface Product {
    id: number
    division: Division
    name: string
    category: string
    price: number
    unit: string
    oldPrice: number | null
    image: string
    badge: string
    description: string
    availability: string
}

export const divisions: DivisionItem[] = [
  { id: 'mudi', label: 'Mudi Dokan', icon: '🛒', description: 'Groceries and everyday essentials for your home.' },
  { id: 'poultry', label: 'Poultry & Chicken', icon: '🐔', description: 'Fresh poultry, chicken and farm products.' },
  { id: 'lifestyle', label: 'Fashion & Clothing', icon: '👕', description: 'Fashion, footwear and everyday lifestyle products.' },
  { id: 'electronics', label: 'Electronics & Gadgets', icon: '📱', description: 'Technology and gadgets for modern living.' },
  { id: 'furniture', label: 'Furniture & Home', icon: '🛋️', description: 'Make your home comfortable and beautiful.' },
  { id: 'beauty', label: 'Beauty & Personal Care', icon: '✨', description: 'Personal care and beauty essentials.' },
  { id: 'sports', label: 'Sports & Fitness', icon: '⚽', description: 'Everything for an active lifestyle.' },
  { id: 'baby', label: 'Baby & Kids', icon: '🧸', description: 'Products for babies and children.' },
  { id: 'books', label: 'Books & Stationery', icon: '📚', description: 'Books, learning and creative supplies.' },
  { id: 'garden', label: 'Agriculture & Garden', icon: '🌱', description: 'Agriculture, farming and gardening essentials.' },
]

export const products: Product[] = [
  {
    id: 1, division: 'mudi', name: 'Premium Miniket Rice', category: 'Rice & Grains', price: 75, unit: 'kg', oldPrice: 85, 
    image: '/images/Hero.png',  badge: 'Popular', description: 'Quality Miniket rice for your everyday family meals.', availability: 'Available',
  },
  {
    id: 2, division: 'mudi', name: 'Fresh Masoor Dal', category: 'Pulses', price: 120, unit: 'kg', oldPrice: null,
    image: '/images/Hero.png', badge: '', description: 'Fresh masoor dal for your family.', availability: 'Available',
  },
  {
    id: 3, division: 'mudi', name: 'Mustard Cooking Oil', category: 'Cooking Oil', price: 180, unit: 'litre', oldPrice: 195,
    image: '/images/Hero.png', badge: 'Save 8%', description: 'Quality mustard cooking oil.', availability: 'Available',
  },
  {
    id: 4, division: 'mudi', name: 'Fresh Aromatic Spices', category: 'Spices', price: 45, unit: 'pack', oldPrice: null,
    image: '/images/Hero.png', badge: '', description: 'Aromatic spices for everyday cooking.', availability: 'Available',
  },
  {
    id: 5, division: 'poultry', name: 'Fresh Broiler Chicken', category: 'Chicken', price: 220, unit: 'kg', oldPrice: null,
    image: '/images/Hero.png', badge: 'Popular', description: 'Fresh broiler chicken.', availability: 'Available',
  },
  {
    id: 6, division: 'poultry', name: 'Farm Fresh Eggs', category: 'Eggs', price: 150, unit: 'dozen', oldPrice: 160,
    image: '/images/Hero.png', badge: 'Save 6%', description: 'Fresh farm eggs.', availability: 'Available',
  },
  {
    id: 7, division: 'poultry', name: 'Deshi Chicken', category: 'Chicken', price: 550, unit: 'kg', oldPrice: null,
    image: '/images/Hero.png', badge: '', description: 'Fresh deshi chicken.', availability: 'Available',
  },
  {
    id: 8, division: 'poultry', name: 'Chicken Meat', category: 'Poultry Products', price: 280, unit: 'kg', oldPrice: null,
    image: '/images/Hero.png', badge: '', description: 'Fresh chicken meat.', availability: 'Available',
  },
  {
    id: 9, division: 'lifestyle', name: 'Casual Cotton Shirt', category: 'Fashion', price: 650, unit: 'piece', oldPrice: 800,
    image: '/images/Hero.png', badge: 'Sale', description: 'Comfortable casual cotton shirt.', availability: 'Available',
  },
  {
    id: 10, division: 'lifestyle', name: 'Everyday Sneakers', category: 'Shoes', price: 1200, unit: 'pair', oldPrice: null,
    image: '/images/Hero.png', badge: 'Popular', description: 'Comfortable everyday sneakers.', availability: 'Available',
  },
  {
    id: 11, division: 'lifestyle', name: 'Wireless Earbuds', category: 'Electronics', price: 950, unit: 'piece', oldPrice: 1200,
    image: '/images/Hero.png', badge: 'Save 20%', description: 'Wireless earbuds for everyday use.', availability: 'Available',
  },
  { id: 12, division: 'lifestyle', name: 'Smart Watch', category: 'Electronics', price: 1450, unit: 'piece', oldPrice: null,
    image: '/images/Hero.png', badge: '', description: 'Smart watch with modern features.', availability: 'Available',
  },
]

export const getDivisionProducts = (divisionId: Division) => products.filter(product => product.division === divisionId)