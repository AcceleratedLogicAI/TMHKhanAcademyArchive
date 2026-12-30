/* jshint esnext: true */
/* jshint ignore:start */

let infoMessage = "Welcome to The Anti-Agency Agency! We challenge norms and redefine expectations.";
let joinMessage = "Join us by embracing your unique talents and disrupting the status quo!";
let whyMessage = "Because the world needs change-makers like you.";

let buttonWidth = 200;
let buttonHeight = 50;
let message = "";
let showAnimation = false;

function setup() {
  createCanvas(400, 400);
  textAlign(CENTER, CENTER);
  
  // Create buttons
  createButton("Info")
    .position((width - buttonWidth) / 2, 100)
    .size(buttonWidth, buttonHeight)
    .mousePressed(() => {
      showMessage(infoMessage);
    });
  
  createButton("How to Join")
    .position((width - buttonWidth) / 2, 160)
    .size(buttonWidth, buttonHeight)
    .mousePressed(() => {
      showMessage(joinMessage);
    });
  
  createButton("Why")
    .position((width - buttonWidth) / 2, 220)
    .size(buttonWidth, buttonHeight)
    .mousePressed(() => {
      showMessage(whyMessage);
    });
}

function draw() {
  background(200);

  // Draw title and instructions
  fill(0);
  textSize(24);
  text("The Anti-Agency Agency", width / 2, 30);
  textSize(16);
  text("Click a button to learn more!", width / 2, 70);

  // Display the message if available
  if (message !== "") {
    fill(255);
    rect(50, 300, 300, 100);
    fill(0);
    textSize(16);
    text(message, width / 2, 350, 300, 100);
  }

  // Draw animation if flag is set
  if (showAnimation) {
    drawAnimation();
  }
}

function showMessage(newMessage) {
  message = newMessage;
  showAnimation = true;
  setTimeout(() => {
    showAnimation = false;
  }, 2000); // Show animation for 2 seconds
}

function drawAnimation() {
  // Simple bouncing ball animation
  fill(0, 102, 153);
  ellipse(width / 2, 150 + 20 * sin(frameCount * 0.1), 50, 50);
}

/* jshint ignore:end */
