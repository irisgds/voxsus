import { useState, useRef, useEffect } from 'react'
import { Mic, MicOff } from 'lucide-react'

export function Microfone() {
  const [escutando, setEscutando] = useState(false)
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.lang = 'pt-BR'
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false

      recognitionRef.current.onresult = (event: any) => {
        const resultado = event.results[0][0].transcript
        setTexto(resultado)
        setErro(null)
      }

      recognitionRef.current.onerror = (event: any) => {
        setErro('Não foi possível capturar o áudio. Tente novamente.')
        setEscutando(false)
      }

      recognitionRef.current.onend = () => {
        setEscutando(false)
      }
    }
  }, [])

  const iniciarEscuta = () => {
    if (!recognitionRef.current) {
      setErro('Seu navegador não suporta reconhecimento de voz.')
      return
    }
    setTexto('')
    setErro(null)
    setEscutando(true)
    try {
      recognitionRef.current.start()
    } catch {
      setErro('Erro ao iniciar o microfone.')
      setEscutando(false)
    }
  }

  const pararEscuta = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    setEscutando(false)
  }

  return (
    <div className="card">
      <div className="flex flex-col items-center gap-4">
        <div className="w-24 h-24 rounded-full flex items-center justify-center mb-2 transition-all duration-300"
             className={escutando ? 'bg-red-500 animate-pulse' : 'bg-voxsus-primary'}>
          <button
            onClick={escutando ? pararEscuta : iniciarEscuta}
            aria-label={escutando ? 'Parar gravação' : 'Iniciar gravação por voz'}
            className="w-14 h-14 rounded-full bg-white text-voxsus-primary flex items-center justify-center shadow-lg hover:scale-105 transition-transform focus:outline-none"
          >
            {escutando ? <MicOff className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
          </button>
        </div>
        <p className="text-sm font-medium text-voxsus-primary">{escutando ? 'Ouvindo... fale agora' : 'Toque no microfone para falar'}</p>
        {erro && (
          <div className="w-full px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            {erro}
          </div>
        )}
        {texto && (
          <div className="w-full px-4 py-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
            <span className="font-semibold">Você disse:</span> <span className="ml-2">{texto}</span>
          </div>
        )}
      </div>
    </div>
  )
}