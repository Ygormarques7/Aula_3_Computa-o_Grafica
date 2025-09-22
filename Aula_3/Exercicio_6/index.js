window.onload = main;

let ctx;

function main() {
    const canvas = document.getElementById('meucanvas');
    ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error("nao foi possível abrir o contexto 2D");
        return;
    }

    const pixelSize = 20;
    const cols = canvas.width / pixelSize;
    const rows = canvas.height / pixelSize;

    fillCanvas(cols, rows, pixelSize);

    setInterval(() => {
        fillCanvas(cols, rows, pixelSize);
    }, 200);
}

function fillCanvas(cols, rows, pixelSize) {
    for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
            const x = col * pixelSize;
            const y = row * pixelSize;

            const color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;

            drawRect(color, x, y, pixelSize, pixelSize);
        }
    }
}

function drawRect(color, left, top, width, height) {
    ctx.fillStyle = color;
    ctx.fillRect(left, top, width, height);
}