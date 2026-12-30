
var TILE_SIZE = 100;
var MAP_WIDTH = 50;
var MAP_HEIGHT = 50;
var car;
var enemies = [];
var powerups = [];
var bullets = []; 
var worldMap = [];
var particles = []; 
var skidmarks = [];
var cameraX = 0;
var cameraY = 0;
var score = 0;
var gameOver = false;
var survivalTime = 0;
var enemiesDestroyed = 0;
var randy = random(1,6);
// Powerup States
var infiniteNitroTime = 0;
var shieldTime = 0;
var gunTime = 0; // New: Timer for machine gun

// Input State
var keys = [];

// ---------------------------------------------------------
// 2. Classes
// ---------------------------------------------------------

var Particle = function(x, y, angle, type) {
    this.x = x;
    this.y = y;
    this.type = type || 'smoke'; 
    this.life = 255;
    this.vx = sin(angle) * random(-2, -0.5) + random(-0.5, 0.5);
    this.vy = -cos(angle) * random(-2, -0.5) + random(-0.5, 0.5);
    this.size = random(4, 8);
    
    if (this.type === 'debris') {
        this.vx = random(-5, 5);
        this.vy = random(-5, 5);
        this.life = 150;
    } else if (this.type === 'sparkle') {
        this.vx = random(-2, 2);
        this.vy = random(-2, 2);
        this.life = 200;
    }
};

Particle.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    
    if (this.type === 'fire') {
        this.life -= 20;
        this.size *= 0.9;
        this.x += random(-1, 1);
        this.y += random(-1, 1);
    } else if (this.type === 'debris') {
        this.life -= 5;
        this.vx *= 0.9;
        this.vy *= 0.9;
    } else if (this.type === 'sparkle') {
        this.life -= 10;
        this.size *= 0.9;
    } else {
        this.life -= 10;
        this.size *= 0.95;
    }
};

Particle.prototype.draw = function() {
    noStroke();
    if (this.type === 'fire') {
        fill(255, random(100, 200), 0, this.life);
    } else if (this.type === 'debris') {
        fill(100, 100, 100, this.life);
        rectMode(CENTER);
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.life * 0.1);
        rect(0, 0, this.size, this.size);
        popMatrix();
        return;
    } else if (this.type === 'sparkle') {
        fill(255, 255, 200, this.life);
    } else {
        fill(100, 100, 100, this.life);
    }
    ellipse(this.x, this.y, this.size, this.size);
};

// --- Bullet Class ---
var Bullet = function(x, y, angle, shooter) {
    this.x = x;
    this.y = y;
    this.speed = 25;
    this.vx = sin(angle) * this.speed;
    this.vy = -cos(angle) * this.speed;
    this.life = 60; // 1 second life
    this.shooter = shooter; 
    this.dead = false;
};

Bullet.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    this.life--;
    if (this.life <= 0) { this.dead = true; }
    
    // Check collision with ALL cars (except shooter)
    // We check player
    if (this.shooter !== car && !gameOver) {
        if (dist(this.x, this.y, car.x, car.y) < 20) {
            if (car.shieldTime <= 0) {
                car.health -= 10; // Player takes damage
            }
            this.dead = true;
            particles.push(new Particle(this.x, this.y, 0, 'sparkle'));
        }
    }
    
    // Check enemies
    for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        if (this.shooter !== e && !e.dead && dist(this.x, this.y, e.x, e.y) < 25) {
            // Apply damage if not shielded
            if (e.shieldTime <= 0) {
                e.takeDamage(15); 
                if (e.dead && this.shooter === car) {
                    score += 150; // Bonus for shooting kill
                }
            }
            this.dead = true;
            particles.push(new Particle(this.x, this.y, 0, 'sparkle'));
            break;
        }
    }
};

Bullet.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(atan2(this.vy, this.vx) + PI/2); 
    fill(255, 255, 0);
    noStroke();
    rectMode(CENTER);
    rect(0, 0, 4, 12);
    popMatrix();
};

var Skidmark = function(x, y) {
    this.x = x;
    this.y = y;
    this.life = 255;
};

Skidmark.prototype.draw = function() {
    this.life -= 2;
    fill(40, 30, 20, this.life); 
    noStroke();
    stroke(0, 0, 0);
    line(this.x, this.y, this.x + randy, this.y + randy);
};

var Powerup = function(x, y) {
    this.x = x;
    this.y = y;
    var r = random(1);
    if (r < 0.3) { this.type = 'health'; }
    else if (r < 0.55) { this.type = 'nitro'; }
    else if (r < 0.8) { this.type = 'shield'; }
    else { this.type = 'gun'; } 
    
    this.bobAngle = random(0, 100);
    this.collected = false;
};

Powerup.prototype.update = function() {
    this.bobAngle += 0.1;
    
    // Check collision with Player AND Enemies
    var entities = [car].concat(enemies);
    
    for (var i = 0; i < entities.length; i++) {
        var e = entities[i];
        if (!e.dead && !this.collected && dist(this.x, this.y, e.x, e.y) < 40) {
            this.collected = true;
            
            // Apply Effect to Entity
            if (this.type === 'health') {
                e.health = min(e.health + 40, 100); // 100 is max health base
                if (e === car) { score += 50; }
            } else if (this.type === 'nitro') {
                e.infiniteNitroTime = 300; 
                if (e === car) { score += 50; }
            } else if (this.type === 'shield') {
                e.shieldTime = 300; 
                if (e === car) { score += 50; }
            } else if (this.type === 'gun') {
                e.gunTime = 300; 
                if (e === car) { score += 50; }
            }
            
            // Sparkles
            for(var j=0; j<10; j++) {
                particles.push(new Particle(this.x, this.y, 0, 'sparkle'));
            }
            break; // Consumed
        }
    }
};

Powerup.prototype.draw = function() {
    if (this.collected) { return; }
    
    var floatY = sin(this.bobAngle) * 5;
    
    // Shadow
    fill(0, 0, 0, 50);
    noStroke();
    ellipse(this.x, this.y + 20, 20, 10);
    
    pushMatrix();
    translate(this.x, this.y + floatY);
    
    strokeWeight(2);
    stroke(255);
    
    if (this.type === 'health') {
        fill(50, 200, 50);
        ellipse(0, 0, 30, 30);
        fill(255);
        noStroke();
        rectMode(CENTER);
        rect(0, 0, 16, 6);
        rect(0, 0, 6, 16);
    } else if (this.type === 'nitro') {
        fill(50, 100, 255);
        ellipse(0, 0, 30, 30);
        fill(255, 255, 0);
        noStroke();
        triangle(-5, 5, 5, -5, 8, -8);
        triangle(-5, 5, 0, 10, 5, -5);
    } else if (this.type === 'shield') {
        fill(255, 200, 0);
        ellipse(0, 0, 30, 30);
        noFill();
        stroke(255);
        strokeWeight(3);
        ellipse(0, 0, 18, 18);
    } else if (this.type === 'gun') {
        fill(255, 50, 50);
        ellipse(0, 0, 30, 30);
        stroke(255);
        strokeWeight(3);
        line(-8, -8, 8, 8);
        line(-8, 8, 8, -8); 
    }
    
    popMatrix();
};

// --- CarBase Class ---

var CarBase = function(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.w = 20;
    this.h = 36;
    this.angle = 0;
    this.speed = 0;
    this.friction = 0.96;
    this.grip = 0.90; 
    this.turnSpeed = 3.5;
    this.accel = 0.4;
    this.maxSpeed = 15;
    this.dead = false;
    this.health = 100; // Moved health to base class
    
    // Local Powerup States
    this.gunTime = 0;
    this.shieldTime = 0;
    this.infiniteNitroTime = 0;
};

CarBase.prototype.checkCollision = function(nx, ny) {
    // Arena Boundaries
    if (nx < 50 || nx > MAP_WIDTH * TILE_SIZE - 50 || 
        ny < 50 || ny > MAP_HEIGHT * TILE_SIZE - 50) {
        return true;
    }
    return false;
};

CarBase.prototype.physicsUpdate = function(throttle, brake, steerLeft, steerRight, boost) {
    // Decrease timers
    if (this.gunTime > 0) { this.gunTime--; }
    if (this.shieldTime > 0) { this.shieldTime--; }
    if (this.infiniteNitroTime > 0) { this.infiniteNitroTime--; }
    
    var currentLimit = (boost || this.infiniteNitroTime > 0) ? this.maxSpeed * 1.5 : this.maxSpeed;
    
    var fx = sin(this.angle);
    var fy = -cos(this.angle);
    
    if (throttle) {
        var force = (boost || this.infiniteNitroTime > 0) ? this.accel * 1.5 : this.accel;
        this.vx += fx * force;
        this.vy += fy * force;
        
        if (frameCount % 3 === 0) {
            var rx = this.x - fx * 15;
            var ry = this.y - fy * 15;
            particles.push(new Particle(rx, ry, this.angle, (boost || this.infiniteNitroTime > 0) ? 'fire' : 'smoke'));
        }
    }
    if (brake) {
        this.vx -= fx * (this.accel * 0.5);
        this.vy -= fy * (this.accel * 0.5);
    }
    
    var speedVal = dist(0, 0, this.vx, this.vy);
    
    if (speedVal > 0.5) {
        var dotFwd = this.vx * fx + this.vy * fy;
        var direction = dotFwd > 0 ? 1 : -1;
        var turnMult = constrain(speedVal / 5, 0, 1);
        
        if (steerLeft) { this.angle -= this.turnSpeed * direction * turnMult; }
        if (steerRight) { this.angle += this.turnSpeed * direction * turnMult; }
    }
    
    this.vx *= this.friction;
    this.vy *= this.friction;
    
    fx = sin(this.angle);
    fy = -cos(this.angle);
    var rx = cos(this.angle);
    var ry = sin(this.angle);
    
    var vDotFwd = this.vx * fx + this.vy * fy;
    var vDotRight = this.vx * rx + this.vy * ry;
    
    vDotRight *= this.grip;
    
    this.vx = fx * vDotFwd + rx * vDotRight;
    this.vy = fy * vDotFwd + ry * vDotRight;
    
    var newSpeed = dist(0, 0, this.vx, this.vy);
    if (newSpeed > currentLimit) {
        this.vx = (this.vx / newSpeed) * currentLimit;
        this.vy = (this.vy / newSpeed) * currentLimit;
    }
    
    this.speed = vDotFwd;

    if (abs(vDotRight) > 1.0 && newSpeed > 3 && frameCount % 4 === 0) {
         var ox1 = this.x - fx * 10 + rx * 8;
         var oy1 = this.y - fy * 10 + ry * 8;
         var ox2 = this.x - fx * 10 - rx * 8;
         var oy2 = this.y - fy * 10 - ry * 8;
         skidmarks.push(new Skidmark(ox1, oy1));
         skidmarks.push(new Skidmark(ox2, oy2));
    }

    var nextX = this.x + this.vx;
    var nextY = this.y + this.vy;
    
    if (!this.checkCollision(nextX, nextY)) {
        this.x = nextX;
        this.y = nextY;
    } else {
        this.vx *= -0.5;
        this.vy *= -0.5;
        this.x += this.vx;
        this.y += this.vy;
    }
};

CarBase.prototype.drawVisuals = function() {
    // Helper to draw common visuals
    if (this.shieldTime > 0) {
        noFill();
        stroke(255, 200, 0, 150 + sin(frameCount * 0.5) * 50);
        strokeWeight(3);
        ellipse(0, 0, 60, 60);
    }
    
    if (this.gunTime > 0) {
        fill(50);
        noStroke();
        rect(0, -10, 6, 12); // Gun barrel
    }
};

// --- Player Car Class ---

var Car = function(x, y) {
    CarBase.call(this, x, y);
    this.maxSpeed = 16;
};
Car.prototype = Object.create(CarBase.prototype);

Car.prototype.update = function() {
    var boost = (keys[SHIFT] || keys[90]);
    
    // Control Mapping: Arrow Keys OR WASD
    var up = keys[UP] || keys[87];    // W
    var down = keys[DOWN] || keys[83]; // S
    var left = keys[LEFT] || keys[65]; // A
    var right = keys[RIGHT] || keys[68]; // D
    
    // Shooting
    if (this.gunTime > 0 && keys[32] && frameCount % 5 === 0) { 
        bullets.push(new Bullet(this.x, this.y, this.angle, this));
    }
    
    this.physicsUpdate(up, down, left, right, boost);
};

Car.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.angle);
    
    this.drawVisuals();
    
    
    
    // Body
    fill(200, 50, 50); 
   
    strokeWeight(1);
    rect(0, 0, this.w, this.h, 5);
    
    
    // Spoiler
    fill(180, 40, 40);
    stroke(100, 0, 0);
    strokeWeight(1);
    rect(0, 14, 22, 6, 2);
    
    // Windows
    fill(50, 50, 100);
    rect(0, -6, 16, 8, 2);
    rect(0, 5, 16, 6, 2);
    
    popMatrix();
};

// --- Enemy Class ---

var Enemy = function(x, y) {
    CarBase.call(this, x, y);
    this.maxSpeed = 15.5 + random(2.5); // Increased speed for aggression
    this.turnSpeed = 4.0; // Sharper turning
    this.health = 40; 
    
    this.r = random(50, 255);
    this.g = random(50, 255);
    this.b = random(50, 255);
    this.target = null;
    this.targetType = 'car';
    this.changeTargetTimer = 0;
    this.reverseTimer = 0;
    
    this.stuckTimer = 0;
    this.lastX = x;
    this.lastY = y;
    this.stuckDir = 1;
};
Enemy.prototype = Object.create(CarBase.prototype);

Enemy.prototype.findBestTarget = function() {
    // STRICT AI: Only target the player
    if (!gameOver) {
        this.target = car;
        this.targetType = 'attack';
    } else {
        this.target = null;
    }
};

Enemy.prototype.update = function() {
    if (this.dead) { return; }
    
    // --- 1. Smart Wall Avoidance ---
    // Cast rays to detect walls before hitting them
    var lookAhead = 120;
    var fx = sin(this.angle);
    var fy = -cos(this.angle);
    
    // Center ray
    var cx = this.x + fx * lookAhead;
    var cy = this.y + fy * lookAhead;
    
    // Angled rays (Left/Right) for corner detection
    var leftAng = this.angle - 0.6;
    var lx = this.x + sin(leftAng) * lookAhead;
    var ly = this.y - cos(leftAng) * lookAhead;
    
    var rightAng = this.angle + 0.6;
    var rx = this.x + sin(rightAng) * lookAhead;
    var ry = this.y - cos(rightAng) * lookAhead;

    var wallLeft = (lx < 50 || lx > MAP_WIDTH * TILE_SIZE - 50 || ly < 50 || ly > MAP_HEIGHT * TILE_SIZE - 50);
    var wallRight = (rx < 50 || rx > MAP_WIDTH * TILE_SIZE - 50 || ry < 50 || ry > MAP_HEIGHT * TILE_SIZE - 50);
    var wallCenter = (cx < 50 || cx > MAP_WIDTH * TILE_SIZE - 50 || cy < 50 || cy > MAP_HEIGHT * TILE_SIZE - 50);

    var avoidanceTurn = 0;
    if (wallCenter || wallLeft || wallRight) {
        // Smart steering: Turn away from the blocked side
        if (wallLeft && !wallRight) { avoidanceTurn = 1.0; } // Turn Right
        else if (wallRight && !wallLeft) { avoidanceTurn = -1.0; } // Turn Left
        else if (wallCenter) { avoidanceTurn = (random(1) < 0.5 ? 1 : -1); } // Panic turn
    }
                   
    // Backup Stuck Logic (Reverse if actually physically blocked)
    if (frameCount % 30 === 0) {
        var distMoved = dist(this.x, this.y, this.lastX, this.lastY);
        if (distMoved < 15 && this.reverseTimer === 0) { 
            this.reverseTimer = 45; 
            this.stuckDir = random(1) < 0.5 ? -1 : 1;
        }
        this.lastX = this.x;
        this.lastY = this.y;
    }
    
    if (this.reverseTimer > 0) {
        this.reverseTimer--;
        var steerUnstick = (this.stuckDir === -1);
        this.physicsUpdate(false, true, steerUnstick, !steerUnstick, false);
        return; 
    }

    // --- 2. Targeting ---
    if (!this.target || this.target.dead) { this.findBestTarget(); }
    
    if (!this.target) {
        // Patrol/Wander if player is dead
        this.physicsUpdate(true, false, (avoidanceTurn < 0), (avoidanceTurn > 0), false);
        return;
    }
    
    // --- 3. Swarm & Predictive Logic ---
    var distToTarget = dist(this.x, this.y, this.target.x, this.target.y);
    
    // Prediction: Intercept where the player is GOING to be
    var timeToIntercept = constrain(distToTarget / 18, 0, 40); 
    var destX = this.target.x + this.target.vx * timeToIntercept;
    var destY = this.target.y + this.target.vy * timeToIntercept;
    
    // Separation Force: Don't crash into other enemies
    for (var i = 0; i < enemies.length; i++) {
        var other = enemies[i];
        if (other !== this && !other.dead) {
            var d = dist(this.x, this.y, other.x, other.y);
            if (d < 70) { // Reduced separation distance for tighter swarms
                // Vector pointing away from neighbor
                var pushX = this.x - other.x;
                var pushY = this.y - other.y;
                // Add to destination to naturally steer around them
                destX += pushX * 2.5;
                destY += pushY * 2.5;
            }
        }
    }
    
    var dx = destX - this.x;
    var dy = destY - this.y;
    
    var desiredAngle = atan2(dy, dx) + PI/2;
    var diff = desiredAngle - this.angle;
    while (diff > PI) { diff -= TWO_PI; }
    while (diff < -PI) { diff += TWO_PI; }
    
    // Override steering if wall avoidance is active
    if (avoidanceTurn !== 0) {
        if (avoidanceTurn > 0) {
             diff = 0.5; // Force Right
        } else {
             diff = -0.5; // Force Left
        }
    }
    
    // Steering Controls
    var steerLeft = diff < -0.05;
    var steerRight = diff > 0.05;
    var throttle = true;
    var brake = false;
    var boost = false;
    
    // Smart Cornering: Slow down for sharp turns
    if (abs(diff) > 0.6) {
        throttle = false;
        if (abs(diff) > 1.0) { brake = true; }
    }
    
    // Combat Logic
    if (distToTarget < 900) {
        // Shooting Logic: Check alignment to REAL target (ignoring separation)
        var realAngle = atan2(this.target.y - this.y, this.target.x - this.x) + PI/2;
        var shootDiff = realAngle - this.angle;
        while (shootDiff > PI) { shootDiff -= TWO_PI; }
        while (shootDiff < -PI) { shootDiff += TWO_PI; }

        if (this.gunTime > 0 && abs(shootDiff) < 0.3 && frameCount % 4 === 0) {
            bullets.push(new Bullet(this.x, this.y, this.angle, this));
        }
        
        // Ramming: If close and aligned, use Boost
        if (abs(diff) < 0.35 && distToTarget > 80) { boost = true; }
    } 
    
    // Aggressive Chase: Boost if falling behind
    if (distToTarget > 400 && abs(diff) < 0.5) { boost = true; }
    
    this.physicsUpdate(throttle, brake, steerLeft, steerRight, boost);
    
    // --- Collisions ---
    if (dist(this.x, this.y, car.x, car.y) < 30) { this.resolveCollision(car); }
    
    for (var i = 0; i < enemies.length; i++) {
        var other = enemies[i];
        if (other !== this && !other.dead) {
            if (dist(this.x, this.y, other.x, other.y) < 30) { this.resolveCollision(other); }
        }
    }
};

Enemy.prototype.resolveCollision = function(other) {
    var angle = atan2(other.y - this.y, other.x - this.x);
    var force = 10;
    
    this.vx -= cos(angle) * force * 0.5;
    this.vy -= sin(angle) * force * 0.5;
    other.vx += cos(angle) * force * 0.5;
    other.vy += sin(angle) * force * 0.5;
    
    var impact = dist(0, 0, this.vx - other.vx, this.vy - other.vy);
    var damage = impact * 2;
    
    // Shield Logic
    var thisDmg = damage;
    var otherDmg = damage;
    if (this.shieldTime > 0) { thisDmg = 0; }
    if (other.shieldTime > 0) { otherDmg = 0; }
    
    this.takeDamage(thisDmg);
    if (other === car) {
        car.health -= otherDmg;
    } else {
        other.takeDamage(otherDmg);
    }
    
    particles.push(new Particle((this.x+other.x)/2, (this.y+other.y)/2, 0, 'debris'));
};

Enemy.prototype.takeDamage = function(amt) {
    this.health -= amt;
    if (this.health <= 0) {
        this.dead = true;
        if (dist(this.x, this.y, car.x, car.y) < 300) {
             score += 100;
             enemiesDestroyed++;
        }
        
        for (var i=0; i<10; i++) {
            particles.push(new Particle(this.x, this.y, random(TWO_PI), 'fire'));
        }
        
        if (random(1) < 0.6) {
            powerups.push(new Powerup(this.x, this.y));
        }
    }
};

Enemy.prototype.draw = function() {
    if (this.dead) { return; }
    
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.angle);
    
    this.drawVisuals();
    
    noStroke();
    fill(0, 0, 0, 80);
    rectMode(CENTER);
    rect(3, 3, this.w, this.h, 5);
    
    fill(this.r, this.g, this.b); 
    stroke(0);
    strokeWeight(1);
    rect(0, 0, this.w, this.h, 5);
    
    fill(50, 50, 100);
    rect(0, -6, 16, 8, 2); 
    rect(0, 8, 16, 6, 2); 
    
    popMatrix();
    
    fill(255, 0, 0);
    rect(this.x, this.y - 30, 30, 4);
    fill(0, 255, 0);
    rect(this.x - 15 + (15 * (this.health/40)), this.y - 30, 30 * (this.health/40), 4);
    
    // Debug Target Line (Optional, commented out)
    /*
    if (this.target) {
        stroke(255, 0, 0, 100);
        line(this.x, this.y, this.target.x, this.target.y);
    }
    */
};

// ---------------------------------------------------------
// 3. Game Management Functions
// ---------------------------------------------------------

var generateMap = function() {
    for (var x = 0; x < MAP_WIDTH; x++) {
        worldMap[x] = [];
        for (var y = 0; y < MAP_HEIGHT; y++) {
            worldMap[x][y] = 0; 
        }
    }
};

var spawnEnemy = function() {
    var safe = false;
    var ex, ey;
    var attempts = 0;
    while (!safe && attempts < 100) {
        ex = random(100, MAP_WIDTH * TILE_SIZE - 100);
        ey = random(100, MAP_HEIGHT * TILE_SIZE - 100);
        
        if (dist(ex, ey, car.x, car.y) > 600) {
             safe = true;
        }
        attempts++;
    }
    if (safe) {
        enemies.push(new Enemy(ex, ey));
    }
};

var restartGame = function() {
    car = new Car(MAP_WIDTH*TILE_SIZE/2, MAP_HEIGHT*TILE_SIZE/2);
    enemies = [];
    powerups = [];
    bullets = [];
    particles = [];
    skidmarks = [];
    score = 0;
    gameOver = false;
    enemiesDestroyed = 0;
    survivalTime = 0;
    
    for(var i=0; i<6; i++) { spawnEnemy(); }
};

// ---------------------------------------------------------
// 4. Input Handling
// ---------------------------------------------------------

var keyPressed = function() {
    keys[keyCode] = true;
    if (gameOver && (key.toString() === ' ' || keyCode === 32)) {
        restartGame();
    }
};

var keyReleased = function() {
    keys[keyCode] = false;
};

// ---------------------------------------------------------
// 5. Initialization
// ---------------------------------------------------------

generateMap();
restartGame();

// ---------------------------------------------------------
// 6. Main Loop
// ---------------------------------------------------------

var draw = function() {
    
    if (gameOver) {
        background(20, 20, 20);
        textAlign(CENTER, CENTER);
        fill(255, 50, 50);
        textSize(40);
        text("DESTROYED", width/2, height/2 - 40);
        
        fill(255);
        textSize(20);
        text("Score: " + score, width/2, height/2 + 10);
        text("Takedowns: " + enemiesDestroyed, width/2, height/2 + 35);
        text("Press SPACE to Restart", width/2, height/2 + 80);
        return;
    }
    
    if (frameCount % 60 === 0) {
        survivalTime++;
        score += 10;
        
        if (random(1) < 0.2) {
             var px = random(100, MAP_WIDTH * TILE_SIZE - 100);
             var py = random(100, MAP_HEIGHT * TILE_SIZE - 100);
             powerups.push(new Powerup(px, py));
        }
        
        if (enemies.length < 10 + floor(survivalTime/10)) {
            spawnEnemy();
        }
    }
    
    if (car.health <= 0) {
        gameOver = true;
        for(var i=0; i<20; i++) {
            particles.push(new Particle(car.x, car.y, random(TWO_PI), 'fire'));
        }
    }

    // 1. Updates
    car.update();
    
    for (var i = bullets.length - 1; i >= 0; i--) {
        bullets[i].update();
        if (bullets[i].dead) { bullets.splice(i, 1); }
    }
    
    for (var i = enemies.length - 1; i >= 0; i--) {
        enemies[i].update();
        if (enemies[i].dead) { enemies.splice(i, 1); }
    }
    
    for (var i = powerups.length - 1; i >= 0; i--) {
        powerups[i].update();
        if (powerups[i].collected) { powerups.splice(i, 1); }
    }
    
    for (var i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        if (particles[i].life <= 0) { particles.splice(i, 1); }
    }
    
    for (var i = skidmarks.length - 1; i >= 0; i--) {
        if (skidmarks[i].life <= 0) { skidmarks.splice(i, 1); }
    }

    // Camera
    var targetCamX = car.x - width / 2 + (car.vx * 15);
    var targetCamY = car.y - height / 2 + (car.vy * 15);
    cameraX = lerp(cameraX, targetCamX, 0.08);
    cameraY = lerp(cameraY, targetCamY, 0.08);
    cameraX = constrain(cameraX, 0, MAP_WIDTH * TILE_SIZE - width);
    cameraY = constrain(cameraY, 0, MAP_HEIGHT * TILE_SIZE - height);

    // 2. Render
    background(60, 50, 40); 

    pushMatrix();
    translate(-cameraX, -cameraY);

    var startCol = floor(cameraX / TILE_SIZE);
    var endCol = startCol + (width / TILE_SIZE) + 2;
    var startRow = floor(cameraY / TILE_SIZE);
    var endRow = startRow + (height / TILE_SIZE) + 2;
    
    stroke(55, 45, 35);
    strokeWeight(2);
    for (var x = startCol; x <= endCol; x++) {
        for (var y = startRow; y <= endRow; y++) {
            line(x*TILE_SIZE, y*TILE_SIZE, x*TILE_SIZE, (y+1)*TILE_SIZE);
            line(x*TILE_SIZE, y*TILE_SIZE, (x+1)*TILE_SIZE, y*TILE_SIZE);
            
            if ((x+y)%7 === 0) {
                noStroke();
                fill(50, 40, 30);
                rect(x*TILE_SIZE + 50, y*TILE_SIZE + 50, 10, 10);
                stroke(55, 45, 35);
            }
        }
    }
    
    noFill();
    stroke(255, 0, 0);
    strokeWeight(5);
    rectMode(CORNER);
    rect(0, 0, MAP_WIDTH * TILE_SIZE, MAP_HEIGHT * TILE_SIZE);
    
    for (var i = 0; i < skidmarks.length; i++) { skidmarks[i].draw(); }
    for (var i = 0; i < particles.length; i++) { particles[i].draw(); }
    for (var i = 0; i < powerups.length; i++) { powerups[i].draw(); }
    for (var i = 0; i < bullets.length; i++) { bullets[i].draw(); } 

    var renderList = [];
    renderList.push({type: 'car', y: car.y, obj: car});
    
    for (var i = 0; i < enemies.length; i++) {
        renderList.push({type: 'enemy', y: enemies[i].y, obj: enemies[i]});
    }

    renderList.sort(function(a, b) { return a.y - b.y; });
    
    for (var i = 0; i < renderList.length; i++) {
        renderList[i].obj.draw();
    }

    popMatrix();

    // 3. UI Overlay
    fill(0, 0, 0, 150);
    rectMode(CORNER);
    rect(10, 10, 180, 120, 5); 
    
    fill(255);
    textSize(14);
    textAlign(LEFT, BASELINE);
    text("Score: " + score, 20, 30);
    text("Enemies Alive: " + enemies.length, 20, 50);
    
    text("Health:", 20, 70);
    noStroke();
    fill(100, 0, 0);
    rect(70, 60, 100, 10);
    fill(255, 0, 0);
    rect(70, 60, 100 * (car.health/100), 10);
    
    var yOff = 90;
    if (car.gunTime > 0) {
        fill(255, 100, 100);
        text("GUN: " + ceil(car.gunTime/60) + "s", 20, yOff);
        yOff += 20;
    }
    if (car.infiniteNitroTime > 0) {
        fill(100, 200, 255);
        text("INF NITRO: " + ceil(car.infiniteNitroTime/60) + "s", 20, yOff);
        yOff += 20;
    }
    if (car.shieldTime > 0) {
        fill(255, 200, 0);
        text("SHIELD: " + ceil(car.shieldTime/60) + "s", 20, yOff);
    }
    
    var mmSize = 100;
    var mmScale = 0.5; 
    pushMatrix();
    translate(width - mmSize - 10, 10);
    fill(0, 0, 0, 200);
    stroke(255);
    strokeWeight(1);
    rect(0, 0, mmSize, mmSize);
    
    noStroke();
    
    var scaleMap = mmSize / (MAP_WIDTH * TILE_SIZE);
    
    fill(255, 100, 0);
    for (var i=0; i<enemies.length; i++) {
        ellipse(enemies[i].x * scaleMap, enemies[i].y * scaleMap, 3, 3);
    }
    
    fill(0, 255, 255);
    for (var i=0; i<powerups.length; i++) {
        ellipse(powerups[i].x * scaleMap, powerups[i].y * scaleMap, 2, 2);
    }
    
    fill(255, 255, 255);
    ellipse(car.x * scaleMap, car.y * scaleMap, 4, 4);
    
    popMatrix();
};
