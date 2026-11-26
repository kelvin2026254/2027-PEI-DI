const botao = document.querySelector("#tema");

botao.addEventListener("click", function () {
  document.body.classList.toggle("escuro");
});

const ver = document.querySelector("#ver");
const horarios = document.querySelector("#horarios");

ver.addEventListener("click", function () {
  horarios.classList.toggle("oculto");
  ver.textContent = "Horários (clique para abrir ou fechar)";
});