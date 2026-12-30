/*****************************************************************\
  
THE GAME WAS MADE BY LITTLEMONKEY612 :     
https://www.khanacademy.org/computer-programming/i/5591728548855808

Go to line 117 to paste your variables and pre-functions

Then go to line 185 to paste everything INSIDE of your draw loop
  
\*****************************************************************/
function pixelize(m, p, x, y, w, h) {
    pushMatrix();
    w = w || h; h = h || w;
    for (var j = 0; j < m.length; j++) {
    for (var i = 0, c; i < m[j].length; i++) {c = p[m[j][i]];
    if (c) { fill(c); noStroke(); rect(x + i*w, y + j*h, w, h); }
}}popMatrix();}

var logoColors={
    "a": color(255,255,255),
    "b": color(0,0,0),
    "c": color(255,255,0),
    "d": color(128,255,0),
    "e": color(255,191,0),
    "f": color(0,255,0),
    "g": color(255,165,0),
    "h": color(219,126,59),
    "i": color(0,128,128),
    "j": color(227,66,52),
    "k": color(253,223,199),
    "l": color(149,72,41),
    "m": color(238,183,138),
    "n": color(222,126,155),
    "o": color(0,0,255),
    "p": color(127,0,255),
    "q": color(255,0,0),
    "r": color(128,0,128)
};

var logoBitmap=[
    "                    aaaaaaaaaa",
    "                 aaabbbbbbbbbbaaa",
    "              aaabbbccccccccccbbbaaa",
    "            aabbbddcccccccccccceebbbaa",
    "           abbddddcccccccccccccceeeebba",
    "          abbddddddccccccccccccceeeeebba",
    "        aabddddddddcccccccccccceeeeeeeebaa",
    "       abbddddddddddccccccccccceeeeeeeeebba",
    "      abbddddddddddddcccccccccceeeeeeeeeebba",
    "      abfddddddddddddccccccccceeeeeeeeeeeeba",
    "     abffffffdddddddddccccccccceeeeeeeeegggba",
    "    abffffffffddddddddccccccccceeeeeeeegggggba",
    "   abbfffffffffdddddddccbccccceeeeeeeeegggggbba",
    "   abfffffffffffdddddbcbhbbbcceeeeeeeeeggggggba",
    "  abffffffffffffddddbhbhhbhbceeeeeeeeeggggggggba",
    "  abfffffffffffffddddbhhhhhbbbbeeeeeegggggggggba",
    "  abfffiffffffffffdbbhhhhhhhhhhbeeeeegggggggggba",
    " abfffiiffffffffffbhhhhhhhhhhhhhbeeeeggggggggggba",
    " abiiiiiiifffffffbhhhhhhhhhhhhhhhbeegggggggggggba",
    " abiiiiiiifffffibhhhhhhhhhhhhhhhhhbgggggggggggjba",
    "abiiiiiiiibbbbibhhhhhhhhhhhhhhhhhhhbggggggggggjjba",
    "abiiiiiiibhhhhbbhhhhbbbbhhbbbbbhhhhbjbbbjgggggjjba",
    "abiiiiiiibhhkkkbhhhbkkkkbbkkkkkbhhhbbhhhbjjggjjjba",
    "abiiiiiiibhkhllbhhbkkkkkkkkkkkkkbhhbkkkhbjjjjjjjba",
    "abiiiiiiibhkhhlbhhbkkkkkkkkkkkkkbhhbhlkhbjjjjjjjba",
    "abiiiiiiibhhkkkbhhbkkkkkkkkkkkkkbhhblkkhbjjjjjjjba",
    "abiiiiiiiibhhhbblhbkkkbkkkkkbkkkbhhbbhhbjjjjjjjjba",
    "abiiiiiiiiibbbiblhbmnnkkkbkkknnbhhlbjbbjjjjjjjjjba",
    "abiiiiiiiiiiiiopblhbnnkbkkkkknnbllbjjjjjjjjjjjjjba",
    "abiiiioooooooobbbblbmmblbmmmmkmbbbqqqjjjjjjjjjjjba",
    " abiiiooooooobhhllbbbbbcbbbbbbbbqqqqqqjjjjjjjjjba",
    " abiioooooooobhhblbpblbccbblllbqqqqqqqqjjjjjqjjba",
    " aboooooooooobhbpbhbhhhbccbbhhhbqqqqqqqqjjqqqqqba",
    "  abooooooooopbbpbhpbbbhbccebhbnqqqqqqqqqqqqqqba",
    "  aboooooooooopppbhbhhhhhbbbbbbbnqqqqqqqqqqqqqba",
    "  abooooooooooopppbhhhhhhhhhhhhbnqqqqqqqqqqqqqba",
    "   aboooooopppppppblllbbbbbllllbnnnnqqqqqqqqqba",
    "   abboooopppppppprbbbrrrrrbbbbnnnnnqqqqqqqqbba",
    "    aboooopppppppprrrrrrrrrrrrnnnnnnqqqqqqqqba",
    "     aboooppppppppprrrrrrrrrrnnnnnnnqqnqqqqba",
    "      aboopppppppppprrrrrrrrrnnnnnnnnnnnqqba",
    "      abbopppppppppprrrrrrrrrnnnnnnnnnnnnbba",
    "       abbpppppppppprrrrrrrrrnnnnnnnnnnnbba",
    "        aabpppppppprrrrrrrrrnnnnnnnnnnnbaa",
    "          abbpppppprrrrrrrrrnnnnnnnnnbba",
    "           abbppppprrrrrrrrrnnnnnnnnbba",
    "            aabbbpprrrrrrrrrrrnnnbbbaa",
    "              aaabbbrrrrrrrrrrbbbaaa",
    "                 aaabbbbbbbbbbaaa",
    "                    aaaaaaaaaa"
];

var _i = 1 ;
var _v = 1 ;
var _o = 0 ;
var _y = 0 ;
var _t = 0 ;
var _s = 10;
var _m = 1 ;

background(0,0,0,0);

pixelize(logoBitmap,logoColors,0,0,8);

var Pic = get(0,0,400,400);

fill(12, 71, 0);

textFont(createFont("comic sans ms"),40);

text("Little Monkey 612", 30, 380);

textSize(41);fill(0, 255, 0);

text("Little Monkey 612", 25, 376);

textSize(60);

var Logo = get(0,0,400,400);

/** PASTE BEFORE DRAW FUNCTION VARIABLES IN HERE  🡆 {
**/
var enemyDirection = 1;
var lives = 3;
var score = 0;
var screenWidth = 400;
var screenHeight = 400;
var gameState = "menu";
var lastShotTime = 600;
var canShoot = true;
var scores = [];
var bulletXs = [];
var bulletYs = [];
var enemyXs = [];
var enemyYs = [];
var enemyBulletXs = [];
var enemyBulletYs = [];
for (var i = 0; i < 5; i++) {
    enemyXs.push(i * 60 + 20); // Spaces them out
    enemyYs.push(-40);         // All start just above the screen
}
var shipx = 180;
keyPressed = function() {
    if (keyCode === LEFT) { shipx -= 15; } if (keyCode === RIGHT) { shipx += 15; }

    // If the key pressed is the space bar AND canShoot is true
        // Add a bullet to bulletXs and bulletYs
        // Set canShoot to false
    if (keyCode === 32 && canShoot ) {
        lastShotTime = millis();
        canShoot = false;
        bulletXs.push(shipx + 20);
        bulletYs.push(343);
    }
};
var starXs = [];
var starYs = [];
for (var i = 0; i < 50; i++) {
    starXs.push(random(0, screenWidth));
    starYs.push(random(0, screenHeight));
}
/**
} 🡄 HERE**/

draw = function() {//Intro Animation

    background(0,222,150);

if(_t<150){
    image(Logo,200-_i/2,200-_i/2,_i,_i);
}
_v += 1; _i += _v; _t ++;

if (_i > 400&&_t<500) {
    _i = 400;_v *= -0.5;
}

if (_i < 400 && _v > 0&&_t<500){
    _v += 0.1;
    
}

if (_t>350&&_t<500){
    _y-=10;
    
}

if(_t>150){
/************** \
🡇Paste Game here🡇
\***************/

if (gameState === "menu")             {
fill(0,0,0);
rect(0,0,400,400);
textSize(78);
fill(255, 255 * abs(sin(frameCount * 0.3)), 255 * abs(sin(frameCount * 5.1))); // Flashy red/white
text("Galaga", 78, 120);

textSize(32);
fill(255);
text("Play", 170, 200);
text("How", 170, 263);
text("Leaderboard", 119, 332);
}

else if (gameState === "how")         {
    background(0, 0, 0);
    fill(255);
    textSize(32);
    text("How to Play", 110, 80);
    textSize(18);
    text("Use arrow keys to move.", 80, 140);
    text("Press space to shoot.", 100, 170);
    text("Don't let enemies reach the bottom!", 40, 200);
    text("Don't get shot three times!", 82,226);
    text("Click 'Menu' to go back.", 100, 260);
    // Draw a Menu button
    fill(255);
    textSize(24);
    text("Menu", 159, 330);
    return;
}

else if (gameState === "leaderboard") {
    background(0, 0, 0);
    fill(255);
    textSize(32);
    text("Leaderboard", 110, 80);

    // Show your score (for now)
    textSize(20);
    text("LittleMonkey612: " + 150, 113, 162);
    text("CheatCode Studios(); " + 93, 98, 261);
    text("Isabel: " + 114,165,197);
    text("Ellie: " + 243, 171, 128);
    text("DragonCode8: " + 96, 137, 227);

    // Draw a Menu button
    fill(255);
    textSize(24);
    text("Menu", 175, 330);
    return;
}

else if (gameState === "gameover")    {
    background(0);
    fill(255, 0, 0);
    textSize(50);
    text("Game Over", 80, 200);
    textSize(30);
    fill(255);
    text("Score: " + score, 150, 250);

    // Draw Menu button
    fill(50, 50, 255);
    fill(255);
    textSize(24);
    text("Menu", 175, 330);

    return;
}

else if (gameState === "game")        {
var hitEdge = false;
for (var i = 0; i < bulletXs.length; i++) {
    for (var j = 0; j < enemyXs.length; j++) {
if (
    bulletXs[i] > enemyXs[j] &&
    bulletXs[i] < enemyXs[j] + 32 &&
    bulletYs[i] > enemyYs[j] &&
    bulletYs[i] < enemyYs[j] + 11
) {
    enemyYs[j] = -40;
    enemyXs[j] = random(0, screenWidth - 32);
    score = score + 3;

         bulletXs.splice(i, 1);
            bulletYs.splice(i, 1);
            break; // Stop checking other enemies for this bullet
        }
    }
}
    background(0, 0, 0);
    fill(255);
    textSize(20);
    text("Score: " + score, 10, 30);
    for (var i = 0; i < starXs.length; i++) {
    fill(255, 255, 255);
    noStroke();
    ellipse(starXs[i], starYs[i], 2, 2);
}
for (var i = 0; i < enemyXs.length; i++) {
    if (enemyXs[i] <= 0 || enemyXs[i] >= screenWidth - 32) {
        enemyDirection = -enemyDirection;
        break; // Only reverse once per frame!
    }
}
for (var i = 0; i < enemyXs.length; i++) {
     
    // Body
    fill(255, 255, 255);
    rect(enemyXs[i], enemyYs[i], 32, 11);

// Engines
fill(0, 38, 255);
rect(enemyXs[i], enemyYs[i], 8, -5);
rect(enemyXs[i] + 24, enemyYs[i], 8, -5);

// Nose (triangle)
var centerX = enemyXs[i] + 16;
var baseY = enemyYs[i] + 11;
triangle(
    centerX, baseY + 17,
    enemyXs[i], baseY,
    enemyXs[i] + 32, baseY
);

// Cockpit
fill(0, 255, 136);
ellipse(enemyXs[i] + 16, enemyYs[i] + 7, 9, 8);
    // Move enemy down
enemyYs[i] = enemyYs[i] + 0.2;
enemyXs[i] = enemyXs[i] + enemyDirection * 0.5;
 if (random(1) < 0.005) {
     enemyBulletXs.push(enemyXs[i] + 16); // Center of enemy
     enemyBulletYs.push(enemyYs[i] + 11); // Bottom of enemy
 }
if (enemyBulletYs[i] > screenHeight) { enemyBulletXs.splice(i, 1); enemyBulletYs.splice(i, 1); i--;}




      // Game over checks go here!
   if (enemyYs[i] + 11 >= screenHeight) {
    gameState = "gameover";
}

 



         
    }
    fill(255, 0, 0);
    triangle(shipx + 20, 349, shipx, 365, shipx + 40, 366); // Nose
    fill(255, 255, 255);
    rect(shipx, 370 - 7, 40, 10); // Body
    fill(255, 165, 0);
    rect(shipx + 6,378,3,4,1);
    fill(255, 165, 0);
    rect(shipx + 30,378,3,4,1);
    fill(255, 165, 0);
    rect(shipx + -5,378,3,4,1);
    fill(255, 165, 0);
    rect(shipx + 41,378,3,4,1);
    fill(255, 0, 0);
    rect(shipx - 7, 368, 7, 5); // Left wing
    fill(255, 0, 0);
    rect(shipx + 40, 368, 7, 5); // Right wing
    triangle(shipx - 7, 368, shipx, 360, shipx, 368);
    triangle(shipx + 47, 368, shipx + 40, 360, shipx + 40, 368);
    fill(0, 0, 255);
    ellipse(shipx + 20,358,7,6);
    fill(79, 69, 79);
    rect(shipx + 28,373,6,5,1);
    fill(79, 69, 79);
    rect(shipx + 4,373,6,5,1);
    fill(79, 69, 79);
    rect(shipx + 40,373,6,5,1);
    fill(79, 69, 79);
    rect(shipx + -7,373,6,5,1); 
if (shipx < 0) {
       shipx = 0;
   }
if (shipx > screenWidth - 40) { // 40 is your ship's width
       shipx = screenWidth - 40;
   }
for (var i = 0; i < bulletXs.length; i++) {
    fill(255, 0, 0);
    rect(bulletXs[i], bulletYs[i], 5, 7);
    bulletYs[i] = bulletYs[i] - 5;
}
if (!canShoot && millis() - lastShotTime > 600) {
    canShoot = true;
} 
for (var i = 0; i < enemyBulletXs.length; i++) {
    fill(0, 255, 0); // Green bullets, maybe?
     rect(enemyBulletXs[i], enemyBulletYs[i], 5, 10);
     enemyBulletYs[i] += 4; // Move bullet down
     
     if (
    enemyBulletYs[i] > 363 && // top of ship body
    enemyBulletYs[i] < 373 && // bottom of ship body
    enemyBulletXs[i] > shipx &&
    enemyBulletXs[i] < shipx + 40
) {
    lives--;
enemyBulletXs.splice(i, 1);
enemyBulletYs.splice(i, 1);
i--; // Adjust index after removal

if (lives <= 0) {
    gameState = "gameover";
}
}
}
}

mousePressed = function()             {

    if (gameState === "menu") {
        if (mouseX > 170 && mouseX < 250 &&
            mouseY > 180 && mouseY < 220) {
            gameState = "game";
            // Reset game variables here:
            score = 0;
            lives = 3;
            bulletXs = [];
            bulletYs = [];
            enemyBulletXs = [];
            enemyBulletYs = [];
            enemyXs = [];
            enemyYs = [];
            for (var i = 0; i < 5; i++) {
                enemyXs.push(i * 60 + 20);
                enemyYs.push(-40);
            }
        }
        // Leaderboard button (adjust x/y if needed)
if (mouseX > 119 && mouseX < 299 &&
    mouseY > 300 && mouseY < 340) {
    gameState = "leaderboard";
}

    }
 if (gameState === "gameover") {
        if (mouseX > 150 && mouseX < 250 &&
            mouseY > 300 && mouseY < 340) {
            gameState = "menu";
            // Optional: Reset variables here if you want a fresh start
        }
    }
    if (gameState === "menu") {
    // Play button code...
    if (mouseX > 170 && mouseX < 250 &&
        mouseY > 240 && mouseY < 270) { // Adjust as needed for your button size
        gameState = "how";
    }
}
if (gameState === "how") {
    if (mouseX > 150 && mouseX < 250 &&
        mouseY > 300 && mouseY < 340) {
        gameState = "menu";
    }
}
if (gameState === "leaderboard") {
    if (mouseX > 150 && mouseX < 250 &&
        mouseY > 300 && mouseY < 340) {
        gameState = "menu";
    }
}
};

/************** \
⬆Paste Game here⬆
\***************/

/**You can move this image inside of the menu game state**/
        image(Pic,0,350-(_m-1)*48,50*_m,50*_m);
        /**if you want it only in the menu **/

mouseClicked = function() {
    if (mouseX>0&&mouseX<50*_m&&mouseY>350-(_m-1)*48&&mouseY<350+(50*_m)){
    println("https://www.khanacademy.org/computer-programming/sub-page/5770413992165376");
}
};
}

if (mouseX>0&&mouseX<50*_m&&mouseY>350-(_m-1)*48&&mouseY<350+(50*_m)&&_m<=2){
    _m+=0.1;
}

if(((mouseX>50*_m&&mouseX<400&&mouseY>350-(_m-1)*48&&mouseY<400)||(mouseX>0&&mouseX<400&&mouseY>0&&mouseY<350-(_m-1)*48))&&_m>1){
    _m-=0.1;
}

if (_t>100&&_t<500){
    _o+=_s;
    fill(55,55,55,_o);
    rect(0,0,400,_y+400);
}

if (_o>255&&_t<500){
    textFont(createFont("comic sans ms"),60);
    _s=1;
    fill(0, 184, 113,_o-300);
    text("PRESENTS...", 20, _y+220);
}
};