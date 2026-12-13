const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameMode = "";
let gameOver = false;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// Add click events
cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});

// Select Game Mode
function setMode(mode){
    gameMode = mode;
    restartGame();

    if(mode === "pvp"){
        statusText.textContent = "Player X's Turn";
    }else{
        statusText.textContent = "Your Turn";
    }
}

// Cell Click
function handleClick(){

    if(gameMode === ""){
        alert("Please select a game mode.");
        return;
    }

    const index = this.dataset.index;

    if(board[index] !== "" || gameOver) return;

    makeMove(index,currentPlayer);

    if(checkWinner(currentPlayer)){
        statusText.textContent = `🎉 ${currentPlayer} Wins!`;
        gameOver = true;
        return;
    }

    if(isDraw()){
        statusText.textContent = "🤝 Draw!";
        gameOver = true;
        return;
    }

    // Player vs Player
    if(gameMode === "pvp"){

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Player ${currentPlayer}'s Turn`;

    }
    // Player vs AI
    else{

        currentPlayer = "O";
        statusText.textContent = "🤖 AI Thinking...";

        setTimeout(aiMove,500);

    }

}

// Make Move
function makeMove(index,player){

    board[index] = player;
    cells[index].textContent = player;

    if(player==="X")
        cells[index].classList.add("x");
    else
        cells[index].classList.add("o");
}

// AI Move
function aiMove(){

    if(gameOver) return;

    let move = bestMove();

    makeMove(move,"O");

    if(checkWinner("O")){
        statusText.textContent = "🤖 AI Wins!";
        gameOver = true;
        return;
    }

    if(isDraw()){
        statusText.textContent = "🤝 Draw!";
        gameOver = true;
        return;
    }

    currentPlayer="X";
    statusText.textContent="Your Turn";
}

// Smart AI
function bestMove(){

    // Win
    for(let i=0;i<9;i++){

        if(board[i]===""){

            board[i]="O";

            if(checkWinner("O")){
                board[i]="";
                return i;
            }

            board[i]="";
        }
    }

    // Block
    for(let i=0;i<9;i++){

        if(board[i]===""){

            board[i]="X";

            if(checkWinner("X")){
                board[i]="";
                return i;
            }

            board[i]="";
        }
    }

    // Center
    if(board[4]==="") return 4;

    // Corners
    const corners=[0,2,6,8];

    for(let c of corners)
        if(board[c]==="") return c;

    // Any
    for(let i=0;i<9;i++)
        if(board[i]==="") return i;

}

// Winner
function checkWinner(player){

    return winPatterns.some(pattern=>{

        return pattern.every(index=>board[index]===player);

    });

}

// Draw
function isDraw(){

    return board.every(cell=>cell!=="");

}

function updateScore(){
    xScoreEl.textContent = xScore;
    oScoreEl.textContent = oScore;
    drawScoreEl.textContent = drawScore;
}
// Restart
function restartGame(){

    board=["","","","","","","","",""];

    gameOver=false;

    currentPlayer="X";

    cells.forEach(cell=>{

        cell.textContent="";
        cell.classList.remove("x");
        cell.classList.remove("o");

    });

    if(gameMode==="pvp")
        statusText.textContent="Player X's Turn";
    else if(gameMode==="ai")
        statusText.textContent="Your Turn";
    else
        statusText.textContent="Choose a Mode";

}
