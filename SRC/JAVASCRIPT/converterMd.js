
/* CONVERSOR MARKDOWN - TEOWIKI */

document.addEventListener("DOMContentLoaded", carregarArtigo);

async function carregarArtigo() {
  const artigo = document.querySelector("#conteudo-artigo");

  if (!artigo) return;

  // Identifica o arquivo Markdown da página
  const arquivo = artigo.dataset.md;

  try {
    const resposta = await fetch(arquivo);

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar o artigo.");
    }

    const markdown = await resposta.text();

    // Converte Markdown em HTML e sanitiza o resultado
    const html = marked.parse(markdown);
    artigo.innerHTML = DOMPurify.sanitize(html);

    // Gera IDs para os títulos
    const titulos = artigo.querySelectorAll("h2, h3");

    titulos.forEach(titulo => {
      const texto = titulo.textContent.trim();

      let id = texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      // Evita IDs duplicados
      let original = id;
      let contador = 2;

      while (document.getElementById(id)) {
        id = `${original}-${contador++}`;
      }

      titulo.id = id;
    });



  } catch (erro) {
    console.error(erro);
    artigo.innerHTML = "<p>Erro ao carregar o artigo.</p>";
  }
}
