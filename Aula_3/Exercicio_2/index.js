window.onload = main;

let ctx;

function main() {
    const elementoCanvas = document.getElementById('meucanvas');
    ctx = elementoCanvas.getContext('2d');
    if (!ctx) {
        console.error("nao foi possível abrir o contexto 2D");
        return;
    }

    const centroX = elementoCanvas.width / 2;
    const centroY = elementoCanvas.height / 2;
    const raio = 100;
    const numeroDeLados = 4; // alterar para 16, 32, 64 

    ctx.beginPath();

    for (let i = 0; i < numeroDeLados; i++) {
        const angulo = (2 * Math.PI / numeroDeLados) * i;
        const x = centroX + raio * Math.cos(angulo);
        const y = centroY + raio * Math.sin(angulo);

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.closePath();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.stroke();
}