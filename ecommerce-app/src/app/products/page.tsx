'use client';
import { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiFilter, FiGrid, FiList, FiX, FiChevronDown, FiStar } from 'react-icons/fi';
import ProductCard from '@/components/products/ProductCard';
import ProductSkeleton from '@/components/products/ProductSkeleton';
import { Product } from '@/types';
import { productApi } from '@/lib/axios';
import { DEMO_PRODUCTS } from '@/lib/utils';

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name A-Z' },
];

const CATS = [
  { value: '', label: 'All Categories' },
  { value: 'electronics', label: 'Electronics' },
  { value: "men's clothing", label: "Men's Fashion" },
  { value: "women's clothing", label: "Women's Fashion" },
  { value: 'jewelery', label: 'Jewelry' },
];

const PER_PAGE = 8;

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center animate-pulse">
          <h2 className="text-xl font-bold text-white mb-2">Loading Products...</h2>
        </div>
      </div>
    }>
      <ProductsPageContent />
    </Suspense>
  );
}

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sortBy, setSortBy] = useState('default');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await productApi.getAll();
        const data = res.data.map((p: Product) => ({
          ...p,
          originalPrice: +(p.price * (1.2 + Math.random() * 0.3)).toFixed(2),
          stock: Math.floor(Math.random() * 25) + 1,
          badge: Math.random() > 0.65 ? ['Best Seller','New','Hot','Sale','Luxury'][Math.floor(Math.random()*5)] : undefined,
        }));
        setAllProducts(data);
      } catch {
        setAllProducts(DEMO_PRODUCTS as Product[]);
      } finally { setLoading(false); }
    };
    load();
  }, []);

  const applyFilters = useCallback(() => {
    let r = [...allProducts];
    if (search) r = r.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    if (category) r = r.filter(p => p.category === category);
    r = r.filter(p => p.price >= minPrice && p.price <= maxPrice && p.rating.rate >= minRating);
    if (sortBy === 'price-asc') r.sort((a,b)=>a.price-b.price);
    else if (sortBy === 'price-desc') r.sort((a,b)=>b.price-a.price);
    else if (sortBy === 'rating') r.sort((a,b)=>b.rating.rate-a.rating.rate);
    else if (sortBy === 'name') r.sort((a,b)=>a.title.localeCompare(b.title));
    setFiltered(r); setPage(1);
  }, [allProducts, search, category, sortBy, minPrice, maxPrice, minRating]);

  useEffect(() => { applyFilters(); }, [applyFilters]);

  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const hasFilters = search || category || sortBy !== 'default' || minPrice > 0 || maxPrice < 1000 || minRating > 0;

  const clearFilters = () => {
    setSearch(''); setCategory(''); setSortBy('default');
    setMinPrice(0); setMaxPrice(1000); setMinRating(0);
  };

  return (
    <div className="pt-16 min-h-screen">
      <div className="border-b border-white/8 py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black font-['Outfit'] text-gradient">All Products</h1>
              <p className="text-zinc-400 text-sm mt-1">{filtered.length} products found</p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..." className="input-field pl-9 py-2.5 text-sm w-48" />
              </div>
              <div className="relative">
                <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="input-field py-2.5 pr-8 text-sm appearance-none cursor-pointer">
                  {SORT_OPTIONS.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs pointer-events-none" />
              </div>
              <button onClick={()=>setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${showFilters ? 'bg-purple-500/20 border-purple-500/40 text-purple-300' : 'glass border-white/10 text-zinc-400 hover:text-white'}`}>
                <FiFilter className="text-sm"/> Filters {hasFilters && <span className="w-2 h-2 bg-purple-400 rounded-full"/>}
              </button>
              <div className="flex glass rounded-xl p-1">
                {(['grid','list'] as const).map(m=>(
                  <button key={m} onClick={()=>setViewMode(m)}
                    className={`p-2 rounded-lg transition-all ${viewMode===m ? 'bg-purple-500/20 text-purple-400':'text-zinc-500 hover:text-white'}`}>
                    {m==='grid' ? <FiGrid className="text-sm"/> : <FiList className="text-sm"/>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} className="overflow-hidden">
                <div className="mt-6 p-5 glass rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-5">
                  <div>
                    <label className="text-xs text-zinc-400 mb-2 block font-medium">Category</label>
                    <div className="relative">
                      <select value={category} onChange={e=>setCategory(e.target.value)} className="input-field text-sm py-2.5 appearance-none w-full">
                        {CATS.map(c=><option key={c.value} value={c.value}>{c.label}</option>)}
                      </select>
                      <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs pointer-events-none"/>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 mb-2 block font-medium">Min Price: ${minPrice}</label>
                    <input type="range" min={0} max={500} value={minPrice} onChange={e=>setMinPrice(+e.target.value)} className="w-full accent-purple-500"/>
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 mb-2 block font-medium">Max Price: ${maxPrice}</label>
                    <input type="range" min={10} max={1000} value={maxPrice} onChange={e=>setMaxPrice(+e.target.value)} className="w-full accent-purple-500"/>
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 mb-2 block font-medium">Min Rating</label>
                    <div className="flex gap-1 mt-1">
                      {[1,2,3,4,5].map(r=>(
                        <button key={r} onClick={()=>setMinRating(minRating===r?0:r)}
                          className={`p-1.5 rounded-lg transition-all ${minRating>=r?'text-amber-400':'text-zinc-600 hover:text-amber-400'}`}>
                          <FiStar className="text-sm" style={{fill:minRating>=r?'currentColor':'none'}}/>
                        </button>
                      ))}
                    </div>
                  </div>
                  {hasFilters && (
                    <div className="col-span-2 md:col-span-4">
                      <button onClick={clearFilters} className="flex items-center gap-2 text-sm text-rose-400 hover:text-rose-300"><FiX/> Clear filters</button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">{Array(8).fill(0).map((_,i)=><ProductSkeleton key={i}/>)}</div>
        ) : filtered.length === 0 ? (
          <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No products found</h3>
            <p className="text-zinc-400 mb-6">Try adjusting your filters or search term</p>
            <button onClick={clearFilters} className="btn-primary py-2.5 px-6 text-sm">Clear Filters</button>
          </motion.div>
        ) : (
          <>
            <div className={viewMode==='grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5' : 'flex flex-col gap-4'}>
              {paginated.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}
            </div>
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-10">
                <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="btn-secondary py-2 px-4 text-sm disabled:opacity-40">← Prev</button>
                {Array.from({length:totalPages}).map((_,i)=>(
                  <button key={i} onClick={()=>setPage(i+1)}
                    className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${page===i+1?'gradient-purple text-white':'glass text-zinc-400 hover:text-white'}`}>
                    {i+1}
                  </button>
                ))}
                <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="btn-secondary py-2 px-4 text-sm disabled:opacity-40">Next →</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
