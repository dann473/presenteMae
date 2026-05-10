const texto = document.getElementById("texto");
const botao = document.getElementById("botao");
const surpresa = document.getElementById("surpresa");
const frase = document.getElementById("frase");

const mensagem =
  "Mãe, obrigado por tudo que você faz por mim todos os dias. Você é minha inspiração ❤️";

let i = 0;

function escreverTexto() {
  if (i < mensagem.length) {
    texto.textContent += mensagem.charAt(i);
    i++;

    setTimeout(escreverTexto, 40);
  }
}

escreverTexto();

const frases = [
  "Você é incrível",
  "Obrigado por sempre cuidar de mim",
  "Seu abraço é meu lugar favorito",
  "Você merece o mundo inteiro"
];

botao.addEventListener("click", () => {
  surpresa.classList.remove("hidden");

  let aleatoria =
    frases[Math.floor(Math.random() * frases.length)];

  frase.textContent = aleatoria;
});