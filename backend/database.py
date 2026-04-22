from motor.motor_asyncio import AsyncIOMotorClient
from config import MONGODB_URL, DB_NAME

client = AsyncIOMotorClient(MONGODB_URL, tlsAllowInvalidCertificates=True)
db = client[DB_NAME]

# Collections
users_collection = db["users"]
profiles_collection = db["profiles"]
conversations_collection = db["conversations"]
roadmaps_collection = db["roadmaps"]
jobs_cache_collection = db["jobs_cache"]
resumes_collection = db["resumes"]


async def init_db():
    """Create indexes for collections."""
    await users_collection.create_index("email", unique=True)
    await users_collection.create_index("google_id", sparse=True)
    await profiles_collection.create_index("user_id", unique=True)
    await conversations_collection.create_index("user_id", unique=True)
    await roadmaps_collection.create_index("user_id", unique=True)
    await jobs_cache_collection.create_index("role")
    await jobs_cache_collection.create_index("fetched_at")
    await resumes_collection.create_index("user_id")
    print("✅ Database indexes created")
