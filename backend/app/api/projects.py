from fastapi import APIRouter, HTTPException
from typing import List, Optional
from app.services.rag_service import rag_engine
from app.models.schemas import ProjectItem

router = APIRouter(prefix="/api/projects", tags=["Projects"])

@router.get("", response_model=List[ProjectItem])
async def get_projects(category: Optional[str] = None, featured_only: Optional[bool] = False):
    projects = rag_engine.get_projects()
    if featured_only:
        projects = [p for p in projects if p.get("featured") is True]
    if category:
        projects = [p for p in projects if category.lower() in p.get("category", "").lower()]
    return projects

@router.get("/{slug}", response_model=ProjectItem)
async def get_project_detail(slug: str):
    project = rag_engine.get_project_by_slug(slug)
    if not project:
        raise HTTPException(status_code=404, detail=f"Project with slug '{slug}' not found.")
    return project
