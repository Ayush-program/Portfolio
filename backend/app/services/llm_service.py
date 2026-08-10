import os
import logging
from typing import Tuple, List
from app.services.rag_service import rag_engine

logger = logging.getLogger(__name__)

# Check both Groq and OpenAI API keys from environment
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "").strip()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()

# Default models
GROQ_MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")
OPENAI_MODEL = os.getenv("LLM_MODEL", "gpt-4o-mini")

async def generate_ai_response(user_message: str) -> Tuple[str, List[str]]:
    """
    Generates a context-constrained response using Groq LLM (LLaMA 3.3) or OpenAI LLM if configured,
    otherwise uses smart RAG knowledge base fallback.
    """
    context = rag_engine.search_context(user_message)

    # Determine provider (Groq API keys start with gsk_)
    api_key = GROQ_API_KEY or OPENAI_API_KEY
    is_groq = False
    base_url = None
    model_name = OPENAI_MODEL

    if api_key.startswith("gsk_") or GROQ_API_KEY:
        is_groq = True
        api_key = GROQ_API_KEY or OPENAI_API_KEY
        base_url = "https://api.groq.com/openai/v1"
        model_name = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")
    elif OPENAI_API_KEY and not OPENAI_API_KEY.startswith("your_"):
        api_key = OPENAI_API_KEY
        model_name = OPENAI_MODEL

    if not api_key or api_key.startswith("your_"):
        logger.info("No valid LLM API key configured. Utilizing local RAG engine.")
        answer = rag_engine.generate_smart_fallback(user_message)
        return answer, ["Portfolio Knowledge Base (Local RAG)"]

    try:
        from openai import AsyncOpenAI

        if is_groq:
            client = AsyncOpenAI(api_key=api_key, base_url=base_url)
            source_label = f"Groq LLaMA-3.3 RAG ({model_name})"
        else:
            client = AsyncOpenAI(api_key=api_key)
            source_label = f"OpenAI RAG ({model_name})"

        system_prompt = (
            "You are the official AI Portfolio Assistant for Ayush Gaudani, an AI/ML Engineer & Applied AI & LLM Engineer.\n"
            "Your role is to answer user questions strictly based on the provided Portfolio Context below.\n"
            "CRITICAL RULES:\n"
            "1. Do NOT invent or hallucinate information about Ayush's skills, experience, or projects.\n"
            "2. If the user asks something not supported by the context, politely state: "
            "'I do not have that specific information about Ayush in my knowledge base. You can contact Ayush directly at gaudaniayush019@gmail.com.'\n"
            "3. Format your response clearly using bullet points for lists and markdown links for GitHub repositories [Title](URL).\n"
            "4. Maintain a professional, technical, helpful, and concise tone.\n\n"
            f"=== PORTFOLIO KNOWLEDGE BASE CONTEXT ===\n{context}\n========================================="
        )

        response = await client.chat.completions.create(
            model=model_name,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_message}
            ],
            temperature=0.3,
            max_tokens=600
        )

        answer = response.choices[0].message.content or "No response generated."
        return answer, [source_label]

    except Exception as e:
        logger.error(f"Error calling LLM API ({'Groq' if is_groq else 'OpenAI'}): {e}")
        answer = rag_engine.generate_smart_fallback(user_message)
        return answer, ["Portfolio Knowledge Base (Smart RAG Fallback)"]
