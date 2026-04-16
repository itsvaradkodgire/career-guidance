from fastapi import APIRouter, Depends
from auth.middleware import get_current_user
from services.jobs_fetcher import fetch_jobs
from services.profile_builder import get_profile

router = APIRouter(prefix="/jobs", tags=["jobs"])


@router.get("")
async def get_jobs(role: str = None, current_user: dict = Depends(get_current_user)):
    """Fetch jobs from Adzuna API filtered by user's target role."""
    user_id = current_user["user_id"]
    
    if not role:
        # Auto-fill from profile
        profile = await get_profile(user_id)
        role = profile.get("target_role", "software developer")
    
    if not role:
        role = "software developer"
    
    jobs = await fetch_jobs(role)
    return {"jobs": jobs, "role": role}
