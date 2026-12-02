// As três luzes, selecionadas pela classe em comum
const luzes = document.getElementsByClassName("luz");
const mensagem = document.getElementById("mensagem");
const APAGADA = "#555";

let estado = "vermelho";

function apagarLuzes() {
    luzes[0].style.backgroundColor = APAGADA; // vermelho
    luzes[1].style.backgroundColor = APAGADA; // amarelo
    luzes[2].style.backgroundColor = APAGADA; // verde
}

function vermelho() {
    apagarLuzes();
    luzes[0].style.backgroundColor = "red";
    mensagem.textContent = "PARE";
    estado = "vermelho";
}

function amarelo() {
    apagarLuzes();
    luzes[1].style.backgroundColor = "yellow";
    mensagem.textContent = "ATENÇÃO";
    estado = "amarelo";
}

function verde() {
    apagarLuzes();
    luzes[2].style.backgroundColor = "green";
    mensagem.textContent = "SIGA";
    estado = "verde";
}

// Sequência: vermelho -> verde -> amarelo -> vermelho
function proximo() {
    if (estado === "vermelho") {
        verde();
    } else if (estado === "verde") {
        amarelo();
    } else {
        vermelho();
    }
}

// Desafio extra: apagar todas as luzes
function apagar() {
    apagarLuzes();
    mensagem.textContent = "DESLIGADO";
    estado = "apagado";
}

// O semáforo começa no vermelho
vermelho();
