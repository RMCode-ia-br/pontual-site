import { Star } from "lucide-react"

// Cinco estrelas, com preenchimento proporcional (ex.: 4,5 = quatro cheias e meia).
export function Estrelas({ nota, tamanho = "size-5" }: { nota: number; tamanho?: string }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Nota ${String(nota).replace(".", ",")} de 5`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const parte = Math.max(0, Math.min(1, nota - i))
        return (
          <span key={i} className={`relative inline-block ${tamanho}`} aria-hidden="true">
            <Star className={`absolute inset-0 ${tamanho} text-amber-400/40`} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${parte * 100}%` }}>
              <Star className={`${tamanho} fill-amber-400 text-amber-400`} />
            </span>
          </span>
        )
      })}
    </div>
  )
}
