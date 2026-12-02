const luzes = document.getElementsByClassName("luz");
const mensagem = document.getElementById("mensagem");
const APAGADA = "#555";

let estado = "vermelho";

function apagarLuzes() {
    luzes[0].style.backgroundColor = APAGADA;
    luzes[1].style.backgroundColor = APAGADA;
    luzes[2].style.backgroundColor = APAGADA;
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

function proximo() {
    if (estado === "vermelho") {
        verde();
    } else if (estado === "verde") {
        amarelo();
    } else {
        vermelho();
    }
}

function apagar() {
    apagarLuzes();
    mensagem.textContent = "DESLIGADO";
    estado = "apagado";
}

vermelho();
