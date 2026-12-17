# VOXSUS

Plataforma digital de acessibilidade e inclusão no acesso à informação sobre saúde pública (SUS).

## 🎯 Ideia central

Permitir que qualquer pessoa busque informações e esclareça dúvidas sobre o SUS usando voz ou texto, recebendo respostas também por áudio. Não é apenas um chatbot de saúde — é uma solução de inclusão digital que reduz barreiras de comunicação entre a população e as informações sobre saúde pública.

## 👥 Público beneficiado

- Pessoas com deficiência visual ou baixa visão
- Pessoas idosas
- Pessoas com dificuldade de leitura
- Pessoas com baixa alfabetização digital
- Pessoas que têm dificuldade com informações técnicas de saúde
- Pessoas que preferem interação por voz

## ✨ Funcionalidades (MVP)

1. Perguntas por áudio (Web Speech API - Speech-to-Text)
2. Perguntas por texto
3. Respostas em linguagem simples (Gemini API)
4. Respostas em áudio (Web Speech API - Text-to-Speech)
5. Recursos de acessibilidade (alto contraste, texto ampliado)
6. Controle de áudio (repetir, interromper)
7. Histórico da sessão
8. Aviso legal (não substitui atendimento médico)

## 🛠️ Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Front-end | React + Vite + Tailwind CSS |
| Back-end | Python + FastAPI |
| IA | Gemini API (Google) |
| Reconhecimento de voz | Web Speech API (navegador) |
| Síntese de voz | Web Speech API (navegador) |
| Base de conhecimento | RAG (documentos fictícios do SUS) |

## 📁 Estrutura do projeto

```
voxsus/
├── backend/                 # FastAPI
│   ├── app/
│   │   ├── main.py
│   │   ├── routes/
│   │   │   ├── chat.py
│   │   │   └── rag.py
│   │   ├── services/
│   │   │   ├── gemini.py
│   │   │   └── rag_service.py
│   │   └── data/
│   │       └── sus_documents.txt
│   ├── requirements.txt
│   └── .env
├── frontend/                # React + Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── Microfone.tsx
│   │   │   ├── TextoInput.tsx
│   │   │   ├── Resposta.tsx
│   │   │   ├── Historico.tsx
│   │   │   └── Acesso.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── styles/index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

## 🚀 Como executar localmente

### Pré-requisitos

- Python 3.10+
- Node.js 18+
- Uma chave da [Gemini API](https://makersuite.google.com/app/apikey)

### Back-end

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Edite .env e insira sua GEMINI_API_KEY
uvicorn app.main:app --reload --port 8000
```

### Front-end

```bash
cd frontend
npm install
npm run dev
```

Acesse: http://localhost:5173

## ⚠️ Avisos importantes

- Os dados utilizados na demonstração são **fictícios**.
- Esta plataforma é **informativa** e não substitui atendimento, diagnóstico ou orientação de um profissional de saúde.
- O reconhecimento de voz funciona em navegadores que suportam a Web Speech API (Chrome, Edge, etc.).

## 📦 Entrega do Hackathon

- [x] Aplicação funcionando
- [ ] Hospedagem na HostGator
- [ ] Repositório público no GitHub
- [ ] Descrição detalhada do projeto
- [ ] Link da aplicação publicado e acessível

Prazo final: 21/12/2026 até 23h59