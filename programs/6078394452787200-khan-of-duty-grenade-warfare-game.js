/** Yes, this was generated partially using Gemini. It's either no games or AI games.

 * Sub?
 * https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
 * Also, sub to my yt channel called ImanShield, the videos aren't AI generated lol.
 * Finished 10/25/25
 **/
// --- Color Palette ---

var colorBackground, colorGridLines, colorPlayerBody, colorPlayerHead,
    colorEnemyBody, colorEnemyHead, colorGrenadierBody,
    colorTeammateBody, colorWood, colorExplosive, colorBox;

var scene = 1; // 1  for menu, 2 for game, 3 for how
 var zoom = 0;
 var textX = 0;
// --- Game Objects ---
var projectiles = [];
var explosions = [];
var boxes = [];
var enemies = [];
var teammates = []; // Array for teammates
var breakableWalls = [];
// --- Player & Camera ---
var playerX = 200;
var playerY = 200;
var playerVelX = 0;
var playerVelY = 0;
var playerBaseSpeed = 3;
var playerSize = 25;
var playerHealth = 100;
var maxPlayerHealth = 100;
var lastContactDamageTime = 0;
var camX = playerX;
var camY = playerY;
var cameraLag = 0.08;

// --- Game State ---
var gameOver = false;
var currentLevel = 0;
var tileSize = 50;
var teammateMode = 'follow'; // 'follow', 'hold', 'attack'
var teammateTarget = { x: 0, y: 0 };


// --- Grenade & Camera ---
var currentZoom = 1.0;
var lastThrowTime = -1000;
var grenadeReloadTime = 1000;
var minGrenadeSpeed = 3;
var maxGrenadeSpeed = 15;
var bouncyWalls = [];
// --- Level Data ---
// Note: 'c' (chaser) enemies have been removed from levels.
var levels = [
    [ // Level 1 - Basic intro
        "wwwwwwwwwwwwwwwwww",
        "w p              w",
        "w t     g        w",
        "w    g           w",
        "w                w",
        "w                w",
        "w                w",
        "wwwwwwwwwwwwwwwwww",
    ],
    [ 
        "wwwwwwwwwwwwwwwwwwww",
        "w p  w             w",
        "w  t     g         w",
        "w   w         g    w",
        "w                  w",
        "w                  w",
        "wwwwwwwwwwwwwwwwwwww",
    ],
    [ // Level 3 - Breakable walls
        "wwwwwwwwwwwwwwwwwwww",
        "w p  x     g       w",
        "w   t   x          w",
        "w  t    t          w",
        "w          x       w",
        "w                  w",
        "wwwwwwwwwwwwwwwwwwww",
    ],
    [ // Level 4 - Bouncy walls
        "wwwwwwwwwwwwwwwwwwww",
        "w            g     w",
        "w    p             w",
        "w        b         w",
        "w            g     w",
        "w                  w",
        "wwwwwwwwwwwwwwwwwwww",
    ],
    [ // Level 5 - Turret intro
        "wwwwwwwwwwwwwwwwwwww",
        "w      u    g     w",
        "w   w   x   u     w",
        "w       t      w  w",
        "w        x  p     w",
        "w               w w",
        "wwwwwwwwwwwwwwwwwwww",
    ],
    [ // Level 6 - First battlefield
        "wwwwwwwwwwwwwwwwwwwwwwwwwww",
        "w p t t x      g    u     w",
        "w t x  b    x             w",
        "w x    g  g               w",
        "w   b                     w",
        "w   x    g     g          w",
        "w                         w",
        "wwwwwwwwwwwwwwwwwwwwwwwwwww",
    ],
    [ // Level 7 - Maze with breakables
        "wwwwwwwwwwwwwwwwwwwwww",
        "w p  x  w  g  w  g   w",
        "w t        u     x   w",
        "w t  x  w  g     g   w",
        "w w        t  w  x   w",
        "w w  x  w  g  w  x   w",
        "w        g  u        w",
        "wwwwwwwwwwwwwwwwwwwwww",
    ],
    [ // Level 8 - Heavy turret defense
        
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w p       g     u       t    w",
"w    x        b       x       w",
"w       g          t       g  w",
"w   u       u          u      w",
"w      g       g    g         w",
"w  t       b        t         w",
"w       x       u        g    w",
"w   b          t       x      w",
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"


    ],
    [
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w p   t t t t t t t t t t       w",  // Left side: Player + 10 teammates
"w                                  w",
"w                                  w",
"w                                  w",
"w       g g g g g g g g g g       w",  // Right side: 10 enemies
"w                                  w",
"w    x     b     u     x     b    w",  // Random obstacles and turrets
"w                                  w",
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
],
    [
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w p    t  t  t    t     t   t     t    w",  
"w    g    g    g    g    g    g    g   w",  
"w       u     x     b     u     x      w", 
"w  t       g       t       g       t   w",  // Mixed chaos
"w    b     u     g     x     b     u   w",  // Randomized hazards
"w g    g    g    g    g    g    g    g w",  // Enemy cluster
"w       t     x     b     t     x      w",  // Allies and breakables
"w    u     b     u     b     u     b   w",  // Turret line
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
],
[
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w p   t   t   t   t   t   t    w",  
"w                              w",
"w    x     b     x     b       w",  // Obstacles before the box
"w                              w",
"w      wwwwwwwwwwww  ww        w",  // Enemy war box walls
"w      w g g g g g g g w       w",  // Inside: enemies
"w      w g g g g g g g w       w",
"w      w g g g g g g g w       w",
"w      wwwwwwwwwwwwwwwww       w",
"w                              w",
"w    u     b     u     x       w",  
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
],
[
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w g g g g g g t g g g g g g g g w",
"w g t t t t t p t t t t t t t g w",
"w g g g g g g t g g g g g g g g w",
"w    x     b     u     x     b  w",
"w       u     b     u     b     w",
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
],
[
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w p t t t t t t t t t t t t t  w",
"w  t t       t  t    t     t   w",
"w x x x x x x x x x x x x x x  w",
"w                              w",
"w   g g g g g g g g g g g g g  w",
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
],
[
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w                                      w",
"w                                      w",
"w        g                             w",
"w                                      w",
"w                  p t t t t t t t     w",
"w       g                              w",
"w                u              u      w",
"w                                      w",
"w                            u         w",
"w      wwwwwww      wwwwwww      wwwww w",
"w      w g g w      w g g w      w g g w",
"w      w g g w      w g g w      w g g w",
"w      wwwwwww      wwwwwww      wwwww w",
"w                                      w",
"w                              u       w",
"w              g                       w",
"w                                      w",
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
],
[
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w p       t       g       u       t    w",
"w    g        b        x        g      w",
"w       t        u        t        b   w",
"w    x        g        x        g      w",
"w       u        t        u        t   w",
"w    g        b        g        b      w",
"w       t        x        t        u   w",
"w    u        g        u        g      w",
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
],
[
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w p       t       g       u       t    w",
"w    g        b        x        g      w",
"w       t        u        t        b   w",
"w    x        g        x        g      w",
"w       u        t        u        t   w",
"w    g        b        g        b      w",
"w       t        x        t        u   w",
"w    u        g        u        g      w",
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
],
[
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w p    t    t    t    t    t    t    t w",
"w                                      w",
"w u  u  u  u  u  u  u  u  u  u  u  u   w",
"w                                      w",
"w u  u  u  u  u  u  u  u  u  u  u  u   w",
"w                                      w",
"w u  u  u  u  u  u  u  u  u  u  u  u   w",
"w                                      w",
"w g  g  g  g  g  g  g  g  g  g  g  g   w",
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
],
[
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
"w p   t t t t t t t t t t t t t t t t t t t t  w",
"w                                              w",
"w u u u u u u u u u u u u u u u u u u u u u u w",
"w g g g g g g g g g g g g g g g g g g g g g g w",
"w                                              w",
"w g g g g g g g g g g g g g g g g g g g g g g w",
"w                                              w",
"w u u u u u u u u u u u u u u u u u u u u u u w",
"w                                              w",
"w t t t t t t t t t t t t t t t t t t t t t t w",
"w                                              w",
"w g g g g g g g g g g g g g g g g g g g g g g w",
"w                                              w",
"w u u u u u u u u u u u u u u u u u u u u u u w",
"wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww"
]
];


// --- Input State ---
var keyW = false, keyA = false, keyS = false, keyD = false;

// --- Collision Detection ---
var checkCollision = function(rect1, rect2) {
    return (rect1.x < rect2.x + rect2.w &&
            rect1.x + rect1.w > rect2.x &&
            rect1.y < rect2.y + rect2.h &&
            rect1.y + rect1.h > rect2.y);
};

// --- AI Utilities ---
var hasLineOfSight = function(startX, startY, endX, endY) {
    var dx = endX - startX;
    var dy = endY - startY;
    var distance = dist(startX, startY, endX, endY);
    
    var steps = max(10, distance / 10); // More steps for longer distances
    for (var i = 0; i <= steps; i++) {
        var t = i / steps;
        var checkX = lerp(startX, endX, t);
        var checkY = lerp(startY, endY, t);
        var checkRect = { x: checkX - 2, y: checkY - 2, w: 4, h: 4 };

        for (var j = 0; j < boxes.length; j++) {
            if (checkCollision(checkRect, boxes[j])) {
                return false; // Wall blocks vision
            }
        }
    }
    return true; // Clear path
};
var getPredictedPosition = function(targetX, targetY, targetVelX, targetVelY, shooterX, shooterY, projectileSpeed) {
    var distToTarget = dist(shooterX, shooterY, targetX, targetY);
    var timeToHit = distToTarget / projectileSpeed;
    
    var predictedX = targetX + targetVelX * timeToHit;
    var predictedY = targetY + targetVelY * timeToHit;
    
    return { x: predictedX, y: predictedY };
};


// --- Entity Movement with Collision ---
var moveEntity = function(entity, velX, velY) {
    var entityHalf = entity.size / 2;

    var newX = entity.x + velX;
    var newY = entity.y + velY;

    var rectX = { x: newX - entityHalf, y: entity.y - entityHalf, w: entity.size, h: entity.size };
    var collisionX = false;
    for (var i = 0; i < boxes.length; i++) {
        if (checkCollision(rectX, boxes[i])) {
            collisionX = true;
            break;
        }
    }
    for (var i = 0; i < breakableWalls.length; i++) {
        if (checkCollision(rectX, breakableWalls[i])) {
            collisionX = true;
            break;
        }
    }
    for (var i = 0; i < bouncyWalls.length; i++) {
        if (checkCollision(rectX, bouncyWalls[i])) {
            velX *= -2;
            newX = entity.x + velX;
            break;
        }
    }

    var rectY = { x: entity.x - entityHalf, y: newY - entityHalf, w: entity.size, h: entity.size };
    var collisionY = false;
    for (var i = 0; i < boxes.length; i++) {
        if (checkCollision(rectY, boxes[i])) {
            collisionY = true;
            break;
        }
    }
    for (var i = 0; i < breakableWalls.length; i++) {
        if (checkCollision(rectY, breakableWalls[i])) {
            collisionY = true;
            break;
        }
    }
    for (var i = 0; i < bouncyWalls.length; i++) {
        if (checkCollision(rectY, bouncyWalls[i])) {
            velY *= -1;
            newY = entity.y + velY;
            break;
        }
    }

    if (!collisionX) { entity.x = newX; }
    if (!collisionY) { entity.y = newY; }
};

// --- Player Movement ---
var handleMovement = function() {
    if (gameOver) { 
        playerVelX = 0;
        playerVelY = 0;
        return; 
    }
    playerVelX = 0;
    playerVelY = 0;
    
    var currentPlayerSpeed = playerBaseSpeed;

    if (keyA) { playerVelX -= currentPlayerSpeed; }
    if (keyD) { playerVelX += currentPlayerSpeed; }
    if (keyW) { playerVelY -= currentPlayerSpeed; }
    if (keyS) { playerVelY += currentPlayerSpeed; }
    
    var playerObject = {x: playerX, y: playerY, size: playerSize};
    moveEntity(playerObject, playerVelX, playerVelY);
    playerX = playerObject.x;
    playerY = playerObject.y;
};

var drawBreakableWalls = function() {
    for (var i = 0; i < breakableWalls.length; i++) {
        var wall = breakableWalls[i];
        stroke(150, 75, 0);
        strokeWeight(4);
        fill(200, 150, 100);
        rect(wall.x, wall.y, wall.w, wall.h, 5);

        // Health bar
        var barWidth = wall.w;
        var healthWidth = map(wall.health, 0, 100, 0, barWidth);
        noStroke();
        fill(255, 0, 0);
        rect(wall.x, wall.y - 10, healthWidth, 5);
    }
};

// --- Drawing Functions ---
var drawBoxes = function() {
    for (var i = 0; i < boxes.length; i++) {
        var box = boxes[i];
        stroke(colorWood); strokeWeight(4); fill(colorBox);
        rect(box.x, box.y, box.w, box.h, 5);
    }
};
var handleProjectiles = function() {
    // --- Update Projectiles ---
    for (var i = projectiles.length - 1; i >= 0; i--) {
        var p = projectiles[i];
        var prevX = p.x, prevY = p.y;

        // Movement and rotation
        p.speed *= 0.985;
        p.rotation += p.speed;
        p.x += p.dirX * p.speed;
        p.y += p.dirY * p.speed;

        var projectileHitbox = { x: p.x - 7, y: p.y - 7, w: 14, h: 14 };

        // --- Bounce off solid walls ---
        for (var j = 0; j < boxes.length; j++) {
            if (checkCollision(projectileHitbox, boxes[j])) {
                p.x = prevX; p.y = prevY;
                var horizontalHitbox = { x: p.x + p.dirX * p.speed, y: p.y, w: 5, h: 5 };
                if (checkCollision(horizontalHitbox, boxes[j])) { p.dirX *= -1; }
                var verticalHitbox = { x: p.x, y: p.y + p.dirY * p.speed, w: 5, h: 5 };
                if (checkCollision(verticalHitbox, boxes[j])) { p.dirY *= -1; }
                p.speed *= 0.9;
                break;
            }
        }

        // --- Bounce off breakable walls ---
        for (var bw = 0; bw < breakableWalls.length; bw++) {
            var wall = breakableWalls[bw];
            if (checkCollision(projectileHitbox, wall)) {
                // Bounce like normal wall
                p.x = prevX; p.y = prevY;
                var horizontalHitbox = { x: p.x + p.dirX * p.speed, y: p.y, w: 5, h: 5 };
                if (checkCollision(horizontalHitbox, wall)) { p.dirX *= -1; }
                var verticalHitbox = { x: p.x, y: p.y + p.dirY * p.speed, w: 5, h: 5 };
                if (checkCollision(verticalHitbox, wall)) { p.dirY *= -1; }
                p.speed *= 0.9;

                
                break;
            }
        }

        // --- Bounce off bouncy walls ---
        for (var j = 0; j < bouncyWalls.length; j++) {
            if (checkCollision(projectileHitbox, bouncyWalls[j])) {
                p.x = prevX; p.y = prevY;
                var horizontalHitbox = { x: p.x + p.dirX * p.speed, y: p.y, w: 5, h: 5 };
                if (checkCollision(horizontalHitbox, bouncyWalls[j])) { p.dirX *= -1; }
                var verticalHitbox = { x: p.x, y: p.y + p.dirY * p.speed, w: 5, h: 5 };
                if (checkCollision(verticalHitbox, bouncyWalls[j])) { p.dirY *= -1; }
                p.speed *= 1.05; // Slight boost for bouncy walls
                break;
            }
        }

        // --- Bounce off enemies ---
        for (var k = 0; k < enemies.length; k++) {
            var enemy = enemies[k];
            var enemyHitbox = { x: enemy.x - enemy.size / 2, y: enemy.y - enemy.size / 2, w: enemy.size, h: enemy.size };
            if (checkCollision(projectileHitbox, enemyHitbox)) {
                p.x = prevX; p.y = prevY;
                var horizontalHitbox = { x: p.x + p.dirX * p.speed, y: p.y, w: 5, h: 5 };
                if (checkCollision(horizontalHitbox, enemyHitbox)) { p.dirX *= -1; }
                var verticalHitbox = { x: p.x, y: p.y + p.dirY * p.speed, w: 5, h: 5 };
                if (checkCollision(verticalHitbox, enemyHitbox)) { p.dirY *= -1; }
                p.speed *= 0.9;
                break;
            }
        }

        // --- Bounce off teammates ---
        for (var t = 0; t < teammates.length; t++) {
            var teammate = teammates[t];
            var teammateHitbox = { x: teammate.x - teammate.size / 2, y: teammate.y - teammate.size / 2, w: teammate.size, h: teammate.size };
            if (checkCollision(projectileHitbox, teammateHitbox)) {
                p.x = prevX; p.y = prevY;
                var horizontalHitbox = { x: p.x + p.dirX * p.speed, y: p.y, w: 5, h: 5 };
                if (checkCollision(horizontalHitbox, teammateHitbox)) { p.dirX *= -1; }
                var verticalHitbox = { x: p.x, y: p.y + p.dirY * p.speed, w: 5, h: 5 };
                if (checkCollision(verticalHitbox, teammateHitbox)) { p.dirY *= -1; }
                p.speed *= 0.9;
                break;
            }
        }

        // --- Bounce off player ---
        if (millis() - p.createdAt > 200) {
            var playerHitbox = { x: playerX - playerSize / 2, y: playerY - playerSize / 2, w: playerSize, h: playerSize };
            if (checkCollision(projectileHitbox, playerHitbox)) {
                p.x = prevX; p.y = prevY;
                var horizontalHitbox = { x: p.x + p.dirX * p.speed, y: p.y, w: 5, h: 5 };
                if (checkCollision(horizontalHitbox, playerHitbox)) { p.dirX *= -1; }
                var verticalHitbox = { x: p.x, y: p.y + p.dirY * p.speed, w: 5, h: 5 };
                if (checkCollision(verticalHitbox, playerHitbox)) { p.dirY *= -1; }
                p.speed *= 0.9;
            }
        }

        // --- Explosion trigger ---
        if (millis() - p.createdAt > 4000 || p.speed < 0.1) {
            explosions.push({ x: p.x, y: p.y, r: 0, maxR: 100, timer: 20, owner: p.owner });
            projectiles.splice(i, 1);
            continue;
        }
    }

    // --- Draw Projectiles ---
    for (var i = 0; i < projectiles.length; i++) {
        var p = projectiles[i];
        pushMatrix();
        translate(p.x, p.y);
        rotate(p.rotation);
        fill(colorBackground);
        stroke(40, 40, 40); strokeWeight(2);
        ellipse(0, 0, 15, 15);
        fill(120, 120, 120); noStroke();
        rect(-3, -10, 6, 4);
        popMatrix();
    }
};
var handleExplosions = function() {
    for (var i = explosions.length - 1; i >= 0; i--) {
        var e = explosions[i];
        e.r = lerp(e.r, e.maxR, 0.2);
        e.timer--;

        if (e.timer === 18) {
            // Damage player
            var dPlayer = dist(playerX, playerY, e.x, e.y);
            if (dPlayer < e.maxR && hasLineOfSight(e.x, e.y, playerX, playerY)) {
                var damage = 50 * (1 - (dPlayer / e.maxR));
                playerHealth -= damage;
                if (playerHealth <= 0) { gameOver = true; }
            }

            // Damage enemies
            for (var j = enemies.length - 1; j >= 0; j--) {
                var enemy = enemies[j];
                var dEnemy = dist(enemy.x, enemy.y, e.x, e.y);
                if (dEnemy < e.maxR && hasLineOfSight(e.x, e.y, enemy.x, enemy.y)) {
                    var damage = 100 * (1 - (dEnemy / e.maxR));
                    enemy.health -= damage;
                }
            }

            // Damage teammates
            for (var k = teammates.length - 1; k >= 0; k--) {
                var teammate = teammates[k];
                var dTeammate = dist(teammate.x, teammate.y, e.x, e.y);
                if (dTeammate < e.maxR && hasLineOfSight(e.x, e.y, teammate.x, teammate.y)) {
                    var damage = 80 * (1 - (dTeammate / e.maxR));
                    teammate.health -= damage;
                }
            }

            // Damage breakable walls
            for (var w = breakableWalls.length - 1; w >= 0; w--) {
                var wall = breakableWalls[w];
                var wallCenterX = wall.x + wall.w / 2;
                var wallCenterY = wall.y + wall.h / 2;
                var dWall = dist(wallCenterX, wallCenterY, e.x, e.y);
                if (dWall < e.maxR && hasLineOfSight(e.x, e.y, wallCenterX, wallCenterY)) {
                    var damage = 50 * (1 - (dWall / e.maxR));
                    wall.health -= damage;
                    if (wall.health <= 0) {
                        breakableWalls.splice(w, 1); // Remove destroyed wall
                    }
                }
            }
        }

        // Draw explosion
        noStroke();
        fill(colorExplosive, 255 * (e.timer / 20));
        ellipse(e.x, e.y, e.r * 2, e.r * 2);
        if (e.timer <= 0) { explosions.splice(i, 1); }
    }

    // Remove dead enemies and teammates
    for (var j = enemies.length - 1; j >= 0; j--) {
        if (enemies[j].health <= 0) {
            enemies.splice(j, 1);
        }
    }
    for (var k = teammates.length - 1; k >= 0; k--) {
        if (teammates[k].health <= 0) {
            teammates.splice(k, 1);
        }
    }
};
var handleEntityCollisions = function() {
    var allEntities = [
        { obj: { x: playerX, y: playerY, size: playerSize }, isPlayer: true }
    ];

    var enemyEntities = enemies.map(function(e) {
        return { obj: e, isEnemy: true };
    });

    var teammateEntities = teammates.map(function(t) {
        return { obj: t, isTeammate: true };
    });
    
    allEntities = allEntities.concat(enemyEntities).concat(teammateEntities);

    for (var i = 0; i < allEntities.length; i++) {
        for (var j = i + 1; j < allEntities.length; j++) {
            var e1Wrap = allEntities[i];
            var e2Wrap = allEntities[j];
            var e1 = e1Wrap.obj;
            var e2 = e2Wrap.obj;

            var d = dist(e1.x, e1.y, e2.x, e2.y);
            var min_dist = e1.size / 2 + e2.size / 2;

            if (d < min_dist) {
                // Handle Contact Damage
                var now = millis();
                if (now - lastContactDamageTime > 500) {
                    if ((e1Wrap.isPlayer && e2Wrap.isEnemy) || (e2Wrap.isPlayer && e1Wrap.isEnemy)) {
                        playerHealth -= 5;
                        if(playerHealth <= 0) { gameOver = true; }
                        lastContactDamageTime = now;
                    }
                }

                // Handle Repulsion
                var angle = atan2(e2.y - e1.y, e2.x - e1.x);
                var overlap = min_dist - d;
                var moveX = cos(angle) * overlap / 2;
                var moveY = sin(angle) * overlap / 2;

                // Move entities apart (but don't move through walls)
                var e1_temp = { x: e1.x, y: e1.y, size: e1.size };
                moveEntity(e1_temp, -moveX, -moveY);
                e1.x = e1_temp.x;
                e1.y = e1_temp.y;

                var e2_temp = { x: e2.x, y: e2.y, size: e2.size };
                moveEntity(e2_temp, moveX, moveY);
                e2.x = e2_temp.x;
                e2.y = e2_temp.y;
                
                if(e1Wrap.isPlayer) { playerX = e1.x; playerY = e1.y; }
            }
        }
    }
};

var drawGridBackground = function() {
    background(colorBackground);
    stroke(colorGridLines); strokeWeight(1);
    var gridSize = 50;
    var leftEdge = camX - (width/2)/currentZoom, topEdge = camY - (height/2)/currentZoom;
    var rightEdge = camX+(width/2)/currentZoom, bottomEdge = camY+(height/2)/currentZoom;
    var startX = floor(leftEdge/gridSize)*gridSize, startY = floor(topEdge/gridSize)*gridSize;
    for (var x = startX; x < rightEdge; x += gridSize) { line(x, topEdge, x, bottomEdge); }
    for (var y = startY; y < bottomEdge; y += gridSize) { line(leftEdge, y, rightEdge, y); }
};

var drawWeapon = function() {
    if (millis() - lastThrowTime < grenadeReloadTime) { return; }
    stroke(0, 0, 0); strokeWeight(1);
    fill(colorBackground);
    ellipse(playerSize*0.6,0,15,15);
    fill(120,120,120); rect(playerSize*0.6-3,-10,6,4);
};

var drawHealthBar = function(entity, barColor) {
    var barWidth = entity.size * 1.5;
    var barHeight = 8;
    var yOffset = entity.size / 2 + 10;
    
    var barX = entity.x - barWidth / 2;
    var barY = entity.y - yOffset;
    
    noStroke();
    fill(50, 50, 50, 150);
    rect(barX, barY, barWidth, barHeight, 3);
    
    var healthWidth = map(entity.health, 0, entity.maxHealth, 0, barWidth);
    fill(barColor);
    rect(barX, barY, healthWidth, barHeight, 3);
};

var drawPlayer = function() {
    if (gameOver) { return; }
    pushMatrix();
    translate(playerX, playerY);

    // Rotate toward mouse
    var angle = atan2((mouseY - height / 2) / currentZoom + camY - playerY,
                      (mouseX - width / 2) / currentZoom + camX - playerX);
    rotate(angle);

    // --- Weapon ---
    drawWeapon();

    // --- Body with armor ---
    stroke(0);
    strokeWeight(2);
    fill(163, 117, 0); // Base armor color
    ellipse(0, 0, playerSize, playerSize);



    // --- Helmet ---
    stroke(0);
    fill(10, 115, 0); // Helmet color
    ellipse(playerSize * -0.2, 0, playerSize * 1, playerSize * 1);
    // Armor shading for depth

    fill(10, 102, 0);
    arc(playerSize * -0.2, 0, playerSize, playerSize, 180, 360);
    // Helmet visor
    fill(50, 150, 200);
    rect(playerSize * 0, -playerSize * 0.15, playerSize * 0.3, playerSize * 0.3, 5);
    
    

    popMatrix();
};
var handleEnemies = function() {
    for (var i = enemies.length - 1; i >= 0; i--) {
        var e = enemies[i];
        var now = millis();

        // Turret enemy logic
        if (e.type === 'turret') {
            var target = { x: playerX, y: playerY, velX: playerVelX, velY: playerVelY };
            var predictedTargetPos = getPredictedPosition(target.x, target.y, target.velX, target.velY, e.x, e.y, 12);
            var angleToTarget = atan2(predictedTargetPos.y - e.y, predictedTargetPos.x - e.x);

            // Shoot faster and more accurately
            if (now - e.lastShotTime > e.shootCooldown) {
                var handOffset = e.size * 0.8;
                var startX = e.x + cos(angleToTarget) * handOffset;
                var startY = e.y + sin(angleToTarget) * handOffset;
                projectiles.push({
                    x: startX,
                    y: startY,
                    dirX: cos(angleToTarget),
                    dirY: sin(angleToTarget),
                    speed: 12, // Faster grenade
                    createdAt: now,
                    rotation: 0,
                    owner: 'turret'
                });
                e.lastShotTime = now;
            }

            // Draw turret
            pushMatrix();
            translate(e.x, e.y);
            rotate(angleToTarget);
            strokeWeight(2);
            stroke(80, 80, 80);
            fill(100, 50, 50); // Base
            rect(-15, -15, 30, 30);
            fill(150, 0, 0); // Barrel
            rect(0, -5, 20, 10);
            popMatrix();

            drawHealthBar(e, color(255, 100, 0));
            continue; // Skip normal movement
        }

        // Grenadier logic (existing)
        var dangerGrenade = null;
        var dangerDist = 9999;
        for (var g = 0; g < projectiles.length; g++) {
            var grenade = projectiles[g];
            var d = dist(e.x, e.y, grenade.x, grenade.y);
            if (d < 150 && d < dangerDist) {
                dangerDist = d;
                dangerGrenade = grenade;
            }
        }

        var target = { x: playerX, y: playerY, velX: playerVelX, velY: playerVelY };
        var distToTarget = dist(e.x, e.y, playerX, playerY);

        for (var k = 0; k < teammates.length; k++) {
            var t = teammates[k];
            var d = dist(e.x, e.y, t.x, t.y);
            if (d < distToTarget) {
                distToTarget = d;
                target = { x: t.x, y: t.y, velX: 0, velY: 0 };
            }
        }

        var visionRange = 500;
        var los = distToTarget < visionRange && hasLineOfSight(e.x, e.y, target.x, target.y);
        var predictedTargetPos = getPredictedPosition(target.x, target.y, target.velX, target.velY, e.x, e.y, 8);
        var angleToTarget = atan2(predictedTargetPos.y - e.y, predictedTargetPos.x - e.x);

        if (dangerGrenade) {
            var escapeAngle = atan2(e.y - dangerGrenade.y, e.x - dangerGrenade.x);
            moveEntity(e, cos(escapeAngle) * 1.5, sin(escapeAngle) * 1.5);
        } else if (los) {
            if (distToTarget < 200) {
                moveEntity(e, -cos(angleToTarget), -sin(angleToTarget));
            } else if (distToTarget > 350) {
                moveEntity(e, cos(angleToTarget), sin(angleToTarget));
            }
        } else {
            moveEntity(e, random(-1, 1), random(-1, 1));
        }

        if (los && now - e.lastShotTime > e.shootCooldown && distToTarget < 400) {
            var handOffset = e.size * 0.8;
            var startX = e.x + cos(angleToTarget) * handOffset;
            var startY = e.y + sin(angleToTarget) * handOffset;
            projectiles.push({
                x: startX,
                y: startY,
                dirX: cos(angleToTarget),
                dirY: sin(angleToTarget),
                speed: 8,
                createdAt: now,
                rotation: 0,
                owner: 'enemy'
            });
            e.lastShotTime = now;
        }

        // Draw grenadier
        pushMatrix(); translate(e.x, e.y); rotate(angleToTarget); strokeWeight(2); stroke(40, 40, 40); fill(163, 117, 0); ellipse(0, 0, e.size, e.size); fill(112, 112, 112); ellipse(e.size * -0.2, 0, e.size, e.size); fill(50, 50, 50); popMatrix();

        drawHealthBar(e, color(255, 0, 0));
    }
};
var handleTeammates = function() {
    for (var i = teammates.length - 1; i >= 0; i--) {
        var t = teammates[i];
        var now = millis();

        var closestEnemy = null;
        var closestDist = 9999;

        for (var j = 0; j < enemies.length; j++) {
            var d = dist(t.x, t.y, enemies[j].x, enemies[j].y);
            if (d < closestDist && hasLineOfSight(t.x, t.y, enemies[j].x, enemies[j].y)) {
                closestDist = d;
                closestEnemy = enemies[j];
            }
        }

        var angleToTarget = 0;

        if (closestEnemy) {
            var targetPos = getPredictedPosition(closestEnemy.x, closestEnemy.y, 0, 0, t.x, t.y, 8);
            angleToTarget = atan2(targetPos.y - t.y, targetPos.x - t.x);

            if (now - t.lastShotTime > t.shootCooldown && closestDist < 400) {
                var handOffset = t.size * 0.8;
                var startX = t.x + cos(angleToTarget) * handOffset;
                var startY = t.y + sin(angleToTarget) * handOffset;
                projectiles.push({
                    x: startX, y: startY,
                    dirX: cos(angleToTarget), dirY: sin(angleToTarget),
                    speed: 8,
                    createdAt: now,
                    rotation: 0,
                    owner: 'teammate'
                });
                t.lastShotTime = now;
            }

            if (closestDist > 250) {
                moveEntity(t, cos(angleToTarget), sin(angleToTarget));
            }
        } else {
            // Follow/hold/attack logic
            if (teammateMode === 'follow') {
                var distToPlayer = dist(t.x, t.y, playerX, playerY);
                if (distToPlayer > 80) {
                    angleToTarget = atan2(playerY - t.y, playerX - t.x);
                    moveEntity(t, cos(angleToTarget) * 1.2, sin(angleToTarget) * 1.2);
                }
            } else if (teammateMode === 'attack') {
                var distToTarget = dist(t.x, t.y, teammateTarget.x, teammateTarget.y);
                if (distToTarget > 20) {
                    angleToTarget = atan2(teammateTarget.y - t.y, teammateTarget.x - t.x);
                    moveEntity(t, cos(angleToTarget) * 1.5, sin(angleToTarget) * 1.5);
                }
            }
        }


        // Draw teammate
        
        pushMatrix();
        translate(t.x, t.y);
        rotate(angleToTarget);
        strokeWeight(2); stroke(0, 0, 0);
        fill(163, 117, 0);
        ellipse(0, 0, t.size, t.size);
        fill(10, 196, 0);
       ellipse(t.size * -0.2, 0, t.size * 1, t.size * 1);
        fill(50, 50, 50);
        popMatrix();

        drawHealthBar(t, color(0, 255, 0));
    }
};
var drawHUD = function() {
    textAlign(LEFT, TOP);
    var healthBarWidth = 200;
    var healthBarHeight = 20;
    fill(0, 0, 0, 100);
    rect(10, 10, healthBarWidth, healthBarHeight, 5);
    var currentHealthWidth = map(playerHealth, 0, maxPlayerHealth, 0, healthBarWidth);
    fill(255, 0, 0);
    rect(10, 10, currentHealthWidth, healthBarHeight, 5);
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    text(ceil(playerHealth) + " / " + maxPlayerHealth, 10 + healthBarWidth/2, 10 + healthBarHeight/2);
    
    textAlign(LEFT, TOP);
    textSize(16);
    fill(255, 255, 255);
    text("Level: " + (currentLevel + 1) + " / " + levels.length, 10, 40);
    text("Teammates: " + teammates.length, 10, 60);
    text("Commands: (1) Follow (2) Hold (3) Attack", 10, 80);
    text("Mode: " + teammateMode.toUpperCase(), 10, 100);


    var gameEnded = false;
    var endText = "";
    if (gameOver) {
        gameEnded = true;
        endText = "GAME OVER";
    } else if (currentLevel >= levels.length) {
        gameEnded = true;
        endText = "YOU WIN!";
    }

    if(gameEnded) {
        fill(0, 0, 0, 150);
        rect(0, 0, width, height);
        fill(255, 255, 255);
        textSize(50);
        textAlign(CENTER, CENTER);
        text(endText, width/2, height/2 - 30);
        textSize(20);
        text("Click to Restart", width/2, height/2 + 20);
    }
};

// --- Game and Level Management ---
var loadLevel = function(levelIndex) {
    if (levelIndex >= levels.length) { return; } 
    boxes = [];
    bouncyWalls = [];
    breakableWalls = []; // New array for breakable walls
    enemies = [];
    teammates = [];
    projectiles = [];
    explosions = [];
    playerHealth = maxPlayerHealth;

    var levelData = levels[levelIndex];
    for (var y = 0; y < levelData.length; y++) {
        for (var x = 0; x < levelData[y].length; x++) {
            var tile = levelData[y][x];
            var worldX = x * tileSize + tileSize / 2;
            var worldY = y * tileSize + tileSize / 2;

            if (tile === 'w') {
                boxes.push({ x: worldX - tileSize / 2, y: worldY - tileSize / 2, w: tileSize, h: tileSize });
            } else if (tile === 'b') {
                bouncyWalls.push({ x: worldX - tileSize / 2, y: worldY - tileSize / 2, w: tileSize, h: tileSize });
            } else if (tile === 'x') { // Breakable wall
                breakableWalls.push({
                    x: worldX - tileSize / 2,
                    y: worldY - tileSize / 2,
                    w: tileSize,
                    h: tileSize,
                    health: 100 // Wall durability
                });
            } else if (tile === 'p') {
                playerX = worldX;
                playerY = worldY;
            } else if (tile === 'g') {
                enemies.push({ x: worldX, y: worldY, size: 25, health: 120, maxHealth: 120, lastShotTime: 0, shootCooldown: 3000, type: 'grenadier' });
            } else if (tile === 't') {
                teammates.push({ x: worldX, y: worldY, size: 25, health: 100, maxHealth: 100, lastShotTime: 0, shootCooldown: 2500 });
            } else if (tile === 'u') { // Turret enemy
                enemies.push({ x: worldX, y: worldY, size: 30, health: 150, maxHealth: 150, lastShotTime: 0, shootCooldown: 1500, type: 'turret' });
            }
        }
    }
};

var resetGame = function() {
    
    gameOver = false;
    loadLevel(currentLevel); // Reload the same level
};

var checkLevelCompletion = function() {
    if (gameOver || currentLevel >= levels.length) { return; }
    if (enemies.length === 0) {
        currentLevel++;
        if (currentLevel < levels.length) {
            loadLevel(currentLevel);
        }
    }
};

// --- Key Handlers ---
var keyPressed = function() {
    if (gameOver || currentLevel >= levels.length) { return; }
    var k = key.toString().toLowerCase();
    if (k === 'w') { keyW = true; }
    else if (k === 'a') { keyA = true; }
    else if (k === 's') { keyS = true; }
    else if (k === 'd') { keyD = true; }
    else if (k === '1') { teammateMode = 'follow'; }
    else if (k === '2') { teammateMode = 'hold'; }
    else if (k === '3') { 
        teammateMode = 'attack';
        teammateTarget.x = (mouseX - width/2) / currentZoom + camX;
        teammateTarget.y = (mouseY - height/2) / currentZoom + camY;
    }
};

var keyReleased = function() {
    var k = key.toString().toLowerCase();
    if (k === 'w') { keyW = false; }
    if (k === 'a') { keyA = false; }
    if (k === 's') { keyS = false; }
    if (k === 'd') { keyD = false; }
};

// --- Throwing Logic ---
var mousePressed = function() {
    if (gameOver || currentLevel >= levels.length) {
        resetGame();
        return;
    }
    
    var mouseWorldX = (mouseX - width/2) / currentZoom + camX;
    var mouseWorldY = (mouseY - height/2) / currentZoom + camY;
    
    var now = millis();
    if (now - lastThrowTime < grenadeReloadTime) { return; }
    
    var distFromCenter = dist(mouseX, mouseY, width/2, height/2);
    var maxDist = dist(0, 0, width/2, height/2);
    var throwSpeed = map(distFromCenter, 0, maxDist, minGrenadeSpeed, maxGrenadeSpeed);
    throwSpeed = constrain(throwSpeed, minGrenadeSpeed, maxGrenadeSpeed);

    var angle = atan2(mouseWorldY - playerY, mouseWorldX - playerX);
    var dirX = cos(angle);
    var dirY = sin(angle);

    var handOffset = playerSize * 0.8;
    
    var startX = playerX + dirX * handOffset;
    var startY = playerY + dirY * handOffset;
    
    var p = { 
        x: startX, y: startY, 
        dirX: dirX, dirY: dirY, 
        speed: throwSpeed,
        createdAt: now,
        rotation: 0,
        owner: 'player'
    };
    
    lastThrowTime = now; 
    projectiles.push(p);
};
var drawBouncyWalls = function() {
    for (var i = 0; i < bouncyWalls.length; i++) {
        var wall = bouncyWalls[i];
        stroke(0, 255, 255); strokeWeight(4); fill(100, 200, 255);
        rect(wall.x, wall.y, wall.w, wall.h, 5);
    }
};

    // This function is expected to be called by a Processing.js instance
    // which will set the canvas size.
    angleMode = "degrees";

    // Initialize colors
    colorBackground = color(42, 82, 36);
    colorGridLines = color(56, 110, 47);
    colorPlayerBody = color(194, 194, 194);
    colorPlayerHead = color(232, 232, 232);
    colorEnemyBody = color(186, 43, 43);
    colorEnemyHead = color(224, 88, 88);
    colorGrenadierBody = color(100, 100, 150);
    colorTeammateBody = color(100, 150, 100);
    colorWood = color(133, 94, 66);
    colorExplosive = color(219, 53, 53);
    colorBox = color(168, 122, 86);
    
    resetGame();


// --- Main Game Loop ---
var draw = function() {
    if (scene === 2){
    handleMovement();
    handleEntityCollisions();
    camX = lerp(camX, playerX, cameraLag);
    camY = lerp(camY, playerY, cameraLag);

    pushMatrix();
    translate(width/2, height/2);
    scale(currentZoom);
    translate(-camX, -camY);
    
    drawGridBackground();
    drawBoxes();
    handleProjectiles();
    handleEnemies();
    handleTeammates();
    handleExplosions();
    drawPlayer();
    drawBoxes();
    drawBreakableWalls();
drawBouncyWalls();
    popMatrix();
    
    drawHUD();
    
    checkLevelCompletion();
    }
    else if (scene === 3){
        background(69, 69, 69);
        fill(255, 255, 255);
        textSize(20);
        textAlign(LEFT);
        text("Welcome soldier,\nYou have been selected to lead an operation against the group\nknown as the \"Crazy Colonizers\", who want to colonize our great \ncountry. But remember, you canonly use grenades.\n\n\"Why?\" you ask.\n\nBecause I said so.\n\nWASD to move, mouse to throw grenades, and num keys for troop\ncommands. Remember, grenades you throw can hurt yourself and\nyour troops.\n\nClick to continue".substring(0, textX), 5, 50);
        textX += 0.5;
        if (mouseIsPressed === true){
            scene = 2;
        }
    }
    else {
           
 background(85, 166, 79);
 strokeWeight(3);
    stroke(82, 186, 63, 50);
    // Lines going down
    for (var i = 0; i <= 600;i += 40){
        line(600, i, 0, i);
    }
    for (var i = 0; i <= 600;i += 40){
        line(i, 600, i, 0);
    }
        pushMatrix();
        translate(90, 100);
        scale(0.6);
        fill(0, 0, 0);
        noStroke();
        // K
        rect(-100, -100, 17.5, 100);
        quad(-100, -70, -60, -100, -30, -100, -100, -45);
        quad(-100, -80, -30, 0, -60, 0, -90, -35);
        // H
        rect(0, -100, 20, 100);
        rect(30, -70, 50, 20);
        rect(60, -100, 20, 100);
        // A
        quad(110, 0, 130, -100, 150, -100, 130, 0);
        quad(180, 0, 130, -100, 150, -100, 200, 0);
        rect(125, -50, 25, 20);
        // N
        rect(230, -100, 20, 100);
        quad(250, -100, 330, 0, 311, 0, 250, -80);
        rect(310, -100, 20, 100);
        // O
        rect(350, -70, 5, 20);
        rect(350, -70, 20, 5);
        rect(370, -70, 5, 20);
        rect(350, -50, 25, 5);
        // F
        rect(380, -70, 5, 25);
        rect(380, -70, 20, 5);
        rect(380, -60, 20, 5);
        // D
        rect(410, -100, 15, 100);
        rect(410, -100, 50, 15);
        rect(460, -90, 15, 80);
        rect(410, -10, 50, 15);
        triangle(460, -90, 475, -90, 460, -100);
        triangle(460, -10, 475, -10, 460, 5);
        // U 
        rect(500, -100, 20, 105);
        rect(520, -10, 50, 15);
        rect(550, -100, 20, 105);
        // T
        rect(630, -100, 20, 105);
        rect(600, -100, 80, 20);
        // Y
        rect(730, -50, 20, 55);
        rect(702.5, -70, 75, 20);
        rect(702.5, -100, 20, 30);
        rect(757.5, -100, 20, 30);
        // G
        rect(180, 25, 30, 70);
        rect(180, 25, 90, 20);
        rect(240, 60, 40, 15);
        rect(250, 60, 30, 40);
        rect(180, 85, 100, 15);
        // W
        quad(410, 100, 380, 100, 420, 25, 450, 25);
        quad(410, 100, 380, 100, 350, 25, 380, 25);
        quad(350, 100, 320, 100, 350, 25, 380, 25);
        quad(350, 100, 320, 100, 280, 25, 310, 25);
        
        popMatrix();
        pushMatrix();
translate(165, 438); // Removed playerX, playerY
scale(3);
// Rotate toward mouse (removed dynamic angle calculation)
rotate(-40); // No rotation

// --- Weapon ---
drawWeapon(); // If you want to remove this too, just delete this line

// --- Body with armor ---
stroke(0);
strokeWeight(2);
fill(163, 117, 0); // Base armor color
ellipse(0, 0, 25, 25); // Removed playerSize

// --- Helmet ---
stroke(0);
fill(10, 115, 0); // Helmet color
ellipse(-5, 0, 25, 25); // Removed playerSize
fill(10, 102, 0);
arc(-5, 0, 25, 25, 180, 360);

// Helmet visor
fill(50, 150, 200);
rect(0, -4, 8, 8, 5); // Removed playerSize

popMatrix();
pushMatrix();
translate(401, 342); // Removed e.x, e.y
scale(3);
rotate(0); // Removed angleToTarget
strokeWeight(2);
stroke(40, 40, 40);

// Body
fill(163, 117, 0);
ellipse(0, 0, 25, 25); // Removed e.size

// Inner circle
fill(112, 112, 112);
ellipse(-5, 0, 25, 25); // Removed e.size * -0.2

// Extra detail
fill(50, 50, 50);

popMatrix();
pushMatrix();
translate(178, 297); 
scale(3);
// Removed t.x, t.y
rotate(17); // Removed angleToTarget
strokeWeight(2);
stroke(0, 0, 0);

// Body
fill(163, 117, 0);
ellipse(0, 0, 25, 25); // Removed t.size

// Helmet
fill(10, 196, 0);
ellipse(-5, 0, 25, 25); // Removed t.size * -0.2 and dynamic sizing

// Extra detail
fill(50, 50, 50);

popMatrix();
// Draw turret (static version)
pushMatrix();
translate(475, 500); // Removed e.x, e.y
scale(3);
rotate(-160); // Removed angleToTarget
strokeWeight(2);
stroke(80, 80, 80);

// Base
fill(100, 50, 50);
rect(-15, -15, 30, 30);

// Barrel
fill(150, 0, 0);
rect(0, -5, 20, 10);

popMatrix();

        fill(0, 0, 0);
        textAlign(CENTER);
        textSize(30);
        text("Click to Continue", 300, 550);
        
        noStroke();
        strokeWeight(100);
        fill(255, 0, 0, 255 -zoom);
        ellipse(300, 300, 1000, 1000);
        if (mouseIsPressed === true){
            scene = 3;
        }
        zoom += 10;
    }
};
