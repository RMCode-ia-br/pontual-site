"use client"

import { useEffect, useState } from "react"
import { statusAtendimento, type StatusAtendimento } from "@/lib/horarios"
import { cn } from "@/lib/utils"

const ESTILOS = {
  aberto: { caixa: "bg-emerald-50 text-emerald-800", ponto: "bg-emerald-600" },
  "fechado-agora": { caixa: "bg-red-50 text-red-800", ponto: "bg-red-600" },
  "fechado-hoje": { caixa: "bg-red-50 text-red-800", ponto: "bg-red-600" },
} as const

const BASE = "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"

// Os horários do servidor/build não servem (a página é pré-renderizada): o status é calculado no
// navegador, depois de montar. Antes disso (e sem JavaScript) nada aparece, mas o espaço à direita
// já está reservado (largura do maior texto), então não há salto de layout nem texto errado piscando.
// O selo em si se ajusta à largura do próprio texto e fica alinhado à direita nesse espaço.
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
    <span className="ml-auto inline-grid shrink-0 justify-items-end">
      {/* Reserva o espaço do maior selo possível (invisível, fora da leitura de tela). */}
      <span className={cn(BASE, "invisible col-start-1 row-start-1")} aria-hidden="true">
        <span className="size-1.5" />
        <span className="inline-grid whitespace-nowrap">
          <span className="col-start-1 row-start-1">Aberto até as 00:00</span>
          <span className="col-start-1 row-start-1">Fechado no momento</span>
        </span>
      </span>
      {status && estilo && (
        <span
          role="status"
          data-estado={status.estado}
          className={cn(BASE, estilo.caixa, "col-start-1 row-start-1 justify-self-end whitespace-nowrap")}
        >
          <span className={cn("size-1.5 rounded-full", estilo.ponto)} aria-hidden="true" />
          {status.texto}
        </span>
      )}
    </span>
  )
}
