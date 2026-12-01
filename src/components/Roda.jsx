import { useEffect, useRef, useState } from 'react'
import { projetos, roda } from '../data/portfolio'
import { Oculos } from './Oculos'

const TOTAL = roda.length
const PASSO = (Math.PI * 2) / TOTAL
const VELOCIDADE = 0.12 // radianos por segundo
// Desalinha a altura dos cartões para parecerem soltos
const DESVIOS = [0, -0.07, 0.09, -0.03, 0.06, -0.1, 0.02, 0.1, -0.06, 0.04, -0.09, 0.07, -0.02, 0.05]

const formatos = {
  paisagem: 'aspect-[16/10] w-full',
  retrato: 'aspect-[390/600] w-[62%]',
  quadrado: 'aspect-square w-[64%]',
}

const cores = {
  azul: 'bg-cobalt text-cream',
  menta: 'bg-mint text-ink',
  preto: 'bg-ink text-mint',
}

// Índice do cartão que está mais à frente para uma dada rotação
const indiceDaFrente = (rotacao) =>
  ((Math.round(-rotacao / PASSO) % TOTAL) + TOTAL) % TOTAL

export function Roda() {
  const palco = useRef(null)
  const cartoes = useRef([])
  const estado = useRef({ rotacao: 0.15, alvo: null, impulso: 0, arrasto: null, sobre: false })
  const [girando, setGirando] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [frente, setFrente] = useState(0)
  const girandoRef = useRef(girando)

  useEffect(() => {
    girandoRef.current = girando
  }, [girando])

  useEffect(() => {
    const elemento = palco.current
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
    let quadro = 0
    let anterior = performance.now()
    let largura = elemento.clientWidth
    let altura = elemento.clientHeight
    let ultimaFrente = -1

    const desenhar = () => {
      const { rotacao } = estado.current
      const raio = largura * 0.4
      const base = Math.min(Math.max(largura * 0.19, 96), 215)

      cartoes.current.forEach((cartao, i) => {
        if (!cartao) return
        const angulo = rotacao + i * PASSO
        const lado = Math.sin(angulo)
        const profundidade = Math.cos(angulo) // 1 = frente, -1 = fundo
        const proximidade = (profundidade + 1) / 2

        const x = lado * raio
        const y = profundidade * altura * 0.23 + DESVIOS[i % DESVIOS.length] * altura
        const escala = 0.5 + proximidade * 0.62

        cartao.style.width = `${base}px`
        cartao.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) perspective(700px) rotateY(${lado * 52}deg) rotateZ(${lado * -5}deg) scale(${escala})`
        cartao.style.opacity = String(0.13 + 0.87 * proximidade ** 1.7)
        cartao.style.zIndex = String(Math.round(proximidade * 100))
      })

      const atual = indiceDaFrente(rotacao)
      if (atual !== ultimaFrente) {
        ultimaFrente = atual
        setFrente(atual)
      }
    }

    const animar = (agora) => {
      const dt = Math.min((agora - anterior) / 1000, 0.05)
      anterior = agora
      const s = estado.current

      if (!s.arrasto) {
        if (s.alvo !== null) {
          const falta = s.alvo - s.rotacao
          s.rotacao += semMovimento.matches ? falta : falta * Math.min(dt * 7, 1)
          if (Math.abs(falta) < 0.002) s.alvo = null
        } else if (Math.abs(s.impulso) > 0.02) {
          s.rotacao += s.impulso * dt
          s.impulso *= 0.04 ** dt
        } else if (girandoRef.current && !s.sobre) {
          s.rotacao += VELOCIDADE * dt
        }
      }

      desenhar()
      quadro = requestAnimationFrame(animar)
    }

    const tamanho = new ResizeObserver(() => {
      largura = elemento.clientWidth
      altura = elemento.clientHeight
      desenhar()
    })
    tamanho.observe(elemento)

    // Só anima enquanto a roda está visível
    const visibilidade = new IntersectionObserver(([entrada]) => {
      cancelAnimationFrame(quadro)
      if (entrada.isIntersecting) {
        anterior = performance.now()
        quadro = requestAnimationFrame(animar)
      }
    })
    visibilidade.observe(elemento)
    desenhar()

    return () => {
      cancelAnimationFrame(quadro)
      tamanho.disconnect()
      visibilidade.disconnect()
    }
  }, [])

  const girarPara = (rotacao) => {
    estado.current.impulso = 0
    estado.current.alvo = rotacao
  }

  const avancar = (direcao) => {
    const s = estado.current
    const partida = s.alvo ?? s.rotacao
    girarPara((Math.round(partida / PASSO) - direcao) * PASSO)
  }

  const trazerParaFrente = (i) => {
    const atual = estado.current.rotacao
    const destino = -i * PASSO
    const voltas = Math.round((atual - destino) / (Math.PI * 2))
    girarPara(destino + voltas * Math.PI * 2)
  }

  const aoPressionar = (e) => {
    if (e.button !== 0) return
    const s = estado.current
    const cartao = e.target.closest('[data-indice]')
    s.alvo = null
    s.impulso = 0
    s.arrasto = {
      inicio: e.clientX,
      x: e.clientX,
      t: e.timeStamp,
      indice: cartao ? Number(cartao.dataset.indice) : null,
      moveu: false,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const aoMover = (e) => {
    const s = estado.current
    if (!s.arrasto) {
      s.sobre = e.pointerType === 'mouse' && Boolean(e.target.closest('[data-indice]'))
      return
    }
    const delta = (e.clientX - s.arrasto.x) * 0.006
    const dt = Math.max(e.timeStamp - s.arrasto.t, 8) / 1000
    s.rotacao += delta
    s.impulso = Math.max(Math.min(delta / dt, 4), -4)
    s.arrasto.x = e.clientX
    s.arrasto.t = e.timeStamp
    if (Math.abs(e.clientX - s.arrasto.inicio) > 6) s.arrasto.moveu = true
  }

  const aoSoltar = (e) => {
    const s = estado.current
    const arrasto = s.arrasto
    if (!arrasto) return
    s.arrasto = null
    if (e.type === 'pointerup' && !arrasto.moveu && arrasto.indice !== null) {
      trazerParaFrente(arrasto.indice)
    }
    if (!arrasto.moveu || e.timeStamp - arrasto.t > 100) s.impulso = 0
  }

  const emDestaque = projetos.find((p) => p.id === roda[frente].projeto)
  const controle =
    'grid size-12 place-items-center rounded-full border border-ink/15 bg-cream transition-colors hover:bg-mint'

  return (
    <div className="relative">
      <div className="grid items-center lg:grid-cols-[1fr_minmax(0,46rem)_1fr]">
        <h2
          id="titulo-projetos"
          className="relative z-10 text-center text-7xl leading-none sm:text-8xl lg:text-left lg:text-[clamp(5rem,8vw,9rem)]"
        >
          Projetos
        </h2>

        {/* Elemento visual: os mesmos projetos estão descritos logo abaixo */}
        <div
          ref={palco}
          aria-hidden="true"
          className="relative h-[22rem] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[30rem] lg:h-[34rem]"
          onPointerDown={aoPressionar}
          onPointerMove={aoMover}
          onPointerUp={aoSoltar}
          onPointerCancel={aoSoltar}
          onPointerLeave={() => {
            estado.current.sobre = false
          }}
        >
          {roda.map((item, i) => (
            <div
              key={i}
              ref={(el) => {
                cartoes.current[i] = el
              }}
              className="pointer-events-none absolute top-1/2 left-1/2 flex justify-center will-change-transform"
            >
              <div
                data-indice={i}
                className={`@container pointer-events-auto overflow-hidden rounded-xl bg-ink p-[5px] shadow-soft ${formatos[item.formato ?? 'paisagem']}`}
              >
                {item.imagem ? (
                  <img
                    src={item.imagem}
                    alt=""
                    draggable="false"
                    className="size-full rounded-lg object-cover object-top"
                  />
                ) : (
                  <span
                    className={`grid size-full place-items-center rounded-lg px-2 text-center font-display leading-none uppercase ${item.formato === 'quadrado' ? 'text-[32cqw]' : 'text-[22cqw]'} ${cores[item.cor]}`}
                  >
                    {item.desenho ? <Oculos className="w-3/4" /> : item.texto}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="hidden text-right font-display text-[clamp(5rem,8vw,9rem)] leading-none lg:block" aria-hidden="true">
          {String(projetos.length).padStart(2, '0')}
        </p>
      </div>

      <div className="relative z-10 mt-2 flex flex-col items-center gap-4">
        <p className="min-h-12 text-center text-sm">
          {emDestaque ? (
            <a
              href={`#projeto-${emDestaque.id}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-bold underline decoration-cobalt decoration-2 underline-offset-8"
            >
              {emDestaque.titulo} <span aria-hidden="true">↓</span>
            </a>
          ) : (
            <span className="inline-flex min-h-12 items-center text-ink/70">
              Arraste para girar
            </span>
          )}
        </p>

        <div className="flex items-center gap-2" role="group" aria-label="Controles da roda de projetos">
          <button type="button" className={controle} onClick={() => avancar(-1)} aria-label="Girar para o cartão anterior">
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="botao botao-preto min-w-32"
            onClick={() => {
              estado.current.alvo = null
              estado.current.impulso = 0
              setGirando((v) => !v)
            }}
          >
            {girando ? 'Pausar' : 'Girar'}
          </button>
          <button type="button" className={controle} onClick={() => avancar(1)} aria-label="Girar para o próximo cartão">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
