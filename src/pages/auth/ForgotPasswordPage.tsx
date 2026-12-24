import { useState, type FormEvent } from 'react';
import type { RoutePath } from '@/types';
import { authService } from '@/services/authService';
import { validateForgotPasswordForm } from '@/utils/validation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/FormFields';
import { DemoNotice } from '@/components/ui/Feedback';

export function ForgotPasswordPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = validateForgotPasswordForm(email);
    setError(res.errors.email);
    if (!res.valid) return;

    const apiRes = await authService.requestPasswordReset(email);
    setSubmittedMessage(apiRes.message);
  };

  return (
    <div className="sp-band-tint py-14 sm:py-20 px-5 sm:px-8 min-h-[78vh] flex items-center">
      <div className="mx-auto w-full max-w-md border border-slate-200 bg-white shadow-[0_1px_2px_rgba(14,21,37,0.04),0_8px_24px_-16px_rgba(14,21,37,0.10)] rounded-xl p-7 sm:p-9 space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0E1525]">Forgot password</h1>
          <p className="mt-1.5 text-sm text-[#3A4458]">
            Enter your account email to preview the password reset workflow.
          </p>
        </div>

        <DemoNotice>
          Tokenized reset links will be generated and emailed strictly by the backend service once connected.
        </DemoNotice>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="forgot-email"
            label="Email address"
            type="email"
            placeholder="name@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
          />

          {submittedMessage ? (
            <div className="rounded-2xl border border-[#E6E2DC] bg-white p-4 text-xs text-[#3A4458] space-y-2">
              <p>{submittedMessage}</p>
              <button
                type="button"
                onClick={() => onNavigate('/reset-password')}
                className="font-medium text-[#5B4BFF] hover:underline cursor-pointer"
              >
                Preview Password Reset Screen
              </button>
            </div>
          ) : null}

          <Button type="submit" className="w-full" size="lg">
            Send Reset Link
          </Button>
        </form>

        <div className="pt-4 border-t border-[#E6E2DC] text-center text-xs">
          <button
            type="button"
            onClick={() => onNavigate('/login')}
            className="font-medium text-[#3A4458] hover:text-[#0E1525] cursor-pointer"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
