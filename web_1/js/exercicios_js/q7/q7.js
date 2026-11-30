/*
  Exercício 07 - Situação do estudante
  Dificuldade: Intermediária

  Armazene as notas de três avaliações, calcule a média e determine a situação:
  - Média >= 7: Aprovado.
  - Média >= 5 e < 7: Recuperação.
  - Média < 5: Reprovado.
  Exiba a média e a situação.
  Teste: escolha notas que testem as três situações.
*/

// Escreva seu código:

let n1 = Number(prompt("Digite a primeira nota: "));
let n2 = Number(prompt("Digite a segunda nota: "));
let n3 = Number(prompt("Digite a terceira nota: "));

let media = (n1 + n2 + n3) / 3;

if (media >= 7) {
  console.log(`Média ${media.toFixed(2)} - Aprovado.`);
} else if (media >= 5 && media < 7) {
  console.log(`Média ${media.toFixed(2)} - Recuperação.`);
} else {
  console.log(`Média ${media.toFixed(2)} - Reprovado.`);
}