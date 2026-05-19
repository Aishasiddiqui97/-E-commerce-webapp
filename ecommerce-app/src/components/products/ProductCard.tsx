'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { FiShoppingCart, FiHeart, FiEye, FiStar } from 'react-icons/fi';
import { addToCart } from '@/store/cartSlice';
import { Product } from '@/types';
import { formatPrice, getDiscount } from '@/lib/utils';
import toast from 'react-hot-toast';

const badgeColors: Record<string, string> = {
  'Best Seller': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'Sale': 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  'New': 'bg-green-500/20 text-green-400 border-green-500/30',
  'Hot': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  'Luxury': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const dispatch = useDispatch();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addToCart(product));
    toast.success(`${product.title.slice(0, 20)}... added to cart!`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const discount = product.originalPrice ? getDiscount(product.originalPrice, product.price) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="card group relative overflow-hidden flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-zinc-800 overflow-hidden shrink-0">
        <Link href={`/products/${product.id}`} className="block w-full h-full">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-600 text-5xl">📦</div>
          )}
        </Link>

        {/* Badges - positioned relative to image container, outside Link */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.badge && (
            <span className={`badge border ${badgeColors[product.badge] || 'bg-zinc-500/20 text-zinc-400'}`}>
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="badge bg-rose-500 text-white text-[10px]">-{discount}%</span>
          )}
          {product.stock < 10 && product.stock > 0 && (
            <span className="badge bg-orange-500/20 text-orange-400 border border-orange-500/30">Low Stock</span>
          )}
        </div>

        {/* Actions overlay - positioned absolute relative to image container, outside Link */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 z-10">
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={handleWishlist}
            className={`w-8 h-8 rounded-lg glass flex items-center justify-center transition-all ${isWishlisted ? 'text-rose-400 bg-rose-500/20' : 'text-zinc-400 hover:text-rose-400'}`}
          >
            <FiHeart className={`text-sm ${isWishlisted ? 'fill-current' : ''}`} />
          </motion.button>
          <Link href={`/products/${product.id}`}>
            <motion.div
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              className="w-8 h-8 rounded-lg glass flex items-center justify-center text-zinc-400 hover:text-cyan-400 transition-all"
            >
              <FiEye className="text-sm" />
            </motion.div>
          </Link>
        </div>

        {/* Add to cart overlay - positioned absolute relative to image container, outside Link */}
        <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-10">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full btn-primary justify-center text-xs py-2.5 ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <FiShoppingCart className="text-sm" />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Info Container */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <Link href={`/products/${product.id}`} className="block group/title">
          <p className="text-xs text-zinc-500 mb-1 capitalize">{product.category}</p>
          <h3 className="text-sm font-medium text-white line-clamp-2 mb-2 group-hover/title:text-purple-300 transition-colors leading-snug">
            {product.title}
          </h3>
        </Link>

        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar
                  key={i}
                  className={`text-xs ${i < Math.round(product.rating.rate) ? 'text-amber-400 fill-amber-400' : 'text-zinc-700'}`}
                  style={{ fill: i < Math.round(product.rating.rate) ? 'currentColor' : 'none' }}
                />
              ))}
            </div>
            <span className="text-xs text-zinc-500">({product.rating.count})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-zinc-500 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
