"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Estrelas } from "@/components/estrelas"
import type { Avaliacao } from "@/lib/avaliacoes"
import { cn } from "@/lib/utils"

export function CartaoAvaliacao({ avaliacao }: { avaliacao: Avaliacao }) {
  const [aberto, setAberto] = useState(false)
  const idTexto = useId()
  const refTexto = useRef<HTMLQuoteElement>(null)
  const [cortado, setCortado] = useState(false)

  // O texto é limitado a 6 linhas; o botão só aparece se ele realmente estiver cortado (o texto nunca é alterado).
  useEffect(() => {
    const el = refTexto.current
    if (!el) return
    const medir = () => {
      if (!aberto) setCortado(el.scrollHeight > el.clientHeight + 1)
    }
    medir()
    const obs = new ResizeObserver(medir)
    obs.observe(el)
    return () => obs.disconnect()
  }, [aberto, avaliacao.texto])

  return (
    <figure className="flex h-full flex-col gap-4 rounded-xl border border-background/10 bg-background/5 p-6 transition-transform duration-300 ease-out motion-reduce:transition-none hover:-translate-y-1">
      <Estrelas nota={avaliacao.nota} />
      {avaliacao.texto ? (
        <div className="flex flex-1 flex-col gap-2">
          <blockquote
            id={idTexto}
            ref={refTexto}
            className={cn(
              "whitespace-pre-line text-sm leading-relaxed text-background/85",
              !aberto && "line-clamp-6",
            )}
          >
            {avaliacao.texto}
          </blockquote>
          {(cortado || aberto) && (
            <button
              type="button"
              onClick={() => setAberto((v) => !v)}
              aria-expanded={aberto}
              aria-controls={idTexto}
              className="w-fit rounded text-sm font-medium text-[oklch(0.8_0.1_245)] underline underline-offset-4 hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
            >
              {aberto ? "Ver menos" : "Ver mais"}
            </button>
          )}
        </div>
      ) : (
        <div className="flex-1" />
      )}
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-sm font-semibold">{avaliacao.nome}</span>
        <span className="text-xs text-background/60">{avaliacao.data}</span>
      </figcaption>
    </figure>
  )
}
