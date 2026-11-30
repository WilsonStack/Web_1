/*
  Exercício 04 - Calculadora de desconto
  Dificuldade: Básica

  Armazene:
  - O preço original do produto.
  - O percentual de desconto.
  Calcule e exiba o valor do desconto em reais e o preço final do produto.
  Teste: produto de R$ 200,00 com 15% de desconto deve custar R$ 170,00.
*/

// Escreva seu código:

let x = 200;
let y = 15;

let desconto = (x * y) / 100;
let precofinal = x - desconto;

console.log(`O valor final é: ${precofinal} reais`);
