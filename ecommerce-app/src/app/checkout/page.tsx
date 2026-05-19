'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { FiCheck, FiTruck, FiCreditCard, FiPackage, FiTag, FiLock } from 'react-icons/fi';
import { selectCartItems, selectCartSubtotal, selectDiscount, selectCoupon, clearCart, applyCoupon } from '@/store/cartSlice';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

const schema = z.object({
  fullName: z.string().min(2, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Invalid phone'),
  address: z.string().min(5, 'Required'),
  city: z.string().min(2, 'Required'),
  state: z.string().min(2, 'Required'),
  zip: z.string().min(4, 'Required'),
  country: z.string().min(2, 'Required'),
  cardName: z.string().min(2, 'Required').optional(),
  cardNumber: z.string().min(16, 'Invalid').optional(),
  expiry: z.string().min(5, 'Required').optional(),
  cvv: z.string().min(3, 'Required').optional(),
});

type FormData = z.infer<typeof schema>;

const STEPS = [
  { id: 1, label: 'Shipping', icon: FiTruck },
  { id: 2, label: 'Payment', icon: FiCreditCard },
  { id: 3, label: 'Review', icon: FiPackage },
];

const COUPONS: Record<string, number> = { NEXA10: 10, SAVE20: 20, WELCOME15: 15 };

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [couponInput, setCouponInput] = useState('');
  const [payMethod, setPayMethod] = useState<'card'|'paypal'|'cod'>('card');
  const [placing, setPlacing] = useState(false);
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectDiscount);
  const coupon = useSelector(selectCoupon);
  const dispatch = useDispatch();
  const router = useRouter();

  const { register, handleSubmit, getValues, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const shipping = subtotal > 50 ? 0 : 9.99;
  const discountAmt = (subtotal * discount) / 100;
  const total = subtotal - discountAmt + shipping;

  const applyCouponCode = () => {
    const code = couponInput.toUpperCase();
    if (COUPONS[code]) { dispatch(applyCoupon({ code, discount: COUPONS[code] })); toast.success(`${COUPONS[code]}% off applied!`); setCouponInput(''); }
    else toast.error('Invalid coupon');
  };

  const placeOrder = async () => {
    setPlacing(true);
    await new Promise(r => setTimeout(r, 2000));
    dispatch(clearCart());
    toast.success('🎉 Order placed successfully!');
    router.push('/orders');
  };

  const FieldError = ({ msg }: { msg?: string }) =>
    msg ? <p className="text-xs text-rose-400 mt-1">{msg}</p> : null;

  const inputCls = (err?: string) => `input-field ${err ? 'border-rose-500/60' : ''}`;

  return (
    <div className="pt-20 min-h-screen pb-20">
      <div className="container mx-auto px-6">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-black font-['Outfit'] text-gradient">Checkout</h1>
          <p className="text-zinc-400 text-sm mt-1">Secure, encrypted payment</p>
        </div>

        {/* Steps */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${step >= s.id ? 'text-white' : 'text-zinc-500'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${step > s.id ? 'gradient-purple' : step === s.id ? 'bg-purple-500/20 border-2 border-purple-500 text-purple-400' : 'bg-zinc-800 border border-white/10'}`}>
                  {step > s.id ? <FiCheck className="text-sm"/> : <s.icon className="text-sm"/>}
                </div>
                <span className="hidden sm:block">{s.label}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`w-12 h-px transition-all ${step > s.id ? 'bg-purple-500' : 'bg-white/10'}`}/>}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Shipping */}
              {step === 1 && (
                <motion.div key="step1" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} className="glass rounded-2xl p-6 space-y-5">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2"><FiTruck className="text-purple-400"/> Shipping Details</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 mb-1.5 block">Full Name *</label>
                      <input {...register('fullName')} className={inputCls(errors.fullName?.message)} placeholder="John Doe"/>
                      <FieldError msg={errors.fullName?.message}/>
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400 mb-1.5 block">Email *</label>
                      <input {...register('email')} type="email" className={inputCls(errors.email?.message)} placeholder="john@email.com"/>
                      <FieldError msg={errors.email?.message}/>
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400 mb-1.5 block">Phone *</label>
                      <input {...register('phone')} className={inputCls(errors.phone?.message)} placeholder="+1 555 000 0000"/>
                      <FieldError msg={errors.phone?.message}/>
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400 mb-1.5 block">Country *</label>
                      <input {...register('country')} className={inputCls(errors.country?.message)} placeholder="United States"/>
                      <FieldError msg={errors.country?.message}/>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs text-zinc-400 mb-1.5 block">Street Address *</label>
                      <input {...register('address')} className={inputCls(errors.address?.message)} placeholder="123 Commerce Street"/>
                      <FieldError msg={errors.address?.message}/>
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400 mb-1.5 block">City *</label>
                      <input {...register('city')} className={inputCls(errors.city?.message)} placeholder="New York"/>
                      <FieldError msg={errors.city?.message}/>
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400 mb-1.5 block">State *</label>
                      <input {...register('state')} className={inputCls(errors.state?.message)} placeholder="NY"/>
                      <FieldError msg={errors.state?.message}/>
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400 mb-1.5 block">ZIP Code *</label>
                      <input {...register('zip')} className={inputCls(errors.zip?.message)} placeholder="10001"/>
                      <FieldError msg={errors.zip?.message}/>
                    </div>
                  </div>
                  <button onClick={handleSubmit(()=>setStep(2))} className="btn-primary w-full justify-center py-3 mt-2">Continue to Payment →</button>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <motion.div key="step2" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} className="glass rounded-2xl p-6 space-y-5">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2"><FiCreditCard className="text-purple-400"/> Payment Method</h2>
                  <div className="grid grid-cols-3 gap-3">
                    {(['card','paypal','cod'] as const).map(m => (
                      <button key={m} onClick={()=>setPayMethod(m)}
                        className={`py-3 rounded-xl text-sm font-medium border transition-all ${payMethod===m ? 'bg-purple-500/20 border-purple-500/60 text-purple-300' : 'glass border-white/10 text-zinc-400 hover:text-white'}`}>
                        {m === 'card' ? '💳 Card' : m === 'paypal' ? '🅿️ PayPal' : '📦 Cash on Delivery'}
                      </button>
                    ))}
                  </div>
                  {payMethod === 'card' && (
                    <div className="space-y-4 pt-2">
                      <div>
                        <label className="text-xs text-zinc-400 mb-1.5 block">Cardholder Name *</label>
                        <input {...register('cardName')} className="input-field" placeholder="John Doe"/>
                      </div>
                      <div>
                        <label className="text-xs text-zinc-400 mb-1.5 block">Card Number *</label>
                        <input {...register('cardNumber')} className="input-field" placeholder="1234 5678 9012 3456" maxLength={19}/>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs text-zinc-400 mb-1.5 block">Expiry *</label>
                          <input {...register('expiry')} className="input-field" placeholder="MM/YY"/>
                        </div>
                        <div>
                          <label className="text-xs text-zinc-400 mb-1.5 block">CVV *</label>
                          <input {...register('cvv')} className="input-field" placeholder="123" maxLength={4}/>
                        </div>
                      </div>
                      <p className="text-xs text-zinc-500 flex items-center gap-1.5"><FiLock className="text-green-400"/> Your payment info is encrypted and secure</p>
                    </div>
                  )}
                  {payMethod === 'paypal' && (
                    <div className="glass rounded-xl p-6 text-center text-zinc-400 text-sm">You will be redirected to PayPal to complete your payment.</div>
                  )}
                  {payMethod === 'cod' && (
                    <div className="glass rounded-xl p-6 text-center text-zinc-400 text-sm">Pay in cash when your order is delivered. No extra charges.</div>
                  )}
                  <div className="flex gap-3">
                    <button onClick={()=>setStep(1)} className="btn-secondary py-3 px-6">← Back</button>
                    <button onClick={()=>setStep(3)} className="btn-primary flex-1 justify-center py-3">Review Order →</button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <motion.div key="step3" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} className="glass rounded-2xl p-6 space-y-5">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2"><FiPackage className="text-purple-400"/> Order Review</h2>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {items.map(item=>(
                      <div key={item.id} className="flex items-center gap-3 p-3 bg-white/3 rounded-xl">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1">
                          <img src={item.image} alt={item.title} className="w-full h-full object-contain"/>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white font-medium line-clamp-1">{item.title}</p>
                          <p className="text-xs text-zinc-400">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-bold text-white">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="glass rounded-xl p-4 space-y-2 text-sm">
                    <div className="flex justify-between text-zinc-400"><span>Ship to:</span><span className="text-white text-right">{getValues('address')}, {getValues('city')}</span></div>
                    <div className="flex justify-between text-zinc-400"><span>Payment:</span><span className="text-white capitalize">{payMethod === 'cod' ? 'Cash on Delivery' : payMethod === 'paypal' ? 'PayPal' : 'Credit Card'}</span></div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={()=>setStep(2)} className="btn-secondary py-3 px-6">← Back</button>
                    <button onClick={placeOrder} disabled={placing} className="btn-primary flex-1 justify-center py-3">
                      {placing ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : '🎉 Place Order'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <div className="glass rounded-2xl p-5 sticky top-20">
              <h3 className="font-bold text-white mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                {items.map(item=>(
                  <div key={item.id} className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 shrink-0">
                      <img src={item.image} alt="" className="w-full h-full object-contain"/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white line-clamp-1">{item.title}</p>
                      <p className="text-xs text-zinc-400">×{item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium text-white">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              {/* Coupon */}
              <div className="flex gap-2 mb-4">
                <div className="relative flex-1">
                  <FiTag className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm"/>
                  <input value={couponInput} onChange={e=>setCouponInput(e.target.value)} placeholder="Coupon code" className="input-field pl-8 py-2.5 text-sm"/>
                </div>
                <button onClick={applyCouponCode} className="btn-primary py-2.5 px-3 text-sm">Apply</button>
              </div>
              <div className="space-y-2 text-sm border-t border-white/8 pt-3">
                <div className="flex justify-between text-zinc-400"><span>Subtotal</span><span className="text-white">{formatPrice(subtotal)}</span></div>
                {discountAmt > 0 && <div className="flex justify-between text-green-400"><span>Discount ({coupon})</span><span>-{formatPrice(discountAmt)}</span></div>}
                <div className="flex justify-between text-zinc-400"><span>Shipping</span><span className={shipping===0?'text-green-400':'text-white'}>{shipping===0?'Free':formatPrice(shipping)}</span></div>
                <div className="flex justify-between font-bold text-base pt-2 border-t border-white/8">
                  <span>Total</span><span className="text-gradient">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
