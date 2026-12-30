// The Variables
var x = 0;
var y = 100;
var left = true;
var x1 = 0;
var y1 = 0;
var btn1y = 210;
var btn1x = 22;
var scene = "main";
var Bean = function(r, g, b, x, y, ro, left){
if (left === false){
pushMatrix();
translate(x, y);
rotate(ro);
// Shadowing
noStroke();
fill(140, 140, 140);
ellipse(163, 164, 50, 30);
// The Backpack
stroke(0, 0, 0);
strokeWeight(2);
fill(r, g, b);
rect(132, 116, 20, 40, 50);
// The Legs
rect(143, 137, 15, 33, 100);
rect(166, 137, 15, 30, 100);
// The Body
rect(143, 110, 38, 45, 224);
// The Legs 2
noStroke();
fill(r, g, b);
rect(145, 137, 13, 33, 100);
rect(166, 137, 13, 30, 100);
// The Light part
fill(r + 40, g + 40, b + 40);
rect(151, 113, 30, 36, 30);
// Glass
fill(0, 255, 255);
bezier(165, 130, 150, 106, 203, 120, 181, 129);
fill(255, 255, 255);
pushMatrix();
rotate(10);
rect(194, 86, 8, 4, 20);
popMatrix();
popMatrix();}
if (left === true){
pushMatrix();
translate(x, y);
rotate(ro);
// Shadowing
noStroke();
fill(140, 140, 140);
ellipse(163, 164, 50, 30);
// The Backpack
stroke(0, 0, 0);
strokeWeight(2);
fill(r, g, b);
rect(170, 116, 20, 40, 50);
// The Legs
rect(143, 137, 15, 33, 100);
rect(166, 137, 15, 30, 100);
// The Body
rect(143, 110, 38, 45, 224);
// The Legs 2
noStroke();
fill(r, g, b);
rect(145, 137, 13, 33, 100);
rect(166, 137, 13, 30, 100);
// The Light part
fill(r + 40, g + 40, b + 40);
rect(147, 113, 30, 36, 30);
// Glass
fill(0, 255, 255);
bezier(148, 130, 142, 114, 174, 114, 172, 126);
fill(255, 255, 255);
rect(154, 119, 8, 4, 20);
popMatrix();
}
stroke(0, 0, 0);
};
// The Draw Function
draw = function() {
if (scene === "main"){
// The Ground
background(0, 0, 0);
// The Player
Bean(0, 0, 0, x, y, 0, left);
// The Keys
if (keyIsPressed && keyCode === UP){
    y = y - 1;
}
if (keyIsPressed && keyCode === DOWN){
    y = y + 1;
}
if (keyIsPressed && keyCode === RIGHT){
    left = false;
    x = x + 1;
}
if (keyIsPressed && keyCode === LEFT){
    left = true;
    x = x - 1;

}
//  Wall Collisions
if (x >= 415){
    x = 415;
}
if (x <= -142){
    x = -142;
}
if (y <= -109){
    y = -109;
  
}
if (y >= 429){
    y = 429;
}
//  Desk Collisions
if (x >= 40){
    x = 40;
}
if (x <= 80){
    x = 80;
}
if (y <= 300){
    y = 300;
  
}
// The Walls
stroke(0, 238, 255);
line(200, 600, 200, 400);
line(280, 600, 280, 400);
// The Exit Sign
fill(255, 255, 255);
strokeWeight(4);
rect(193, 380, 100, 40, 20);
// The Text
fill(255, 0, 0);
textSize(30);
text("EXIT", 206, 409);
// Lines
stroke(255, 0, 0);
line(280, 390, 280, 410);
line(290, 405, 280, 410);
line(270, 405, 280, 410);
// The Backpack
stroke(255, 255, 255);
fill(0, 0, 0);
strokeWeight(2);
rect(50, 100, 20, 40, 100);
// The Head
rect(10, 105, 50, 60);
ellipse(35, 105, 50, 50);
// The Legs
rect(10, 140, 20, 50, 20);
rect(40, 140, 20, 50, 20);
// The Head 2
noStroke();
fill(0, 0, 0);
rect(10, 105, 50, 60);
ellipse(35, 105, 50, 50);
// The Legs 2
rect(10, 140, 20, 50, 20);
rect(40, 140, 20, 50, 20);
// Visor
stroke(255, 255, 255);
strokeWeight(2);
rect(20, 100, 30, 20, 4);
// The M
line(70, 200, 90, 80);
line(110, 200, 90, 80);
line(110, 200, 130, 80);
line(150, 200, 130, 80);
// The O
arc(190, 140, 35, 120, 0, 360);
// The N
line(230, 200, 230, 80);
line(260, 200, 230, 80);
line(260, 200, 260, 80);
// The G
arc(290, 140, 30, 110, 0, 290);
line(305, 140, 315, 140);
// The U
arc(400, 100, 50, 200, 0, 180);
// The S
arc(450, 120, 20, 55, 90, 355);
arc(450, 175, 20, 55, -440, -180);
// The Play Button Object
fill(0, 0, 0);
stroke(255, 255, 255);
rect(btn1x, btn1y, 200, 100, 20);
textSize(26);
fill(255, 255, 255);
text("HOW TO PLAY", btn1x + 13, btn1y + 50);
// Makes The Buttons Work
if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
scene = "how";   
cursor("pointer");
}
// The Task Machine
if (y >= 400){
scene = "CAFE";
}}
// Task Graphic
fill(238, 255, 0);
noStroke();
rect(200, 560, 80, 80);
if (scene === "CAFE"){
// Background
background(186, 186, 186);
//  Wall Collisions
if (x >= 415){
    x = 415;
}
if (x <= -142){
    x = -142;
}
if (y <= -109){
    y = -109;
  
}
if (y >= 429){
    y = 429;
}
}
if (scene === "how"){
// The Background
background(255, 0, 0);
}
if (scene === "CUSTOMIZE"){
// The Background
background(0, 0, 0);
// The Top
stroke(255, 255, 255);
noFill();
strokeWeight(2);
// The C
arc(80, 100, 20, 100, 0, 317);
}
textSize(10);
text(x + "," + y, 20, 20);

};