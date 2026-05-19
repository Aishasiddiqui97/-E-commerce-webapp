'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiArrowRight } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import toast from 'react-hot-toast';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) { toast.error('Enter a valid email'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    toast.success('🎉 You\'re subscribed! Welcome to NexaShop.');
    setEmail('');
  };

  return (
    <section className="section">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-10 md:p-16 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.1) 50%, rgba(244,63,94,0.1) 100%)', border: '1px solid rgba(139,92,246,0.2)' }}
        >
          {/* Glow balls */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-cyan-600/15 rounded-full blur-3xl translate-y-1/2" />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }} whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="w-14 h-14 gradient-purple rounded-2xl flex items-center justify-center mx-auto mb-6"
            >
              <HiSparkles className="text-white text-2xl" />
            </motion.div>

            <h2 className="text-3xl md:text-5xl font-black font-['Outfit'] mb-4">
              Get Exclusive <span className="text-gradient">Deals</span>
            </h2>
            <p className="text-zinc-400 mb-8 max-w-md mx-auto">
              Subscribe to our newsletter and get 15% off your first order, plus early access to sales.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="input-field pl-11 py-4"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary py-4 px-6 shrink-0"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Subscribe <FiArrowRight /></>
                )}
              </button>
            </form>

            <p className="text-xs text-zinc-500 mt-4">No spam, unsubscribe anytime. 🔒 Your data is safe.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
