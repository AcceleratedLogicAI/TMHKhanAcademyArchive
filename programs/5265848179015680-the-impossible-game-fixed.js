/*
    Press the up or space key to jump!
    
    My code has only 183 lines(Not including the comment tags.)
    All code by Blah blah 1234568.
    © Blah blah 1234568, 2024.
    All rights reserved.
    
    I might create new levels in the future.
    
    Thank you to B0az0n#Midsane (Offline) for giving me feedback about the hitboxes.
*/

//My code {
var keys = [];
var keyPressed = function() {
    keys[keyCode] = true;
};
var keyReleased = function() {
    delete keys[keyCode];
};
var s = [100];
var sx = 5;
var squarePos = [150, 200];
var squareSpeed = 4;
var squareVel = 0;
var jumping = true;
var sRotate = 0;
var dead = false;
var explosionTimer = 0;
var attempts = 0;
var g = 0;
var drawSquare = function() {
    if(jumping) {
        sRotate += squareSpeed;
    }
    if(!dead) {
        pushMatrix();
        translate(squarePos[0] + 20, squarePos[1] + 20);
        rotate(sRotate);
        fill(0, 255, 0);
        strokeWeight(2);
        rect(-20, -20, 40, 40);
        popMatrix();
    } else if(dead) {
        pushMatrix();
        translate(squarePos[0], squarePos[1]);
        fill(255, 0, 0);
        ellipse(0, 0, explosionTimer, explosionTimer);
        popMatrix();
        g = 10;
    }
};
var jump = function() {
    if(keys[UP] || keys[32]) {
        if(!jumping) {
            squareVel = -6;
            jumping = true;
        }
    }
    squarePos[1] += squareVel;
    squareVel += 0.2;
};

var block = function(x, y, w, h) {
    fill(64);
    strokeWeight(2);
    rect(x, y, w, h);
    if(squarePos[0]+40>x&&squarePos[0]<x+w&&squarePos[1]+40>y&&squarePos[1]<y+5) {
        squareVel = 0;
        jumping = false;
        sRotate = 0;
    }
    if(squarePos[0]+40>x&&squarePos[0]<x+w&&squarePos[1]+40>y+5&&squarePos<y+h) {
        dead = true;
    }
};
var spike = function(x, y) {
    fill(133);
    triangle(x, y, x + 40, y, x + 20, y - 40);
    if(dist(squarePos[0] + 20, squarePos[1] + 20, x + 20, y - 20)< 40) {
        dead = true;
    }
};

var scene = 0;
var level = 0;
var scrollX = [0, 0];

var b1 = [140, 140];
var b2 = [140, 250];
var draw = function() {
    strokeWeight(2);
    cursor(ARROW);
    if(scene === 0) {
        background(0, 174, 255);
        fill(0, 255, 255);
        textSize(30);
        text("No more hitboxes!!!", 50, s[0]);
        fill(255, 0, 0);
        textSize(40);
        text("The impossible game.", 10, 40);
        fill(255, 255, 0);
        rect(b1[0], b1[1], 100, 65);
        fill(0, 255, 0);
        rect(b2[0], b2[1], 100, 65);
        fill(0);
        textSize(25);
        text("Level 1.", 147, 180);
        text("Level 2.", 147, 290);
        text("By Blah blah 1234568.", 72, 350);
        if(mouseX>=b1[0]&&mouseX<=b1[0]+100&&mouseY>=b1[1]&&mouseY<=b1[1]+65) {
            cursor(HAND);
        }
        if(mouseX>=b2[0]&&mouseX<=b2[0]+100&&mouseY>=b2[1]&&mouseY<=b2[1]+65) {
            cursor(HAND);
        }
        
        if(mouseX>=b1[0]&&mouseX<=b1[0]+100&&mouseY>=b1[1]&&mouseY<=b1[1]+65&&mouseIsPressed) {
            level = 1;
            scene = 1;
        }
        if(mouseX>=b2[0]&&mouseX<=b2[0]+100&&mouseY>=b2[1]&&mouseY<=b2[1]+65&&mouseIsPressed) {
            level = 2;
            scene = 1;
        }
    }
    if(scene === 1) {
        background(0, 174, 255);
        drawSquare();
            jump();
        if(level === 1) {
            squareSpeed = 4;
            
            block(scrollX[0], 300, 10000, 20);
            spike(scrollX[0] + 600, 300);
            spike(scrollX[0] + 800, 300);
            spike(scrollX[0] + 1100, 300);
            spike(scrollX[0] + 1140, 300);
            spike(scrollX[0] + 1180, 300);
            spike(scrollX[0] + 1780, 300);
            spike(scrollX[0] + 1820, 300);
            spike(scrollX[0] + 1861, 300);
            
            if(scrollX[0] <= -2000) {
                fill(255);
                rect(85, 85, 210, 210);
                fill(0);
                textSize(33);
                text("Well done!", 105, 120);
                textSize(25);
                text("Click to go to the\n next level.", 90, 170);
                squareSpeed = 0;
                if(mouseIsPressed) {
                    level = 2;
                }
            }
            scrollX[0] -= squareSpeed;
        } else if(level === 2) {
            squareSpeed = 4;
            block(scrollX[1], 300, 10000, 20);
            spike(scrollX[1] + 450, 300);
            spike(scrollX[1] + 950, 265);
            spike(scrollX[1] + 800, 300);
            spike(scrollX[1] + 990, 265);
            spike(scrollX[1] + 1030, 265);
            spike(scrollX[1] + 1070, 265);
            spike(scrollX[1] + 1110, 265);
            spike(scrollX[1] + 1220, 300);
            spike(scrollX[1] + 1620, 300);
            spike(scrollX[1] + 1660, 300);
            spike(scrollX[1] + 2000, 300);
            scrollX[1] -= squareSpeed;
            if(scrollX[1] <= -2000) {
                scene = 2;
            }
        }
    }
    if(scene === 2) {
        background(255);
        fill(0);
        textSize(40);
        text("Congratulations!!!", 20, 40);
        textSize(25);
        text("You beat the IMPOSSIBLE GAME.\nSo I guess it's not impossible then\nxD", 10, 100);
    }
    if(scene === 3) {
        background(255, 0, 0);
        fill(0);
        textSize(40);
        text("Game over!!!", 20, 40);
        textSize(25);
        text("Well, it IS the impossible game...\nGood try though.", 20, 100);
    }
    explosionTimer += g;
    if(explosionTimer > 100) {
        scene = 3;
    }
};
//}
