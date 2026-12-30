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
var colorHealth = color(70, 224, 80);

// --- Game Objects ---
var projectiles = [];
var explosions = [];
var boxes = [];
var towers = [];
var buildings = [];
var entities = []; // This will hold ALL players (human + bots)
var healthPacks = [];

// --- Camera ---
var camX = 200;
var camY = 200;
var cameraLag = 0.08;

// --- Storm Mechanics ---
var safeZoneX = 200;
var safeZoneY = 200;
var safeZoneRadius = 2000; // Start large
var zoneShrinkRate = 0.1; // Pixels per frame
var stormDamageTick = 5; // HP damage per second
var stormTickRate = 1000; // 1 second

// --- Weapon Stats (Global) ---
var weaponCooldowns = {
    1: 500,  2: 700,  3: 800, 4: 1200, 5: 1500, 6: 1000
};
var weaponSpeedModifiers = {
    1: 1.1,  2: 1.0,  3: 0.85, 4: 0.7, 5: 0.6, 6: 1.0
};
var weaponDamage = {
    1: 25, 2: 15, 3: 40, 4: 50, 5: 80, 6: 60
};
var weaponRange = {
    1: 50, 3: 65
};

// --- Input State ---
var keyW = false, keyA = false, keyS = false, keyD = false;

// --- Entity Creation ---
var createEntity = function(x, y, isBot) {
    var e = {
        x: x,
        y: y,
        isBot: isBot,
        isAlive: true,
        hp: 100,
        
        velX: 0, velY: 0,
        baseSpeed: 3,
        size: 25,
        
        currentWeapon: 1,
        lastShotTime: 0,
        lastHitTime: 0, // For damage flash
        lastStormTick: 0, // For storm damage
        
        isBuildMode: false,
        buildCategory: 'none',
        buildSelection: 1,
        targetZoom: 1.0,
        
        aiTarget: null,
        aiLastDecision: 0,
        aiLastWeaponSwap: 0
    };
    return e;
};

// --- Health Pack Spawning ---
var spawnHealthPacks = function() {
    for (var i = 0; i < 20; i++) {
        healthPacks.push({
            x: random(-500, 900),
            y: random(-500, 900),
            size: 15
        });
    }
};

// --- Setup Function (runs once) ---
var setup = function() {
    angleMode = "degrees";
    
    // Add obstacles
    boxes.push({ x: 300, y: 150, w: 150, h: 40 });
    boxes.push({ x: 500, y: 400, w: 50,  h: 120 });
    boxes.push({ x: -100, y: 200, w: 50, h: 200 });

    // Create the human player
    var humanPlayer = createEntity(200, 200, false);
    entities.push(humanPlayer);
    camX = humanPlayer.x;
    camY = humanPlayer.y;

    // Create 99 bots
    for (var i = 0; i < 99; i++) {
        var bot = createEntity(random(-500, 900), random(-500, 900), true);
        entities.push(bot);
    }
    
    spawnHealthPacks();
};
setup();

// --- Key Handlers ---
var keyPressed = function() {
    var k = key.toString().toLowerCase();
    if (k === 'w') { keyW = true; }
    if (k === 'a') { keyA = true; }
    if (k === 's') { keyS = true; }
    if (k === 'd') { keyD = true; }
    
    var player = entities[0]; 
    if (!player.isAlive) { return; }

    if (keyCode === 27) { player.isBuildMode = false; }

    if (keyCode >= 49 && keyCode <= 54) {
        if (player.isBuildMode) {
            player.buildSelection = keyCode - 48;
        } else {
            player.currentWeapon = keyCode - 48;
            player.targetZoom = (player.currentWeapon === 4) ? 0.7 : 1.0;
        }
    }
    
    if (k === 't') {
        player.isBuildMode = !player.isBuildMode || player.buildCategory !== 'towers';
        player.buildCategory = 'towers';
        player.buildSelection = 1;
    }
    if (k === 'b') {
        player.isBuildMode = !player.isBuildMode || player.buildCategory !== 'buildings';
        player.buildCategory = 'buildings';
        player.buildSelection = 1;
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

// --- Generic Entity Movement ---
var handleMovement = function(e) {
    if (!e.isAlive) { 
        e.velX = 0; e.velY = 0; return; 
    }
    
    var velX = e.velX;
    var velY = e.velY;
    var halfSize = e.size / 2;
    var isColliding;

    // Check X-axis collision
    var nextXRect = { x: e.x + velX - halfSize, y: e.y - halfSize, w: e.size, h: e.size };
    isColliding = false;
    for (var i = 0; i < boxes.length; i++) {
        if (checkCollision(nextXRect, boxes[i])) { isColliding = true; break; }
    }
    if (!isColliding) { e.x += velX; }

    // Check Y-axis collision
    var nextYRect = { x: e.x - halfSize, y: e.y + velY - halfSize, w: e.size, h: e.size };
    isColliding = false;
    for (var i = 0; i < boxes.length; i++) {
        if (checkCollision(nextYRect, boxes[i])) { isColliding = true; break; }
    }
    if (!isColliding) { e.y += velY; }
};

// --- Player-specific Input Logic ---
var handlePlayerInput = function(player) {
    player.velX = 0;
    player.velY = 0;
    if (!player.isAlive) { return; }

    var speedModifier = weaponSpeedModifiers[player.currentWeapon] || 1.0;
    var currentPlayerSpeed = player.baseSpeed * speedModifier;

    if (keyA) { player.velX -= currentPlayerSpeed; }
    if (keyD) { player.velX += currentPlayerSpeed; }
    if (keyW) { player.velY -= currentPlayerSpeed; }
    if (keyS) { player.velY += currentPlayerSpeed; }
};

// --- Bot-specific AI Logic ---
var findTarget = function(bot) {
    var closestDist = 10000;
    var closestTarget = null;
    
    for (var i = 0; i < entities.length; i++) {
        var e = entities[i];
        if (e === bot || !e.isAlive) { continue; }
        
        var d = dist(bot.x, bot.y, e.x, e.y);
        if (d < closestDist) {
            closestDist = d;
            closestTarget = e;
        }
    }
    return closestTarget;
};

var handleBotAI = function(bot) {
    bot.velX = 0;
    bot.velY = 0;
    if (!bot.isAlive) { return; }
    
    var now = millis();
    
    // --- AI PRIORITY 1: SURVIVE THE STORM ---
    var d_storm = dist(bot.x, bot.y, safeZoneX, safeZoneY);
    if (d_storm > safeZoneRadius / 2) {
        var angle = atan2(safeZoneY - bot.y, safeZoneX - bot.x);
        var botSpeed = bot.baseSpeed * 1.1; // Frantic speed
        bot.velX = cos(angle) * botSpeed;
        bot.velY = sin(angle) * botSpeed;
        bot.aiTarget = null; // Forget target, just run
        return; // Skip all other logic
    }
    
    // --- AI PRIORITY 2: FIND & FIGHT TARGET ---
    if (!bot.aiTarget || !bot.aiTarget.isAlive || now - bot.aiLastDecision > 5000) {
        bot.aiTarget = findTarget(bot);
        bot.aiLastDecision = now;
    }
    
    if (now - bot.aiLastWeaponSwap > 8000) {
        bot.currentWeapon = floor(random(1, 7));
        bot.aiLastWeaponSwap = now;
    }

    if (bot.aiTarget) {
        var target = bot.aiTarget;
        var d = dist(bot.x, bot.y, target.x, target.y);
        var angle = atan2(target.y - bot.y, target.x - bot.x);
        
        var speedModifier = weaponSpeedModifiers[bot.currentWeapon] || 1.0;
        var botSpeed = bot.baseSpeed * speedModifier;
        
        if (d > 150) { // Move towards target
            bot.velX = cos(angle) * botSpeed;
            bot.velY = sin(angle) * botSpeed;
        }
        
        if (d < 300) { // Firing range
            fireWeapon(bot, target.x, target.y);
        }
    }
};

// --- Build Placement Logic ---
var placeItem = function(owner, worldX, worldY) {
    if (owner.buildCategory === 'towers') {
        var newTower = { x: worldX, y: worldY, cooldown: 0, owner: owner, type: 'Normal' };
        if (owner.buildSelection === 2) { newTower.type = 'Fire'; }
        else if (owner.buildSelection === 3) { newTower.type = 'Frost'; }
        towers.push(newTower);
    } else if (owner.buildCategory === 'buildings') {
        var newBuilding = { x: worldX, y: worldY, owner: owner, w: 80, h: 80, type: 'Command Center' };
        if (owner.buildSelection === 2) { newBuilding.type = 'Barracks'; newBuilding.w = 60; newBuilding.h = 80; }
        else if (owner.buildSelection === 3) { newBuilding.type = 'Archery Range'; newBuilding.w = 70; newBuilding.h = 60;}
        buildings.push(newBuilding);
    }
};

// --- Generic Firing Logic ---
var fireWeapon = function(e, targetX, targetY) {
    if (!e.isAlive) { return; }
    
    var now = millis();
    var cooldown = weaponCooldowns[e.currentWeapon] || 500;
    if (now - e.lastShotTime < cooldown) { return; }
    e.lastShotTime = now;
    
    var angle = atan2(targetY - e.y, targetX - e.x);
    var dirX = cos(angle);
    var dirY = sin(angle);
    
    var weaponLength = 0;
    switch(e.currentWeapon) {
        case 2: weaponLength = e.size * 1.5; break;
        case 4: weaponLength = e.size * 2.9; break;
        case 5: weaponLength = e.size * 2.1; break;
        case 6: weaponLength = e.size * 0.8; break;
        default: weaponLength = e.size * 0.5; break;
    }
    
    var startX = e.x + dirX * weaponLength;
    var startY = e.y + dirY * weaponLength;
    
    var p = { 
        x: startX, y: startY, dirX: dirX, dirY: dirY, 
        type: e.currentWeapon, angle: angle, owner: e
    };

    switch (e.currentWeapon) {
        case 1: // Sword
        case 3: // Hammer
            var range = weaponRange[e.currentWeapon];
            var dmg = weaponDamage[e.currentWeapon];
            var hitX = e.x + dirX * range;
            var hitY = e.y + dirY * range;
            
            for (var i = 0; i < entities.length; i++) {
                var target = entities[i];
                if (target === e || !target.isAlive) { continue; }
                
                if (dist(hitX, hitY, target.x, target.y) < target.size) {
                    target.hp -= dmg;
                    target.lastHitTime = millis(); // Flash
                    if (target.hp <= 0) { target.isAlive = false; }
                    break; 
                }
            }
            p.speed = 0;
            break;
        case 2: p.speed = 10; p.damage = weaponDamage[p.type]; break;
        case 4: p.speed = 20; p.damage = weaponDamage[p.type]; break;
        case 5: p.speed = 8;  p.damage = weaponDamage[p.type]; break;
        case 6:
            p.speed = 8;
            p.createdAt = millis();
            p.rotation = 0;
            p.damage = weaponDamage[p.type];
            break;
        default: p.speed = 0; break;
    }
    
    if (p.speed > 0) { projectiles.push(p); }
};

// --- Mouse Handler (Player 0 only) ---
var mousePressed = function() {
    var player = entities[0];
    if (!player.isAlive) { return; }
    
    var mouseWorldX = (mouseX - width/2) / player.currentZoom + camX;
    var mouseWorldY = (mouseY - height/2) / player.currentZoom + camY;
    
    if (player.isBuildMode) {
        placeItem(player, mouseWorldX, mouseWorldY);
        return;
    }

    fireWeapon(player, mouseWorldX, mouseWorldY);
};

// --- Drawing Functions ---
var drawBoxes = function() {
    for (var i = 0; i < boxes.length; i++) {
        var box = boxes[i];
        stroke(colorWood); strokeWeight(4); fill(colorBox);
        rect(box.x, box.y, box.w, box.h, 5);
    }
};

var drawHealthPacks = function() {
    for (var i = 0; i < healthPacks.length; i++) {
        var h = healthPacks[i];
        stroke(255, 255, 255);
        strokeWeight(2);
        fill(colorHealth);
        rect(h.x, h.y, h.size, h.size, 3);
        // White cross
        noStroke();
        fill(255, 255, 255);
        rect(h.x + h.size/2 - 2, h.y + 4, 4, h.size - 8);
        rect(h.x + 4, h.y + h.size/2 - 2, h.size - 8, 4);
    }
};

var handleProjectiles = function() {
    for (var i = projectiles.length - 1; i >= 0; i--) {
        var p = projectiles[i];
        var prevX = p.x, prevY = p.y;
        
        if (p.type === 6) { p.speed *= 0.985; p.rotation += p.speed; }

        p.x += p.dirX * p.speed;
        p.y += p.dirY * p.speed;
        
        var projectileHitbox = {x: p.x-2, y: p.y-2, w: 5, h: 5};
        var hasCollided = false;
        
        // Check collision with entities
        for (var j = 0; j < entities.length; j++) {
            var e = entities[j];
            if (e === p.owner || !e.isAlive) { continue; }
            
            var entityHitbox = { x: e.x - e.size/2, y: e.y - e.size/2, w: e.size, h: e.size };
            if (checkCollision(projectileHitbox, entityHitbox)) {
                hasCollided = true;
                e.hp -= p.damage;
                e.lastHitTime = millis(); // Flash
                if (e.hp <= 0) { e.isAlive = false; }
                
                if (p.type === 5 || p.type === 6) { 
                    explosions.push({ x: p.x, y: p.y, r: 0, maxR: weaponDamage[p.type], timer: 20, hasDamaged: false, owner: p.owner });
                }
                projectiles.splice(i, 1);
                break;
            }
        }
        if (hasCollided) { continue; }

        // Check collision with boxes
        for (var j = 0; j < boxes.length; j++) {
            if (checkCollision(projectileHitbox, boxes[j])) {
                hasCollided = true;
                if (p.type === 5) { 
                    explosions.push({ x: p.x, y: p.y, r: 0, maxR: weaponDamage[p.type], timer: 20, hasDamaged: false, owner: p.owner });
                    projectiles.splice(i, 1);
                } else if (p.type === 6) { 
                    p.x = prevX; p.y = prevY;
                    var horizontalHitbox = {x: p.x + p.dirX*p.speed, y: p.y, w:5,h:5};
                    if (checkCollision(horizontalHitbox, boxes[j])) { p.dirX *= -1; }
                    var verticalHitbox = {x: p.x, y: p.y + p.dirY*p.speed, w:5,h:5};
                    if (checkCollision(verticalHitbox, boxes[j])) { p.dirY *= -1; }
                    p.speed *= 0.8;
                } else { 
                    projectiles.splice(i, 1);
                }
                break;
            }
        }
        if (hasCollided && p.type !== 6) { continue; }

        // Grenade timer
        if (p.type === 6 && (millis() - p.createdAt > 5000 || p.speed < 0.1)) {
            explosions.push({ x: p.x, y: p.y, r: 0, maxR: p.damage, timer: 20, hasDamaged: false, owner: p.owner });
            projectiles.splice(i, 1);
            continue;
        }
        
        var border = 1000;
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
            case 2: rotate(p.angle); fill(colorWood); rect(-10, -1.5, 20, 3); fill(200, 200, 200); triangle(10, 0, 5, -4, 5, 4); break;
            case 4: rotate(p.angle); fill(255, 223, 0); rect(-10, -1, 20, 2); break;
            case 5: rotate(p.angle); fill(120, 120, 120); rect(-12, -4, 24, 8, 2); fill(colorExplosive); triangle(12, 0, 8, -4, 8, 4); break;
            case 6: rotate(p.rotation); fill(colorBackground); stroke(40, 40, 40); strokeWeight(2); ellipse(0, 0, 15, 15); fill(120, 120, 120); noStroke(); rect(-3, -10, 6, 4); break;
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
        
        if (e.r > e.maxR * 0.5 && !e.hasDamaged) {
            for (var j = 0; j < entities.length; j++) {
                var target = entities[j];
                if (!target.isAlive) { continue; }
                
                var d = dist(e.x, e.y, target.x, target.y);
                if (d < e.r + target.size / 2) { 
                    var damage = e.maxR * (1 - d / (e.r + target.size / 2)); 
                    target.hp -= damage;
                    target.lastHitTime = millis(); // Flash
                    if (target.hp <= 0) { target.isAlive = false; }
                }
            }
            e.hasDamaged = true;
        }

        if (e.timer <= 0) { explosions.splice(i, 1); }
    }
};

var drawGridBackground = function() {
    background(colorBackground);
    
    // Draw Grid
    var player = entities[0];
    stroke(colorGridLines); strokeWeight(1);
    var leftEdge = camX - (width/2)/player.currentZoom, topEdge = camY - (height/2)/player.currentZoom;
    var rightEdge = camX+(width/2)/player.currentZoom, bottomEdge = camY+(height/2)/player.currentZoom;
    var gridSize = 50;
    var startX = floor(leftEdge/gridSize)*gridSize, startY = floor(topEdge/gridSize)*gridSize;
    for (var x = startX; x < rightEdge; x += gridSize) { line(x, topEdge, x, bottomEdge); }
    for (var y = startY; y < bottomEdge; y += gridSize) { line(leftEdge, y, rightEdge, y); }
    
    // --- Draw the Storm ---
    fill(0, 100, 255, 100); // Semi-transparent blue
    noStroke();
    // We need to draw the storm in 4 parts, around the "safe" background
    // 1. Draw the background (safe zone)
    pushMatrix();
    translate(safeZoneX, safeZoneY);
    fill(colorBackground); // Match background
    ellipse(0, 0, safeZoneRadius, safeZoneRadius);
    popMatrix();
    
    // 2. "Cut" the safe zone hole by drawing the background color over it.
    // This is tricky in camera space. A simpler way:
    // Draw blue overlay
    fill(0, 100, 255, 100); // Semi-transparent blue
    noStroke();
    rect(leftEdge, topEdge, rightEdge - leftEdge, bottomEdge - topEdge);
    
    // "Cut" the hole by drawing the grid *again* just inside the circle
    // This is complex. Let's use the old method, it's simpler.
    
    // --- New Storm Draw Method (Simpler) ---
    // 1. Draw blue storm over *everything*.
    fill(0, 100, 255, 100);
    noStroke();
    rect(leftEdge, topEdge, rightEdge - leftEdge, bottomEdge - topEdge);
    
    // 2. "Cut" the safe zone hole by drawing the background color over it.
    // This requires us to draw the grid *inside* the circle.
    fill(colorBackground);
    noStroke();
    ellipse(safeZoneX, safeZoneY, safeZoneRadius, safeZoneRadius);
    
    // 3. Redraw grid lines *inside* the safe zone
    stroke(colorGridLines); strokeWeight(1);
    var r = safeZoneRadius / 2;
    for (var x = startX; x < rightEdge; x += gridSize) {
        if (x < safeZoneX - r || x > safeZoneX + r) { continue; }
        // Find y-intersections with the circle
        var dx = safeZoneX - x;
        var h = sqrt(max(0, r*r - dx*dx));
        var y1 = max(topEdge, safeZoneY - h);
        var y2 = min(bottomEdge, safeZoneY + h);
        line(x, y1, x, y2);
    }
    for (var y = startY; y < bottomEdge; y += gridSize) {
        if (y < safeZoneY - r || y > safeZoneY + r) { continue; }
        // Find x-intersections
        var dy = safeZoneY - y;
        var h = sqrt(max(0, r*r - dy*dy));
        var x1 = max(leftEdge, safeZoneX - h);
        var x2 = min(rightEdge, safeZoneX + h);
        line(x1, y, x2, y);
    }
};

var drawWeapon = function(e) {
    stroke(40, 40, 40); strokeWeight(2);
    switch (e.currentWeapon) {
        case 1: fill(colorPlayerWeapon); rect(e.size*0.4, -4, e.size, 8, 3); break;
        case 2: noFill(); stroke(colorWood); arc(e.size*0.2,0,e.size,e.size*1.5,-90,90); stroke(200, 200, 200); line(e.size * 0.2, -e.size * 0.75, e.size * 0.2, e.size * 0.75); fill(200,200,200); line(e.size*0.2,0,e.size*1.5,0); triangle(e.size*1.5,0,e.size*1.2,-4,e.size*1.2,4); break;
        case 3: fill(colorWood); rect(e.size*0.4,-4,e.size,8,2); fill(colorPlayerWeapon); rect(e.size*1.2,-12,25,25,3); break;
        case 4: fill(colorPlayerWeapon); rect(e.size*0.4,-3,e.size*2.5,6,3); fill(80,80,80); rect(e.size*0.6,-6,20,3); break;
        case 5: fill(colorBackground); rect(e.size*0.3,-8,e.size*1.8,16,4); fill(colorExplosive); triangle(e.size*2.1,0,e.size*1.8,-8,e.size*1.8,8); break;
        case 6: fill(colorBackground); ellipse(e.size*0.6,0,15,15); fill(120,120,120); rect(e.size*0.6-3,-10,6,4); break;
    }
};

var drawEntity = function(e) {
    if (!e.isAlive) { return; }
    
    pushMatrix();
    translate(e.x, e.y);
    
    // Rotation
    var angle;
    if (e.isBot) {
        if (d_storm > safeZoneRadius / 2) { // Bot in storm
             angle = atan2(safeZoneY - e.y, safeZoneX - e.x); // Face safe zone
        } else if (e.aiTarget && e.aiTarget.isAlive) {
            angle = atan2(e.aiTarget.y - e.y, e.aiTarget.x - e.x); // Aim at target
        } else {
            angle = atan2(e.velY, e.velX); // Face movement
        }
    } else {
        // Human player aims at mouse
        var player = entities[0];
        angle = atan2((mouseY-height/2)/player.currentZoom+camY - e.y, (mouseX-width/2)/player.currentZoom+camX - e.x);
    }
    rotate(angle);
    
    if (!e.isBuildMode) { drawWeapon(e); }
    strokeWeight(2); stroke(40, 40, 40);
    fill(colorPlayerBody); ellipse(0, 0, e.size, e.size);
    fill(colorPlayerHead); ellipse(e.size*0.2, 0, e.size*0.8, e.size*0.8);
    
    // --- Damage Flash ---
    if (millis() - e.lastHitTime < 100) {
        fill(255, 0, 0, 100); // Red flash
        noStroke();
        ellipse(0, 0, e.size, e.size);
    }
    
    popMatrix(); // Pop before drawing HP bar
    
    // Draw Bot HP bar (in world space, but not rotated)
    if (e.isBot && e.hp < 100) {
        noStroke();
        fill(200, 0, 0);
        rect(e.x - e.size/2, e.y + e.size/2 + 5, e.size, 4);
        fill(0, 200, 0);
        rect(e.x - e.size/2, e.y + e.size/2 + 5, e.size * (e.hp / 100), 4);
    }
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
    var player = entities[0];
    if (!player.isAlive || !player.isBuildMode) { return; }
    
    var worldX = (mouseX-width/2)/player.currentZoom+camX;
    var worldY = (mouseY-height/2)/player.currentZoom+camY;
    
    pushMatrix();
    translate(worldX, worldY);
    if (player.buildCategory === 'towers') {
        noFill(); stroke(255,255,255,150); strokeWeight(2);
        rect(-15,-15,30,30,4);
        if (player.buildSelection === 1) { fill(150, 150, 150, 150); }
        else if (player.buildSelection === 2) { fill(colorFire, 150); }
        else if (player.buildSelection === 3) { fill(colorFrost, 150); }
        ellipse(0,0,20,20);
    } else if (player.buildCategory === 'buildings') {
        var w=0, h=0;
        if(player.buildSelection === 1) { w=80; h=80; }
        else if(player.buildSelection === 2) { w=60; h=80; }
        else if(player.buildSelection === 3) { w=70; h=60; }
        stroke(255,255,255,150); strokeWeight(2); noFill();
        rect(-w/2, -h/2, w, h, 5);
    }
    popMatrix();
};

var drawHUD = function() {
    var player = entities[0];
    
    // Build Mode HUD
    if (player.isBuildMode && player.isAlive) {
        fill(255, 255, 255, 200);
        textSize(16); textAlign(LEFT, TOP);
        var categoryText = player.buildCategory.charAt(0).toUpperCase() + player.buildCategory.slice(1);
        text("Build Mode: " + categoryText, 10, 10);
        
        var selectionText = "";
        var optionsText = "";
        if (player.buildCategory === 'towers') {
            optionsText = "1: Normal | 2: Fire | 3: Frost";
            if (player.buildSelection === 1) { selectionText = "Selected: Normal Tower"; }
            else if (player.buildSelection === 2) { selectionText = "Selected: Fire Tower"; }
            else if (player.buildSelection === 3) { selectionText = "Selected: Frost Tower"; }
        } else if (player.buildCategory === 'buildings') {
            optionsText = "1: Command Center | 2: Barracks | 3: Archery Range";
            if (player.buildSelection === 1) { selectionText = "Selected: Command Center"; }
            else if (player.buildSelection === 2) { selectionText = "Selected: Barracks"; }
            else if (player.buildSelection === 3) { selectionText = "Selected: Archery Range"; }
        }
        textSize(14);
        text(optionsText, 10, 30);
        text(selectionText, 10, 50);
        textSize(12);
        text("Click to place. Press '" + player.buildCategory.charAt(0) + "' or Esc to exit.", 10, 70);
    }
    
    // Player Stats HUD
    var aliveCount = 0;
    for (var i = 0; i < entities.length; i++) {
        if (entities[i].isAlive) { aliveCount++; }
    }
    
    fill(255, 255, 255);
    textSize(18);
    textAlign(RIGHT, TOP);
    text("Players Left: " + aliveCount, 390, 10);
    
    // Player HP Bar
    textAlign(LEFT, BOTTOM);
    text("HP:", 10, 390);
    noStroke();
    fill(80, 80, 80);
    rect(40, 375, 150, 15);
    if (player.isAlive) {
        fill(colorHealth);
        rect(40, 375, max(0, 150 * (player.hp / 100)), 15);
    }
    
    // Game Over Message
    if (!player.isAlive) {
        fill(200, 0, 0, 200);
        textAlign(CENTER, CENTER);
        textSize(50);
        text("YOU ARE ELIMINATED", 200, 180);
    } else if (aliveCount === 1) {
        fill(0, 200, 0, 200);
        textAlign(CENTER, CENTER);
        textSize(50);
        text("VICTORY!", 200, 180);
    }
};

// --- Main Game Loop ---
var draw = function() {
    var player = entities[0];
    var now = millis();
    
    // 1. Update all entities
    for (var i = entities.length - 1; i >= 0; i--) {
        var e = entities[i];
        if (!e.isAlive) { continue; }
        
        if (e.isBot) {
            handleBotAI(e);
        } else {
            handlePlayerInput(e);
        }
        handleMovement(e);
        
        // --- Storm Damage Logic ---
        var d_storm = dist(e.x, e.y, safeZoneX, safeZoneY);
        if (d_storm > safeZoneRadius / 2) {
            if (now - e.lastStormTick > stormTickRate) {
                e.hp -= stormDamageTick;
                e.lastStormTick = now;
                e.lastHitTime = now; // Flash
                if (e.hp <= 0) { e.isAlive = false; }
            }
        }
        
        // --- Health Pack Collision ---
        for (var j = healthPacks.length - 1; j >= 0; j--) {
            var h = healthPacks[j];
            var d_pack = dist(e.x, e.y, h.x + h.size/2, h.y + h.size/2);
            if (d_pack < e.size/2 + h.size/2) {
                e.hp = min(100, e.hp + 25); // Heal 25 HP
                healthPacks.splice(j, 1); // Remove pack
            }
        }
    }
    
    // 2. Update Camera
    camX = lerp(camX, player.x, cameraLag);
    camY = lerp(camY, player.y, cameraLag);
    player.currentZoom = lerp(player.currentZoom, player.targetZoom, 0.05);

    // 3. Update Storm
    if (safeZoneRadius > 50) { // Don't shrink to zero
        safeZoneRadius -= zoneShrinkRate;
    }

    // 4. World Space draw (relative to camera)
    pushMatrix();
    translate(width/2, height/2);
    scale(player.currentZoom);
    translate(-camX, -camY);
    
    drawGridBackground(); // This now includes the storm
    drawBoxes();
    drawHealthPacks();
    drawTowers();
    drawBuildings();
    handleProjectiles();
    handleExplosions();
    
    for (var i = 0; i < entities.length; i++) {
        drawEntity(entities[i]);
    }
    
    drawBuildPreview();
    
    popMatrix();
    
    // 5. Screen Space draw (HUD)
    drawHUD();
};