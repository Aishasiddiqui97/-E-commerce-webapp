'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { loginSuccess } from '@/store/authSlice';
import toast from 'react-hot-toast';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirm: z.string(),
}).refine(d => d.password === d.confirm, { message: "Passwords don't match", path: ['confirm'] });

type FormData = z.infer<typeof schema>;

export default function SignupPage() {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    dispatch(loginSuccess({
      user: { id: Date.now(), name: data.name, email: data.email, role: 'user' },
      token: 'new-token-' + Date.now(),
    }));
    toast.success('Account created! Welcome to NexaShop 🎉');
    router.push('/dashboard');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-16">
      <div className="absolute inset-0">
        <div className="gradient-hero absolute inset-0" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-cyan-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-60 h-60 bg-purple-600/10 rounded-full blur-3xl" />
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
            <h1 className="text-2xl font-black text-white">Create account</h1>
            <p className="text-zinc-400 text-sm mt-1">Start shopping today</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-xs text-zinc-400 mb-1.5 block">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
                <input {...register('name')} className="input-field pl-9" placeholder="John Doe" />
              </div>
              {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-xs text-zinc-400 mb-1.5 block">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
                <input {...register('email')} type="email" className="input-field pl-9" placeholder="john@email.com" />
              </div>
              {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-xs text-zinc-400 mb-1.5 block">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
                <input {...register('password')} type={showPass ? 'text' : 'password'} className="input-field pl-9 pr-10" placeholder="Min 8 characters" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white">
                  {showPass ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-rose-400 mt-1">{errors.password.message}</p>}
            </div>
            <div>
              <label className="text-xs text-zinc-400 mb-1.5 block">Confirm Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
                <input {...register('confirm')} type={showPass ? 'text' : 'password'} className="input-field pl-9" placeholder="Repeat password" />
              </div>
              {errors.confirm && <p className="text-xs text-rose-400 mt-1">{errors.confirm.message}</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 mt-2">
              {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-zinc-400 mt-6">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-purple-400 hover:text-purple-300 font-medium">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
