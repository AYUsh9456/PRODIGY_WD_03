let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        let index = cell.getAttribute("data-index");

        if(board[index] !== "" || !gameActive){
            return;
        }

        board[index] = currentPlayer;
        cell.innerText = currentPlayer;

        checkWinner();

        currentPlayer = currentPlayer === "X" ? "O" : "X";
    });
});

function checkWinner(){

    for(let pattern of winPatterns){
        let [a,b,c] = pattern;

        if(board[a] && board[a] === board[b] && board[a] === board[c]){
            statusText.innerText = `${board[a]} Wins 🎉`;
            gameActive = false;
            return;
        }
    }

    if(!board.includes("")){
        statusText.innerText = "Draw Match 🤝";
        gameActive = false;
    }
}

function restartGame(){
    board = ["","","","","","","","",""];
    gameActive = true;
    currentPlayer = "X";
    statusText.innerText = "";

    cells.forEach(cell => cell.innerText = "");
}