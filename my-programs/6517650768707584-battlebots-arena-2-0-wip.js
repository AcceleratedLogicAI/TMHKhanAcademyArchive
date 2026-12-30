/**
    Please sub or else you will make me sad:
    https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
    Started 9/19/24
    Finished 9/?/24
**/

/**
**/
// Started 9/12/24
// General Vars
var scene = 0;
var txt = ["Arrow keys to move, the collisions are glitchy on purpose...", "There was a war...", "The Elders Came from the sky and destroyed all forms of \n physics", "Humanity was doomed from the start", "They hid underground", "But you must go up", "You must open the gate", "'Why?' You ask.", "Because I said so", "Open the gate young one"];
// Fade Stuffs
var fade = 0;
var fade1 = 1200;
frameRate(100);
/** Game Vars **/ 

// Key Stuffs
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];

// Character Stuff
var charSpeed = 1; 
var charX = 20;
var charY = 300;
var charW = 20;
var charH = 40;

// ColStuff
var hardY = 0;
var charCollide = false;

// Scene 2 Variables
var scene2CharY = 0;

// ADDED THESE VARIABLES (1001programmer1001)
var charYVel = 0;
var charYAcc = 0;
var gravity = 0.09;
var charJumped = false;
var charJumpValue = -1.84;





/** Important Functions **/


var Btn = function(x, y, w, h, goToScene, r, g, b, textR, textG, textB, textS, t, xOffset){
    
this.x = x;
this.y = y;
this.w = w;
this.h = h;
this.goToScene = goToScene;
this.r = r;
this.g = g;
this.b = b;
this.t = t;



Btn.prototype.click = function() {
    if (mouseIsPressed && mouseX >= this.x && mouseX <= this.x + this.w && mouseY <= this.y + this.h && mouseY >= this.y){
   scene = this.goToScene;
}
};

Btn.prototype.draw = function() {
    textMode(CENTER);
    noStroke();
    fill(r, g, b);
    rect(this.x, this.y, this.w, this.h);
    fill(textR, textG, textB);
    textSize(textS);
    text(t, x + xOffset, y + (h/2)+(textS/4));
};

};

var col = function(colX, colY, colW, colH){
this.colX = colX;
this.colY = colY;
this.colW = colW;
this.colH = colH;

col.prototype.draw = function() {
    fill(102, 102, 102);
    rect(this.colX, this.colY, this.colW, this.colH);
};
col.prototype.collide = function() {
    
    // TOP
    if (charY + charH >= this.colY &&  charY + charH <= this.colY + charH/4 &&  charX + charW >= colX && charX <= colX + this.colW){
        charY = this.colY - charH;
        charYVel = 0;
        if (charJumped) {charJumped = false;}
        charCollide = true;
    } else {
        charSpeed = 2;
        charCollide = false;
    }
    // Bottom
    if (charY >= this.colY + this.colH && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
        charY = this.colY + this.colH+charSpeed;
        
        
       
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= this.colX &&  charX + charW/2 <= this.colX + charSpeed &&  charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX - charW;

    } else {
        charSpeed = 2;
    }
    // Right
    if (charX >= this.colX + this.colW - charSpeed && charX <= this.colX + this.colW && charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX + this.colW+charSpeed;
       
    } else {
        charSpeed = 2;
    }
};

};



/** Calling Functions **/
// Play Button var in the first Screen
var playButton = new Btn(width/2 - 100, height/2, 200, 50, 1, 73, 109, 231, 0, 0, 0, 50, "Play", 55);  


draw = function() {
    background(184, 184, 184);
    // M
    
    // Play button
    playButton.click();
    playButton.draw();
    // Scene 1: Game
    if (scene === 1){
        // Background
        background(128, 128, 128);
        strokeWeight(1);
        stroke(0, 0, 0);
        line(155, 250, 40, 20);
        line(230, 250, 450, 300);
        line(260, 300, 250, 370);
        noStroke();
        // Let's begin!
        keyPressed = function() {keys[keyCode] = true;};
    keyReleased = function(){keys[keyCode] = false;};

    // Movement Ifs
    
    if (keys[UP] === true) {
        upPressed = true;
    } else {
        upPressed = false;
    }
    
    if (keys[DOWN] === true) {
         downPressed = true;
    } else {
        downPressed = false;
    }
    
    if (keys[LEFT] === true) {
        leftPressed = true;
    } else {
        leftPressed = false;
    }
    
    if (keys[RIGHT] === true) {
        rightPressed = true;
    } else {
        rightPressed = false;
    }
    
    // Movement
    if (upPressed === true){
        if (!charJumped) {
            charYAcc = charJumpValue;
            charJumped = true;
        }
    }
    charYVel += charYAcc;
    charYVel += gravity;
    if (charYVel >= 5.5){
        charYVel = 5.5;
    }
    if (charYVel <= -5.5){
        charYVel = -5.5;
    }

    charYVel += charYAcc;
    charYAcc *= 0;
   
    charY += charYVel;

    if (rightPressed === true){
        charX += charSpeed;
    }
    if (leftPressed === true){
        charX -= charSpeed;
    }
    
        // Character
        fill(0, 0, 0);
        rect(charX, charY, charW, charH);
        
        // Collsion Stuff
var colArray = [0, 590, 600, 10, 0, 0, 10, 600];
    // Going Up
    if (charY <= 100){
        hardY += 1.5;
    }
    // Dying
    if (charY >= 560){
        Program.restart();
    }
    // "Winning"
    if (hardY > 2600){
    scene = 2;
    }

    fill(171, 171, 171);
  
    textSize(20);
    for (var i1 = 0; i1 <= txt.length * 550; i1++){
    text(txt[i1], 50, 200 + hardY * 2 - i1 * 550);}
        // Collision loop
        for (var i = 0; i <= colArray.length; i += 4){
            var col3 = new col(colArray[0 + i], colArray[1 + i], colArray[2 + i], colArray[3 + i]);
        col3.draw();
        col3.collide();
        
        }
        
        // Put at the end
        fill(0, 0, 0, 255 - fade);
        rect(0, 0, width, height);
        fade += 2;
    }
    // Scene 2: "Win"
    if (scene === 2){}
};
