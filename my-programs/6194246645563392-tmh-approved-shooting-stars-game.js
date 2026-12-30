// Move using arrow keys and shoot with space, or use mouse. This is a hi-qualiy game trust, the only thing hih quality are those smoooth animations
// vars
var gameState = 0;
var score = 0;
var lives = 3;
var shake = 0;
var keys = [];

// text
var titleTxt = "TMH-Approved Shooting Stars";
var overTxt = "Umm... You Blasted Off Again";
var txtLen = 0;

// player
var playerX = 200;

// arrays
var starX = [];
var starY = [];
var starSpeedX = [];
var starSpeedY = [];
var starRot = [];

var bulletX = [];
var bulletY = [];

var bgX = [];
var bgY = [];

var pX = [];
var pY = [];
var pVx = [];
var pVy = [];
var pLife = [];
var pColR = [];
var pColG = [];
var pColB = [];

// init
for (var i = 0; i < 40; i++) {
    bgX.push(random(0, 400));
    bgY.push(random(0, 300));
}

// helper
var isInside = function(mx, my, x, y, w, h) {
    if (mx > x && mx < x + w && my > y && my < y + h) {
        return true;
    }
    return false;
};

// burst
var addBurst = function(x, y, r, g, b, count) {
    for (var i = 0; i < count; i++) {
        pX.push(x);
        pY.push(y);
        pVx.push(random(-3, 3));
        pVy.push(random(-3, 3));
        pLife.push(255);
        pColR.push(r);
        pColG.push(g);
        pColB.push(b);
    }
};

// shoot
var shootBullet = function() {
    bulletX.push(playerX);
    bulletY.push(330);
    addBurst(playerX, 330, 0, 255, 255, 4);
};

// star
var drawStar = function(x, y, radius, angle) {
    pushMatrix();
    translate(x, y);
    rotate(angle);
    
    fill(255, 230, 80);
    noStroke();
    ellipse(0, 0, radius * 1.3, radius * 1.3);
    
    fill(255, 170, 30);
    triangle(-radius, 0, radius, 0, 0, -radius * 1.9);
    triangle(-radius, 0, radius, 0, 0, radius * 1.9);
    triangle(0, -radius, 0, radius, -radius * 1.9, 0);
    triangle(0, -radius, 0, radius, radius * 1.9, 0);
    
    fill(255, 255, 220);
    ellipse(0, 0, radius * 0.7, radius * 0.7);
    popMatrix();
};

// backdrop
var drawBackdrop = function() {
    background(15, 18, 38);
    
    // sky
    for (var s = 0; s < 8; s++) {
        fill(25 + s * 5, 18 + s * 2, 50 + s * 6, 50);
        rect(0, s * 30, 400, 30);
    }


    // stars
    fill(255, 255, 255);
    noStroke();
    for (var i = 0; i < bgX.length; i++) {
        ellipse(bgX[i], bgY[i], 2, 2);
    }

    // skyline
    fill(22, 25, 45);
    rect(0, 320, 400, 80);
    rect(20, 270, 50, 130);
    rect(80, 250, 40, 150);
    rect(180, 280, 65, 120);
    rect(280, 240, 55, 160);
    rect(350, 290, 45, 110);

    // windows
    fill(255, 220, 100, 180);
    for (var wx = 25; wx < 380; wx = wx + 25) {
        for (var wy = 260; wy < 350; wy = wy + 20) {
            if ((wx + wy) % 3 === 0) {
                rect(wx, wy, 5, 8);
            }
        }
    }
};

// spawn
var spawnStar = function() {
    starX.push(random(30, 370));
    starY.push(-10);
    starSpeedX.push(random(-1.5, 1.5));
    starSpeedY.push(random(2, 4));
    starRot.push(random(0, 360));
};

// reset
var resetGame = function() {
    score = 0;
    lives = 3;
    playerX = 200;
    shake = 0;
    txtLen = 0;
    starX = [];
    starY = [];
    starSpeedX = [];
    starSpeedY = [];
    starRot = [];
    bulletX = [];
    bulletY = [];
    pX = [];
    pY = [];
    pVx = [];
    pVy = [];
    pLife = [];
    pColR = [];
    pColG = [];
    pColB = [];
};

// title
var drawTitleScreen = function() {
    drawBackdrop();

    if (frameCount % 2 === 0 && txtLen < titleTxt.length) {
        txtLen = txtLen + 1;
    }

    fill(255, 215, 0);
    textSize(20);
    textAlign(CENTER, CENTER);
    text(titleTxt.substring(0, txtLen), 200, 110);

    if (txtLen >= titleTxt.length) {
        textSize(13);
        fill(200, 210, 240);
        
    }

    // button
    fill(70, 130, 230);
    stroke(255, 255, 255);
    strokeWeight(2);
    rect(130, 255, 140, 45, 8);

    fill(255, 255, 255);
    textSize(18);
    text("START GAME", 200, 277);
};

// over
var drawGameOverScreen = function() {
    drawBackdrop();

    if (frameCount % 2 === 0 && txtLen < overTxt.length) {
        txtLen = txtLen + 1;
    }

    fill(255, 90, 90);
    textSize(21);
    textAlign(CENTER, CENTER);
    text(overTxt.substring(0, txtLen), 200, 100);

    fill(255, 255, 255);
    textSize(20);
    text("Final Score: " + score, 200, 167.5);

    // button
    fill(70, 130, 230);
    stroke(255, 255, 255);
    strokeWeight(2);
    rect(130, 235, 140, 45, 8);

    fill(255, 255, 255);
    textSize(18);
    text("Return?", 200, 257);
};

// main
draw = function() {
    pushMatrix();

    if (shake > 0) {
        translate(random(-shake, shake), random(-shake, shake));
        shake = shake - 1;
    }

    if (gameState === 0) {
        drawTitleScreen();
    }

    if (gameState === 1) {
        drawBackdrop();

        // controls
        if (keys[LEFT] || keys[65]) {
            playerX = playerX - 5;
        }
        if (keys[RIGHT] || keys[68]) {
            playerX = playerX + 5;
        }
        if (pmouseX !== mouseX) {
            playerX = mouseX;
        }
        playerX = constrain(playerX, 30, 370);

        // player
        noStroke();
        fill(0, 200, 255, 70);
        ellipse(playerX, 360, 45, 20);

        stroke(100, 110, 130);
        strokeWeight(1);
        fill(140, 150, 170);
        rect(playerX - 6, 330, 12, 22, 2);

        fill(100, 200, 255);
        rect(playerX - 20, 348, 40, 20, 5);

        fill(255, 255, 255);
        ellipse(playerX, 348, 8, 8);

        // spawner
        if (frameCount % 35 === 0) {
            spawnStar();
        }

        // bullets
        for (var i = bulletY.length - 1; i >= 0; i--) {
            bulletY[i] = bulletY[i] - 8;

            stroke(0, 255, 255, 120);
            strokeWeight(8);
            line(bulletX[i], bulletY[i], bulletX[i], bulletY[i] + 12);

            stroke(255, 255, 255);
            strokeWeight(3);
            line(bulletX[i], bulletY[i], bulletX[i], bulletY[i] + 10);

            if (bulletY[i] < -10) {
                bulletX.splice(i, 1);
                bulletY.splice(i, 1);
            }
        }

        // stars
        for (var k = starY.length - 1; k >= 0; k--) {
            starX[k] = starX[k] + starSpeedX[k];
            starY[k] = starY[k] + starSpeedY[k];
            starRot[k] = starRot[k] + 0.05;

            // tail
            stroke(255, 200, 50, 150);
            strokeWeight(2);
            line(starX[k], starY[k], starX[k] - starSpeedX[k] * 4, starY[k] - starSpeedY[k] * 4);

            drawStar(starX[k], starY[k], 8, starRot[k]);

            // hit
            for (var j = bulletY.length - 1; j >= 0; j--) {
                if (dist(bulletX[j], bulletY[j], starX[k], starY[k]) < 16) {
                    score = score + 10;
                    addBurst(starX[k], starY[k], 255, 210, 50, 15);
                    shake = 3;

                    starX.splice(k, 1);
                    starY.splice(k, 1);
                    starSpeedX.splice(k, 1);
                    starSpeedY.splice(k, 1);
                    starRot.splice(k, 1);
                    bulletX.splice(j, 1);
                    bulletY.splice(j, 1);
                    break;
                }
            }

            // miss
            if (k < starY.length && starY[k] > 370) {
                lives = lives - 1;
                addBurst(starX[k], starY[k], 255, 80, 80, 20);
                shake = 8;

                starX.splice(k, 1);
                starY.splice(k, 1);
                starSpeedX.splice(k, 1);
                starSpeedY.splice(k, 1);
                starRot.splice(k, 1);

                if (lives <= 0) {
                    gameState = 2;
                    txtLen = 0;
                }
            }
        }

        // particles
        for (var p = pLife.length - 1; p >= 0; p--) {
            pX[p] = pX[p] + pVx[p];
            pY[p] = pY[p] + pVy[p];
            pLife[p] = pLife[p] - 12;

            if (pLife[p] <= 0) {
                pX.splice(p, 1);
                pY.splice(p, 1);
                pVx.splice(p, 1);
                pVy.splice(p, 1);
                pLife.splice(p, 1);
                pColR.splice(p, 1);
                pColG.splice(p, 1);
                pColB.splice(p, 1);
            } else {
                noStroke();
                fill(pColR[p], pColG[p], pColB[p], pLife[p]);
                ellipse(pX[p], pY[p], 4, 4);
            }
        }

        // hud
        fill(255, 255, 255);
        textSize(16);
        textAlign(LEFT, TOP);
        text("Score: " + score, 15, 15);
        textAlign(RIGHT, TOP);
        text("Lives: " + lives, 385, 15);
    }

    if (gameState === 2) {
        drawGameOverScreen();
    }

    popMatrix();
};

// mouse
mouseClicked = function() {
    if (gameState === 0) {
        if (isInside(mouseX, mouseY, 130, 255, 140, 45)) {
            resetGame();
            gameState = 1;
        }
    } else if (gameState === 2) {
        if (isInside(mouseX, mouseY, 130, 235, 140, 45)) {
            resetGame();
            gameState = 1;
        }
    } else if (gameState === 1) {
        shootBullet();
    }
};

// keys
keyPressed = function() {
    keys[keyCode] = true;
    if (gameState === 1 && keyCode === 32) {
        shootBullet();
    }
};

keyReleased = function() {
    keys[keyCode] = false;
};