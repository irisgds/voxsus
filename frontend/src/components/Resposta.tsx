import { useState, useEffect, useRef } from 'react'
import { Volume2, VolumeX, Play } from 'lucide-react'

export function Resposta() {
  const [resposta, setResposta] = useState<string | null>(null)
  const [reproduzindo, setReproduzindo] = useState(false)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  const falar = (texto: string) => {
    if (!('speechSynthesis' in window)) return

    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(texto)
    utterance.lang = 'pt-BR'
    utterance.rate = 0.9
    utterance.pitch = 1

    utterance.onstart = () => setReproduzindo(true)
    utterance.onend = () => setReproduzindo(false)
    utterance.onerror = () => setReproduzindo(false)

    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }

  useEffect(() => {
    const handler = (evento: Event) => {
      const detalhe = (evento as CustomEvent).detail
      const novaResposta =
        detalhe?.resposta || 'Resposta recebida, mas o conteúdo não foi identificado.'

      setResposta(novaResposta)
    }

    window.addEventListener('voxsus-nova-resposta', handler)

    return () => {
      window.removeEventListener('voxsus-nova-resposta', handler)
      window.speechSynthesis?.cancel()
    }
  }, [])

  useEffect(() => {
    if (resposta) {
      falar(resposta)
    }
  }, [resposta])

  const reproduzirNovamente = () => {
    if (resposta) falar(resposta)
  }

  const interromper = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setReproduzindo(false)
    }
  }

  return (
    <div className="card">
      <h3 className="mb-4 flex items-center gap-2 font-semibold text-voxsus-dark">
        <Volume2 className="h-4 w-4" />
        Resposta da VOXSUS
      </h3>

      {resposta ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 leading-relaxed text-voxsus-dark">
            {resposta}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reproduzirNovamente}
              disabled={reproduzindo}
              className="btn-secondary flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              <Play className="h-4 w-4" />
              {reproduzindo ? 'Reproduzindo...' : 'Ouvir novamente'}
            </button>

            <button
              type="button"
              onClick={interromper}
              disabled={!reproduzindo}
              className="flex items-center justify-center gap-2 rounded-lg bg-gray-100 px-4 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <VolumeX className="h-4 w-4" />
              Interromper
            </button>
          </div>

          {reproduzindo && (
            <p role="status" className="rounded bg-green-50 px-3 py-2 text-xs text-green-700">
              Reproduzindo áudio...
            </p>
          )}
        </div>
      ) : (
        <div className="py-10 text-center text-gray-400">
          <p>Nenhuma resposta ainda.</p>
          <p className="mt-2 text-xs">Faça uma pergunta por voz ou texto.</p>
        </div>
      )}
    </div>
  )
}
