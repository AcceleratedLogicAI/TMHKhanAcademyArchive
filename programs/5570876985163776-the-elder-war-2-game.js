/**
    Started: 10/2/25
    Finished 10/18/25
    
    I made this by training a gemini model on my code, because you might as well save time using tech.
    ngl, it might be unbeatable.
    edit: it's hard, but beatable
    Sub? 
    https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
    
    Elder War 1:
    https://www.khanacademy.org/computer-programming/the-elder-war-game/6497302354509824
    **/

// Home Screen
var textStroke = 1000;
var hair = random(0, 2);
var hair1 = random(0, 2);
// World and Camera
var WORLD_WIDTH = 1000;
var WORLD_HEIGHT = 1000;

// Character and Combat Stats
var CHARACTER_SIZE = 30; // Unified size for player and most enemies
var PLAYER_MAX_HEALTH = 200; 
var PLAYER_BULLET_DAMAGE = 3;
var PLAYER_BULLET_SPEED = 14;
var PLAYER_SHOOT_DELAY = 100; // Milliseconds between shots

// Player Dash Ability Configuration
var DASH_SPEED_MULTIPLIER = 4; // How much faster the dash is than normal speed
var DASH_DURATION = 150; // Milliseconds
var DASH_COOLDOWN = 1000; // Milliseconds

// Power-up Configuration
var POWERUP_SIZE = 15;
var POWERUP_DURATION = 5000; // 5 seconds for temporary power-ups
var POWERUP_DROP_CHANCE = 0.5; // 30% chance to drop a power-up


// --- Expanded Enemy Type Definitions ---
var ENEMY_TYPES = {
    // Original Enemies
    CHASER: {
        size: CHARACTER_SIZE,
        speed: 2.5,          // Change: Faster, closes distance more aggressively
        health: 5,           // Change: More durable, requires more focus
        shootDelay: 200,     // Change: Fires more rapidly
        detectionRange: 275, // Change: Engages from slightly further away
        bulletSpeed: 6,
        color: [0, 255, 0] // Green
    },
    TURRET: {
        size: CHARACTER_SIZE * 1.5,
        speed: 0,
        health: 8,           // Change: Tougher to destroy, solidifies its area denial
        shootDelay: 400,     // Change: Increased rate of fire for more pressure
        detectionRange: 400, // Change: Controls a larger area of the map
        bulletSpeed: 22,     // Change: Extremely fast projectiles, harder to dodge
        color: [255, 100, 0] // Orange
    },
    SNIPER: {
        size: CHARACTER_SIZE * 0.8,
        speed: 0.7,          // Change: Better at repositioning to get a clear shot
        health: 3,           // Change: No longer dies to a single stray shot
        shootDelay: 1800,    // Change: Slightly faster firing cycle
        detectionRange: 550, // Change: Massive range, a threat across the entire screen
        bulletSpeed: 15,     // Change: Very high-speed bullet, demanding quick reflexes
        color: [0, 164, 209] // Cyan
    },
    MONSTER: {
        size: CHARACTER_SIZE * 2.8, // Change: More imposing and harder to maneuver around
        speed: 1.5,          // Change: Closes the gap much faster
        health: 25,          // Change: Significantly more health, a true mini-boss
        shootDelay: 600,     // Change: More frequent attacks
        detectionRange: 325,
        bulletSpeed: 10,     // Change: Faster, more threatening projectiles
        color: [200, 50, 200] // Magenta
    },
    SWARMER: {
        size: CHARACTER_SIZE * 0.6,
        speed: 3.2,          // Change: Blisteringly fast, very difficult to kite
        health: 2,           // Change: Requires deliberate targeting, not just splash damage
        shootDelay: 100,
        detectionRange: 200, // Change: Aggros from a greater distance
        bulletSpeed: 0,
        color: [255, 255, 0] // Yellow
    },
    TANK: {
        size: CHARACTER_SIZE * 2,
        speed: 0.5,          // Change: Slower, to feel more like a walking fortress
        health: 65,          // Change: A massive health pool, requires sustained fire
        shootDelay: 80,      // Change: Fires an almost continuous stream of bullets
        detectionRange: 350,
        bulletSpeed: 9,      // Change: Faster bullets in its suppressive fire
        color: [100, 100, 100] // Gray
    },
    GHOST: {
        size: CHARACTER_SIZE * 0.9, // Change: Slightly smaller, harder to hit
        speed: 1.5,          // Change: Much faster, making its movement more erratic
        health: 4,           // Change: Less fragile, can survive a few hit
        shootDelay: 1000,     // Change: Attacks more frequently
        detectionRange: 300,
        bulletSpeed: 7,
        color: [200, 200, 255] // Light Blue/Purple (Implies phasing/dodging)
    },
    BOMBER: {
        size: CHARACTER_SIZE * 1.2,
        speed: 2.8,          // Change: Very fast, gives less time to react and destroy it
        health: 3,           // Change: Can survive a quick shot, making it more likely to reach the player
        shootDelay: Infinity,
        detectionRange: 450, // Change: Becomes a threat from further away
        bulletSpeed: 0,
        color: [255, 0, 0] // Red
    },

    // --- New Enemies ---
    ARTILLERY: {
        size: CHARACTER_SIZE * 1.8,
        speed: 0,
        health: 12,          // Change: More resilient against players trying to rush it down
        shootDelay: 2500,    // Change: More frequent barrages, keeping the pressure on
        detectionRange: 700, // Change: Can hit the player from virtually anywhere on screen
        bulletSpeed: 5,      // Change: Projectile is slightly faster
        color: [0, 100, 0],  // Dark Green
    },
    HEALER: {
        size: CHARACTER_SIZE,
        speed: 1.5,          // Change: Faster, making it much better at fleeing
        health: 7,           // Change: A more robust and high-priority target
        shootDelay: 800,     // Change: "Heal pulse" is more frequent
        detectionRange: 250, // Change: Heal radius is larger, affecting more enemies
        bulletSpeed: 0,
        color: [255, 105, 180], // Hot Pink
    },
    CHARGER: {
        size: CHARACTER_SIZE * 1.4,
        speed: 0.8,          // Change: Faster base movement for repositioning
        health: 12,          // Change: Tougher, can withstand damage while preparing its charge
        shootDelay: Infinity,
        detectionRange: 300, // Change: Initiates its charge from a safer distance
        bulletSpeed: 0,
        color: [139, 69, 19], // Brown
        // Intended behavior: Charge speed should be significantly higher than base speed.
    },
    TELEPORTER: {
        size: CHARACTER_SIZE * 0.9,
        speed: 1.8,
        health: 5,           // Change: Survives longer, allowing for more teleports
        shootDelay: 900,     // Change: More aggressive between teleports
        detectionRange: 325,
        bulletSpeed: 8,
        color: [148, 0, 211], // Violet
        // Intended behavior: Teleport frequency should be increased to make it more evasive.
    },
    LASER: {
        size: CHARACTER_SIZE,
        speed: 0.2,
        health: 9,           // Change: A more durable threat that must be dealt with
        shootDelay: 50,      // Change: Creates a very dense, hard-to-cross beam of bullets
        detectionRange: 425,
        bulletSpeed: 20,     // Change: "Beam" travels almost instantly
        color: [255, 255, 255], // White
    },
    SUMMONER: {
        size: CHARACTER_SIZE * 2.2,
        speed: 0.4,
        health: 35,          // Change: Very durable, ensuring it can summon multiple waves if not focused
        shootDelay: 4000,    // Change: Spawns minions more frequently
        detectionRange: 400,
        bulletSpeed: 0,
        color: [0, 0, 139], // Dark Blue
        // Intended behavior: Could be modified to summon stronger units like Chasers.
    },
    SPLITTER: {
        size: CHARACTER_SIZE * 1.5,
        speed: 1.8,          // Change: Faster base form is a bigger threat on its own
        health: 15,          // Change: Much tougher to destroy and split
        shootDelay: Infinity,
        detectionRange: 200,
        bulletSpeed: 0,
        color: [0, 128, 128], // Teal
        // Intended behavior: Could split into three smaller versions, or the splits could be faster.
    },
    BOSS: {
        size: CHARACTER_SIZE * 5,   // Change: Takes up a massive amount of space
        speed: 1.0,          // Change: More mobile and capable of cornering the player
        health: 500,         // Change: A true endurance battle
        shootDelay: 300,     // Change: Attack patterns are far more relentless
        detectionRange: 650, // Change: Engages the player from almost anywhere
        bulletSpeed: 15,     // Change: Attacks are much harder to dodge
        color: [50, 50, 50], // Dark Gray/Black
    }
};


var TILE_MAP = {
    ' ': null,      // Empty space
    'X': 'BOX',
    // Original Enemies
    'C': 'CHASER',
    'U': 'TURRET',
    'S': 'SNIPER',
    'M': 'MONSTER',
    'W': 'SWARMER',
    'T': 'TANK',
    'G': 'GHOST',
    'B': 'BOMBER',
    // New Enemies
    'A': 'ARTILLERY',
    'H': 'HEALER',
    'R': 'CHARGER',
    'P': 'TELEPORTER',
    'L': 'LASER',
    'O': 'SUMMONER', // O for Occultist/Summoner
    'D': 'SPLITTER', // D for Divider
    'Z': 'BOSS'
};

// --- Full 30-Level Campaign (Harder) ---
var levels = [
    // --- Levels 1-10: Hostile Territory ---
    // Level 1: Cornered
    [
        "C X     X C",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "U         U"
    ],
    // Level 2: Crossfire
    [
        "S         S",
        "           ",
        " X       X ",
        "           ",
        "           ",
        "           ",
        "           ",
        " X       X ",
        "           ",
        "C         C"
    ],
    // Level 3: Swarm Tactics
    [
        "W W     W W",
        " C       C ",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        " U       U ",
        "W W     W W"
    ],
    // Level 4: Phantom Menace
    [
        "          G",
        "   GXXXXX   ",
        " S       S ",
        "           ",
        "           ",
        "           ",
        "           ",
        " C       C ",
        "   XXXXXG  ",
        "G          "
    ],
    // Level 5: Heavy Armor
    [
        "U    T    U",
        "           ",
        "X         X",
        "           ",
        "           ",
        "           ",
        "           ",
        "X         X",
        "           ",
        "S    M    S"
    ],
    // Level 6: Rush Hour
    [
        "R         R",
        "           ",
        "   WWWWW   ",
        "           ",
        "           ",
        "           ",
        "           ",
        "   WWWWW   ",
        "           ",
        "R         R"
    ],
    // Level 7: Artillery Barrage
    [
        "A X     X A",
        "           ",
        "           ",
        "   C   C   ",
        "           ",
        "           ",
        "   C   C   ",
        "           ",
        "           ",
        "U X     X U"
    ],
    // Level 8: Unseen Killers
    [
        "S    P     ",
        "           ",
        "  G        ",
        "     X     ",
        "           ",
        "           ",
        "     X     ",
        "        G  ",
        "           ",
        "     P    S"
    ],
    // Level 9: The Healers
    [
        "H T     T H",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "H M     M H"
    ],
    // Level 10: Laser Grid
    [
        "L XXXXXXX  ",
        "  X     X  ",
        " X       X ",
        "           ",
        "         L ",
        "           ",
        "           ",
        " X L     X ",
        "  X     X  ",
        "  XXXXXXX L"
    ],

    // --- Levels 11-20: Advanced Warfare ---
    // Level 11: Summoner's Gambit
    [
        "O C     C O",
        "           ",
        "           ",
        "   XXXXX   ",
        "           ",
        "           ",
        "   XXXXX   ",
        "           ",
        "           ",
        "S         S"
    ],
    // Level 12: Divide and Fall
    [
        "D    U    D",
        "           ",
        "  R     R  ",
        "           ",
        "           ",
        "           ",
        "           ",
        "  R     R  ",
        "           ",
        "D    U    D"
    ],
    // Level 13: The Stampede
    [
        "R R R R R R",
        "           ",
        "  W W W W  ",
        "           ",
        "           ",
        "           ",
        "           ",
        "  W W W W  ",
        "           ",
        "C C C C C C"
    ],
    // Level 14: Fortress
    [
        "A S XXX S A",
        "U X     X U",
        " X       X ",
        "           ",
        "           ",
        "           ",
        "           ",
        " X       X ",
        "H T     T H",
        "L         L"
    ],
    // Level 15: Ring of Fire
    [
        "B    A    B",
        "           ",
        "  L     L  ",
        " R       R ",
        "           ",
        "           ",
        " R       R ",
        "  L     L  ",
        "           ",
        "B    S    B"
    ],
    // Level 16: Tele-fragged
    [
        "P S     S P",
        " G       G ",
        "           ",
        " U       U ",
        "           ",
        "           ",
        " U       U ",
        "           ",
        " G       G ",
        "P S     S P"
    ],
    // Level 17: Endless Horde
    [
        "O X     X O",
        "           ",
        "   D   D   ",
        "           ",
        "           ",
        "           ",
        "           ",
        "   D   D   ",
        "           ",
        "O X     X O"
    ],
    // Level 18: Medic!
    [
        "H T     T H",
        "S         S",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "           ",
        "S         S",
        "H T     T H"
    ],
    // Level 19: Pincer Movement
    [
        "T R     R T",
        "L X     X L",
        "  X     X  ",
        "           ",
        "           ",
        "           ",
        "           ",
        "  X     X  ",
        "L X     X L",
        "A C     C A"
    ],
    // Level 20: Bullet Rain
    [
        "S U S U S U",
        "           ",
        "A         A",
        "           ",
        "           ",
        "           ",
        "           ",
        "A         A",
        "           ",
        "S U S U S U"
    ],

    // --- Levels 21-30: Annihilation ---
    // Level 21: Chaos Engine
    [
        "P O     O P",
        "R         R",
        "           ",
        " G       G ",
        "           ",
        "           ",
        " G       G ",
        "           ",
        "R         R",
        "P O     O P"
    ],
    // Level 22: The Hive
    [
        "O W T H W O",
        "W         W",
        "           ",
        "D         D",
        "           ",
        "           ",
        "D         D",
        "           ",
        "W         W",
        "O W M H W O"
    ],
    // Level 23: God's Blind Spot
    [
        "S G A A G S",
        "L         L",
        " P       P ",
        "           ",
        "           ",
        "           ",
        "           ",
        " P       P ",
        "L         L",
        "S G A A G S"
    ],
    // Level 24: Execution Chamber
    [
        "L T H H T L",
        "U XXXXXXX U",
        "A         A",
        "           ",
        "           ",
        "           ",
        "           ",
        "A         A",
        "U XXXXXXX U",
        "L R     R L"
    ],
    // Level 25: Double Trouble
    [
        "D    T    D",
        " H       H ",
        "           ",
        "   D M D   ",
        "           ",
        "           ",
        "   D M D   ",
        "           ",
        " H       H ",
        "D    T    D"
    ],
    // Level 26: The Gauntlet
    [
        "S U R C L A",
        "           ",
        "G         W",
        "           ",
        "           ",
        "           ",
        "           ",
        "W         G",
        "           ",
        "A L C R U S"
    ],
    // Level 27: Necropolis
    [
        "O T G G T O",
        "H         H",
        " X       X ",
        " P       P ",
        "           ",
        "           ",
        " P       P ",
        " X       X ",
        "H         H",
        "O M     M O"
    ],
    // Level 28: Kill Zone
    [
        "A L S S L A",
        "U P     P U",
        "           ",
        "R         R",
        "           ",
        "           ",
        "R         R",
        "           ",
        "U P     P U",
        "A L S S L A"
    ],
    // Level 29: Checkmate
    [
        "A T S L S T A",
        "H R O   O R H",
        "X           X",
        "     X       ",
        "             ",
        "             ",
        "       X     ",
        "X           X",
        "P G       G P",
        "U M D D M U"
    ],
    // Level 30: World Ender
    [
        "O T  Z  T O",
        "H L     L H",
        "A         A",
        " P   X   P ",
        "   X       ",
        "           ",
        "     X     ",
        " R       R ",
        "S         S",
        "D U       D"
    ]
];



// --- Game State Variables ---
var DEBUG_MODE = false;
var gameState = "HOME";
var currentLevel = 0;
var score = 0;

// Player State
var playerX, playerY;
var playerSize = CHARACTER_SIZE;
var playerSpeed = 3;
var playerHealth;
var isDashing = false;
var dashStartTime = 0;
var lastDashTime = -DASH_COOLDOWN; // Start ready to dash
var lastDamageTime = 0;
var damageFlashDuration = 200;

// --- New: Narrator State Variables ---
var damageTakenThisLevel = false;
var lowHealthWarningShown = false;

// --- New: AI Pathfinding ---
var pathfindingGrid = [];

// Data Arrays
var bullets = [];
var enemyBullets = [];
var enemies = [];
var boxes = [];
var powerups = [];
var narratorMessages = [];

// Timers and Controls
var lastShotTime = 0;
var rapidFireActive = false;
var rapidFireEndTime = 0;
var muzzleFlashTime = 0;

var moveUp = false, moveDown = false, moveLeft = false, moveRight = false;

// --- Object Constructors ---

var createBullet = function(startX, startY, targetX, targetY, speed) {
    var d = dist(startX, startY, targetX, targetY);
    var dirX = (targetX - startX) / d * speed;
    var dirY = (targetY - startY) / d * speed;
    return { x: startX, y: startY, dirX: dirX, dirY: dirY, damage: PLAYER_BULLET_DAMAGE };
};

var createEnemy = function(startX, startY, typeKey) {
    var type = ENEMY_TYPES[typeKey] || ENEMY_TYPES.CHASER;
    return {
        x: startX, y: startY, type: typeKey,
        size: type.size, speed: type.speed, health: type.health,
        shootDelay: type.shootDelay, detectionRange: type.detectionRange,
        bulletSpeed: type.bulletSpeed, color: type.color,
        lastShotTime: millis(),
        path: [], // For A* pathfinding
        lastPathRecalcTime: 0 // To time path recalculations
    };
};

var createPowerup = function(x, y) {
    var type = random() < 0.5 ? "HEALTH" : "RAPID_FIRE";
    return { x: x, y: y, type: type, creationTime: millis() };
};

// --- Narrator Message System ---

var addNarratorMessage = function(text, duration, priority) {
    // Priority allows important messages to interrupt less important ones
    if (priority) {
        narratorMessages.unshift({ // Add to the front
            text: text,
            creationTime: millis(),
            duration: duration || 3000
        });
    } else {
        narratorMessages.push({ // Add to the back
            text: text,
            creationTime: millis(),
            duration: duration || 3000
        });
    }
};

var addRandomHitMessage = function() {
    var messages = ["Ouch!", "That stings!", "Gah!", "Watch it!"];
    var msg = messages[floor(random(messages.length))];
    addNarratorMessage(msg, 1500, true); // High priority
};

var getLevelStartMessage = function(levelIndex) {
    var messages = [
        "Welcome to my home!", // Level 1
        "Do you like my friends?", // Level 2
        "This is more fun than that cave you were living in, right?", // Level 3
        "You: Who are you?", // Level 4
        "I have many names...", // Level 5
        "You: What do you want from me?", // Level 6
        "To keep going.", // Level 7
        "Keep fighting", // Level 8
        "Until you realize...", // Level 9
        "That there is no point", // Level 10
        "You: I will find you!", // Level 11
        "Good luck :)", // Level 12
        "Say goodbye...", // Level 13
        "Please no...",
        "That's enough destruction.",
        "YOU CAN'T DO THIS TO ME",
        "You: This is what you deserve.",
        "What did I do?",
        "You: After I opened the top door, what did you to my people?",
        "I dealt with them...",
        "Just like I will deal with YOU!", //21
        "WHY DON'T YOU DO WHAT YOUR PEOPLE DID!",
        "You: What did they do?",
        "MWAHAHAHA", //24
        "I am the greatest Elder!",
        "No one can destroy me",
        "You: What happened to the other Elders?",
        "I destroyed them!",
        "Just like I destroyed your people!",
        "NOOOOOOOOO"
        
    ];
    return messages[levelIndex] || "Here we go again!"; // Fallback message
};


var updateNarratorMessages = function() {
    if (narratorMessages.length > 0) {
        var currentMessage = narratorMessages[0];
        if (millis() - currentMessage.creationTime > currentMessage.duration) {
            narratorMessages.shift(); // Remove the oldest message
        }
    }
};

var drawNarratorMessages = function() {
    if (narratorMessages.length > 0) {
        var currentMessage = narratorMessages[0];
        var timePassed = millis() - currentMessage.creationTime;
        var duration = currentMessage.duration;
        
        // Fade in and fade out effect
        var alpha;
        var fadeInTime = 1500;
        var fadeOutTime = 500;

        if (timePassed < fadeInTime) {
            alpha = map(timePassed, 0, fadeInTime, 0, 255);
        } else if (timePassed > duration - fadeOutTime) {
            alpha = map(timePassed, duration - fadeOutTime, duration, 255, 0);
        } else {
            alpha = 255;
        }

        fill(255, 255, 255, alpha);
        textSize(22);
        textAlign(CENTER, BOTTOM);
        text(currentMessage.text, width / 2, height - 20);
        textAlign(LEFT, BASELINE); // Reset alignment
    }
};

// --- New: A* Pathfinding Algorithm ---

var heuristic = function(pos0, pos1) {
    // Manhattan distance
    var d1 = abs(pos1.x - pos0.x);
    var d2 = abs(pos1.y - pos0.y);
    return d1 + d2;
};

var getNeighbors = function(grid, node) {
    var ret = [];
    var x = node.x;
    var y = node.y;

    if (grid[y - 1] && grid[y - 1][x]) { ret.push(grid[y - 1][x]); }
    if (grid[y + 1] && grid[y + 1][x]) { ret.push(grid[y + 1][x]); }
    if (grid[y] && grid[y][x - 1]) { ret.push(grid[y][x - 1]); }
    if (grid[y] && grid[y][x + 1]) { ret.push(grid[y][x + 1]); }
    
    return ret;
};

var findPath = function(grid, startNode, endNode) {
    var openList = [];
    var closedList = [];
    openList.push(startNode);

    // Reset grid nodes for this pathfinding session
    for (var i = 0; i < grid.length; i++) {
        for (var j = 0; j < grid[i].length; j++) {
            grid[i][j].g = 0;
            grid[i][j].h = 0;
            grid[i][j].f = 0;
            grid[i][j].parent = null;
        }
    }
    
    while (openList.length > 0) {
        // Find the node with the lowest F cost in the open list
        var lowestIndex = 0;
        for (var i = 1; i < openList.length; i++) {
            if (openList[i].f < openList[lowestIndex].f) {
                lowestIndex = i;
            }
        }
        var currentNode = openList[lowestIndex];

        // End case: path has been found
        if (currentNode.x === endNode.x && currentNode.y === endNode.y) {
            var path = [];
            var temp = currentNode;
            while (temp.parent) {
                path.push(temp);
                temp = temp.parent;
            }
            return path.reverse(); // Return the reversed path
        }

        // Move current node from open to closed list
        openList.splice(lowestIndex, 1);
        closedList.push(currentNode);

        var neighbors = getNeighbors(grid, currentNode);
        for (var i = 0; i < neighbors.length; i++) {
            var neighbor = neighbors[i];

            if (!neighbor.walkable || closedList.includes(neighbor)) {
                continue; // Skip non-walkable nodes and nodes already checked
            }

            var gScore = currentNode.g + 1; // It's 1 grid space away
            var gScoreIsBest = false;

            if (!openList.includes(neighbor)) {
                gScoreIsBest = true;
                neighbor.h = heuristic(neighbor, endNode);
                openList.push(neighbor);
            } else if (gScore < neighbor.g) {
                gScoreIsBest = true;
            }

            if (gScoreIsBest) {
                neighbor.parent = currentNode;
                neighbor.g = gScore;
                neighbor.f = neighbor.g + neighbor.h;
            }
        }
    }

    // No path found
    return [];
};

// --- Level Management ---

var loadLevel = function(levelIndex) {
    if (levelIndex >= levels.length) {
        gameState = "WIN";
        return;
    }
    currentLevel = levelIndex;
    // Reset all dynamic arrays for the new level
    enemies = [];
    bullets = [];
    enemyBullets = [];
    powerups = [];
    boxes = []; 
    narratorMessages = [];

    // Reset narrator state for the new level
    damageTakenThisLevel = false;
    lowHealthWarningShown = false;


    var levelGrid = levels[levelIndex];
    
    if (!levelGrid || levelGrid.length === 0 || levelGrid[0].length === 0) {
        
        loadLevel(levelIndex + 1); // Skip to the next level
        return;
    }

    var gridRows = levelGrid.length;
    var gridCols = levelGrid[0].length;
    
    // --- New: Create the pathfinding grid for the A* algorithm ---
    pathfindingGrid = [];
    for (var r = 0; r < gridRows; r++) {
        var gridRow = [];
        for (var c = 0; c < gridCols; c++) {
            var char = (c < levelGrid[r].length) ? levelGrid[r][c] : ' ';
            gridRow.push({
                x: c,
                y: r,
                walkable: TILE_MAP[char] !== 'BOX'
            });
        }
        pathfindingGrid.push(gridRow);
    }


    var tileHeight = WORLD_HEIGHT / gridRows;
    var tileWidth = WORLD_WIDTH / gridCols;

    // Parse the grid and create game objects
    for (var row = 0; row < gridRows; row++) {
        for (var col = 0; col < gridCols; col++) {
            
            
            var tileChar = levelGrid[row][col];
            var entityType = TILE_MAP[tileChar];

            if (entityType) {
                var entityX = col * tileWidth + tileWidth / 2;
                var entityY = row * tileHeight + tileHeight / 2;

                if (entityType === 'BOX') {
                    boxes.push({ x: col * tileWidth, y: row * tileHeight, w: tileWidth, h: tileHeight });
                } else {
                    enemies.push(createEnemy(entityX, entityY, entityType));
                }
            }
        }
    }
    
    // Reset player state
    playerX = WORLD_WIDTH / 2;
    playerY = WORLD_HEIGHT / 2;
    playerHealth = PLAYER_MAX_HEALTH;
    rapidFireActive = false;
    
    gameState = "PLAYING";
    
    var startMessage = getLevelStartMessage(levelIndex);
    addNarratorMessage(startMessage, 2500);
};

// --- Collision Logic ---

var checkRectCollision = function(cx, cy, radius, box) {
    var nearestX = max(box.x, min(cx, box.x + box.w));
    var nearestY = max(box.y, min(cy, box.y + box.h));
    var dx = cx - nearestX;
    var dy = cy - nearestY;
    return (dx * dx + dy * dy) < (radius * radius);
};

// --- Setup ---

var setup = function() {
    
    angleMode(degrees);
    noStroke();
};

// --- Custom Art Functions ---
var drawCustomPlayer = function(x, y, angle) {
    pushMatrix();
    translate(x, y);
    rotate(angle);
    var scaleFactor = playerSize / 60;
    scale(scaleFactor);
    
    // Pistol
    stroke(74, 74, 74); strokeWeight(4); fill(125, 125, 125);
    rect(25, -5, 40, 10, 5);
    
    // Hands
    fill(65, 212, 252); stroke(0, 164, 209);
    ellipse(25, -15, 20, 20);
    ellipse(25, 15, 20, 20);

    // Body
    fill(0, 100, 200); noStroke();
    ellipse(0, 0, 60, 60);
    
    // Visor
    fill(0, 0, 0, 150);
    rect(0, -20, 20, 40);
    popMatrix();
};

var drawCustomEnemy = function(x, y, angle, e) {
    pushMatrix();
    translate(x, y);
    rotate(angle);
    var scaleFactor = e.size / 60;
    scale(scaleFactor);

    // Pistol
    stroke(74, 74, 74); strokeWeight(4); fill(125, 125, 125);
    rect(25, -5, 40, 10, 5);

    // Body
    fill(e.color[0], e.color[1], e.color[2]); noStroke();
    ellipse(0, 0, 60, 60);

    // Red Eye
    fill(255, 0, 0);
    arc(0, 0, 55, 55, -45, 45);
    
    popMatrix();
    
    // Health Bar
    var healthBarWidth = e.size;
    var healthBarHeight = 5;
    var healthRatio = e.health / ENEMY_TYPES[e.type].health;
    var barY = y - e.size / 2 - 10;
    
    fill(50, 50, 50);
    rect(x - healthBarWidth / 2, barY, healthBarWidth, healthBarHeight, 2);
    fill(100, 255, 100);
    rect(x - healthBarWidth / 2, barY, healthBarWidth * healthRatio, healthBarHeight, 2);
};


// --- Update Functions ---

var updatePlayer = function() {
    var playerRadius = playerSize / 2;
    var currentSpeed = playerSpeed;

    // Handle Dash State
    if (isDashing) {
        if (millis() - dashStartTime > DASH_DURATION) {
            isDashing = false;
        } else {
            currentSpeed *= DASH_SPEED_MULTIPLIER;
        }
    }

    // Proposed movement based on input and speed
    var moveX = 0;
    var moveY = 0;
    if (moveLeft) { moveX -= 1; }
    if (moveRight) { moveX += 1; }
    if (moveUp) { moveY -= 1; }
    if (moveDown) { moveY += 1; }
    
    // Normalize diagonal movement
    var d = dist(0, 0, moveX, moveY);
    if (d > 0) {
        moveX = moveX / d * currentSpeed;
        moveY = moveY / d * currentSpeed;
    }
    
    var proposedX = playerX + moveX;
    var proposedY = playerY + moveY;

    // Wall-sliding collision logic
    var xCollision = false;
    for (var i = 0; i < boxes.length; i++) {
        if (checkRectCollision(proposedX, playerY, playerRadius, boxes[i])) {
            xCollision = true;
            break;
        }
    }
    if (!xCollision) { playerX = proposedX; }

    var yCollision = false;
    for (var i = 0; i < boxes.length; i++) {
        if (checkRectCollision(playerX, proposedY, playerRadius, boxes[i])) {
            yCollision = true;
            break;
        }
    }
    if (!yCollision) { playerY = proposedY; }
    
    // World boundary clamping
    playerX = constrain(playerX, playerRadius, WORLD_WIDTH - playerRadius);
    playerY = constrain(playerY, playerRadius, WORLD_HEIGHT - playerRadius);

    // Check level win condition
    if (enemies.length === 0 && gameState === "PLAYING") {
        // --- New: Add narrator message for level clear ---
        if (!damageTakenThisLevel) {
            addNarratorMessage("Flawless victory!", 2500);
        } else if (playerHealth <= PLAYER_MAX_HEALTH * 0.25) {
            addNarratorMessage("A close call!", 2500);
        }
        loadLevel(currentLevel + 1);
    }
    
    // Check if rapid fire power-up has expired
    if (rapidFireActive && millis() > rapidFireEndTime) {
        rapidFireActive = false;
    }
};

var updateEnemies = function() {
    var currentTime = millis();
    var playerRadius = playerSize / 2;
    for (var i = enemies.length - 1; i >= 0; i--) {
        var e = enemies[i];
        var enemyRadius = e.size / 2;

        // --- New: A* Pathfinding AI Movement ---
        if (e.speed > 0) {
            // Recalculate path periodically (e.g., every second)
            if (currentTime > e.lastPathRecalcTime + 1000) {
                var tileHeight = WORLD_HEIGHT / pathfindingGrid.length;
                var tileWidth = WORLD_WIDTH / pathfindingGrid[0].length;

                var startCol = floor(e.x / tileWidth);
                var startRow = floor(e.y / tileHeight);
                var endCol = floor(playerX / tileWidth);
                var endRow = floor(playerY / tileHeight);

                // Ensure nodes are valid and within grid bounds
                startRow = constrain(startRow, 0, pathfindingGrid.length - 1);
                startCol = constrain(startCol, 0, pathfindingGrid[0].length - 1);
                endRow = constrain(endRow, 0, pathfindingGrid.length - 1);
                endCol = constrain(endCol, 0, pathfindingGrid[0].length - 1);
                
                var startNode = pathfindingGrid[startRow][startCol];
                var endNode = pathfindingGrid[endRow][endCol];

                if (startNode && endNode && startNode.walkable && endNode.walkable) {
                    e.path = findPath(pathfindingGrid, startNode, endNode);
                } else {
                    e.path = []; // Clear path if target is unwalkable
                }
                e.lastPathRecalcTime = currentTime;
            }

            var targetX = playerX;
            var targetY = playerY;

            // If a path exists, target the next waypoint
            if (e.path && e.path.length > 0) {
                var tileHeight = WORLD_HEIGHT / pathfindingGrid.length;
                var tileWidth = WORLD_WIDTH / pathfindingGrid[0].length;
                
                var nextNode = e.path[0];
                targetX = nextNode.x * tileWidth + tileWidth / 2;
                targetY = nextNode.y * tileHeight + tileHeight / 2;

                // If close to the waypoint, advance to the next one
                if (dist(e.x, e.y, targetX, targetY) < tileWidth / 2) {
                    e.path.shift();
                }
            }

            // Move towards the target (either the next waypoint or the player)
            var d = dist(e.x, e.y, targetX, targetY);
            if (d > 1) {
                var dirX = (targetX - e.x) / d * e.speed;
                var dirY = (targetY - e.y) / d * e.speed;
                var newEnemyX = e.x + dirX;
                var newEnemyY = e.y + dirY;
                
                // Final check to prevent clipping into box corners between nodes
                var canMove = true;
                for (var j = 0; j < boxes.length; j++) {
                    if (checkRectCollision(newEnemyX, newEnemyY, enemyRadius, boxes[j])) {
                        canMove = false;
                        e.lastPathRecalcTime = 0; // Force a quick path recalculation if stuck
                        break;
                    }
                }
                if (canMove) {
                    e.x = newEnemyX;
                    e.y = newEnemyY;
                }
            }
        }
        
        // World boundary clamping
        e.x = constrain(e.x, enemyRadius, WORLD_WIDTH - enemyRadius);
        e.y = constrain(e.y, enemyRadius, WORLD_HEIGHT - enemyRadius);

        // Player collision
        if (dist(e.x, e.y, playerX, playerY) < (playerRadius + enemyRadius) && !isDashing) {
            playerHealth -= 10; // More damage on collision
            lastDamageTime = millis();
            damageTakenThisLevel = true;
            addRandomHitMessage();
            if (playerHealth <= PLAYER_MAX_HEALTH * 0.25 && !lowHealthWarningShown) {
                addNarratorMessage("Health critical!", 3000, true);
                lowHealthWarningShown = true;
            }
            enemies.splice(i, 1); // Enemy is destroyed on collision
            if (playerHealth <= 0) { gameState = "GAME_OVER"; }
            continue;
        }

        // Shooting Logic
        var dToPlayer = dist(e.x, e.y, playerX, playerY);
        if (dToPlayer < e.detectionRange && currentTime > e.lastShotTime + e.shootDelay) {
            enemyBullets.push(createBullet(e.x, e.y, playerX, playerY, e.bulletSpeed));
            e.lastShotTime = currentTime;
        }
    }
};

var updateBullets = function(bulletArr, isPlayerBullet) {
    for (var i = bulletArr.length - 1; i >= 0; i--) {
        var b = bulletArr[i];
        b.x += b.dirX;
        b.y += b.dirY;

        var bulletRadius = isPlayerBullet ? 2 : 3;

        // Remove if out of world bounds
        if (b.x < 0 || b.x > WORLD_WIDTH || b.y < 0 || b.y > WORLD_HEIGHT) {
            bulletArr.splice(i, 1);
            continue;
        }

        // Collision with boxes
        var hitBox = false;
        for (var k = 0; k < boxes.length; k++) {
            if (checkRectCollision(b.x, b.y, bulletRadius, boxes[k])) {
                hitBox = true;
                break;
            }
        }
        if (hitBox) {
            bulletArr.splice(i, 1);
            continue;
        }

        // Handle collision based on bullet type
        if (isPlayerBullet) {
            // Player bullet hitting an enemy
            var hitEnemy = false;
            for (var j = enemies.length - 1; j >= 0; j--) {
                var e = enemies[j];
                if (dist(b.x, b.y, e.x, e.y) < (e.size / 2 + bulletRadius)) {
                    e.health -= b.damage;
                    if (e.health <= 0) {
                        if (e.type === 'MONSTER' || e.type === 'TANK') {
                            addNarratorMessage("Big one down!", 2000);
                        }
                        if (random() < POWERUP_DROP_CHANCE) {
                            powerups.push(createPowerup(e.x, e.y));
                        }
                        enemies.splice(j, 1);
                        score++;
                    }
                    hitEnemy = true;
                    break;
                }
            }
            if (hitEnemy) {
                bulletArr.splice(i, 1);
            }
        } else {
            // Enemy bullet hitting the player
            if (!isDashing && dist(b.x, b.y, playerX, playerY) < (playerSize / 2 + bulletRadius)) {
                playerHealth -= 5; // Enemy bullets do more damage
                lastDamageTime = millis(); // Trigger damage flash
                damageTakenThisLevel = true;
                addRandomHitMessage();
                if (playerHealth <= PLAYER_MAX_HEALTH * 0.25 && !lowHealthWarningShown) {
                    addNarratorMessage("Health critical!", 3000, true);
                    lowHealthWarningShown = true;
                }
                if (playerHealth <= 0) {
                    gameState = "GAME_OVER";
                }
                bulletArr.splice(i, 1);
            }
        }
    }
};

var updatePowerups = function() {
    for (var i = powerups.length - 1; i >= 0; i--) {
        var p = powerups[i];
        
        // Despawn old powerups
        if (millis() - p.creationTime > 10000) { // Despawn after 10 seconds
            powerups.splice(i, 1);
            continue;
        }
        
        // Player collision
        if (dist(playerX, playerY, p.x, p.y) < playerSize/2 + POWERUP_SIZE/2) {
            // Apply effect
            if (p.type === "HEALTH" && playerHealth < PLAYER_MAX_HEALTH) {
                playerHealth = min(PLAYER_MAX_HEALTH, playerHealth + 25);
                if (playerHealth > PLAYER_MAX_HEALTH * 0.25) {
                    lowHealthWarningShown = false; // Reset warning if healed
                }
                addNarratorMessage("Health restored!", 2000);
            } else if (p.type === "RAPID_FIRE") {
                rapidFireActive = true;
                rapidFireEndTime = millis() + POWERUP_DURATION;
                addNarratorMessage("Rapid Fire!", 2000);
            }
            powerups.splice(i, 1);
        }
    }
};


// --- Drawing Functions ---

var drawWorldBoundary = function() {
    stroke(50, 50, 50);
    strokeWeight(10);
    noFill();
    rect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    noStroke();
};

var drawBoxes = function() {
    fill(100, 100, 100);
    noStroke();
    for (var i = 0; i < boxes.length; i++) {
        var box = boxes[i];
        rect(box.x, box.y, box.w, box.h, 5);
    }
};

var drawPlayer = function() {
    var angle = atan2(mouseY - height / 2, mouseX - width / 2);
    
    // Damage flash effect
    if (millis() - lastDamageTime < damageFlashDuration) {
        var flashAlpha = map(millis(), lastDamageTime, lastDamageTime + damageFlashDuration, 255, 0);
        fill(255, 0, 0, flashAlpha);
        ellipse(width/2, height/2, playerSize + 10, playerSize + 10);
    }
    
    drawCustomPlayer(width / 2, height / 2, angle);
    
    // Muzzle flash effect
    if (millis() < muzzleFlashTime) {
        pushMatrix();
        translate(width / 2, height / 2);
        rotate(angle);
        fill(255, 255, 0);
        ellipse(playerSize / 2 + 5, 0, 15, 15);
        popMatrix();
    }
    
    if (DEBUG_MODE) {
        noFill(); stroke(0, 255, 0); strokeWeight(2);
        ellipse(width / 2, height / 2, playerSize, playerSize);
        noStroke();
    }
};

var drawEnemies = function() {
    for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        var angle = atan2(playerY - e.y, playerX - e.x);
        drawCustomEnemy(e.x, e.y, angle, e);
        if (DEBUG_MODE) {
            noFill(); stroke(255, 0, 0); strokeWeight(2);
            ellipse(e.x, e.y, e.size, e.size);
        }
    }
    noStroke();
};

var drawBullets = function(bulletArr, isPlayerBullet) {
    var c = isPlayerBullet ? color(255, 255, 0) : color(255, 100, 0);
    var radius = isPlayerBullet ? 2 : 3;
    fill(c);
    noStroke();
    for (var i = 0; i < bulletArr.length; i++) {
        var b = bulletArr[i];
        ellipse(b.x, b.y, radius * 2, radius * 2);
    }
};

var drawPowerups = function() {
    rectMode(CENTER);
    for(var i=0; i < powerups.length; i++) {
        var p = powerups[i];
        pushMatrix();
        translate(p.x, p.y);
        
        var pulse = sin(millis()/100) * 2;
        var size = POWERUP_SIZE + pulse;
        
        if (p.type === "HEALTH") {
            fill(0, 255, 0, 200);
            stroke(255, 255, 255);
            strokeWeight(2);
            rect(0, 0, size * 1.5, size * 1.5, 3);
            
            fill(255, 255, 255);
            noStroke();
            
            var crossThickness = size * 0.3;
            var crossLength = size * 1.1;
            
            rect(0, 0, crossThickness, crossLength);
            rect(0, 0, crossLength, crossThickness);
            
        } else if (p.type === "RAPID_FIRE") {
            fill(0, 150, 255, 200);
            stroke(255, 255, 255);
            strokeWeight(2);
            
            var triHeight = size * 1.5;
            var triBase = size * 1.5;
            triangle(0, -triHeight/2, -triBase/2, triHeight/2, triBase/2, triHeight/2);
            
            fill(255, 255, 0);
            noStroke();
            textSize(size * 0.8);
            textAlign(CENTER, CENTER);
            text(">>", 0, 0);
        }
        popMatrix();
    }
    noStroke();
    rectMode(CORNER);
    textAlign(LEFT, BASELINE);
};

// --- UI and Screen Drawing ---

var drawUI = function() {
    fill(255, 255, 255);
    textSize(18);
    textAlign(LEFT, TOP);
    text("Score: " + score, 10, 10);
    text("Level: " + (currentLevel + 1) + "/" + levels.length, 10, 35);
    
    // Player Health Bar
    var barWidth = 150;
    var barHeight = 20;
    var healthRatio = playerHealth / PLAYER_MAX_HEALTH;
    fill(50, 50, 50);
    rect(width - barWidth - 10, 10, barWidth, barHeight, 3);
    fill(0, 200, 50);
    rect(width - barWidth - 10, 10, barWidth * max(0, healthRatio), barHeight, 3);
    fill(255, 255, 255);
    textSize(12);
    textAlign(CENTER, CENTER);
    text(max(0, playerHealth) + " / " + PLAYER_MAX_HEALTH, width - barWidth/2 - 10, 20);
    
    // Dash Cooldown Indicator
    var dashReadyRatio = min(1, (millis() - lastDashTime) / DASH_COOLDOWN);
    fill(dashReadyRatio < 1 ? color(150) : color(255));
    textAlign(LEFT, TOP);
    textSize(14);
    text("Dash [SPACE]: " + (dashReadyRatio < 1 ? "Recharging" : "READY"), width - barWidth - 10, 40);

    textAlign(LEFT, BASELINE);
};

var drawMessage = function(title, subtitle) {
    fill(0, 0, 0, 150);
    rect(0, 0, width, height);
    fill(255, 255, 255);
    textSize(50);
    textAlign(CENTER, CENTER);
    text(title, width/2, height/2 - 20);
    textSize(20);
    text(subtitle, width/2, height/2 + 30);
    textAlign(LEFT, BASELINE);
};

var drawHomeScreen = function() {
    background(20, 30, 50);
    textSize(20);
    fill(0, 0, 4);
    noStroke();
    pushMatrix();
pushMatrix();
    translate(81,156);
{pushMatrix();
translate(200, 200);
strokeWeight(4);
stroke(0, 164, 209);
for (var i = 0; i <= 40; i+=10){
line(-20 + cos(i*455), 20 - i, -40 - hair^hair1, 20- i);
}
// Shotgun
stroke(74, 74, 74);
fill(143, 143, 143);
rect(0, -10, 100, 20, 40);
fill(162, 0, 255);
rect(80, -5, 20, 10, 40);
// Hands
fill(65, 212, 252);
stroke(0, 164, 209);
rect(40, 10, 20, 20, 20);
rect(20, -30, 20, 20, 20);
// Base
ellipse(0, 0, 60, 60);
// Sunglasses 🕶
noStroke();
fill(0, 0, 0);
rect(0, -20, 10, 40, 20);
rect(0, -20, 15, 20, 200);
rect(0, 0, 15, 20, 200);
popMatrix();}

{pushMatrix();
translate(74, 279);
rotate(-28);
// Pistol
strokeWeight(4);
stroke(74, 74, 74);
fill(125, 125, 125);
rect(0, -5, 70, 10, 40);
// Hands
fill(0, 0, 0);
stroke(51, 51, 51);
rect(40, 0, 20, 20, 20);
rect(20, -20, 20, 20, 20);
// Base
ellipse(0, 0, 60, 60);
// Sunglasses 🕶
noStroke();
fill(255, 0, 0);
rect(0, -20, 10, 40, 20);

popMatrix();}
  popMatrix();
  popMatrix();
    fill(255, 255, 255);
    textSize(30);
    text("CLICK TO START", width/2-100, height/2 + 250);
    
    stroke(255, 255, 255);
    strokeWeight(textStroke);
    textStroke -= 10;
    line(26,44,30,103);
line(6,40,44,42);
line(44,42,48,102);
line(48,102,46,75);
line(46,75,67,75);
line(67,75,69,102);
line(66,76,89,76);
line(91,76,92,89);
line(92,89,67,88);
line(70,104,93,104);
line(21,139,23,228);
line(23,228,67,226);
line(23,139,62,144);
line(25,189,64,189);
line(89,145,93,232);
line(93,232,122,232);
line(146,146,148,232);
line(148,232,178,212);
line(178,212,175,165);
line(175,165,147,148);
line(205,164,209,238);
line(209,238,234,239);
line(204,161,204,150);
line(204,150,227,150);
line(207,196,226,196);
line(251,232,243,149);
line(243,149,271,171);
line(271,171,249,192);
line(249,192,279,232);
line(322,154,352,233);
line(352,233,381,159);
line(381,159,406,229);
line(406,229,427,159);
line(445,165,421,228);
line(447,164,464,219);
line(433,204,455,196);
line(480,221,482,163);
line(482,163,501,185);
line(501,185,483,197);
line(483,197,497,222);
line(524,167,545,147);
line(545,145,559,159);
line(559,159,534,203);
line(534,203,559,202);
};

// --- Input Handling ---

var keyPressed = function() {
    if (keyCode === 87) { moveUp = true; }       // W
    else if (keyCode === 83) { moveDown = true; } // S
    else if (keyCode === 65) { moveLeft = true; } // A
    else if (keyCode === 68) { moveRight = true; }// D
    else if (keyCode === 32) { // SPACE for Dash
        if (millis() - lastDashTime > DASH_COOLDOWN) {
            isDashing = true;
            dashStartTime = millis();
            lastDashTime = millis();
        }
    }
};

var keyReleased = function() {
    if (keyCode === 87) { moveUp = false; }
    else if (keyCode === 83) { moveDown = false; }
    else if (keyCode === 65) { moveLeft = false; }
    else if (keyCode === 68) { moveRight = false; }
};

var mousePressed = function() {
    if (gameState === "HOME") {
        loadLevel(0);
        score = 0;
    } else if (gameState === "GAME_OVER" || gameState === "WIN") {
        gameState = "HOME";
    }
};

var handleShooting = function() {
    if (mouseIsPressed && gameState === "PLAYING") {
        var delay = rapidFireActive ? PLAYER_SHOOT_DELAY / 2 : PLAYER_SHOOT_DELAY;
        if (millis() > lastShotTime + delay) {
            var targetX = playerX + (mouseX - width / 2);
            var targetY = playerY + (mouseY - height / 2);
            bullets.push(createBullet(playerX, playerY, targetX, targetY, PLAYER_BULLET_SPEED));
            lastShotTime = millis();
            muzzleFlashTime = millis() + 50;
        }
    }
};

// --- Main Draw Loop ---
var draw = function() {
    background(10, 10, 10);

    if (gameState === "HOME") {
        drawHomeScreen();
    } else if (gameState === "PLAYING") {
        // 1. Update Game State
        updatePlayer();
        updateEnemies();
        updateBullets(bullets, true);
        updateBullets(enemyBullets, false);
        updatePowerups();
        updateNarratorMessages();
        handleShooting();

        // 2. Camera Translation
        var cameraOffsetX = width / 2 - playerX;
        var cameraOffsetY = height / 2 - playerY;
        pushMatrix();
        translate(cameraOffsetX, cameraOffsetY);

        // 3. Draw World Elements
        drawWorldBoundary();
        drawBoxes();
        drawEnemies();
        drawPowerups();
        drawBullets(bullets, true);
        drawBullets(enemyBullets, false);

        popMatrix(); // End camera view

        // 4. Draw Player and UI (fixed on screen)
        drawPlayer();
        drawUI();
        drawNarratorMessages();
      
    } else if (gameState === "GAME_OVER") {
        drawMessage("GAME OVER", "Final Score: " + score + "\nClick to return to the main menu");
        drawUI();
    } else if (gameState === "WIN") {
        drawMessage("YOU WON!", "Final Score: " + score + "\nClick to return to the main menu");
        drawUI();
    }
};

