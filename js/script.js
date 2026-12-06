// ========== CARROSSEL ==========

// Pega todos os slides e todas as bolinhas da página
let slides = document.querySelectorAll(".slide");
let bolinhas = document.querySelectorAll(".bolinha");

// Guarda qual slide está aparecendo (começa no primeiro, que é o 0)
let atual = 0;

// Mostra o slide com o número que receber
function mostrarSlide(numero) {
  // Se passar do último, volta para o primeiro
  if (numero >= slides.length) {
    numero = 0;
  }

  // Se for antes do primeiro, vai para o último
  if (numero < 0) {
    numero = slides.length - 1;
  }

  // Esconde o slide atual e apaga a bolinha dele
  slides[atual].classList.remove("ativo");
  bolinhas[atual].classList.remove("ativo");

  // Mostra o novo slide e acende a bolinha dele
  atual = numero;
  slides[atual].classList.add("ativo");
  bolinhas[atual].classList.add("ativo");
}

// Seta da direita
function proximoSlide() {
  mostrarSlide(atual + 1);
}

// Seta da esquerda
function slideAnterior() {
  mostrarSlide(atual - 1);
}

// Troca de slide sozinho a cada 5 segundos (5000 milissegundos)
setInterval(proximoSlide, 5000);
