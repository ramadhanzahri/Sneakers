import React from 'react';
import { Truck, ShieldCheck, Undo2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function Features() {
  const features = [
    {
      icon: <Truck size={32} className="text-on-surface" />,
      title: "Free Shipping",
      description: "On all orders over $100 within the continental US."
    },
    {
      icon: <ShieldCheck size={32} className="text-on-surface" />,
      title: "100% Authentic",
      description: "Every pair is meticulously authenticated by our experts."
    },
    {
      icon: <Undo2 size={32} className="text-on-surface" />,
      title: "30-Day Returns",
      description: "Not quite right? Return unworn items within 30 days."
    }
  ];

  return (
    <section className="bg-surface-container-low py-20 border-y border-outline-variant/10">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {features.map((feature, index) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col items-center space-y-4 p-6 group cursor-default"
            >
              <div className="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center mb-2 group-hover:scale-110 group-hover:bg-surface-variant transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-on-surface font-bold text-xl leading-[1.3]">{feature.title}</h3>
              <p className="text-on-surface-variant font-light text-sm max-w-[250px] leading-[1.6]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
