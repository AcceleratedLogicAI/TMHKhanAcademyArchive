var TILE = 32;
var GRAVITY = 0.35;
var JUMP_FORCE = -10;
var MOVE_SPEED = 4.5;
var MAX_FALL = 8;
var STOMP_BOUNCE = -7;

var levelData = [
    [
    "........................................",
    "........................................",
    "......C.C..........................C.C..",
    ".....#####.......................######.",
    "........................................",
    "...........C.C........................Y.",
    "..........#####......................###",
    "........................................",
    "....................F...................",
    "...................####..................",
    "........................................",
    "....K....................................",
    "...###...................................",
    "........................................",
    "........W.......................W.......",
    ".......###.....................###......",
    "........................................",
    "S......................................G.",
    "####...M.M...####...####....DDDD....####",
    "####...........####....####.............",
    "####....................................",
    "####.X.X.X.X.X.X.X.X.X.X.X.X.X.X.X.X.##",
    "########################################",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................"
    ],
    [
    "........................................",
    "...D....G...............................",
    "..####..###.............................",
    "........................................",
    "......................Y...............C.",
    ".....................###..............##",
    "........................................",
    ".......C.C...........................F..",
    "......#####..........................###",
    "........................................",
    "............W.................K.........",
    "...........###..............###.........",
    "........................................",
    "....F...........................C.C.....",
    "...###..........................#####...",
    "........................................",
    ".................H..................W...",
    "................###.................###.",
    "........................................",
    ".....C.C..............................C.",
    "....####............................####",
    "........................................",
    "..............M.M...........H...........",
    "...........................###..........",
    "........................................",
    "S....X.X.X................F.............",
    "##############...........###............",
    "........................................",
    "........................................",
    "........................................"
    ],
    [
    "........................................",
    "........................................",
    "........................................",
    "....C.C.........................C.C.....",
    "...#####.......................#####....",
    "........................................",
    "........F.............K..............H..",
    ".......###...........###.............###",
    "........................................",
    "........................................",
    ".....W.......M.M.........C.C............",
    "....###...................#####....Y....",
    "........................................",
    "........................................",
    "...........C.C.......................C.C",
    "..........#####.....................####",
    "........................................",
    "......................F..............W..",
    ".....................###.............###",
    "........................................",
    "S.......X.X..............H............G.",
    "########..############..###..DDDD.######",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................"
    ],
    [
    "........................................",
    "....C.C..............................G..",
    "...#####............................####",
    "........................................",
    "........H.....................F.........",
    ".......###...................###........",
    "........................................",
    "....Y.................C.C...............D",
    "...###...............#####..............",
    "........................................",
    "........F......................H........",
    ".......###....................###.......",
    "........................................",
    ".....C.C..............................C.",
    "....####............................####",
    "........................................",
    "..............W.......M.M........W......",
    ".............###................###.....",
    "........................................",
    ".......................K...............",
    "......................####..............",
    "........................................",
    "S....X.X.X.................X.X.X........",
    "############.............############...",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................"
    ],
    [
    "........................................",
    "...............C.C.C..................G.",
    "..............#######...............####",
    "........................................",
    "....H.....................H............H",
    "...###...................###..........##",
    "........................................",
    "........F.......Y.........F..........W..",
    ".......###.....###.......###.........###",
    "........................................",
    ".....C.C................................",
    "....####................................",
    "........................................",
    "..............M.M..........M.M..........",
    "........................................",
    "...W.......K...........F........K....W..",
    "..###.....###.........###.......###..##.",
    "........................................",
    ".......C.C...........X.X.X........C.C...",
    "......####..........#######......####...",
    "........................................",
    "S..X.X.X.X.................X.X.X......D.",
    "############...........############..###",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................",
    "........................................"
    ]
];

var gameState = "HOME";
var currentLevelIndex = 0;
var score = 0;
var coinPouch = 0;
var lives = 3;
var unlockedLevels = 1;
var shopNextLevel = 0;
var upgrades = { gun: false, doubleJump: false };

var cam = {x: 0, y: 0, renderX: 0, renderY: 0};
var currentCheckpoint = {x: 0, y: 0};
var enemyBullets = [];
var playerBullets = [];
var particles = [];
var shakeAmt = 0;

var keys = {};

var player = {
    x: 0, y: 0, w: 24, h: 28, vx: 0, vy: 0, onGround: false, facing: 1, invincible: 0, 
    jumpHeld: false, jumpsLeft: 0, attackTimer: 0, attackCooldown: 0,
    coyoteTimer: 0, jumpBufferTimer: 0, hp: 3, maxHp: 3, ridingPlatform: null
};

var currentLevel = null;
var menuParticles = [];

for (var i = 0; i < 60; i++) {
    menuParticles.push({
        x: random(400),
        y: random(400),
        r: random(2, 6),
        vy: random(0.2, 0.8),
        a: random(40, 150)
    });
}

var rectIntersect = function(r1x, r1y, r1w, r1h, r2x, r2y, r2w, r2h) {
    return r1x + r1w > r2x && r1x < r2x + r2w && r1y + r1h > r2y && r1y < r2y + r2h;
};

var isHovering = function(x, y, w, h) {
    return mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h;
};

var addShake = function(amt) {
    shakeAmt = max(shakeAmt, amt);
};

var spawnParticles = function(x, y, count, col, spd) {
    var s = spd || 3;
    for (var i = 0; i < count; i++) {
        particles.push({
            x: x, y: y,
            vx: random(-s, s), vy: random(-s, -1),
            life: 30, maxLife: 30,
            col: col, size: random(2, 5)
        });
    }
};

var parseLevel = function(grid) {
    var lvl = {
        platforms: [], hazards: [], coins: [], checkpoints: [], enemies: [],
        keys: [], doors: [],
        goal: null, playerStart: {x: 0, y: 0}, width: 0, height: grid.length * TILE
    };
    
    for (var row = 0; row < grid.length; row++) {
        var line = grid[row];
        lvl.width = max(lvl.width, line.length * TILE);
        
        for (var col = 0; col < line.length; col++) {
            var ch = line.charAt(col);
            var px = col * TILE;
            var py = row * TILE;
            
            if (ch === '#') {
                lvl.platforms.push({x: px, y: py, w: TILE, h: TILE, type: 'static'});
            } else if (ch === 'M') {
                lvl.platforms.push({x: px, y: py + 10, w: TILE * 2, h: 12, type: 'move', startX: px, endX: px + 96, dir: 1, speed: 1.5});
            } else if (ch === 'X') {
                lvl.hazards.push({x: px, y: py, w: TILE, h: TILE});
            } else if (ch === 'C') {
                lvl.coins.push({x: px + TILE/2, y: py + TILE/2, collected: false});
            } else if (ch === 'K') {
                lvl.checkpoints.push({x: px, y: py, w: TILE, h: TILE, active: false});
            } else if (ch === 'S') {
                lvl.playerStart = {x: px + 4, y: py + 4};
            } else if (ch === 'G') {
                lvl.goal = {x: px, y: py, w: TILE, h: TILE};
            } else if (ch === 'Y') {
                lvl.keys.push({x: px + 8, y: py + 8, w: 16, h: 16, taken: false});
            } else if (ch === 'D') {
                lvl.doors.push({x: px, y: py, w: TILE, h: TILE, open: false});
            } else if (ch === 'W') {
                lvl.enemies.push({type: "walker", x: px+4, y: py+4, w: TILE-8, h: TILE-8, vx: 0, vy: 0, dir: 1, speed: 1.2, minX: px - 96, maxX: px + 96, alive: true, hp: 1, hitFlash: 0});
            } else if (ch === 'F') {
                lvl.enemies.push({type: "flyer", x: px+4, y: py+4, baseY: py+4, w: TILE-8, h: TILE-8, amplitude: 40, speed: 1.5, angle: 0, dir: 1, minX: px - 96, maxX: px + 96, alive: true, hp: 1, hitFlash: 0});
            } else if (ch === 'H') {
                lvl.enemies.push({type: "shooter", x: px+4, y: py+4, w: TILE-8, h: TILE-8, cooldown: 100, timer: 0, alive: true, hp: 2, hitFlash: 0});
            }
        }
    }
    return lvl;
};

var loadLevel = function(index) {
    currentLevelIndex = index;
    currentLevel = parseLevel(levelData[index]);
    player.x = currentLevel.playerStart.x;
    player.y = currentLevel.playerStart.y;
    player.vx = 0;
    player.vy = 0;
    player.invincible = 0;
    player.jumpHeld = false;
    player.attackTimer = 0;
    player.attackCooldown = 0;
    player.jumpsLeft = 0;
    player.coyoteTimer = 0;
    player.jumpBufferTimer = 0;
    player.hp = player.maxHp;
    currentCheckpoint = {x: player.x, y: player.y};
    enemyBullets = [];
    playerBullets = [];
    particles = [];
    cam.x = 0;
    cam.y = 0;
};

var startGame = function() {
    gameState = "PLAYING";
    score = 0;
    coinPouch = 0;
    lives = 3;
    upgrades = { gun: false, doubleJump: false };
    keys = {};
    loadLevel(0);
};

var startLevel = function(index) {
    gameState = "PLAYING";
    score = 0;
    coinPouch = 0;
    lives = 3;
    upgrades = { gun: false, doubleJump: false };
    keys = {};
    loadLevel(index);
};

var takeDamage = function() {
    if (player.invincible > 0) { return; }
    player.hp--;
    addShake(8);
    spawnParticles(player.x + player.w/2, player.y + player.h/2, 10, color(255, 50, 50), 4);
    if (player.hp <= 0) {
        lives--;
        if (lives <= 0) {
            gameState = "GAMEOVER";
        } else {
            player.x = currentCheckpoint.x;
            player.y = currentCheckpoint.y;
            player.vx = 0;
            player.vy = 0;
            player.hp = player.maxHp;
            player.invincible = 120;
        }
    } else {
        player.invincible = 60;
        player.vy = -4;
    }
};

var killPlayer = function() {
    if (player.invincible > 0) { return; }
    player.hp = 0;
    takeDamage();
};

var updatePlayer = function() {
    if (keys[LEFT]) {
        player.vx = -MOVE_SPEED;
        player.facing = -1;
    } else if (keys[RIGHT]) {
        player.vx = MOVE_SPEED;
        player.facing = 1;
    } else {
        player.vx = 0;
    }
    
    if (keys[UP]) {
        player.jumpBufferTimer = 6;
    } else {
        if (player.jumpBufferTimer > 0) { player.jumpBufferTimer--; }
    }
    
    if (player.onGround) {
        player.coyoteTimer = 6;
        player.jumpsLeft = upgrades.doubleJump ? 1 : 0;
    } else {
        if (player.coyoteTimer > 0) { player.coyoteTimer--; }
    }
    
    if (player.jumpBufferTimer > 0) {
        if (player.coyoteTimer > 0) {
            player.vy = JUMP_FORCE;
            player.onGround = false;
            player.jumpHeld = true;
            player.coyoteTimer = 0;
            player.jumpBufferTimer = 0;
            player.jumpsLeft = upgrades.doubleJump ? 1 : 0;
            spawnParticles(player.x + player.w/2, player.y + player.h, 5, color(200, 200, 200), 2);
        } else if (upgrades.doubleJump && player.jumpsLeft > 0 && !player.jumpHeld) {
            player.vy = JUMP_FORCE;
            player.jumpsLeft = 0;
            player.jumpHeld = true;
            player.jumpBufferTimer = 0;
            spawnParticles(player.x + player.w/2, player.y + player.h/2, 8, color(100, 200, 255), 3);
        }
    }
    
    if (!keys[UP] && player.vy < -3) {
        player.vy = -3;
    }
    
    if (player.attackCooldown > 0) { player.attackCooldown--; }
    if (player.attackTimer > 0) { player.attackTimer--; }
    
    if (keys[88] && player.attackCooldown === 0) {
        player.attackTimer = 12;
        player.attackCooldown = 18;
    }
    if (upgrades.gun && keys[90] && player.attackCooldown === 0) {
        player.attackCooldown = 12;
        var sx = player.facing > 0 ? player.x + player.w : player.x;
        playerBullets.push({x: sx, y: player.y + player.h/2, vx: 9 * player.facing, w: 8, h: 8});
        spawnParticles(sx, player.y + player.h/2, 3, color(255, 200, 50), 2);
    }
    
    player.vy += GRAVITY;
    if (player.vy > MAX_FALL) { player.vy = MAX_FALL; }
    
    for (var i = 0; i < currentLevel.platforms.length; i++) {
        var p = currentLevel.platforms[i];
        if (p.type === 'move') {
            p.x += p.speed * p.dir;
            if (p.x >= p.endX) { p.x = p.endX; p.dir = -1; }
            if (p.x <= p.startX) { p.x = p.startX; p.dir = 1; }
        }
    }
    
    if (player.ridingPlatform && player.ridingPlatform.type === 'move') {
        player.x += player.ridingPlatform.speed * player.ridingPlatform.dir;
    }
    player.ridingPlatform = null;
    
    player.x += player.vx;
    for (var i2 = 0; i2 < currentLevel.platforms.length; i2++) {
        var p2 = currentLevel.platforms[i2];
        if (rectIntersect(player.x, player.y, player.w, player.h, p2.x, p2.y, p2.w, p2.h)) {
            if (player.vx > 0) { player.x = p2.x - player.w; } 
            else if (player.vx < 0) { player.x = p2.x + p2.w; }
            player.vx = 0;
        }
    }
    for (var d1 = 0; d1 < currentLevel.doors.length; d1++) {
        var door1 = currentLevel.doors[d1];
        if (!door1.open && rectIntersect(player.x, player.y, player.w, player.h, door1.x, door1.y, door1.w, door1.h)) {
            if (player.vx > 0) { player.x = door1.x - player.w; } 
            else if (player.vx < 0) { player.x = door1.x + door1.w; }
            player.vx = 0;
        }
    }
    
    player.y += player.vy;
    var wasInAir = !player.onGround;
    player.onGround = false;
    for (var j = 0; j < currentLevel.platforms.length; j++) {
        var p3 = currentLevel.platforms[j];
        if (rectIntersect(player.x, player.y, player.w, player.h, p3.x, p3.y, p3.w, p3.h)) {
            if (player.vy > 0) { 
                player.y = p3.y - player.h; 
                player.onGround = true; 
                player.ridingPlatform = p3;
                if (wasInAir && player.vy > 4) {
                    spawnParticles(player.x + player.w/2, player.y + player.h, 6, color(200, 200, 200), 2);
                }
            } else if (player.vy < 0) { 
                player.y = p3.y + p3.h; 
            }
            player.vy = 0;
        }
    }
    for (var d2 = 0; d2 < currentLevel.doors.length; d2++) {
        var door2 = currentLevel.doors[d2];
        if (!door2.open && rectIntersect(player.x, player.y, player.w, player.h, door2.x, door2.y, door2.w, door2.h)) {
            if (player.vy > 0) { player.y = door2.y - player.h; player.onGround = true; } 
            else if (player.vy < 0) { player.y = door2.y + door2.h; }
            player.vy = 0;
        }
    }
    
    if (player.y > currentLevel.height + 100) {
        killPlayer();
    }
    
    if (player.invincible > 0) { player.invincible--; }
    
    if (player.attackTimer > 0) {
        var swordX = player.facing > 0 ? player.x + player.w : player.x - 24;
        var swordY = player.y + 4;
        var swordW = 24;
        var swordH = 20;
        for (var k = 0; k < currentLevel.enemies.length; k++) {
            var e = currentLevel.enemies[k];
            if (e.alive && rectIntersect(swordX, swordY, swordW, swordH, e.x, e.y, e.w, e.h)) {
                e.hp--;
                e.hitFlash = 6;
                if (e.hp <= 0) {
                    e.alive = false;
                    score += 100;
                    coinPouch += 2;
                    spawnParticles(e.x + e.w/2, e.y + e.h/2, 10, color(255, 100, 100), 4);
                }
            }
        }
    }
};

var updateEnemies = function() {
    for (var i = 0; i < currentLevel.enemies.length; i++) {
        var e = currentLevel.enemies[i];
        if (!e.alive) { continue; }
        if (e.hitFlash > 0) { e.hitFlash--; }
        
        if (e.type === "walker") {
            e.vy += GRAVITY;
            if (e.vy > MAX_FALL) { e.vy = MAX_FALL; }
            
            e.x += e.speed * e.dir;
            for (var p = 0; p < currentLevel.platforms.length; p++) {
                var plat = currentLevel.platforms[p];
                if (rectIntersect(e.x, e.y, e.w, e.h, plat.x, plat.y, plat.w, plat.h)) {
                    if (e.dir > 0) { e.x = plat.x - e.w; } else { e.x = plat.x + plat.w; }
                    e.dir *= -1;
                }
            }
            
            e.y += e.vy;
            var onGround = false;
            for (var p2 = 0; p2 < currentLevel.platforms.length; p2++) {
                var plat2 = currentLevel.platforms[p2];
                if (rectIntersect(e.x, e.y, e.w, e.h, plat2.x, plat2.y, plat2.w, plat2.h)) {
                    if (e.vy > 0) { e.y = plat2.y - e.h; e.vy = 0; onGround = true; }
                }
            }
            
            if (onGround) {
                var checkX = e.dir > 0 ? e.x + e.w + 2 : e.x - 2;
                var hasGroundAhead = false;
                for (var p3 = 0; p3 < currentLevel.platforms.length; p3++) {
                    var plat3 = currentLevel.platforms[p3];
                    if (rectIntersect(checkX, e.y + e.h + 2, 2, 2, plat3.x, plat3.y, plat3.w, plat3.h)) {
                        hasGroundAhead = true;
                        break;
                    }
                }
                if (!hasGroundAhead) { e.dir *= -1; }
            }
            
            if (e.x > e.maxX) { e.dir = -1; }
            if (e.x < e.minX) { e.dir = 1; }
            
        } else if (e.type === "flyer") {
            e.angle += 0.1;
            e.y = e.baseY + sin(e.angle) * e.amplitude;
            e.x += e.speed * e.dir;
            if (e.x > e.maxX) { e.dir = -1; }
            if (e.x < e.minX) { e.dir = 1; }
            
        } else if (e.type === "shooter") {
            e.timer++;
            if (e.timer >= e.cooldown) {
                e.timer = 0;
                var dir = player.x > e.x ? 1 : -1;
                enemyBullets.push({x: e.x + e.w/2, y: e.y + e.h/2, vx: 4 * dir, w: 10, h: 10});
            }
        }
        
        if (rectIntersect(player.x, player.y, player.w, player.h, e.x, e.y, e.w, e.h)) {
            if (player.vy > 0 && player.y + player.h - player.vy <= e.y + 10) {
                e.alive = false;
                player.vy = STOMP_BOUNCE;
                score += 100;
                coinPouch += 2;
                spawnParticles(e.x + e.w/2, e.y + e.h/2, 10, color(255, 100, 100), 4);
            } else {
                takeDamage();
            }
        }
    }
    
    for (var b = enemyBullets.length - 1; b >= 0; b--) {
        var bul = enemyBullets[b];
        bul.x += bul.vx;
        
        var hitWall = false;
        for (var p4 = 0; p4 < currentLevel.platforms.length; p4++) {
            if (rectIntersect(bul.x, bul.y, bul.w, bul.h, currentLevel.platforms[p4].x, currentLevel.platforms[p4].y, currentLevel.platforms[p4].w, currentLevel.platforms[p4].h)) {
                hitWall = true;
                break;
            }
        }
        if (hitWall) {
            enemyBullets.splice(b, 1);
            continue;
        }
        
        if (rectIntersect(player.x, player.y, player.w, player.h, bul.x, bul.y, bul.w, bul.h)) {
            enemyBullets.splice(b, 1);
            takeDamage();
        }
    }
    
    for (var pb = playerBullets.length - 1; pb >= 0; pb--) {
        var pbul = playerBullets[pb];
        pbul.x += pbul.vx;
        
        var pHitWall = false;
        for (var pw = 0; pw < currentLevel.platforms.length; pw++) {
            if (rectIntersect(pbul.x, pbul.y, pbul.w, pbul.h, currentLevel.platforms[pw].x, currentLevel.platforms[pw].y, currentLevel.platforms[pw].w, currentLevel.platforms[pw].h)) {
                pHitWall = true;
                break;
            }
        }
        if (pHitWall || pbul.x < cam.x - 100 || pbul.x > cam.x + width + 100) {
            playerBullets.splice(pb, 1);
            continue;
        }
        
        for (var pe = 0; pe < currentLevel.enemies.length; pe++) {
            var en = currentLevel.enemies[pe];
            if (en.alive && rectIntersect(pbul.x, pbul.y, pbul.w, pbul.h, en.x, en.y, en.w, en.h)) {
                en.hp--;
                en.hitFlash = 6;
                playerBullets.splice(pb, 1);
                if (en.hp <= 0) {
                    en.alive = false;
                    score += 100;
                    coinPouch += 2;
                    spawnParticles(en.x + en.w/2, en.y + en.h/2, 10, color(255, 100, 100), 4);
                }
                break;
            }
        }
    }
};

var updateInteractables = function() {
    for (var i = 0; i < currentLevel.hazards.length; i++) {
        var h = currentLevel.hazards[i];
        if (rectIntersect(player.x, player.y, player.w, player.h, h.x, h.y + 16, h.w, h.h - 16)) {
            takeDamage();
        }
    }
    
    for (var j = 0; j < currentLevel.coins.length; j++) {
        var c = currentLevel.coins[j];
        if (!c.collected && dist(player.x + player.w/2, player.y + player.h/2, c.x, c.y) < 20) {
            c.collected = true;
            score += 10;
            coinPouch += 1;
            spawnParticles(c.x, c.y, 6, color(255, 215, 0), 2);
        }
    }
    
    for (var k = 0; k < currentLevel.checkpoints.length; k++) {
        var cp = currentLevel.checkpoints[k];
        if (!cp.active && rectIntersect(player.x, player.y, player.w, player.h, cp.x, cp.y, cp.w, cp.h)) {
            cp.active = true;
            currentCheckpoint = {x: cp.x + 4, y: cp.y + 4};
            player.hp = player.maxHp;
            spawnParticles(cp.x + 16, cp.y + 16, 10, color(0, 255, 0), 3);
        }
    }
    
    for (var y1 = 0; y1 < currentLevel.keys.length; y1++) {
        var ky = currentLevel.keys[y1];
        if (!ky.taken && rectIntersect(player.x, player.y, player.w, player.h, ky.x, ky.y, ky.w, ky.h)) {
            ky.taken = true;
            spawnParticles(ky.x + 8, ky.y + 8, 12, color(255, 215, 0), 4);
        }
    }
    
    var allKeysTaken = true;
    for (var y2 = 0; y2 < currentLevel.keys.length; y2++) {
        if (!currentLevel.keys[y2].taken) {
            allKeysTaken = false;
            break;
        }
    }
    
    for (var d = 0; d < currentLevel.doors.length; d++) {
        if (allKeysTaken && !currentLevel.doors[d].open) {
            currentLevel.doors[d].open = true;
            spawnParticles(currentLevel.doors[d].x + 16, currentLevel.doors[d].y + 16, 15, color(200, 200, 200), 5);
            addShake(4);
        }
    }
    
    if (currentLevel.goal && rectIntersect(player.x, player.y, player.w, player.h, currentLevel.goal.x, currentLevel.goal.y, currentLevel.goal.w, currentLevel.goal.h)) {
        if (currentLevelIndex < levelData.length - 1) {
            if (currentLevelIndex + 2 > unlockedLevels) {
                unlockedLevels = currentLevelIndex + 2;
            }
            shopNextLevel = currentLevelIndex + 1;
            gameState = "SHOP";
        } else {
            unlockedLevels = levelData.length;
            gameState = "WIN";
        }
    }
};

var updateParticles = function() {
    for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
        p.life--;
        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    }
};

var updateCamera = function() {
    shakeAmt *= 0.85;
    var sx = random(-shakeAmt, shakeAmt);
    var sy = random(-shakeAmt, shakeAmt);
    
    var lookAhead = player.facing * 60;
    var targetX = player.x + player.w/2 - width/2 + lookAhead;
    cam.x += (targetX - cam.x) * 0.08;
    cam.x = constrain(cam.x, 0, currentLevel.width - width);
    
    var targetY = player.y + player.h/2 - height/2;
    cam.y += (targetY - cam.y) * 0.08;
    cam.y = constrain(cam.y, 0, max(0, currentLevel.height - height));
    
    cam.renderX = cam.x + sx;
    cam.renderY = cam.y + sy;
};

var drawMenuBg = function() {
    background(15, 15, 30);
    fill(25, 20, 45);
    for(var i = 0; i < 10; i++) {
        var bx = i * 60 - (frameCount % 60);
        rect(bx, 300, 60, 100);
        rect(bx+10, 280, 40, 20);
        rect(bx+20, 260, 20, 20);
    }
    fill(35, 30, 60);
    for(var j = 0; j < 12; j++) {
        var bx2 = j * 40 - ((frameCount * 0.5) % 40);
        rect(bx2, 340, 40, 60);
        rect(bx2+10, 320, 20, 20);
    }
    noStroke();
    for(var k = 0; k < menuParticles.length; k++) {
        var p = menuParticles[k];
        p.y += p.vy;
        if(p.y > height) { p.y = 0; p.x = random(width); }
        fill(255, 255, 255, p.a);
        rect(p.x, p.y, p.r, p.r);
    }
};

var drawBtn = function(x, y, w, h, label, baseCol, hoverCol, txtSize, locked) {
    var hover = isHovering(x, y, w, h) && !locked;
    var c = hover ? hoverCol : baseCol;
    if (locked) { c = color(50, 50, 50); }
    
    fill(0, 0, 0);
    rect(x + 4, y + 4, w, h);
    
    fill(c);
    rect(x, y, w, h);
    
    if (hover) {
        stroke(255, 255, 255);
        strokeWeight(4);
        rect(x, y, w, h);
        noStroke();
    }
    
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(txtSize);
    text(label, x + w/2 + 2, y + h/2 + 2);
    
    fill(locked ? color(120, 120, 120) : color(255));
    text(label, x + w/2, y + h/2);
    textAlign(LEFT, BASELINE);
    
    if (locked) {
        fill(100, 100, 100);
        rect(x + w/2 - 10, y + h/2 + 5, 20, 16);
        rect(x + w/2 - 6, y + h/2 - 3, 12, 10);
        fill(40, 40, 40);
        rect(x + w/2 - 2, y + h/2 + 9, 4, 8);
    }
};

var drawShopBox = function(x, y, w, h, title, desc, cost, bought, canAfford) {
    var hover = isHovering(x, y, w, h) && !bought && canAfford;
    fill(0, 0, 0);
    rect(x+4, y+4, w, h);
    
    fill(bought ? color(40, 100, 40) : (canAfford ? color(60, 60, 90) : color(80, 40, 40)));
    if (hover) { fill(canAfford ? color(100, 200, 255) : color(100, 50, 50)); }
    rect(x, y, w, h);
    
    if (hover) {
        stroke(255);
        strokeWeight(4);
        rect(x, y, w, h);
        noStroke();
    }
    
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(14);
    text(title, x + w/2, y + 20);
    
    textSize(10);
    fill(200);
    text(desc, x + w/2, y + 50);
    
    fill(bought ? color(0, 255, 0) : (canAfford ? color(255, 215, 0) : color(255, 100, 100)));
    textSize(12);
    text(bought ? "SOLD OUT" : "COST: " + cost, x + w/2, y + h - 20);
    textAlign(LEFT, BASELINE);
};

var drawBackground = function() {
    background(100, 150, 220);
    
    fill(255, 255, 200);
    rect(width - 80, 40, 60, 60);
    rect(width - 70, 30, 40, 80);
    rect(width - 90, 50, 80, 40);
    
    fill(220, 220, 240);
    for(var i = 0; i < 8; i++) {
        var cx = i * 200 - (cam.x * 0.1 % 200);
        var cy1 = 60 + cam.y * 0.2;
        rect(cx, cy1, 60, 20);
        rect(cx + 20, cy1 - 20, 40, 20);
        rect(cx + 60, cy1 - 10, 30, 30);
    }
    
    fill(80, 120, 180);
    for (var j = -1; j < 10; j++) {
        var px = j * 120 - (cam.x * 0.2 % 120);
        var cy2 = 280 + cam.y * 0.4;
        rect(px, cy2, 120, 120);
        rect(px + 20, cy2 - 40, 80, 40);
        rect(px + 40, cy2 - 80, 40, 40);
    }
    
    fill(100, 140, 200);
    for (var k = -1; k < 12; k++) {
        var px2 = k * 80 - (cam.x * 0.4 % 80);
        var cy3 = 320 + cam.y * 0.6;
        rect(px2, cy3, 80, 80);
        rect(px2 + 20, cy3 - 40, 40, 40);
    }
};

var drawWorld = function() {
    pushMatrix();
    translate(-cam.renderX, -cam.renderY);
    
    noStroke();
    for (var i = 0; i < currentLevel.platforms.length; i++) {
        var p = currentLevel.platforms[i];
        if (p.type === 'move') {
            fill(80, 80, 80);
            rect(p.x, p.y, p.w, p.h);
            fill(200, 200, 50);
            rect(p.x, p.y, p.w, 4);
        } else {
            fill(100, 60, 20);
            rect(p.x, p.y, p.w, p.h);
            fill(50, 150, 50);
            rect(p.x, p.y, p.w, 8);
            fill(40, 120, 40);
            rect(p.x, p.y+8, p.w, 4);
            fill(80, 40, 10);
            for(var d=0; d<3; d++) {
                var dx = p.x + ((p.x * 7 + d * 13) % 24);
                var dy = p.y + 12 + ((p.y * 3 + d * 17) % 16);
                rect(dx, dy, 4, 4);
            }
        }
    }
    
    for (var d2 = 0; d2 < currentLevel.doors.length; d2++) {
        var door = currentLevel.doors[d2];
        fill(100, 50, 0);
        rect(door.x+2, door.y, door.w-4, door.h);
        if (door.open) {
            fill(0, 0, 0, 0);
        } else {
            fill(200, 200, 200);
            rect(door.x+6, door.y+4, 4, door.h-8);
            rect(door.x+14, door.y+4, 4, door.h-8);
            rect(door.x+22, door.y+4, 4, door.h-8);
            fill(100, 100, 100);
            rect(door.x+10, door.y+12, 12, 4);
        }
    }
    
    for (var y1 = 0; y1 < currentLevel.keys.length; y1++) {
        var ky = currentLevel.keys[y1];
        if (!ky.taken) {
            var kyBob = sin(frameCount * 0.1) * 3;
            fill(255, 215, 0);
            rect(ky.x+4, ky.y + kyBob, 8, 4);
            rect(ky.x+4, ky.y + kyBob + 4, 8, 8);
            rect(ky.x+12, ky.y + kyBob + 6, 4, 4);
            fill(200, 170, 0);
            rect(ky.x+6, ky.y + kyBob + 8, 4, 2);
        }
    }
    
    for (var j = 0; j < currentLevel.hazards.length; j++) {
        var h = currentLevel.hazards[j];
        fill(150, 150, 150);
        rect(h.x+12, h.y+8, 8, 24);
        rect(h.x+8, h.y+16, 16, 16);
        rect(h.x+4, h.y+24, 24, 8);
        fill(200, 200, 200);
        rect(h.x+12, h.y+8, 4, 24);
    }
    
    for (var k = 0; k < currentLevel.coins.length; k++) {
        var c = currentLevel.coins[k];
        if (!c.collected) {
            var cw = abs(sin(frameCount * 0.1 + k)) * 14 + 2;
            fill(255, 200, 0);
            rect(c.x - cw/2, c.y-8, cw, 16);
            fill(255, 230, 100);
            rect(c.x - cw/2 + 2, c.y-6, max(0, cw-4), 12);
            fill(200, 150, 0);
            rect(c.x - 1, c.y-4, 2, 8);
        }
    }
    
    for (var m = 0; m < currentLevel.checkpoints.length; m++) {
        var cp = currentLevel.checkpoints[m];
        fill(150, 150, 150);
        rect(cp.x+12, cp.y, 4, 32);
        fill(cp.active ? color(0, 255, 0) : color(255, 0, 0));
        rect(cp.x+16, cp.y+4, 12, 8);
    }
    
    if (currentLevel.goal) {
        var g = currentLevel.goal;
        fill(150, 150, 150);
        rect(g.x+12, g.y, 8, 32);
        fill(0, 255, 0);
        rect(g.x+20, g.y+4, 16, 12);
        fill(255, 255, 0);
        rect(g.x+24, g.y+8, 8, 4);
    }
    
    for (var n = 0; n < currentLevel.enemies.length; n++) {
        var e = currentLevel.enemies[n];
        if (!e.alive) { continue; }
        
        var eCol = e.hitFlash > 0 ? color(255, 255, 255) : null;
        
        if (e.type === "walker") {
            fill(eCol || color(150, 0, 200));
            rect(e.x, e.y+8, e.w, e.h-8);
            rect(e.x+4, e.y+4, e.w-8, 4);
            rect(e.x+8, e.y, e.w-16, 4);
            fill(255);
            rect(e.x+4, e.y+12, 6, 6);
            rect(e.x+14, e.y+12, 6, 6);
            fill(0);
            rect(e.x+6, e.y+14, 2, 2);
            rect(e.x+16, e.y+14, 2, 2);
        } else if (e.type === "flyer") {
            fill(eCol || color(255, 100, 200));
            rect(e.x+8, e.y+8, 8, 8);
            var wingY = (floor(frameCount/4)%2)*4;
            rect(e.x, e.y+4+wingY, 8, 4);
            rect(e.x+16, e.y+4+wingY, 8, 4);
            fill(255);
            rect(e.x+8, e.y+10, 2, 2);
            rect(e.x+14, e.y+10, 2, 2);
        } else if (e.type === "shooter") {
            fill(eCol || color(100, 100, 100));
            rect(e.x+4, e.y+12, 16, 12);
            rect(e.x+8, e.y+4, 8, 8);
            fill(200, 0, 0);
            var aimDir = player.x > e.x ? 1 : -1;
            if(aimDir === 1) { rect(e.x+16, e.y+8, 8, 4); }
            else { rect(e.x, e.y+8, 8, 4); }
        }
    }
    
    fill(255, 50, 50);
    for (var b = 0; b < enemyBullets.length; b++) {
        var bul = enemyBullets[b];
        rect(bul.x-4, bul.y-4, 8, 8);
        fill(255, 150, 150);
        rect(bul.x-2, bul.y-2, 4, 4);
        fill(255, 50, 50);
    }
    
    fill(100, 255, 100);
    for (var pb = 0; pb < playerBullets.length; pb++) {
        rect(playerBullets[pb].x-3, playerBullets[pb].y-3, 6, 6);
        fill(200, 255, 200);
        rect(playerBullets[pb].x-1, playerBullets[pb].y-1, 2, 2);
        fill(100, 255, 100);
    }
    
    for (var pi = 0; pi < particles.length; pi++) {
        var p2 = particles[pi];
        var a = (p2.life / p2.maxLife) * 255;
        fill(red(p2.col), green(p2.col), blue(p2.col), a);
        rect(p2.x - p2.size/2, p2.y - p2.size/2, p2.size, p2.size);
    }
    
    if (player.invincible === 0 || frameCount % 6 < 3) {
        pushMatrix();
        if (player.facing === -1) {
            translate(player.x + player.w, player.y);
            scale(-1, 1);
        } else {
            translate(player.x, player.y);
        }
        
        fill(255, 200, 150);
        rect(4, 0, 16, 12);
        fill(100, 50, 0);
        rect(4, 0, 16, 4);
        fill(0);
        rect(16, 4, 4, 4);
        
        fill(50, 100, 200);
        rect(2, 12, 20, 10);
        
        if (upgrades.gun) {
            fill(80, 80, 80);
            rect(18, 14, 8, 4);
        }
        
        if (player.attackTimer > 0) {
            fill(200, 200, 220);
            rect(22, 8, 12, 4);
            fill(150, 150, 150);
            rect(20, 6, 4, 8);
        }
        
        fill(30, 30, 100);
        if (abs(player.vx) > 0 && player.onGround) {
            var step = floor(frameCount / 4) % 2;
            rect(4, 22, 6, 6 + step*2);
            rect(14, 22, 6, 6 + (1-step)*2);
        } else {
            rect(4, 22, 6, 6);
            rect(14, 22, 6, 6);
        }
        
        popMatrix();
    }
    
    popMatrix();
};

var drawHUD = function() {
    fill(0, 0, 0, 180);
    rect(0, 0, width, 40);
    fill(255);
    textSize(16);
    text("SCORE: " + score, 10, 26);
    
    for(var i=0; i<player.maxHp; i++) {
        if(i < player.hp) {
            fill(220, 40, 40);
        } else {
            fill(60, 20, 20);
        }
        var hx = 120 + i*20;
        rect(hx, 14, 8, 4); rect(hx+12, 14, 8, 4);
        rect(hx-4, 18, 28, 8);
        rect(hx, 26, 20, 4);
        rect(hx+4, 30, 12, 4);
        rect(hx+8, 34, 4, 4);
    }
    
    fill(255);
    text("x " + lives, 200, 26);
    
    fill(255, 215, 0);
    rect(240, 14, 12, 16);
    rect(242, 10, 8, 20);
    fill(255);
    text(": " + coinPouch, 255, 26);
    
    fill(255);
    text("LVL: " + (currentLevelIndex + 1) + "/5", 320, 26);
    
    var targetX = 0, targetY = 0;
    var hasTarget = false;
    for(var k=0; k<currentLevel.keys.length; k++) {
        if(!currentLevel.keys[k].taken) {
            targetX = currentLevel.keys[k].x;
            targetY = currentLevel.keys[k].y;
            hasTarget = true;
            break;
        }
    }
    if(!hasTarget) {
        for(var d=0; d<currentLevel.doors.length; d++) {
            if(!currentLevel.doors[d].open) {
                targetX = currentLevel.doors[d].x;
                targetY = currentLevel.doors[d].y;
                hasTarget = true;
                break;
            }
        }
    }
    if(!hasTarget && currentLevel.goal) {
        targetX = currentLevel.goal.x;
        targetY = currentLevel.goal.y;
        hasTarget = true;
    }
    
    if(hasTarget) {
        var dx = targetX - (player.x + player.w/2);
        var dy = targetY - (player.y + player.h/2);
        var ang = atan2(dy, dx);
        
        pushMatrix();
        translate(width/2, 20);
        rotate(ang);
        fill(255, 255, 0);
        triangle(10, 0, -5, -5, -5, 5);
        popMatrix();
    }
};

draw = function() {
    noSmooth();
    
    if (gameState === "HOME") {
        drawMenuBg();
        
        textAlign(CENTER, CENTER);
        fill(0, 0, 0);
        textSize(54);
        text("PIXEL QUEST", width/2 + 4, 104);
        fill(0, 255, 200);
        text("PIXEL QUEST", width/2, 100);
        
        fill(200, 200, 255);
        textSize(16);
        text("AN 8-BIT OPEN WORLD JOURNEY", width/2, 140);
        textAlign(LEFT, BASELINE);
        
        drawBtn(width/2 - 100, 200, 200, 50, "PLAY", color(40, 200, 100), color(60, 240, 120), 22, false);
        drawBtn(width/2 - 100, 270, 200, 50, "HOW TO PLAY", color(200, 150, 40), color(240, 180, 60), 20, false);
        drawBtn(width/2 - 100, 340, 200, 50, "LEVEL SELECT", color(100, 100, 240), color(140, 140, 255), 20, false);
    } 
    else if (gameState === "HOWTO") {
        drawMenuBg();
        
        textAlign(CENTER, CENTER);
        fill(0, 255, 200);
        textSize(36);
        text("HOW TO PLAY", width/2, 60);
        textAlign(LEFT, BASELINE);
        
        fill(220, 220, 220);
        textSize(14);
        text("CONTROLS:", 80, 110);
        text("LEFT/RIGHT ARROWS: MOVE", 100, 135);
        text("UP ARROW: JUMP (HOLD FOR HIGHER)", 100, 160);
        text("X: SWING SWORD", 100, 185);
        text("Z: SHOOT GUN (IF BOUGHT)", 100, 210);
        text("COLLECT KEYS (Y) TO OPEN DOORS (D)", 100, 235);
        text("STOMP OR KILL ENEMIES FOR COINS.", 100, 260);
        text("REACH THE GREEN FLAG TO WIN.", 100, 285);
        
        drawBtn(width/2 - 60, 320, 120, 40, "BACK", color(150, 150, 150), color(200, 200, 200), 18, false);
    } 
    else if (gameState === "LEVELSELECT") {
        drawMenuBg();
        
        textAlign(CENTER, CENTER);
        fill(0, 255, 200);
        textSize(36);
        text("SELECT LEVEL", width/2, 80);
        textAlign(LEFT, BASELINE);
        
        var btnW = 80, btnH = 80, gap = 20;
        var startX = width/2 - (3 * btnW + 2 * gap)/2;
        var startY = 160;
        
        for (var i = 0; i < 5; i++) {
            var row = floor(i / 3);
            var col = i % 3;
            var bx = startX + col * (btnW + gap);
            var by = startY + row * (btnH + gap);
            var locked = (i + 1 > unlockedLevels);
            drawBtn(bx, by, btnW, btnH, locked ? "" : (i+1).toString(), color(60, 60, 90), color(100, 200, 255), 32, locked);
        }
        
        drawBtn(width/2 - 60, 380, 120, 40, "BACK", color(150, 150, 150), color(200, 200, 200), 18, false);
    } 
    else if (gameState === "SHOP") {
        drawMenuBg();
        
        textAlign(CENTER, CENTER);
        fill(0, 0, 0);
        textSize(36);
        text("SHOP", width/2 + 3, 63);
        fill(0, 255, 200);
        text("SHOP", width/2, 60);
        
        fill(255, 215, 0);
        textSize(18);
        text("COINS: " + coinPouch, width/2, 95);
        textAlign(LEFT, BASELINE);
        
        drawShopBox(40, 130, 100, 140, "GUN", "PRESS Z TO SHOOT", 4, upgrades.gun, coinPouch >= 4);
        drawShopBox(150, 130, 100, 140, "D-JUMP", "JUMP TWICE", 6, upgrades.doubleJump, coinPouch >= 6);
        drawShopBox(260, 130, 100, 140, "LIFE", "+1 HEART", 3, false, coinPouch >= 3);
        
        drawBtn(width/2 - 100, 300, 200, 50, "NEXT LEVEL", color(40, 200, 100), color(60, 240, 120), 20, false);
    }
    else if (gameState === "PLAYING") {
        drawBackground();
        updatePlayer();
        updateEnemies();
        updateInteractables();
        updateParticles();
        updateCamera();
        drawWorld();
        drawHUD();
    } 
    else if (gameState === "GAMEOVER") {
        drawBackground();
        drawWorld();
        drawHUD();
        
        fill(0, 0, 0, 180);
        rect(0, 0, width, height);
        textAlign(CENTER, CENTER);
        fill(0, 0, 0);
        textSize(40);
        text("GAME OVER", width/2 + 4, height/2 - 26);
        fill(255, 0, 0);
        text("GAME OVER", width/2, height/2 - 30);
        
        fill(255);
        textSize(20);
        text("FINAL SCORE: " + score, width/2, height/2 + 10);
        text("CLICK TO RETURN HOME", width/2, height/2 + 50);
        textAlign(LEFT, BASELINE);
    } 
    else if (gameState === "WIN") {
        drawMenuBg();
        
        textAlign(CENTER, CENTER);
        fill(0, 0, 0);
        textSize(48);
        text("YOU WIN!", width/2 + 4, height/2 - 36);
        fill(0, 255, 0);
        text("YOU WIN!", width/2, height/2 - 40);
        
        fill(255);
        textSize(20);
        text("FINAL SCORE: " + score, width/2, height/2 + 10);
        text("CLICK TO RETURN HOME", width/2, height/2 + 50);
        textAlign(LEFT, BASELINE);
    }
};

keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};

mousePressed = function() {
    if (gameState === "HOME") {
        if(isHovering(width/2 - 100, 200, 200, 50)) {
            startGame();
        } else if(isHovering(width/2 - 100, 270, 200, 50)) {
            gameState = "HOWTO";
        } else if(isHovering(width/2 - 100, 340, 200, 50)) {
            gameState = "LEVELSELECT";
        }
    } else if (gameState === "HOWTO") {
        if(isHovering(width/2 - 60, 320, 120, 40)) {
            gameState = "HOME";
        }
    } else if (gameState === "LEVELSELECT") {
        if(isHovering(width/2 - 60, 380, 120, 40)) {
            gameState = "HOME";
        } else {
            var btnW = 80, btnH = 80, gap = 20;
            var startX = width/2 - (3 * btnW + 2 * gap)/2;
            var startY = 160;
            for (var i = 0; i < 5; i++) {
                var row = floor(i / 3);
                var col = i % 3;
                var bx = startX + col * (btnW + gap);
                var by = startY + row * (btnH + gap);
                var locked = (i + 1 > unlockedLevels);
                if(!locked && isHovering(bx, by, btnW, btnH)) {
                    startLevel(i);
                    break;
                }
            }
        }
    } else if (gameState === "SHOP") {
        if(isHovering(width/2 - 100, 300, 200, 50)) {
            loadLevel(shopNextLevel);
            gameState = "PLAYING";
        } else if (!upgrades.gun && isHovering(40, 130, 100, 140) && coinPouch >= 4) {
            coinPouch -= 4; 
            upgrades.gun = true;
        } else if (!upgrades.doubleJump && isHovering(150, 130, 100, 140) && coinPouch >= 6) {
            coinPouch -= 6; 
            upgrades.doubleJump = true;
        } else if (isHovering(260, 130, 100, 140) && coinPouch >= 3) {
            coinPouch -= 3; 
            lives++;
        }
    } else if (gameState === "GAMEOVER" || gameState === "WIN") {
        gameState = "HOME";
    }
};