# Brand Brasil Sustenta

> Sistema de marca **vivo** do Brasil Sustenta — não é PDF, é um guia que renderiza dos mesmos tokens editoriais v3 que o produto usa.

**Direção:** Editorial contemporânea, mobile-first e acessível · **Versão:** 3.0.0

## O que é

Guia de marca navegável (Camada 5 do Brand CMS) cobrindo:
- **Fundação** — propósito, posicionamento e arquitetura editorial vigente
- **Cores** — Papel, Tinta, Verde, Amarelo e Azul com papéis semânticos
- **Tipografia** — Outfit, Antonio, Geist Mono e Yellowtail nos papéis aprovados
- **Componentes** — header, Bento, vidro, ações, estados e temas
- **Voz** — linguagem editorial clara, responsável e verificável
- **Governança** — draft, validação, aprovação, PR e rollback

## Fonte da verdade (zero drift)

```
src/data/tokens.json          ← single source deste guia
  ↕ sincronizado com
../brasil-sustenta/apps/web/src/index.css   ← tokens do produto (DS v6)
```

Estratégia, voz e governança completas vivem no **Brand CMS (Obsidian)**:
`Second-Brain/20-Areas/20.02-Brasil-Sustenta-Venture/Brand/`

## Stack

React 19 · TypeScript · Vite · Tailwind v4 — self-owned, zero SaaS.

## Dev

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm run preview
```

## Deploy

Estático — Vercel, GitHub Pages ou qualquer host. `base: "./"` já configurado para subpaths.

---

Toda alteração de token ou componente deve passar pelo fluxo de revisão humana descrito em SYNC.md.
