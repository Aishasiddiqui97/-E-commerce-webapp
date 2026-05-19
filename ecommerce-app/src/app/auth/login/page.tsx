'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { loginSuccess } from '@/store/authSlice';
import { authApi } from '@/lib/axios';
import toast from 'react-hot-toast';

const schema = z.object({
  username: z.string().min(3, 'Username required'),
  password: z.string().min(4, 'Password required'),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await authApi.login(data.username, data.password);
      dispatch(loginSuccess({
        user: { id: 1, name: data.username === 'admin' ? 'Admin User' : 'Demo User', email: `${data.username}@nexashop.com`, role: data.username === 'admin' ? 'admin' : 'user' },
        token: 'demo-token-' + Date.now(),
      }));
      toast.success(`Welcome back, ${data.username}!`);
      router.push('/dashboard');
    } catch {
      // Demo fallback — always allow login
      dispatch(loginSuccess({
        user: { id: 1, name: data.username === 'admin' ? 'Admin User' : 'Demo User', email: `${data.username}@nexashop.com`, role: data.username === 'admin' ? 'admin' : 'user' },
        token: 'demo-token-' + Date.now(),
      }));
      toast.success(`Welcome back, ${data.username}!`);
      router.push('/dashboard');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-16">
      <div className="absolute inset-0">
        <div className="gradient-hero absolute inset-0" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-60 h-60 bg-cyan-600/10 rounded-full blur-3xl" />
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
            <h1 className="text-2xl font-black text-white">Welcome back</h1>
            <p className="text-zinc-400 text-sm mt-1">Sign in to your account</p>
          </div>

          {/* Demo hint */}
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-3 mb-6 text-xs text-purple-300">
            <strong>Demo:</strong> Username: <code>johnd</code> / Password: <code>m38rmF$</code> &nbsp;|&nbsp; Admin: <code>admin</code>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-xs text-zinc-400 mb-1.5 block">Username</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
                <input {...register('username')} className="input-field pl-9" placeholder="johnd" />
              </div>
              {errors.username && <p className="text-xs text-rose-400 mt-1">{errors.username.message}</p>}
            </div>
            <div>
              <label className="text-xs text-zinc-400 mb-1.5 block">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
                <input {...register('password')} type={showPass ? 'text' : 'password'} className="input-field pl-9 pr-10" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white">
                  {showPass ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-rose-400 mt-1">{errors.password.message}</p>}
            </div>
            <div className="flex justify-end">
              <Link href="/auth/forgot-password" className="text-xs text-purple-400 hover:text-purple-300">Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
              {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-zinc-400 mt-6">
            Don't have an account?{' '}
            <Link href="/auth/signup" className="text-purple-400 hover:text-purple-300 font-medium">Create one</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
