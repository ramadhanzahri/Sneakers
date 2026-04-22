import React from 'react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative w-full h-[819px] min-h-[600px] flex items-center justify-center overflow-hidden bg-[#1a1a1a]">
      {/* Background Image */}
      <motion.img 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.9 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqpFZFskpXN2Knq05al6SUriBh7JJW_c3A52uhwKVvsSDyImsEh13NBFUGUVh7pfjBQnLoC8fDzt4rHk2x97ArkdNK-ZsRyzY2uSem6wvpRfsh4JhAJRBFMibyEVsBmE5PjsFaHydDxA3DzS2tCDXYxO7qbGeJ7oz_1XwJeenNjl_NnvDTWRvOe87EJazJdlnv2JLZztPDvtlLAQ1Kq5EIUpUUQecbwqC51rBaKXJWoaCfLb8T06b_ho98iWNAi7a8PFEJo9RlNYH8"
        alt="Step Into Style Hero Image" 
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      
      {/* Dark Overlay for Contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      
      {/* Content Container */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-8 w-full flex flex-col items-start justify-center h-full space-y-6">
        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white font-extrabold text-[60px] leading-[1.1] tracking-[-0.04em] max-w-2xl drop-shadow-md"
        >
          Step Into Style
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/90 text-lg font-light max-w-lg mb-8 leading-[1.6]"
        >
          Discover the most exclusive, premium curated sneakers.
        </motion.p>
        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <button className="bg-[#2563eb] text-white font-semibold text-sm tracking-[0.05em] px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center active:scale-95 shadow-lg shadow-blue-500/20">
            Shop Collection
          </button>
          <button className="bg-transparent border border-white text-white font-semibold text-sm tracking-[0.05em] px-8 py-4 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center active:scale-95">
            Explore Brands
          </button>
        </motion.div>
      </div>
    </section>
  );
}
