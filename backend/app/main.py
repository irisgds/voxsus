from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import chat, rag

app = FastAPI(title="VOXSUS API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Em produção, restringir ao domínio do front-end
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, prefix="/api")
app.include_router(rag.router, prefix="/api")

@app.get("/")
def root():
    return {"message": "VOXSUS API - Acessibilidade e inclusão na informação sobre o SUS"}

@app.get("/health")
def health():
    return {"status": "ok"}