
document.addEventListener("DOMContentLoaded", carregarCatalogo);

async function carregarCatalogo() {
  const catalogo = document.querySelector("#catalogo-artigos");

  try {
    const resposta = await fetch("../ARTICLES/artigos.json");

    if (!resposta.ok) {
      throw new Error("Erro ao carregar o catálogo.");
    }

    const dados = await resposta.json();

    // Agrupa os artigos por categoria
    const categorias = {};

    dados.artigos.forEach(artigo => {
      if (!categorias[artigo.categoria]) {
        categorias[artigo.categoria] = [];
      }

      categorias[artigo.categoria].push(artigo);
    });

    catalogo.innerHTML = "";

    // Cria uma seção para cada categoria
    Object.entries(categorias).forEach(([categoria, artigos]) => {
      const secao = document.createElement("section");
      secao.classList.add("mb-5");

      const titulo = document.createElement("h2");
      titulo.textContent = categoria;

      const lista = document.createElement("div");
      lista.classList.add("row", "g-4");

      artigos.forEach(artigo => {
        const coluna = document.createElement("div");
        coluna.classList.add("col-md-6", "col-lg-4");

        const card = document.createElement("article");
        card.classList.add("card", "h-100");

        const corpo = document.createElement("div");
        corpo.classList.add("card-body");

        const nome = document.createElement("h3");
        nome.classList.add("card-title");
        nome.textContent = artigo.titulo;

        const descricao = document.createElement("p");
        descricao.classList.add("card-text");
        descricao.textContent = artigo.descricao;

        const link = document.createElement("a");
        link.classList.add("btn", "btn-primary");
        link.href = `../PAGES/Artigo.html?id=${encodeURIComponent(artigo.id)}`;
        link.textContent = "Ler artigo";

        corpo.append(nome, descricao, link);
        card.appendChild(corpo);
        coluna.appendChild(card);
        lista.appendChild(coluna);
      });

      secao.append(titulo, lista);
      catalogo.appendChild(secao);
    });

  } catch (erro) {
    console.error(erro);
    catalogo.textContent = "Não foi possível carregar os artigos.";
  }
}
