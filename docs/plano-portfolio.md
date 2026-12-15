# Plano: site de portfólio e README do perfil

Pedido de 15/12/2026: ter um portfólio de verdade para mandar quando o contratante pedir, e atualizar o README do perfil.

## Decisões
- Um repo só (este, `William-Bos`): o `README.md` é o que aparece no perfil do GitHub; o site fica em `portfolio/`. O GitHub só mostra o README no perfil, a pasta não aparece.
- Site estático, sem build: `portfolio/index.html`, `estilo.css`, `app.js` e `dados.js`. Publicado na Vercel com Root Directory = `portfolio`.
- Projetos e textos ficam todos em `portfolio/dados.js`. Para incluir um projeto, copie um bloco e ponha as imagens em `portfolio/img/` (`chave-1.webp`, `chave-2.webp`... e `chave-capa.webp`, 960x600).
- Projetos agrupados pelo tipo de serviço (atendimento com IA, automação, sistemas, sites), porque o contratante procura pelo problema dele, não pela tecnologia.
- Visual (15/12, 2ª versão a pedido do William): tema escuro no estilo dos modelos de portfólio de dev (Vercel/Framer): Geist + Geist Mono, verde #4ade80, grade no topo, cartões de serviço em bento, prints em moldura de janela. A 1ª versão (papel claro) foi recusada.
- Capas: recorte de ~62% da largura do print original (parte mais importante da tela), para o texto ficar legível no cartão. Coordenadas em docs/capas.txt.
- Aviso claro de que os projetos são demonstrações com empresas e dados fictícios.
- Não citar o empregador atual. RPG e Combustfy saíram do README (não têm repositório).
- Monitor de vagas da Workana ficou fora do site (é ferramenta pessoal e fala da própria Workana).
- O fretamento (Rota Certa) entra só com imagens: o repositório ainda não está no GitHub.

## Imagens
Prints originais nos arquivos do projeto; convertidas para WebP (largura máx. 1600) com ImageMagick. Capas cortadas do topo em 960x600.

## Pendências
- Confirmar os links de demo de `app-agendamento-exames` e `refino-esboco-ia` na Vercel.
- Automatizador: o código está na PR #1, ainda não mesclada na main.
- Se o endereço da Vercel não for `william-bos.vercel.app`, trocar no README.
