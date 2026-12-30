// --- Color Palette ---
var colorBackground = color(42, 82, 36);
var colorGridLines = color(56, 110, 47);
var colorPlayerBody = color(194, 194, 194);
var colorPlayerHead = color(232, 232, 232);
var colorPlayerWeapon = color(99, 102, 106);
var colorWood = color(133, 94, 66);
var colorExplosive = color(219, 53, 53);
var colorBox = color(168, 122, 86);
var colorFrost = color(125, 203, 224);
var colorFire = color(224, 131, 43);

// --- Game Objects ---
var projectiles = [];
var explosions = [];
var boxes = [];
var towers = [];
var buildings = [];
// Troops array is declared but will be used in a future update
// var troops = []; 

// --- Player & Camera ---
var playerX = 200;
var playerY = 200;
var playerBaseSpeed = 3;
var playerSize = 25;
var camX = playerX;
var camY = playerY;
var cameraLag = 0.08;

// --- Game State ---
var isBuildMode = false;
var buildCategory = 'none'; // 'towers', 'buildings', 'troops'
var buildSelection = 1; // 1, 2, 3...

// --- Weapon & Camera Zoom ---
var currentWeapon = 1;
var currentZoom = 1.0;
var targetZoom = 1.0;
var zoomSpeed = 0.05;

// --- Cooldowns & Speed Modifiers ---
var lastShotTime = 0;
var weaponCooldowns = {
    1: 500,  2: 700,  3: 800, 4: 1200, 5: 1500, 6: 1000
};
var weaponSpeedModifiers = {
    1: 1.1,  // Sword (Fast)
    2: 1.0,  // Bow
    3: 0.85, // Hammer (Slow)
    4: 0.7,  // Sniper (Very Slow)
    5: 0.6,  // Rocket Launcher (Very Slow)
    6: 1.0   // Grenades
};

// --- Input State ---
var keyW = false, keyA = false, keyS = false, keyD = false;

// --- Setup Function (runs once) ---
var setup = function() {
    angleMode = "degrees";
    boxes.push({ x: 300, y: 150, w: 150, h: 40 });
    boxes.push({ x: 500, y: 400, w: 50,  h: 120 });
    boxes.push({ x: -100, y: 200, w: 50, h: 200 });
};
setup();

// --- Key Handlers ---
var keyPressed = function() {
    var k = key.toString().toLowerCase();
    if (k === 'w') { keyW = true; }
    if (k === 'a') { keyA = true; }
    if (k === 's') { keyS = true; }
    if (k === 'd') { keyD = true; }
    
    // Escape key to exit build mode
    if (keyCode === 27) { // 27 is the escape key
        isBuildMode = false;
    }

    // Number keys 1-6 for weapons (exits build mode)
    if (keyCode >= 49 && keyCode <= 54) {
        if (isBuildMode) {
             // Allow number keys for build selection if in build mode
            buildSelection = keyCode - 48;
        } else {
            currentWeapon = keyCode - 48;
            targetZoom = (currentWeapon === 4) ? 0.7 : 1.0;
        }
    }
    
    // Toggle Keys for build mode categories
    if (k === 't') {
        if (isBuildMode && buildCategory === 'towers') {
            isBuildMode = false;
        } else {
            isBuildMode = true;
            buildCategory = 'towers';
            buildSelection = 1;
        }
    }
    if (k === 'b') {
        if (isBuildMode && buildCategory === 'buildings') {
            isBuildMode = false;
        } else {
            isBuildMode = true;
            buildCategory = 'buildings';
            buildSelection = 1;
        }
    }
};

var keyReleased = function() {
    var k = key.toString().toLowerCase();
    if (k === 'w') { keyW = false; }
    if (k === 'a') { keyA = false; }
    if (k === 's') { keyS = false; }
    if (k === 'd') { keyD = false; }
};

// --- Collision Detection ---
var checkCollision = function(rect1, rect2) {
    return (rect1.x < rect2.x + rect2.w &&
            rect1.x + rect1.w > rect2.x &&
            rect1.y < rect2.y + rect2.h &&
            rect1.y + rect1.h > rect2.y);
};

// --- Player Movement ---
var handleMovement = function() {
    var velX = 0;
    var velY = 0;
    
    var speedModifier = weaponSpeedModifiers[currentWeapon] || 1.0;
    var currentPlayerSpeed = playerBaseSpeed * speedModifier;

    if (keyA) { velX -= currentPlayerSpeed; }
    if (keyD) { velX += currentPlayerSpeed; }
    if (keyW) { velY -= currentPlayerSpeed; }
    if (keyS) { velY += currentPlayerSpeed; }
    
    var playerHalf = playerSize / 2;
    var isColliding;

    var nextXRect = { x: playerX + velX - playerHalf, y: playerY - playerHalf, w: playerSize, h: playerSize };
    isColliding = false;
    for (var i = 0; i < boxes.length; i++) {
        if (checkCollision(nextXRect, boxes[i])) { isColliding = true; break; }
    }
    if (!isColliding) { playerX += velX; }

    var nextYRect = { x: playerX - playerHalf, y: playerY + velY - playerHalf, w: playerSize, h: playerSize };
    isColliding = false;
    for (var i = 0; i < boxes.length; i++) {
        if (checkCollision(nextYRect, boxes[i])) { isColliding = true; break; }
    }
    if (!isColliding) { playerY += velY; }
};

// --- Build Placement Logic ---
var placeItem = function(worldX, worldY) {
    if (buildCategory === 'towers') {
        var newTower = { x: worldX, y: worldY, cooldown: 0 };
        if (buildSelection === 1) { newTower.type = 'Normal'; }
        else if (buildSelection === 2) { newTower.type = 'Fire'; }
        else if (buildSelection === 3) { newTower.type = 'Frost'; }
        else { return; } // Invalid selection
        towers.push(newTower);
    } else if (buildCategory === 'buildings') {
        var newBuilding = { x: worldX, y: worldY };
        if (buildSelection === 1) { newBuilding.type = 'Command Center'; newBuilding.w = 80; newBuilding.h = 80; }
        else if (buildSelection === 2) { newBuilding.type = 'Barracks'; newBuilding.w = 60; newBuilding.h = 80; }
        else if (buildSelection === 3) { newBuilding.type = 'Archery Range'; newBuilding.w = 70; newBuilding.h = 60;}
        else { return; }
        buildings.push(newBuilding);
    }
    // Logic for placing troops would go here
};

// --- Shooting / Placing Logic ---
var mousePressed = function() {
    var mouseWorldX = (mouseX - width/2) / currentZoom + camX;
    var mouseWorldY = (mouseY - height/2) / currentZoom + camY;
    
    if (isBuildMode) {
        placeItem(mouseWorldX, mouseWorldY);
        return;
    }

    var now = millis();
    var cooldown = weaponCooldowns[currentWeapon] || 500;
    if (now - lastShotTime < cooldown) { return; }
    
    var angle = atan2(mouseWorldY - playerY, mouseWorldX - playerX);
    var dirX = cos(angle);
    var dirY = sin(angle);

    var weaponLength = 0;
    switch(currentWeapon) {
        case 2: weaponLength = playerSize * 1.5; break;
        case 4: weaponLength = playerSize * 2.9; break;
        case 5: weaponLength = playerSize * 2.1; break;
        case 6: weaponLength = playerSize * 0.8; break;
        default: weaponLength = playerSize * 0.5; break;
    }
    
    var startX = playerX + dirX * weaponLength;
    var startY = playerY + dirY * weaponLength;

    var p = { x: startX, y: startY, dirX: dirX, dirY: dirY, type: currentWeapon, angle: angle };

    switch (currentWeapon) {
        case 2: p.speed = 10; break;
        case 4: p.speed = 20; break;
        case 5: p.speed = 8; break;
        case 6:
            p.speed = 8; // Increased initial speed
            p.createdAt = millis();
            p.rotation = 0;
            break;
        default: p.speed = 0; break;
    }
    
    lastShotTime = now; 
    if (p.speed > 0) { projectiles.push(p); }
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
    for (var i = projectiles.length - 1; i >= 0; i--) {
        var p = projectiles[i];
        var prevX = p.x, prevY = p.y;
        
        // Grenade specific physics
        if (p.type === 6) {
            p.speed *= 0.985; // Friction/drag
            p.rotation += p.speed; // Spin faster at higher speeds
        }

        p.x += p.dirX * p.speed;
        p.y += p.dirY * p.speed;
        
        var projectileHitbox = {x: p.x-2, y: p.y-2, w: 5, h: 5};
        var hasCollided = false;

        for (var j = 0; j < boxes.length; j++) {
            if (checkCollision(projectileHitbox, boxes[j])) {
                hasCollided = true;
                if (p.type === 6) { 
                    p.x = prevX; p.y = prevY;
                    var horizontalHitbox = {x: p.x + p.dirX*p.speed, y: p.y, w:5,h:5};
                    if (checkCollision(horizontalHitbox, boxes[j])) { p.dirX *= -1; }
                    var verticalHitbox = {x: p.x, y: p.y + p.dirY*p.speed, w:5,h:5};
                    if (checkCollision(verticalHitbox, boxes[j])) { p.dirY *= -1; }
                    p.speed *= 0.8;
                } else { projectiles.splice(i, 1); }
                break;
            }
        }
        if (hasCollided && p.type !== 6) { continue; }

        if (p.type === 6 && (millis() - p.createdAt > 5000 || p.speed < 0.1)) {
            explosions.push({ x: p.x, y: p.y, r: 0, maxR: 70, timer: 20 });
            projectiles.splice(i, 1);
            continue;
        }

        var border = 500;
        if (p.x < camX - border || p.x > camX + border || p.y < camY - border || p.y > camY + border) {
            projectiles.splice(i, 1);
        }
    }
    
    // Draw Projectiles
    for (var i = 0; i < projectiles.length; i++) {
        var p = projectiles[i];
        pushMatrix();
        translate(p.x, p.y);
        noStroke();
        
        switch (p.type) {
            case 2: // Arrow
                rotate(p.angle);
                fill(colorWood); rect(-10, -1.5, 20, 3);
                fill(200, 200, 200); triangle(10, 0, 5, -4, 5, 4);
                break;
            case 4: // Sniper Bullet
                rotate(p.angle);
                fill(255, 223, 0); rect(-10, -1, 20, 2);
                break;
            case 5: // Rocket
                rotate(p.angle);
                fill(120, 120, 120); rect(-12, -4, 24, 8, 2);
                fill(colorExplosive); triangle(12, 0, 8, -4, 8, 4);
                break;
            case 6: // Grenade
                rotate(p.rotation); 
                fill(colorBackground); stroke(40, 40, 40); strokeWeight(2);
                ellipse(0, 0, 15, 15);
                fill(120, 120, 120); noStroke();
                rect(-3, -10, 6, 4);
                break;
            default:
                fill(255, 255, 0); ellipse(0, 0, 8, 8);
                break;
        }
        popMatrix();
    }
};

var handleExplosions = function() {
    for (var i = explosions.length - 1; i >= 0; i--) {
        var e = explosions[i];
        e.r = lerp(e.r, e.maxR, 0.2);
        e.timer--;
        noStroke();
        fill(colorExplosive, 255 * (e.timer / 20));
        ellipse(e.x, e.y, e.r*2, e.r*2);
        if (e.timer <= 0) { explosions.splice(i, 1); }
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
    stroke(40, 40, 40); strokeWeight(2);
    switch (currentWeapon) {
        case 1: fill(colorPlayerWeapon); rect(playerSize*0.4, -4, playerSize, 8, 3); break;
        case 2: 
            noFill();
            stroke(colorWood);
            arc(playerSize*0.2,0,playerSize,playerSize*1.5,-90,90);
            stroke(200, 200, 200);
            line(playerSize * 0.2, -playerSize * 0.75, playerSize * 0.2, playerSize * 0.75);
            fill(200,200,200);
            line(playerSize*0.2,0,playerSize*1.5,0); triangle(playerSize*1.5,0,playerSize*1.2,-4,playerSize*1.2,4);
            break;
        case 3: 
            fill(colorWood); rect(playerSize*0.4,-4,playerSize,8,2);
            fill(colorPlayerWeapon); rect(playerSize*1.2,-12,25,25,3);
            break;
        case 4: 
            fill(colorPlayerWeapon); rect(playerSize*0.4,-3,playerSize*2.5,6,3);
            fill(80,80,80); rect(playerSize*0.6,-6,20,3);
            break;
        case 5: 
            fill(colorBackground); rect(playerSize*0.3,-8,playerSize*1.8,16,4);
            fill(colorExplosive); triangle(playerSize*2.1,0,playerSize*1.8,-8,playerSize*1.8,8);
            break;
        case 6: 
            fill(colorBackground); ellipse(playerSize*0.6,0,15,15);
            fill(120,120,120); rect(playerSize*0.6-3,-10,6,4);
            break;
    }
};

var drawPlayer = function() {
    pushMatrix();
    translate(playerX, playerY);
    var angle = atan2((mouseY-height/2)/currentZoom+camY - playerY, (mouseX-width/2)/currentZoom+camX - playerX);
    rotate(angle);
    if (!isBuildMode) { drawWeapon(); }
    strokeWeight(2); stroke(40, 40, 40);
    fill(colorPlayerBody); ellipse(0, 0, playerSize, playerSize);
    fill(colorPlayerHead); ellipse(playerSize*0.2, 0, playerSize*0.8, playerSize*0.8);
    popMatrix();
};

var drawTowers = function() {
    for(var i=0; i < towers.length; i++) {
        var t = towers[i];
        pushMatrix();
        translate(t.x, t.y);
        stroke(40,40,40); strokeWeight(2);
        fill(colorWood);
        rect(-15, -15, 30, 30, 4); // Base
        if (t.type === 'Normal') { fill(150, 150, 150); }
        else if (t.type === 'Fire') { fill(colorFire); }
        else if (t.type === 'Frost') { fill(colorFrost); }
        ellipse(0, 0, 20, 20); // Top
        popMatrix();
    }
};

var drawBuildings = function() {
    for(var i=0; i < buildings.length; i++) {
        var b = buildings[i];
        stroke(40,40,40); strokeWeight(3);
        fill(colorWood);
        rect(b.x - b.w/2, b.y - b.h/2, b.w, b.h, 5);
        fill(colorBox);
        if (b.type === 'Command Center') { rect(b.x-5, b.y-b.h/2-10, 10, 10); }
        else if (b.type === 'Barracks') { triangle(b.x, b.y-b.h/2-10, b.x-10, b.y-b.h/2, b.x+10, b.y-b.h/2); }
    }
};

var drawBuildPreview = function() {
    if (!isBuildMode) { return; }
    var worldX = (mouseX-width/2)/currentZoom+camX;
    var worldY = (mouseY-height/2)/currentZoom+camY;
    pushMatrix();
    translate(worldX, worldY);
    if (buildCategory === 'towers') {
        noFill();
        stroke(255,255,255,150); strokeWeight(2);
        rect(-15,-15,30,30,4);
        // Preview color based on selection
        if (buildSelection === 1) { fill(150, 150, 150, 150); }
        else if (buildSelection === 2) { fill(colorFire, 150); }
        else if (buildSelection === 3) { fill(colorFrost, 150); }
        ellipse(0,0,20,20);
    } else if (buildCategory === 'buildings') {
        var w=0, h=0;
        if(buildSelection === 1) { w=80; h=80; }
        else if(buildSelection === 2) { w=60; h=80; }
        else if(buildSelection === 3) { w=70; h=60; }
        stroke(255,255,255,150); strokeWeight(2); noFill();
        rect(-w/2, -h/2, w, h, 5);
    }
    popMatrix();
};

var drawHUD = function() {
    if (!isBuildMode) { return; }
    
    fill(255, 255, 255, 200);
    textSize(16);
    textAlign(LEFT, TOP);
    
    var categoryText = buildCategory.charAt(0).toUpperCase() + buildCategory.slice(1);
    text("Build Mode: " + categoryText, 10, 10);
    
    var selectionText = "";
    var optionsText = "";
    if (buildCategory === 'towers') {
        optionsText = "1: Normal | 2: Fire | 3: Frost";
        if (buildSelection === 1) { selectionText = "Selected: Normal Tower"; }
        else if (buildSelection === 2) { selectionText = "Selected: Fire Tower"; }
        else if (buildSelection === 3) { selectionText = "Selected: Frost Tower"; }
    } else if (buildCategory === 'buildings') {
        optionsText = "1: Command Center | 2: Barracks | 3: Archery Range";
        if (buildSelection === 1) { selectionText = "Selected: Command Center"; }
        else if (buildSelection === 2) { selectionText = "Selected: Barracks"; }
        else if (buildSelection === 3) { selectionText = "Selected: Archery Range"; }
    }
    
    textSize(14);
    text(optionsText, 10, 30);
    text(selectionText, 10, 50);
    
    textSize(12);
    text("Click to place. Press '" + buildCategory.charAt(0) + "' or Esc to exit.", 10, 70);
};

// --- Main Game Loop ---
var draw = function() {
    handleMovement();
    camX = lerp(camX, playerX, cameraLag);
    camY = lerp(camY, playerY, cameraLag);
    currentZoom = lerp(currentZoom, targetZoom, zoomSpeed);

    pushMatrix();
    translate(width/2, height/2);
    scale(currentZoom);
    translate(-camX, -camY);
    
    drawGridBackground();
    drawBoxes();
    drawTowers();
    drawBuildings();
    handleProjectiles();
    handleExplosions();
    drawPlayer();
    drawBuildPreview();
    
    popMatrix();
    
    drawHUD();
};

