{
    // --- Game States & Stats ---
    var gameState = "START"; 
    var playerX = 200;
    var playerY = 200;
    var playerSize = 24; // Slightly smaller to fit through grid gaps easily
    var playerDir = "down";
    var playerSpeed = 3;
    
    var keys = [];
    var maxHP = 3;
    var currentHP = 3;
    var rupees = 0;
    var swordTimer = 0;
    var invincibilityTimer = 0;
    
    // --- Open World Tilemaps (10x10 Grid, 40px tiles) ---
    var TILE = 40;
    var worldX = 0;
    var worldY = 0;

    // 0 = Grass (Walkable), 1 = Tree/Wall (Solid)
    var map_start = [
        1,1,1,1,1,1,1,1,1,1,
        1,0,0,0,0,0,0,0,0,1,
        1,0,1,1,0,0,1,1,0,1,
        1,0,1,1,0,0,1,1,0,0, // Open on the right!
        1,0,0,0,0,0,0,0,0,0, 
        1,0,0,0,0,0,0,0,0,0,
        1,0,1,1,0,0,1,1,0,0, // Open on the right!
        1,0,1,1,0,0,1,1,0,1,
        1,0,0,0,0,0,0,0,0,1,
        1,1,1,1,1,1,1,1,1,1
    ];

    var map_east = [
        1,1,1,1,1,1,1,1,1,1,
        1,0,0,0,0,0,0,0,0,1,
        1,0,0,0,1,1,1,1,0,1,
        0,0,0,0,1,0,0,1,0,1, // Open on the left!
        0,0,0,0,1,0,0,1,0,1, 
        0,0,0,0,1,0,0,1,0,1,
        0,0,0,0,1,1,1,1,0,1, // Open on the left!
        1,0,0,0,0,0,0,0,0,1,
        1,0,0,0,0,0,0,0,0,1,
        1,1,1,1,1,1,1,1,1,1
    ];

    // Our "World" is an array of these map arrays [Row][Col]
    var overworld = [
        [map_start, map_east] 
    ];
    
    var currentMap = overworld[worldY][worldX];

    // --- Entity Arrays ---
    var enemies = [
        {x: 200, y: 150, hp: 2, wX: 0, wY: 0, speed: 0.5}, // Starts in map_start
        {x: 200, y: 200, hp: 3, wX: 1, wY: 0, speed: 1}    // Starts in map_east inside the box
    ];
    var items = []; 

    // --- Tilemap Math & Collision Helpers ---
    var getTile = function(x, y) {
        var col = floor(x / TILE);
        var row = floor(y / TILE);
        
        // If we check off-screen, treat it as walkable so we can transition screens
        if (col < 0 || col > 9 || row < 0 || row > 9) { return 0; } 
        
        var index = row * 10 + col;
        return currentMap[index];
    };

    var canMoveTo = function(newX, newY) {
        // Check the 4 corners of the player's bounding box against the grid
        var half = playerSize / 2;
        var topLeft = getTile(newX - half, newY - half);
        var topRight = getTile(newX + half, newY - half);
        var bottomLeft = getTile(newX - half, newY + half);
        var bottomRight = getTile(newX + half, newY + half);

        // If any of the 4 corners touch a '1' (solid), we can't move there
        if (topLeft === 1 || topRight === 1 || bottomLeft === 1 || bottomRight === 1) {
            return false;
        }
        return true;
    };

    // --- Drawing Functions ---
    var drawMap = function() {
        background(80, 150, 60); // Base grass color
        
        for (var i = 0; i < currentMap.length; i++) {
            var col = i % 10;
            var row = floor(i / 10);
            
            var x = col * TILE;
            var y = row * TILE;
            
            if (currentMap[i] === 1) {
                fill(0, 80, 0); // Dark green tree/bush
                rect(x, y, TILE, TILE);
                fill(0, 100, 0);
                ellipse(x + TILE/2, y + TILE/2, TILE-10, TILE-10);
            }
        }
    };

    var drawHUD = function() {
        fill(0, 0, 0, 150);
        rect(0, 0, width, 40);
        fill(255, 0, 0);
        for (var i = 0; i < maxHP; i++) {
            if (i < currentHP) { ellipse(20 + (i * 25), 20, 15, 15); } 
            else {
                noFill(); stroke(255, 0, 0); strokeWeight(2);
                ellipse(20 + (i * 25), 20, 15, 15); 
                noStroke(); fill(255, 0, 0);
            }
        }
        fill(0, 255, 0);
        rect(width - 80, 12, 10, 16);
        fill(255, 255, 255);
        textSize(16);
        text("x " + rupees, width - 60, 25);
    };

    var drawPlayer = function(x, y, dir) {
        if (invincibilityTimer > 0 && frameCount % 4 < 2) { return; }
        fill(0, 180, 0); 
        rect(x - playerSize/2, y - playerSize/2, playerSize, playerSize);
        fill(255, 200, 150); 
        rect(x - 8, y - 8, 16, 8);
        fill(0, 0, 0);
        if (dir === "down") { point(x - 4, y - 4); point(x + 4, y - 4); }
        if (dir === "left") { point(x - 6, y - 4); }
        if (dir === "right") { point(x + 6, y - 4); }
    };

    var drawSword = function(x, y, dir) {
        fill(200, 200, 200);
        if (dir === "up") { rect(x - 2, y - 35, 4, 25); }
        if (dir === "down") { rect(x - 2, y + 10, 4, 25); }
        if (dir === "left") { rect(x - 35, y - 2, 25, 4); }
        if (dir === "right") { rect(x + 10, y - 2, 25, 4); }
    };

    // --- Main Game Loop ---
    draw = function() {
        if (gameState === "START") {
            background(0, 0, 0); fill(255, 255, 255); textAlign(CENTER, CENTER);
            textSize(30); text("KHAN QUEST", width/2, height/3);
            textSize(15); text("Press SPACE to Start", width/2, height/2 + 30);
            return; 
        }
        if (gameState === "GAMEOVER") {
            background(150, 0, 0); fill(255, 255, 255); textAlign(CENTER, CENTER);
            textSize(30); text("GAME OVER", width/2, height/2);
            return;
        }

        drawMap();
        textAlign(LEFT, BASELINE);

        if (invincibilityTimer > 0) { invincibilityTimer--; }

        // 1. Movement against the Tilemap
        if (swordTimer === 0) {
            var nextX = playerX;
            var nextY = playerY;
            
            if (keys[UP]) { nextY -= playerSpeed; playerDir = "up"; }
            if (keys[DOWN]) { nextY += playerSpeed; playerDir = "down"; }
            if (keys[LEFT]) { nextX -= playerSpeed; playerDir = "left"; }
            if (keys[RIGHT]) { nextX += playerSpeed; playerDir = "right"; }
            
            if (canMoveTo(nextX, playerY)) { playerX = nextX; }
            if (canMoveTo(playerX, nextY)) { playerY = nextY; }
        }

        // 2. Open World Screen Transitions
        var changedRoom = false;
        if (playerX > width && worldX < overworld[0].length - 1) { playerX = 10; worldX++; changedRoom = true; } 
        if (playerX < 0 && worldX > 0) { playerX = width - 10; worldX--; changedRoom = true; }
        if (playerY > height && worldY < overworld.length - 1) { playerY = 10; worldY++; changedRoom = true; }
        if (playerY < 0 && worldY > 0) { playerY = height - 10; worldY--; changedRoom = true; }
        
        if (changedRoom) {
            currentMap = overworld[worldY][worldX];
            items = []; // Clear ground loot on room swap
        }

        // 3. Loot
        for (var i = items.length - 1; i >= 0; i--) {
            var itm = items[i];
            if (itm.wX === worldX && itm.wY === worldY) {
                if (itm.type === "rupee") { fill(0, 255, 0); rect(itm.x, itm.y, 10, 16); } 
                else if (itm.type === "heart") { fill(255, 0, 0); ellipse(itm.x + 5, itm.y + 5, 12, 12); }
                
                if (dist(playerX, playerY, itm.x + 5, itm.y + 5) < 20) {
                    if (itm.type === "rupee") { rupees++; }
                    if (itm.type === "heart" && currentHP < maxHP) { currentHP++; }
                    items.splice(i, 1); 
                }
            }
        }

        // 4. Combat
        if (swordTimer > 0) {
            drawSword(playerX, playerY, playerDir);
            swordTimer--;
        }

        // 5. Enemies (Tilemap collision included!)
        for (var i = 0; i < enemies.length; i++) {
            var e = enemies[i];
            if (e.wX === worldX && e.wY === worldY && e.hp > 0) {
                fill(200, 0, 0);
                ellipse(e.x, e.y, 25, 25);
                
                // Enemies now also respect tilemap collisions!
                if (e.x < playerX && canMoveTo(e.x + e.speed, e.y)) { e.x += e.speed; } 
                if (e.x > playerX && canMoveTo(e.x - e.speed, e.y)) { e.x -= e.speed; }
                if (e.y < playerY && canMoveTo(e.x, e.y + e.speed)) { e.y += e.speed; } 
                if (e.y > playerY && canMoveTo(e.x, e.y - e.speed)) { e.y -= e.speed; }
                
                if (swordTimer === 14 && dist(playerX, playerY, e.x, e.y) < 45) {
                    e.hp--;
                    e.x += (e.x - playerX) * 0.5; e.y += (e.y - playerY) * 0.5;
                    if (e.hp <= 0) {
                        var r = random(0, 10);
                        if (r > 5) { items.push({x: e.x, y: e.y, type: "rupee", wX: worldX, wY: worldY}); }
                        else if (r > 2) { items.push({x: e.x, y: e.y, type: "heart", wX: worldX, wY: worldY}); }
                    }
                }
                
                if (invincibilityTimer === 0 && dist(playerX, playerY, e.x, e.y) < 25) {
                    currentHP--; invincibilityTimer = 60; 
                    if (currentHP <= 0) { gameState = "GAMEOVER"; }
                }
            }
        }

        drawPlayer(playerX, playerY, playerDir);
        drawHUD();
    };

    // --- Input Handling ---
    keyPressed = function() {
        keys[keyCode] = true; 
        if (gameState === "START" && keyCode === 32) { gameState = "PLAY"; } 
        else if (gameState === "PLAY" && keyCode === 32 && swordTimer === 0) { swordTimer = 15; }
    };

    keyReleased = function() {
        keys[keyCode] = false; 
    };
}