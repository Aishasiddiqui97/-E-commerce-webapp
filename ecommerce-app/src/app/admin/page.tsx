'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import {
  FiGrid, FiPackage, FiUsers, FiTrendingUp, FiDollarSign,
  FiShoppingCart, FiEdit2, FiTrash2, FiPlus, FiEye, FiBarChart2
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { selectIsAuthenticated, selectUser } from '@/store/authSlice';
import { DEMO_PRODUCTS, formatPrice, statusColor } from '@/lib/utils';
import toast from 'react-hot-toast';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview', icon: FiBarChart2 },
  { id: 'products', label: 'Products', icon: FiGrid },
  { id: 'orders', label: 'Orders', icon: FiPackage },
  { id: 'users', label: 'Users', icon: FiUsers },
];

const STATS = [
  { label: 'Total Revenue', value: '$24,893', change: '+18.2%', icon: FiDollarSign, color: 'text-green-400 bg-green-400/10' },
  { label: 'Total Orders', value: '1,284', change: '+12.5%', icon: FiShoppingCart, color: 'text-purple-400 bg-purple-400/10' },
  { label: 'Total Products', value: '248', change: '+4.1%', icon: FiGrid, color: 'text-cyan-400 bg-cyan-400/10' },
  { label: 'Active Users', value: '3,621', change: '+9.8%', icon: FiUsers, color: 'text-rose-400 bg-rose-400/10' },
];

const MOCK_ORDERS = [
  { id: '#NEX-A1B2C3', customer: 'John Doe', date: 'May 15, 2026', status: 'Delivered', total: 189.97 },
  { id: '#NEX-D4E5F6', customer: 'Jane Smith', date: 'May 14, 2026', status: 'Processing', total: 65.99 },
  { id: '#NEX-G7H8I9', customer: 'Bob Johnson', date: 'May 13, 2026', status: 'Shipped', total: 239.98 },
  { id: '#NEX-J1K2L3', customer: 'Alice Lee', date: 'May 12, 2026', status: 'Pending', total: 44.99 },
  { id: '#NEX-M4N5O6', customer: 'Charlie Brown', date: 'May 11, 2026', status: 'Cancelled', total: 89.00 },
];

const MOCK_USERS = [
  { id: 1, name: 'John Doe', email: 'john@email.com', role: 'user', orders: 5, spent: 498.90, joined: 'Jan 2026' },
  { id: 2, name: 'Jane Smith', email: 'jane@email.com', role: 'user', orders: 3, spent: 215.45, joined: 'Feb 2026' },
  { id: 3, name: 'Admin User', email: 'admin@nexashop.com', role: 'admin', orders: 0, spent: 0, joined: 'Jan 2026' },
  { id: 4, name: 'Bob Johnson', email: 'bob@email.com', role: 'user', orders: 8, spent: 892.30, joined: 'Mar 2026' },
];

const CHART_DATA = [40, 65, 48, 80, 55, 90, 70, 85, 60, 95, 75, 100];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold text-white mb-2">Admin Access Required</h2>
          <p className="text-zinc-400 mb-2">Sign in with an admin account to access this panel.</p>
          <p className="text-xs text-zinc-500 mb-6">Use username: <code className="text-purple-400">admin</code></p>
          <Link href="/auth/login" className="btn-primary py-3 px-8">Sign In as Admin</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen pb-16">
      {/* Header */}
      <div className="border-b border-white/8 bg-zinc-950/50">
        <div className="container mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 gradient-purple rounded-xl flex items-center justify-center">
              <HiSparkles className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">Admin Panel</h1>
              <p className="text-xs text-zinc-400">NexaShop Management</p>
            </div>
          </div>
          <Link href="/dashboard" className="btn-secondary py-2 px-4 text-sm">← Dashboard</Link>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass rounded-2xl p-2 space-y-1 sticky top-20">
              {ADMIN_TABS.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'gradient-purple text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
                  <tab.icon className="text-base shrink-0" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-4">
            {/* Overview */}
            {activeTab === 'overview' && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {STATS.map((s, i) => (
                    <motion.div key={s.label} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.08}}
                      className="glass rounded-2xl p-5 border border-white/8 hover:border-white/15 transition-all">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                        <s.icon className="text-lg" />
                      </div>
                      <div className="text-2xl font-black text-white mb-1">{s.value}</div>
                      <div className="text-xs text-zinc-400 mb-1">{s.label}</div>
                      <div className="text-xs text-green-400 font-medium">{s.change} this month</div>
                    </motion.div>
                  ))}
                </div>

                {/* Mini chart */}
                <div className="glass rounded-2xl p-6 border border-white/8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-white">Revenue Overview</h3>
                    <span className="text-xs text-zinc-400">Last 12 months</span>
                  </div>
                  <div className="flex items-end gap-2 h-28">
                    {CHART_DATA.map((v, i) => (
                      <motion.div key={i} initial={{height:0}} animate={{height:`${v}%`}}
                        transition={{delay:i*0.05, type:'spring'}}
                        className="flex-1 rounded-t-md cursor-pointer hover:opacity-80 transition-opacity"
                        style={{background:`linear-gradient(to top, #8B5CF6, #06B6D4)`, height:`${v}%`}}
                        title={`Month ${i+1}: $${(v*248.93).toFixed(0)}`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-zinc-500 mt-2">
                    {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m=>(<span key={m}>{m}</span>))}
                  </div>
                </div>

                {/* Recent orders */}
                <div className="glass rounded-2xl border border-white/8 overflow-hidden">
                  <div className="p-5 border-b border-white/8 flex items-center justify-between">
                    <h3 className="font-bold text-white">Recent Orders</h3>
                    <button onClick={()=>setActiveTab('orders')} className="text-xs text-purple-400 hover:text-purple-300">View all →</button>
                  </div>
                  <div className="divide-y divide-white/5">
                    {MOCK_ORDERS.slice(0,3).map(order => (
                      <div key={order.id} className="p-4 flex items-center justify-between hover:bg-white/2 transition-colors">
                        <div>
                          <p className="text-sm font-medium text-white">{order.id}</p>
                          <p className="text-xs text-zinc-400">{order.customer}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`badge ${statusColor[order.status]} text-xs`}>{order.status}</span>
                          <span className="text-sm font-bold text-white">{formatPrice(order.total)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Products */}
            {activeTab === 'products' && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">Products ({products.length})</h2>
                  <button onClick={() => toast.success('Add product form coming soon!')} className="btn-primary py-2 px-4 text-sm">
                    <FiPlus /> Add Product
                  </button>
                </div>
                <div className="glass rounded-2xl border border-white/8 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/8">
                          {['Product','Category','Price','Stock','Rating','Actions'].map(h => (
                            <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {products.slice(0, 8).map(p => (
                          <tr key={p.id} className="hover:bg-white/2 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 shrink-0">
                                  <img src={p.image} alt="" className="w-full h-full object-contain" />
                                </div>
                                <span className="text-sm text-white font-medium line-clamp-1 max-w-[160px]">{p.title}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-xs text-zinc-400 capitalize">{p.category}</td>
                            <td className="px-4 py-3 text-sm font-bold text-white">{formatPrice(p.price)}</td>
                            <td className="px-4 py-3">
                              <span className={`text-xs font-medium ${p.stock < 10 ? 'text-orange-400' : 'text-green-400'}`}>{p.stock}</span>
                            </td>
                            <td className="px-4 py-3 text-xs text-amber-400">⭐ {p.rating.rate}</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <button onClick={() => toast.success('Edit product')} className="w-7 h-7 glass rounded-lg flex items-center justify-center text-zinc-400 hover:text-purple-400 transition-colors">
                                  <FiEdit2 className="text-xs" />
                                </button>
                                <button onClick={() => { setProducts(ps => ps.filter(pr => pr.id !== p.id)); toast.success('Product deleted'); }}
                                  className="w-7 h-7 glass rounded-lg flex items-center justify-center text-zinc-400 hover:text-rose-400 transition-colors">
                                  <FiTrash2 className="text-xs" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Orders */}
            {activeTab === 'orders' && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-4">
                <h2 className="text-lg font-bold text-white">Orders Management</h2>
                <div className="glass rounded-2xl border border-white/8 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/8">
                          {['Order ID','Customer','Date','Status','Total','Actions'].map(h => (
                            <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {MOCK_ORDERS.map(order => (
                          <tr key={order.id} className="hover:bg-white/2 transition-colors">
                            <td className="px-4 py-3 text-sm font-mono text-purple-400">{order.id}</td>
                            <td className="px-4 py-3 text-sm text-white">{order.customer}</td>
                            <td className="px-4 py-3 text-xs text-zinc-400">{order.date}</td>
                            <td className="px-4 py-3"><span className={`badge ${statusColor[order.status]} text-xs`}>{order.status}</span></td>
                            <td className="px-4 py-3 text-sm font-bold text-white">{formatPrice(order.total)}</td>
                            <td className="px-4 py-3">
                              <button onClick={() => toast.success(`Viewing ${order.id}`)}
                                className="w-7 h-7 glass rounded-lg flex items-center justify-center text-zinc-400 hover:text-cyan-400 transition-colors">
                                <FiEye className="text-xs" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Users */}
            {activeTab === 'users' && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-4">
                <h2 className="text-lg font-bold text-white">Users Management</h2>
                <div className="glass rounded-2xl border border-white/8 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/8">
                          {['User','Email','Role','Orders','Total Spent','Joined'].map(h => (
                            <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {MOCK_USERS.map(u => (
                          <tr key={u.id} className="hover:bg-white/2 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 gradient-purple rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0">
                                  {u.name.charAt(0)}
                                </div>
                                <span className="text-sm text-white">{u.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-xs text-zinc-400">{u.email}</td>
                            <td className="px-4 py-3">
                              <span className={`badge ${u.role==='admin'?'bg-purple-500/20 text-purple-400':'bg-zinc-500/20 text-zinc-400'} text-xs`}>{u.role}</span>
                            </td>
                            <td className="px-4 py-3 text-sm text-white">{u.orders}</td>
                            <td className="px-4 py-3 text-sm font-bold text-white">{formatPrice(u.spent)}</td>
                            <td className="px-4 py-3 text-xs text-zinc-400">{u.joined}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
