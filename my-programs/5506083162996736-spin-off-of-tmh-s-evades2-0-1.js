/**
Note: charY - colY = the top
charY = the bottom
12/18/21
After A month of hard work I made it!!!!!!!!!!!!
Using the arrow keys, navigate through the maze, and don't go into corners. you'll get stuck
Also, please subscribe for more programs
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
{// Vars
var scene = 1;
var charX = 40;
var charY = 40;
var health = 10;
var ableUp = true;
var colX = 100;
var colY = 100;
var colW = 20;
var colH = 20;
var blonk = 100;
var tonk = 0;
var conk = 0;
var lx = 0;
var shake = 2;
var bean = function(x, y, flip, r, g, b){
// The Body
pushMatrix();
translate(x, y);
scale(flip, 1);
// Body
fill(r, g, b); // put in the vars here
stroke(0, 0, 0);
strokeWeight(5);
rect(0, 0, 40, 60, 20);
// Feet
fill(r - 30, g - 30, b - 30); // Put in 30 Darker var
rect(0, 40, 15, 40, 20);
rect(25, 40, 15, 40, 20);
/**The Over**/
// Body
noStroke();
fill(r, g, b); // put in the vars here
rect(0, 0, 40, 60, 20);
// Feet
fill(r - 30, g - 30, b -30); // Put in 30 Darker var
rect(0, 40, 15, 40, 20);
rect(25, 40, 15, 40, 20);
// Shading
rect(10, 5, 30, 55, 20);
// Glass
stroke(0, 0, 0);
fill(0, 113, 148);
rect(10, 10, 40, 20, 20);
fill(115, 222, 255);
noStroke();
rect(20, 12.5, 30, 10, 20);
fill(255, 255, 255);
rect(30, 12.5, 15, 5, 20);
popMatrix();};
var portal = function(colX, colY, seeo){
    fill(255, 0, 255);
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
var Nbtn = function(btn1x, btn1y, btn1w, btn1h, sceno, texto, sizeText, r, g, b, tr, tg, tb){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = sceno;   
}
// Text
textSize(sizeText);
fill(tr, tg, tb);
text(texto, btn1x, btn1y + 50);
};
// Draw Function
draw = function() {
    if (scene === 1){
        // Background
        background(0, 63, 150);
        // Play Button
        Nbtn(width/2 - 50, height/2, 100, 66, 2, " Play", 40, 177, 177, 177, 0, 0, 0);
  // How and Shop
  Nbtn(width/2 - 200, 400, 100, 66, 2, " How", 40, 177, 177, 177, 0, 0, 0);
  Nbtn(width/2 - 31, 400, 100, 66, 2, "Shop", 40, 177, 177, 177, 0, 0, 0);
// Text
fill(255);
textSize(50);
text("TMH's Evades2", 200, 100);
    }
   if (scene === 2){
    background(158, 158, 158);
var time = 0;
time++;
if (time >= 50 && time <= 70){
        playSound(getSound("rpg/hit-whack"));
        time = 0;
}

for (var i = 0; i <= 600; i = i + 75){
bean(i, 200, 1, 255, 20, 20);}
// Stickman
noFill();
stroke(0, 0, 0);
strokeWeight(5);
ellipse(width/2, height/2 + 100, 50, 50);
// Body
line(300, 425, 300, 475);
// Feet
line(300, 475, 290, 500);
line(300, 475, 310, 500);
// Hand
line(300, 430, 310, 480);
line(300, 430, 290, 480);

    textSize(130);
    shake = random(-10, 10);
    text("GET\nLulla-ed", 0, 300+lx);
    lx = lx + shake;
   }
};}