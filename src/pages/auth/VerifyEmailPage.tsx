import { MailCheck } from 'lucide-react';
import type { RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { Button } from '@/components/ui/Button';
import { DemoNotice } from '@/components/ui/Feedback';

export function VerifyEmailPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const { pendingEmailVerification } = useDemoState();

  return (
    <div className="sp-band-tint py-14 sm:py-20 px-5 sm:px-8 min-h-[78vh] flex items-center">
      <div className="mx-auto w-full max-w-md border border-slate-200 bg-white shadow-[0_1px_2px_rgba(14,21,37,0.04),0_8px_24px_-16px_rgba(14,21,37,0.10)] rounded-xl p-7 sm:p-9 space-y-5 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1EFFD] text-[#5B4BFF]">
          <MailCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0E1525]">Verify your email</h1>
          <p className="mt-2 text-sm text-[#3A4458] leading-relaxed">
            In production, a verification link is sent to{' '}
            <span className="font-medium text-[#0E1525]">{pendingEmailVerification}</span>.
          </p>
        </div>

        <DemoNotice className="text-left">
          Screen preview only — no email was transmitted because the FastAPI email service is not connected yet.
        </DemoNotice>

        <div className="flex flex-col gap-2.5 pt-2">
          <Button onClick={() => onNavigate('/student/dashboard')}>
            Preview Student Dashboard
          </Button>
          <Button variant="outline" onClick={() => onNavigate('/login')}>
            Return to Sign In
          </Button>
        </div>
      </div>
    </div>
  );
}
