'use client';
import Link from 'next/link';
import { HiSparkles } from 'react-icons/hi2';
import { FiGithub, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { motion } from 'framer-motion';

const footerLinks = {
  Shop: [
    { label: 'All Products', href: '/products' },
    { label: 'Electronics', href: '/products?category=electronics' },
    { label: "Men's Fashion", href: "/products?category=men's clothing" },
    { label: "Women's Fashion", href: "/products?category=women's clothing" },
    { label: 'Jewelry', href: '/products?category=jewelery' },
  ],
  Account: [
    { label: 'My Profile', href: '/dashboard' },
    { label: 'Orders', href: '/orders' },
    { label: 'Wishlist', href: '/dashboard?tab=wishlist' },
    { label: 'Settings', href: '/dashboard?tab=settings' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Shipping Info', href: '#' },
    { label: 'Returns', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-zinc-950">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-purple flex items-center justify-center">
                <HiSparkles className="text-white" />
              </div>
              <span className="text-2xl font-bold font-['Outfit'] text-gradient">NexaShop</span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6 max-w-xs">
              Your premium destination for electronics, fashion, and lifestyle products. Quality meets style.
            </p>
            <div className="flex flex-col gap-3 text-sm text-zinc-400">
              <div className="flex items-center gap-2"><FiMapPin className="text-purple-400 shrink-0" /> 123 Commerce Street, Tech City</div>
              <div className="flex items-center gap-2"><FiPhone className="text-cyan-400 shrink-0" /> +1 (555) 000-0000</div>
              <div className="flex items-center gap-2"><FiMail className="text-rose-400 shrink-0" /> support@nexashop.com</div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              {[FiGithub, FiTwitter, FiInstagram, FiLinkedin].map((Icon, i) => (
                <motion.a
                  key={i} href="#" whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                >
                  <Icon className="text-sm" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-zinc-400 hover:text-purple-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">© {new Date().getFullYear()} NexaShop. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {['Visa', 'Mastercard', 'PayPal', 'Stripe'].map(p => (
              <span key={p} className="px-3 py-1 glass rounded-md text-xs text-zinc-400 font-medium">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
