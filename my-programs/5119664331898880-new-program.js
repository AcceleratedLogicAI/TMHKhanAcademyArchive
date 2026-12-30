// jul 12 2021
// The Variables, Setup, and Functions
var x = 0;
var bm1 = 0;
var pl1 = 0;
var lx1 = 0;
var scene = 3;
var timer = 0;
frameRate(100);
var Idle_Man = function(x, y, r, g, b){
pushMatrix();
translate(x, y);
// The Head
noFill();
strokeWeight(3);
stroke(r, g, b);
ellipse(280, 290, 70, 70);
// The Body
line(280, 325, 280, 380);
// Right Leg 1
line(280, 380, 300, 400);
// Right Leg 2
line(295, 450, 300, 400);
// Left Leg 1
line(280, 380, 260, 400);
// Left Leg 2
line(265, 450, 260, 400);
// Right Hand
line(280, 355, 350, 300);
// Left Hand
line(280, 355, 210, 295);
// Right Eye
point(300, 280);
// Left Eye
point(270, 280);
// Mouth
arc(280, 300, 20, 11, 14, 191);
popMatrix();
};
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
var Square_Bean = function(x, y, ex, r){
pushMatrix();
rotate(r);
translate(x, y);
// Feet
strokeWeight(3);
fill(255, 0, 0);
rect(175, 207, 25, 40);
rect(210, 207, 25, 40);
// The Top
rect(170, 115, 70, 100, 20);
// The Visor
fill(0, 238, 255);
rect(ex + 180, 122, 60, 50, 20);
popMatrix();
};
// The Draw Function
draw = function() {
// Makes the timer tick
if (scene >= 1){
timer++;}
// At Which Times The Scenes Happen
//if (timer >= 400 && timer <= 700){
//scene = 2;
//}
if (scene === 0){
// The Background
background(255, 255, 255);
// Idle
Idle_Man(20, 20);
// The Good Looking One
Bean(20, 20, 20, 20, 20, 0, false);
// The Square One
Square_Bean(241, 20, -5, 0);
// Text
fill(0, 0, 0);
textSize(40);
text("Animation Station Episode I: \n    The Beginning, Part 1\n\n\n\n\n\nClick to \nContinue", 20, 35);
// The Subscribe Println
println("Want to Subscribe? It's simple and only takes a second   https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712".substring(0, x));

x++;
mouseClicked = function(){
if (mouseClicked){
    scene = 1;
}};
}

if (scene === 1){
// The Background
background(0, 94, 255);
// The Ground
noStroke();
fill(0, 255, 0);
rect(0, height/2, width, height/2);
// The Head
noFill();
stroke(0, 0, 0);
strokeWeight(3);
ellipse(280, 290, 70, 70);
// The Body
line(280, 325, 280, 380);
// Right Leg 1
line(280, 380, 283, 400);
// Right Leg 2
line(311, 400, 283, 400);
// Left Leg 1
line(280, 380, 260, 400);
// Left Leg 2
line(pl1 + 231, pl1 + 423, 260, 400);
// Right Hand
line(280, 355, 199, 338);
// Left Hand
line(280, 355, 199, 324);
// Right Eye
point(290, 280);
// Left Eye
point(262, 280);
// Mouth
arc(280, 300, 20, 11, 14, 191);
// The Ball
fill(0, 0, 0);
ellipse(bm1 + 239, bm1 + 430, 40, 40);
bm1 = bm1 - 1;
pl1 = pl1 - 1;
if (pl1 <= -30){
    pl1++;
}

}
if (scene === 2){
// The Background
background(0, 94, 255);
// The Ground
noStroke();
fill(0, 255, 0);
rect(0, height/2, width, height/2);
// The Stickman
// The Head
noFill();
strokeWeight(3);
stroke(255, 255, 255);
ellipse(280, 290, 70, 70);
// The Body
line(280, 325, 280, 380);
// Right Leg 1
line(280, 380, 300, 400);
// Right Leg 2
line(295, 450, 300, 400);
// Left Leg 1
line(280, 380, 260, 400);
// Left Leg 2
line(265, 450, 260, 400);
// Right Hand
line(280, 355, 350, 300);
// Left Hand
line(280, 355, 210, 295);
// Right Eye
point(300, 280);
// Left Eye
point(270, 280);
// Mouth
arc(280, 300, 20, -14, 14, 191);
// The Line
line(257, 260, 269, 226);
// The Laser
fill(255, 0, 0);
noStroke();
rect(193, 281, 20, 44);
rect(209, 281, lx1 + -59, 20);
// The Text
fill(0, 0, 0);
textSize(30);
text("The Ball hit my laser!", 156, 216);
// The Ball
ellipse(201, 387, 40, 40);
// The Laser Hit
lx1--;
}
if (scene === 3){
// The Background
background(120, 120, 120);
// The 
}
};
