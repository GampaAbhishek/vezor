'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/dashboard/Header';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { ItemsTable } from '@/components/dashboard/ItemsTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Package, Search, Filter, Download } from 'lucide-react';
import { Item } from '@/types';

interface User {
  id: string;
  email: string;
  name?: string;
}

export default function ItemsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [filteredItems, setFilteredItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetchUserData();
    fetchItems();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [items, searchTerm, filterStatus, filterCategory]);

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
        console.log("data",data);
        
        const allItems = data.data || [];
        setItems(allItems);

        // Extract unique categories
        const uniqueCategories = [...new Set(allItems.map((item: Item) => item.category))];
        setCategories(uniqueCategories as string[]);
      }
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = items;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((item) => item.status === filterStatus);
    }

    // Category filter
    if (filterCategory !== 'all') {
      filtered = filtered.filter((item) => item.category === filterCategory);
    }

    setFilteredItems(filtered);
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Category', 'Price', 'Status', 'Description'];
    const rows = filteredItems.map((item) => [
      item.name,
      item.category,
      item.price,
      item.status,
      item.description || '',
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `items-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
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
              {/* Page Header */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="bg-indigo-100 dark:bg-indigo-900/30 p-2 rounded-lg">
                    <Package className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
                    Inventory Management
                  </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  Manage and organize all your items in one place
                </p>
              </div>

              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Total Items</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
                    {items.length}
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Active</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-1">
                    {items.filter((i) => i.status === 'active').length}
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Inactive</p>
                  <p className="text-3xl font-bold text-slate-600 dark:text-slate-400 mt-1">
                    {items.filter((i) => i.status === 'inactive').length}
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Total Value</p>
                  <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">
                    ${items.reduce((sum, i) => sum + (i.price || 0), 0).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      Filters & Search
                    </h3>
                    <Button
                      onClick={exportToCSV}
                      variant="outline"
                      size="sm"
                      className="gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Export CSV
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="relative md:col-span-2">
                      <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                      <Input
                        placeholder="Search items by name or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-white dark:bg-slate-800"
                      />
                    </div>

                    {/* Status Filter */}
                    <Select
                      value={filterStatus}
                      onValueChange={(value: any) => setFilterStatus(value)}
                    >
                      <SelectTrigger className="bg-white dark:bg-slate-800">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Category Filter */}
                    <Select
                      value={filterCategory}
                      onValueChange={setFilterCategory}
                    >
                      <SelectTrigger className="bg-white dark:bg-slate-800">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Results Count */}
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Showing <span className="font-semibold">{filteredItems.length}</span> of{' '}
                    <span className="font-semibold">{items.length}</span> items
                  </div>
                </div>
              </div>

              {/* Items Table */}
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
                  <ItemsTable items={filteredItems} onRefresh={fetchItems} />
                )}
              </div>

              {/* Footer Spacing */}
              <div className="h-4"></div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
