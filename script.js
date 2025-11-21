class GridLockPuzzle {
    constructor() {
        this.grid = [];
        this.size = 4;
        this.moveCount = 0;
        this.timerDuration = 5 * 60; // 5 phút
        this.remainingTime = this.timerDuration;
        this.timerInterval = null;
        this.gameActive = false;

        this.gridElement = document.getElementById('grid');
        this.moveElement = document.getElementById('moveCount');
        this.statusElement = document.getElementById('status');
        this.timerElement = document.getElementById('timer');
        this.victoryMessage = document.getElementById('victory');
        this.timeUpMessage = document.getElementById('timeUp');

        this.initializeGrid(true);
        this.createGrid();
        this.setupEventListeners();
        this.updateStats();
        this.updateTimerDisplay();
    }

    initializeGrid(randomize = true) {
        this.grid = [];
        for (let i = 0; i < this.size; i++) {
            this.grid[i] = [];
            for (let j = 0; j < this.size; j++) {
                this.grid[i][j] = randomize ? Math.random() > 0.5 : true;
            }
        }
    }

    createGrid() {
        this.gridElement.innerHTML = '';
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = i;
                cell.dataset.col = j;
                cell.addEventListener('click', () => this.handleCellClick(i, j));
                this.updateCell(cell, i, j);
                this.gridElement.appendChild(cell);
            }
        }
    }

    handleCellClick(row, col) {
        if (!this.gameActive) {
            return;
        }
        this.toggleRowAndColumn(row, col);
    }

    updateCell(cellElement, row, col) {
        if (this.grid[row][col]) {
            cellElement.classList.remove('vertical');
            cellElement.classList.add('horizontal');
        } else {
            cellElement.classList.remove('horizontal');
            cellElement.classList.add('vertical');
        }
    }

    toggleRowAndColumn(row, col) {
        for (let j = 0; j < this.size; j++) {
            this.grid[row][j] = !this.grid[row][j];
            const cell = document.querySelector(`[data-row="${row}"][data-col="${j}"]`);
            this.updateCell(cell, row, j);
        }

        for (let i = 0; i < this.size; i++) {
            if (i !== row) {
                this.grid[i][col] = !this.grid[i][col];
                const cell = document.querySelector(`[data-row="${i}"][data-col="${col}"]`);
                this.updateCell(cell, i, col);
            }
        }

        this.moveCount++;
        this.updateStats();
        this.checkVictory();
    }

    updateStats() {
        this.moveElement.textContent = this.moveCount;
    }

    updateStatus(text, color = '#667eea') {
        this.statusElement.textContent = text;
        this.statusElement.style.color = color;
    }

    checkVictory() {
        const allHorizontal = this.grid.every(row =>
            row.every(cell => cell === true)
        );

        if (allHorizontal) {
            this.showVictory();
        }
    }

    showVictory() {
        this.gameActive = false;
        this.stopTimer();
        this.victoryMessage.classList.remove('hidden');
        this.hideTimeUp();
        document.getElementById('finalMoves').textContent = this.moveCount;
        this.updateStatus('Đã hoàn thành!', '#4CAF50');
    }

    hideVictory() {
        this.victoryMessage.classList.add('hidden');
    }

    showTimeUp() {
        this.timeUpMessage.classList.remove('hidden');
        this.updateStatus('Hết giờ', '#ff5e62');
    }

    hideTimeUp() {
        this.timeUpMessage.classList.add('hidden');
    }

    handleTimeUp() {
        this.gameActive = false;
        this.stopTimer();
        this.showTimeUp();
    }

    resetGame(randomizeGrid = true) {
        this.stopTimer();
        this.gameActive = false;
        this.moveCount = 0;
        this.remainingTime = this.timerDuration;
        this.initializeGrid(randomizeGrid);
        this.createGrid();
        this.updateStats();
        this.updateTimerDisplay();
        this.hideVictory();
        this.hideTimeUp();
        this.updateStatus('Chưa bắt đầu');
    }

    startGame() {
        if (this.gameActive) {
            return;
        }
        this.hideVictory();
        this.hideTimeUp();
        this.moveCount = 0;
        this.updateStats();
        this.remainingTime = this.timerDuration;
        this.updateTimerDisplay();
        this.gameActive = true;
        this.updateStatus('Đang chơi');
        this.startTimer();
    }

    startTimer() {
        this.stopTimer();
        this.timerInterval = setInterval(() => {
            this.remainingTime--;
            if (this.remainingTime <= 0) {
                this.remainingTime = 0;
                this.updateTimerDisplay();
                this.handleTimeUp();
                return;
            }
            this.updateTimerDisplay();
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    updateTimerDisplay() {
        const minutes = String(Math.floor(this.remainingTime / 60)).padStart(2, '0');
        const seconds = String(this.remainingTime % 60).padStart(2, '0');
        this.timerElement.textContent = `${minutes}:${seconds}`;
    }

    handlePlayAgain() {
        this.resetGame(true);
        this.startGame();
    }

    handleExit() {
        this.stopTimer();
        this.gameActive = false;
        this.hideVictory();
        this.hideTimeUp();
        this.updateStatus('Đã thoát', '#ff5e62');
    }

    setupEventListeners() {
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetGame(false));
        document.getElementById('randomBtn').addEventListener('click', () => this.resetGame(true));
        document.getElementById('playAgainBtn').addEventListener('click', () => this.handlePlayAgain());
        document.getElementById('exitBtn').addEventListener('click', () => this.handleExit());
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new GridLockPuzzle();
});