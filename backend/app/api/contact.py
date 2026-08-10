import os
import json
import html
import time
import smtplib
import logging
from datetime import datetime
from pathlib import Path
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from fastapi import APIRouter, BackgroundTasks, HTTPException, Request, status
from app.models.schemas import ContactRequest, ContactResponse

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/contact", tags=["Contact"])

SUBMISSIONS_FILE = Path(__file__).parent.parent / "data" / "contact_submissions.json"

# Simple in-memory IP Rate Limiter (5 requests per 10 minutes per IP)
RATE_LIMIT_STORE = {}
MAX_REQUESTS_PER_WINDOW = 5
WINDOW_SECONDS = 600

def check_rate_limit(ip: str):
    """Enforces rate limiting to prevent spam bot flooding."""
    now = time.time()
    user_history = RATE_LIMIT_STORE.get(ip, [])
    # Keep only timestamps within window
    user_history = [t for t in user_history if now - t < WINDOW_SECONDS]
    
    if len(user_history) >= MAX_REQUESTS_PER_WINDOW:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many submission attempts. Please wait a few minutes before trying again."
        )
    
    user_history.append(now)
    RATE_LIMIT_STORE[ip] = user_history

def save_submission_locally(submission_data: dict):
    """Saves incoming client message to local JSON file backup."""
    submissions = []
    if SUBMISSIONS_FILE.exists():
        try:
            with open(SUBMISSIONS_FILE, "r", encoding="utf-8") as f:
                submissions = json.load(f)
        except Exception:
            submissions = []
    
    submissions.append(submission_data)
    
    with open(SUBMISSIONS_FILE, "w", encoding="utf-8") as f:
        json.dump(submissions, f, indent=2, ensure_ascii=False)

def send_email_alert(payload: ContactRequest):
    """Sends an instant email notification to Ayush's email via SMTP in the background."""
    smtp_host = os.getenv("SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_email = os.getenv("SMTP_EMAIL", "").strip()
    smtp_password = os.getenv("SMTP_PASSWORD", "").strip()
    receiver_email = os.getenv("ALERT_RECEIVER_EMAIL", "gaudaniayush019@gmail.com").strip()

    if not smtp_email or not smtp_password:
        logger.info("SMTP credentials not configured. Message logged locally in contact_submissions.json.")
        return

    try:
        # Sanitize HTML inputs to prevent XSS / header injection
        safe_name = html.escape(payload.name)
        safe_email = html.escape(payload.email)
        safe_subject = html.escape(payload.subject)
        safe_message = html.escape(payload.message)

        msg = MIMEMultipart("alternative")
        msg["Subject"] = f"🚨 New Client Inquiry: {safe_name} - {safe_subject}"
        msg["From"] = smtp_email
        msg["To"] = receiver_email
        msg["Reply-To"] = safe_email

        body_text = (
            f"You received a new client inquiry on your portfolio website!\n\n"
            f"👤 Client Name: {safe_name}\n"
            f"📧 Client Email: {safe_email}\n"
            f"📌 Subject: {safe_subject}\n"
            f"⏰ Submitted At: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n"
            f"💬 Message:\n{safe_message}\n\n"
            f"---\nReply directly to this email to contact {safe_name} ({safe_email})."
        )

        msg.attach(MIMEText(body_text, "plain", "utf-8"))

        with smtplib.SMTP(smtp_host, smtp_port) as server:
            server.starttls()
            server.login(smtp_email, smtp_password)
            server.sendmail(smtp_email, [receiver_email], msg.as_string())
        
        logger.info(f"Background email alert successfully sent to {receiver_email}")
    except Exception as e:
        logger.error(f"Failed to send background SMTP email alert: {e}")

@router.post("", response_model=ContactResponse, status_code=status.HTTP_200_OK)
async def submit_contact_message(payload: ContactRequest, request: Request, background_tasks: BackgroundTasks):
    try:
        # 1. Enforce IP Rate Limiting
        client_ip = request.client.host if request.client else "unknown"
        check_rate_limit(client_ip)

        logger.info(f"Received inquiry from {payload.name} ({payload.email}): {payload.subject}")

        # 2. Sanitize user inputs
        submission_record = {
            "timestamp": datetime.now().isoformat(),
            "ip": client_ip,
            "name": html.escape(payload.name),
            "email": html.escape(payload.email),
            "subject": html.escape(payload.subject),
            "message": html.escape(payload.message)
        }

        # 3. Save submission locally to JSON database
        save_submission_locally(submission_record)

        # 4. Add email sending to FastAPI BackgroundTasks
        background_tasks.add_task(send_email_alert, payload)

        return ContactResponse(
            success=True,
            message="Thank you for reaching out! Your inquiry has been sent to Ayush Gaudani."
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error handling contact submission: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to process message. Please email gaudaniayush019@gmail.com directly."
        )
