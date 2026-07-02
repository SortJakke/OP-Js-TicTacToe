const board = document.querySelector(".board")
const status = document.getElementById("status")
const reset = document.getElementById("reset")

let currentPlayer = "x"
let xSelection = []
let oSelection = []
let gameOver = false

const winLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

for (let i = 0; i < 9; i++) {
  const cell = document.createElement("button")
  cell.classList.add("cell")
  let isOccupied = false

  cell.addEventListener("click", () => {
    if (!isOccupied && !gameOver) {
      cell.innerHTML = currentPlayer
      cell.classList.add(currentPlayer)
      switch (currentPlayer) {
        case "x":
          xSelection.push(i)
          currentPlayer = "o"
          break

        case "o":
          oSelection.push(i)
          currentPlayer = "x"
          break
        default:
          break
      }
      isOccupied = true
      status.innerHTML = `Player ${currentPlayer.toLocaleUpperCase()}`
      winChecker()
    }
  })

  board.appendChild(cell)
}

function winChecker() {
  for (const line of winLines) {
    if (line.every((element, index) => xSelection.includes(element))) {
      status.innerHTML = "Player X Wins"
      gameOver = true
      return
    }
    if (line.every((element, index) => oSelection.includes(element))) {
      status.innerHTML = "Player O Wins"
      gameOver = true
      return
    }
    if (xSelection.length == 5) {
      status.innerHTML = "Draw!"
    }
  }
}

reset.addEventListener("click", () => {
  location.reload()
})
