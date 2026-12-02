// Pontuação das equipes (começa em zero)
let pontosA = 0;
let pontosB = 0;

function adicionarA() {
    pontosA = pontosA + 1;
    atualizar();
}

function retirarA() {
    // A pontuação nunca pode ser negativa
    if (pontosA > 0) {
        pontosA = pontosA - 1;
    }
    atualizar();
}

function adicionarB() {
    pontosB = pontosB + 1;
    atualizar();
}

function retirarB() {
    if (pontosB > 0) {
        pontosB = pontosB - 1;
    }
    atualizar();
}

function zerar() {
    pontosA = 0;
    pontosB = 0;
    atualizar();
}

// Mostra os pontos e a mensagem na tela
function atualizar() {
    const placarA = document.getElementById("pontosA");
    const placarB = document.getElementById("pontosB");
    const mensagem = document.getElementById("mensagem");

    placarA.textContent = pontosA;
    placarB.textContent = pontosB;

    if (pontosA > pontosB) {
        mensagem.textContent = "Equipe A está vencendo.";
        placarA.style.color = "green"; // desafio extra
        placarB.style.color = "black";
    } else if (pontosB > pontosA) {
        mensagem.textContent = "Equipe B está vencendo.";
        placarA.style.color = "black";
        placarB.style.color = "green";
    } else {
        mensagem.textContent = "O jogo está empatado.";
        placarA.style.color = "black";
        placarB.style.color = "black";
    }
}
