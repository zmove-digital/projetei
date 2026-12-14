# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Primário: donos de terreno/lote (ou em processo de compra) que já decidiram construir e buscam projeto + execução com previsibilidade (medo de errar na obra, estourar orçamento ou ter retrabalho).
- Secundários (evidência do site atual): famílias construindo a primeira casa (muitas via financiamento) e proprietários que buscam reforma/ampliação ou regularização de imóvel. Porto Alegre/RS e região metropolitana para obra; Brasil para projetos (atendimento online).

## Product Purpose
- O site da projetei.com apresenta o escritório de arquitetura e construção (Porto Alegre/RS) e converte visitantes qualificados em contatos de orçamento pelo WhatsApp.
- Proposta central: começar pelo anteprojeto 3D fotorrealista (decisões de layout, acabamentos, materiais e custos antes da obra) e, depois, seguir para projetos técnicos e execução de obra.
- Sucesso (neste momento): geração de leads qualificados no WhatsApp, principalmente interessados no anteprojeto 3D.

## Positioning
- Diferencial verificável no próprio site: anteprojeto 3D em até 48h após alinhamento, com plantas 2D, renders/vídeo, lista de materiais calculada item a item, estudo de insolação e testes de acabamentos; ajustes inclusos até aprovação.
- Escritório que integra projeto e construção (execução da obra pela própria equipe, conforme região) e atua com atendimento 100% online para projetos em todo o Brasil.
- Prova apresentada: "+380 projetos concluídos" (claim do site). Arquiteto responsável: Filipe Krebs (CAU/RS A1817973).

## Operating Context
- Visitantes chegam avaliando construir no seu lote/terreno (muitos comparando opções e buscando segurança antes de gastar na obra). Contato principal por WhatsApp; também formulário que abre WhatsApp e e-mail.
- Processo de venda/atendimento descrito no site: alinhamento -> anteprojeto 3D -> aprovação -> projetos técnicos (arquitetônico, estrutural, hidrossanitário, elétrico, ARTs) -> apoio a financiamento/aprovações -> construção.
- Canais/materiais de apoio existentes no site: portfólio de projetos (galeria/lightbox), catálogo de projetos prontos (R$ 690), simulador de financiamento, guia de financiamento (PDF), páginas "Como funciona" e FAQ.

## Capabilities and Constraints
- Site estático multi-página (HTML/CSS/JS puro, sem dependências), hospedado em GitHub Pages no domínio www.projetei.com (CNAME presente).
- Idiomas/rotas: pt-BR na raiz e versão em inglês em `/en/`.
- Preservar fatos/claims/ofertas atuais salvo pedido explícito: área de atendimento (obra: Região Metropolitana de Porto Alegre/RS; projetos: todo o Brasil), prazos e preços publicados (anteprojeto a partir de R$ 2.470; projetos completos R$ 96/m²; mão de obra R$ 1.300–R$ 1.800/m² conforme caso; catálogo R$ 690), contato (WhatsApp +55 51 98992-3636, contato@projetei.com), endereço e responsável técnico.
- Tracking/integrações presentes no código: Google Analytics/Ads (gtag), Ahrefs analytics, Meta Pixel, script de monitoramento (vigia). Não remover/alterar sem instrução.
- Conteúdo real e sensível a confiança: depoimentos/casos, números e promessas devem permanecer factuais e alinhados ao negócio.

## Brand Commitments
- Nome/marca: "projetei.com" (minúsculo no logo/uso do site).
- Tom direto, prático e orientado a segurança/decisão (reduzir risco da obra) em pt-BR.
- Ativos existentes: logo (`img/logo-480.png`, `img/logo-white-480.png`), renders/fotos de projetos, favicon, identidade visual atual (navy/gold) definida em `css/landing.css`.

## Evidence on Hand
- Código/conteúdo do site: `index.html`, páginas internas (`sobre.html`, `servicos.html`, `projetos.html`, `catalogo.html`, `como-funciona.html`, `contato.html`, `politica-de-privacidade.html`), versão EN (`en/*.html`), `css/landing.css`, `js/landing.js`.
- Assets: `img/` (logos, renders, galeria webp/thumbs), `materiais/guia-financiamento-imobiliario.pdf`.
- Portfólio/projetos individuais: `projeto-*.html` e `projetos.html`.
- Ausências não verificadas neste repo: métricas de conversão reais, depoimentos com atribuição completa além do que está publicado, diretrizes de marca formais além do site.

## Product Principles
- Clareza antes da obra: mostrar a casa, custos e decisões antes do compromisso financeiro.
- Confiança por evidência: usar provas reais (projetos, números, processo, responsável técnico) sem promessas vazias.
- Conversão sem atrito: caminho simples até o WhatsApp/orçamento, com resposta e próximos passos claros.
- Previsibilidade: reforçar controle de escopo, materiais e etapas para quem já tem terreno e quer construir com segurança.

## Accessibility & Inclusion
- Não há padrão formal registrado. O site atual usa HTML semântico básico (landmarks, labels, atributos aria em componentes como menu/lightbox/FAQ) — manter/melhorar acessibilidade em mudanças futuras.
