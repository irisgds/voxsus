import os
from pathlib import Path

DATA_DIR = Path(__file__).parent.parent / "data"

async def buscar_contexto_sus(pergunta: str) -> tuple[str, list[str]]:
    """
    Busca contexto na base documental fictícia do SUS.
    Em uma versão futura, aqui seria feita a busca semântica com embeddings (RAG).
    """
    fontes = []
    contexto_partes = []

    if not DATA_DIR.exists():
        return "Base documental não encontrada.", []

    for arquivo in DATA_DIR.glob("*.txt"):
        try:
            conteudo = arquivo.read_text(encoding="utf-8")
            fontes.append(arquivo.name)
            contexto_partes.append(f"--- {arquivo.name} ---\n{conteudo}")
        except Exception:
            continue

    if not contexto_partes:
        return "Nenhum documento encontrado na base.", []

    contexto = "\n\n".join(contexto_partes)
    return contexto, fontes