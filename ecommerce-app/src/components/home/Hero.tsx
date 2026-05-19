'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight, FiShoppingBag, FiZap } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/cartSlice';
import { DEMO_PRODUCTS } from '@/lib/utils';
import toast from 'react-hot-toast';

const floatingProducts = [
  { image: DEMO_PRODUCTS[0].image, name: 'Headphones', price: '$89.99', top: '15%', right: '8%' },
  { image: DEMO_PRODUCTS[3].image, name: 'Smart Watch', price: '$199.99', bottom: '20%', right: '4%' },
  { image: DEMO_PRODUCTS[2].image, name: 'Necklace Set', price: '$39.99', top: '30%', left: '2%' },
];

export default function Hero() {
  const dispatch = useDispatch();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="gradient-hero absolute inset-0" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-rose-600/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
            >
              <HiSparkles className="text-purple-400 text-sm" />
              <span className="text-sm text-zinc-300">Premium Shopping Experience</span>
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black font-['Outfit'] leading-tight mb-6"
            >
              Discover
              <span className="block text-gradient">Premium</span>
              Products
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-zinc-400 text-lg leading-relaxed mb-8 max-w-md"
            >
              Shop the latest electronics, fashion, and lifestyle products. Free shipping on orders over $50.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/products" className="btn-primary glow-anim py-4 px-8 text-base">
                <FiShoppingBag className="text-lg" /> Shop Now
                <FiArrowRight className="ml-1" />
              </Link>
              <Link href="/products?badge=Best Seller" className="btn-secondary py-4 px-8 text-base">
                <FiZap className="text-amber-400" /> Best Sellers
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="flex gap-8 mt-10"
            >
              {[
                { value: '10K+', label: 'Products' },
                { value: '50K+', label: 'Customers' },
                { value: '4.9★', label: 'Rating' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-xs text-zinc-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Visual */}
          <div className="relative hidden lg:block h-[550px]">
            {/* Central glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)' }} />
            </div>

            {/* Center card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 float-anim"
            >
              <div className="glass-strong rounded-3xl p-6 w-64 border border-purple-500/20 shadow-2xl">
                <div className="bg-white rounded-2xl w-full aspect-square flex items-center justify-center p-4 mb-4">
                  <img src={DEMO_PRODUCTS[3].image} alt="" className="w-full h-full object-contain" />
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">Smart Fitness Watch</h3>
                <div className="flex items-center justify-between">
                  <span className="text-purple-400 font-bold">$199.99</span>
                  <button
                    onClick={() => { dispatch(addToCart(DEMO_PRODUCTS[3])); toast.success('Added to cart!'); }}
                    className="w-8 h-8 gradient-purple rounded-lg flex items-center justify-center"
                  >
                    <FiShoppingBag className="text-white text-xs" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Floating product chips */}
            {floatingProducts.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.15, type: 'spring' }}
                className="absolute glass rounded-2xl p-3 flex items-center gap-3 border border-white/10"
                style={{ top: p.top, right: p.right, bottom: p.bottom, left: p.left, animationDelay: `${i * 0.7}s` }}
              >
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center p-1.5 shrink-0">
                  <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="text-xs font-medium text-white">{p.name}</div>
                  <div className="text-xs text-purple-400 font-semibold">{p.price}</div>
                </div>
              </motion.div>
            ))}

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              className="absolute bottom-12 left-8 glass rounded-xl px-4 py-2.5 border border-green-500/20"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs text-green-400 font-semibold">Free Shipping on $50+</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-zinc-500">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-purple-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
