// Listas com as imagens e as legendas (mesma posição = mesma foto)
const imagens = ["img/montanha.svg", "img/praia.svg", "img/floresta.svg"];
const legendas = ["Montanha", "Praia", "Floresta"];

const LARGURA_INICIAL = 400;
const LARGURA_MINIMA = 200;
const LARGURA_MAXIMA = 600;

let indice = 0; // qual imagem está aparecendo

const foto = document.querySelector("#foto");
const legenda = document.querySelector("#legenda");
const indicador = document.querySelector("#indicador");

function mostrar() {
    foto.setAttribute("src", imagens[indice]);
    foto.setAttribute("alt", legendas[indice]);
    legenda.textContent = "Paisagem " + (indice + 1) + ": " + legendas[indice];
    indicador.textContent = "Imagem " + (indice + 1) + " de " + imagens.length; // desafio extra
}

function proxima() {
    indice = indice + 1;
    if (indice >= imagens.length) {
        indice = 0; // depois da última volta para a primeira
    }
    mostrar();
}

function anterior() {
    indice = indice - 1;
    if (indice < 0) {
        indice = imagens.length - 1; // antes da primeira vai para a última
    }
    mostrar();
}

function aumentar() {
    // getAttribute devolve texto, por isso o Number()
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
