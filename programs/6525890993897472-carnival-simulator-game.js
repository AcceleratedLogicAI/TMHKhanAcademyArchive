/**
               Please subscribe for more programs
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
Can you find the easter egg hidden in the code. Hint: you can find it by pressing two buttons.
    
         I have completed 100% of Khan Academy's 
        'Intro to JS'  on another accountand have been programming 
                    for 50 months.
    
          I would prefer to be placed in the
                       Beginner
                       bracket
                       
    
    TODO:
     - Fill out statements above
     - Save your entry as a spin-off of this program
     - Have fun!
    For The Judges:
    The code isn't very efficient for I have not used enough loops. (pun intended) I did this so there would be no chance of lag. Walking around and exploring a Carnival is fun, right?
     
5/30/22
5/31/22
____________LOG_____________
Day 1: Nothing
Day 2: Everything
2.0
6/1/22
Day 1
_____________________________
*/
var speed = 120; // Use this if you want to adjust the speed of the game
/**
Note: charY - colY = the top
charY = the bottom
5/30/22
____________LOG_____________
Day 1: Nothing
Day 2: Made Title Screen, How Screen, The Parking Lot, and Basic Game
1.1
6/1
Added Grass
_____________________________

Also, please subscribe for more programs
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
{
// Vars and Setup
textFont(createFont("Comic Sans MS")); // The Font
frameRate(speed);
var ferrisWheelRotate = 0;
var scene = 1;
var charX = 100;
var charY = 100; 
var health = 10;
var ableUp = true;
var colX = 100;
var colY = 100;
var colW = 20;
var colH = 20;
var blonk = 100;
var tonk = 0;
var conk = 0;
// Functions
var Direction_Arrow = function(x, y, dir){
// Arrow Up
pushMatrix();
translate(x, y);
if (dir === "up"){
    rotate(0);
}
if (dir === "down"){
    rotate(180);
}
if (dir === "right"){
    rotate(90);
}
if (dir === "left"){
    rotate(270);
}
stroke(0, 0, 0);
strokeWeight(3);
// Base
line(0, 0, 0, 20);
// Left
line(0, 0, -5, 5);
// Right
line(0, 0, 5, 5);
popMatrix();
};
var portal = function(colX, colY, seeo){
    fill(255, 255, 255, 100);
        rect(colX, colY, colW, colH);
    // Top
    if (charY >= colY - colH && charY <= colY - colH + 1 && charX >= colX - colW && charX <= colX  + colW){
        scene = seeo;
    }
    // Bottom
    if (charY <= colY + colH && charY >= colY + colH - 1 && charX >= colX - colW && charX <= colX  + colW){
        scene = seeo;
    }
    // Left
    if (charX >= colX - colW && charX <= colX - colW + 1 && charY >= colY - colH && charY <= colY + colH){
        scene = seeo;
    }
    // Right
    if (charX <= colX + colW && charX >= colX + colW - 1 && charY >= colY - colH && charY <= colY + colH){
        scene = seeo;
    }
    };
var col = function(colX, colY){
    fill(0, 0, 0);
        rect(colX, colY, colW, colH);
    // Top
    if (charY >= colY - colH && charY <= colY - colH + 1 && charX >= colX - colW && charX <= colX  + colW){
        charY = colY - colH;
    }
    // Bottom
    if (charY <= colY + colH && charY >= colY + colH - 1 && charX >= colX - colW && charX <= colX  + colW){
        charY = colY + colH;
    }
    // Left
    if (charX >= colX - colW && charX <= colX - colW + 1 && charY >= colY - colH && charY <= colY + colH){
        charX = colX - colW;
    }
    // Right
    if (charX <= colX + colW && charX >= colX + colW - 1 && charY >= colY - colH && charY <= colY + colH){
        charX = colX + colW;
    }
    };
var Nbtn = function(btn1x, btn1y, btn1w, btn1h, sceno, texto, sizeText, r, g, b, a, tr, tg, tb){
    noStroke();
    fill(r, g, b, a);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = sceno;   
}
// Text
textSize(sizeText);
fill(tr, tg, tb);
text(texto, btn1x, btn1y + 50);
};
var Tent = function(x, y, col){
pushMatrix();
translate(x, y);
// Base
noStroke();
// Top
if (col === "red"){
fill(255, 0, 0);}
if (col === "blue"){
fill(0, 0, 255);}
if (col === "green"){
fill(0, 255, 0);}
if (col === "teal"){
fill(0, 255, 255);}
if (col === "purple"){
fill(255, 0, 255);}

triangle(0, 0, 120, 0, 60, -62);
rect(0, 0, 20, 100);
rect(100, 0, 20, 100);
rect(0, 0, 100, 20);

// The Top of the Curtains
fill(161, 161, 161);
arc(20, 20, 20, 50, 0, 90);
arc(100, 20, 20, 50, -270, -180);
// Triangles
triangle(20, 100, 50, 100, 20, 40);
stroke(0, 0, 0);
strokeWeight(2.5);
line(20, 40, 30, 97.5);
line(20, 40, 40, 97.5);

pushMatrix();
scale(-1, 1);
translate(-120, 0);
noStroke();
triangle(20, 100, 50, 100, 20, 40);
stroke(0, 0, 0);
strokeWeight(2.5);
line(20, 40, 30, 97.5);
line(20, 40, 40, 97.5);
popMatrix();

// Beads?
fill(255, 234, 117);
ellipse(22.5, 42.5, 5, 5);
ellipse(97.5, 42.5, 5, 5);

popMatrix();
};
var grass = function(x, y){
pushMatrix();
translate(x, y);
// Grass
stroke(32, 128, 0);
line(0, 0, 5, -10);
line(10, 0, 5, -10);
line(10, 0, 15, -10);
line(20, 0, 15, -10);
popMatrix();};
// Draw Function
draw = function() {
    
    if (scene === 1){
        // Background
background(99, 255, 239);
// Clouds
noStroke();
fill(255, 255, 255);
ellipse(500, 90, 100, 50);
ellipse(305, 200, 150, 75);
pushMatrix();
translate(-100, 0);
{/* Ferris Wheel */
// Base
fill(255, 0, 0);
rect(500, 580, 50, 20);
triangle(500, 580, 550, 580, 525, 400);
stroke(0, 0, 0);

// Wheel Place
strokeWeight(5);
noFill();
ellipse(525, 405, 300, 300);
pushMatrix();

translate(525, 405);
rotate(ferrisWheelRotate);
ferrisWheelRotate +=0.5;
// Spokes?
strokeWeight(2);
// Horizontal
line(0, 0, -150, 0);
line(0, 0, 150, 0);
// Vertical
line(0, 0, 0, 150);
line(0, 0, 0, -150);
// Negative Diagonal
line(0, 0, -75, -125);
line(0, 0, 75, 125);
// Postive Diagonal
line(0, 0, -75, 125);
line(0, 0, 75, -125);
popMatrix();
// Point
fill(158, 158, 158);
ellipse(525, 405, 10, 10);
popMatrix();}
        // Play Button
        Nbtn(width/2 - 200, height/2, 100, 100, "main", " Play", 40, 200, 200, 0, 0, 0, 0, 0);
        
// Play Button
        Nbtn(width/2 - 200, height/2 + 100, 100, 100, "how", " How", 40, 200, 200, 0, 0, 0, 0, 0);
// Text
fill(0);
textSize(50);
text("Carnival\nSimulator", 200, 100);
    }
    if (scene === "how"){
        // Background
        background(255, 255, 255);
        // Text
        text("Use the arrow keys to move around the virtual carnival.", 20, 20);
        //Back Button
        Nbtn(550, 500, 50, 60, 1, "Back", 20, 0, 0, 0, 0, 0, 0, 0);
    }
   if (scene === "main"){
    background(145, 255, 120);
    noStroke();
    // Char Stuff
    fill(255, 255, 255);
    rect(charX, charY, colW, colH);
    if (keyIsPressed && keyCode === UP){
        charY = charY - 1;
    }
    if (keyIsPressed && keyCode === LEFT){ 
        charX = charX - 1;
    }
    if (keyIsPressed && keyCode === RIGHT){
        charX = charX + 1;
    }
    if (keyIsPressed && keyCode === DOWN){
        charY = charY + 1;
    }
    // Top And Bottom
    for (var i = 0; i <= 600; i = i + 20){
    portal(i, -20, "Tents");}
    for (var i = 0; i <= 600; i = i + 20){
    portal(i, 600, "The Parking Lot");}
    // Left And Right
    for (var i = 0; i <= 600; i = i + 20){
    portal(-20, i, "Food Stands");}
  for (var i = 0; i <= 600; i = i + 20){
    portal(600, i, "Games");}
    // Grass
    grass(500, 400);
    grass(200, 300);
    grass(20, 100);
    grass(450, 450);
    grass(230, 320);
    grass(275, 150);
    // Arrows
Direction_Arrow(width/2, 20, "up");
Direction_Arrow(580, height/2, "right");
Direction_Arrow(width/2, 580, "down");
Direction_Arrow(20, height/2, "left");
// Text
fill(255, 255, 255);
textSize(20);
text("Tents", width/2 - 20, 75);
text("The Parking Lot", width/2 - 60, 525);
text("Games", 480, height/2);
text("Food Stand", 50, height/2);
   }
   if (scene === "Tents"){
    background(198, 250, 185);
    noStroke();
    // Char Stuff
    fill(255, 255, 255);
    rect(charX, charY, colW, colH);
    if (keyIsPressed && keyCode === UP){
        charY = charY - 1;
    }
    if (keyIsPressed && keyCode === LEFT){ 
        charX = charX - 1;
    }
    if (keyIsPressed && keyCode === RIGHT){
        charX = charX + 1;
    }
    if (keyIsPressed && keyCode === DOWN){
        charY = charY + 1;
    }
    // Top And Bottom
    for (var i = 0; i <= 600; i = i + 20){
    col(i, -20);}
    for (var i = 0; i <= 600; i = i + 20){
    portal(i, 540, "main");}
    // Left And Right
    for (var i = 0; i <= 600; i = i + 20){
    col(-20, i);}
  for (var i = 0; i <= 600; i = i + 20){
    col(600, i);
  }
    // Cols for tents
    //1
  col(200, 100);
  col(180, 100);
  col(200, 120);
  col(180, 120);
  col(220, 120);
  col(220, 100);
  col(240, 120);
  col(240, 100);
  col(260, 120);
  col(260, 100);
  col(260, 80);
  col(260, 60);
  col(240, 80);
  col(240, 60);
  col(220, 80);
  col(220, 60);
  col(200, 80);
  col(200, 60);
  col(180, 80);
  col(180, 60);
  //2
  pushMatrix();
  translate(200, 200);
  col(200, 100);
  col(180, 100);
  col(200, 120);
  col(180, 120);
  col(220, 120);
  col(220, 100);
  col(240, 120);
  col(240, 100);
  col(260, 120);
  col(260, 100);
  col(260, 80);
  col(260, 60);
  col(240, 80);
  col(240, 60);
  col(220, 80);
  col(220, 60);
  col(200, 80);
  col(200, 60);
  col(180, 80);
  col(180, 60);
  popMatrix();
    //3
  pushMatrix();
  translate(0, 300);
  col(200, 100);
  col(180, 100);
  col(200, 120);
  col(180, 120);
  col(220, 120);
  col(220, 100);
  col(240, 120);
  col(240, 100);
  col(260, 120);
  col(260, 100);
  col(260, 80);
  col(260, 60);
  col(240, 80);
  col(240, 60);
  col(220, 80);
  col(220, 60);
  col(200, 80);
  col(200, 60);
  col(180, 80);
  col(180, 60);
  popMatrix();
  //Tents
  Tent(165, 40, "red");
Tent(365, 240, "green");
  Tent(165, 340, "blue");

    // Arrows
Direction_Arrow(width/2, 580, "down");
// Text
fill(255, 255, 255);
textSize(20);

text("Main", width/2 - 60, 525);

   }
   if (scene === "The Parking Lot"){
    background(145, 145, 145);
    noStroke();
    // Char Stuff
    
    if (keyIsPressed && keyCode === UP){
        charY = charY - 1;
    }
    
    if (keyIsPressed && keyCode === LEFT){ 
        charX = charX - 1;
    }
    if (keyIsPressed && keyCode === RIGHT){
        charX = charX + 1;
    }
    if (keyIsPressed && keyCode === DOWN){
        charY = charY + 1;
    }
    // Top And Bottom
    for (var i = 0; i <= 600; i = i + 20){
    portal(i, 20, "main");}
    for (var i = 0; i <= 600; i = i + 20){
    col(i, 600);}
    // Left And Right
    for (var i = 0; i <= 600; i = i + 20){
    col(-20, i);}
  for (var i = 0; i <= 600; i = i + 20){
    col(600, i);}
    // Arrows
Direction_Arrow(width/2, 20, "up");
// Text
fill(255, 255, 255);
textSize(20);
text("Main", width/2 - 20, 75);
/* Lines */
// Big Lines
stroke(0, 0, 0);
strokeWeight(10);
line(150, 200, 150, 550);
line(450, 200, 450, 550);
// Small Lines on the Left
strokeWeight(5);
line(100, 300, 200, 300);
line(100, 450, 200, 450);
// Small Lines on the Right
strokeWeight(5);
line(400, 300, 500, 300);
line(400, 450, 500, 450);
// Car Collisions, Starting from top right
//1
noStroke();
col(100, 200);
col(100, 220);
col(100, 240);
//2
noStroke();
col(175, 330);
col(175, 350);
col(175, 370);
//2
noStroke();
col(475, 330);
col(475, 350);
col(475, 370);
// Car 1
fill(255, 255, 255);
rect(100, 200, 20, 60);
fill(153, 255, 245);
arc(120, 230, 10, 20, 90, 270);
arc(100, 230, 10, 20, 270, 450);
rect(100, 200, 20, 10);
// Car 2
pushMatrix();
translate(75, 130);
fill(255, 0, 0);
rect(100, 200, 20, 60);
fill(153, 255, 245);
arc(120, 230, 10, 20, 90, 270);
arc(100, 230, 10, 20, 270, 450);
rect(100, 200, 20, 10);
popMatrix();
pushMatrix();
translate(375, 130);
fill(0, 255, 85);
rect(100, 200, 20, 60);
fill(153, 255, 245);
arc(120, 230, 10, 20, 90, 270);
arc(100, 230, 10, 20, 270, 450);
rect(100, 200, 20, 10);
popMatrix();
// Char
fill(255, 255, 255);
    rect(charX, charY, colW, colH);
   }
   if (scene === "Games"){
    background(145, 255, 120);
    noStroke();
    // Char Stuff
    fill(255, 255, 255);
    rect(charX, charY, colW, colH);
    if (keyIsPressed && keyCode === UP){
        charY = charY - 1;
    }
    if (keyIsPressed && keyCode === LEFT){ 
        charX = charX - 1;
    }
    if (keyIsPressed && keyCode === RIGHT){
        charX = charX + 1;
    }
    if (keyIsPressed && keyCode === DOWN){
        charY = charY + 1;
    }
    // Top And Bottom
    for (var i = 0; i <= 600; i = i + 20){
    col(i, -20);}
    for (var i = 0; i <= 600; i = i + 20){
    col(i, 600);}
    // Left And Right
    for (var i = 0; i <= 600; i = i + 20){
    portal(20, i, "main");}
  for (var i = 0; i <= 600; i = i + 20){
    col(600, i);}
    // Arrows
Direction_Arrow(20, height/2, "left");
// Text
fill(255, 255, 255);
textSize(20);
text("Main", 50, height/2);

// Col
col(300, 377.5);
col(320, 377.5);
pushMatrix();
translate(-210, -200);
/* Ferris Wheel */
// Base
fill(255, 0, 0);
rect(500, 580, 50, 20);
triangle(500, 580, 550, 580, 525, 400);
stroke(0, 0, 0);
// Wheel Place
strokeWeight(5);
noFill();
ellipse(525, 405, 300, 300);
pushMatrix();
translate(525, 405);
rotate(ferrisWheelRotate);
ferrisWheelRotate +=0.5;
// Spokes?
strokeWeight(2);
// Horizontal
line(0, 0, -150, 0);
line(0, 0, 150, 0);
// Vertical
line(0, 0, 0, 150);
line(0, 0, 0, -150);
// Negative Diagonal
line(0, 0, -75, -125);
line(0, 0, 75, 125);
// Postive Diagonal
line(0, 0, -75, 125);
line(0, 0, 75, -125);
popMatrix();
// Point
fill(158, 158, 158);
ellipse(525, 405, 10, 10);
popMatrix();

   }
   if (scene === "Food Stands"){
    background(145, 255, 120);
    noStroke();
    // Char Stuff
    fill(255, 255, 255);
    rect(charX, charY, colW, colH);
    if (keyIsPressed && keyCode === UP){
        charY = charY - 1;
    }
    if (keyIsPressed && keyCode === LEFT){ 
        charX = charX - 1;
    }
    if (keyIsPressed && keyCode === RIGHT){
        charX = charX + 1;
    }
    if (keyIsPressed && keyCode === DOWN){
        charY = charY + 1;
    }
    // Top And Bottom
    for (var i = 0; i <= 600; i = i + 20){
    col(i, -20);}
    for (var i = 0; i <= 600; i = i + 20){
    col(i, 600);}
    // Left And Right
    for (var i = 0; i <= 600; i = i + 20){
    col(-20, i);}
  for (var i = 0; i <= 600; i = i + 20){
    portal(560, i, "main");}
    // Bench Cols
    for (var i = 100; i <= 500; i = i + 20){
    col(i, 500);}
    for (var i = 100; i <= 500; i = i + 20){
    col(i, 520);}
    // Bench
    fill(120, 0, 0);
    rect(100, 500, 420, 40);
    // Food Stand Cols
     for (var i = 100; i <= 480; i = i + 20){
    col(i, 260);}
    for (var i = 100; i <= 480; i = i + 20){
    col(i, 280);}
     for (var i = 100; i <= 480; i = i + 20){
    col(i, 300);}

    // Arrows
Direction_Arrow(580, height/2, "right");
pushMatrix();
translate(100, 250);
// Base
noStroke();
fill(0, 0, 0);
rect(0, 0, 400, 50);
// Pillars
rect(0, 0, 20, -100);
rect(380, 0, 20, -100);
// Ceiling
triangle(0, -100, 200, -200, 400, -100);
// Burger in the Front
// You found the Easter Egg, Put "Hey TMH, really liked this simulation." I'll reply, "Thanks, subscribe if you want some more projects like this." You'll reply, "COOKIE MONSTER!" Then you'll subscribe. Easy, Right?
// First Bun
fill(255, 200, 0);
arc(200, -150, 50, 40, -180, 0);
// Tomato
fill(255, 46, 46);
rect(175, -150, 50, 10);
// Patty
fill(148, 0, 0);
rect(175, -140, 50, 10);
// Second Bun
fill(255, 200, 0);
arc(200, -130, 50, -30, -180, 0);
popMatrix();
// Text
fill(255, 255, 255);
textSize(20);
text("Main", 500, height/2);
   }
};
}
// 650 lines! My longest program