from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.gemini import gerar_resposta_simples

router = APIRouter()

class PerguntaRequest(BaseModel):
    texto: str
    session_id: str = "default"

class RespostaResponse(BaseModel):
    resposta: str
    audio_disponivel: bool = True

@router.post("/chat", response_model=RespostaResponse)
async def chat(req: PerguntaRequest):
    try:
        resposta = await gerar_resposta_simples(req.texto)
        return RespostaResponse(resposta=resposta)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))