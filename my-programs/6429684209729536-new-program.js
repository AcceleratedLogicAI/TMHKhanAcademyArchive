// jshint esnext:true
// Started 9/12/24
/**
Most graphics made with my shape tool:
https://www.khanacademy.org/computer-programming/shape-tool/5413373862133760**/
// General Vars
var scene = 0;
var txt = ["Arrow keys to move, the collisions are glitchy on purpose...", "There was a war...", "The Elders Came from the sky and destroyed all forms of \n physics", "Humanity was doomed from the start", "They hid underground", "But you must go up", "You must open the gate", "'Why?' You ask.", "Because I said so", "Open the gate young one"];
// Fade Stuffs
var fade = 0;
var fade1 = 1200;

/** Game Vars **/ 

// Key Stuffs
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];

// Character Stuff
var charSpeed = 1; 
var charX = 0;
var charY = 300;
var charW = 20;
var charH = 40;

// ColStuff
var hardY = 0;
var charCollide = false;

// Scene 2 Variables
var scene2CharY = 0;

// ADDED THESE VARIABLES (1001programmer1001)
var charYVel = 0;
var charYAcc = 0;
var gravity = 0.09;
var charJumped = false;
var charJumpValue = -1.84;





/** Important Functions **/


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
    noStroke();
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
    fill(102, 102, 102);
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
    if (charY >= this.colY + this.colH && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
        charY = this.colY + this.colH+charSpeed;
        
        
       
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= this.colX &&  charX + charW/2 <= this.colX + charSpeed &&  charY + charH >= this.colY && charY <= this.colY + this.colH){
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
var playButton = new Btn(width/2 - 100, height/2, 200, 50, 1, 73, 109, 231, 0, 0, 0, 50, "Play", 55);  


draw = function() {
    background(184, 184, 184);

noStroke();

// Volcano    Base (SHAPE TOOL)
pushMatrix();
translate(-70, -100);
scale(2);
fill(94, 87, 87);
beginShape();
vertex(27.4444580078125,375.93316650390625,27.4444580078125,375.93316650390625);
vertex(369.09033203125,377.4329833984375,369.09033203125,377.4329833984375);
vertex(279.9290771484375,237.781494140625,279.9290771484375,237.781494140625);
vertex(259.4302978515625,229.44906616210938,259.4302978515625,229.44906616210938);
vertex(221.2659912109375,144.45828247070312,221.2659912109375,144.45828247070312);
vertex(134.93792724609375,150.624267578125,134.93792724609375,150.624267578125);
vertex(105.439697265625,214.28402709960938,105.439697265625,214.28402709960938);
vertex(86.774169921875,231.615478515625,86.774169921875,231.615478515625);
vertex(32.4442138671875,377.4329833984375,32.4442138671875,377.4329833984375);
endShape();
// Lava
fill(255, 132, 0, 240);
beginShape();
vertex(198, 145);
bezierVertex(189, 187, 254, 381, 222, 145); // First Time in over 2 years
endShape();
beginShape();
vertex(164, 145);
bezierVertex(152, 195, 192, 392, 193, 145); // Second Time in over 2 years
endShape();
beginShape();
vertex(134, 147.5);
bezierVertex(130, 195, 138, 396, 159, 150); // Third Time in over 2 years
endShape();
popMatrix();
// The (SHAPE TOOl)
pushMatrix();
translate(20, -100);
stroke(0, 0, 0);
strokeWeight(5);
line(48,133,46,227);
line(20,129,61,132);
line(87,136,83,226);
line(87,198,120,201);
line(121,199,123,220);
line(152,198,139,199);
line(136,220,138,197);
line(155,219,137,219);
line(140,206,151,206);
line(151,196,154,203);
popMatrix();
pushMatrix();
translate(150, -135);
line(54,182,59,252);
line(86,251,58,252);
line(58,227,85,224);
line(53,181,79,180);
line(98,181,100,252);
line(100,252,121,252);
line(132,250,126,185);
line(126,185,153,203);
line(153,204,134,245);
line(169,187,171,259);
line(171,259,204,259);
line(170,233,200,233);
line(172,192,205,192);
line(222,257,219,193);
line(219,193,248,206);
line(248,206,220,224);
line(220,224,244,259);
line(270,199,287,264);
line(287,264,299,240);
line(299,240,309,258);
line(309,258,325,206);
line(328,262,342,212);
line(342,212,353,254);
line(337,239,348,239);
line(373,244,370,211);
line(370,211,391,229);
line(371,242,394,229);
line(371,245,372,262);
line(376,243,389,257);
line(353,254,357,266);
strokeWeight(fade1);
fade1 -= 10;
popMatrix();
    // Play button
    playButton.click();
    playButton.draw();
    // Scene 1: Game
    if (scene === 1){
        // Background
        background(128, 128, 128);
        strokeWeight(1);
        stroke(0, 0, 0);
        line(155, 250, 40, 20);
        line(230, 250, 450, 300);
        line(260, 300, 250, 370);
        noStroke();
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
// jshint esnext:true
// Started 9/12/24
/**
Most graphics made with my shape tool:
https://www.khanacademy.org/computer-programming/shape-tool/5413373862133760**/
// General Vars
var scene = 0;
var txt = ["Arrow keys to move, the collisions are glitchy on purpose...", "There was a war...", "The Elders Came from the sky and destroyed all forms of \n physics", "Humanity was doomed from the start", "They hid underground", "But you must go up", "You must open the gate", "'Why?' You ask.", "Because I said so", "Open the gate young one"];
// Fade Stuffs
var fade = 0;
var fade1 = 1200;

/** Game Vars **/ 

// Key Stuffs
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];

// Character Stuff
var charSpeed = 1; 
var charX = 0;
var charY = 300;
var charW = 20;
var charH = 40;

// ColStuff
var hardY = 0;
var charCollide = false;

// Scene 2 Variables
var scene2CharY = 0;

// ADDED THESE VARIABLES (1001programmer1001)
var charYVel = 0;
var charYAcc = 0;
var gravity = 0.09;
var charJumped = false;
var charJumpValue = -1.84;





/** Important Functions **/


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
    noStroke();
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
    fill(102, 102, 102);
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
    if (charY >= this.colY + this.colH && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
        charY = this.colY + this.colH+charSpeed;
        
        
       
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= this.colX &&  charX + charW/2 <= this.colX + charSpeed &&  charY + charH >= this.colY && charY <= this.colY + this.colH){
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
var playButton = new Btn(width/2 - 100, height/2, 200, 50, 1, 73, 109, 231, 0, 0, 0, 50, "Play", 55);  


draw = function() {
    background(184, 184, 184);

noStroke();

// Volcano    Base (SHAPE TOOL)
pushMatrix();
translate(-70, -100);
scale(2);
fill(94, 87, 87);
beginShape();
vertex(27.4444580078125,375.93316650390625,27.4444580078125,375.93316650390625);
vertex(369.09033203125,377.4329833984375,369.09033203125,377.4329833984375);
vertex(279.9290771484375,237.781494140625,279.9290771484375,237.781494140625);
vertex(259.4302978515625,229.44906616210938,259.4302978515625,229.44906616210938);
vertex(221.2659912109375,144.45828247070312,221.2659912109375,144.45828247070312);
vertex(134.93792724609375,150.624267578125,134.93792724609375,150.624267578125);
vertex(105.439697265625,214.28402709960938,105.439697265625,214.28402709960938);
vertex(86.774169921875,231.615478515625,86.774169921875,231.615478515625);
vertex(32.4442138671875,377.4329833984375,32.4442138671875,377.4329833984375);
endShape();
// Lava
fill(255, 132, 0, 240);
beginShape();
vertex(198, 145);
bezierVertex(189, 187, 254, 381, 222, 145); // First Time in over 2 years
endShape();
beginShape();
vertex(164, 145);
bezierVertex(152, 195, 192, 392, 193, 145); // Second Time in over 2 years
endShape();
beginShape();
vertex(134, 147.5);
bezierVertex(130, 195, 138, 396, 159, 150); // Third Time in over 2 years
endShape();
popMatrix();
// The (SHAPE TOOl)
pushMatrix();
translate(20, -100);
stroke(0, 0, 0);
strokeWeight(5);
line(48,133,46,227);
line(20,129,61,132);
line(87,136,83,226);
line(87,198,120,201);
line(121,199,123,220);
line(152,198,139,199);
line(136,220,138,197);
line(155,219,137,219);
line(140,206,151,206);
line(151,196,154,203);
popMatrix();
pushMatrix();
translate(150, -135);
line(54,182,59,252);
line(86,251,58,252);
line(58,227,85,224);
line(53,181,79,180);
line(98,181,100,252);
line(100,252,121,252);
line(132,250,126,185);
line(126,185,153,203);
line(153,204,134,245);
line(169,187,171,259);
line(171,259,204,259);
line(170,233,200,233);
line(172,192,205,192);
line(222,257,219,193);
line(219,193,248,206);
line(248,206,220,224);
line(220,224,244,259);
line(270,199,287,264);
line(287,264,299,240);
line(299,240,309,258);
line(309,258,325,206);
line(328,262,342,212);
line(342,212,353,254);
line(337,239,348,239);
line(373,244,370,211);
line(370,211,391,229);
line(371,242,394,229);
line(371,245,372,262);
line(376,243,389,257);
line(353,254,357,266);
strokeWeight(fade1);
fade1 -= 10;
popMatrix();
    // Play button
    playButton.click();
    playButton.draw();
    // Scene 1: Game
    if (scene === 1){
        // Background
        background(128, 128, 128);
        strokeWeight(1);
        stroke(0, 0, 0);
        line(155, 250, 40, 20);
        line(230, 250, 450, 300);
        line(260, 300, 250, 370);
        noStroke();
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
var colArray = [];
    // Going Up
    if (charY <= 100){
        hardY += 1.5;
    }
    // Dying
    if (charY >= 560 ){
        Program.restart();
    }
    // "Winning"
    if (hardY > 2600){
    scene = 2;
    }

    fill(171, 171, 171);
  
    textSize(20);
    for (var i1 = 0; i1 <= txt.length * 550; i1++){
    text(txt[i1], 50, 200 + hardY * 2 - i1 * 550);}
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
    // Scene 2: "Win"
    if (scene === 2){
        background(214, 214, 214);

        // Little Char
        rect(230, 230 - scene2CharY, 10, 20);
        scene2CharY++;
        text("NOOOOOOOOOOOOOO  OOOOpe get wrecked boi".substring(0, scene2CharY/4), 0, 50);
        // Volcano    Base (SHAPE TOOL)
pushMatrix();
translate(70, 100);
scale(1);
fill(94, 87, 87);
beginShape();
vertex(27.4444580078125,375.93316650390625,27.4444580078125,375.93316650390625);
vertex(369.09033203125,377.4329833984375,369.09033203125,377.4329833984375);
vertex(279.9290771484375,237.781494140625,279.9290771484375,237.781494140625);
vertex(259.4302978515625,229.44906616210938,259.4302978515625,229.44906616210938);
vertex(221.2659912109375,144.45828247070312,221.2659912109375,144.45828247070312);
vertex(134.93792724609375,150.624267578125,134.93792724609375,150.624267578125);
vertex(105.439697265625,214.28402709960938,105.439697265625,214.28402709960938);
vertex(86.774169921875,231.615478515625,86.774169921875,231.615478515625);
vertex(32.4442138671875,377.4329833984375,32.4442138671875,377.4329833984375);
endShape();

popMatrix();
    }
};

    // Going Up
    if (charY <= 100){
        hardY += 1.5;
    }
    // Dying
    if (charY >= 560 ){
        Program.restart();
    }
    // "Winning"
    if (hardY > 2600){
    scene = 2;
    }

    fill(171, 171, 171);
  
    textSize(20);
    for (var i1 = 0; i1 <= txt.length * 550; i1++){
    text(txt[i1], 50, 200 + hardY * 2 - i1 * 550);}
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
    // Scene 2: "Win"
    if (scene === 2){
        background(214, 214, 214);

        // Little Char
        rect(230, 230 - scene2CharY, 10, 20);
        scene2CharY++;
        text("NOOOOOOOOOOOOOO  OOOOpe get wrecked boi".substring(0, scene2CharY/4), 0, 50);
        // Volcano    Base (SHAPE TOOL)
pushMatrix();
translate(70, 100);
scale(1);
fill(94, 87, 87);
beginShape();
vertex(27.4444580078125,375.93316650390625,27.4444580078125,375.93316650390625);
vertex(369.09033203125,377.4329833984375,369.09033203125,377.4329833984375);
vertex(279.9290771484375,237.781494140625,279.9290771484375,237.781494140625);
vertex(259.4302978515625,229.44906616210938,259.4302978515625,229.44906616210938);
vertex(221.2659912109375,144.45828247070312,221.2659912109375,144.45828247070312);
vertex(134.93792724609375,150.624267578125,134.93792724609375,150.624267578125);
vertex(105.439697265625,214.28402709960938,105.439697265625,214.28402709960938);
vertex(86.774169921875,231.615478515625,86.774169921875,231.615478515625);
vertex(32.4442138671875,377.4329833984375,32.4442138671875,377.4329833984375);
endShape();

popMatrix();
    }
};
