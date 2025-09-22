window.onload = main;

let ctx;

let min = 10;
let max = 300;

function main() {
    const tela = document.getElementById('meucanvas');

    ctx = tela.getContext('2d');
    if (!ctx) {
        const mensagem = "nao foi possivel abrir o contexto 2D";
        console.error(mensagem);
        const divErro = document.createElement('div');
        divErro.textContent = mensagem;
        divErro.style.color = 'red';
        document.body.appendChild(divErro);
        return;
    }

    for (let i = 0; i < 4; i++) {
        let cor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
        let x = Math.floor(Math.random() * (tela.width - max) + min);
        let y = Math.floor(Math.random() * (tela.height - max) + min);
        let largura = Math.floor(Math.random() * (max - min) + min);
        let altura = Math.floor(Math.random() * (max - min) + min);

        criarRetangulo(cor, x, y, largura, altura);
    }
}

function criarRetangulo(cor, esquerda, topo, largura, altura) {
    console.log("desenhando retangulo", cor, "na posição", esquerda, ",", topo);
    ctx.fillStyle = cor;
    ctx.fillRect(esquerda, topo, largura, altura);
}