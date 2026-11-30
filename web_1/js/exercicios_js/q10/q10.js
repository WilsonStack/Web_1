/*
  Exercício 10 - Tabuada
  Dificuldade: Básica

  Armazene um número inteiro em uma variável e mostre sua tabuada de 1 até 10.
  Exemplo para 7:
    7 x 1 = 7
    7 x 2 = 14
    ...
    7 x 10 = 70
  Deve funcionar para qualquer número definido na variável.
*/

// Escreva seu código:

let n = 7;
console.log(`Tabuada do ${n}: `);
for (let i = 1 ; i <= 10; i++) {
  console.log(`${n} x ${i} = ${n * i}`);

}


