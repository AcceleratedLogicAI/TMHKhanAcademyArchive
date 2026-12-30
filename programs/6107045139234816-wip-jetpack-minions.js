/** Main Variables **/
var score = 0;
var scene = "game";

/** Player **/
var Player = function(x, y) {
this.x = x;
this.y = y;
};
Player.prototype.draw = function(dir) {
pushMatrix();
this.y = constrain(this.y, 0, height - 106);
translate(this.x - 60, this.y - 18);

if (dir === "down") {

} else if (dir === "left") {
    //Hair
stroke(0, 0, 0);
strokeWeight(2);
line(70, 20, 70, 25);
line(65, 20, 70, 25);
line(75, 20, 70, 25);

//Body
noStroke();
fill(255, 217, 0);
ellipse(70, 50, 40, 50);
rect(50, 50, 40, 50);
ellipse(70, 100, 40, 25);

//Google
fill(0, 0, 0);
rect(87.5, 40, 7, 20, 10);

//Google Strap
fill(0, 0, 0);
rect(50, 45, 40, 7.5);
fill(255, 255, 255);
rect(87, 45, 1, 7.5);

//Smile
pushMatrix();
noFill();
stroke(0, 0, 0);
strokeWeight(2);
arc(95, 63, 25, 10, 0, 180);
popMatrix();

//Block Edge Of Smile
noStroke();
fill(255, 255, 255);
rect(90, 61, 20, 20);

//Back Arm
pushMatrix();
rotate(40);
fill(255, 217, 0);
rect(90, 20, 10, 40, 10);
popMatrix();

//Suspenders
noStroke();
fill(0, 77, 255);
rect(50, 75, 40, 25);
arc(70, 96, 40, 40, 0, 180);

//Front Arm
pushMatrix();
rotate(-50);
fill(255, 217, 0);
rect(-20, 110, 10, 40, 10);
popMatrix();

//Hands
fill(0, 0, 0);
ellipse(101.5, 105, 10, 10);
ellipse(36, 105, 10, 10);

//Legs
pushMatrix();
translate(40, -15);
rotate(20);
fill(0, 77, 255);
rect(57.5, 108, 10, 15, 20);
fill(0, 0, 0);
ellipse(63, 120, 10, 10);
popMatrix();
pushMatrix();
translate(-24, 24);
rotate(-15);
fill(0, 77, 255);
rect(72.5, 108, 10, 15, 20);
fill(0, 0, 0);
ellipse(78, 120, 10, 10);
popMatrix();
} else if (dir === "right") {
    
}

popMatrix();
};
Player.prototype.jump = function() {
this.y -= 5;
};
Player.prototype.fall = function() {
this.y += 5;
};
Player.prototype.collision = function(Coin) {
    if ((Coin.x >= this.x && Coin.x <= (this.x + 10)) &&
        (Coin.y >= this.y && Coin.y <= (this.y + 105))) {
        Coin.y = -400;
        score = score + 1;
    }
};
var Player = new Player(50, 50);

/** Coins **/
var Coin = function(x, y) {
    this.x = x;
    this.y = y;
};
Coin.prototype.draw = function() {
    noStroke();
    fill(255, 200, 3);
    ellipse(this.x, this.y, 25, 25);
    fill(0, 0, 0);
    textFont("", 14);
    text("$", this.x - 3.1, this.y + 3.5);
};
var Coins = [];
for (var i = 0; i < 100; i++) {  
    Coins.push(new Coin(i * random(100, 300) + 300, random(20, 370)));
}

/** Spikes **/

draw = function() {
    
/** Background **/
background(255, 255, 255);
    
/** Draw Coins **/
for (var i = 0; i < Coins.length; i++) {
        Coins[i].draw();
        Player.collision(Coins[i]);
        Coins[i].x -= 1;
    }

/** Jump/Fall **/
    if (keyIsPressed && keyCode === 0) {
        Player.jump();
        
    } else {
        Player.fall();
    }

/** Initially Draw Player **/
Player.draw("left");
};
