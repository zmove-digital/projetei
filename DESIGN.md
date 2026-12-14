---
name: projetei.com
description: Anteprojeto 3D e construção — sistema editorial "Blueprint Atelier": calcário, floresta e cobre.
colors:
  paper: "#f4f0e6"
  paper-deep: "#ebe4d6"
  card: "#fbf9f3"
  forest: "#0d1a15"
  forest-raised: "#13261e"
  forest-line: "#1c352a"
  ink: "#122019"
  slate: "#4d5b53"
  muted: "#58665e"
  brass: "#e2a75a"
  brass-deep: "#8a4a15"
  brass-soft: "#f0c07c"
  on-brass: "#171008"
  border: "#d9d0bd"
  success: "#1f8a55"
  danger: "#b23a2d"
  whatsapp: "#0f7a41"
  whatsapp-deep: "#0b6b3a"
  focus: "#1c352a"
  focus-on-dark: "#f2c27a"
  ebook-green: "#17493a"
  ebook-green-deep: "#0d2b21"
  ebook-copper: "#d99a4e"
  sim-forest: "#17493a"
  sim-forest-deep: "#0d2b21"
  sim-copper: "#d99a4e"
typography:
  display-hero:
    fontFamily: "Instrument Serif, Times New Roman, Georgia, serif"
    fontSize: "clamp(3.05rem, 6.2vw, 5.35rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.022em"
  display:
    fontFamily: "Instrument Serif, Times New Roman, Georgia, serif"
    fontSize: "clamp(2.3rem, 4.4vw, 3.65rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.018em"
  title:
    fontFamily: "Instrument Serif, Times New Roman, Georgia, serif"
    fontSize: "1.45rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.002em"
  body-lead:
    fontFamily: "Geist, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.002em"
  label:
    fontFamily: "Geist Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.7rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.16em"
  ebook-display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(2.45rem, 5.6vw, 4rem)"
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: "-0.022em"
  ebook-body:
    fontFamily: "Geist, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0.002em"
  simulator-ui:
    fontFamily: "Geist, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.002em"
rounded:
  sharp: "2px"
  sm: "3px"
  md: "4px"
  lg: "8px"
  pill: "100px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "18px"
  lg: "28px"
  xl: "40px"
  section: "120px"
  page-section: "92px"
components:
  button-primary:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.on-brass}"
    rounded: "{rounded.sm}"
    padding: "16px 26px"
    size: "0.74rem"
  button-primary-large:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.on-brass}"
    rounded: "{rounded.sm}"
    padding: "19px 32px"
    size: "0.77rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "16px 26px"
    size: "0.74rem"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.card}"
    rounded: "{rounded.sm}"
    padding: "16px 26px"
    size: "0.74rem"
  section-tag:
    backgroundColor: "transparent"
    textColor: "{colors.brass-deep}"
    rounded: "{rounded.sharp}"
    padding: "0"
    size: "0.7rem"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "34px"
  price-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sharp}"
    padding: "46px 42px"
  nav-link:
    textColor: "{colors.slate}"
    size: "0.84rem"
---

# Design System: projetei.com

## Overview

**Creative North Star: "Blueprint Atelier"**

O site é um atelier de arquitetura visto de cima: papel calcário sobre a mesa, tinta floresta para a estrutura, cobre para a decisão e uma malha de planta baixa aparecendo nos momentos de autoridade. A metáfora não é decorativa — ela explica o produto. O desenho técnico é o lado verificável (medidas, materiais, etapas, responsável técnico). O render 3D é o lado que vende: a casa vista antes de existir. Cada página alterna entre esses dois registros.

A nova tipografia separa as vozes com clareza: **Instrument Serif** conduz manchetes, títulos e preços com peso editorial e ar de revista de arquitetura; **Geist** conduz corpo, navegação e formulários com neutralidade contemporânea; **Geist Mono** marca rótulos, números, etapas e microcopy técnico. A serifa é sempre leve (400) e grande; nunca em parágrafos longos. O mono é sempre curto e em caixa alta; nunca em blocos de leitura.

O sistema é quente, preciso e confiante — não corporativo-frio. O papel calcário domina; o floresta aparece em faixas de autoridade (números, contato, rodapé, CTA escuro); o cobre é reservado para o que o visitante deve notar ou fazer. Cards são predominantemente planos, com fios de 1px e composições editoriais em grade, não pilhas de cartões arredondados.

**Key Characteristics:**
- Papel calcário (#f4f0e6) como canvas padrão; branco quente (#fbf9f3) só em superfícies elevadas.
- Floresta (#0d1a15) como cor de estrutura e autoridade, quase preto esverdeado, não um azul corporativo.
- Cobre (#e2a75a) para CTAs e destaques; texto pequeno sobre papel usa Cobre Profundo (#8a4a15).
- Instrument Serif 400 em manchetes; Geist no corpo; Geist Mono em rótulos e números.
- Cantos arquitetônicos: 2–4px em botões, cards e campos; pílulas só em chips de estado.
- Malha de planta baixa (linhas de 1px a 64–84px) em heros escuros e faixas de CTA.
- Sombras quase ausentes: profundidade vem de contraste de superfície e fios de 1px.
- Prova visual em primeiro plano: renders, galerias e carrossel ocupam espaço real, não thumbnails decorativas.

## Colors

Dois polos — calcário e floresta — com um único acento cobre que carrega a ação.

### Primary
- **Brass** (#e2a75a): cor de decisão. Preenche CTAs primários, o número ativo da trilha, o preço em destaque e ênfases em manchetes (`em`). Sobre floresta, entrega alto contraste; sobre papel, nunca é usada como texto pequeno.
- **Brass Deep** (#8a4a15): versão do cobre para texto sobre fundo claro. Substitui o cobre em links, etiquetas de seção, ícones e palavras em itálico no corpo, mantendo contraste confortável sobre papel, papel profundo e branco quente.
- **Brass Soft** (#f0c07c): estado hover do CTA e realce de foco sobre superfícies escuras.

### Secondary
- **Forest** (#0d1a15): estrutura. Fundo da barra de números, do bloco de contato, do rodapé, dos heros de página e das faixas de CTA escuro. Também é a cor do texto principal em áreas claras.
- **Forest Raised** (#13261e) e **Forest Line** (#1c352a): camadas internas do floresta para cartões, divisórias e estados hover em superfícies escuras.

### Neutral
- **Paper** (#f4f0e6): fundo padrão de todas as páginas; é o "papel" da prancha.
- **Paper Deep** (#ebe4d6): variação para faixas e seções alternadas que precisam de separação sem sombra.
- **Card** (#fbf9f3): superfícies elevadas — cards de preço, formulários, blocos de conteúdo, miniaturas.
- **Ink** (#122019): texto principal e títulos sobre fundo claro.
- **Slate** (#4d5b53): texto secundário, parágrafos de apoio, legendas.
- **Muted** (#58665e): metadados e notas pequenas; ainda legível sobre papel.
- **Border** (#d9d0bd): fio de 1px que separa cards, listas, grades e o rodapé.
- **Success** (#1f8a55): confirmações e resultados positivos.
- **Danger** (#b23a2d): validação de formulário e erros.

### Microsites

Os dois microsites seguem a mesma disciplina de contraste e foco, mas preservam seus próprios produtos e paletas, agora alinhados à tipografia e às formas do sistema principal.

- **E-book** (floresta/cobre): `#17493a` (verde principal), `#0d2b21` (verde profundo), `#d99a4e` (cobre de destaque), `#8a4a15` (cobre profundo para texto sobre papel) e `#122019` (tinta). Fundo calcário `#f4f0e6`, cards `#fbf9f3`. Texto sobre cobre é sempre escuro (`#171008`), nunca branco.
- **Simulador** (ferramenta financeira em floresta/cobre): `#17493a` (ação primária), `#e2a75a` (destaque e modo escuro), `#1f8a55` (resultado positivo), `#122019` (tinta), com modo escuro em `#0c1712` / `#13261e`. O gráfico usa floresta para amortização, cobre para juros e verde para saldo devedor.

**WhatsApp.** O verde de texto é `#0b7c40`; botões com texto branco usam `#0f7a41` a `#0b6b3a`. O verde claro `#25d366` fica restrito a ícones sem texto.

### Named Rules
**The Copper Means Decision Rule.** Cobre não é decoração de fundo. Ele marca o próximo passo (CTA), o número que importa (preço, prazo, contagem ativa) ou a palavra que muda o sentido da frase. Se um elemento cobre não ajuda o visitante a decidir ou agir, ele perde a cor.

**The Paper Is the Canvas Rule.** O fundo padrão é papel calcário, não branco. Branco quente só entra quando a superfície precisa flutuar (card, formulário, lightbox). Blocos floresta são interrupções deliberadas, não um segundo tema.

**The Blueprint Line Rule.** A malha de planta é um detalhe de autoridade, não um papel de parede. Ela aparece em heros escuros e faixas de CTA, sempre mascarada ou parcial, com linhas a 5–6% de opacidade. Nunca atrás de texto corrido em fundo claro.

## Typography

**Display Font:** Instrument Serif (fallback Times New Roman, Georgia) — serifa editorial de alto contraste, usada em manchetes, títulos de seção, nomes de projeto e preços.
**Body Font:** Geist (fallback -apple-system, Segoe UI, sans-serif) — sans contemporânea para corpo, navegação, formulários e tabelas.
**Label Font:** Geist Mono (fallback ui-monospace, Consolas) — rótulos, números de etapa, metadados, botões e microcopy técnico.

**Microsites:** o e-book usa Instrument Serif nos títulos e Geist no corpo, com Geist Mono em etiquetas, preço e trust strip. O simulador usa Geist na interface, Instrument Serif nos títulos de página/card e Geist Mono em labels, tabs, KPI e tabela. Não há mais Inter nem system-ui como fonte de marca.

### Hierarchy
- **Display Hero** (Instrument Serif 400, clamp 3.05–5.35rem, 0.98, -0.022em): H1 da home e heros de página interna. Máximo de duas a três linhas em desktop; a ênfase vem de `<em>` em Cobre, não de outro peso.
- **Display** (Instrument Serif 400, clamp 2.3–3.65rem, 1.02, -0.018em): H2 de seção. Medida máxima de 800px, alinhada à esquerda.
- **Title** (Instrument Serif 400, 1.4–2rem, 1.1): títulos de card, nome do projeto, valor de preço.
- **Body Lead** (Geist 400, 1.06–1.08rem, 1.7): subtítulo de hero e parágrafos de abertura.
- **Body** (Geist 400, 0.92–1.08rem, 1.62–1.72): texto corrido, com medida de 60–72ch. Slate para texto de apoio, Ink para texto principal.
- **Label** (Geist Mono 500, 0.6–0.76rem, 0.1–0.18em, uppercase): etiquetas de seção, rótulos de formulário, números de etapa, botões e legendas de metadata.

## Layout

O conteúdo vive em um container de 1220px com 28px de respiro lateral (20px no mobile); nada de largura total sem intenção. Seções completas respiram 120px no topo e na base (92px nas páginas internas). O ritmo interno usa a escala 8 / 14 / 18 / 28 / 40, com 18px como gap padrão entre elementos relacionados.

A home alterna composições: hero fotográfico com scrim verde profundo, kicker mono, manchete serifada e faixa de fatos reais; trilha horizontal de etapas; barra floresta de números; faixa cobre do simulador; comparação em duas colunas; grade editorial de três benefícios; carrossel de renders com miniaturas; grade de passos; dois cards de preço; FAQ em acordeão e bloco floresta de contato em duas colunas. Páginas internas usam um hero de página mais contido (padding 150px, H1 menor, malha de planta e brilho cobre) seguido de seções de 92px, prosa com medida limitada, grades de cards e um bloco de CTA final.

Breakpoints observados: 1200 (menu vira gaveta lateral), 1024 (grades de 2 colunas), 900 (catálogo e algumas grades em 2 colunas), 820 (seções a 82px, comparação/preço/contato em uma coluna), 720 (faixas centralizadas), 640 (navegação compacta, botões full-width, grades em uma coluna), 560 (catálogo em uma coluna).

## Elevation & Depth

O sistema é deliberadamente plano. Profundidade vem de contraste de superfície (papel → card → floresta) e de fios de 1px, não de sombras fortes. Sombras existem apenas para o que realmente flutua: navbar ao rolar, formulário de contato, lightbox e o botão flutuante de WhatsApp.

**Shadow Vocabulary**
- `--shadow-sm` — `0 1px 2px rgba(13, 26, 21, 0.05), 0 10px 30px rgba(13, 26, 21, 0.05)`: navbar rolada, chips e controles discretos.
- `--shadow-md` — `0 18px 50px rgba(13, 26, 21, 0.1)`: card clicável em hover e blocos elevados.
- `--shadow-lg` — `0 34px 90px rgba(13, 26, 21, 0.22)`: imagem editorial, lightbox e sobreposições de tela cheia.

### Named Rules
**The Lift Only What Floats Rule.** Se o elemento está no fluxo do papel, ele não tem sombra. Sombra significa "isto está por cima" — navbar, card clicável, modal, controle sobre imagem. Nunca use sombra para compensar hierarquia que a tipografia já resolve.

## Shapes

A forma assinatura é o canto arquitetônico: 2px em chips e miniaturas, 3px em botões e campos, 4px em cards de contato e imagens, 8px no máximo em painéis elevados. Pílulas de 100px ficam restritas a chips de estado (badges de aprovação, tags de categoria) e nunca a botões principais.

Bordas são fios de 1px em `--border` sobre papel e em branco translúcido sobre floresta. Grades editoriais usam bordas compartilhadas (top/left no container, right/bottom nos itens) para formar uma prancha contínua, sem gaps. Ícones são SVGs de traço único, 18–30px, sempre `aria-hidden` quando decorativos. Não há contorno lateral colorido, sombra dura deslocada ou gradiente em texto.

## Components

**Buttons.** Retangulares de 3px, mono 0.74rem/500 em caixa alta com tracking 0.11em, padding 16px/26px (19px/32px na versão grande). Primário cobre com texto quase preto; ghost com borda ink translúcida que inverte para ink sólido; outline semelhante; WhatsApp verde escuro com texto branco. Hover sobe 1px e intensifica levemente a sombra; focus-visible usa anel Cobre Profundo de 3px com offset de 3px (Cobre Soft sobre superfícies escuras).

**Section Tag.** Etiqueta mono sem fundo e sem borda, com um fio de 28px à esquerda, texto Cobre Profundo em caixa alta de 0.68rem e tracking 0.18em. Usada para nomear a seção antes do H2; nunca duas seguidas e nunca como único rótulo de um card.

**Cards.** Superfície card com raio 3px, borda de 1px, padding 30–40px, sem sombra em repouso. Título em Instrument Serif 400, corpo em Geist com Slate. Ícones em caixa quadrada de 46px com borda cobre translúcida e traço fino. Em grades editoriais, os cards perdem fundo e compartilham fios, com hover apenas alterando a superfície.

**Price Card.** O card de preço mais alto da página: etiqueta mono de plano, descrição curta, valor em Instrument Serif com "a partir de" em label, lista de itens com checks e CTA de largura total. O card em destaque usa fundo floresta e texto calcário, com valor em cobre; não é um segundo esquema, é a mesma prancha invertida.

**Navigation.** Barra sticky de 76px (68px no mobile) com fundo calcário a 86% e blur. Logo à esquerda, links em Geist 500 com sublinhado cobre de 1px no item ativo, toggle de idioma mono, CTA de WhatsApp quadrado e burger abaixo de 1200px. A gaveta lateral usa fundo calcário, sombra média e fecha ao clicar em qualquer link, com foco visível em todos os itens.

**Forms.** Campos com fundo transparente ou card, borda 1px `--border`, raio 3px, altura mínima de 48px, label visível em mono 0.62rem/500 e placeholder em Slate. Foco usa borda Cobre Profundo e anel de 3px. Erro troca a borda para `--danger` e o texto de apoio nomeia o problema; sucesso substitui o formulário por um painel com ícone verde.

**Gallery & Tester.** Carrossel de renders com palco 4:3 de raio 2px, setas quadradas translúcidas, contador mono "01 / 12" e trilha de miniaturas com estado ativo em borda cobre. Clique abre lightbox floresta quase opaco, com controle de teclado, foco preso e rótulos acessíveis.

**Footer.** Bloco quase preto esverdeado de quatro colunas: marca e endereço, navegação, serviços e contato. Títulos em mono 0.62rem/500 com tracking 0.17em, links calcário a 64–68% de opacidade, fio superior translúcido e linha final com copyright e política de privacidade.

## Do's and Don'ts

### Do:
- **Do** manter o papel calcário (#f4f0e6) como fundo padrão e reservar o card (#fbf9f3) para superfícies elevadas.
- **Do** usar Cobre Profundo (#8a4a15) para qualquer cobre que seja texto sobre fundo claro.
- **Do** conduzir manchetes e preços em Instrument Serif 400 e todo o resto em Geist.
- **Do** usar Geist Mono em rótulos, números, etapas, botões e microcopy técnico.
- **Do** usar cantos de 2–4px em botões, cards e campos; pílulas só em chips de estado.
- **Do** compor grades editoriais com fios compartilhados, não com pilhas de cards flutuantes.
- **Do** reservar a malha de planta para heros e faixas escuras, sempre mascarada e discreta.
- **Do** manter foco visível de 3px em todos os elementos interativos, inclusive sobre floresta.
- **Do** preservar a prova visual: renders grandes, galeria navegável, números verificáveis.

### Don't:
- **Don't** usar cobre puro (#e2a75a) como cor de texto pequeno sobre papel — o contraste é insuficiente.
- **Don't** transformar o site em tema escuro global; floresta é faixa de autoridade, não canvas.
- **Don't** trocar Instrument Serif por sans em H1/H2 nem usar serifa em parágrafos longos.
- **Don't** voltar a pílulas de 100px em botões, cards ou etiquetas de seção.
- **Don't** empilhar grades idênticas de cards com sombra; use a prancha de fios compartilhados.
- **Don't** usar sombra em elementos que estão no fluxo do papel, nem contorno lateral colorido.
- **Don't** aplicar gradiente em texto, vidro decorativo ou malha de planta atrás de texto claro.
- **Don't** arredondar imagens com máscaras geométricas ou usar emoji como ícone.
