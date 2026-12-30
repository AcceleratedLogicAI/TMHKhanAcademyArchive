// Yes, this is AI generated. But I did train the AI myself, so does that count? 
// 1/24/26
// Any ideas for other games?
// --- Game Constants & State ---
var GRAVITY = 0.5;
var JUMP_FORCE = -10;
var SPEED = 4;
var BLOCK_SIZE = 40;
var gameState = "START"; // START, PLAY, WIN, LOSE
var currentLevel = 0;
var deaths = 0;

var keys = [];

// --- Player Object ---
var player = {
    x: 50,
    y: 300,
    w: 20,
    h: 20,
    vx: 0,
    vy: 0,
    onGround: false,
    jumpsLeft: 2, // Double jump capability
    maxJumps: 2,
    color: color(0, 200, 255)
};

// --- Level Grid Data ---
// ' ' = Empty
// 's' = Solid Platform
// 't' = Troll (Falling)
// 'i' = Invisible
// 'g' = Goal
// '^' = Spike
// 'e' = Enemy (Patrols current platform)
var levelLayouts = [
    [
        "                                        ",
        "  g                                     ",
        "  ss                                    ",
        "      s                                 ",
        "            i                           ",
        "         s                              ",
        "                t                       ",
        "           s                            ",
        "sssss             sssss                 ",
        "     ^^^^^^^^^^^^^                      "
    ],
    [
        "                                        ",
        "        g                               ",
        "       sss                              ",
        "                                        ",
        "    s       e       s                   ",
        "    sssssssssssssssss                   ",
        "                                        ",
        " s      t       t      s                ",
        " s                     s                ",
        " s^^^^^^^^^^^^^^^^^^^^^s                "
    ],
    [
        "                                        ",
        "   g                                    ",
        "   s                                    ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        "                                        ",
        " s                      s               ",
        " sssssssssssssssssssssssssssssss        "
    ],
    [
        "                                       g",
        "                                     sss",
        "                          t             ",
        "                    t                   ",
        "              t                         ",
        "        t                               ",
        "                                        ",
        "   i        i        i        i         ",
        "s                                      s",
        "s^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^s"
    ]
];

var levels = [];

// --- Level Parser ---
var parseLevels = function() {
    levels = [];
    for (var l = 0; l < levelLayouts.length; l++) {
        var grid = levelLayouts[l];
        var levelObj = { platforms: [], spikes: [], enemies: [] };
        
        for (var row = 0; row < grid.length; row++) {
            for (var col = 0; col < grid[row].length; col++) {
                var char = grid[row][col];
                var x = col * BLOCK_SIZE;
                var y = row * BLOCK_SIZE;
                
                if (char === 's') { // Solid
                    levelObj.platforms.push({x: x, y: y, w: BLOCK_SIZE, h: BLOCK_SIZE, type: 0, visible: true});
                } else if (char === 'g') { // Goal
                    levelObj.platforms.push({x: x, y: y, w: BLOCK_SIZE, h: BLOCK_SIZE, type: 2, visible: true});
                } else if (char === 't') { // Troll/Falling
                    levelObj.platforms.push({x: x, y: y, w: BLOCK_SIZE, h: BLOCK_SIZE, type: 3, visible: true});
                } else if (char === 'i') { // Invisible
                    levelObj.platforms.push({x: x, y: y, w: BLOCK_SIZE, h: BLOCK_SIZE, type: 4, visible: false});
                } else if (char === '^') { // Spike
                    levelObj.spikes.push({x: x, y: y + BLOCK_SIZE/2, w: BLOCK_SIZE, h: BLOCK_SIZE/2});
                } else if (char === 'e') { // Enemy
                    levelObj.enemies.push({x: x, y: y + 20, w: 20, h: 20, minX: x - 60, maxX: x + 60, speed: 3, origX: x});
                }
            }
        }
        levels.push(levelObj);
    }
};

parseLevels();

// --- Helper Functions ---
var resetPlayer = function() {
    player.x = 40;
    player.y = 300;
    player.vx = 0;
    player.vy = 0;
    player.jumpsLeft = player.maxJumps;
    
    // Re-parse to reset objects like falling platforms and enemy positions
    parseLevels(); 
};

var checkCollision = function(rect1, rect2) {
    return (rect1.x < rect2.x + rect2.w &&
            rect1.x + rect1.w > rect2.x &&
            rect1.y < rect2.y + rect2.h &&
            rect1.y + rect1.h > rect2.y);
};

// --- Game Logic ---
var update = function() {
    if (gameState !== "PLAY") { return; }

    player.vx = 0;
    if (keys[LEFT]) { player.vx = -SPEED; }
    if (keys[RIGHT]) { player.vx = SPEED; }
    
    // Jump Logic (Double Jump) handled in keyPressed to prevent held-key spamming
    
    player.vy += GRAVITY;
    player.x += player.vx;
    
    var level = levels[currentLevel];
    
    // X Collision
    for (var i = 0; i < level.platforms.length; i++) {
        var plat = level.platforms[i];
        if (plat.type === 4 && !plat.visible) {
            if (checkCollision(player, plat)) { plat.visible = true; }
            continue; 
        }
        if (checkCollision(player, plat)) {
            if (player.vx > 0) { player.x = plat.x - player.w; }
            else if (player.vx < 0) { player.x = plat.x + plat.w; }
            player.vx = 0;
        }
    }

    // Y Movement & Collision
    player.y += player.vy;
    player.onGround = false;

    for (var i = 0; i < level.platforms.length; i++) {
        var plat = level.platforms[i];
        if (plat.type === 4 && !plat.visible) {
            if (checkCollision(player, plat)) { plat.visible = true; }
            else { continue; }
        }

        if (checkCollision(player, plat)) {
            if (player.vy > 0) {
                if (player.y + player.h - player.vy <= plat.y) {
                    player.y = plat.y - player.h;
                    player.vy = 0;
                    player.onGround = true;
                    player.jumpsLeft = player.maxJumps; // Reset jumps on ground
                    
                    if (plat.type === 2) {
                        currentLevel++;
                        if (currentLevel >= levels.length) { gameState = "WIN"; } 
                        else { resetPlayer(); }
                        return;
                    }
                    if (plat.type === 3) { plat.isFalling = true; }
                }
            } else if (player.vy < 0) {
                if (player.y - player.vy >= plat.y + plat.h) {
                    player.y = plat.y + plat.h;
                    player.vy = 0;
                }
            }
        }
        
        if (plat.isFalling) {
            plat.y += 5;
            if (player.onGround && player.x + player.w > plat.x && player.x < plat.x + plat.w && abs(player.y + player.h - plat.y) < 7) {
                player.y += 5;
            }
        }
    }

    // Hazards
    for (var i = 0; i < level.enemies.length; i++) {
        var e = level.enemies[i];
        e.x += e.speed;
        if (e.x < e.minX || e.x > e.maxX) { e.speed *= -1; }
        if (checkCollision(player, e)) { deaths++; resetPlayer(); return; }
    }

    for (var i = 0; i < level.spikes.length; i++) {
        if (checkCollision(player, level.spikes[i])) { deaths++; resetPlayer(); return; }
    }

    if (player.y > height) { deaths++; resetPlayer(); }
};

var drawSpike = function(x, y, w, h) {
    fill(255, 0, 0);
    var count = floor(w / 10);
    for (var i = 0; i < count; i++) {
        triangle(x + i*10, y + h, x + i*10 + 5, y, x + i*10 + 10, y + h);
    }
};

draw = function() {
    background(30, 30, 30);
    
    if (gameState === "START") {
        fill(255); textAlign(CENTER); textSize(40);
        text("RAGEBAIT GRID", 200, 150);
        textSize(15); text("Use Double Jump to navigate the traps!", 200, 180);
        text("Click to Start", 200, 300);
        if (mouseIsPressed) { gameState = "PLAY"; resetPlayer(); }
        return;
    }

    if (gameState === "WIN") {
        fill(255, 0, 0); // Red text to look like a "Game Over" screen
        textAlign(CENTER);
        textSize(30);
        text("YOU FAILED... ALMOST", 200, 150);
        
        fill(255);
        textSize(15);
        text("Level 999 loading...", 200, 180);
        
        // Fake loading bar
        stroke(255);
        noFill();
        rect(100, 200, 200, 20);
        fill(0, 255, 0);
        noStroke();
        rect(101, 201, (frameCount % 200), 18);
        
        fill(255, 255, 255, 50);
        textSize(10);
        text("Just kidding. You actually won.", 200, 250);
        text("Deaths: " + deaths, 200, 270);
        
        // Troll reset button
        fill(100);
        rect(150, 300, 100, 30, 5);
        fill(255);
        text("RETRY?", 200, 320);

        if (mouseIsPressed && mouseX > 150 && mouseX < 250 && mouseY > 300 && mouseY < 330) { 
            currentLevel = 0; 
            deaths = 0; 
            gameState = "START"; 
        }
        return;
    }

    update();

    fill(255); textAlign(LEFT); textSize(12);
    text("Level: " + (currentLevel + 1) + "  Deaths: " + deaths, 10, 20);
    text("Jumps: " + player.jumpsLeft, 10, 35);

    var level = levels[currentLevel];
    
    for (var i = 0; i < level.platforms.length; i++) {
        var p = level.platforms[i];
        if (!p.visible) { continue; }
        if (p.type === 0) { fill(100); } 
        else if (p.type === 2) { fill(0, 255, 0); } 
        else if (p.type === 3) { fill(150, 100, 50); } 
        else if (p.type === 4) { fill(100, 0, 100); }
        rect(p.x, p.y, p.w, p.h);
    }
    
    for (var i = 0; i < level.spikes.length; i++) {
        drawSpike(level.spikes[i].x, level.spikes[i].y, level.spikes[i].w, level.spikes[i].h);
    }

    for (var i = 0; i < level.enemies.length; i++) {
        fill(255, 100, 0);
        rect(level.enemies[i].x, level.enemies[i].y, level.enemies[i].w, level.enemies[i].h);
    }

    fill(player.color);
    rect(player.x, player.y, player.w, player.h);
};

keyPressed = function() { 
    keys[keyCode] = true; 
    
    // Jump Trigger
    if (keyCode === UP && player.jumpsLeft > 0) {
        player.vy = JUMP_FORCE;
        player.jumpsLeft--;
        player.onGround = false;
    }
};
keyReleased = function() { keys[keyCode] = false; };