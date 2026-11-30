# Sugestões de design e fluidez — site da Pontual

Levantamento feito em 2026-11-30, navegando pelo site (Playwright, desktop 1440 e celular 390). **Nada aqui foi aplicado.** Escolha pelos números (ex.: "aplique 1, 4 e 6").

Regras de todas as sugestões: não mudam cores nem ícones; só `transform` e `opacity`; 150 a 400 ms, `ease-out`; respeitam `prefers-reduced-motion`; **CSS puro** (o projeto não tem biblioteca de animação; só `tw-animate-css`, que é CSS). Onde precisar de JavaScript, é um observador pequeno, sem dependência nova.

## O que encontrei que quebra a fluidez

| Achado | Onde | Por quê importa |
|---|---|---|
| **Conteúdo invisível sem JavaScript.** O componente `Reveal` começa com `opacity: 0` e só liga depois que o JS roda. Sem JS, 7 blocos de Serviços, 4 de Sobre Nós e 3 de Contato ficam invisíveis. | `components/reveal.tsx` | Se o JS falhar ou demorar (celular lento), a pessoa vê seções vazias. Sugestão 1 corrige. |
| **Mapa do Google pesado.** Ao rolar até o Contato, o mapa traz 42 requisições e cerca de 2,3 MB de terceiros. | `components/contact.tsx` (iframe) | É a maior carga da página, e pode engasgar a rolagem em celular. Sugestão 11. |
| **Logo pesado para o tamanho em que aparece.** `logo-pontual-round.png` tem 231 KB e aparece com cerca de 52 px. | `public/images/` | É a maior imagem do site, no cabeçalho. Sugestão 12. |
| **Foco do teclado quase invisível nos links do menu.** Fica o contorno padrão do navegador, de 1 px. Os botões já têm anel. | `components/site-header.tsx` | Acessibilidade. Sugestão 4. |
| **Menu sem estado ativo.** Nenhum link indica em qual seção a pessoa está. | `components/site-header.tsx` | Sugestão 3. |
| **Pequeno desencontro na âncora.** A seção para a 80 px do topo, e o cabeçalho tem 81 px. | `scroll-mt-20` | Ajuste de 1 px; entra na sugestão 5. |

Já está bom: rolagem suave nas âncoras (`scroll-smooth` + `scroll-mt-20`), CLS 0, `blur` de carregamento no hero e na galeria, cartões de serviço que já sobem no hover, zoom da foto da galeria no hover.

## As sugestões

**1. Revelação das seções que não esconde nada sem JavaScript** *(corrige o achado principal)*
- **O que muda:** o fade com leve subida continua, mas o estado "escondido" só vale quando o JS já está ativo (uma classe `js` no `<html>`, posta por um script de 1 linha antes da pintura), e nada acima da primeira dobra é escondido.
- **Onde:** todas as seções abaixo do hero. **Como fica:** igual ao de hoje para quem tem JS, e conteúdo sempre visível para quem não tem.
- **Esforço:** pequeno. **Risco:** baixo (cuidar para não esconder o que já está na tela ao carregar). **Vale mais:** celular (conexões lentas).

**2. Sublinhado animado nos links do menu**
- **O que muda:** ao passar o mouse ou focar, uma linha fina cresce da esquerda para a direita sob o link (`transform: scaleX`).
- **Onde:** menu do cabeçalho, desktop. **Como fica:** o link ganha uma linha na cor que ele já usa no hover.
- **Esforço:** pequeno. **Risco:** nenhum. **Vale mais:** desktop.

**3. Menu com seção ativa**
- **O que muda:** o link da seção que está na tela fica destacado (`aria-current="location"` + o mesmo sublinhado da 2).
- **Onde:** menu do cabeçalho. **Como fica:** ao rolar de Serviços para Galeria, o destaque troca de link.
- **Esforço:** médio (um `IntersectionObserver`, sem biblioteca). **Risco:** baixo; atenção para ser leve na rolagem. **Vale mais:** desktop (no celular o menu fica fechado).

**4. Foco visível mais bonito e consistente**
- **O que muda:** todo link e botão focado pelo teclado ganha o mesmo anel azul que os botões já têm (`:focus-visible`), com recuo de 2 px.
- **Onde:** menu, rodapé, "Ver mais", filtros da galeria, logo. **Como fica:** um anel fino e arredondado, só com teclado (não aparece no clique).
- **Esforço:** pequeno. **Risco:** nenhum, e melhora acessibilidade. **Vale mais:** desktop com teclado.

**5. Cabeçalho com sombra ao rolar e âncoras alinhadas**
- **O que muda:** hoje o cabeçalho só troca de fundo e borda. A sugestão acrescenta uma sombra suave que aparece com `opacity` ao rolar, e ajusta `scroll-mt` para a altura real do cabeçalho (81 px).
- **Onde:** cabeçalho e todas as seções. **Como fica:** o cabeçalho "descola" do conteúdo ao rolar.
- **Esforço:** pequeno. **Risco:** nenhum. **Vale mais:** os dois.

**6. Galeria: cartão que sobe e legenda que acompanha**
- **O que muda:** além do zoom lento da foto que já existe, o cartão sobe 4 px (igual aos botões) e a legenda "sobe" 2 px com o zoom. Os filtros ("Todos / Residencial / Comercial") ganham um indicador que desliza entre as opções (`transform: translateX`).
- **Onde:** seção Portfólio. **Como fica:** mesma linguagem dos cartões de serviço e dos botões.
- **Esforço:** médio. **Risco:** baixo; no celular só vale no toque, sem "grudar" (usar `@media (hover: hover)`). **Vale mais:** desktop.

**7. Imagens que entram suavemente (do blur para a nítida)**
- **O que muda:** a galeria e o hero já mostram um blur enquanto carregam, mas a troca é seca. A sugestão faz a foto nítida aparecer com `opacity` em 300 ms ao terminar de carregar.
- **Onde:** hero e galeria. **Como fica:** a foto "revela" em vez de piscar.
- **Esforço:** pequeno. **Risco:** baixo (não pode atrasar a foto do hero, que é a principal). **Vale mais:** celular.

**8. Contagem animada no cartão da foto do topo**
- **O que muda:** o "100%" do cartão conta de 0 a 100 em cerca de 800 ms quando aparece. O "10mm" fica fixo.
- **Onde:** cartão sobre a foto do hero. **Como fica:** um detalhe discreto, com número de largura fixa para não mexer no layout.
- **Esforço:** pequeno (JS mínimo, só roda uma vez). **Risco:** baixo; sem movimento reduzido mostra o valor final direto. **Vale mais:** desktop.

**9. Transição mais suave para a seção escura "Sobre Nós"**
- **O que muda:** hoje o corte claro→escuro é seco. A sugestão dá cantos arredondados grandes à seção escura, sobrepondo-a levemente à anterior, sem mudar nenhuma cor.
- **Onde:** entrada e saída de "Sobre Nós". **Como fica:** a seção escura parece "um bloco" que entra na página.
- **Esforço:** pequeno. **Risco:** nenhum. **Vale mais:** celular.

**10. Ritmo vertical e tipografia**
- **O que muda:** padronizar o respiro entre seções (hoje 80/112 px, e 80/96 px em Sobre Nós), o espaço entre título e conteúdo, limitar a largura dos parágrafos a cerca de 65 caracteres, `text-pretty` e entrelinha de 1,6 a 1,7 nos textos pequenos.
- **Onde:** todas as seções. **Como fica:** leitura mais calma e consistente.
- **Esforço:** pequeno a médio (revisar uma seção por vez). **Risco:** baixo (pode mexer em alturas; conferir os 3 tamanhos de tela). **Vale mais:** os dois.

**11. Mapa carregado só perto de aparecer (ou sob demanda)** *(desempenho)*
- **O que muda:** em vez de iniciar o mapa assim que o iframe entra na página, carregá-lo só quando a pessoa chegar a cerca de 1 tela de distância do Contato, ou mostrar um bloco com "Ver no mapa" e carregar ao toque.
- **Onde:** seção Contato. **Como fica:** o bloco do mapa aparece com a mesma altura, sem salto, e o mapa entra por `opacity`.
- **Esforço:** médio. **Risco:** médio: a versão "ao toque" exige um clique a mais. A versão "perto de aparecer" quase não muda a experiência. **Vale mais:** celular.

**12. Logo mais leve** *(desempenho)*
- **O que muda:** exportar o logo em WebP para 2× do tamanho real (cerca de 104 px), de 231 KB para algo em torno de 10 a 20 KB, sem mudar o desenho.
- **Onde:** cabeçalho e rodapé. **Como fica:** igual ao de hoje.
- **Esforço:** pequeno. **Risco:** baixo (conferir a nitidez em tela de alta densidade). **Vale mais:** celular.

## Por onde começar

Se for escolher pouco: **1** (corrige o conteúdo invisível), **4** (acessibilidade), **12** e **11** (peso). Para dar o "toque de fluidez" visível: **2, 3, 5 e 6**.
