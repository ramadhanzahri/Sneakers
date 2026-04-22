import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Breadcrumb } from '../components/Breadcrumb';

export function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
  });
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'nextday'>('standard');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const shippingCosts = {
    standard: totalPrice >= 100 ? 0 : 9.95,
    express: 19.95,
    nextday: 34.95,
  };

  const finalTotal = totalPrice + shippingCosts[shippingMethod];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPlacingOrder(true);
    setTimeout(() => {
      setIsPlacingOrder(false);
      setOrderComplete(true);
      clearCart();
    }, 2000);
  };

  if (items.length === 0 && !orderComplete) {
    navigate('/cart');
    return null;
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-surface pt-24 pb-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-8"
        >
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-success" />
          </div>
          <h1 className="text-3xl font-extrabold text-on-surface mb-4">Order Placed!</h1>
          <p className="text-on-surface-variant mb-8">
            Thank you for your order. You will receive a confirmation email shortly with your tracking details.
          </p>
          <Link
            to="/products"
            className="inline-block bg-primary-container text-on-primary-container font-semibold tracking-[0.05em] px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  const isFormValid = formData.email && formData.firstName && formData.lastName && formData.address && formData.city && formData.zipCode;

  return (
    <div className="min-h-screen bg-surface pt-24 pb-16">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="mb-8">
          <Breadcrumb items={[
            { label: 'Cart', href: '/cart' },
            { label: 'Checkout' }
          ]} />
          <div className="flex items-center gap-4 mt-4">
            <Link to="/cart" className="p-2 hover:bg-surface-variant rounded-lg transition-colors">
              <ArrowLeft size={20} className="text-on-surface-variant" />
            </Link>
            <h1 className="text-4xl font-extrabold text-on-surface tracking-tight">Checkout</h1>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Checkout Form */}
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact */}
              <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/20">
                <h2 className="text-lg font-bold text-on-surface mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1.5">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-on-surface placeholder-on-surface-variant/50 outline-none focus:border-primary-container"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1.5">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-on-surface placeholder-on-surface-variant/50 outline-none focus:border-primary-container"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/20">
                <h2 className="text-lg font-bold text-on-surface mb-4">Shipping Address</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1.5">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-on-surface outline-none focus:border-primary-container"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1.5">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-on-surface outline-none focus:border-primary-container"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-on-surface mb-1.5">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-on-surface outline-none focus:border-primary-container"
                      placeholder="123 Main Street"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1.5">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-on-surface outline-none focus:border-primary-container"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface mb-1.5">ZIP Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-on-surface outline-none focus:border-primary-container"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Method */}
              <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/20">
                <h2 className="text-lg font-bold text-on-surface mb-4">Shipping Method</h2>
                <div className="space-y-3">
                  {[
                    { key: 'standard' as const, label: 'Standard Shipping', time: '5-7 business days', cost: totalPrice >= 100 ? 0 : 9.95 },
                    { key: 'express' as const, label: 'Express Shipping', time: '2-3 business days', cost: 19.95 },
                    { key: 'nextday' as const, label: 'Next Day Shipping', time: '1 business day', cost: 34.95 },
                  ].map(method => (
                    <label
                      key={method.key}
                      className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all ${
                        shippingMethod === method.key
                          ? 'border-primary-container bg-primary-container/5'
                          : 'border-outline-variant/30 hover:border-outline-variant'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === method.key}
                          onChange={() => setShippingMethod(method.key)}
                          className="w-4 h-4 accent-primary-container"
                        />
                        <div>
                          <div className="font-semibold text-on-surface text-sm">{method.label}</div>
                          <div className="text-xs text-on-surface-variant">{method.time}</div>
                        </div>
                      </div>
                      <span className="font-semibold text-on-surface text-sm">
                        {method.cost === 0 ? 'Free' : `$${method.cost.toFixed(2)}`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Payment */}
              <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/20">
                <h2 className="text-lg font-bold text-on-surface mb-4">Payment</h2>
                <div className="flex items-center gap-3 p-4 bg-surface-container rounded-lg border border-outline-variant/30">
                  <CreditCard size={20} className="text-on-surface-variant" />
                  <span className="text-sm text-on-surface-variant">Cash on Delivery</span>
                </div>
                <p className="text-xs text-on-surface-variant mt-2">Payment will be collected upon delivery.</p>
              </div>

              <button
                type="submit"
                disabled={!isFormValid || isPlacingOrder}
                className={`w-full font-semibold tracking-[0.05em] py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg ${
                  isFormValid && !isPlacingOrder
                    ? 'bg-primary-container text-on-primary-container hover:bg-blue-700'
                    : 'bg-surface-container text-on-surface-variant cursor-not-allowed'
                }`}
              >
                {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-96">
            <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/20 sticky top-24">
              <h2 className="text-lg font-bold text-on-surface mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                    <div className="w-16 h-16 bg-[#F9FAFB] dark:bg-[#1a1c25] rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-on-surface truncate">{item.product.name}</p>
                      <p className="text-xs text-on-surface-variant">Size: US {item.size}</p>
                      <p className="text-xs text-on-surface-variant">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-on-surface">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-3 text-sm border-t border-outline-variant/30 pt-4">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Shipping</span>
                  <span>{shippingCosts[shippingMethod] === 0 ? 'Free' : `$${shippingCosts[shippingMethod].toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-on-surface pt-2 border-t border-outline-variant/30">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}