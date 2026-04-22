import React from 'react';
import { motion } from 'framer-motion';

interface SizeSelectorProps {
  sizes: number[];
  selectedSize: number | null;
  onSelect: (size: number) => void;
}

export function SizeSelector({ sizes, selectedSize, onSelect }: SizeSelectorProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-on-surface">Select Size</span>
        {selectedSize === null && (
          <span className="text-xs text-error font-medium">Required</span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <motion.button
            key={size}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(size)}
            className={`w-12 h-12 rounded-lg text-sm font-semibold transition-all duration-200 ${
              selectedSize === size
                ? 'bg-on-surface text-surface shadow-md'
                : 'bg-surface-container text-on-surface border border-outline-variant hover:border-on-surface-variant'
            }`}
          >
            {size}
          </motion.button>
        ))}
      </div>
    </div>
  );
}