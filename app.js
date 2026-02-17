let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg");



let turn = true;//playerX, playerO
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8]

]
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn === true) {
      box.innerText = "O";
      turn = false;
    }
    else {
      box.innerText = "X";
      turn = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const showwinner = (winner) => {
  msg.innerText = `Congrats, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  for (let box of boxes) {
    box.disabled = true;
  }

}
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;
    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {

        showwinner(pos1);

      }
    }
  }
}
const newGame = () => {
  for (let box of boxes) {
    box.innerText = "";
    box.disabled = false;
  }
  msgContainer.classList.add("hide");
  turn = true;

}
newBtn.addEventListener("click", newGame);
resetBtn.addEventListener("click", newGame);

