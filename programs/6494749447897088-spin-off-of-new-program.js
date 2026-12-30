/**
 * ɛʀɮɨʊʍ ǟաɛֆօʍɛռɛֆֆ
 * for the for loop in the car scene
https://www.khanacademy.org/profile/kaid_270324217177970614332206/**/
// Variables and Setup
frameRate(100);
var timer = 0;
var cX = 10;
var cY = 300;
var laserX = 0;
var scopeY = 0;
var ciX = 0;
var buX = 0;
var elliX = 0;
var elliM = 20;
var tf = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
// The T
fill(51, 51, 51);
strokeWeight(5);
stroke(124, 148, 148);
quad(125 + 30, 119, 81 + 30, 119, 81 + 30, 218, 124 + 30, 268);
// The F
quad(235, 136, 302, 136, 280, 171, 235, 171);
quad(125 + 70, 119, 81 + 160, 119, 81 + 160, 218, 124 + 70, 268);
// The Big Header
quad(303, 117, 329, 75, 29, 75, 71, 117);
filter(BLUR, 2);
popMatrix();
};
var bumblebee = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
// Seats
fill(0, 0, 0);
rect(150, 257, 24, 10, 20);
rect(150, 233, 10, 28, 10);
rect(240, 257, 24, 10, 20);
rect(240, 233, 10, 28, 10);
// The Front
fill(209, 209, 4);
noStroke();
quad(426, 299, 426, 271, 317, 255, 317, 299);
// The Windshield
quad(320, 290, 289, 284, 289, 228, 314, 226);
// The Seats
rect(114, 263, 180, 20);
// The Wheels
fill(181, 181, 181);
rect(117, 282, 200, 20);
fill(0, 0, 0);
ellipse(299, 302, 30, 30);
ellipse(162, 302, 30, 30);
// The Wheel Things
fill(209, 209, 4);
rect(117, 277, 29, 25);
rect(180, 277, 100, 25);
popMatrix();
};
var hash = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
stroke(0, 0, 0);
line(10, 0, 10, 23);
line(20, 0, 19, 28);
line(1, 15, 25, 15);
line(5, 8, 30, 5);
popMatrix();
noStroke();
};
draw = function() {
// Timer ticks
timer++;
var scene1 = function(){
// Background
background(140, 232, 255);
// Ground
fill(125, 125, 125);
noStroke();
rect(0, height/2, width, height/2);
// Smoke
fill(156, 156, 156, cY);
strokeWeight(2);
ellipse(width/2, height/2, cX, cX);

fill(156, 156, 156, cY/4);
ellipse(width/2-30, height/2+20, cX/2, cX/2);
ellipse(width/2-30, height/2-10, cX/3, cX/3);
ellipse(width/2+30, height/2-20, cX/2, cX/2);
ellipse(width/2+30, height/2+10, cX/3, cX/3);
cX++;
cY = cY - 0.6;
// The Chest
noStroke();
fill(255, 255, 0);
rect(61, 132, 120, 157);
// Legs
rect(61, 288, 40, 90);
rect(140.5, 288, 40, 90);
// Things on legs
stroke(0, 0, 0);
arc(81, 379, 40, 28, -180, 0);
arc(161, 379, 40, 28, -180, 0);
// The Grill
stroke(0, 0, 0);
fill(166, 166, 166);
beginShape();
// The Right Side Top
vertex(175, 150);
// The Right Side Bottom 
vertex(175, 170);
// The Right Middle Bottom
vertex(165, 180);
// The Left Middle Bottom
vertex(80, 180);
// The Left Side Bottom
vertex(70, 170);
// The Left Side Top
vertex(70, 150);
// The Left Middle Top
vertex(80, 140);
vertex(165, 140);
endShape(CLOSE);
line(170, 150, 80, 150);
line(170, 160, 80, 160);
line(170, 170, 80, 170);
// The Head
// The Antennae
pushMatrix();
fill(255, 255, 0);
stroke(0, 0, 0);
rotate(20);
translate(105, 20);
rect(0, 0, 20, 20);
rotate(-35);
translate(37, 16);
rect(0, 0, 20, 20);
popMatrix();
// The Head
pushMatrix();
noStroke();
fill(255, 255, 0);
ellipse(121, 93, 68, -115);
popMatrix();
// The Eyes
pushMatrix();
fill(0, 0, 0);
rotate(20);
ellipse(163, 39, 20, 30);
rotate(-40);
ellipse(65, 123, 20, 30);
popMatrix();
// Hands
fill(255, 255, 0);
noStroke();
quad(61, 133, 61, 171, -18, 213, 11, 173);
noStroke();
quad(181, 133, 181, 171, 259, 190, 257, 178);
// The Hashes
hash(72, 346, 0.45);
hash(128, 109, 0.7);
hash(210, 162, 0.6);
hash(91, 268, 0.3);
// Scratch
fill(0, 0, 0);
beginShape();
vertex(78, 163);
vertex(85, 167);
vertex(121, 164);
vertex(101, 164);
vertex(154, 169);
vertex(148, 164);
vertex(86, 154);
endShape();
// Holes
stroke(0, 0, 0);
strokeWeight(4);
point(172, 215);
point(84, 145);
point(57, 168);
// Jagged
fill(140, 232, 255);
noStroke( );
triangle(57, 223, 65, 211, 50, 197);
triangle(181, 268, 169, 264, 181, 257);
};
var scene2 = function(){
    // Background
    background(140, 232, 255);
    // Ground
    fill(125, 125, 125);
    noStroke();
    rect(0, height/2, width, height/2);
    
    // Smoke
    fill(156, 156, 156, cY);
    strokeWeight(2);
    ellipse(width/2, height/2, cX, cX);
    cX++;
    cY = cY - 0.6;
    
    // The Chest
    noStroke();
    fill(255, 255, 0);
    rect(61, 132, 120, 157);
    // Legs
    rect(61, 288, 40, 90);
    rect(140.5, 288, 40, 90);
    // Things on legs
    stroke(0, 0, 0);
    arc(81, 379, 40, 28, -180, 0);
    arc(161, 379, 40, 28, -180, 0);
    
    // The Grill
    stroke(0, 0, 0);
    fill(166, 166, 166);
    beginShape();
    
    // The Right Side Top
    vertex(175, 150);
    
    // The Right Side Bottom 
    vertex(175, 170);
    
    // The Right Middle Bottom
    vertex(165, 180);
    
    // The Left Middle Bottom
    vertex(80, 180);
    
    // The Left Side Bottom
    vertex(70, 170);
    
    // The Left Side Top
    vertex(70, 150);
    
    
    // The Left Middle Top
    vertex(80, 140);
    vertex(165, 140);
    endShape(CLOSE);
    line(170, 150, 80, 150);
    line(170, 160, 80, 160);
    line(170, 170, 80, 170);
    
    
    // The Antennae
    pushMatrix();
    fill(255, 255, 0);
    stroke(0, 0, 0);
    rotate(20);
    translate(105, 20);
    rect(0, 0, 20, 20);
    rotate(-35);
    translate(37, 16);
    rect(0, 0, 20, 20);
    popMatrix();
    
    
    // The Head
    
    pushMatrix();
    noStroke();
    fill(255, 255, 0);
    ellipse(121, 93, 68, -115);
    popMatrix();
    
    
    // The Eyes
    
    pushMatrix();
    fill(0, 0, 0);
    rotate(20);
    ellipse(163, 39, 20, 30);
    rotate(-40);
    ellipse(65, 123, 20, 30);
    popMatrix();
    
    
    // Hands
    
    fill(255, 255, 0);
    noStroke();
    quad(61, 133, 61, 171, -18, 213, 11, 173);
    noStroke();
    quad(181, 133, 181, 171, 259, 190, 257, 178);
    
    
    // The Hashes
    
    hash(72, 346, 0.45);
    hash(128, 109, 0.7);
    hash(210, 162, 0.6);
    hash(91, 268, 0.3);
    
    
    // Scratch
    
    fill(0, 0, 0);
    beginShape();
    vertex(78, 163);
    vertex(85, 167);
    vertex(121, 164);
    vertex(101, 164);
    vertex(154, 169);
    vertex(148, 164);
    vertex(86, 154);
    endShape();
    
    
    // Holes
    
    stroke(0, 0, 0);
    strokeWeight(4);
    point(172, 215);
    point(84, 145);
    point(57, 168);
    
    
    // Jagged
    
    fill(140, 232, 255);
    noStroke( );
    triangle(57, 223, 65, 211, 50, 197);
    triangle(181, 268, 169, 264, 181, 257);
    
    
    // The Sniper View
    
    pushMatrix();
    translate(-66, scopeY);
    strokeWeight(width + 80);
    noFill();
    stroke(0, 0, 0, 50+(timer-500)*3);
    ellipse(189, 198, 870, 870);
    
    
    // The Little Thing
    
    strokeWeight(3);
    stroke(255, 0, 0);
    ellipse(190, 190, 20, 20);
    line(190, 170, 190, 160);
    line(190, 210, 190, 220);
    scopeY -= 2;
    if (scopeY <= -91) {
        scopeY += 2;
    }
    popMatrix();
};
var scene3 = function(){
// Background
background(0, 0, 0);
// The Outer Circle
stroke(0, 0, 0);
strokeWeight(100);
fill(163, 163, 163);
ellipse(width/2, height/2, width/1.2, height/1.2);
// Laser
fill(0, 115, 255);
noStroke();
ellipse(width/2, height/2, ciX, ciX);
ciX = ciX + 6;
};
var scene4 = function(){
// The Background
background(0, 115, 255);
tf(104, 146, 1);
textSize(15);
text("T   R   A   N   S   F   O   R   M   E   R   S", 158, 563);
textSize(12);
text("The Series", 254, 575);
};
var scene5 = function(){
// The Background
background(140, 232, 255);
// The Ground
// Bumblebee Animation
bumblebee(buX, 359, 0.5);
buX = buX + 5;
// The Loop
for (var elliX = -100;elliX <= buX;elliX+=50){
fill(140, 140, 140);
ellipse(elliX, 503, elliM, elliM);
}
elliM = elliM + 0.1;
};
var scene6 = function(){
// The Background
background(140, 232, 255);
pushMatrix();
// The Chassis
var pX = random(0, 20);
translate(pX, pX);
fill(0, 44, 64);
noStroke();
beginShape();
vertex(500, 512);
vertex(490, 490);
vertex(394, 420);
vertex(253, 395);
vertex(57, 293);
vertex(93, 400);
endShape();
// The Cockpit
fill(0, 196, 255);
quad(253, 394, 252, 399, 392, 453, 394, 419);
// Gun
fill(0, 44, 64);
rect(306, 441, 30, 55, 20);
rect(315, 481, 54, 15);
fill(255, 0, 0);
rect(367, 481, laserX, 15);
laserX = laserX + 2;
popMatrix();
};
if (timer >= 0 && timer <= 500){
    scene1();
}
if (timer >= 500 && timer <= 1000){
    scene2();
}
if (timer >= 1000 && timer <= 1500){
    scene3();
}
if (timer >= 1500 && timer <= 2000){
    scene4();
}
if (timer >= 2000 && timer <= 2500){
    scene5();
}
if (timer >= 2500 && timer <= 3000){
    scene6();
}
};
