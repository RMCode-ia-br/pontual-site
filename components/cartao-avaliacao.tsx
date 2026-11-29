"use client"

import { useId, useState } from "react"
import { Estrelas } from "@/components/estrelas"
import type { Avaliacao } from "@/lib/avaliacoes"
import { cn } from "@/lib/utils"

// Acima disso o texto fica limitado a 6 linhas, com botão para ler tudo (o texto nunca é alterado).
const LIMITE_CARACTERES = 160

export function CartaoAvaliacao({ avaliacao }: { avaliacao: Avaliacao }) {
  const [aberto, setAberto] = useState(false)
  const idTexto = useId()
  const longo = (avaliacao.texto?.length ?? 0) > LIMITE_CARACTERES

  return (
    <figure className="flex h-full flex-col gap-4 rounded-xl border border-background/10 bg-background/5 p-6">
      <Estrelas nota={avaliacao.nota} />
      {avaliacao.texto ? (
        <div className="flex flex-1 flex-col gap-2">
          <blockquote
            id={idTexto}
            className={cn(
              "whitespace-pre-line text-sm leading-relaxed text-background/85",
              longo && !aberto && "line-clamp-6",
            )}
          >
            {avaliacao.texto}
          </blockquote>
          {longo && (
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
