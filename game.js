let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let playAgain=document.querySelector(".no-win");

let turnO = true;
let count = 0;

const winPattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () =>{
    turnO =  true;
    enableBoxes();
    msgContainer.classList.add("hide");
    playAgain.classList.add("hide");
}


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
      box.classList.add("ocolor");
      box.classList.remove("xcolor");
      count++;

    } else {
      box.innerText = "X";
      turnO = true;
      box.classList.add("xcolor");
      box.classList.remove("ocolor");
      count++;
    }
    box.disabled = true;

    checkwinner();
  });
});

const disableBoxes = () =>{
  for(let box of boxes){
    box.disabled = true;
  }
}

const enableBoxes = () =>{
  for(let box of boxes){
    box.disabled =  false;
    box.innerText = "";
  }
}

const showWinner = (winner) =>{
    msg.innerText=`Badhaai ho , aap winner ho ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    count=0;
} 

const checkwinner = () => {
  for (let pattern of winPattern) {
      let pos1Val = boxes[pattern[0]].innerText;
      let pos2Val = boxes[pattern[1]].innerText;
      let pos3Val = boxes[pattern[2]].innerText;  

      if(pos1Val !== "" && pos2Val !== "" && pos3Val !== ""){
        if(pos1Val  === pos2Val && pos2Val === pos3Val){
            showWinner(pos1Val);
        }
      }
      if(count===9){ 
        replay();
        count=0;
      }
  }
};

const replay =()=>{
  playAgain.innerText=`No Winner Found Click on Reset Game`;
  playAgain.classList.remove("hide");
}
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
