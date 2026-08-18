from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend
resend.api_key = os.environ.get("RESEND_API_KEY", "")
NOTIFY_EMAIL = os.environ.get("NOTIFY_EMAIL", "")

app = FastAPI()
api_router = APIRouter(prefix="/api")


class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class StatusCheckCreate(BaseModel):
    client_name: str


class DateAnswer(BaseModel):
    day: Optional[str] = None
    time: Optional[str] = None
    vibe: Optional[str] = None


class LeadCreate(BaseModel):
    name: str
    business_name: str
    email: str
    phone: str
    message: Optional[str] = ""


class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    business_name: str
    email: str
    phone: str
    message: Optional[str] = ""
    created_at: datetime = Field(default_factory=datetime.utcnow)


def send_email_safe(subject: str, html: str) -> bool:
    if not resend.api_key or not NOTIFY_EMAIL:
        logger.warning("Resend not configured")
        return False
    try:
        resend.Emails.send({
            "from": "Agencia IA Premier <onboarding@resend.dev>",
            "to": [NOTIFY_EMAIL],
            "subject": subject,
            "html": html,
        })
        return True
    except Exception as e:
        logger.error(f"Resend error: {e}")
        return False


@api_router.get("/")
async def root():
    return {"message": "Hello World"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]


@api_router.post("/leads", response_model=Lead)
async def create_lead(input: LeadCreate):
    lead_dict = input.dict()
    lead_obj = Lead(**lead_dict)
    _ = await db.leads.insert_one(lead_obj.dict())

    now = datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
    html = f"""
    <div style="font-family: -apple-system, sans-serif; background: #0f172a; padding: 30px; border-radius: 16px; max-width: 520px; margin: auto; color: #f8fafc; border: 1px solid #334155;">
      <h2 style="margin:0 0 14px; color:#a855f7;">🔥 Nuevo Prospecto para Agencia IA ($697/mes)</h2>
      <table style="width:100%; border-collapse:collapse; font-size:14px; color:#e2e8f0;">
        <tr><td style="padding:8px 0; color:#94a3b8;">Nombre:</td><td style="padding:8px 0;"><b>{lead_obj.name}</b></td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Empresa:</td><td style="padding:8px 0;"><b>{lead_obj.business_name}</b></td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Email:</td><td style="padding:8px 0;"><b>{lead_obj.email}</b></td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Teléfono:</td><td style="padding:8px 0;"><b>{lead_obj.phone}</b></td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Mensaje:</td><td style="padding:8px 0;">{lead_obj.message or 'N/A'}</td></tr>
      </table>
      <p style="margin:18px 0 0; font-size:12px; color:#64748b;">Registrado: {now}</p>
    </div>
    """
    send_email_safe(f"🚀 Nuevo Prospecto: {lead_obj.business_name}", html)
    return lead_obj


@api_router.get("/leads", response_model=List[Lead])
async def get_leads():
    leads = await db.leads.find().to_list(1000)
    return [Lead(**lead) for lead in leads]


@api_router.post("/notify/yes")
async def notify_yes():
    """Sent when Jazmin clicks YES on the first page."""
    now = datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
    html = f"""
    <div style="font-family: -apple-system, sans-serif; background: #fdfaf6; padding: 30px; border-radius: 16px; max-width: 480px; margin: auto; color: #4a1d2e;">
      <h2 style="margin:0 0 10px; color:#b8285f;">Jazmin dijo SI</h2>
      <p style="margin:0 0 8px;">Acaba de aceptar la invitacion en tu pagina.</p>
      <p style="margin:0; font-size:12px; color:#6b3a4d;">Hora: {now}</p>
    </div>
    """
    sent = send_email_safe("Jazmin dijo SI a tu invitacion", html)
    await db.events.insert_one({"type": "yes", "at": datetime.utcnow(), "id": str(uuid.uuid4())})
    return {"ok": True, "emailed": sent}


@api_router.post("/notify/complete")
async def notify_complete(payload: DateAnswer):
    """Sent when Jazmin finishes choosing date, time and vibe."""
    day = payload.day or "(sin elegir)"
    time = payload.time or "(sin elegir)"
    vibe = payload.vibe or "(sin elegir)"
    now = datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
    html = f"""
    <div style="font-family: -apple-system, sans-serif; background: #fdfaf6; padding: 30px; border-radius: 16px; max-width: 480px; margin: auto; color: #4a1d2e;">
      <h2 style="margin:0 0 14px; color:#b8285f;">Jazmin completo el plan</h2>
      <table style="width:100%; border-collapse:collapse; font-size:14px;">
        <tr><td style="padding:8px 0; color:#6b3a4d;">Dia</td><td style="padding:8px 0;"><b>{day}</b></td></tr>
        <tr><td style="padding:8px 0; color:#6b3a4d;">Hora</td><td style="padding:8px 0;"><b>{time}</b></td></tr>
        <tr><td style="padding:8px 0; color:#6b3a4d;">Comida</td><td style="padding:8px 0;"><b>{vibe}</b></td></tr>
      </table>
      <p style="margin:18px 0 0; font-size:12px; color:#6b3a4d;">Registrado: {now}</p>
    </div>
    """
    sent = send_email_safe("Jazmin ya eligio la fecha", html)
    await db.events.insert_one({
        "type": "complete",
        "at": datetime.utcnow(),
        "id": str(uuid.uuid4()),
        "day": day, "time": time, "vibe": vibe,
    })
    return {"ok": True, "emailed": sent}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
