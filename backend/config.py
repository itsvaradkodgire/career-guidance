import os
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
GOOGLE_CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET")
JWT_SECRET = os.getenv("JWT_SECRET")
MONGODB_URL = os.getenv("MONGODB_URL")
ADZUNA_APP_ID = os.getenv("ADZUNA_APP_ID")
ADZUNA_API_KEY = os.getenv("ADZUNA_API_KEY")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD")

# Database name
DB_NAME = "career_guidance"

# JWT settings
JWT_ALGORITHM = "HS256"
JWT_EXPIRY_HOURS = 72
