import { useState } from 'react'
import { Edit3, Send } from 'lucide-react'

export function TextoInput() {
  const [texto, setTexto] = useState('')
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!texto.trim()) return
    setEnviando(true)
    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto }),
      })
      const data = await response.json()
      // Disparar evento para atualizar a resposta
      window.dispatchEvent(new CustomEvent('voxsus-nova-resposta', { detail: data }))
    } catch (error) {
      console.error('Erro ao enviar:', error)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="card">
      <h3 className="font-semibold text-voxsus-dark mb-4 flex items-center gap-2">
        <Edit3 className="w-4 h-4" /> Digite sua pergunta
      </h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Ex: Como agendar uma consulta no SUS?"
            className="input-field min-h-[100px] resize-none"
            rows={3}
          ></textarea>
        </div>
        <button
          type="submit"
          disabled={!texto.trim() || enviando}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {enviando ? 'Enviando...' : 'Enviar pergunta'}
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  )
}