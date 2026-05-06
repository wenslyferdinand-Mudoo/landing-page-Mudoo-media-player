"""Mudoo Landing API - Backend regression tests.

Covers:
- Root & health endpoints
- Newsletter subscribe (valid, duplicate, invalid)
- Newsletter list
- Contact create (valid, missing fields)
- Contact list
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://smart-audio-player-3.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def unique_email():
    return f"test_{uuid.uuid4().hex[:10]}@mudoo-test.dev"


# --- root & health ---
class TestHealth:
    def test_root(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"
        assert "Mudoo" in data.get("message", "")

    def test_health(self, client):
        r = client.get(f"{API}/health")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"
        assert data.get("db") == "connected"


# --- newsletter ---
class TestNewsletter:
    def test_subscribe_valid(self, client, unique_email):
        r = client.post(f"{API}/newsletter/subscribe", json={"email": unique_email, "locale": "fr"})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["success"] is True
        assert data["email"] == unique_email
        assert data["message"] == "subscribed"
        assert "id" in data

    def test_subscribe_duplicate(self, client, unique_email):
        r = client.post(f"{API}/newsletter/subscribe", json={"email": unique_email, "locale": "en"})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["success"] is True
        assert data["message"] == "already_subscribed"

    def test_subscribe_invalid_email(self, client):
        r = client.post(f"{API}/newsletter/subscribe", json={"email": "not-an-email", "locale": "fr"})
        assert r.status_code == 422

    def test_list_subscribers_contains_new(self, client, unique_email):
        r = client.get(f"{API}/newsletter/subscribers")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        emails = [x["email"] for x in data]
        assert unique_email in emails
        # ensure no _id leaking
        assert all("_id" not in x for x in data)


# --- contact ---
class TestContact:
    @pytest.fixture(scope="class")
    def contact_payload(self):
        return {
            "name": "TEST_User",
            "email": f"contact_{uuid.uuid4().hex[:8]}@mudoo-test.dev",
            "message": "This is a TEST_ message from backend pytest.",
            "locale": "en",
        }

    def test_contact_create(self, client, contact_payload):
        r = client.post(f"{API}/contact", json=contact_payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["success"] is True
        assert data["message"] == "received"
        assert "id" in data

    def test_contact_missing_fields(self, client):
        # missing email and message
        r = client.post(f"{API}/contact", json={"name": "A"})
        assert r.status_code == 422

    def test_contact_invalid_email(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "A", "email": "bad", "message": "hi"
        })
        assert r.status_code == 422

    def test_contact_list_contains(self, client, contact_payload):
        r = client.get(f"{API}/contact/messages")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        emails = [x["email"] for x in data]
        assert contact_payload["email"] in emails
        assert all("_id" not in x for x in data)
