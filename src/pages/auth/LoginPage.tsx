import { useState, type FormEvent } from 'react';
import type { RoutePath } from '@/types';
import { authService } from '@/services/authService';
import { validateLoginForm } from '@/utils/validation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/FormFields';
import { DemoNotice } from '@/components/ui/Feedback';

export function LoginPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = validateLoginForm(email, password);
    setErrors(result.errors);
    if (!result.valid) return;

    const response = await authService.login({ email, password });
    setFeedback(response.message);
  };

  return (
    <div className="sp-band-tint py-14 sm:py-20 px-5 sm:px-8 min-h-[78vh] flex items-center">
      <div className="mx-auto w-full max-w-md border border-slate-200 bg-white shadow-[0_1px_2px_rgba(14,21,37,0.04),0_8px_24px_-16px_rgba(14,21,37,0.10)] rounded-xl p-7 sm:p-9 space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0E1525]">Sign in to SkillProof</h1>
          <p className="mt-1.5 text-sm text-[#3A4458]">
            Access your assessments, results, and private Skill Profile settings.
          </p>
        </div>

        <DemoNotice>
          Frontend foundation preview: real authentication will be enforced by FastAPI using hashed passwords and secure server-side sessions.
        </DemoNotice>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="login-email"
            label="Email address"
            type="email"
            placeholder="name@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            autoComplete="email"
          />

          <Input
            id="login-password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            autoComplete="current-password"
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/forgot-password')}
              className="text-xs font-medium text-[#5B4BFF] hover:underline cursor-pointer"
            >
              Forgot password?
            </button>
          </div>

          {feedback ? (
            <div className="rounded-2xl border border-[#E6E2DC] bg-white px-4 py-3 text-xs text-[#3A4458] space-y-2">
              <p>{feedback}</p>
              <button
                type="button"
                onClick={() => onNavigate('/student/dashboard')}
                className="font-medium text-[#5B4BFF] hover:underline cursor-pointer"
              >
                Continue to Student Dashboard Preview
              </button>
            </div>
          ) : null}

          <Button type="submit" className="w-full" size="lg">
            Sign In
          </Button>
        </form>

        <div className="pt-4 border-t border-[#E6E2DC] space-y-3 text-center text-xs text-[#3A4458]">
          <p>
            New student?{' '}
            <button
              type="button"
              onClick={() => onNavigate('/register')}
              className="font-medium text-[#5B4BFF] hover:underline cursor-pointer"
            >
              Create a student account
            </button>
          </p>
          <p className="text-[#667085]">
            Admin accounts are invitation-only and cannot be registered publicly.
          </p>
        </div>
      </div>
    </div>
  );
}
