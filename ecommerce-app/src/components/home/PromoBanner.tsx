'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight, FiZap, FiTruck, FiShield } from 'react-icons/fi';

const banners = [
  {
    tag: 'Limited Time',
    title: 'Up to 50% Off',
    subtitle: 'Electronics Sale',
    desc: 'Shop the biggest deals on headphones, watches, cameras and more.',
    cta: 'Shop Electronics',
    href: '/products?category=electronics',
    gradient: 'from-purple-900/80 via-purple-800/40 to-transparent',
    accent: 'purple',
    icon: FiZap,
    image: 'https://fakestoreapi.com/img/81fAn1nGBRL._AC_SL1500_.jpg',
  },
  {
    tag: 'New Arrivals',
    title: 'Fresh Styles',
    subtitle: 'Fashion Collection',
    desc: "Discover the latest trends in men's and women's fashion.",
    cta: 'Shop Fashion',
    href: "/products?category=men's clothing",
    gradient: 'from-rose-900/80 via-rose-800/40 to-transparent',
    accent: 'rose',
    icon: FiShield,
    image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg',
  },
];

export default function PromoBanner() {
  return (
    <section className="section">
      <div className="container mx-auto px-6">
        {/* Main banners */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {banners.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="relative overflow-hidden rounded-2xl h-56 group cursor-pointer border border-white/8"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${b.gradient} z-10`} />
              <img
                src={b.image} alt={b.subtitle}
                className="absolute right-4 bottom-0 h-48 object-contain opacity-30 group-hover:opacity-50 transition-opacity duration-500 group-hover:scale-105"
              />
              <div className="relative z-20 p-8 h-full flex flex-col justify-center">
                <span className={`text-xs font-semibold tracking-widest uppercase mb-2 ${b.accent === 'purple' ? 'text-purple-400' : 'text-rose-400'}`}>
                  {b.tag}
                </span>
                <h3 className="text-3xl font-black font-['Outfit'] text-white mb-1">{b.title}</h3>
                <p className={`text-lg font-semibold mb-2 ${b.accent === 'purple' ? 'text-purple-300' : 'text-rose-300'}`}>{b.subtitle}</p>
                <p className="text-sm text-zinc-400 mb-5 max-w-xs">{b.desc}</p>
                <Link href={b.href}
                  className={`inline-flex items-center gap-2 text-sm font-semibold transition-all ${
                    b.accent === 'purple' ? 'text-purple-400 hover:text-purple-300' : 'text-rose-400 hover:text-rose-300'
                  }`}
                >
                  {b.cta} <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: FiTruck, title: 'Free Shipping', desc: 'On orders over $50', color: 'text-green-400 bg-green-400/10' },
            { icon: FiShield, title: 'Secure Payment', desc: '100% secured checkout', color: 'text-blue-400 bg-blue-400/10' },
            { icon: FiZap, title: 'Flash Deals', desc: 'New offers every day', color: 'text-amber-400 bg-amber-400/10' },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-white/15 transition-all"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${f.color}`}>
                <f.icon className="text-lg" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">{f.title}</h4>
                <p className="text-xs text-zinc-400">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
