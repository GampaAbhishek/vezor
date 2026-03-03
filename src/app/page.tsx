'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getAuthToken } from '@/lib/auth';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        const token = await getAuthToken();
        
        setIsAuthenticated(!!token);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (isAuthenticated) {
    // Redirect to dashboard on client side
    if (typeof window !== 'undefined') {
      window.location.href = '/dashboard';
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="text-center max-w-xl">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-6">
          Vezor Dashboard
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          A production-ready SaaS dashboard built with Next.js 15, MongoDB, and shadcn/ui. Beautiful, fast, and ready to deploy.
        </p>
        <p className="text-sm text-gray-400 mb-12">
          Built following SOLID principles with TypeScript for maximum code quality and developer experience.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link href="/auth/login">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
              Sign In
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button size="lg" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
              Create Account
            </Button>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8">
          <div className="text-left">
            <div className="text-2xl font-bold text-indigo-400 mb-2">⚡</div>
            <h3 className="font-semibold text-white mb-2">Fast & Modern</h3>
            <p className="text-sm text-gray-400">Built on Next.js 15 with App Router for maximum performance</p>
          </div>
          <div className="text-left">
            <div className="text-2xl font-bold text-indigo-400 mb-2">🔒</div>
            <h3 className="font-semibold text-white mb-2">Secure</h3>
            <p className="text-sm text-gray-400">JWT authentication with bcrypt password hashing</p>
          </div>
          <div className="text-left">
            <div className="text-2xl font-bold text-indigo-400 mb-2">🎨</div>
            <h3 className="font-semibold text-white mb-2">Beautiful</h3>
            <p className="text-sm text-gray-400">shadcn/ui components with TailwindCSS styling</p>
          </div>
        </div>
      </div>
    </div>
  );
}

