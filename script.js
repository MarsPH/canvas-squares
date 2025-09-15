const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
/*
// Draw rectangle
ctx.fillStyle = "yellow";
ctx.fillRect(50, 50, 150, 100);

// Draw circle
ctx.beginPath();
ctx.arc(300, 200, 50, 0, Math.PI * 2);
ctx.fillStyle = "blue";
ctx.fill();

// Draw line
ctx.beginPath();
ctx.moveTo(50, 300);
ctx.lineTo(400, 350);
ctx.strokeStyle = "green";
ctx.lineWidth = 4;
ctx.stroke();

//Draw Cricle
ctx.beginPath();
ctx.arc(100,100,100, 0, Math.PI);
ctx.fillStyle = "red";
ctx.stroke();
*/
/* 
for (let i = 0; i < 10; i++) {
  for (let j = 0; j < 10; j++) {
    ctx.fillStyle = `rgb(
        ${Math.floor(255 - 25.5 * i)}
        ${Math.floor(255 - 25.5 * j)}
        0)`;
    ctx.fillRect(j * 50, i * 50, 50, 50);
  } 
}
  */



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
  if(j <= 0 && i != 0){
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





