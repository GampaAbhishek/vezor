'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/dashboard/Header';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { User, Mail, Calendar, Edit2, Lock, LogOut, CheckCircle } from 'lucide-react';

interface UserProfile {
  _id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  console.log("user",user);
  
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/auth/me');
      console.log("Response:", response);
      
      if (!response.ok) {
        router.push('/auth/login');
        return;
      }
      const data = await response.json();
      setUser(data.data);
      setFormData({
        name: data.data.name || '',
        email: data.data.email || '',
      });
    } catch (error) {
      console.error('Error fetching user:', error);
      router.push('/auth/login');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.data);
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
        setEditOpen(false);
        setTimeout(() => setMessage(null), 3000);
      } else {
        setMessage({ type: 'error', text: 'Failed to update profile' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred' });
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      setSaving(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        }),
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Password changed successfully!' });
        setPasswordOpen(false);
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setTimeout(() => setMessage(null), 3000);
      } else {
        const data = await response.json();
        setMessage({ type: 'error', text: data.error || 'Failed to change password' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred' });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/auth/login');
    } catch (error) {
      console.error('Logout error:', error);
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
              {/* Page Header */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="bg-indigo-100 dark:bg-indigo-900/30 p-2 rounded-lg">
                    <User className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
                    Profile Settings
                  </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  Manage your account information and security settings
                </p>
              </div>

              {/* Success/Error Message */}
              {message && (
                <div
                  className={`rounded-lg border px-6 py-4 flex items-center gap-3 ${
                    message.type === 'success'
                      ? 'bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-800'
                      : 'bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-800'
                  }`}
                >
                  <CheckCircle
                    className={`h-5 w-5 ${
                      message.type === 'success'
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  />
                  <span
                    className={
                      message.type === 'success'
                        ? 'text-green-800 dark:text-green-300'
                        : 'text-red-800 dark:text-red-300'
                    }
                  >
                    {message.text}
                  </span>
                </div>
              )}

              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="space-y-4 w-full max-w-2xl">
                    <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse"></div>
                    <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse"></div>
                  </div>
                </div>
              ) : user ? (
                <div className="space-y-6">
                  {/* Profile Card */}
                  <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    {/* Header Background */}
                    <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>

                    {/* Profile Content */}
                    <div className="px-8 pb-8">
                      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 -mt-16 mb-8">
                        {/* Avatar & Basic Info */}
                        <div className="flex items-end gap-4">
                          <div className="h-32 w-32 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold border-4 border-white dark:border-slate-900 shadow-lg">
                            {user.name?.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <div className="pb-2">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                              {user.name}
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400">{user.email}</p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <Dialog open={editOpen} onOpenChange={setEditOpen}>
                            <DialogTrigger asChild>
                              <Button className="gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white">
                                <Edit2 className="h-4 w-4" />
                                Edit Profile
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Edit Profile</DialogTitle>
                                <DialogDescription>
                                  Update your profile information
                                </DialogDescription>
                              </DialogHeader>
                              <form onSubmit={handleProfileUpdate} className="space-y-4">
                                <div className="space-y-2">
                                  <Label htmlFor="name">Full Name</Label>
                                  <Input
                                    id="name"
                                    value={formData.name}
                                    onChange={(e) =>
                                      setFormData({ ...formData, name: e.target.value })
                                    }
                                    disabled={saving}
                                  />
                                  
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="email">Email</Label>
                                  <Input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) =>
                                      setFormData({ ...formData, email: e.target.value })
                                    }
                                    disabled={saving}
                                  />
                                </div>
                                <div className="flex gap-2 justify-end">
                                  <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setEditOpen(false)}
                                    disabled={saving}
                                  >
                                    Cancel
                                  </Button>
                                  <Button type="submit" disabled={saving}>
                                    {saving ? 'Saving...' : 'Save Changes'}
                                  </Button>
                                </div>
                              </form>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>

                      {/* Account Details */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                            <User className="h-4 w-4" />
                            <span className="text-sm font-medium">Full Name</span>
                          </div>
                          <p className="text-lg font-semibold text-slate-900 dark:text-white">
                            {user.name}
                          </p>
                        </div>

                        <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                            <Mail className="h-4 w-4" />
                            <span className="text-sm font-medium">Email Address</span>
                          </div>
                          <p className="text-lg font-semibold text-slate-900 dark:text-white break-all">
                            {user.email}
                          </p>
                        </div>

                        <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                            <Calendar className="h-4 w-4" />
                            <span className="text-sm font-medium">Member Since</span>
                          </div>
                          <p className="text-lg font-semibold text-slate-900 dark:text-white">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Security Settings */}
                  <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded-lg">
                          <Lock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                            Security & Password
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            Manage your password and security settings
                          </p>
                        </div>
                      </div>

                      <Dialog open={passwordOpen} onOpenChange={setPasswordOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline">Change Password</Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Change Password</DialogTitle>
                            <DialogDescription>
                              Enter your current password and choose a new one
                            </DialogDescription>
                          </DialogHeader>
                          <form onSubmit={handlePasswordChange} className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="currentPassword">Current Password</Label>
                              <Input
                                id="currentPassword"
                                type="password"
                                value={passwordData.currentPassword}
                                onChange={(e) =>
                                  setPasswordData({
                                    ...passwordData,
                                    currentPassword: e.target.value,
                                  })
                                }
                                disabled={saving}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="newPassword">New Password</Label>
                              <Input
                                id="newPassword"
                                type="password"
                                value={passwordData.newPassword}
                                onChange={(e) =>
                                  setPasswordData({
                                    ...passwordData,
                                    newPassword: e.target.value,
                                  })
                                }
                                disabled={saving}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="confirmPassword">Confirm Password</Label>
                              <Input
                                id="confirmPassword"
                                type="password"
                                value={passwordData.confirmPassword}
                                onChange={(e) =>
                                  setPasswordData({
                                    ...passwordData,
                                    confirmPassword: e.target.value,
                                  })
                                }
                                disabled={saving}
                              />
                            </div>
                            <div className="flex gap-2 justify-end">
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => setPasswordOpen(false)}
                                disabled={saving}
                              >
                                Cancel
                              </Button>
                              <Button type="submit" disabled={saving}>
                                {saving ? 'Updating...' : 'Update Password'}
                              </Button>
                            </div>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="bg-red-50 dark:bg-red-950/20 rounded-xl border border-red-200 dark:border-red-800/50 shadow-sm p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-red-900 dark:text-red-400">
                          Sign Out
                        </h3>
                        <p className="text-sm text-red-800 dark:text-red-300 mt-1">
                          Sign out from this device and all other sessions
                        </p>
                      </div>
                      <Button
                        onClick={handleLogout}
                        className="gap-2 bg-red-600 hover:bg-red-700 text-white"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </Button>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Footer Spacing */}
              <div className="h-4"></div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
