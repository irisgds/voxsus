import { useState, useEffect } from 'react'
import { Edit3, Send } from 'lucide-react'

export function TextoInput() {
  const [texto, setTexto] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    const receberTexto = (evento: Event) => {
      const detalhe = (evento as CustomEvent).detail
      if (detalhe?.texto) {
        setTexto(detalhe.texto)
        setErro(null)
      }
    }

    window.addEventListener('voxsus-texto-reconhecido', receberTexto)

    return () => {
      window.removeEventListener('voxsus-texto-reconhecido', receberTexto)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const pergunta = texto.trim()
    if (!pergunta || enviando) return

    setEnviando(true)
    setErro(null)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto: pergunta }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || data.erro || 'Não foi possível obter uma resposta.')
      }

      window.dispatchEvent(
        new CustomEvent('voxsus-nova-resposta', {
          detail: {
            ...data,
            texto: pergunta,
            resposta: data.resposta || data.response || data.mensagem,
          },
        })
      )

      setTexto('')
    } catch (error) {
      const mensagem =
        error instanceof Error ? error.message : 'Erro inesperado ao enviar sua pergunta.'

      setErro(`${mensagem} Verifique se o servidor está funcionando e tente novamente.`)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="card">
      <h3 className="mb-4 flex items-center gap-2 font-semibold text-voxsus-dark">
        <Edit3 className="h-4 w-4" />
        Digite sua pergunta
      </h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ex: Como agendar uma consulta no SUS?"
          className="input-field min-h-[100px] resize-none"
          rows={3}
          aria-label="Digite ou revise sua pergunta"
        />

        {erro && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {erro}
          </div>
        )}

        <button
          type="submit"
          disabled={!texto.trim() || enviando}
          className="btn-primary flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {enviando ? 'Enviando...' : 'Enviar pergunta'}
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}
