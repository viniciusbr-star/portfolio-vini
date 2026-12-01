import { useState } from 'react'
import { menu, perfil } from '../data/portfolio'

export function Header() {
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      onKeyDown={(e) => e.key === 'Escape' && fechar()}
    >
      <a
        href="#conteudo"
        className="botao botao-preto sr-only focus:not-sr-only focus:absolute focus:top-20 focus:left-4"
      >
        Ir para o conteúdo
      </a>

      <div className="mx-auto max-w-6xl rounded-[1.75rem] border border-ink/10 bg-cream shadow-soft">
        <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-5">
          <a
            href="#inicio"
            onClick={fechar}
            className="rounded-full font-display text-2xl tracking-wide uppercase"
          >
            {perfil.nomeCurto}
            <span className="text-cobalt" aria-hidden="true">
              .
            </span>
          </a>

          <button
            type="button"
            className="botao botao-preto min-h-11 py-2 md:hidden"
            aria-expanded={aberto}
            aria-controls="menu-principal"
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? 'Fechar' : 'Menu'}
          </button>

          <nav aria-label="Navegação principal" className="hidden md:block">
            <ul className="flex items-center gap-1 text-sm">
              {menu.slice(0, -1).map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block rounded-full px-4 py-2.5 hover:bg-ink/6"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
              <li>
                <a href={menu.at(-1).href} className="botao botao-preto ml-2 min-h-11 py-2">
                  {menu.at(-1).rotulo}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <nav
          id="menu-principal"
          aria-label="Navegação principal"
          className={`border-t border-ink/10 p-2 md:hidden ${aberto ? 'block' : 'hidden'}`}
        >
          <ul>
            {menu.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={fechar}
                  className="block rounded-2xl px-4 py-3.5 text-base hover:bg-mint"
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
