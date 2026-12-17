import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY and GEMINI_API_KEY != "sua_chave_da_gemini_aqui":
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel("gemini-1.5-flash")
else:
    model = None

async def gerar_resposta_simples(pergunta: str) -> str:
    """
    Gera uma resposta em linguagem simples usando a Gemini API.
    Se a chave não estiver configurada, retorna uma resposta de fallback.
    """
    if not model:
        return (
            "Desculpe, a IA não está configurada no momento. "
            "Configure a GEMINI_API_KEY no arquivo .env para usar esta funcionalidade."
        )

    prompt = f"""
    Você é um assistente de saúde pública do SUS (Sistema Único de Saúde).
    Responda à pergunta abaixo em linguagem simples, clara e acessível.
    Evite termos técnicos difíceis. Se precisar usar um termo técnico, explique-o em palavras simples.
    Lembre-se: esta é uma informação educativa e não substitui o atendimento de um profissional de saúde.
    
    Pergunta: {pergunta}
    
    Resposta em linguagem simples:
    """
    
    try:
        response = await model.generate_content_async(prompt)
        return response.text
    except Exception as e:
        return f"Erro ao gerar resposta: {str(e)}"