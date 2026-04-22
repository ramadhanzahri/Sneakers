import React from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from './ProductCard';
import { products } from '../data/products';

export function ProductGrid() {
  return (
    <section className="max-w-[1280px] mx-auto px-8 pb-16">
      <div className="flex justify-between items-end mb-8">
        <h2 className="text-on-surface font-bold text-[32px] leading-[1.2] tracking-[-0.02em]">Trending Now</h2>
        <Link to="/products" className="text-primary-container font-semibold text-sm tracking-[0.05em] hover:underline underline-offset-4 decoration-2 transition-all">
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.slice(0, 4).map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}