
/* Conversor de markdown - TEOWIKI */

document.addEventListener("DOMContentLoaded", carregarArtigo);

async function carregarArtigo() {
  const conteudo = document.querySelector("#conteudo-artigo");

  try {
    // Identifica o artigo pela URL.
    const parametros = new URLSearchParams(window.location.search); //lê a partir do ?
    const id = parametros.get("id");

    if (!id) {
      throw new Error("Artigo não especificado.");
    }

    // Carrega o catálogo do JSON
    const resposta = await fetch("../ARTICLES/artigos.json");

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar o catálogo.");
    }

    const dados = await resposta.json();

    // Localiza o artigo solicitado procurando pelo id.
    const artigo = dados.artigos.find(item => item.id === id);

    if (!artigo) {
      throw new Error("Artigo não encontrado.");
    }

    // Atualiza os dados da página
    document.title = `TEOWIKI | ${artigo.titulo}`;

    document.querySelector("#titulo-artigo").textContent =
      artigo.titulo;

    document.querySelector("#descricao-artigo").textContent =
      artigo.descricao;

    document.querySelector("#categoria-artigo").textContent =
      artigo.categoria;

    // Carrega o Markdown
    const respostaMd = await fetch(artigo.arquivo);

    if (!respostaMd.ok) {
      throw new Error("Não foi possível carregar o Markdown.");
    }

    const markdown = await respostaMd.text();

    // Converte e sanitiza
    const html = marked.parse(markdown);
    conteudo.innerHTML = DOMPurify.sanitize(html);

    // Gera o sumário
    gerarSumario();

  } catch (erro) {
    console.error(erro);

    conteudo.innerHTML =
      "<p>Não foi possível carregar este artigo.</p>";
  }
}

// Gera IDs e links do sumário
function gerarSumario() {
  const conteudo = document.querySelector("#conteudo-artigo");
  const sumario = document.querySelector(".table-of-contents");

  sumario.innerHTML = "<h2> Neste artigo </h2>";

  const titulos = conteudo.querySelectorAll("h2, h3"); //seleciona todos os subtítulos
  const idsUsados = new Set(); //armazena valores únicos para não ter ids duplicados

  titulos.forEach(titulo => {
    const texto = titulo.textContent.trim();

    let id = texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const original = id;
    let contador = 2;

    //Adiciona números ao final caso haja ids duplicados.
    while (idsUsados.has(id)) {
      id = `${original}-${contador++}`;
    }

    idsUsados.add(id);
    titulo.id = id;

    const link = document.createElement("a");
    link.href = `#${id}`;
    link.textContent = texto;

    sumario.appendChild(link);
  });
}
