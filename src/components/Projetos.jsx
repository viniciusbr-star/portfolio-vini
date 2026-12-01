import { projetos } from '../data/portfolio'
import { Roda } from './Roda'

// Posição de cada cartão na grade solta do desktop (repete a cada 6)
const posicoes = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-40',
  'lg:col-span-6 lg:-mt-12',
  'lg:col-span-5 lg:col-start-8 lg:mt-24',
  'lg:col-span-6 lg:col-start-3 lg:-mt-8',
  'lg:col-span-4 lg:col-start-9 lg:mt-24',
]

function Capa({ projeto }) {
  if (projeto.imagem) {
    return (
      <img
        src={projeto.imagem}
        alt={projeto.imagemAlt}
        loading="lazy"
        width="960"
        height="600"
        className="aspect-[16/10] w-full rounded-2xl object-cover object-top"
      />
    )
  }

  // Capa desenhada para projetos sem captura de tela
  return (
    <div className="grid aspect-[16/10] w-full place-items-center rounded-2xl bg-cobalt" aria-hidden="true">
      <div className="w-[34%] -rotate-6 rounded-[1.5rem] border-[5px] border-ink bg-cream p-3 shadow-soft">
        <div className="mx-auto mb-3 h-1.5 w-1/3 rounded-full bg-ink" />
        {[true, true, false, false].map((feita, i) => (
          <div key={i} className="mb-2 flex items-center gap-2">
            <span className={`size-3.5 shrink-0 rounded-full border-2 border-ink ${feita ? 'bg-mint' : ''}`} />
            <span className={`h-1.5 rounded-full bg-ink/20 ${i % 2 ? 'w-2/3' : 'w-full'}`} />
          </div>
        ))}
      </div>
    </div>
  )
}

function Cartao({ projeto, className }) {
  return (
    <article
      id={`projeto-${projeto.id}`}
      aria-labelledby={`titulo-${projeto.id}`}
      className={`self-start rounded-[2rem] border border-ink/10 bg-cream p-3 shadow-soft transition-transform duration-300 hover:-translate-y-1.5 ${className}`}
    >
      <Capa projeto={projeto} />

      <div className="px-3 pt-5 pb-3 sm:px-4">
        <p className="rotulo mb-2">{projeto.tipo}</p>
        <h3 id={`titulo-${projeto.id}`} className="text-4xl leading-none sm:text-5xl">
          {projeto.titulo}
        </h3>
        <p className="mt-4 text-sm leading-7">{projeto.descricao}</p>
        <p className="mt-3 text-sm leading-7 text-ink/70">
          <strong className="text-ink">Minha atuação: </strong>
          {projeto.atuacao}
        </p>

        {projeto.tecnologias.length > 0 && (
          <ul aria-label="Tecnologias" className="mt-5 flex flex-wrap gap-2">
            {projeto.tecnologias.map((t) => (
              <li key={t} className="rounded-full bg-ink/6 px-3 py-1.5 text-xs">
                {t}
              </li>
            ))}
          </ul>
        )}

        {(projeto.site || projeto.codigo) && (
          <div className="mt-6 flex flex-wrap gap-2">
            {projeto.site && (
              <a href={projeto.site} target="_blank" rel="noopener noreferrer" className="botao botao-preto">
                Acessar o site <span aria-hidden="true">↗</span>
                <span className="sr-only">: {projeto.titulo} (abre em nova aba)</span>
              </a>
            )}
            {projeto.codigo && (
              <a href={projeto.codigo} target="_blank" rel="noopener noreferrer" className="botao botao-suave">
                Ver código
                <span className="sr-only">: {projeto.titulo} (abre em nova aba)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export function Projetos() {
  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="scroll-mt-0 border-t border-ink/10 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[100rem]">
        <Roda />
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl gap-6 lg:grid-cols-12 lg:gap-8">
        {projetos.map((projeto, i) => (
          <Cartao key={projeto.id} projeto={projeto} className={posicoes[i % posicoes.length]} />
        ))}
      </div>
    </section>
  )
}
