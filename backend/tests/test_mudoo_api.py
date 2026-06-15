"""Mudoo backend API tests - admin auth + public endpoints."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "http://localhost:8001").rstrip("/")
ADMIN_KEY = "fLPK7PP-j6TDodW2D52qBSDZSDH6WKQtosr63xtrdcY"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_health(self, client):
        r = client.get(f"{BASE_URL}/api/health", timeout=10)
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"
        assert data.get("db") == "connected"


# ---------- Newsletter ----------
class TestNewsletter:
    def test_subscribe_public(self, client):
        email = f"TEST_news_{uuid.uuid4().hex[:8]}@example.com"
        r = client.post(
            f"{BASE_URL}/api/newsletter/subscribe",
            json={"email": email, "locale": "fr"},
            timeout=10,
        )
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("success") is True
        assert data.get("email") == email
        assert data.get("message") in ("subscribed", "already_subscribed")

    def test_list_subscribers_unauth(self, client):
        r = client.get(f"{BASE_URL}/api/newsletter/subscribers", timeout=10)
        assert r.status_code == 401

    def test_list_subscribers_wrong_key(self, client):
        r = client.get(
            f"{BASE_URL}/api/newsletter/subscribers",
            headers={"X-Admin-Key": "wrong"},
            timeout=10,
        )
        assert r.status_code == 401

    def test_list_subscribers_authorized(self, client):
        r = client.get(
            f"{BASE_URL}/api/newsletter/subscribers",
            headers={"X-Admin-Key": ADMIN_KEY},
            timeout=10,
        )
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        if data:
            sample = data[0]
            assert "email" in sample
            assert "_id" not in sample  # mongo ObjectId excluded


# ---------- Contact ----------
class TestContact:
    def test_contact_public_post(self, client):
        payload = {
            "name": "TEST User",
            "email": f"TEST_contact_{uuid.uuid4().hex[:8]}@example.com",
            "message": "Hello from automated test.",
            "locale": "fr",
        }
        r = client.post(f"{BASE_URL}/api/contact", json=payload, timeout=10)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("success") is True
        assert data.get("message") == "received"
        assert "id" in data

    def test_list_contacts_unauth(self, client):
        r = client.get(f"{BASE_URL}/api/contact/messages", timeout=10)
        assert r.status_code == 401

    def test_list_contacts_authorized(self, client):
        r = client.get(
            f"{BASE_URL}/api/contact/messages",
            headers={"X-Admin-Key": ADMIN_KEY},
            timeout=10,
        )
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        if data:
            assert "_id" not in data[0]
            assert "email" in data[0]
            assert "name" in data[0]


# ---------- Resend Integration (new in iteration 4) ----------
class TestResendIntegration:
    """Validate Resend email side-effects via backend logs.
    NOTE: Limit to 1-2 sends per session to avoid spamming the real inbox."""

    LOG_PATH = "/var/log/supervisor/backend.err.log"

    def _read_recent_logs(self, lines: int = 400) -> str:
        try:
            with open(self.LOG_PATH, "r", errors="ignore") as fh:
                return "".join(fh.readlines()[-lines:])
        except FileNotFoundError:
            return ""

    def test_contact_invalid_email_422(self, client):
        r = client.post(
            f"{BASE_URL}/api/contact",
            json={"name": "T", "email": "not-an-email", "message": "hello world", "locale": "fr"},
            timeout=10,
        )
        assert r.status_code == 422, r.text

    def test_newsletter_invalid_email_422(self, client):
        r = client.post(
            f"{BASE_URL}/api/newsletter/subscribe",
            json={"email": "bogus", "locale": "fr"},
            timeout=10,
        )
        assert r.status_code == 422

    def test_newsletter_duplicate_returns_already_subscribed(self, client):
        email = f"TEST_dup_{uuid.uuid4().hex[:8]}@example.com"
        r1 = client.post(
            f"{BASE_URL}/api/newsletter/subscribe",
            json={"email": email, "locale": "fr"},
            timeout=10,
        )
        assert r1.status_code == 200
        assert r1.json().get("message") == "subscribed"
        r2 = client.post(
            f"{BASE_URL}/api/newsletter/subscribe",
            json={"email": email, "locale": "fr"},
            timeout=10,
        )
        assert r2.status_code == 200
        assert r2.json().get("message") == "already_subscribed"

    def test_contact_triggers_resend_log(self, client):
        import time as _t
        payload = {
            "name": "TEST Resend",
            "email": f"TEST_resend_{uuid.uuid4().hex[:8]}@example.com",
            "message": "Iteration4 resend smoke test — please ignore.",
            "locale": "fr",
        }
        r = client.post(f"{BASE_URL}/api/contact", json=payload, timeout=15)
        assert r.status_code == 200
        # Give the background asyncio task time to call Resend
        _t.sleep(6)
        logs = self._read_recent_logs(800)
        # Either Resend OK or Resend FAILED line should be emitted for the notify address
        assert "mudooplayer.feedback@gmail.com" in logs, (
            "No Resend log line referencing the notify address was found in backend logs"
        )
        assert ("Resend OK" in logs) or ("Resend FAILED" in logs), (
            "Backend logs do not show any Resend OK/FAILED entry — the send_email task may not be firing"
        )


# ---------- Release ----------
class TestRelease:
    def test_release_public(self, client):
        r = client.get(f"{BASE_URL}/api/release", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert "version" in data
