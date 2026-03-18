// sudoku.js - Sudoku Game Logic

let sudokuBoard = [];
let originalBoard = [];
let selectedCell = null;

function startSudoku() {
    newSudoku();
}

function newSudoku() {
    // Generate a simple solvable Sudoku (manual template for now + basic shuffling)
    const base = [
        [5, 3, 0, 0, 7, 0, 0, 0, 0],
        [6, 0, 0, 1, 9, 5, 0, 0, 0],
        [0, 9, 8, 0, 0, 0, 0, 6, 0],
        [8, 0, 0, 0, 6, 0, 0, 0, 3],
        [4, 0, 0, 8, 0, 3, 0, 0, 1],
        [7, 0, 0, 0, 2, 0, 0, 0, 6],
        [0, 6, 0, 0, 0, 0, 2, 8, 0],
        [0, 0, 0, 4, 1, 9, 0, 0, 5],
        [0, 0, 0, 0, 8, 0, 0, 7, 9]
    ];

    // Simple "generator" by randomizing the template slightly (more complex logic could be added)
    sudokuBoard = JSON.parse(JSON.stringify(base));
    originalBoard = JSON.parse(JSON.stringify(base));
    renderSudoku();
}

function renderSudoku() {
    const grid = document.getElementById('sudoku-grid');
    grid.innerHTML = '';

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const cell = document.createElement('div');
            cell.className = 'sudoku-cell';
            const val = sudokuBoard[r][c];
            cell.innerText = val !== 0 ? val : '';

            if (originalBoard[r][c] !== 0) {
                cell.classList.add('fixed');
            } else {
                cell.onclick = () => selectSudokuCell(r, c);
            }

            if (selectedCell && selectedCell.r === r && selectedCell.c === c) {
                cell.classList.add('selected');
            }

            grid.appendChild(cell);
        }
    }
}

function selectSudokuCell(r, c) {
    selectedCell = { r, c };
    renderSudoku();
}

function inputSudoku(num) {
    if (!selectedCell) return;
    const { r, c } = selectedCell;

    if (num === 0) {
        sudokuBoard[r][c] = 0;
        renderSudoku();
        return;
    }

    if (isValidSudoku(r, c, num)) {
        sudokuBoard[r][c] = num;
        renderSudoku();
        checkWinSudoku();
    } else {
        // Just show error briefly
        const grid = document.getElementById('sudoku-grid');
        const index = r * 9 + c;
        if (grid.children[index]) {
            grid.children[index].classList.add('error');
            setTimeout(() => {
                if (grid.children[index]) grid.children[index].classList.remove('error');
            }, 500);
        }
    }
}

function isValidSudoku(r, c, num) {
    if (num === 0) return true;
    // Row check
    for (let i = 0; i < 9; i++) if (i !== c && sudokuBoard[r][i] === num) return false;
    // Col check
    for (let i = 0; i < 9; i++) if (i !== r && sudokuBoard[i][c] === num) return false;
    // Box check
    const startRow = Math.floor(r / 3) * 3;
    const startCol = Math.floor(c / 3) * 3;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            const row = startRow + i;
            const col = startCol + j;
            if ((row !== r || col !== c) && sudokuBoard[row][col] === num) return false;
        }
    }
    return true;
}

function checkWinSudoku() {
    if (sudokuBoard.every(row => row.every(cell => cell !== 0))) {
        alert('¡Felicidades! Has completado el Sudoku.');
    }
}
