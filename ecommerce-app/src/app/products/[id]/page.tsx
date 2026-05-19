'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { FiShoppingCart, FiHeart, FiShare2, FiStar, FiCheck, FiTruck, FiShield, FiRefreshCw, FiMinus, FiPlus } from 'react-icons/fi';
import { addToCart } from '@/store/cartSlice';
import { productApi } from '@/lib/axios';
import { DEMO_PRODUCTS, formatPrice } from '@/lib/utils';
import { Product } from '@/types';
import ProductCard from '@/components/products/ProductCard';
import ProductSkeleton from '@/components/products/ProductSkeleton';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc'|'reviews'>('desc');
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await productApi.getById(Number(id));
        const p = { ...res.data, originalPrice: +(res.data.price * 1.35).toFixed(2), stock: Math.floor(Math.random()*20)+3, badge: 'Best Seller' };
        setProduct(p);
        const relRes = await productApi.getByCategory(res.data.category);
        const rel = relRes.data.filter((r: Product) => r.id !== p.id).slice(0, 4).map((r: Product) => ({
          ...r, originalPrice: +(r.price*1.25).toFixed(2), stock: Math.floor(Math.random()*20)+1
        }));
        setRelated(rel);
      } catch {
        const demo = DEMO_PRODUCTS.find(p => p.id === Number(id)) || DEMO_PRODUCTS[0];
        setProduct(demo as Product);
        setRelated(DEMO_PRODUCTS.slice(0, 4) as Product[]);
      } finally { setLoading(false); }
    };
    load();
  }, [id]);

  if (loading) return (
    <div className="pt-24 container mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="aspect-square skeleton rounded-2xl" />
        <div className="space-y-4">{Array(6).fill(0).map((_,i)=><div key={i} className="skeleton h-6 rounded"/>)}</div>
      </div>
    </div>
  );

  if (!product) return null;

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) dispatch(addToCart(product));
    toast.success(`${qty}x ${product.title.slice(0,20)}... added!`);
  };

  const REVIEWS = [
    { name: 'Alex M.', rating: 5, date: 'May 2026', comment: 'Absolutely love this product! Quality is outstanding and shipping was fast.' },
    { name: 'Sarah K.', rating: 4, date: 'Apr 2026', comment: 'Great value for money. Looks exactly like the photos. Would recommend.' },
    { name: 'James R.', rating: 5, date: 'Mar 2026', comment: 'Premium quality. This exceeded my expectations. Already ordered a second one!' },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-white/8 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <span>/</span>
            <span className="text-white capitalize">{product.category}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <motion.div initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} className="space-y-4">
            <div className="aspect-square bg-zinc-800 rounded-3xl overflow-hidden flex items-center justify-center p-10 border border-white/8 relative">
              {discount > 0 && (
                <span className="absolute top-4 left-4 badge bg-rose-500 text-white">-{discount}%</span>
              )}
              <img src={product.image} alt={product.title} className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"/>
            </div>
            {/* Thumbnail row */}
            <div className="flex gap-3">
              {[0,1,2].map(i=>(
                <div key={i} className="w-20 h-20 bg-zinc-800 rounded-xl border border-purple-500/30 overflow-hidden flex items-center justify-center p-2 cursor-pointer hover:border-purple-500 transition-colors">
                  <img src={product.image} alt="" className="w-full h-full object-contain"/>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} className="space-y-6">
            <div>
              <span className="text-xs text-purple-400 font-semibold tracking-widest uppercase capitalize">{product.category}</span>
              <h1 className="text-2xl md:text-3xl font-black font-['Outfit'] text-white mt-2 leading-tight">{product.title}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {Array.from({length:5}).map((_,i)=>(
                  <FiStar key={i} className={`text-base ${i<Math.round(product.rating.rate)?'text-amber-400':'text-zinc-700'}`}
                    style={{fill:i<Math.round(product.rating.rate)?'currentColor':'none'}}/>
                ))}
              </div>
              <span className="text-sm text-zinc-400">{product.rating.rate} ({product.rating.count} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-4xl font-black text-white">{formatPrice(product.price)}</span>
              {product.originalPrice && <span className="text-xl text-zinc-500 line-through">{formatPrice(product.originalPrice)}</span>}
              {discount > 0 && <span className="badge bg-green-500/20 text-green-400 border border-green-500/30">Save {discount}%</span>}
            </div>

            {/* Stock */}
            <div className={`flex items-center gap-2 text-sm ${product.stock > 5 ? 'text-green-400' : product.stock > 0 ? 'text-orange-400' : 'text-red-400'}`}>
              {product.stock > 0 ? <FiCheck/> : null}
              {product.stock > 5 ? `In Stock (${product.stock} available)` : product.stock > 0 ? `Only ${product.stock} left!` : 'Out of Stock'}
            </div>

            {/* Qty + Cart */}
            <div className="flex items-center gap-3">
              <div className="flex items-center glass rounded-xl">
                <button onClick={()=>setQty(q=>Math.max(1,q-1))} className="w-10 h-12 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"><FiMinus/></button>
                <span className="w-12 text-center font-bold">{qty}</span>
                <button onClick={()=>setQty(q=>Math.min(product.stock,q+1))} className="w-10 h-12 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"><FiPlus/></button>
              </div>
              <button onClick={handleAddToCart} disabled={product.stock===0}
                className="flex-1 btn-primary justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed">
                <FiShoppingCart/> Add to Cart
              </button>
              <button onClick={()=>{setWishlisted(!wishlisted); toast.success(wishlisted?'Removed from wishlist':'Added to wishlist');}}
                className={`w-12 h-12 glass rounded-xl flex items-center justify-center border transition-all ${wishlisted?'text-rose-400 border-rose-500/40 bg-rose-500/10':'text-zinc-400 border-white/10 hover:text-rose-400'}`}>
                <FiHeart style={{fill:wishlisted?'currentColor':'none'}}/>
              </button>
              <button onClick={()=>{navigator.clipboard.writeText(window.location.href); toast.success('Link copied!');}}
                className="w-12 h-12 glass rounded-xl flex items-center justify-center border border-white/10 text-zinc-400 hover:text-white transition-all">
                <FiShare2/>
              </button>
            </div>

            {/* Perks */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {icon:FiTruck, label:'Free Shipping', sub:'Orders $50+'},
                {icon:FiShield, label:'2 Year Warranty', sub:'Full coverage'},
                {icon:FiRefreshCw, label:'30-Day Returns', sub:'Hassle free'},
              ].map(({icon:Icon,label,sub})=>(
                <div key={label} className="glass rounded-xl p-3 text-center">
                  <Icon className="text-purple-400 mx-auto mb-1 text-sm"/>
                  <div className="text-xs font-medium text-white">{label}</div>
                  <div className="text-xs text-zinc-500">{sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex gap-1 glass rounded-xl p-1 w-fit mb-6">
            {(['desc','reviews'] as const).map(t=>(
              <button key={t} onClick={()=>setActiveTab(t)}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab===t?'gradient-purple text-white':'text-zinc-400 hover:text-white'}`}>
                {t==='desc' ? 'Description' : `Reviews (${REVIEWS.length})`}
              </button>
            ))}
          </div>
          {activeTab==='desc' ? (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} className="glass rounded-2xl p-6">
              <p className="text-zinc-300 leading-relaxed">{product.description}</p>
            </motion.div>
          ) : (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-4">
              {REVIEWS.map((r,i)=>(
                <div key={i} className="glass rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 gradient-purple rounded-full flex items-center justify-center font-bold text-sm">{r.name[0]}</div>
                      <div>
                        <div className="font-medium text-sm text-white">{r.name}</div>
                        <div className="text-xs text-zinc-500">{r.date}</div>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({length:r.rating}).map((_,j)=>(
                        <FiStar key={j} className="text-amber-400 text-xs" style={{fill:'currentColor'}}/>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-zinc-300">{r.comment}</p>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-black font-['Outfit'] mb-6">Related <span className="text-gradient">Products</span></h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
