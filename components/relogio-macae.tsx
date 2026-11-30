"use client"

import { useEffect, useState } from "react"
import { angulosRelogio, proximoAngulo } from "@/lib/horarios"

// Mesmo desenho do ícone Clock da biblioteca (círculo + dois ponteiros), para poder girar os ponteiros.
// Posição inicial (sem transição) = a do ícone original; depois de montar, vai direto para a hora de Macaé.
const INICIAL = { hora: 116.6, minuto: 0, animar: false }

export function RelogioMacae({ className }: { className?: string }) {
  const [a, setA] = useState(INICIAL)

  useEffect(() => {
    const atualizar = (primeira: boolean) =>
      setA((prev) => {
        const alvo = angulosRelogio(new Date())
        if (primeira) return { hora: alvo.hora, minuto: alvo.minuto, animar: false }
        const h = proximoAngulo(prev.hora, alvo.hora)
        const m = proximoAngulo(prev.minuto, alvo.minuto)
        if (h.delta === 0 && m.delta === 0) return prev
        const salto = Math.abs(h.delta) > 45 || Math.abs(m.delta) > 45
        return { hora: h.angulo, minuto: m.angulo, animar: !salto }
      })
    atualizar(true)
    const id = window.setInterval(() => atualizar(false), 60_000)
    const aoVoltar = () => {
      if (document.visibilityState === "visible") atualizar(false)
    }
    document.addEventListener("visibilitychange", aoVoltar)
    return () => {
      window.clearInterval(id)
      document.removeEventListener("visibilitychange", aoVoltar)
    }
  }, [])

  const ponteiro = (graus: number) => ({
    transformOrigin: "12px 12px",
    transform: `rotate(${graus}deg)`,
    transition: a.animar ? "transform 400ms ease-out" : "none",
  })

  return (
    <svg
      className={`${className ?? ""} motion-reduce:[&_line]:!transition-none`}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-angulo-hora={a.hora}
      data-angulo-minuto={a.minuto}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="12" x2="12" y2="7.53" style={ponteiro(a.hora)} />
      <line x1="12" y1="12" x2="12" y2="6" style={ponteiro(a.minuto)} />
    </svg>
  )
}
