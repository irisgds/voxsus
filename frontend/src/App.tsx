import { useState } from 'react'
import { Mic, Volume2, VolumeX, Edit3, History, Contrast, Zap, AlertTriangle, Typewriter } from 'lucide-react'
import { Microfone } from './components/Microfone'
import { TextoInput } from './components/TextoInput'
import { Resposta } from './components/Resposta'
import { Historico } from './components/Historico'
import { Acesso } from './components/Acesso'

export default function App() {
  const [modoAltoContraste, setModoAltoContraste] = useState(false)
  const [textoAmpliado, setTextoAmpliado] = useState(false)

  return (
    <div className={`min-h-screen transition-colors duration-300 ${modoAltoContraste ? 'alto-contraste' : 'bg-voxsus-light text-voxsus-dark'} ${textoAmpliado ? 'texto-ampliado' : ''} font-sans`}>
      {/* Cabeçalho */}
      <header className="border-b border-gray-200 alto-contraste:border-white pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-voxsus-primary rounded-lg flex items-center justify-center">
                <Typewriter className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-voxsus-primary alto-contraste:text-white tracking-tight">VOXSUS</h1>
                <p className="text-sm text-gray-600 alto-contraste:text-gray-300">Saúde pública por voz e texto</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setModoAltoContraste(!modoAltoContraste)}
                className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 alto-contraste:bg-black alto-contraste:border-white alto-contraste:text-white transition-colors"
                aria-label={modoAltoContraste ? 'Desativar alto contraste' : 'Ativar alto contraste'}
                title={modoAltoContraste ? 'Desativar alto contraste' : 'Ativar alto contraste'}
              >
                <Contrast className="w-5 h-5" />
              </button>
              <button
                onClick={() => setTextoAmpliado(!textoAmpliado)}
                className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 alto-contraste:bg-black alto-contraste:border-white alto-contraste:text-white transition-colors"
                aria-label={textoAmpliado ? 'Reduzir texto' : 'Ampliar texto'}
                title={textoAmpliado ? 'Reduzir texto' : 'Ampliar texto'}
              >
                <Zap className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Aviso legal */}
        <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-lg alto-contraste:bg-amber-900/30 alto-contraste:border-amber-700">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 alto-contraste:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-800 alto-contraste:text-amber-200 mb-1">Aviso importante</h3>
              <p className="text-sm text-amber-700 alto-contraste:text-amber-300">
                Esta plataforma é informativa e <strong>não substitui</strong> o atendimento, diagnóstico ou orientação de um profissional de saúde. Em caso de emergência, procure uma unidade de saúde ou ligue 190 (SAMU).
              </p>
            </div>
          </div>
        </div>

        {/* Área principal */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Coluna esquerda: entrada */}
          <div className="lg:col-span-7 space-y-6">
            <Microfone />
            <TextoInput />
          </div>

          {/* Coluna direita: resposta e histórico */}
          <div className="lg:col-span-5 space-y-6">
            <Resposta />
            <Historico />
          </div>
        </div>
      </main>

      {/* Rodapé */}
      <footer className="border-t border-gray-200 alto-contraste:border-white bg-white alto-contraste:bg-black mt-auto py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4">
          <p className="text-sm text-gray-500 alto-contraste:text-gray-400">
            Dados fictícios utilizados apenas para demonstração. Sem dados reais de pacientes.
          </p>
          <p className="text-xs text-gray-400 alto-contraste:text-gray-500">
            VOXSUS - Hackathon 2026 | Acessibilidade e inclusão na informação sobre o SUS
          </p>
        </div>
      </footer>
    </div>
  )
}