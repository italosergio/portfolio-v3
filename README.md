<div align="center">

# Portfólio V3 — Ítalo Sérgio (IS DEV)

### Technology for tourism in the Lençóis Maranhenses — EloTuri as the main product

[![Live site](https://img.shields.io/badge/Live-is--dev--portfolio.vercel.app-0A1F44?style=for-the-badge)](https://is-dev-portfolio.vercel.app)

<img src="docs/screenshot.webp" alt="Screenshot of the portfolio homepage" width="100%" />

</div>

---

Portfólio pessoal de **Ítalo Sérgio**, programador de **tecnologia para turismo**
nos Lençóis Maranhenses, com o **EloTuri** como produto principal.

No ar em [is-dev-portfolio.vercel.app](https://is-dev-portfolio.vercel.app):

- **Home** — EloTuri, serviços, projetos publicados, processo, stack, sobre e FAQ
- **#/projetos** — todos os projetos, com busca por categoria, nome ou data de
  lançamento e contagem de projetos na tela
- **#/servicos** — serviços principais e 21 sistemas de IA para o turismo
- **#/erros** — registro público de erros encontrados nas auditorias do site e
  das correções feitas

## Como funciona

- Paleta azul marinho forte, acentos ciano/dourado; logo IS DEV transparente
- Stack: Vite + React, imagens em WebP, deploy contínuo na Vercel a cada push
- Projetos em `src/data/projetos.js` (fonte única): projeto novo entra no fim
  da lista, com data de lançamento e a categoria do segmento como primeira tag
- Serviços em `src/data/servicos.js`; auditorias em `src/data/erros.js`
- Contato do portfólio: WhatsApp (88) 99469-3031

## Rodar localmente

```bash
npm install
npm run dev
npm run build
```
