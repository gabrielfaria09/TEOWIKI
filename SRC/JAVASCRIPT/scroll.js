const barraScroll =  document.getElementById("RealProgress");

//Subtrai a altura atual com a altura total, em seguida converte para porcentagem
//e estiliza o atributo width da barraScroll.

function rolagem(){
    const scrollAtual = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const porcentagem = (scrollAtual / maxScroll) * 100;

   barraScroll.style.width = porcentagem + "%"; 
}

window.addEventListener('scroll', rolagem); //a função é chamada com o rolar da tela