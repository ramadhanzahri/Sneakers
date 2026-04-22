import React from 'react';
import { CreditCard, Banknote } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-surface-container w-full border-t border-outline-variant/20">
      <div className="max-w-[1280px] mx-auto px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1 space-y-4">
          <div className="text-xl font-extrabold tracking-tighter text-on-surface">SOLESTREET</div>
          <div className="font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-on-surface-variant/70 leading-relaxed">
            © {new Date().getFullYear()} SOLESTREET.<br/>CURATED PRECISION.
          </div>
        </div>
        
        {/* Links Column 1 */}
        <div className="flex flex-col space-y-4">
          {['About Us', 'Shop', 'New Arrivals', 'Brands'].map(link => (
            <a key={link} href="#" className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant hover:text-primary-container transition-colors">
              {link}
            </a>
          ))}
        </div>
        
        {/* Links Column 2 */}
        <div className="flex flex-col space-y-4">
          {['Support', 'Shipping & Returns', 'FAQ', 'Contact'].map(link => (
            <a key={link} href="#" className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant hover:text-primary-container transition-colors">
              {link}
            </a>
          ))}
        </div>
        
        {/* Payment/Socials */}
        <div className="col-span-2 md:col-span-1 flex justify-start md:justify-end items-end space-x-4 pb-1">
          <CreditCard className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer" size={24} />
          <Banknote className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer" size={24} />
        </div>
      </div>
    </footer>
  );
}
