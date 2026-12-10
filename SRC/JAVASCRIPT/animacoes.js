gsap.registerPlugin(ScrollTrigger);

/* Ao carregar: o slogan desce e a navegação entra */
gsap.from(".site-slogan", { y: -30, autoAlpha: 0, duration: 1 });
gsap.from(".site-navbar", { y: -40, autoAlpha: 0, duration: 1, delay: 0.4 });

/* Carrossel: a rolagem vertical empurra as imagens para o lado */
const secao = document.querySelector(".carousel-section");
const track = document.querySelector(".carousel-track");

const distancia = () => track.scrollWidth - window.innerWidth; // quanto o carrossel precisa andar
const PAUSA = 500; // px de rolagem com o CTA parado no meio, antes da página descer

// 1) Move as imagens enquanto o usuário rola
gsap.to(track, {
  x: () => -distancia(),
  ease: "none",
  scrollTrigger: {
    trigger: secao,
    start: "top top",
    end: () => "+=" + distancia(),
    scrub: 1,
    invalidateOnRefresh: true
  }
});

// 2) Mantém a seção fixa na tela, um pouco além do fim do movimento
ScrollTrigger.create({
  trigger: secao,
  start: "top top",
  end: () => "+=" + (distancia() + PAUSA),
  pin: true
});