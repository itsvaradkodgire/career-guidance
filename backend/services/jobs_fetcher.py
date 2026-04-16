import aiohttp
from datetime import datetime, timedelta, timezone
from config import ADZUNA_APP_ID, ADZUNA_API_KEY
from database import jobs_cache_collection


ADZUNA_BASE_URL = "https://api.adzuna.com/v1/api/jobs"
CACHE_DURATION_HOURS = 6


async def fetch_jobs(role: str, location: str = "us", page: int = 1) -> list:
    """Fetch jobs from Adzuna API with caching."""
    
    role_key = role.lower().strip()
    
    # Check cache first
    cached = await jobs_cache_collection.find_one({
        "role": role_key,
        "fetched_at": {"$gte": datetime.now(timezone.utc) - timedelta(hours=CACHE_DURATION_HOURS)}
    })
    
    if cached:
        return cached.get("jobs", [])
    
    # Fetch from Adzuna API
    try:
        url = f"{ADZUNA_BASE_URL}/{location}/search/{page}"
        params = {
            "app_id": ADZUNA_APP_ID,
            "app_key": ADZUNA_API_KEY,
            "what": role,
            "results_per_page": 20,
            "content-type": "application/json",
        }
        
        async with aiohttp.ClientSession() as session:
            async with session.get(url, params=params) as response:
                if response.status != 200:
                    print(f"Adzuna API error: {response.status}")
                    return []
                
                data = await response.json()
                results = data.get("results", [])
                
                jobs = []
                for item in results:
                    job = {
                        "title": item.get("title", ""),
                        "company": item.get("company", {}).get("display_name", "Unknown"),
                        "location": item.get("location", {}).get("display_name", "Remote"),
                        "salary": _format_salary(item),
                        "url": item.get("redirect_url", ""),
                        "description": item.get("description", "")[:300],
                    }
                    jobs.append(job)
                
                # Cache results
                await jobs_cache_collection.update_one(
                    {"role": role_key},
                    {
                        "$set": {
                            "role": role_key,
                            "fetched_at": datetime.now(timezone.utc),
                            "jobs": jobs
                        }
                    },
                    upsert=True
                )
                
                return jobs
    except Exception as e:
        print(f"Adzuna fetch error: {e}")
        return []


def _format_salary(item: dict) -> str:
    """Format salary range from Adzuna response."""
    salary_min = item.get("salary_min")
    salary_max = item.get("salary_max")
    
    if salary_min and salary_max:
        return f"${int(salary_min):,} - ${int(salary_max):,}"
    elif salary_min:
        return f"From ${int(salary_min):,}"
    elif salary_max:
        return f"Up to ${int(salary_max):,}"
    else:
        return "Not specified"
