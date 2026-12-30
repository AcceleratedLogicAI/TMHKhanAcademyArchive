/**
Note: charY - colY = the top
charY = the bottom
12/18/21
After A month of hard work I made it!!!!!!!!!!!!
Using the arrow keys, navigate through the maze, and don't go into corners.
Also, please subscribe for more programs
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Vars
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
        background(0, 0, 0);
        // Play Button
        Nbtn(width/2 - 50, height/2, 100, 100, 2, " Play", 40, 200, 200, 0, 0, 0, 0);
        // Lamp
        fill(196, 196, 196);
        rect(100, 0, 75, 200);
        // Little thing
        arc(137.5, 200, 100, 70, 180, 360);
// Light
if (conk > 1){ 
fill(255, 255, 0, blonk);
} else if (conk < 2){
   fill(255, 255, 0, tonk); 
}
conk++;
if (conk >= random(20, 100)){
    conk = 0;
}
rect(87.5, 200, 100, 350);
// Text
fill(255);
textSize(50);
text("Lights Out", 200, 100);
    }
   if (scene === 2){
    background(158, 158, 158);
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
    col(i, 0);}
    for (var i = 0; i <= 600; i = i + 20){
    col(i, 580);}
    // Left And Right
    for (var i = 0; i <= 600; i = i + 20){
    col(0, i);}
  for (var i = 0; i <= 600; i = i + 20){
    col(580, i);}
    // Cols
    for (var i = 0; i <= 500; i = i + 20){
    col(i, 70);}
    for (var i = 100; i <= 600; i = i + 20){
    col(i, 140);}
    for (var i = 0; i <= 500; i = i + 20){
    col(i, 210);}
    for (var i = 100; i <= 600; i = i + 20){
    col(i, 280);}
    for (var i = 0; i <= 500; i = i + 20){
    col(i, 350);}
    for (var i = 100; i <= 600; i = i + 20){
    col(i, 420);}
    for (var i = 0; i <= 500; i = i + 20){
    col(i, 490);}
    
    // Portal
    portal(560, 560, 3);
    
    // Circle of light
    stroke(0, 0, 0);
    strokeWeight(1000);
    noFill();
    ellipse(charX, charY, 1100, 1100);}
    if (scene === 3){
   
    background(158, 158, 158);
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
    col(i, 0);}
    for (var i = 0; i <= 600; i = i + 20){
    col(i, 580);}
    // Left And Right
    for (var i = 0; i <= 600; i = i + 20){
    col(0, i);}
  for (var i = 0; i <= 600; i = i + 20){
    col(580, i);}
    // Cols
    for (var i = 0; i <= 500; i = i + 20){
    col(450, i);}
    for (var i = 0; i <= 500; i = i + 20){
    col(400, i);}
    for (var i = 0; i <= 500; i = i + 20){
    col(350, i);}
    for (var i = 100; i <= 500; i = i + 20){
    col(300, i );}
    for (var i = 100; i <= 500; i = i + 20){
    col(250, i );}
    for (var i = 100; i <= 500; i = i + 20){
    col(200, i );}
    for (var i = 0; i <= 300; i = i + 20){
    col(i, 100 );}
  
    // Portal
    portal(20, 20, 4);
    
    // Circle of light
    stroke(0, 0, 0);
    strokeWeight(1000);
    noFill();
    ellipse(charX, charY, 1100, 1100);
    }
    if (scene === 4){
        background(255);
        textSize(100);
        fill(0, 0, 0);
        text("You Won!", 20, 100);
    }
};