const snakes = {
  99: 54,
  95: 72,
  70: 55,
  52: 42,
  47: 19,
  62: 18,
  87: 24,
  25: 2
};
const ladders = {
  4: 14,
  9: 31,
  20: 38,
  28: 84,
  40: 59,
  51: 67,
  63: 81,
  71: 91
};
let pos = [1, 1];
let turn = 0;
function buildBoard() {
  const board = document.getElementById("board");
  board.innerHTML = "";
  let order = [];
  for (let row = 0; row < 10; row++) {
    let line = [];
    for (let col = 1; col <= 10; col++) {
      line.push(row * 10 + col);
    }
    if (row % 2 !== 0) {
      line.reverse();
    }
    order.push(line);
  }
  order.reverse();
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const num = order[r][c];
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.id = "cell-" + num;
      let label = "";
      if (snakes[num]) {
        cell.classList.add("snake");
        label = "🐍 " + snakes[num];
      }
      if (ladders[num]) {
        cell.classList.add("ladder");
        label = "🪜 " + ladders[num];
      }
      cell.innerHTML = `
        <div class="number">${num}</div>
        <div class="label">${label}</div>
        <div class="token" id="p-${num}"></div>
      `;
      board.appendChild(cell);
    }
  }
  showTokens();
}
function showTokens() {
  const all = document.querySelectorAll(".token");
  all.forEach(function(el){
    el.textContent = "";
  });
  const tokens = ["🔴", "🔵"];
  for (let i = 0; i < 2; i++) {
    const el = document.getElementById("p-" + pos[i]);
    if (el) {
      el.textContent += tokens[i];
    }
  }
  document.getElementById("p1").textContent = pos[0];
  document.getElementById("p2").textContent = pos[1];
}
function rollDice() {
  const roll = Math.floor(Math.random() * 6) + 1;
  document.getElementById("dice").textContent = roll;
  const playerName = turn === 0 ? "Player 1" : "Player 2";
  let newPos = pos[turn] + roll;
  if (newPos > 100) {
    document.getElementById("msg").textContent =
      playerName + " needs exact number!";
    switchTurn();
    return;
  }
  if (snakes[newPos]) {
    document.getElementById("msg").textContent =
      "🐍 " + playerName + " bitten! " +
      newPos + " → " + snakes[newPos];
    newPos = snakes[newPos];
  }
  else if (ladders[newPos]) {

    document.getElementById("msg").textContent =
      "🪜 " + playerName + " climbed! " +
      newPos + " → " + ladders[newPos];

    newPos = ladders[newPos];
  }
  else {
    document.getElementById("msg").textContent =
      playerName + " moved to " + newPos;
  }
  pos[turn] = newPos;
  showTokens();
  if (newPos === 100) {
    document.getElementById("msg").textContent =
      "🎉 " + playerName + " WINS!";
    document.getElementById("turn").textContent =
      "Game Over";
    document.getElementById("rollBtn").disabled = true;
    return;
  }
  switchTurn();
}
function switchTurn() {
  turn = turn === 0 ? 1 : 0;
  document.getElementById("turn").textContent =
    (turn === 0 ? "Player 1" : "Player 2") + "'s Turn";
}
buildBoard();
function resetGame(){
  pos = [1,1];
  turn = 0;
  document.getElementById("dice").textContent = 0;
  document.getElementById("msg").textContent =
    "Game Reset!";
  document.getElementById("turn").textContent =
    "Player 1's Turn";
  document.getElementById("rollBtn").disabled = false;
  showTokens();
}