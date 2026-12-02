// Posição do personagem (começa no canto superior esquerdo)
let x = 0;
let y = 0;

const PASSO = 10;
const LIMITE_X = 280; // 300 do cenário - 20 do personagem
const LIMITE_Y = 180; // 200 do cenário - 20 do personagem

const personagem = document.getElementById("personagem");

function atualizar() {
    personagem.style.left = x + "px";
    personagem.style.top = y + "px";
}

// Os if impedem de sair do cenário (desafio extra)
function cima() {
    if (y - PASSO >= 0) {
        y = y - PASSO;
    }
    atualizar();
}

function baixo() {
    if (y + PASSO <= LIMITE_Y) {
        y = y + PASSO;
    }
    atualizar();
}

function esquerda() {
    if (x - PASSO >= 0) {
        x = x - PASSO;
    }
    atualizar();
}

function direita() {
    if (x + PASSO <= LIMITE_X) {
        x = x + PASSO;
    }
    atualizar();
}

function reiniciar() {
    x = 0;
    y = 0;
    atualizar();
}
