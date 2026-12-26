const gameCanvas = document.querySelector("#game-canvas");
const canvasContext = gameCanvas.getContext("2d");

const snakeSegments = [[0, 0]];
const cellSize = 50;

function drawSnake() {
    canvasContext.clearRect(0, 0, 1200, 600);
    for (const segment of snakeSegments) {
        canvasContext.fillStyle = "blue";
        canvasContext.fillRect(segment[0], segment[1], cellSize, cellSize);
    }
}

function advanceSnake() {
    const headX = snakeSegments[snakeSegments.length - 1][0];
    const headY = snakeSegments[snakeSegments.length - 1][1];
    const nextX = headX + cellSize;
    const nextY = headY;

    snakeSegments.push([nextX, nextY]);
    snakeSegments.shift();
}

setInterval(() => {
    drawSnake();
    advanceSnake();
}, 500);