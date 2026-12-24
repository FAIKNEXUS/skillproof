import { Lock, Shield } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { DemoNotice } from '@/components/ui/Feedback';
import { API_CONFIG, EVALUATION_WEIGHTS } from '@/utils/constants';

export function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
          Platform Settings & Security Architecture
        </h1>
        <p className="mt-1 text-sm text-[#3A4458]">
          Reference configuration showing backend integration status and enforced security principles.
        </p>
      </div>

      <DemoNotice>
        Sensitive credentials, AI API keys, and invitation tokens are managed solely via backend environment variables—never in browser UI settings.
      </DemoNotice>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEEBFF] text-[#5B4BFF]">
              <Shield className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              Admin Access Policy
            </h2>
          </div>
          <p className="text-sm text-[#3A4458] leading-relaxed">
            Admin accounts cannot be self-registered. New admin accounts require a signed invitation issued by an already authorized admin and validated by the FastAPI backend.
          </p>
          <p className="text-xs text-[#6B7487] pt-3 border-t border-[#F3F1EE]">
            API connection mode:{' '}
            <span className="font-mono font-medium text-[#0E1525]">
              {API_CONFIG.isBackendConnected
                ? `Connected (${API_CONFIG.baseUrl})`
                : 'Frontend Demonstration Mode (VITE_API_BASE_URL not set)'}
            </span>
          </p>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F3F1EE] text-[#0E1525]">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              Sandbox & Evaluation Defaults
            </h2>
          </div>
          <dl className="space-y-2.5 text-sm divide-y divide-[#F3F1EE]">
            <div className="flex justify-between py-2">
              <dt className="text-[#6B7487]">Hidden automated tests</dt>
              <dd className="font-mono font-semibold text-[#5B4BFF] tabular-nums">
                {EVALUATION_WEIGHTS.hiddenTests}%
              </dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-[#6B7487]">AI code-quality review</dt>
              <dd className="font-mono font-semibold text-[#0E1525] tabular-nums">
                {EVALUATION_WEIGHTS.aiCodeQuality}%
              </dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-[#6B7487]">Follow-up interview (~5 min)</dt>
              <dd className="font-mono font-semibold text-[#12A26B] tabular-nums">
                {EVALUATION_WEIGHTS.followUpInterview}%
              </dd>
            </div>
            <div className="flex justify-between pt-2.5">
              <dt className="text-[#6B7487]">Code execution isolation</dt>
              <dd className="font-medium text-[#0E1525]">Docker container (planned)</dd>
            </div>
          </dl>
        </Card>
      </div>

      <Card className="space-y-3">
        <h2 className="font-display text-base font-semibold text-[#0E1525]">
          Planned Security Controls
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-[#3A4458] list-disc pl-5">
          <li>Password hashing with Argon2/bcrypt on the backend only</li>
          <li>Server-side RBAC preventing students from changing roles or scores</li>
          <li>Hidden test suites isolated from all student-facing API responses</li>
          <li>Container CPU, memory, timeout, and filesystem restrictions for student code</li>
          <li>Audit logging for assessment edits, publications, and review decisions</li>
          <li>Public profile allow-listing excluding email, code, and interview answers</li>
        </ul>
      </Card>
    </div>
  );
}
