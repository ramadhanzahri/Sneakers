import React from 'react';
import { Link } from 'react-router-dom';
import { User, ShoppingBag, Heart, Settings, LogOut, ChevronRight } from 'lucide-react';

export function DashboardPage() {
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '081234567890',
  };

  const stats = [
    { label: 'Total Orders', value: '12', icon: ShoppingBag, color: 'bg-blue-100 text-blue-600' },
    { label: 'Wishlist', value: '5', icon: Heart, color: 'bg-pink-100 text-pink-600' },
  ];

  const menuItems = [
    { label: 'My Profile', icon: User, href: '/dashboard/profile' },
    { label: 'My Orders', icon: ShoppingBag, href: '/dashboard/orders' },
    { label: 'My Wishlist', icon: Heart, href: '/dashboard/wishlist' },
    { label: 'Settings', icon: Settings, href: '/dashboard/settings' },
    { label: 'Logout', icon: LogOut, href: '/logout' },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-24">
      <h1 className="text-3xl font-bold text-on-surface mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Section */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-[#1a1d26] rounded-2xl p-6 border border-outline-variant/20 shadow-sm">
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-primary-container rounded-full flex items-center justify-center text-2xl font-bold text-on-primary mb-4">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-semibold text-on-surface">{user.name}</h2>
              <p className="text-sm text-on-surface-variant mt-2">{user.email}</p>
            </div>

            <div className="space-y-3">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-variant transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${item.label === 'Logout' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-on-surface/10 text-on-surface'}`}>
                      <item.icon size={18} />
                    </div>
                    <span className="font-medium text-on-surface">{item.label}</span>
                  </div>
                  {item.label !== 'Logout' && <ChevronRight size={16} className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" />}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white dark:bg-[#1a1d26] p-6 rounded-2xl border border-outline-variant/20 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-sm text-on-surface-variant mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-on-surface">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-white dark:bg-[#1a1d26] rounded-2xl p-6 border border-outline-variant/20 shadow-sm">
            <h3 className="text-lg font-semibold text-on-surface mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link to="/products" className="p-4 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors text-center">
                <ShoppingBag size={24} className="mx-auto mb-2 text-primary" />
                <span className="text-sm font-medium text-on-surface">Shop Now</span>
              </Link>
              <Link to="/products" className="p-4 rounded-xl bg-surface-variant/5 hover:bg-surface-variant/10 transition-colors text-center">
                <Heart size={24} className="mx-auto mb-2 text-pink-500" />
                <span className="text-sm font-medium text-on-surface">View Wishlist</span>
              </Link>
              <Link to="/products" className="p-4 rounded-xl bg-green-500/5 hover:bg-green-500/10 transition-colors text-center">
                <div className="flex items-center justify-center w-8 h-8 mx-auto mb-2">
                  <span className="text-green-600 dark:text-green-400 text-lg font-bold">+</span>
                </div>
                <span className="text-sm font-medium text-on-surface">Track Order</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
