// snake.js - Snake Game Logic

const canvasSnake = document.getElementById('canvas-snake');
const ctxSnake = canvasSnake.getContext('2d');
const gridSize = 20;
const tileCount = canvasSnake.width / gridSize;

let snake = [{ x: 5, y: 5 }];
let food = { x: 4, y: 15 };
let dx = 0;
let dy = 0;
let scoreSnake = 0;
let gameTimeout = null;
let currentDelay = 10000;

function startSnake() {
    resetSnake();
    gameLoopSnake(); // Start recursive loop
    window.addEventListener('keydown', handleSnakeKey);
}

function stopSnake() {
    clearTimeout(gameTimeout);
    window.removeEventListener('keydown', handleSnakeKey);
}

function resetSnake() {
    snake = [{ x: 10, y: 10 }];
    food = getRandomFood();
    dx = 0;
    dy = 0;
    scoreSnake = 0;
    currentDelay = 100;
    updateScore('snake', scoreSnake);
}

function getRandomFood() {
    return {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
}

function gameLoopSnake() {
    if (dx !== 0 || dy !== 0) {
        moveSnake();
        if (checkGameOver()) {
            alert('¡Juego Terminado! Puntuación: ' + scoreSnake);
            resetSnake();
            drawSnake();
            // We don't stop the loop here, resetSnake sets dx=dy=0 so it waits for input
        }

        if (snake[0].x === food.x && snake[0].y === food.y) {
            scoreSnake += 10;
            updateScore('snake', scoreSnake);
            food = getRandomFood();

            // Aumentar velocidad: Reducir el retraso (delay)
            // Cada vez que come (10 puntos), reducimos el delay en 5ms, mínimo 30ms
            currentDelay = Math.max(30, 100 - (scoreSnake / 2));
        } else {
            snake.pop();
        }
    }

    drawSnake();
    gameTimeout = setTimeout(gameLoopSnake, currentDelay);
}

function moveSnake() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);
}

function checkGameOver() {
    const head = snake[0];

    // Wall collision
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) return true;

    // Body collision (only if moving)
    if (dx !== 0 || dy !== 0) {
        for (let i = 1; i < snake.length; i++) {
            if (snake[i].x === head.x && snake[i].y === head.y) return true;
        }
    }

    return false;
}

function drawSnake() {
    // Clear canvas
    ctxSnake.fillStyle = '#000';
    ctxSnake.fillRect(0, 0, canvasSnake.width, canvasSnake.height);

    // Draw grid lines
    ctxSnake.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    for (let i = 0; i < canvasSnake.width; i += gridSize) {
        ctxSnake.beginPath(); ctxSnake.moveTo(i, 0); ctxSnake.lineTo(i, canvasSnake.height); ctxSnake.stroke();
        ctxSnake.beginPath(); ctxSnake.moveTo(0, i); ctxSnake.lineTo(canvasSnake.width, i); ctxSnake.stroke();
    }

    // Draw snake
    ctxSnake.fillStyle = '#22ee22ff'; // Custom user color
    ctxSnake.shadowBlur = 10;
    ctxSnake.shadowColor = '#ee22b8ff'; // Custom user shadow
    snake.forEach(part => {
        ctxSnake.fillRect(part.x * gridSize, part.y * gridSize, gridSize - 2, gridSize - 2);
    });

    // Draw food
    ctxSnake.fillStyle = '#f472b6';
    ctxSnake.shadowColor = '#f472b6';
    ctxSnake.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);

    ctxSnake.shadowBlur = 0;
}

function handleSnakeKey(e) {
    if (e.key === 'ArrowUp') changeDirection('up');
    if (e.key === 'ArrowDown') changeDirection('down');
    if (e.key === 'ArrowLeft') changeDirection('left');
    if (e.key === 'ArrowRight') changeDirection('right');
}

function changeDirection(dir) {
    if (dir === 'up' && dy === 0) { dx = 0; dy = -1; }
    if (dir === 'down' && dy === 0) { dx = 0; dy = 1; }
    if (dir === 'left' && dx === 0) { dx = -1; dy = 0; }
    if (dir === 'right' && dx === 0) { dx = 1; dy = 0; }
}
