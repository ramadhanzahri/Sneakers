import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, Calendar, MapPin } from 'lucide-react';

const mockOrders = [
  {
    id: '#SO-2024-001',
    date: 'Apr 15, 2024',
    status: 'Delivered',
    total: '$189.99',
    items: 2,
  },
  {
    id: '#SO-2024-002',
    date: 'Apr 01, 2024',
    status: 'Delivered',
    total: '$249.99',
    items: 1,
  },
  {
    id: '#SO-2024-003',
    date: 'Mar 20, 2024',
    status: 'Cancelled',
    total: '$159.99',
    items: 1,
  },
];

export function OrdersPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-8 py-24">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-on-surface">My Orders</h1>
        <Link to="/products" className="bg-primary hover:bg-primary/90 text-on-primary px-6 py-2 rounded-xl font-medium transition-colors">
          Continue Shopping
        </Link>
      </div>

      <div className="space-y-4">
        {mockOrders.map((order, index) => (
          <div key={index} className="bg-white dark:bg-[#1a1d26] rounded-2xl p-6 border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-on-surface">{order.id}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    order.status === 'Cancelled' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    {order.status}
                  </span>
                </div>
                <p className="text-sm text-on-surface-variant mt-2">
                  Placed on <span className="font-medium">{order.date}</span> • {order.items} item{order.items !== 1 && 's'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-on-surface">{order.total}</p>
                <Link to="#" className="text-sm text-primary hover:text-primary/80 flex items-center justify-end gap-1 mt-1">
                  View Details <ChevronRight size={14} />
                </Link>
              </div>
            </div>

            <div className="pl-4 sm:pl-0">
              <div className="flex items-center gap-6 text-sm text-on-surface-variant mt-3">
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>Shipped to: 123 Main St, Jakarta</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>Delivered: Apr 18, 2024</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrdersPage;
