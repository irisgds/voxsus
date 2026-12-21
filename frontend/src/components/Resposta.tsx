import { useState, useEffect, useRef } from 'react'
import { Volume2, VolumeX, Play } from 'lucide-react'

function prepararTextoParaFala(texto: string) {
  return texto
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/[*_~#]/g, '')
    .replace(/^\s*[-Ã¢â‚¬Â¢]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '. ')
    .trim()
}

export function Resposta() {
  const [resposta, setResposta] = useState<string | null>(null)
  const [reproduzindo, setReproduzindo] = useState(false)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  const falar = (texto: string) => {
    if (!('speechSynthesis' in window)) return

    window.speechSynthesis.cancel()

    const textoLimpo = prepararTextoParaFala(texto)
    if (!textoLimpo) return

    const utterance = new SpeechSynthesisUtterance(textoLimpo)
    utterance.lang = 'pt-BR'
    utterance.rate = 0.9
    utterance.pitch = 1

    utterance.onstart = () => setReproduzindo(true)
    utterance.onend = () => setReproduzindo(false)
    utterance.onerror = () => setReproduzindo(false)

    utteranceRef.current = utterance
    window.speechSynthesis.resume()
    window.speechSynthesis.speak(utterance)
  }

  useEffect(() => {
    const handler = (evento: Event) => {
      const detalhe = (evento as CustomEvent).detail
      const novaResposta =
        detalhe?.resposta || 'Resposta recebida, mas o conteÃƒÂºdo nÃƒÂ£o foi identificado.'

      setResposta(novaResposta)
    }

    const prepararAudio = () => {
      if (!('speechSynthesis' in window)) return

      const desbloqueio = new SpeechSynthesisUtterance(' ')
      desbloqueio.lang = 'pt-BR'
      desbloqueio.volume = 0
      window.speechSynthesis.speak(desbloqueio)
    }
    window.addEventListener('voxsus-nova-resposta', handler)
    window.addEventListener('voxsus-preparar-audio', prepararAudio)

    return () => {
      window.removeEventListener('voxsus-nova-resposta', handler)
      window.removeEventListener('voxsus-preparar-audio', prepararAudio)
      window.speechSynthesis?.cancel()
    }
  }, [])

  useEffect(() => {
    if (resposta) falar(resposta)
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
      <h3 className="mb-4 flex items-center gap-2 font-semibold text-white frase-destaque">
        <Volume2 className="h-4 w-4" />
        Resposta da VOXSUS
      </h3>

      {resposta ? (
        <div className="space-y-4">
          <div className="frase-destaque bloco-resposta p-4 leading-relaxed">
            {resposta}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reproduzirNovamente}
              disabled={reproduzindo}
              className="btn-secondary fixed bottom-4 right-4 z-50 flex w-auto items-center justify-center gap-2 shadow-lg disabled:cursor-not-allowed disabled:opacity-50 sm:static sm:w-auto"
            >
              <Play className="h-4 w-4" />
              {reproduzindo ? 'Reproduzindo...' : 'Ouvir novamente'}
            </button>

            <button
              type="button"
              onClick={interromper}
              disabled={!reproduzindo}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-950 px-4 py-3 font-semibold text-white transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <VolumeX className="h-4 w-4" />
              Interromper
            </button>
          </div>

          {reproduzindo && (
            <p role="status" className="rounded bg-blue-100 px-3 py-2 text-xs text-blue-950">
              Reproduzindo Ã¡udio...
            </p>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-10 text-center text-blue-100">
            <p className="frase-destaque">Nenhuma resposta ainda.</p>
            <p className="frase-destaque text-xs">FaÃ§a uma pergunta por voz ou texto.</p>
          </div>
      )}
    </div>
  )
}



