window.onload = main;

let ctx;
let contadorDePixels = 0;
const totalDePixels = 10 * 10;

function main() {
    const canvas = document.getElementById('meucanvas');
    ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error("nao foi possível abrir o contexto 2D");
        return;
    }


    const desenharQuadro = () => {
        if (contadorDePixels >= totalDePixels) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            contadorDePixels = 0;
        }

        const linhas = 10;
        const colunas = 10;
        const larguraCelula = canvas.width / colunas;
        const alturaCelula = canvas.height / linhas;

        const linhaAleatoria = Math.floor(Math.random() * linhas);
        const colunaAleatoria = Math.floor(Math.random() * colunas);

        const x = colunaAleatoria * larguraCelula;
        const y = linhaAleatoria * alturaCelula;
        const cor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;

        desenharRetangulo(cor, x, y, larguraCelula, alturaCelula);

        contadorDePixels++;
        
        window.requestAnimationFrame(desenharQuadro);
    };

    desenharQuadro();
}

function desenharRetangulo(cor, left, top, width, height) {
    ctx.fillStyle = cor;
    ctx.fillRect(left, top, width, height);
}
