from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import time
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import requests


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(title="Mudoo Landing API")
api_router = APIRouter(prefix="/api")

# Logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ===== Models =====
class NewsletterSubscribe(BaseModel):
    email: EmailStr
    locale: Optional[str] = "fr"


class NewsletterRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    locale: str = "fr"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ContactCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(..., min_length=1, max_length=4000)
    locale: Optional[str] = "fr"


class ContactRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    message: str
    locale: str = "fr"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ===== Admin auth =====
ADMIN_API_KEY = os.environ.get("ADMIN_API_KEY")


def require_admin(x_admin_key: Optional[str] = Header(default=None)):
    if not ADMIN_API_KEY or x_admin_key != ADMIN_API_KEY:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return True


# ===== Routes =====
@api_router.get("/")
async def root():
    return {"message": "Mudoo API is running", "status": "ok"}


@api_router.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "ok", "db": "connected"}
    except Exception as e:
        logger.error(f"Health check failed: {e}")
        raise HTTPException(status_code=503, detail="Database unavailable")


@api_router.post("/newsletter/subscribe")
async def newsletter_subscribe(payload: NewsletterSubscribe):
    existing = await db.newsletter.find_one({"email": payload.email}, {"_id": 0})
    if existing:
        return {"success": True, "message": "already_subscribed", "email": payload.email}

    record = NewsletterRecord(email=payload.email, locale=payload.locale or "fr")
    doc = record.model_dump()
    await db.newsletter.insert_one(doc)
    return {"success": True, "message": "subscribed", "email": payload.email, "id": record.id}


@api_router.get("/newsletter/subscribers", response_model=List[NewsletterRecord])
async def list_subscribers(_: bool = Depends(require_admin)):
    items = await db.newsletter.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return items


@api_router.post("/contact")
async def contact_create(payload: ContactCreate):
    record = ContactRecord(
        name=payload.name.strip(),
        email=payload.email,
        message=payload.message.strip(),
        locale=payload.locale or "fr",
    )
    doc = record.model_dump()
    await db.contact_messages.insert_one(doc)
    return {"success": True, "id": record.id, "message": "received"}


@api_router.get("/contact/messages", response_model=List[ContactRecord])
async def list_contacts(_: bool = Depends(require_admin)):
    items = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return items


# ===== Release proxy (Firebase Hosting JSON) =====
MUDOO_VERSION_URL = os.environ.get(
    "MUDOO_VERSION_URL",
    "https://mudoo-7535e.web.app/mudoo-version.json",
)
_RELEASE_CACHE = {"data": None, "fetched_at": 0.0, "ttl": 30.0}


def _fetch_release_sync(url: str) -> dict:
    resp = requests.get(url, timeout=8, headers={"Accept": "application/json"})
    resp.raise_for_status()
    return resp.json()


@api_router.get("/release")
async def get_release():
    """Proxy the Firebase-hosted version JSON to avoid browser CORS issues.

    Caches the response for 30s to limit upstream calls.
    """
    now = time.time()
    if _RELEASE_CACHE["data"] and (now - _RELEASE_CACHE["fetched_at"]) < _RELEASE_CACHE["ttl"]:
        return _RELEASE_CACHE["data"]
    try:
        data = await asyncio.to_thread(_fetch_release_sync, MUDOO_VERSION_URL)
        if not isinstance(data, dict) or "version" not in data:
            raise HTTPException(status_code=502, detail="Invalid release JSON shape")
        _RELEASE_CACHE["data"] = data
        _RELEASE_CACHE["fetched_at"] = now
        return data
    except requests.RequestException as exc:
        logger.warning(f"Release fetch failed: {exc}")
        if _RELEASE_CACHE["data"]:
            # Return stale cache on upstream failure
            return _RELEASE_CACHE["data"]
        raise HTTPException(status_code=502, detail=f"Upstream fetch failed: {exc}")


# Include the router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def ensure_indexes():
    try:
        await db.newsletter.create_index("email", unique=True)
    except Exception as e:
        logger.warning(f"Could not create newsletter email index: {e}")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
