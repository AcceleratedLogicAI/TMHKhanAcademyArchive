
rectMode(CENTER);
textAlign(CENTER, CENTER);
var timerSettings = [30, 45, 60];
var selectedTime = 0;
var timerMode = "down"; // "down" or "up"
var elapsedTime = 0;


var titleTimer = 0;
var titleScale = 0;
var titleDone = false;


var scenes = ["title", "info", "game", "win", "lose"];
var scene = "title";

var GRID = 5;
var CELL = 80;
var grid = [];
var shapes = ["☻", "♥", "♦", "♣", "♠", "•", "♪", "♫", "☼", "→", "←", "↕", "↑", "↓", "↔", "!", "#", "$", "%", "&", "(", ")", "*", "+", ",", "-", "/", ":", ";", "<", "=", "?", "@", "[", "]", "}", "~", "{"];

var currentPiece = null;
var infoButtons = [];

var timer = 30;
var startTime = 0;

var particles = [];

var stars = [[], [], 650, 155, 3];
for (var i = 0; i < 5; i++) {
    stars[0].push(floor(random(40, width - 40)));
    stars[1].push(stars[2] + i * stars[3]);
}

var drawParticles = function() {
    for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        ellipse(p.x, p.y, 6, 6);
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    }
};
var buildInfoButtons = function () {
    infoButtons = [];

    // Timer buttons
    for (var i = 0; i < timerSettings.length; i++) {
        infoButtons.push({
            x: width / 2 - 100 + i * 100,
            y: height / 2 + 40,
            w: 80,
            h: 40,
            value: i
        });
    }
    
    // Count Up / Down toggle button
    infoButtons.push({
        x: width / 2 + 180,
        y: height / 2 + 120,
        w: 120,
        h: 60,
        toggle: true
    });
    
    // Start button
    infoButtons.push({
        x: width / 2,
        y: height / 2 + 120,
        w: 160,
        h: 50,
        start: true
    });
    
    
    
    
    
};

var drawShape = function (symbol, x, y, size, col) {
    pushStyle();

    fill(col);
    textSize(size);
    text(symbol, x, y);

    popStyle();
};
var pickNextPiece = function () {
    var remaining = [];
    for (var i = 0; i < grid.length; i++) {
        if (!grid[i].filled) {
            remaining.push(grid[i].selectedShape);
        }
    }
    currentPiece = remaining.length > 0 ?
        remaining[floor(random(remaining.length))] : null;
};
var explodeShapes = function () {
    for (var i = 0; i < grid.length; i++) {
        if (grid[i].filled) {
            for (var p = 0; p < 10; p++) {
                particles.push({
                    x: grid[i].x + CELL/2,
                    y: grid[i].y + CELL/2,
                    vx: random(-3, 3),
                    vy: random(-3, 3),
                    life: 60
                });
            }
        }
    }
};


var Space = function (x, y, shape) {
    this.x = x;
    this.y = y;
    this.selectedShape = shape;
    this.filled = false;
};
Space.prototype.draw = function () {
    stroke(0);
    fill(107, 161, 255);
    rect(this.x, this.y, CELL, CELL);

    var shapeColor;

    if (this.filled) {
        fill(255, 255, 0); // box fill
        shapeColor = color(255, 255, 0); // shape fill
    } else {
        noFill();
        shapeColor = color(0); // black shape
    }

    drawShape(
        this.selectedShape,
        this.x + CELL / 2,
        this.y + CELL / 2,
        CELL * 0.6,
        shapeColor
    );
};

Space.prototype.contains = function (mx, my) {
    return (
        mx > this.x &&
        mx < this.x + CELL &&
        my > this.y &&
        my < this.y + CELL
    );
};
var fadeLines = [[], [], [], [], 300, []];
for (var i = 0; i < 3; i++) {
    fadeLines[0].push(width/2 + 
    floor(random(-fadeLines[4], fadeLines[4])));
    fadeLines[1].push(floor(random(-15, 15)));
    fadeLines[3].push(random(1, 3));
    fadeLines[2].push(-100 + i * 300);
    fadeLines[5].push(floor(random(3, 12)));
    
}
var runFadeLines = function() {
    noStroke();
    for (var i = 0; i < fadeLines[0].length; i++) {
        pushMatrix();
        translate(fadeLines[0][i], height/2);
        rotate(fadeLines[1][i]);
        fill(253, 255, 224, fadeLines[2][i]);
        rect(0, 0, fadeLines[5][i], height * 2);
        popMatrix();
        fadeLines[2][i] += fadeLines[3][i];
        
        if (fadeLines[2][i] > 155) {
            fadeLines[2][i] = 155;
            fadeLines[3][i] *= -1;
        } else if (fadeLines[2][i] < 0) {
            fadeLines[0][i] = width/2 + floor(random(-fadeLines[4], fadeLines[4]));
            fadeLines[1][i] = floor(random(-15, 15));
            fadeLines[2][i] = 0;
            fadeLines[3][i] *= -1;
            
        }

        
    }
};

var initGame = function () {
    grid = [];
    particles = [];

    startTime = millis();
    elapsedTime = 0;

    if (timerMode === "down") {
        timer = timerSettings[selectedTime];
    }

    scene = "game";

    var pool = shapes.slice(0);
    for (var r = 0; r < GRID; r++) {
        for (var c = 0; c < GRID; c++) {
            var index = floor(random(pool.length));
            var s = pool[index];
            pool.splice(index, 1);

            grid.push(new Space(
                c * CELL + 100,
                r * CELL + 100,
                s
            ));
        }
    }

    pickNextPiece();
};

var updateTimer = function () {
    elapsedTime = floor((millis() - startTime) / 1000);

    if (timerMode === "down") {
        timer = max(0, timerSettings[selectedTime] - elapsedTime);

        if (timer === 0) {
            explodeShapes();
            scene = "lose";
        }
    } else {
        timer = elapsedTime; // count UP
    }
};



var drawGrid = function () {
    for (var i = 0; i < grid.length; i++) {
        grid[i].draw();
    }
};



var kaboom = function() {
    this.spawns = [[50, 50], []];
    
    for (var i = 0; i < 10; i++) {
        this.spawns[1].push([30, 50 + i * 50]);
    }
    this.spawnTimeArr = [0, 10];
    
    this.spawnParticles = function() {
        var t = this.spawnTimeArr;
        if (t[0] === 0) {
        var chosen = floor(random(this.spawns[1].length));
        this.spawns[0][0] = this.spawns[1][chosen][0];
        this.spawns[0][1] = this.spawns[1][chosen][1];
        var nx = this.spawns[0][0];
        var ny = this.spawns[0][1];
        for (var p = 0; p < 20; p++) {
            particles.push({x: nx, y: ny,
                vx: random(-1, 3), vy: random(-3, 3),
                life: 60});
                
            particles.push({x: nx + 530, y: ny,
                vx: random(-3, 1), vy: random(-3, 3),
                life: 60});
                
            }
            t[0] = t[1];
            
        }
        t[0] = max(t[0] - 1, 0);
    };
    
    this.draw = function() {
        
        fill(255, 0, 0);
        drawParticles();
    };
    this.update = function() {
        if (titleDone) {
            this.spawnParticles();
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var sploooosh = new kaboom();


var makeExplosionsTitle = function() {
    if (true) {
        sploooosh.run();
    }
};

var drawTitle = function () {
    titleTimer++;
    // ---- Background ----
    background(18, 18, 166);
    textSize(120);
    fill(255, 255, 255);
    for (var i = 0; i < stars[1].length; i++) {
        var m = "★";
        text(m, stars[0][i], stars[1][i]);
        if (titleDone) {
            stars[0][i] += sin(frameCount * 2) * 5;
            stars[1][i]-= stars[4];
            if (stars[1][i] < -100) {
                stars[1][i] = height + 100;
                stars[0][i] = floor(random(0, width));
            }
        }
    }
    makeExplosionsTitle();
    
    fill(252, 207, 25);
    noStroke();
    for (var i = 0; i < 3; i++) {
        pushMatrix();
        translate(width/2, -22 + height/2 + i * 40);
        rotate(10);
        rect(0, 0, width + 30, 20);
        popMatrix();
    }
    // ---- Board Shake ----
    var r = [0, 0];
    if (frameCount > 180) {
        r[0] = floor(random(-3, 3));
        r[1] = floor(random(-3, 3));
    }

    pushMatrix();
    translate(35 + r[0], 35 + r[1]);
    textSize(63);
    // Draw fake board preview
    for (var r = 0; r < GRID; r++) {
        for (var c = 0; c < GRID; c++) {
            fill(60, 80, 120);
            stroke(0);
            pushMatrix();
            translate(c * CELL + 100,
                r * CELL + 100);
            rect(
                0, 0,
                CELL,
                CELL
            );
            fill(0, 0, 0);
            if ((r + c) % 3 === 0) {
                if (titleTimer < 180) {
                    fill(255, 255, 23);
                } else {
                    fill(255, 0, 0);
                }
                
            }
            text(shapes[r + c * 5], 0, -9);
            popMatrix();
        }
    }
    popMatrix();

    // ---- Countdown Phase ----
    if (titleTimer < 180) {
        fill(255);
        textSize(96);

        var count = 3 - floor(titleTimer / 60);
        text(count, width / 2, height / 2);
    }

    // ---- Title Slam Phase ----
    if (titleTimer >= 180) {
        titleScale = min(titleScale + 6, 80);
        titleDone = true;

        pushMatrix();
        translate(width / 2, -90 + height / 2 - 40);

        // Rounded rectangle
        rectMode(CENTER);
        fill(255, 230, 50);
        stroke(0);
        rect(0, 0, titleScale * 7, titleScale * 1.2, 20);
        
        textSize(titleScale);

        // Title text
        fill(0, 0, 0);
        text("PERFECTION", 0, 0);
        
        fill(200, 30, 30);
        text("PERFECTION", 0, 4);

        popMatrix();

        // Start prompt
        fill(255);
        textSize(20);
        if (frameCount % 60 < 30) {
            text("CLICK TO START", width / 2, height / 2 + 120);
        }
    }
};

var drawInfo = function () {
    rectMode(CENTER);

    // Background
    background(30, 60, 160);
    runFadeLines();

    // Soft animated shapes
    noStroke();
    for (var i = 0; i < 40; i++) {
        fill(255, 255, 255, 30);
        ellipse(
            (frameCount * 2 + i * 50) % width,
            sin(36 * i + frameCount * 2) * 80 + i * 20,
            20 + sin(33 * i) * 10 % 20,
            20 + sin(33 * i) * 10 % 20
        );
    }

    // ---- Title (shadow pass) ----
    fill(0, 0, 0);
    textSize(48);
    text("HOW TO PLAY", width / 2, 77);

    textSize(18);
    text(
        "Match the CURRENT PIECE to the correct square.\n" +
        "Each shape appears only once.\n" +
        "Fill the entire board before time runs out!",
        width / 2,
        157
    );

    textSize(22);
    text("SELECT TIMER", width / 2, height / 2 - 7);

    // ---- Title (main pass) ----
    fill(0, 230, 255);
    textSize(48);
    text("HOW TO PLAY", width / 2, 80);

    textSize(18);
    text(
        "Match the CURRENT PIECE to the correct square.\n" +
        "Each shape appears only once.\n" +
        "Fill the entire board before time runs out!",
        width / 2,
        160
    );

    textSize(22);
    text("SELECT TIMER", width / 2, height / 2 - 10);

    // ---- Timer buttons (countdown only) ----
    for (var i = 0; i < infoButtons.length; i++) {
        var b = infoButtons[i];

        if (b.start || b.toggle) { continue; }

        stroke(0);

        if (b.value === selectedTime && timerMode === "down") {
            fill(255, 230, 50);
        } else {
            fill(timerMode === "up" ? 150 : 200);
        }

        rect(b.x, b.y, b.w, b.h, 10);

        fill(0);
        textSize(18);
        text(timerSettings[b.value] + "s", b.x, b.y);
    }

    // ---- Count Up / Down toggle ----
    for (var i = 0; i < infoButtons.length; i++) {
        var b = infoButtons[i];
        if (!b.toggle) { continue; }

        stroke(0);
        fill(timerMode === "up" ? color(255, 230, 50) : color(200));
        rect(b.x, b.y, b.w, b.h, 10);

        fill(0);
        textSize(16);
        text(
            timerMode === "up" ? "COUNT UP" : "COUNT DOWN",
            b.x,
            b.y
        );
    }

    // ---- Start button ----
    var startBtn = infoButtons[infoButtons.length - 1];
    fill(50, 220, 80);
    stroke(0);
    rect(startBtn.x, startBtn.y, startBtn.w, startBtn.h, 12);

    fill(0);
    textSize(24);
    text("START", startBtn.x, startBtn.y);
};


var drawGame = function () {
    background(17, 140, 33);
    updateTimer();
    noStroke();
    fill(21, 29, 176);
    quad(50, 150, 100, 100, 100, 500, 50, 550);
    quad(450, 550, 500, 500, 100, 500, 50, 550);
    drawGrid();
    noStroke();
    fill(234, 255, 0);
    ellipse(60, 50, 80, 80);
    rect(50, 0, 20, 6);
    rect(57, 0, 6, 20);
    fill(255, 255, 255);
    ellipse(60, 50, 60, 60);
    var angle = (millis() % 1000) / 1000 * 360;

    fill(255, 0, 0);
    pushMatrix();
    translate(60, 50);
    rotate(-90);
    arc(0, 0, 60, 60, 0, angle);
    popMatrix();
    
    stroke(0, 0, 0);
    pushMatrix();
    translate(60, 50);
    rotate(-90);
    for (var i = 0; i < 60; i++) {
        if (i % 10 === 0) {
            line(19, 0, 30, 0);
        } else if (i % 5 === 0) {
            line(22, 0, 30, 0);
        } else {
            line(26, 0, 30, 0);
        }
        rotate(6);
    }
    popMatrix();
    
    
    
    
    
    fill(0);
    textSize(14);
    text("Time\n" + timer, 60, 48);
    textSize(20);
    fill(0, 0, 0);
    text("Current Piece:", 399, 40);
    
    fill(240, 232, 14);
    text("Current Piece:", 398, 38);
    
    drawShape(currentPiece, mouseX - 2, mouseY, 50, 
    color(0, 0, 0));
    drawShape(currentPiece, mouseX, mouseY, 50, 
    color(244, 255, 43));
    
    drawShape(currentPiece, 520, 40, 30, color(231, 242, 14));
    
    noFill();
    strokeWeight(4);
    stroke(251, 255, 0);
    rect(483, 8, 70, 70);
    strokeWeight(1);
    
};

var drawLose = function () {
    background(0);
    fill(255, 0, 0);
    textSize(60);
    text("TOO SLOW!", width/2, height/2);

    for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        ellipse(p.x, p.y, 4, 4);
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    }
};

var drawWin = function () {
    background(50, 200, 50);

    fill(0);
    textSize(48);
    text("YOU WIN!", width/2, height/2 - 140);

    textSize(32);

    if (timerMode === "down") {
        text(
            "Completed within " + timerSettings[selectedTime] + " seconds",
            width/2,
            300
        );
    } else {
        text(
            "Time: " + elapsedTime + " seconds",
            width/2,
            300
        );
    }

    // encouragement text stays the same
};



draw = function () {
    if (scene === "title") { drawTitle(); }
    if (scene === "info") { drawInfo(); }
    if (scene === "game") { drawGame(); }
    if (scene === "win") { drawWin(); }
    if (scene === "lose") { drawLose(); }
};

mouseClicked = function () {
    if (scene === "title") {
        buildInfoButtons();
        scene = "info";
    }

    else if (scene === "info") {
        for (var i = 0; i < infoButtons.length; i++) {
            var b = infoButtons[i];
    
            if (
                mouseX > b.x - b.w / 2 &&
                mouseX < b.x + b.w / 2 &&
                mouseY > b.y - b.h / 2 &&
                mouseY < b.y + b.h / 2
            ) {
                if (b.start) {
            initGame();
        } 
        else if (b.toggle) {
            timerMode = (timerMode === "down") ? "up" : "down";
        } 
        else {
            selectedTime = b.value;
        }

            }
        }
    }
    
    else if (scene === "win" || scene === "lose") {
        scene = "info";
    }

    else if (scene === "game") {
        for (var i = 0; i < grid.length; i++) {
            var s = grid[i];
            if (!s.filled && s.contains(mouseX, mouseY)) {
                if (s.selectedShape === currentPiece) {
                    s.filled = true;
                    pickNextPiece();
                }
            }
        }

        var win = true;
        for (var j = 0; j < grid.length; j++) {
            if (!grid[j].filled) {
                win = false;
            }
        }
        if (win) {
            scene = "win";
        }
    }

    
};


























