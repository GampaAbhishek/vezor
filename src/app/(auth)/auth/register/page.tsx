import Link from 'next/link';
import { RegisterForm } from '@/components/forms/RegisterForm';

export const metadata = {
  title: 'Register | Vezor',
  description: 'Create a new Vezor account',
};

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold text-white">Create account</h1>
        <p className="text-slate-400">Sign up to start using Vezor</p>
      </div>

      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
        <RegisterForm />
      </div>

      <p className="text-center text-sm text-slate-400">
        Already have an account?{' '}
        <Link
          href="/auth/login"
          className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
