import Link from 'next/link';
import { LoginForm } from '@/components/forms/LoginForm';

export const metadata = {
  title: 'Login | Vezor',
  description: 'Sign in to your Vezor account',
};

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold text-white">Welcome back</h1>
        <p className="text-slate-400">Sign in to your Vezor account</p>
      </div>

      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
        <LoginForm />
      </div>

      <p className="text-center text-sm text-slate-400">
        Don't have an account?{' '}
        <Link
          href="/auth/register"
          className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
