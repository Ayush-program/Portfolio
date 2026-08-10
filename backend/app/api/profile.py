from fastapi import APIRouter, HTTPException
from app.services.rag_service import rag_engine
from app.models.schemas import ProfileInfo

router = APIRouter(prefix="/api/profile", tags=["Profile"])

@router.get("", response_model=ProfileInfo)
async def get_profile_info():
    prof = rag_engine.get_profile()
    if not prof:
        raise HTTPException(status_code=404, detail="Profile information not found")
    return prof
