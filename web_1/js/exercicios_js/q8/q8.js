/*
  Exercício 08 - Permissão para dirigir
  Dificuldade: Intermediária

  Verifique se uma pessoa pode receber autorização fictícia para dirigir. Ela deve:
  - Ter pelo menos 18 anos.
  - Ter sido aprovada no exame teórico.
  - Ter sido aprovada no exame prático.
  Armazene as três informações em variáveis e use operadores lógicos.
  Exiba se a autorização foi concedida ou negada.
  Teste: mude os valores das três variáveis para ver situações diferentes.
*/

// Escreva seu código:

let idade = Number(prompt("Digite sua idade: "));
let aproteorico = prompt("Você foi aprovado no exame teórico? (sim/não)")
let apropratica = prompt("Você foi aprovado no exame prático? (sim/não)")

if (idade >= 18 && aproteorico  === "sim" && apropratica === "sim") {
  console.log("Aprovado")
} else {
  console.log("Negado")
}


