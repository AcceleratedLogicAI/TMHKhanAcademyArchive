/**Subscribe?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
Started and Finished on AUG 8, 2021
**/
// Variables
var scene = 1;
var btn1y = 140;
var btn1x = 86;
var btn2x = 86;
var btn2y = 240;
var column = 1;
var health = 3;
frameRate(10);
var timer = 0;
// The Draw Function
draw = function() {
// The Background
background(0, 145, 255);
// Wheels
fill(0, 0, 0);
rect(40, 140, 20, 70, 20);
rect(190, 140, 20, 70, 20);
// Behind the Grill
fill(255, 234, 0);
noStroke();
rect(50, 130, 150, 60);
// The Grill
stroke(0, 0, 0);
fill(196, 196, 196);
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
line(170, 150, 75, 150);
line(170, 160, 75, 160);
line(170, 170, 75, 170);
// The Windshield
fill(0, 225, 255);
noStroke();
quad(200, 130, 195, 50, 55, 50, 50, 130);
// The M
pushMatrix();
translate(-25, -69);
stroke(0, 0, 0);
line(70, 200, 90, 80);
line(110, 200, 90, 80);
line(110, 200, 130, 80);
line(150, 200, 130, 80);
popMatrix();
// The Rest
fill(0, 0, 0);
text("ine 11", 154, 123);
// The Play Button Object
textSize(59);
fill(0, 0, 0);
text("PLAY", btn1x, btn1y + 50);
// The How Button object
fill(0, 0, 0);
text("How", btn2x, btn2y + 50);
// Makes The Buttons Work
if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
scene = 2;   
cursor("pointer");
}
if (mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
cursor("pointer");
} else{
    cursor();
}
if (mouseX >= btn2x && mouseX <= btn2x + 200 && mouseY <= btn2y + 100 && mouseY >= btn2y){
    background(255, 255, 255);
    fill(0, 0, 0);
    textSize(40);
    background(235, 124, 124);
    text("Use the arrow \nKeys to dodge \nmines", 7, 112);
}
if (scene === 2){ 
// The Timer Ticks...
timer++;
// The Background
background(0, 0, 0);
// keyPressed Statements
if (keyIsPressed && keyCode === LEFT){
column = column - 1;
}
if (keyIsPressed && keyCode === RIGHT){
column = column + 1;
}
if (column >= 9){
    column = 1;
}
if (column <= 0){
    column = 8;
}
if (column === 3 && timer >= 50 && timer <= 100){
scene = 3;
}
if (timer >= 50 && timer <= 100){
fill(255, 0, 0);
rect(150, 300, -50, 100);
}
if (timer >= 0 && timer <= 50){
fill(51, 255, 0);
rect(150, 300, -50, 100);
}
if (column === 7 && timer >= 70 && timer <= 120){
scene = 3;
}
if (timer >= 70 && timer <= 120){
fill(255, 0, 0);
rect(350, 300, -50, 100);
}
if (timer >= 20 && timer <= 70){
fill(51, 255, 0);
rect(350, 300, -50, 100);
}

if (timer >= 120){
scene = 4;

}
// The Lines
for (var i = 0; i <= 400; i += 50){
stroke(255, 0, 0);
line(i, 0, i, 400);
}
// Player
pushMatrix();
translate(-50 + column * 50, 0);
// The Back
stroke(0, 0, 0);
strokeWeight(5);
fill(255, 255, 0);
rect(0, 300, 50, 100);
// The Windshield
fill(0, 166, 255);
rect(0, 300, 50, 20);
// The Roof Windshield
rect(10, 340, 30, 30, 10);
popMatrix();

}
if (scene === 3){ 
    background(255, 0, 0);
}
if (scene === 4){
background(255, 0, 0);
fill(51, 255, 0);
text("You Win!", 20, 76);
}
};