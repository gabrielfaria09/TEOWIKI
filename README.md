# TEOWIKI 📖
 
**Sabedoria, transparência e profissionalismo**
 
🌐 **Site no ar:** [teowiki.vercel.app](https://teowiki.vercel.app)
 
TEOWIKI é uma enciclopédia de teologia feita para compartilhar estudos sobre teologia e filosofia em artigos claros e diretos. O projeto busca despertar o interesse do público pela área e inspirar reflexões sobre a relação entre razão e fé, explorando as questões fundamentais da vida e do propósito.
 
Os artigos são escritos em Markdown e carregados dinamicamente. Para publicar um conteúdo novo, basta criar um arquivo `.md` e registrá-lo em um catálogo JSON, sem editar nenhuma página HTML.
 
## 🚀 Funcionalidades
 
* **Catálogo dinâmico:** a página da biblioteca lê o `artigos.json` e monta os cards automaticamente, agrupados por categoria.
* **Artigos em Markdown:** uma única página (`Artigo.html`) exibe qualquer artigo, escolhido pelo parâmetro `?id=` da URL.
* **Sumário automático:** os títulos (`h2` e `h3`) do artigo geram um índice lateral com links âncora.
* **Conteúdo sanitizado:** o HTML gerado a partir do Markdown passa pelo DOMPurify antes de ser exibido.
* **Tema claro/escuro:** alternância por botão, com a escolha salva no `localStorage`.
* **Barra de progresso de leitura:** acompanha a rolagem da página em tempo real.
* **Carrossel animado:** na página inicial, a rolagem vertical move as imagens de prévia na horizontal (GSAP + ScrollTrigger).
* **Design responsivo:** layout adaptado para desktop, tablets e smartphones com Bootstrap.
 
## 🛠️ Tecnologias utilizadas
 
| Tecnologia | Uso no projeto |
| --- | --- |
| **HTML5** | Estrutura semântica das páginas |
| **CSS3** | Estilo próprio (paleta marrom e dourado), tema escuro e media queries |
| **JavaScript (ES6)** | Catálogo, leitura de artigos, tema, barra de progresso e animações |
| **[Bootstrap 5.3](https://getbootstrap.com/)** | Grid, navbar, cards e botões (via CDN) |
| **[Marked](https://marked.js.org/)** | Conversão de Markdown para HTML (via CDN) |
| **[DOMPurify](https://github.com/cure53/DOMPurify)** | Sanitização do HTML gerado (via CDN) |
| **[GSAP](https://gsap.com/) + ScrollTrigger** | Animações da página inicial (via CDN) |
| **[Vercel](https://vercel.com/)** | Hospedagem |
 
O projeto é um **site estático**: não usa framework, `package.json` nem etapa de build.
 
## ▶️ Como rodar
 
### Online
 
Acesse [teowiki.vercel.app](https://teowiki.vercel.app).
 
### Localmente
 
1. **Clone o repositório:**
 
   ```bash
   git clone <url-do-repositorio>
   cd TEOWIKI
   ```
 
2. **Sirva a pasta com um servidor local.** Não abra o `index.html` com duplo clique: o site usa `fetch` para carregar o catálogo e os artigos, e isso não funciona no protocolo `file://`. Escolha uma opção:
 
   * **VS Code:** instale a extensão *Live Server*, clique com o botão direito no `index.html` e escolha *Open with Live Server*.
   * **Python:**
 
     ```bash
     python -m http.server 8000
     ```
 
   * **Node.js:**
 
     ```bash
     npx serve
     ```
 
3. **Abra no navegador** o endereço indicado (por exemplo, `http://localhost:8000`).
 
> Os scripts de terceiros (Bootstrap, Marked, DOMPurify e GSAP) são carregados por CDN, então é necessário ter conexão com a internet.
 
### Publicação (Vercel)
 
Como o projeto é estático, a Vercel publica a pasta raiz sem configuração extra: basta importar o repositório e fazer o deploy. A cada novo `push`, o site é atualizado.
 
## ✍️ Como adicionar um novo artigo
 
1. Crie o arquivo Markdown em `SRC/ARTICLES/`, por exemplo `meuArtigo.md`. Use `##` e `###` para os títulos, pois são eles que formam o sumário.
2. Coloque as imagens em uma subpasta de `SRC/ASSETS/IMAGES/` e referencie-as no Markdown:
 
   ```md
   ![Descrição da imagem](../ASSETS/IMAGES/MINHA_PASTA/imagem.jpg)
 
   *Legenda da imagem (parágrafo logo abaixo, estilizado como legenda).*
   ```
 
3. Registre o artigo em `SRC/ARTICLES/artigos.json`:
 
   ```json
   {
     "id": "meuArtigo",
     "titulo": "Título do artigo",
     "categoria": "Nome da Categoria",
     "descricao": "Resumo curto exibido no card.",
     "arquivo": "../ARTICLES/meuArtigo.md"
   }
   ```
 
Pronto: o card aparece no catálogo e o artigo abre em `SRC/PAGES/Artigo.html?id=meuArtigo`. Artigos com a mesma `categoria` ficam agrupados na mesma seção.
 
## 🔄 Como o site funciona
 
```text
artigos.json ──► catalogo.js ──► cards em Catalogo.html
                                      │  clique em "Ler artigo"
                                      ▼
                          Artigo.html?id=aplicacoes
                                      │
                                      ▼
                  converterMd.js lê o id, localiza o .md no JSON,
                  converte com Marked, sanitiza com DOMPurify
                  e gera o sumário lateral
```
 
## 📂 Estrutura do projeto
 
```text
📦 TEOWIKI
├── index.html                    # Página inicial (apresentação, missão, serviços, carrossel)
├── README.md
└── SRC/
    ├── ARTICLES/
    │   ├── artigos.json          # Catálogo: id, título, categoria, descrição e caminho do .md
    │   ├── teologia.md           # O que é teologia?
    │   ├── aplicacoes.md         # Aplicações da Teologia
    │   ├── centrosReligiosos.md  # Centros de Estudo e Centros Religiosos
    │   ├── origemCristianismo.md # Introdução à história do Cristianismo
    │   └── igrejaAntioquia.md    # A primeira Igreja cristã
    ├── ASSETS/
    │   └── IMAGES/
    │       ├── APLICACOES/       # Imagens do artigo de aplicações
    │       ├── BRANDING/         # Logotipo e ícones (WhatsApp, Instagram)
    │       ├── CENTROS/          # Imagens do artigo de centros religiosos
    │       ├── CRISTIANISMO/     # Imagens do artigo de origem do cristianismo
    │       ├── INDEX/            # Imagens da página inicial e do carrossel
    │       └── TEOLOGIA/         # Imagens do artigo "O que é teologia?"
    ├── CSS/
    │   └── style.css             # Estilo global e tema escuro
    ├── JAVASCRIPT/
    │   ├── animacoes.js          # Animações GSAP e carrossel da página inicial
    │   ├── catalogo.js           # Monta o catálogo a partir do artigos.json
    │   ├── converterMd.js        # Carrega o artigo, converte o Markdown e gera o sumário
    │   ├── mudarTema.js          # Alternância entre tema claro e escuro
    │   └── scroll.js             # Barra de progresso de leitura
    └── PAGES/
        ├── Artigo.html           # Modelo único de leitura de artigos
        └── Catalogo.html         # Biblioteca TEOWIKI (lista de artigos)
```
 
## 📞 Autoria
 
Projeto idealizado e desenvolvido por **Gabriel Alves Faria**, estudante de Ciência da Computação apaixonado por teologia e filosofia.
 
*Nota: os conteúdos usados para redigir os artigos e algumas imagens tiveram auxílio de Inteligência Artificial. Todos os direitos reservados © 2026.*
 