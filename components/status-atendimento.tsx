"use client"

import { useEffect, useState } from "react"
import { statusAtendimento, type StatusAtendimento } from "@/lib/horarios"
import { cn } from "@/lib/utils"

const ESTILOS = {
  aberto: { caixa: "bg-emerald-50 text-emerald-800", ponto: "bg-emerald-600" },
  "fechado-agora": { caixa: "bg-red-50 text-red-800", ponto: "bg-red-600" },
  "fechado-hoje": { caixa: "bg-red-50 text-red-800", ponto: "bg-red-600" },
} as const

// Os horários do servidor/build não servem (a página é pré-renderizada): o status é calculado no
// navegador, depois de montar. Antes disso (e sem JavaScript) o selo fica invisível, mas ocupa
// o mesmo espaço, para não haver salto de layout nem texto errado piscando.
export function StatusAtendimentoSelo() {
  const [status, setStatus] = useState<StatusAtendimento | null>(null)

  useEffect(() => {
    const atualizar = () => setStatus(statusAtendimento(new Date()))
    atualizar()
    const id = window.setInterval(atualizar, 60_000)
    const aoVoltar = () => {
      if (document.visibilityState === "visible") atualizar()
    }
    document.addEventListener("visibilitychange", aoVoltar)
    return () => {
      window.clearInterval(id)
      document.removeEventListener("visibilitychange", aoVoltar)
    }
  }, [])

  const estilo = status ? ESTILOS[status.estado] : null

  return (
    <span
      role="status"
      data-estado={status?.estado ?? "carregando"}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        estilo ? estilo.caixa : "invisible",
      )}
    >
      <span className={cn("size-1.5 rounded-full", estilo ? estilo.ponto : "bg-transparent")} aria-hidden="true" />
      {/* Reserva a largura do maior texto possível; o texto real fica por cima. */}
      <span className="inline-grid">
        <span className="invisible col-start-1 row-start-1 whitespace-nowrap" aria-hidden="true">
          aberto até as 00:00
        </span>
        <span className="invisible col-start-1 row-start-1 whitespace-nowrap" aria-hidden="true">
          fechado no momento
        </span>
        <span className="col-start-1 row-start-1 whitespace-nowrap">{status?.texto ?? ""}</span>
      </span>
    </span>
  )
}
