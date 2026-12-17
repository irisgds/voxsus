import { useState } from 'react'
import { History, RefreshCw } from 'lucide-react'

interface ItemHistorico {
  pergunta: string
  resposta: string
  timestamp: Date
}

export function Historico() {
  const [itens, setItens] = useState<ItemHistorico[]>([])
  const [expanded, setExpanded] = useState<number | null>(null)

  useEffect(() => {
    const handler = (e: CustomEvent) => {
      const item: ItemHistorico = {
        pergunta: e.detail.texto || '',
        resposta: e.detail.resposta || '',
        timestamp: new Date(),
      }
      setItens((prev) => [item, ...prev])
    }
    window.addEventListener('voxsus-nova-resposta', handler as any)
    return () => window.removeEventListener('voxsus-nova-resposta', handler as any)
  }, [])

  const limparHistorico = () => {
    setItens([])
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-voxsus-dark flex items-center gap-2">
          <History className="w-4 h-4" /> Histórico da sessão
        </h3>
        <button
          onClick={limparHistorico}
          disabled={itens.length === 0}
          className="text-xs text-gray-500 hover:text-red-500 disabled:opacity-50 underline"
        >
          Limpar
        </button>
      </div>

      {itens.length === 0 ? (
        <div className="text-center py-8 text-gray-400 text-sm">
          <p>Nenhuma interação ainda.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {itens.map((item, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-gray-500 font-medium">Pergunta</span>
                <span className="text-xs text-gray-400">{item.timestamp.toLocaleTimeString('pt-BR')}</span>
              </div>
              <p className="text-sm text-voxsus-dark mb-2">{item.pergunta}</p>
              <button
                onClick={() => setExpanded(expanded === index ? null : index)}
                className="text-xs text-voxsus-primary underline hover:text-voxsus-secondary flex items-center gap-1"
              >
                {expanded === index ? 'Ocultar resposta' : 'Ver resposta'}
                {expanded === index ? <RefreshCw className="w-3 h-3" /> : null}
              </button>
              {expanded === index && (
                <div className="mt-2 pt-2 border-t border-gray-100">
                  <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">{item.resposta}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}