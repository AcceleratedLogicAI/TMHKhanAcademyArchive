/**
Started**/
// Variables
var scene = "Game";
var circleBtn = function(btnX, btnY, btnDiameter, r, g, b, sceneO){
    noStroke();
    // Dist Function
    var distance = dist(mouseX, mouseY, btnX, btnY);
    
    // Ifs
    if (distance <= btnDiameter/2 && mouseIsPressed){
        fill(r, g, b);
        scene = sceneO;
        
    } 
    
    ellipse(btnX, btnY, btnDiameter, btnDiameter);};
var camX = 0;
var camY = 0;
var charW = 20;
var charH = 20;
var colX = 0;
var colY = 0;
var colW = 20;
var colH = 20;
// Draw Function 
draw = function() {
    if (scene === "Menu"){
    // Background
    background(0, 12, 115);
    circleBtn(300, 300, 150, 255, 255, 255, "Game");
    circleBtn(100, 400, 100, 255, 255, 255, "How");
    circleBtn(500, 400, 100, 255, 255, 255, "Story");
    }
    if (scene === "Game"){
        background(0, 255, 26);
        // Character
        rect(width/2, height/2, charW, charH);
        // Moving Around
        if (keyIsPressed && keyCode === UP){
            camY++;
        }
        if (keyIsPressed && keyCode === DOWN){
            camY--;
        }
        if (keyIsPressed && keyCode === RIGHT){
            camX--;
        }
        if (keyIsPressed && keyCode === LEFT){
            camX++;
        }
        // Everything in the cam
        rect(colX + camX, colY + camY, colW, colH);
        // Collision
        // UP
        if (colX + camX >= 0){
            // camY++;
            text("collide", 200, 20);
        }
        // Displays X and Y
        fill(0, 0, 0);
        text(camX + colX + "," + camY, 20, 20);
    }
    // How
    if (scene === "How"){
        // Background
    background(0, 12, 115);
    // Text
    textSize(70);
    fill(242, 255, 0);
    text("Use the arrow keys\nto move around \nand mouse to \nshoot", 0, 60);
    circleBtn(500, 500, 150, 255, 255, 255, "Menu");
    }
};
