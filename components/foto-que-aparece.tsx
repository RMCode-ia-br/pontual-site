"use client"

import { useEffect, useRef, useState } from "react"
import Image, { type ImageProps } from "next/image"
import { cn } from "@/lib/utils"

// Foto que aparece com fade (opacity) quando termina de carregar; o blur fica numa camada atrás.
// O estado escondido só vale com JavaScript (classe "js"), então sem JS a foto aparece normalmente.
// Fotos que já carregaram uma vez não refazem o fade quando a lista é remontada (troca de filtro).
const jaCarregadas = new Set<string>()

export function FotoQueAparece({ className, onLoad, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null)
  const chave = String(props.src)
  const [carregada, setCarregada] = useState(() => jaCarregadas.has(chave))

  useEffect(() => {
    const img = ref.current
    if (img && img.complete && img.naturalWidth > 0) {
      jaCarregadas.add(chave)
      setCarregada(true)
    }
  }, [chave])

  return (
    <Image
      ref={ref}
      {...props}
      data-carregada={carregada ? "" : undefined}
      onLoad={(e) => {
        jaCarregadas.add(chave)
        setCarregada(true)
        onLoad?.(e)
      }}
      className={cn("foto-fade", className)}
    />
  )
}

export function CamadaBlur({ src }: { src: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 scale-110 bg-cover bg-center blur-2xl"
      style={{ backgroundImage: `url(${src})` }}
    />
  )
}
