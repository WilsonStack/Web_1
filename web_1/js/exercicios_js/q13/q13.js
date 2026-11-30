/*
  Exercício 13 - Contando divisores (desafio)
  Dificuldade: Avançada

  Armazene um número inteiro positivo e determine quantos divisores positivos ele tem.
  Divisor é um número que divide outro sem deixar resto.
  Exemplo: 12 tem 6 divisores: 1, 2, 3, 4, 6 e 12.
  Exiba a quantidade de divisores encontrados.
  Desafio extra: use a quantidade de divisores para dizer se o número é primo.
*/

// Escreva seu código:

let n = 8;
let quantDivi = 0;

for (let i = 1; i <= n; i++) {
  if (n % i === 0) {
    quantDivi++;
  }
}

console.log(`O número ${n} tem ${quantDivi} divisores`)

