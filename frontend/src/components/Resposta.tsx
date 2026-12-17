import { useState, useEffect, useRef } from 'react'
import { Volume2, VolumeX, RefreshCw, Pause, Play } from 'lucide-react'

export function Resposta() {
  const [resposta, setResposta] = useState<string | null>(null)
  const [reproduzindo, setReproduzindo] = useState(false)
  const [interrompido, setInterrompido] = useState(false)
  const utteranceRef = useRef<any>(null)

  useEffect(() => {
    const handler = (e: CustomEvent) => {
      setResposta(e.detail.resposta || 'Resposta recebida.')
      setReproduzindo(false)
      setInterrompido(false)
    }
    window.addEventListener('voxsus-nova-resposta', handler as any)
    return () => window.removeEventListener('voxsus-nova-resposta', handler as any)
  }, [])

  const falar = (texto: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utt = new SpeechSynthesisUtterance(texto)
      utt.lang = 'pt-BR'
      utt.rate = 0.9
      utt.pitch = 1
      utt.onstart = () => setReproduzindo(true)
      utt.onend = () => setReproduzindo(false)
      utt.onerror = () => setReproduzindo(false)
      utteranceRef.current = utt
      window.speechSynthesis.speak(utt)
    }
  }

  const reproduzirNovamente = () => {
    if (resposta) {
      setInterrompido(false)
      falar(resposta)
    }
  }

  const interromper = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setReproduzindo(false)
      setInterrompido(true)
    }
  }

  useEffect(() => {
    if (resposta && !reproduzindo && !interrompido) {
      falar(resposta)
    }
  }, [resposta, reproduzindo, interrompido])

  return (
    <div className="card">
      <h3 className="font-semibold text-voxsus-dark mb-4 flex items-center gap-2">
        <Volume2 className="w-4 h-4" /> Resposta da VOXSUS
      </h3>

      {resposta ? (
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-voxsus-dark leading-relaxed">
            {resposta}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={reproduzirNovamente}
              disabled={reproduzindo}
              className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {reproduzindo ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              {reproduzindo ? 'Pausar' : 'Ouvir novamente'}
            </button>
            <button
              onClick={interromper}
              className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <VolumeX className="w-4 h-4" /> Interromper
            </button>
          </div>

          {reproduzindo && (
            <p className="text-xs text-green-600 bg-green-50 px-3 py-2 rounded">Reproduzindo áudio...</p>
          )}
        </div>
      ) : (
        <div className="text-center py-10 text-gray-400">
          <p>Nenhuma resposta ainda.</p>
          <p className="text-xs mt-2">Faça uma pergunta por voz ou texto.</p>
        </div>
      )}
    </div>
  )
}