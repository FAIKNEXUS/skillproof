import type {
  AdminStudentSummary,
  Assessment,
  ReviewQueueItem,
  StudentProfile,
  SubmissionRecord,
} from '@/types';
import { ASSET_IMAGES } from './constants';

/**
 * DEMONSTRATION PREVIEW DATA ONLY.
 * These records power the interactive frontend foundation preview before the
 * FastAPI + PostgreSQL + Docker execution backend is connected.
 * They do not represent real students, live executions, or verified credentials.
 */

export const DEMO_ASSESSMENTS: Assessment[] = [
  {
    id: 'asmt-rate-limiter',
    slug: 'token-bucket-rate-limiter-bugfix',
    title: 'Fix Token Bucket Rate Limiter Edge Cases',
    type: 'bug_fixing',
    difficulty: 'intermediate',
    supportedLanguages: ['Python', 'TypeScript', 'JavaScript', 'Java'],
    estimatedDurationMinutes: 45,
    shortDescription:
      'Diagnose and repair refill drift, negative token balances, and burst-cap violations in an existing rate limiter module.',
    problemStatement:
      'An API gateway module ships a token-bucket rate limiter that drops legitimate bursts and permits extra requests after idle intervals. Inspect the provided implementation, identify the three defects in timestamp handling and capacity clamping, and update the module so every request decision matches the specification.',
    requirements: [
      'Refill tokens proportionally to elapsed seconds without resetting fractional remainder.',
      'Clamp stored tokens strictly between 0 and max_capacity.',
      'Reject requests cleanly when available tokens are below cost without deducting partial credit.',
      'Handle non-monotonic clock input safely by ignoring negative elapsed durations.',
    ],
    evaluationNotes:
      'Evaluated in an isolated sandbox using hidden timing, boundary, and concurrency-style sequences (50%), AI code-quality review (20%), and a 5-minute follow-up interview referencing your submitted diff (30%).',
    status: 'published',
    skillsTested: ['Edge-Case Debugging', 'State Management', 'Algorithmic Accuracy', 'API Reliability'],
    updatedAt: '2026-11-18',
    starterCode: {
      Python: `class TokenBucketLimiter:
    def __init__(self, capacity: float, refill_rate: float):
        self.capacity = capacity
        self.refill_rate = refill_rate
        self.tokens = capacity
        self.last_checked = 0.0

    def allow_request(self, timestamp: float, cost: float = 1.0) -> bool:
        elapsed = timestamp - self.last_checked
        # Defect 1: elapsed can be negative on out-of-order timestamps
        self.tokens = self.tokens + elapsed * self.refill_rate
        # Defect 2: missing upper bound clamp to self.capacity
        self.last_checked = timestamp

        # Defect 3: deducts cost even when request is denied
        self.tokens -= cost
        return self.tokens >= 0
`,
      TypeScript: `export class TokenBucketLimiter {
  private tokens: number;
  private lastChecked = 0;

  constructor(
    private readonly capacity: number,
    private readonly refillRate: number
  ) {
    this.tokens = capacity;
  }

  allowRequest(timestamp: number, cost = 1): boolean {
    const elapsed = timestamp - this.lastChecked;
    // Defect 1: handle negative elapsed durations
    this.tokens = this.tokens + elapsed * this.refillRate;
    // Defect 2: clamp to capacity
    this.lastChecked = timestamp;

    // Defect 3: prevent deducting cost when denied
    this.tokens -= cost;
    return this.tokens >= 0;
  }
}
`,
      JavaScript: `export class TokenBucketLimiter {
  constructor(capacity, refillRate) {
    this.capacity = capacity;
    this.refillRate = refillRate;
    this.tokens = capacity;
    this.lastChecked = 0;
  }

  allowRequest(timestamp, cost = 1) {
    const elapsed = timestamp - this.lastChecked;
    // Defect 1: negative elapsed clock protection missing
    this.tokens = this.tokens + elapsed * this.refillRate;
    // Defect 2: capacity clamp missing
    this.lastChecked = timestamp;

    // Defect 3: deducts tokens on rejected request
    this.tokens -= cost;
    return this.tokens >= 0;
  }
}
`,
      Java: `public class TokenBucketLimiter {
    private final double capacity;
    private final double refillRate;
    private double tokens;
    private double lastChecked = 0.0;

    public TokenBucketLimiter(double capacity, double refillRate) {
        this.capacity = capacity;
        this.refillRate = refillRate;
        this.tokens = capacity;
    }

    public boolean allowRequest(double timestamp, double cost) {
        double elapsed = timestamp - this.lastChecked;
        // Defect 1 & 2: guard elapsed and clamp tokens to capacity
        this.tokens += elapsed * this.refillRate;
        this.lastChecked = timestamp;

        // Defect 3: deduct only when allowed
        this.tokens -= cost;
        return this.tokens >= 0;
    }
}
`,
      'C++': `class TokenBucketLimiter {
  double capacity;
  double refillRate;
  double tokens;
  double lastChecked = 0.0;

public:
  TokenBucketLimiter(double cap, double rate)
      : capacity(cap), refillRate(rate), tokens(cap) {}

  bool allowRequest(double timestamp, double cost = 1.0) {
    double elapsed = timestamp - lastChecked;
    tokens += elapsed * refillRate;
    lastChecked = timestamp;
    tokens -= cost;
    return tokens >= 0.0;
  }
};
`,
    },
    sampleTests: [
      {
        id: 't1',
        name: 'Initial burst within capacity',
        input: 'capacity=3, refill=1/s, calls=[(0,1), (0,1), (0,1), (0,1)]',
        expectedOutput: '[true, true, true, false]',
        explanation: 'First three calls succeed; fourth call is denied without driving tokens negative.',
      },
      {
        id: 't2',
        name: 'Idle refill clamps to capacity',
        input: 'capacity=2, refill=5/s, calls=[(0,2), (10,1), (10,1), (10,1)]',
        expectedOutput: '[true, true, true, false]',
        explanation: 'After 10 idle seconds, bucket refills to max capacity of 2, never 50.',
      },
      {
        id: 't3',
        name: 'Denied request does not consume tokens',
        input: 'capacity=2, refill=0/s, calls=[(0,3), (0,2)]',
        expectedOutput: '[false, true]',
        explanation: 'Cost 3 exceeds capacity so it is rejected, leaving both tokens available for cost 2.',
      },
    ],
    adminHiddenTestSummaries: [
      { id: 'h1', name: 'Out-of-order clock drift', category: 'Boundary', weightPoints: 15, note: 'Stored server-side only.' },
      { id: 'h2', name: 'Fractional refill precision', category: 'Precision', weightPoints: 15, note: 'Stored server-side only.' },
      { id: 'h3', name: 'Long idle burst stress sequence', category: 'Correctness', weightPoints: 20, note: 'Stored server-side only.' },
    ],
  },
  {
    id: 'asmt-rest-tasks',
    slug: 'task-queue-rest-api',
    title: 'Build a Validated Task Queue Service',
    type: 'build_from_scratch',
    difficulty: 'intermediate',
    supportedLanguages: ['Python', 'TypeScript', 'JavaScript'],
    estimatedDurationMinutes: 75,
    shortDescription:
      'Design and implement an in-memory task submission service supporting status transitions, priority sorting, and input validation.',
    problemStatement:
      'Build a clean service class managing engineering tasks with strict state transitions (pending -> running -> completed or failed). Validate payloads defensively, prevent illegal backward transitions, and return deterministic priority-ordered listings.',
    requirements: [
      'Reject empty titles, invalid priorities, and duplicate task IDs with structured error messages.',
      'Enforce one-way lifecycle transitions without silently overwriting completed records.',
      'Return pending tasks sorted by priority (high, medium, low) then creation sequence.',
      'Keep methods decoupled from I/O so automated tests can invoke the service cleanly.',
    ],
    evaluationNotes:
      'Assesses validation hygiene, API contract consistency, clean error handling, and ability to defend transition rules during the follow-up interview.',
    status: 'published',
    skillsTested: ['API Design', 'Input Validation', 'Data Modeling', 'Error Handling'],
    updatedAt: '2026-12-01',
    starterCode: {
      Python: `from dataclasses import dataclass
from typing import List, Optional

@dataclass
class TaskItem:
    task_id: str
    title: str
    priority: str  # "high" | "medium" | "low"
    status: str = "pending"

class TaskQueueService:
    def __init__(self) -> None:
        self._tasks: dict[str, TaskItem] = {}

    def create_task(self, task_id: str, title: str, priority: str) -> TaskItem:
        # Implement validation and storage
        raise NotImplementedError

    def transition(self, task_id: str, next_status: str) -> TaskItem:
        # Enforce allowed lifecycle transitions
        raise NotImplementedError

    def list_pending(self) -> List[TaskItem]:
        # Return pending tasks ordered by priority, then creation order
        raise NotImplementedError
`,
      TypeScript: `export type TaskPriority = 'high' | 'medium' | 'low';
export type TaskStatus = 'pending' | 'running' | 'completed' | 'failed';

export interface TaskItem {
  taskId: string;
  title: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdOrder: number;
}

export class TaskQueueService {
  private readonly tasks = new Map<string, TaskItem>();

  createTask(taskId: string, title: string, priority: TaskPriority): TaskItem {
    // Implement validation and creation
    throw new Error('Not implemented');
  }

  transition(taskId: string, nextStatus: TaskStatus): TaskItem {
    // Enforce lifecycle transitions
    throw new Error('Not implemented');
  }

  listPending(): TaskItem[] {
    // Return pending tasks ordered by priority then createdOrder
    throw new Error('Not implemented');
  }
}
`,
      JavaScript: `export class TaskQueueService {
  constructor() {
    this.tasks = new Map();
  }

  createTask(taskId, title, priority) {
    throw new Error('Not implemented');
  }

  transition(taskId, nextStatus) {
    throw new Error('Not implemented');
  }

  listPending() {
    throw new Error('Not implemented');
  }
}
`,
      Java: '// Language not enabled for this assessment.',
      'C++': '// Language not enabled for this assessment.',
    },
    sampleTests: [
      {
        id: 'tq1',
        name: 'Priority ordering preserves FIFO tie-break',
        input: 'create(a,low), create(b,high), create(c,high)',
        expectedOutput: '[b, c, a]',
        explanation: 'High priority tasks precede low priority; equal priorities preserve creation order.',
      },
      {
        id: 'tq2',
        name: 'Blocks illegal completed -> running transition',
        input: 'transition(b, running), transition(b, completed), transition(b, running)',
        expectedOutput: 'Throws InvalidTransitionError',
        explanation: 'Terminal states cannot be reverted back to active states.',
      },
    ],
    adminHiddenTestSummaries: [
      { id: 'tqh1', name: 'Duplicate ID rejection', category: 'Validation', weightPoints: 15, note: 'Server-side only.' },
      { id: 'tqh2', name: 'All invalid transition matrix', category: 'State Machine', weightPoints: 20, note: 'Server-side only.' },
      { id: 'tqh3', name: 'Unicode whitespace title handling', category: 'Sanitization', weightPoints: 15, note: 'Server-side only.' },
    ],
  },
  {
    id: 'asmt-pagination',
    slug: 'cursor-pagination-bugfix',
    title: 'Repair Off-by-One Errors in Cursor Pagination',
    type: 'bug_fixing',
    difficulty: 'beginner',
    supportedLanguages: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++'],
    estimatedDurationMinutes: 35,
    shortDescription:
      'Eliminate duplicate items across page boundaries and correctly report the hasNext flag for empty and exact-multiple datasets.',
    problemStatement:
      'A feed endpoint returns overlapping rows when clients follow nextCursor and falsely sets hasNext=true on the final page. Correct the slicing boundaries and cursor generation logic.',
    requirements: [
      'Return zero duplicate records across consecutive paginated fetches.',
      'Set nextCursor to null when no additional rows remain.',
      'Handle empty lists and page sizes larger than the dataset safely.',
    ],
    evaluationNotes:
      'Focuses on careful boundary reasoning, readable helper logic, and concise explanation of why the original cursor drifted.',
    status: 'published',
    skillsTested: ['Boundary Logic', 'Debugging', 'Data Structures'],
    updatedAt: '2026-10-29',
    starterCode: {
      Python: `def paginate(items: list[dict], limit: int, after_id: str | None = None) -> dict:
    start_idx = 0
    if after_id is not None:
        for i, item in enumerate(items):
            if item["id"] == after_id:
                start_idx = i  # Bug: includes cursor item again
                break
    window = items[start_idx : start_idx + limit]
    has_next = start_idx + limit <= len(items)  # Bug: <= triggers on exact multiple
    next_cursor = window[-1]["id"] if window else None
    return {"items": window, "has_next": has_next, "next_cursor": next_cursor}
`,
      JavaScript: `export function paginate(items, limit, afterId = null) {
  let startIdx = 0;
  if (afterId !== null) {
    const found = items.findIndex((item) => item.id === afterId);
    if (found !== -1) startIdx = found; // Bug: should advance past cursor
  }
  const window = items.slice(startIdx, startIdx + limit);
  const hasNext = startIdx + limit <= items.length; // Bug: exact boundary
  const nextCursor = window.length > 0 ? window[window.length - 1].id : null;
  return { items: window, hasNext, nextCursor };
}
`,
      TypeScript: `export interface FeedItem { id: string; label: string; }

export function paginate(items: FeedItem[], limit: number, afterId: string | null = null) {
  let startIdx = 0;
  if (afterId !== null) {
    const found = items.findIndex((item) => item.id === afterId);
    if (found !== -1) startIdx = found; // Bug: overlaps last item
  }
  const window = items.slice(startIdx, startIdx + limit);
  const hasNext = startIdx + limit <= items.length; // Bug: off-by-one
  const nextCursor = window.length > 0 ? window[window.length - 1].id : null;
  return { items: window, hasNext, nextCursor };
}
`,
      Java: `// Starter template mirrors boundary defects for cursor slicing.`,
      'C++': `// Starter template mirrors boundary defects for cursor slicing.`,
    },
    sampleTests: [
      {
        id: 'p1',
        name: 'Exact multiple page size',
        input: 'items=[1,2,3,4], limit=2, after_id="2"',
        expectedOutput: 'items=[3,4], has_next=false, next_cursor=null',
        explanation: 'Returning the final exact chunk must report has_next=false and clear the cursor.',
      },
      {
        id: 'p2',
        name: 'Empty dataset',
        input: 'items=[], limit=5, after_id=null',
        expectedOutput: 'items=[], has_next=false, next_cursor=null',
        explanation: 'Empty input should return cleanly without index errors.',
      },
    ],
    adminHiddenTestSummaries: [
      { id: 'ph1', name: 'Unknown cursor ID fallback', category: 'Edge Case', weightPoints: 20, note: 'Server-side only.' },
      { id: 'ph2', name: 'Single-item pages', category: 'Boundary', weightPoints: 30, note: 'Server-side only.' },
    ],
  },
  {
    id: 'asmt-log-aggregator',
    slug: 'structured-log-aggregator',
    title: 'Build a Streaming Log Window Aggregator',
    type: 'build_from_scratch',
    difficulty: 'advanced',
    supportedLanguages: ['Python', 'C++', 'Java', 'TypeScript'],
    estimatedDurationMinutes: 90,
    shortDescription:
      'Aggregate structured error events over sliding time windows with bounded memory usage and predictable latency.',
    problemStatement:
      'Implement an aggregator that ingests timestamped log entries, evicts expired records outside the retention window, and computes per-service error rates without retaining unbounded history.',
    requirements: [
      'Maintain bounded memory relative to the active window size.',
      'Calculate accurate error ratios per service identifier.',
      'Ignore malformed log lines and track skipped count transparently.',
      'Support late-arriving entries inside the active window boundary.',
    ],
    evaluationNotes:
      'Targets algorithmic trade-offs, memory bounds, and clear articulation of eviction complexity during the follow-up interview.',
    status: 'published',
    skillsTested: ['Performance', 'Sliding Windows', 'Memory Safety', 'System Thinking'],
    updatedAt: '2026-12-12',
    starterCode: {
      Python: `from collections import deque

class LogWindowAggregator:
    def __init__(self, window_seconds: int) -> None:
        self.window_seconds = window_seconds
        self.events = deque()
        self.skipped = 0

    def ingest(self, record: dict) -> None:
        # Validate, evict expired entries, and update aggregates
        raise NotImplementedError

    def summary(self, now_ts: int) -> dict:
        # Return error counts and ratios per service
        raise NotImplementedError
`,
      TypeScript: `export class LogWindowAggregator {
  constructor(private readonly windowSeconds: number) {}

  ingest(record: unknown): void {
    throw new Error('Not implemented');
  }

  summary(nowTs: number): Record<string, { total: number; errors: number; errorRate: number }> {
    throw new Error('Not implemented');
  }
}
`,
      Java: `// Starter Java template for LogWindowAggregator`,
      'C++': `// Starter C++ template for LogWindowAggregator`,
      JavaScript: '// Language not enabled for this assessment.',
    },
    sampleTests: [
      {
        id: 'la1',
        name: 'Evicts expired records outside window',
        input: 'window=60s, logs=[{ts:0,svc:"auth",lvl:"error"}, {ts:75,svc:"auth",lvl:"info"}], now=75',
        expectedOutput: 'auth: total=1, errors=0, errorRate=0.0',
        explanation: 'The error event at ts=0 expired once now reached 75.',
      },
    ],
    adminHiddenTestSummaries: [
      { id: 'lah1', name: '100k record eviction complexity', category: 'Performance', weightPoints: 25, note: 'Server-side only.' },
      { id: 'lah2', name: 'Malformed payload resilience', category: 'Reliability', weightPoints: 25, note: 'Server-side only.' },
    ],
  },
  {
    id: 'asmt-auth-parser',
    slug: 'rbac-policy-evaluator-draft',
    title: 'Fix Role Scope Inheritance in Policy Engine',
    type: 'bug_fixing',
    difficulty: 'advanced',
    supportedLanguages: ['Python', 'TypeScript', 'Java'],
    estimatedDurationMinutes: 60,
    shortDescription:
      'Resolve precedence bugs between explicit deny rules and inherited role permissions in a compact RBAC evaluator.',
    problemStatement:
      'Draft assessment currently under author review. Covers explicit-deny precedence, circular role inheritance detection, and least-privilege evaluation.',
    requirements: [
      'Explicit deny must always override allow regardless of inheritance depth.',
      'Detect circular role graphs safely without stack overflow.',
    ],
    evaluationNotes: 'Draft — not yet visible in the student catalog until published by an admin.',
    status: 'draft',
    skillsTested: ['Security Thinking', 'Graph Traversal', 'Debugging'],
    updatedAt: '2026-12-19',
    starterCode: {
      Python: '# Draft assessment starter code',
      TypeScript: '// Draft assessment starter code',
      Java: '// Draft assessment starter code',
      JavaScript: '// Not enabled',
      'C++': '// Not enabled',
    },
    sampleTests: [],
    adminHiddenTestSummaries: [
      { id: 'rb1', name: 'Cycle detection in role graph', category: 'Security', weightPoints: 25, note: 'Draft hidden test.' },
    ],
  },
];

export const DEMO_SUBMISSIONS: SubmissionRecord[] = [
  {
    id: 'sub-demo-001',
    assessmentId: 'asmt-pagination',
    assessmentTitle: 'Repair Off-by-One Errors in Cursor Pagination',
    studentId: 'stu-demo-ananya',
    studentName: 'Ananya Rao (Demo)',
    language: 'Python',
    status: 'completed',
    startedAt: '2026-12-04 14:12',
    submittedAt: '2026-12-04 14:41',
    codePreview: `def paginate(items, limit, after_id=None):
    start_idx = 0
    if after_id is not None:
        for i, item in enumerate(items):
            if item["id"] == after_id:
                start_idx = i + 1
                break
    window = items[start_idx : start_idx + limit]
    has_next = start_idx + limit < len(items)
    next_cursor = window[-1]["id"] if (has_next and window) else None
    return {"items": window, "has_next": has_next, "next_cursor": next_cursor}`,
    evaluation: {
      hiddenTestsScore: 46,
      hiddenTestsMax: 50,
      hiddenTestsPassed: 9,
      hiddenTestsTotal: 10,
      aiCodeQualityScore: 17,
      aiCodeQualityMax: 20,
      aiQualitySummary:
        'Clean, direct fix with clear boundary semantics. One missed case when limit equals zero, which could be guarded early.',
      aiQualityStrengths: [
        'Eliminated overlap cleanly by advancing index past the matched cursor.',
        'Returned null next_cursor on exact-multiple terminal pages.',
        'Minimal diff preserving original function contract and readability.',
      ],
      aiQualityImprovements: [
        'Guard explicitly against non-positive limit values.',
        'Handle unknown cursor identifiers according to API error contract.',
      ],
      followUpInterviewScore: 26,
      followUpInterviewMax: 30,
      followUpSummary:
        'Student clearly articulated why <= produced false positives on exact-multiple datasets and proposed an indexed lookup trade-off for larger feeds.',
      totalScore: 89,
      confidenceLevel: 'high',
      followUpQuestions: [
        {
          question: 'Why did you guard next_cursor with both has_next and window?',
          focusArea: 'Edge-Case Reasoning',
          studentResponsePreview:
            'If a page is empty, indexing window[-1] fails. And on the exact final page, window is non-empty so returning a cursor would make clients issue a pointless empty request.',
        },
        {
          question: 'How would this lookup behave if items had 200,000 rows instead of an in-memory slice?',
          focusArea: 'Complexity Awareness',
          studentResponsePreview:
            'A linear scan would be O(n) every request. In PostgreSQL I would use an indexed keyset query (WHERE id > cursor ORDER BY id LIMIT n + 1).',
        },
      ],
    },
  },
  {
    id: 'sub-demo-002',
    assessmentId: 'asmt-rate-limiter',
    assessmentTitle: 'Fix Token Bucket Rate Limiter Edge Cases',
    studentId: 'stu-demo-ananya',
    studentName: 'Ananya Rao (Demo)',
    language: 'Python',
    status: 'in_progress',
    startedAt: '2026-12-22 10:05',
  },
  {
    id: 'sub-demo-003',
    assessmentId: 'asmt-rest-tasks',
    assessmentTitle: 'Build a Validated Task Queue Service',
    studentId: 'stu-demo-karthik',
    studentName: 'Karthik Menon (Demo)',
    language: 'TypeScript',
    status: 'human_review',
    startedAt: '2026-12-20 09:18',
    submittedAt: '2026-12-20 10:21',
    reviewFlagReason: 'Student disputed test failure on whitespace normalization interpretation.',
    reviewDecision: 'pending',
    evaluation: {
      hiddenTestsScore: 38,
      hiddenTestsMax: 50,
      hiddenTestsPassed: 7,
      hiddenTestsTotal: 10,
      aiCodeQualityScore: 16,
      aiCodeQualityMax: 20,
      aiQualitySummary:
        'Well-typed state transitions and clear exception hierarchy. Title validation trims ASCII spaces but misses tab/newline edge cases.',
      aiQualityStrengths: [
        'Explicit transition allow-map prevents invalid backward moves.',
        'Clean immutable copy returned from listPending().',
      ],
      aiQualityImprovements: [
        'Normalize titles with full whitespace trimming before length validation.',
      ],
      followUpInterviewScore: 24,
      followUpInterviewMax: 30,
      followUpSummary:
        'Explained state-machine design accurately; flagged ambiguity around whether titles containing internal newlines should be rejected or normalized.',
      totalScore: 78,
      confidenceLevel: 'needs_review',
      followUpQuestions: [
        {
          question: 'Why did you use a Map instead of a plain object for task storage?',
          focusArea: 'Language Trade-offs',
          studentResponsePreview:
            'A Map avoids prototype key collisions on arbitrary task IDs and preserves insertion order cleanly.',
        },
      ],
    },
  },
  {
    id: 'sub-demo-004',
    assessmentId: 'asmt-log-aggregator',
    assessmentTitle: 'Build a Streaming Log Window Aggregator',
    studentId: 'stu-demo-elena',
    studentName: 'Elena Alvarez (Demo)',
    language: 'Python',
    status: 'awaiting_follow_up',
    startedAt: '2026-12-21 16:40',
    submittedAt: '2026-12-21 17:58',
  },
];

export const DEMO_STUDENT_PROFILE: StudentProfile = {
  id: 'stu-demo-ananya',
  fullName: 'Ananya Rao',
  email: 'ananya.rao@example.edu',
  avatarUrl: ASSET_IMAGES.studentAvatar,
  college: 'National Institute of Technology',
  department: 'Computer Science & Engineering',
  academicYear: 'Final Year (2027)',
  programmingLanguages: ['Python', 'TypeScript', 'JavaScript', 'C++'],
  skills: ['Backend APIs', 'Debugging', 'Data Structures', 'SQL', 'Testing'],
  projects: [
    {
      id: 'proj-1',
      title: 'Campus Event Scheduling API',
      description:
        'Built a role-aware scheduling API with conflict detection, ICS calendar export, and automated pytest coverage for booking boundaries.',
      techStack: ['Python', 'FastAPI', 'PostgreSQL'],
      repoUrl: 'https://github.com/example-student/campus-scheduler',
    },
    {
      id: 'proj-2',
      title: 'Study Group Note Indexer',
      description:
        'Created a lightweight full-text search tool for course lecture summaries with tag filtering and fast client-side previews.',
      techStack: ['TypeScript', 'React', 'SQLite'],
      repoUrl: 'https://github.com/example-student/note-indexer',
    },
  ],
  githubUrl: 'https://github.com/example-student',
  linkedinUrl: 'https://linkedin.com/in/example-student',
  bio: 'Computer science undergraduate focused on reliable backend systems, clean API contracts, and debugging practical production-style software.',
  publicSlug: 'ananya-rao-demo',
  visibility: {
    isPublic: false, // Default visibility MUST be private
    showPhoto: true,
    showCollege: true,
    showDepartment: true,
    showAcademicYear: true,
    showLanguages: true,
    showSkills: true,
    showProjects: true,
    showGithub: true,
    showLinkedin: false,
    showBio: true,
    visibleAssessmentIds: ['sub-demo-001'],
  },
};

export const DEMO_ADMIN_STUDENTS: AdminStudentSummary[] = [
  {
    id: 'stu-demo-ananya',
    fullName: 'Ananya Rao (Demo)',
    emailMasked: 'a***@example.edu',
    college: 'National Institute of Technology',
    department: 'Computer Science & Engineering',
    academicYear: '2027',
    submissionsCount: 2,
    completedCount: 1,
    profileVisibility: 'private',
    joinedAt: '2026-10-14',
  },
  {
    id: 'stu-demo-karthik',
    fullName: 'Karthik Menon (Demo)',
    emailMasked: 'k***@example.edu',
    college: 'State Engineering College',
    department: 'Information Technology',
    academicYear: '2026',
    submissionsCount: 3,
    completedCount: 2,
    profileVisibility: 'public',
    joinedAt: '2026-10-22',
  },
  {
    id: 'stu-demo-elena',
    fullName: 'Elena Alvarez (Demo)',
    emailMasked: 'e***@example.edu',
    college: 'Metropolitan Technical University',
    department: 'Software Engineering',
    academicYear: '2027',
    submissionsCount: 1,
    completedCount: 0,
    profileVisibility: 'private',
    joinedAt: '2026-11-08',
  },
  {
    id: 'stu-demo-david',
    fullName: 'David Okafor (Demo)',
    emailMasked: 'd***@example.edu',
    college: 'City Institute of Computing',
    department: 'Computer Science',
    academicYear: '2028',
    submissionsCount: 2,
    completedCount: 2,
    profileVisibility: 'public',
    joinedAt: '2026-11-19',
  },
];

export const DEMO_REVIEW_QUEUE: ReviewQueueItem[] = [
  {
    id: 'rev-demo-1',
    submissionId: 'sub-demo-003',
    assessmentTitle: 'Build a Validated Task Queue Service',
    studentName: 'Karthik Menon (Demo)',
    language: 'TypeScript',
    automatedScore: 78,
    flagReason: 'Student requested review on whitespace normalization rule wording.',
    flaggedAt: '2026-12-20 12:14',
    decision: 'pending',
    reviewerNote: '',
  },
  {
    id: 'rev-demo-2',
    submissionId: 'sub-demo-005',
    assessmentTitle: 'Fix Token Bucket Rate Limiter Edge Cases',
    studentName: 'David Okafor (Demo)',
    language: 'Java',
    automatedScore: 71,
    flagReason: 'Follow-up interview score deviated sharply from high hidden-test pass rate.',
    flaggedAt: '2026-12-21 09:02',
    decision: 'pending',
    reviewerNote: '',
  },
];

export const HOME_FAQS = [
  {
    question: 'Does SkillProof grant a universal professional certification?',
    answer:
      'No. A SkillProof verification refers strictly to the successful completion of a specific SkillProof assessment under documented evaluation criteria, never a blanket industry certificate.',
  },
  {
    question: 'How is an assessment evaluated?',
    answer:
      'Every submission follows the same weighted model: hidden automated tests executed in an isolated container (50%), AI-assisted code-quality review (20%), and a short five-minute text-based follow-up interview generated from the submitted code (30%).',
  },
  {
    question: 'Can students keep their Skill Profile private?',
    answer:
      'Yes. Student profiles default to private. Students explicitly choose which profile sections and completed assessments appear when they publish and share a link. Email addresses, submitted source code, hidden tests, internal AI notes, and interview transcripts are never exposed publicly.',
  },
  {
    question: 'How are admin accounts created?',
    answer:
      'There is no public admin registration page. Admin accounts can only be provisioned through invitations sent by an already authorized administrator and verified by the backend.',
  },
  {
    question: 'What happens if an evaluation feels unclear or unfair?',
    answer:
      'Submissions with low confidence signals or student disputes enter an evaluation review queue where an authorized admin reviewer can inspect the evidence and record a human-review decision.',
  },
  {
    question: 'Is live code execution running in this initial preview?',
    answer:
      'Not yet. This delivery is the complete SkillProof frontend foundation with a separate FastAPI backend scaffold. Interactive flows use clearly labeled frontend demonstration previews until PostgreSQL, authentication, and Docker sandbox workers are wired.',
  },
] as const;
