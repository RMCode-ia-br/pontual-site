// Avaliações REAIS do Google, copiadas literalmente do Perfil da Empresa.
// NUNCA escrever, resumir, traduzir ou corrigir o texto de uma avaliação.
// Enquanto `avaliacoes` estiver vazio (ou faltar nota média/quantidade), o bloco "Avaliações no Google"
// não aparece no site.

export type Avaliacao = {
  nome: string // como aparece no Google
  nota: 1 | 2 | 3 | 4 | 5
  data: string // como aparece no Google, ex.: "há 3 meses"
  texto?: string // literal; omitir se a avaliação só tiver nota
}

export type DadosAvaliacoes = {
  notaMedia: number | null
  quantidade: number | null
  dataColeta: string | null // AAAA-MM-DD
  linkPerfil: string // link de compartilhamento do Perfil da Empresa
  linkAvaliar: string // link direto de "escrever avaliação"; vazio = o botão não aparece
  avaliacoes: Avaliacao[] // na ordem do Google
}

export const AVALIACOES_GOOGLE: DadosAvaliacoes = {
  notaMedia: null,
  quantidade: null,
  dataColeta: null,
  linkPerfil: "https://share.google/TTMYvE7Tm6mf23uoM",
  linkAvaliar: "",
  avaliacoes: [],
}
