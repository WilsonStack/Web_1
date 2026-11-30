/*
  Exercício 05 - Par ou ímpar
  Dificuldade: Básica

  Armazene um número inteiro em uma variável e determine se ele é par ou ímpar.
  Mostre o resultado no console.
  Teste: 8, 15, 22 e 0.
*/

// Escreva seu código:

let n = Number(prompt("Digite um número inteiro: "));

if (n % 2 === 0) {
  console.log(`O número ${n} é par`);
} else {
  console.log(`O número ${n} é ímpar`);
}s


