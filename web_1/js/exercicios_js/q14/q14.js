/*
  Exercício 14 - Sequência de Fibonacci (desafio)
  Dificuldade: Avançada

  Cada termo, a partir do terceiro, é a soma dos dois anteriores:
    0, 1, 1, 2, 3, 5, 8, 13, 21, 34...
  Armazene em uma variável a quantidade de termos e exiba os números da sequência.
  Exemplo para 7 termos: 0 1 1 2 3 5 8 (um por linha)
  Use apenas variáveis, operações aritméticas e estruturas de repetição.
*/

// Escreva seu código:

let b = 11;
let m = 0;
let w = 8;

for (let i = 1; i<= b; i++) {
  console.log(m);
  let cl = m + w;
  m = w;
  w = cl;
}



