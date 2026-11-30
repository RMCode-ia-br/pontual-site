import { CartaoAvaliacao } from "@/components/cartao-avaliacao"
import { Estrelas } from "@/components/estrelas"
import { AVALIACOES_GOOGLE, type DadosAvaliacoes } from "@/lib/avaliacoes"

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"

// Só aparece com dados reais completos. Sem marcação Review/AggregateRating (de propósito).
export function AvaliacoesGoogle({ dados = AVALIACOES_GOOGLE }: { dados?: DadosAvaliacoes }) {
  const { notaMedia, quantidade, avaliacoes, linkPerfil, linkAvaliar } = dados
  if (avaliacoes.length === 0 || notaMedia === null) return null

  const notaTexto = notaMedia.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })

  return (
    <div aria-labelledby="avaliacoes-google-titulo" className="mt-16 border-t border-background/10 pt-12 md:mt-20">
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h3
            id="avaliacoes-google-titulo"
            className="font-mono text-xs uppercase tracking-[0.18em] text-primary-foreground/60"
          >
            Avaliações no Google
          </h3>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="flex items-baseline gap-2">
              <span className="font-mono text-5xl font-semibold">{notaTexto}</span>
              <span className="text-sm text-background/60">/ 5</span>
            </p>
            <Estrelas nota={notaMedia} tamanho="size-6" />
          </div>
          {quantidade !== null && (
            <p className="mt-2 text-sm text-background/70">Baseado em {quantidade} avaliações no Google</p>
          )}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={linkPerfil}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-flutuante inline-flex h-11 items-center justify-center rounded-lg border border-background/30 px-5 text-sm font-medium transition-colors hover:bg-background/10 ${FOCO}`}
          >
            Ver todas no Google
          </a>
          {linkAvaliar && (
            <a
              href={linkAvaliar}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-flutuante inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 ${FOCO}`}
            >
              Avaliar a Pontual
            </a>
          )}
        </div>
      </div>

      {/* Linhas incompletas ficam centralizadas: sem buracos e sem cartão gigante sozinho. */}
      <ul className="flex flex-wrap justify-center gap-4">
        {avaliacoes.map((a, i) => (
          <li key={`${a.nome}-${i}`} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]">
            <CartaoAvaliacao avaliacao={a} />
          </li>
        ))}
      </ul>
    </div>
  )
}
