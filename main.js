// main.js - Main Controller for Game Switching

let currentGame = null;

function switchGame(gameId) {
    // Stop any running game first
    stopCurrentGame();

    // Hide dashboard
    document.getElementById('dashboard').classList.remove('active');

    // Show game view
    document.getElementById('game-view').classList.add('active');

    // Hide all game contents
    document.querySelectorAll('.game-content').forEach(el => el.classList.remove('active'));

    // Show specific game content
    document.getElementById(`container-${gameId}`).classList.add('active');

    // Update title
    const titles = {
        'snake': 'Culebrita 🐍',
        'tetris': 'Tetris 🧩',
        'sudoku': 'Sudoku 🔢'
    };
    document.getElementById('current-game-title').innerText = titles[gameId];

    currentGame = gameId;

    // Start the game logic
    if (gameId === 'snake') startSnake();
    if (gameId === 'tetris') startTetris();
    if (gameId === 'sudoku') startSudoku();
}

function goToDashboard() {
    // Stop any running game
    stopCurrentGame();

    // Switch views
    document.getElementById('game-view').classList.remove('active');
    document.getElementById('dashboard').classList.add('active');
    currentGame = null;
}

function stopCurrentGame() {
    if (currentGame === 'snake') stopSnake();
    if (currentGame === 'tetris') stopTetris();
    // Sudoku doesn't need explicit stop
}

// Global score update helper
function updateScore(game, score) {
    const scoreElement = document.getElementById(`score-${game}`);
    if (scoreElement) scoreElement.innerText = score;
}
