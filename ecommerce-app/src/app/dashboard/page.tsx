'use client';
import { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  FiUser, FiPackage, FiHeart, FiSettings, FiLogOut,
  FiEdit2, FiCamera, FiShoppingBag, FiStar, FiSave
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { selectUser, selectIsAuthenticated, logout, updateProfile } from '@/store/authSlice';
import { DEMO_PRODUCTS, statusColor, formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

const TABS = [
  { id: 'profile', label: 'Profile', icon: FiUser },
  { id: 'orders', label: 'My Orders', icon: FiPackage },
  { id: 'wishlist', label: 'Wishlist', icon: FiHeart },
  { id: 'settings', label: 'Settings', icon: FiSettings },
];

const MOCK_ORDERS = [
  { id: '#NEX-A1B2C3', date: 'May 15, 2026', status: 'Delivered', total: 189.97, items: 2 },
  { id: '#NEX-D4E5F6', date: 'May 10, 2026', status: 'Processing', total: 65.99, items: 1 },
  { id: '#NEX-G7H8I9', date: 'May 2, 2026', status: 'Shipped', total: 239.98, items: 2 },
];

const WISHLIST = DEMO_PRODUCTS.slice(0, 4);

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center animate-pulse">
          <h2 className="text-xl font-bold text-white mb-2">Loading Dashboard...</h2>
        </div>
      </div>
    }>
      <DashboardPageContent />
    </Suspense>
  );
}

function DashboardPageContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const router = useRouter();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold text-white mb-2">Sign in required</h2>
          <p className="text-zinc-400 mb-6">Please sign in to access your dashboard</p>
          <Link href="/auth/login" className="btn-primary py-3 px-8">Sign In</Link>
        </div>
      </div>
    );
  }

  const handleSaveProfile = () => {
    if (name || email) dispatch(updateProfile({ name: name || user?.name, email: email || user?.email }));
    setEditMode(false);
    toast.success('Profile updated!');
  };

  return (
    <div className="pt-16 min-h-screen pb-16">
      {/* Header */}
      <div className="border-b border-white/8" style={{ background: 'linear-gradient(to bottom, rgba(139,92,246,0.05), transparent)' }}>
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl gradient-purple flex items-center justify-center text-3xl font-black text-white">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-zinc-800 border border-white/20 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white transition-colors">
                <FiCamera className="text-xs" />
              </button>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white">{user?.name}</h1>
                {user?.role === 'admin' && (
                  <span className="badge bg-purple-500/20 text-purple-400 border border-purple-500/30 text-[10px]">ADMIN</span>
                )}
              </div>
              <p className="text-zinc-400 text-sm">{user?.email}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-zinc-500">
                <span className="flex items-center gap-1"><FiShoppingBag className="text-purple-400"/> 3 Orders</span>
                <span className="flex items-center gap-1"><FiHeart className="text-rose-400"/> 4 Wishlist</span>
                <span className="flex items-center gap-1"><FiStar className="text-amber-400"/> Member since 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass rounded-2xl p-2 space-y-1 sticky top-20">
              {TABS.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'gradient-purple text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
                  <tab.icon className="text-base shrink-0" />
                  {tab.label}
                </button>
              ))}
              {user?.role === 'admin' && (
                <Link href="/admin" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-all">
                  <HiSparkles className="text-base shrink-0" /> Admin Panel
                </Link>
              )}
              <button onClick={() => { dispatch(logout()); toast.success('Signed out'); router.push('/'); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all">
                <FiLogOut className="text-base shrink-0" /> Sign Out
              </button>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <motion.div key="profile" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="space-y-4">
                  <div className="glass rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-bold text-white">Personal Information</h2>
                      <button onClick={() => editMode ? handleSaveProfile() : setEditMode(true)}
                        className={`flex items-center gap-2 text-sm px-4 py-2 rounded-xl transition-all ${editMode ? 'btn-primary py-2' : 'glass border border-white/10 text-zinc-400 hover:text-white'}`}>
                        {editMode ? <><FiSave className="text-sm"/> Save</> : <><FiEdit2 className="text-sm"/> Edit</>}
                      </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        { label: 'Full Name', val: user?.name || '', key: 'name', setter: setName },
                        { label: 'Email', val: user?.email || '', key: 'email', setter: setEmail },
                        { label: 'Phone', val: '+1 (555) 000-0000', key: 'phone', setter: () => {} },
                        { label: 'Country', val: 'United States', key: 'country', setter: () => {} },
                      ].map(f => (
                        <div key={f.key}>
                          <label className="text-xs text-zinc-400 mb-1.5 block">{f.label}</label>
                          {editMode ? (
                            <input defaultValue={f.val} onChange={e => f.setter(e.target.value)} className="input-field text-sm" />
                          ) : (
                            <div className="px-4 py-3 bg-white/3 rounded-xl text-sm text-white">{f.val}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: 'Total Orders', value: '3', color: 'text-purple-400', bg: 'bg-purple-500/10' },
                      { label: 'Total Spent', value: '$495.94', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
                      { label: 'Saved Items', value: '4', color: 'text-rose-400', bg: 'bg-rose-500/10' },
                    ].map(s => (
                      <div key={s.label} className={`glass rounded-2xl p-4 text-center border border-white/8`}>
                        <div className={`text-2xl font-black ${s.color} mb-1`}>{s.value}</div>
                        <div className="text-xs text-zinc-400">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <motion.div key="orders" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="space-y-3">
                  <h2 className="text-lg font-bold text-white mb-4">Order History</h2>
                  {MOCK_ORDERS.map(order => (
                    <div key={order.id} className="glass rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-white/15 transition-all border border-white/8">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
                          <FiPackage className="text-purple-400" />
                        </div>
                        <div>
                          <p className="font-bold text-white text-sm">{order.id}</p>
                          <p className="text-xs text-zinc-400">{order.date} · {order.items} item{order.items !== 1 ? 's' : ''}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`badge ${statusColor[order.status]}`}>{order.status}</span>
                        <span className="font-bold text-white">{formatPrice(order.total)}</span>
                        <Link href="/orders" className="text-xs text-purple-400 hover:text-purple-300">View →</Link>
                      </div>
                    </div>
                  ))}
                  <Link href="/orders" className="btn-secondary w-full justify-center py-3 text-sm mt-2 block text-center">View All Orders</Link>
                </motion.div>
              )}

              {/* Wishlist Tab */}
              {activeTab === 'wishlist' && (
                <motion.div key="wishlist" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
                  <h2 className="text-lg font-bold text-white mb-4">Saved Items</h2>
                  <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                    {WISHLIST.map((p, i) => (
                      <motion.div key={p.id} initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{delay:i*0.08}}
                        className="glass rounded-2xl p-4 flex items-center gap-3 border border-white/8 hover:border-white/15 transition-all group">
                        <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center p-1.5 shrink-0">
                          <img src={p.image} alt={p.title} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white line-clamp-1">{p.title}</p>
                          <p className="text-purple-400 font-bold text-sm">{formatPrice(p.price)}</p>
                          <Link href={`/products/${p.id}`} className="text-xs text-zinc-400 hover:text-purple-400 transition-colors">View product →</Link>
                        </div>
                        <button onClick={() => toast.success('Removed from wishlist')} className="text-zinc-500 hover:text-rose-400 transition-colors p-1">
                          <FiHeart className="text-sm" style={{fill:'currentColor'}} />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <motion.div key="settings" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="space-y-4">
                  <h2 className="text-lg font-bold text-white mb-4">Account Settings</h2>
                  <div className="glass rounded-2xl p-6 space-y-4">
                    <h3 className="font-semibold text-white text-sm">Notifications</h3>
                    {[
                      { label: 'Order updates', desc: 'Get notified about order status changes', defaultChecked: true },
                      { label: 'Promotions & deals', desc: 'Receive emails about sales and offers', defaultChecked: false },
                      { label: 'New arrivals', desc: 'Be the first to know about new products', defaultChecked: true },
                    ].map(setting => (
                      <div key={setting.label} className="flex items-start justify-between py-2 border-b border-white/5 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-white">{setting.label}</p>
                          <p className="text-xs text-zinc-400">{setting.desc}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer ml-4 shrink-0">
                          <input type="checkbox" className="sr-only peer" defaultChecked={setting.defaultChecked} />
                          <div className="w-10 h-6 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600" />
                        </label>
                      </div>
                    ))}
                  </div>
                  <div className="glass rounded-2xl p-6">
                    <h3 className="font-semibold text-white text-sm mb-4">Danger Zone</h3>
                    <button onClick={() => toast.error('This is a demo — account deletion disabled')}
                      className="px-4 py-2.5 rounded-xl text-sm font-medium text-rose-400 border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 transition-all">
                      Delete Account
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
