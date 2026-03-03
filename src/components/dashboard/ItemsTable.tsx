'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Edit2, Trash2, Package } from 'lucide-react';
import { Item } from '@/types';

interface ItemsTableProps {
  items: Item[];
  onRefresh: () => void;
}

export function ItemsTable({ items, onRefresh }: ItemsTableProps) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const itemData = {
      name: formData.get('name'),
      description: formData.get('description'),
      category: formData.get('category'),
      price: parseFloat(formData.get('price') as string),
      status: formData.get('status'),
    };

    try {
      const url = editingId ? `/api/items/${editingId}` : '/api/items';
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemData),
      });

      if (response.ok) {
        setOpen(false);
        setEditingId(null);
        onRefresh();
      }
    } catch (error) {
      console.error('Error saving item:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      const response = await fetch(`/api/items/${id}`, { method: 'DELETE' });
      if (response.ok) {
        onRefresh();
      }
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Your Items</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage your inventory</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              size="sm"
              onClick={() => setEditingId(null)}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add New Item
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="text-xl">
                {editingId ? '✏️ Edit Item' : '➕ Create New Item'}
              </DialogTitle>
              <DialogDescription>
                {editingId
                  ? 'Update the item details below.'
                  : 'Fill in the details to add a new item to your inventory.'}
              </DialogDescription>
            </DialogHeader>
            <ItemFormDialog
              itemId={editingId}
              onSubmit={handleSubmit}
              loading={loading}
              items={items}
              onClose={() => {
                setOpen(false);
                setEditingId(null);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-800">
                <th className="px-6 py-4 text-left font-semibold text-slate-700 dark:text-slate-300">Name</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700 dark:text-slate-300">Category</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700 dark:text-slate-300">Price</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700 dark:text-slate-300">Status</th>
                <th className="px-6 py-4 text-right font-semibold text-slate-700 dark:text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {items.map((item) => (
                <tr
                  key={item._id.toString()}
                  className="hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 transition-colors duration-150"
                >
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{item.name}</td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    <span className="inline-flex px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-medium">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-indigo-600 dark:text-indigo-400">
                    ${item.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                        item.status === 'active'
                          ? 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {item.status === 'active' ? '🟢' : '⭕'} {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingId(item._id.toString());
                          setOpen(true);
                        }}
                        className="hover:bg-indigo-50 dark:hover:bg-indigo-950/30"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(item._id.toString())}
                        className="hover:bg-red-600 dark:hover:bg-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {items.length === 0 && (
          <div className="text-center py-12">
            <div className="text-slate-400 dark:text-slate-500">
              <Package className="h-12 w-12 mx-auto mb-3 opacity-40" />
              <p className="font-medium">No items yet.</p>
              <p className="text-sm">Create your first item to get started.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ItemFormDialog({
  itemId,
  onSubmit,
  loading,
  items,
  onClose,
}: {
  itemId: string | null;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  loading: boolean;
  items: Item[];
  onClose: () => void;
}) {
  const item = itemId ? items.find((i) => i._id.toString() === itemId) : null;

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          defaultValue={item?.name}
          disabled={loading}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          name="description"
          defaultValue={item?.description}
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            name="category"
            defaultValue={item?.category}
            disabled={loading}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="price">Price</Label>
          <Input
            id="price"
            name="price"
            type="number"
            step="0.01"
            defaultValue={item?.price}
            disabled={loading}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select name="status" defaultValue={item?.status || 'active'}>
          <SelectTrigger id="status" disabled={loading}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={loading}
          className="hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          disabled={loading}
          className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
        >
          {loading ? 'Saving...' : itemId ? 'Update Item' : 'Create Item'}
        </Button>
      </div>
    </form>
  );
}
