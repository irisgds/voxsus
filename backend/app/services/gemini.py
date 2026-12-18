import os
from pathlib import Path

from dotenv import load_dotenv
from google import genai

BASE_DIR = Path(__file__).resolve().parents[2]
ENV_FILE = BASE_DIR / ".env"

load_dotenv(dotenv_path=ENV_FILE, override=True)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()

MODEL_NAME = "gemini-3.8-flash"

client = (
    genai.Client(api_key=GEMINI_API_KEY)
    if GEMINI_API_KEY and GEMINI_API_KEY != "sua_chave_da_gemini_aqui"
    else None
)


async def gerar_resposta_simples(pergunta: str) -> str:

    if client is None:
        return (
            "A inteligência artificial não está configurada. "
            "Verifique a configuração da chave Gemini no backend."
        )

    prompt = f"""
Você é um assistente de informação sobre saúde pública do SUS.

Regras obrigatórias:
- Responda em português do Brasil.
- Utilize linguagem simples, clara e acessível.
- Explique termos técnicos quando necessário.
- Não invente informações.
- Não faça diagnósticos nem prescreva tratamentos.
- Oriente a procurar um profissional de saúde quando necessário.
- Deixe claro que suas respostas são educativas e não substituem atendimento profissional.
- Se perguntarem o telefone do SAMU no Brasil, informe 192.
- Nunca informe 190 como telefone do SAMU.
- Em situações de emergência, oriente a procurar atendimento imediato.

Pergunta: {pergunta}

Resposta em linguagem simples:
"""

    try:
        response = await client.aio.models.generate_content(
            model=MODEL_NAME,
            contents=prompt
        )

        if not response.text:
            return (
                "Não consegui gerar uma resposta. "
                "Tente reformular sua pergunta."
            )

        return response.text.strip()

    except Exception as erro:
        registro = BASE_DIR / "gemini_error.log"

        with open(registro, "a", encoding="utf-8") as log:
            log.write(
                f"\nErro: {type(erro).__name__}: {erro}\n"
            )

        print(
            f"Erro na API Gemini: {type(erro).__name__}: {erro}"
        )

        return (
            "Não foi possível obter uma resposta neste momento. "
            "Tente novamente em alguns instantes."
        )