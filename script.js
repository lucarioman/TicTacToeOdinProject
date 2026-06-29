let game = new Game();

const start = document.querySelector("#start");
start.addEventListener("click", () => {
    game.restart();
});

const setNames = document.querySelector("#setNames");
setNames.addEventListener("submit", function(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    game.setNames(data.get("playerX"), data.get("playerO"));
});

function Game() {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.currentPlayer = "X"
    this.playerX = "X";
    this.playerO = "O";

    this.setNames = function(xName, oName) {
        this.playerX = xName;
        this.playerO = oName;
        this.updateGameScore();
    }

    this.board = [["-", "-", "-"], 
                  ["-", "-", "-"], 
                  ["-", "-", "-"]];

    this.playerXScore = 0;
    this.playerOScore = 0;
    this.drawCounts = 0;

    this.over = false;

    this.restart = function() {
        this.over = false;
        this.board = [["-", "-", "-"], 
                  ["-", "-", "-"], 
                  ["-", "-", "-"]];
        this.buildBoard();
    }

    this.updateGameScore = function() {
        let xWins = document.querySelector("#xWins");
        let oWins = document.querySelector("#oWins");
        let draws = document.querySelector("#draws");
        xWins.textContent = "Player " + this.playerX + " Wins: " + this.playerXScore;
        oWins.textContent = "Player " + this.playerO + " Wins: " + this.playerOScore;
        draws.textContent = "Draws: " + this.drawCounts;
    }

    this.checkWin = function(player) {
        //Check Rows
        for (let index = 0; index < this.board.length; index++) {
            if (this.board[index].every(cell => cell == player)) {
                return true;
            }
        }
        //Check Columns
        for (let col = 0; col < this.board[0].length; col++) {
            if (this.board.every(row => row[col] == player)) {
                return true;
            }
        }
        //Check Diagonals
        if (this.board.every((row, index) => row[index] == player)) {
            return true;
        }
        if (this.board.every((row, index) => row[row.length - 1 - index] == player)) {
            return true;
        }
        return false;
    }

    this.checkDraw = function() {
        for (let col = 0; col < this.board[0].length; col++) {
            for (let row = 0; row < this.board.length; row++) {
                if (this.board[row][col] == "-") {
                    return false;
                }
            }
        }
        return true;
    }

    this.makeMove = function(row, col) {
        if (this.over) {
            alert('The Game is over, please restart!');
            return true;
        }
        if (this.board[row][col] == "-") {
            this.board[row][col] = this.currentPlayer;
            if (this.checkWin(this.currentPlayer)) {
                alert(`Player ${this.currentPlayer == "X" ? this.playerX : this.playerO} wins!`);
                this.buildBoard();
                this.over = true;
                if (this.currentPlayer == "X") {
                    this.playerXScore += 1;
                }
                else {
                    this.playerOScore += 1;
                }
                this.updateGameScore();
                return true;
            }
            if (this.checkDraw()) {
                alert(`All Tiles Have been Used Up: Draw!`);
                this.buildBoard();
                this.over = true;
                this.drawCounts += 1;
                this.updateGameScore();
                return true;
            }
            this.currentPlayer = this.currentPlayer == "X" ? "O" : "X";
        }
        else {
            alert("Cell already occupied! Please choose another cell.");
        }
        this.buildBoard();
        return false;
    }

    this.buildBoard = function() {
        const boardView  = document.querySelector(".board");
        const content = document.createElement("div");
        content.className = "board";
        for (let col = 0; col < this.board[0].length; col++) {
            const ul = document.createElement("ul");
            for (let row = 0; row < this.board.length; row++) {
                const li = document.createElement("li")
                li.textContent = this.board[row][col];
                li.addEventListener("click", () => {
                    this.makeMove(row, col);
                })
                ul.appendChild(li);
            }
            content.appendChild(ul);
        }
        boardView.parentNode.replaceChild(content, boardView);
    }
}