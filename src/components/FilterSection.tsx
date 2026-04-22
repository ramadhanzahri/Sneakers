import React from 'react';
import { motion } from 'framer-motion';

export function FilterSection() {
  const filters = ['All', 'Running', 'Casual', 'Basketball', 'Limited Edition'];

  return (
    <section className="max-w-[1280px] mx-auto px-8 py-16">
      <div className="flex flex-wrap gap-4 justify-center md:justify-start">
        {filters.map((filter, index) => (
          <motion.button
            key={filter}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`font-semibold text-sm tracking-[0.05em] px-6 py-2 rounded-full transition-all duration-300 active:scale-95 ${
              index === 0 
                ? 'bg-on-surface text-surface hover:opacity-90 shadow-md' 
                : 'bg-surface-container-highest text-on-surface-variant hover:bg-surface-variant border border-outline-variant/50 hover:text-on-surface'
            }`}
          >
            {filter}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
