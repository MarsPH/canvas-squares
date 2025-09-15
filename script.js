const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

let i = 0;
let j = 0;
let lastSquare = null;

stack = [] //to store the locations of the square

function drawNext() {
  ctx.fillStyle = `rgb(
    ${Math.floor(255 - 25.5 * i)},
    ${Math.floor(255 - 25.5 * j)},
    0)`;
  
  ctx.fillRect(j * 50, i * 50, 50, 50);

  lastSquare = { x: j * 50, y: i * 50, w: 50, h: 50 };
  stack.push(lastSquare);

  j++;
  if (j >= 10) {
    j = 0;
    i++;
  }
}

document.addEventListener("keydown", (event) => {
if (event.key === " "){
  if (i < 10)
    drawNext();
}
else if (event.key === "Delete"){
  let squareToClean = stack.pop();
  if(i >= 0 & j >= 0){
  //ctx.clearRect(squareToClean.x, squareToClean. y, squareToClean.w, squareToClean.h); 

  let gradient = ctx.createLinearGradient(0, 200, 200, 0);
  gradient.addColorStop(0, "green");
  gradient.addColorStop(0.7, "yellow");
  gradient.addColorStop(1, "red");
  
  ctx.fillStyle = gradient
  ctx.fillRect(squareToClean.x, squareToClean. y, squareToClean.w, squareToClean.h);

  if(j > 0){
  j--;
  }
  //Bug fixed -> if (i != 0) was causing the squares to be deleted in a loop as i could get less than 0
  if(j <= 0 && i > 0){
    j = 9;
    i--;
  }
    lastSquare = null;
  }


  }
  else if (event.key === "c"){
    ctx.clearRect(0,0,canvas.width, canvas. height);
    j = 0;
    i = 0;
    
  }
}
)

  //ctx.clearRect(0,0,canvas.width, canvas. height);





