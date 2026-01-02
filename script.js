const boardSize = 15;
let board = Array.from({ length: boardSize }, () => Array(boardSize).fill(null));
let currentPlayer = 'X';
let gameOver = false;

function createBoard() {
    const boardElement = document.getElementById('board');
    boardElement.innerHTML = '';
    for (let row = 0; row < boardSize; row++) {
        const rowElement = document.createElement('div');
        rowElement.classList.add('row');
        for (let col = 0; col < boardSize; col++) {
            const cellElement = document.createElement('div');
            cellElement.classList.add('cell');
            cellElement.dataset.row = row;
            cellElement.dataset.col = col;
            cellElement.addEventListener('click', handleCellClick);
            rowElement.appendChild(cellElement);
        }
        boardElement.appendChild(rowElement);
    }
}

function handleCellClick(event) {
    if (gameOver) return;
    const row = event.target.dataset.row;
    const col = event.target.dataset.col;

    if (board[row][col] !== null) return;

    board[row][col] = currentPlayer;
    event.target.textContent = currentPlayer;

    if (checkWin(row, col)) {
        alert(`Player ${currentPlayer} wins!`);
        gameOver = true;
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    }
}

function checkWin(row, col) {
    return (
        checkDirection(row, col, 1, 0) || // Horizontal
        checkDirection(row, col, 0, 1) || // Vertical
        checkDirection(row, col, 1, 1) || // Diagonal \
        checkDirection(row, col, 1, -1)   // Diagonal /
    );
}

function checkDirection(row, col, deltaRow, deltaCol) {
    let count = 1;

    count += countInDirection(row, col, deltaRow, deltaCol);
    count += countInDirection(row, col, -deltaRow, -deltaCol);

    return count >= 5;
}

function countInDirection(row, col, deltaRow, deltaCol) {
    let count = 0;
    let r = parseInt(row) + deltaRow;
    let c = parseInt(col) + deltaCol;

    while (r >= 0 && r < boardSize && c >= 0 && c < boardSize && board[r][c] === currentPlayer) {
        count++;
        r += deltaRow;
        c += deltaCol;
    }

    return count;
}

function resetGame() {
    board = Array.from({ length: boardSize }, () => Array(boardSize).fill(null));
    currentPlayer = 'X';
    gameOver = false;
    createBoard();
}

document.addEventListener('DOMContentLoaded', () => {
    createBoard();
    document.getElementById('reset').addEventListener('click', resetGame);
});