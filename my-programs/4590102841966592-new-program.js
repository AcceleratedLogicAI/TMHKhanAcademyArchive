/**
 * Thanks to weather for this amazing SVG converter
 * https://www.khanacademy.org/computer-programming/i/5011025125146624
Start Date 3/29/2021**/
// The Computer Homescreen Variables
var scene = 1;
var btn = function(btn1x, btn1y, btn1w, btn1h, scenol, r, g, b){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = scenol;   
}
};
// The Logo Variables
var fade = 0;
var turn = 468;
// Vars for Mine 11
var sceneM = 1;
var btn1y = 140;
var btn1x = 86;
var btn2x = 86;
var btn2y = 240;
var column = 1;
var health = 3;
frameRate(10);
var timer = 0;
// Draw Function
draw = function() {
    if (scene === 0){
        background(0, 0, 0);
noFill();
strokeWeight(5);
stroke(255, 0, 0);
arc(300, 300, width, height/5, turn, 223);
turn = turn - 3;
// The Text
fill(0, 204, 255, fade);
textSize(height/20);
text("The Multiverse Hero", width/2 - height/5, height/2);
fill(0, 204, 255, fade - 300);
textSize(height/25);
text("Presents", width/2 - 50, height/2 + 100);
if (turn >= 100){
    fade = fade + 3;
}
// Click for next
if (mouseIsPressed){
    scene = 1;
}
    }
    // Homescreen
    if (scene === 1){
        background(255, 0, 0);
        // Sniper Button
btn(20, 20, 60, 60, 2, 0, 0, 0);}
// Avatar Sniper Shot
if (scene === 2){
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
sceneM= 2;   
cursor("pointer");
}
if (mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
cursor("pointer");
} else{
    cursor();
}
if (keyIsPressed && keyCode === 82){
        scene = 1;
    }
if (mouseX >= btn2x && mouseX <= btn2x + 200 && mouseY <= btn2y + 100 && mouseY >= btn2y){
    background(255, 255, 255);
    fill(0, 0, 0);
    textSize(40);
    background(235, 124, 124);
    text("Use the arrow \nKeys to dodge \nmines", 7, 112);
    
}
if (sceneM=== 2){ 
// The Timer Ticks...
timer++;
// The Background
background(0, 0, 0);
if (keyIsPressed && keyCode === LEFT){
column = column - 1;
}
if (keyIsPressed && keyCode === RIGHT){
column = column + 1;
}
// Side Collisions
if (column >= 9){
    column = 1;
}
if (column <= 0){
    column = 8;
}
// Death 1
if (column === 3 && timer >= 50 && timer <= 100){
sceneM= 3;
}
if (timer >= 50 && timer <= 100){
fill(255, 0, 0);
rect(150, 300, -50, 100);
}
if (timer >= 0 && timer <= 50){
fill(51, 255, 0);
rect(150, 300, -50, 100);
}
// Death 2
if (column === 7 && timer >= 70 && timer <= 120){
sceneM= 3;
}
if (timer >= 70 && timer <= 120){
fill(255, 0, 0);
rect(350, 300, -50, 100);
}
if (timer >= 20 && timer <= 70){
fill(51, 255, 0);
rect(350, 300, -50, 100);
}
// Death 2
if (column === 1 && timer >= 120 && timer <= 180){
sceneM= 3;
}
if (timer >= 120 && timer <= 180){
fill(255, 0, 0);
rect(350, 300, -50, 100);
}
if (timer >= 70 && timer <= 120){
fill(51, 255, 0);
rect(350, 300, -50, 100);
}
if (timer >= 120){
sceneM= 4;

}
for (var i = 0; i <= 600; i += 50){
stroke(255, 0, 0);
line(i, 0, i, 600);
}
// Player
noStroke();
fill(225, 255, 0);
rect(column * 50, 300, -50, 100);

}
if (sceneM=== 3){ 
    background(255, 0, 0);
}
if (sceneM=== 4){
background(125, 125, 125);
fill(0, 0, 0);
text("You Win!", 20, 76);
}}
};
