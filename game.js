const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gravity = 0.45;
let score = 0;

let player = {
x:180,
y:500,
width:25,
height:25,
velocityY:0,
jumpPower:-13
};

let rocks = [
{x:180,y:520,type:"rock"},
{x:100,y:440,type:"ice"},
{x:260,y:360,type:"rock"},
{x:150,y:280,type:"ice"},
{x:230,y:200,type:"rock"},
{x:120,y:120,type:"rock"},
{x:200,y:60,type:"ice"}
];

let stars = [
{x:110,y:410,collected:false},
{x:260,y:330,collected:false},
{x:230,y:170,collected:false},
{x:200,y:30,collected:false}
];

let animals = [
{x:20,y:450,emoji:"🐐"},
{x:350,y:300,emoji:"🦊"},
{x:30,y:150,emoji:"🐻"}
];

// Draw player as red square
function drawPlayer(){
  ctx.fillStyle="red";
  ctx.fillRect(player.x,player.y,player.width,player.height);
}

// Draw platforms as climbing holds
function drawPlatforms(){
  rocks.forEach(rock=>{
    if(rock.type==="ice"){
      ctx.fillStyle="#aee7ff"; // icy hold
    } else {
      ctx.fillStyle="#8B4513"; // brown rock hold
    }

    // Draw an oval to resemble a climbing hold
    ctx.beginPath();
    ctx.ellipse(rock.x+45, rock.y+6, 40, 10, 0, 0, Math.PI*2);
    ctx.fill();
  });
}

// Draw stars
function drawStars(){
  ctx.fillStyle="gold";
  stars.forEach(star=>{
    if(!star.collected){
      ctx.beginPath();
      ctx.arc(star.x,star.y,6,0,Math.PI*2);
      ctx.fill();
    }
  });
}

// Draw animals cheering
function drawAnimals(){
  ctx.font="30px Arial";
  animals.forEach(a=>{
    ctx.fillText(a.emoji,a.x,a.y);
  });
}

// Gravity
function applyGravity(){
  player.velocityY += gravity;
  player.y += player.velocityY;
}

// Collision detection
function checkPlatforms(){
  rocks.forEach(rock=>{
    if(
      player.x < rock.x + 90 &&
      player.x + player.width > rock.x &&
      player.y + player.height >= rock.y &&
      player.y + player.height <= rock.y + 20 &&
      player.velocityY >= 0
    ){
      player.y = rock.y - player.height;
      player.velocityY = 0;

      // Ice holds are slippery
      if(rock.type==="ice"){
        player.x += (Math.random()-0.5)*10;
      }
    }
  });
}

// Collect stars
function collectStars(){
  stars.forEach(star=>{
    if(!star.collected &&
      player.x < star.x+10 &&
      player.x+player.width > star.x-10 &&
      player.y < star.y+10 &&
      player.y+player.height > star.y-10
    ){
      star.collected=true;
      score++;
    }
  });
}

// Draw score
function drawScore(){
  ctx.fillStyle="black";
  ctx.font="20px Arial";
  ctx.fillText("⭐ "+score,10,25);
}

// Main game loop
function drawGame(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  applyGravity();
  checkPlatforms();
  collectStars();

  drawPlatforms();
  drawStars();
  drawAnimals();
  drawPlayer();
  drawScore();

  requestAnimationFrame(drawGame);
}

// Controls
function moveLeft(){ player.x -= 25; }
function moveRight(){ player.x += 25; }
function jump(){ if(player.velocityY===0) player.velocityY = player.jumpPower; }

document.addEventListener("keydown",function(e){
  if(e.key==="ArrowLeft") moveLeft();
  if(e.key==="ArrowRight") moveRight();
  if(e.key==="ArrowUp") jump();
});

drawGame();