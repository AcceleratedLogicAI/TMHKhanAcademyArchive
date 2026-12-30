/* jshint ignore:start */
// *** Environment and Constants ***
var GRAVITY = 0.5;
var JUMP_FORCE = -10;
var PLATFORM_HEIGHT = 15;
var RESPAWN_TIME = 180;
var AID_RESPAWN_TIME = 600;
var POWERUP_RESPAWN_TIME = 720;
var STAR_RESPAWN_TIME = 1200;
var SMASHBALL_RESPAWN_TIME = 1800;
var MINE_RESPAWN_TIME = 600; // NEW
var WEAPON_DURATION = 600;
var INVINCIBLE_TIME = 120;
var STAR_TIME = 480;
var KILLS_TO_WIN = 5;
var SCORE_TO_WIN = 500;
var LIVES_START = 3;
var STUN_TIME = 30;
var SHIELD_MAX_HEALTH = 100;
var SHIELD_BREAK_STUN = 120;
var WORLD_WIDTH = 800;
var WORLD_HEIGHT = 600;
var camX = 400;
var camY = 300;
var camZoom = 1;

// *** Gun Game Weapon List ***
var gunGameList = ["pistol", "shotgun", "minigun", "laser_gun", "rocket_launcher"];

// *** Input Array ***
var keys = {};
var keysJustPressed = {}; // For single-press mechanics like Grab/Parry
keyPressed = function() {
    if (!keys[keyCode]) { // Only set justPressed if it wasn't already down
        keysJustPressed[keyCode] = true;
    }
    keys[keyCode] = true;
};
keyReleased = function() { keys[keyCode] = false; };

// *** Game States ***
var gameState = 0; // 0: Menu, 1: Game, 2: Game Over, 3: Paused
var gameMode = "kills";
var winner = null;

// *** Map Data (Already Modular) ***
var maps = [
    {
        name: "Classic",
        hazard: { type: "none" },
        spawns: [{x: 150, y: 50}, {x: 650, y: 50}, {x: 150, y: 200}, {x: 650, y: 200}],
        platforms: [
            { x: -10, y: 0, w: 20, h: WORLD_HEIGHT }, { x: WORLD_WIDTH - 10, y: 0, w: 20, h: WORLD_HEIGHT },
            { x: 50, y: 500, w: 200, h: PLATFORM_HEIGHT }, { x: 550, y: 500, w: 200, h: PLATFORM_HEIGHT },
            { x: 300, y: 400, w: 200, h: PLATFORM_HEIGHT, isBouncy: true },
            { x: 100, y: 300, w: 100, h: PLATFORM_HEIGHT }, { x: 600, y: 300, w: 100, h: PLATFORM_HEIGHT },
            { x: 200, y: 150, w: 120, h: PLATFORM_HEIGHT }, { x: 480, y: 150, w: 120, h: PLATFORM_HEIGHT },
            { x: 350, y: 250, w: 100, h: PLATFORM_HEIGHT, isMoving: true, moveSpeed: 1.5, minX: 300, maxX: 400 }
        ]
    },
    {
        name: "Sky Fall",
        hazard: { type: "wind", strength: 0.05 },
        spawns: [{x: 100, y: 50}, {x: 700, y: 50}, {x: 100, y: 250}, {x: 700, y: 250}],
        platforms: [
            { x: -10, y: 0, w: 20, h: WORLD_HEIGHT }, { x: WORLD_WIDTH - 10, y: 0, w: 20, h: WORLD_HEIGHT },
            { x: 300, y: 550, w: 200, h: PLATFORM_HEIGHT, isBouncy: true },
            { x: 50, y: 100, w: 100, h: PLATFORM_HEIGHT }, { x: 650, y: 100, w: 100, h: PLATFORM_HEIGHT },
            { x: 50, y: 300, w: 100, h: PLATFORM_HEIGHT }, { x: 650, y: 300, w: 100, h: PLATFORM_HEIGHT },
            { x: 350, y: 200, w: 100, h: PLATFORM_HEIGHT },
            { x: 200, y: 400, w: 100, h: PLATFORM_HEIGHT, isMoving: true, moveSpeed: 2, minX: 150, maxX: 300 },
            { x: 500, y: 400, w: 100, h: PLATFORM_HEIGHT, isMoving: true, moveSpeed: -2, minX: 400, maxX: 550 }
        ]
    },
    {
        name: "The Pit",
        hazard: { type: "lava", y: 580, h: 20 },
        spawns: [{x: 50, y: 450}, {x: 750, y: 450}, {x: 150, y: 450}, {x: 650, y: 450}],
        platforms: [
            { x: -10, y: 0, w: 20, h: WORLD_HEIGHT }, { x: WORLD_WIDTH - 10, y: 0, w: 20, h: WORLD_HEIGHT },
            { x: 0, y: 550, w: 800, h: PLATFORM_HEIGHT },
            { x: 200, y: 450, w: 400, h: PLATFORM_HEIGHT },
            { x: 300, y: 350, w: 200, h: PLATFORM_HEIGHT }
        ]
    }
];
var selectedMap = 0;

// *** Team Data ***
var teamMode = false;
var teamColors = [ color(255, 80, 80), color(80, 80, 255), color(80, 255, 80), color(255, 255, 80) ];
var teamKills = [0, 0, 0, 0];
var winningTeamNum = -1;

// *** AI Smartness ***
var aiSmartnessSetting = 5;

// *** Color & Character Selections ***
var colorOptions = [
    { color: color(255, 0, 0), name: "Red" }, { color: color(0, 0, 255), name: "Blue" },
    { color: color(0, 255, 0), name: "Green" }, { color: color(255, 255, 0), name: "Yellow" },
    { color: color(255, 100, 0), name: "Orange" }, { color: color(150, 0, 255), name: "Purple" }
];
var selectedColors = [0, 1, 2, 3];
var selectedCharacters = [0, 0, 0, 0];
var playerControlTypes = ["human", "ai", "ai", "none"];
var playerTeams = [0, 1, 0, 1];

// *** Hazard & KOTH Data ***
var hazards = [];
var hill = { x: 350, y: 350, w: 100, h: 50, active: false };
var playerScores = [0, 0, 0, 0];
var teamScores = [0, 0, 0, 0];
var windDirection = 1;
var windTimer = 300;

// *** Player Data Structure ***
var Player = function(x, y, controls) {
    this.startX = x; this.startY = y;
    this.x = x; this.y = y;
    this.w = 20; this.h = 30;
    this.velY = 0; this.velX = 0;
    this.onGround = false; this.jumpsLeft = 2; this.isOnWall = 0;
    this.health = 0;
    this.color = color(255);
    this.controls = controls;
    this.controlType = "human";
    this.kills = 0; this.lives = LIVES_START; this.isOut = false;
    this.respawnTimer = 0; this.invincibleTimer = 0; this.lastDir = 1;
    this.shootCooldown = 0;
    this.weapon = "pistol";
    this.weaponTimer = 0;
    this.lastHitBy = null;
    this.aiState = "attacking";
    this.weaponIndex = 0;
    this.aiSmartness = 5;
    this.meleeTimer = 0;
    this.meleeCooldown = 0;
    this.stunTimer = 0;
    this.isShielding = false;
    this.shieldHealth = SHIELD_MAX_HEALTH;
    this.shieldBreakTimer = 0;
    this.isGrabbingLedge = false;
    this.ledgePlatSide = 0;
    this.hasFinalSmash = false;
    this.finalSmashTimer = 0;
    this.team = 0;
    this.character = "Brawler";
    this.maxSpeed = 4;
    this.jumpForce = -10;
    this.gravityScale = 1.0;
    this.knockbackScale = 1.0;
    this.totalJumps = 2;
    this.canWallStick = false;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.airDodgeTimer = 0;
    this.airDodgeCooldown = 0;
    this.airDodgeDirection = { x: 0, y: 0 };
    this.turret = null;
    this.slowTimer = 0;
    this.poisonTimer = 0;
    this.poisonOwner = null;
    this.parryTimer = 0; 
    this.isChargingMelee = false;
    this.meleeCharge = 0;
    this.grabTimer = 0;
    this.grabbedPlayer = null;
    this.aiDecisionTimer = 0;
    this.aiTarget = null;
    
    // NEW: Specter Energy
    this.energy = 100;
    this.maxEnergy = 100;
    this.isInvisible = false;
    
    // NEW: Proximity Mine
    this.hasMine = false;
    
    // MODULAR: Moveset functions
    this.onJumpPress = function(p) {};
    this.onShootPress = function(p) {};
    this.onShootHold = function(p) {};
    this.onMeleePress = function(p) {};
    this.onMeleeHold = function(p) {};
    this.onMeleeRelease = function(p) {};
    this.onShieldPress = function(p) {};
    this.onShieldHold = function(p) {};
    this.onFinalSmash = function(p) {};
};

// *** Player Controls ***
var players = [
    new Player(150, 50, { left: 65, right: 68, jump: 87, shoot: 81, melee: 83, shield: 69 }), // P1
    new Player(650, 50, { left: 70, right: 72, jump: 84, shoot: 85, melee: 89, shield: 82 }), // P2
    new Player(150, 200, { left: 74, right: 76, jump: 73, shoot: 79, melee: 75, shield: 80 }), // P3
    new Player(650, 200, { left: 37, right: 39, jump: 38, shoot: 191, melee: 190, shield: 188 }) // P4
];

// *** Platforms ***
var platforms = [];

// *** Item Data ***
var bullets = [];
var mines = []; // NEW: Proximity Mine
var aidSpawns = [ { x: 400, y: 160 }, { x: 200, y: 280 }, { x: 600, y: 280 } ];
var aidKit = { x: 400, y: 160, w: 15, h: 15, active: true, healAmount: 30, respawnTimer: 0 };
var powerUpSpawns = [ { x: 400, y: 100 }, { x: 100, y: 80 }, { x: 700, y: 80 } ];
var powerUp = { x: 400, y: 100, w: 15, h: 15, active: true, respawnTimer: 0, type: "shotgun" };
var starSpawns = [ { x: 400, y: 50 }, { x: 200, y: 150 }, { x: 600, y: 150 } ];
var star = { x: 400, y: 50, w: 15, h: 15, active: true, respawnTimer: 0 };
var smashBallSpawns = [ { x: 400, y: 300 } ];
var smashBall = { x: 400, y: 300, w: 20, h: 20, active: true, respawnTimer: 0 };
// NEW: Proximity Mine
var mineSpawns = [ { x: 400, y: 350 }, { x: 100, y: 450 }, { x: 700, y: 450 } ];
var proximityMine = { x: 400, y: 350, w: 15, h: 15, active: true, respawnTimer: 0 };


// *** Turret Data (Engineer) ***
var Turret = function(x, y, owner) {
    this.x = x; this.y = y;
    this.w = 20; this.h = 20;
    this.owner = owner;
    this.health = 50;
    this.shootCooldown = 0;
    this.lifetime = 400;
};

// *** Team Helper Function ***
var isFriendly = function(p1, p2) {
    if (p1 === null || p2 === null) { return false; }
    if (!teamMode) { return false; }
    return (p1.team === p2.team);
};


// *** Stock Mode Win Checker ***
var checkStockWinCondition = function() {
    var playersLeft = 0;
    var lastPlayer = null;
    var teamsLeft = [false, false, false, false];
    
    for (var j = 0; j < players.length; j++) {
        var p = players[j];
        if (p.controlType === "none") { continue; }
        if (!p.isOut) {
            playersLeft++;
            lastPlayer = p;
            if (teamMode) { teamsLeft[p.team] = true; }
        }
    }
    
    if (teamMode) {
        var numTeamsLeft = 0;
        var lastTeam = -1;
        for (var t = 0; t < teamsLeft.length; t++) {
            if (teamsLeft[t]) {
                numTeamsLeft++;
                lastTeam = t;
            }
        }
        if (numTeamsLeft <= 1) {
            gameState = 2;
            winner = null;
            winningTeamNum = lastTeam;
        }
    } else {
        if (playersLeft <= 1) {
            gameState = 2;
            winner = lastPlayer;
            winningTeamNum = -1;
        }
    }
};

// ===================================================================
//
//               MODULAR MOVESET FUNCTIONS
//
// ===================================================================

// --- Standard Jumps ---
var onJumpPress_Standard = function(p) {
    if (p.onGround) {
        p.velY = p.jumpForce; p.jumpsLeft = p.totalJumps - 1; p.onGround = false;
    } else if (p.jumpsLeft > 0) {
        p.velY = p.jumpForce; p.jumpsLeft--; p.onGround = false;
    }
};
var onJumpPress_WallJump = function(p) {
    if (p.onGround) {
        p.velY = p.jumpForce; p.jumpsLeft = p.totalJumps - 1; p.onGround = false;
    } else if (p.isOnWall !== 0) {
        p.velY = p.jumpForce; p.velX = -p.isOnWall * 5;
        p.jumpsLeft = p.totalJumps - 1; p.isOnWall = 0;
    } else if (p.jumpsLeft > 0) {
        p.velY = p.jumpForce; p.jumpsLeft--; p.onGround = false;
    }
};

// --- Standard Melee (Chargeable) ---
var onMeleePress_Charge = function(p) {
    if (p.meleeCooldown > 0) { return; }
    if (p.onGround) { // Can only charge on ground
        p.isChargingMelee = true;
        p.meleeCharge = 0;
    } else { // Regular air melee
        p.meleeTimer = (p.character === "Knight" ? 10 : 5);
        p.meleeCooldown = (p.character === "Knight" ? 60 : 30);
        p.meleeCharge = 0;
    }
};
var onMeleeHold_Charge = function(p) {
    if (p.isChargingMelee) {
        p.meleeCharge = min(p.meleeCharge + 1, 120); // Charge for up to 2 seconds
        p.velX = 0; // Root player
        if (!p.onGround) { p.isChargingMelee = false; p.meleeCharge = 0; } // Cancel if you fall
    }
};
var onMeleeRelease_Charge = function(p) {
    if (p.isChargingMelee) {
        p.isChargingMelee = false;
        p.meleeTimer = (p.character === "Knight" ? 10 : 5);
        p.meleeCooldown = (p.character === "Knight" ? 60 : 30) + p.meleeCharge / 2;
    }
};

// --- Standard Shoot (Holdable, checks for Mine) ---
var onShootPress_Standard = function(p) { 
    // NEW: Proximity Mine
    if (p.hasMine) {
        mines.push({x: p.x, y: p.y + p.h - 10, w: 10, h: 10, owner: p, timer: 10});
        p.hasMine = false;
        return;
    }
    
    // B-Reverse Logic
    if (p.character === "Acrobat" || p.character === "Basketballer") {
        var reverseDir = 0;
        if (keys[p.controls.left] && p.lastDir === 1) { reverseDir = -1; }
        if (keys[p.controls.right] && p.lastDir === -1) { reverseDir = 1; }

        if (reverseDir !== 0) {
            p.velX *= -0.8; // Reverse momentum
            p.lastDir = reverseDir;
        }
    }
    
    shootBullet(p); // Fire first shot
};
var onShootHold_Standard = function(p) {
    if (p.hasMine) { return; } // Can't hold-to-shoot if you have a mine
    shootBullet(p); // Cooldown is handled inside shootBullet
};

// --- Special Shoot: Grab ---
var onShootPress_Grab = function(p) {
    if (p.onGround && p.grabTimer <= 0) {
        var target = null;
        var minDis = 40; // Grab range
        for (var i = 0; i < players.length; i++) {
            var other = players[i];
            if (p === other || other.isOut || other.respawnTimer > 0 || isFriendly(p, other)) { continue; }
            var d = dist(p.x + p.w/2, p.y + p.h/2, other.x + other.w/2, other.y + other.h/2);
            if (d < minDis && abs(other.y - p.y) < p.h && (other.x - p.x) * p.lastDir > 0) { // Must be in front
                target = other;
                minDis = d;
            }
        }
        if (target) {
            p.grabTimer = 120; // 2 second grab window
            p.grabbedPlayer = target;
            target.stunTimer = 120; // Stun them
            target.velX = 0; target.velY = 0;
            p.velX = 0;
        }
    }
};
var onShootHold_NoOp = function(p) { /* Do nothing for Knight/Boxer */ };

// --- Standard Shield (Parry + Hold) ---
var onShieldPress_Standard = function(p) {
    if (p.shieldBreakTimer <= 0 && p.shieldHealth > 0) {
        p.parryTimer = 5; // 5-frame parry window
    }
};
var onShieldHold_Standard = function(p) {
    if (p.shieldBreakTimer <= 0 && p.onGround) {
        p.isShielding = true; p.velX = 0; p.shieldHealth -= 0.2;
    }
};

// --- Special Shield: Rogue Dash ---
var onShieldPress_RogueDash = function(p) {
    if (p.dashCooldown <= 0) {
        p.dashTimer = 10;
        p.dashCooldown = 60;
        p.invincibleTimer = 10;
    }
};
var onShieldHold_NoOp = function(p) { /* Do nothing */ };

// --- Special Shield: Engineer Turret ---
var onShieldPress_EngineerTurret = function(p) {
    if (p.onGround && !p.turret) {
        p.turret = new Turret(p.x + p.w / 2 - 10, p.y + p.h - 20, p);
        p.stunTimer = 30; // Self-stun
    }
};

// --- Special Shield: Air Dodge (All non-shielders) ---
var onShieldPress_AirDodge = function(p) {
    if (!p.onGround && p.airDodgeCooldown <= 0) {
        p.airDodgeTimer = 15;
        p.airDodgeCooldown = 90;
        var dirX = 0; var dirY = 0;
        if (keys[p.controls.left]) { dirX = -1; }
        else if (keys[p.controls.right]) { dirX = 1; }
        if (keys[p.controls.jump]) { dirY = -1; }
        else if (keys[p.controls.melee]) { dirY = 1; } // "Down"
        if (dirX === 0 && dirY === 0) { dirY = 0.01; }
        p.airDodgeDirection = { x: dirX, y: dirY };
    }
};

// --- NEW: Special Shield: Specter ---
var onShieldPress_Specter = function(p) {
    if (p.onGround) {
        // Start Invisibility
        if (p.energy > 0) {
            p.isShielding = true; // Use shielding as the "is invisible" flag
            p.isInvisible = true;
        }
    } else {
        // Air Dash Teleport
        if (p.airDodgeCooldown <= 0 && p.energy >= 30) {
            p.airDodgeTimer = 10; // Shorter teleport
            p.airDodgeCooldown = 40;
            p.energy -= 30;
            p.invincibleTimer = 10;
            var dirX = 0; var dirY = 0;
            if (keys[p.controls.left]) { dirX = -1; }
            else if (keys[p.controls.right]) { dirX = 1; }
            if (keys[p.controls.jump]) { dirY = -1; }
            else if (keys[p.controls.melee]) { dirY = 1; } // "Down"
            if (dirX === 0 && dirY === 0) { dirX = p.lastDir; } // Default forward
            p.airDodgeDirection = { x: dirX * 2, y: dirY * 2 }; // Longer distance
        }
    }
};
var onShieldHold_Specter = function(p) {
    if (p.onGround && p.isShielding) {
        p.energy -= 0.5; // Drain energy
        p.velX = 0;
        if (p.energy <= 0) {
            p.isShielding = false;
            p.isInvisible = false;
        }
    }
};

// --- Final Smashes ---
var onFinalSmash_Knight = function(p) {
    p.finalSmashTimer = 60; p.invincibleTimer = 60;
    p.velX = 0; p.velY = 0;
    for (var i = 0; i < players.length; i++) {
        var other = players[i];
        if (p === other || other.isOut || isFriendly(p, other)) { continue; }
        if (other.onGround) {
            damagePlayer(other, 30, p);
            other.velY = -15 * other.knockbackScale;
            other.stunTimer = 60;
        }
    }
};
var onFinalSmash_Rogue = function(p) {
    p.finalSmashTimer = 40; p.invincibleTimer = 40;
    p.velX = p.lastDir * 15; p.velY = 0;
};
var onFinalSmash_Climber = function(p) {
    p.finalSmashTimer = 10; p.invincibleTimer = 10;
    p.velX = 0; p.velY = 0;
    for (var i = 0; i < players.length; i++) {
        var other = players[i];
        if (p === other || other.isOut || isFriendly(p, other)) { continue; }
        other.slowTimer = 300; // 5 second slow
        damagePlayer(other, 5, p);
    }
};
var onFinalSmash_Acrobat = function(p) {
    p.finalSmashTimer = 600; // 10 second duration
    p.invincibleTimer = 10;
    p.velX = 0; p.velY = 0;
};
var onFinalSmash_Engineer = function(p) {
    p.finalSmashTimer = 10; p.invincibleTimer = 10;
    if (p.turret) { p.turret.health = 0; p.turret = null; }
    p.turret = new Turret(p.x, p.y, p);
    p.turret.health = 100; p.turret.lifetime = 1000; p.turret.shootCooldown = 15;
};
var onFinalSmash_Basketballer = function(p) {
    p.finalSmashTimer = 180; // 3 seconds "on fire"
    p.invincibleTimer = 180;
    p.shootCooldown = 0; // Reset cooldown
};
var onFinalSmash_Boxer = function(p) {
    p.finalSmashTimer = 60; // 1 second flurry
    p.invincibleTimer = 60;
    p.velX = 0; p.velY = 0;
};
var onFinalSmash_Specter = function(p) {
    p.finalSmashTimer = 300; // 5 seconds
    p.invincibleTimer = 300;
    p.isInvisible = true;
    for (var i = 0; i < players.length; i++) {
        if (players[i] !== p) {
            players[i].isHaunted = false; // Add a temporary flag
        }
    }
};

// *** Character Data (MODULAR) ***
var characterOptions = ["Specter", "Knight", "Rogue", "Climber", "Acrobat", "Engineer", "Basketballer", "Boxer"];
var characterStats = {
    "Specter": { 
        maxSpeed: 4.2, jumpForce: -10, gravityScale: 1.0, knockbackScale: 1.0, totalJumps: 2, canWallStick: false,
        onJumpPress: onJumpPress_Standard,
        onShootPress: onShootPress_Standard, onShootHold: onShootHold_Standard,
        onMeleePress: onMeleePress_Charge, onMeleeHold: onMeleeHold_Charge, onMeleeRelease: onMeleeRelease_Charge,
        onShieldPress: onShieldPress_Specter, onShieldHold: onShieldHold_Specter,
        onFinalSmash: onFinalSmash_Specter
    },
    "Knight": { 
        maxSpeed: 3, jumpForce: -11, gravityScale: 1.1, knockbackScale: 0.8, totalJumps: 2, canWallStick: false,
        onJumpPress: onJumpPress_Standard,
        onShootPress: onShootPress_Grab, onShootHold: onShootHold_NoOp,
        onMeleePress: onMeleePress_Charge, onMeleeHold: onMeleeHold_Charge, onMeleeRelease: onMeleeRelease_Charge,
        onShieldPress: onShieldPress_Standard, onShieldHold: onShieldHold_Standard,
        onFinalSmash: onFinalSmash_Knight
    },
    "Rogue": { 
        maxSpeed: 5.5, jumpForce: -10, gravityScale: 1.0, knockbackScale: 1.2, totalJumps: 3, canWallStick: false,
        onJumpPress: onJumpPress_Standard,
        onShootPress: onShootPress_Standard, onShootHold: onShootHold_Standard,
        onMeleePress: onMeleePress_Charge, onMeleeHold: onMeleeHold_Charge, onMeleeRelease: onMeleeRelease_Charge,
        onShieldPress: onShieldPress_RogueDash, onShieldHold: onShieldHold_NoOp,
        onFinalSmash: onFinalSmash_Rogue
    },
    "Climber": { 
        maxSpeed: 4.2, jumpForce: -10.5, gravityScale: 1.0, knockbackScale: 0.9, totalJumps: 2, canWallStick: true,
        onJumpPress: onJumpPress_WallJump,
        onShootPress: onShootPress_Standard, onShootHold: onShootHold_Standard,
        onMeleePress: onMeleePress_Charge, onMeleeHold: onMeleeHold_Charge, onMeleeRelease: onMeleeRelease_Charge,
        onShieldPress: onShieldPress_Standard, onShieldHold: onShieldHold_Standard,
        onFinalSmash: onFinalSmash_Climber
    },
    "Acrobat": { 
        maxSpeed: 4.0, jumpForce: -10, gravityScale: 1.0, knockbackScale: 1.1, totalJumps: 4, canWallStick: false,
        onJumpPress: onJumpPress_Standard,
        onShootPress: onShootPress_Standard, onShootHold: onShootHold_Standard,
        onMeleePress: onMeleePress_Charge, onMeleeHold: onMeleeHold_Charge, onMeleeRelease: onMeleeRelease_Charge,
        onShieldPress: onShieldPress_Standard, onShieldHold: onShieldHold_Standard,
        onFinalSmash: onFinalSmash_Acrobat
    },
    "Engineer": { 
        maxSpeed: 3.5, jumpForce: -10, gravityScale: 1.0, knockbackScale: 1.0, totalJumps: 2, canWallStick: false,
        onJumpPress: onJumpPress_Standard,
        onShootPress: onShootPress_Standard, onShootHold: onShootHold_Standard,
        onMeleePress: onMeleePress_Charge, onMeleeHold: onMeleeHold_Charge, onMeleeRelease: onMeleeRelease_Charge,
        onShieldPress: onShieldPress_EngineerTurret, onShieldHold: onShieldHold_NoOp,
        onFinalSmash: onFinalSmash_Engineer
    },
    "Basketballer": { 
        maxSpeed: 4.5, jumpForce: -10.5, gravityScale: 1.0, knockbackScale: 1.1, totalJumps: 3, canWallStick: false,
        onJumpPress: onJumpPress_Standard,
        onShootPress: onShootPress_Standard, onShootHold: onShootHold_Standard,
        onMeleePress: onMeleePress_Charge, onMeleeHold: onMeleeHold_Charge, onMeleeRelease: onMeleeRelease_Charge,
        onShieldPress: onShieldPress_AirDodge, onShieldHold: onShieldHold_NoOp,
        onFinalSmash: onFinalSmash_Basketballer
    },
    "Boxer": { 
        maxSpeed: 4.5, jumpForce: -10, gravityScale: 1.0, knockbackScale: 0.8, totalJumps: 2, canWallStick: false,
        onJumpPress: onJumpPress_Standard,
        onShootPress: onShootPress_Grab, onShootHold: onShootHold_NoOp,
        onMeleePress: onMeleePress_Charge, onMeleeHold: onMeleeHold_Charge, onMeleeRelease: onMeleeRelease_Charge,
        onShieldPress: onShieldPress_AirDodge, onShieldHold: onShieldHold_NoOp,
        onFinalSmash: onFinalSmash_Boxer
    }
};
// ===================================================================
//
//               END MODULAR MOVESET FUNCTIONS
//
// ===================================================================


// *** Reset Game Function ***
var resetGame = function() {
    bullets = [];
    mines = []; // NEW
    aidKit.active = true; aidKit.respawnTimer = 0;
    aidKit.x = aidSpawns[0].x; aidKit.y = aidSpawns[0].y;
    powerUp.active = (gameMode !== "gunGame");
    powerUp.respawnTimer = 0;
    powerUp.x = powerUpSpawns[0].x; powerUp.y = powerUpSpawns[0].y;
    star.active = true; star.respawnTimer = 0;
    star.x = starSpawns[0].x; star.y = starSpawns[0].y;
    smashBall.active = true; smashBall.respawnTimer = 0;
    smashBall.x = smashBallSpawns[0].x; smashBall.y = smashBallSpawns[0].y;
    proximityMine.active = true; proximityMine.respawnTimer = 0; // NEW
    proximityMine.x = mineSpawns[0].x; proximityMine.y = mineSpawns[0].y;
    
    winner = null;
    winningTeamNum = -1;
    teamKills = [0, 0, 0, 0];
    playerScores = [0, 0, 0, 0];
    teamScores = [0, 0, 0, 0];
    hazards = [];
    hill.active = false;
    windTimer = 300;
    windDirection = 1;

    // Load Map Platforms
    platforms = [];
    var mapData = maps[selectedMap];
    for (var i = 0; i < mapData.platforms.length; i++) {
        var p_template = mapData.platforms[i];
        platforms.push({
            x: p_template.x, y: p_template.y, w: p_template.w, h: p_template.h,
            isBouncy: p_template.isBouncy || false,
            isMoving: p_template.isMoving || false,
            moveSpeed: p_template.moveSpeed || 1.5,
            minX: p_template.minX || 0,
            maxX: p_template.maxX || 0
        });
    }
    
    // Load Hazards & Hill
    if (mapData.hazard.type === "lava") {
        hazards.push({ x: 0, y: mapData.hazard.y, w: WORLD_WIDTH, h: mapData.hazard.h, type: "lava" });
    } else if (mapData.hazard.type === "wind") {
        hazards.push({ x: 0, y: 0, w: WORLD_WIDTH, h: WORLD_HEIGHT, type: "wind", strength: mapData.hazard.strength });
    }
    
    if (gameMode === "kingOfTheHill") {
        hill.active = true;
        if (selectedMap === 0) { hill.x = 350; hill.y = 200; hill.w = 100; hill.h = 50; }
        else if (selectedMap === 1) { hill.x = 350; hill.y = 150; hill.w = 100; hill.h = 50; }
        else { hill.x = 300; hill.y = 300; hill.w = 200; hill.h = 50; }
    }
    
    // Reset Players
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        var spawn = mapData.spawns[i];
        
        p.startX = spawn.x; p.startY = spawn.y;
        p.x = p.startX; p.y = p.startY;
        
        var charName = characterOptions[selectedCharacters[i]];
        var charData = characterStats[charName];
        p.character = charName;
        p.maxSpeed = charData.maxSpeed;
        p.jumpForce = charData.jumpForce;
        p.gravityScale = charData.gravityScale;
        p.knockbackScale = charData.knockbackScale;
        p.totalJumps = charData.totalJumps;
        p.canWallStick = charData.canWallStick;
        
        // MODULAR: Assign moveset functions
        p.onJumpPress = charData.onJumpPress;
        p.onShootPress = charData.onShootPress;
        p.onShootHold = charData.onShootHold;
        p.onMeleePress = charData.onMeleePress;
        p.onMeleeHold = charData.onMeleeHold;
        p.onMeleeRelease = charData.onMeleeRelease;
        p.onShieldPress = charData.onShieldPress;
        p.onShieldHold = charData.onShieldHold;
        p.onFinalSmash = charData.onFinalSmash;
        
        p.health = 0; p.kills = 0; p.lives = LIVES_START;
        p.velX = 0; p.velY = 0;
        p.jumpsLeft = p.totalJumps;
        p.respawnTimer = 0; p.invincibleTimer = 0; p.shootCooldown = 0;
        p.weaponTimer = 0; p.lastHitBy = null;
        p.meleeTimer = 0; p.meleeCooldown = 0; p.stunTimer = 0;
        p.isShielding = false; p.shieldHealth = SHIELD_MAX_HEALTH; p.shieldBreakTimer = 0;
        p.dashTimer = 0; p.dashCooldown = 0;
        p.isGrabbingLedge = false; p.hasFinalSmash = false; p.finalSmashTimer = 0;
        p.airDodgeTimer = 0; p.airDodgeCooldown = 0; p.airDodgeDirection = { x: 0, y: 0 };
        p.turret = null;
        p.slowTimer = 0; p.poisonTimer = 0; p.poisonOwner = null;
        p.parryTimer = 0; p.isChargingMelee = false; p.meleeCharge = 0;
        p.grabTimer = 0; p.grabbedPlayer = null; 
        p.energy = 100; p.isInvisible = false; p.hasMine = false;
        
        if (gameMode === "gunGame") {
            p.weaponIndex = 0; p.weapon = gunGameList[0];
        } else if (p.character === "Basketballer") {
            p.weapon = "basketball"; p.weaponIndex = 0;
        } else {
            p.weapon = "pistol"; p.weaponIndex = 0;
        }
        
        p.controlType = playerControlTypes[i];
        p.isOut = (p.controlType === "none");
        
        if (p.controlType === "ai") {
            p.aiSmartness = aiSmartnessSetting;
        }
        
        if (gameMode === "oneHitWonder") { p.lives = 1; p.respawnTimer = 0; }
        else if (gameMode === "stock") { p.lives = LIVES_START; }
        
        p.team = playerTeams[i];
        if (teamMode) { p.color = teamColors[p.team]; }
        else { p.color = colorOptions[selectedColors[i]].color; }
        
        p.aiState = "attacking";
        p.aiDecisionTimer = 0;
        p.aiTarget = null;
    }
    
    camX = WORLD_WIDTH / 2;
    camY = WORLD_HEIGHT / 2;
    camZoom = 0.6;
    
    if (gameMode === "stock" || gameMode === "oneHitWonder") {
        checkStockWinCondition();
    }
};

// *** damagePlayer function (PARRY Added) ***
var damagePlayer = function(p, damage, owner) {
    if (owner && isFriendly(p, owner)) {
        return;
    }
    // NEW: PARRY
    if (p.parryTimer > 0) {
        if (owner) { owner.stunTimer = 60; } // Stun the attacker
        p.parryTimer = 0; // Parry used
        return; // No damage
    }
    
    if (p.isShielding) {
        p.shieldHealth -= damage;
        return;
    }
    if (p.invincibleTimer > 0 || p.airDodgeTimer > 0) {
        return;
    }
    if (gameMode === "oneHitWonder" && damage > 0) {
        p.health = 1000;
    } else {
        p.health += damage;
    }
    if (owner) {
        p.lastHitBy = owner;
    }
};

// *** Rocket Explosion Function (PARRY Added) ***
var createExplosion = function(x, y, owner) {
    var radius = 70;
    var maxDamage = 25;
    var maxKnockback = 12;

    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (p.isOut || p.respawnTimer > 0) { continue; }
        if (isFriendly(p, owner)) { continue; }

        var d = dist(x, y, p.x + p.w/2, p.y + p.h/2);
        if (d < radius) {
            var falloff = 1 - (d / radius);
            // NEW: PARRY check for explosions
            if (p.parryTimer > 0) {
                if (owner) { owner.stunTimer = 30; } // Shorter stun for explosion
                p.parryTimer = 0;
                continue;
            }
            
            if (p.isShielding || p.airDodgeTimer > 0) {
                p.shieldHealth -= (maxDamage * falloff);
                continue;
            }
            damagePlayer(p, maxDamage * falloff, owner);
            p.slowTimer = 60; // NEW: Apply 1-second slow
            var angle = atan2(p.y - y, p.x - x);
            var knockback = maxKnockback * falloff;
            
            p.velX = (cos(angle) * knockback) * p.knockbackScale;
            p.velY = (sin(angle) * knockback) * p.knockbackScale;
            p.onGround = false;
        }
    }
};

// *** shootBullet (Boxer Added) ***
var shootBullet = function(player) {
    if (player.shootCooldown > 0) { return; }
    // MODIFIED: Added Boxer
    if (player.character === "Knight" || player.character === "Boxer") { return; }
    
    var weapon = player.weapon;
    var cooldown = 15, damage = 6, knockbackX = 0.2, knockbackY = -1;
    var size = 5, type = "bullet", numBullets = 1, spread = 0, speed = 10;
    
    // Check for Basketballer first
    if (player.character === "Basketballer") {
        weapon = "basketball";
    }

    if (weapon === "shotgun") {
        cooldown = 40; numBullets = 3; spread = 1.5; speed = 12;
        damage = 4; knockbackX = 0.1; knockbackY = -0.5; size = 4;
    }
    else if (weapon === "minigun") {
        cooldown = 4; speed = 9; spread = 2;
        damage = 1; knockbackX = 0.05; knockbackY = -0.2; size = 3;
    }
    else if (weapon === "rocket_launcher") {
        cooldown = 80; speed = 7;
        damage = 10; knockbackX = 0.5; knockbackY = -2; size = 12; type = "rocket";
    }
    else if (weapon === "laser_gun") {
        cooldown = 50; speed = 20;
        damage = 18; knockbackX = 0.4; knockbackY = -3; size = 10; type = "laser";
    }
    else if (weapon === "basketball") {
        cooldown = 30; speed = 11;
        damage = 9; knockbackX = 0.3; knockbackY = -2; size = 8; type = "basketball";
    }
    
    player.shootCooldown = cooldown;
    
    for (var i = -(numBullets - 1)/2; i <= (numBullets - 1)/2; i++) {
        var bulletVelX = player.lastDir * speed;
        var bulletVelY = i * spread;
        
        if (type === "basketball") {
            // Basketballs are lobbed
            bulletVelY = -3 + (i * spread); // Give it a slight upward arc
        }
        
        bullets.push({
            x: player.x + player.w/2 + player.lastDir * (player.w/2 + 2), y: player.y + player.h/2,
            velX: bulletVelX, velY: bulletVelY, owner: player, damage: damage,
            baseKnockback: knockbackX, baseKnockbackY: knockbackY, size: size, type: type,
            applySlow: false // Default is false
        });
    }
};

// *** Turret Shooting (Applies Slow) ***
var turretShoot = function(t) {
    if (t.shootCooldown > 0) { t.shootCooldown--; return; }
    
    var target = null;
    var minDis = 300; // Turret range

    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (p === t.owner || p.respawnTimer > 0 || p.isOut) { continue; }
        if (isFriendly(p, t.owner)) { continue; }
        
        var d = dist(t.x, t.y, p.x + p.w/2, p.y + p.h/2);
        if (d < minDis) {
            minDis = d;
            target = p;
        }
    }
    
    if (target) {
        t.shootCooldown = 60; // Fire rate
        var angle = atan2(target.y + target.h/2 - (t.y + t.h/2), target.x + target.w/2 - (t.x + t.w/2));
        var speed = 7;
        
        bullets.push({
            x: t.x + t.w/2, y: t.y + t.h/2,
            velX: cos(angle) * speed, velY: sin(angle) * speed, owner: t.owner, damage: 4,
            baseKnockback: 0.1, baseKnockbackY: -0.5, size: 4, type: "turret_shot",
            applySlow: true // NEW: Turret bullets apply slow
        });
    }
};

// --- Drawing Functions ---
var drawPlatform = function(p) {
    if (p.isBouncy) { fill(50, 200, 50); }
    else { fill(100, 100, 100); }
    noStroke();
    rect(p.x, p.y, p.w, p.h);
};

var drawStickFigure = function(p) {
    stroke(p.color);
    strokeWeight(3);
    noFill();
    
    var headSize = 10;
    var headX = p.x + p.w / 2, headY = p.y + headSize / 2;
    var neckY = p.y + headSize;
    var hipY = p.y + p.h * 0.6;
    var shoulderY = p.y + headSize + 2;
    var footY = p.y + p.h;
    var armY = p.y + p.h * 0.5;
    
    if (p.isGrabbingLedge) {
        var armX = p.x + (p.ledgePlatSide === 1 ? 0 : p.w);
        headX = p.x + (p.ledgePlatSide === 1 ? -headSize/2 : p.w + headSize/2);
        headY = p.y + headSize/2;
        ellipse(headX, headY, headSize, headSize);
        line(armX, p.y, armX, p.y + p.h * 0.4);
        line(armX, p.y + p.h * 0.4, p.x + p.w/2, p.y + p.h * 0.6);
        line(p.x + p.w/2, p.y + p.h * 0.6, p.x + p.w/2, p.y + p.h);
        noStroke();
        return;
    }
    
    if (p.isOnWall !== 0 && p.character === "Climber") {
        headX = p.x + p.w/2; headY = p.y + headSize/2;
        var wallX = p.x + (p.isOnWall === 1 ? p.w : 0);
        ellipse(headX, headY, headSize, headSize);
        line(headX, p.y + headSize, headX, p.y + p.h * 0.6);
        line(headX, p.y + p.h * 0.6, wallX, p.y + p.h * 0.8);
        line(headX, p.y + headSize + 2, wallX, p.y + p.h * 0.4);
        noStroke();
        return;
    }
    
    // NEW: GRAB
    if (p.grabTimer > 0) {
        // Draw grabbing arms
        ellipse(headX, headY, headSize, headSize);
        line(headX, neckY, headX, hipY);
        line(headX, hipY, p.x, footY);
        line(headX, hipY, p.x + p.w, footY);
        var grabX = p.x + p.w/2 + p.lastDir * 10;
        var grabY = p.y + p.h/2;
        line(headX, shoulderY, grabX, grabY);
        line(headX, shoulderY, grabX, grabY + 5);
    } else {
        ellipse(headX, headY, headSize, headSize);
        line(headX, neckY, headX, hipY);
        line(headX, hipY, p.x, footY);
        line(headX, hipY, p.x + p.w, footY);
        var armX1 = p.x + (p.lastDir === 1 ? 0 : p.w);
        var armX2 = p.x + (p.lastDir === 1 ? p.w : 0);
        line(headX, shoulderY, armX1, armY);
        line(headX, shoulderY, armX2, armY);
    }
    
    noStroke();
};


var drawPlayer = function(p) {
    if (p.respawnTimer > 0 || p.isOut) { return; }
    
    // NEW: PARRY
    if (p.parryTimer > 0) {
        fill(255, 255, 255, 100);
        ellipse(p.x + p.w/2, p.y + p.h/2, p.w + 10, p.h + 10);
    }
    // NEW: CHARGE ATTACK
    if (p.isChargingMelee) {
        fill(255, 100 + sin(frameCount*10) * 155, 0, 150);
        ellipse(p.x + p.w/2, p.y + p.h/2, p.w + p.meleeCharge/10, p.h + p.meleeCharge/10);
    }
    
    if (p.stunTimer > 0) {
        fill(255, 255, 0, 150);
        ellipse(p.x + p.w/2, p.y - 10, 15, 15);
    }
    if (p.shieldBreakTimer > 0) {
        fill(255, 0, 0); textSize(10); textAlign(CENTER, TOP);
        text("BROKEN!", p.x + p.w/2, p.y - 25);
    }
    
    if (p.invincibleTimer > STAR_TIME - 1 || (p.dashTimer > 0 && p.character === "Rogue") || p.airDodgeTimer > 0) {
        fill(255, 255, 0, 100 + sin(frameCount * 20) * 100);
        rect(p.x - 5, p.y - 5, p.w + 10, p.h + 10);
    }
    
    if (p.hasFinalSmash) {
        fill(255, 100 + sin(frameCount*10) * 100, 0, 100 + sin(frameCount*10) * 100);
        ellipse(p.x + p.w/2, p.y + p.h/2, p.w + 15, p.h + 15);
    }
    
    // NEW: Status Effect Visuals
    if (p.slowTimer > 0) {
        fill(0, 150, 255, 30 + sin(frameCount*5) * 20);
        rect(p.x, p.y, p.w, p.h);
    }
    if (p.poisonTimer > 0) {
        fill(0, 255, 100, 30 + sin(frameCount*5) * 20);
        rect(p.x, p.y, p.w, p.h);
    }
    
    // NEW: Specter Invisibility
    if (p.isInvisible) {
        fill(p.color, 50); // Semi-transparent
        stroke(p.color, 100);
        drawStickFigure(p);
        noStroke();
    } else if (p.invincibleTimer > 0 && p.invincibleTimer < STAR_TIME - 1 && frameCount % 10 < 5) { /* Flash */ }
    else {
        drawStickFigure(p);
    }
    
    if (p.meleeTimer > 0) {
        fill(255, 255, 255, 150);
        var w = (p.character === "Knight" ? p.w * 1.5 : p.w * 0.5);
        var hx = p.x + (p.lastDir === 1 ? p.w : -w);
        var hy = (p.character === "Knight" ? p.y : p.y + p.h / 4);
        var hh = (p.character === "Knight" ? p.h : p.h / 2);
        rect(hx, hy, w, hh);
    }
    
    if (p.isShielding && !p.isInvisible) { // Specter doesn't show shield
        var shieldAlpha = 100 + (p.shieldHealth * 1.55);
        fill(0, 200, 255, shieldAlpha);
        ellipse(p.x + p.w/2, p.y + p.h/2, p.w + 20, p.h + 20);
    }
    
    fill(p.health > 100 ? color(255, 0, 0) : color(255));
    textSize(12); textAlign(CENTER, TOP);
    text(p.health + "%", p.x + p.w/2, p.y - 14);
    
    // NEW: Specter Energy Bar
    if (p.character === "Specter") {
        fill(100); rect(p.x, p.y - 6, p.w, 4);
        fill(150, 0, 255); rect(p.x, p.y - 6, p.w * (p.energy / p.maxEnergy), 4);
    }
    // NEW: Proximity Mine Indicator
    if (p.hasMine) {
        fill(255, 100, 0); textSize(14); text("M", p.x + p.w/2, p.y - 25);
    }
    
    var weaponName = p.weapon;
    if (p.character === "Knight") { weaponName = "Sword"; }
    else if (p.character === "Basketballer") { weaponName = "Ball"; }
    else if (p.character === "Boxer") { weaponName = "Gloves"; } 
    else if (p.character === "Specter") { weaponName = "Dagger"; }
    else if (gameMode === "gunGame") { weaponName = gunGameList[p.weaponIndex]; }
    else if (p.weaponTimer > 0) { weaponName = p.weapon; }
    else { weaponName = ""; }
    
    if (p.character === "Engineer" && p.turret) {
        weaponName = "Turret Active";
    }

    if (weaponName) {
        fill(255, 255, 0); textAlign(CENTER, TOP);
        text(weaponName, p.x + p.w/2, p.y + p.h + 2);
    }
    textAlign(LEFT, BASELINE);
};

var drawBullet = function(b) {
    if (b.type === "rocket") { fill(255, 100, 0); }
    else if (b.type === "laser") { fill(255, 0, 255); }
    else if (b.type === "basketball") { fill(255, 100, 0); } // Basketball
    else if (b.type === "turret_shot") { fill(255, 100, 100); } // Turret shot
    else { fill(255); }
    ellipse(b.x, b.y, b.size, b.size);
};

var drawAidKit = function(a) {
    if (a.active) {
        fill(255, 0, 0); rect(a.x, a.y, a.w, a.h);
        fill(255);
        rect(a.x + a.w/3, a.y, a.w/3, a.h);
        rect(a.x, a.y + a.h/3, a.w, a.h/3);
    }
};

var drawPowerUp = function(a) {
    if (a.active) {
        var label = "G";
        if (a.type === "shotgun") { fill(255, 150, 0); }
        else if (a.type === "minigun") { fill(150, 150, 150); }
        else if (a.type === "laser_gun") { fill(255, 0, 255); label = "L"; }
        
        rect(a.x, a.y, a.w, a.h);
        fill(0); textSize(10); textAlign(CENTER, CENTER);
        text(label, a.x + a.w/2, a.y + a.h/2 + 1);
        textAlign(LEFT, BASELINE);
    }
};

// NEW: Proximity Mine
var drawMineItem = function(a) {
    if (a.active) {
        fill(100, 100, 100); rect(a.x, a.y, a.w, a.h);
        fill(255, 0, 0); textSize(10); textAlign(CENTER, CENTER);
        text("M", a.x + a.w/2, a.y + a.h/2 + 1);
        textAlign(LEFT, BASELINE);
    }
};
var drawMineArmed = function(m) {
    fill(100); rect(m.x, m.y, m.w, m.h);
    fill(255, 100 + sin(frameCount * 10) * 155, 0);
    ellipse(m.x + m.w/2, m.y + m.h/2, 5, 5);
};

var drawStar = function(a) {
    if (a.active) {
        fill(255, 255, 0);
        pushMatrix();
        translate(a.x + a.w/2, a.y + a.h/2);
        rotate(frameCount * 2);
        for (var i = 0; i < 5; i++) {
            var x = cos(i * 72) * (a.w / 2); var y = sin(i * 72) * (a.h / 2);
            var x2 = cos((i * 72) + 36) * (a.w / 4); var y2 = sin((i * 72) + 36) * (a.h / 4);
            triangle(0, 0, x, y, x2, y2);
        }
        popMatrix();
    }
};

var drawSmashBall = function(a) {
    if (a.active) {
        fill(0); stroke(255); strokeWeight(2);
        ellipse(a.x + a.w/2, a.y + a.h/2, a.w, a.h);
        line(a.x + a.w*0.2, a.y + a.h/2, a.x + a.w*0.8, a.y + a.h/2);
        line(a.x + a.w/2, a.y + a.h*0.2, a.x + a.w/2, a.y + a.h*0.8);
        noStroke();
    }
};

var drawTurret = function(t) {
    if (t.health <= 0) { return; }
    fill(t.owner.color); rect(t.x, t.y, t.w, t.h);
    fill(200); rect(t.x + t.w/4, t.y - 5, t.w/2, 5);
    fill(255, 0, 0); rect(t.x, t.y + t.h + 2, t.w, 3);
    fill(0, 255, 0); rect(t.x, t.y + t.h + 2, t.w * (t.health / 50), 3);
};

// *** Scoreboard ***
var drawScoreboard = function() {
    if (gameMode === "kingOfTheHill") {
        var xPos, scoreText;
        if (teamMode) {
            for (var t = 0; t < teamColors.length; t++) {
                 fill(teamColors[t]); textAlign(CENTER, TOP); textSize(16);
                 xPos = (width / 4) * t + (width / 8);
                 scoreText = "T" + (t+1) + ": " + floor(teamScores[t]);
                 text(scoreText, xPos, 5);
            }
        } else {
            for (var i = 0; i < players.length; i++) {
                var p = players[i];
                if (p.controlType === "none") { continue; }
                fill(p.color); textAlign(CENTER, TOP); textSize(16);
                xPos = (width / 4) * i + (width / 8);
                scoreText = "P" + (i+1) + ": " + floor(playerScores[i]);
                text(scoreText, xPos, 5);
            }
        }
    } else if (teamMode && gameMode === "kills") {
        for (var t = 0; t < teamColors.length; t++) {
             fill(teamColors[t]); textAlign(CENTER, TOP); textSize(16);
             var xPos = (width / 4) * t + (width / 8);
             text("Team " + (t+1) + ": " + teamKills[t], xPos, 5);
        }
    } else if (teamMode && (gameMode === "stock" || gameMode === "oneHitWonder")) {
        var teamLives = [0, 0, 0, 0];
        for (var i = 0; i < players.length; i++) {
            var p = players[i];
            if (p.controlType === "none" || p.isOut) { continue; }
            teamLives[p.team] += p.lives;
        }
        for (var t = 0; t < teamColors.length; t++) {
             fill(teamColors[t]); textAlign(CENTER, TOP); textSize(16);
             var xPos = (width / 4) * t + (width / 8);
             text("Team " + (t+1) + ": " + teamLives[t], xPos, 5);
        }
    } else {
        for (var i = 0; i < players.length; i++) {
            var p = players[i];
            if (p.controlType === "none") { continue; }
            fill(p.color); textAlign(CENTER, TOP); textSize(16);
            var xPos = (width / 4) * i + (width / 8);
            var scoreText = "";
            if (gameMode === "gunGame") {
                scoreText = "P" + (i+1) + ": " + (gunGameList[p.weaponIndex] || "WINNER!");
            } else if (gameMode === "kills") {
                scoreText = "P" + (i+1) + ": " + p.kills;
            } else if (gameMode === "stock" || gameMode === "oneHitWonder") {
                scoreText = "P" + (i+1) + ": " + (p.isOut ? "X" : p.lives);
            }
            text(scoreText, xPos, 5);
        }
    }
    textAlign(LEFT, BASELINE);
};

// --- Game Logic ---
var updateItem = function(item, spawns, respawnTime) {
    if (!item.active) {
        item.respawnTimer--;
        if (item.respawnTimer <= 0) {
            item.active = true;
            var newSpawn = spawns[floor(random(0, spawns.length))];
            item.x = newSpawn.x; item.y = newSpawn.y;
            item.respawnTimer = respawnTime; // Use the provided time
            if (item === powerUp) {
                var rand = random(0, 3);
                if (rand < 1) { item.type = "shotgun"; }
                else if (rand < 2) { item.type = "minigun"; }
                else { item.type = "laser_gun"; }
            }
        }
    }
};

var aidPickup = function(p, item) {
    p.health = max(0, p.health - item.healAmount);
    item.respawnTimer = AID_RESPAWN_TIME;
};
var powerUpPickup = function(p, item) {
    if (p.character === "Knight" || p.character === "Basketballer" || p.character === "Boxer" || p.character === "Specter") { return; }
    p.weapon = item.type;
    p.weaponTimer = WEAPON_DURATION;
    item.respawnTimer = POWERUP_RESPAWN_TIME;
};
var starPickup = function(p, item) {
    p.invincibleTimer = STAR_TIME;
    item.respawnTimer = STAR_RESPAWN_TIME;
};
var smashBallPickup = function(p, item) {
    p.hasFinalSmash = true;
    item.respawnTimer = SMASHBALL_RESPAWN_TIME;
};
// NEW: Proximity Mine
var minePickup = function(p, item) {
    p.hasMine = true;
    item.respawnTimer = MINE_RESPAWN_TIME; 
};
var checkItemCollision = function(p, item, onPickup) {
    if (item.active && p.respawnTimer <= 0 && !p.isOut &&
        p.x < item.x + item.w && p.x + p.w > item.x &&
        p.y < item.y + item.h && p.y + p.h > item.y) {
        onPickup(p, item);
        item.active = false;
    }
};

// *** updateBullet (PARRY Added) ***
var updateBullet = function(b) {
    b.x += b.velX;
    b.y += b.velY;
    
    // Add gravity to basketballs
    if (b.type === "basketball") {
        b.velY += GRAVITY * 0.5;
    }
    
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (p.turret && p.turret.health > 0 && !isFriendly(p, b.owner) &&
            b.x > p.turret.x && b.x < p.turret.x + p.turret.w &&
            b.y > p.turret.y && b.y < p.turret.y + p.turret.h) {
            
            p.turret.health -= b.damage * 2;
            if (b.type === "rocket") { createExplosion(b.x, b.y, b.owner); }
            return true;
        }
    }
    
    for (var i = 0; i < platforms.length; i++) {
        var plat = platforms[i];
        if (b.x > plat.x && b.x < plat.x + plat.w && b.y > plat.y && b.y < plat.y + plat.h) {
            if (b.type === "rocket") { createExplosion(b.x, b.y, b.owner); }
            
            // Basketball bounce
            if (b.type === "basketball") {
                b.y = plat.y;
                b.velY *= -0.6; // Bounce with energy loss
                b.velX *= 0.8;
                if (abs(b.velY) < 1) { return true; } // Stop bouncing
            } else {
                return true;
            }
        }
    }
    if (b.x < -10 || b.x > WORLD_WIDTH + 10 || b.y < -10 || b.y > WORLD_HEIGHT + 10) {
        return true;
    }

    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (p === b.owner || isFriendly(p, b.owner)) { continue; }
        
        if (p.respawnTimer <= 0 && !p.isOut &&
            b.x > p.x && b.x < p.x + p.w &&
            b.y > p.y && b.y < p.y + p.h) {
            
            // NEW: PARRY
            if (p.parryTimer > 0) {
                b.velX *= -1; // Reflect
                b.velY *= -1;
                b.owner = p; // Player now owns the bullet
                p.parryTimer = 0;
                return false; // Don't destroy bullet
            }
            
            if (b.type === "rocket") {
                createExplosion(b.x, b.y, b.owner);
            } else {
                if (p.isShielding || p.airDodgeTimer > 0) {
                    p.shieldHealth -= b.damage * 3;
                } else {
                    damagePlayer(p, b.damage, b.owner);
                    if (b.applySlow) { p.slowTimer = 60; } // NEW: Apply slow from turret
                    var knockbackScale = 1 + (p.health / 100.0);
                    var finalKnockback = knockbackScale * p.knockbackScale;
                    p.velX = b.baseKnockback * (b.x > p.x ? -1 : 1) * 100 * finalKnockback + (b.velX * 0.2);
                    p.velY = b.baseKnockbackY * finalKnockback;
                    p.onGround = false;
                }
            }
            return true;
        }
    }
    return false;
};

// NEW: Proximity Mine Update
var updateMine = function(m) {
    if (m.timer > 0) {
        m.timer--; // Arming timer
        return false;
    }
    
    var triggerRadius = 40;
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (p.isOut || p.respawnTimer > 0 || isFriendly(p, m.owner)) { continue; }
        
        var d = dist(m.x + m.w/2, m.y + m.h/2, p.x + p.w/2, p.y + p.h/2);
        if (d < triggerRadius) {
            createExplosion(m.x, m.y, m.owner);
            return true; // Exploded, should be removed
        }
    }
    return false;
};

// --- Physics ---
var updateMovingPlatforms = function() {
    for (var i = 0; i < platforms.length; i++) {
        var plat = platforms[i];
        if (plat.isMoving) {
            plat.x += plat.moveSpeed;
            if (plat.x < plat.minX || plat.x + plat.w > plat.maxX + plat.w) {
                plat.moveSpeed *= -1;
            }
        }
    }
};

var checkOffscreenDeath = function(p) {
    if (p.respawnTimer > 0 || p.isOut) { return; }

    if (p.health >= 1000 || p.y > WORLD_HEIGHT + 40 || p.y < -60 || p.x < -50 || p.x > WORLD_WIDTH + 50) {
        
        if (p.turret) { p.turret.health = 0; p.turret = null; }
        
        p.health = 0; p.velX = 0; p.velY = 0; p.x = -1000; p.y = -1000;
        
        if (gameMode === "kills") {
            p.respawnTimer = RESPAWN_TIME;
            if (p.lastHitBy && p.lastHitBy !== p) {
                p.lastHitBy.kills++;
                if (teamMode) {
                    teamKills[p.lastHitBy.team]++;
                    if (teamKills[p.lastHitBy.team] >= KILLS_TO_WIN) {
                        gameState = 2; winningTeamNum = p.lastHitBy.team; winner = null;
                    }
                } else {
                    if (p.lastHitBy.kills >= KILLS_TO_WIN) {
                        gameState = 2; winner = p.lastHitBy;
                    }
                }
            }
        }
        else if (gameMode === "stock" || gameMode === "oneHitWonder") {
            p.lives--;
            if (p.lives <= 0) { p.isOut = true; }
            else { p.respawnTimer = RESPAWN_TIME; }
            checkStockWinCondition();
        }
        else if (gameMode === "gunGame") {
            p.respawnTimer = RESPAWN_TIME;
            if (p.lastHitBy && p.lastHitBy !== p) {
                var killer = p.lastHitBy;
                killer.weaponIndex++;
                if (killer.weaponIndex >= gunGameList.length) {
                    gameState = 2; winner = killer;
                } else {
                    killer.weapon = gunGameList[killer.weaponIndex];
                }
            } else {
                p.weaponIndex = max(0, p.weaponIndex - 1);
                p.weapon = gunGameList[p.weaponIndex];
            }
        }
        
        p.lastHitBy = null;
        if (gameMode !== "gunGame") {
            if (p.character === "Basketballer") { p.weapon = "basketball"; }
            else { p.weapon = "pistol"; } // Boxer defaults to pistol but can't use it
            p.weaponTimer = 0;
        }
    }
};

var getOverlap = function(p, rect) {
    var dx = (p.x + p.w / 2) - (rect.x + rect.w / 2);
    var dy = (p.y + p.h / 2) - (rect.y + rect.h / 2);
    var combinedHalfW = (p.w + rect.w) / 2;
    var combinedHalfH = (p.h + rect.h) / 2;

    if (abs(dx) < combinedHalfW && abs(dy) < combinedHalfH) {
        return { x: combinedHalfW - abs(dx), y: combinedHalfH - abs(dy) };
    }
    return null;
};

var checkLedgeGrab = function(p, plat) {
    if (p.velY <= 0 || p.onGround || p.isGrabbingLedge) {
        return false;
    }
    
    var handY = p.y + 5;
    var isSideClear = (p.x + p.w < plat.x);
    var isCloseX = (p.x + p.w >= plat.x - 5);
    var isAlignedY = (handY > plat.y && handY < plat.y + 10);
    
    if (isSideClear && isCloseX && isAlignedY) {
        p.isGrabbingLedge = true; p.ledgePlatSide = -1;
        p.velX = 0; p.velY = 0;
        p.x = plat.x - p.w; p.y = plat.y;
        p.jumpsLeft = p.totalJumps;
        return true;
    }
    
    isSideClear = (p.x > plat.x + plat.w);
    isCloseX = (p.x <= plat.x + plat.w + 5);
    
    if (isSideClear && isCloseX && isAlignedY) {
        p.isGrabbingLedge = true; p.ledgePlatSide = 1;
        p.velX = 0; p.velY = 0;
        p.x = plat.x + plat.w; p.y = plat.y;
        p.jumpsLeft = p.totalJumps;
        return true;
    }
    return false;
};

var resolveCollisions = function(p) {
    p.onGround = false;
    p.isOnWall = 0;
    
    if (p.turret && p.turret.health > 0) {
        var overlap = getOverlap(p, p.turret);
        if (overlap) {
            var push = 0.5;
            if (p.x < p.turret.x) { p.x -= push; }
            else { p.x += push; }
        }
    }
    
    for (var i = 0; i < platforms.length; i++) {
        if (checkLedgeGrab(p, platforms[i])) {
            return;
        }
    }
    
    for (var i = 0; i < platforms.length; i++) {
        var plat = platforms[i];
        var overlap = getOverlap(p, plat);
        if (!overlap) { continue; }
        
        if (overlap.y < overlap.x) {
            if (p.y < plat.y) {
                p.y -= overlap.y; p.velY = 0; p.onGround = true; p.jumpsLeft = p.totalJumps;
                if (plat.isBouncy) {
                    p.velY = JUMP_FORCE * 1.6; p.onGround = false;
                }
                if (plat.isMoving) { p.x += plat.moveSpeed; }
            } else {
                p.y += overlap.y; p.velY = 0;
            }
        } else {
            if (p.x < plat.x) {
                p.x -= overlap.x; p.velX = 0; p.isOnWall = 1;
            } else {
                p.x += overlap.x; p.velX = 0; p.isOnWall = -1;
            }
        }
    }
    
    for (var i = 0; i < players.length; i++) {
        var other = players[i];
        if (p === other || other.isOut || other.respawnTimer > 0) { continue; }
        var overlap = getOverlap(p, other);
        if (!overlap) { continue; }

        if (overlap.y < overlap.x) {
            if (p.y < other.y && p.velY > 0.5 && !isFriendly(p, other)) {
                p.y -= overlap.y;
                p.velY = JUMP_FORCE * 1.25;
                p.onGround = false; p.jumpsLeft = p.totalJumps;
                damagePlayer(other, 15, p);
                other.velY = -4; other.velX = p.velX * 0.5; other.invincibleTimer = 30;
            } else {
                var push = overlap.x / 2 + 0.1;
                if (p.x < other.x) { p.x -= push; }
                else { p.x += push; }
            }
        } else {
            var push = overlap.x / 2 + 0.1;
            if (p.x < other.x) { p.x -= push; }
            else { p.x += push; }
            p.velX *= -0.2;
        }
    }
};

// *** checkMeleeHits (BUG FIX + CHARGE ATTACK) ***
var checkMeleeHits = function() {
    for (var i = 0; i < players.length; i++) {
        var p1 = players[i];
        
        // --- FINAL SMASH HITBOXES ---
        if (p1.finalSmashTimer > 0 && p1.character !== "Acrobat") { // Acrobat FS isn't a melee hit
            var hitbox = { x: p1.x - 5, y: p1.y - 5, w: p1.w + 10, h: p1.h + 10 };
            // NEW: Specter
            if (p1.character === "Specter") {
                p1.velX = (keys[p1.controls.left] ? -8 : (keys[p1.controls.right] ? 8 : 0));
                p1.velY = (keys[p1.controls.jump] ? -8 : (keys[p1.controls.melee] ? 8 : 0)); // Melee = down
                hitbox = { x: p1.x, y: p1.y, w: p1.w, h: p1.h };
            }
            // NEW: Boxer
            else if (p1.character === "Boxer") {
                hitbox.w = 60; // Wide punch area
                hitbox.h = p1.h + 10;
                hitbox.x = (p1.lastDir === 1 ? p1.x + p1.w : p1.x - hitbox.w);
                hitbox.y = p1.y - 5;
            }
            
            for (var j = 0; j < players.length; j++) {
                if (i === j || players[j].isOut || players[j].invincibleTimer > 0 || players[j].airDodgeTimer > 0) { continue; }
                if (isFriendly(p1, players[j])) { continue; }
                var p2 = players[j];
                
                // NEW: PARRY
                if (p2.parryTimer > 0) {
                    p1.stunTimer = 60;
                    p2.parryTimer = 0;
                    continue;
                }
                
                if (getOverlap(p2, hitbox)) {
                    if (p1.character === "Rogue") {
                        damagePlayer(p2, 5, p1);
                        p2.velX = p1.lastDir * 2;
                    }
                    // NEW: Boxer
                    else if (p1.character === "Boxer") {
                        if (frameCount % 10 === 0) { // Hit every 10 frames
                            damagePlayer(p2, 8, p1);
                            p2.velX = p1.lastDir * 2; // Pull them in slightly
                            p2.velY = -1;
                            p2.stunTimer = 15; // Short stun to lock them
                        }
                    }
                    // NEW: Specter
                    else if (p1.character === "Specter") {
                        p2.isHaunted = true;
                    }
                }
            }
            
            // NEW: Specter
            if (p1.character === "Specter" && p1.finalSmashTimer === 1) {
                // Time's up! Damage all haunted players
                for (j = 0; j < players.length; j++) {
                    if (players[j].isHaunted) {
                        damagePlayer(players[j], 40, p1);
                        players[j].stunTimer = 120;
                        players[j].isHaunted = false;
                    }
                }
                p1.isInvisible = false;
            }
            continue;
        }
        
        // --- STANDARD MELEE HITBOXES ---
        if (p1.meleeTimer <= 0) {
            // BUG FIX: This logic must be inside the loop.
            p1.meleeCharge = 0;
            continue;
        }
        var isActiveFrame = (p1.character === "Knight" ? p1.meleeTimer > 5 : p1.meleeTimer === 4);
        if (!isActiveFrame) { continue; }
        
        var w = (p1.character === "Knight" ? p1.w * 1.5 : p1.w * 0.5);
        var hx = p1.x + (p1.lastDir === 1 ? p1.w : -w);
        var hy = (p1.character === "Knight" ? p1.y : p1.y + p1.h / 4);
        var hh = (p1.character === "Knight" ? p1.h : p1.h / 2);
        var hitbox = { x: hx, y: hy, w: w, h: hh };

        for (var j = 0; j < players.length; j++) {
            if (i === j) { continue; }
            var p2 = players[j];
            if (p2.isOut || p2.respawnTimer > 0 || p2.invincibleTimer > 0 || p2.airDodgeTimer > 0) { continue; }
            if (isFriendly(p1, p2)) { continue; }
            
            // NEW: PARRY
            if (p2.parryTimer > 0 && getOverlap(p2, hitbox)) {
                p1.stunTimer = 60; // Attacker gets stunned
                p2.parryTimer = 0; // Parry is used
                continue; // Skip damage
            }
            
            if (p2.isShielding && getOverlap(p2, hitbox)) {
                p2.shieldHealth -= 15;
                p1.velX = -p1.lastDir * 3;
            }
            else if (getOverlap(p2, hitbox)) {
                // NEW: CHARGE ATTACK
                var chargeBonus = 1 + min(p1.meleeCharge, 120) / 120.0; // Max 2x bonus after 2 sec (120 frames)
                
                if (p1.character === "Knight") {
                    damagePlayer(p2, 10 * chargeBonus, p1);
                    p2.velX = p1.lastDir * (6 * chargeBonus) * p2.knockbackScale;
                    p2.velY = -3 * chargeBonus * p2.knockbackScale;
                } 
                // NEW: Boxer
                else if (p1.character === "Boxer") {
                    damagePlayer(p2, 7 * chargeBonus, p1);
                    p2.velX = p1.lastDir * (4 * chargeBonus) * p2.knockbackScale;
                    p2.velY = (-2.5 * chargeBonus) * p2.knockbackScale;
                    p2.stunTimer = (STUN_TIME / 2) * chargeBonus; // Longer stun for charged hit
                }
                else {
                    // NEW: Rogue applies poison instead of stun
                    if (p1.character === "Rogue") {
                        p2.poisonTimer = 180 * chargeBonus; // 3 seconds of poison
                        p2.poisonOwner = p1;
                    } else {
                        p2.stunTimer = STUN_TIME * chargeBonus;
                    }
                    p2.velX = p1.lastDir * (3 * chargeBonus);
                    p2.velY = -2 * chargeBonus;
                }
                p2.lastHitBy = p1;
                p1.meleeCharge = 0; // Reset charge after it connects
            }
        }
    } // End main p1 loop
};

// *** updatePlayer (MODULAR REFACTOR) ***
var updatePlayer = function(p) {
    if (p.isOut) { return; }
    
    // --- 1. STATE CHECKS (Things that stop all other actions) ---
    
    // --- STATE: RESPAWNING ---
    if (p.respawnTimer > 0) {
        p.respawnTimer--;
        if (p.respawnTimer <= 0) {
            p.health = 0; p.x = p.startX; p.y = p.startY;
            p.velX = 0; p.velY = 0; p.invincibleTimer = INVINCIBLE_TIME;
            p.lastHitBy = null; p.stunTimer = 0; p.shieldBreakTimer = 0;
            p.shieldHealth = SHIELD_MAX_HEALTH; p.jumpsLeft = p.totalJumps;
            p.slowTimer = 0; p.poisonTimer = 0; p.poisonOwner = null;
            p.parryTimer = 0; p.isChargingMelee = false; p.meleeCharge = 0;
            p.grabTimer = 0; p.grabbedPlayer = null;
            p.energy = p.maxEnergy; p.isInvisible = false; p.hasMine = false;
            if (gameMode === "gunGame") {
                p.weapon = gunGameList[p.weaponIndex];
            } else if (p.character === "Basketballer") {
                p.weapon = "basketball";
            } else {
                p.weapon = "pistol"; p.weaponTimer = 0;
            }
        }
        return;
    }

    // --- STATE: GRABBING Ledge ---
    if (p.isGrabbingLedge) {
        p.velX = 0; p.velY = 0;
        if (p.controlType === "human") {
            if (keysJustPressed[p.controls.jump]) {
                p.isGrabbingLedge = false; p.y -= 10;
                p.x += p.ledgePlatSide * -10;
                p.velY = p.jumpForce * 1.2;
                p.jumpsLeft = p.totalJumps - 1;
            }
            else if (keysJustPressed[p.controls.shield]) {
                p.isGrabbingLedge = false; p.y -= p.h;
                p.x += p.ledgePlatSide * 25;
                p.invincibleTimer = 30;
            }
            else if (keysJustPressed[p.controls.melee]) {
                p.isGrabbingLedge = false; p.y -= p.h;
                p.x += p.ledgePlatSide * 5;
                p.meleeTimer = (p.character === "Knight" ? 10 : 5);
                p.meleeCooldown = (p.character === "Knight" ? 60 : 30);
            }
            else if (keys[p.controls.left] || keys[p.controls.right]) {
                p.isGrabbingLedge = false; p.y += 10;
            }
        } else { // AI Ledge Grab
            p.isGrabbingLedge = false; p.y -= p.h;
            p.x += p.ledgePlatSide * 25;
            p.invincibleTimer = 30;
        }
        return;
    }
    
    // --- STATE: AIR DODGE ---
    if (p.airDodgeTimer > 0) {
        p.airDodgeTimer--;
        p.velX = p.airDodgeDirection.x * 10;
        p.velY = p.airDodgeDirection.y * 10;
        // Specter Teleport doesn't use gravity
        if (p.character !== "Specter") {
            p.velY += GRAVITY * p.gravityScale;
        }
        p.y += p.velY; p.x += p.velX;
        return;
    }
    
    // --- STATE: GRABBING Player ---
    if (p.grabTimer > 0) {
        p.grabTimer--;
        if (p.grabbedPlayer === null || p.grabbedPlayer.isOut || p.grabbedPlayer.stunTimer <= 0) {
            p.grabTimer = 0; p.grabbedPlayer = null; return;
        }
        
        p.velX = 0; p.velY = 0;
        p.grabbedPlayer.velX = 0; p.grabbedPlayer.velY = 0;
        p.grabbedPlayer.x = p.x + p.lastDir * p.w;
        p.grabbedPlayer.y = p.y;
        p.grabbedPlayer.stunTimer = 20; // Keep refreshing stun
        
        if (p.controlType === "human") {
            var throwDir = 0;
            if (keysJustPressed[p.controls.left]) { throwDir = -1; }
            if (keysJustPressed[p.controls.right]) { throwDir = 1; }
            
            if (throwDir === p.lastDir) { // Throw forward
                damagePlayer(p.grabbedPlayer, 8, p);
                p.grabbedPlayer.velX = p.lastDir * 10; p.grabbedPlayer.velY = -5; p.grabTimer = 0;
            } else if (throwDir === -p.lastDir) { // Throw back
                damagePlayer(p.grabbedPlayer, 8, p);
                p.grabbedPlayer.velX = -p.lastDir * 10; p.grabbedPlayer.velY = -5; p.grabTimer = 0;
            } else if (keysJustPressed[p.controls.jump]) { // Throw up
                damagePlayer(p.grabbedPlayer, 6, p);
                p.grabbedPlayer.velY = -12; p.grabTimer = 0;
            } else if (keysJustPressed[p.controls.melee] && p.meleeCooldown <= 0) { // Pummel
                damagePlayer(p.grabbedPlayer, 2, p); p.meleeCooldown = 30;
            }
        }
        
        if (p.grabTimer <= 0) { // Grab time ran out
            p.grabbedPlayer.velX = p.lastDir * 2; // Default release
            p.grabbedPlayer = null;
        }
        return; // Player is busy grabbing
    }
    
    // --- 2. TIMERS & STATUSES ---
    if (p.invincibleTimer > 0) { p.invincibleTimer--; }
    if (p.shootCooldown > 0) { p.shootCooldown--; }
    if (p.meleeCooldown > 0) { p.meleeCooldown--; }
    if (p.meleeTimer > 0) { p.meleeTimer--; }
    if (p.dashTimer > 0) { p.dashTimer--; }
    if (p.dashCooldown > 0) { p.dashCooldown--; }
    if (p.finalSmashTimer > 0) { p.finalSmashTimer--; }
    if (p.airDodgeCooldown > 0) { p.airDodgeCooldown--; }
    if (p.slowTimer > 0) { p.slowTimer--; } 
    if (p.parryTimer > 0) { p.parryTimer--; }
    if (p.poisonTimer > 0) { 
        p.poisonTimer--;
        damagePlayer(p, 0.1, p.poisonOwner);
        if (p.poisonTimer <= 0) { p.poisonOwner = null; }
    }
    if (p.turret && p.turret.health > 0) {
        p.turret.lifetime--;
        turretShoot(p.turret);
        if (p.turret.lifetime <= 0 || p.turret.health <= 0) { p.turret.health = 0; p.turret = null; }
    } else if (p.turret) { p.turret = null; }
    if (gameMode !== "gunGame" && p.weaponTimer > 0) {
        p.weaponTimer--;
        if (p.weaponTimer <= 0) { p.weapon = "pistol"; }
    }
    if (p.character === "Specter" && p.energy < p.maxEnergy && !p.isShielding) {
        p.energy = min(p.maxEnergy, p.energy + 0.1); // Energy recharge
    }
    
    // --- 3. FROZEN STATES (Stun, FS, Charge) ---
    if (p.stunTimer > 0) { p.stunTimer--; }
    if (p.shieldBreakTimer > 0) { p.shieldBreakTimer--; }
    if (p.stunTimer > 0 || p.shieldBreakTimer > 0) { 
        p.isChargingMelee = false; p.meleeCharge = 0; 
        p.grabTimer = 0; p.grabbedPlayer = null; 
    }
    
    if (p.stunTimer > 0 || p.shieldBreakTimer > 0 || p.finalSmashTimer > 0 || p.isChargingMelee) {
        if (p.finalSmashTimer > 0) {
            p.onFinalSmash(p); // Call the FS logic (handles movement for Specter, etc)
        } else if (p.isChargingMelee) {
            p.velX = 0; p.velY += GRAVITY * p.gravityScale;
        } else {
             p.velX *= 0.8; p.velY += GRAVITY * p.gravityScale;
        }
        p.y += p.velY; p.x += p.velX;
        resolveCollisions(p); checkOffscreenDeath(p);
        return;
    }
    
    // --- 4. STATE: DASHING (Rogue) ---
    if (p.dashTimer > 0) {
        p.velY = 0; p.velX = p.lastDir * 12;
        p.y += p.velY; p.x += p.velX;
        resolveCollisions(p);
        return;
    }
    
    // --- 5. AI OR HUMAN CONTROLS ---
    p.isShielding = false;
    p.isInvisible = false;
    var currentMaxSpeed = p.maxSpeed;
    if (p.slowTimer > 0) { currentMaxSpeed *= 0.5; }
    if (p.character === "Acrobat" && p.finalSmashTimer > 0) { currentMaxSpeed *= 1.5; }
    
    if (p.controlType === "human") {
        // --- Human Control Logic ---
        // Movement
        if (keys[p.controls.left]) {
            p.velX = -currentMaxSpeed; p.lastDir = -1;
        } else if (keys[p.controls.right]) {
            p.velX = currentMaxSpeed; p.lastDir = 1;
        } else {
            p.velX *= 0.85;
            if (abs(p.velX) < 0.2) { p.velX = 0; }
        }
        
        // Final Smash
        if (p.hasFinalSmash && keysJustPressed[p.controls.shield] && p.shieldBreakTimer <= 0) {
            p.onFinalSmash(p);
            p.hasFinalSmash = false;
        }
        // Jump
        else if (keysJustPressed[p.controls.jump]) {
            p.onJumpPress(p);
        }
        // Shoot / Grab
        else if (keysJustPressed[p.controls.shoot]) {
            p.onShootPress(p);
        }
        // Melee
        else if (keysJustPressed[p.controls.melee]) {
            p.onMeleePress(p);
        }
        // Shield / Dash / Turret
        else if (keysJustPressed[p.controls.shield]) {
            p.onShieldPress(p);
        }
        
        // --- Hold Logic ---
        if (keys[p.controls.shoot]) {
            p.onShootHold(p);
        }
        if (keys[p.controls.melee]) {
            p.onMeleeHold(p);
        }
        if (keys[p.controls.shield]) {
            p.onShieldHold(p);
        } else {
            p.isShielding = false; // Stop shielding if button is up
            p.isInvisible = false;
        }
        
    } else if (p.controlType === "ai") {
        updateAI(p);
    }
    
    // --- 6. PHYSICS & FINALIZATION ---
    if (p.shieldHealth <= 0 && p.shieldBreakTimer <= 0) {
        p.isShielding = false;
        p.isInvisible = false;
        p.shieldBreakTimer = SHIELD_BREAK_STUN;
        p.shieldHealth = 1;
    }
    
    if (p.isShielding) { p.velX = 0; } // Can't move while shielding
    
    // Physics Update
    if (p.isOnWall !== 0) {
        if (p.character === "Climber" && p.velY > 0) {
            p.velY = 0;
            p.jumpsLeft = p.totalJumps;
        } else {
            p.velY += (GRAVITY * p.gravityScale) * 0.2;
            p.jumpsLeft = p.totalJumps - 1;
        }
    } else {
        p.velY += GRAVITY * p.gravityScale;
    }
    
    p.y += p.velY;
    p.x += p.velX;
    
    resolveCollisions(p);
    
    // --- Item Collision ---
    if (gameMode !== "gunGame" && p.character !== "Knight" && p.character !== "Basketballer" && p.character !== "Boxer" && p.character !== "Specter") {
        checkItemCollision(p, powerUp, powerUpPickup);
    }
    checkItemCollision(p, aidKit, aidPickup);
    checkItemCollision(p, star, starPickup);
    checkItemCollision(p, smashBall, smashBallPickup);
    checkItemCollision(p, proximityMine, minePickup); // NEW
    checkOffscreenDeath(p);
};






// --- Empty function declarations (for order safety) ---
var makeBlob;
var drawBlob;
var drawBackground;

// --- Blob data storage ---
var blobs = [];

// --- Colors for camouflage ---
var camoColors = [
    [255, 170, 0, 180],    // deep sand gold
    [242, 195, 78, 200],   // warm tan
    [240, 232, 79, 160],   // pale sand
    [90, 80, 50, 200],     // brown
    [180, 170, 130, 140]   // beige highlight
];

var camoColors = [
    [120, 150, 90, 140],
    [255, 170, 0, 180],    
    [242, 195, 78, 200],   
    [240, 232, 79, 160],   
    [90, 80, 50, 200],     
    [180, 170, 130, 140]
];


// --- Function: create a blob object with random shape points ---
makeBlob = function(x, y, size, color) {
    var points = [];
    var count = 4 + floor(random(4)); // 10–14 points per blob
    for (var i = 0; i < count; i++) {
        var angle = map(i, 0, count, 0, 360);
        var radius = size + random(-size * 0.8, size * 0.8);
        var px = x + cos(angle) * radius;
        var py = y + sin(angle) * radius;
        points.push({x: px, y: py});
    }
    return {
        x: x,
        y: y,
        size: size,
        color: color,
        points: points
    };
};

// --- Function: draw a single blob using curveVertex ---
drawBlob = function(b) {
    noStroke();
    fill(b.color[0], b.color[1], b.color[2], b.color[3]);
    beginShape();
    for (var i = 0; i < b.points.length; i++) {
        var p = b.points[i];
        curveVertex(p.x, p.y);
    }
    // close it smoothly
    curveVertex(b.points[0].x, b.points[0].y);
    curveVertex(b.points[1].x, b.points[1].y);
    endShape(CLOSE);
};

// --- Function: draw all blobs as background ---
drawBackground = function() {
    background(120, 150, 90);
    for (var i = 0; i < blobs.length; i++) {
        drawBlob(blobs[i]);
    }
};

// --- Setup: create random blobs once ---
for (var i = 0; i < 40; i++) {
    var x = random(0, 600);
    var y = random(0, 600);
    var size = random(50, 130);
    var c = camoColors[floor(random(camoColors.length))];
    blobs.push(makeBlob(x, y, size, c));
}




// --- Menu Functions ---
var drawMenu = function() {
    background(112, 88, 11);
    var c1 = color(255, 213, 0);
    var c2 = color(176, 147, 17);
    var c3 = color(255, 234, 0);
    drawBackground();
    
    fill(163, 106, 21);
    rect(140, 15, 300, 70);
    
    fill(163, 106, 21);
    rect(11, 87, 580, 40);
    rect(11, 225, 560, 40);
    
    
    fill(c3); textSize(24); textAlign(CENTER, CENTER);
    text("4-Player Platform Fighter", width/2, 30);
    
    // Game Mode
    textSize(18); text("Game Mode:", width/2, 70);
    
    var gameFightModes0 = ["kills", "stock", "gunGame", "oneHitWonder", "kingOfTheHill"];
    
    var gameFightModes1 = ["Kills", "Stock", "Gun Game", "One-Hit", "King of the Hill"];
    
    for (var i = 0; i < gameFightModes0.length; i++) {
        textSize(18);
        
        if (i === 4) {textSize(14);}
    fill(gameMode === gameFightModes0[i] ? color(c1) : color(c2));
    
    var spacing = 115;
    var rectWidth = 100;
    var startingX = 20;
    var y = 90;
    var x = startingX + i * spacing;
    
        rect(x, y, rectWidth, 30); fill(0); 
        text(gameFightModes1[i], x + rectWidth/2, y + 15);
    }
    
    

    // Map & Team Toggles
    var toggleY = 240;
    textSize(18); fill(c3);
    text("Map:", 50, toggleY + 3);
    fill(199, 126, 0); rect(80, toggleY-5, 20, 20); 
    fill(0); text("<", 89, toggleY + 4);
    fill(219, 186, 0); rect(105, toggleY-5, 100, 20); fill(0); text(maps[selectedMap].name, 155, toggleY + 4);
    fill(200, 126, 0); rect(210, toggleY-5, 20, 20); fill(0); text(">", 220, toggleY + 4);
    
    textSize(18); fill(c3);
    text("Teams:", 268, toggleY + 3);
    
    
    fill(teamMode ? color(c1) : color(c2));
    
    rect(310, toggleY-5, 60, 20); fill(0); text(teamMode ? "ON" : "OFF", 340, toggleY + 4);

    textSize(18); fill(c3);
    text("AI Level:", 420, toggleY + 4);
    fill(c2); rect(460, toggleY-5, 20, 20); fill(0); text("<", 469, toggleY + 4);
    var t = lerpColor(c2, c1, aiSmartnessSetting/20);
    fill(t); rect(485, toggleY-5, 30, 20); fill(0); text(aiSmartnessSetting, 500, toggleY + 5);
    fill(c2); rect(520, toggleY-5, 20, 20); fill(0); text(">", 529, toggleY + 4);
    
    textSize(30); fill(255);
    var time = 30;
    if (frameCount % time < time/2) {
        text("Press Space to Start !!!", width/2, height - 20);
    }
    
    
    
    
    // Player Select
    var startY = 345; var rowHeight = 55;
    for (var i = 0; i < players.length; i++) {
        var y = startY + i * rowHeight;
        var charStat = characterOptions[selectedCharacters[i]];
        var colorStat = colorOptions[selectedColors[i]];
        
        fill(163, 106, 21);
    rect(11, y - 2, 380, 26);
    
        textAlign(LEFT, TOP); textSize(14); fill(c3);
        text("P" + (i + 1), 20, y + 3);
        
        fill(c1); 
        switch(playerControlTypes[i]) {
            case "human" : fill(c3); break;
            case "none" : fill(176, 144, 14); break;
        }
        
        
        rect(50, y, 60, 20);
        fill(0); textAlign(CENTER, TOP);
        text(playerControlTypes[i], 80, y + 5);
        
        fill(c1); rect(120, y, 20, 20); fill(0); text("<", 130, y + 3);
        fill(c2); rect(145, y, 100, 20); // Widened for long names
        fill(0); text(charStat, 195, y + 5);
        fill(c1); rect(250, y, 20, 20); fill(0); text(">", 260, y + 3);
        
        if (teamMode) {
            fill(c1); rect(280, y, 20, 20); fill(0); text("<", 285, y + 5);
            fill(teamColors[playerTeams[i]]); rect(305, y, 40, 20);
            fill(0); text("T" + (playerTeams[i] + 1), 325, y + 5);
            fill(c1); rect(350, y, 20, 20); fill(0); text(">", 355, y + 5);
        } else {
            fill(c1); rect(280, y, 20, 20); fill(0); text("<", 290, y + 3);
            fill(colorStat.color); rect(305, y, 40, 20);
            fill(c1); rect(350, y, 20, 20); fill(0); text(">", 360, y + 3);
        }
    }
    textAlign(LEFT, BASELINE);
};

var menuClick = function() {
    // Game Mode
    var modesArr = ["kills", "stock", "gunGame", "oneHitWonder", "kingOfTheHill"];
    var spacing = 115;
    var rectWidth = 100;
    var startingX = 20;
    var y = 90;
    
    if (mouseY > y && mouseY < y + 30) {
        for (var i = 0; i < modesArr.length; i++) {
            var x = startingX + i * spacing;
            if (mouseX > x && 
                mouseX < x + rectWidth) { 
                gameMode = modesArr[i];
            }
        }
    }
    
    // Map & Team Toggle
    var toggleY = 240;
    if (mouseY > toggleY-5 && mouseY < toggleY + 15) {
        if (mouseX > 80 && mouseX < 100) { selectedMap = (selectedMap - 1 + maps.length) % maps.length; }
        if (mouseX > 210 && mouseX < 230) { selectedMap = (selectedMap + 1) % maps.length; }
        if (mouseX > 310 && mouseX < 370) { teamMode = !teamMode; }
        // MODIFIED: AI Level 1-20
        if (mouseX > 460 && mouseX < 480) { aiSmartnessSetting = constrain(aiSmartnessSetting - 1, 1, 20); }
        if (mouseX > 520 && mouseX < 540) { aiSmartnessSetting = constrain(aiSmartnessSetting + 1, 1, 20); }
    }
    
    // Player Select
    var startY = 345; var rowHeight = 55;
    for (var i = 0; i < players.length; i++) {
        var y = startY + i * rowHeight;
        if (mouseY < y || mouseY > y + 20) { continue; }
        
        if (mouseX > 50 && mouseX < 110) {
            if (playerControlTypes[i] === "human") { playerControlTypes[i] = "ai"; }
            else if (playerControlTypes[i] === "ai") { playerControlTypes[i] = "none"; }
            else { playerControlTypes[i] = "human"; }
        }
        if (mouseX > 120 && mouseX < 140) {
            selectedCharacters[i] = (selectedCharacters[i] - 1 + characterOptions.length) % characterOptions.length;
        }
        if (mouseX > 250 && mouseX < 270) {
            selectedCharacters[i] = (selectedCharacters[i] + 1) % characterOptions.length;
        }
        if (mouseX > 280 && mouseX < 300) {
            if (teamMode) { playerTeams[i] = (playerTeams[i] - 1 + teamColors.length) % teamColors.length; }
            else { selectedColors[i] = (selectedColors[i] - 1 + colorOptions.length) % colorOptions.length; }
        }
        if (mouseX > 350 && mouseX < 370) {
             if (teamMode) { playerTeams[i] = (playerTeams[i] + 1) % teamColors.length; }
             else { selectedColors[i] = (selectedColors[i] + 1) % colorOptions.length; }
        }
    }
};

// *** Camera Update Function ***
var updateCamera = function() {
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    var activePlayers = 0;
    
    for (var i = 0; i < players.length; i++) {
        var p = players[i];
        if (p.isOut || p.respawnTimer > 0 || p.controlType === "none") { continue; }
        activePlayers++;
        minX = min(minX, p.x); maxX = max(maxX, p.x + p.w);
        minY = min(minY, p.y); maxY = max(maxY, p.y + p.h);
    }
    
    var targetCamX, targetCamY, targetCamZoom;
    
    if (activePlayers === 0) {
        targetCamX = WORLD_WIDTH / 2;
        targetCamY = WORLD_HEIGHT / 2;
        targetCamZoom = 0.5;
    } else {
        var boxWidth = maxX - minX;
        var boxHeight = maxY - minY;
        targetCamX = minX + boxWidth / 2;
        targetCamY = minY + boxHeight / 2;
        var zoomX = width / (boxWidth + 150);
        var zoomY = height / (boxHeight + 150);
        targetCamZoom = min(zoomX, zoomY);
        targetCamZoom = constrain(targetCamZoom, 0.4, 1.2);
    }
    
    camX = lerp(camX, targetCamX, 0.05);
    camY = lerp(camY, targetCamY, 0.05);
    camZoom = lerp(camZoom, targetCamZoom, 0.05);
};

// *** Main Draw Loops ***
var drawGame = function() {
    background(50, 50, 80);
    updateCamera();
    
    pushMatrix();
    translate(width / 2, height / 2);
    scale(camZoom);
    translate(-camX, -camY);
    
    updateMovingPlatforms();
    for (var i = 0; i < platforms.length; i++) { drawPlatform(platforms[i]); }
    
    // Update & Draw Hazards
    for (var i = 0; i < hazards.length; i++) {
        var h = hazards[i];
        if (h.type === "lava") {
            fill(255, 100, 0, 100 + sin(frameCount * 10) * 50);
            rect(h.x, h.y, h.w, h.h);
        }
        else if (h.type === "wind") {
            windTimer--;
            if (windTimer <= 0) {
                windTimer = 300 + random(0, 100);
                windDirection *= -1;
            }
            if (frameCount % 10 < 5) {
                fill(255, 255, 255, 10);
                textAlign(CENTER, CENTER);
                textSize(50);
                text(windDirection > 0 ? ">>>" : "<<<", camX, camY);
                textAlign(LEFT, BASELINE);
            }
        }
    }
    
    // Update & Draw King of the Hill
    if (hill.active) {
        var playersOnHill = [];
        var teamsOnHill = [false, false, false, false];
        for (var i = 0; i < players.length; i++) {
            var p = players[i];
            if (p.isOut || p.respawnTimer > 0) { continue; }
            if (p.x < hill.x + hill.w && p.x + p.w > hill.x &&
                p.y < hill.y + hill.h && p.y + p.h > hill.y) {
                playersOnHill.push(p);
                if (teamMode) { teamsOnHill[p.team] = true; }
            }
        }
        
        var controllingPlayer = null;
        var controllingTeam = -1;
        
        if (teamMode) {
            var numTeams = 0;
            for (var t = 0; t < teamsOnHill.length; t++) {
                if (teamsOnHill[t]) {
                    numTeams++;
                    controllingTeam = t;
                }
            }
            if (numTeams !== 1) { controllingTeam = -1; }
        } else {
            if (playersOnHill.length === 1) {
                controllingPlayer = playersOnHill[0];
            }
        }
        
        if (controllingTeam !== -1) {
            fill(teamColors[controllingTeam], 50);
            teamScores[controllingTeam]++;
            if (teamScores[controllingTeam] >= SCORE_TO_WIN) {
                gameState = 2; winningTeamNum = controllingTeam;
            }
        } else if (controllingPlayer !== null) {
            fill(controllingPlayer.color, 50);
            var p_index = players.indexOf(controllingPlayer);
            playerScores[p_index]++;
            if (playerScores[p_index] >= SCORE_TO_WIN) {
                gameState = 2; winner = controllingPlayer;
            }
        } else {
            fill(255, 255, 255, 30); // Contested
        }
        
        strokeWeight(3);
        stroke(255, 255, 0);
        rect(hill.x, hill.y, hill.w, hill.h);
        noStroke();
    }
    
    // Draw Items
    updateItem(aidKit, aidSpawns, AID_RESPAWN_TIME); 
    drawAidKit(aidKit);
    updateItem(star, starSpawns, STAR_RESPAWN_TIME); 
    drawStar(star);
    updateItem(smashBall, smashBallSpawns, SMASHBALL_RESPAWN_TIME); 
    drawSmashBall(smashBall);
    updateItem(proximityMine, mineSpawns, MINE_RESPAWN_TIME); // NEW
    drawMineItem(proximityMine); 
    if (gameMode !== "gunGame") {
        updateItem(powerUp, powerUpSpawns, POWERUP_RESPAWN_TIME);
        drawPowerUp(powerUp);
    }
    
    checkMeleeHits();
    
    for (var i = 0; i < players.length; i++) {
        updatePlayer(players[i]);
        drawPlayer(players[i]);
        if (players[i].turret) { drawTurret(players[i].turret); }
    }
    
    for (var i = bullets.length - 1; i >= 0; i--) {
        if (updateBullet(bullets[i])) {
            bullets.splice(i, 1);
        } else {
            drawBullet(bullets[i]);
        }
    }
    
    for (var i = mines.length - 1; i >= 0; i--) { // NEW
        if (updateMine(mines[i])) {
            mines.splice(i, 1);
        } else {
            drawMineArmed(mines[i]);
        }
    }
    popMatrix();
    
    drawScoreboard();
};

var drawGameOver = function() {
    drawGame();
    fill(0, 0, 0, 150); rect(0, 0, width, height);
    
    if (winningTeamNum !== -1) {
        fill(teamColors[winningTeamNum]);
        textSize(36);
        textAlign(CENTER, CENTER);
        text("TEAM " + (winningTeamNum + 1) + " WINS!", width/2, height/2 - 20);
    }
    else if (winner) {
        fill(winner.color);
        textSize(36);
        textAlign(CENTER, CENTER);
        var winnerName = "PLAYER " + (players.indexOf(winner) + 1);
        if (winner.controlType === "ai") { winnerName += " (AI)"; }
        text(winnerName + " WINS!", width/2, height/2 - 20);
    }
    
    fill(255); textSize(16);
    text("Press SPACE to return to Menu", width/2, height/2 + 30);
    textAlign(LEFT, BASELINE);
};

// NEW: Pause Menu and Moveset List
var drawPauseMenu = function() {
    drawGame(); // Draw the frozen game state
    fill(0, 0, 0, 150); rect(0, 0, width, height);
    
    fill(255);
    textSize(40); textAlign(CENTER, CENTER);
    text("PAUSED", width/2, 50);
    
    textSize(16);
    text("Press 'P' to Unpause", width/2, 90);
    text("Press 'R' to Return to Menu", width/2, 110);
    
    // --- Moveset Display ---
    var yPos = 150;
    var xPos = 50;
    textAlign(LEFT, TOP);
    var activeChars = {}; // To avoid repeating movesets
    
    for(var i = 0; i < players.length; i++) {
        var p = players[i];
        if (p.controlType === "none" || activeChars[p.character]) { continue; }
        
        activeChars[p.character] = true;
        
        fill(p.color);
        textSize(14);
        text("Moves: " + p.character, xPos, yPos);
        
        fill(255);
        textSize(12);
        var moves = [
            "Melee (Hold): Charge Attack"
        ];
        
        // Character-specific moves
        if (p.character === "Knight" || p.character === "Boxer") {
            moves.push("Shoot: Grab (then Jump/Melee/Dir)");
            if (p.character === "Boxer") { moves.push("Shield: Air Dodge (No Shield)"); }
            else { moves.push("Shield: Parry/Shield"); }
        } else if (p.character === "Rogue") {
            moves.push("Shoot (Hold): Pistol");
            moves.push("Shield: Dash");
        } else if (p.character === "Engineer") {
            moves.push("Shoot (Hold): Pistol");
            moves.push("Shield: Place Turret (Ground)");
        } else if (p.character === "Basketballer" || p.character === "Acrobat") {
            moves.push("Shoot (Hold): Fire");
            moves.push("Shoot + Back: B-Reverse");
            if (p.character === "Basketballer") { moves.push("Shield: Air Dodge (No Shield)"); }
            else { moves.push("Shield: Parry/Shield"); }
        } else if (p.character === "Specter") {
            moves.push("Shoot (Hold): Pistol / Drop Mine");
            moves.push("Shield (Hold): Invisibility (Ground)");
            moves.push("Shield: Teleport (Air)");
        } else {
             moves.push("Shoot (Hold): Pistol");
             moves.push("Shield: Parry/Shield");
        }
        
        if (p.character === "Climber") { moves.push("Passive: Wall Stick"); }
        
        for (var m = 0; m < moves.length; m++) {
            yPos += 18;
            text(moves[m], xPos + 10, yPos);
        }
        
        yPos += 25;
        if (yPos > 500) { // Wrap to new column
            yPos = 150;
            xPos = width/2 + 20;
        }
    }
};

draw = function() {
    if (gameState === 0) { drawMenu(); }
    else if (gameState === 1) { drawGame(); }
    else if (gameState === 2) { drawGameOver(); }
    else if (gameState === 3) { drawPauseMenu(); } // NEW: Pause state
    
    keysJustPressed = {}; // NEW: Clear just-pressed keys at end of frame
};

// *** Input Handlers (Modified for new mechanics) ***
mouseClicked = function() {
    if (gameState === 0) { menuClick(); }
};

(function() {
    // We wrap the key functions to add our new key-tracking logic
    var originalKeyPressed = keyPressed;
    var originalKeyReleased = keyReleased;
    
    keyPressed = function() {
        if (!keys[keyCode]) {
            keysJustPressed[keyCode] = true;
        }
        originalKeyPressed(); // This sets keys[keyCode] = true
        
        if (gameState === 0 && keys[32]) { // SPACE
            resetGame();
            gameState = 1;
        } else if (gameState === 2 && keys[32]) { // SPACE
            gameState = 0;
        } 
        // NEW: Pause
        else if (keysJustPressed[80]) { // "P"
            if (gameState === 1) { gameState = 3; }
            else if (gameState === 3) { gameState = 1; }
        }
        // NEW: Quit from Pause
        else if (gameState === 3 && keysJustPressed[82]) { // "R"
            gameState = 0; // Return to menu
        }
    };
    
    keyReleased = function() {
        originalKeyReleased(); // This sets keys[keyCode] = false
        
        // NEW: CHARGE ATTACK release logic
        if (gameState === 1) {
            for (var i = 0; i < players.length; i++) {
                var p = players[i];
                if (p.controlType === "human" && p.isChargingMelee && keyCode === p.controls.melee) {
                    p.onMeleeRelease(p);
                }
            }
        }
    };
}());