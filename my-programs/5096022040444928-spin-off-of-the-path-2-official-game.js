/**
* Presenting the 6th game in my Cube Series: The Path 2!
* 
* I put a lot of work into this game.
* I hope you enjoy it :)
* 
* Give this game a rating out of 10.
* Tell me what you think :)
* 
* If you find any bugs, tell me in the T&T.
* I'll do my best to fix it.
* 
* And also, new logo!
* 
* Press 'Z' to skip the Logo.
* Press'Q' to quit the game.
* 
* Go to EXTRAS to change the background color.
* 
* LIST OF GAMES IN MY CUBE SERIES SO FAR:
* 1. ESCAPE
* 2. The Path
* 3. ESCAPE 2: Haunted House
* 4. Hyperspace
* 5. Reality: The Story
* 6. The Path 2
* 
* GAMES COMING SOON:
* 1. Path of the Ninja
* 2. The Possessed
* 3. iPad
* 
* OTHER GAMES:
* 1. Night of Chaos 3: Poisonous Planet
* 2. Lost in the Void
*/

//Logo Variables
var fadeAway = 255;
var blastFade = 0;
var blastRadius = 0;
var logoFade = 0;

//Creator of this Game
var Creator = "TALHA  MUHIB";

//Scenes
var scene = 0;

//Player Position
var playerX = 250;
var playerY = 250;

//Portals
var gcol = 0;
var gcol2 = 0;
var rcol = 255;
var rcol2 = 255;
var hatch = 50;
var hatch2 = 50;
var portalLight = 0;
var portalLight2 = 0;

//Teleporters
var telLight = 0;
var telLight2 = 0;

//Lasers
var TI = 0;
var LA = 0;

//Life Bar
var lifeBar = 100;
var LBC = 255;
var LBC2 = 0;

//Code
var num1 = 0;
var num2 = 0;
var num3 = 0;
var num4 = 0;

//Backgrounds
var bg1 = true;
var bg2 = false;
var bg3 = false;
var bg4 = false;
var bg5 = false;
var bg6 = false;
var showBackgrounds = false;

//Search Light
var lightX = 0;
var lightY = 0;

//Ghosts
var ghostPosX = 0;
var ghostPosX2 = 500;
var ghostPosY = 50;
var ghostPosY2 = 80;
var frozen = false;
var ghostIsVisible = true;
var timerInterval = 0;

//Player Colors
var PCol1 = true;
var PCol2 = false;
var PCol3 = false;
var PCol4 = false;
var PCol5 = false;
var PCol6 = false;

//Credits
var credits = 530;
var sceneChange = 0;
var converse = 0;
var afterCredits = 0;
var awoken = 0;

//Controls
var keys = [];
var playerResponds = true;

//Font
var font3 = createFont("Trebuchet MS Bold", 20);
var font2 = createFont("monospace", 20);
var font = createFont("Herculanum", 20);
textAlign(CENTER, CENTER);

//Player
var Player = function(px, py) {
    strokeWeight(2);
    
    if(PCol1) {
        stroke(94, 94, 94);
        fill(46, 46, 46);
    }
    
    if(PCol2) {
        stroke(33, 71, 37);
        fill(84, 138, 80);
    }
    
    if(PCol3) {
        stroke(54, 16, 82);
        fill(150, 34, 171);
    }
    
    if(PCol4) {
        stroke(255, 0, 0);
        fill(133, 0, 0);
    }
    
    if(PCol5) {
        stroke(0, 119, 255);
        fill(0, 26, 255);
    }
    
    if(PCol6) {
        stroke(255, 119, 0);
        fill(255, 234, 0);
    }
    
    rectMode(CENTER);
    rect(px, py, 25, 25, 5);
    rect(px + 5, py, 2, 8, 5);
    rect(px - 4, py, 2, 8, 5);
};

//Text in Manual, Menu, Credits
var Txt = function(col1, col2, col3, Txtsize, tex, tx, ty) {
    fill(col1, col2, col3);
    textFont(font3, Txtsize);
    text(tex, tx, ty);
};

//Test in Levels
var Gametext = function(gtsize, gtext, gPosX, gPosY) {
    if(bg1) {
        fill(46);
    }
    
    if(bg2) {
        fill(0, 200, 0);
    }
    
    if(bg3) {
        fill(255, 0, 0);
    }
    
    if(bg4) {
        fill(40, 198, 250);
    }
    
    if(bg5) {
        fill(255, 253, 181);
    }
    
    if(bg6) {
        fill(55, 158, 72);
    }
    
    textFont(font3, gtsize);
    text(gtext, gPosX, gPosY);
};

//Monsters
var monster = function(monsterX, monsterY) {
    strokeWeight(2);
    stroke(61, 61, 61);
    fill(38);
    rect(monsterX, monsterY, 30, 30, 5);
            
    noStroke();
    fill(255, 0, 0);
    rect(monsterX + 8, monsterY + 10, 3, 9, 10);
    rect(monsterX + 18, monsterY + 10, 3, 9, 10);
        
    if(monsterX > playerX - 42.5 && monsterX < playerX + 12.5) {
        if(monsterY > playerY - 42.5 && monsterY < playerY + 12.5) {
            lifeBar -= 2;
            LBC -= 5.1;
            LBC2 += 5.1;
        }
    }
};

//Lasers
var laser = function(laserX, laserY, laserWidth, laserHeight) {
        TI += 0.1;
            
        noStroke();
        fill(random(165, 255), random(0, 30), 0, LA);
        rect(laserX, laserY, laserWidth, laserHeight);
            
        if(TI > 0 && TI < 30) {
            LA = 0;
        }
            
        if(TI > 30 && TI < 65) {
            LA = 255;
                
            if(playerX > laserX - 12.5 && playerX < laserX + 12.5 + laserWidth) {
                if(playerY > laserY - 12.5 && playerY < laserY + 12.5 + laserHeight) {
                    lifeBar -= 2;
                    LBC -= 5.1;
                    LBC2 += 5.1;
                }
            }
        }
            
        if(TI > 60) {
            TI = 0;
        }
};

//Reset Game
var reset = function() {
    if(scene === 0) {
        playerX = 250;
        playerY = 250;
    }
    
    if(scene === 1) {
        playerX = 250;
        playerY = 250;
    }
    
    if(scene === 2) {
        playerX = 465;
        playerY = 465;
    }
    
    if(scene === 3) {
        playerX = 35;
        playerY = 125;
    }
    
    if(scene === 4) {
        playerX = 465;
        playerY = 465;
    }
    
    if(scene === 5) {
        playerX = 250;
        playerY = 250;
    }
    
    if(scene === 6) {
        playerX = 35;
        playerY = 465;
    }
    
    if(scene === 7) {
        playerX = 465;
        playerY = 415;
    }
    
    if(scene === 9) {
        playerX = 35;
        playerY = 155;
    }
    
    laser(0, 0);
    lifeBar = 100;
    LBC = 255;
    LBC2 = 0;
    hatch = 50;
    hatch2 = 50;
    gcol = 0;
    gcol2 = 0;
    rcol = 255;
    rcol2 = 255;
    num1 = 0;
    num2 = 0;
    num3 = 0;
    num4 = 0;
    playerResponds = true;
};

//Quit Game
var quit = function() {
    scene = 0;
    reset();
};

//Laser Mines
var lmines = function(lmx, lmy) {
    if(playerX > lmx - 12.5 && playerX < lmx + 62.5) {
        if(playerY > lmy - 12.5 && playerY < lmy + 62.5) {
            stroke(255, 0, 0);
            strokeWeight(1);
            fill(255, 0, 0, 165);
            rectMode(CORNER);
            rect(lmx, lmy, 50, 50);
            reset();
        }
    }
};

//Search Light
var SL = function(slx, sly) {
    noStroke();
    fill(255, 253, 181, 180);
    ellipse(slx, sly, 130, 130);
};

//Search Light Glow
var SLG = function(slgx, slgy) {
    fill(255, 252, 171, 40);
    ellipse(slgx, slgy, 180, 180);
    
    fill(255, 253, 181, 50);
    ellipse(slgx, slgy, 160, 160);
    
    fill(255, 253, 181, 60);
    ellipse(slgx, slgy, 140, 140);
    
    fill(255, 253, 181, 40);
    ellipse(slgx, slgy, 120, 120);
};

//Black Mines
var bmines = function(bmx, bmy) {
    noStroke();
    fill(0, 0, 0);
    ellipse(bmx, bmy, 25, 20);
    
    if(playerX > bmx - 25 && playerX < bmx + 25) {
        if(playerY > bmy - 22.5 && playerY < bmy + 22.5) {
            strokeWeight(1);
            stroke(255, 0, 0);
            fill(255, 0, 0, 100);
            ellipse(playerX, playerY, 100, 100);
            reset();
        }
    }
};

//Ghosts
var Ghost = function(ghostX, ghostY) {
    //Show Ghosts
    if(ghostIsVisible) {
        stroke(0, 255, 0);
        strokeWeight(1);
        fill(119, 171, 105, 10);
        ellipse(ghostX, ghostY, 50, 50);
        
        noStroke();
        fill(105, 204, 88, 50);
        arc(ghostX - 8, ghostY - 7, 18, 15, 45, 225);
        arc(ghostX + 8, ghostY - 7, 18, 15, 315, 495);
        arc(ghostX, ghostY + 9, 28, 17, 0, 180);

        if(playerX > ghostX - 37.5 && playerX < ghostX + 37.5) {
            if(playerY > ghostY - 37.5 && playerY < ghostY + 37.5) {
                frozen = true;
            }
        }
    }
    
    //Possessed
    if(frozen) {
        playerResponds = false;
        timerInterval += 0.01;
        ghostIsVisible = false;
        lifeBar -= 0.05;
        LBC -= 0.1275;
        LBC2 += 0.1275;
        Gametext(13, "Possession: " + round(timerInterval) + " Seconds", 250, 20);        
        stroke(0, 255, 0);
        strokeWeight(2);
        fill(0, 255, 0);
        rectMode(CENTER);
        rect(playerX + 5, playerY, 2, 8, 5);
        rect(playerX - 4, playerY, 2, 8, 5);
    }
    
    //How Long You Are Possessed
    if(timerInterval > 3) {
        timerInterval = 0;
        playerResponds = true;
        frozen = false;
        ghostIsVisible = true;
    }
};

//Portals
var portal = function(portalX, portalY, portalX2, portalY2) {
        strokeWeight(2);
        stroke(46, 46, 46, 180);
        rectMode(CORNER);
        fill(189, 189, 189, 255);
        rect(portalX, portalY, 50, 50);
        rect(portalX2, portalY2, 50, 50);
        
        fill(33, 33, 33, 255);
        rect(portalX, portalY, 50, hatch);
        rect(portalX2, portalY2, 50, hatch2);
        
        fill(64, 64, 64, 255);
        rect(portalX, portalY - 10, 50, 10);
        rect(portalX2, portalY2 - 10, 50, 10);
        
        strokeWeight(1);
        stroke(rcol, gcol, 0);
        fill(rcol, gcol, 0, 150);
        ellipse(portalX + 25, portalY - 5, 6, 6);
        
        stroke(rcol2, gcol2, 0);
        fill(rcol2, gcol2, 0, 150);
        ellipse(portalX2 + 25, portalY2 - 5, 6, 6);

        if(playerX > portalX && playerX < portalX + 50) {
            if(playerY > portalY && playerY < portalY + 50) {
                hatch -= 1;
                
                if(hatch < 0) {
                    hatch = 0;
                    portalLight += 3;
                    gcol = 255;
                    rcol = 0;
                        
                    if(portalLight > 254) {
                        scene++;
                        portalLight = 0;
                        lifeBar = 100;
                        LBC = 255;
                        LBC2 = 0;
                        hatch = 50;
                        gcol = 0;
                        rcol = 255;
                    }
                }
            }
                
            else {
                portalLight = 0; 
            }
        }
            
        else {
            portalLight = 0;  
        }

    if(playerX > portalX2 && playerX < portalX2 + 50) {
        if(playerY > portalY2 && playerY < portalY2 + 50) {
            hatch2 -= 1;
            
            if(hatch2 < 0) {
                hatch2 = 0;
                portalLight2 += 3;
                gcol2 = 255;
                rcol2 = 0;
                            
                if(portalLight2 > 254) {
                    reset();
                }
            }
        }
                    
        else {
            portalLight2 = 0;
        }
    }
                
    else {
        portalLight2 = 0;
    }
};

//Teleporters
var teleporters = function(x, y, x2, y2) {
    strokeWeight(2);
    stroke(0, 140, 255);
    fill(30, 92, 209, 165);
    rectMode(CORNER);
    rect(x, y, 40, 40, 10);
    rect(x2, y2, 40, 40, 10);
    
    noStroke();
    fill(76, 157, 255, telLight);
    rect(x, y, 40, 40, 10);
    
    fill(76, 157, 255, telLight2);
    rect(x2, y2, 40, 40, 10);
    
    if(playerX > x - 12.5 && playerX < x + 52.5) {
        if(playerY > y - 12.5 && playerY < y + 52.5) {
            telLight += 0.8;
            
            if(telLight > 180) {
                playerX = x2 + 20;
                playerY = y2 + 20;
                telLight = 0;
            }
        }
        
        else {
            telLight = 0;
        }
    }
    
    else {
        telLight = 0;
    }
    
    if(playerX > x2 - 12.5 && playerX < x2 + 52.5) {
        if(playerY > y2 - 12.5 && playerY < y2 + 52.5) {
            telLight2 += 0.8;
            
            if(telLight2 > 180) {
                playerX = x + 20;
                playerY = y + 20;
                telLight2 = 0;
            }
        }
        
        else {
            telLight2 = 0;
        }
    }
    
    else {
        telLight2 = 0;
    }
};

//Lava
var lava = function(lavaX, lavaY, lavaW, lavaH) {
    noStroke();
    fill(random(0, 180), 0, 0);
    rect(lavaX, lavaY, lavaW, lavaH);
    
    if(playerX > lavaX - 12.5 && playerX < lavaX + lavaW + 12.5) {
        if(playerY > lavaY - 12.5 && playerY < lavaY + lavaH + 12.5) {
            lifeBar -= 2;
            LBC -= 5.1;
            LBC2 += 5.1;
        }
    }
};

//Code
var code = function(c1, c2, c3, c4) {
    strokeWeight(1);
    stroke(145, 145, 145);
    fill(59);
    rect(200, 250, 25, 25);
    rect(225, 250, 25, 25);
    rect(250, 250, 25, 25);
    rect(275, 250, 25, 25);
    
    fill(145);
    textFont(font2, 20);
    text(num1, 212.5, 262.5);
    text(num2, 237.5, 262.5);
    text(num3, 262.5, 262.5);
    text(num4, 287.5, 262.5);
    
    if(num1 > 9) {
        num1 = 0;
    }
    
    if(num2 > 9) {
        num2 = 0;
    }
    
    if(num3 > 9) {
        num3 = 0;
    }
    
    if(num4 > 9) {
        num4 = 0;
    }
    
    if(num1 === c1 && num2 === c2 && num3 === c3 && num4 === c4) {
        portalLight += 2;
            
        if(portalLight > 254) {
            scene++;
            portalLight = 0;
            num1 = 0;
            num2 = 0;
            num3 = 0;
            num4 = 0;
        }
    }
    
    else {
        portalLight = 0;
    }
};

//Hills
var hills = function(hx, hy) {
    noStroke();
    fill(14, 64, 21);
    arc(hx - 50, hy, 350, 220, 181, 360);
    
    fill(22, 66, 22);
    arc(hx + 200, hy, 350, 240, 181, 360);
    
    fill(35, 82, 24);
    arc(hx + 20, hy, 300, 150, 181, 360);
    
    fill(31, 77, 19);
    arc(hx + 300, hy, 300, 180, 181, 360);
};

//Evening Sky
var sky = function() {
    for(var i = 0; i < 100; i++) {
        noStroke();
        fill(lerpColor(color(0, 0, 0), color(26, 26, 96), i/60));
        rect(0, i * 7, 600, 115);
    }
};

//Mountains
var Mount = function(mcol, mcol2, mcol3, TranslateX, TranslateY) {
    resetMatrix();
    translate(TranslateX, TranslateY);
    
    stroke(8, 8, 8);
    strokeWeight(2);
    fill(mcol, mcol2, mcol3);
    beginShape();
    vertex(169, 192);
    vertex(140, 212);
    vertex(130, 210);
    vertex(70, 240);
    vertex(30, 250);
    vertex(-10, 265);
    vertex(-10, 400);
    vertex(410, 400);
    vertex(410, 280);
    vertex(370, 270);
    vertex(350, 261);
    vertex(320, 251);
    vertex(290, 221);
    vertex(278, 200);
    vertex(255, 176);
    vertex(239, 186);
    vertex(223, 191);
    vertex(200, 206);
    vertex(184, 201);
    vertex(169, 192);
    endShape();
    resetMatrix();
};

//Magma
var magma = function(lavaY) {
    resetMatrix();
    translate(0, lavaY);
    
    var c = color(255, 51, 0);
    var c2 = color(255, 247, 0);
    var num = 25;
    
    for(var i = 0; i < 100; i++) {
        noStroke();
        fill(lerpColor(c, c2, i/num));
        rect(0, i * 7, 500, 70);
    }
    resetMatrix();
};

//Lava Bubbles
var la = [];
var lavabubbles = function(bubbleY) {
    resetMatrix();
    translate(0, bubbleY);
    
    for(var lb = 0; lb < 75; lb++) {
        var bubblePos = {
            x: random(0, 400),
            y: random(0, 75)
        };
        
        la.push(bubblePos);
        stroke(255, 128, 0, 25);
        strokeWeight(1);
        fill(255, 179, 0, 55);
        ellipse(la[lb].x, la[lb].y + lb * 7, random(100), 3);
    }
    resetMatrix();
    
    noStroke();
    fill(255, 90, 0, 30);
    rect(0, 0, 500, 400);
};

//Underground
var ground = function(ScaleX, ScaleY, translateX, translateY, SW) {
    resetMatrix();
    scale(ScaleX, ScaleY);
    translate(translateX, translateY);
    strokeWeight(SW);
    stroke(0);
    fill(64, 48, 9, 255);
    beginShape();
    vertex(-10, 385);
    vertex(25, 381);
    vertex(40, 379);
    vertex(52, 370);
    vertex(57, 372);
    vertex(67, 367);
    vertex(70, 369);
    vertex(80, 371);
    vertex(95, 361);
    vertex(105, 363);
    vertex(116, 356);
    vertex(135, 364);
    vertex(145, 365);
    vertex(162, 371);
    vertex(180, 376);
    vertex(200, 400);
    endShape();
    resetMatrix();
};

//Ash Constructor
var Ash = function(x, y) {
    this.x = x;
    this.y = y;
};

//Draw Ashes
Ash.prototype.draw = function() {
    noStroke();
    fill(255, 123, 0, 30);
    ellipse(this.x, this.y, 5, 7);
    
    fill(89, 89, 89, 20);
    ellipse(this.x + 10, this.y + 5, 5, 7);
    
    if(this.y < -10) {
        this.y = 410;
    }
};

//How Many Ashes?
var ashes = [];
for(var ah = 0; ah < 65; ah++) {
    ashes.push(new Ash(random(0, 400), ah * 10 + 2));
}

//Stars
var st = [],
NightStars = function () {
    for (var stars = 0; stars < 50; stars++) {
        var starPos = {
            x: random(0, 500),
            y: random(0, 105)
        };
        
        st.push(starPos);
        noStroke();
        fill(random(100, 247));
        ellipse(st[stars].x, st[stars].y + stars * 8, random(2), 2);
    }
};

//Background 1
var Background1 = function() {
    strokeWeight(3);
    stroke(48, 48, 48);
    fill(74, 74, 74);
    rectMode(CORNER);
    rect(0, 0, 499, 499);
    
    noStroke();
    fill(64, 64, 64);
    triangle(3, 3, 498, 3, 3, 498);
};

//Background 2
var Background2 = function() {
    resetMatrix();
    scale(2);
    rotate(30);
    translate(-100, -150);
    strokeWeight(2);
    stroke(0, 255, 0);
    fill(30, 43, 30);
    rectMode(CORNER);
    rect(0, 0, 499, 499);
    
    fill(30, 46, 29);
    stroke(15, 54, 10);
    triangle(3, 3, 496, 3, 250, 250);
    triangle(3, 498, 496, 498, 250, 250);
    resetMatrix();
};

//Background 3
var Background3 = function() {
    noStroke();
    fill(89, 0, 0);
    rect(0, 0, 500, 500);
    
    for(var b3x = 0; b3x < 10; b3x++) {
        for(var b3y = 0; b3y < 10; b3y++) {
            strokeWeight(1);
            stroke(255, 0, 0);
            fill(255, 0, 0, 60);
            rect(b3x * 50 + 0, b3y * 50 + 0, 50, 50);
        }
    }
};

//Background 4
var Background4 = function() {
    noStroke();
    fill(0, 74, 158);
    rectMode(CORNER);
    rect(0, 0, 500, 500);
    
    strokeWeight(10);
    stroke(0, 179, 255, 165);
    noFill();
    ellipse(250, 250, 400, 400);
    ellipse(250, 150, 10, 10);
    ellipse(250, 350, 10, 10);
    arc(250, 150, 100, 200, 91, 270);
    arc(250, 350, 100, 200, 271, 450);
};

//Background 5
var Background5 = function() {
    noStroke();
    fill(0, 0, 0, 50);
    rectMode(CORNER);
    rect(0, 0, 500, 500);
};

//Background 6
var Background6 = function() {
    for(var grb = 0; grb < 100; grb++) {
        noStroke();
        fill(lerpColor(color(0, 0, 0), color(93, 212, 91), grb/180));
        rect(0, grb * 7, 600, 115);
    }
    
    NightStars();
};

//Particle Constructor: Thanks, Aqil!
var Particle = function(x, y, s, pn) {
    this.x = x;
    this.y = y;
    this.s = s;
    this.place = [];
    for(var i = 0; i < pn; i++){
        this.place.push({
            rot : random(360),
            x : this.s,
            s : random(this.s/40),
            spd : random(1,5)*this.s/50,
            trans : 250
        });
    }
};

//Draw the Particles
Particle.prototype.draw = function() {
    for(var i = 0; i < this.place.length; i++){
        pushMatrix();
        translate(this.x,this.y);
        rotate(this.place[i].rot);
        translate(this.place[i].x,0);
        fill(30, 30, 20,this.place[i].trans);
        noStroke();
        ellipse(0,0,this.place[i].s,this.place[i].s);
        popMatrix();
    }
};

//Make the Particles Implode
Particle.prototype.move = function() {
    for(var i = 0; i < this.place.length; i++){
        this.place[i].x -= this.place[i].spd;
        this.place[i].trans = this.place[i].x*3; 
        if(this.place[i].x+this.x <= this.x){
            this.place[i].x = this.s;
            this.place[i].rot = random(360);
            this.place[i].s = random(this.s/40);
            this.place[i].spd = random(1,5)*this.s/100;
        }
    }
};

//Draw New Particle
var particle = new Particle(200, 200, 300, 300);

//Animate!
var draw = function() {
    //Backgrounds
    if(showBackgrounds === true) {
        if(bg1) {
            Background1();
        }
        
        if(bg2) {
            Background2();
        }
        
        if(bg3) {
            Background3();
        }
        
        if(bg4) {
            Background4();
        }
        
        if(bg5) {
            Background5();
            SL(lightX, lightY);
            SLG(lightX, lightY);
        }
        
        if(bg6) {
            Background6();
        }
    }
    
    //Extra
    if(scene < -1) {
        Player(250, 420);
        
        strokeWeight(2);
        stroke(25);
        noFill();
        rectMode(CORNER);
        rect(30, 420, 60, 40, 5);
        
        fill(22, 92, 27);
        rect(230, 65, 40, 40, 5);
        
        fill(0);
        rect(230, 125, 40, 40, 5);
        
        fill(38, 38, 38);
        rect(160, 65, 40, 40, 5);
        
        fill(22, 196, 227);
        rect(160, 125, 40, 40, 5);
        
        fill(209, 0, 0);
        rect(300, 65, 40, 40, 5);
        
        fill(84, 189, 68);
        rect(300, 125, 40, 40, 5);
        
        fill(59);
        rect(160, 265, 40, 40, 5);
        
        fill(91, 143, 92);
        rect(230, 265, 40, 40, 5);
        
        fill(136, 0, 255);
        rect(300, 265, 40, 40, 5);
        
        fill(255, 0, 0);
        rect(160, 325, 40, 40, 5);
        
        fill(0, 55, 255);
        rect(230, 325, 40, 40, 5);
        
        fill(255, 225, 0);
        rect(300, 325, 40, 40, 5);
        
        Gametext(20, "BACK", 60, 441);
        Txt(25, 25, 25, 20, "BACK", 60, 440);
        Gametext(30, "BACKGROUND COLORS", 250, 40);
        Gametext(30, "PLAYER COLORS", 250, 240);
        Txt(25, 25, 25, 30, "BACKGROUND COLORS", 250, 38);
        Txt(25, 25, 25, 30, "PLAYER COLORS", 250, 238);
        
        noStroke();
        fill(255, 255, 255, 50);
        if(mouseX > 160 && mouseX < 200 && mouseY > 65 && mouseY < 105) {
            rect(160, 65, 40, 40, 5);
        }
        
        if(mouseX > 230 && mouseX < 270 && mouseY > 65 && mouseY < 105) {
            rect(230, 65, 40, 40, 5);
        }
        
        if(mouseX > 300 && mouseX < 340 && mouseY > 65 && mouseY < 105) {
            rect(300, 65, 40, 40, 5);
        }
        
        if(mouseX > 160 && mouseX < 200 && mouseY > 125 && mouseY < 165) {
            rect(160, 125, 40, 40, 5);
        }
        
        if(mouseX > 230 && mouseX < 270 && mouseY > 125 && mouseY < 165) {
            rect(230, 125, 40, 40, 5);
        }
        
        if(mouseX > 300 && mouseX < 340 && mouseY > 125 && mouseY < 165) {
            rect(300, 125, 40, 40, 5);
        }
        
        if(mouseX > 160 && mouseX < 200 && mouseY > 265 && mouseY < 305) {
            rect(160, 265, 40, 40, 5);
        }
        
        if(mouseX > 230 && mouseX < 270 && mouseY > 265 && mouseY < 305) {
            rect(230, 265, 40, 40, 5);
        }
        
        if(mouseX > 300 && mouseX < 340 && mouseY > 265 && mouseY < 305) {
            rect(300, 265, 40, 40, 5);
        }
        
        if(mouseX > 160 && mouseX < 200 && mouseY > 325 && mouseY < 365) {
            rect(160, 325, 40, 40, 5);
        }
        
        if(mouseX > 230 && mouseX < 270 && mouseY > 325 && mouseY < 365) {
            rect(230, 325, 40, 40, 5);
        }
        
        if(mouseX > 300 && mouseX < 340 && mouseY > 325 && mouseY < 365) {
            rect(300, 325, 40, 40, 5);
        }
        
        if(mouseX > 30 && mouseX < 90 && mouseY > 420 && mouseY < 460) {
            noStroke();
            fill(255, 255, 255, 75);
            rect(30, 420, 60, 40, 5);
            
            if(mouseIsPressed) {
                scene = 0;
            }
        }
    }
    
    //Manual
    else if(scene < 0) {
        Gametext(15, "Story:\nA naughty cube walked off the path that\nhis mother told him to stay on, and now\nhe's lost in a mysterious world filled\nwith crazy monsters and other such dangers.\nHelp the cube find his way home, before he\nends up dead. Remember this law as you help\nthe poor cube; ''The strong prey on the weak!''\n\nInstructions:\nThey will appear as the game goes on.\nIf you want to change the background\ncolor, go to EXTRAS. If you want a special\nchallenge, choose the red, black, or light\ngreen backgrounds. Arrow keys to move.\n\nGood Luck.\nRemember, the little cube is\ncounting on you to get him home.", 250, 251);
        Txt(25, 25, 25, 15, "Story:\nA naughty cube walked off the path that\nhis mother told him to stay on, and now\nhe's lost in a mysterious world filled\nwith crazy monsters and other such dangers.\nHelp the cube find his way home, before he\nends up dead. Remember this law as you help\nthe poor cube; ''The strong prey on the weak!''\n\nInstructions:\nThey will appear as the game goes on.\nIf you want to change the background\ncolor, go to EXTRAS. If you want a special\nchallenge, choose the red, black, or light\ngreen backgrounds. Arrow keys to move.\n\nGood Luck.\nRemember, the little cube is\ncounting on you to get him home.", 250, 250);
        Gametext(20, "BACK", 60, 441);
        Txt(25, 25, 25, 20, "BACK", 60, 440);
        
        stroke(25);
        strokeWeight(2);
        noFill();
        rect(30, 420, 60, 40, 5);
        
        if(mouseX > 30 && mouseX < 90 && mouseY > 420 && mouseY < 460) {
            noStroke();
            fill(255, 255, 255, 75);
            rect(30, 420, 60, 40, 5);
            
            if(mouseIsPressed) {
                scene = 0;
            }
        }
    }
    
    //Logo + Menu
    else if(scene < 1) {
        //Logo
        if(logoFade < 253) {
            if(keys[90]) {
                showBackgrounds = true;
                logoFade = 255;
            }
            
            resetMatrix();
            scale(5/4);
            noStroke();
            fill(0, 0, 0, 60);
            rectMode(CORNER);
            rect(0, 0, 400, 400);
                
            for(var w = 0; w < 5; w++) {
                noStroke();
                fill(200, 255, 200, w/2 + 3);
                ellipse(200, 200, w * 50 + 80, w * 50 + 80);
            }
                
            particle.draw();
            particle.move();
            
            for(var m = 0; m < 4; m++) {    
                strokeWeight(2);
                stroke(0, 255, 0);
                fill(0, 255, 0, 5);
                rect(10.5, 165, 182, 80);
                rect(207.5, 165, 182, 5);
                rect(207.5, 240, 182, 5);
                    
                fill(0, 255, 0, 65);
                textFont(font3, 55);
                text(Creator, 200, m * 2 + 200);
                    
                fill(107, 107, 107, fadeAway);
                text(Creator, 200, m * 2 + 200);
            }
                
            fill(9, 64, 16);
            text(Creator, 200, 202);
                
            noStroke();
            fill(255, 0, 0, fadeAway);
            rect(0, 0, 400, 400);
                    
            stroke(94, 94, 94, fadeAway);
            fill(150, 150, 150, fadeAway);
            rect(10.5, 165, 182, 80);
            rect(207.5, 165, 182, 5);
            rect(207.5, 240, 182, 5);
                
            fill(255, 0, 0, fadeAway);
            text("TALHA", 101.5, 202);
            
            fill(150, 150, 150, fadeAway);
            text("MUHIB", 300.5, 202);
                
            noStroke();
            fill(0, 200, 0, blastFade);
            ellipse(200, 200, blastRadius, blastRadius);
                
            fill(0, 0, 0, logoFade);
            rect(0, 0, 400, 400);
            resetMatrix();
            
            fadeAway -= 1;
            
            if(fadeAway < -110) {
                blastFade += 3;
                blastRadius += 15;
                
                if(blastRadius > 1000) {
                    logoFade += 2;
                }
                
                if(logoFade > 252) {
                    showBackgrounds = true;
                }
            }
        }
        
        //Menu
        if(logoFade > 252) {
            Txt(25, 25, 25, 60, "PATH 2", 250, 100);
            Gametext(60, "PATH 2", 250, 98);
            Txt(25, 25, 25, 20, "Made By:\n" + Creator +  " 2017", 250, 460);
            Txt(25, 25, 25, 20, "''It doesn't take much to get lost''", 250, 140);
            Gametext(20, "Made By:\n" + Creator +  " 2017", 250, 459);
            Gametext(20, "''It doesn't take much to get lost''", 250, 139);       
            Txt(25, 25, 25, 20, "PLAY", 250, 215);
            Txt(25, 25, 25, 20, "HOW", 250, 290);
            Txt(25, 25, 25, 15, "EXTRA", 251, 365);
            Gametext(20, "PLAY", 250, 213.5);
            Gametext(20, "HOW", 250, 288.5);
            Gametext(15, "EXTRA", 251, 363.5);
            
            strokeWeight(2);
            stroke(23, 23, 23);
            noFill();
            rect(220, 195, 60, 40, 5);
            rect(220, 270, 60, 40, 5);
            rect(220, 345, 60, 40, 5);
            
            if(mouseX > 220 && mouseX < 280 && mouseY > 195 && mouseY < 235) {
                noStroke();
                fill(255, 255, 255, 75);
                rect(220, 195, 60, 40, 5);
                
                if(mouseIsPressed) {
                    scene = 1;
                }
            }
            
            if(mouseX > 220 && mouseX < 280 && mouseY > 270 && mouseY < 310) {
                noStroke();
                fill(255, 255, 255, 75);
                rect(220, 270, 60, 40, 5);
                
                if(mouseIsPressed) {
                    scene = -1;
                }
            }
            
            if(mouseX > 220 && mouseX < 280 && mouseY > 345 && mouseY < 385) {
                noStroke();
                fill(255, 255, 255, 75);
                rect(220, 345, 60, 40, 5);
                
                if(mouseIsPressed) {
                    scene = -2;
                }
            }
        }
    }
    
    //Level 1
    if(scene === 1) {
        Gametext(13, "Security in this world is tight.\nYou know the drill. If you\nsee anything strange, stay\naway from it. Also, stay away\nfrom the border. Also, get to the portal.", 180, 460);
        portal(440, 440);
        Player(playerX, playerY);
    }
    
    //Level 2
    if(scene === 2) {
        monster(225, 225);
        monster(125, 130);
        Gametext(13, "Security Drones.\nStay away from them.", 385, 430);
        portal(10, 100);
        Player(playerX, playerY);
        
        if(bg3) {
            Gametext(13, "In this background\nmode, you should look\nout for laser mines.\nThey are instant killers.", 385, 130);
            lmines(350, 300);
            lmines(300, 450);
            lmines(150, 300);
            lmines(50, 200);
            lmines(350, 100);
        }
        
        if(bg5) {
            Gametext(13, "In this background\nmode, keep an eye\nout for mines.", 385, 130);
            bmines(485, 390);
            bmines(325, 220);
            bmines(205, 260);
            bmines(55, 180);
        }
        
        if(bg6) {
            Gametext(13, "You are in the Cursed Realm.\nStay away from the ghosts.\nIf you touch one of them, you\nyou will be immobile for 3\nseconds and you will lose life.", 385, 130);
            Ghost(ghostPosX, ghostPosY);
            Ghost(ghostPosX2, ghostPosY2);
        }
    }
    
    //Level 3
    if(scene === 3) {
        monster(380, 390);
        monster(390, 450);
        monster(450, 380);
        Gametext(13, "More Drones.", 250, 50);
        portal(440, 440);
        Player(playerX, playerY);
        
        if(bg3) {
            lmines(450, 300);
            lmines(400, 300);
            lmines(300, 350);
            lmines(300, 400);
            lmines(300, 450);
        }
        
        if(bg5) {
            bmines(95, 170);
            bmines(325, 220);
            bmines(205, 260);
            bmines(355, 40);
            bmines(455, 350);
            bmines(350, 465);
        }
        
        if(bg6) {
            Ghost(ghostPosX, ghostPosY);
            Ghost(ghostPosX2, ghostPosY2);
        }
    }
    
    //Level 4
    if(scene === 4) {
        laser(0, 280, 500, 5);
        laser(0, 205, 500, 5);
        laser(215, 0, 5, 500);
        laser(280, 0, 5, 500);
        Gametext(13, "And now it's lasers.", 135, 100);
        portal(225, 225);
        Player(playerX, playerY);
        
        if(bg3) {
            lmines(350, 300);
            lmines(300, 200);
            lmines(150, 300);
            lmines(50, 200);
            lmines(350, 100);
        }
        
        if(bg5) {
            bmines(365, 300);
            bmines(325, 220);
            bmines(195, 260);
            bmines(55, 180);
        }
        
        if(bg6) {
            Ghost(ghostPosX, ghostPosY);
            Ghost(ghostPosX2, ghostPosY2);
        }
    }
    
    //Level 5
    if(scene === 5) {
        monster(65, 460);
        monster(405, 45);
        monster(405, 10);
        monster(65, 425);
        Gametext(13, "Now there's a fake portal?", 250, 150);
        laser(0, 100, 500, 5);
        laser(0, 400, 500, 5);
        laser(100, 0, 5, 500);
        laser(400, 0, 5, 500);
        portal(10, 440, 440, 20);
        Player(playerX, playerY);
        
        if(bg3) {
            lmines(0, 350);
            lmines(450, 100);
            lmines(150, 450);
            lmines(150, 250);
            lmines(350, 100);
        }
        
        if(bg5) {
            bmines(485, 380);
            bmines(325, 220);
            bmines(205, 260);
            bmines(55, 180);
            bmines(175, 465);
            bmines(145, 385);
            bmines(355, 50);
            bmines(455, 120);
        }
        
        if(bg6) {
            Ghost(ghostPosX, ghostPosY);
            Ghost(ghostPosX2, ghostPosY2);
        }
    }
    
    //Level 6
    if(scene === 6) {
        for(var i = 0; i < 5; i++) {
            for(var j = 0; j < 12; j++) {
                monster(i * 35 + 190, j * 40 + 15);
            }
        }
        
        Gametext(13, "There's no way you\ncan get past these\nmonsters unless you\nuse the teleporters.", 90, 250);
        portal(440, 390, 440, 110);
        Player(playerX, playerY);
        teleporters(30, 100, 430, 250);
        
        if(bg3) {
            lmines(0, 300);
            lmines(50, 350);
            lmines(350, 300);
            lmines(400, 150);
            lmines(450, 300);
        }
        
        if(bg5) {
            bmines(445, 320);
            bmines(425, 60);
            bmines(105, 460);
            bmines(55, 180);
            bmines(115, 325);
            bmines(105, 135);
            bmines(385, 420);
            bmines(455, 180);
        }
        
        if(bg6) {
            Ghost(ghostPosX, ghostPosY);
            Ghost(ghostPosX2, ghostPosY2);
        }
    }
    
    //Level 7
    if(scene === 7) {
        Gametext(13, "Also, stay away\nfrom the lava.", 250, 410);
        portal(10, 130, 440, 130);
        monster(20, 80);
        monster(70, 110);
        monster(70, 160);
        monster(20, 190);
        laser(420, 110, 80, 5);
        laser(420, 185, 80, 5);
        laser(420, 0, 5, 240);
        Player(playerX, playerY);
        teleporters(230, 450, 230, 10);
        
        for(var l = 0; l < 30; l++) {
            for(var l2 = 0; l2 < 6; l2++) {
                lava(l * 20 + 0, l2 * 20 + 240, 20, 20);
            }
        }
        
        if(bg3) {
            lmines(250, 400);
            lmines(200, 400);
            lmines(250, 50);
            lmines(450, 50);
            lmines(150, 100);
            lmines(350, 150);
        }
        
        if(bg5) {
            bmines(315, 420);
            bmines(325, 120);
            bmines(205, 60);
            bmines(155, 180);
            bmines(175, 465);
            bmines(145, 385);
            bmines(355, 50);
            bmines(455, 80);
        }
        
        if(bg6) {
            Ghost(ghostPosX, ghostPosY);
            Ghost(ghostPosX2, ghostPosY2);
        }
    }
    
    //Level 8
    if(scene === 8) {
        code(5, 3, 1, 7);  
        Gametext(13, "This level is different.\nAs you can see, there are no\nmonsters or portals. Instead,\nthere's a keypad. Enter the right\nnumbers. The only clue you have\nis a scrap of paper with the word, ''LIES.''", 250, 80);
        Player(playerX, playerY);
        playerResponds = false;
    }
    
    //Level 9
    if(scene === 9) {
        playerResponds = true;
        monster(10, 390);
        monster(50, 390);
        monster(420, 75);
        monster(455, 135);
        Gametext(13, "Looks like you're\nin a tight spot.", 350, 480);
        portal(430, 20, 20, 440);
        Player(playerX, playerY);
        teleporters(20, 330, 230, 230);
        
        for(var l3 = 0; l3 < 7; l3++) {
            for(var l4 = 0; l4 < 30; l4++) {
                lava(l3 * 20 + 85, l4 * 20 + 0, 20, 20);
                lava(l3 * 20 + 275, l4 * 20 - 135, 20, 20);
            }
        }
        
        if(bg3) {
            lmines(0, 250);
            lmines(0, 200);
            lmines(450, 400);
            lmines(450, 350);
            lmines(450, 300);
            lmines(450, 250);
            lmines(450, 200);
            lmines(400, 100);
        }
        
        if(bg5) {
            bmines(485, 380);
            bmines(435, 220);
            bmines(25, 280);
            bmines(55, 220);
            bmines(475, 465);
            bmines(45, 95);
            bmines(355, 50);
            bmines(455, 120);
        }
        
        if(bg6) {
            Ghost(ghostPosX, ghostPosY);
            Ghost(ghostPosX2, ghostPosY2);
        }
    }
    
    //Level 10
    if(scene === 10) {
        playerResponds = false;
        Gametext(13, "What year is it?\nMultiply by 2. Then add 5.\nThen subtract 2022.", 120, 460);
        code(2, 0, 1, 7);
        Player(playerX, playerY);
    }
    
    //Win Screen
    if(scene === 11) {
        sky();
        NightStars();
        
        resetMatrix();
        scale(5/4);
        noStroke();
        fill(40, 92, 40);
        rectMode(CORNER);
        rect(0, 285, 400, 115);
        
        fill(125, 117, 84);
        rect(0, 305, 400, 30);
        
        hills(-600, 285);
        hills(550, 285);
        hills(0, 285);
        
        resetMatrix();
        scale(1.8);
        translate(-150, -135);
        Player(250, 350);
        resetMatrix();
        
        if(converse < 30) {
            noStroke();
            fill(255);
            ellipse(230, 280, 150, 75);
            triangle(230, 280, 210, 280, 200, 360);
            Txt(0, 0, 0, 13, "Finally!\nI made it out.", 230, 280);
        }
        
        if(converse > 30) {
            sceneChange += 2;
            
            if(sceneChange > 254) {
                scene = 12;
                sceneChange = 0;
                converse = 0;
            }
        }
        
        noStroke();
        rectMode(CORNER);
        fill(255, 255, 255, sceneChange);
        rect(0, 0, 500, 500);
        
        converse += 0.2;
    }
    
    //Credits
    if(scene > 11 && scene < 13) {
        Gametext(30, "CREDITS:\n1. Talha Muhib-\nCreated the Game.\n\n2. 990016784-\nReviewed the Game.\n\n3. Lin Gh-\nReviewed the Game.\n\n4. Ranger Studios-\nReviewed the Game.\n\nGREY CUBE-\nPlayed as a Character.\n\nGREEN CUBE-\nPlayed as a Character.\n\nPURPLE CUBE-\nPlayed as a Character.\n\nRED CUBE-\nPlayed as a Character.\n\nBLUE CUBE-\nPlayed as a Character.\n\nYELLOW CUBE-\nPlayed as a character.\n\nNINJAGO:\nThe Cursed Realm.\n\nMARVEL STUDIOS:\nIdea For Logo.\n\nI don't want\nto get sued :P", 250, credits + 290);
        Txt(25, 25, 25, 30, "CREDITS:\n1. Talha Muhib-\nCreated the Game.\n\n2. 990016784-\nReviewed the Game.\n\n3. Lin Gh-\nReviewed the Game.\n\n4. Ranger Studios-\nReviewed the Game.\n\nGREY CUBE-\nPlayed as a Character.\n\nGREEN CUBE-\nPlayed as a Character.\n\nPURPLE CUBE-\nPlayed as a Character.\n\nRED CUBE-\nPlayed as a Character.\n\nBLUE CUBE-\nPlayed as a Character.\n\nYELLOW CUBE-\nPlayed as a character.\n\nNINJAGO:\nThe Cursed Realm.\n\nMARVEL STUDIOS:\nIdea For Logo.\n\nI don't want\nto get sued :P", 250, credits + 288);
        
        noStroke();
        fill(255, 255, 255, sceneChange);
        rectMode(CORNER);
        rect(0, 0, 500, 500);
        
        if(credits < -750) {
            sceneChange += 2;
            
            if(sceneChange > 254) {
                scene = 13;
                credits = 530;
                sceneChange = 0;
            }
        }
        
        credits -= 4;
    }
    
    //After Credits Scene
    if(scene > 12 && scene < 14) {
        sky();
        NightStars();
        
        resetMatrix();
        scale(5/4);
        noStroke();
        fill(40, 92, 40);
        rectMode(CORNER);
        rect(0, 285, 400, 115);
        
        fill(125, 117, 84);
        rect(0, 305, 400, 30);
        hills(afterCredits - 600, 285);
        hills(afterCredits + 550, 285);
        hills(afterCredits, 285);
        portal(afterCredits + 430, 265);
        resetMatrix();
        scale(1.8);
        translate(-150, -135);
        Player(250, 350);
        resetMatrix();
        
        if(afterCredits < -310) {
            afterCredits = -310;
            hatch -= 0.5;
            
            if(hatch < 0) {
                hatch = 0;
                rcol = 0;
                gcol = 255;
                converse += 0.2;
                sceneChange += 1;
                
                if(converse < 30) {
                    noStroke();
                    fill(255);
                    ellipse(230, 280, 150, 75);
                    triangle(230, 280, 210, 280, 200, 360);
                    Txt(0, 0, 0, 13, "What's happening?!", 230, 280);
                }
                
                if(sceneChange > 254) {
                    scene = 14;
                    sceneChange = 0;
                    converse = 0;
                    afterCredits = 0;
                    hatch = 50;
                }
            }
        }
        
        afterCredits -= 1;
        
        noStroke();
        fill(255, 255, 255, sceneChange);
        rectMode(CORNER);
        rect(0, 0, 500, 500);
    }
    
    //The Mystic...
    if(scene > 13 && scene < 15) {
        sky();
        Mount(74, 58, 19, -90, -55);
        Mount(64, 48, 9, 170, -15);
        Mount(84, 68, 29, 0, 45);
        magma(325);
        lavabubbles(324);
        ground(5, 1.4, -60, -100, 2);
        ground(5, -0.5, -60, -1200, 5);
        
        for(var ah = 0; ah < ashes.length; ah++) {
            ashes[ah].draw();
            ashes[ah].y -= 1.5;
        }
        
        fill(255, 197, 0, awoken);
        textFont(font3, 23);
        text("THE MYSTIC HAS SUMMONED A CHAMPION...", 250, 40);
        
        fill(255, 81, 0, awoken);
        text("THE MYSTIC HAS SUMMONED A CHAMPION...", 250, 38.5);
        
        awoken += 0.3;
    }
    
    //Functions of Game
    if(scene > 0 && scene < 11) {
        if(playerResponds) {
            if(keys[UP]) {
                playerY -= 3;
            }
            
            if(keys[DOWN]) {
                playerY += 3;
            }
            
            if(keys[RIGHT]) {
                playerX += 3;
            }
            
            if(keys[LEFT]) {
                playerX -= 3;
            }
        }
        
        if(keys[81]) {
            quit();
        }
        
        if(playerX < 15) {
            reset();
        }
        
        if(playerX > 485) {
            reset();
        }
        
        if(playerY < 15) {
            reset();
        }
        
        if(playerY > 485) {
            reset();
        }

        strokeWeight(2);
        stroke(LBC2, LBC, 0);
        noFill();
        rectMode(CORNER);
        rect(10, 10, lifeBar, 20, 5);
        
        fill(LBC2, LBC, 0);
        textSize(20);
        text(round(lifeBar) + "%", lifeBar + 40, 20);
        
        noStroke();
        fill(255, 255, 255, portalLight);
        rect(0, 0, 500, 500);
        
        fill(255, 0, 0, portalLight2);
        rect(0, 0, 500, 500);
        
        if(lifeBar < 1) {
            reset();
        }
        
        if(bg6) {
            if(ghostPosX > 525) {
                ghostPosX = -25;
                ghostPosY = random(0, 500);
            }
            
            if(ghostPosX2 < -25) {
                ghostPosX2 = 525;
                ghostPosY2 = random(0, 500);
            }
            
            ghostPosX += 2;
            ghostPosX2 -= 2;
        }
    }
    
    //Search Light Movement
    if(scene >= -2 && scene < 11) {
        if(lightX > 600) {
            lightX = -100;
            lightY = random(0, 500);
        }
        
        lightX += 2;
    }
};

//Keys Are Pressed, Player Moves
var keyPressed = function() {
    keys[keyCode] = true;
};

//keys Are Released, Player Stops
var keyReleased = function() {
    keys[keyCode] = false;
};

//Mouse is Clicked, Things Happen :P
var mouseClicked = function() {
    //Code in Level 8
    if(scene > 7 && scene < 9) {
        if(mouseX > 200 && mouseX < 225 && mouseY > 250 && mouseY < 275) {
            num1++;
        }
        
        if(mouseX > 225 && mouseX < 250 && mouseY > 250 && mouseY < 275) {
            num2++;
        }
        
        if(mouseX > 250 && mouseX < 275 && mouseY > 250 && mouseY < 275) {
            num3++;
        }
        
        if(mouseX > 275 && mouseX < 300 && mouseY > 250 && mouseY < 275) {
            num4++;
        }
    }
    
    //Code in Last Level
    if(scene > 9 && scene < 11) {
        if(mouseX > 200 && mouseX < 225 && mouseY > 250 && mouseY < 275) {
            num1++;
        }
        
        if(mouseX > 225 && mouseX < 250 && mouseY > 250 && mouseY < 275) {
            num2++;
        }
        
        if(mouseX > 250 && mouseX < 275 && mouseY > 250 && mouseY < 275) {
            num3++;
        }
        
        if(mouseX > 275 && mouseX < 300 && mouseY > 250 && mouseY < 275) {
            num4++;
        }
    }
    
    //Choosing Your Colors
    if(scene < -1) {
        //1st B Color
        if(mouseX > 160 && mouseX < 200 && mouseY > 65 && mouseY < 105) {
            bg1 = true;
            bg2 = false;
            bg3 = false;
            bg4 = false;
            bg5 = false;
            bg6 = false;
        }
        
        //2nd B Color
        if(mouseX > 230 && mouseX < 270 && mouseY > 65 && mouseY < 105) {
            bg1 = false;
            bg2 = true;
            bg3 = false;
            bg4 = false;
            bg5 = false;
            bg6 = false;
        }
        
        //3rd B Color
        if(mouseX > 300 && mouseX < 340 && mouseY > 65 && mouseY < 105) {
            bg1 = false;
            bg2 = false;
            bg3 = true;
            bg4 = false;
            bg5 = false;
            bg6 = false;
        }   
        
        //4th B Color
        if(mouseX > 160 && mouseX < 200 && mouseY > 125 && mouseY < 165) {
            bg1 = false;
            bg2 = false;
            bg3 = false;
            bg4 = true;
            bg5 = false;
            bg6 = false;
        }   
        
        //5th B Color
        if(mouseX > 230 && mouseX < 270 && mouseY > 125 && mouseY < 165) {
            bg1 = false;
            bg2 = false;
            bg3 = false;
            bg4 = false;
            bg5 = true;
            bg6 = false;
        }   
        
        //6th B Color
        if(mouseX > 300 && mouseX < 340 && mouseY > 125 && mouseY < 165) {
            bg1 = false;
            bg2 = false;
            bg3 = false;
            bg4 = false;
            bg5 = false;
            bg6 = true;
        }
        
        //1st P Color
        if(mouseX > 160 && mouseX < 200 && mouseY > 265 && mouseY < 305) {
            PCol1 = true;
            PCol2 = false;
            PCol3 = false;
            PCol4 = false;
            PCol5 = false;
            PCol6 = false;
        }
        
        //2nd P Color
        if(mouseX > 230 && mouseX < 270 && mouseY > 265 && mouseY < 305) {
            PCol1 = false;
            PCol2 = true;
            PCol3 = false;
            PCol4 = false;
            PCol5 = false;
            PCol6 = false;
        }
        
        //3rd P Color
        if(mouseX > 300 && mouseX < 340 && mouseY > 265 && mouseY < 305) {
            PCol1 = false;
            PCol2 = false;
            PCol3 = true;
            PCol4 = false;
            PCol5 = false;
            PCol6 = false;
        }
        
        //4th P Color
        if(mouseX > 160 && mouseX < 200 && mouseY > 325 && mouseY < 365) {
            PCol1 = false;
            PCol2 = false;
            PCol3 = false;
            PCol4 = true;
            PCol5 = false;
            PCol6 = false;
        }
        
        //5th P Color
        if(mouseX > 230 && mouseX < 270 && mouseY > 325 && mouseY < 365) {
            PCol1 = false;
            PCol2 = false;
            PCol3 = false;
            PCol4 = false;
            PCol5 = true;
            PCol6 = false;
        }
        
        //6th P Color
        if(mouseX > 300 && mouseX < 340 && mouseY > 325 && mouseY < 365) {
            PCol1 = false;
            PCol2 = false;
            PCol3 = false;
            PCol4 = false;
            PCol5 = false;
            PCol6 = true;
        }
    }
};