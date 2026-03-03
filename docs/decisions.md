# Pontos Críticos e Decisões em Aberto (Boilerplate TactIT)

Este arquivo foi criado conforme solicitado para levantarmos os pontos de arquitetura que ainda precisam ser fechados antes de avançarmos para implementações mais complexas.

## 1. Roteamento SPA no Nginx (Docker Nginx Alpine)
Atualmente o `Dockerfile` copia os arquivos estáticos (`/out`) para a pasta padrão do Nginx.
**Decisão necessária:** Se o projeto (mesmo SSG) utilizar rotas dinâmicas futuramente, precisaremos de um arquivo `nginx.conf` customizado injetado no Dockerfile com a diretiva `try_files $uri $uri/ /index.html;` para evitar erro 404 ao recarregar a página. Devemos padronizar esse `.conf` no Boilerplate? sim

## 2. Formulários e Captura de Leads
Além do WhatsApp Button já implementado, novos clientes podem exigir formulários de contato nativos.
**Decisão necessária:** Sendo um SSG puramente estático servido por Nginx, não teremos backend Node.js rodando em Lvl 1. Devemos homologar um serviço padrão de captura de formulários (ex: Formspree, Resend, ou um webhook padrão TactIT) para que os componentes de form já nasçam plugados? sim

## 3. Imagens Otimizadas Automáticas (Next.js vs Export)
Como estamos usando `output: 'export'`, o Next.js não otimiza as imagens em tempo de execução via `<Image />`. Tivemos que configurar `unoptimized: true` no `next.config.mjs`.
**Decisão necessária:** Manter as imagens 100% manuais (já em `webp` em `/public/assets`) ou implementar um script de pre-build (ex: `sharp`) para gerar formatos webp caso o cliente suba em PNG sem querer? sim

## 4. Gerenciamento Global do Tailwind
Nesta versão, as cores foram lidas da definição manual em `/src/app/globals.css` como variáveis padrão do Tailwind v4 (`--color-primary`), em vez de serem injetadas dinamicamente do `.js` por conta do novo motor do TW.
**Decisão necessária:** Esta abordagem com CSS puro está de acordo com a premissa de "fácil de alterar", bastando que o mantenedor ajuste o HEX lá e no `theme.js` para constância? sim

---
*Assinado, Antigravity Agent*
