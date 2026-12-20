import { useState } from 'react'
import {
  Mic, Contrast, Type, AlertTriangle, HeartPulse,
  ShieldCheck, MessageCircle, Accessibility, Phone
} from 'lucide-react'
import { Microfone } from './components/Microfone'
import { TextoInput } from './components/TextoInput'
import { Resposta } from './components/Resposta'
import { Historico } from './components/Historico'

export default function App() {
  const [modoAltoContraste, setModoAltoContraste] = useState(false)
  const [textoAmpliado, setTextoAmpliado] = useState(false)

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${modoAltoContraste ? 'alto-contraste' : 'bg-blue-100 text-blue-950'} ${textoAmpliado ? 'texto-ampliado' : ''}`}>
      <header className="relative overflow-hidden bg-gradient-to-r from-blue-950 via-blue-800 to-blue-700 text-white shadow-lg">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[35px] border-white" />
          <div className="absolute right-40 -bottom-40 h-72 w-72 rounded-full border-[25px] border-white" />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50/15 ring-1 ring-white/30">
                <HeartPulse className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight">VOXSUS</h1>
                <p className="text-sm text-blue-100">Saúde pública por voz e texto</p>
              </div>
            </div>

            <div id="acessibilidade-controles" className="flex flex-wrap gap-2 scroll-mt-6">
              <button
                type="button"
                onClick={() => setModoAltoContraste(!modoAltoContraste)}
                aria-pressed={modoAltoContraste}
                aria-label="Alternar alto contraste"
                className="flex items-center gap-2 rounded-xl border border-white/30 bg-blue-50/10 px-3 py-2 text-sm font-semibold transition hover:bg-blue-50/20 focus-visible:outline-white"
              >
                <Contrast className="h-5 w-5" />
                <span>Contraste</span>
              </button>
              <button
                type="button"
                onClick={() => setTextoAmpliado(!textoAmpliado)}
                aria-pressed={textoAmpliado}
                aria-label="Alternar texto ampliado"
                className="flex items-center gap-2 rounded-xl border border-white/30 bg-blue-50/10 px-3 py-2 text-sm font-semibold transition hover:bg-blue-50/20 focus-visible:outline-white"
              >
                <Type className="h-5 w-5" />
                <span>{textoAmpliado ? 'Texto normal' : 'Aumentar texto'}</span>
              </button>
            </div>
          </div>

          <div className="max-w-3xl pb-2 pt-3">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-blue-50/10 px-3 py-1 text-xs font-semibold tracking-wide text-blue-100">
              <Accessibility className="h-4 w-4" />
              ACESSIBILIDADE E INCLUSÃO
            </span>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              Informação em saúde que fala a sua língua.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
              Faça perguntas por voz ou texto e receba informações sobre o SUS de forma simples e acessível.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-8 grid gap-4 sm:grid-cols-3" aria-label="Recursos da plataforma">
          <div role="button" tabIndex={0} onClick={() => document.getElementById("microfone")?.scrollIntoView({ behavior: "smooth", block: "center" })} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); document.getElementById("microfone")?.scrollIntoView({ behavior: "smooth", block: "center" }) } }} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-blue-100 bg-blue-200 p-4 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-200">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-800">
              <Mic className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-white">Pergunte por voz</p>
              <p className="text-xs text-blue-100">Fale naturalmente</p>
            </div>
          </div>
          <div role="button" tabIndex={0} onClick={() => document.getElementById("respostas")?.scrollIntoView({ behavior: "smooth", block: "center" })} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); document.getElementById("respostas")?.scrollIntoView({ behavior: "smooth", block: "center" }) } }} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-blue-100 bg-blue-200 p-4 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-200">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-800">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-white">Receba respostas</p>
              <p className="text-xs text-blue-100">Texto simples e áudio</p>
            </div>
          </div>
          <div role="button" tabIndex={0} onClick={() => document.getElementById("acessibilidade-controles")?.scrollIntoView({ behavior: "smooth", block: "center" })} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); document.getElementById("acessibilidade-controles")?.scrollIntoView({ behavior: "smooth", block: "center" }) } }} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-blue-100 bg-blue-200 p-4 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-200">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-800">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-white">Acesso inclusivo</p>
              <p className="text-xs text-blue-100">Recursos de acessibilidade</p>
            </div>
          </div>
        </section>

        <section className="mb-8 overflow-hidden rounded-2xl border border-amber-200 bg-amber-50 shadow-sm" aria-labelledby="emergencia-titulo">
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <h2 id="emergencia-titulo" className="font-bold text-amber-950">Atenção: em caso de emergência médica</h2>
                <p className="mt-1 text-sm leading-relaxed text-amber-900">
                  Esta plataforma é informativa e não substitui atendimento profissional. Em situações de urgência ou emergência médica, ligue para o SAMU.
                </p>
              </div>
            </div>
            <a
              href="tel:192"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-700 px-6 py-3 font-extrabold text-white shadow-sm transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
              aria-label="Ligar para o SAMU, número 192"
            >
              <Phone className="h-5 w-5" />
              SAMU 192
            </a>
          </div>
        </section>

        <div className="mb-5">
          <h2 className="text-2xl font-extrabold tracking-tight text-blue-950">Como podemos ajudar?</h2>
          <p className="mt-1 text-sm text-blue-800">Escolha como deseja conversar com a VOXSUS.</p>
        </div>

        <div className="grid items-stretch gap-6 sm:grid-cols-2">
          <section className="contents" aria-label="Envio de perguntas">
            <div id="microfone" className="scroll-mt-6"><Microfone /></div>
            <TextoInput />
          </section>

          <section id="respostas" className="contents scroll-mt-6" aria-label="Respostas e histórico">
            <Resposta />
            <Historico />
          </section>
        </div>
      </main>

      <footer className="mt-12 border-t border-blue-300 bg-blue-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-7 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-blue-800">
            <ShieldCheck className="mr-1 inline h-4 w-4 text-blue-700" />
            Dados fictícios utilizados apenas para demonstração. Nenhum dado real de paciente.
          </p>
          <p className="text-xs text-blue-700">
            VOXSUS | Hackathon Tech Girls 2026 | Acessibilidade e inclusão no acesso à informação sobre o SUS. | Desenvolvido por Iris Gregorio.
          </p>
        </div>
      </footer>
    </div>
  )
}





