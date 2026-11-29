# Revisão — fotos reais no portfólio (2026-11-29)

Branch `fotos-reais`. A `main` não foi tocada. O repositório é público: os originais ficam só fora do git (`assets-origem/` no `.gitignore`).

## O que foi trocado (antes → depois)

O prompt previa placeholders na seção de serviços. O site não tinha nenhum: os cards de serviço usam só ícone e a seção "Portfólio" tinha 6 imagens geradas (`gallery-*.png`). Com o OK do Miguel (opção A), a troca foi feita **na galeria do portfólio**. Os cards de serviço não foram alterados.

| Antes | Depois |
|---|---|
| Fechamento de Sacada (residencial) | Box de Banheiro (residencial) |
| Fachada de Vidro (comercial) | Fechamento de Porta (residencial) |
| Box para Banheiro (residencial) | Fechamento Interno (residencial) |
| Divisórias Corporativas (comercial) | Guarda-corpo (residencial) |
| Portas de Correr (residencial) | Fachada de Vidro (comercial) |
| Espelho sob Medida (residencial) | Porta de Correr (residencial) |

- Título da seção: "Projetos entregues" → "Nossos serviços em imagens" (autorizado).
- Fallback morto `"/placeholder.svg"` removido de `gallery.tsx`.
- Alt em português, descrevendo o que se vê, sem nome de cliente nem de fornecedor.
- Cards: `aspect-[4/5]` mantido, com `object-position` por foto e `placeholder="blur"`.
- A galeria não tem campo de descrição por card, então as descrições do rascunho não foram usadas na interface, e nenhum elemento novo foi criado.

## Fotos

| Original | Resolução | Tratamento | Final |
|---|---|---|---|
| box-de-banheiro.jpg | 720×720 | median(3), ampliação 1,5× (lanczos3), classificação, nitidez, grão | 1080×1080, 119,2 KB |
| fechamento-de-porta.webp | 1440×1082 | classificação, redução a 960 | 960×721, 71,2 KB |
| fechamento-interno.webp | 1440×1440 | classificação, redução a 960 | 960×960, 22,9 KB |
| guarda-corpo.jpg | 585×585 | median(3), ampliação 1,5× (lanczos3), classificação, nitidez, grão | 880×880, 63,6 KB |
| fachada-vidro.webp | 1440×1440 | classificação, redução a 960 | 960×960, 95,8 KB |
| porta-de-correr.webp | 1440×1440 | recorte de 180 px do topo (faixa de marca), classificação, redução a 960 | 960×840, 51,4 KB |

Total: 424 KB. As seis imagens antigas somavam cerca de 10,5 MB.

Classificação comum: contraste +5%, saturação +4%, sRGB, sem metadados. Sem IA, sem preenchimento generativo.

Desvios do prompt, conscientes:
- **Saída única de 960 px para as fotos grandes**, e não 640/960/original com `srcset`. Com `images.unoptimized: true` o `next/image` não gera `srcset`. 960 px cobre o maior cartão (≈445 px de altura CSS) com folga em DPR 2.
- **O script também grava `lib/fotos-blur.json`** (blurDataURL e dimensões), além de `public/images/servicos/`.
- **Folha de comparação** por script separado (`scripts/folha-comparacao.mjs`), para manter `preparar-fotos` escrevendo só o previsto.
- **`.gitignore` criado** (o repositório não tinha), com `node_modules`, `.next`, `next-env.d.ts`.

Folhas de comparação: `docs/revisoes/fotos-reais/comparacao-box-de-banheiro.png` e `comparacao-guarda-corpo.png`. Pelos critérios: sem halo, sem textura de cera, sem detalhe inventado, bordas do vidro e do perfil retas, grão visível só como textura.

## Verificação

- `pnpm build` verde. O projeto não tem scripts de lint nem typecheck, e `next.config` tem `ignoreBuildErrors: true`.
- Playwright, desktop 1440 e celular 390: 6 imagens carregadas, nenhum 404 de imagem, 0 imagens sem alt. O único 404 é `/_vercel/insights/script.js` (Analytics, existe só na Vercel).
- Capturas em `docs/revisoes/fotos-reais/capturas/` (antes = produção atual, depois = build local) e zoom a 100% das fotos 1 e 4 no tamanho em que aparecem.
- Nenhuma foto é exibida acima do tamanho do arquivo tratado (cartão ≈ 446 px de altura CSS contra 880 e 1080 px de arquivo).
- CLS: 0 antes e depois. LCP: 652 ms (produção) contra 1060 ms (servidor local). **Não são comparáveis** (CDN contra localhost); o elemento LCP é o hero, que não foi alterado.
- `grep` por placeholder de serviço: nenhuma referência restante.

## Placeholders e arquivos que sobraram

- `public/images/gallery-*.png` (6 arquivos, cerca de 10,5 MB) ficaram **sem uso**. Não apaguei: são imagens geradas e não placeholders. Decisão do Miguel.
- `hero.png`, logos e `og:image` (logo redondo): não alterados.
- `components/hero.tsx` tem o botão "Ver Projetos", não alterado.

## Fora do escopo, só relato

- O Next.js 16.4.3 do projeto é sinalizado como vulnerável pelo próprio `next build` (aviso de segurança, que interrompe a primeira execução). Atualizar é decisão à parte.
- `lib/site.ts` mostra texto com acentos quebrados no terminal (`OlÃ¡`, `ServiÃ§os`). Não verifiquei se o arquivo está de fato corrompido ou se é só exibição; o site em produção mostra os acentos corretamente.

## O que NÃO foi provado

- Aparência em celulares reais e em DPR 3.
- LCP comparável com a produção (precisa do preview da Vercel).
- Navegador diferente do Chromium headless.
- O letreiro do cliente na foto da fachada continua parcialmente legível no card (a foto não foi alterada, por instrução). Isso depende da autorização do cliente.

## Revisão sênior (subagente de contexto limpo)

Passaram: ausência de nome de cliente e de fornecedor em texto, alt, nomes e metadados (os webp finais não têm EXIF, ICC nem XMP); topo da foto porta-de-correr sem a faixa; textos sem alegações; escopo restrito a `gallery.tsx`.

Achados e correções:
- **Importante, corrigido:** o import de `fotos-blur.json` existia, mas as props `placeholder="blur"` e `blurDataURL` não tinham entrado no `<Image>`. Corrigido; o HTML gerado traz 6 blurDataURL.
- **Importante, corrigido:** o repositório é **público** e os originais de `assets-origem/` (com a faixa do fornecedor e o letreiro do cliente) tinham ido para o commit. Antes do push, a pasta foi para o `.gitignore` e os commits locais foram reescritos, então esses arquivos não foram publicados. Os originais continuam só na máquina do Miguel. Quem rodar `npm run fotos` sem eles recebe `ERRO:`.
- Nit, aceito: o grão não tem semente, então rodar o script de novo gera bytes diferentes nas fotos de baixa resolução.
- Nit, aceito: `objectPosition` por `style` inline (valores por foto).
- Nit, aceito: o botão "Ver Projetos" do hero ficou como está (registrado nas pendências).
- Nit, a conferir: o `pnpm-lock.yaml` mudou além do sharp (peers e versões de dependências transitivas), provavelmente por versão do pnpm. O build passa.

Não houve segunda passada de subagente: a correção do blur foi conferida pelo HTML gerado, e a do git pelo histórico.

## Pendências para o Marcelo

Ver `docs/PENDENCIAS.md`.
