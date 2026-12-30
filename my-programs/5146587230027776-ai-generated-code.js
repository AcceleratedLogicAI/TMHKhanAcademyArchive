// jshint esnext:true
const e = 1; // Delete the above comment and see what happens
let a = 1;
let player;
frameRate(10);
  
  player = {
    x: 100,
    y: 0,
    velocityX: 0,
    velocityY: 0,
    gravity: 0.5,
  };

draw = function() {

function keyPressed() {
  if (keyCode === LEFT) {
    player.velocityX = -5;
  } else if (keyCode === RIGHT) {
    player.velocityX = 5;
  }
}
  background(220);
  // Update player position
  player.x += player.velocityX;
  player.y += player.velocityY;
  player.velocityY += player.gravity;

  // Draw the player (you can use an ellipse or a sprite)
  ellipse(player.x, player.y, 30, 30);

  // ... (previous code)
  rect(200, 400, 200, 10); // Example platform

function checkCollisions() {
  if (player.y > 400) {
    player.y = 400; // Snap player to the top of the platform
    player.velocityY = 0; // Stop falling
  }

  // ... (previous code)
  if (keyCode === 32) {
    // Spacebar
    player.velocityY = -10; // Jump!
  }

}
println(player.y);
};