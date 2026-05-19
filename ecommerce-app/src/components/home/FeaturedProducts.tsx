'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '@/components/products/ProductCard';
import ProductSkeleton from '@/components/products/ProductSkeleton';
import { Product } from '@/types';
import { productApi } from '@/lib/axios';
import { DEMO_PRODUCTS } from '@/lib/utils';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

interface Props {
  title: string;
  subtitle: string;
  tag: string;
  filter?: (p: Product) => boolean;
}

export default function FeaturedProducts({ title, subtitle, tag, filter }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await productApi.getAll();
        const data: Product[] = res.data.map((p: Product) => ({
          ...p,
          originalPrice: p.price * 1.3,
          stock: Math.floor(Math.random() * 20) + 1,
          badge: Math.random() > 0.6 ? ['Best Seller', 'New', 'Hot', 'Sale'][Math.floor(Math.random() * 4)] : undefined,
        }));
        const filtered = filter ? data.filter(filter) : data;
        setProducts(filtered.slice(0, 4));
      } catch {
        setProducts(DEMO_PRODUCTS.slice(0, 4) as Product[]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="section">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs text-purple-400 font-semibold tracking-widest uppercase mb-2 block">{tag}</span>
            <h2 className="text-3xl md:text-4xl font-black font-['Outfit']">
              {title} <span className="text-gradient">{subtitle}</span>
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Link href="/products" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-purple-400 transition-colors">
              View All <FiArrowRight />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {loading
            ? Array(4).fill(0).map((_, i) => <ProductSkeleton key={i} />)
            : products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
          }
        </div>
      </div>
    </section>
  );
}
