// jshint esnext:true
// Started 8/28/24
/**
Made Using my shape tool:
https://www.khanacademy.org/computer-programming/shape-tool/5413373862133760**/
// General Vars
var scene = 0;

/** Game Vars **/ 
var fade = 0;
// Key Stuffs
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];

// Character Stuff
var charSpeed = 1; 
var charX = 0;
var charY = 450;
var charW = 20;
var charH = 40;

// ColStuff
var hardY = 0;
var charCollide = false;

// ADDED THESE VARIABLES
var charYVel = 0;
var charYAcc = 0;
var gravity = 0.09;
var charJumped = false;
var charJumpValue = -1.84;

/** Important Functions **/

var newZealand = function(x, y, s){
noStroke();
fill(0, 255, 77);
pushMatrix();
translate(-80 + x, 200 + y);
// Bottom Part
pushMatrix();
translate(-80, 200);
beginShape();
vertex(106,289,89,310);
vertex(86,315,105,331);
vertex(105,331,121,325);
vertex(121,325,123,326);
vertex(127,339,127,339);
vertex(149,336,157,330);
vertex(169,319,172,303);
vertex(172,302,179,285);
vertex(179,285,179,285);
vertex(186,277,186,277);
vertex(198,271,198,271);
vertex(207,269,207,269);
vertex(222,265,222,265);
vertex(230,251,243,251);
vertex(243,251,238,241);
vertex(238,241,238,241);
vertex(244,229,253,222);
vertex(253,222,268,218);
vertex(266,209,266,190);
vertex(266,190,280,175);
vertex(280,175,280,161);
vertex(280,161,273,151);
vertex(273,151,272,136);
vertex(272,136,272,136);
vertex(262,126,262,126);
vertex(253,121,245,134);
vertex(245,134,245,134);
vertex(236,125,236,125);
vertex(232,121,224,115);
vertex(224,115,209,120);
vertex(209,120,205,128);
vertex(205,128,202,137);
vertex(202,137,195,142);
vertex(186,143,179,149);
vertex(181,154,181,154);
vertex(181,154,181,160);
vertex(181,160,181,168);
vertex(181,168,179,178);
vertex(179,178,170,181);
vertex(170,181,159,188);
vertex(159,188,154,196);
vertex(154,196,143,208);
vertex(143,208,143,208);
vertex(132,217,124,220);
vertex(124,220,124,220);
vertex(124,220,111,229);
vertex(111,229,104,236);
vertex(104,236,105,251);
vertex(105,251,104,270);
vertex(104,270,106,289);
vertex(106,289,41,183);
endShape();
popMatrix();

// Top part
beginShape();
translate(-25, 60);
vertex(218,229,218,229);
vertex(218,229,218,229);
vertex(232,231,232,231);
vertex(238,234,238,234);
vertex(248,232,248,232);
vertex(255,232,255,232);
vertex(261,238,261,238);
vertex(261,243,259,248);
vertex(259,248,252,254);
vertex(252,254,246,258);
vertex(246,258,241,265);
vertex(241,265,251,268);
vertex(251,268,256,264);
vertex(256,264,258,274);
vertex(258,274,270,270);
vertex(272,265,272,265);
vertex(280,254,280,254);
vertex(279,247,279,247);
vertex(282,238,282,238);
vertex(289,230,289,230);
vertex(298,225,298,225);
vertex(305,220,305,220);
vertex(319,204,319,204);
vertex(320,193,320,193);
vertex(320,185,320,185);
vertex(313,175,313,175);
vertex(313,170,321,160);
vertex(321,160,330,149);
vertex(331,156,350,145);
vertex(350,145,350,133);
vertex(350,133,350,133);
vertex(350,133,362,122);
vertex(362,122,362,122);
vertex(362,122,364,114);
vertex(364,114,364,114);
vertex(364,114,365,101);
vertex(365,101,365,101);
vertex(365,101,363,96);
vertex(363,96,363,96);
vertex(363,96,357,95);
vertex(357,95,354,96);
vertex(354,96,348,100);
vertex(348,100,343,103);
vertex(343,103,335,115);
vertex(335,115,333,118);
vertex(333,118,321,116);
vertex(321,116,313,100);
vertex(313,100,313,100);
vertex(313,100,308,92);
vertex(308,92,308,92);
vertex(308,92,301,84);
vertex(301,84,295,86);
vertex(295,86,295,89);
vertex(295,89,295,94);
vertex(295,94,295,94);
vertex(295,94,293,105);
vertex(293,105,293,105);
vertex(293,105,286,105);
vertex(286,105,286,105);
vertex(286,105,278,95);
vertex(278,95,278,95);
vertex(278,95,270,86);
vertex(270,86,263,83);
vertex(263,83,254,69);
vertex(254,69,262,52);
vertex(262,52,250,43);
vertex(250,43,251,26);
vertex(251,26,236,13);
vertex(236,13,223,16);
vertex(223,16,206,4);
vertex(206,4,222,17);
vertex(222,17,219,18);
vertex(219,18,214,21);
vertex(214,21,212,29);
vertex(212,29,215,35);
vertex(215,35,223,44);
vertex(223,44,224,50);
vertex(224,50,232,56);
vertex(232,56,237,69);
vertex(237,69,246,76);
vertex(246,76,254,92);
vertex(254,92,266,108);
vertex(266,108,267,114);
vertex(267,114,262,122);
vertex(262,122,251,125);
vertex(251,125,247,131);
vertex(247,131,243,137);
vertex(243,137,236,150);
vertex(236,150,234,152);
vertex(234,152,228,156);
vertex(228,156,220,158);
vertex(220,158,213,168);
vertex(213,168,214,180);
vertex(214,180,206,190);
vertex(206,190,206,201);
vertex(206,201,213,206);
vertex(213,206,208,213);
vertex(208,213,193,215);
vertex(193,215,188,220);
vertex(188,220,189,225);
vertex(189,225,194,225);
vertex(194,225,207,225);
vertex(207,225,218,228);
vertex(218,228,121,303);
endShape();
popMatrix();

};

var Btn = function(x, y, w, h, goToScene, r, g, b, textR, textG, textB, textS, t, xOffset){
    
this.x = x;
this.y = y;
this.w = w;
this.h = h;
this.goToScene = goToScene;
this.r = r;
this.g = g;
this.b = b;
this.t = t;



Btn.prototype.click = function() {
    if (mouseIsPressed && mouseX >= this.x && mouseX <= this.x + this.w && mouseY <= this.y + this.h && mouseY >= this.y){
   scene = this.goToScene;
}
};

Btn.prototype.draw = function() {
    textMode(CENTER);
    fill(r, g, b);
    rect(this.x, this.y, this.w, this.h);
    fill(textR, textG, textB);
    textSize(textS);
    text(t, x + xOffset, y + (h/2)+(textS/4));
};

};

var col = function(colX, colY, colW, colH){
this.colX = colX;
this.colY = colY;
this.colW = colW;
this.colH = colH;

col.prototype.draw = function() {
    fill(84, 84, 84);
    rect(this.colX, this.colY, this.colW, this.colH);
};
col.prototype.collide = function() {
    
    // TOP
    if (charY + charH >= this.colY &&  charY + charH <= this.colY + charH/4 &&  charX + charW >= colX && charX <= colX + this.colW){
        charY = this.colY - charH;
        charYVel = 0;
        if (charJumped) {charJumped = false;}
        charCollide = true;
    } else {
        charSpeed = 2;
        charCollide = false;
    }
    // Bottom
    if (charY >= this.colY + this.colH - charSpeed && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
        charY = this.colY + this.colH+charSpeed;
        
        
       
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= this.colX &&  charX + charW <= this.colX + charSpeed &&  charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX - charW;
        
    } else {
        charSpeed = 2;
    }
    // Right
    if (charX >= this.colX + this.colW - charSpeed && charX <= this.colX + this.colW && charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX + this.colW+charSpeed;
       
    } else {
        charSpeed = 2;
    }
};

};



/** Calling Functions **/
// Play Button var in the first Screen
var playButton = new Btn(width/2 - 100, height/2, 200, 50, 1, 255, 255, 255, 0, 0, 0, 50, "Play", 55);  


draw = function() {
    background(0, 38, 255);
    // New Zealand
    newZealand(200, -200, 1);
    // Play button
    playButton.click();
    playButton.draw();
    // Scene 1: Game
    if (scene === 1){
        background(171, 171, 171);
        // Let's begin!
        keyPressed = function() {keys[keyCode] = true;};
    keyReleased = function(){keys[keyCode] = false;};

    // Movement Ifs
    
    if (keys[UP] === true) {
        upPressed = true;
    } else {
        upPressed = false;
    }
    
    if (keys[DOWN] === true) {
         downPressed = true;
    } else {
        downPressed = false;
    }
    
    if (keys[LEFT] === true) {
        leftPressed = true;
    } else {
        leftPressed = false;
    }
    
    if (keys[RIGHT] === true) {
        rightPressed = true;
    } else {
        rightPressed = false;
    }
    
    // Movement
    if (upPressed === true){
        if (!charJumped) {
            charYAcc = charJumpValue;
            charJumped = true;
        }
    }
    charYVel += charYAcc;
    charYVel += gravity;
    if (charYVel >= 5.5){
        charYVel = 5.5;
    }
    if (charYVel <= -5.5){
        charYVel = -5.5;
    }

    charYVel += charYAcc;
    charYAcc *= 0;
   
    charY += charYVel;

    if (rightPressed === true){
        charX += charSpeed;
    }
    if (leftPressed === true){
        charX -= charSpeed;
    }
    
        // Character
        fill(0, 0, 0);
        rect(charX, charY, charW, charH);
        
        // Collsion Stuff
var colArray = [0 - charX, 590 + hardY, 150, 10, 200 - charX, 590 + hardY, 150, 10, 450 - charX, 590 + hardY, 200, 10, 680 - charX, 550 + hardY, 50, 20, 700 - charX, 500 + hardY, 50, 20, 600 - charX, 440 + hardY, 50, 20, 700 - charX, 390 + hardY, 50, 20, 875 - charX, 310 + hardY, 40, 10, 800 - charX, 250 + hardY, 40, 10,800 - charX, 185 + hardY, 40, 10, 800 - charX, 120 + hardY, 40, 10, 800 - charX, 80 + hardY, 40, 10, 650 - charX, 20 + hardY, 40, 10, 550 - charX, 0 + hardY, 40, 10, 480 - charX, -60 + hardY, 40, 50, 300 - charX, -50 + hardY, 15, 50, 150 - charX, -50 + hardY, 15, 50, 77 - charX, -50 + hardY, -1, 121];

    // Begin Hardness
    if (charY <= 40){
        hardY++;
    }
    
    // Stops from going all the way down
    if (charY >= 560){
        Program.restart();
    }
    
        // Collision loop
        for (var i = 0; i <= colArray.length; i += 4){
            var col3 = new col(colArray[0 + i], colArray[1 + i], colArray[2 + i], colArray[3 + i]);
        col3.draw();
        col3.collide();
        
        }
        
        // Put at the end
        fill(0, 0, 0, 255 - fade);
        rect(0, 0, width, height);
        fade += 2;
    }
};
