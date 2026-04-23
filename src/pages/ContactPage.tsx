import React from 'react';
import { Mail, Phone, MapPin, Clock, Globe, Package, Box, Settings } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-on-surface mb-4">Contact Us</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Have questions? We're here to help. Reach out to us and we'll respond as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-primary to-primary-container rounded-3xl p-8 text-white shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            <p className="mb-8 text-primary-container/90 leading-relaxed">
              We're a team of sneaker enthusiasts ready to help you find your perfect pair. Contact us for any inquiries about our products or services.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/20 rounded-lg">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-primary-container/70 mb-1">Email</p>
                  <a href="mailto:hello@solestreet.com" className="text-lg font-medium hover:text-primary transition-colors">
                    hello@solestreet.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/20 rounded-lg">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-primary-container/70 mb-1">Phone</p>
                  <a href="tel:+1234567890" className="text-lg font-medium hover:text-primary transition-colors">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/20 rounded-lg">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-primary-container/70 mb-1">Store Location</p>
                  <p className="text-lg font-medium">
                    123 Sneaker Lane<br />
                    Jakarta Selatan, 12345<br />
                    Indonesia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/20 rounded-lg">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-sm text-primary-container/70 mb-1">Opening Hours</p>
                  <p className="text-lg font-medium">
                    Mon - Sat: 10:00 AM - 8:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white dark:bg-[#1a1d26] rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
            <h3 className="text-lg font-semibold text-on-surface mb-6">Follow Us</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <a href="#" className="flex flex-col items-center gap-2 p-4 bg-surface-variant/50 rounded-xl hover:bg-surface-variant hover:scale-105 transition-all">
                <Globe size={28} className="text-primary" />
                <span className="text-sm font-medium text-on-surface">Website</span>
              </a>
              <a href="#" className="flex flex-col items-center gap-2 p-4 bg-surface-variant/50 rounded-xl hover:bg-surface-variant hover:scale-105 transition-all">
                <Package size={28} className="text-primary" />
                <span className="text-sm font-medium text-on-surface">Shipping</span>
              </a>
              <a href="#" className="flex flex-col items-center gap-2 p-4 bg-surface-variant/50 rounded-xl hover:bg-surface-variant hover:scale-105 transition-all">
                <Box size={28} className="text-primary" />
                <span className="text-sm font-medium text-on-surface">Products</span>
              </a>
              <a href="#" className="flex flex-col items-center gap-2 p-4 bg-surface-variant/50 rounded-xl hover:bg-surface-variant hover:scale-105 transition-all">
                <Settings size={28} className="text-primary" />
                <span className="text-sm font-medium text-on-surface">Support</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white dark:bg-[#1a1d26] rounded-3xl p-8 md:p-12 border border-outline-variant/20 shadow-sm">
          <h2 className="text-2xl font-bold text-on-surface mb-6">Send Us a Message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-on-surface">Full Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-on-surface"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-on-surface">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-on-surface"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-on-surface">Subject</label>
              <select
                id="subject"
                className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-on-surface"
              >
                <option>Order Inquiry</option>
                <option>Product Question</option>
                <option>Return/Exchange</option>
                <option>Partnership</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-on-surface">Message</label>
              <textarea
                id="message"
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-on-surface"
                placeholder="How can we help you?"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-on-primary px-6 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-lg active:scale-98"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
