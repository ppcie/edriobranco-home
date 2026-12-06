
# EDRIOBRANCO

> Conhecimento conectado à prática.

![Versão](https://img.shields.io/badge/versão-v0.11-0d766e)
![Astro](https://img.shields.io/badge/Astro-Frontend-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-Dados-3178C6)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Hospedagem-10263e)

## 1. Sobre o projeto

O EDRIOBRANCO é um ecossistema digital científico,
técnico e educacional dedicado à integração entre
ciência, matemática, engenharia e educação.

O frontend principal funciona como porta de entrada
para os portais temáticos do ecossistema.

**Endereço oficial:** https://edriobranco.com/

## 2. Portais

| Portal | Área temática | Situação |
|---|---|---|
| MAT | Matemática Comentada | Disponível |
| SCI | Segurança Contra Incêndio | Planejado |
| LAB | Laboratórios Virtuais | Planejado |
| PERÍCIA | Perícia de Incêndio | Planejado |
| BLOG | Artigos e publicações | Planejado |

Matemática Comentada:
https://mat.edriobranco.com/

## 3. Tecnologias

- Astro
- HTML5
- CSS
- TypeScript
- SVG
- Node.js
- npm
- Git e GitHub
- GitHub Actions
- GitHub Pages

## 4. Arquitetura

```text
edriobranco-home/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── images/
│   │   └── hero-science.svg
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Logo.astro
│   │   ├── PortalCard.astro
│   │   └── PortalIcon.astro
│   ├── data/
│   │   └── portais.ts
│   ├── layouts/
│   │   └── Base.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── README.md
```

A arquitetura separa conteúdo, apresentação,
estilização e recursos vetoriais.

Os cartões são gerados automaticamente a partir
dos dados cadastrados em `src/data/portais.ts`.

## 5. Desenvolvimento local

Instalação das dependências:

```bash
npm ci
```

Servidor de desenvolvimento:

```bash
npm run dev
```

Compilação para produção:

```bash
npm run build
```

Visualização da versão compilada:

```bash
npm run preview
```

A pasta `dist/` é gerada automaticamente pelo Astro
e não deve ser editada manualmente.

## 6. Publicação

A publicação é realizada automaticamente pelo
GitHub Actions após o envio de alterações à
branch `main`.

Fluxo de publicação:

Desenvolvimento → Commit → Push → Build → Deploy

Hospedagem: GitHub Pages.

Gerenciamento DNS: Cloudflare.

## 7. Identidade visual

O projeto utiliza uma identidade visual técnica,
científica e institucional.

Características principais:

- Azul profundo como cor institucional.
- Verde-petróleo como cor de destaque.
- Dourado como elemento complementar.
- Ícones e ilustrações vetoriais em SVG.
- Componentes reutilizáveis.
- Layout responsivo.
- Grade automática de portais.
- Baixo consumo de recursos.

## 8. Histórico de versões

### v0.11 — 06/12/2026

Refatoração e escalabilidade.

- Uniformização das dimensões dos cartões.
- Grade responsiva automática com CSS Grid.
- Eliminação do destaque dimensional do MAT.
- Separação entre identificadores e ícones.
- Inclusão de ícone genérico reutilizável.
- Aperfeiçoamento da estrutura TypeScript.
- Alinhamento das áreas de acesso.
- Testes de expansão com nove portais.
- Validação em desktop, tablet e smartphone.
- Preservação da identidade visual original.
- Publicação automatizada validada.

### v0.10 — 05/12/2026

Primeira versão funcional.

- Implantação do frontend principal.
- Criação da identidade visual inicial.
- Arquitetura modular em Astro.
- Integração com Matemática Comentada.
- Configuração do GitHub Actions.
- Publicação no GitHub Pages.
- Integração com domínio próprio e HTTPS.

## 9. Roadmap

- Expansão dos portais temáticos.
- Consolidação do Design System.
- Aperfeiçoamento da acessibilidade.
- Melhoria dos metadados e SEO.
- Desenvolvimento de componentes compartilhados.
- Integração de recursos científicos interativos.

---

EDRIOBRANCO — Ciência, Tecnologia e Educação.
