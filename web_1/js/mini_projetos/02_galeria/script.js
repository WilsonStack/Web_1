const imagens = ["img/bmw1.jpg", "img/bmw2.jpg", "img/bmw3.jpg"];
const legendas = ["BMW M4 preto", "BMW M4 na estrada", "BMW com luzes vermelhas"];

const LARGURA_INICIAL = 400;
const LARGURA_MINIMA = 200;
const LARGURA_MAXIMA = 600;

let indice = 0;

const foto = document.querySelector("#foto");
const legenda = document.querySelector("#legenda");
const indicador = document.querySelector("#indicador");

function mostrar() {
    foto.setAttribute("src", imagens[indice]);
    foto.setAttribute("alt", legendas[indice]);
    legenda.textContent = "Foto " + (indice + 1) + ": " + legendas[indice];
    indicador.textContent = "Imagem " + (indice + 1) + " de " + imagens.length;
}

function proxima() {
    indice = indice + 1;
    if (indice >= imagens.length) {
        indice = 0;
    }
    mostrar();
}

function anterior() {
    indice = indice - 1;
    if (indice < 0) {
        indice = imagens.length - 1;
    }
    mostrar();
}

function aumentar() {
    let largura = Number(foto.getAttribute("width"));
    if (largura + 50 <= LARGURA_MAXIMA) {
        foto.setAttribute("width", largura + 50);
    }
}

function diminuir() {
    let largura = Number(foto.getAttribute("width"));
    if (largura - 50 >= LARGURA_MINIMA) {
        foto.setAttribute("width", largura - 50);
    }
}

function restaurar() {
    indice = 0;
    foto.setAttribute("width", LARGURA_INICIAL);
    mostrar();
}
