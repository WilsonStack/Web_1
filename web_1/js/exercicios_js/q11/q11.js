/*
  Exercício 11 - Somatório
  Dificuldade: Intermediária

  Armazene um número inteiro positivo N e calcule a soma de todos os inteiros de 1 até N.
  Use uma estrutura de repetição e uma variável acumuladora.
  Exemplo N = 5: 1 + 2 + 3 + 4 + 5 = 15
  Teste: N = 5, N = 10 e N = 100.
*/

// Escreva seu código:

n = 8;
let soma = 0;

for (let i = 1; i  <= n; i++) {
  soma += i;
}

console.log(`A soma de todos os inteiros de 1 até ${n} é: ${soma}`);


