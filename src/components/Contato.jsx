import { contato, perfil } from '../data/portfolio'

export function Contato() {
  const { email, github, linkedin } = contato
  const pilula = 'botao border border-ink/15 hover:bg-mint'

  return (
    <footer id="contato" aria-labelledby="titulo-contato" className="overflow-hidden px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-6xl text-center">
        <h2 id="titulo-contato" className="text-[clamp(4rem,13vw,10rem)] leading-[0.92]">
          Contato
        </h2>

        <a
          href={`mailto:${email}`}
          className="botao botao-preto mt-8 max-w-full px-6 py-4 break-all sm:text-base"
        >
          {email}
        </a>

        <ul className="mt-4 flex flex-wrap justify-center gap-3">
          <li>
            <a href={github.url} target="_blank" rel="noopener noreferrer" className={pilula}>
              GitHub · {github.usuario} <span aria-hidden="true">↗</span>
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </li>
          {linkedin.url && (
            <li>
              <a href={linkedin.url} target="_blank" rel="noopener noreferrer" className={pilula}>
                LinkedIn · {linkedin.usuario} <span aria-hidden="true">↗</span>
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          )}
        </ul>

        {!linkedin.url && <p className="mt-4 text-sm text-ink/70">LinkedIn: {linkedin.usuario}</p>}

        <div className="mt-20 flex flex-col items-center justify-between gap-2 border-t border-ink/10 py-6 text-xs text-ink/70 sm:flex-row">
          <p>{perfil.nome}</p>
          <p>{perfil.cidade}</p>
          <a href="#inicio" className="rounded-full px-3 py-2 underline underline-offset-4">
            Voltar ao topo
          </a>
        </div>
      </div>

      <p
        className="-mb-[0.16em] flex justify-between font-display text-[23vw] leading-[0.8] text-ink/8 uppercase select-none"
        aria-hidden="true"
      >
        <span>Vini</span>
        <span>cius</span>
      </p>
    </footer>
  )
}
