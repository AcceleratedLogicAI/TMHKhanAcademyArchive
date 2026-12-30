/**
Subscribe?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
11/26/21**/
// Vars
var scene = 0;
var time = 0;
var x = 0;
frameRate(100);
// Draw Function
draw = function() {
    // Time Function
    time++;
    if (time >= 0 && time <= 300){
        scene = 0;
    }
    if (time >= 300 && time <= 400){
        scene = 1;
    }
    if (time >= 400 && time <= 500){
        scene = 2;
    }
    if (time >= 500 && time <= 600){
        scene = 3;
    }
    if (time >= 600 && time <= 800){
        scene = 4;
    }
    if (time >= 800 && time <= 1000){
        scene = 5;
    }
    if (time >= 1000 && time <= 1200){
        scene = 6;
    }
    if (time >= 1000 && time <= 1200){
        scene = 7;
    }
    if (time >= 1200 && time <= 1400){
        scene = 8;
    }
    if (time >= 1400 && time <= 1600){
        scene = 9;
    }
    if (time >= 1600 && time <= 1800){
        scene = 10;
    }
    if (time >= 2000 && time <= 2300){
        scene = 11;
    }
    // Logo
    if (scene === 0){
        
// Background
background(0, 217, 255);
pushMatrix();
scale(2, 2);
translate(-173, -115);
// The Hilt
fill(128, 0, 0);
noStroke();
rect(190, 190, 15, 30);
rect(170, 197.5, 20, 15);
// The Sword
fill(161, 161, 161);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
// The Text
textSize(10);
fill(0, 0, 0);
text("The Multiverse Hero", 207, 215);

// The Hilt
fill(128, 0, 0);
pushMatrix();
translate(x, 0);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
popMatrix();
x++;
popMatrix();

    }
    // Scenes
    if (scene === 1){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("Hi guys", 20, 20);
    }
    if (scene === 2){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("TMH Here", 20, 20);
    }
    if (scene === 3){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("I have so much to tell you", 20, 20);
    }
    if (scene === 4){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("To begin, let me tell you about", 20, 20);
    }
    if (scene === 5){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("How I fell down the stairs", 20, 20);
    }
    if (scene === 6){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("I had a concussion and \ncouldn't program", 20, 20);
    }
    if (scene === 7){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("I'm a lot better now", 20, 20);}
if (scene === 8){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("In other news...", 20, 20);
    }
if (scene === 9){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("I joined scratch", 20, 20);
    }
if (scene === 10){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("Copy the println \nlink to find \n my projects", 20, 20);
println("https://scratch.mit.edu/users/MAXMIRZATTI/");
    }
if (scene === 11){
        // Background
background(0, 0, 0);
// Text
fill(255, 255, 255);
textSize(20);
text("Well, I'm back on khan\n FOREVER", 20, 20);
    }
};
