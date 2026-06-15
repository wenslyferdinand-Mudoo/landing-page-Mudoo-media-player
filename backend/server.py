from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import time
import resend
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


# ===== Email (Resend) =====
RESEND_API_KEY = os.environ.get("RESEND_API_KEY")
SENDER_EMAIL = os.environ.get("SENDER_EMAIL", "onboarding@resend.dev")
NOTIFY_EMAIL = os.environ.get("NOTIFY_EMAIL", "mudooplayer.feedback@gmail.com")

if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY


def _esc(value: str) -> str:
    """Escape HTML special chars before injecting user content into an email body."""
    return (
        str(value)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
        .replace("'", "&#39;")
    )


async def send_email(to: str, subject: str, html: str, reply_to: Optional[str] = None) -> Optional[str]:
    """Send a transactional email via Resend. Returns the email id on success, None on failure.
    Non-blocking via asyncio.to_thread. Never raises — logs and returns None so the calling
    endpoint can still acknowledge form submissions even if email delivery fails."""
    if not RESEND_API_KEY:
        logger.warning("RESEND_API_KEY not configured — skipping email send")
        return None
    params = {"from": SENDER_EMAIL, "to": [to], "subject": subject, "html": html}
    if reply_to:
        params["reply_to"] = [reply_to]
    try:
        result = await asyncio.to_thread(resend.Emails.send, params)
        email_id = result.get("id") if isinstance(result, dict) else None
        logger.info(f"Resend OK → {to} (id={email_id})")
        return email_id
    except Exception as exc:
        logger.error(f"Resend FAILED → {to}: {exc}")
        return None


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

    # Notify admin (non-blocking, never raises)
    asyncio.create_task(send_email(
        to=NOTIFY_EMAIL,
        subject=f"[Mudoo Newsletter] Nouveau subscriber — {payload.email}",
        html=(
            f"<div style='font-family:Inter,Arial,sans-serif;max-width:560px;margin:auto;padding:24px;background:#0a0a0e;color:#e2e8f0;border-radius:16px'>"
            f"<h2 style='margin:0 0 12px;color:#5EEAD4'>Nouveau subscriber Mudoo</h2>"
            f"<table style='width:100%;border-collapse:collapse;margin-top:12px'>"
            f"<tr><td style='padding:8px 0;color:#94a3b8'>Email</td><td style='color:#fff'>{_esc(payload.email)}</td></tr>"
            f"<tr><td style='padding:8px 0;color:#94a3b8'>Locale</td><td style='color:#fff'>{_esc(payload.locale or 'fr')}</td></tr>"
            f"<tr><td style='padding:8px 0;color:#94a3b8'>Date</td><td style='color:#fff'>{datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}</td></tr>"
            f"</table>"
            f"</div>"
        ),
    ))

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

    # Send notification email to admin — runs in background, never blocks the response
    asyncio.create_task(send_email(
        to=NOTIFY_EMAIL,
        reply_to=record.email,
        subject=f"[Mudoo Contact] {record.name} — {record.locale.upper()}",
        html=(
            f"<div style='font-family:Inter,Arial,sans-serif;max-width:600px;margin:auto;padding:28px;background:#0a0a0e;color:#e2e8f0;border-radius:16px;border:1px solid rgba(255,255,255,0.08)'>"
            f"<h2 style='margin:0 0 18px;background:linear-gradient(90deg,#5EEAD4,#A78BFA);-webkit-background-clip:text;background-clip:text;color:transparent;font-size:22px'>Nouveau message Mudoo</h2>"
            f"<table style='width:100%;border-collapse:collapse'>"
            f"<tr><td style='padding:8px 0;color:#94a3b8;width:90px'>De</td><td style='color:#fff;font-weight:600'>{_esc(record.name)}</td></tr>"
            f"<tr><td style='padding:8px 0;color:#94a3b8'>Email</td><td><a href='mailto:{_esc(record.email)}' style='color:#5EEAD4;text-decoration:none'>{_esc(record.email)}</a></td></tr>"
            f"<tr><td style='padding:8px 0;color:#94a3b8'>Locale</td><td style='color:#fff'>{_esc(record.locale)}</td></tr>"
            f"<tr><td style='padding:8px 0;color:#94a3b8'>Date</td><td style='color:#fff'>{datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}</td></tr>"
            f"</table>"
            f"<div style='margin-top:20px;padding:18px;background:rgba(255,255,255,0.03);border-left:3px solid #5EEAD4;border-radius:8px'>"
            f"<div style='color:#94a3b8;font-size:11px;text-transform:uppercase;letter-spacing:0.2em;margin-bottom:10px'>Message</div>"
            f"<div style='color:#f1f5f9;white-space:pre-wrap;line-height:1.6'>{_esc(record.message)}</div>"
            f"</div>"
            f"<p style='margin-top:24px;color:#64748b;font-size:12px;text-align:center'>"
            f"Répondez directement à cet email — le visiteur recevra votre réponse à <strong style='color:#94a3b8'>{_esc(record.email)}</strong>"
            f"</p>"
            f"</div>"
        ),
    ))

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
