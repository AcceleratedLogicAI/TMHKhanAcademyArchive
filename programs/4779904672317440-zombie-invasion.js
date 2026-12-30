// Leaderboard
/**
    pЯø¢€$$iиg€ЯЯøR:1003



*/


// credits
/**                      Credits
I made all the graphics and the main idea but i cant take all the credit cause two amazing coders help when i was stuck

And theyre names are...

The multiverse hero (TMH)

and

1001programmer1001

They did the main functions and they cleaned the code
 
THANK YOU


*/

// =====================================================
// GLOBAL VARIABLES
// =====================================================

// Input
var keys = {};

// Player position and health
var x = 275;
var y = 400;
var H = 400;
var maxHealth = 400;

// Score and game state
var SC = 0;
var gameOver = false;

// Sword attack
var h = 0;
var attackTimer = 0;
var attackCooldown = 0;
var attackId = 0;

// Energy shield
var energy = 400;
var maxEnergy = 400;
var shieldLocked = false;
var forceField = false;

// Enemies
var enemies = [];
var maxEnemies = 20;

// =====================================================
// PLAYER FUNCTIONS
// =====================================================

var movePlayer = function() {
    if (gameOver) {
        return;
    }

    if (keys[UP] || keys[87]) {
        y -= 5;
    }
    if (keys[DOWN] || keys[83]) {
        y += 5;
    }
    if (keys[LEFT] || keys[65]) {
        x -= 5;
    }
    if (keys[RIGHT] || keys[68]) {
        x += 5;
    }
};

var updateAttack = function() {
    if (gameOver) {
        return;
    }

    if (attackCooldown > 0) {
        attackCooldown--;
    }

    if (attackTimer > 0) {
        attackTimer--;
        h = -25;
    } else {
        h = 0;
    }
};

var updateShield = function() {
    forceField = false;

    if (gameOver) {
        return;
    }

    if (keys[16] && !shieldLocked && energy > 0) {
        forceField = true;
        energy -= 1.5;

        if (energy <= 0) {
            energy = 0;
            shieldLocked = true;
            forceField = false;
        }
    } else {
        energy += 0.5;
        energy = min(energy, maxEnergy);
    }

    if (shieldLocked && energy >= maxEnergy) {
        shieldLocked = false;
    }
};

// =====================================================
// PLAYER DRAWING
// =====================================================

var drawSword = function() {
    pushMatrix();
    translate(x, y - 10 + h);
    scale(0.2, 0.2);

    stroke(255, 0, 0);
    fill(158, 146, 146);
    triangle(283, 442, 293, 92, 308, 442);

    stroke(255, 0, 0);
    fill(217, 204, 204);
    triangle(295, 442, 293, 92, 308, 442);

    stroke(0, 0, 0);
    fill(179, 68, 13);
    rect(230, 442, 127, 11);
    triangle(231, 443, 242, 443, 237, 354);
    triangle(347, 443, 357, 443, 350, 354);
    triangle(283, 442, 309, 445, 295, 405);

    stroke(255, 0, 0);
    fill(0, 0, 0);
    triangle(280, 442, 280, 454, 309, 454);
    triangle(312, 442, 310, 454, 280, 453);

    noStroke();
    fill(0, 0, 0, 50);
    triangle(348, 442, 356, 442, 347, 425);
    triangle(242, 442, 232, 442, 233, 426);

    fill(179, 68, 13);
    stroke(0, 0, 0);
    triangle(279, 454, 312, 454, 296, 555);
    ellipse(296, 559, 28, 28);

    stroke(255, 0, 0);
    fill(0, 0, 0);
    triangle(312, 454, 310, 465, 278, 454);
    triangle(279, 454, 282, 466, 309, 465);
    triangle(312, 454, 310, 465, 281, 468);

    noStroke();
    fill(0, 0, 0, 50);
    triangle(300, 534, 296, 544, 280, 457);
    arc(296, 559, 28, 28, 68, 251);
    triangle(310, 455, 313, 447, 360, 453);
    triangle(230, 455, 231, 447, 292, 453);

    stroke(0, 0, 0);
    fill(255, 0, 0);
    triangle(304, 437, 288, 437, 295, 413);
    triangle(304, 437, 288, 437, 295, 462);

    noStroke();
    fill(255, 0, 0);
    triangle(304, 437, 288, 437, 295, 413);
    triangle(304, 437, 288, 437, 295, 462);

    fill(0, 0, 0, 50);
    triangle(298, 460, 296, 464, 288, 434);
    triangle(298, 460, 304, 434, 294, 454);

    popMatrix();
};

var drawPlayer = function() {
    // Draw the sword behind the player.
    drawSword();

    // Player body
    noStroke();
    fill(255, 34, 0);
    ellipse(x + 59, y + 92 + h, 15, 15);
    ellipse(x + 10, y + 92, 15, 15);

    fill(255, 0, 0);
    ellipse(x + 35, y + 106, 50, 50);

    fill(0, 0, 0);
    ellipse(x + 25, y + 92, 10, 10);
    ellipse(x + 45, y + 92, 10, 10);

    // Shield visual
    if (forceField) {
        noStroke();
        fill(255, 0, 0, 100);
        ellipse(x + 35, y + 100, 200, 200);
    }
};

// =====================================================
// ENVIRONMENT DRAWING
// =====================================================

var drawSpikes = function() {
    stroke(255, 85, 0);
    fill(255, 126, 5, 50);

    triangle(1, 599, 32, 488, 59, 599);
    triangle(60, 599, 85, 488, 109, 599);
    triangle(109, 599, 139, 488, 164, 599);
    triangle(163, 599, 194, 488, 223, 599);
    triangle(222, 599, 247, 488, 282, 599);
    triangle(282, 599, 308, 488, 341, 599);
    triangle(341, 599, 365, 488, 399, 599);
    triangle(399, 599, 424, 488, 458, 599);
    triangle(458, 599, 485, 488, 519, 599);
    triangle(519, 599, 547, 488, 571, 599);
    triangle(572, 599, 599, 488, 623, 599);

    triangle(-35, 599, -1, 488, 32, 599);
    triangle(33, 599, 57, 488, 85, 599);
    triangle(87, 599, 112, 488, 137, 599);
    triangle(138, 599, 164, 488, 196, 599);
    triangle(197, 599, 220, 488, 251, 599);
    triangle(252, 599, 276, 488, 312, 599);
    triangle(312, 599, 335, 488, 368, 599);
    triangle(369, 599, 392, 488, 430, 599);
    triangle(430, 599, 452, 488, 489, 599);
    triangle(491, 599, 515, 488, 547, 599);
    triangle(548, 599, 572, 488, 601, 599);
};

// =====================================================
// ENEMY FUNCTIONS
// =====================================================

var spawnEnemy = function() {
    enemies.push({
        x: random(20, 540),
        y: random(-200, -50),
        hp: 50,
        lastHit: -1
    });
};

var moveEnemies = function() {
    if (gameOver) {
        return;
    }

    for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];

        if (e.x < x) {
            e.x += 0.5;
        } else if (e.x > x) {
            e.x -= 0.5;
        }

        if (e.y < y) {
            e.y += 0.5;
        } else if (e.y > y) {
            e.y -= 0.5;
        }
    }
};

var drawEnemy = function(e) {
    noStroke();
    fill(7, 87, 0);
    ellipse(e.x + 30, e.y + 70, 50, 50);
    ellipse(e.x + 10, e.y + 90, 20, 20);
    ellipse(e.x + 50, e.y + 90, 20, 20);

    fill(255, 0, 0);
    ellipse(e.x + 40, e.y + 80, 10, 10);
    ellipse(e.x + 20, e.y + 80, 10, 10);

    // Enemy health bar
    fill(255, 0, 0);
    rect(e.x + 5, e.y + 30, max(0, e.hp), 9, 50);
};

// =====================================================
// COMBAT AND COLLISION FUNCTIONS
// =====================================================

var separateEnemies = function() {
    if (gameOver) {
        return;
    }

    for (var i = 0; i < enemies.length; i++) {
        for (var j = i + 1; j < enemies.length; j++) {
            var e1 = enemies[i];
            var e2 = enemies[j];
            var d = dist(e1.x, e1.y, e2.x, e2.y);

            if (d < 45) {
                var overlap = 45 - d;
                var dx = (e1.x - e2.x) / (d + 0.001);
                var dy = (e1.y - e2.y) / (d + 0.001);

                e1.x += dx * overlap * 0.5;
                e1.y += dy * overlap * 0.5;
                e2.x -= dx * overlap * 0.5;
                e2.y -= dy * overlap * 0.5;
            }
        }
    }
};

var damageEnemies = function() {
    if (gameOver) {
        return;
    }

    // Work backwards so removing an enemy does not skip another one.
    for (var i = enemies.length - 1; i >= 0; i--) {
        var e = enemies[i];

        // Sword damage: each enemy can be hit once per swing.
        if (attackTimer > 0 && e.lastHit !== attackId) {
            var swordDistance = dist(
                e.x + 30,
                e.y + 70,
                x + 59,
                y + 25
            );

            if (swordDistance < 55) {
                e.hp -= 5;
                e.lastHit = attackId;
            }
        }

        // Shield damage
        if (forceField) {
            var fieldDistance = dist(
                e.x + 30,
                e.y + 70,
                x + 35,
                y + 100
            );

            if (fieldDistance < 100) {
                e.hp -= 0.5;
            }
        }

        // Enemy defeated
        if (e.hp <= 0) {
            SC += 1;
            enemies.splice(i, 1);
            
        } else {
            // Contact damage
            var playerDistance = dist(
                e.x + 30,
                e.y + 70,
                x + 35,
                y + 106
            );

            // The active shield protects the player from contact.
            if (playerDistance < 40 && !forceField) {
                H -= 0.5;

                if (H <= 0) {
                    H = 0;
                    gameOver = true;
                }
            }
        }
        
        if (SC >= 100) {
            
            maxEnemies = 40;
            
        } else if (SC >= 200) {
            
            maxEnemies = 50;
            
        } else if (SC >= 400) {
            
            maxEnemies = 100;
            
        }
        
    }
};

// =====================================================
// HEALTH AND INTERFACE
// =====================================================

var updateHealth = function() {
    if (!gameOver && H < maxHealth) {
        H += 0.1;
        H = min(H, maxHealth);
    }
};

var drawUI = function() {
    noStroke();

    // Health background and bar
    fill(60, 60, 60);
    rect(105, 30, 400, 19, 50);

    fill(255, 0, 0);
    rect(105, 30, max(0, H), 19, 50);

    // Energy background and bar
    fill(60, 60, 60);
    rect(105, 60, 400, 19, 50);

    fill(0, 170, 255);
    rect(105, 60, max(0, energy), 19, 50);

    // Labels and score
    fill(255, 255, 255);
    textSize(18);
    text("HP", 65, 47);
    text("EN", 65, 77);
    text("Score: " + SC, 15, 22);

    if (shieldLocked && !gameOver) {
        textSize(14);
        text("Shield recharging...", 105, 96);
    }
    
};

var drawEndScreen = function() {
    
    if (gameOver) {
        noStroke();
        fill(140, 31, 31);
        rect(0, 0, 600, 600);

        fill(11, 110, 0);
        textSize(85);
        text(
            "      You lose \n       Score:" + SC +
            "\nPost your score \n     in the T&T",
            7,
            136
        );
    }
};

// =====================================================
// MAIN DRAW LOOP
// =====================================================

draw = function() {
    background(0, 0, 0);

    // Update player and shield
    movePlayer();
    updateAttack();
    updateShield();

    // Draw the player and environment
    drawPlayer();
    drawSpikes();

    // Keep the enemy count at its maximum during gameplay.
    if (!gameOver && enemies.length < maxEnemies) {
        spawnEnemy();
    }

    // Update enemies and resolve their overlaps.
    moveEnemies();
    separateEnemies();

    // Draw enemies and apply combat effects.
    for (var i = 0; i < enemies.length; i++) {
        drawEnemy(enemies[i]);
    }

    damageEnemies();
    updateHealth();

    // Interface and end screens
    drawUI();
    drawEndScreen();
};

// =====================================================
// INPUT
// =====================================================

keyPressed = function() {
    // Start a sword swing only when SPACE is first pressed.
    if (keyCode === 32 && !keys[32] &&
        !gameOver && attackCooldown === 0) {
        attackTimer = 12;
        attackCooldown = 20;
        attackId++;
    }

    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};
