import { useState, type FormEvent } from 'react';
import type { RoutePath } from '@/types';
import { validateResetPasswordForm } from '@/utils/validation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/FormFields';
import { DemoNotice } from '@/components/ui/Feedback';

export function ResetPasswordPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateResetPasswordForm(password, confirmPassword);
    setErrors(res.errors);
    if (!res.valid) return;
    setDone(true);
  };

  return (
    <div className="sp-band-tint py-14 sm:py-20 px-5 sm:px-8 min-h-[78vh] flex items-center">
      <div className="mx-auto w-full max-w-md border border-slate-200 bg-white shadow-[0_1px_2px_rgba(14,21,37,0.04),0_8px_24px_-16px_rgba(14,21,37,0.10)] rounded-xl p-7 sm:p-9 space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0E1525]">Set a new password</h1>
          <p className="mt-1.5 text-sm text-[#3A4458]">
            Choose a strong password with at least 8 characters.
          </p>
        </div>

        <DemoNotice>
          Frontend UI preview only — no password reset token is verified or updated without the backend.
        </DemoNotice>

        {done ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#BCEAD8] bg-[#ECFDF5] px-4 py-3 text-sm text-[#0A7A56]">
              Validation passed in preview mode. In production, the backend will update the hashed password and revoke active reset tokens.
            </div>
            <Button className="w-full" onClick={() => onNavigate('/login')}>
              Return to Sign In
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              id="reset-pw"
              label="New password"
              type="password"
              placeholder="Minimum 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
            <Input
              id="reset-confirm"
              label="Confirm new password"
              type="password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={errors.confirmPassword}
            />
            <Button type="submit" className="w-full" size="lg">
              Update Password
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
