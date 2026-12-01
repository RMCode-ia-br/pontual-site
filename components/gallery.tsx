"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { CamadaBlur, FotoQueAparece } from "@/components/foto-que-aparece"
import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"
import fotos from "@/lib/fotos-blur.json"

type Category = "residencial" | "comercial"

const PROJECTS: {
  slug: string
  title: string
  category: Category
  alt: string
  detalhe?: ReactNode
  position: string
}[] = [
  {
    slug: "box-de-banheiro",
    title: "Box de Banheiro",
    category: "residencial",
    alt: "Box de banheiro em vidro temperado com perfil preto, em banheiro com mármore escuro",
    position: "30% 50%",
  },
  {
    slug: "fechamento-de-porta",
    title: "Fechamento de Porta",
    category: "residencial",
    detalhe: (
      <>
        Esquadria de alumínio <span className="whitespace-nowrap">Linha Suprema</span>
      </>
    ),
    alt: "Fechamento de vão com portas de correr em vidro e esquadria de alumínio da Linha Suprema, em área de lazer com piscina",
    position: "40% 50%",
  },
  {
    slug: "fechamento-interno",
    title: "Fechamento Interno",
    category: "residencial",
    alt: "Fechamento interno em vidro com esquadria preta e puxador, em ambiente com escada",
    position: "50% 50%",
  },
  {
    slug: "guarda-corpo",
    title: "Guarda-corpo",
    category: "residencial",
    alt: "Guarda-corpo de vidro em escada com degraus de madeira",
    position: "35% 50%",
  },
  {
    slug: "fachada-vidro",
    title: "Fachada de Vidro",
    category: "comercial",
    alt: "Fachada e vitrine de vidro de loja comercial, com porta de vidro",
    position: "50% 50%",
  },
  {
    slug: "porta-de-correr",
    title: "Porta de Correr",
    category: "residencial",
    alt: "Porta de correr em esquadria de alumínio e vidro, em casa moderna com deck e piscina",
    position: "25% 50%",
  },
  {
    slug: "fachada-vidro-fixo",
    title: "Fachada com Vidro Fixo",
    category: "comercial",
    alt: "Fachada de loja com grandes painéis de vidro fixo e esquadrias escuras sob o letreiro",
    position: "50% 50%",
  },
  {
    slug: "vitrines-vidro",
    title: "Vitrines de Vidro",
    category: "comercial",
    alt: "Fachada de restaurante com grandes vitrines de vidro em dois pavimentos, iluminada à noite, com pessoas na calçada",
    position: "50% 50%",
  },
  {
    slug: "portas-de-vidro",
    title: "Portas de Vidro",
    category: "comercial",
    alt: "Entrada de padaria com portas de vidro com puxadores e painéis fixos, em esquadria escura",
    position: "50% 50%",
  },
]

const FILTERS: { value: "todos" | Category; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "residencial", label: "Residencial" },
  { value: "comercial", label: "Comercial" },
]

export function Gallery() {
  // `ativo` é o botão marcado (muda na hora); `filter` é o que a lista mostra (muda depois da saída suave).
  const [ativo, setAtivo] = useState<"todos" | Category>("todos")
  const [filter, setFilter] = useState<"todos" | Category>("todos")
  const [saindo, setSaindo] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)
  const visible = PROJECTS.filter((p) => filter === "todos" || p.category === filter)

  // Indicador que desliza entre os filtros (posição por transform; a largura acompanha o botão).
  const grupoRef = useRef<HTMLDivElement>(null)
  const botoesRef = useRef<(HTMLButtonElement | null)[]>([])
  const [indicador, setIndicador] = useState<{ x: number; w: number } | null>(null)
  const indiceAtivo = FILTERS.findIndex((f) => f.value === ativo)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  // Toda troca de filtro: os cartões atuais somem com um fade rápido e TODOS os novos entram animados
  // (a lista é remontada por `key={filter}`, então os cartões que continuam também animam).
  const escolher = (valor: "todos" | Category) => {
    if (valor === ativo) return
    setAtivo(valor)
    window.clearTimeout(timerRef.current)
    if (valor === filter) {
      setSaindo(false)
      return
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFilter(valor)
      return
    }
    setSaindo(true)
    timerRef.current = window.setTimeout(() => {
      setFilter(valor)
      setSaindo(false)
    }, 160)
  }

  useEffect(() => {
    const medir = () => {
      const b = botoesRef.current[indiceAtivo]
      if (b) setIndicador({ x: b.offsetLeft, w: b.offsetWidth })
    }
    medir()
    const obs = new ResizeObserver(medir)
    if (grupoRef.current) obs.observe(grupoRef.current)
    return () => obs.disconnect()
  }, [indiceAtivo])

  return (
    <section id="portfolio" className="scroll-mt-[65px] md:scroll-mt-[81px] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">02 — Portfólio</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Nossos serviços em imagens
            </h2>
          </div>
          <div
            ref={grupoRef}
            role="group"
            aria-label="Filtrar projetos"
            className="relative inline-flex w-fit rounded-lg border border-border bg-secondary p-1"
          >
            {indicador && (
              <span
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-0 rounded-md bg-background shadow-sm transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
                style={{ width: indicador.w, transform: `translateX(${indicador.x}px)` }}
              />
            )}
            {FILTERS.map((f, i) => (
              <button
                key={f.value}
                ref={(el) => {
                  botoesRef.current[i] = el
                }}
                type="button"
                onClick={() => escolher(f.value)}
                aria-pressed={ativo === f.value}
                className={cn(
                  "relative z-10 rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  ativo === f.value
                    ? cn("text-foreground", !indicador && "bg-background shadow-sm")
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <ul
          key={filter}
          className={cn(
            "grid gap-4 transition-opacity duration-150 ease-out sm:grid-cols-2 lg:grid-cols-3 motion-reduce:transition-none",
            saindo && "opacity-0",
          )}
        >
          {visible.map((project, i) => (
            <li
              key={project.slug}
              style={{ animationDelay: `${i * 60}ms` }}
              className="animate-in fade-in zoom-in-95 fill-mode-backwards duration-500 motion-reduce:animate-none"
            >
              <figure className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-muted transition-transform duration-300 ease-out motion-reduce:transition-none hover:-translate-y-1">
                <CamadaBlur src={fotos.blur[project.slug as keyof typeof fotos.blur]} />
                <FotoQueAparece
                  src={`/images/servicos/${project.slug}.webp`}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  style={{ objectPosition: project.position }}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none">
                  <span className="flex min-w-0 flex-col">
                    <span className="text-base font-semibold text-white">{project.title}</span>
                    {project.detalhe && <span className="mt-0.5 text-xs text-white/80">{project.detalhe}</span>}
                  </span>
                  <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur">
                    {project.category}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
