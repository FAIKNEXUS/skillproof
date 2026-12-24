import { useState } from 'react';
import { useDemoState } from '@/hooks/useDemoState';
import { Card } from '@/components/ui/Card';
import { StatusChip } from '@/components/ui/StatusChip';
import { DemoNotice } from '@/components/ui/Feedback';

export function AdminStudentsPage() {
  const { adminStudents } = useDemoState();
  const [search, setSearch] = useState('');

  const filtered = adminStudents.filter((stu) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      stu.fullName.toLowerCase().includes(q) ||
      stu.college.toLowerCase().includes(q) ||
      stu.department.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
            Students
          </h1>
          <p className="mt-1 text-sm text-[#3A4458]">
            Directory preview with masked contact details and profile visibility state.
          </p>
        </div>
        <input
          type="search"
          placeholder="Search students or colleges..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search students"
          className="rounded-full border border-[#E6E2DC] bg-white px-4 py-2 text-sm text-[#0E1525] placeholder:text-[#667085] w-full sm:w-64 focus-visible:outline-2 focus-visible:outline-[#5B4BFF]"
        />
      </div>

      <DemoNotice>
        Sample demonstration records only. Real student email addresses remain masked unless required by backend-authorized administrative policy.
      </DemoNotice>

      <Card padded={false} className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FBFAF8] border-b border-[#E6E2DC] text-xs font-semibold text-[#667085]">
              <tr>
                <th className="px-5 py-3.5">Student</th>
                <th className="px-5 py-3.5">College & Department</th>
                <th className="px-5 py-3.5 text-right">Submissions</th>
                <th className="px-5 py-3.5 text-right">Completed</th>
                <th className="px-5 py-3.5">Profile</th>
                <th className="px-5 py-3.5 text-right">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F1EE]">
              {filtered.map((stu) => (
                <tr key={stu.id} className="hover:bg-[#FBFAF8] transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-[#0E1525]">{stu.fullName}</p>
                    <p className="text-xs text-[#667085] font-mono">{stu.emailMasked}</p>
                  </td>
                  <td className="px-5 py-3.5 text-[#3A4458]">
                    <p className="text-sm text-[#0E1525]">{stu.college}</p>
                    <p className="text-xs text-[#667085]">
                      {stu.department} · Class of {stu.academicYear}
                    </p>
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#3A4458]">
                    {stu.submissionsCount}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#0E1525]">
                    {stu.completedCount}
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusChip tone={stu.profileVisibility === 'public' ? 'positive' : 'neutral'}>
                      {stu.profileVisibility}
                    </StatusChip>
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs tabular-nums text-[#667085]">
                    {stu.joinedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
