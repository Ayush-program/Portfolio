import html
import time
import logging
from fastapi import APIRouter, HTTPException, Request, status
from app.models.schemas import ChatRequest, ChatResponse
from app.services.llm_service import generate_ai_response

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/chat", tags=["AI Assistant"])

# IP Rate Limiter (30 queries per 10 minutes per IP)
CHAT_RATE_LIMIT_STORE = {}
MAX_CHAT_REQUESTS = 30
CHAT_WINDOW_SECONDS = 600

def check_chat_rate_limit(ip: str):
    """Enforces rate limiting to prevent LLM quota exhaustion."""
    now = time.time()
    history = CHAT_RATE_LIMIT_STORE.get(ip, [])
    history = [t for t in history if now - t < CHAT_WINDOW_SECONDS]
    
    if len(history) >= MAX_CHAT_REQUESTS:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many AI chat requests. Please wait a few minutes before asking more questions."
        )
    
    history.append(now)
    CHAT_RATE_LIMIT_STORE[ip] = history

@router.post("", response_model=ChatResponse)
async def chat_with_assistant(payload: ChatRequest, request: Request):
    client_ip = request.client.host if request.client else "unknown"
    check_chat_rate_limit(client_ip)

    clean_message = html.escape(payload.message.strip())
    if not clean_message:
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    
    answer, sources = await generate_ai_response(clean_message)
    return ChatResponse(
        answer=answer,
        sources=sources
    )
