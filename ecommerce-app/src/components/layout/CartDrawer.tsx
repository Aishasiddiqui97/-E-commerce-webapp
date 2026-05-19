'use client';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  selectCartItems, selectCartIsOpen, selectCartSubtotal,
  selectDiscount, selectCoupon, closeCart, removeFromCart,
  updateQuantity, applyCoupon, removeCoupon, clearCart
} from '@/store/cartSlice';
import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag, FiTag } from 'react-icons/fi';
import { formatPrice } from '@/lib/utils';
import { useState } from 'react';
import toast from 'react-hot-toast';

const VALID_COUPONS: Record<string, number> = {
  NEXA10: 10, SAVE20: 20, WELCOME15: 15
};

export default function CartDrawer() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const isOpen = useSelector(selectCartIsOpen);
  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectDiscount);
  const coupon = useSelector(selectCoupon);
  const [couponInput, setCouponInput] = useState('');

  const shipping = subtotal > 50 ? 0 : 9.99;
  const discountAmt = (subtotal * discount) / 100;
  const total = subtotal - discountAmt + shipping;

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (VALID_COUPONS[code]) {
      dispatch(applyCoupon({ code, discount: VALID_COUPONS[code] }));
      toast.success(`Coupon applied! ${VALID_COUPONS[code]}% off`);
      setCouponInput('');
    } else {
      toast.error('Invalid coupon code');
    }
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => dispatch(closeCart())}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-50 flex flex-col"
            style={{ background: '#0F0F12', borderLeft: '1px solid rgba(255,255,255,0.08)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 gradient-purple rounded-lg flex items-center justify-center">
                  <FiShoppingBag className="text-white text-sm" />
                </div>
                <div>
                  <h2 className="font-bold text-white">Shopping Cart</h2>
                  <p className="text-xs text-zinc-400">{items.length} item{items.length !== 1 ? 's' : ''}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button onClick={() => { dispatch(clearCart()); toast.success('Cart cleared'); }}
                    className="text-xs text-zinc-500 hover:text-rose-400 transition-colors px-2 py-1">
                    Clear all
                  </button>
                )}
                <button onClick={() => dispatch(closeCart())}
                  className="w-8 h-8 glass rounded-lg flex items-center justify-center text-zinc-400 hover:text-white transition-all">
                  <FiX />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full gap-4 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center">
                    <FiShoppingBag className="text-3xl text-zinc-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Your cart is empty</h3>
                    <p className="text-sm text-zinc-400">Add some amazing products!</p>
                  </div>
                  <Link href="/products" onClick={() => dispatch(closeCart())} className="btn-primary text-sm py-2.5 px-5">
                    Browse Products
                  </Link>
                </motion.div>
              ) : (
                <AnimatePresence>
                  {items.map(item => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-3 p-3 glass rounded-xl"
                    >
                      <div className="w-16 h-16 bg-white rounded-lg overflow-hidden shrink-0 flex items-center justify-center p-1">
                        <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-white line-clamp-1 mb-1">{item.title}</h4>
                        <p className="text-purple-400 font-semibold text-sm">{formatPrice(item.price)}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                              className="w-6 h-6 glass rounded-md flex items-center justify-center text-xs hover:bg-white/10 transition-all"
                            ><FiMinus /></button>
                            <span className="w-7 text-center text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                              className="w-6 h-6 glass rounded-md flex items-center justify-center text-xs hover:bg-white/10 transition-all"
                            ><FiPlus /></button>
                          </div>
                          <button
                            onClick={() => { dispatch(removeFromCart(item.id)); toast.success('Removed from cart'); }}
                            className="text-zinc-500 hover:text-rose-400 transition-colors"
                          ><FiTrash2 className="text-sm" /></button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/8 space-y-4">
                {/* Coupon */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <FiTag className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
                    <input
                      value={couponInput}
                      onChange={e => setCouponInput(e.target.value)}
                      placeholder="Coupon code"
                      className="input-field pl-8 py-2.5 text-sm"
                      onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                    />
                  </div>
                  <button onClick={handleApplyCoupon} className="btn-primary py-2.5 px-4 text-sm">Apply</button>
                </div>
                {coupon && (
                  <div className="flex items-center justify-between text-xs px-2">
                    <span className="text-green-400 flex items-center gap-1.5">
                      <FiTag /> {coupon} — {discount}% off
                    </span>
                    <button onClick={() => dispatch(removeCoupon())} className="text-zinc-500 hover:text-rose-400">Remove</button>
                  </div>
                )}

                {/* Summary */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-zinc-400">
                    <span>Subtotal</span><span className="text-white">{formatPrice(subtotal)}</span>
                  </div>
                  {discountAmt > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span><span>-{formatPrice(discountAmt)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-400">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'text-green-400' : 'text-white'}>
                      {shipping === 0 ? 'Free' : formatPrice(shipping)}
                    </span>
                  </div>
                  {subtotal <= 50 && (
                    <p className="text-xs text-zinc-500">Add {formatPrice(50 - subtotal)} more for free shipping</p>
                  )}
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-white/8">
                    <span>Total</span>
                    <span className="text-gradient">{formatPrice(total)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={() => dispatch(closeCart())}
                  className="btn-primary w-full justify-center text-sm py-3"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/products"
                  onClick={() => dispatch(closeCart())}
                  className="btn-secondary w-full justify-center text-sm py-2.5"
                >
                  Continue Shopping
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
