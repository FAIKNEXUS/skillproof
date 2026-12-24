import { useState, type FormEvent } from 'react';
import type { RoutePath } from '@/types';
import { authService } from '@/services/authService';
import { useDemoState } from '@/hooks/useDemoState';
import { validateRegisterForm } from '@/utils/validation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/FormFields';
import { DemoNotice } from '@/components/ui/Feedback';

export function RegisterPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const { setPendingEmailVerification } = useDemoState();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = validateRegisterForm({ fullName, email, password, confirmPassword });
    setErrors(result.errors);
    if (!result.valid) return;

    await authService.registerStudent({ fullName, email, password });
    setPendingEmailVerification(email.trim());
    onNavigate('/verify-email');
  };

  return (
    <div className="sp-band-tint py-14 sm:py-20 px-5 sm:px-8 min-h-[78vh] flex items-center">
      <div className="mx-auto w-full max-w-md border border-slate-200 bg-white shadow-[0_1px_2px_rgba(14,21,37,0.04),0_8px_24px_-16px_rgba(14,21,37,0.10)] rounded-xl p-7 sm:p-9 space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0E1525]">
            Create a student account
          </h1>
          <p className="mt-1.5 text-sm text-[#3A4458]">
            Start with your basic credentials. Academic details and projects are added later during profile setup.
          </p>
        </div>

        <DemoNotice>
          Registration preview only. Passwords will be hashed server-side by FastAPI—no credentials are stored in this browser demo.
        </DemoNotice>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="reg-name"
            label="Full name"
            type="text"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
            autoComplete="name"
          />

          <Input
            id="reg-email"
            label="Email address"
            type="email"
            placeholder="name@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            autoComplete="email"
          />

          <Input
            id="reg-password"
            label="Password"
            type="password"
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            autoComplete="new-password"
          />

          <Input
            id="reg-confirm"
            label="Confirm password"
            type="password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={errors.confirmPassword}
            autoComplete="new-password"
          />

          <Button type="submit" className="w-full" size="lg">
            Create Student Account
          </Button>
        </form>

        <div className="pt-4 border-t border-[#E6E2DC] space-y-2 text-center text-xs text-[#3A4458]">
          <p>
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => onNavigate('/login')}
              className="font-medium text-[#5B4BFF] hover:underline cursor-pointer"
            >
              Sign in
            </button>
          </p>
          <p className="text-[#667085]">
            This form creates Student accounts only. Admin accounts require an invitation from an existing authorized administrator.
          </p>
        </div>
      </div>
    </div>
  );
}
