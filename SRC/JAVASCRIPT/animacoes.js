gsap.registerPlugin(ScrollTrigger);

/* Carrossel: a rolagem vertical empurra as imagens para o lado */

// 1 - selecionando a sessão do carrosel e a div que comporta as imagens, respectivamente.
const secao = document.querySelector(".carousel-section");
const track = document.querySelector(".carousel-track");

const distancia = () => track.scrollWidth - window.innerWidth; // quanto o carrossel precisa andar.
const PAUSA = 500;

// 2 - Move as imagens enquanto o usuário rola
gsap.to(track, {
  x: () => -distancia(), //move para a esquerda no eixo x
  ease: "none",
  scrollTrigger: {
    trigger: secao, // a seção inteira ativa a animação por scroll
    start: "top top", //começa quando o topo da seção enconsta no topo da tela
    end: () => "+=" + distancia(),
    scrub: 1,
    invalidateOnRefresh: true //invalida os cálculos da animação toda vez que a tela é redimensionada
  }
});

// 3 - Deixa o CTA e o carrosel fixo na tela por 500px.
ScrollTrigger.create({
  trigger: secao,
  start: "top top",
  end: () => "+=" + (distancia() + PAUSA),
  pin: true,
  invalidateOnRefresh: true
});