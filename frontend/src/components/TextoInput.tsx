import { useState, useEffect, type FormEvent } from 'react'
import { Edit3, Send } from 'lucide-react'

export function TextoInput() {
  const [texto, setTexto] = useState('')
  const [enviando, setEnviando] = useState(false)
      setErro(`${mensagem} Verifique se o servidor está funcionando e tente novamente.`)

  useEffect(() => {
    const receberTexto = (evento: Event) => {
      const detalhe = (evento as CustomEvent).detail
      if (detalhe?.texto) {
        let pergunta = detalhe.texto.trim()
        pergunta = pergunta.charAt(0).toLocaleUpperCase('pt-BR') + pergunta.slice(1)
        if (pergunta && !/[?!.]$/.test(pergunta)) pergunta += '?'
        setTexto(pergunta)
      setErro(`${mensagem} Verifique se o servidor está funcionando e tente novamente.`)
      }
    }

    window.addEventListener('voxsus-texto-reconhecido', receberTexto)

    return () => {
      window.removeEventListener('voxsus-texto-reconhecido', receberTexto)
    }
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    let pergunta = texto.trim()
    pergunta = pergunta.charAt(0).toLocaleUpperCase('pt-BR') + pergunta.slice(1)
    if (!pergunta || enviando) return

    // Acrescenta ponto de interrogacao quando estiver faltando.
    if (!/[?!.]$/.test(pergunta)) {
      pergunta += '?'
    }

    setTexto(pergunta)

    window.dispatchEvent(new Event('voxsus-preparar-audio'))
    setEnviando(true)
      setErro(`${mensagem} Verifique se o servidor está funcionando e tente novamente.`)

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL?.replace(/\/$/, '') || ''}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto: pergunta }),
      })

      const corpo = await response.text()

      if (!corpo.trim()) {
        throw new Error('O servidor retornou uma resposta vazia.')
      }

      let data: any

      try {
        data = JSON.parse(corpo)
      } catch {
        throw new Error('O servidor retornou uma resposta inválida.')
      }

      if (!response.ok) {
        throw new Error(data.detail || data.erro || 'Não foi possível obter uma resposta.')
      }

      const respostaFinal = data.resposta || data.response || data.mensagem

      if (!respostaFinal) {
        throw new Error('A inteligência artificial não retornou uma resposta.')
      }

      window.dispatchEvent(
        new CustomEvent('voxsus-nova-resposta', {
          detail: {
            ...data,
            texto: pergunta,
            resposta: respostaFinal,
          },
        })
      )

      setTexto('')
    } catch (error) {
      const mensagem =
        error instanceof Error
          ? error.message
          : 'Erro inesperado ao enviar sua pergunta.'

      setErro(`${mensagem} Verifique se o servidor está funcionando e tente novamente.`)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="card">
      <h3 className="mb-4 flex items-center gap-2 font-semibold text-white frase-destaque">
        <Edit3 className="h-4 w-4" />
        Digite sua pergunta
      </h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={texto}
          onChange={(e) => {
            const valor = e.target.value
            setTexto(valor ? valor.charAt(0).toLocaleUpperCase('pt-BR') + valor.slice(1) : valor)
          }}
          onBlur={(e) => {
            const valor = e.target.value.trim()
            if (valor && !/[?!.]$/.test(valor)) setTexto(valor + '?')
          }}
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






