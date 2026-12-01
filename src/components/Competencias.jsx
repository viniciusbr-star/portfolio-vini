import { competencias } from '../data/portfolio'

export function Competencias() {
  return (
    <section id="competencias" aria-labelledby="titulo-competencias" className="px-3 sm:px-6">
      <div className="sobre-preto mx-auto max-w-[100rem] rounded-[2.5rem] bg-ink px-6 py-16 text-cream sm:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 id="titulo-competencias" className="text-[clamp(3rem,14vw,6rem)] leading-none">
            Competências técnicas
          </h2>

          <dl className="mt-12 border-t border-cream/15">
            {competencias.map((grupo) => (
              <div
                key={grupo.area}
                className="grid gap-3 border-b border-cream/15 py-7 md:grid-cols-[1fr_2fr] md:items-center"
              >
                <dt className="text-sm text-cream/70">{grupo.area}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-8 gap-y-2">
                    {grupo.itens.map((item) => (
                      <li
                        key={item}
                        className="font-display text-4xl leading-none uppercase transition-colors hover:text-mint sm:text-6xl"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
