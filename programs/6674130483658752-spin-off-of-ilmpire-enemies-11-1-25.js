// --- Color Palette ---
var colorBackground = color(42, 82, 36);
var colorGridLines = color(56, 110, 47);
var colorPlayerBody = color(247, 45, 146);
var colorPlayerHead = color(252, 221, 148);
var colorPlayerWeapon = color(99, 102, 106);
var colorWood = color(133, 94, 66);
var colorExplosive = color(219, 53, 53);
var colorBox = color(168, 122, 86);
var colorFrost = color(125, 203, 224);
var colorFire = color(224, 131, 43);
var colorTroop = color(80, 130, 220);
var colorArcher = color(40, 180, 100);
var colorInvalidPlacement = color(255, 0, 0, 150);

// --- Game Objects ---
var projectiles = [];
var explosions = [];
var boxes = [];
var towers = [];
var buildings = [];
var troops = []; 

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
var isCommandMode = false;
var troopTargetX = -1;
var troopTargetY = -1;
var buildCategory = 'none'; // 'towers', 'buildings'
var buildSelection = 1; // 1, 2, 3...
var selectedTroopGroup = 'all';

// --- Weapon & Camera Zoom ---
var currentWeapon = 1;
var currentZoom = 1.0;
var targetZoom = 1.0;
var zoomSpeed = 0.05;
var autoZoom = [false, [0.5, 2]];
// --- Cooldowns & Speed Modifiers ---
var lastShotTime = 0;
var weaponCooldowns = { 1: 500,  2: 700,  3: 800, 4: 1200, 5: 1500, 6: 1000 };
var weaponSpeedModifiers = { 1: 1.1, 2: 1.0, 3: 0.85, 4: 0.7, 5: 0.6, 6: 1.0 };
var arrowNotchArray = [0, -25];

// --- Input State ---
var keyW = false, keyA = false, keyS = false, keyD = false;
var shiftPressed = false;

// --- Setup Function (runs once) ---
var setup = function() {
    angleMode = "degrees";
    // All objects now use CENTER coordinates
    boxes.push({ x: 375, y: 170, w: 150, h: 40 }); // formerly 300, 150
    boxes.push({ x: 525, y: 460, w: 50,  h: 120 }); // formerly 500, 400
    boxes.push({ x: -75, y: 300, w: 50, h: 200 });  // formerly -100, 200
};
setup();

// --- Key Handlers ---
var keyPressed = function() {
    if (keyCode === 16) { shiftPressed = true; }
    
    var k = key.toString().toLowerCase();
    if (k === 'w') { keyW = true; }
    if (k === 'a') { keyA = true; }
    if (k === 's') { keyS = true; }
    if (k === 'd') { keyD = true; }
    if (k === 'q') { targetZoom = min(targetZoom + zoomSpeed, autoZoom[1][1]); }
    if (k === 'e') { targetZoom = max(targetZoom - zoomSpeed, autoZoom[1][0]); }
    
    if (keyCode === 27) { isBuildMode = false; isCommandMode = false; }

    if (keyCode >= 48 && keyCode <= 57) { // 0-9 keys
        var num = keyCode - 48;
        if (shiftPressed) {
            if (num === 0) { selectedTroopGroup = 'all'; }
            else { selectedTroopGroup = num; }
        } else {
            if (isBuildMode) { buildSelection = num; } 
            else if (num > 0 && num < 7) {
                isCommandMode = false;
                currentWeapon = num;
                if (autoZoom[0]) {
                    targetZoom = (currentWeapon === 4) ? 0.7 : 1.0;
                }
            }
        }
    }
    
    var toggleBuild = function(category) {
        isCommandMode = false;
        if (isBuildMode && buildCategory === category) { isBuildMode = false; } 
        else {
            isBuildMode = true;
            buildCategory = category;
            buildSelection = 1;
        }
    };
    
    if (k === 't') { toggleBuild('towers'); }
    if (k === 'b') { toggleBuild('buildings'); }
    if (k === 'c') {
        isBuildMode = false;
        isCommandMode = !isCommandMode;
    }
    
    if (keyCode === 13 && isCommandMode) { // Enter key
        var mouseWorldX = (mouseX - width / 2) / currentZoom + camX;
        var mouseWorldY = (mouseY - height / 2) / currentZoom + camY;
        for (var i = 0; i < troops.length; i++) {
            var t = troops[i];
            if (selectedTroopGroup === 'all' || t.group === selectedTroopGroup) {
                t.targetX = mouseWorldX;
                t.targetY = mouseWorldY;
            }
        }
    }
};

var keyReleased = function() {
    if (keyCode === 16) { shiftPressed = false; }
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

// --- Player & Troop Movement ---
var handleMovementFor = function(entity, speed) {
    var velX = 0, velY = 0;
    
    if(entity.isPlayer) {
        if (keyA) { velX -= speed; }
        if (keyD) { velX += speed; }
        if (keyW) { velY -= speed; }
        if (keyS) { velY += speed; }
    } else { // Troop movement
        if(dist(entity.x, entity.y, entity.targetX, entity.targetY) > 5) {
            var angle = atan2(entity.targetY - entity.y, entity.targetX - entity.x);
            velX = cos(angle) * speed;
            velY = sin(angle) * speed;
            entity.rotation = angle;
        }
    }

    var halfSize = entity.size / 2;
    var collidables = boxes.concat(towers).concat(buildings);

    var nextXRect = { x: entity.x + velX - halfSize, y: entity.y - halfSize, w: entity.size, h: entity.size };
    var isCollidingX = false;
    for (var i = 0; i < collidables.length; i++) {
        var c = collidables[i];
        var cHitbox = { x: c.x - c.w/2, y: c.y - c.h/2, w: c.w, h: c.h };
        if (checkCollision(nextXRect, cHitbox)) { isCollidingX = true; break; }
    }
    if (!isCollidingX) { entity.x += velX; }

    var nextYRect = { x: entity.x - halfSize, y: entity.y + velY - halfSize, w: entity.size, h: entity.size };
    var isCollidingY = false;
    for (var i = 0; i < collidables.length; i++) {
        var c = collidables[i];
        var cHitbox = { x: c.x - c.w/2, y: c.y - c.h/2, w: c.w, h: c.h };
        if (checkCollision(nextYRect, cHitbox)) { isCollidingY = true; break; }
    }
    if (!isCollidingY) { entity.y += velY; }
};

// --- Build Placement & Collision Check ---
var isAreaClear = function(rect) {
    var allObjects = boxes.concat(towers).concat(buildings);
    for(var i=0; i < allObjects.length; i++) {
        var obj = allObjects[i];
        var objHitbox = { x: obj.x - obj.w/2, y: obj.y - obj.h/2, w: obj.w, h: obj.h };
        if(checkCollision(rect, objHitbox)) { return false; }
    }
    return true;
};

var placeItem = function(worldX, worldY) {
    if (buildCategory === 'towers') {
        var newTower = { x: worldX, y: worldY, w: 30, h: 30, lastSpawnTime: millis() };
        if (!isAreaClear({x: worldX - 15, y: worldY - 15, w: 30, h: 30})) { return; }
        if (buildSelection === 1) { newTower.type = 'Normal'; }
        else if (buildSelection === 2) { newTower.type = 'Fire'; }
        else if (buildSelection === 3) { newTower.type = 'Frost'; }
        else { return; }
        towers.push(newTower);
    } else if (buildCategory === 'buildings') {
        var newBuilding = { x: worldX, y: worldY, lastSpawnTime: millis() };
        if (buildSelection === 1) { newBuilding.w=60; newBuilding.h=80; newBuilding.type='Barracks'; }
        else if (buildSelection === 2) { newBuilding.w=70; newBuilding.h=60; newBuilding.type='Archery Range'; }
        else { return; }
        if (!isAreaClear({x: worldX - newBuilding.w/2, y: worldY - newBuilding.h/2, w:newBuilding.w, h:newBuilding.h})) { return; }
        buildings.push(newBuilding);
    }
};

// --- Shooting / Placing / Commanding Logic ---
var mousePressed = function() {
    var mouseWorldX = (mouseX - width/2) / currentZoom + camX;
    var mouseWorldY = (mouseY - height/2) / currentZoom + camY;
    
    if (isBuildMode) { placeItem(mouseWorldX, mouseWorldY); return; }
    if (isCommandMode) {
        for(var i=0; i<troops.length; i++) {
            var t = troops[i];
            if (selectedTroopGroup === 'all' || t.group === selectedTroopGroup) {
                t.targetX = mouseWorldX;
                t.targetY = mouseWorldY;
            }
        }
        return;
    }

    var now = millis();
    if (now - lastShotTime < (weaponCooldowns[currentWeapon] || 500)) { return; }
    
    var angle = atan2(mouseWorldY - playerY, mouseWorldX - playerX);
    var dirX = cos(angle), dirY = sin(angle);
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
        case 2: p.speed = 10; arrowNotchArray[0] = arrowNotchArray[1]; break;
        case 4: p.speed = 20; break;
        case 5: p.speed = 8; break;
        case 6: p.speed = 8; p.createdAt = millis(); p.rotation = 0; break;
        default: p.speed = 0; break;
    }
    lastShotTime = now; 
    if (p.speed > 0) { projectiles.push(p); }
};

// --- Troop Production ---
var handleTroopProduction = function() {
    var getSpawnPoint = function(building) {
        var spawnX, spawnY;
        var troopSpawnOffset = 10; // How far from the building to spawn
        var side = floor(random(0, 4)); // 0: top, 1: right, 2: bottom, 3: left

        if (side === 0) { // Top
            spawnX = building.x + random(-building.w / 2, building.w / 2);
            spawnY = building.y - building.h / 2 - troopSpawnOffset;
        } else if (side === 1) { // Right
            spawnX = building.x + building.w / 2 + troopSpawnOffset;
            spawnY = building.y + random(-building.h / 2, building.h / 2);
        } else if (side === 2) { // Bottom
            spawnX = building.x + random(-building.w / 2, building.w / 2);
            spawnY = building.y + building.h / 2 + troopSpawnOffset;
        } else { // Left
            spawnX = building.x - building.w / 2 - troopSpawnOffset;
            spawnY = building.y + random(-building.h / 2, building.h / 2);
        }
        return {x: spawnX, y: spawnY};
    };

    // From Towers
    for(var i=0; i<towers.length; i++) {
        var t = towers[i];
        if(millis() - t.lastSpawnTime > 5000) {
            var troopType = 'Soldier'; // Could be based on t.type
            var spawnPoint = getSpawnPoint(t);
            troops.push({
                x: spawnPoint.x, y: spawnPoint.y, size: 15, type: troopType, rotation: 0, group: 3,
                targetX: troopTargetX === -1 ? spawnPoint.x : troopTargetX,
                targetY: troopTargetY === -1 ? spawnPoint.y : troopTargetY
            });
            t.lastSpawnTime = millis();
        }
    }
    
    // From Buildings
    for(var i=0; i<buildings.length; i++) {
        var b = buildings[i];
        if(millis() - b.lastSpawnTime > 5000) {
            var troopType, troopGroup;
            if (b.type === 'Barracks') { troopType = 'Soldier'; troopGroup = 1; }
            else if (b.type === 'Archery Range') { troopType = 'Archer'; troopGroup = 2; }
            else { continue; }
            
            var spawnPoint = getSpawnPoint(b);
            
            troops.push({
                x: spawnPoint.x, y: spawnPoint.y, size: 15, type: troopType, rotation: 0, group: troopGroup,
                targetX: troopTargetX === -1 ? spawnPoint.x : troopTargetX,
                targetY: troopTargetY === -1 ? spawnPoint.y : troopTargetY
            });
            b.lastSpawnTime = millis();
        }
    }
};

// --- Drawing & Logic Functions ---
var drawBoxes = function() {
    for (var i = 0; i < boxes.length; i++) {
        var box = boxes[i];
        stroke(colorWood); strokeWeight(4); fill(colorBox);
        rect(box.x - box.w/2, box.y - box.h/2, box.w, box.h, 5);
    }
};

var handleProjectiles = function() {
    var collidables = boxes.concat(towers).concat(buildings);
    for (var i = projectiles.length - 1; i >= 0; i--) {
        var p = projectiles[i];
        var prevX = p.x, prevY = p.y;
        if (p.type === 6) { p.speed *= 0.985; p.rotation += p.speed; }
        p.x += p.dirX * p.speed; p.y += p.dirY * p.speed;
        var projectileHitbox = {x: p.x-2, y: p.y-2, w: 5, h: 5};
        var hasCollided = false;
        for (var j = 0; j < collidables.length; j++) {
            var c = collidables[j];
            var cHitbox = { x: c.x - c.w/2, y: c.y - c.h/2, w: c.w, h: c.h };
            if (checkCollision(projectileHitbox, cHitbox)) {
                hasCollided = true;
                if (p.type === 6) { 
                    p.x = prevX; p.y = prevY;
                    var hHitbox = {x: p.x + p.dirX*p.speed, y: p.y, w:5, h:5};
                    if(checkCollision(hHitbox, cHitbox)) { p.dirX *= -1; }
                    var vHitbox = {x: p.x, y: p.y + p.dirY*p.speed, w:5, h:5};
                    if(checkCollision(vHitbox, cHitbox)) { p.dirY *= -1; }
                    p.speed *= 0.8;
                } else { projectiles.splice(i, 1); }
                break;
            }
        }
        if (hasCollided && p.type !== 6) { continue; }
        if (p.type === 6 && (millis()-p.createdAt > 5000 || p.speed < 0.1)) {
            explosions.push({ x: p.x, y: p.y, r: 0, maxR: 70, timer: 20 });
            projectiles.splice(i, 1);
            continue;
        }
        var border = 500;
        if (p.x<camX-border||p.x>camX+border||p.y<camY-border||p.y>camY+border) {
            projectiles.splice(i, 1);
        }
    }
};

var drawProjectiles = function() {
    for (var i = 0; i < projectiles.length; i++) {
        var p = projectiles[i];
        pushMatrix();
        translate(p.x, p.y);
        noStroke();
        switch (p.type) {
            case 2: rotate(p.angle); fill(colorWood); rect(-10,-1.5,20,3); fill(200,200,200); triangle(10,0,5,-4,5,4); break;
            case 4: rotate(p.angle); fill(255,223,0); rect(-10,-1,20,2); break;
            case 5: rotate(p.angle); fill(120,120,120); rect(-12,-4,24,8,2); fill(colorExplosive); triangle(12,0,8,-4,8,4); break;
            case 6: rotate(p.rotation); fill(colorBackground); stroke(40,40,40); strokeWeight(2); ellipse(0,0,15,15); fill(120,120,120); noStroke(); rect(-3,-10,6,4); break;
            default: fill(255,255,0); ellipse(0,0,8,8); break;
        }
        popMatrix();
    }
};

var handleExplosions = function() {
    for (var i = explosions.length - 1; i >= 0; i--) {
        var e = explosions[i];
        e.r = lerp(e.r, e.maxR, 0.2);
        e.timer--;
        noStroke(); fill(colorExplosive, 255 * (e.timer/20));
        ellipse(e.x, e.y, e.r*2, e.r*2);
        if (e.timer <= 0) { explosions.splice(i, 1); }
    }
};

var drawGridBackground = function() {
    background(colorBackground);
    stroke(colorGridLines); strokeWeight(1);
    var gridSize=50, left=camX-(width/2)/currentZoom, top=camY-(height/2)/currentZoom;
    var right=camX+(width/2)/currentZoom, bottom=camY+(height/2)/currentZoom;
    var startX=floor(left/gridSize)*gridSize, startY=floor(top/gridSize)*gridSize;
    for (var x=startX; x<right; x+=gridSize) { line(x, top, x, bottom); }
    for (var y=startY; y<bottom; y+=gridSize) { line(left, y, right, y); }
};

var drawWeapon = function() {
    stroke(40,40,40); strokeWeight(2);
    switch (currentWeapon) {
        case 1: fill(colorPlayerWeapon); rect(playerSize*0.4,-4,playerSize,8,3); fill(59, 59, 59); rect(29,-1,4,2,3);break;
        case 2: noFill(); stroke(colorWood); arc(playerSize*0.2,0,playerSize,playerSize*1.5,-90,90); stroke(200,200,200); line(playerSize*0.2,-playerSize*0.75,playerSize*0.2,playerSize*0.75); pushMatrix();var t = arrowNotchArray;if (t[0] < 0) {t[0]++;}translate(t[0], 0);fill(200,200,200); line(12 + playerSize*0.2,0,playerSize*1.5,0); triangle(playerSize*1.5,0,playerSize*1.2,-4,playerSize*1.2,4); popMatrix();break;
        case 3: fill(colorWood); rect(playerSize*0.4,-4,playerSize,8,2); fill(colorPlayerWeapon); rect(playerSize*1.2,-12,25,25,3); break;
        case 4: fill(colorPlayerWeapon); rect(playerSize*0.4,-3,playerSize*2.5,6,3); fill(80,80,80); rect(playerSize*0.6,-6,20,3); break;
        case 5: fill(colorBackground); rect(playerSize*0.3,-8,playerSize*1.8,16,4); fill(colorExplosive); triangle(playerSize*2.1,0,playerSize*1.8,-8,playerSize*1.8,8); break;
        case 6: fill(colorBackground); ellipse(playerSize*0.6,0,15,15); fill(120,120,120); rect(playerSize*0.6-3,-10,6,4); break;
    }
};

var drawPlayer = function() {
    pushMatrix();
    translate(playerX, playerY);
    var angle = atan2((mouseY-height/2)/currentZoom+camY-playerY, (mouseX-width/2)/currentZoom+camX-playerX);
    rotate(angle);
    if (!isBuildMode && !isCommandMode) { drawWeapon(); }
    strokeWeight(2); stroke(40,40,40);
    fill(colorPlayerBody); ellipse(0,0,playerSize,playerSize);
    fill(colorPlayerHead); ellipse(playerSize*0.2,0,playerSize*0.8,playerSize*0.8);
    stroke(0, 26, 255);
    strokeWeight(1);
    fill(17, 210, 217);
    ellipse(10, -3, 4, 2);
    ellipse(10, 4, 4, 2);
    stroke(255, 157, 0);
    fill(143, 99, 4);
    ellipse(1, 0, 10, 12);
    
    popMatrix();
};

var drawTowers = function() {
    for(var i=0; i<towers.length; i++) {
        var t = towers[i];
        pushMatrix(); translate(t.x, t.y);
        stroke(40,40,40); strokeWeight(2); fill(colorWood);
        rect(-15,-15,30,30,4);
        if (t.type==='Normal'){fill(150,150,150);} else if(t.type==='Fire'){fill(colorFire);} else if(t.type==='Frost'){fill(colorFrost);}
        ellipse(0,0,20,20);
        popMatrix();
    }
};

var drawBuildings = function() {
    for(var i=0; i<buildings.length; i++) {
        var b = buildings[i];
        stroke(40,40,40); strokeWeight(3); fill(colorWood);
        rect(b.x-b.w/2, b.y-b.h/2, b.w, b.h, 5);
        fill(colorBox);
        if(b.type==='Barracks'){triangle(b.x,b.y-b.h/2-10, b.x-10,b.y-b.h/2, b.x+10,b.y-b.h/2);}
    }
};

var drawTroops = function() {
    for(var i=0; i<troops.length; i++) {
        var t = troops[i];
        
        pushMatrix();
        translate(t.x, t.y);
        rotate(t.rotation);

        // Draw weapon
        stroke(40, 40, 40);
        strokeWeight(1);
        var troopWeaponSize = t.size * 0.8;
        if (t.type === 'Archer') {
            fill(colorWood);
            arc(troopWeaponSize * 0.1, 0, troopWeaponSize * 0.8, troopWeaponSize * 1.2, -90, 90);
        } else { // Soldier
            fill(colorPlayerWeapon);
            rect(troopWeaponSize * 0.4, -2, troopWeaponSize, 4, 2);
        }

        // Draw body
        strokeWeight(2);
        if (t.type === 'Archer') { fill(colorArcher); }
        else { fill(colorTroop); }
        ellipse(0, 0, t.size, t.size);
        
        // Draw head
        fill(colorPlayerHead);
        ellipse(t.size * 0.2, 0, t.size * 0.8, t.size * 0.8);

        popMatrix();
    }
    
    // Draw command flag for selected group
    if(isCommandMode) {
        for(var i=0; i<troops.length; i++){
            var t = troops[i];
            if ((selectedTroopGroup === 'all' || t.group === selectedTroopGroup) && dist(t.x, t.y, t.targetX, t.targetY) > 5) {
                stroke(255, 255, 255, 100);
                line(t.x, t.y, t.targetX, t.targetY);
            }
        }
        
        var representativeTroop = troops.find(function(t) {
            return selectedTroopGroup === 'all' || t.group === selectedTroopGroup;
        });

        if (representativeTroop && representativeTroop.targetX !== -1) {
            var targetX = representativeTroop.targetX;
            var targetY = representativeTroop.targetY;

            stroke(255, 255, 255);
            strokeWeight(2);
            line(targetX, targetY, targetX, targetY - 20);
            fill(255, 255, 0);
            noStroke();
            triangle(targetX, targetY - 20, targetX, targetY - 30, targetX + 10, targetY - 25);
        }
    }
};

var drawBuildPreview = function() {
    if (!isBuildMode) { return; }
    var worldX = (mouseX-width/2)/currentZoom+camX;
    var worldY = (mouseY-height/2)/currentZoom+camY;
    var previewRect;
    if (buildCategory === 'towers') { previewRect = {x: worldX-15, y: worldY-15, w:30, h:30}; } 
    else if (buildCategory === 'buildings') {
        var w=0,h=0;
        if(buildSelection===1){w=60;h=80;}else if(buildSelection===2){w=70;h=60;}
        previewRect = {x: worldX-w/2, y: worldY-h/2, w:w, h:h};
    } else { return; }
    
    var canPlace = isAreaClear(previewRect);
    pushMatrix();
    if(canPlace) { 
        stroke(255,255,255,150); 
        noFill();
    } else { 
        fill(colorInvalidPlacement); 
        stroke(255,0,0); 
    }
    strokeWeight(2);
    if(buildCategory==='towers') { 
        rect(previewRect.x, previewRect.y, previewRect.w, previewRect.h, 4);
    } else {
        rect(previewRect.x, previewRect.y, previewRect.w, previewRect.h, 5);
    }
    popMatrix();
};

var drawHUD = function() {
    fill(255, 255, 255, 200); textSize(16); textAlign(LEFT, TOP);
    var modeText = "";
    if (isBuildMode) { 
        var categoryText = buildCategory.charAt(0).toUpperCase() + buildCategory.slice(1);
        modeText = "Build Mode: " + categoryText;
    } else if (isCommandMode) {
        modeText = "Command Mode | Selected Group: " + selectedTroopGroup.toString().toUpperCase() + " (Shift + 1-9 to change, Shift + 0 for all)";
    }
    text(modeText, 10, 10);
    
    if (isBuildMode) {
        var selectionText = "", optionsText = "";
        if (buildCategory === 'towers') {
            optionsText = "1:Normal | 2:Fire | 3:Frost";
            if(buildSelection===1){selectionText="Selected: Normal";} else if(buildSelection===2){selectionText="Selected: Fire";} else if(buildSelection===3){selectionText="Selected: Frost";}
        } else if (buildCategory === 'buildings') {
            optionsText = "1:Barracks | 2:Archery Range";
            if(buildSelection===1){selectionText="Selected: Barracks";} else if(buildSelection===2){selectionText="Selected: Archery Range";}
        }
        textSize(14); text(optionsText, 10, 30); text(selectionText, 10, 50);
        textSize(12); text("Click to place. Press '"+buildCategory.charAt(0)+"' or Esc to exit.", 10, 70);
    }
};

// --- Main Game Loop ---
var draw = function() {
    var playerEntity = {x: playerX, y: playerY, size: playerSize, isPlayer: true};
    var speedMod = weaponSpeedModifiers[currentWeapon] || 1.0;
    handleMovementFor(playerEntity, playerBaseSpeed * speedMod);
    playerX = playerEntity.x; playerY = playerEntity.y;

    handleTroopProduction();
    for(var i=0; i<troops.length; i++) { handleMovementFor(troops[i], 1.5); }
    
    handleProjectiles();
    handleExplosions();
    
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
    drawProjectiles();
    drawTroops();
    handleExplosions();
    drawPlayer();
    drawBuildPreview();
    
    popMatrix();
    drawHUD();
};

