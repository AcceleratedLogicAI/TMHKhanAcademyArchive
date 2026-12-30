/**

An Old Project I Fixed Up (Somewhat).

Sub? https://www.khanacademy.org/cs/-/4706293902163968

**/

/** Basic Variables **/
var arenaWidth = 2000;
var arenaHeight = 2000;
var scene = 0; 

/** Movement **/
var keys = [];
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

/** Camera **/
var camSpeed = 0.05;
var Camera = function(speed) {
    this.x = 0;
    this.y = 0;
    this.speed = speed;
};
Camera.prototype.applyTo = function(scene) {
    pushMatrix();
    translate(width/2 - this.x, height/2 - this.y);
    scene();
    popMatrix();
};
Camera.prototype.shiftMouse = function() {
    return { x: mouseX + this.x, y: mouseY + this.y };
};
Camera.prototype.follow = function(x, y) {
    this.x = lerp(this.x, x, this.speed);
    this.y = lerp(this.y, y, this.speed);
};
var cam = new Camera(camSpeed);

/** Player  **/
var Player = function(spawnX, spawnY, speed) {
    this.spawnX = spawnX;
    this.spawnY = spawnY;
    this.x = spawnX;
    this.y = spawnY;
    this.speed = speed;
    this.targetX = null;
    this.targetY = null;
    this.facingX = 0;
    this.facingY = 0;
};
Player.prototype.draw = function() {
    noStroke();
pushMatrix();
translate(this.x,this.y);
rotate(atan2(mouseY-height/2, mouseX-width/2));
noStroke();
fill(199, 164, 8);
ellipse(0, 0, 50, 50);

ellipse( 20 , -36, 15, 15);
ellipse( 40 , 8, 15, 15);
popMatrix();
fill(0);
text(this.name, this.x - 30, this.y + 40);
};
Player.prototype.move = function() {
    // actual movement
    if (keys[65]) {
        this.x -= this.speed;
    }
    else if (keys[68]) {
        this.x += this.speed;
    }
    if (keys[87]) {
        this.y -= this.speed;
    }
    else if (keys[83]) {
        this.y += this.speed;
    }
    
    // stay in the arena
    this.x = constrain(this.x, -arenaWidth/2, arenaWidth/2);
    this.y = constrain(this.y, -arenaHeight/2, arenaHeight/2);
};
Player.prototype.display = function() {
    this.draw();
    this.move();
};
var player = new Player(0, 400, 5);

/** Objects **/
var Obj = function(x, y, w, h, type, color) {
    this.x = x;
    this.y = y;
    this.width = w;
    this.height = h;
    this.type = type;
    this.color = color;
};
Obj.prototype.draw = function() {
    noStroke();
    fill(184, 184, 184);
    rect(this.x, this.y, this.width, this.height);
};
var spawnPad = new Obj(-50, 350, 100, 100, "block");

/** Map **/
var mainMap = function() {
    fill(45, 176, 16);
    stroke(179, 179, 179);
    strokeWeight(2);
    
    /** Draw Ground **/
    rect(-arenaWidth/2, -arenaHeight/2, arenaWidth, arenaHeight);
    
    /** Draw Objects **/
    spawnPad.draw();
    
    /** Draw Player **/
    player.display();
    
    
};

/** Draw Loop **/
draw = function() {
    background(179, 179, 179);
    cam.follow(player.x, player.y);
    cam.applyTo(mainMap);
    text("X: "+player.x+" Y: "+player.y, 50, 50);
    fill(3, 3, 3, 100);
    rect(0, 0, 600, 100);
    rect(0, 500, 600, 100);
    rect(0, 100, 100, 400);
    rect(500, 100, 100, 400);
    
};
