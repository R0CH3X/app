import pytest
import mongomock.gridfs
from mongomock import MongoClient as MockMongoClient
from fastapi.testclient import TestClient
from unittest.mock import patch, AsyncMock

# Patch AsyncIOMotorClient before importing backend.server
with patch('motor.motor_asyncio.AsyncIOMotorClient') as mock_motor:
    import backend.server
    mock_db = AsyncMock()

    # Store items in memory for leads collection mock
    leads_storage = []

    async def mock_insert_one(doc):
        leads_storage.append(doc)
        return AsyncMock(inserted_id="mock_id")

    class MockCursor:
        def __init__(self, data):
            self.data = data
        async def to_list(self, length):
            return self.data

    mock_db.leads.insert_one = AsyncMock(side_effect=mock_insert_one)
    mock_db.leads.find = lambda: MockCursor(leads_storage)
    backend.server.db = mock_db

from backend.server import app

client = TestClient(app)

def test_root():
    response = client.get("/api/")
    assert response.status_code == 200
    assert response.json() == {"message": "Hello World"}

def test_create_and_get_lead():
    lead_payload = {
        "name": "Carlos Mendoza",
        "business_name": "Clínica Dental Sonrisas",
        "email": "carlos@dental.com",
        "phone": "+15551234567",
        "message": "Quiero probar el plan de $697/mes"
    }
    response = client.post("/api/leads", json=lead_payload)
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == lead_payload["name"]
    assert data["business_name"] == lead_payload["business_name"]
    assert "id" in data

    get_resp = client.get("/api/leads")
    assert get_resp.status_code == 200
    leads = get_resp.json()
    assert isinstance(leads, list)
    assert len(leads) >= 1
