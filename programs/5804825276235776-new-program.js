noStroke();
rectMode(CENTER);

var keys = [];

keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};

var Player = function() {
    this.x = 300;
    this.y = 300;
    this.dir = 0;
};

Player.prototype.draw = function() {
    fill(255, 0, 0);
    ellipse(this.x, this.y, 30, 30);
};

Player.prototype.move = function() {
    if (keys[UP]) {
        this.x += Math.cos(this.dir) * 5;
        this.y += Math.sin(this.dir) * 5;
    }
    
    if (keys[RIGHT]) {
        this.dir += Math.PI / 36;
    }
    
    if (keys[LEFT]) {
        this.dir -= Math.PI / 36;
    }
};

Player.prototype.update = function() {
    this.draw();
    this.move();
};

var Player1 = new Player();

var draw = function() {
    background(255, 255, 255);
    Player1.update();
};
