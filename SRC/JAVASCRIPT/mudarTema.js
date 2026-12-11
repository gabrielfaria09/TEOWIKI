tema = localStorage.getItem("theme"); //pega o tema salvo no localStorage
const botao = document.getElementById("tema");

//Se o tema já estiver salvo como escuro, a classe dark-mode é adicionada ao body e
//o conteúdo do botão muda para "tema claro", caso contrário, o botão muda para "tema escuro" e nenhuma classe é adicionada.

if(tema === "dark"){
  document.body.classList.add("dark-mode");
  botao.textContent = "Tema Claro";
}

else{
  botao.textContent = "Tema escuro";
}

//O clique do botão leva ao toogle da classe (ativar ou desativar) "dark-mode",
//Em seguida, o botão e o localStorage são recalculados e salvos.

botao.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")){
    botao.textContent = "Tema Claro";
    localStorage.setItem("theme", "dark");
  }
  else{
    botao.textContent = "Tema escuro";
    localStorage.setItem("theme", "default");
  }
});