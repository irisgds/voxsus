from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.rag_service import buscar_contexto_sus

router = APIRouter()

class BuscaRAGRequest(BaseModel):
    pergunta: str
    session_id: str = "default"

class BuscaRAGResponse(BaseModel):
    contexto: str
    fontes: list[str] = []

@router.post("/rag/buscar", response_model=BuscaRAGResponse)
async def buscar_rag(req: BuscaRAGRequest):
    try:
        contexto, fontes = await buscar_contexto_sus(req.pergunta)
        return BuscaRAGResponse(contexto=contexto, fontes=fontes)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))