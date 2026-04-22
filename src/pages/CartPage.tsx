import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Breadcrumb } from '../components/Breadcrumb';

export function CartPage() {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const shipping = totalPrice >= 100 ? 0 : 9.95;
  const discount = promoApplied ? totalPrice * 0.1 : 0;
  const finalTotal = totalPrice + shipping - discount;

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === 'sole10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try "SOLE10"');
      setPromoApplied(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-surface pt-24 pb-16 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-8">
          <ShoppingBag size={64} className="mx-auto text-outline-variant mb-6" />
          <h1 className="text-2xl font-bold text-on-surface mb-4">Your Cart is Empty</h1>
          <p className="text-on-surface-variant mb-8">Looks like you haven't added any sneakers to your cart yet.</p>
          <Link
            to="/products"
            className="inline-block bg-primary-container text-on-primary-container font-semibold tracking-[0.05em] px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pt-24 pb-16">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="mb-8">
          <Breadcrumb items={[{ label: 'Cart' }]} />
          <div className="flex items-center justify-between mt-4">
            <h1 className="text-4xl font-extrabold text-on-surface tracking-tight">Shopping Cart</h1>
            <button
              onClick={clearCart}
              className="text-sm text-error hover:underline flex items-center gap-1"
            >
              <Trash2 size={14} /> Clear Cart
            </button>
          </div>
          <p className="text-on-surface-variant mt-2">{totalItems} items</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            {items.map((item, index) => (
              <motion.div
                key={`${item.product.id}-${item.size}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/20"
              >
                <Link to={`/products/${item.product.id}`} className="w-24 h-24 bg-[#F9FAFB] dark:bg-[#1a1c25] rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <Link to={`/products/${item.product.id}`}>
                          <h3 className="font-bold text-on-surface hover:text-primary-container transition-colors">{item.product.name}</h3>
                        </Link>
                        <p className="text-sm text-on-surface-variant">{item.product.brand}</p>
                        <p className="text-sm text-on-surface-variant mt-1">Size: US {item.size}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        className="p-2 text-on-surface-variant hover:text-error transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg bg-surface-container border border-outline-variant/30 flex items-center justify-center hover:bg-surface-variant transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-semibold text-on-surface">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg bg-surface-container border border-outline-variant/30 flex items-center justify-center hover:bg-surface-variant transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className="font-bold text-on-surface">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-96">
            <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/20 sticky top-24">
              <h2 className="text-xl font-bold text-on-surface mb-6">Order Summary</h2>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value);
                        setPromoError('');
                      }}
                      placeholder="Promo code"
                      className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-sm text-on-surface placeholder-on-surface-variant/50 outline-none focus:border-primary-container"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-2.5 bg-surface-container border border-outline-variant/30 rounded-lg text-sm font-semibold text-on-surface hover:bg-surface-variant transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-error text-xs mt-2">{promoError}</p>}
                {promoApplied && <p className="text-success text-xs mt-2">Promo SOLE10 applied (-10%)</p>}
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-success">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-outline-variant/30 pt-3 flex justify-between font-bold text-lg text-on-surface">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-6 w-full bg-primary-container text-on-primary-container font-semibold tracking-[0.05em] py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors active:scale-95 shadow-lg"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </Link>

              <p className="text-center text-xs text-on-surface-variant mt-4">
                Free shipping on orders over $100
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}