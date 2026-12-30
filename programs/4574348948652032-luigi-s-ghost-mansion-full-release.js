
/**
 
Luigis Ghost Mansion

-Features Adaptive AI ghosts 
-Dynamic Light simulation.
-Jumpscares and Spooky stuff


Credits{
CheatCode Studios();  (Developer)
Ace Rogers ();  (Furniture Graphic Designs)
Copilot     (Typos, Bug Patches, Storyline)
}

Enjoy!

**/



//Variables
var playerX = 0;
var playerY = 0;
var scene = 0;
var Ghosts = 1;
var nextLightningTime = millis() + random(30000, 60000); 
var lightStrike = false;
var lightStrikeStart = 0;
var flashActive = false;

var timeRemaining = {
  minutes: 0,
  seconds: 0
};
var TIMEUP = false;
var startTime = null; 
var interval = 0;

var AIState = "wander";

function drawBanner(x, y, w, h, stripeSpacing, stripeAngle) {
    if (Ghosts !== 4){
  pushMatrix();
  translate(x, y);
  rotate(radians(stripeAngle));

 
  strokeWeight(3);
  
 stroke(89,0,80);
  fill(181, 0, 181);
  rect(0, 0, w+1500, h);

  stroke(89, 0, 80);
  for (var i = -w; i < w + h; i += stripeSpacing) {
    line(i + h-100, -h+26, i-100, h-25); 
  }

  popMatrix();
    }else{
        pushMatrix();
  translate(x, y);
  rotate(radians(stripeAngle));


  strokeWeight(3);
  
 stroke(247, 255, 0);
  fill(255, 255, 255);
  rect(0, 0, w+1500, h);

  stroke(97, 97, 97,10);
  for (var i = -w; i < w + h; i += stripeSpacing) {
    line(i + h-100, -h+26, i-100, h-25);
  }

  popMatrix(); 
    }
}

var timeLeft = function() {
  if (scene === 3) {
   
    if (startTime === null) {
     
      if (Ghosts === 1) {
        interval = 1000 * 60 * 5; 
      } else if (Ghosts === 2) {
        interval = (1000 * 60 * 7.5); 
      } else if (Ghosts === 3) {
        interval = 1000 * 60 * 10; 
        
      }
 else if (Ghosts === 4) {
        interval = 1000 * 60 * 15; 
      }
      startTime = millis();
    }

    var left = interval - (millis() - startTime);
    if (left <= 0) {
      left = 0;
      TIMEUP = true;
    }

    var seconds = Math.floor(left / 1000);
    var minutes = Math.floor(seconds / 60);
    seconds = seconds % 60;

    timeRemaining.minutes = minutes;
    timeRemaining.seconds = seconds;

    return minutes + ":" + (seconds < 10 ? '0' : '') + seconds;
  } else {
    return "--:--";
  }
};



{
      var aiX = 20;
var aiY = 12; 
 
 
 
 
 
 
 
    var GhostBurn = false;

var clicked = false;
var battery = 100;
var Battimer = 100;
var minutes = 3;
var seconds = 0;
var ToggleF = true;
var FlashX2 = 0;
var FlashY2 = 0;
var LobbyLight = true;
var LDown = true;
var LRight = false;
var LUp = false;
var Lleft = false;
var CDown = false;
var CUp = false;
var Cleft = false;
var Cright = false;
var activeKey = 'down'; 

var W = width;
var H = height;
var W2 = width/2;
var H2 = height/2;

var FlashX = 360;
var FlashY = 200;
var GLOBALCHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()';
var Cabinetx = 180;
var Cabinety = 180;
var Cangle = 90;



var origin = {Cabinetx: Cabinetx + 20, Cabinety: Cabinety + 20};
var offset = {Cabinetx: Cabinetx - origin.x, Cabinety: Cabinety - origin.y};
var keys = [];

var keyPressed = function(){
    keys[keyCode] = 1;
  
    if (keyCode === RIGHT){
 LUp = false;
    LDown = false;
    Lleft = false;
    LRight = true;
   

}
if (keyCode === LEFT){
  
   LUp = false;
    LDown = false;
    Lleft = true;
    LRight = false;
  

}
if (keyCode === DOWN){
  
   LUp = false;
    LDown = true;
    Lleft = false;
    LRight = false;
    
}
if (keyCode === UP){
 

    LUp = true;
    LDown = false;
    Lleft = false;
    LRight = false;
    
   
}
    if (keyCode === LEFT) {
        activeKey = 'left';
    }
    if (keyCode === DOWN) {
        activeKey = 'down';
    }
    if (keyCode === UP) {
        activeKey = 'up';
    }
    if (keyCode === RIGHT) {
        activeKey = 'right';
    }
    if (keyCode === 32){
        if (ToggleF === true && battery>=1){
        ToggleF = false;
        playSound(getSound("rpg/metal-clink"));
        }else if (ToggleF === false){
            ToggleF = true;
     playSound(getSound("rpg/metal-clink"));
        }
    }
};

var keyReleased = function(){
    keys[keyCode] = 0;
    
  
};
var cols = 27;
var rows = 16; 
var ghostX = 20;
var ghostY = 12; 

var targetX = ghostX; 
var targetY = ghostY; 
var cellSize = 28.5; 
var posX = ghostX * cellSize;
var posY = ghostY * cellSize; 

var speed = 8; 
var frameCount = 0; 
var moveDelay = 3; 
var teleportChance = 16; 
var glideSteps = 100; 

var redGoobX = 1;
var redGoobY = 13;
var redGoobPosX = redGoobX * cellSize;
var redGoobPosY = redGoobY * cellSize;

var redGoobTargetX = redGoobX;
var redGoobTargetY = redGoobY;
var redGoobPath = [];
var redGoobPathIndex = 0;

var redGoobBurning = false;
var redGoobHP = 100;
var redGoobLastDamageTime = 0;

var redGoobExposed = false;
var redGoobExposedStartTime = 0;

var redGoobState = "wander";
var redGoobStunStartTime = 0;
var redGoobLastStunTime = 0;
var redGoobStunnedRecently = false;

var redGoobSpeed = 5;
var redTeleportChance = Math.max(1, Math.floor(teleportChance / 2));

var blueGoobX = 2;
var blueGoobY = 4;
var blueGoobPosX = 0;
var blueGoobPosY = 0;
var blueGoobTargetX = 0;
var blueGoobTargetY = 0;
var blueGoobPath = null;
var blueGoobPathIndex = 0;

var blueGoobState = "wander";
var blueGoobExposed = false;
var blueGoobExposedStartTime = 0;

var blueGoobBurning = false;
var blueGoobStunnedRecently = false;

var blueGoobHP = 100;

var blueGoobSpeed = 10;
var blueGoobBurnSpeed = 20;

var blueBurnTransition = 0;

var blueGoobStunStartTime = 0;
var blueGoobLastStunTime = 0;

var blueAiX = 0;
var blueAiY = 0;
var blueTeleportChance = 200;

var blueTargetX = blueGoobX;
var blueTargetY = blueGoobY;
var blueTeleporting = false;

var blueGoobLastDamageTime = 0;







var mapOffsetX = 0;
var mapOffsetY = 90;

var RedKill = false;
var blueKill = false;





var GhostPathFind = [
    "TTTTTTTTTTTTTTTTTTTTTTTTT",
    "T---TTT-TTTTTTTTTT---TT-T",
    "T-----T-TTT----TTT---TT-T",
    "T-------TTT----TTT--TTT-T",
    "T-----T-T--------T------T",
    "T-TTTTT-T--------T--TTT-T",
    "T-----T-----------------T",
    "T-----T-T--------TTT--TTT",
    "T--T----TTTT--TTTT-----TT",
    "T-----T-T-TT--TT-T--TT-TT",
    "T-----T-T-----------TT--T",
    "T-TTTTT-T--------T--TT--T",
    "T-------T--------T--TT--T",
    "T-TTTT--TTTT--TTTT--TT-TT",
    "T-TT-------------------TT",
    "TTTTTTTTTTTTTTTTTTTTTTTTT"
];


}

function getValidMoves(x, y) {
    var directions = [-1, 1, -cols, cols]; 
    var moves = [];
    
    for (var i = 0; i < directions.length; i++) {
        var newX = x + (directions[i] % cols);
        var newY = y + Math.floor(directions[i] / cols);
        
        if (newX >= 0 && newX < cols && newY >= 0 && newY < rows && GhostPathFind[newY].charAt(newX) === '-') {
            moves.push(newY * cols + newX);
        }
    }
    return moves;
}

function getAllValidPositions() {
    var positions = [];
    for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
            if (GhostPathFind[y].charAt(x) === '-') {
                positions.push({ x: x, y: y });
            }
        }
    }
    return positions;
}


var burnTransition = 0; 
var redBurnTransition = 0;
var burnSpeed = 0.05;


function lerpColorSimple(c1, c2, t) {
  return [
    c1[0] + (c2[0] - c1[0]) * t,
    c1[1] + (c2[1] - c1[1]) * t,
    c1[2] + (c2[2] - c1[2]) * t
  ];
}


function SmokeParticle(x, y) {
  this.x = x;
  this.y = y;
  this.alpha = 155;     
  this.size = random(5, 10);
  this.speedY = random(0.5, 1.5);
  this.speedX = random(-0.3, 0.3);
}

SmokeParticle.prototype.update = function() {
  this.y -= this.speedY;  
  this.x += this.speedX; 
  this.alpha -= 3;       
};

SmokeParticle.prototype.isDead = function() {
  return this.alpha <= 0;
};

SmokeParticle.prototype.draw = function() {
  noStroke();
  fill(99, 49, 49,this.alpha);
  ellipse(this.x, this.y, this.size, this.size);
};





{

var YellowGoob = function(x, y, s) {
     if (AIState !== "dead"){
  pushMatrix();
  translate(x, y);
  scale(s);
  
  var red = [255, 0, 0];
  
  var c1 = lerpColorSimple([201, 147, 0], red, burnTransition);
  fill(c1[0], c1[1], c1[2]);
  ellipse(0, -30, 15, 20);
  
  c1 = lerpColorSimple([222, 163, 0], red, burnTransition);
  fill(c1[0], c1[1], c1[2]);
  ellipse(0, -10, 30, 45);
  
  c1 = lerpColorSimple([255, 187, 0], red, burnTransition);
  fill(c1[0], c1[1], c1[2]);
  ellipse(0, 0, 40, 40);
  ellipse(0, -16, 20, 20);
  

  fill(c1[0], c1[1], c1[2]);
  rect(-25, -10, 53, 10, 10);
  rect(-30, -10, 7, 40, 10);
  rect(25, -10, 7, 40, 10);
  
  ellipse(-26, 30, 15, 20);
  ellipse(29, 30, 15, 20);
  
  fill(251, 255, 0); 
  
  ellipse(-7, 0, 10, 15);
  ellipse(7, 0, 10, 15);
  
  fill(84, 0, 0);
  arc(0, 10, 30, 15, 1, 180);
  
  fill(c1[0], c1[1], c1[2]);
  arc(0, 5, 35, 17, 1, 180);
  
  fill(c1[0], c1[1], c1[2], 10);
  ellipse(0, 0, 100, 100);
  ellipse(0, 0, 150, 150);
  
  popMatrix();
     }
};
var RedGoob = function(x, y, s, burnTransition) {
    if (redGoobState !== "dead"){
  pushMatrix();
  translate(x, y);
  scale(s);

  var alphaFade = 255 * (1 - redBurnTransition);


  fill(196, 0, 0, alphaFade);
  rect(-25, -20, 50, 30);

  fill(255, 0, 0, alphaFade);
  rect(-25, 0, 50, 30);


  fill(255, 255, 255, alphaFade);
  ellipse(-10, 17, 10, 10);
  ellipse(8, 17, 10, 10);


  fill(255, 255, 255, alphaFade);
  rect(-21, 24, 40, 5, 10);

 
  noFill();
  stroke(255, 0, 0, alphaFade);
  strokeWeight(10);
  arc(25, 34, 30, 40, 270, 400);   
  arc(-15, 34, 50, 50, 150, 250);  

  fill(255, 0, 0, alphaFade);
  stroke(207, 0, 0, alphaFade);
  strokeWeight(3);
  arc(0, 9, 40, 10, 1, 180); 
  noStroke();

 
  fill(255, 0, 0, alphaFade * 0.12);
  ellipse(0, 0, 100, 100);
  ellipse(0, 0, 150, 150);

  popMatrix();
    }
};

var BlueGoob = function(x, y, s) {
     if (blueGoobState !== "dead"){
    pushMatrix();
    translate(x, y);
    scale(s);
    if (blueGoobState !== "stun"){
    fill(0, 116, 199);
    }else{
        fill(255, 255, 255);
    }
    ellipse(0, -30, 15, 20);
  if (blueGoobState !== "stun"){
    fill(0, 116, 199);
    }else{
        fill(255, 255, 255);
    }
    ellipse(0, -10, 30, 45);
     if (blueGoobState !== "stun"){
    fill(0, 163, 199);
    }else{
        fill(255, 255, 255);
    }
    ellipse(0, 0, 40, 40);
    ellipse(0, -16, 20, 20);
    rect(-25, -10, 53, 10, 10);
    rect(-30, -10, 7, 40, 10);
    rect(25, -10, 7, 40, 10);
    ellipse(-26, 30, 15, 20);
    ellipse(29, 30, 15, 20);
    if (blueGoobState !== "stun"){
    fill(212, 238, 255);
    }else{
    fill(0, 163, 199);
    }
    ellipse(-7, 0, 10, 15);
    ellipse(7, 0, 10, 15);
    if (blueGoobState !== "stun"){
    fill(212, 238, 255);
    }else{
    fill(0, 163, 199);
    }
    arc(0, 10, 30, 15, 1, 180); 
    if (blueGoobState !== "stun"){
    fill(0, 163, 199);
    }else{
        fill(255, 255, 255);
    }
    arc(0, 5, 35, 17, 1, 180);
     if (blueGoobState !== "stun"){
fill(133, 166, 255, 30);
    }else{
        fill(255, 255, 255,30);
    }
    
    ellipse(0, 0, 100, 100);
    ellipse(0, 0, 150, 150);
    
    popMatrix();
     }
};

var KingBoo = function(x,y){
     if (redGoobState !== "dead"){
pushMatrix();
translate(x,y);
strokeWeight(6);
stroke(228, 13, 252,100);
fill(212, 212, 212);
ellipse(0,-25,20,20);
fill(163, 0, 166);
ellipse(1,-36,26,10);
fill(255, 200, 0);
rect(-13,-35,27,10);
textSize(31);
text("W",-14,-17);
fill(235, 235, 235);
ellipse(0,0,80,20);
fill(255, 255, 255);
ellipse(0,0,60,60);
noStroke();
fill(0, 0, 0);
  arc(0, -14, 40, 33, 1, 180);
  fill(255, 0, 251);
  ellipse(8,-10,10,15);
  ellipse(-8,-10,10,15);
  fill(255, 255, 255);
  ellipse(-10,-15,25,10);
  ellipse(10,-15,25,10);
  fill(0, 0, 0);
    arc(0, 5, 40, 40, 1, 180);  
      fill(255, 255, 255);
    arc(0, 5, 35, 11, 1, 180); 
    pushMatrix();
    translate(-200,-202);
triangle(192, 216, 202, 208, 188, 206); 
triangle(209, 216, 197, 208, 212, 205); 
triangle(216, 215, 220, 203, 212, 205); 
pushMatrix();
translate(-32,0);
triangle(216, 215, 220, 203, 212, 205); 
popMatrix();
popMatrix();
    fill(217, 3, 185);
    ellipse(0,25,15,20);
  
popMatrix();
}
};

var wallpaper = function (x, y, w, h) {
    pushMatrix();
        translate(x, y);
        
        noStroke();
        fill(0, 200, 100);
        rect(0, 0, w, h / 2);
        
        for (var i = 1; i < w - 1; i += w / 20) {
            
            stroke(0, 150, 75);
            strokeWeight(2);
            line(i, 1, i, h / 2 - 1);
            
            noStroke();
            fill(0, 150, 75);
            for (var j = 0; j < h / 2 - 12; j += h / 10) {
                pushMatrix();
                    translate(i + w / 40, j + 5);
                    scale(0.3);
                    
                    noStroke();
                    beginShape();
                    vertex(0, 0);
                    bezierVertex(4, 15, 13, 12, 5, 20);
                    bezierVertex(10, 26, 13, 17, 13, 20);
                    bezierVertex(16, 26, 3, 29, 0, 20);
                    bezierVertex(-3, 29, -16, 26, -13, 20);
                    bezierVertex(-13, 17, -10, 26, -5, 20);
                    bezierVertex(-13, 12, -4, 15, 0, 0);
                    endShape();
                    
                popMatrix();
            }
            
        }
        
        noStroke();
        fill(150, 100, 0);
        rect(0, h / 2, w, h / 2);
        
        stroke(100, 50, 0);
        line(1, h / 1.7, w - 1, h / 1.7);
        
        for (var i = 1; i < w - 1; i += 11) {
            
            line(i, h / 1.7, i, h - 1);
            
        }
        
        noStroke();
      
    popMatrix();
};
var wallpaper2 = function (x, y, w, h) {
    pushMatrix();
        translate(x, y);
        
        noStroke();
        fill(0, 200, 100);
        rect(0, 0, w, h / 2);
        
 strokeWeight(2);
        
        noStroke();
        fill(150, 100, 0);
        rect(0, h / 2, w, h / 2);
        
        stroke(100, 50, 0);
        line(1, h / 1.7, w - 1, h / 1.7);
        
        for (var i = 1; i < w - 1; i += 11) {
            
            line(i, h / 1.7, i, h - 1);
            
        }
        
        noStroke();
     
        
    popMatrix();
};
var cabinet = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        rectMode(CENTER);
        
        stroke(0);
        strokeWeight(1);
        fill(150, 75, 0);
        ellipse(-34, 85, 10, 10);
        ellipse(34, 85, 10, 10);
        rect(0, 0, 80, 160);
        quad(-42, -80, -46, -90, 47, -90, 43, -80);
        rect(0, 25, 86, 10);
        
        quad(-32, -102, -46, -90, 46, -90, 32, -102);
        
        // Left Upper Door {
        
        fill(150, 75, 0);
        rect(-17.5, -30, 35, 90);
        rect(-17.5, -30, 25, 80);
        
        // }
        
        // Right Upper Door {
        
        fill(150, 75, 0);
        rect(17.5, -30, 35, 90);
        rect(17.5, -30, 25, 80);
        
        // }
        
        // Top Drawer {
        
        fill(150, 75, 0);
        rect(0, 43, 70, 18);
        rect(0, 43, 64, 12);
        
        // }
        
        // Bottom Drawer {
        
        fill(150, 75, 0);
        rect(0, 66, 70, 18);
        rect(0, 66, 64, 12);
        
        // }
        
        // Shading {
        
        noStroke();
        for (var i = 100; i > 0; i -= 2) {
            
            fill(0, 20 - (1.5 * i));
            ellipse(-34 + (0.2 * i), 85 + (0.2 * i), 12 - (0.9 * i), 12 - (0.9 * i));
            ellipse(34 - (0.2 * i), 85 + (0.2 * i), 12 - (0.9 * i), 12 - (0.9 * i));
            
        }
        
        for (var i = 100; i > 0; i -= 2) {
            
            fill(0, 30 - (2.5 * i));
            rect(1, 25 + (0.5 * i), 89 - (0.9 * i), 12 - (0.9 * i));
            
        }
        
        for (var i = 100; i > 0; i -= 2) {
            
            fill(0, 30 - (3.5 * i));
            rect(-18, -30, 25 - (2.1 * i), 80 - (3.1 * i));
            rect(18, -30, 25 - (2.1 * i), 80 - (3.1 * i));
            
        }
        
        for (var i = 100; i > 0; i -= 2) {
            
            fill(0, 30 - (2.5 * i));
            rect(0, 43, 64 - (1.7 * i), 12 - (1.2 * i));
            rect(0, 67, 64 - (1.7 * i), 12 - (1.2 * i));
            
        }
        
        noFill();
        strokeWeight(1);
        for (var i = 0; i < 11; i++) {
            for (var j = 20; j > 0; j -= 5) {
                stroke(0, 60 - (1.2 * j));
                arc(-39 + i * 7.9, -81, 6.5, 10 - (0.3 * j), -179 + (3.5 * j), 0 - (3.5 * j));
            }
        }
        
        for (var i = 100; i > 0; i -= 2) {
            
            stroke(0, 35 - (2.5 * i));
            rect(-18, -30, 35 - (0.5 * i), 90 - (0.5 * i));
            rect(18, -30, 35 - (0.5 * i), 90 - (0.5 * i));
            
        }
        
        for (var i = 100; i > 0; i -= 2) {
            
            stroke(0, 40 - (4.5 * i));
            rect(0, 43, 70 - (0.5 * i), 18 - (0.5 * i));
            rect(0, 66, 70 - (0.5 * i), 18 - (0.5 * i));
            
        }
        
        // }
        
        // Knobs & Hinges {
        
        stroke(0);
        fill(225, 145, 0);
        ellipse(-20, 66, 6, 6);
        ellipse(20, 66, 6, 6);
        
        ellipse(-20, 43, 6, 6);
        ellipse(20, 43, 6, 6);
        
        ellipse(9, -28, 6, 6);
        
        ellipse(-9, -28, 6, 6);
        
        rect(35, 0, 2, 10, 10);
        rect(35, -60, 2, 10, 10);
        
        rect(-35, 0, 2, 10, 10);
        rect(-35, -60, 2, 10, 10);
        
        // }
        
        rectMode(CORNER);
        
    popMatrix();
};
var wp = get(0, 0, 275, 175);
}

function Button (x, y, w, h, txt, type, func) {
    /** This button function was made by Ace Rogers (@AmericanGuard) **/
    
    //  This is for the x position of the button
    this.x = x;
    
    // This is for the y position of the button
    this.y = y;
    
    // This is for the width of the button
    this.w = w;
    
    // This is for the height of the button
    this.h = h;
    
    // This is for the text on the button
    this.txt = txt;
    
    // This is for what type of button you want
    this.type = type;
    
    // This is for what happens after you click the button
    this.func = func;
    
    // This is for seeing if your mouse is over the button or not
    this.mouseOver = false;
    
    // This is for added size when you hover over the button on certain "onHover" types
    this.addedSize = 0;
    
    // This is for the arc that goes around the ellipse when hovered on if you have the "arc" as the onHover
    this.arc = 0;
    
    // This function is for displaying the button
    Button.prototype.display = function () {
        
        // This makes the rects be drawn at the center instead of the coner
        rectMode(CENTER);
        
        // This makes the text be drawn at the center instead of the coner
        textAlign(CENTER, CENTER);
        
        // These are the designs for the different types of buttons
        /** Design your own buttons in here! **/
        switch (this.type) {
            case "rect": {
                
                // The rectangle button
                noStroke();
                stroke(255, 251, 0);
                fill(151, 0, 170);
                rect(this.x, this.y, this.w + this.addedSize * 4, this.h,90);
                
                // The text on the button
                fill(255, 255, 255);
                textFont(createFont("arial black"), 20);
                pushMatrix();
                    translate(this.x, this.y);
                    scale(1 + this.addedSize * 0.02);
                    
                    text(this.txt, 0, 0);
                popMatrix();
                
                } break;
                 case "rect2": {
                
                // The rectangle button
                noStroke();
                stroke(151, 0, 170);
                fill(54, 54, 54);
                rect(this.x, this.y, this.w + this.addedSize * 4, this.h+this.addedSize*4,30);
               
                // The text on the button
                fill(255, 255, 255);
                textFont(createFont("arial black"), 20);
                pushMatrix();
                    translate(this.x, this.y);
                    scale(1 + this.addedSize * 0.02);
                    textSize(15);
                    text(this.txt, 0, 0);
                    
                     noStroke();
                     rectMode(RIGHT);
                    YellowGoob(this.x-130,this.y-370,1);
                    textSize(18);
                    fill(0, 255, 9);
                    text("Easy mode",this.x-130,this.y-190);
                popMatrix();
                
                } break;
                 case "rect3": {
                
                // The rectangle button
                noStroke();
                stroke(151, 0, 170);
                fill(54, 54, 54);
                rect(this.x, this.y, this.w + this.addedSize * 4, this.h+this.addedSize*4,30);
               
                // The text on the button
                fill(255, 255, 255);
                textFont(createFont("arial black"), 20);
                pushMatrix();
                    translate(this.x, this.y);
                    scale(1 + this.addedSize * 0.02);
                    textSize(15);
                    text(this.txt, 0, 0);
                    
                     noStroke();
                     rectMode(RIGHT);
                    YellowGoob(this.x-380,this.y-380,1); 
                    RedGoob(this.x-320,this.y-380,1,burnTransition);
                    textSize(18);
                    fill(0, 166, 255);
                    text("Medium mode",this.x-350,this.y-190);
                popMatrix();
                
                } break;
                case "rect4": {
                
                // The rectangle button
                noStroke();
                stroke(151, 0, 170);
                fill(54, 54, 54);
                rect(this.x, this.y, this.w + this.addedSize * 4, this.h+this.addedSize*4,30);
               
                // The text on the button
                fill(255, 255, 255);
                textFont(createFont("arial black"), 20);
                pushMatrix();
                    translate(this.x, this.y);
                    scale(1 + this.addedSize * 0.02);
                    textSize(15);
                    text(this.txt, 0, 0);
                    
                     noStroke();
                     rectMode(RIGHT);
                     
                    BlueGoob(this.x-570,this.y-400);
                    YellowGoob(this.x-620,this.y-380,1); 
                    RedGoob(this.x-530,this.y-375,1,burnTransition);
                    textSize(18);
                    fill(255, 0, 0);
                    text("Hard mode",this.x-570,this.y-190);
                popMatrix();
                
                } break;
            case "circle": {
                
                // The button's stroke
                noFill();
                fill(0, 0, 255);
                stroke(0);
                strokeWeight(5);
                strokeCap(SQUARE);
                arc(this.x, this.y, this.w, this.h, -89, this.arc - 90);
                
                // The circle button
                noStroke();
             fill(94, 255, 102);
                ellipse(this.x, this.y, this.w + this.addedSize, this.h + this.addedSize);
                
                // The text on the button
                fill(0);
                textFont(createFont("arial black"), 20);
                text(this.txt, this.x, this.y);
                
                } break;
        }
        
        // This is for when you have your mouse over the button or not (*Please go to line 220*)
        if (this.mouseOver) {
            
            cursor("pointer");
            
            // This makes the animation happen depending on which one you pick
            if (this.type === "rect") {
                    this.addedSize = lerp(this.addedSize, 20, 0.2);
            } 
             else if (this.type === "rect2") {
                    this.addedSize = lerp(this.addedSize, 20, 0.2);
            }
             else if (this.type === "rect3") {
                    this.addedSize = lerp(this.addedSize, 20, 0.2);
            }
             else if (this.type === "rect4") {
                    this.addedSize = lerp(this.addedSize, 20, 0.2);
            }
            else if (this.type === "circle") {
                this.arc = lerp(this.arc, 360, 0.2);
            }
            
        } else {
            
            // This makes the animation go back to it was originally
            if (this.type === "rect") {
                    this.addedSize = lerp(this.addedSize, 0, 0.2);
            }
            else if (this.type === "rect2") {
                    this.addedSize = lerp(this.addedSize, 0, 0.2);
            }
             else if (this.type === "rect3") {
                    this.addedSize = lerp(this.addedSize, 0, 0.2);
            }
             else if (this.type === "rect4") {
                    this.addedSize = lerp(this.addedSize, 0, 0.2);
            }
            else if (this.type === "circle") {
                this.arc = lerp(this.arc, 0, 0.2);
            }
            
        }
        
        // These are the different mouse collision for the different types of buttons
        switch (this.type) {
            case "rect":
                
                this.mouseOver = mouseX >= (this.x - this.w / 2) - this.addedSize * 2 &&
                                 mouseX <= (this.x + this.w / 2) + this.addedSize * 2 &&
                                 mouseY >= (this.y - this.h / 2) &&
                                 mouseY <= (this.y + this.h / 2);
                
                break;
                   case "rect2":
                
                this.mouseOver = mouseX >= (this.x - this.w / 2) - this.addedSize * 2 &&
                                 mouseX <= (this.x + this.w / 2) + this.addedSize * 2 &&
                                 mouseY >= (this.y - this.h / 2)- this.addedSize * 2 &&
                                 mouseY <= (this.y + this.h / 2)+ this.addedSize * 2;
                
                break;
                  case "rect3":
                
                this.mouseOver = mouseX >= (this.x - this.w / 2) - this.addedSize * 2 &&
                                 mouseX <= (this.x + this.w / 2) + this.addedSize * 2 &&
                                 mouseY >= (this.y - this.h / 2)- this.addedSize * 2 &&
                                 mouseY <= (this.y + this.h / 2)+ this.addedSize * 2;
                
                break;
                 case "rect4":
                
                this.mouseOver = mouseX >= (this.x - this.w / 2) - this.addedSize * 2 &&
                                 mouseX <= (this.x + this.w / 2) + this.addedSize * 2 &&
                                 mouseY >= (this.y - this.h / 2)- this.addedSize * 2 &&
                                 mouseY <= (this.y + this.h / 2)+ this.addedSize * 2;
                
                break;
            case "circle":
                
                this.mouseOver = dist(mouseX, mouseY, this.x, this.y) <= this.w / 2 && this.h / 2;
                
                break;
        }
        
    };
    
    // This function is for what happens after you click the button as long as your mouse is over the button
    Button.prototype.clicked = function () {
        if (this.mouseOver) {
            this.func();
        }
    };
    
    // Credit to Daniel T (@dkareh)
    // This code was made by Daniel T to keep peoples' programs that have a lot of loops and stuff from breaking and lagging.
    (function(){return this;})().LoopProtector.prototype.leave = function(){};
    
    /** Version 1.0.3 **/
}


var howto = 0;



var caution = new Button(350, 450, 300, 70, "Start", "rect", function () {
   scene = 1;
  
});
var next = new Button(600, 500, 70, 70, "Next", "circle", function () {
   howto +=1;
});
var back = new Button(100, 500, 70, 70, "Back", "circle", function () {
   howto -=1;
});
var btn1 = new Button(350, 350, 300, 70, "Play", "rect", function () {
   scene = 2;
});
var how = new Button(350, 450, 300, 70, "How to Play", "rect", function () {
   scene = 6;
});
var btn2 = new Button(130, 300, 185, 270, "\n\n\nOne Ghost\nOnly one ghost will\npursue you, giving\nyou plenty of room to\nbreathe!", "rect2", function () {
   scene = 3;
   Ghosts = 1;
});
var btn3 = new Button(350, 300, 185, 270, "\n\n\nTwo Ghosts\nTwo ghosts are on\nyour tail, so keep\nyour flashlight ready!", "rect3", function () {
   scene = 3;
   Ghosts = 2;
});
var btn4 = new Button(570, 300, 185, 270, "\n\n\nThree Ghosts\nThree sneaky ghosts\nare after you.\nCan you evade their\ntricks?", "rect4", function () {
   scene = 3;
   Ghosts = 3;
});
var btn5 = new Button(width/2, 530, 485, 50, "Impossible Mode", "rect", function () {
    Ghosts = 4;
   scene = 3;
});
{
var L = function(x,y,sx,sy,r,fc,sc,sw){
 
    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(17, 255, 0);
  
 noStroke();
    beginShape();
    curveVertex(-78,-85); curveVertex(-137,-89); curveVertex(-117,-167); curveVertex(-90,-172); curveVertex(-103,-113); curveVertex(-70,-111); curveVertex(-78,-85); curveVertex(-137,-89); curveVertex(-117,-167); /**/
    endShape();
    popStyle();
    popMatrix();
};
var U = function(x,y,sx,sy,r,fc,sc,sw){

    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
   fill(17, 255, 0);
  
 noStroke();
    beginShape();
    curveVertex(-65,-135); curveVertex(-66,-94); curveVertex(-85,-91); curveVertex(-74,-120); curveVertex(-96,-136); curveVertex(-109,-74); curveVertex(-65,-59); curveVertex(-54,-50); curveVertex(-40,-63); curveVertex(-42,-129); curveVertex(-65,-135); curveVertex(-66,-94); curveVertex(-85,-91); /**/
    endShape();
    popStyle();
    popMatrix();
};
var I = function(x,y,sx,sy,r,fc,sc,sw){

    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(17, 255, 0);
  
 noStroke();
    beginShape();
    curveVertex(-28,64); curveVertex(-27,27); curveVertex(-14,-15); curveVertex(12,-14); curveVertex(-2,43); curveVertex(10,91); curveVertex(-20,92); curveVertex(-28,64); curveVertex(-27,27); curveVertex(-14,-15); /**/
    endShape();
    popStyle();
    popMatrix();
};
var G = function(x,y,sx,sy,r,fc,sc,sw){

    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(17, 255, 0);
  
 noStroke();
    beginShape();
    curveVertex(23,13); curveVertex(9,-8); curveVertex(16,-40); curveVertex(63,-48); curveVertex(87,-34); curveVertex(91,11); curveVertex(79,44); curveVertex(49,67); curveVertex(10,49); curveVertex(12,26); curveVertex(40,46); curveVertex(61,16); curveVertex(23,13); curveVertex(9,-8); curveVertex(16,-40); /**/
    endShape();
    popStyle();
    popMatrix();
};

var boxes = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        rectMode(CENTER);
        
        stroke(0);
        strokeWeight(1);
        fill(175, 120, 65);
        rect(0, 0, 100, 90);
        
        quad(-32, -65, -50, -45, 50, -45, 33, -65);
        
        line(0, -45, 0, -65);
        
        stroke(150, 100, 40);
        strokeWeight(0.15);
        for (var i = -48; i < 49; i += 3) {
            for (var j = -43; j < 45; j += 3) {
                
                line(i, -43, i, 43);
                line(-48, j, 48, j);
                
            }
        }
        
        for (var i = -31; i < 34; i += 3) {
            for (var j = -63; j < -45; j += 3) {
                
                line(i, -64, i, -46);
                line(-84 - (0.8 * j), j, 84 + (0.8 * j), j);
                
            }
        }
        
        // Tape {
        
        noStroke();
        fill(205, 180, 130, 200);
        quad(-6, -65, -8, -45, 8, -45, 6, -65);
        rect(0, -29, 16, 30);
        rect(0, 30, 16, 30);
        
        for (var i = 0; i < 3; i++) {
            triangle(-5 + i * 5 - 3, -14, -5 + i * 5, -10, -5 + i * 5 + 3, -14);
        }
        for (var i = 0; i < 3; i++) {
            triangle(-5 + i * 5 - 3, 15, -5 + i * 5, 11, -5 + i * 5 + 3, 15);
        }
        
        // }
        
        rectMode(CORNER);
        
    popMatrix();
};
var mirror = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        stroke(160, 100, 0);
        strokeWeight(5);
        fill(200, 255, 255);
        ellipse(0, 0, 60, 100);
        
        noFill();
        strokeWeight(3);
        arc(-14, 56, 15, 15, -108, 25);
        arc(14, 56, 15, 15, -205, -60);
        
        noStroke();
        fill(160, 100, 0);
        ellipse(0, -55, 14, 14);
        ellipse(-9, -53, 10, 10);
        ellipse(9, -53, 10, 10);
        
        pushMatrix();
            translate(0, 50);
            rotate(45);
            
            rect(0, 0, 10, 10);
            
        popMatrix();
        
        // Ruby {
        
        pushMatrix();
            translate(-14, -71);
            scale(0.07);
            
            noStroke();
            fill(200, 25, 25);
            triangle(180, 220, 180, 180, 220, 180);
            triangle(160, 180, 180, 180, 180, 160);
            triangle(220, 240, 180, 240, 220, 220);
            triangle(240, 220, 240, 180, 220, 220);
            
            fill(200, 0, 0);
            triangle(180, 220, 220, 220, 220, 180);
            triangle(220, 160, 180, 180, 180, 160);
            triangle(160, 180, 180, 180, 160, 220);
            triangle(220, 180, 240, 180, 220, 160);
            triangle(180, 220, 180, 240, 160, 220);
            
            fill(175, 0, 0);
            triangle(220, 180, 180, 180, 220, 160);
            triangle(160, 220, 180, 180, 180, 220);
            triangle(220, 220, 220, 240, 240, 220);
            triangle(180, 220, 180, 240, 220, 220);
            triangle(220, 180, 240, 180, 220, 220);
            
        popMatrix();
        
        // }
        
        strokeWeight(5);
        
        // Lighting {
        
        noStroke();
        fill(150, 90, 0);
        quad(5.5, 58, 5, 57, 0, 57, 0, 64);
        
        fill(190, 130, 40);
        triangle(-5, 55, -2, 55, -2, 52);
        
        fill(230, 255, 255);
        arc(0, 0, 55, 95, -55, -31);
        arc(0, 0, 55, 95, 130, 150);
        
        noStroke();
        quad(-24, 23, -17, 37, 23, -23, 16, -39);
        
        noFill();
        strokeWeight(2);
        stroke(190, 130, 40);
        arc(0, 0, 63, 103, -207, -56);
        
        strokeWeight(1);
        arc(-9, -53, 9, 9, -204, -56);
        arc(9, -53, 9, 9, -114, -56);
        
        strokeWeight(2);
        stroke(140, 80, 0);
        arc(0, 0, 63, 103, -26, 116);
        
        stroke(150, 90, 0);
        strokeWeight(0.5);
        line(0, 57, -5, 57);
        line(0, 53, 0, 57);
        
        // }
        
    popMatrix();
};
var stand = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        rectMode(CENTER);
        
        stroke(0);
        strokeWeight(1);
        fill(150, 75, 0);
        ellipse(-34, 25, 10, 40); // Left leg
        ellipse(34, 25, 10, 40); // Right leg
        
        ellipse(-34, 47, 10, 10);
        ellipse(34, 47, 10, 10);
        
        rect(0, 0, 80, 20);
        rect(0, -12, 86, 5);
        
        fill(180, 90, 0);
        quad(-44, -14, -26, -30, 26, -30, 44, -14);
        
        // Top Drawer {
        
        fill(150, 75, 0);
        rect(0, 1, 70, 10);
        
        // }
        
        // Shading {
        
        noStroke();
        for (var i = 100; i > 0; i -= 2) {
            
            fill(0, 30 - (2.5 * i));
            rect(0, 2, 70 - (1.7 * i), 12 - (1.2 * i));
            
            ellipse(-34, 25, 10 - (2.2 * i), 40 - (3.8 * i));
            ellipse(34, 25, 10 - (2.2 * i), 40 - (3.8 * i));
            
        }
        
        // }
        
        // Knobs & Hinges {
        
        stroke(0);
        fill(225, 145, 0);
        ellipse(0, 1, 6, 6);
        
        // }
        
        rectMode(CORNER);
        
    popMatrix();
};
var lamp = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        fill(215, 180, 125);
        stroke(185, 155, 105);
        strokeWeight(2);
        quad(-40, 30, -20, -30, 20, -30, 40, 30);
        
        fill(255, 253, 135);
        ellipse(0, -30, 40, 10);
        
        noFill();
        strokeWeight(2);
        
        noStroke();
        pushMatrix();
        scale(0.8,1.3);
        for (var i = 0; i < 50; i += 2) {
            fill(115 + (0.8 * i), 85 + (0.8 * i), 0 + (0.8 * i));
            arc(0, 30, 30 - (0.1 * i), 70 - (0.8 * i), 0, 180);
        }
        
        for (var i = 0; i < 50; i += 2) {
            fill(115 + (0.2 * i), 85 + (0.2 * i), 0 + (0.3 * i));
            arc(0, 75, 30 - (0.6 * i), 30 - (0.5 * i), -179, 0);
            arc(0, 75, 30 - (0.6 * i), 10 - (0.5 * i), 0, 180);
        }
        popMatrix();
        for (var i = 0; i < 7; i++) {
            fill(200);
            ellipse(-20, 32 + i * 4, 4, 4);
        }
        
       
        
        for (var i = -30; i < 30; i += 2) {
            fill(255, 255, 150, 10 - (1.5 * i));
            quad(-60 - (1.5 * i), 70 + (1.2 * i), -39 - (0.5 * i), 30, 39 + (0.5 * i), 30, 60 + (1.5 * i), 70 + (1.2 * i));
        }
        
        fill(215, 180, 125);
        stroke(185, 155, 105);
        strokeWeight(2);
        arc(0, 30, 80, 7, 0, 180);
        
    popMatrix();
};
var picture = function (x, y, s, p) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        rectMode(CENTER);
        
        if (p === 1) {
            
            noStroke();
            fill(0, 200, 255);
            rect(0, 0, 100, 60); // Sky
            
            fill(255, 255, 0);
            stroke(255, 255, 80, 150);
            strokeWeight(10);
            ellipse(-8, 0, 10, 10); // Sun
            
            stroke(150);
            strokeWeight(2);
            fill(200);
            triangle(-48, 28, -25, -11, 0, 28); // Left mountain
            triangle(-18, 28, 1, 0, 28, 28); // Meddle mountain
            triangle(11, 28, 27, 8, 48, 28); // Right mountain
            
            noStroke();
            fill(255);
            triangle(-33, 3, -25, -11, -18, 0); // Snow on LM
            triangle(-7, 12, 1, 0, 11, 10); // Snow on MM
            triangle(22, 14, 27, 8, 38, 18); // Snow on RM
            
            // Cloud
            ellipse(24, -6, 20, 6);
            ellipse(24, -9, 8, 8);
            ellipse(17, -8, 6, 6);
            ellipse(31, -8, 6, 6);
            
        }
        
        // Frame
        noFill();
        stroke(125, 80, 0);
        strokeWeight(4);
        rect(0, 0, 100, 60);
        
        
        
        rectMode(CORNER);
        
    popMatrix();
};
var clock = function (x, y, s, m, h) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        rectMode(CENTER);
        
        stroke(0);
        strokeWeight(1);
        fill(150, 75, 0);
        
        rect(0, 0, 130, 130);
        rect(0, 194, 130, 230);
        quad(-65, -65, -70, -80, 70, -80, 65, -65);
        quad(-65, 65, -70, 80, 70, 80, 65, 65);
        quad(-65, 310, -70, 325, 70, 325, 65, 310);
        quad(-50, -110, -70, -80, 70, -80, 50, -110);
        quad(-70, 345, -70, 325, 0, 325, -25, 345);
        quad(70, 345, 70, 325, 0, 325, 25, 345);
        
        arc(-22, -79, 25, 25, -179, -50);
        arc(22, -79, 25, 25, -125, 0);
        arc(0, -79, 35, 35, -142, -34);
        
        noFill();
        strokeWeight(3);
        stroke(80, 40, 0);
        for (var i = 0; i < 43; i += 10) {
            
            rect(0, 195, 120 - i, 220 - i / 1.2);
            
        }
        
        stroke(0);
        strokeWeight(1);
        fill(80, 40, 0);
        rect(0, 194, 80, 180);
        
        fill(100, 50, 0);
        quad(-40, 285, -35, 260, 35, 260, 40, 285);
        line(-35, 105, -35, 260);
        line(35, 105, 35, 260);
        
        pushMatrix();
            translate(0, 115);
            rotate(sin(frameCount * 5) * 10);
            
            noStroke();
            fill(140, 90, 0);
            rect(0, 60, 6, 120);
            ellipse(0, 120, 20, 20);
            
        popMatrix();
        
        noStroke();
        fill(255, 50);
        rect(0, 194, 79, 179);
        
        fill(255, 20);
        quad(40, 150, -40, 210, -40, 250, 40, 190);
        
        stroke(0);
        fill(150, 75, 0);
        arc(0, 104, 40, 40, 0, 180);
        
        noStroke();
        rect(0, -81, 50, 5);
        
        for (var i = 0; i < 4; i++) {
            pushMatrix();
                translate(0, 0);
                rotate(45 + i * 90);
                
                noStroke();
                fill(100, 50, 0);
                triangle(-25, 60, 0, 85, 25, 60);
                
                pushMatrix();
                    translate(41, 40);
                    rotate(-45);
                    
                    rect(0, 0, 60, 6);
                    
                popMatrix();
                
                fill(80, 40, 0);
                triangle(-15, 60, 0, 75, 15, 60);
                
                stroke(150, 75, 0);
                strokeWeight(3);
                arc(5, 60, 10, 10, 0, 180);
                arc(-5, 60, 10, 10, 0, 180);
                arc(0, 72, 10, 4, -128, -54);
                
            popMatrix();
        }
        
        // Clock face {
        
        fill(255);
        stroke(0);
        strokeWeight(3);
        
        ellipse(0, 0, 100, 100);
        
        strokeWeight(1);
        for (var i = 0; i < 60; i++) {
            pushMatrix();
                translate(0, 0);
                rotate(i * 6);
                
                line(0, -46, 0, -47);
                
            popMatrix();
        }
        for (var i = 0; i < 12; i++) {
            pushMatrix();
                translate(0, 0);
                rotate(i * 30);
                
                line(0, -43, 0, -47);
                
            popMatrix();
        }
        
        pushMatrix();
            translate(0, 0);
            rotate(m * 6);
            
            stroke(0);
            strokeWeight(1.3);
            line(0, 0, 0, -30);
            
        popMatrix();
        
        pushMatrix();
            translate(0, 0);
            rotate(h * 30);
            
            
            stroke(0);
            strokeWeight(2);
            line(0, 0, 0, -20);
            
        popMatrix();
        
        // }
        
        rectMode(CORNER);
        
    popMatrix();
};
var flower = function (x, y, s, r) {
    pushMatrix();
        translate(x, y);
        scale(s);
        rotate(r);
        
        stroke(0, 150, 0);
        strokeWeight(2);
        line(0, -20, 0, 0);
        
        for (var i = 0; i < 5; i++) {
            pushMatrix();
                translate(0, -20);
                rotate(45 + i * 70);
                
                stroke(200, 0, 0);
                strokeWeight(1);
                fill(255, 0, 0);
                ellipse(0, 5, 4, 10);
                
            popMatrix();
        }
        
        noStroke();
        fill(255, 255, 0);
        ellipse(0, -20, 5, 5);
        
    popMatrix();
};
var flowerPot = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        rectMode(CENTER);
        
        noStroke();
        fill(100, 0, 255);
        rect(0, 0, 15, 30);
        
        stroke(0);
        strokeWeight(1);
        arc(-7, 0, 13, 30, 90, 270);
        arc(7, 0, 13, 30, -89, 90);
        arc(0, 18, 20, 9, -179, -140);
        arc(0, 18, 20, 9, -37, 02);
        arc(0, 18, 20, 5, 0, 180);
        
        noStroke();
        arc(0, 18, 19, 9, -179, 02);
        
        for (var i = 0; i < 50; i++) {
            
            fill(100 + (3 * i), 0 + (3 * i), 255);
            ellipse(0 - (0.2 * i), 0 - (0.2 * i), 25 - (1 * i), 30 - (1.3 * i));
            
        }
        
  
        fill(50, 0, 200);
        ellipse(0, -14, 17, 5);
        
        flower(0, -13, 1.1, 0);
        flower(-4, -13, 1, -12);
        flower(6, -14, 1, 15);
        flower(-2, -13, 0.7, -14);
        flower(3, -13, 0.8, 13);
        
        rectMode(CORNER);
        
    popMatrix();
};
var carpet = function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        rectMode(CENTER);
        
        noStroke();
        fill(175, 120, 65);
        rect(0, 0, 100, 90);
        
        
        
        
        
        stroke(150, 100, 40);
        strokeWeight(0.15);
        for (var i = -48; i < 49; i += 3) {
            for (var j = -43; j < 45; j += 3) {
                
                line(i, -43, i, 43);
                line(-48, j, 48, j);
                
            }
        }
        
       
        
        
      
        
        rectMode(CORNER);
        
    popMatrix();
};
var drawCheckerboard = function(x, y, cols, rows, tileSize) {
    for (var i = 0; i < cols; i++) {
        for (var j = 0; j < rows; j++) {
            var isBlack = (i + j) % 2 === 0;
            fill(isBlack ? 100 : 255); // black or white
            rect(x + i * tileSize, y + j * tileSize, tileSize, tileSize);
        }
    }
};



}
var btn6 = new Button(width/2, 560, 125, 50, "", "rect", function () {
  if (ToggleF === true && battery>=1){
     ToggleF = false;
  }else{
      ToggleF = true;
  }
});
var btn7 = new Button(width/2, 365, 225, 50, "Exit", "rect", function () {
 Program.restart();
      
   
});



var btn9 = new Button(width/2, 465, 225, 50, "Main Menu", "rect", function () {
  Program.restart();
});

  

function getValidAIMoves(x, y) {
    var directions = [-1, 1, -cols, cols]; 
    var moves = [];
    for (var i = 0; i < directions.length; i++) {
        var newX = x + (directions[i] % cols);
        var newY = y + Math.floor(directions[i] / cols);
        if (newX >= 0 && newX < cols && newY >= 0 && newY < rows && GhostPathFind[newY].charAt(newX) === '-') {
            moves.push(newY * cols + newX);
        }
    }
    return moves;
}

function moveAI() {
    var validMoves = getValidAIMoves(aiX, aiY);
    if (validMoves.length > 0) {
        var randomIndex = Math.floor(Math.random() * validMoves.length);
        var newMove = validMoves[randomIndex];
        aiX = newMove % cols;
        aiY = Math.floor(newMove / cols);
    }
}

function teleportAI() {

    var validPositions = getAllValidPositions();
    var randomIndex = Math.floor(Math.random() * validPositions.length);
    aiX = validPositions[randomIndex].x;
    aiY = validPositions[randomIndex].y;
   
}
var redAiX = redGoobX;
var redAiY = redGoobY;

var redTeleportChance = Math.max(1, Math.floor(teleportChance / 2)); 

function moveRedAI() {
    var x = redGoobX;
    var y = redGoobY;

    var validMoves = getValidMoves(x, y);
    if (validMoves.length > 0) {
        var idx = validMoves[Math.floor(Math.random() * validMoves.length)];
        redAiX = idx % cols;
        redAiY = Math.floor(idx / cols);

        redGoobTargetX = redAiX;
        redGoobTargetY = redAiY;
    } else {

        redAiX = x;
        redAiY = y;
        redGoobTargetX = x;
        redGoobTargetY = y;
    }
}


function teleportRedAI() {
    var validPositions = getAllValidPositions(); 
    if (validPositions.length > 0) {
        var randomIndex = Math.floor(Math.random() * validPositions.length);
        var dest = validPositions[randomIndex];


        redGoobX = dest.x;
        redGoobY = dest.y;

        redGoobPosX = redGoobX * cellSize;
        redGoobPosY = redGoobY * cellSize;

     
        redGoobTargetX = redGoobX;
        redGoobTargetY = redGoobY;
        redGoobPath = [];
        redGoobPathIndex = 0;
    }
}





if (width === 600){
       println("https://www.khanacademy.org/computer-programming/luigis-ghost-mansion-full-release/4574348948652032?width=700");
}

var LightYellow = color(221, 255, 0,200);
var LightWhite = color(255, 255, 255,60);

var LuigiPlayer = function(LuigiX,LuigiY){
   
   
  if (LDown === true){
     
         noStroke();
 
        fill(0, 2, 115);
        ellipse(LuigiX,LuigiY+21,30,50);
        fill(3, 150, 0);
        rect(LuigiX+10,LuigiY+25,10,20,20);
        noFill();
        strokeWeight(10);
         stroke(36, 179, 0);
        arc(LuigiX-10, LuigiY+30, 30, 20, 90, 270 );  
        noStroke();
          fill(153, 139, 89);
        ellipse(LuigiX,LuigiY+11,30,40);
        fill(0, 0, 0);
        rect(LuigiX-8,LuigiY+23,16,5,10);
          fill(232, 206, 127);
        ellipse(LuigiX,LuigiY+21,10,10);
         fill(3, 150, 0);
        ellipse(LuigiX,LuigiY+7,30,30);
        fill(3, 209, 0);
        ellipse(LuigiX,LuigiY,30,30);
            fill(255, 255, 255);
        ellipse(LuigiX,LuigiY+11,10,6);
        ellipse(LuigiX-5,LuigiY+41,11,11);
        ellipse(LuigiX+15,LuigiY+41,11,11);
       
     
 fill(56, 56, 56);
        rect(LuigiX-15,LuigiY+45,20,10,10);
    }
        if (LUp === true){
    
         noStroke();
        fill(0, 2, 115);
        ellipse(LuigiX,LuigiY+21,30,50);
        noFill();
        stroke(3, 150, 0);
        strokeWeight(9);
          arc(LuigiX+10, LuigiY+20, 30, 20, 270, 450 ); 
          noStroke();
         fill(56, 56, 56);
        rect(LuigiX+3,LuigiY-5,20,10,10);
            fill(255, 255, 255);
        
        ellipse(LuigiX-15,LuigiY+41,11,11);
        ellipse(LuigiX+15,LuigiY+7,11,11);
        noFill();
        strokeWeight(10);
         stroke(36, 179, 0);
        arc(LuigiX-10, LuigiY+30, 20, 20, 150, 270 );  
        noStroke();
          fill(56, 44, 8);
        ellipse(LuigiX,LuigiY+11,30,40);
         fill(3, 150, 0);
        ellipse(LuigiX,LuigiY+3,30,30);
        fill(3, 209, 0);
        ellipse(LuigiX,LuigiY+10,30,30);
         
        
    }
       if (Lleft === true){
     
         noStroke();
        fill(0, 2, 115);
        ellipse(LuigiX,LuigiY+21,30,50);
        fill(3, 150, 0);
        rect(LuigiX,LuigiY+25,10,20,20);
          rect(LuigiX-30,LuigiY+21,17,10,10);
        noFill();
        strokeWeight(10);
         
        noStroke();
          fill(153, 139, 89);
        ellipse(LuigiX,LuigiY+11,30,40);
        fill(0, 0, 0);
        rect(LuigiX-13,LuigiY+23,10,5,10);
          fill(153, 139, 89);
        ellipse(LuigiX-15,LuigiY+21,10,10);
         fill(3, 150, 0);
        ellipse(LuigiX-7,LuigiY+7,30,20);
        fill(3, 209, 0);
        ellipse(LuigiX,LuigiY+5,30,30);
            fill(255, 255, 255);
     
        ellipse(LuigiX-25,LuigiY+25,11,11);
        ellipse(LuigiX+5,LuigiY+41,11,11);
        fill(56, 56, 56);
        rect(LuigiX-40,LuigiY+15,10,20,10);
   

    }
       if (LRight === true){
     
         noStroke();
        fill(0, 2, 115);
        ellipse(LuigiX,LuigiY+21,30,50);
      
        noFill();
        strokeWeight(10);
         
        noStroke();
          fill(153, 139, 89);
        ellipse(LuigiX,LuigiY+11,30,40);
        fill(0, 0, 0);
        rect(LuigiX+3,LuigiY+23,10,5,10);
          fill(153, 139, 89);
        ellipse(LuigiX+15,LuigiY+21,10,10);
         fill(3, 150, 0);
        ellipse(LuigiX+7,LuigiY+7,30,20);
        fill(3, 209, 0);
        ellipse(LuigiX,LuigiY+5,30,30);
          
        fill(56, 56, 56);
        rect(LuigiX+30,LuigiY+20,10,20,10);
        fill(3, 150, 0);
          rect(LuigiX,LuigiY+27,27,10,10);
  fill(255, 255, 255);
        ellipse(LuigiX+25,LuigiY+32,11,11);


    }
 
};


{

var Image = function(grid, colors){
    this.gfx = createGraphics(grid[0].length, grid.length, P2D);
    
    for (var y in grid){
        for (var x in grid[y]){
            this.gfx.stroke(colors[GLOBALCHARS.indexOf(grid[y][x])]);
            this.gfx.point(x, y);
        }
    }
    
    this.im = this.gfx.get(0, 0, grid[0].length, grid.length);
};

Image.prototype.draw = function(x, y, w, h) {
    image(this.im, x, y, w, h);
};


var BlockType = function(gfx, collideType, char, options) {
    this.gfx = gfx;
    this.col = collideType;
    this.char = char;
    this.options = options || {}; 
};


BlockType.prototype.draw = function(x, y, w, h) {
    this.gfx.draw(x, y, w, h);
};


var Block = function(level, type, x, y, w, h) {
    this.level = level;
    this.type = type;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.hypot = sqrt((w / 2) * (w / 2) + (h / 2) * (h / 2));
};







var Player = function(level, images, x, y, w, h, speed) {
    this.level = level;
    this.pos = new PVector(x, y);
    this.initPos = new PVector(x, y);
    this.vel = new PVector(0, 0);
    this.siz = new PVector(w, h);
    this.speed = constrain((speed || 0.95), 0.5, 1.5);
    this.jumping = true;
    this.jumpTimer = 0;
    this.images = images;
};

Player.prototype.collide = function(b) {
    if (b.type.col === 'passable' && b.type.char === 'A') {
        LobbyLight = true;
        return;
    }

    if (this.pos.x + this.level.bw * 0.8 > b.x &&
        this.pos.x < b.x + b.w &&
        this.pos.y + this.level.bh * 0.8 > b.y &&
        this.pos.y < b.y + b.h) {

        if (this.pos.y + this.level.bh * 0.8 <= b.y + this.level.bh2 * 0.8) {
            this.pos.y = b.y - this.level.bh * 0.8;
            this.vel.y = 0;
        } else if (this.vel.y < 0 && this.pos.y >= b.y + b.h - this.level.bh2 * 0.8) {
            this.pos.y = b.y + b.h;
            this.vel.y = 0;
        } else if (this.pos.x + this.level.bw * 0.8 < b.x + this.level.bw2 * 0.8) {
            this.pos.x = b.x - this.level.bw * 0.8;
            this.vel.x = 0;
        } else if (this.pos.x > b.x + b.w - this.level.bw2 * 0.8) {
            this.pos.x = b.x + b.w;
            this.vel.x = 0;
        }
    }
};

Player.prototype.killCollide = function(b) {
    if (this.pos.x + this.level.bw > b.x &&
        this.pos.x < b.x + b.w &&
        this.pos.y + this.level.bw > b.y &&
        this.pos.y < b.y + this.level.bw) {
        this.pos.x = this.initPos.x;
        this.pos.y = this.initPos.y;
        this.vel.x = 0;
        this.vel.y = 0;
    }
};

Player.prototype.move = function() {
    this.vel.x = (this.vel.x * 0.8 - (keys[LEFT] || keys[65] || 0) + (keys[RIGHT] || keys[68] || 0)) * this.speed;
    this.vel.y = (this.vel.y * 0.8 - (keys[UP] || keys[87] || 0) + (keys[DOWN] || keys[83] || 0)) * this.speed;
    this.pos.add(this.vel);
    playerX = this.pos.x;
    playerY = this.pos.y;
};

Player.prototype.draw = function() {
    fill(255, 0, 0);
    LuigiPlayer(this.pos.x + 12, this.pos.y - 15);
};

Player.prototype.resetPosition = function() {
    this.pos.x = this.initPos.x;
    this.pos.y = this.initPos.y;
    this.vel.x = 0;
    this.vel.y = 0;
    playerX = this.pos.x;
    playerY = this.pos.y;
};



var Scene = function(info, blockTypes, bw, bh, playerGfx){
    this.changed = true;
    this.info = info;
    this.blocks = [];
    
    var chars = [];
    for (var i in blockTypes){
        chars.push(blockTypes[i].char);
    }
    
    this.bw = bw || W/info[0].length;
    this.bh = bh || H/info.length;
    this.bw2 = this.bw/2;
    this.bh2 = this.bh/2;
    
    var px = 356;
    var py = 240;
    
    for (var y in this.info){
        var skip = 0;
        for (var x = 0; x < this.info[y].length; x++){
            if (skip > 0){skip--;continue;}
            if (this.info[y][x] !== '-'){
                if (this.info[y][x] === 'P' || this.info[y][x] === 'p'){
                    px = x*this.bw - W2;
                    py = y*this.bh - H2;
                }
                var index = chars.indexOf(this.info[y][x]);
                if (index !== -1){
                    
                    var w = 0;
                    while (this.info[y][x+w]===this.info[y][x]){w++;}
                    skip = w-1;
                    
                    this.blocks.push(new Block(this, 
                                               blockTypes[index],
                                               x*this.bw - W2+335,
                                               y*this.bh - H2+370,
                                               w*this.bw,this.bh));
                }
            }
        }
    }
this.player = new Player(this, playerGfx, px, py, this.bw , this.bh);
};

Scene.prototype.doBlocks = function() {
    for (var i in this.blocks) {
        
        this.player.collide(this.blocks[i]); 
    }

   
    LobbyLight = false; 
    for (var i in this.blocks) {
        if (this.blocks[i].type.char === 'A' && this.player.pos.x + this.player.siz.x > this.blocks[i].x && this.player.pos.x < this.blocks[i].x + this.blocks[i].w && this.player.pos.y + this.player.siz.y > this.blocks[i].y && this.player.pos.y < this.blocks[i].y + this.blocks[i].h) {
            LobbyLight = true;
            break; 
        }
    }
};

Scene.prototype.draw = function(){
    strokeWeight(2);
    drawCheckerboard(507, 99, 10, 7, 20);
        drawCheckerboard(14, 99, 8, 6, 20.5);
        fill(110, 98, 52);
    rect(500,275,300,300);
    fill(255, 0, 0);
    stroke(255, 225, 0);
    rect(540,315,100,160,10);
                    
    fill(255, 0, 0);
    stroke(255, 204, 0);
    rect(286,200,150,90,2);
    rect(300,210,120,70,2);
    
    stroke(74, 36, 0);
    fill(128, 36, 0);
 rect(245,330,20,40);
 fill(117, 65, 22);
 rect(245,360,200,90);
 rect(305,420,20,30);
 fill(128, 36, 0);
 rect(345,420,20,30);
 rect(365,420,20,30);
  fill(117, 65, 22);
 rect(405,420,20,30);
   fill(128, 36, 0);
 rect(265,330,20,60);
 rect(285,330,170,50);
rect(440,330,20,70);
rect(460,330,20,40);
rect(480,330,20,90);
 fill(117, 65, 22);
rect(305,320,20,90);
rect(365,330,20,90);
rect(345,330,20,90);
rect(405,330,20,90);
fill(166, 80, 18);
rect(245,360,20,60);
rect(285,370,155,60);
rect(265,390,20,80);
rect(440,390,20,80);
rect(460,370,20,80);
    this.doBlocks();
         wallpaper(-2, 7, 740, 45);
         wallpaper(-2, 30, 740, 45);
           wallpaper(-2, 53, 740, 45);
     wallpaper2(217, 198, 29, 45);
      wallpaper2(478, 198, 29, 45); 
    
      fill(0, 200, 100);
        rect(217,53,29,162);
                rect(478,53,29,162);
                 rect(159,53,29,75);
                  rect(623,53,29,105);
                            
      rect(478,273,29,82);
       rect(159,186,29,87);
       rect(-15,53,29,470);
      rect(683,53,29,470);
                       wallpaper2(159, 111, 29, 45);
                     
                          rect(565,215,87,29,10);
              fill(196, 196, 196);
                rect(594,87,29,70,10,10,0,0);  
                 fill(255, 255, 255);
                rect(594,87,19,60,10,10,0,0); 
                   fill(201, 201, 201);
                noStroke();
                rect(565,157,87,29,10);
                fill(0, 8, 252,100);
                rect(595,160,50,12,5);
    fill(69, 69, 69);
    rect(565,175,87,10);
        
          
         
         
            wallpaper2(390, 302, 117, 29);
            wallpaper2(478, 330, 29, 29);
               wallpaper2(478, 273, 87, 29);
               wallpaper2(623, 273, 87, 29);
                  wallpaper2(43, 215, 116, 29);
                    wallpaper2(159, 272, 29, 29);
                      wallpaper2(218, 302, 115, 29);
                     
                 fill(140, 140, 140);
                stand(300,330,0.65);
                stand(425,330,0.65);
                stand(130,240,0.65);
                picture(70,230,0.3,1);
               
                noStroke();
                 fill(0,200,100);
                   rect(478,273,29,62); 
                   rect(478,395,29,62);
                   rect(159,333,29,60);
                 rect(217,274,29,200);
               wallpaper2(218, 449, 115, 25);
                 wallpaper2(392, 449, 115, 25);
                   wallpaper2(44, 449, 115, 25);
                     wallpaper2(44, 390, 144, 25);
                 fill(59, 59, 59);
                   rect(0,506,729,29);
                   rect(560,330,55,139,20);
                   fill(89, 89, 89);
                   rect(566,330,55,139,20);
                   fill(214, 214, 214);
                   ellipse(600,370,30,30);
                   ellipse(590,440,30,30);
                   fill(0,200,100);
                     rect(44,456,29,50);
                     fill(59);
                     rect(72,302,29,29);
                       flowerPot(604, 405, 0.5);
                        flowerPot(584, 345, 0.5);
                    clock(128, 42,  0.25);
                    noStroke();
                    fill(105, 68, 0);
                    rect(245,156,60,29);
                    rect(420,156,60,29);
                     fill(122, 77, 0);
                    rect(245,127,60,29);
                    rect(420,127,60,29);
                    fill(143, 88, 0);
                    rect(245,50,235,77);
                    mirror(55,45,0.4);
                    stand(55,100,0.6);
                   flowerPot(630,220,0.5);
lamp(255,320,0.4);
lamp(470,320,0.4);
noStroke();

fill(252, 252, 252);
arc(90, 490, 40, 30, 1, 180);   
    fill(219, 219, 219);
ellipse(90,487,40,25);
 fill(189, 189, 189);
                noStroke();
                
                rect(70,465,10,40,5);
                fill(255, 255, 255);
                rect(70,465,10,20,5);
                    fill(0, 0, 0);
ellipse(88,490,5,5);
                        pushMatrix();
    translate(Cabinetx, Cabinety);
    rotate(Cangle);

  cabinet(154, -510, 0.5);
   cabinet(294, -510, 0.5);
    popMatrix();
    pushMatrix();
    scale(2,1);
   carpet(182,400,0.7);
   popMatrix();
   pushMatrix();
   
    LuigiPlayer(playerX + 12, playerY - 15);
    popMatrix();
 
      if (lightStrike){
        fill(255, 255, 255,100);
        rect(0,0,1000,1000);
    }
        
    
  

    
                   
};

Scene.prototype.update = function(){
    this.player.move();
};

Scene.prototype.run = function(){
    this.draw();
    this.update();
};
}

var TileColors = [color(71, 45, 0), color(0, 0, 0,10), color(0, 0, 0,0)];
var TileIm = new Image(['A',
                       ], TileColors);
var Tile = new BlockType(TileIm, 'solid', 'T');


var BlockTypeA = new BlockType(TileIm, 'passable', 'A', { invisible: true });

var playerIm = new Image(['A',
                        '',], [color(26, 0, 255), color(0, 255, 0)]);

var Scene1 = new Scene([
                        'TTTTTTTTTTTTTTTTTTTTTTTTT',
                        'TTTTTTT-TTTTTTTTTT---TT-T',
                        'T-----T-TTT----TTT---TT-T',
                        'T-------TTT----TTT--TTT-T',
                        'T-----T-T--------T------T',
                        'T-TTTTT-T--------T--TTT-T',
                        'T-----T-----------------T',
                        'T-----T-T--------TTT--TTT',
                        'T--T----TTTT--TTTT-----TT',
                        'T-----T-T-TT--TT-T--TT-TT',
                        'T-----T-T-----------TT--T',
                        'T-TTTTT-T--------T--TT--T',
                        'T-------T--------T--TT--T',
                        'T-TTTT--TTTT--TTTT--TT-TT',
                        'T-TT-------------------TT',
                        'TTTTTTTTTTTTTTTTTTTTTTTTT',
                        
                        
                        
                        ], [Tile,BlockTypeA], 29, 29, [playerIm]);
                
                        
var grid = [];
var res = 14;


var gridPattern = [
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
'------------TT--TTTTTTTTTTTTTTTTTTTTT-------TTT---TTTTT',
'T-----------TT--TTTTTTTTTTTTTTTTTTTTT-------TTT---TTTTT',
'T-----------TT--TTTTTTTTTTTTTTTTTTTTT-------TTT---TTTTT',
'T-----------TT--TTTTTTTTTTTTTTTTTTTTT-------TTT---TTTTT',
'T-----------TT--TTTTTTTTTTTTTTTTTTTTT-------TTT---TTTTT',
'T-----------TT--TTTTTTTTTTTTTTTTTTTTT-------TTT---TTTTT',
'T-----------TT--TTTTTTTTTTTTTTTTTTTTT-------TTT---T',
'T-----------TT--TTTTTT---------TTTTTT-------TTT---T',
'T-----------TT--TTTTTT---------TTTTTT-------TTT---T',
'T---------------TTTTTT---------TTTTTT-------------T',
'T---------------TTTTTT---------TTTTTT-------------T',
'T---------------TT-----------------TT-------------T',
'T---------------TT-----------------TT-------------T',
'T-----------TT--TT-----------------TT-------------T',
'T---TTTTTTTTTT--TT-----------------TT-------------T',
'T---TTTTTTTTTT------------------------------------T',
'T-----------TT------------------------------------T',
'T-----------TT------------------------------------T',
'T-----------TT--TT-----------------TTTTTT----TTTTTT',
'T-----------TT--TT-----------------TT-------------T',
'T-----TT--------TTTTTTTT-----TTTTTTTT-------------T',
'T-----TT--------TT-----------------TT----------TTTT',
'T-----------TT--TT-----------------TT----------TTTT',
'T-----------TT--TT-----------------TT----------TTTT',
'T-----------TT--TT--------------------------------T',
'T-----------TT--TT--------------------------------T',
'T---TTTTTTTTTT--TT--------------------------------T',
'T---TTTTTTTTTT--TT-----------------TT-------------T',
'T---------------TT-----------------TT-------------T',
'T---------------TT-----------------TT-------------T',
'T---------------TT-----------------TT-------------T',
'T---TTTTTTTT----TTTTTTTT-----TTTTTTTT----------TTTT',
'T---TT-----------------------------------------TTTT',
'T---TT-----------------------------------------TTTT',
'T---TT-----------------------------------------TTTT',
'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
];
noStroke();
rectMode(CENTER);

// Raycasting function
var Raycast = function(x1, y1, x2, y2) {
    var dx = x2 - x1,
        dy = y2 - y1,
        steps = Math.max(Math.abs(dx), Math.abs(dy)),
        xInc = dx / steps,
        yInc = dy / steps,
        x = x1,
        y = y1;

    for (var i = 0; i <= steps; i++) {
        if (grid[Math.floor(y)][Math.floor(x)] < 0) {
            return [x, y];
        }
        x += xInc;
        y += yInc;
    }

    return false;
};

for (var y = 0; y < gridPattern.length; y++) {
    if (!grid[y]) { grid[y] = []; }
    for (var x = 0; x < gridPattern[y].length; x++) {
        grid[y][x] = (gridPattern[y][x] === 'T') ? -1 : 0; // -1 for 'T', 0 for '-'
    }
}

var mskG = createGraphics(width, height, P2D);
var bkgG = createGraphics(width, height, P2D);
var mapLights = [
  { x: 8.5, y: 8, radius: 2 },
  { x: 16, y: 8, radius: 2 }
];

function drawMaskedBeam(playerX, playerY, lightPoints) {

  mskG.background(214, 214, 214);  
  mskG.noStroke();
  mskG.fill(0, 0, 0);
  
  mskG.beginShape();
  mskG.vertex(playerX, playerY);
for (var i = 0; i < mapLights.length; i++) {
  var lamp = mapLights[i];
  var px = lamp.x * cellSize + mapOffsetX + cellSize / 2;
  var py = lamp.y * cellSize + mapOffsetY + cellSize / 2;


  var wave = sin(frameCount * 5 + i * 10);
  var pulse = map(wave, -1, 1, 1, 1.2);  

  var baseRadius = lamp.radius * cellSize;
  var flickerRadius = baseRadius * pulse;

  for (var r = flickerRadius; r > 0; r -= 6) {
    var alpha = map(r, 0, flickerRadius, 255, 0); 
    mskG.fill(0, 0, 0, alpha);
    mskG.ellipse(px, py, r, r);
  }
}







if (ToggleF){
  for (var i = 0; i < lightPoints.length; i++) {
    mskG.vertex(lightPoints[i][0], lightPoints[i][1]);
  }
}
  
  mskG.endShape(CLOSE);

  var msk = mskG.get();

 
  bkgG.background(0); 


  var bkg = bkgG.get();
  bkg.mask(msk);

  image(bkg, 0, 0);
}




var ghostHP = 100;        
var lastDamageTime = 0;   
var currentBeamAngle = 0;       
var beamRotationSpeed = 0.5;   
var batteryTile = null;      
var lastBatterySpawn = 0;       
var batterySpawnDelay = 0;    

var batteryPack = function(x,y,s){
    pushMatrix();
    translate(x,y);
    scale(s);
    pushMatrix();
    rotate(40);
    strokeWeight(5);
    stroke(255, 255, 255,100);
    fill(255, 0, 0);
    rect(0,0,30,45,0,0,10,10);
    fill(194, 194, 194);
    ellipse(15.5,0,30,10);
    fill(222, 222, 222);
    rect(10,-10,10,10,2);
    ellipse(15.5,-7,10,5);
    fill(255, 255, 255);
    textSize(20);
    text("+",8,20);
    text("-",12,40);
    popMatrix();
    popMatrix();
};

function spawnBattery() {
  var openTiles = [];

 for (var y = 0; y < Scene1.info.length; y++) {
    for (var x = 0; x < Scene1.info[y].length; x++) {
        if (Scene1.info[y][x] === '-') {
            openTiles.push({ x: x, y: y });
        }
    }
}

  if (openTiles.length > 0) {
    var randIndex = floor(random(openTiles.length));
    batteryTile = openTiles[randIndex];
  }
}


lastBatterySpawn = millis();
batterySpawnDelay = random(30000, 60000);



var stunStartTime = null;
var stunDuration = 1000; 
var aiPath = [];     
var aiPathIndex = 0;   

function findPath(startX, startY, goalX, goalY) {
  var openSet = [{ x: startX, y: startY, f: 0, g: 0, h: 0, parent: null }];
  var closedSet = [];

  function heuristic(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  }

  function isWalkable(x, y) {
    return (
      x >= 0 && x < cols &&
      y >= 0 && y < rows &&
      Scene1.info[y].charAt(x) === '-'
    );
  }

  while (openSet.length > 0) {
    var currentIndex = 0;
    for (var i = 1; i < openSet.length; i++) {
      if (openSet[i].f < openSet[currentIndex].f) {
        currentIndex = i;
      }
    }

    var current = openSet.splice(currentIndex, 1)[0];
    closedSet.push(current);

    if (current.x === goalX && current.y === goalY) {
      var path = [];
      var temp = current;
      while (temp) {
        path.push({ x: temp.x, y: temp.y });
        temp = temp.parent;
      }
      path.reverse();
      return path;
    }

    var neighbors = [
      { x: current.x + 1, y: current.y },
      { x: current.x - 1, y: current.y },
      { x: current.x, y: current.y + 1 },
      { x: current.x, y: current.y - 1 },
    ];

    for (var n = 0; n < neighbors.length; n++) {
      var neighbor = neighbors[n];

      if (!isWalkable(neighbor.x, neighbor.y)) {
        continue;
      }

      var inClosed = false;
      for (var c = 0; c < closedSet.length; c++) {
        if (closedSet[c].x === neighbor.x && closedSet[c].y === neighbor.y) {
          inClosed = true;
          break;
        }
      }
      if (inClosed) {
        continue;
      }

      var g = current.g + 1;
      var h = heuristic(neighbor, { x: goalX, y: goalY });
      var f = g + h;

      var existing = null;
      for (var o = 0; o < openSet.length; o++) {
        if (openSet[o].x === neighbor.x && openSet[o].y === neighbor.y) {
          existing = openSet[o];
          break;
        }
      }

      if (existing) {
        if (g < existing.g) {
          existing.g = g;
          existing.f = f;
          existing.parent = current;
        }
      } else {
        openSet.push({
          x: neighbor.x,
          y: neighbor.y,
          g: g,
          h: h,
          f: f,
          parent: current
        });
      }
    }
  }

  return null;
}


function getFarTargetTile(x, y) {
  var farPositions = [];

  for (var row = 0; row < rows; row++) {
    for (var col = 0; col < cols; col++) {
      if (Scene1.info[row].charAt(col) === '-') {
        var dx = col - x;
        var dy = row - y;
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 8) {
          farPositions.push({ x: col, y: row });
        }
      }
    }
  }

  if (farPositions.length > 0) {
    return farPositions[Math.floor(Math.random() * farPositions.length)];
  } else {
   
    return getAllValidPositions()[Math.floor(Math.random() * getAllValidPositions().length)];
  }
}

function pathBlockedByWall(x1, y1, x2, y2) {
  var dx = x2 - x1;
  var dy = y2 - y1;
  var steps = Math.max(Math.abs(dx), Math.abs(dy));
  var stepX = dx / steps;
  var stepY = dy / steps;

  var x = x1;
  var y = y1;

  for (var i = 0; i < steps; i++) {
    x += stepX;
    y += stepY;
    var tx = Math.floor(x);
    var ty = Math.floor(y);

    if (
      ty < 0 || ty >= rows || tx < 0 || tx >= cols ||
      Scene1.info[ty].charAt(tx) === 'T'
    ) {
      return true;
    }
  }

  return false;
}

function luigiFacingGhost() {
  var luigiDir = activeKey;
  var gx = ghostX - Math.floor(playerX / cellSize);
  var gy = ghostY - Math.floor(playerY / cellSize);

  switch (luigiDir) {
    case 'up': return gy < 0;
    case 'down': return gy > 0;
    case 'left': return gx < 0;
    case 'right': return gx > 0;
    default: return false;
  }
}

function findPathAvoidingT(startX, startY, goalX, goalY) {
  var cols = Scene1.info[0].length;
  var rows = Scene1.info.length;

  function isWalkable(x, y) {
    if (x < 0 || x >= cols || y < 0 || y >= rows) {
      return false;
    }
    return Scene1.info[y].charAt(x) !== "T";
  }

  function heuristic(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  }

  function Node(x, y, cost, priority, parent) {
    this.x = x;
    this.y = y;
    this.cost = cost;
    this.priority = priority;
    this.parent = parent;
  }

  function PriorityQueue() {
    this.nodes = [];
  }
  PriorityQueue.prototype.enqueue = function(node) {
    this.nodes.push(node);
    this.nodes.sort(function(a, b) {
      return a.priority - b.priority;
    });
  };
  PriorityQueue.prototype.dequeue = function() {
    return this.nodes.shift();
  };
  PriorityQueue.prototype.isEmpty = function() {
    return this.nodes.length === 0;
  };

  var openSet = new PriorityQueue();
  var gScore = [];
  for (var i = 0; i < rows; i++) {
    gScore[i] = [];
    for (var j = 0; j < cols; j++) {
      gScore[i][j] = Infinity;
    }
  }

  gScore[startY][startX] = 0;
  openSet.enqueue(new Node(startX, startY, 0, heuristic({x: startX, y: startY}, {x: goalX, y: goalY}), null));

  while (!openSet.isEmpty()) {
    var current = openSet.dequeue();

    if (current.x === goalX && current.y === goalY) {

      var path = [];
      var node = current;
      while (node !== null) {
        path.push({x: node.x, y: node.y});
        node = node.parent;
      }
      path.reverse();
      return path;
    }

    var neighbors = [
      {x: current.x + 1, y: current.y},
      {x: current.x - 1, y: current.y},
      {x: current.x, y: current.y + 1},
      {x: current.x, y: current.y - 1}
    ];

    for (var k = 0; k < neighbors.length; k++) {
      var neighbor = neighbors[k];
      if (!isWalkable(neighbor.x, neighbor.y)) {
        continue;
      }

      var tentative_gScore = gScore[current.y][current.x] + 1;

      if (tentative_gScore < gScore[neighbor.y][neighbor.x]) {
        gScore[neighbor.y][neighbor.x] = tentative_gScore;
        var fScore = tentative_gScore + heuristic(neighbor, {x: goalX, y: goalY});
        openSet.enqueue(new Node(neighbor.x, neighbor.y, tentative_gScore, fScore, current));
      }
    }
  }


  return null;
}

var lastStunTime = 0;
var stunCooldown = 5000; 
var stunnedRecently = false; 
var exposed = false;
var exposedStartTime = 0;
var exposedDuration = 5000; 
function canStun() {
  return (millis() - lastStunTime >= stunCooldown);
}

function teleportBlueAI() {
    var validPositions = getAllValidPositions();
    if (validPositions.length > 0) {
        var randomIndex = Math.floor(Math.random() * validPositions.length);
        var dest = validPositions[randomIndex];

       
        blueGoobX = dest.x;
        blueGoobY = dest.y;

        blueGoobPosX = blueGoobX * cellSize;
        blueGoobPosY = blueGoobY * cellSize;

        blueGoobTargetX = blueGoobX;
        blueGoobTargetY = blueGoobY;
        blueGoobPath = [];
        blueGoobPathIndex = 0;
    }
}


function moveBlueAI() {
   
    var x = blueGoobX;
    var y = blueGoobY;

    var validMoves = getValidMoves(x, y);
    if (validMoves.length > 0) {
        var idx = validMoves[Math.floor(Math.random() * validMoves.length)];
        blueAiX = idx % cols;
        blueAiY = Math.floor(idx / cols);

        blueGoobTargetX = blueAiX;
        blueGoobTargetY = blueAiY;
    } else {
     
        blueAiX = x;
        blueAiY = y;
        blueGoobTargetX = x;
        blueGoobTargetY = y;
    }
}


var smokeParticles = [];




var gameWon = false;
var winStartTime = 0;
var winZoom = 1;
var winTextX = -500;  
var winTextTargetX = 0; 


function canStun() {
  return (millis() - lastStunTime >= stunCooldown);
}

var BooX = 12.70;
var BooY = 10;
var BooPosX = BooX * cellSize;
var BooPosY = BooY * cellSize;
var BooTargetX = BooX;
var BooTargetY = BooY;
var BooAIState = "attack";
var BooPath = [];
var BooPathIndex = 0;
var BooSpeed = 0.9;
var BooHP = 100;
var BooFrozen = false;
var canMoveBoo = true;
var BooKill = false;
var BooRunawayStartTime = null;

function teleportBoo() {
    var validPositions = getAllValidPositions();
    if (validPositions.length > 0) {
        var randomIndex = Math.floor(Math.random() * validPositions.length);
        BooX = validPositions[randomIndex].x;
        BooY = validPositions[randomIndex].y;
        BooPosX = BooX * cellSize;
        BooPosY = BooY * cellSize;
    }
}




var updateKingBoo = function() {
    var canMoveBoo = true;
    var allGoobsDead = (ghostHP <= 0 && blueGoobHP <= 0 && redGoobHP <= 0);

    if (BooFrozen) {
        if (allGoobsDead && BooAIState !== "runaway") {
            BooAIState = "runaway";
            BooSpeed = 4;

            var farTile = getFarTargetTile(BooX, BooY);
            var path = findPathAvoidingT(BooX, BooY, farTile.x, farTile.y);

            if (path && path.length > 1) {
                BooPath = path;
                BooPathIndex = 1;
                BooTargetX = BooPath[BooPathIndex].x;
                BooTargetY = BooPath[BooPathIndex].y;
            } else {
                BooAIState = "attack";
                BooSpeed = 2;
                BooTargetX = Math.floor(playerX / cellSize);
                BooTargetY = Math.floor(playerY / cellSize);
            }
        } else if (!allGoobsDead) {
            BooAIState = "frozen";
            canMoveBoo = false;
        }
    } else {
        if (BooAIState === "frozen") {
            BooAIState = "attack";
        }
        canMoveBoo = true;
    }

    if (BooAIState === "runaway") {
        var targetPosX = BooTargetX * cellSize;
        var targetPosY = BooTargetY * cellSize;

        if (BooPosX < targetPosX) {
            BooPosX = Math.min(BooPosX + BooSpeed, targetPosX);
        } else if (BooPosX > targetPosX) {
            BooPosX = Math.max(BooPosX - BooSpeed, targetPosX);
        }

        if (BooPosY < targetPosY) {
            BooPosY = Math.min(BooPosY + BooSpeed, targetPosY);
        } else if (BooPosY > targetPosY) {
            BooPosY = Math.max(BooPosY - BooSpeed, targetPosY);
        }

        if (BooPosX === targetPosX && BooPosY === targetPosY) {
            BooX = BooTargetX;
            BooY = BooTargetY;

            if (BooPath && BooPathIndex < BooPath.length - 1) {
                BooPathIndex++;
                BooTargetX = BooPath[BooPathIndex].x;
                BooTargetY = BooPath[BooPathIndex].y;
            } else {
                playSound(getSound("rpg/step-heavy"));
                teleportBoo();
                BooAIState = "attack";
                BooSpeed = 2;
            }
        }
    }

    if (canMoveBoo && BooAIState === "attack" && BooHP > 0) {
        var playerTileX = Math.floor(playerX / cellSize);
        var playerTileY = Math.floor(playerY / cellSize);

        var chasePathBoo = findPath(BooX, BooY, playerTileX, playerTileY);

        if (chasePathBoo && chasePathBoo.length > 1) {
            BooPath = chasePathBoo;
            BooPathIndex = 1;
            BooTargetX = BooPath[BooPathIndex].x;
            BooTargetY = BooPath[BooPathIndex].y;
        } else if (chasePathBoo && chasePathBoo.length === 1) {
            BooKill = true;
            scene = 4;
        } else {
            BooTargetX = playerTileX;
            BooTargetY = playerTileY;
        }
    }

    if (canMoveBoo && BooAIState === "attack") {
        var targetPosX = BooTargetX * cellSize;
        var targetPosY = BooTargetY * cellSize;

        if (BooPosX < targetPosX) {
            BooPosX = Math.min(BooPosX + BooSpeed, targetPosX);
        } else if (BooPosX > targetPosX) {
            BooPosX = Math.max(BooPosX - BooSpeed, targetPosX);
        }

        if (BooPosY < targetPosY) {
            BooPosY = Math.min(BooPosY + BooSpeed, targetPosY);
        } else if (BooPosY > targetPosY) {
            BooPosY = Math.max(BooPosY - BooSpeed, targetPosY);
        }

        if (BooPosX === targetPosX && BooPosY === targetPosY) {
            BooX = BooTargetX;
            BooY = BooTargetY;

            var ptx = Math.floor(playerX / cellSize);
            var pty = Math.floor(playerY / cellSize);

            if (frameCount % moveDelay === 0) {
                var chasePathBoo2 = findPath(BooX, BooY, ptx, pty);

                if (chasePathBoo2 && chasePathBoo2.length > 1) {
                    BooPath = chasePathBoo2;
                    BooPathIndex = 1;
                    BooTargetX = BooPath[BooPathIndex].x;
                    BooTargetY = BooPath[BooPathIndex].y;
                } else if (chasePathBoo2 && chasePathBoo2.length === 1) {
                    BooKill = true;
                    scene = 4;
                } else {
                    BooTargetX = ptx;
                    BooTargetY = pty;
                }
            } else {
                BooTargetX = ptx;
                BooTargetY = pty;
            }
        }

        var playerCenterX = playerX + 16;
        var playerCenterY = playerY + 16;

        var booCenterX = BooPosX + mapOffsetX + cellSize / 2;
        var booCenterY = BooPosY + mapOffsetY + cellSize / 2;

        var dxVicBoo = playerCenterX - booCenterX;
        var dyVicBoo = playerCenterY - booCenterY;
        var distanceBoo = Math.sqrt(dxVicBoo * dxVicBoo + dyVicBoo * dyVicBoo);

        var killRadius = cellSize * 1.75;

        if (distanceBoo <= killRadius && !BooFrozen && BooHP > 0) {
            BooKill = true;
            scene = 4;
        }
    }

    if (allGoobsDead && BooFrozen && ToggleF && BooHP > 0) {
        BooHP -= 1;
    }
};

var sceneStartTime = null;
var invinciblePeriod = 5000;

var Game = function() {
 
    if (scene === 3 && sceneStartTime === null) {
        sceneStartTime = millis();
    }

    var isInvincible = false;
    if (sceneStartTime !== null) {
        isInvincible = (millis() - sceneStartTime < invinciblePeriod);
    }

    if (isInvincible) {
        BooX = 12.7;
        BooY = 10;
        AIState = null;
        blueGoobState = null;
        redGoobState = null;
    } else {
      
        if (AIState === null){ AIState = "wander";}
        if (blueGoobState === null) {blueGoobState = "wander";}
        if (redGoobState === null) {redGoobState = "wander";}
    }
if (millis() > nextLightningTime) {
  lightStrike = true;
  lightStrikeStart = millis(); 
  nextLightningTime = millis() + random(30000, 60000);
}


if (lightStrike) {
var elapsed = millis() - lightStrikeStart;

 

if (lightStrike) {
var elapsed = millis() - lightStrikeStart;

  if (elapsed < 100) {
    flashActive = true; // Flash 1
    playSound(getSound("retro/boom1"));
  } else if (elapsed < 250) {
    flashActive = false; // Pause
  } else if (elapsed < 350) {
    flashActive = true; // Flash 2
     playSound(getSound("retro/boom2"));
  } else {
    flashActive = false;
    lightStrike = false; // End
  }
}

}


 background(61, 0, 0);
 pushMatrix();
translate(0,20);
 if (gameWon) {
  
  winZoom = min(1.5, winZoom + 0.01);

  pushMatrix();
  translate(width / 2, height / 2);
  scale(winZoom);
  translate(-playerX - 16, -playerY - 16); 
 }
  noStroke();
  rectMode(LEFT);
  {// RUN SCENE
Scene1.run();

// === Beam Logic ===
var beamAngle = Math.PI / 3;
var rayCount = 20;
var stepSize = 0.3;
var angleStep = beamAngle / rayCount;
var lightPoints = [];
var targetBeamAngle = currentBeamAngle;

if (activeKey === 'up') { targetBeamAngle = -Math.PI / 2; }
else if (activeKey === 'down') { targetBeamAngle = Math.PI / 2; }
else if (activeKey === 'left') { targetBeamAngle = Math.PI; }
else if (activeKey === 'right') { targetBeamAngle = 0; }

var angleDiff = targetBeamAngle - currentBeamAngle;
while (angleDiff > Math.PI) { angleDiff -= 2 * Math.PI; }
while (angleDiff < -Math.PI) { angleDiff += 2 * Math.PI; }
currentBeamAngle += angleDiff * beamRotationSpeed;

var offsetX = Math.cos(currentBeamAngle) * 35 + 9;
var offsetY = Math.sin(currentBeamAngle) * 15 + 10;
if (activeKey === 'right'){
    offsetX = 42;
    offsetY = 12;
}
if (activeKey === 'left'){
    offsetX = -12;
}
if (activeKey === 'up'){
    offsetX = 25;
    offsetY = -5;
}
var beamOriginX = playerX + offsetX;
var beamOriginY = playerY + offsetY;
var lightX = beamOriginX / res;
var lightY = beamOriginY / res;

var startAngle = currentBeamAngle - beamAngle / 2;

GhostBurn = false;            // Yellow
redGoobBurning = false;       // Red
blueGoobBurning = false;
BooFrozen = false;

// === Raycast fan ===
for (var i = 0; i <= rayCount; i++) {
  var angle = startAngle + i * angleStep;
  var dx = Math.cos(angle);
  var dy = Math.sin(angle);
  var dist = 0;
  var maxDist = 10;
  var hit = false;
  var testX, testY, pixelX, pixelY;

  while (dist < maxDist && !hit) {
    dist += stepSize;
    testX = lightX + dx * dist;
    testY = lightY + dy * dist;

    if (Raycast(testX, testY, lightX, lightY)) { hit = true; }

    pixelX = testX * res;
    pixelY = testY * res;

    // Yellow Goob check
    var yellowCenterX = posX + mapOffsetX + cellSize / 2;
    var yellowCenterY = posY + mapOffsetY + cellSize / 2;
    var dxy = pixelX - yellowCenterX;
    var dyy = pixelY - yellowCenterY;
    var distYellow = Math.sqrt(dxy * dxy + dyy * dyy);
    if (distYellow < cellSize / 2 && ToggleF) { GhostBurn = true;
  
    }

    // Red Goob check
    var redCenterX = redGoobPosX + mapOffsetX + cellSize / 2;
    var redCenterY = redGoobPosY + mapOffsetY + cellSize / 2;
    var dxr = pixelX - redCenterX;
    var dyr = pixelY - redCenterY;
    var distRed = Math.sqrt(dxr * dxr + dyr * dyr);
    if (distRed < cellSize / 2 && ToggleF) { redGoobBurning = true; }

    // Blue Goob check
    var blueCenterX = blueGoobPosX + mapOffsetX + cellSize / 2;
    var blueCenterY = blueGoobPosY + mapOffsetY + cellSize / 2;
    var dxb = pixelX - blueCenterX;
    var dyb = pixelY - blueCenterY;
    var distBlue = Math.sqrt(dxb * dxb + dyb * dyb);
    if (distBlue < cellSize / 2 && ToggleF) { blueGoobBurning = true; }
   
// King Boo check
var booCenterX = BooPosX + mapOffsetX + cellSize / 2;
var booCenterY = BooPosY + mapOffsetY + cellSize / 2;
var dxb = pixelX - booCenterX;
var dyb = pixelY - booCenterY;
var distBoo = Math.sqrt(dxb * dxb + dyb * dyb);


if (distBoo < cellSize / 2 && ToggleF) {
    BooFrozen = true;
   
} 
    
    
  }


  lightPoints.push([
    (hit ? testX : lightX + dx * maxDist) * res - 11,
    (hit ? testY : lightY + dy * maxDist) * res + 10
  ]);
}

if (gameWon === false && flashActive === false) {
  //if (ToggleF) { 
  drawMaskedBeam(beamOriginX, beamOriginY, lightPoints); 
  
//}
  //else {
  //  fill(0, 0, 0, 230);
   // rect(0, 0, 1000, 1000);
  //}
}

// === Ghost Damage Handling (Yellow) ===
if (GhostBurn && ToggleF && ghostHP > 0) {
  var nowY = millis();
  if (!lastDamageTime) { lastDamageTime = nowY; }
  if (nowY - lastDamageTime > 150) {
    ghostHP = Math.max(ghostHP - 1, 0);
    lastDamageTime = nowY;
  }
} else {
  lastDamageTime = 0;
}

// Yellow ghost HP display
if (GhostBurn && ToggleF && ghostHP > 0) {
  var ghostCenterX = posX + mapOffsetX + cellSize / 2;
  var ghostCenterY = posY + mapOffsetY + cellSize / 2;
  var ghostRadius = cellSize / 2;
  fill(255, 0, 0);
  textSize(16);
  textAlign(CENTER, BOTTOM);
  text(ghostHP + "%", ghostCenterX, ghostCenterY - ghostRadius - 55);
}


if (redGoobBurning && ToggleF && redGoobHP > 0 && Ghosts>=2) {
  var nowR = millis();
  if (!redGoobLastDamageTime) { redGoobLastDamageTime = nowR; }
  if (nowR - redGoobLastDamageTime > 150) {
    redGoobHP = Math.max(redGoobHP - 1, 0);
    redGoobLastDamageTime = nowR;
  }
} else {
  redGoobLastDamageTime = 0;
}


if (blueGoobBurning && ToggleF && blueGoobHP > 0 && Ghosts >= 3) {
  
  var nowB = millis();
  if (!blueGoobLastDamageTime) { blueGoobLastDamageTime = nowB; }
  if (nowB - blueGoobLastDamageTime > 150) {
    blueGoobHP = Math.max(blueGoobHP - 1, 0);
    blueGoobLastDamageTime = nowB;
  }
} else {
  blueGoobLastDamageTime = 0;
}







if (redGoobBurning && ToggleF && redGoobHP > 0 && Ghosts >=2) {
  var redCenterX = redGoobPosX + mapOffsetX + cellSize / 2;
  var redCenterY = redGoobPosY + mapOffsetY + cellSize / 2;
  var redRadius = cellSize / 2;

var hpAlpha = 255 * (1 - redBurnTransition);

fill(255, 0, 0, hpAlpha);
textSize(16);
textAlign(CENTER, BOTTOM);
text(redGoobHP + "%", redCenterX, redCenterY - redRadius - 55);

}


if (blueGoobBurning && ToggleF && blueGoobHP > 0 && Ghosts >= 3) {
  var blueCenterX = blueGoobPosX + mapOffsetX + cellSize / 2;
  var blueCenterY = blueGoobPosY + mapOffsetY + cellSize / 2;
  var blueRadius = cellSize / 2;

  fill(0, 100, 255); // bright blue text
  textSize(16);
  textAlign(CENTER, BOTTOM);
  text(blueGoobHP + "%", blueCenterX, blueCenterY - blueRadius - 55);
}






if (Ghosts >= 3){

if (blueGoobBurning) {
  if (!blueGoobStunnedRecently && blueGoobState !== "stun") {
    if (millis() - blueGoobLastStunTime >= stunCooldown) {
        playSound(getSound("retro/laser2"));
         playSound(getSound("retro/rumble"));
      playSound(getSound("retro/thruster-short"));
      blueGoobState = "stun";
     
      blueGoobStunStartTime = millis();
      blueGoobLastStunTime = millis();
      blueGoobStunnedRecently = true;
    }
  }
} else {
  blueGoobStunnedRecently = false;
}

var canMoveBlue = true;

var currentBlueSpeed = blueGoobExposed ? blueGoobBurnSpeed : blueGoobSpeed;


if (blueGoobState === "stun") {
  if (millis() - blueGoobStunStartTime >= stunDuration) {
    blueGoobState = "runaway";
    var targetBg = getFarTargetTile(blueGoobX, blueGoobY);
    var pathBg = findPathAvoidingT(blueGoobX, blueGoobY, targetBg.x, targetBg.y);
    if (pathBg && pathBg.length > 1) {
      blueGoobPath = pathBg;
      blueGoobPathIndex = 1;
      blueGoobTargetX = blueGoobPath[blueGoobPathIndex].x;
      blueGoobTargetY = blueGoobPath[blueGoobPathIndex].y;
    } else {
      blueGoobState = "wander";
    }
  } else {
    canMoveBlue = false;
  }
}

if (blueGoobState === "runaway") {
  canMoveBlue = true;
} else {

  if (canMoveBlue && blueGoobState !== "attack" && blueGoobHP > 0 && !blueGoobBurning) {
    var ptxB = Math.floor(playerX / cellSize);
    var ptyB = Math.floor(playerY / cellSize);
    var dxB = blueGoobX - ptxB;
    var dyB = blueGoobY - ptyB;
    var distTilesB = Math.sqrt(dxB * dxB + dyB * dyB);

    if (
      distTilesB <= 12 && 
      !pathBlockedByWall(blueGoobX, blueGoobY, ptxB, ptyB) &&
      !luigiFacingGhost()
    ) {
      blueGoobState = "attack";
      var chasePathBg = findPath(blueGoobX, blueGoobY, ptxB, ptyB);
      if (chasePathBg && chasePathBg.length > 0) {
        blueGoobPath = chasePathBg;
        blueGoobPathIndex = 1;

        if (blueGoobPathIndex < blueGoobPath.length) {
          blueGoobTargetX = blueGoobPath[blueGoobPathIndex].x;
          blueGoobTargetY = blueGoobPath[blueGoobPathIndex].y;
        } else {
            blueKill = true;
            if (blueGoobHP > 0){
          scene = 4; 
            }
        }
      }
    }
  }

 
  if (blueGoobState === "wander") {
    if (Math.floor(Math.random() * blueTeleportChance) === 0 && !blueGoobExposed) {
          playSound(getSound("rpg/step-heavy"));
      teleportBlueAI();
    } else {
      var tgtB = getFarTargetTile(blueGoobX, blueGoobY);
      var pthB = findPathAvoidingT(blueGoobX, blueGoobY, tgtB.x, tgtB.y);
      if (pthB && pthB.length > 1) {
        blueGoobPath = pthB;
        blueGoobPathIndex = 1;
        blueGoobTargetX = blueGoobPath[blueGoobPathIndex].x;
        blueGoobTargetY = blueGoobPath[blueGoobPathIndex].y;
      }
    }
  }
}

if (canMoveBlue) {
  var targetPosX = blueTargetX * cellSize;
  var targetPosY = blueTargetY * cellSize;

  if (blueGoobPosX < targetPosX) { 
      
      blueGoobPosX = Math.min(blueGoobPosX + currentBlueSpeed, targetPosX); 
      
  }
  else if (blueGoobPosX > targetPosX) { blueGoobPosX = Math.max(blueGoobPosX - currentBlueSpeed, targetPosX); }

  if (blueGoobPosY < targetPosY) { blueGoobPosY = Math.min(blueGoobPosY + currentBlueSpeed, targetPosY); }
  else if (blueGoobPosY > targetPosY) { blueGoobPosY = Math.max(blueGoobPosY - currentBlueSpeed, targetPosY); }


  if (blueGoobPosX === targetPosX && blueGoobPosY === targetPosY) {
    blueGoobX = blueTargetX;
    blueGoobY = blueTargetY;

    if (frameCount % moveDelay === 0) {
      if (blueGoobState === "wander") {
        if (Math.floor(Math.random() * blueTeleportChance) === 0) {
              playSound(getSound("rpg/step-heavy"));
          teleportBlueAI();
          blueTeleporting = true;
        } else {
          moveBlueAI();
          blueTeleporting = false;
        }
        blueTargetX = blueAiX;
        blueTargetY = blueAiY;

      } else if (blueGoobState === "runaway") {
        if (blueGoobPath && blueGoobPathIndex < blueGoobPath.length - 1) {
          blueGoobPathIndex++;
          blueTargetX = blueGoobPath[blueGoobPathIndex].x;
          blueTargetY = blueGoobPath[blueGoobPathIndex].y;
        } else {
          blueGoobState = "wander";
          moveBlueAI();
          blueTargetX = blueAiX;
          blueTargetY = blueAiY;
        }

      } else if (blueGoobState === "attack") {
        var ptx = Math.floor(playerX / cellSize);
        var pty = Math.floor(playerY / cellSize);
        if (luigiFacingGhost()) {
          blueGoobState = "wander";
          moveBlueAI();
          blueTargetX = blueAiX;
          blueTargetY = blueAiY;
        } else {
          var chasePathBg2 = findPath(blueGoobX, blueGoobY, ptx, pty);
          if (chasePathBg2 && chasePathBg2.length > 1) {
            blueGoobPath = chasePathBg2;
            blueGoobPathIndex = 1;
            blueTargetX = blueGoobPath[blueGoobPathIndex].x;
            blueTargetY = blueGoobPath[blueGoobPathIndex].y;
          } else {
            blueGoobState = "wander";
          }
        }
      }
    }
  }
}


if (blueGoobExposed || blueGoobState === "attack") {
    if (Ghosts >= 3){
  noStroke();
  rectMode(RIGHT);
  BlueGoob(blueGoobPosX + mapOffsetX, blueGoobPosY + mapOffsetY, 0.75);
    }
}


if (lightStrike){
      BlueGoob(blueGoobPosX + mapOffsetX, blueGoobPosY + mapOffsetY, 0.75);
}
}

if (Ghosts >=3){
if (millis() - blueGoobLastStunTime >= stunCooldown) { blueGoobStunnedRecently = false; }
if (blueGoobBurning) {
  blueGoobExposed = true;
  blueGoobExposedStartTime = millis();
} else {
  if (blueGoobExposed && millis() - blueGoobExposedStartTime > exposedDuration/2) { blueGoobExposed = false; }
}

if (blueGoobBurning) {
  if (!blueGoobStunnedRecently && blueGoobState !== "stun") {
    if (millis() - blueGoobLastStunTime >= stunCooldown) {
        
      blueGoobState = "stun";
    
     
      blueGoobStunStartTime = millis();
      blueGoobLastStunTime = millis();
      blueGoobStunnedRecently = true;
    }
  }
} else {
  blueGoobStunnedRecently = false;
}

}
 

if (canStun()) { stunnedRecently = false; }
if (GhostBurn) {
  exposed = true;
  exposedStartTime = millis();
} else {
  if (exposed && millis() - exposedStartTime > exposedDuration) { exposed = false; }
}

if (GhostBurn) {
  if (!stunnedRecently && AIState !== "stun") {
    if (canStun()) {
      AIState = "stun";
      playSound(getSound("retro/thruster-short"));
      playSound(getSound("retro/rumble"));
      stunStartTime = millis();
      lastStunTime = millis();
      stunnedRecently = true;
    }
  }
} else {
  stunnedRecently = false;
}

var canMoveAI = true;

if (AIState === "stun") {
  if (millis() - stunStartTime >= stunDuration) {
    AIState = "runaway";
    var targetYg = getFarTargetTile(ghostX, ghostY);
    var pathYg = findPathAvoidingT(ghostX, ghostY, targetYg.x, targetYg.y);
    if (pathYg && pathYg.length > 1) {
      aiPath = pathYg;
      aiPathIndex = 1;
      targetX = aiPath[aiPathIndex].x;
      targetY = aiPath[aiPathIndex].y;
    } else {
      AIState = "wander";
    }
  } else {
    canMoveAI = false;
  }
}

if (AIState === "runaway") {
  canMoveAI = true;
} else {
 
if (canMoveAI && AIState !== "attack" && ghostHP > 0 && !GhostBurn) {
  var playerTileX = Math.floor(playerX / cellSize);
  var playerTileY = Math.floor(playerY / cellSize);
  var dxTiles = ghostX - playerTileX;
  var dyTiles = ghostY - playerTileY;
  var distTiles = Math.sqrt(dxTiles * dxTiles + dyTiles * dyTiles);

  if (
    distTiles <= 10 &&
    !pathBlockedByWall(ghostX, ghostY, playerTileX, playerTileY) &&
    !luigiFacingGhost()
  ) {
   
    AIState = "attack";

    var chasePathYg = findPath(ghostX, ghostY, playerTileX, playerTileY);
    if (chasePathYg && chasePathYg.length > 0) {
      aiPath = chasePathYg;
      aiPathIndex = 1;

      if (aiPathIndex < aiPath.length) {
        
        targetX = aiPath[aiPathIndex].x;
        targetY = aiPath[aiPathIndex].y;
      } else {
      
        if (ghostHP > 0){
        scene = 4; 
        }
      }
    }
   
  }
}

}

var Teleporting = false;

if (canMoveAI) {
  var targetPosX = targetX * cellSize;
  var targetPosY = targetY * cellSize;

  if (posX < targetPosX) { posX = Math.min(posX + speed, targetPosX); }
  else if (posX > targetPosX) { posX = Math.max(posX - speed, targetPosX); }

  if (posY < targetPosY) { posY = Math.min(posY + speed, targetPosY); }
  else if (posY > targetPosY) { posY = Math.max(posY - speed, targetPosY); }

  if (posX === targetPosX && posY === targetPosY) {
    ghostX = targetX;
    ghostY = targetY;

    if (frameCount % moveDelay === 0) {
      if (AIState === "wander") {
        if (Math.floor(Math.random() * teleportChance) === 0) {
                playSound(getSound("rpg/step-heavy"));
          teleportAI();
          Teleporting = true;
        } else {
          moveAI();
          Teleporting = false;
        }
        targetX = aiX;
        targetY = aiY;
      } else if (AIState === "runaway") {
        if (aiPath && aiPathIndex < aiPath.length - 1) {
          aiPathIndex++;
          targetX = aiPath[aiPathIndex].x;
          targetY = aiPath[aiPathIndex].y;
        } else {
          AIState = "wander";
          moveAI();
          targetX = aiX;
          targetY = aiY;
        }
      } else if (AIState === "attack") {
        var ptx = Math.floor(playerX / cellSize);
        var pty = Math.floor(playerY / cellSize);
        if (luigiFacingGhost()) {
          AIState = "wander";
          moveAI();
          targetX = aiX;
          targetY = aiY;
        } else {
          var chasePathYg2 = findPath(ghostX, ghostY, ptx, pty);
          if (chasePathYg2 && chasePathYg2.length > 1) {
            aiPath = chasePathYg2;
            aiPathIndex = 1;
            targetX = aiPath[aiPathIndex].x;
            targetY = aiPath[aiPathIndex].y;
          } else {
            AIState = "wander";
          }
        }
      }
    }
  }
}


if (GhostBurn) {
    burnTransition = Math.min(1, burnTransition + burnSpeed); 
    
}
else { 
    burnTransition = Math.max(0, burnTransition - burnSpeed); 
    
}

if (exposed || (AIState === "attack" && ghostHP > 0)) {
    if (AIState !== "dead"){
  noStroke();
  rectMode(RIGHT);
  fill(255, 0, 0);
  YellowGoob(posX + mapOffsetX, posY + mapOffsetY, 0.75, burnTransition);
    }
}
if (lightStrike){
    if (AIState !== "dead"){
     YellowGoob(posX + mapOffsetX, posY + mapOffsetY, 0.75, burnTransition);
    }
}
if (GhostBurn && ghostHP > 0) {
  for (var i = 0; i < 2; i++) {
    var pxs = (posX - 20 + mapOffsetX + cellSize / 2) + random(-10, 10);
    var pys = (posY + mapOffsetY + cellSize / 2) + random(-20, 0);
    smokeParticles.push(new SmokeParticle(pxs, pys));
  }
}



if (Ghosts >=2){
if (millis() - redGoobLastStunTime >= stunCooldown) { redGoobStunnedRecently = false; }
if (redGoobBurning) {
  redGoobExposed = true;
  redGoobExposedStartTime = millis();
} else {
  if (redGoobExposed && millis() - redGoobExposedStartTime > exposedDuration/2) { redGoobExposed = false; }
}

if (redGoobBurning) {
  if (!redGoobStunnedRecently && redGoobState !== "stun") {
    if (millis() - redGoobLastStunTime >= stunCooldown) {
      redGoobState = "stun";
   
      playSound(getSound("retro/laser4"));
      playSound(getSound("retro/rumble"));
      playSound(getSound("retro/thruster-short"));
         
      redGoobStunStartTime = millis();
      redGoobLastStunTime = millis();
      redGoobStunnedRecently = true;
    }
  }
} else {
  redGoobStunnedRecently = false;
}

var canMoveRed = true;

if (redGoobState === "stun") {
  if (millis() - redGoobStunStartTime >= stunDuration) {
    redGoobState = "runaway";
    var targetRg = getFarTargetTile(redGoobX, redGoobY);
    var pathRg = findPathAvoidingT(redGoobX, redGoobY, targetRg.x, targetRg.y);
    if (pathRg && pathRg.length > 1) {
      redGoobPath = pathRg;
      redGoobPathIndex = 1;
      redGoobTargetX = redGoobPath[redGoobPathIndex].x;
      redGoobTargetY = redGoobPath[redGoobPathIndex].y;
    } else {
      redGoobState = "wander";
    }
  } else {
    canMoveRed = false;
  }
}

if (redGoobState === "runaway") {
  canMoveRed = true;
} else {

if (canMoveRed && redGoobState !== "attack" && redGoobHP > 0 && !redGoobBurning) {
    var ptxR = Math.floor(playerX / cellSize);
    var ptyR = Math.floor(playerY / cellSize);
    var dxR = redGoobX - ptxR;
    var dyR = redGoobY - ptyR;
    var distTilesR = Math.sqrt(dxR * dxR + dyR * dyR);

    if (
        distTilesR <= 10 &&
        !pathBlockedByWall(redGoobX, redGoobY, ptxR, ptyR) &&
        !luigiFacingGhost()
    ) {
        // Lock into attack
        redGoobState = "attack";

        var chasePathRg = findPath(redGoobX, redGoobY, ptxR, ptyR);
        if (chasePathRg && chasePathRg.length > 0) {
            redGoobPath = chasePathRg;
            redGoobPathIndex = 1;

            if (redGoobPathIndex < redGoobPath.length) {
              
                redGoobTargetX = redGoobPath[redGoobPathIndex].x;
                redGoobTargetY = redGoobPath[redGoobPathIndex].y;
            } else {
            
                RedKill = true;
                if (redGoobHP > 0){
                scene = 4; // trigger kill
                }
            }
        }
      
    }
}


if (redGoobState === "attack") {
    var ptx = Math.floor(playerX / cellSize);
    var pty = Math.floor(playerY / cellSize);
    var chasePath = findPath(redGoobX, redGoobY, ptx, pty);
    if (chasePath && chasePath.length > 1) {
        redGoobPath = chasePath;
        redGoobPathIndex = 1;
        redGoobTargetX = redGoobPath[redGoobPathIndex].x;
        redGoobTargetY = redGoobPath[redGoobPathIndex].y;
    }

}

}


if (canMoveRed) {
  var targetPosX = redGoobTargetX * cellSize;
  var targetPosY = redGoobTargetY * cellSize;

  // Glide toward target
  if (redGoobPosX < targetPosX){ redGoobPosX = Math.min(redGoobPosX + redGoobSpeed, targetPosX);}
  else if (redGoobPosX > targetPosX){ redGoobPosX = Math.max(redGoobPosX - redGoobSpeed, targetPosX);}

  if (redGoobPosY < targetPosY){ redGoobPosY = Math.min(redGoobPosY + redGoobSpeed, targetPosY);}
  else if (redGoobPosY > targetPosY){ redGoobPosY = Math.max(redGoobPosY - redGoobSpeed, targetPosY);}

  // Reached target tile
  if (redGoobPosX === targetPosX && redGoobPosY === targetPosY) {
    redGoobX = redGoobTargetX;
    redGoobY = redGoobTargetY;

    if (frameCount % moveDelay === 0) {
      if (redGoobState === "wander") {
        // Teleport twice as often as Yellow
        if (Math.floor(Math.random() * (teleportChance / 2)) === 0) {
              playSound(getSound("rpg/step-heavy"));
          teleportRedAI();
        } else {
          moveRedAI();
        }
        redGoobTargetX = redAiX;
        redGoobTargetY = redAiY;

      } else if (redGoobState === "runaway") {
        if (redGoobPath && redGoobPathIndex < redGoobPath.length - 1) {
          redGoobPathIndex++;
          redGoobTargetX = redGoobPath[redGoobPathIndex].x;
          redGoobTargetY = redGoobPath[redGoobPathIndex].y;
        } else {
          redGoobState = "wander";
          moveRedAI();
          redGoobTargetX = redAiX;
          redGoobTargetY = redAiY;
        }

      } else if (redGoobState === "attack") {
        var ptx = Math.floor(playerX / cellSize);
        var pty = Math.floor(playerY / cellSize);
        var chasePath = findPath(redGoobX, redGoobY, ptx, pty);
        if (chasePath && chasePath.length > 1) {
          redGoobPath = chasePath;
          redGoobPathIndex = 1;
          redGoobTargetX = redGoobPath[redGoobPathIndex].x;
          redGoobTargetY = redGoobPath[redGoobPathIndex].y;
        } else {
          redGoobState = "wander";
          moveRedAI();
          redGoobTargetX = redAiX;
          redGoobTargetY = redAiY;
        }
      }
    }
  }
}
if (redGoobBurning) {
  redBurnTransition = min(redBurnTransition + 0.10, 1);
} else {
    if (redGoobExposed === false){
  redBurnTransition = max(redBurnTransition - 0.55, 0);
    }
}



if (redGoobExposed || (redGoobState === "attack" && redGoobHP > 0)) {
  noStroke();
  rectMode(RIGHT);
  
if (redGoobState !== "dead"){
  RedGoob(redGoobPosX + mapOffsetX, redGoobPosY + mapOffsetY, 0.75, 255);
}
}
if (lightStrike){
   if (redGoobState !== "dead"){ 
 RedGoob(redGoobPosX + mapOffsetX, redGoobPosY + mapOffsetY, 0.75, 255);
   }
}
}


if (redGoobBurning && Ghosts >=2 && redGoobHP > 0) {
  for (var i = 0; i < 2; i++) {
    var pxr = (redGoobPosX - 20 + mapOffsetX + cellSize / 2) + random(-10, 10);
    var pyr = (redGoobPosY + mapOffsetY + cellSize / 2) + random(-20, 0);
    smokeParticles.push(new SmokeParticle(pxr, pyr));
  }
}

if (blueGoobBurning && Ghosts >=3 && blueGoobHP > 0) {
  for (var i = 0; i < 2; i++) {
    var pxr = (blueGoobPosX - 20 + mapOffsetX + cellSize / 2) + random(-10, 10);
    var pyr = (blueGoobPosY + mapOffsetY + cellSize / 2) + random(-20, 0);
    smokeParticles.push(new SmokeParticle(pxr, pyr));
  }
}

if (BooAIState === "runaway" && Ghosts >=4 && BooHP > 0) {
   
  for (var i = 0; i < 2; i++) {
    var pxr = (BooPosX - 20 + mapOffsetX + cellSize / 2) + random(-10, 10);
    var pyr = (BooPosY + mapOffsetY + cellSize / 2) + random(-20, 0);
    smokeParticles.push(new SmokeParticle(pxr, pyr));
  }
}


for (var i = smokeParticles.length - 1; i >= 0; i--) {
  var p = smokeParticles[i];
  p.update();
  p.draw();
  if (p.isDead()) { smokeParticles.splice(i, 1); }
}
var playerCenterX = playerX + 16;
var playerCenterY = playerY + 16;
 
// Yellow proximity
var yGhostCenterX = posX + mapOffsetX + cellSize / 2;
var yGhostCenterY = posY + mapOffsetY + cellSize / 2;
var dxVicY = playerCenterX - yGhostCenterX;
var dyVicY = playerCenterY - yGhostCenterY;
var distanceYellow = Math.sqrt(dxVicY * dxVicY + dyVicY * dyVicY);

if (
  distanceYellow < cellSize * 1.5 &&
  GhostBurn === false &&
  exposed === false &&
  AIState !== "runaway" &&
  Teleporting === false && ghostHP > 0
) {
  scene = 4;
}

// Red proximity
var rGhostCenterX = redGoobPosX + mapOffsetX + cellSize / 2;
var rGhostCenterY = redGoobPosY + mapOffsetY + cellSize / 2;
var dxVicR = playerCenterX - rGhostCenterX;
var dyVicR = playerCenterY - rGhostCenterY;
var distanceRed = Math.sqrt(dxVicR * dxVicR + dyVicR * dyVicR);

if (
 
  distanceRed < cellSize * 1.5 &&
  redGoobBurning === false &&
  redGoobExposed === false &&
  redGoobState !== "runaway" && Ghosts >= 2 && redGoobHP > 0) {
    RedKill = true;
  scene = 4;
}

}



if (Ghosts === 4 ){
updateKingBoo();
}


 if (BooHP > 0 && Ghosts === 4 && BooFrozen) {
        noStroke();
        fill(255);
        textAlign(LEFT);
        KingBoo(BooPosX + mapOffsetX, BooPosY + mapOffsetY, 1);
    }


// King Boo HP display
if (ToggleF && BooHP > 0 && ghostHP <= 0 && redGoobHP <= 0 && blueGoobHP <= 0) {
    var booCenterX = BooPosX + mapOffsetX + cellSize / 2;
    var booCenterY = BooPosY + mapOffsetY + cellSize / 2;
    var booRadius = cellSize / 2;

   

    fill(255, 255, 255); // white text for Boo
    textSize(16);
    textAlign(CENTER, BOTTOM);
    text(BooHP + "%", booCenterX-10, booCenterY - booRadius - 55);
}







var now = millis();

if (batteryTile === null && millis() - lastBatterySpawn > batterySpawnDelay) {
    spawnBattery();
    lastBatterySpawn = millis();
    batterySpawnDelay = random(20000, 50000); 
}



if (batteryTile !== null) {
    var batX = batteryTile.x * cellSize;
    var batY = batteryTile.y * cellSize;

   
   
  
    // Draw battery
    var screenX = batX + mapOffsetX;
    var screenY = batY + mapOffsetY;
    rectMode(LEFT);
    textAlign(LEFT);
    stroke(255, 255, 255, 100);
    batteryPack(screenX + 5, screenY - 15, 0.65);
    

    
}

 if (ToggleF) {
    
    LuigiPlayer(playerX + 12, playerY - 15);
    
 
  }
  popMatrix();
 popMatrix();

if (batteryTile !== null) {
    var batX = batteryTile.x * cellSize + mapOffsetX;
    var batY = batteryTile.y * cellSize + mapOffsetY;
    var batSize = 12;

    if (
        playerX + 32 > batX + 8 &&  // player right > battery left
        playerX < batX + 8 + batSize && // player left < battery right
        playerY + 32 > batY + 8 &&  // player bottom > battery top
        playerY < batY + 8 + batSize   // player top < battery bottom
    ) {
    playSound(getSound("rpg/battle-spell"));
        battery = 100;
        batteryTile = null;
        lastBatterySpawn = millis();
        batterySpawnDelay = random(20000, 50000);
    }
}

fill(0, 2, 6);
rect(0,535,1000,120);
rect(0,0,1000,30);
if (!gameWon){
textAlign(CENTER,CENTER);
  fill(0, 0, 0,10);
  strokeWeight(5);
  stroke(255, 255, 255, 50);
  rect(290, 35, 150, 50, 30);
  textSize(35);
 if (timeRemaining.minutes === 0 && timeRemaining.seconds <= 30) {
  fill(255, 0, 0); // red
} else {
  fill(209, 0, 209); // white
}

textSize(30);
textFont(createFont("arial black"));
 text(timeLeft(),385,60);
 strokeWeight(3);
 stroke(255, 255, 255);
 fill(209, 0, 209);
 ellipse(320,60,30,30);
 fill(255, 255, 255);
 rect(318,50,1,10,10);
 rect(318,60,8,1,10);
if (timeRemaining.minutes === 0 && timeRemaining.seconds <= 0){
    scene = 5;
    TIMEUP = true;
}

pushMatrix();
scale(0.8);
translate(280,-490);


  strokeWeight(1);
  stroke(0);

  // Battery outline
  fill(255, 255, 255, 100);
  rect(500, 540, 40, 50);         // battery container
  rect(510, 535, 20, 5);          // battery tip

  
  var batteryFillHeight = map(battery, 0, 100, 0, 48);  
  // Dynamic color based on battery level
  if (battery > 75) {
    fill(4, 255, 0);
  } else if (battery > 50 && battery <= 75) {
    fill(132, 255, 0);
  } else if (battery > 25 && battery <= 50) {
    fill(255, 242, 0);
  } else {
    fill(255, 0, 0);
  }

  // Draw battery fill from the bottom up
  rect(501, 540 + 49 - batteryFillHeight, 38, batteryFillHeight);
popMatrix();
strokeWeight(2);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(15);
   if (battery > 70) {
    fill(2, 138, 0);
   }else if (battery > 25 && battery <= 70) {
    fill(255, 119, 0);
  } else {
    fill(255, 0, 0);
  }
  
  text(battery, 640, 60);

  // Decrease battery over time
  if (ToggleF) {
    Battimer -= 16;
  }
  if (Battimer <= 0) {
    Battimer = 100;
    battery = Math.max(battery - 1, 0);
  }

  if (battery <= 0) {
    ToggleF = false;
  }

 
}
if (Ghosts === 1){
  if (ghostHP <= 0 && !gameWon) {
  gameWon = true;
  winStartTime = millis();
  AIState = "dead";
  ToggleF = false; // turn off beam
}
}else if (Ghosts === 2){
     if (ghostHP <= 0 && redGoobHP <= 0 && !gameWon) {
  gameWon = true;
  winStartTime = millis();
  AIState = "dead";
  redGoobState = "dead";
  ToggleF = false; // turn off beam
}
}else if (Ghosts === 3){
     if (ghostHP <= 0 && redGoobHP <= 0 && blueGoobHP <= 0 && !gameWon) {
  gameWon = true;
  winStartTime = millis();
  AIState = "dead";
  redGoobState = "dead";
  blueGoobState = "dead";
  ToggleF = false; // turn off beam
}
}
else if (Ghosts === 4){
     if (ghostHP <= 0 && redGoobHP <= 0 && blueGoobHP <= 0 && BooHP <= 0 && !gameWon) {
  gameWon = true;
  winStartTime = millis();
  AIState = "dead";
  redGoobState = "dead";
  blueGoobState = "dead";
  ToggleF = false; // turn off beam
}
}



if (redGoobHP <= 0){
    redGoobState = "dead";
}
if (blueGoobHP <= 0){
    blueGoobState = "dead";
}
if (ghostHP <= 0){
    AIState = "dead";
}
if (BooHP <= 0){
    BooAIState = "dead";
}
rectMode(CENTER);
  if (gameWon && winZoom >= 1.5) {

winTextTargetX = width / 2;
winTextX += (winTextTargetX - winTextX) * 0.05; 
noStroke();

drawBanner(winTextX+100,100,1000,50,20,20);
if (Ghosts !== 4){
textAlign(CENTER, CENTER);
textSize(48);
fill(0, 0, 0);
text("You Won!",winTextX+5,100);
fill(255, 230, 0);
text("You Won!", winTextX,100);
}else{
  textAlign(CENTER, CENTER);
textSize(48);
fill(179, 161, 0);
text("Mastered!", winTextX,100);  
}
strokeWeight(2);

    btn9.display();


}




};
var x = 180;
var y = 180;
var JumpY = 500;
var angle = 1;
var JumpscareLength = 0;


var origin = {x: x + 200, y: y + 20};
var offset = {x: x - origin.x, y: y - origin.y};
var direction = -1; 



var ScaryGoob = function(x,y){
    rectMode(LEFT);
  pushMatrix();
  translate(300,350);
  scale(8);
  if (RedKill === false && blueKill === false && BooKill === false){
  YellowGoob(0,0);
  }else if (RedKill === true){
  RedGoob(0,0,1,0);
  }else if (blueKill === true){
      BlueGoob(0,0);
  }else if (BooKill === true){
      textAlign(LEFT);
          KingBoo(0,0);
  }
  popMatrix();

};
var Jumpscare = function(){
       background(0, 0, 0);
    rotate(0);
    JumpY-=45;
     angle += direction;
    
    x = origin.x + offset.x * cos(angle) - offset.y * sin(angle);
    y = origin.y + offset.x * sin(angle) + offset.y * cos(angle);

    pushMatrix();
    translate(x-160, y-180);
    rotate(angle);

 
    
   ScaryGoob(170,JumpY);
    
   
    popMatrix();
    
    if (angle % 10 === 0) { 
        direction *= -1; 
    }

    if (JumpY <= 100){
playSound(getSound("retro/thruster-short")); 
JumpY+=45;
JumpscareLength += 1;
    }
    if (JumpscareLength >= 70){
        scene = 5;
    }
};
var LoseBanner = -800;
var loseAlpha = 0;
draw = function() {
if (scene === 0){
   {
        if (width === 700){
        rectMode(LEFT);
        background(0, 0, 0);
     wallpaper(0, 0, 700, 675);
     cabinet(520, 400,3);
strokeWeight(3);
 
      for (var i = 2; i <= height; i++) { 
    stroke(lerpColor(color(10,10,10), color(5, 0, 5,1), i/height));
    line(0, i-500, height+100, i-500);
}

  for (var i = 2; i <= height; i++) { 
stroke(lerpColor(color(10,10,10,1), color(0, 0, 0), i/height));
    line(-110, i+0, height+100, i);
}
     noStroke();
 
          rectMode(CENTER);
          strokeWeight(5);
          stroke(255, 251, 0);
                fill(151, 0, 170);
      rect(350,300,600,500,20);
         textFont(createFont("arial black"));
       textSize(50);
       textAlign(CENTER,CENTER);
      fill(255, 255, 255);
      text("-Disclaimer-",340,100);
      textSize(20);
      text("This game is meant to be a silly horror game.\nIt contains flashing lights and imagery, loud sounds,\nand jumpscares.\n\nThese effects may not be suitable for some players.\nPlease proceed with caution. ",350,270);
      caution.display();    
    }
    else{
      
        rectMode(LEFT);
        background(0, 0, 0);
     wallpaper(0, 0, 700, 675);
     cabinet(520, 400,3);
strokeWeight(3);
 
      for (var i = 2; i <= height; i++) { 
    stroke(lerpColor(color(10,10,10), color(5, 0, 5,1), i/height));
    line(0, i-500, height+100, i-500);
}

  for (var i = 2; i <= height; i++) { 
stroke(lerpColor(color(10,10,10,1), color(0, 0, 0), i/height));
    line(-110, i+0, height+100, i);
}
     noStroke();
 
          rectMode(CENTER);
        textFont(createFont("arial black"));
         
          
         L(220,280,1.5,1.5,1-0,12,112,4);
          U(260,230,1.2,1.2,1-0,12,112,4);
           I(270,90,1,0.7,1-0,12,112,4);
            G(290,130,1,1,1-0,12,112,4);
              I(430,90,1,0.7,1-0,12,112,4);
               
              textSize(150);
               fill(17, 255, 0);
              text("'s",450,150);
              noStroke();
              ellipse(270,50,30,30);
               ellipse(430,50,30,30);
               fill(0, 33, 2);
                ellipse(340,115,30,30);
                textFont(createFont("garamond"));
                fill(0, 0, 0);
                rect(0,205,1000,50);
             
    fill(17, 255, 0,50);
    ellipse(300,100,1000,100);
     ellipse(300,100,2000,130);
      ellipse(300,100,3000,160);
                textSize(50);
                fill(17,255,0);
                text("GHOST MANSION",100,245);
                textSize(40);
                text("Before you play, Add ?width=700\n         to the end of the URL",50,400);
             
    }
    } 
}
    else if (scene === 1){
        if (width === 700){
        rectMode(LEFT);
        background(0, 0, 0);
     wallpaper(0, 0, 700, 675);
     cabinet(520, 400,3);
strokeWeight(3);
 
      for (var i = 2; i <= height; i++) { 
    stroke(lerpColor(color(10,10,10), color(5, 0, 5,1), i/height));
    line(0, i-500, height+100, i-500);
}

  for (var i = 2; i <= height; i++) { 
stroke(lerpColor(color(10,10,10,1), color(0, 0, 0), i/height));
    line(-110, i+0, height+100, i);
}
     noStroke();
 
          rectMode(CENTER);
          btn1.display();
         how.display();
          
         L(270,280,1.5,1.5,1-0,12,112,4);
          U(310,230,1.2,1.2,1-0,12,112,4);
           I(320,90,1,0.7,1-0,12,112,4);
            G(340,130,1,1,1-0,12,112,4);
              I(470,90,1,0.7,1-0,12,112,4);
               
              textSize(150);
               fill(17, 255, 0);
              text("'s",570,100);
              noStroke();
              ellipse(320,50,30,30);
               ellipse(470,50,30,30);
               fill(0, 140, 7);
                ellipse(390,115,30,30);
                textFont(createFont("garamond"));
               pushMatrix();
               rectMode(CENTER);
                   drawBanner(-10,230,1000,50,20,0);
                   popMatrix();
                   fill(0, 0, 0,100);
                   rect(-10,230,10000,50);
                   noStroke();
    fill(17, 255, 0,50);
    ellipse(300,100,1000,100);
     ellipse(300,100,2000,130);
      ellipse(300,100,3000,160);
                textSize(50);
                fill(17,255,0);
                text("GHOST MANSION",350,230);
    }
    else{
      
        rectMode(LEFT);
        background(0, 0, 0);
     wallpaper(0, 0, 700, 675);
     cabinet(520, 400,3);
strokeWeight(3);
 
      for (var i = 2; i <= height; i++) { 
    stroke(lerpColor(color(10,10,10), color(5, 0, 5,1), i/height));
    line(0, i-500, height+100, i-500);
}

  for (var i = 2; i <= height; i++) { 
stroke(lerpColor(color(10,10,10,1), color(0, 0, 0), i/height));
    line(-110, i+0, height+100, i);
}
     noStroke();
 
          rectMode(CENTER);
        textFont(createFont("arial black"));
         
          
         L(220,280,1.5,1.5,1-0,12,112,4);
          U(260,230,1.2,1.2,1-0,12,112,4);
           I(270,90,1,0.7,1-0,12,112,4);
            G(290,130,1,1,1-0,12,112,4);
              I(430,90,1,0.7,1-0,12,112,4);
               
              textSize(150);
               fill(17, 255, 0);
              text("'s",450,150);
              noStroke();
              ellipse(270,50,30,30);
               ellipse(430,50,30,30);
               fill(0, 33, 2);
                ellipse(340,115,30,30);
                textFont(createFont("garamond"));
                fill(0, 0, 0);
                rect(0,205,1000,50);
    fill(17, 255, 0,50);
    ellipse(300,100,1000,100);
     ellipse(300,100,2000,130);
      ellipse(300,100,3000,160);
                textSize(50);
                fill(17,255,0);
                text("GHOST MANSION",100,245);
                textSize(40);
                text("Before you play, Add ?width=700\n         to the end of the URL",50,400);
             
    }
    }
    else if (scene === 2){
           rectMode(LEFT);
        background(0, 0, 0);
     wallpaper(0, 0, 700, 675);
     cabinet(520, 400,3);
strokeWeight(3);
 
      for (var i = 2; i <= height; i++) { 
    stroke(lerpColor(color(10,10,10), color(5, 0, 5,1), i/height));
    line(0, i-500, height+100, i-500);
}

  for (var i = 2; i <= height; i++) { 
stroke(lerpColor(color(10,10,10,1), color(0, 0, 0), i/height));
    line(-110, i+0, height+100, i);
}
     noStroke();
 
          rectMode(CENTER);
         
         
    
          
                textFont(createFont("garamond"));
                pushMatrix();
               rectMode(CENTER);
                   drawBanner(-10,100,1000,50,20,0);
                   popMatrix();
                   fill(0, 0, 0,100);
                   rect(-10,100,10000,50);
                   noStroke();
    fill(17, 255, 0,50);
    ellipse(300,100,1000,100);
     ellipse(300,100,2000,130);
      ellipse(300,100,3000,160);
                textFont(createFont("arial black"));
                textSize(30);
                fill(17,255,0);
                text("Choose your difficulty...",350,100);
                
                
                btn4.display();
                btn2.display();
                btn3.display();
                btn5.display();
                textSize(15);
                text("3 ghosts + King Boo. Good luck.",width/2,570);
                
    }
   else if (scene === 3) {
       Game();
   }
else if (scene === 4){
    noStroke();
     Jumpscare();
}
else if (scene === 5){
   
        loseAlpha += 2;  
    


    background(0);  

    textAlign(CENTER, CENTER);
    textFont(createFont("arial black"));
    textSize(100);
    fill(2, 171, 2,loseAlpha);  
    text("You Lose!", 350, 100);
fill(255, 255, 255,loseAlpha-100);
textSize(20);
if (TIMEUP === false){
text("You were caught by the Ghost!",350,170);
}else{
text("You were unable to catch the ghost in time.",350,170);
}
if (loseAlpha >300){
btn7.display();

}
}
else if (scene === 6){
        rectMode(LEFT);
        background(0, 0, 0);
     wallpaper(0, 0, 700, 675);
     cabinet(520, 400,3);
strokeWeight(3);
 
      for (var i = 2; i <= height; i++) { 
    stroke(lerpColor(color(10,10,10), color(5, 0, 5,1), i/height));
    line(0, i-500, height+100, i-500);
}

  for (var i = 2; i <= height; i++) { 
stroke(lerpColor(color(10,10,10,1), color(0, 0, 0), i/height));
    line(-110, i+0, height+100, i);
}
     noStroke();
 
          rectMode(CENTER);
          strokeWeight(5);
          stroke(255, 251, 0);
                fill(151, 0, 170);
      rect(350,300,600,500,20);
         textFont(createFont("arial black"));
       textSize(50);
       textAlign(CENTER,CENTER);
       if (howto === 0){
           howto = 1;
       }
       else if (howto === 1){
      fill(255, 255, 255);
      text("-CONTEXT-",340,100);
      textSize(20);
     text("Step into Luigi’s shoes in this silly horror adventure\ninspired by the Luigi’s Mansion series. After buying\na mysterious new mansion, Luigi quickly discovers\nit’s crawling with ghosts— including the mischievous\nKing Boo and his spooky crew.\n\nNow it’s up to Luigi to clear out these goofy ghouls\nand reclaim his peaceful home!", 350, 270);
}else if (howto === 2){
       fill(255, 255, 255);
      text("-FUNDAMENTALS-",340,100);
      textSize(20);
     text("Luigi is equipped with a flashlight which can scare\nthose pesky ghosts away!\n", 350, 220);
     text("Be sure to watch your flashlight battery!\nIt can deplete quickly when used for long periods\nof time! Battery Packages will spawn at\nrandom times!", 350, 420);
     textAlign(LEFT,CENTER);
     text("-WASD or Arrow keys can be used to move\n-Arrow Keys to direct flashlight beam\n-SPACEBAR to toggle flashlight",100,300);
}else if (howto === 3){
       fill(255, 255, 255);
      text("-GHOSTS-",340,100);
      textSize(18);
     text("Every ghost is different and has different perks and goals.\nSome are aggresive while some plan their attack.\n\nGhosts when caught with the flashlight will become\nstunned for a short period of time before running\naway.\n\nThey will remain exposed when startled before\nre-strategizing.\n\nWatch your back, because if your back\nis turned to the ghost they are more likely to attack!", 350, 300);
  
}
else if (howto === 4){
    fill(255, 255, 255);
      text("-STRATEGY-",340,100);
      textSize(20);
     text("Random Lightning Flashes may occur randomly.\nThis can temporarily expose the ghosts location!", 350, 200);
      textAlign(LEFT,CENTER);
     text("-Yellow Goob isnt a very smart little goober\n-Red Goob doesnt like light and can camoflague.\n-Blue Goob is a smart and quick goober\n\n-King Boo is aggresive & gains energy off goobs.",75,340);
}
else if (howto === 5){
    scene = 1;
    howto = 0;
}
      next.display();  
      back.display();
    }
};


mouseClicked = function(){
    if (scene === 0){
        caution.clicked();
    }
 if (scene === 1) {
        btn1.clicked();
        how.clicked();
        
    } 
    if (scene === 2) {
        btn2.clicked();
        btn3.clicked();
        btn4.clicked();
        btn5.clicked();
    } 
    if (scene === 3) {
        btn6.clicked();
       if (gameWon){
           btn9.clicked();
       }
    } 
    if (scene === 5){
         btn7.clicked();
         
    }
    if (scene === 6){
        next.clicked();
        back.clicked();
    }
};
