// =====================
// Top-Down Shooter Game
// Processing.js (Khan Academy)
// =====================

// Player variables
var playerX = 200;
var playerY = 200;
var playerSize = 20;
var playerSpeed = 3;

// Bullets
var bullets = [];
var bulletSpeed = 7;

// Enemies
var enemies = [];
var enemySpawnTimer = 0;
var enemySpawnRate = 90; // frames

// Keys
var keys = [];
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

// Helper: distance
var distBetween = function(x1,y1,x2,y2){
    return sqrt((x1-x2)*(x1-x2)+(y1-y2)*(y1-y2));
};

// Bullet constructor
var Bullet = function(x, y, dirX, dirY){
    this.x = x;
    this.y = y;
    this.dx = dirX;
    this.dy = dirY;
};
Bullet.prototype.update = function(){
    this.x += this.dx * bulletSpeed;
    this.y += this.dy * bulletSpeed;
};
Bullet.prototype.draw = function(){
    fill(0,0,0);
    ellipse(this.x, this.y, 6, 6);
};

// Enemy constructor
var Enemy = function(x, y){
    this.x = x;
    this.y = y;
    this.size = 20;
};
Enemy.prototype.update = function(){
    var angle = atan2(playerY - this.y, playerX - this.x);
    this.x += cos(angle) * 1.5;
    this.y += sin(angle) * 1.5;
};
Enemy.prototype.draw = function(){
    fill(255,0,0);
    rect(this.x, this.y, this.size, this.size);
};

// Shoot function
var shoot = function(){
    var angle = atan2(mouseY - playerY, mouseX - playerX);
    var dx = cos(angle);
    var dy = sin(angle);
    bullets.push(new Bullet(playerX, playerY, dx, dy));
};

// Main draw loop
draw = function(){
    background(200,200,220);
    
    // Player movement
    if(keys[LEFT]){ playerX -= playerSpeed; }
    if(keys[RIGHT]){ playerX += playerSpeed; }
    if(keys[UP]){ playerY -= playerSpeed; }
    if(keys[DOWN]){ playerY += playerSpeed; }
    
    // Draw player
    fill(0,0,255);
    ellipse(playerX, playerY, playerSize, playerSize);
    
    // Update/draw bullets
    for(var i=bullets.length-1; i>=0; i--){
        bullets[i].update();
        bullets[i].draw();
        if(bullets[i].x < 0 || bullets[i].x > width || bullets[i].y < 0 || bullets[i].y > height){
            bullets.splice(i,1);
        }
    }
    
    // Spawn enemies
    enemySpawnTimer++;
    if(enemySpawnTimer > enemySpawnRate){
        enemySpawnTimer = 0;
        var side = floor(random(4));
        var ex, ey;
        if(side === 0){ ex = 0; ey = random(height); }
        if(side === 1){ ex = width; ey = random(height); }
        if(side === 2){ ex = random(width); ey = 0; }
        if(side === 3){ ex = random(width); ey = height; }
        enemies.push(new Enemy(ex,ey));
    }
    
    // Update/draw enemies
    for(var j=enemies.length-1; j>=0; j--){
        enemies[j].update();
        enemies[j].draw();
        
        // Check collision with bullets
        for(var k=bullets.length-1; k>=0; k--){
            if(distBetween(enemies[j].x,enemies[j].y,bullets[k].x,bullets[k].y) < 15){
                enemies.splice(j,1);
                bullets.splice(k,1);
                break;
            }
        }
        
        // Check collision with player
        if(distBetween(enemies[j].x,enemies[j].y,playerX,playerY) < 20){
            background(0);
            fill(255);
            textSize(40);
            text("GAME OVER", 100, 200);
            noLoop();
        }
    }
};

// Mouse shooting
mouseClicked = function(){
    shoot();
};
