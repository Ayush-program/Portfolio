import os
import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from app.api.profile import router as profile_router
from app.api.projects import router as projects_router
from app.api.contact import router as contact_router
from app.api.chat import router as chat_router

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("AyushPortfolioBackend")

app = FastAPI(
    title="Ayush Gaudani Portfolio Backend API",
    description="FastAPI Backend for Ayush Gaudani - AI/ML Engineer Portfolio with RAG Assistant",
    version="1.0.0"
)

# Configure Security Headers Middleware
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    return response

# Configure CORS
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")
allowed_origins = [
    "*",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:8000",
    "http://localhost:8002",
    FRONTEND_URL.rstrip("/")
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

# Register routers
app.include_router(profile_router)
app.include_router(projects_router)
app.include_router(contact_router)
app.include_router(chat_router)

@app.get("/health", tags=["Health"])
async def health_check():
    return {
        "status": "healthy",
        "service": "Ayush Gaudani Portfolio AI API",
        "version": "1.0.0"
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=True)
