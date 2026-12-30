// Use arrow keys or WASD to move
// Every 10 seconds, The Howler gets faster
// Survive as long as possible
// Good Luck

var level = 0;
// Character movement variables
var characterX = -55;
var characterY = 0;
var velocityX = 0;
var velocityY = 0;
var accel = 0.5;
var maxSpeed = 3;
var friction = 0.1;
var time = 0;
var timer = 0;
// Movement flags
var moveUp = false, moveDown = false, moveLeft = false, moveRight = false;

// Flashlight toggle
var lightSetting = "Off";
mouseClicked = function(){
    playSound(getSound("rpg/metal-clink"));
    lightSetting = (lightSetting === "Off") ? "On" : "Off";
};

// Monster setup
var monsterX = 184;
var monsterY = 0;
var monsterSpeed = 0;
var monsterSpeed1 = 0.25;
var monsterVisible = false;
var monsterName = "Faceling";
var monsterColor1 = 92;
var monsterColor2 = 92;
var monsterColor3 = 92;

// Background
var color1 = 235;
var color2 = 218;
var color3 = 132;

// Wall color
var color11 = 209;
var color12 = 188;
var color13 = 81;
draw = function() {
    time += 1;
    timer += 1;
    if(time>600){
    monsterSpeed += monsterSpeed1;
    time = 0;
    }
    noStroke();
    background(color1, color2, color3); // Backrooms tone

    // Movement logic
    if (moveUp) { velocityY -= accel; }
    if (moveDown) { velocityY += accel; }
    if (moveLeft) { velocityX -= accel; }
    if (moveRight) { velocityX += accel; }

    if (!moveLeft && !moveRight) { velocityX *= (1 - friction); }
    if (!moveUp && !moveDown) { velocityY *= (1 - friction); }

    velocityX = constrain(velocityX, -maxSpeed, maxSpeed);
    velocityY = constrain(velocityY, -maxSpeed, maxSpeed);

    // Wall setup
    var wallWidth = 200;
    var wallHeight = 100;
    var spacingX = 260;
    var spacingY = 260;

    fill(color11, color12, color13);

    var cols = ceil(width / spacingX) + 2;
    var rows = ceil(height / spacingY) + 2;

    var offsetX = characterX % spacingX;
    var offsetY = characterY % spacingY;

    var wallRects = [];
    noStroke();
    for (var i = -1; i < cols; i++) {
        for (var j = -1; j < rows; j++) {
            var x = i * spacingX - offsetX;
            var y = j * spacingY - offsetY;
            rect(x, y, wallWidth, wallHeight);
            wallRects.push({x: x, y: y, w: wallWidth, h: wallHeight});
        }
    }

    // Collision detection
    var nextX = characterX + velocityX;
    var nextY = characterY + velocityY;
    var buffer = 15;
    var collided = false;

    for (var i = 0; i < wallRects.length; i++) {
        var wall = wallRects[i];
        var wallX = wall.x + characterX - nextX;
        var wallY = wall.y + characterY - nextY;

        var charX = width / 2;
        var charY = height / 2;

        if (charX + buffer > wallX && charX - buffer < wallX + wall.w &&
            charY + buffer > wallY && charY - buffer < wallY + wall.h) {
            collided = true;
            break;
        }
    }

    if (!collided) {
        characterX = nextX;
        characterY = nextY;
    } else {
        velocityX = 0;
        velocityY = 0;
    }

    // Monster movement toward player
    var dx = characterX - monsterX;
    var dy = characterY - monsterY;
    var distToPlayer = sqrt(dx*dx + dy*dy);

    if (distToPlayer > 1) {
        monsterX += (dx / distToPlayer) * monsterSpeed;
        monsterY += (dy / distToPlayer) * monsterSpeed;
    }

    // Flashlight beam ray tracing
    var angle = atan2(mouseY - height/2, mouseX - width/2);
    var beamLength = 150;
    var beamSpread = radians(2000);
    var rays = 100;

    var originX = width/2 + cos(angle) * 25;
    var originY = height/2 + sin(angle) * 25;

    var beamBlocked = false;
    for (var i = 0; i < wallRects.length; i++) {
        var wall = wallRects[i];
        if (originX > wall.x && originX < wall.x + wall.w &&
            originY > wall.y && originY < wall.y + wall.h) {
            beamBlocked = true;
            break;
        }
    }

    monsterVisible = false;

    if (lightSetting === "On" && !beamBlocked) {
        noStroke();
        beginShape();
        var flicker = noise(frameCount * 0.05) * 80 + 60;
        fill(255, 255, 180, flicker);
        vertex(originX, originY);

        for (var i = 0; i <= rays; i++) {
            var rayAngle = angle - beamSpread/2 + (beamSpread * i / rays);
            var rayX = originX;
            var rayY = originY;

            for (var j = 0; j < beamLength; j++) {
                rayX += cos(rayAngle);
                rayY += sin(rayAngle);

                var hitWall = false;
                for (var k = 0; k < wallRects.length; k++) {
                    var wall = wallRects[k];
                    if (rayX > wall.x && rayX < wall.x + wall.w &&
                        rayY > wall.y && rayY < wall.y + wall.h) {
                        hitWall = true;
                        break;
                    }
                }

                var monsterScreenX = monsterX - characterX + width/2;
                var monsterScreenY = monsterY - characterY + height/2;
                var distToMonster = dist(rayX, rayY, monsterScreenX, monsterScreenY);
                if (distToMonster < 20) {
                    monsterVisible = true;
                }

                if (hitWall) { break; }
            }
            vertex(rayX, rayY);
        }
        endShape(CLOSE);
    }

    // Flashlight graphic
    var flashlightTipX = width/2 + cos(angle) * 25;
    var flashlightTipY = height/2 + sin(angle) * 25;
    var flashlightBlocked = false;

    for (var i = 0; i < wallRects.length; i++) {
        var wall = wallRects[i];
        if (flashlightTipX > wall.x && flashlightTipX < wall.x + wall.w &&
            flashlightTipY > wall.y && flashlightTipY < wall.y + wall.h) {
            flashlightBlocked = true;
            break;
        }
    }

    if (!flashlightBlocked) {
        pushMatrix();
        translate(width/2, height/2);
        rotate(angle);
        rotate(-90);
        translate(-2.5, 22);
        scale(0.1);
        fill(0, 0, 0);
        triangle(25, 11, -25, 100, 75, 100);
        rect(0, -134, 50, 200);
        rect(-25, 100, 100, 50);
        fill(0, 102, 255);
        ellipse(25, 37, 15, 15);
        popMatrix();
    }

    // Draw monster
    var monsterScreenX = monsterX - characterX + width/2;
    var monsterScreenY = monsterY - characterY + height/2;
    var flickerAlpha = noise(frameCount * 0.1) * 80;

    fill(monsterColor1, monsterColor2, monsterColor3, flickerAlpha);
    ellipse(monsterScreenX, monsterScreenY, 40, 40);

    if (monsterVisible) {
        fill(monsterColor1, monsterColor2, monsterColor3);
        ellipse(monsterScreenX, monsterScreenY, 40, 40);
    }

    // Game over if caught
    if (distToPlayer < 30) {
        fill(255, 0, 0);
        textSize(32);
        text("You've been consumed by The " + monsterName, width/2 - 285,height/2-33);
        text("You survived " + round(timer/60) + " secounds", width/2 - 193, height/2+75);
        level ++;
        characterX = -55;
        characterY = 0;
        monsterX = 184;
        monsterY = 0;
        timer = 0;
        time = 0;
        monsterSpeed = 0;
    }
    if (timer>-1){
    textSize(20);
    fill(255, 0, 0);
    text(round(timer/60) + " secounds", 195, 194);
    text("The " + monsterName + "'" + "s speed is " + monsterSpeed, 329, 194);
    }
    // Draw character
    noStroke();
    fill(255, 255, 0);
    ellipse(width/2, height/2, 30, 30);
    if (level === 0){
        monsterSpeed1 = 0.25;
        monsterName = "Faceling";
        monsterColor1 = 91;
        monsterColor2 = 91;
        monsterColor3 = 91;
        color1 = 235;
        color2 = 218;
        color3 = 132;
        color11 = 209;
        color12 = 188;
        color13 = 81;
    }
    if (level === 1){
        monsterSpeed1 = 0.5;
        monsterName = "Smiler";
        monsterColor1 = 255;
        monsterColor2 = 255;
        monsterColor3 = 255;
        color1 = 87;
        color2 = 85;
        color3 = 78;
        color11 = 107;
        color12 = 104;
        color13 = 93;
    }
    if (level === 2){
        monsterSpeed1 = 0.75;
        monsterName = "Duller";
        monsterColor1 = 210;
        monsterColor2 = 210;
        monsterColor3 = 210;
        color1 = 209;
        color2 = 207;
        color3 = 202;
        color11 = 230;
        color12 = 229;
        color13 = 227;
    }
    if (level > 2){
        level = 0;
    }
};
// Key press handlers
keyPressed = function() {
    if (keyCode === UP) { moveUp = true; }
    if (keyCode === DOWN) { moveDown = true; }
    if (keyCode === LEFT) { moveLeft = true; }
    if (keyCode === RIGHT) { moveRight = true; }
    if (key.toString().toLowerCase() === "w"){ moveUp = true; }
    if (key.toString().toLowerCase() === "s"){ moveDown = true; }
    if (key.toString().toLowerCase() === "a"){ moveLeft = true; }
    if (key.toString().toLowerCase() === "d"){ moveRight = true; }
};

keyReleased = function() {
    if (keyCode === UP) { moveUp = false; }
    if (keyCode === DOWN) { moveDown = false; }
    if (keyCode === LEFT) { moveLeft = false; }
    if (keyCode === RIGHT) { moveRight = false; }
    if (key.toString().toLowerCase() === "w"){ moveUp = false; }
    if (key.toString().toLowerCase() === "s"){ moveDown = false; }
    if (key.toString().toLowerCase() === "a"){ moveLeft = false; }
    if (key.toString().toLowerCase() === "d"){ moveRight = false; }
};