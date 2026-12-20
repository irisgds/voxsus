import { useState, useEffect } from 'react'
import { History, RefreshCw, Trash2, MessageSquareText, Clock } from 'lucide-react'

interface ItemHistorico {
  pergunta: string
  resposta: string
  timestamp: Date
}

export function Historico() {
  const [itens, setItens] = useState<ItemHistorico[]>([])
  const [expanded, setExpanded] = useState<number | null>(null)

  useEffect(() => {
    const handler = (e: Event) => {
      const evento = e as CustomEvent
      const item: ItemHistorico = {
        pergunta: evento.detail?.texto || '',
        resposta: evento.detail?.resposta || '',
        timestamp: new Date(),
      }
      setItens((prev) => [item, ...prev])
    }

    window.addEventListener('voxsus-nova-resposta', handler)
    return () => window.removeEventListener('voxsus-nova-resposta', handler)
  }, [])

  const limparHistorico = () => {
    setItens([])
    setExpanded(null)
  }

  return (
    <div className="card overflow-hidden">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700">
            <History className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Histórico da sessão</h3>
            <p className="text-xs text-slate-500">
              {itens.length === 1 ? '1 interação registrada' : `${itens.length} interações registradas`}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={limparHistorico}
          disabled={itens.length === 0}
          className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Limpar histórico"
        >
          <Trash2 className="h-4 w-4" />
          Limpar
        </button>
      </div>

      {itens.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center">
          <MessageSquareText className="mx-auto mb-3 h-9 w-9 text-slate-300" />
          <p className="font-semibold text-slate-600">Nenhuma interação ainda.</p>
          <p className="mt-1 text-xs text-slate-400">Suas perguntas e respostas aparecerão aqui.</p>
        </div>
      ) : (
        <div className="max-h-96 space-y-3 overflow-y-auto pr-1">
          {itens.map((item, index) => (
            <article key={`${item.timestamp.getTime()}-${index}`} className="rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-200 hover:shadow-sm">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wide text-blue-700">Pergunta</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="h-3 w-3" />
                  {item.timestamp.toLocaleTimeString('pt-BR')}
                </span>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-slate-700">{item.pergunta}</p>
              <button
                type="button"
                onClick={() => setExpanded(expanded === index ? null : index)}
                className="flex items-center gap-1.5 rounded-lg text-xs font-semibold text-teal-700 transition hover:text-teal-900 focus-visible:outline-2 focus-visible:outline-teal-700"
                aria-expanded={expanded === index}
              >
                {expanded === index ? 'Ocultar resposta' : 'Ver resposta'}
                <RefreshCw className={`h-3 w-3 transition-transform ${expanded === index ? 'rotate-180' : ''}`} />
              </button>
              {expanded === index && (
                <div className="mt-3 rounded-lg border border-teal-100 bg-teal-50 p-3">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-teal-800">Resposta</p>
                  <p className="text-sm leading-relaxed text-slate-700">{item.resposta}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
