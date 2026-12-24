# SkillProof Backend Scaffold (Placeholder Only)

This folder is a **structural placeholder** documenting the planned Python + FastAPI + PostgreSQL + Docker execution backend. None of these endpoints are live in this initial frontend foundation delivery.

## Planned Architecture

- **Framework:** FastAPI (Python 3.12+)
- **Database:** PostgreSQL with SQLAlchemy / Alembic migrations
- **Authentication:** Argon2 password hashing, HttpOnly secure session cookies or short-lived JWTs, server-verified RBAC (`student` vs invitation-only `admin`)
- **Code Execution:** Dedicated worker invoking isolated Docker containers with CPU, memory, timeout, network-disabled, and read-only filesystem constraints
- **AI Evaluation:** Backend-only LLM API integration using server environment secrets (never sent to the browser)
- **Evaluation Weights (fixed):**
  - Hidden automated tests: `50%`
  - AI code-quality review: `20%`
  - Follow-up interview (~5 minutes): `30%`

## Endpoint Contracts Expected by `/src/services/`

| Method | Path | Access | Notes |
| --- | --- | --- | --- |
| POST | `/api/v1/auth/register` | Public | Student role only; rejects role overrides |
| POST | `/api/v1/auth/login` | Public | Sets secure HttpOnly session cookie |
| POST | `/api/v1/auth/forgot-password` | Public | Sends single-use time-limited reset token |
| GET | `/api/v1/assessments` | Student / Public | Excludes private hidden tests |
| POST | `/api/v1/assessments/{id}/run-sample` | Student | Isolated Docker sandbox execution |
| POST | `/api/v1/assessments/{id}/submit` | Student | Queues hidden tests + AI review + follow-up |
| PUT | `/api/v1/profile` | Student | Own profile only |
| PATCH | `/api/v1/profile/visibility` | Student | Default private; allow-list public fields |
| PUT | `/api/v1/admin/assessments/{id}` | Admin (RBAC) | Audit-logged |
| POST | `/api/v1/admin/reviews/{id}` | Admin (RBAC) | Records human-review decision + audit log |
