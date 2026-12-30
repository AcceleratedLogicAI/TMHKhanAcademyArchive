/**
Note: charY - colY = the top
charY = the bottom
12/18/21
After A month of hard work I made it!!!!!!!!!!!!
Using the arrow keys, navigate through the maze, and don't go into corners. you'll get stuck
Also, please subscribe for more programs
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Vars
var scene = 1;
var charX = 40;
var charY = 40;
var health = 10;
var colX = 100;
var colY = 100;
var colW = 20;
var colH = 20;
var btnUP = 1;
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
var Mbtn = function(btn1x, btn1y, btn1w, btn1h, sceno, r, g, b){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = sceno;   
}
// Text


};
// Draw Function
draw = function() {
    if (scene === 1){
        // Background
        background(255, 255, 255);
        // 1 Button
        Mbtn(0, 0, 100, 100, 2, 200, 200, 0);

    }

};