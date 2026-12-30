// Variables
var px = 200;
var py = 200;
var playerSpeed = 3.8;
var bodySize = 60;
var handSize = 22;

var keys = [];

var isPunching = false;
var punchProgress = 0;
var activeHand = 0;
var hasHitTarget = false;

var woodCount = 0;
var stoneCount = 0;
var ammoCount = 0;

var promptMessage = "";
var promptTimer = 0;

var particles = [];

var addParticles = function(x, y, r, g, b, count) {
    for (var p = 0; p < count; p++) {
        particles.push({
            x: x,
            y: y,
            vx: random(-3.5, 3.5),
            vy: random(-3.5, 3.5),
            size: random(4, 9),
            r: r,
            g: g,
            b: b,
            life: 1.0,
            decay: random(0.03, 0.06)
        });
    }
};

// World
var trees = [
    { x: 200, y: -120, r: 85, health: 8, maxHealth: 8, hitTimer: 0 },
    { x: 550, y: 250, r: 90, health: 8, maxHealth: 8, hitTimer: 0 },
    { x: -180, y: 380, r: 80, health: 8, maxHealth: 8, hitTimer: 0 },
    { x: 420, y: 680, r: 95, health: 8, maxHealth: 8, hitTimer: 0 },
    { x: -280, y: -260, r: 85, health: 8, maxHealth: 8, hitTimer: 0 }
];

var rocks = [
    { x: 360, y: 60, r: 58, health: 10, maxHealth: 10, hitTimer: 0 },
    { x: -60, y: -140, r: 62, health: 10, maxHealth: 10, hitTimer: 0 },
    { x: 120, y: 480, r: 52, health: 10, maxHealth: 10, hitTimer: 0 },
    { x: 620, y: 520, r: 68, health: 10, maxHealth: 10, hitTimer: 0 },
    { x: -320, y: 220, r: 58, health: 10, maxHealth: 10, hitTimer: 0 }
];

var bushes = [
    { x: 50, y: 160, r: 75 },
    { x: -220, y: 60, r: 80 },
    { x: 320, y: -220, r: 70 },
    { x: -160, y: -320, r: 85 },
    { x: 480, y: 360, r: 75 }
];

var crates = [
    { x: 130, y: 110, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: -110, y: 260, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 370, y: -90, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: -220, y: -160, s: 72, health: 5, maxHealth: 5, hitTimer: 0 }
];

var ammoCrates = [
    { x: 280, y: 280, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: -50, y: 450, s: 72, health: 5, maxHealth: 5, hitTimer: 0 },
    { x: 450, y: -250, s: 72, health: 5, maxHealth: 5, hitTimer: 0 }
];

// Inputs
keyPressed = function() {
    keys[keyCode] = true;

    if (keyCode === 69 || keyCode === 101) {
        var brokeCrate = false;

        for (var c = crates.length - 1; c >= 0; c--) {
            var cr = crates[c];
            var dCrate = dist(px, py, cr.x, cr.y);

            if (dCrate <= (bodySize / 2) + (cr.s / 2) + 35) {
                woodCount += 10;
                promptMessage = "Destroyed Crate! (+10 Wood)";
                promptTimer = 100;
                addParticles(cr.x, cr.y, 220, 142, 74, 18);
                crates.splice(c, 1);
                brokeCrate = true;
                break;
            }
        }

        if (!brokeCrate) {
            for (var a = ammoCrates.length - 1; a >= 0; a--) {
                var ac = ammoCrates[a];
                var dAmmo = dist(px, py, ac.x, ac.y);

                if (dAmmo <= (bodySize / 2) + (ac.s / 2) + 35) {
                    ammoCount += 15;
                    promptMessage = "Destroyed Ammo Crate! (+15 Ammo)";
                    promptTimer = 100;
                    addParticles(ac.x, ac.y, 46, 180, 90, 18);
                    ammoCrates.splice(a, 1);
                    break;
                }
            }
        }
    }
};

keyReleased = function() {
    keys[keyCode] = false;
};

var drawGround = function() {
    background(102, 142, 66);

    stroke(90, 130, 56);
    strokeWeight(1.5);
    var gridSize = 60;
    for (var gx = -1500; gx <= 1500; gx += gridSize) {
        line(gx, -1500, gx, 1500);
    }
    for (var gy = -1500; gy <= 1500; gy += gridSize) {
        line(-1500, gy, 1500, gy);
    }
};

var drawTree = function(t) {
    pushMatrix();
    translate(t.x, t.y);

    if (t.hitTimer > 0) {
        translate(random(-4, 4), random(-4, 4));
    }

    noStroke();
    fill(0, 0, 0, 35);
    ellipse(8, 12, t.r * 1.8, t.r * 1.8);

    fill(42, 45, 38);
    for (var a = 0; a < 360; a += 36) {
        var ox = cos(a) * (t.r * 0.65);
        var oy = sin(a) * (t.r * 0.65);
        ellipse(ox, oy, t.r * 0.84, t.r * 0.84);
    }
    ellipse(0, 0, t.r * 1.78, t.r * 1.78);

    fill(18, 128, 68);
    for (var a = 0; a < 360; a += 36) {
        var dx = cos(a) * (t.r * 0.65);
        var dy = sin(a) * (t.r * 0.65);
        ellipse(dx, dy, t.r * 0.74, t.r * 0.74);
    }
    ellipse(0, 0, t.r * 1.62, t.r * 1.62);

    fill(38, 168, 88);
    for (var a = 0; a < 360; a += 45) {
        var mx = cos(a) * (t.r * 0.45);
        var my = sin(a) * (t.r * 0.45);
        ellipse(mx, my, t.r * 0.58, t.r * 0.58);
    }
    ellipse(0, 0, t.r * 1.22, t.r * 1.22);

    fill(78, 198, 106);
    for (var a = 0; a < 360; a += 45) {
        var lx = cos(a) * (t.r * 0.25);
        var ly = sin(a) * (t.r * 0.25);
        ellipse(lx, ly, t.r * 0.42, t.r * 0.42);
    }
    ellipse(0, 0, t.r * 0.86, t.r * 0.86);

    popMatrix();
};

var drawRock = function(rk) {
    pushMatrix();
    translate(rk.x, rk.y);

    if (rk.hitTimer > 0) {
        translate(random(-4, 4), random(-4, 4));
    }

    var r = rk.r;

    noStroke();
    fill(0, 0, 0, 35);
    ellipse(6, 10, r * 2.1, r * 2.1);

    stroke(42, 46, 52);
    strokeWeight(10);
    strokeJoin(ROUND);
    fill(112, 132, 153);

    beginShape();
    for (var a = 22.5; a < 360; a += 45) {
        vertex(cos(a) * r, sin(a) * r);
    }
    endShape(CLOSE);

    noStroke();
    fill(78, 96, 116, 180);
    beginShape();
    vertex(cos(22.5) * (r - 6), sin(22.5) * (r - 6));
    vertex(cos(67.5) * (r - 6), sin(67.5) * (r - 6));
    vertex(cos(112.5) * (r - 6), sin(112.5) * (r - 6));
    vertex(cos(157.5) * (r - 6), sin(157.5) * (r - 6));
    vertex(cos(157.5) * (r - 22), sin(157.5) * (r - 22));
    vertex(cos(112.5) * (r - 22), sin(112.5) * (r - 22));
    vertex(cos(67.5) * (r - 22), sin(67.5) * (r - 22));
    vertex(cos(22.5) * (r - 22), sin(22.5) * (r - 22));
    endShape(CLOSE);

    fill(78, 96, 116);
    rect(-r * 0.12, r * 0.38, r * 0.24, r * 0.4, 6);

    ellipse(-r * 0.35, -r * 0.18, r * 0.12, r * 0.12);
    ellipse(-r * 0.2, -r * 0.35, r * 0.11, r * 0.11);
    ellipse(r * 0.32, -r * 0.22, r * 0.1, r * 0.1);
    ellipse(r * 0.18, r * 0.22, r * 0.13, r * 0.13);

    popMatrix();
};

var drawBush = function(b, isInside) {
    pushMatrix();
    translate(b.x, b.y);

    var alphaVal = isInside ? 130 : 255;
    var r = b.r;

    if (!isInside) {
        noStroke();
        fill(0, 0, 0, 30);
        ellipse(6, 10, r * 2.1, r * 2.1);
    }

    stroke(42, 52, 38, alphaVal);
    strokeWeight(8);
    strokeJoin(ROUND);
    fill(132, 198, 76, alphaVal);

    beginShape();
    var lobes = 8;
    for (var a = 0; a < 360; a += 5) {
        var rMod = r + sin(a * lobes) * (r * 0.12);
        vertex(cos(a) * rMod, sin(a) * rMod);
    }
    endShape(CLOSE);

    noStroke();
    fill(168, 218, 92, alphaVal);
    beginShape();
    for (var a = 0; a < 360; a += 5) {
        var rMod = (r * 0.7) + sin(a * lobes) * (r * 0.08);
        vertex(cos(a) * rMod, sin(a) * rMod);
    }
    endShape(CLOSE);

    fill(122, 182, 70, alphaVal);
    beginShape();
    for (var a = 0; a < 360; a += 15) {
        var rMod = (r * 0.22) + sin(a * 8) * (r * 0.04);
        vertex(cos(a) * rMod, sin(a) * rMod);
    }
    endShape(CLOSE);

    popMatrix();
};

var drawCrate = function(c) {
    pushMatrix();
    translate(c.x, c.y);

    if (c.hitTimer > 0) {
        translate(random(-4, 4), random(-4, 4));
    }

    rectMode(CENTER);
    var s = c.s;

    noStroke();
    fill(0, 0, 0, 35);
    rect(5, 8, s * 1.05, s * 1.05, 14);

    stroke(42, 45, 38);
    strokeWeight(8);
    strokeJoin(ROUND);
    fill(228, 155, 92);
    rect(0, 0, s, s, 12);

    noStroke();
    fill(245, 192, 138);
    triangle(-s * 0.5 + 4, -s * 0.5 + 4, -s * 0.5 + 4, -s * 0.2, -s * 0.2, -s * 0.5 + 4);

    fill(198, 118, 60);
    triangle(s * 0.5 - 4, s * 0.5 - 4, s * 0.5 - 4, s * 0.2, s * 0.2, s * 0.5 - 4);

    var inS = s * 0.64;
    stroke(42, 45, 38);
    strokeWeight(5);
    fill(175, 105, 48);
    rect(0, 0, inS, inS, 6);

    pushMatrix();
    rotate(45);
    stroke(42, 45, 38);
    strokeWeight(4);
    fill(225, 150, 85);
    rect(0, 0, inS * 1.22, inS * 0.26, 3);
    popMatrix();

    pushMatrix();
    rotate(-45);
    stroke(42, 45, 38);
    strokeWeight(4);
    fill(210, 138, 75);
    rect(0, 0, inS * 1.22, inS * 0.26, 3);
    popMatrix();

    rectMode(CORNER);
    popMatrix();

    var dPlayer = dist(px, py, c.x, c.y);
    if (dPlayer <= (bodySize / 2) + (c.s / 2) + 35) {
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(13);
        text("[E] Destroy Crate", c.x, c.y - c.s * 0.75 - 4);
    }
};

var drawAmmoCrate = function(c) {
    pushMatrix();
    translate(c.x, c.y);

    if (c.hitTimer > 0) {
        translate(random(-4, 4), random(-4, 4));
    }

    rectMode(CENTER);
    var s = c.s;

    noStroke();
    fill(0, 0, 0, 35);
    rect(5, 8, s * 1.05, s * 1.05, 16);

    stroke(38, 42, 45);
    strokeWeight(8);
    strokeJoin(ROUND);
    fill(52, 56, 58);
    rect(0, 0, s, s, 16);

    var inS = s * 0.72;
    stroke(25, 80, 45);
    strokeWeight(4);
    fill(35, 134, 79);
    rect(0, 0, inS, inS, 6);

    noStroke();
    fill(54, 164, 99);
    triangle(-inS * 0.5 + 2, -inS * 0.5 + 2, -inS * 0.5 + 2, inS * 0.2, inS * 0.2, -inS * 0.5 + 2);

    fill(24, 98, 52);
    triangle(inS * 0.5 - 2, inS * 0.5 - 2, inS * 0.5 - 2, -inS * 0.2, -inS * 0.2, inS * 0.5 - 2);

    fill(35, 134, 79);
    rect(0, 0, inS * 0.76, inS * 0.76, 4);

    noStroke();
    fill(42, 45, 48);
    rect(0, 2, s * 0.28, s * 0.52, 10, 10, 4, 4);

    fill(248, 186, 38);
    triangle(0, -s * 0.16, -s * 0.08, -s * 0.04, s * 0.08, -s * 0.04);

    fill(248, 186, 38);
    rect(0, s * 0.04, s * 0.14, s * 0.12, 2);

    fill(235, 130, 35);
    rect(0, s * 0.15, s * 0.14, s * 0.1, 2);

    rectMode(CORNER);
    popMatrix();

    var dPlayer = dist(px, py, c.x, c.y);
    if (dPlayer <= (bodySize / 2) + (c.s / 2) + 35) {
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(13);
        text("[E] Destroy Crate", c.x, c.y - c.s * 0.75 - 4);
    }
};

var updateAndDrawParticles = function() {
    for (var p = particles.length - 1; p >= 0; p--) {
        var part = particles[p];
        part.x += part.vx;
        part.y += part.vy;
        part.life -= part.decay;

        if (part.life <= 0) {
            particles.splice(p, 1);
        } else {
            noStroke();
            fill(part.r, part.g, part.b, part.life * 255);
            ellipse(part.x, part.y, part.size * part.life, part.size * part.life);
        }
    }
};

// Loop
draw = function() {
    var camX = (width / 2) - px;
    var camY = (height / 2) - py;

    if (keys[87] || keys[119] || keys[38] || keys[UP]) {
        py -= playerSpeed;
    }
    if (keys[83] || keys[115] || keys[40] || keys[DOWN]) {
        py += playerSpeed;
    }
    if (keys[65] || keys[97] || keys[37] || keys[LEFT]) {
        px -= playerSpeed;
    }
    if (keys[68] || keys[100] || keys[39] || keys[RIGHT]) {
        px += playerSpeed;
    }

    for (var i = 0; i < trees.length; i++) {
        var t = trees[i];
        var dTree = dist(px, py, t.x, t.y);
        var minTreeDist = (bodySize / 2) + (t.r * 0.7);

        if (dTree < minTreeDist) {
            var pushAngleT = atan2(py - t.y, px - t.x);
            px = t.x + cos(pushAngleT) * minTreeDist;
            py = t.y + sin(pushAngleT) * minTreeDist;
        }
    }

    for (var j = 0; j < rocks.length; j++) {
        var rk = rocks[j];
        var dRock = dist(px, py, rk.x, rk.y);
        var minRockDist = (bodySize / 2) + (rk.r * 0.8);

        if (dRock < minRockDist) {
            var pushAngleR = atan2(py - rk.y, px - rk.x);
            px = rk.x + cos(pushAngleR) * minRockDist;
            py = rk.y + sin(pushAngleR) * minRockDist;
        }
    }

    for (var c = 0; c < crates.length; c++) {
        var cr = crates[c];
        var dCrate = dist(px, py, cr.x, cr.y);
        var minCrateDist = (bodySize / 2) + (cr.s / 2);

        if (dCrate < minCrateDist) {
            var pushAngleC = atan2(py - cr.y, px - cr.x);
            px = cr.x + cos(pushAngleC) * minCrateDist;
            py = cr.y + sin(pushAngleC) * minCrateDist;
        }
    }

    for (var a = 0; a < ammoCrates.length; a++) {
        var ac = ammoCrates[a];
        var dAmmo = dist(px, py, ac.x, ac.y);
        var minAmmoDist = (bodySize / 2) + (ac.s / 2);

        if (dAmmo < minAmmoDist) {
            var pushAngleA = atan2(py - ac.y, px - ac.x);
            px = ac.x + cos(pushAngleA) * minAmmoDist;
            py = ac.y + sin(pushAngleA) * minAmmoDist;
        }
    }

    if (keys[32] && !isPunching) {
        isPunching = true;
        punchProgress = 0;
        hasHitTarget = false;
        if (activeHand === 0) {
            activeHand = 1;
        } else {
            activeHand = 0;
        }
    }

    var leftOffset = 0;
    var rightOffset = 0;

    if (isPunching) {
        punchProgress += 0.16;
        var punchExtension = sin(punchProgress * 180) * 26;

        if (activeHand === 0) {
            leftOffset = punchExtension;
        } else {
            rightOffset = punchExtension;
        }

        if (punchProgress >= 1) {
            isPunching = false;
            punchProgress = 0;
        }
    }

    var worldMouseX = mouseX - camX;
    var worldMouseY = mouseY - camY;
    var angle = atan2(worldMouseY - py, worldMouseX - px);

    if (isPunching && punchProgress >= 0.3 && punchProgress <= 0.7 && !hasHitTarget) {
        var activeOffset = (activeHand === 0) ? leftOffset : rightOffset;
        var activeHandY = (activeHand === 0) ? -20 : 20;
        var fistLocalX = 20 + activeOffset;

        var fistWorldX = px + cos(angle) * fistLocalX - sin(angle) * activeHandY;
        var fistWorldY = py + sin(angle) * fistLocalX + cos(angle) * activeHandY;

        for (var i = trees.length - 1; i >= 0; i--) {
            var tr = trees[i];
            var fistDistT = dist(fistWorldX, fistWorldY, tr.x, tr.y);

            if (fistDistT <= tr.r + (handSize / 2)) {
                tr.health -= 1;
                tr.hitTimer = 6;
                hasHitTarget = true;
                addParticles(fistWorldX, fistWorldY, 38, 168, 88, 6);

                if (tr.health <= 0) {
                    woodCount += 10;
                    addParticles(tr.x, tr.y, 140, 90, 40, 16);
                    trees.splice(i, 1);
                }
                break;
            }
        }

        if (!hasHitTarget) {
            for (var j = rocks.length - 1; j >= 0; j--) {
                var rkObj = rocks[j];
                var fistDistR = dist(fistWorldX, fistWorldY, rkObj.x, rkObj.y);

                if (fistDistR <= rkObj.r + (handSize / 2)) {
                    rkObj.health -= 1;
                    rkObj.hitTimer = 6;
                    hasHitTarget = true;
                    addParticles(fistWorldX, fistWorldY, 150, 165, 180, 6);

                    if (rkObj.health <= 0) {
                        stoneCount += 10;
                        addParticles(rkObj.x, rkObj.y, 112, 132, 153, 16);
                        rocks.splice(j, 1);
                    }
                    break;
                }
            }
        }

        if (!hasHitTarget) {
            for (var k = crates.length - 1; k >= 0; k--) {
                var crObj = crates[k];
                var fistDistC = dist(fistWorldX, fistWorldY, crObj.x, crObj.y);

                if (fistDistC <= (crObj.s / 2) + (handSize / 2)) {
                    crObj.health -= 1;
                    crObj.hitTimer = 6;
                    hasHitTarget = true;
                    addParticles(fistWorldX, fistWorldY, 229, 162, 93, 6);

                    if (crObj.health <= 0) {
                        woodCount += 10;
                        addParticles(crObj.x, crObj.y, 220, 142, 74, 18);
                        crates.splice(k, 1);
                        promptMessage = "Destroyed Crate! (+10 Wood)";
                        promptTimer = 100;
                    }
                    break;
                }
            }
        }

        if (!hasHitTarget) {
            for (var m = ammoCrates.length - 1; m >= 0; m--) {
                var acObj = ammoCrates[m];
                var fistDistA = dist(fistWorldX, fistWorldY, acObj.x, acObj.y);

                if (fistDistA <= (acObj.s / 2) + (handSize / 2)) {
                    acObj.health -= 1;
                    acObj.hitTimer = 6;
                    hasHitTarget = true;
                    addParticles(fistWorldX, fistWorldY, 46, 180, 90, 6);

                    if (acObj.health <= 0) {
                        ammoCount += 15;
                        addParticles(acObj.x, acObj.y, 46, 180, 90, 18);
                        ammoCrates.splice(m, 1);
                        promptMessage = "Destroyed Ammo Crate! (+15 Ammo)";
                        promptTimer = 100;
                    }
                    break;
                }
            }
        }
    }

    pushMatrix();
    translate(camX, camY);

    drawGround();

    for (var i = 0; i < trees.length; i++) {
        if (trees[i].hitTimer > 0) {
            trees[i].hitTimer--;
        }
        drawTree(trees[i]);
    }

    for (var j = 0; j < rocks.length; j++) {
        if (rocks[j].hitTimer > 0) {
            rocks[j].hitTimer--;
        }
        drawRock(rocks[j]);
    }

    for (var k = 0; k < crates.length; k++) {
        if (crates[k].hitTimer > 0) {
            crates[k].hitTimer--;
        }
        drawCrate(crates[k]);
    }

    for (var m = 0; m < ammoCrates.length; m++) {
        if (ammoCrates[m].hitTimer > 0) {
            ammoCrates[m].hitTimer--;
        }
        drawAmmoCrate(ammoCrates[m]);
    }

    updateAndDrawParticles();

    // Player
    pushMatrix();
    translate(px, py);

    noStroke();
    fill(0, 0, 0, 35);
    ellipse(4, 6, bodySize * 1.1, bodySize * 1.1);

    rotate(angle);

    stroke(42, 45, 38);
    strokeWeight(4);
    fill(248, 203, 128);

    ellipse(20 + leftOffset, -20, handSize, handSize);
    ellipse(20 + rightOffset, 20, handSize, handSize);

    ellipse(0, 0, bodySize, bodySize);

    popMatrix();

    for (var bIdx = 0; bIdx < bushes.length; bIdx++) {
        var b = bushes[bIdx];
        var isPlayerInside = dist(px, py, b.x, b.y) < b.r;
        drawBush(b, isPlayerInside);
    }

    popMatrix();

    // HUD
    noStroke();
    fill(30, 36, 42, 210);
    rect(15, 15, 380, 48, 10);

    fill(235, 160, 80);
    rect(28, 26, 12, 22, 2);
    fill(255, 255, 255);
    textSize(15);
    textAlign(LEFT, CENTER);
    text("Wood: " + woodCount, 48, 38);

    fill(140, 160, 180);
    ellipse(158, 38, 18, 18);
    fill(255, 255, 255);
    text("Stone: " + stoneCount, 174, 38);

    fill(46, 180, 90);
    rect(275, 28, 14, 18, 3);
    fill(255, 255, 255);
    text("Ammo: " + ammoCount, 296, 38);

    fill(255, 255, 255, 190);
    textSize(12);
    textAlign(LEFT, TOP);
    text("WASD: Move | Mouse: Aim | SPACE: Punch | E: Destroy Crate", 20, 70);

    if (promptTimer > 0) {
        promptTimer--;
        fill(30, 36, 42, min(220, promptTimer * 6));
        rect((width / 2) - 140, height - 55, 280, 34, 8);

        fill(255, 235, 150, min(255, promptTimer * 6));
        textAlign(CENTER, CENTER);
        textSize(14);
        text(promptMessage, width / 2, height - 38);
    }
};