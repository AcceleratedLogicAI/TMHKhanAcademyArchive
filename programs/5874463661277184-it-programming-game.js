var playerX = 50;
var playerY = 350;
var ballX = 50;
var ballY = 340;
var ballSize = 10;
var holeX, holeY, holeSize = 15;
var shotPower = 0;
var shotAngle = 0;
var isMoving = false;
var shots = 0;
var level = 1;
var obstacles = [];
var maxLevels = 3;
var gameWon = false;
var levelTransition = false;
var scores = [];

var resetBall = function() {
    ballX = playerX;
    ballY = playerY - 10;
    isMoving = false;
    shotPower = 0;
};

var generateHole = function() {
    holeX = random(100, 350);
    holeY = random(50, 300);
};

var generateObstacles = function() {
    obstacles = [];
    for (var i = 0; i < level + 1; i++) {
        obstacles.push({
            x: random(50, 350),
            y: random(50, 350),
            size: random(20, 50),
            speed: random(1, 3),
            direction: random(1, 4) // 1: left, 2: right, 3: up, 4: down
        });
    }
};

var drawPlayer = function() {
    fill(255, 0, 0);
    ellipse(playerX, playerY, 20, 20);
};

var drawBall = function() {
    fill(255, 255, 255);
    ellipse(ballX, ballY, ballSize, ballSize);
};

var drawHole = function() {
    fill(0, 0, 0);
    ellipse(holeX, holeY, holeSize, holeSize);
};

var moveObstacles = function() {
    for (var i = 0; i < obstacles.length; i++) {
        var obstacle = obstacles[i];
        switch(obstacle.direction) {
            case 1: // left
                obstacle.x -= obstacle.speed;
                
                break;
            case 2: // right
                obstacle.x += obstacle.speed;
               
                break;
            case 3: // up
                obstacle.y -= obstacle.speed;
                
                break;
            case 4: // down
                obstacle.y += obstacle.speed;
                
                break;
        }
    }
};

var drawObstacles = function() {
    fill(184, 149, 123);
    for (var i = 0; i < obstacles.length; i++) {
        var obstacle = obstacles[i];
        ellipse(obstacle.x, obstacle.y, obstacle.size+10, obstacle.size);
    }
};

var moveBall = function() {
    ballX += shotPower * cos(shotAngle);
    ballY += shotPower * sin(shotAngle);
    shotPower *= 0.95; // Friction
    
    for (var i = 0; i < obstacles.length; i++) {
        var obstacle = obstacles[i];
        if (ballX > obstacle.x && ballX < obstacle.x + obstacle.size &&
            ballY > obstacle.y && ballY < obstacle.y + obstacle.size) {
            shotPower = 0;
            isMoving = false;
        }
    }
    
    if (shotPower < 0.1) {
        isMoving = false;
    }
};

var checkCollision = function() {
    if (dist(ballX, ballY, holeX, holeY) < (ballSize + holeSize) / 2) {
        scores.push(shots);
        level++;
        if (level > maxLevels) {
            gameWon = true;
            noLoop();
        } else {
            levelTransition = true;
            resetBall();
            {
                generateHole();
                generateObstacles();
                shots = 0;
                levelTransition = false;
            } 
        }
    }
};

var drawPowerMeter = function() {
    fill(255, 0, 0);
    rect(10, 10, shotPower * 10, 20);
    noFill();
    rect(10, 10, 100, 20);
};

var drawScores = function() {
    fill(0);
    textSize(12);
    text("Shots: " + shots, 10, 390);
    text("Level: " + level, 10, 370);
    for (var i = 0; i < scores.length; i++) {
        text("Level " + (i + 1) + ": " + scores[i] + " shots", 300, 20 + i * 20);
    }
};

generateHole();
generateObstacles();

draw = function() {
    background(0, 200, 0);
    drawPlayer();
    drawBall();
    drawHole();
    drawObstacles();
    moveObstacles();
    
    if (isMoving) {
        moveBall();
    }
    
    if (!levelTransition) {
        checkCollision();
    }
    
    drawPowerMeter();
    drawScores();
    
    if (gameWon) {
        textSize(32);
        fill(0, 255, 0);
        text("You Win!", 150, 200);
    }
};

mousePressed = function() {
    if (!isMoving && !levelTransition && level <= maxLevels) {
        shotAngle = atan2(mouseY - ballY, mouseX - ballX);
        shotPower = constrain(dist(mouseX, mouseY, ballX, ballY) / 10, 0, 10);
        isMoving = true;
        shots++;
    }
};