'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiDownload, FiEye, FiFilter } from 'react-icons/fi';
import { statusColor, formatPrice } from '@/lib/utils';
import { DEMO_PRODUCTS } from '@/lib/utils';

const MOCK_ORDERS = [
  {
    id: '#NEX-A1B2C3', createdAt: '2026-05-15', status: 'Delivered', total: 189.97,
    items: [{ ...DEMO_PRODUCTS[0], quantity: 2 }, { ...DEMO_PRODUCTS[2], quantity: 1 }],
    address: '123 Main St, New York, NY 10001',
  },
  {
    id: '#NEX-D4E5F6', createdAt: '2026-05-10', status: 'Processing', total: 65.99,
    items: [{ ...DEMO_PRODUCTS[1], quantity: 1 }],
    address: '456 Oak Ave, Los Angeles, CA 90001',
  },
  {
    id: '#NEX-G7H8I9', createdAt: '2026-05-02', status: 'Shipped', total: 239.98,
    items: [{ ...DEMO_PRODUCTS[3], quantity: 1 }, { ...DEMO_PRODUCTS[5], quantity: 1 }],
    address: '789 Pine Rd, Chicago, IL 60601',
  },
  {
    id: '#NEX-J1K2L3', createdAt: '2026-04-28', status: 'Cancelled', total: 44.99,
    items: [{ ...DEMO_PRODUCTS[4], quantity: 1 }],
    address: '321 Elm St, Houston, TX 77001',
  },
  {
    id: '#NEX-M4N5O6', createdAt: '2026-04-20', status: 'Pending', total: 89.00,
    items: [{ ...DEMO_PRODUCTS[6], quantity: 1 }],
    address: '654 Maple Dr, Phoenix, AZ 85001',
  },
];

const STEPS_MAP: Record<string, number> = {
  Pending: 1, Processing: 2, Shipped: 3, Delivered: 4, Cancelled: 0,
};

export default function OrdersPage() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const statuses = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const filtered = filter === 'All' ? MOCK_ORDERS : MOCK_ORDERS.filter(o => o.status === filter);

  return (
    <div className="pt-20 min-h-screen pb-16">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black font-['Outfit'] text-gradient">My Orders</h1>
            <p className="text-zinc-400 text-sm mt-1">{filtered.length} orders found</p>
          </div>
          {/* Status filter tabs */}
          <div className="flex items-center gap-1 flex-wrap">
            <FiFilter className="text-zinc-400 mr-1 text-sm"/>
            {statuses.map(s => (
              <button key={s} onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === s ? 'gradient-purple text-white' : 'glass text-zinc-400 hover:text-white border border-white/8'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}}
            className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-white mb-2">No orders yet</h3>
            <p className="text-zinc-400 mb-6">Your order history will appear here</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.06}}
                className="glass rounded-2xl overflow-hidden border border-white/8 hover:border-white/15 transition-all"
              >
                {/* Header row */}
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 glass rounded-xl flex items-center justify-center">
                      <FiPackage className="text-purple-400"/>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{order.id}</p>
                      <p className="text-xs text-zinc-400">{new Date(order.createdAt).toLocaleDateString('en-US',{day:'numeric',month:'long',year:'numeric'})}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={`badge ${statusColor[order.status]} border border-current/20`}>{order.status}</span>
                    <span className="text-lg font-bold text-white">{formatPrice(order.total)}</span>
                    <div className="flex gap-2">
                      <button onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                        className="w-8 h-8 glass rounded-lg flex items-center justify-center text-zinc-400 hover:text-purple-400 transition-colors border border-white/8">
                        <FiEye className="text-sm"/>
                      </button>
                      <button onClick={() => { alert('Invoice download coming soon!'); }}
                        className="w-8 h-8 glass rounded-lg flex items-center justify-center text-zinc-400 hover:text-cyan-400 transition-colors border border-white/8">
                        <FiDownload className="text-sm"/>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tracker */}
                {order.status !== 'Cancelled' && (
                  <div className="px-5 pb-4">
                    <div className="flex items-center gap-0">
                      {['Pending','Processing','Shipped','Delivered'].map((s,i) => {
                        const active = STEPS_MAP[order.status] > i;
                        const current = STEPS_MAP[order.status] === i+1;
                        return (
                          <div key={s} className="flex items-center flex-1 last:flex-none">
                            <div className={`flex flex-col items-center gap-1`}>
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border transition-all ${active||current ? 'gradient-purple border-purple-500 text-white' : 'bg-zinc-800 border-white/10 text-zinc-600'}`}>
                                {active ? '✓' : i+1}
                              </div>
                              <span className={`text-xs hidden sm:block ${active||current?'text-purple-400':'text-zinc-600'}`}>{s}</span>
                            </div>
                            {i < 3 && <div className={`flex-1 h-px mx-1 mb-4 transition-all ${active?'bg-purple-500':'bg-white/10'}`}/>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Expanded items */}
                {expanded === order.id && (
                  <motion.div
                    initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}
                    className="border-t border-white/8 p-5 space-y-3"
                  >
                    <p className="text-xs text-zinc-400 mb-2">Delivery to: {order.address}</p>
                    {order.items.map((item: typeof order.items[0]) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 bg-white/3 rounded-xl">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1 shrink-0">
                          <img src={item.image} alt={item.title} className="w-full h-full object-contain"/>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white font-medium line-clamp-1">{item.title}</p>
                          <p className="text-xs text-zinc-400">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                        </div>
                        <span className="text-sm font-bold text-white">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
