'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/utils';

const gradients = [
  'from-purple-600/20 to-purple-900/5 border-purple-500/20 hover:border-purple-500/40',
  'from-cyan-600/20 to-cyan-900/5 border-cyan-500/20 hover:border-cyan-500/40',
  'from-rose-600/20 to-rose-900/5 border-rose-500/20 hover:border-rose-500/40',
  'from-amber-600/20 to-amber-900/5 border-amber-500/20 hover:border-amber-500/40',
];

export default function Categories() {
  return (
    <section className="section">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center mb-12"
        >
          <span className="text-xs text-purple-400 font-semibold tracking-widest uppercase mb-3 block">Collections</span>
          <h2 className="text-3xl md:text-4xl font-black font-['Outfit'] mb-4">
            Shop by <span className="text-gradient">Category</span>
          </h2>
          <p className="text-zinc-400 max-w-md mx-auto">Explore our curated collections of premium products</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <Link href={`/products?category=${cat.id}`}
                className={`block card p-6 text-center bg-gradient-to-br ${gradients[i]} transition-all duration-300 group`}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                <h3 className="font-semibold text-white mb-1">{cat.name}</h3>
                <p className="text-sm text-zinc-400">{cat.count} Products</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
