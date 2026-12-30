//Edit these if you want {
var gravity = 0.15;
var player_speed = 4;
var player_color = color(0, 255, 255);
var lava_color = color(255, 0, 0);
var spike_color = color(120, 120, 120);
var trampoline_color = color(255, 0, 255);
//}
//To use {
//First, make a spin off of this. Second, copy the blank level. Then, paste it into the end of the levels where it says to. And then, edit it into the level that you want. Repeat steps 2+ until you have you satisfactory platformer!
//}
/**
 * DO NOT REMOVE:
 * This was made using Ejaf09's Platformer Template:
 * https://www.khanacademy.org/computer-programming/platformer-template/6666705152983040
 * */
var levels = [
    /**
     * KEY FOR LEVEL MAKING:
     * 
     * P : Player
     * b : Block
     * # : Lava
     * ^ : Spike
     * @ : Portal
     * _ : Trampoline
     * 
     * BLANK LEVEL:
     * [
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        ], <-- Copy that to make a blank level.
     */
     //Add levels here vvvvvvvvvvv
    [
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "   @                           ",
        "                              ",
        "                              ",
        "                              ",
        "   b                           ",
        "    #   b  #                   ",
        "           #b                   ",
        "               b               ",
        "                b             ",
        "                 bb           ",
        "                 b#b           ",
        "                              ",
        "                      _        ",
        "                           _   ",
        "                       b     P ",
        "              _______       b ",
        "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        ],
    [
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                   @          ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                              ",
        "                   _           ",
        "                              ",
        "                   bb         ",
        "                              ",
        "                         b     ",
        "                              ",
        "                        b      ",
        "                              ",
        "                   b           ",
        "                             ",
        "                b             b",
        "                              ",
        "               b               ",
        "                            ",
        "           b                   ",
        "       _                      ",
        " P b##########################",
        "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    ],
        
     //Add levels there ^^^^^^
        
    //Don't take away ever {
    [],
    //}    
];
//DON'T EDIT THIS {
noStroke();
var complete = false;
var keys = [];
var health = 100;
var deaths = 0;
var x = 0;
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};
var level = 1;
var l = level - 1;
var collide = function(o1, o2) {
    return ((o1.x + o1.width > o2.x) && (o1.x < o2.x + o2.width) && (o1.y + o1.height > o2.y) && (o1.y < o2.y + o2.height));
};

var player = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.width = config.width || 20;
    this.height = config.height || 20;
    this.xVel = 0;
    this.yVel = 0;
    this.yAcc = 0.2;
    this.speed = player_speed;
};
player.prototype.display = function() {
    fill(player_color);
    rect(this.x, this.y, this.width, this.height, 3);
};
player.prototype.moveX = function() {
    if (keys[LEFT]) {
        this.xVel = -this.speed;
    }
    else if (keys[RIGHT]) {
        this.xVel = this.speed;
    }
    else {
        this.xVel = 0;
    }
    this.x += this.xVel;
    this.x = constrain(this.x, 0, width-this.width);
};
player.prototype.moveY = function() {
    if (keys[UP] && abs(this.yVel) < 0.1 && abs(this.yAcc) < 0.1) {
        this.yVel = -4;
    }
    if (this.yVel < 7) {
        this.yAcc = gravity;
    }
    else {
        this.yAcc = 0;
    }
    this.y += this.yVel;
    this.yVel += this.yAcc;
    this.y = constrain(this.y, 0, height-this.height);
};
var players = [];
var block = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.width = config.width || 20;
    this.height = config.height || 20;
};
block.prototype.display = function() {
    fill(0);
    rect(this.x, this.y, this.width, this.height);
};
block.prototype.collideX = function(player) {
    if (collide(this, player)) {
        if (player.x > this.x) {
            player.x = this.x + this.width;
            player.xVel = 0;
        }
        else {
            player.x = this.x - player.width;
            player.xVel = 0;
        }
    }
};
block.prototype.collideY = function(player) {
    if (collide(this, player)) {
        if (player.y > this.y) {
            player.y = this.y + this.height;
            player.yVel *= -1;
        } else {
            player.y = this.y - player.height;
            player.yVel = 0;
            player.yAcc = 0;
        }
    }
};
var blocks = [];
var Lava = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.width = config.width || 20;
    this.height = config.height || 20;
};
var lava = [];
var spike = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.width = config.width || 20;
    this.height = config.height || 20;
};
var spikes = [];
var portal = function(config) {
    this.x = config.x;
    this.y = config.y;
    this.width = config.width || 20;
    this.height = config.height || 20;
};
var portals = [];
var tramp = function(config) {
    this.x = config.x;
    this.y = config.y+20*0.75;
    this.width = config.width || 20;
    this.height = config.height || 5;
};
tramp.prototype.collide = function(p) {
    if (collide(this, p)) { 
        p.yVel = -5*1.35;
    }
};
tramp.prototype.display = function() {
    fill(trampoline_color);
    rect(this.x, this.y, this.width, this.height);
};
var tramps = [];
var levelReset = function() {
    players[l] = [];
    blocks[l] = [];
    lava[l] = [];
    spikes[l] = [];
    portals[l] = [];
    tramps[l] = [];
    for (var c = 0; c < levels[l].length; c++) {
        for (var r = 0; r < levels[l][c].length; r++) {
            var y = c*20;
            var x = r*20;
            switch(levels[l][c][r]) {
                case "b":
                    blocks[l].push(new block({
                        x: x,
                        y: y,
                    }));
                break;
                case "P":
                    players[l].push(new player({
                        x: x,
                        y: y,
                    }));
                break;
                case "#":
                    lava[l].push(new Lava({
                        x: x,
                        y: y,
                    }));
                break;
                case "^":
                    spikes[l].push(new spike({
                        x: x,
                        y: y,
                    }));
                break;
                case "@":
                    portals[l].push(new portal({
                        x: x,
                        y: y,
                    }));
                break;
                case "_":
                    tramps[l].push(new tramp({
                        x: x,
                        y: y,
                    }));
                break;
            }
        }
    }
};
levelReset();
Lava.prototype.display = function() {
    fill(lava_color);
    rect(this.x, this.y, this.width, this.height);
};
Lava.prototype.collide = function(p) {
    if (collide(this, p)) {
        health-=2;
    }
};
spike.prototype.display = function() {
    fill(spike_color);
    triangle(this.x, this.y + this.height, this.x + this.width, this.y + this.height, this.x + this.width/2, this.y);
};
spike.prototype.collide = function(p) {
    if (collide(this, p)) {
        health-=5;
        p.yVel = -5*1.35;
    }
};
portal.prototype.display = function() {
    fill(112, 6, 6);
    rect(this.x, this.y, this.width, this.height);
    fill(247, 255, 0);
    ellipse(this.x + 16,this.y + 10,this.width - 15,this.height - 15);

};
portal.prototype.collide = function(p) {
    if (collide(this, p) && level < levels.length) {
        level++;
        l = level - 1;
        health = 100;
        complete = true;
        levelReset();
    }
    
};
var levelDrawer = function() {
    for (var i = 0; i < players[l].length; i++) {
        players[l][i].display();
    }
    for (var i = 0; i < blocks[l].length; i++) {
        blocks[l][i].display();
    }
    for (var i = 0; i < players[l].length; i++) {
        players[l][i].moveX();
    }
    for (var i = 0; i < blocks[l].length; i++) {
        for (var j = 0; j < players[l].length; j++) {
            blocks[l][i].collideX(players[l][j]);                   }
    }
            
    for (var i = 0; i < players[l].length; i++) {
        players[l][i].moveY();
    }
    
    for (var i = 0; i < blocks[l].length; i++) {
        for (var j = 0; j < players[l].length; j++) {
            blocks[l][i].collideY(players[l][j]);                   }
    }
    for (var i = 0; i < lava[l].length; i++) {
        for (var j = 0; j < players[l].length; j++) {                   lava[l][i].display();
            lava[l][i].collide(players[l][j]);
        }
    }
    for (var i = 0; i < spikes[l].length; i++) {
        for (var j = 0; j < players[l].length; j++) {                   spikes[l][i].display();
            spikes[l][i].collide(players[l][j]);
        }
    }
    for (var i = 0; i < portals[l].length; i++) {
        for (var j = 0; j < players[l].length; j++) {                   portals[l][i].display();
            portals[l][i].collide(players[l][j]);
        }
    }
    for (var i = 0; i < tramps[l].length; i++) {
        for (var j = 0; j < players[l].length; j++) {                   tramps[l][i].display();
            tramps[l][i].collide(players[l][j]);
        }
    }
};
draw = function() {
    background(255);
    levelDrawer();
    textFont(createFont("cursive"));
    fill(0);
    fill(255, 0, 0);
    stroke(0);
    rect(100, 100, health, 20);
    fill(0);
    noStroke();
    text("Health: "+round(health), 150, 110);
    text("Deaths: "+deaths, 150, 130);
    textAlign(CENTER, CENTER);
    if (health < 0) {
        levelReset();
        deaths++;
        health = 100;
    }
    if (level === levels.length && complete) {
        background(0);
        fill(255);
        textSize(30);
        text("CONGRATULATIONS!!!\nYOU WON".substring(0, x), 300, 300);
    }
    //Thumbnail {
    if (keys[192]) {
        background(255);
        fill(0);
        textSize(50);
        text("PLATFORMER\nTEMPLATE!", 300, 300);
    }
    
};
//}
