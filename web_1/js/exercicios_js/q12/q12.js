/*
  Exercício 12 - Meta de economia
  Dificuldade: Intermediária

  Uma pessoa quer juntar dinheiro para comprar um produto. Armazene:
  - O valor do produto.
  - A quantia economizada por mês.
  Usando while, determine quantos meses serão necessários para juntar o dinheiro.
  Exiba o valor acumulado a cada mês e o total de meses.
  Exemplo: produto de R$ 100,00 e economia de R$ 30,00 por mês = 4 meses.
  Considere valores positivos.
*/

// Escreva seu código:

let valorProduto = 100;
let economiaMensal = 30;
let meses = 0;
let valorAcumulado = 0;

while (valorAcumulado < valorProduto) {
  meses++;
  valorAcumulado += economiaMensal;
  console.log(`Mês ${meses}: Valor acumulado = ${valorAcumulado}`);
  
}

