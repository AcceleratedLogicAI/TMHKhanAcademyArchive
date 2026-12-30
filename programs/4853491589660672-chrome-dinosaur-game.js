/******************************************************
 * Chrome Dinosaur Game
 * 
 * Created by Magma at 5/23/2021. Pixel art font created by CyberWolf, and edited by Magma.
 * ___________________________________________________
 * 
 * @About
 * Yeah... this took not much time. Just a bit rushed, but pretty functional. Although I'm pretty sure there are bugs (which you should help report if you find one), it does seem pretty good. The problem is... how on EARTH do you get to 99999?
 * 
 * @Sound
 * Yes, this has sound. WARNING! It's been turned off, but if you want to do it, it's the first global in the commented "Globals" section. For fun, you can also turn hardMode to true.
 * 
 * @Leaderboard
 * NO MORE LEADERBOARD REQUESTS. IT WILL STAY HERE UNTIL A WHILE
 * 
 * ⬠🐬 𝐵𝑒𝓃𝓃𝓎 🐬⬡: 15991
 * Aqua (K H): 2705
 * Azzuli: 2176
 * NskKilla5598: 1986
 * Colin Schultz: 1932
 * Loki in JS: 1526
 * Coder kid: 1330
 * Snoopyhead: 945
 * carterrachael662: 640
 * Code Master: 607
 * sunflower: 599
 * Sam J: 545
 * ANDY WAS HERE: 503
 * AaryanNair: 476
 * 26dafrahm: 457
 * Person: 457
 * UNIDENTIFIED: 447
 * gabe cook: 439
 * RedSus: 438
 * TobyTheCoder: 428
 * NitOwl007: 420
 * Timothy: 419
 * The Slim Reaper: 400
 * Mari Ramey: 396
 * Kevin1373lol: 390
 * Eprony: 381
 * BrysonB: 363
 * Im.fine.I.lied: 362
 * Joanna Solomon: 362
 * Sam.siler: 343
 * aquagirl272: 342
 * Athena: 333
 * gabe: 305
 * Kunal Sharma: 296
 * Mila Sulthana: 296
 * Sneezy Badger 111: 286
 * Unstopa Coder: 286
 * Amarok: 211
 * ginamintley: 134
 * 
 * Hope you enjoy :D
******************************************************/

//Setup
randomSeed(millis());
smooth();

//Globals
var sound = false;
var hardMode = false;
var keys = [];
var jumping = true;
var y = 280;
var yVel = 0;
var jumpTimer = 0;
var path1Num = 0;
var path2Num = 400;
var pathSpeed = 4;
var score = 0;
var highScore = highScore || 0;
var dead = false;
var restart = false;
var flashTime = 0;
var deathImg = get();
var flash = false;
var duck = false;
var wait = false;
var doFilter = false;
var dinoPos = {
    x: 40,
    y: 280,
    w: 57,
    h: 60
};
var colors = {
    "O": color(100),
    "P": color(255),
    "_": color(150)
};

//For hardMode
if (hardMode) {
    frameRate(0);
}
else {
    frameRate(80);
}

//Functions
var pixelArt = function(x, y, s, pixels) {
    noStroke();
    for (var i = 0; i < pixels.length; i++) {
        for (var j = 0; j < pixels[i].length; j++) {
            noFill();
            if (pixels[i][j] !== "-") {
                fill(colors[pixels[i][j]]);
            }
            rect(s * (j + x), s * (i + y), s, s);
        }
    }
};
var collide = function(obj1, obj2) {
    return obj1.x + obj1.w > obj2.x && obj1.x < obj2.x + obj2.w && obj1.y + obj1.h > obj2.y && obj1.y < obj2.y + obj2.h;
};
var pixelFont = function(txt, x, y, s, col, split) {
    split = split || 1;
    var txt = txt.toUpperCase().split("\n");
    for(var i = 0; i < txt.length; i++) {
        for(var j = 0; j < txt[i].length; j++) {
            pushMatrix();
            scale(s);
            pushMatrix();
            translate(x + j * 27*split, y + i * 35*split);
            fill(col);
            noStroke();
            switch(txt[i][j]) {
                case "A":
                    rect(5, 0, 10, 5);
                    rect(0, 5, 5, 20);
                    rect(15, 5, 5, 20);
                    rect(5, 15, 10, 5);
                break;
                case "E":
                    rect(0, 0, 5, 25);
                    rect(5, 0, 15, 5);
                    rect(5, 10, 10, 5);
                    rect(5, 20, 15, 5);
                break;  
                case "G":
                    rect(15, 10, 5, 10);
                    rect(10, 10, 5, 5);
                    rect(5, 20, 10, 5);
                    rect(5, 0, 10, 5);
                    rect(0, 5, 5, 15);
                break;  
                case "H":
                    rect(0, 0, 5, 25);
                    rect(15, 0, 5, 25);
                    rect(5, 10, 10, 5);
                break;  
                case "I":
                    rect(10, 0, 5, 25);
                    rect(5, 0, 15, 5);
                    rect(5, 20, 15, 5);
                break;
                case "M":
                    rect(0, 0, 4, 25);
                    rect(16, 0, 4, 25);
                    rect(8, 10, 4, 5);
                    rect(4, 5, 4, 5);
                    rect(12, 5, 4, 5);
                break;  
                case "O":
                    rect(5, 0, 10, 5);
                    rect(5, 20, 10, 5);
                    rect(0, 5, 5, 15);
                    rect(15, 5, 5, 15);
                break;
                case "R":
                    rect(0, 0, 5, 25);
                    rect(5, 0, 10, 5);
                    rect(5, 12.5, 10, 5);
                    rect(15, 5, 5, 7.5);
                    rect(15, 17.5, 5, 7);
                break;  
                case "T":
                    rect(7.5, 0, 5, 25);
                    rect(0, 0, 20, 5);
                break;  
                case "V":
                    rect(5, 20, 5, 5);
                    rect(10, 15, 5, 5);
                    rect(0, 0, 5, 20);
                    rect(15, 0, 5, 15);
                break;  
                case "1":
                    rect(10, 0, 5, 25);
                    rect(5, 5, 5, 5);
                    rect(0, 10, 5, 5);
                break;  
                case "2":
                    rect(0, 0, 15, 5);
                    rect(15, 5, 5, 5);
                    rect(10, 10, 5, 5);
                    rect(5, 15, 5, 5);
                    rect(0, 20, 20, 5);
                break;  
                case "3":
                    rect(0, 0, 15, 5);
                    rect(5, 10, 10, 5);
                    rect(0, 20, 15, 5);
                    rect(15, 5, 5, 5);
                    rect(15, 15, 5, 5);
                break;  
                case "4":
                    rect(0, 0, 5, 20);
                    rect(15, 0, 5, 25);
                    rect(5, 15, 10, 5);
                break;  
                case "5":
                    rect(5, 0, 15, 5);
                    rect(0, 5, 5, 10);
                    rect(5, 10, 10, 5);
                    rect(15, 15, 5, 5);
                    rect(0, 20, 15, 5);
                break;  
                case "6":
                    rect(5, 0, 10, 5);
                    rect(5, 20, 10, 5);
                    rect(0, 5, 5, 15);
                    rect(15, 15, 5, 5);
                    rect(5, 10, 10, 5);
                break;  
                case "7":
                    rect(0, 0, 20, 5);
                    rect(15, 5, 5, 5);
                    rect(10, 10, 5, 5);
                    rect(5, 15, 5, 10);
                break;  
                case "8":
                    rect(5, 0, 10, 5);
                    rect(5, 20, 10, 5);
                    rect(0, 5, 5, 5);
                    rect(0, 15, 5, 5);
                    rect(15, 5, 5, 5);
                    rect(15, 15, 5, 5);
                    rect(5, 10, 10, 5);
                break;  
                case "9":
                    rect(5, 0, 10, 5);
                    rect(5, 20, 10, 5);
                    rect(0, 5, 5, 5);
                    rect(15, 5, 5, 10);
                    rect(15, 15, 5, 5);
                    rect(5, 10, 10, 5);
                break;  
                case "0":
                    rect(5, 0, 10, 5);
                    rect(5, 20, 10, 5);
                    rect(0, 5, 5, 15);
                    rect(15, 5, 5, 15);
                    rect(5, 10, 5, 5);
                    rect(10, 15, 5, 5);
                break;
                case ":":
                    rect(0, 5, 5, 5);
                    rect(0, 20, 5, 5);
                break;
            }
            popMatrix();
            popMatrix();
        }
    }
};
var Score = function() {
    if (score > highScore) {
        highScore = score;
    }
    var i = floor(score).toString().length;
    var p = floor(highScore).toString().length;
    var strI = "";
    var strP = "";
    for (var j = 0; j < 5-i; j++) {
        strI += 0;
    }
    for (var o = 0; o < 5-p; o++) {
        strP += 0;
    }
    pixelFont("HI:" + strP + floor(highScore), 580, 50, 0.4, 110);
    if (floor(score) % 100 === 0 && score > 99) {
        flash = true;
    }
    if (flash) {
        flashTime++;
        if (flashTime > 100) {
            flash = false;
            flashTime = 0;
        }
    }
    pixelFont(strI + floor(score), 840, 50, 0.4, !flash ? 60: ((frameCount % 20 < 10) ? 255: 60));
};

//Graphics
var Dino = (function() {
    var art = [
        "----------OOOOOOOO-",
        "---------OOOOOOOOOO",
        "---------OOPOOOOOOO",
        "---------OOOOOOOOOO",
        "---------OOOOOOOOOO",
        "---------OOOOO-----",
        "---------OOOOOOOO--",
        "O-------OOOOO------",
        "O------OOOOOO------",
        "OO----OOOOOOOOO----",
        "OOO--OOOOOOOO-O----",
        "OOOOOOOOOOOOO------",
        "-OOOOOOOOOOOO------",
        "--OOOOOOOOOO-------",
        "---OOOOOOOO--------",
        "----OOOOOO---------",
    ];
    var leg2;
    var leg1 = [
        "-----OO-OO---------",
        "-----O---O---------",
        "-----OO--O---------",
        "---------OO--------",
    ];
    var duckImg = [
        "----O----------------------",
        "----OOO---OOOOOOO--OOOOOOO-",
        "----OOOOOOOOOOOOOOOO-OOOOOO",
        "-----OOOOOOOOOOOOOOOOOOOOOO",
        "------OOOOOOOOOOOOOOOOOOOOO",
        "-------OOOOOOOOOOOOOOOOOOOO",
        "--------OOOOOOOOOOOOOOO----",
        "---------OOOOOOOOO-OOOOOOO-",
        "----------OOOOOOOO---------",
    ];
    
    background(0, 0);
    pixelArt(0, 0, 10, art);
    var mainImg = get();
    
    background(0, 0);
    pixelArt(0, art.length, 10, leg1);
    leg1 = get(50, 160, 20, 40);
    leg2 = get(80, 160, 30, 40);
    
    background(0, 0);
    pixelArt(-4, 0, 10, duckImg);
    duckImg = get();
    
    var animate = function(jump, y, dead, duck) {
        var speed = 30;
        pushMatrix();
        translate(40, y);
        scale(0.3);
        if (!duck) {
            image(mainImg, 0, 0);
        }
        if (dead) {
            noStroke();
            fill(255);
            rect(108, 18, 17, 17);
            fill(100);
            rect(112, 22, 8, 8);
            image(leg2, 40, art.length*10);
            image(leg2, 80, art.length*10);
            fill(100);
            rect(140, 48, 50, 15);
        }
        else if (duck) {
            image(duckImg, 40, 50);
            pushMatrix();
            translate(90, -40);
            rotate(15);
            if (frameCount % speed < speed/2) {
                image(leg1, 40, art.length*10);
                image(leg2, 80, art.length*10);
            }
            else {
                image(leg1, 80, art.length*10);
                image(leg2, 40, art.length*10);
            }
            popMatrix();
        }
        else if (jump) {
            image(leg2, 40, art.length*10);
            image(leg2, 80, art.length*10);
        }
        else if (frameCount % speed < speed/2) {
            image(leg1, 40, art.length*10);
            image(leg2, 80, art.length*10);
        }
        else {
            image(leg1, 80, art.length*10);
            image(leg2, 40, art.length*10);
        }
        popMatrix();
    };
    
    return {
        body: mainImg,
        anim: animate
    };
}());
var Cactus = (function() {
    background(0, 0);
    var art1 = [
        "------OOO-",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
        "-----OOOOO",
    ];
    var _art1 = [
        "-O-",
        "OOO",
        "OOO",
        "OOO",
        "OOO",
        "OOO",
        "OOO",
        "-OOOO",
        "--OOO",
    ];
    pushMatrix();
    translate(11, 0);
    scale(0.8, 1);
    pixelArt(0, 0, 10, art1, colors);
    popMatrix();
    pushMatrix();
    translate(2, 25);
    scale(0.96, 1);
    pixelArt(0.5, 3.2, 9, _art1, colors);
    pushMatrix();
    translate(145, 0);
    scale(-1, 1);
    pixelArt(-0.1, 1, 11, _art1, colors);
    popMatrix();
    popMatrix();
    image(get(), 0.8, 0);
    var img = get();
    background(0, 0);
    pushMatrix();
    scale(0.8, 1);
    image(img, -6.5, 0);
    popMatrix();
    return get();
}());
var Path = (function() {
    var art = [
        "--------------------------------------------------------------------------------",
        "--------------------------_-------------------------____------------------------",
        "---_______________________-_________________________----________________________",
        "___",
        "----_-------_---------_-----------__--_--_-------_-------_------_---------__----",
    ];
    background(0, 0);
    pixelArt(0, 0, 5, art);
    return get();
}());
var Bird = (function() {
    var art = [
        "----OO----------------",
        "---OOO----------------",
        "--OOOOO---------------",
        "-OOOOOO---------------",
        "OOOOOOOOOOOOOOO-------",
        "------OOOOOOOOOO------",
        "-------OOOOOOOOOOOOOOO",
        "-------OOOOOOOOOOOO---",
        "-------OOOOOOOOOOOOOO-",
    ];
    var wing = [
        "-------OOOOO----",
        "-------OOOO-----------",
        "-------OOO------------",
        "-------OO-------------",
        "-------OO-------------",
        "-------O--------------",
    ];
    
    background(0, 0);
    pixelArt(0, 0, 2, art);
    var mainBird = get();
    
    background(0, 0);
    pixelArt(0, 0, 2, wing);
    wing = get();
    
    var animate = function() {
        var speed = 40;
        image(mainBird, 0, 0);
        if (frameCount % speed < speed/2) {
            pushMatrix();
            translate(3, 10);
            scale(1, -1);
            image(wing, 0, 0);
            popMatrix();
        }
        else {
            image(wing, 0, 18);
        }
    };
    return animate;
}());
var Restart = (function() {
    background(0, 0);
    var art = [
        "-OOOOOOOO-",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "-OOOOOOOO-",
    ];
    var symbol = [
        "----P------",
        "----PP-----",
        "-PPPPPP--PP",
        "-P--PP----P",
        "-P--P-----P",
        "-P--------P",
        "-P--------P",
        "-PPPPPPPPPP",
    ];
    pixelArt(0, 0, 5, art);
    pixelArt(2.9, 3, 2.8, symbol);
    pixelArt(2.8, 2.8, 2.8, symbol);
    return get();
}());

//Cactus obstacle
var cacti = [];
var cactus = function() {
    this.x = 500;
    this.y = random(270, 290);
    this.w = 30;
    this.h = 60;
    cacti.push(this);
};
cactus.prototype.draw = function() {
    image(Cactus, this.x, this.y, 110, 120);
    this.x -= pathSpeed;
    if (dist(this.x+this.w/2, this.y+this.h/2, dinoPos.x+dinoPos.w/2, dinoPos.y+dinoPos.h/2) <= 40) {
        dead = true;
    }
};

//Bird obstacle
var birds = [];
var bird = function() {
    this.x = 500;
    this.y = random(3);
    if (this.y < 1) {
        this.y = 270;
    }
    else if (this.y < 2) {
        this.y = 210;
    }
    else {
        this.y = 160;
    }
    this.w = 60;
    this.h = 44;
    birds.push(this);
};
bird.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    Bird();
    popMatrix();
    if (dist(dinoPos.x+dinoPos.w/2, dinoPos.y+dinoPos.h/2, this.x+this.w/2, this.y+this.h/2) <= 45) {
        if (this.y === 270 && duck) {}
        else {
            dead = true;
        }
    }
    this.x -= pathSpeed;
};

//Special PJS functions
draw = function() {
    if (dead) {
        noLoop();
        image(deathImg, 0, 0);
        pixelFont("GAME OVER", 250, 280, 0.5, 50, 1.3);
        image(Restart, 182, 200);
        Dino.anim(jumping, y, dead, false);
        if (sound) {
            playSound(getSound("rpg/metal-clink"));
        }
        restart = true;
    }
    else {
        if (keys[UP] || keys[32]) {
            jumping = true;
        }
        if (keys[DOWN] && !jumping) {
            duck = true;
        }
        else {
            duck = false;
        }
        if (jumping) {
            if (jumpTimer === 0) {
                yVel = -10.5;
                if(sound){
                    playSound(getSound("retro/jump2"));
                }
            }
            jumpTimer++;
            if (keys[DOWN]) {
                yVel = 8;
            }
            yVel += 0.475;
            y += yVel;
            dinoPos.y = y;
            if (y > 279) {
                y = 280;
                yVel = 0;
                jumping = false;
                jumpTimer = 0;
            }
        }
        background(255);
        pushMatrix();
        translate(path1Num, 0);
        image(Path, 0, 310);
        popMatrix();
        pushMatrix();
        translate(path2Num, 0);
        image(Path, 0, 310);
        popMatrix();
        path1Num -= pathSpeed;
        path2Num -= pathSpeed;
        if (path1Num <= -400) {
            path1Num = 400;
        }
        if (path2Num <= -400) {
            path2Num = 400;
        }
        pathSpeed += 0.001;
        score += 0.12;
        Score();
        if (frameCount % 80 === 0 && frameCount > 95 && score <= 250) {
            new cactus();
        }
        else if (frameCount % 80 === 0 && frameCount > 95 && score > 250) {
            var randomNum = random(1);
            if (randomNum < 0.4) {
                new cactus();
            }
            else {
                new bird();
            }
        }
        for (var i = 0; i < cacti.length; i++) {
            cacti[i].draw();
        }
        for (var i = 0; i < birds.length; i++) {
            birds[i].draw();
        }
        if (dead) {
            deathImg = get();
        }
        Dino.anim(jumping, y, dead, duck);
    }
    pixelArt(-4, 0, 10, duck);
    if (floor(score) >= 99999) {
        score = 0;
    }
    if (doFilter) {
        filter(INVERT);
    }
    if (floor(score) % 600 === 0 && frameCount > 50) {
        doFilter = !doFilter;
        score++;
    }
    if (keys[81]) {
        background(0, 0);
        pushMatrix();
        translate(30, 20);
        scale(6);
        Dino.anim(true);
        popMatrix();
        fill(100);
        rect(102.5, 300, 35, 10);
        rect(174, 300, 35.5, 10);
    }
};
keyPressed = function() {
    keys[keyCode] = true;
    if (keys[32] && restart) {
        Program.restart();
    }
};
keyReleased = function() {
    keys[keyCode] = false;
};
mouseClicked = function() {
    if (restart) {
        Program.restart();
    }
};
