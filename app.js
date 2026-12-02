const boxes = document.querySelectorAll(".btn");
const statusText = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let turnO = true;
let gameActive = false;

function startGame() {
  boxes.forEach((box) => {
    box.textContent = "";
    box.disabled = false;
    box.classList.remove("o", "x", "win");
  });

  turnO = true;
  gameActive = true;
  statusText.textContent = "O's turn";
  startBtn.disabled = true;
}

function makeMove(box) {
  if (!gameActive || box.textContent !== "") {
    return;
  }

  const mark = turnO ? "O" : "X";
  box.textContent = mark;
  box.classList.add(mark.toLowerCase());
  box.disabled = true;

  const winningPattern = checkWinner();

  if (winningPattern) {
    winningPattern.forEach((index) => boxes[index].classList.add("win"));
    endGame(`${mark} wins!`);
    return;
  }

  const isDraw = Array.from(boxes).every((cell) => cell.textContent !== "");

  if (isDraw) {
    endGame("It's a draw!");
    return;
  }

  turnO = !turnO;
  statusText.textContent = turnO ? "O's turn" : "X's turn";
}

function checkWinner() {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    const mark = boxes[a].textContent;

    if (mark !== "" && mark === boxes[b].textContent && mark === boxes[c].textContent) {
      return pattern;
    }
  }

  return null;
}

function endGame(message) {
  gameActive = false;
  statusText.textContent = message;
  startBtn.textContent = "Play Again";
  startBtn.disabled = false;
  boxes.forEach((box) => {
    box.disabled = true;
  });
}

function restartGame() {
  boxes.forEach((box) => {
    box.textContent = "";
    box.disabled = true;
    box.classList.remove("o", "x", "win");
  });

  turnO = true;
  gameActive = false;
  statusText.textContent = "Press Start Game to begin.";
  startBtn.textContent = "Start Game";
  startBtn.disabled = false;
}

boxes.forEach((box) => {
  box.addEventListener("click", () => makeMove(box));
});

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);
