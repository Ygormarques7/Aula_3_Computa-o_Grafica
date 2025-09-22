window.onload = main;

let ctx;

function main() {
    const canvas = document.getElementById('meucanvas');
    ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error("nao foi possível abrir o contexto 2D");
        return;
    }

    const linhas = 10;
    const colunas = 10;
    const larguraCelula = canvas.width / colunas;
    const alturaCelula = canvas.height / linhas;

    for (let i = 0; i < 50; i++) {
        const linhaAleatoria = Math.floor(Math.random() * linhas);
        const colunaAleatoria = Math.floor(Math.random() * colunas);

        const x = colunaAleatoria * larguraCelula;
        const y = linhaAleatoria * alturaCelula;

        const cor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;

        desenharRetangulo(cor, x, y, larguraCelula, alturaCelula);
    }
}

function desenharRetangulo(cor, x, y, largura, altura) {
    ctx.fillStyle = cor;
    ctx.fillRect(x, y, largura, altura);
}