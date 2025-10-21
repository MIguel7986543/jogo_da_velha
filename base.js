const board = document.getElementById("board");
    const cells = document.querySelectorAll(".cell");
    const statusText = document.getElementById("status");
    const restartBtn = document.getElementById("restartBtn");
  
    let currentPlayer = "X";
    let gameActive = true;
    let gameState = Array(9).fill("");
  
    const winningCombinations = [
      [0, 1, 2], 
      [3, 4, 5], 
      [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
  
    function handleCellClick(e) {
      const cell = e.target;
      const index = parseInt(cell.getAttribute("data-index"));
      if (gameState[index] !== "" || !gameActive) return;
  
      gameState[index] = currentPlayer;
      cell.textContent = currentPlayer;
  
      if (checkWinner()) {
        statusText.textContent = `Jogador ${currentPlayer} venceu!`;
        gameActive = false;
        return;
      }
  
      if (gameState.every(cell => cell !== "")) {
        statusText.textContent = "Empate!";
        gameActive = false;
        return;
      }
  
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      statusText.textContent = `Vez do jogador: ${currentPlayer}`;
    }
  
    function checkWinner() {
      return winningCombinations.some(([a, b, c]) => {
        return gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c];
      });
    }
  
    function restartGame() {
      currentPlayer = "X";
      gameActive = true;
      gameState = Array(9).fill("");
      cells.forEach(cell => cell.textContent = "");
      statusText.textContent = `Vez do jogador: ${currentPlayer}`;
    }
 
    cells.forEach(cell => {
      cell.addEventListener("click", handleCellClick);
    });
    restartBtn.addEventListener("click", restartGame);
    statusText.textContent = `Vez do jogador: ${currentPlayer}`;
