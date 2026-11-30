/*
  Exercício 06 - Positivo, negativo ou zero
  Dificuldade: Básica

  Armazene um número em uma variável e classifique-o como:
  - Positivo.
  - Negativo.
  - Zero.
  Exiba apenas a classificação correspondente.
  Teste: 12, -5 e 0.
*/

// Escreva seu código:

let n = Number(prompt("Digite um número: "));

if (n > 0) {
  console.log("Positivo.");
} else if (n < 0) {
  console.log("Negativo.");
} else {
  console.log("Zero.");
}

