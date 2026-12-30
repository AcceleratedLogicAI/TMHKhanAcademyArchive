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
text(texto, btn1x, btn1y + btn1h/2);
};
// Draw Function
draw = function() {
    if (scene === 1){
        // Background
        background(0, 0, 0);
        // Join Button
        Nbtn(width/2- 100, height/2, 200, 200, 2, "Join", 100, 112, 232, 0, 0, 0, 0);
       // Why Button
        Nbtn(40, 400, 100, 100, 3, "Why", 50, 200, 200, 0, 0, 0, 0);
        // About Button
        Nbtn(460, 400, 100, 100, 4, "About", 37.5, 200, 200, 0, 0, 0, 0);
// Text
fill(255);
textSize(50);
text("KHAN ACADEMY NEWS\n               WORLD", 0, 100);
}
};