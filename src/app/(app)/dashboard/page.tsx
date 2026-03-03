'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/dashboard/Header';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { StatCard } from '@/components/dashboard/StatCard';
import { ItemsTable } from '@/components/dashboard/ItemsTable';
import { BarChart3, Package, TrendingUp, Users } from 'lucide-react';
import { Item } from '@/types';

interface User {
  id: string;
  email: string;
  name?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalItems: 0,
    totalValue: 0,
    activeItems: 0,
  });

  useEffect(() => {
    fetchUserData();
    fetchItems();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/auth/me');
      if (!response.ok) {
        router.push('/auth/login');
        return;
      }
      const data = await response.json();
      setUser(data.user);
    } catch (error) {
      console.error('Error fetching user:', error);
      router.push('/auth/login');
    }
  };

  const fetchItems = async () => {
    try {
      const response = await fetch('/api/items');
      if (response.ok) {
        const data = await response.json();
        setItems(data.data || []);

        // Calculate stats
        const total = data.data?.length || 0;
        const active = data.data?.filter((item: Item) => item.status === 'active').length || 0;
        const value = data.data?.reduce((sum: number, item: Item) => sum + (item.price || 0), 0) || 0;

        setStats({
          totalItems: total,
          totalValue: value,
          activeItems: active,
        });
      }
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Main Layout */}
      <div className="flex h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <Header userName={user?.name || user?.email} />

          {/* Content */}
          <main className="flex-1 overflow-auto">
            <div className="p-8 space-y-8">
              {/* Welcome Section */}
              <div className="space-y-2">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
                  Welcome back{user?.name ? `, ${user.name}` : ''}! 👋
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  Here's your inventory overview and recent activity
                </p>
              </div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                  icon={Package}
                  label="Total Items"
                  value={stats.totalItems}
                  description={`${stats.activeItems} active items`}
                />
                <StatCard
                  icon={TrendingUp}
                  label="Inventory Value"
                  value={`$${stats.totalValue.toFixed(2)}`}
                  description="Current total value"
                />
                <StatCard
                  icon={BarChart3}
                  label="Active Items"
                  value={stats.activeItems}
                  description={`${stats.activeItems > 0 ? 'Available for sale' : 'No active items'}`}
                />
              </div>

              {/* Items Table Section */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="space-y-4 w-full">
                      <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse"></div>
                      <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse"></div>
                      <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse"></div>
                    </div>
                  </div>
                ) : (
                  <ItemsTable items={items} onRefresh={fetchItems} />
                )}
              </div>

              {/* Empty State */}
              {!loading && items.length === 0 && (
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-12">
                  <div className="text-center space-y-4">
                    <div className="flex justify-center">
                      <div className="bg-indigo-100 dark:bg-indigo-900/30 p-4 rounded-full">
                        <Package className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      No items yet
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Start by adding your first item to your inventory
                    </p>
                  </div>
                </div>
              )}

              {/* Footer Spacing */}
              <div className="h-4"></div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
