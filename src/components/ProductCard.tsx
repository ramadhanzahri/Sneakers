import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Eye } from 'lucide-react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { SizeSelector } from './SizeSelector';

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const { addToCart } = useCart();

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group relative bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/30 hover:shadow-xl hover:border-outline-variant/50 transition-all duration-300 flex flex-col h-full"
      >
        <Link to={`/products/${product.id}`} className="aspect-square bg-[#F9FAFB] dark:bg-[#1a1c25] relative p-6 flex items-center justify-center overflow-hidden">
          {!isImageLoaded && (
            <div className="absolute inset-0 skeleton"></div>
          )}
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-auto object-contain z-10 group-hover:scale-110 transition-transform duration-700 ease-out ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setIsImageLoaded(true)}
          />
          {product.isLimited && (
            <div className="absolute top-4 left-4 bg-on-surface text-surface text-xs font-semibold tracking-[0.05em] px-3 py-1.5 rounded-full z-20 shadow-sm">
              LIMITED
            </div>
          )}

          {/* Quick View Button */}
          <button
            onClick={(e) => { e.preventDefault(); setIsQuickViewOpen(true); }}
            className="absolute top-4 right-4 bg-surface/80 backdrop-blur-sm text-on-surface p-2 rounded-full z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-surface shadow-sm"
          >
            <Eye size={18} />
          </button>
        </Link>

        <div className="p-5 flex flex-col flex-grow bg-surface-container-lowest">
          <div className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider mb-1">{product.brand}</div>
          <Link to={`/products/${product.id}`}>
            <h3 className="text-on-surface font-bold text-lg leading-[1.3] mb-2 hover:text-primary-container transition-colors">{product.name}</h3>
          </Link>
          <p className="text-on-surface-variant font-light mt-auto">${product.price.toFixed(2)}</p>
        </div>

        {/* Hover Add to Cart */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
          <button
            onClick={() => setIsQuickViewOpen(true)}
            className="w-full bg-primary-container text-on-primary-container font-semibold text-sm tracking-[0.05em] py-3 rounded-lg shadow-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors active:scale-95"
          >
            <ShoppingCart size={18} /> Quick Add
          </button>
        </div>
      </motion.div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {isQuickViewOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuickViewOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-surface rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsQuickViewOpen(false)}
                className="absolute top-4 right-4 p-2 bg-surface-container rounded-full hover:bg-surface-variant transition-colors z-20"
              >
                <X size={20} className="text-on-surface" />
              </button>

              <div className="w-full md:w-1/2 bg-[#F9FAFB] dark:bg-[#1a1c25] p-8 flex items-center justify-center min-h-[300px]">
                <img src={product.image} alt={product.name} className="w-full h-auto object-contain drop-shadow-2xl scale-110" />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <Link to={`/products/${product.id}`} className="text-primary-container text-xs font-semibold uppercase tracking-wider mb-2 hover:underline">
                  {product.brand}
                </Link>
                <Link to={`/products/${product.id}`}>
                  <h2 className="text-3xl font-extrabold text-on-surface mb-4 leading-tight hover:text-primary-container transition-colors">{product.name}</h2>
                </Link>
                <p className="text-2xl font-light text-on-surface-variant mb-6">${product.price.toFixed(2)}</p>

                <SizeSelector
                  sizes={product.sizes}
                  selectedSize={selectedSize}
                  onSelect={setSelectedSize}
                />

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => {
                      if (selectedSize !== null) {
                        addToCart(product, selectedSize, 1);
                        setIsQuickViewOpen(false);
                        setSelectedSize(null);
                      }
                    }}
                    disabled={selectedSize === null}
                    className={`flex-1 font-semibold tracking-[0.05em] py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-colors active:scale-95 ${
                      selectedSize === null
                        ? 'bg-surface-container text-on-surface-variant cursor-not-allowed'
                        : 'bg-primary-container text-on-primary-container hover:bg-blue-700'
                    }`}
                  >
                    <ShoppingCart size={20} /> Add to Cart
                  </button>
                </div>

                <Link
                  to={`/products/${product.id}`}
                  className="mt-4 text-center text-sm text-primary-container hover:underline font-medium"
                >
                  View Full Details
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}