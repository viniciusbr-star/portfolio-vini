import { useState } from 'react'
import { perfil, sobre } from '../data/portfolio'
import { Oculos } from './Oculos'

// Larguras das barras do código decorativo
const BARRAS = [3, 1, 1, 2, 4, 1, 2, 1, 3, 1, 1, 4, 2, 1, 3, 2, 1, 1, 4, 1, 2, 3, 1, 2, 1, 4, 1, 3]

function Cracha() {
  const [colorida, setColorida] = useState(false)

  return (
    <div className="mx-auto w-full max-w-md">
      {/* Cordão */}
      <div className="flex flex-col items-center" aria-hidden="true">
        <svg viewBox="0 0 120 70" className="h-16 w-28 text-cobalt" fill="none" stroke="currentColor" strokeWidth="6">
          <path d="M8 0 55 66M112 0 65 66" />
        </svg>
        <span className="-mt-1 h-6 w-8 rounded-md border-4 border-ink" />
      </div>

      <div className="relative -mt-2 rounded-[2rem] border border-ink/10 bg-cream p-5 shadow-soft sm:p-6 lg:-rotate-2">
        <span className="mx-auto mb-4 block h-3 w-16 rounded-full bg-ink/15" aria-hidden="true" />

        <div className="rotulo mb-4 flex justify-between" aria-hidden="true">
          <span>VS · Crachá</span>
          <span>Nº 0001</span>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-cobalt">
          <img
            src={perfil.foto}
            alt={perfil.fotoAlt}
            loading="lazy"
            width="684"
            height="913"
            className={`aspect-[4/5] w-full object-cover object-[50%_45%] transition-[filter] duration-300 ${
              colorida ? '' : 'mix-blend-screen contrast-125 grayscale'
            }`}
          />
          <button
            type="button"
            aria-pressed={colorida}
            onClick={() => setColorida((v) => !v)}
            className="absolute right-3 bottom-3 min-h-11 rounded-full bg-cream px-4 text-xs font-bold hover:bg-mint"
          >
            {colorida ? 'Foto em azul' : 'Foto colorida'}
          </button>
        </div>

        <p className="mt-5 font-display text-4xl leading-none uppercase sm:text-5xl">{perfil.nome}</p>

        <dl className="mt-4 divide-y divide-ink/10 border-t border-ink/10 text-sm">
          {sobre.cracha.map((campo) => (
            <div key={campo.rotulo} className="grid grid-cols-[5rem_1fr] items-baseline gap-3 py-2.5">
              <dt className="rotulo">{campo.rotulo}</dt>
              <dd className={campo.pendente ? 'pendente text-ink/70' : ''}>{campo.valor}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex items-end justify-between gap-6" aria-hidden="true">
          <div className="flex h-10 items-stretch gap-[3px]">
            {BARRAS.map((largura, i) => (
              <span key={i} className="bg-ink" style={{ width: largura }} />
            ))}
          </div>
          <span className="grid size-20 shrink-0 rotate-12 place-items-center rounded-full bg-mint">
            <Oculos className="w-14" />
          </span>
        </div>
      </div>
    </div>
  )
}

export function Sobre() {
  return (
    <section
      id="sobre"
      aria-labelledby="titulo-sobre"
      className="border-t border-ink/10 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="order-2 lg:order-1">
          <Cracha />
        </div>

        <div className="order-1 lg:order-2">
          <h2 id="titulo-sobre" className="text-7xl leading-none sm:text-8xl">
            Sobre mim
          </h2>
          <div className="mt-6 space-y-4 text-base leading-8">
            {sobre.paragrafos.map((texto) => (
              <p key={texto}>{texto}</p>
            ))}
          </div>

          <h3 className="mt-14 text-4xl leading-none">Trajetória</h3>
          {sobre.trajetoria.map((bloco) => (
            <div key={bloco.grupo} className="mt-7">
              <h4 className="font-display text-lg tracking-[0.18em] text-cobalt uppercase">{bloco.grupo}</h4>
              <ol className="mt-2 divide-y divide-ink/10 border-t border-ink/10">
                {bloco.itens.map((item) => (
                  <li key={item.titulo} className="grid grid-cols-[5.75rem_1fr] gap-4 py-4">
                    <span className={`text-sm text-ink/70 ${item.periodoPendente ? 'pendente' : ''}`}>
                      {item.periodo}
                    </span>
                    <div className={item.pendente ? 'pendente' : ''}>
                      <p className="text-sm font-bold">{item.titulo}</p>
                      <p className="mt-1 text-sm leading-6 text-ink/70">{item.detalhe}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
