// Avaliações REAIS do Google, copiadas literalmente do Perfil da Empresa (prints enviados pelo Miguel, RM Code).
// NUNCA escrever, resumir, traduzir ou corrigir o texto de uma avaliação (erros e maiúsculas do original ficam).
// O bloco "Avaliações no Google" só aparece se houver avaliações e nota média.

export type Avaliacao = {
  nome: string // como aparece no Google
  nota: 1 | 2 | 3 | 4 | 5
  data: string // como aparece no Google, ex.: "um ano atrás"
  texto?: string // literal; omitir se a avaliação só tiver nota
}

export type DadosAvaliacoes = {
  notaMedia: number | null
  quantidade: number | null // total de avaliações do perfil; null = a frase "Baseado em N avaliações" não aparece
  dataColeta: string | null // AAAA-MM-DD
  linkPerfil: string // link de compartilhamento do Perfil da Empresa
  linkAvaliar: string // link direto de "escrever avaliação"; vazio = o botão não aparece
  avaliacoes: Avaliacao[] // na ordem enviada
}

export const AVALIACOES_GOOGLE: DadosAvaliacoes = {
  notaMedia: 4.5,
  quantidade: null, // PENDENTE: o Miguel ainda não informou o total de avaliações do perfil
  dataColeta: "2026-11-29",
  linkPerfil: "https://share.google/TTMYvE7Tm6mf23uoM",
  linkAvaliar:
    "https://www.google.com/search?q=avalia%C3%A7%C3%B5es+google+pontual+vidros+macae&oq=ava&gs_lcrp=EgZjaHJvbWUqBggAECMYJzIGCAAQIxgnMgYIARBFGDkyDAgCEAAYQxiABBiKBTISCAMQABhDGIMBGLEDGIAEGIoFMgwIBBAAGEMYgAQYigUyBggFEEUYPDIGCAYQRRg8MgYIBxBFGDzSAQgzMjIwajBqN6gCALACAA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0xabc8858de032be81:0x2f5bb6ea01c59062,3,,,,",
  avaliacoes: [
    {
      nome: "Samuel Leite",
      nota: 5,
      data: "um ano atrás",
      texto:
        "Venho de experiências TRAUMÁTICAS com empresas de Vidraçaria em Macaé, com qualidade péssima, ausência de compromisso com prazo e custo, tratam os clientes como coisa descartável sem medo do amanhã por causa da alta demanda.\n\nRECEBI a indicação da VIDRAÇARIA PONTUAL através do grupo de interações comercias do Vale dos Cristais e minha experiência foi realmente muito excelente\nA Pontual NÃO PODERIA ter um nome melhor, são PONTUALISSIMOS, trabalho de alta qualidade, pós venda perfeito e com elevado compromisso com os Clientes\n..eles merecem o TOPO NA CONSTRUÇÃO CIVIL da Região dos Lagos... RECOMENDO MULTISSIMO !!!",
    },
    {
      nome: "Ralphi Dutra | SDrill do Brasil",
      nota: 5,
      data: "um ano atrás",
      texto:
        "A melhor de Macaé e região! Muita qualidade na instalação dos meus vidros temperados, esquadrias de alumínio da linha suprema e os espelhos! Parabéns pra toda equipe!",
    },
    {
      nome: "Diogenes Rabelo",
      nota: 5,
      data: "um ano atrás",
      texto: "Pontualidade, qualidade, preço justo e responsabilidade.",
    },
  ],
}
