/**
Note: charY - colY = the top
charY = the bottom
10/9/22
After A month of hard work I made it!!!!!!!!!!!!
Using the arrow keys, navigate through the maze, and don't go into corners. you'll get stuck
Also, please subscribe for more programs
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Vars and Setup
frameRate(200);
var framesPerSecond = frameRate;
var scene = 2;
var charX = 100;
var charY = 0;
var health = 10;
var ableUp = true;
var colX = 100;
var colY = 100;
var colW = 20;
var colH = 20;
var blonk = 100;
var tonk = 0;
var conk = 0;
var flip = 0.5;
var botX = 100;
var botY = -500;
var botUp = 0;
var botUpPlus = 1;
var botDiameter = 1000;
var botFill = color(255, 0, 0);
var bot = function(botX, botY, botDiameter){
this.botX = botX;
this.botY = botY;
this.botDiameter = botDiameter;
};
bot.prototype.Everything = function(){
var distFromBot = dist(charX, charY, botX, botY);
if (distFromBot < botDiameter/2){
       scene = 3;
   } else {
       scene = 2;}
   
   rect(this.botX, this.botY, 20, 20);
   fill(255, 0, 0, 20);
   ellipse(this.botX + 10, this.botY + 10, this.botDiameter, this.botDiameter); 
};
var col = function(colX, colY){
    fill(94, 94, 94);
        rect(colX, colY, colW, colH);
    // Top
    if (charY >= colY - colH && charY <= colY - colH + 4 && charX >= colX - colW && charX <= colX  + colW){
        charY = colY - colH;
        scene = 3;
    }
    // Bottom
    if (charY <= colY + colH && charY >= colY + colH - 4 && charX >= colX - colW && charX <= colX  + colW){
        charY = colY + colH;
        scene = 3;
    }
    // Left
    if (charX >= colX - colW && charX <= colX - colW + 4 && charY >= colY - colH && charY <= colY + colH){
        charX = colX - colW;
        scene = 3;
    }
    // Right
    if (charX <= colX + colW && charX >= colX + colW - 4 && charY >= colY - colH && charY <= colY + colH){
        charX = colX + colW;
        scene = 3;
    }
    };
var bean = function(x, y, flip, r, g, b){
// The Body
pushMatrix();
translate(x, y);
scale(flip, 0.5);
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
var grave = function(x, y, s){
pushMatrix();
translate(x, y);
scale(s);
// Body
noStroke();
fill(143, 143, 143);
ellipse(0, 0, 50, 50);
rect(-25, 0, 50, 50);
// R
stroke(0, 0, 0);
noFill();
line(-20, 0, -20, 20);
arc(-20, 5, 10, 10, -90, 90);
line(-20, 10, -15, 20);
// I
line(-10, 0, 0, 0);
line(-5, 20, -5, 0);
line(-10, 20, 0, 20);
// P
arc(10, 5, 10, 10, -90, 90);
line(10, 0, 10, 20);
// Crack
line(20, 5, 0, 20);
line(20, 30, 0, 20);
line(20, 30, 0, 30);
// Zombie "STUFF"
noStroke();
fill(55, 255, 0, 60);
ellipse(-10, 20, 20, 10);
ellipse(-5, 10, 20, 10);
popMatrix();};
// Draw Function
draw = function() {
   if (scene === 2){
       
    background(255, 255, 255);
    fill(255, 0, 0);
print(framesPerSecond);
    noStroke();
    // Char Stuff
    pushMatrix();
    translate(-charX + 300, -charY + 300);
    fill(255, 255, 255);
    fill(255, 0, 0);
   ellipse(charX + 10, charY + 10, 20, 20);
    if (keyIsPressed && keyCode === UP){
        charY = charY - 2;
    }
    
    if (keyIsPressed && keyCode === LEFT || keyCode === 65){ 
        charX = charX - 2;
        flip = -0.5;
    }
    if (keyIsPressed && keyCode === RIGHT ){
        charX = charX + 2;
        flip = 0.5;
    }
    if (keyIsPressed && keyCode === DOWN){
        charY = charY + 2;
    }
    // Left Side
    for (var i = 10; i < 290; i += 20){
        
   col(0, -300 + i);}
   // Connector
for (var i = 0; i < 50; i++){
    col(i, i);
}
// Down
for (var i = 0; i <= 400; i += 20){
    col(50 + i, 50);
}
// Right side 
    for (var i = 30; i < 100; i += 20){
   col(450, -50 + i);}
   // Right side Angle
   for (var i = 400; i < 500; i++){
    col(i + -50, i - 550);
}
// Right Side top
 for (var i = -10; i < 140; i += 20){
   col(350, -280 + i);}
   // Right Doorframe
   for (var i = -1; i < 500; i += 20){
       col(i + 310, -290);
   }
      // Left Doorframe
   for (var i = -500; i < 60; i += 20){
       col(i + 20, -290);
   }
   for (var i = -500; i < 60; i += 20){
       col(-490, -330 + i);
   }
   for (var i = -330; i < 60; i += 20){
       col(-400, -500 + i);
   }
   // First Bar
   for (var i = -1000; i < 60; i += 20){
       col(600 + i, -450 );
   } 
   // First Bar
   for (var i = -1000; i < 60; i += 20){
       col(600 + i, -450 );
   }
   for (var i = -1000; i < 60; i += 20){
       col(810, -350 + i);
   } 
   for (var i = -550; i < 60; i += 20){
       col(600, -500 + i);
   } 
   for (var i = -750; i < 60; i += 20){
       col(800 + i, -1350);
   } 
   for (var i = -750; i < 60; i += 20){
       col(550 + i, -1050);
   } 
   // Bots
   new bot(500, 1050 + botUp, 200, 100);
   bot.prototype.Everything();
   new bot(-450, -500 + botUp, 200, 20);
   if (botUp <= -100){
       botUpPlus = -1;
   }
   if (botUp >= 0){
       botUpPlus = 1;
   }
   botUp -= botUpPlus;
popMatrix();
fill(255, 0, 0);
text(charX + "," + charY, 20, 20);


}
if (scene === 3){
    background(255, 255, 255);
    grave(200, 200, 2);
    fill(0, 0, 0);
    textSize(30);
    
    text("You died, restart to play again", 20, 500);
}
};