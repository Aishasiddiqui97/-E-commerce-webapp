'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiMail, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) { toast.error('Enter a valid email'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
    toast.success('Reset link sent!');
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-16">
      <div className="absolute inset-0">
        <div className="gradient-hero absolute inset-0" />
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-rose-600/10 rounded-full blur-3xl" />
      </div>
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="relative z-10 w-full max-w-md mx-4">
        <div className="glass-strong rounded-3xl p-8 border border-white/10">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-purple flex items-center justify-center">
                <HiSparkles className="text-white text-lg" />
              </div>
              <span className="text-2xl font-black font-['Outfit'] text-gradient">NexaShop</span>
            </Link>
            {!sent ? (
              <>
                <h1 className="text-2xl font-black text-white">Reset password</h1>
                <p className="text-zinc-400 text-sm mt-1">We'll send you a reset link</p>
              </>
            ) : (
              <>
                <div className="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3 border border-green-500/30">
                  <FiCheck className="text-green-400 text-2xl" />
                </div>
                <h1 className="text-2xl font-black text-white">Email sent!</h1>
                <p className="text-zinc-400 text-sm mt-1">Check your inbox for the reset link</p>
              </>
            )}
          </div>

          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-zinc-400 mb-1.5 block">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input-field pl-9" placeholder="john@email.com" required />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Send Reset Link'}
              </button>
            </form>
          ) : (
            <button onClick={() => setSent(false)} className="btn-secondary w-full justify-center py-3">
              Try another email
            </button>
          )}

          <div className="mt-6 text-center">
            <Link href="/auth/login" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-purple-400 transition-colors">
              <FiArrowLeft className="text-sm" /> Back to sign in
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
