import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Truck, ShieldCheck, Undo2, ChevronRight, Minus, Plus, Check } from 'lucide-react';
import { getProductById, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { Breadcrumb } from '../components/Breadcrumb';
import { SizeSelector } from '../components/SizeSelector';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const relatedProducts = getRelatedProducts(id || '');
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'shipping'>('description');
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-surface pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-on-surface mb-4">Product Not Found</h1>
          <Link to="/products" className="text-primary-container hover:underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (selectedSize === null) return;
    addToCart(product, selectedSize, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const tabs = [
    { key: 'description' as const, label: 'Description' },
    { key: 'details' as const, label: 'Details' },
    { key: 'shipping' as const, label: 'Shipping' },
  ];

  return (
    <div className="min-h-screen bg-surface pt-24 pb-16">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="mb-8">
          <Breadcrumb items={[
            { label: 'Shop', href: '/products' },
            { label: product.name }
          ]} />
        </div>

        {/* Product Main */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/20"
          >
            <div className="bg-[#F9FAFB] dark:bg-[#1a1c25] p-8 lg:p-12 flex items-center justify-center min-h-[400px] lg:min-h-[500px]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto max-h-[400px] object-contain"
              />
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <div className="text-primary-container text-sm font-semibold uppercase tracking-wider mb-2">
              {product.brand}
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-on-surface leading-tight mb-4">
              {product.name}
            </h1>
            <p className="text-3xl font-light text-on-surface-variant mb-8">
              ${product.price.toFixed(2)}
            </p>

            {product.isLimited && (
              <div className="inline-flex items-center gap-2 bg-on-surface text-surface text-xs font-semibold tracking-[0.05em] px-4 py-2 rounded-full mb-6 w-fit">
                LIMITED EDITION
              </div>
            )}

            <SizeSelector
              sizes={product.sizes}
              selectedSize={selectedSize}
              onSelect={setSelectedSize}
            />

            {/* Quantity */}
            <div className="mt-6 space-y-2">
              <span className="text-sm font-medium text-on-surface">Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg bg-surface-container border border-outline-variant/30 flex items-center justify-center hover:bg-surface-variant transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-semibold text-on-surface">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg bg-surface-container border border-outline-variant/30 flex items-center justify-center hover:bg-surface-variant transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-8 flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={selectedSize === null}
                className={`flex-1 font-semibold tracking-[0.05em] py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 ${
                  selectedSize === null
                    ? 'bg-surface-container text-on-surface-variant cursor-not-allowed'
                    : addedToCart
                    ? 'bg-success text-white'
                    : 'bg-primary-container text-on-primary-container hover:bg-blue-700'
                }`}
              >
                {addedToCart ? <Check size={20} /> : <ShoppingCart size={20} />}
                {addedToCart ? 'Added to Cart!' : selectedSize === null ? 'Select a Size' : 'Add to Cart'}
              </button>
            </div>

            {/* Features */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center p-4 bg-surface-container-low rounded-xl">
                <Truck size={20} className="text-on-surface-variant mb-2" />
                <span className="text-xs text-on-surface-variant">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-surface-container-low rounded-xl">
                <ShieldCheck size={20} className="text-on-surface-variant mb-2" />
                <span className="text-xs text-on-surface-variant">Authentic</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-surface-container-low rounded-xl">
                <Undo2 size={20} className="text-on-surface-variant mb-2" />
                <span className="text-xs text-on-surface-variant">30-Day Returns</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex border-b border-outline-variant/30 mb-6">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-3 text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === tab.key
                    ? 'text-on-surface border-on-surface'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="max-w-3xl">
            {activeTab === 'description' && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-on-surface-variant leading-relaxed font-light">
                {product.description}
              </motion.p>
            )}
            {activeTab === 'details' && (
              <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                {product.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-3 text-on-surface-variant">
                    <ChevronRight size={16} className="text-primary-container mt-1 flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </motion.ul>
            )}
            {activeTab === 'shipping' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 text-on-surface-variant">
                <p>We offer free standard shipping on all orders over $100 within the continental United States.</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Standard Shipping (5-7 business days): Free over $100, otherwise $9.95</li>
                  <li>Express Shipping (2-3 business days): $19.95</li>
                  <li>Next Day Shipping (1 business day): $34.95</li>
                </ul>
                <p>All orders are processed within 1-2 business days. You will receive a tracking number via email once your order ships.</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-on-surface mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(related => (
                <Link
                  key={related.id}
                  to={`/products/${related.id}`}
                  className="group bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-square bg-[#F9FAFB] dark:bg-[#1a1c25] overflow-hidden">
                    <img
                      src={related.image}
                      alt={related.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">{related.brand}</div>
                    <h3 className="text-on-surface font-bold text-sm mt-1 group-hover:text-primary-container transition-colors">{related.name}</h3>
                    <p className="text-on-surface-variant font-light mt-1">${related.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}