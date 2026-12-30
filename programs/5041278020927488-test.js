// RECCOMENDED by LOCAL
{
var externals;

}
var im = createGraphics(400, 400, P3D);
//im.noStroke();
var Player = function(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
    var velY = 0;
    this.velY = velY;
};
var keys = [];
var ob = [];

var createObject = function(x, y, z, type, w, h, d) {
    ob.push(name);
    if(type === "ground") {
        im.pushMatrix();
        im.translate(x, y, z);
        im.fill(84, 76, 44);
        im.box(w, h, d);
        im.popMatrix();
    }
    if(type === 2) {
        im.pushMatrix();
        im.translate(x, y, z);
        im.fill(161, 153, 0);
        im.box(w, h, d);
        im.popMatrix();
    }
    if(type === 3) {
        im.pushMatrix();
        im.translate(x, y, z);
        im.fill(0, 145, 36);
        im.box(w, h, d);
        im.popMatrix();
    }
    
};
var accel = 0;
var player = new Player(0, 0, -50);
draw = function() {
    im.background(200, 200, 255);
    
    im.pushMatrix();
    
    im.rotateX(5.9);
    
    im.pushMatrix();
    im.fill(255, 0, 0);
    im.rectMode(CENTER);
    im.translate(0, -50, 100);
    im.ellipse(200, 250, 50, 50);
    im.popMatrix();
    
    im.pushMatrix();
    im.translate(player.x, player.y - 50, -player.z);
    createObject(200, 300, 0, "ground", 200, 50, 200);
    createObject(200, 275, 0, 3, 200, 1, 200);
    createObject(125, 250, -75, 2, 50, 50, 50);
    im.popMatrix();
    im.popMatrix();
    externals.context.drawImage(im.externals.canvas, 0, 0, 400, 400);
    if(keys[LEFT]) {
        player.x+=5;
    }
    if(keys[RIGHT]) {
        player.x-=5;
    }
    if(keys[UP]) {
        player.z-=5;
    }
    if(keys[DOWN]) {
        player.z+=5;
    }
    player.velY--;
    if(keys[32] && player.y <= 0) {
        player.velY= 15;
        keys[32] = false;
    }
    player.y+=player.velY;
    
    if(player.y <= 0) {
        player.velY = 0;
        player.y = 0;
    }
    
    if(player.x >= 75) {
        player.x = 75;
    }
    if(player.x <= -75) {
        player.x = -75;
    }
    if(player.z >= 0) {
        player.z = 0;
    }
    if(player.z <= -200) {
        player.z = -200;
    }
    
};

keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};
