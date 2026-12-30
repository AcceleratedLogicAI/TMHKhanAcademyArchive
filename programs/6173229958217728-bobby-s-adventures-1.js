// The next one should come out in a coulpe of weeks.

/** Made with Electric Dolphin's platformer template
 * https://www.khanacademy.org/computer-programming/platformer-template/5484801669693440
*/


// Change these!
var acceleration = 0.20;
var deceleration = 0.38;
var maxSpeed = 5;
var jumpHeight = 8;
var gravity = 5;
var enemySpeed = 2;
var enemyGravity = 0.09;
var bounceHeight = 12;
var enemyBounceHeight = 5;
var f = createFont("Ariel Bold");
var fSize = 20;

{var level = 0;
var pX = 0;
var pY = 0;
var initialize = true;
var x = 0;
var y = 0;
var xVel = 0;
var yVel = 0;
var canJump = false;
var touchingBlock = false;
var doInit = true;} // Do not change these

noStroke();
textAlign(CENTER, CENTER);
textFont(f, fSize);

var enemies = [];

// List of characters, change these if you want
var playerL = "p";
var enemyL = "e";
var blockL = "b";
var fakeL = "f";
var lavaL = "l";
var spikeL = "^";
var jumpL = "j";
var portalL = "w";
var waterL = "o";


var levels = [
   ["bbbbbbbbbbbbbbbbbbbbbbbbb",
    "bw                      b ",
    "b                       b  ",
    "bbb                     b  ",
    "b                       b  ",
    "b                       b  ",
    "b     bb                b  ",
    "b                       b  ",
    "b                       b  ",
    "b           bb          b  ",
    "b                       b  ",
    "b                 bb    b  ",
    "b                       b  ",
    "b                       b  ",
    "b                      bb  ",
    "b                       b  ",
    "b               bb      b  ",
    "b                       b  ",
    "b          bb           b  ",
    "b                       b  ",
    "b      bb               b  ",
    "b                       b  ",
    "bp                      b  ",
    "bbbbbbbbbbbbbbbbbbbbbbbbb"], // level 1
    
   ["bbbbbbbbbbbbbbbbbbbbbbbbb",
    "bpb                     b",
    "b b                     b",
    "b b                     b",
    "b b        bbbbbbbbbbbbfb",
    "b b        b            b",
    "b b       bbfbbbbbbbbbbbb",
    "b b        b            b",
    "b bb       bbbbbfbbbbbbbb",
    "b b        b            b",
    "b b       bbbbbbbbbbbbfbb",
    "b b        b            b",
    "b bb       bbfbfbbffbbbbb",
    "b b        bb bfbbbfbbbbb",
    "b b       bbbbbbbbbfbbbbb",
    "b b        b            b",
    "b bb       bfbbbbbbbbbbbb",
    "b b        b            b",
    "b b       bbbbbfbbbfbbbbb  ",
    "b b        bbbbfbbbfbbbbb  ",
    "b bb       bbbbfbbbfbbbbb  ",
    "b b        bbbbbbbbfbbbbb  ",
    "b b       bbbbbbbbbfbbbbb  ",
    "b          bwfffffffffffb  ",
    "bbbbbbbbbbbbbbbbbbbbbbbbb"], // level 2
    
    ["bbbbbbbbbbbbbbbbbbbbbbbbb",
    "b                       b ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b      bbbbbbbbbbb      b  ",
    "b      b    p    b      b  ",
    "b      b         b      b  ",
    "b      b         b      b  ",
    "b      b         b      b  ",
    "b      b         b      b  ",
    "b      b         b      b  ",
    "b      b         f      b  ",
    "b      bbbbbbbbbbb      b  ",
    "b                       b  ",
    "b                       b  ",
    "bfb                     b  ",
    "b b                     b  ",
    "bwb                     b  ",
    "bbbbbbbbbbbbbbbbbbbbbbbbb"], //level 3
    
    ["bbbbbbbbbbbbbbbbbbbbbbbbb",
    "b                       b ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "bp                     wb  ",
    "bbbbbbbbbbbbbbbbbbbbbbbbb"], //level 4
    
   ["bbbbbbbbbbbbbbbbbbbbbbbbb",
    "b                       b ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "bw                     pb  ",
    "bbbbbbbbbbbbbbbbbbbbbbbbb"], //level 5
  
   ["bbbbbbbbbbbbbbbbbbbbbbbbb",
    "b                       b ",
    "b                       b  ",
    "bffbbbbbbbbbbbbbbbbb    b  ",
    "b             b         b  ",
    "b             b        bb  ",
    "b             b         b  ",
    "bbbbbbbbbbbbbfb   bb    b  ",
    "b             b         b  ",
    "b             b        bb  ",
    "b             b         b  ",
    "b             b   bb    b  ",
    "b             b         b  ",
    "b  ^   ^   ^  b        bb  ",
    "bffbbbbbbbbbbbb         b  ",
    "b             b   bb    b  ",
    "b             b         b  ",
    "bw            b        bb  ",
    "bbbbbbbbbbbbbbb         b  ",
    "b                 bb    b  ",
    "b                       b  ",
    "b                      bb  ",
    "bp l   ll   ll        llb  ",
    "bbbbbbbbbbbbbbbbbbbbbbbbb"], //level 6
    
  ["bbbbbbbbbbbbbbbbbbbbbbbbb",
    "b                       b ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "bp                      f             w ",
    "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"], //level 7
    
   ["bbbbbbbbbbbbbbbbbbbbbbbbb",
    "b                       b ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "bp    e  e  e  e       wb  ",
    "bbbbbbbbbbbbbbbbbbbbbbbbb"], //level 8
    
    ["bbbbbbbbbbbbbbbbbbbbbbbbb",
    "b                       b ",
    "b                       b  ",
    "b                       b  ",
    "b bbbbb bb  bb  bbbb    b  ",
    "b   b   bb  bb  b       b  ",
    "b   b   bbbbbb  bbb     b  ",
    "b   b   bb  bb  b       b  ",
    "b   b   bb  bb  bbbb    b  ",
    "b                       b  ",
    "b                       b  ",
    "b bbbb  bb   bb  bbbb   b  ",
    "b be    bb  bbb  b   b  b  ",
    "b bbb   bbbb bb  b   b  b  ",
    "b be    bb   bb  b   b  b  ",
    "b bbbb  bb   bb  bbbb   b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b                       b  ",
    "b    e     e   e        b  ",
    "bbbbbbbbbbbbbbbbbbbbbbbbb"], //level 9
  
];

var levelText = [["\"WHAT THE WHAT!!! WHERE AM I!!!\n AND WHY IS IT SO PLAIN!!!\"", 248, 52],["\"!!!!! Wait? Is this a maze\"", 259, 41], ["\" I'm Stuck! In this box! Help me!\"", 253, 47],["\"Oh...\nSo I guess I will just go over to this portal now.\"", 250, 53], ["Besides the second level\n this has been pretty easy.", 248, 85],["\"Why did I say that... :(\"", 250, 40], ["\"What is this? There is no portal? So I'm done?\"", 250, 210], ["\"The classic out of the world portal tricky.\nAre these guys human?\nMaybe we can be friends! AGGH", 255, 126], ["\"Hey! I'm finished! Thanks for playing!\"", 252, 49]];

// The order of this is the same order as the text() command: Text, x, y

var player = function() {
    fill(194, 126, 52);
    rect(pX, pY, 20, 20);
    fill(16, 0, 191);
    rect(pX, pY + 10, 20, 10);
    fill(255, 255, 255);
    ellipse(pX + 5, pY + 5, 5, 5);
    ellipse(pX + 14, pY + 5, 5, 5);
    fill(0, 0, 0);
    ellipse(pX + 5, pY + 5, 3, 3);
    ellipse(pX + 14, pY + 5, 3, 3);
};

var enemy = function(x, y) {
    this.x = x;
    this.y = y;
    this.dir = round(random(0, 1));
    this.yVel = 0;
};

enemy.prototype.draw = function() {
    fill(255, 0, 0);
    rect(this.x, this.y, 20, 20);
    if (this.dir === 0) {
        this.x -= enemySpeed;
    } else {
        this.x += enemySpeed;
    }
    this.y += this.yVel;
    this.yVel += enemyGravity;
};

var keys = [];

keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};

draw = function() {
    background(255, 255, 255);
    yVel += 0.5;
    canJump = false;
    if (initialize) {
        enemies = [];
    }
for (var i = 0; i < levels[level].length; i ++) {
    for (var j = 0; j < levels[level][i].length; j ++) {
        switch(levels[level][i][j]) {
            case playerL:
                if (initialize) {
                    pX = j * 20;
                    pY = i * 20;
                }
            break;
            
            case enemyL:
                if (initialize) {
                    enemies.push(new enemy(j * 20, i * 20));
                }
            break;
            
            case blockL:
                fill(0, 0, 0);
                rect(j * 20, i * 20, 20, 20);
                x = j * 20;
                y = i * 20;
                if (pX + 20 > x && pX < x + 20 && pY + 20 > y && pY < y + 20) {
                    if (pX + 20 > x + round(xVel) + 1 && pX < x + round(xVel) + 20 - (round(abs(xVel)) + 1) && pY + 20 > y && pY < y + 10) {
                        yVel = 0;
                        pY = y - 20;
                        canJump = true;
                    }
                    if (pX + 20 > (x + round(xVel) + 1) && pX < (x + round(xVel)) + 20 - (round(abs(xVel)) + 1) && pY + 20 > y + 20/2 && pY < (y + 20/2) + 20/2) {
                        yVel = 0.1;
                        pY = y + 20;
                    }
                    if (pX + 20 > x && pX < x + 10 && pY + 20 > y + round(yVel) + 1 && pY < y + round(yVel) + 1 + 20 - (round(abs(yVel)) + 1)) {
                        pX = x - 20;
                        xVel = 0;
                    }
                    if (pX + 20 > x + 10 && pX < x + 10 + 10 && pY + 20 > y + round(yVel) + 1 && pY < y + round(yVel) + 1 + 20 - (round(abs(yVel)) + 1)) {
                        pX = x + 20;
                        xVel = 0;
                    }
                }
                for (var l = 0; l < enemies.length; l ++) {
                    if (enemies[l].x > x - 19 && enemies[l].x < x + 19 && enemies[l].y > y - 21 && enemies[l].y < y - 5) {
                    enemies[l].yVel = 0;
                    if (enemies[l].y > y - 20) {
                        enemies[l].y = y - 20;
                        enemies[l].yVel = 0;
                    }
                }
                    if (enemies[l].x > x - 19 && enemies[l].x < x + 19 && enemies[l].y < y + 20 && enemies[l].y > y + 5) {
                    enemies[l].yVel = -enemies[l].yVel/4;
                    enemies[l].y += 2;
                }
                    if (enemies[l].x > x - 20 && enemies[l].x < x - 9 && enemies[l].y > y - 17 && enemies[l].y < y + 17) {
                    enemies[l].dir = 0;
                }
                    if (enemies[l].x < x + 20 && enemies[l].x > x + 9 && enemies[l].y > y - 17 && enemies[l].y < y + 17) {
                    enemies[l].dir = 1;
                }
                }
            break;
            
            case fakeL:
                fill(41, 41, 41);
                rect(j * 20, i * 20, 20, 20);
            break;
            
            case lavaL:
                fill(255, 132, 0);
                rect(j * 20, i * 20, 20, 20);
                x = j * 20;
                y = i * 20;
                if (pX > x - 20 && pX < x + 20 && pY > y - 20 && pY < y + 20) {
                    initialize = true;
                    doInit = false;
                }
                for (var l = 0; l < enemies.length; l ++) {
                    if (enemies[l].x > x - 19 && enemies[l].x < x + 19 && enemies[l].y > y - 21 && enemies[l].y < y - 5) {
                    enemies[l].yVel = 0;
                    if (enemies[l].y > y - 20) {
                        enemies[l].y = y - 20;
                        enemies[l].yVel = 0;
                    }
                }
                    if (enemies[l].x > x - 19 && enemies[l].x < x + 19 && enemies[l].y < y + 20 && enemies[l].y > y + 5) {
                    enemies[l].yVel = -enemies[l].yVel/4;
                    enemies[l].y += 2;
                }
                    if (enemies[l].x > x - 20 && enemies[l].x < x - 9 && enemies[l].y > y - 17 && enemies[l].y < y + 17) {
                    enemies[l].dir = 0;
                }
                    if (enemies[l].x < x + 20 && enemies[l].x > x + 9 && enemies[l].y > y - 17 && enemies[l].y < y + 17) {
                    enemies[l].dir = 1;
                }
                }
            break;
            
            case spikeL:
                fill(255, 0, 0);
                triangle(j * 20 + 10, i * 20, j * 20, i * 20 + 20, j * 20 + 20, i * 20 + 20);
                x = j * 20;
                y = i * 20;
                if (pX > x - 20 && pX < x + 20 && pY > y - 20 && pY < y + 20) {
                    initialize = true;
                    doInit = false;
                }
                for (var l = 0; l < enemies.length; l ++) {
                    if (enemies[l].x > x - 19 && enemies[l].x < x + 19 && enemies[l].y > y - 21 && enemies[l].y < y - 5) {
                    enemies[l].yVel = 0;
                    if (enemies[l].y > y - 20) {
                        enemies[l].y = y - 20;
                        enemies[l].yVel = 0;
                    }
                }
                    if (enemies[l].x > x - 19 && enemies[l].x < x + 19 && enemies[l].y < y + 20 && enemies[l].y > y + 5) {
                    enemies[l].yVel = -enemies[l].yVel/4;
                    enemies[l].y += 2;
                }
                    if (enemies[l].x > x - 20 && enemies[l].x < x - 9 && enemies[l].y > y - 17 && enemies[l].y < y + 17) {
                    enemies[l].dir = 0;
                }
                    if (enemies[l].x < x + 20 && enemies[l].x > x + 9 && enemies[l].y > y - 17 && enemies[l].y < y + 17) {
                    enemies[l].dir = 1;
                }
                }
            break;
            
            case waterL:
                fill(0, 136, 255, 155);
                rect(j * 20, i * 20, 20, 20);
                x = j * 20;
                y = i * 20;
                if (pX > x - 20 && pX < x + 20 && pY > y - 20 && pY < y + 20) {
                    canJump = true;
                    yVel = 0.5;
                }
                for (var l = 0; l < enemies.length; l ++) {
                    if (enemies[l].x > x - 20 && enemies[l].x < x + 20 && enemies[l].y > y - 20 && enemies[l].y < y + 20) {
                    enemies[l].yVel = 0.5;
                    }
                }
            break;
            
            case jumpL:
                fill(209, 0, 209);
                rect(j * 20, i * 20, 20, 20);
                x = j * 20;
                y = i * 20;
                if (pX > x - 20 && pX < x + 20 && pY > y - 20 && pY < y + 20) {
                    yVel = -bounceHeight;
                    pY -= 1;
                }
                for (var l = 0; l < enemies.length; l ++) {
                    if (enemies[l].x > x - 20 && enemies[l].x < x + 20 && enemies[l].y > y - 20 && enemies[l].y < y + 20) {
                    enemies[l].yVel = -enemyBounceHeight;
                    enemies[l].y -= 1;
                }
                }
            break;
            
            case portalL:
                fill(random(255), random(255), random(255));
                rect(j * 20, i * 20, 20, 20);
                x = j * 20;
                y = i * 20;
                if (pX > x - 20 && pX < x + 20 && pY > y - 20 && pY < y + 20) {
                    level ++;
                    initialize = true;
                    doInit = false;
                }
                for (var l = 0; l < enemies.length; l ++) {
                    if (enemies[l].x > x - 19 && enemies[l].x < x + 19 && enemies[l].y > y - 21 && enemies[l].y < y - 5) {
                    enemies[l].yVel = 0;
                    if (enemies[l].y > y - 20) {
                        enemies[l].y = y - 20;
                        enemies[l].yVel = 0;
                    }
                }
                    if (enemies[l].x > x - 19 && enemies[l].x < x + 19 && enemies[l].y < y + 20 && enemies[l].y > y + 5) {
                    enemies[l].yVel = -enemies[l].yVel/4;
                    enemies[l].y += 2;
                }
                    if (enemies[l].x > x - 20 && enemies[l].x < x - 9 && enemies[l].y > y - 17 && enemies[l].y < y + 17) {
                    enemies[l].dir = 0;
                }
                    if (enemies[l].x < x + 20 && enemies[l].x > x + 9 && enemies[l].y > y - 17 && enemies[l].y < y + 17) {
                    enemies[l].dir = 1;
                }
                }
            break;
        }
        
    }
}
if (initialize) {
    xVel = 0;
    yVel = 0;
}
if (doInit) {
initialize = false;
}
doInit = true;
player();
pY += yVel;
pX += xVel;
if (keys[RIGHT]) {
    if (xVel < -3) {
        xVel = -3;
    }
    if (xVel < maxSpeed) {
    xVel += acceleration;
    } else {
        xVel = maxSpeed;
    }

} else if (xVel > deceleration) {
    xVel  -= deceleration;

} else if (keys[LEFT]) {
    if (xVel > 3) {
        xVel = 3;
    }
    if (xVel > -maxSpeed) {
    xVel -= acceleration;
    } else {
        xVel = -maxSpeed;
    }
    if (touchingBlock) {
        pX -= 0.1;
}

} else if (xVel < -deceleration) {
    xVel += deceleration;

} else {
    xVel = 0;
}

if (keys[UP] && canJump) {
    yVel = -jumpHeight;
    canJump = false;
    pY -= gravity;
}

for (var i = 0; i < enemies.length; i ++) {
    enemies[i].draw();
    if (pX > enemies[i].x - 20 && pX < enemies[i].x + 20 && pY > enemies[i].y - 20 && pY < enemies[i].y + 20) {
        initialize = true;
    }
    if (enemies[i].x < 1) {
        enemies[i].dir = 1;
    }
    if (enemies[i].x > width - 21) {
        enemies[i].dir = 0;
    }
}
if (pY > height) {
    initialize = true;
}
if (levelText[level]) {
    fill(0, 0, 0);
    text(levelText[level][0], levelText[level][1], levelText[level][2]);
}
};