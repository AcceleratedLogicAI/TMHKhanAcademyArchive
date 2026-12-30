
// Started 9/12/24
// General Vars
var scene = 1;
/** Game Vars **/ 

// Key Stuffs
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];

// Character Stuff
var charSpeed = 1; 
var charX = 0;
var charY = 300;
var charW = 20;
var charH = 40;

// ColStuff
var hardY = 0;
var charCollide = false;

// Scene 2 Variables
var scene2CharY = 0;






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

var collide = function(obj1, obj2) {
    if (obj1.x < obj2.x + obj2.w && obj1.x + obj1.w > obj2.x &&           obj1.y < obj2.y + obj2.h && obj1.y + obj1.h > obj2.y) {
        return true; //collision is true
    }    
};



/** Calling Functions **/
// Play Button var in the first Screen
var playButton = new Btn(width/2 - 100, height/2, 200, 50, 1, 73, 109, 231, 0, 0, 0, 50, "Play", 55);  


draw = function() {
    if (scene === 0){
    background(184, 184, 184);

noStroke();

    // Play button
    playButton.click();
    playButton.draw();}
    
    // Scene 1: Game
    if (scene === 1){
        // Background
        background(128, 128, 128);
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

    if (rightPressed === true){
        charX += charSpeed;
    }
    if (leftPressed === true){
        charX -= charSpeed;
    }
    if (upPressed === true){
        charY -= charSpeed;
    }
    if (downPressed === true){
        charY += charSpeed;
    }
    
    
        // Character
        fill(0, 0, 0);
        rect(charX, charY, charW, charH);
        
        // Collsion Stuff
var colArray = [];

    fill(171, 171, 171);
  point(20, 20);
    
if (collide((charX, charY, charW, charH), (20, 20, 20, 20)) === true){
    println("dwa");
}
        
        
    }
    // Scene 2: "Win"
    if (scene === 2){}
};
