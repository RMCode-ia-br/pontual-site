import { MapPinned, Ruler, ClipboardCheck } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { AvaliacoesGoogle } from "@/components/avaliacoes-google"

const ITEMS = [
  { icon: MapPinned, title: "Atendimento em Toda Região dos Lagos", text: "Macaé, Rio das Ostras, Cabo Frio e arredores." },
  { icon: ClipboardCheck, title: "Visita Técnica In Loco", text: "Medição precisa feita por nossa equipe no local." },
  { icon: Ruler, title: "Projetos Sob Medida", text: "Cada peça fabricada para o seu espaço." },
]

export function TrustStats() {
  return (
    <section
      id="sobre"
      className="relative -mt-8 scroll-mt-[65px] rounded-t-[2rem] rounded-b-[2rem] bg-foreground py-20 text-background md:-mt-12 md:scroll-mt-[81px] md:rounded-t-[3rem] md:rounded-b-[3rem] md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary-foreground/60">03 — Sobre Nós</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Compromisso com prazo, qualidade e acabamento
          </h2>
          <p className="mt-4 max-w-[65ch] text-pretty leading-relaxed text-background/70">
            A Pontual nasceu para entregar exatamente o que o nome promete: obras no prazo, com materiais de primeira
            linha e instalação feita por profissionais especializados.
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-xl border border-background/10 bg-background/10 md:grid-cols-3">
          {ITEMS.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="h-full">
              <div className="flex h-full flex-col gap-4 bg-foreground p-6">
                <item.icon className="size-6 text-[oklch(0.72_0.12_245)]" aria-hidden="true" />
                <h3 className="text-base font-semibold leading-snug">{item.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-background/60">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <AvaliacoesGoogle />
      </div>
    </section>
  )
}
