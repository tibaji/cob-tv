# COB.TV — Frontend

> "We are all chimeras, theorized and fabricated hybrids of machine and organism."  
> — Donna Haraway, A Cyborg Manifesto

Interface web do projeto COB.TV (Central Online Ballroom) — um cyberarchive vivo da cultura Ballroom no Centro-Oeste brasileiro.

---

## sobre

COB.TV é um organismo híbrido: parte plataforma, parte arquivo, parte corpo em movimento.  
Este frontend é a pele digital que torna o acervo visível — construída com React, estilizada com as cores da bandeira trans, e conectada a uma API que persiste memória.

---

## tecnologias

- React 19 + Vite
- Tailwind CSS
- React Router
- JWT (autenticação)

---

## como rodar

1. Clone o repositório

2. Instale as dependências:

```bash
npm install
```

3. Crie um arquivo `.env` com:

```env
VITE_API_URL=http://127.0.0.1:8000
```

4. Suba o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse em http://localhost:5174

> o backend precisa estar rodando. veja [cob-tv-back](https://github.com/tibaji/cob-tv-back).

---

## estrutura

```
src/
  components/    — componentes reutilizáveis
  pages/         — páginas da aplicação
  hooks/         — custom hooks
```

---

*feito com afeto, código e muito voguing.*