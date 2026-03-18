// tetris.js - Tetris Game Logic

const canvasTetris = document.getElementById('canvas-tetris');
const ctxTetris = canvasTetris.getContext('2d');
const cols = 12;
const rows = 20;
const blockSize = 20;

let board = Array.from({ length: rows }, () => Array(cols).fill(0));
let piece = null;
let scoreTetris = 0;
let tetrisInterval = null;

const shapes = [
    [[1, 1, 1, 1]], // I
    [[1, 1], [1, 1]], // O
    [[0, 1, 0], [1, 1, 1]], // T
    [[1, 1, 0], [0, 1, 1]], // S
    [[0, 1, 1], [1, 1, 0]], // Z
    [[1, 0, 0], [1, 1, 1]], // J
    [[0, 0, 1], [1, 1, 1]]  // L
];

const colors = ['#22d3ee', '#facc15', '#a855f7', '#4ade80', '#f87171', '#3b82f6', '#fb923c'];

function startTetris() {
    resetTetris();
    tetrisInterval = setInterval(gameLoopTetris, 500);
    window.addEventListener('keydown', handleTetrisKey);
}

function stopTetris() {
    clearInterval(tetrisInterval);
    window.removeEventListener('keydown', handleTetrisKey);
}

function resetTetris() {
    board = Array.from({ length: rows }, () => Array(cols).fill(0));
    spawnPiece();
    scoreTetris = 0;
    updateScore('tetris', scoreTetris);
}

function spawnPiece() {
    const r = Math.floor(Math.random() * shapes.length);
    piece = {
        shape: shapes[r],
        color: colors[r],
        x: Math.floor(cols / 2) - 1,
        y: 0
    };
    if (collision()) {
        alert('¡Juego Terminado! Líneas: ' + scoreTetris);
        resetTetris();
    }
}

function gameLoopTetris() {
    piece.y++;
    if (collision()) {
        piece.y--;
        merge();
        clearLines();
        spawnPiece();
    }
    drawTetris();
}

function collision() {
    for (let r = 0; r < piece.shape.length; r++) {
        for (let c = 0; c < piece.shape[r].length; c++) {
            if (piece.shape[r][c]) {
                const nx = piece.x + c;
                const ny = piece.y + r;
                if (nx < 0 || nx >= cols || ny >= rows || (ny >= 0 && board[ny][nx])) return true;
            }
        }
    }
    return false;
}

function merge() {
    piece.shape.forEach((row, r) => {
        row.forEach((value, c) => {
            if (value) {
                if (piece.y + r >= 0) board[piece.y + r][piece.x + c] = piece.color;
            }
        });
    });
}

function clearLines() {
    let cleared = 0;
    for (let r = rows - 1; r >= 0; r--) {
        if (board[r].every(cell => cell !== 0)) {
            board.splice(r, 1);
            board.unshift(Array(cols).fill(0));
            cleared++;
            r++; // Check same line again
        }
    }
    if (cleared > 0) {
        scoreTetris += cleared;
        updateScore('tetris', scoreTetris);
    }
}

function rotatePiece() {
    const rotated = piece.shape[0].map((_, i) => piece.shape.map(row => row[i]).reverse());
    const oldShape = piece.shape;
    piece.shape = rotated;
    if (collision()) piece.shape = oldShape;
}

function drawTetris() {
    // Canvas background
    ctxTetris.fillStyle = '#000';
    ctxTetris.fillRect(0, 0, canvasTetris.width, canvasTetris.height);

    // Board
    board.forEach((row, r) => {
        row.forEach((color, c) => {
            if (color) drawBlock(c, r, color);
        });
    });

    // Current piece
    if (piece) {
        piece.shape.forEach((row, r) => {
            row.forEach((value, c) => {
                if (value) drawBlock(piece.x + c, piece.y + r, piece.color);
            });
        });
    }
}

function drawBlock(x, y, color) {
    ctxTetris.fillStyle = color;
    ctxTetris.shadowBlur = 5;
    ctxTetris.shadowColor = color;
    ctxTetris.fillRect(x * blockSize, y * blockSize, blockSize - 1, blockSize - 1);
    ctxTetris.shadowBlur = 0;
}

function handleTetrisKey(e) {
    if (e.key === 'ArrowLeft') moveTetris('left');
    if (e.key === 'ArrowRight') moveTetris('right');
    if (e.key === 'ArrowDown') moveTetris('down');
    if (e.key === 'ArrowUp') moveTetris('rotate');
    drawTetris();
}

function moveTetris(dir) {
    if (!piece) return;
    if (dir === 'left') { piece.x--; if (collision()) piece.x++; }
    if (dir === 'right') { piece.x++; if (collision()) piece.x--; }
    if (dir === 'down') { piece.y++; if (collision()) piece.y--; }
    if (dir === 'rotate') { rotatePiece(); }
    drawTetris();
}
