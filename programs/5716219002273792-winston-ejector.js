background(0, 0);
//var winston = getImage("avatars/mr-pink");
var winston = getImage("creatures/Winston");
scale(-1, 1);

image(winston, 0, 0, -400, 400);
winston = get();
resetMatrix();
noStroke();

background(255, 255, 255);
fill(255, 0, 0);
arc(200, 200, 170, 170, 180, 360);
rect(200 - 170 / 2, 200, 170, 150);
rect(90, 210, 50, 150, 10);
rect(150, 340, 45, 60, 10); 
rect(210, 340, 45, 60, 10);
fill(0, 139, 194);
rect(223, 193, 40, 30);
fill(0, 0, 0);
textSize(75);
text("WANTED", 55, 68);
var poster = get();
background(255, 255, 255);

var startY = 100;
var imgS = 80;
var count = 0;

var x = 0;
var y = startY;



var xSpeed = 2;
var ySpeedMult = 0.5;

var rot = 0;
var slopeY = startY + imgS - /* 15 because of stuff like whitespace */15;



draw = function() {
    background(214, 214, 214);
    image(poster, 174, 72, 75, 75);
    pushMatrix();
    translate(x, y);
    image(winston, 0, 0, imgS, imgS);    
    popMatrix();
    fill(153, 153, 153);
    quad(0, slopeY, 400, slopeY + 400 * ySpeedMult, 400, 400, 0, 400);
    
    rect(312, 200, 50, 29, 5);
    fill(0, 0, 0);
    textSize(15);
    text("EJECT", 315, 218);
    
    rot ++;
    x += xSpeed;
    y += xSpeed * ySpeedMult;
    if (x > 400 + imgS) {
        x = -imgS;
        y = startY - imgS * ySpeedMult;
        count ++;
        _clearLogs();
        if (random(0, 1) > 0.07) {
            println("Winston " + count + " was not the imposter");    
        }
        else {
            println("Winston " + count + " was an imposter!!!!!!!!!!");
        }
    }
    if (x > 60) {
        _clearLogs();
    }
};


