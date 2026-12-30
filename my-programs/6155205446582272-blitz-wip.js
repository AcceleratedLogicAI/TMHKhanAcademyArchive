// --- (MOVED TO TOP) Custom Car Draw Functions ---
var drawStarterCar = function(stats) {
    fill(stats.color); 
    rect(0, 0, stats.w, stats.h);
    fill(50, 50, 100); 
    rect(3, 0, 12, 13);
    noStroke();
    fill(255, 255, 200); 
    rect(stats.w/2 - 2, -stats.h/2 + 4, 4, 4); 
    rect(stats.w/2 - 2, stats.h/2 - 4, 4, 4);
    fill(180, 0, 0); 
    rect(-stats.w/2 + 1, -stats.h/2 + 5, 2, 3);
    rect(-stats.w/2 + 1, stats.h/2 - 5, 2, 3); 
};

var drawTruckCar = function(stats) {
    fill(stats.color); 
    rect(0, 0, stats.w, stats.h);
    fill(50, 50, 100); 
    rect(stats.w/2 - 12, 0, 10, stats.h - 2);
    noStroke();
    fill(255, 255, 200); 
    rect(stats.w/2 - 2, -stats.h/2 + 4, 4, 4); 
    rect(stats.w/2 - 2, stats.h/2 - 4, 4, 4);
    fill(80, 80, 80);
    rect(-stats.w/2 + 2, 0, 18, stats.h - 4);
};

var drawSportCar = function(stats) {
    fill(stats.color); 
    rect(0, 0, stats.w, stats.h);
    fill(30, 30, 30); 
    rect(-stats.w/2 + 2, 0, 4, stats.h + 4);
    noStroke();
    fill(255, 255, 200); 
    rect(stats.w/2 - 2, -stats.h/2 + 3, 6, 3); 
    rect(stats.w/2 - 2, stats.h/2 - 3, 6, 3);
};

var drawHatchbackCar = function(stats) {
    fill(stats.color); 
    rect(0, 0, stats.w, stats.h);
    fill(40, 40, 40); 
    rect(2, 0, 10, stats.h - 2);
    noStroke();
    fill(255, 255, 200); 
    rect(stats.w/2 - 2, -stats.h/2 + 4, 4, 4); 
    rect(stats.w/2 - 2, stats.h/2 - 4, 4, 4);
};

var drawRallyCar = function(stats) {
    fill(stats.color); 
    rect(0, 0, stats.w, stats.h);
    fill(30, 30, 30); 
    rect(-stats.w/2 + 2, 0, 4, stats.h + 4);
    fill(255, 0, 0);
    rect(stats.w/2 - 10, 0, 4, stats.h);
    noStroke();
    fill(255, 255, 0); // Big yellow lights
    rect(stats.w/2 - 4, -stats.h/2 + 3, 6, 4); 
    rect(stats.w/2 - 4, stats.h/2 - 3, 6, 4);
};

// --- (MOVED TO TOP) Enemy Draw Functions ---
var drawChaserCar = function(stats) {
    fill(stats.color); 
    rect(0, 0, stats.w, stats.h);
    fill(10, 10, 60); 
    rect(3, 0, 12, 13);
    noStroke();
    fill(255, 255, 200); 
    rect(stats.w/2 - 2, -stats.h/2 + 4, 4, 4); 
    rect(stats.w/2 - 2, stats.h/2 - 4, 4, 4);
};

var drawRammerCar = function(stats) {
    fill(stats.color); 
    rect(0, 0, stats.w, stats.h);
    fill(10, 10, 60); 
    rect(-2, 0, 10, 14); // Centered cab
    noStroke();
    fill(255, 100, 100); // Red "eyes"
    rect(stats.w/2 - 2, -stats.h/2 + 4, 4, 4); 
    rect(stats.w/2 - 2, stats.h/2 - 4, 4, 4);
};

// --- Car Definitions ---
var carDefinitions = {
    'starter': { 
        name: "Starter", 
        accel: 0.12, turn: 2.2, grip: 0.85, health: 100,
        w: 30, h: 15, color: color(255, 0, 0), cost: 0,
        drawFunc: drawStarterCar,
        description: "H: 100 | A: 0.12 | T: 2.2 | G: 0.85",
        topSpeed: 8, gunMount: { x: 15, y: 0 },
        maxUpgrades: { accel: 5, turn: 3, armor: 3 },
        upgradeCosts: { accel: 50, turn: 50, armor: 100 }
    },
    'truck': {
        name: "Truck",
        accel: 0.08, turn: 1.8, grip: 0.9, health: 150,
        w: 36, h: 18, color: color(0, 0, 150), cost: 150,
        drawFunc: drawTruckCar,
        description: "H: 150 | A: 0.08 | T: 1.8 | G: 0.90",
        topSpeed: 7, gunMount: { x: 18, y: 0 },
        maxUpgrades: { accel: 3, turn: 2, armor: 5 },
        upgradeCosts: { accel: 75, turn: 50, armor: 150 }
    },
    'sport': {
        name: "Sport",
        accel: 0.18, turn: 2.8, grip: 0.8, health: 80,
        w: 28, h: 14, color: color(255, 255, 0), cost: 250,
        drawFunc: drawSportCar,
        description: "H: 80 | A: 0.18 | T: 2.8 | G: 0.80",
        topSpeed: 10, gunMount: { x: 14, y: 0 },
        maxUpgrades: { accel: 5, turn: 5, armor: 2 },
        upgradeCosts: { accel: 100, turn: 100, armor: 100 }
    },
    'hatchback': { 
        name: "Hatchback",
        accel: 0.14, turn: 2.4, grip: 0.88, health: 90,
        w: 28, h: 16, color: color(0, 200, 0), cost: 300,
        drawFunc: drawHatchbackCar,
        description: "H: 90 | A: 0.14 | T: 2.4 | G: 0.88",
        topSpeed: 8.5, gunMount: { x: 14, y: 0 },
        maxUpgrades: { accel: 4, turn: 4, armor: 3 },
        upgradeCosts: { accel: 75, turn: 75, armor: 100 }
    },
    'rally': { 
        name: "Rally Car",
        accel: 0.16, turn: 2.5, grip: 0.80, health: 110,
        specialGrip: 0.95, // Better grip on dirt/gravel
        w: 30, h: 15, color: color(255, 255, 255), cost: 450,
        drawFunc: drawRallyCar,
        description: "H: 110 | A: 0.16 | G: 0.80 (Dirt/Gravel: 0.95)",
        topSpeed: 9, gunMount: { x: 15, y: 0 },
        maxUpgrades: { accel: 5, turn: 4, armor: 4 },
        upgradeCosts: { accel: 100, turn: 100, armor: 120 }
    }
};

// --- Enemy Definitions ---
var enemyDefinitions = {
    'chaser': {
        name: "Chaser",
        color: color(0, 100, 255),
        health: 100,
        speedMult: 0.8,
        w: 30, h: 15, gunMount: { x: 15, y: 0 }, fireRate: 120 // Fires every 2 sec
    },
    'rammer': {
        name: "Rammer",
        color: color(150, 0, 200), // Purple
        health: 120,
        speedMult: 0.6,
        w: 34, h: 16, gunMount: null, fireRate: 0
    },
    'shooter': { // NEW ENEMY
        name: "Shooter",
        color: color(200, 100, 0), // Orange
        health: 70,
        speedMult: 0.5,
        w: 30, h: 15, gunMount: { x: 15, y: 0 }, fireRate: 60 // Fires every 1 sec
    }
};

// --- Game State & Player Stats ---
var playerMoney = 0;
var playerHealth = 100; 
var maxHealth = 100;
var playerCarID = 'starter'; 
var carsOwned = ['starter']; 
var gameMode = "home"; 
var currentLevelIndex = 0;
var maxLevelUnlocked = 1; 

// NEW: Per-car upgrade storage
var playerUpgrades = {};

// --- Player Car Physics ---
var playerX = 350;
var playerY = 350;
var prevPlayerX = playerX;
var prevPlayerY = playerY;
var playerVelX = 0;
var playerVelY = 0;
var playerAngle = 0;
var displaySpeed = 0;
var playerGunCooldown = 0;
var gameOverTimer = 0;

// --- Base Physics Values ---
var baseAcceleration = 0.10; 
var baseTurnSpeed = 2.2; 
var baseGrip = 0.85; 
var forwardFriction = 0.99; 
var brakeFriction = 0.95; // Less friction for better drifts
var bounceFactor = -0.5; 
var optimalTurnSpeed = 4.0; 

// --- Surface Physics ---
var surfacePhysics = {
    'pavement': { grip: 0.95, friction: 0.99 },
    'gravel':   { grip: 0.75, friction: 0.95 },
    'dirt':     { grip: 0.65, friction: 0.90 },
    'offroad':  { grip: 0.40, friction: 0.80 }
};

var isAccelerating = false;
var isReversing = false;
var isTurningLeft = false;
var isTurningRight = false;
var isHandbrakeOn = false; 
var isBoosting = false; 
var isFiring = false; // NEW
var driftCounter = 0; 
var driftMessage = { text: "", timer: 0 }; 

// --- World & Level Data ---
var totalCollectibles = 0; 
var collectibles = []; 
var enemies = [];
var worldWidth;
var worldHeight;
var collisions = {
    rects: [],
    circles: [],
    polys: [],
    spikes: [] 
};
var roadPolygons = []; // Stores the road mesh
var roadPaths = []; // Stores the center-line paths
var movingObstacles = []; 
var healthPacks = []; // NEW
var finishZone = {}; 

// --- Effects & UI ---
var playerBullets = [];
var enemyBullets = [];
var explosions = [];
var skidMarks = [];
var skidThreshold = 2.0; 
var MINIMAP_SIZE = 150;
var MINIMAP_SCALE;
var playerBoost = 100; 
var maxBoost = 100;
var buttons = []; 

// --- Road Trip Level Definitions ---
var levels = [
    { 
        name: "Test Track",
        playerStart: { x: 150, y: 400, angle: 0 },
        worldBounds: { w: 3000, h: 800 },
        finishZone: { x: 2900, y: 0, w: 100, h: 800 }, 
        collisions: {
            rects: [
                { x: 0, y: 0, w: 3000, h: 50 }, 
                { x: 0, y: 750, w: 3000, h: 50 }, 
                { x: 800, y: 50, w: 50, h: 200 }, 
            ],
            circles: [ { x: 1800, y: 200, r: 75 } ],
            polys: [
                { points: [ {x: 2200, y: 500}, {x: 2400, y: 500}, {x: 2300, y: 700} ]}
            ]
        },
        movingObstacles: [ 
            { x: 1200, y: 400, w: 50, h: 50, x1: 1200, y1: 325, x2: 1200, y2: 475, speed: 2.0, color: color(200, 200, 0) }
        ],
        collectibles: [ 
            { x: 500, y: 400 }, { x: 1300, y: 300 }, { x: 1900, y: 600 },
            { x: 2500, y: 400 }
        ],
        healthPacks: [ { x: 1800, y: 200 } ],
        enemySpawns: [ 
            { x: 600, y: 400, startAngle: 0, type: 'chaser' }, 
            { x: 1500, y: 400, startAngle: 180, type: 'rammer' }
        ],
        roadPaths: [ 
            { type: 'pavement', width: 150, path: [ 
                { x: 0, y: 400 }, { x: 1000, y: 400 }, { x: 1800, y: 300 }, { x: 3000, y: 300 }
            ]},
            { type: 'gravel', width: 100, path: [ 
                { x: 1000, y: 400 }, { x: 1800, y: 500 }, { x: 2500, y: 500 }, { x: 3000, y: 300 }
            ]}
        ]
    },
    { 
        name: "Long Haul",
        playerStart: { x: 400, y: 150, angle: 90 },
        worldBounds: { w: 800, h: 5000 },
        finishZone: { x: 0, y: 4900, w: 800, h: 100 }, 
        collisions: {
            rects: [
                { x: 0, y: 0, w: 800, h: 50 }, 
                { x: 0, y: 0, w: 50, h: 5000 }, 
                { x: 750, y: 0, w: 50, h: 5000 }, 
            ],
            circles: [ { x: 400, y: 2000, r: 100 } ],
            polys: []
        },
        movingObstacles: [
            { x: 400, y: 1000, w: 100, h: 30, x1: 100, y1: 1000, x2: 700, y2: 1000, speed: 3.0, color: color(200, 200, 0) }
        ],
        collectibles: [
            { x: 400, y: 500 }, { x: 300, y: 1000 }, { x: 500, y: 1500 },
            { x: 400, y: 2500 }, { x: 200, y: 3500 }, { x: 600, y: 4000 }
        ],
        healthPacks: [ { x: 400, y: 2000 } ],
        enemySpawns: [
            { x: 400, y: 600, startAngle: 90, type: 'chaser' }, 
            { x: 300, y: 1800, startAngle: 90, type: 'rammer' },
            { x: 500, y: 2800, startAngle: 270, type: 'rammer' }, 
            { x: 400, y: 4000, startAngle: 270, type: 'chaser' }
        ],
        roadPaths: [
            { type: 'pavement', width: 200, path: [ { x: 400, y: 0 }, { x: 400, y: 5000 } ] }
        ]
    },
    { 
        name: "The Gauntlet",
        playerStart: { x: 200, y: 150, angle: 90 },
        worldBounds: { w: 1000, h: 5000 },
        finishZone: { x: 0, y: 4900, w: 1000, h: 100 }, 
        collisions: {
            rects: [
                { x: 0, y: 0, w: 1000, h: 50 }, 
                { x: 0, y: 0, w: 50, h: 5000 }, 
                { x: 950, y: 0, w: 50, h: 5000 }, 
                { x: 50, y: 1000, w: 450, h: 50 },
                { x: 500, y: 2000, w: 450, h: 50 },
                { x: 50, y: 3000, w: 450, h: 50 },
                { x: 500, y: 4000, w: 450, h: 50 },
            ],
            circles: [],
            polys: [],
            spikes: []
        },
        movingObstacles: [],
        collectibles: [
            { x: 200, y: 800 }, { x: 800, y: 1500 }, { x: 200, y: 2500 },
            { x: 800, y: 3500 }, { x: 200, y: 4500 }
        ],
        healthPacks: [ {x: 800, y: 1800}, {x: 200, y: 2800} ],
        enemySpawns: [
            { x: 500, y: 2050, startAngle: 270, type: 'rammer' },
            { x: 450, y: 3050, startAngle: 270, type: 'rammer' },
            { x: 200, y: 1000, startAngle: 90, type: 'shooter' }, // NEW
            { x: 800, y: 3000, startAngle: 90, type: 'shooter' }  // NEW
        ],
        roadPaths: [
            { type: 'dirt', width: 120, path: [ 
                {x: 200, y: 0}, {x: 200, y: 800}, {x: 800, y: 1200}, {x: 800, y: 1800},
                {x: 200, y: 2200}, {x: 200, y: 2800}, {x: 800, y: 3200}, {x: 800, y: 3800},
                {x: 500, y: 4200}, {x: 500, y: 5000}
            ]}
        ]
    }
];

// --- Collision Helper Functions ---

var isPointInRect = function(px, py, rx, ry, rw, rh) {
    return (px > rx && px < rx + rw && py > ry && py < ry + rh);
};

var isPointInCircle = function(px, py, c) {
    return dist(px, py, c.x, c.y) < c.r;
};

var isPointInPoly = function(px, py, poly) {
    var x = px, y = py;
    var points = poly.points;
    var isInside = false;
    for (var i = 0, j = points.length - 1; i < points.length; j = i++) {
        var xi = points[i].x, yi = points[i].y;
        var xj = points[j].x, yj = points[j].y;
        
        var intersect = ((yi > y) !== (yj > y)) &&
            (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
        if (intersect) { isInside = !isInside; }
    }
    return isInside;
};

var getClosestPointOnSegment = function(px, py, x1, y1, x2, y2) {
    var apx = px - x1;
    var apy = py - y1;
    var abx = x2 - x1;
    var aby = y2 - y1;

    var ab2 = abx * abx + aby * aby;
    if (ab2 === 0) { return { x: x1, y: y1 }; } 
    
    var ap_ab = apx * abx + apy * aby;
    var t = ap_ab / ab2;

    if (t < 0.0) { t = 0.0; }
    else if (t > 1.0) { t = 1.0; }

    return { x: x1 + abx * t, y: y1 + aby * t };
};

// --- Physics Road Checks ---
var getRoadSurface = function(px, py) {
    var bestSurface = 'offroad';
    
    // Check road polygons
    for (var i = 0; i < roadPolygons.length; i++) {
        var road = roadPolygons[i];
        if (isPointInPoly(px, py, road)) {
            if (road.type === 'pavement') {
                return 'pavement'; 
            } else if (road.type === 'gravel') {
                bestSurface = 'gravel';
            } else if (road.type === 'dirt' && bestSurface !== 'gravel') {
                bestSurface = 'dirt';
            }
        }
    }
    return bestSurface;
};

var getCarSurface = function(x, y, angle, w, h) {
    var cosA = cos(angle);
    var sinA = sin(angle);
    var halfW = w / 2;
    var halfH = h / 2;
    
    var points = [];
    for (var i = -1; i <= 1; i++) { 
        for (var j = -2; j <= 2; j++) { 
            points.push({ x: halfW * i, y: (halfH / 2) * j });
        }
    }

    var worstSurface = 'pavement'; 

    for (var i = 0; i < points.length; i++) {
        var c = points[i];
        var worldX = x + (c.x * cosA - c.y * sinA);
        var worldY = y + (c.x * sinA + c.y * cosA);
        
        var surface = getRoadSurface(worldX, worldY);
        
        if (surface === 'offroad') {
            return 'offroad'; 
        } else if (surface === 'dirt') {
            worstSurface = 'dirt';
        } else if (surface === 'gravel' && worstSurface !== 'dirt') {
            worstSurface = 'gravel';
        }
    }
    return worstSurface;
};


var isPointInWall = function(px, py) {
    // Check static rects
    for (var i = 0; i < collisions.rects.length; i++) {
        var c = collisions.rects[i];
        if (isPointInRect(px, py, c.x, c.y, c.w, c.h)) {
            return true;
        }
    }
    // Check static circles
    for (var i = 0; i < collisions.circles.length; i++) {
        if (isPointInCircle(px, py, collisions.circles[i])) {
            return true;
        }
    }
    // Check static polys
    for (var i = 0; i < collisions.polys.length; i++) {
        if (isPointInPoly(px, py, collisions.polys[i])) {
            return true;
        }
    }
    // Check moving obstacles
    for (var i = 0; i < movingObstacles.length; i++) {
        var o = movingObstacles[i];
        if (isPointInRect(px, py, o.x - o.w/2, o.y - o.h/2, o.w, o.h)) {
            return true;
        }
    }
    return false;
};

var checkWallCollisionAt = function(x, y, angle, w, h) {
    var cosA = cos(angle);
    var sinA = sin(angle);
    var halfW = w / 2;
    var halfH = h / 2;
    var points = [
        { x: halfW, y: halfH }, { x: halfW, y: -halfH },
        { x: -halfW, y: -halfH }, { x: -halfW, y: halfH }
    ];

    for (var i = 0; i < points.length; i++) {
        var c = points[i];
        var worldX = x + (c.x * cosA - c.y * sinA);
        var worldY = y + (c.x * sinA + c.y * cosA);
        if (isPointInWall(worldX, worldY)) {
            return true;
        }
    }
    return false;
};

var hasLineOfSight = function(e) {
    var dx = playerX - e.x;
    var dy = playerY - e.y;
    var d = dist(e.x, e.y, playerX, playerY);
    var unitX = dx / d;
    var unitY = dy / d;
    
    var checkDist = 10;
    for (var i = checkDist; i < d; i += checkDist) {
        var checkX = e.x + unitX * i;
        var checkY = e.y + unitY * i;
        if (isPointInWall(checkX, checkY)) { 
            return false;
        }
    }
    return true;
};

// --- (MOVED TO TOP) Bullet & Effect Updaters ---
var updateBullets = function() {
    // Player Bullets
    for (var i = playerBullets.length - 1; i >= 0; i--) {
        var b = playerBullets[i];
        b.x += b.velX;
        b.y += b.velY;
        b.life--;
        if (b.life <= 0 || isPointInWall(b.x, b.y)) {
            playerBullets.splice(i, 1);
        }
    }
    // Enemy Bullets
    for (var i = enemyBullets.length - 1; i >= 0; i--) {
        var b = enemyBullets[i];
        b.x += b.velX;
        b.y += b.velY;
        b.life--;
        if (b.life <= 0 || isPointInWall(b.x, b.y)) {
            enemyBullets.splice(i, 1);
        }
    }
};

var addExplosion = function(x, y, size) {
    explosions.push({
        x: x, y: y, size: size,
        particles: []
    });
    // Create particles
    var e = explosions[explosions.length - 1];
    for (var i = 0; i < 20; i++) {
        var angle = random(0, 360);
        var speed = random(2, 6);
        e.particles.push({
            x: 0, y: 0,
            velX: cos(angle) * speed,
            velY: sin(angle) * speed,
            life: 30
        });
    }
};

var updateExplosions = function() {
    for (var i = explosions.length - 1; i >= 0; i--) {
        var e = explosions[i];
        var allDead = true;
        for (var j = e.particles.length - 1; j >= 0; j--) {
            var p = e.particles[j];
            p.x += p.velX;
            p.y += p.velY;
            p.velX *= 0.95; // Friction
            p.velY *= 0.95;
            p.life--;
            if (p.life > 0) {
                allDead = false;
            }
        }
        if (allDead) {
            explosions.splice(i, 1);
        }
    }
};


// --- Game Logic Functions ---

var loseHealth = function(amount) {
    if (gameMode !== "play") { return; } 
    
    playerHealth -= amount;
    if (playerHealth <= 0) {
        playerHealth = 0;
        gameOverTimer = 120; // Start 2-second timer
        gameMode = "paused"; // Pause game to watch explosion
        
        // Add explosion
        var carStats = carDefinitions[playerCarID];
        addExplosion(playerX, playerY, carStats.w * 2);
    }
};

// --- Initialize Per-Car Upgrades ---
var initUpgrades = function() {
    playerUpgrades = {};
    var carIDs = Object.keys(carDefinitions);
    for (var i = 0; i < carIDs.length; i++) {
        var id = carIDs[i];
        playerUpgrades[id] = { accel: 0, turn: 0, armor: 0 };
    }
};

// --- Road Mesh Generation ---
var generateRoadMesh = function() {
    roadPolygons = [];
    var segmentsPerCurve = 10; // More segments = smoother curve

    for (var p = 0; p < roadPaths.length; p++) {
        var road = roadPaths[p];
        var path = road.path;
        var width = road.width;
        
        var highResPath = [];
        
        // 1. Create the high-res center line using curvePoint
        for (var i = 0; i < path.length - 1; i++) {
            var p0 = (i === 0) ? path[i] : path[i-1];
            var p1 = path[i];
            var p2 = path[i+1];
            var p3 = (i === path.length - 2) ? path[i+1] : path[i+2];
            
            for (var t = 0; t < segmentsPerCurve; t++) {
                var u = t / segmentsPerCurve;
                var x = curvePoint(p0.x, p1.x, p2.x, p3.x, u);
                var y = curvePoint(p0.y, p1.y, p2.y, p3.y, u);
                highResPath.push({x: x, y: y});
            }
        }
        highResPath.push(path[path.length-1]); // Add the last point
        
        // 2. Create the polygons (quad strip) from the high-res path
        for (var i = 0; i < highResPath.length - 1; i++) {
            var pt1 = highResPath[i];
            var pt2 = highResPath[i+1];
            
            var dx = pt2.x - pt1.x;
            var dy = pt2.y - pt1.y;
            var d = dist(pt1.x, pt1.y, pt2.x, pt2.y);
            
            if (d < 1) { continue; } // Avoid division by zero
            
            var nx = -dy / d;
            var ny = dx / d;
            
            var hw = width / 2;
            
            var v1 = { x: pt1.x + nx * hw, y: pt1.y + ny * hw };
            var v2 = { x: pt1.x - nx * hw, y: pt1.y - ny * hw };
            var v3 = { x: pt2.x - nx * hw, y: pt2.y - ny * hw };
            var v4 = { x: pt2.x + nx * hw, y: pt2.y + ny * hw };
            
            roadPolygons.push({ type: road.type, points: [v1, v2, v3, v4] });
        }
    }
};

var loadLevel = function(levelIndex) {
    currentLevelIndex = levelIndex;
    var levelData = levels[levelIndex];
    
    worldWidth = levelData.worldBounds.w;
    worldHeight = levelData.worldBounds.h;
    
    collisions.rects = levelData.collisions.rects || [];
    collisions.circles = levelData.collisions.circles || [];
    collisions.polys = levelData.collisions.polys || [];
    collisions.spikes = []; // Spikes removed
    
    roadPaths = levelData.roadPaths;
    generateRoadMesh(); // NEW: Create road polygons
    finishZone = levelData.finishZone;
    
    movingObstacles = [];
    if (levelData.movingObstacles) {
        for (var i = 0; i < levelData.movingObstacles.length; i++) {
            var o = levelData.movingObstacles[i];
            movingObstacles.push({
                x: o.x, y: o.y, w: o.w, h: o.h,
                x1: o.x1, y1: o.y1, x2: o.x2, y2: o.y2,
                speed: o.speed, target: 1, color: o.color
            });
        }
    }
    
    healthPacks = [];
    if (levelData.healthPacks) {
        levelData.healthPacks.forEach(function(hp) {
            healthPacks.push({ x: hp.x, y: hp.y, size: 20, isCollected: false });
        });
    }
    
    MINIMAP_SCALE = MINIMAP_SIZE / max(worldWidth, worldHeight);
    
    playerX = levelData.playerStart.x;
    playerY = levelData.playerStart.y;
    playerAngle = levelData.playerStart.angle;
    
    var carStats = carDefinitions[playerCarID];
    var carUpgrades = playerUpgrades[playerCarID];
    maxHealth = carStats.health + (carUpgrades.armor * 20);
    playerHealth = maxHealth;
    playerBoost = maxBoost; 
    
    playerVelX = 0;
    playerVelY = 0;
    
    gameMode = "play"; 
    
    collectibles = [];
    totalCollectibles = levelData.collectibles.length;
    for (var i = 0; i < totalCollectibles; i++) {
        var c = levelData.collectibles[i];
        collectibles.push({ x: c.x, y: c.y, size: 15, isCollected: false, value: 10 });
    }
    
    enemies = [];
    var enemySpawns = levelData.enemySpawns;
    for (var i = 0; i < enemySpawns.length; i++) {
        var e = enemySpawns[i];
        var eStats = enemyDefinitions[e.type];
        
        enemies.push({
            x: e.x, y: e.y,
            velX: 0, velY: 0,
            angle: e.startAngle, targetAngle: e.startAngle,
            isAccelerating: false,
            type: e.type, 
            stats: eStats, 
            speedMult: eStats.speedMult,
            health: eStats.health,
            patrolPath: e.path || [{x: e.x, y: e.y}], 
            patrolIndex: 0,
            gunCooldown: eStats.fireRate || 0
        });
    }
    
    skidMarks = [];
    playerBullets = [];
    enemyBullets = [];
    explosions = [];
};

var updateMovingObstacles = function() {
    for (var i = 0; i < movingObstacles.length; i++) {
        var o = movingObstacles[i];
        
        var targetX = (o.target === 0) ? o.x1 : o.x2;
        var targetY = (o.target === 0) ? o.y1 : o.y2;
        
        var d = dist(o.x, o.y, targetX, targetY);
        
        if (d < o.speed) {
            o.target = 1 - o.target; 
        } else {
            var dx = targetX - o.x;
            var dy = targetY - o.y;
            o.x += (dx / d) * o.speed;
            o.y += (dy / d) * o.speed;
        }
    }
};

var handleInput = function() {
    displaySpeed = sqrt(playerVelX * playerVelX + playerVelY * playerVelY);
    
    var carStats = carDefinitions[playerCarID];
    var carUpgrades = playerUpgrades[playerCarID];
    var baseTurn = carStats.turn + (carUpgrades.turn * 0.1); 
    var currentTurnSpeed = 0; 
    
    if (displaySpeed > 0.1) {
        var turnFactor = 1.0;
        if (displaySpeed < optimalTurnSpeed) {
            turnFactor = displaySpeed / optimalTurnSpeed;
        } else {
            turnFactor = optimalTurnSpeed / displaySpeed;
        }
        currentTurnSpeed = baseTurn * (0.1 + turnFactor * 0.9); 
    }
    
    var prevAngle = playerAngle;
    var didTurn = false;
    
    if (displaySpeed > 0.1 || isAccelerating || isReversing) {
        if (isTurningLeft) { 
            playerAngle -= currentTurnSpeed; 
            didTurn = true;
        }
        if (isTurningRight) { 
            playerAngle += currentTurnSpeed; 
            didTurn = true;
        }
    }
    
    var carDims = carDefinitions[playerCarID];
    if (didTurn && checkWallCollisionAt(playerX, playerY, playerAngle, carDims.w, carDims.h)) {
        playerAngle = prevAngle;
    }
    
    // --- Shooting ---
    if (playerGunCooldown > 0) { playerGunCooldown--; }
    if (isFiring && playerGunCooldown <= 0) {
        var mount = carStats.gunMount;
        var cosA = cos(playerAngle);
        var sinA = sin(playerAngle);
        // Calculate gun position
        var gunX = playerX + (mount.x * cosA - mount.y * sinA);
        var gunY = playerY + (mount.x * sinA + mount.y * cosA);
        
        // Add bullet
        playerBullets.push({
            x: gunX, y: gunY,
            velX: cosA * 15, // Bullet speed
            velY: sinA * 15,
            life: 60 // Frames to live
        });
        playerGunCooldown = 10; // Fire rate
    }
};

// --- Enemy AI Functions ---

var updateEnemyBrain = function(e) {
    var targetX, targetY;
    var hasLoS = false;
    var distToPlayer = dist(e.x, e.y, playerX, playerY);
    if (e.gunCooldown > 0) { e.gunCooldown--; }

    // --- AI Brain: Decide what to do ---
    switch(e.type) {
        case 'chaser':
            e.isAccelerating = true;
            var predictFrames = distToPlayer / (6 * e.speedMult); 
            targetX = playerX + playerVelX * predictFrames;
            targetY = playerY + playerVelY * predictFrames;
            break;
            
        case 'rammer':
            if (distToPlayer < 300) { hasLoS = hasLineOfSight(e); }
            if (hasLoS) {
                e.isAccelerating = true;
                e.speedMult = 1.2; 
                targetX = playerX; 
                targetY = playerY;
            } else {
                e.isAccelerating = false;
                e.speedMult = e.stats.speedMult; 
                targetX = e.x;
                targetY = e.y;
            }
            break;
            
        case 'shooter': // NEW
            hasLoS = hasLineOfSight(e);
            if (hasLoS && distToPlayer < 350) {
                // Has line of sight, try to keep distance
                e.isAccelerating = (distToPlayer > 250); // Back up if too close
                
                var angleToPlayer = atan2(playerY - e.y, playerX - e.x);
                targetX = playerX - cos(angleToPlayer) * 200; // Aim for a spot 200px away
                targetY = playerY - sin(angleToPlayer) * 200;
                
                // Fire gun
                if (e.gunCooldown <= 0) {
                    var mount = e.stats.gunMount;
                    var cosA = cos(e.angle);
                    var sinA = sin(e.angle);
                    var gunX = e.x + (mount.x * cosA - mount.y * sinA);
                    var gunY = e.y + (mount.x * sinA + mount.y * cosA);
                    
                    enemyBullets.push({
                        x: gunX, y: gunY,
                        velX: cosA * 12, velY: sinA * 12,
                        life: 60
                    });
                    e.gunCooldown = e.stats.fireRate;
                }
                
            } else {
                // Lost player, chase them
                e.isAccelerating = true;
                targetX = playerX;
                targetY = playerY;
            }
            break;
    }
        
    // --- AI Navigation (Shared by all) ---
    var baseTargetAngle = atan2(targetY - e.y, targetX - e.x);
    var steeringForce = 0;
    var lookAheadDist = e.stats.w * 2.5;
    var sideWhiskerAngle = 30;
    
    var centerWhisker = { 
        x: e.x + cos(e.angle) * lookAheadDist, 
        y: e.y + sin(e.angle) * lookAheadDist 
    };
    var leftWhisker = { 
        x: e.x + cos(e.angle - sideWhiskerAngle) * lookAheadDist, 
        y: e.y + sin(e.angle - sideWhiskerAngle) * lookAheadDist 
    };
    var rightWhisker = { 
        x: e.x + cos(e.angle + sideWhiskerAngle) * lookAheadDist, 
        y: e.y + sin(e.angle + sideWhiskerAngle) * lookAheadDist 
    };
    
    if (isPointInWall(centerWhisker.x, centerWhisker.y)) {
        steeringForce -= 10; 
        e.isAccelerating = false; // Brake!
    } else {
        if (isPointInWall(rightWhisker.x, rightWhisker.y)) {
            steeringForce -= 5; 
        }
        if (isPointInWall(leftWhisker.x, leftWhisker.y)) {
            steeringForce += 5; 
        }
    }

    if (steeringForce !== 0) {
        e.targetAngle = e.angle + steeringForce; 
    } else {
        e.targetAngle = baseTargetAngle; 
    }

    // --- AI Turning (Shared by all) ---
    var angleDiff = e.targetAngle - e.angle;
    while (angleDiff < -180) { angleDiff += 360; }
    while (angleDiff > 180) { angleDiff -= 360; }
    
    var prevAngle = e.angle;
    
    if (angleDiff > baseTurnSpeed) { e.angle += baseTurnSpeed; }
    else if (angleDiff < -baseTurnSpeed) { e.angle -= baseTurnSpeed; }
    else { e.angle = e.targetAngle; }
    
    if (checkWallCollisionAt(e.x, e.y, e.angle, e.stats.w, e.stats.h)) {
        e.angle = prevAngle; 
    }
};

var updateEnemyPhysics = function(e) {
    var fwdX = cos(e.angle);
    var fwdY = sin(e.angle);
    var rightX = -fwdY;
    var rightY = fwdX;
    
    if (e.isAccelerating) {
        e.velX += fwdX * baseAcceleration * e.speedMult;
        e.velY += fwdY * baseAcceleration * e.speedMult;
    }

    var forwardSpeed = e.velX * fwdX + e.velY * fwdY;
    var lateralSpeed = e.velX * rightX + e.velY * rightY;
    
    var surface = getCarSurface(e.x, e.y, e.angle, e.stats.w, e.stats.h);
    var phys = surfacePhysics[surface];
    
    if (!e.isAccelerating) {
        forwardSpeed *= brakeFriction;
    } else {
        forwardSpeed *= phys.friction; 
    }
    lateralSpeed *= phys.grip * baseGrip; 
    
    e.velX = (fwdX * forwardSpeed) + (rightX * lateralSpeed);
    e.velY = (fwdY * forwardSpeed) + (rightY * lateralSpeed);
};

var moveEnemy = function(e) {
    var prevX = e.x;
    var prevY = e.y;
    
    e.x += e.velX;
    if (checkWallCollisionAt(e.x, e.y, e.angle, e.stats.w, e.stats.h)) {
        var speed = abs(e.velX) + abs(e.velY);
        var damage = round(speed * 2) + 1; 
        e.health -= damage;
        e.x = prevX;
        e.velX *= bounceFactor; 
        
        var jiggleDist = e.velX > 0 ? -1 : 1;
        for (var k = 0; k < 5; k++) {
            if (!checkWallCollisionAt(e.x, e.y, e.angle, e.stats.w, e.stats.h)) { break; }
            e.x += jiggleDist * 0.5;
        }
    }

    e.y += e.velY;
    if (checkWallCollisionAt(e.x, e.y, e.angle, e.stats.w, e.stats.h)) {
        var speed = abs(e.velX) + abs(e.velY);
        var damage = round(speed * 2) + 1; 
        e.health -= damage;
        e.y = prevY;
        e.velY *= bounceFactor; 
        
        var jiggleDist = e.velY > 0 ? -1 : 1;
        for (var k = 0; k < 5; k++) {
            if (!checkWallCollisionAt(e.x, e.y, e.angle, e.stats.w, e.stats.h)) { break; }
            e.y += jiggleDist * 0.5;
        }
    }
    
    // Check for bullet collision
    for (var i = playerBullets.length - 1; i >= 0; i--) {
        var b = playerBullets[i];
        if (dist(b.x, b.y, e.x, e.y) < e.stats.w / 2) {
            e.health -= 10; // Bullet damage
            playerBullets.splice(i, 1);
        }
    }
};

var checkEnemyPairCollisions = function() {
    for (var i = 0; i < enemies.length; i++) {
        for (var j = i + 1; j < enemies.length; j++) {
            var e1 = enemies[i];
            var e2 = enemies[j];
            
            var d = dist(e1.x, e1.y, e2.x, e2.y);
            
            var e1Radius = (e1.stats.w + e1.stats.h) / 4;
            var e2Radius = (e2.stats.w + e2.stats.h) / 4;
            
            if (d < e1Radius + e2Radius) { 
                var e1Speed = sqrt(e1.velX*e1.velX + e1.velY*e1.velY);
                var e2Speed = sqrt(e2.velX*e2.velX + e2.velY*e2.velY);
                var combinedSpeed = (e1Speed + e2Speed) * 0.5; 
                
                var damage = round(combinedSpeed) + 3;
                e1.health -= damage;
                e2.health -= damage;
                
                var nudgeX = (e1.x - e2.x) / d;
                var nudgeY = (e1.y - e2.y) / d;
                
                var overlap = (e1Radius + e2Radius - d) * 0.5;
                e1.x += nudgeX * overlap;
                e1.y += nudgeY * overlap;
                e2.x -= nudgeX * overlap;
                e2.y -= nudgeY * overlap;
                
                e1.velX = nudgeX * combinedSpeed;
                e1.velY = nudgeY * combinedSpeed;
                e2.velX = -nudgeX * combinedSpeed;
                e2.velY = -nudgeY * combinedSpeed;
            }
        }
    }
};

// --- Main Player Physics ---
var updatePhysics = function() {
    prevPlayerX = playerX;
    prevPlayerY = playerY;

    var carStats = carDefinitions[playerCarID];
    var carUpgrades = playerUpgrades[playerCarID];
    var playerRadius = (carStats.w + carStats.h) / 4;
    var fwdX = cos(playerAngle);
    var fwdY = sin(playerAngle);
    var rightX = -fwdY;
    var rightY = fwdX;
    
    // --- Surface Friction ---
    var surface = getCarSurface(playerX, playerY, playerAngle, carStats.w, carStats.h);
    var phys = surfacePhysics[surface];
    var currentLateralFriction = (carStats.grip + (carUpgrades.turn * 0.01)) * phys.grip;
    var currentForwardFriction = phys.friction; 

    // Special Rally Car Bonus
    if (carStats.name === "Rally Car" && (surface === 'dirt' || surface === 'gravel')) {
        currentLateralFriction = carStats.specialGrip;
    }

    if (isHandbrakeOn && displaySpeed > 1.0) {
        currentLateralFriction *= 0.1; 
        currentForwardFriction = brakeFriction; 
    }
    
    if (isReversing) {
        currentForwardFriction = brakeFriction;
    }
    // --- End Friction Logic ---


    // 1. Apply Acceleration
    var currentAccel = carStats.accel + (carUpgrades.accel * 0.02);
    if (isBoosting && playerBoost > 0) {
        currentAccel *= 2.0; 
        playerBoost--;
    } 
    
    // Cap acceleration based on top speed
    var topSpeed = carStats.topSpeed + (carUpgrades.accel * 0.2);
    var speedRatio = displaySpeed / topSpeed;
    if (speedRatio > 0.7) {
        currentAccel *= (1 - (speedRatio - 0.7) / 0.3);
    }
    
    if (isAccelerating) {
        playerVelX += fwdX * currentAccel;
        playerVelY += fwdY * currentAccel;
    }
    if (isReversing) {
        playerVelX -= fwdX * currentAccel * 0.5;
        playerVelY -= fwdY * currentAccel * 0.5;
    }
    
    // 2. Decompose
    var forwardSpeed = playerVelX * fwdX + playerVelY * fwdY;
    var lateralSpeed = playerVelX * rightX + playerVelY * rightY;
    
    // 3. Apply friction
    forwardSpeed *= currentForwardFriction;
    lateralSpeed *= currentLateralFriction;
    
    // 4. Recompose
    playerVelX = (fwdX * forwardSpeed) + (rightX * lateralSpeed);
    playerVelY = (fwdY * forwardSpeed) + (rightY * lateralSpeed);
    
    // Drifting for Money & Boost
    var isCurrentlyDrifting = (abs(lateralSpeed) > displaySpeed * 0.5) && (displaySpeed > 2.0);
    
    if (isCurrentlyDrifting) {
        driftCounter++; 
        playerBoost += 0.5; // Charge boost
        if (playerBoost > maxBoost) { playerBoost = maxBoost; }
    } else if (driftCounter > 0) {
        if (driftCounter > 15) { 
            var moneyGained = round(driftCounter / 10);
            playerMoney += moneyGained;
            driftMessage.text = "Drift +$" + moneyGained;
            driftMessage.timer = 60; 
        }
        driftCounter = 0; 
    }
    
    if (driftMessage.timer > 0) {
        driftMessage.timer--;
    }
    
    // Skid Marks
    if (isCurrentlyDrifting) {
        var backWheelOffsetX = -carStats.w / 2; 
        var backWheelOffsetY = carStats.h / 2;
        var backLeftX = playerX + (backWheelOffsetX * fwdX - backWheelOffsetY * rightX);
        var backLeftY = playerY + (backWheelOffsetX * fwdY - backWheelOffsetY * rightY);
        var backRightX = playerX + (backWheelOffsetX * fwdX + backWheelOffsetY * rightX);
        var backRightY = playerY + (backWheelOffsetX * fwdY + backWheelOffsetY * rightY);
        skidMarks.push({ x1: backLeftX, y1: backLeftY, x2: backLeftX, y2: backLeftY });
        skidMarks.push({ x1: backRightX, y1: backRightY, x2: backRightX, y2: backRightY });
        if (skidMarks.length > 500) { skidMarks.shift(); }
    }

    // Player Wall Collision
    var originalX = playerX;
    playerX += playerVelX;
    if (checkWallCollisionAt(playerX, playerY, playerAngle, carStats.w, carStats.h)) {
        var damage = round(abs(playerVelX) * 2) + 1; 
        loseHealth(damage);
        playerX = originalX;
        playerVelX *= bounceFactor;
        
        var jiggleDist = playerVelX > 0 ? -1 : 1;
        for (var i = 0; i < 5; i++) {
            if (!checkWallCollisionAt(playerX, playerY, playerAngle, carStats.w, carStats.h)) { break; }
            playerX += jiggleDist * 0.5;
        }
    }

    var originalY = playerY;
    playerY += playerVelY;
    if (checkWallCollisionAt(playerX, playerY, playerAngle, carStats.w, carStats.h)) {
        var damage = round(abs(playerVelY) * 2) + 1; 
        loseHealth(damage);
        playerY = originalY;
        playerVelY *= bounceFactor;
        
        var jiggleDist = playerVelY > 0 ? -1 : 1;
        for (var i = 0; i < 5; i++) {
            if (!checkWallCollisionAt(playerX, playerY, playerAngle, carStats.w, carStats.h)) { break; }
            playerY += jiggleDist * 0.5;
        }
    }
    
    // Player-Enemy Collisions
    for (var i = enemies.length - 1; i >= 0; i--) {
        var e = enemies[i];
        if (!e) { continue; } 
        var eRadius = (e.stats.w + e.stats.h) / 4;
        var d = dist(playerX, playerY, e.x, e.y);
        
        if (d < playerRadius + eRadius) {
            var enemySpeed = sqrt(e.velX * e.velX + e.velY * e.velY);
            var combinedSpeed = displaySpeed + enemySpeed;
            var damage = round(combinedSpeed) + 5; 
            
            loseHealth(damage);
            e.health -= damage;
            
            var nudgeX = (playerX - e.x) / d;
            var nudgeY = (playerY - e.y) / d;
            
            var overlap = (playerRadius + eRadius - d) * 0.5;
            playerX += nudgeX * overlap;
            playerY += nudgeY * overlap;
            e.x -= nudgeX * overlap;
            e.y -= nudgeY * overlap;
            
            playerVelX = nudgeX * combinedSpeed * 0.5;
            playerVelY = nudgeY * combinedSpeed * 0.5;
            e.velX = -nudgeX * combinedSpeed * 0.5;
            e.velY = -nudgeY * combinedSpeed * 0.5;
            
            if (e.health <= 0) {
                addExplosion(e.x, e.y, e.stats.w * 1.5);
                playerMoney += 50;
                enemies.splice(i, 1);
            }
        }
    }
    
    // Player-Enemy Bullet Collisions
    for (var i = enemyBullets.length - 1; i >= 0; i--) {
        var b = enemyBullets[i];
        if (dist(playerX, playerY, b.x, b.y) < playerRadius) {
            loseHealth(5); // Bullet damage
            enemyBullets.splice(i, 1);
        }
    }
    
    // Collectible Collection
    for (var i = collectibles.length - 1; i >= 0; i--) {
        var c = collectibles[i];
        if (!c.isCollected) {
            var d = dist(playerX, playerY, c.x, c.y);
            if (d < playerRadius + c.size / 2) {
                c.isCollected = true;
                playerMoney += c.value; 
                // No boost from money
                collectibles.splice(i, 1); 
            }
        }
    }
    
    // Health Pack Collection
    for (var i = healthPacks.length - 1; i >= 0; i--) {
        var h = healthPacks[i];
        if (!h.isCollected) {
            var d = dist(playerX, playerY, h.x, h.y);
            if (d < playerRadius + h.size / 2) {
                h.isCollected = true;
                playerHealth += 25;
                if (playerHealth > maxHealth) { playerHealth = maxHealth; }
                healthPacks.splice(i, 1);
            }
        }
    }
    
    // Check for win
    if (gameMode === "play" && 
        isPointInRect(playerX, playerY, finishZone.x, finishZone.y, finishZone.w, finishZone.h)) {
        
        var nextLevel = currentLevelIndex + 1;
        
        if (nextLevel + 1 > maxLevelUnlocked) {
            maxLevelUnlocked = nextLevel + 1;
        }
        
        if (nextLevel >= levels.length) {
            gameMode = "win"; 
        } else {
            gameMode = "shop"; 
        }
    }
};

// --- Draw Functions ---

var drawRoads = function() {
    noStroke();
    
    // 1. Draw Road Polygons
    for (var i = 0; i < roadPolygons.length; i++) {
        var poly = roadPolygons[i];
        if (poly.type === 'pavement') {
            fill(80, 80, 80);
        } else if (poly.type === 'gravel') {
            fill(130, 130, 130);
        } else if (poly.type === 'dirt') {
            fill(139, 119, 101);
        }
        
        beginShape();
        for (var v = 0; v < poly.points.length; v++) {
            vertex(poly.points[v].x, poly.points[v].y);
        }
        endShape(CLOSE);
    }
    
    // 2. Draw dashed lines (only on top of pavement)
    strokeWeight(4);
    stroke(255, 255, 255, 100);
    for (var p = 0; p < roadPaths.length; p++) {
        var road = roadPaths[p];
        if (road.type !== 'pavement') { continue; } 
        
        var path = road.path;
        for (var i = 0; i < path.length - 1; i++) {
            var p1 = path[i];
            var p2 = path[i+1];
            
            var d = dist(p1.x, p1.y, p2.x, p2.y);
            var dashLength = 20;
            var gapLength = 15;
            var segmentLength = dashLength + gapLength;
            var numDashes = floor(d / segmentLength);
            
            var dx = (p2.x - p1.x) / d;
            var dy = (p2.y - p1.y) / d;
            
            for (var j = 0; j < numDashes; j++) {
                var startX = p1.x + dx * (j * segmentLength);
                var startY = p1.y + dy * (j * segmentLength);
                var endX = startX + dx * dashLength;
                var endY = startY + dy * dashLength;
                line(startX, startY, endX, endY);
            }
        }
    }
    
    strokeWeight(1);
    noStroke();
};

var drawFinishZone = function() {
    fill(255, 255, 0, 100); 
    noStroke();
    rect(finishZone.x, finishZone.y, finishZone.w, finishZone.h);
};

var drawMovingObstacles = function() {
    for (var i = 0; i < movingObstacles.length; i++) {
        var o = movingObstacles[i];
        fill(o.color);
        noStroke();
        rectMode(CENTER);
        rect(o.x, o.y, o.w, o.h);
        rectMode(CORNER);
    }
};

var drawWorld = function() {
    background(120, 180, 120); 
    drawRoads(); 
    drawFinishZone(); 
    noStroke();

    // Draw Rect Collisions
    for (var i = 0; i < collisions.rects.length; i++) {
        var b = collisions.rects[i];
        var sideOffset = 5;
        fill(150, 150, 170);
        beginShape();
        vertex(b.x, b.y);
        vertex(b.x + sideOffset, b.y - sideOffset);
        vertex(b.x + b.w + sideOffset, b.y - sideOffset);
        vertex(b.x + b.w, b.y);
        endShape(CLOSE);
        fill(100, 100, 120);
        beginShape();
        vertex(b.x + b.w, b.y);
        vertex(b.x + b.w + sideOffset, b.y - sideOffset);
        vertex(b.x + b.w + sideOffset, b.y + b.h - sideOffset);
        vertex(b.x + b.w, b.y + b.h);
        endShape(CLOSE);
        fill(120, 120, 140);
        rect(b.x, b.y, b.w, b.h);
    }
    
    // Draw Circle Collisions
    fill(120, 120, 140);
    for (var i = 0; i < collisions.circles.length; i++) {
        var c = collisions.circles[i];
        ellipse(c.x, c.y, c.r * 2, c.r * 2);
    }
    
    // Draw Poly Collisions
    for (var i = 0; i < collisions.polys.length; i++) {
        var p = collisions.polys[i];
        beginShape();
        for(var j = 0; j < p.points.length; j++) {
            vertex(p.points[j].x, p.points[j].y);
        }
        endShape(CLOSE);
    }
    
    drawMovingObstacles();
};

var drawSkidMarks = function() {
    stroke(0, 0, 0, 100);
    strokeWeight(2);
    for (var i = 0; i < skidMarks.length; i++) {
        var mark = skidMarks[i];
        line(mark.x1, mark.y1, mark.x2, mark.y2);
    }
    noStroke();
};

var drawCollectibles = function() {
    stroke(200, 180, 0);
    strokeWeight(2);
    fill(255, 255, 0);
    
    for (var i = 0; i < collectibles.length; i++) {
        var c = collectibles[i];
        if (!c.isCollected) {
            ellipse(c.x, c.y, c.size, c.size);
            fill(0, 0, 0);
            textSize(10);
            textAlign(CENTER, CENTER);
            text("$", c.x, c.y);
            textAlign(LEFT);
            fill(255, 255, 0);
        }
    }
    noStroke();
};

var drawHealthPacks = function() {
    for (var i = 0; i < healthPacks.length; i++) {
        var h = healthPacks[i];
        if (h.isCollected) { continue; }
        
        fill(255, 255, 255);
        stroke(0, 0, 0);
        strokeWeight(2);
        ellipse(h.x, h.y, h.size, h.size);
        
        fill(0, 200, 0);
        noStroke();
        rectMode(CENTER);
        rect(h.x, h.y, h.size * 0.7, h.size * 0.2);
        rect(h.x, h.y, h.size * 0.2, h.size * 0.7);
        rectMode(CORNER);
    }
    noStroke();
};

var drawBullets = function() {
    fill(255, 255, 0);
    noStroke();
    for (var i = 0; i < playerBullets.length; i++) {
        ellipse(playerBullets[i].x, playerBullets[i].y, 5, 5);
    }
    fill(255, 100, 0);
    for (var i = 0; i < enemyBullets.length; i++) {
        ellipse(enemyBullets[i].x, enemyBullets[i].y, 5, 5);
    }
};

var drawExplosions = function() {
    for (var i = 0; i < explosions.length; i++) {
        var e = explosions[i];
        pushMatrix();
        translate(e.x, e.y);
        for (var j = 0; j < e.particles.length; j++) {
            var p = e.particles[j];
            var alpha = (p.life / 30) * 255;
            var c = random(1) > 0.5 ? color(255, 200, 0, alpha) : color(255, 100, 0, alpha);
            fill(c);
            noStroke();
            ellipse(p.x, p.y, 10, 10);
        }
        popMatrix();
    }
};

// --- Master Draw Wrappers ---
var drawPlayerCar = function() {
    var carStats = carDefinitions[playerCarID];
    rectMode(CENTER);
    stroke(0, 0, 0); 
    strokeWeight(1);
    
    carStats.drawFunc(carStats); // Call the specific draw function
    
    rectMode(CORNER); 
    noStroke();
};

var drawEnemyCar = function(e) {
    var stats = e.stats;
    rectMode(CENTER);
    stroke(0, 0, 0); 
    strokeWeight(1);

    if (e.type === 'rammer') {
        drawRammerCar(stats);
    } else if (e.type === 'shooter') {
        drawChaserCar(stats); // Re-use chaser graphic for shooter
    } else {
        drawChaserCar(stats); 
    }
    
    // Draw health bar
    var healthPercent = e.health / stats.health;
    if (healthPercent < 0) { healthPercent = 0; }
    noStroke();
    fill(255, 0, 0);
    rect(-stats.w/2, -stats.h - 4, stats.w, 4);
    fill(0, 255, 0);
    rect(-stats.w/2, -stats.h - 4, stats.w * healthPercent, 4);

    rectMode(CORNER); 
    noStroke();
};

var drawEnemies = function() {
    for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        pushMatrix();
        translate(e.x, e.y);
        rotate(e.angle);
        drawEnemyCar(e); 
        popMatrix();
    }
};

// --- HUD/UI Draw Functions ---

var drawMiniMap = function() {
    var mmX = 10;
    var mmY = 10;
    var mmW = MINIMAP_SIZE;
    var mmH = MINIMAP_SIZE;
    
    fill(0, 0, 0, 150);
    rect(mmX, mmY, mmW, mmH);
    
    pushMatrix();
    translate(mmX, mmY);
    scale(MINIMAP_SCALE);
    
    // Draw Road Polygons
    noStroke();
    for (var i = 0; i < roadPolygons.length; i++) {
        var poly = roadPolygons[i];
        if (poly.type === 'pavement') { fill(80, 80, 80); }
        else if (poly.type === 'gravel') { fill(130, 130, 130); }
        else if (poly.type === 'dirt') { fill(139, 119, 101); }
        
        beginShape();
        for (var v = 0; v < poly.points.length; v++) {
            vertex(poly.points[v].x, poly.points[v].y);
        }
        endShape(CLOSE);
    }
    
    fill(255, 255, 0, 100);
    rect(finishZone.x, finishZone.y, finishZone.w, finishZone.h);
    
    fill(100, 100, 120);
    for (var i = 0; i < collisions.rects.length; i++) {
        var b = collisions.rects[i];
        rect(b.x, b.y, b.w, b.h);
    }
    for (var i = 0; i < collisions.circles.length; i++) {
        var c = collisions.circles[i];
        ellipse(c.x, c.y, c.r * 2, c.r * 2);
    }
    for (var i = 0; i < collisions.polys.length; i++) {
        var p = collisions.polys[i];
        beginShape();
        for(var j = 0; j < p.points.length; j++) {
            vertex(p.points[j].x, p.points[j].y);
        }
        endShape(CLOSE);
    }
    
    rectMode(CENTER);
    for (var i = 0; i < movingObstacles.length; i++) {
        var o = movingObstacles[i];
        fill(o.color);
        rect(o.x, o.y, o.w, o.h);
    }
    rectMode(CORNER);
    
    fill(255, 255, 0);
    for (var i = 0; i < collectibles.length; i++) {
        var c = collectibles[i];
        if (!c.isCollected) {
            ellipse(c.x, c.y, 10, 10);
        }
    }
    
    fill(0, 100, 255);
    for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        ellipse(e.x, e.y, 20, 20);
    }
    
    fill(255, 0, 0);
    ellipse(playerX, playerY, 25, 25);
    
    popMatrix();
};

var drawHUD = function() {
    // Health Bar
    fill(0, 0, 0, 180);
    rect(width/2 - 101, 19, 202, 22);
    fill(255, 0, 0);
    rect(width/2 - 100, 20, 200, 20);
    fill(0, 255, 0);
    var carStats = carDefinitions[playerCarID];
    var carUpgrades = playerUpgrades[playerCarID];
    var currentMaxHealth = carStats.health + (carUpgrades.armor * 20);
    var healthPercent = playerHealth / currentMaxHealth;
    if (healthPercent < 0) { healthPercent = 0; }
    rect(width/2 - 100, 20, 200 * healthPercent, 20);
    
    // Boost Bar
    fill(0, 0, 0, 180);
    rect(width/2 - 101, 44, 202, 12);
    fill(255, 200, 0);
    var boostPercent = playerBoost / maxBoost;
    if (boostPercent < 0) { boostPercent = 0; }
    rect(width/2 - 100, 45, 200 * boostPercent, 10);
    
    // Info Box
    var hudX = width - 190;
    var hudY = 10;
    fill(0, 0, 0, 180);
    noStroke();
    rect(hudX, hudY, 180, 185); 
    
    fill(255, 255, 255);
    textSize(14);
    
    var moneyText = "MONEY: $" + playerMoney;
    text(moneyText, hudX + 10, hudY + 20);
    
    var speedText = "Speed: " + round(displaySpeed * 10) / 10;
    text(speedText, hudX + 10, hudY + 40);
    
    var carText = "CAR: " + carStats.name;
    text(carText, hudX + 10, hudY + 60);

    var carDims = carDefinitions[playerCarID];
    var surface = getCarSurface(playerX, playerY, playerAngle, carDims.w, carDims.h);
    var surfaceText = "Surface: " + surface.toUpperCase();
    text(surfaceText, hudX + 10, hudY + 80);
    
    textSize(10);
    fill(180, 180, 255);
    text("ARROWS: DRIVE", hudX + 10, hudY + 105);
    text("SPACE: HANDBRAKE", hudX + 10, hudY + 125);
    text("SHIFT: BOOST", hudX + 10, hudY + 145);
    text("CTRL: FIRE", hudX + 10, hudY + 165);
    text("R: RESTART", hudX + 120, hudY + 105);
    
    // Drift Message
    if (driftMessage.timer > 0) {
        var alpha = (driftMessage.timer / 60) * 255;
        fill(255, 255, 0, alpha);
        textSize(20);
        textAlign(CENTER);
        text(driftMessage.text, width/2, 100);
        textAlign(LEFT);
    }
};

var drawSpeedometer = function() {
    var speedoX = 70;
    var speedoY = 350;
    var carStats = carDefinitions[playerCarID];
    var carUpgrades = playerUpgrades[playerCarID];
    var maxSpeed = carStats.topSpeed + (carUpgrades.accel * 0.2); 
    
    var speedPercent = constrain(displaySpeed, 0, maxSpeed) / maxSpeed;
    var angle = map(speedPercent, 0, 1, 180, 360);
    
    pushMatrix();
    translate(speedoX, speedoY);
    
    noStroke();
    fill(0, 0, 0, 150);
    arc(0, 0, 100, 100, 180, 360);
    
    stroke(255, 0, 0);
    strokeWeight(3);
    line(0, 0, cos(angle) * 45, sin(angle) * 45);
    
    noStroke();
    fill(255, 255, 255);
    ellipse(0, 0, 10, 10);
    
    fill(255, 255, 255);
    textSize(16);
    textAlign(CENTER);
    text(round(displaySpeed * 5) + " MPH", 0, -15); 
    textAlign(LEFT);
    
    popMatrix();
};

var drawWinScreen = function() {
    fill(0, 0, 0, 200);
    rect(0, 0, width, height);
    fill(0, 255, 100);
    textSize(40);
    text("YOU BEAT THE GAME!", 40, 180);
    
    fill(255, 255, 255);
    textSize(20);
    text("Final Money: $" + playerMoney, 90, 260);
    text("Press 'R' to play again", 90, 290);
};

var drawGameOverScreen = function() {
    fill(0, 0, 0, 200);
    rect(0, 0, width, height);
    fill(255, 0, 0);
    textSize(50);
    text("GAME OVER", 80, 180);
    fill(255, 255, 255);
    textSize(20);
    text("You were wrecked!", 70, 230);
    text("Press 'R' to try again", 70, 260); 
};

// --- UI Button Helper Functions ---
var createButton = function(x, y, w, h, text, action) {
    var btn = { x: x, y: y, w: w, h: h, text: text, action: action };
    buttons.push(btn);
    return btn;
};

var isMouseInButton = function(btn) {
    return (mouseX > btn.x && mouseX < btn.x + btn.w &&
            mouseY > btn.y && mouseY < btn.y + btn.h);
};

var drawButton = function(btn, overrideColor) {
    var inBounds = isMouseInButton(btn);
    if (overrideColor) {
        fill(overrideColor);
    } else if (inBounds) {
        fill(100, 255, 100); // Highlight
    } else {
        fill(0, 150, 0); // Normal
    }
    noStroke();
    rect(btn.x, btn.y, btn.w, btn.h, 5);
    fill(255, 255, 255);
    textSize(16);
    textAlign(CENTER, CENTER);
    text(btn.text, btn.x + btn.w / 2, btn.y + btn.h / 2);
    textAlign(LEFT);
};


// --- Modified Screen Functions to use Buttons ---
var drawShop = function() {
    buttons = []; 
    
    pushMatrix(); 
    translate(width/2, height/2);
    translate(-playerX, -playerY);
    drawWorld();
    drawEnemies();
    popMatrix();
    
    fill(0, 0, 0, 200);
    rect(0, 0, width, height);
    
    fill(255, 255, 0);
    textSize(40);
    textAlign(CENTER);
    text("CAR SHOP", width/2, 60);
    
    fill(255, 255, 255);
    textSize(20);
    text("Your Money: $" + playerMoney, width/2, 100);
    text("Current Car: " + carDefinitions[playerCarID].name, width/2, 130);
    
    textAlign(LEFT);
    textSize(12);
    
    // --- List Cars Dynamically ---
    var carIDs = Object.keys(carDefinitions);
    var yPos = 170;
    var xPos = 20;
    var btnW = 60;
    var btnH = 25;
    var textXOffset = 70;
    
    for (var i = 0; i < carIDs.length; i++) {
        var id = carIDs[i];
        var car = carDefinitions[id];
        var upgrades = playerUpgrades[id];
        var yOffset = i * 60; 
        
        // Draw text
        if (car.cost === 0 || carsOwned.indexOf(id) > -1) {
            fill(255, 255, 255);
            text(car.name + " (Owned)", xPos + textXOffset, yPos + yOffset);
            drawButton(createButton(xPos, yPos + yOffset - 5, btnW, btnH, "Equip", "equip_" + id));
        } else {
            fill(255, 100, 100);
            text(car.name + " (Cost: $" + car.cost + ")", xPos + textXOffset, yPos + yOffset);
            drawButton(createButton(xPos, yPos + yOffset - 5, btnW, btnH, "Buy", "buy_" + id));
        }
        
        fill(180, 180, 180);
        text(car.description, xPos + textXOffset, yPos + yOffset + 20);
        
        // --- Draw Upgrades ---
        if (car.cost === 0 || carsOwned.indexOf(id) > -1) {
            var upgradeX = 250;
            var cost = car.upgradeCosts.accel + (upgrades.accel * 25);
            var btnText = (upgrades.accel < car.maxUpgrades.accel) ? "$" + cost : "MAX";
            var color = (playerMoney >= cost || upgrades.accel >= car.maxUpgrades.accel) ? null : color(150, 0, 0);
            drawButton(createButton(upgradeX, yPos + yOffset - 5, 50, 25, btnText, "upgrade_" + id + "_accel"), color);
            text("Eng: " + upgrades.accel, upgradeX + 55, yPos + yOffset + 8);
            
            cost = car.upgradeCosts.turn + (upgrades.turn * 25);
            btnText = (upgrades.turn < car.maxUpgrades.turn) ? "$" + cost : "MAX";
            color = (playerMoney >= cost || upgrades.turn >= car.maxUpgrades.turn) ? null : color(150, 0, 0);
            drawButton(createButton(upgradeX + 90, yPos + yOffset - 5, 50, 25, btnText, "upgrade_" + id + "_turn"), color);
            text("Trn: " + upgrades.turn, upgradeX + 145, yPos + yOffset + 8);
            
            cost = car.upgradeCosts.armor + (upgrades.armor * 50);
            btnText = (upgrades.armor < car.maxUpgrades.armor) ? "$" + cost : "MAX";
            color = (playerMoney >= cost || upgrades.armor >= car.maxUpgrades.armor) ? null : color(150, 0, 0);
            drawButton(createButton(upgradeX + 180, yPos + yOffset - 5, 50, 25, btnText, "upgrade_" + id + "_armor"), color);
            text("Arm: " + upgrades.armor, upgradeX + 235, yPos + yOffset + 8);
        }
    }
    
    var nextLevelNum = currentLevelIndex + 2;
    drawButton(createButton(width - 170, height - 60, 150, 40, "Level " + nextLevelNum, "continue"));
    textAlign(LEFT);
};

var drawHomeScreen = function() {
    buttons = []; 
    background(20, 30, 40);
    fill(255, 255, 0);
    textSize(50);
    textAlign(CENTER);
    text("ROAD TRIP", width/2, 100);
    text("MADNESS", width/2, 150);
    
    fill(255, 255, 255);
    textSize(16);
    text("Get to the end of the road. Survive.", width/2, 220);
    
    text("CONTROLS:", width/2, 260);
    text("Arrows: Steer/Accelerate/Brake", width/2, 280);
    text("Spacebar: Handbrake (Drift)", width/2, 300);
    text("Shift: Boost (Charge by drifting)", width/2, 320);
    text("Ctrl: Fire", width/2, 340);
    
    drawButton(createButton(width/2 - 75, 360, 150, 40, "Start Game", "level_select"));
    
    textAlign(LEFT);
};

var drawLevelSelectScreen = function() {
    buttons = []; 
    background(20, 30, 40);
    fill(255, 255, 255);
    textSize(40);
    textAlign(CENTER);
    text("SELECT LEVEL", width/2, 80);
    
    textSize(18);
    
    // Loop through levels and create buttons
    for (var i = 0; i < levels.length; i++) {
        var yPos = 130 + i * 50;
        var levelName = levels[i].name;
        
        if (maxLevelUnlocked > i) {
            drawButton(createButton(width/2 - 100, yPos, 200, 40, levelName, "start_level_" + i));
        } else {
            fill(100, 100, 100);
            textAlign(CENTER, CENTER);
            rect(width/2 - 100, yPos, 200, 40, 5);
            fill(50, 50, 50);
            text(levelName + " (LOCKED)", width/2, yPos + 20);
            textAlign(LEFT);
        }
    }
    
    textAlign(LEFT);
};


// --- Key/Mouse Handlers ---

keyPressed = function() {
    if (gameMode === "play") {
        if (keyCode === UP) { isAccelerating = true; }
        if (keyCode === DOWN) { isReversing = true; }
        if (keyCode === LEFT) { isTurningLeft = true; }
        if (keyCode === RIGHT) { isTurningRight = true; }
        if (keyCode === 32) { isHandbrakeOn = true; } // Spacebar
        if (keyCode === 16) { isBoosting = true; } // Shift
        if (keyCode === 17) { isFiring = true; } // Control
    }
    
    // 'R' key for restart
    if (keyCode === 82) { // 'R'
        if (gameMode === "win" || gameMode === "over" || gameMode === "play") {
            if(gameMode === "win") {
                playerMoney = 0;
                playerCarID = 'starter';
                carsOwned = ['starter'];
                maxLevelUnlocked = 1; 
                initUpgrades();
                gameMode = "home"; 
            } else {
                // Restart current level
                loadLevel(currentLevelIndex);
            }
        }
    }
};

keyReleased = function() {
    if (keyCode === UP) { isAccelerating = false; }
    if (keyCode === DOWN) { isReversing = false; }
    if (keyCode === LEFT) { isTurningLeft = false; }
    if (keyCode === RIGHT) { isTurningRight = false; }
    if (keyCode === 32) { isHandbrakeOn = false; } // Spacebar
    if (keyCode === 16) { isBoosting = false; } // Shift
    if (keyCode === 17) { isFiring = false; } // Control
};

// --- Mouse Click Handler ---
mousePressed = function() {
    for (var i = 0; i < buttons.length; i++) {
        var btn = buttons[i];
        if (isMouseInButton(btn)) {
            // --- Home Screen Actions ---
            if (btn.action === "level_select") {
                gameMode = "levelSelect";
                return;
            }
            
            // --- Level Select Actions ---
            if (btn.action.startsWith("start_level_")) {
                var levelNum = parseInt(btn.action.substring(12), 10); 
                if (levelNum < maxLevelUnlocked) { 
                    loadLevel(levelNum);
                }
                return;
            }
            
            // --- Shop Actions ---
            if (btn.action.startsWith("equip_")) {
                var id = btn.action.substring(6); 
                playerCarID = id;
                return;
            }
            if (btn.action.startsWith("buy_")) {
                var id = btn.action.substring(4); 
                var car = carDefinitions[id];
                if (playerMoney >= car.cost) {
                    playerMoney -= car.cost;
                    carsOwned.push(id);
                    playerCarID = id;
                }
                return;
            }
            // --- Shop Upgrade Actions ---
            if (btn.action.startsWith("upgrade_")) {
                var parts = btn.action.split("_"); // "upgrade_starter_accel"
                var id = parts[1];
                var type = parts[2];
                var car = carDefinitions[id];
                var upgrades = playerUpgrades[id];
                var cost = car.upgradeCosts[type] + (upgrades[type] * (type === 'armor' ? 50 : 25));
                
                if (playerMoney >= cost && upgrades[type] < car.maxUpgrades[type]) {
                    playerMoney -= cost;
                    upgrades[type]++;
                }
                return;
            }
            
            if (btn.action === "continue") {
                var nextLevel = currentLevelIndex + 1;
                loadLevel(nextLevel);
                return;
            }
        }
    }
};

// --- Main Game Loop ---

draw = function() {
    if (gameMode === "play") {
        handleInput();
        updateMovingObstacles(); 
        updateBullets();
        updateExplosions();
        
        for (var i = enemies.length - 1; i >= 0; i--) {
            var e = enemies[i];
            updateEnemyBrain(e);
            updateEnemyPhysics(e);
            moveEnemy(e);
            
            if (e.health <= 0) {
                addExplosion(e.x, e.y, e.stats.w * 1.5);
                playerMoney += 50;
                enemies.splice(i, 1);
            }
        }
        checkEnemyPairCollisions(); 
        
        updatePhysics(); // Update player last
        
        pushMatrix(); 
        translate(width/2, height/2);
        translate(-playerX, -playerY);

        drawWorld();
        drawSkidMarks();
        drawCollectibles();
        drawHealthPacks();
        drawBullets();
        drawEnemies();
        
        pushMatrix();
        translate(playerX, playerY);
        rotate(playerAngle);
        drawPlayerCar();
        popMatrix();
        
        drawExplosions();
        
        popMatrix();
        
        drawHUD();
        drawMiniMap();
        drawSpeedometer(); 
        
    } else if (gameMode === "paused") { // Pause on death
        pushMatrix(); 
        translate(width/2, height/2);
        translate(-playerX, -playerY);
        drawWorld();
        drawSkidMarks();
        drawCollectibles();
        drawHealthPacks();
        drawBullets();
        drawEnemies();
        drawExplosions(); // Draw explosion
        popMatrix();
        
        drawHUD();
        drawMiniMap();
        drawSpeedometer();
        
        gameOverTimer--;
        if (gameOverTimer <= 0) {
            gameMode = "over";
        }
        
    } else if (gameMode === "shop") {
        drawShop();
    } else if (gameMode === "win") {
        drawWinScreen();
    } else if (gameMode === "over") {
        drawGameOverScreen();
    } else if (gameMode === "home") { 
        drawHomeScreen();
    } else if (gameMode === "levelSelect") { 
        drawLevelSelectScreen();
    }
};

// --- Initial Setup ---
initUpgrades();