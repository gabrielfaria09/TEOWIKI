
/* CONVERSOR MARKDOWN - TEOWIKI */

document.addEventListener("DOMContentLoaded", carregarArtigo); //Quando o DOM carrega, o artigo pode ser carregado

async function carregarArtigo() {
  const artigo = document.querySelector("#conteudo-artigo"); //div onde o conteúdo do artigo carrega
  const aside = document.querySelector(".table-of-contents"); // aside lateral

  if (!artigo) return;

  // Identifica o arquivo Markdown da página (por meio do atributo data.md)
  const arquivo = artigo.dataset.md;

  try {
    const resposta = await fetch(arquivo);

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar o artigo.");
    }

    const markdown = await resposta.text(); //aguarda a resposta em texto

    // Converte Markdown em HTML e sanitiza o resultado
    const html = marked.parse(markdown);
    artigo.innerHTML = DOMPurify.sanitize(html);

    // Gera IDs para os títulos
    const titulos = artigo.querySelectorAll("h2, h3");

    titulos.forEach(titulo => {
      const texto = titulo.textContent.trim();

      //Padroniza os ID's, retirando acentos e transformando em minúsculo
      let id = texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      // Evita IDs duplicados (se houver, o contador diferenciará os ID's entre si)
      let original = id;
      let contador = 0;

      while (document.getElementById(id)) {
        id = `${original}-${contador++}`;
      }

      titulo.id = id; //O ID é atrbuido via manipulação CSS
    });


    //Gera automaticamente o sumário lateral
    //Para cada título, é criado um elemento "a", que possui o href do ID dos títulos
    //(Fazendo a ancoragem), depois ele é injetado (append) no aside.

    if (aside) {
      aside.innerHTML = "<h2> Neste Artigo </h2>"; // deixa apenas o título
      titulos.forEach(titulo => {
        const link = document.createElement("a");

        link.href = `#${titulo.id}`;
        link.textContent = titulo.textContent;
        aside.appendChild(link);
      })
    }


  } catch (erro) {
    console.error(erro);
    artigo.innerHTML = "<p>Erro ao carregar o artigo.</p>";
  }
}
