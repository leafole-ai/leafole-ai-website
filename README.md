# Leafole AI — Site institucional

Site institucional da **Leafole AI**, a divisão de pesquisa e desenvolvimento em inteligência artificial da **Leafole Labs**.

O projeto é estático, sem dependências de runtime, sem framework e sem etapa de build: HTML semântico, CSS e um único módulo de JavaScript progressivo.

## Estrutura

```text
.
├── index.html                  # Página institucional completa (pt-BR)
├── 404.html                    # Página de erro estática no mesmo estilo
├── logo.svg                    # Logotipo original fornecido (geometria intacta)
├── favicon.ico                 # Ícone para navegadores
├── site.webmanifest            # Metadados de aplicação web
├── robots.txt                  # Diretivas para indexação
├── sitemap.xml                 # Sitemap
├── data/
│   └── projects.json           # Índice público de projetos (vazio por padrão)
└── assets/
    ├── css/styles.css          # Sistema visual, componentes, movimento e responsividade
    ├── js/main.js              # Menu móvel, revelações, scrollspy e índice de projetos
    ├── fonts/                  # Fontes variáveis auto-hospedadas (SIL OFL)
    └── img/                    # Favicon SVG, ícones PNG e imagem Open Graph
```

## Pré-visualização local

Qualquer servidor HTTP estático funciona. Por exemplo:

```bash
python -m http.server 8080
```

Depois acesse `http://localhost:8080`. Abrir o arquivo diretamente (`file://`) também funciona; apenas o carregamento de `data/projects.json` exige HTTP e, nesse caso, o estado vazio estático é mantido.

## Como adicionar projetos

O índice em `#projetos` é renderizado a partir de `data/projects.json`. Enquanto a lista estiver vazia — ou se o arquivo não estiver disponível —, o estado vazio institucional definido em `index.html` permanece visível.

Edite `data/projects.json`:

```json
{
  "projects": [
    {
      "title": "Nome do projeto",
      "summary": "Uma ou duas frases descrevendo o que foi construído ou investigado.",
      "status": "Em desenvolvimento",
      "date": "2026",
      "href": "projetos/nome-do-projeto/"
    }
  ]
}
```

| Campo     | Obrigatório | Observações                                                                                   |
| --------- | ----------- | --------------------------------------------------------------------------------------------- |
| `title`   | Sim         | Entradas sem título são ignoradas.                                                            |
| `summary` | Não         | Texto breve exibido abaixo do título.                                                         |
| `status`  | Não         | Rótulo curto, por exemplo `Em desenvolvimento`, `Experimento` ou `Documentado`.               |
| `date`    | Não         | Ano ou data curta.                                                                            |
| `href`    | Não         | Link para a página do projeto. Sem `href`, a linha é exibida sem link e sem seta.              |

Regras de conteúdo: só publique um projeto quando houver documentação verificável. Não cadastre modelos, resultados, benchmarks, parcerias, publicações ou conquistas que ainda não existam. O renderizador limita a lista a 24 entradas, usa `textContent` (sem HTML injetado) e abre links externos em nova aba com `rel="noopener noreferrer"`.

## Conteúdo e links oficiais

- A Leafole AI é apresentada como **divisão da Leafole Labs**, nunca como empresa independente.
- Site oficial da Leafole Labs: <https://leafole.dev/>
- Organização no GitHub: <https://github.com/Leafole-Labs/>
- Não há e-mail, telefone ou redes sociais cadastrados porque nenhum dado de contato foi fornecido. A seção Sobre informa que os canais oficiais serão publicados quando disponíveis.
- O bloco de projetos está intencionalmente vazio: nenhum projeto público foi informado.

## Identidade visual

- Tema escuro integral em verde-preto profundo (`#0b1511`), painéis em `#0f1c16` e faixas em `#07100c`.
- Verde Leafole como cor de marca (`#1e6b4a`) e acento claro (`#96d0ab`) para textos, linhas e diagramas sobre fundo escuro.
- Tipografia: **Instrument Sans** (títulos e navegação), **Source Sans 3** (texto corrido) e **IBM Plex Mono** (rótulos técnicos), auto-hospedadas em `assets/fonts/`.
- O logotipo é usado exatamente como fornecido (`logo.svg`), sem redesenho nem fundo quadrado. Sobre o tema escuro, seus elementos brancos têm contraste suficiente.
- Ilustrações técnicas (estudo de campo, glifos de pesquisa e ciclo de pesquisa) são SVGs originais inline, o que permite herdar fontes e variáveis de cor.

## Acessibilidade, SEO e desempenho

- HTML semântico, hierarquia de títulos, link “Pular para o conteúdo”, marcos ARIA e foco visível.
- Menu móvel com `aria-expanded`, fechamento por `Esc`, contenção de foco e retorno de foco ao botão.
- `prefers-reduced-motion` desativa animações de entrada, desenho do diagrama e rolagem suave.
- Metadados: `title`, `description`, canônica, Open Graph, Twitter Card, JSON-LD (`Organization`, `WebSite`, `WebPage`), sitemap, robots, manifest e favicons.
- Sem bibliotecas de terceiros, sem rastreamento e sem fontes carregadas de CDNs.

### Domínio canônico

As URLs canônicas, Open Graph, JSON-LD, `robots.txt` e `sitemap.xml` usam `https://ai.leafole.dev/` como origem oficial. Se o domínio mudar, atualize essa origem nesses arquivos e em `index.html`.

## Créditos

- Fontes: Instrument Sans, Source Sans 3 e IBM Plex Mono, licenciadas sob SIL Open Font License 1.1.
- Logotipo: fornecido pela Leafole Labs. Todos os direitos reservados.
