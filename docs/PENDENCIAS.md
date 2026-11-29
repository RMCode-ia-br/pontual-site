# Pendências

## Fotos reais do portfólio (branch `fotos-reais`) — a confirmar com o Marcelo

- [ ] Confirmar quais das 6 fotos são obras da Pontual e quais são de banco de imagens ou de catálogo. Os textos do site não afirmam "obra executada" nem "projeto entregue".
- [ ] Fachada de vidro: o nome "Fachada de vidro" (slug `fachada-vidro`) foi escolhido por nós, porque o cliente não deixou descrição. Confirmar o nome.
- [ ] Fachada de vidro: confirmar se há autorização do cliente para exibir a fachada. A foto mostra letreiro e marca de um cliente real e uma pessoa em escada. Nada foi borrado ou alterado.
- [ ] Fechamento de porta: o nome do arquivo era só "fechamento de porta". Confirmar o nome e a descrição do serviço.
- [ ] Porta de correr: a foto original trazia uma faixa de marca de fornecedor no topo (recortada). Confirmar se a imagem pode ser usada, pois parece de catálogo.
- [ ] Fotos de baixa resolução (box de banheiro 720 px, guarda-corpo 585 px): pedir ao Marcelo as versões originais da câmera, para trocar quando houver.
- [ ] Botão "Ver Projetos" no hero (`components/hero.tsx`) não foi alterado. Avaliar se mantém o texto.
- [ ] Repositório `pontual-site` é público: a foto da fachada (letreiro de cliente) já aparece no site publicado após o merge, e os originais ficaram fora do git. Se não houver autorização, não fazer o merge ou tirar a foto.

## Avaliações do Google na seção "Sobre Nós" (branch `avaliacoes-google`)

- [ ] **Texto das avaliações reais**, copiado do Perfil da Empresa no Google (ou prints): nome exibido, nota, data como aparece e texto. A coleta automática foi bloqueada pelo Google (verificação "tráfego incomum"), e não foi contornada. Enquanto `lib/avaliacoes.ts` estiver vazio, o bloco não aparece no site.
- [ ] **Nota média e quantidade de avaliações** reais. O card "Avaliações Google" de hoje mostra "4,5 / 5", valor fixo no código, **não verificado** contra o Google.
- [ ] **Link direto de "escrever avaliação"** (não é o link de compartilhamento do perfil). Falta; sem ele, o botão "Avaliar a Pontual" não aparece.
