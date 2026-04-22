import React from 'react';
import { motion } from 'framer-motion';

export function FeaturedCollection() {
  return (
    <section className="max-w-[1280px] mx-auto px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden bg-surface-container shadow-sm border border-outline-variant/20 min-h-[500px]"
      >
        {/* Text Area */}
        <div className="p-12 md:p-16 flex flex-col justify-center items-start space-y-6 bg-surface-container-lowest">
          <span className="text-on-surface-variant font-semibold text-sm tracking-[0.1em] uppercase">Curated Selection</span>
          <h2 className="text-on-surface font-extrabold text-4xl md:text-5xl lg:text-[60px] leading-[1.1] tracking-[-0.04em] max-w-sm">
            The Modern Classic Collection
          </h2>
          <p className="text-on-surface-variant font-light text-lg max-w-md leading-[1.6]">
            Timeless silhouettes re-engineered for the contemporary streets. Explore the foundations of modern streetwear.
          </p>
          <button className="mt-8 bg-on-surface text-surface font-semibold text-sm tracking-[0.05em] px-8 py-4 rounded-lg hover:bg-on-surface/90 transition-colors active:scale-95 shadow-md">
            Shop the Drop
          </button>
        </div>
        
        {/* Image Area */}
        <div className="relative h-64 md:h-full overflow-hidden group">
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.7 }}
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr02FdrsjowXceqaOiykiCkgTBu5TD9QG86Vv8VDUojpHFeZ_bxYzRAV1eAjhNdDXQQHZ2mp8NQlMEp_Bt3bEvIsqQSDWPNVVexsZivDmwBNQBuGqkoFa5Ebb0X3kvTnQSK5RpcBv_ANTkIqS4wZvfzHRwjnOLmC_-OGMQpdItJcm3kaArArQAfcLVqR_7YXHwfB3QM7SqeaK770OG6pw2yrniry1oCoQt0zTL9xkup0CAdNpzWZAsaN-aabO6R384fGHFzjT5C_hJ" 
            alt="Modern Classic Collection" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
        </div>
      </motion.div>
    </section>
  );
}
