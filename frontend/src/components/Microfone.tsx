import { useState, useRef, useEffect } from 'react'
import { Mic, MicOff } from 'lucide-react'

export function Microfone() {
  const [escutando, setEscutando] = useState(false)
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition

    if (!SpeechRecognition) {
      setErro('Seu navegador não suporta reconhecimento de voz. Utilize o Google Chrome.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'pt-BR'
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onresult = (event: any) => {
      let resultado = event.results[0][0].transcript.trim()
      resultado = resultado.charAt(0).toLocaleUpperCase('pt-BR') + resultado.slice(1)
      if (resultado && !/[?!.]$/.test(resultado)) resultado += '?'

      setTexto(resultado)
      setErro(null)

      window.dispatchEvent(
        new CustomEvent('voxsus-texto-reconhecido', {
          detail: { texto: resultado },
        })
      )
    }

    recognition.onerror = () => {
      setErro('Não foi possível capturar o áudio. Verifique a permissão do microfone e tente novamente.')
      setEscutando(false)
    }

    recognition.onend = () => {
      setEscutando(false)
    }

    recognitionRef.current = recognition

    return () => {
      recognition.stop()
      recognitionRef.current = null
    }
  }, [])

  const iniciarEscuta = () => {
    if (!recognitionRef.current) {
      setErro('Reconhecimento de voz indisponível neste navegador.')
      return
    }

    setTexto('')
    setErro(null)

    try {
      recognitionRef.current.start()
      setEscutando(true)
    } catch {
      setErro('Não foi possível iniciar o microfone. Tente novamente.')
      setEscutando(false)
    }
  }

  const pararEscuta = () => {
    recognitionRef.current?.stop()
    setEscutando(false)
  }

  return (
    <div className="card">
      <div className="flex flex-col items-center gap-4">
        <div className={`mb-2 flex h-24 w-24 items-center justify-center rounded-2xl transition-all duration-300 ${escutando ? 'animate-pulse bg-red-600 shadow-lg shadow-red-200' : 'bg-blue-700 shadow-xl shadow-blue-200'}`}>
          <button
            type="button"
            onClick={escutando ? pararEscuta : iniciarEscuta}
            aria-label={escutando ? 'Parar gravação' : 'Iniciar gravação por voz'}
            aria-pressed={escutando}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-blue-800 shadow-lg transition-transform hover:scale-105"
          >
            {escutando ? <MicOff className="h-7 w-7" /> : <Mic className="h-7 w-7" />}
          </button>
        </div>

        <p className="text-sm font-medium text-white frase-destaque">
          {escutando ? 'Ouvindo... fale agora' : 'Toque no microfone para falar'}
        </p>

        {erro && (
          <div role="alert" className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {erro}
          </div>
        )}

        {texto && (
          <div className="w-full rounded-lg border border-blue-200 bg-blue-100 px-4 py-3 text-sm text-blue-950">
            <span className="font-semibold frase-destaque">Você disse:</span>
            <span className="ml-2">{texto}</span>
            <p className="mt-2 text-xs text-blue-700 frase-destaque">
              Confira o texto no campo abaixo antes de enviar.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}




