import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error');
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 600);
  };

  return (
    <section className="max-w-3xl mx-auto px-8 py-24 text-center space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-on-surface font-bold text-[32px] leading-[1.2] tracking-[-0.02em] mb-4">
          Join the SoleStreet Community
        </h2>
        <p className="text-on-surface-variant font-light leading-[1.6] mb-8">
          Get 15% off your first order and stay updated on the latest drops, exclusive releases, and curated editorial content.
        </p>
        
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row max-w-lg mx-auto gap-4">
          <div className="flex-1 relative">
            <input 
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="Enter your email address"
              className={`w-full bg-surface-container-lowest border-b-2 px-4 py-3 font-light text-on-surface placeholder-on-surface-variant/50 transition-colors bg-transparent outline-none ${
                status === 'error' 
                  ? 'border-error focus:border-error' 
                  : 'border-outline-variant focus:border-primary-container'
              }`}
            />
            {status === 'error' && (
              <p className="absolute -bottom-6 left-0 text-error text-xs font-medium">Please enter a valid email address.</p>
            )}
            {status === 'success' && (
              <p className="absolute -bottom-6 left-0 text-success text-xs font-medium">Successfully subscribed!</p>
            )}
          </div>
          
          <button 
            type="submit"
            className="bg-primary-container text-on-primary-container font-semibold text-sm tracking-[0.05em] px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap active:scale-95 shadow-md disabled:opacity-70"
            disabled={status === 'success'}
          >
            {status === 'success' ? 'Subscribed!' : 'Subscribe'}
          </button>
        </form>
      </motion.div>
    </section>
  );
}
