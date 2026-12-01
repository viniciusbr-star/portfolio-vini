import { perfil } from '../data/portfolio'
import { Oculos } from './Oculos'

// Ícones que ficam no meio do título
function Selo({ className = '', children }) {
  return (
    <span
      className={`inline-grid size-[0.82em] shrink-0 place-items-center overflow-hidden rounded-[28%] shadow-soft transition-transform duration-300 hover:rotate-0 ${className}`}
      aria-hidden="true"
    >
      {children}
    </span>
  )
}

const linha = 'flex flex-wrap items-center justify-center gap-x-[0.2em]'

export function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-svh flex-col items-center justify-between px-5 pt-28 pb-8 text-center sm:pt-32"
    >
      <div className="flex w-full flex-1 flex-col items-center justify-center">
        <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-ink/12 px-4 py-2 text-xs sm:text-sm">
          <span className="size-2 rounded-full bg-cobalt" aria-hidden="true" />
          {perfil.nome}
        </p>

        <h1 className="w-full max-w-6xl text-[clamp(3rem,min(11.5vw,13.5svh),9.5rem)] leading-[0.98] tracking-[0.005em]">
          <span className={linha}>
            Soluções
            {' '}
            <Selo className="-rotate-6 bg-ink text-mint">
              <svg viewBox="0 0 48 48" className="size-[62%]" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 14 5 24l10 10M33 14l10 10-10 10M28 9l-8 30" />
              </svg>
            </Selo>{' '}
            tecnológicas
          </span>{' '}
          <span className={linha}>
            e automatizadas
            {' '}
            <Selo className="rotate-6 bg-cobalt">
              <img
                src={perfil.foto}
                alt=""
                className="size-full scale-[1.7] object-cover object-[50%_40%]"
              />
            </Selo>{' '}
          </span>{' '}
          <span className={linha}>
            para
            {' '}
            <Selo className="-rotate-3 bg-mint text-ink">
              <Oculos className="w-[80%]" />
            </Selo>{' '}
            problemas reais
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-sm leading-7 text-ink/70 sm:text-base sm:leading-8">
          {perfil.apresentacao}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#projetos" className="botao botao-preto">
            Ver projetos
          </a>
          <a href="#contato" className="botao botao-suave">
            Entrar em contato <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <dl className="mt-12 grid w-full max-w-3xl divide-y divide-ink/10 border-t border-ink/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {perfil.destaques.map((item) => (
          <div key={item.rotulo} className="px-4 py-3 sm:pt-5">
            <dt className="rotulo">
              {item.rotulo}
            </dt>
            <dd className="text-xs leading-6 sm:text-sm">{item.valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
