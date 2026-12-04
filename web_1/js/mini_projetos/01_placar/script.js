let pontosA = 0;
let pontosB = 0;

function adicionarA() {
    pontosA = pontosA + 1;
    atualizar();
}

function retirarA() {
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

function atualizar() {
    const placarA = document.getElementById("pontosA");
    const placarB = document.getElementById("pontosB");
    const mensagem = document.getElementById("mensagem");

    placarA.textContent = pontosA;
    placarB.textContent = pontosB;

    if (pontosA > pontosB) {
        mensagem.textContent = "BMW está vencendo.";
        placarA.style.color = "#e22718";
        placarB.style.color = "";
    } else if (pontosB > pontosA) {
        mensagem.textContent = "Mercedes está vencendo.";
        placarA.style.color = "";
        placarB.style.color = "#00d2be";
    } else {
        mensagem.textContent = "O jogo está empatado.";
        placarA.style.color = "";
        placarB.style.color = "";
    }
}
