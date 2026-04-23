import React from 'react';
import { TrendingUp, Shield, Box, Users } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-on-surface mb-6">
          Our Story
        </h1>
        <p className="text-xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
          SoleStreet began as a passion project for two lifelong sneakerheads who wanted to create the ultimate destination for sneaker enthusiasts. Today, we're proud to be Southeast Asia's premier curated sneaker marketplace.
        </p>
      </div>

      {/* Mission Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
          <h2 className="text-3xl font-bold text-on-surface mb-6">Our Mission</h2>
          <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
            We're on a mission to make finding and buying authentic sneakers an enjoyable, transparent, and rewarding experience for everyone. Every pair in our collection is carefully vetted for authenticity and condition.
          </p>
          <ul className="space-y-4">
            {[
              'Only authentic, verified sneakers',
              'Comprehensive condition reports',
              'Secure buyer protection',
              'Fast, insured worldwide shipping',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                  <Shield size={16} className="text-green-600 dark:text-green-400" />
                </div>
                <span className="text-on-surface">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-2xl -z-10" />
          <div className="bg-gradient-to-br from-surface to-surface-variant/50 rounded-3xl p-12 border border-outline-variant/20">
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <span className="block text-4xl font-bold text-primary mb-2">50K+</span>
                <span className="text-sm text-on-surface-variant">Happy Customers</span>
              </div>
              <div className="text-center">
                <span className="block text-4xl font-bold text-primary mb-2">100%</span>
                <span className="text-sm text-on-surface-variant">Authentic</span>
              </div>
              <div className="text-center">
                <span className="block text-4xl font-bold text-primary mb-2">4.9/5</span>
                <span className="text-sm text-on-surface-variant">Average Rating</span>
              </div>
              <div className="text-center">
                <span className="block text-4xl font-bold text-primary mb-2">24/7</span>
                <span className="text-sm text-on-surface-variant">Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-24">
        <h2 className="text-3xl font-bold text-center text-on-surface mb-12">What Sets Us Apart</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Box, title: 'Curated Selection', desc: 'Hand-picked sneakers from top brands' },
            { icon: TrendingUp, title: 'Market Trends', desc: 'Stay ahead with the latest drops' },
            { icon: Shield, title: 'Authenticity', desc: '100% verified with proof' },
            { icon: Users, title: 'Community', desc: 'Join a passionate sneakerhead network' },
          ].map((value, i) => (
            <div key={i} className="bg-white dark:bg-[#1a1d26] p-8 rounded-2xl border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 mx-auto bg-primary/5 rounded-2xl flex items-center justify-center mb-6">
                <value.icon size={32} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-on-surface mb-3">{value.title}</h3>
              <p className="text-sm text-on-surface-variant">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-gradient-to-br from-primary to-primary-container rounded-3xl p-8 md:p-16 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Meet the Team</h2>
        <p className="text-primary-container/80 mb-12 max-w-2xl mx-auto">
          We're a diverse team of sneaker lovers, fashion enthusiasts, and tech experts united by our passion for authentic footwear.
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="text-center">
              <div className="w-20 h-20 mx-auto bg-white/20 rounded-full mb-4 flex items-center justify-center text-xl font-bold">
                Team {i}
              </div>
              <h4 className="font-semibold">Team Member {i}</h4>
              <p className="text-sm text-primary-container/60">Sneaker Enthusiast</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
