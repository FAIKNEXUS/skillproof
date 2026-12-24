"""
SkillProof FastAPI Scaffold (Placeholder Only)

Do not deploy as-is. This file outlines the planned backend module boundary
for future PostgreSQL, authentication, Docker sandbox, and AI evaluation wiring.
"""

from fastapi import FastAPI, HTTPException

app = FastAPI(title="SkillProof API (Scaffold)", version="0.1.0-scaffold")

EVALUATION_WEIGHTS = {
    "hidden_tests": 50,
    "ai_code_quality": 20,
    "follow_up_interview": 30,
}


@app.get("/api/v1/health")
def health_check() -> dict[str, object]:
    return {
        "service": "skillproof-api",
        "status": "scaffold_only",
        "evaluation_weights": EVALUATION_WEIGHTS,
    }


@app.post("/api/v1/auth/register")
def register_student_placeholder() -> None:
    raise HTTPException(
        status_code=501,
        detail="Not implemented in frontend foundation delivery.",
    )


@app.post("/api/v1/assessments/{assessment_id}/submit")
def submit_assessment_placeholder(assessment_id: str) -> None:
    raise HTTPException(
        status_code=501,
        detail=f"Submission queue for {assessment_id} requires Docker sandbox integration.",
    )
