export const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

export const truncate = (str: string, n: number) =>
  str.length > n ? str.slice(0, n - 1) + '…' : str;

export const getDiscount = (original: number, current: number) =>
  Math.round(((original - current) / original) * 100);

export const generateOrderId = () =>
  '#' + Math.random().toString(36).substr(2, 9).toUpperCase();

export const cn = (...classes: (string | boolean | undefined)[]) =>
  classes.filter(Boolean).join(' ');

export const statusColor: Record<string, string> = {
  Pending: 'text-yellow-400 bg-yellow-400/10',
  Processing: 'text-blue-400 bg-blue-400/10',
  Shipped: 'text-purple-400 bg-purple-400/10',
  Delivered: 'text-green-400 bg-green-400/10',
  Cancelled: 'text-red-400 bg-red-400/10',
};

export const DEMO_PRODUCTS = [
  {
    id: 1, title: "Premium Wireless Headphones", price: 89.99, originalPrice: 149.99,
    description: "Immersive sound quality with active noise cancellation and 30-hour battery life.",
    category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80",
    rating: { rate: 4.8, count: 320 }, stock: 15, badge: "Best Seller"
  },
  {
    id: 2, title: "Slim Fit Designer Jacket", price: 65.99, originalPrice: 120.00,
    description: "Premium quality slim fit jacket perfect for every occasion.",
    category: "men's clothing", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=80",
    rating: { rate: 4.5, count: 210 }, stock: 8, badge: "Sale"
  },
  {
    id: 3, title: "Gold Plated Necklace Set", price: 39.99, originalPrice: 59.99,
    description: "Elegant gold plated necklace with matching earrings.",
    category: "jewelery", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&auto=format&fit=crop&q=80",
    rating: { rate: 4.6, count: 180 }, stock: 25, badge: "New"
  },
  {
    id: 4, title: "Smart Fitness Watch", price: 199.99, originalPrice: 299.99,
    description: "Track your health metrics with GPS, heart rate, and sleep monitoring.",
    category: "electronics", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&auto=format&fit=crop&q=80",
    rating: { rate: 4.9, count: 540 }, stock: 6, badge: "Hot"
  },
  {
    id: 5, title: "Floral Summer Dress", price: 44.99, originalPrice: 75.00,
    description: "Light and breezy floral dress perfect for warm weather.",
    category: "women's clothing", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=80",
    rating: { rate: 4.3, count: 95 }, stock: 12
  },
  {
    id: 6, title: "Leather Bifold Wallet", price: 29.99, originalPrice: 49.99,
    description: "Genuine leather wallet with RFID blocking technology.",
    category: "men's clothing", image: "https://images.unsplash.com/photo-1627124765135-56c6781c6c04?w=500&auto=format&fit=crop&q=80",
    rating: { rate: 4.4, count: 160 }, stock: 30
  },
  {
    id: 7, title: "Diamond Stud Earrings", price: 89.00, originalPrice: 129.99,
    description: "Classic round brilliant cut diamond stud earrings in sterling silver.",
    category: "jewelery", image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=500&auto=format&fit=crop&q=80",
    rating: { rate: 4.7, count: 270 }, stock: 10, badge: "Luxury"
  },
  {
    id: 8, title: "4K Webcam Pro", price: 79.99, originalPrice: 119.99,
    description: "Ultra HD 4K webcam with built-in microphone for professional streaming.",
    category: "electronics", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=80",
    rating: { rate: 4.6, count: 430 }, stock: 20, badge: "Sale"
  },
];

export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: '💻', count: 6 },
  { id: "men's clothing", name: "Men's Fashion", icon: '👔', count: 4 },
  { id: "women's clothing", name: "Women's Fashion", icon: '👗', count: 6 },
  { id: 'jewelery', name: 'Jewelry', icon: '💎', count: 4 },
];
