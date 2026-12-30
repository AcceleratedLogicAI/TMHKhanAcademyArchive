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

var bullets = [];
var shootCooldown = 0;
var recoil = 0;
var muzzleFlashTimer = 0;

var droppedItems = [];
var inventory = ["Fists"];
var activeSlot = 0;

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

    // Keys 1 to 6 for hotbar switching (Max 6 slots)
    if (keyCode >= 49 && keyCode <= 54) {
        var slotIdx = keyCode - 49;
        if (slotIdx < inventory.length) {
            activeSlot = slotIdx;
        }
    }

    if (keyCode === 69 || keyCode === 101) {
        var pickedUpWeapon = false;

        // First check for nearby dropped weapons (manual pickup with E)
        for (var i = droppedItems.length - 1; i >= 0; i--) {
            var item = droppedItems[i];
            if (item.type !== "ammo" && item.type !== "wood") {
                var dItem = dist(px, py, item.x, item.y);
                if (dItem <= (bodySize / 2) + 35) {
                    if (inventory.length < 6) {
                        inventory.push(item.name || "Glock");
                        promptMessage = "Picked up " + (item.name || "Glock") + "!";
                        promptTimer = 60;
                        addParticles(item.x, item.y, 235, 130, 50, 12);
                        droppedItems.splice(i, 1);
                    } else {
                        promptMessage = "Inventory Full (Max 6)!";
                        promptTimer = 40;
                    }
                    pickedUpWeapon = true;
                    break;
                }
            }
        }

        // If no weapon was picked up, check for crate breaking
        if (!pickedUpWeapon) {
            var brokeCrate = false;

            for (var c = crates.length - 1; c >= 0; c--) {
                var cr = crates[c];
                var dCrate = dist(px, py, cr.x, cr.y);

                if (dCrate <= (bodySize / 2) + (cr.s / 2) + 35) {
                    droppedItems.push({ x: cr.x - 12, y: cr.y, type: "wood", amount: 10 });
                    droppedItems.push({ x: cr.x + 12, y: cr.y, type: "glock", name: "Glock" });
                    promptMessage = "Destroyed Crate!";
                    promptTimer = 80;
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
                        droppedItems.push({ x: ac.x, y: ac.y, type: "ammo", amount: 15 });
                        promptMessage = "Destroyed Ammo Crate!";
                        promptTimer = 80;
                        addParticles(ac.x, ac.y, 46, 180, 90, 18);
                        ammoCrates.splice(a, 1);
                        break;
                    }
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

var drawGlockGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    rectMode(CENTER);

    noStroke();
    fill(0, 0, 0, 45);
    ellipse(2, 4, 32, 14);

    stroke(30, 38, 48);
    strokeWeight(2);
    fill(52, 72, 94);
    rect(-2, 6, 8, 16, 2);

    fill(210, 115, 60);
    rect(2, -3, 30, 9, 2);

    fill(180, 85, 40);
    rect(13, -3, 8, 11, 1);

    fill(40, 45, 52);
    rect(2, 0, 6, 4, 1);

    rectMode(CORNER);
    popMatrix();
};

var updateAndDrawBullets = function() {
    for (var bIdx = bullets.length - 1; bIdx >= 0; bIdx--) {
        var b = bullets[bIdx];
        var prevX = b.x;
        var prevY = b.y;

        b.x += b.vx;
        b.y += b.vy;
        b.life--;

        stroke(255, 230, 110, 210);
        strokeWeight(3.5);
        line(prevX, prevY, b.x, b.y);

        pushMatrix();
        translate(b.x, b.y);
        rotate(b.angle);
        noStroke();
        fill(255, 255, 220);
        ellipse(0, 0, 12, 5);
        fill(255, 170, 40, 160);
        ellipse(-5, 0, 16, 8);
        popMatrix();

        var hit = false;

        for (var i = trees.length - 1; i >= 0; i--) {
            var tr = trees[i];
            if (dist(b.x, b.y, tr.x, tr.y) <= tr.r) {
                tr.health -= 2;
                tr.hitTimer = 6;
                hit = true;
                addParticles(b.x, b.y, 38, 168, 88, 8);
                if (tr.health <= 0) {
                    woodCount += 10;
                    addParticles(tr.x, tr.y, 140, 90, 40, 16);
                    trees.splice(i, 1);
                }
                break;
            }
        }

        if (!hit) {
            for (var j = rocks.length - 1; j >= 0; j--) {
                var rkObj = rocks[j];
                if (dist(b.x, b.y, rkObj.x, rkObj.y) <= rkObj.r) {
                    rkObj.health -= 2;
                    rkObj.hitTimer = 6;
                    hit = true;
                    addParticles(b.x, b.y, 255, 220, 110, 8);
                    if (rkObj.health <= 0) {
                        stoneCount += 10;
                        addParticles(rkObj.x, rkObj.y, 112, 132, 153, 16);
                        rocks.splice(j, 1);
                    }
                    break;
                }
            }
        }

        if (!hit) {
            for (var k = crates.length - 1; k >= 0; k--) {
                var crObj = crates[k];
                if (dist(b.x, b.y, crObj.x, crObj.y) <= crObj.s / 2) {
                    crObj.health -= 2;
                    crObj.hitTimer = 6;
                    hit = true;
                    addParticles(b.x, b.y, 229, 162, 93, 8);
                    if (crObj.health <= 0) {
                        droppedItems.push({ x: crObj.x - 12, y: crObj.y, type: "wood", amount: 10 });
                        droppedItems.push({ x: crObj.x + 12, y: crObj.y, type: "glock", name: "Glock" });
                        addParticles(crObj.x, crObj.y, 220, 142, 74, 18);
                        crates.splice(k, 1);
                        promptMessage = "Destroyed Crate!";
                        promptTimer = 80;
                    }
                    break;
                }
            }
        }

        if (!hit) {
            for (var m = ammoCrates.length - 1; m >= 0; m--) {
                var acObj = ammoCrates[m];
                if (dist(b.x, b.y, acObj.x, acObj.y) <= acObj.s / 2) {
                    acObj.health -= 2;
                    acObj.hitTimer = 6;
                    hit = true;
                    addParticles(b.x, b.y, 46, 180, 90, 8);
                    if (acObj.health <= 0) {
                        droppedItems.push({ x: acObj.x, y: acObj.y, type: "ammo", amount: 15 });
                        addParticles(acObj.x, acObj.y, 46, 180, 90, 18);
                        ammoCrates.splice(m, 1);
                        promptMessage = "Destroyed Ammo Crate!";
                        promptTimer = 80;
                    }
                    break;
                }
            }
        }

        if (hit || b.life <= 0) {
            bullets.splice(bIdx, 1);
        }
    }
};

var drawDroppedItems = function() {
    for (var i = droppedItems.length - 1; i >= 0; i--) {
        var item = droppedItems[i];
        
        // Draw item graphic based on item type
        if (item.type === "ammo") {
            pushMatrix();
            translate(item.x, item.y);
            noStroke();
            fill(0, 0, 0, 35);
            ellipse(0, 5, 24, 12);
            fill(46, 180, 90);
            rectMode(CENTER);
            rect(0, 0, 20, 14, 4);
            fill(248, 186, 38);
            rect(-4, -2, 3, 6, 1);
            rect(0, -2, 3, 6, 1);
            rect(4, -2, 3, 6, 1);
            rectMode(CORNER);
            popMatrix();
        } else if (item.type === "wood") {
            pushMatrix();
            translate(item.x, item.y);
            noStroke();
            fill(0, 0, 0, 35);
            ellipse(0, 4, 22, 10);
            fill(160, 95, 45);
            rectMode(CENTER);
            rect(-3, -2, 18, 6, 2);
            fill(140, 80, 35);
            rect(3, 2, 18, 6, 2);
            rectMode(CORNER);
            popMatrix();
        } else {
            drawGlockGraphic(item.x, item.y, 1.1, -25);

            // Display interactive prompt above weapons when near
            var dPlayer = dist(px, py, item.x, item.y);
            if (dPlayer <= (bodySize / 2) + 35) {
                fill(255, 255, 255);
                textAlign(CENTER, CENTER);
                textSize(13);
                text("[E] Pick up " + (item.name || "Glock"), item.x, item.y - 24);
            }
        }

        // Auto pickup ONLY for wood and ammo resources when walking over them
        var dPlayer = dist(px, py, item.x, item.y);
        if (dPlayer <= (bodySize / 2) + 25) {
            if (item.type === "ammo") {
                ammoCount += item.amount || 15;
                promptMessage = "+15 Ammo!";
                promptTimer = 60;
                addParticles(item.x, item.y, 46, 180, 90, 10);
                droppedItems.splice(i, 1);
            } else if (item.type === "wood") {
                woodCount += item.amount || 10;
                promptMessage = "+10 Wood!";
                promptTimer = 60;
                addParticles(item.x, item.y, 220, 142, 74, 10);
                droppedItems.splice(i, 1);
            }
        }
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

var drawMinimap = function() {
    pushMatrix();
    var mapW = 110;
    var mapH = 110;
    var mapX = width - mapW - 15;
    var mapY = 15;

    stroke(80, 95, 110);
    strokeWeight(2);
    fill(25, 32, 38, 220);
    rect(mapX, mapY, mapW, mapH, 10);

    noStroke();
    fill(255, 255, 255, 160);
    textSize(9);
    textAlign(LEFT, TOP);
    text("MAP", mapX + 6, mapY + 4);

    var mapCenterX = mapX + mapW / 2;
    var mapCenterY = mapY + mapH / 2;
    var viewRange = 900;

    var mapScale = (mapW - 12) / (viewRange * 2);

    fill(45, 175, 80);
    for (var i = 0; i < trees.length; i++) {
        var dx = (trees[i].x - px) * mapScale;
        var dy = (trees[i].y - py) * mapScale;
        if (abs(dx) < (mapW / 2 - 6) && abs(dy) < (mapH / 2 - 10)) {
            ellipse(mapCenterX + dx, mapCenterY + dy, 5, 5);
        }
    }

    fill(140, 155, 170);
    for (var j = 0; j < rocks.length; j++) {
        var dx = (rocks[j].x - px) * mapScale;
        var dy = (rocks[j].y - py) * mapScale;
        if (abs(dx) < (mapW / 2 - 6) && abs(dy) < (mapH / 2 - 10)) {
            rectMode(CENTER);
            rect(mapCenterX + dx, mapCenterY + dy, 4, 4, 1);
            rectMode(CORNER);
        }
    }

    fill(220, 150, 75);
    for (var k = 0; k < crates.length; k++) {
        var dx = (crates[k].x - px) * mapScale;
        var dy = (crates[k].y - py) * mapScale;
        if (abs(dx) < (mapW / 2 - 6) && abs(dy) < (mapH / 2 - 10)) {
            rectMode(CENTER);
            rect(mapCenterX + dx, mapCenterY + dy, 4, 4);
            rectMode(CORNER);
        }
    }

    fill(46, 200, 100);
    for (var m = 0; m < ammoCrates.length; m++) {
        var dx = (ammoCrates[m].x - px) * mapScale;
        var dy = (ammoCrates[m].y - py) * mapScale;
        if (abs(dx) < (mapW / 2 - 6) && abs(dy) < (mapH / 2 - 10)) {
            rectMode(CENTER);
            rect(mapCenterX + dx, mapCenterY + dy, 4, 4);
            rectMode(CORNER);
        }
    }

    fill(255, 215, 60);
    for (var d = 0; d < droppedItems.length; d++) {
        var dx = (droppedItems[d].x - px) * mapScale;
        var dy = (droppedItems[d].y - py) * mapScale;
        if (abs(dx) < (mapW / 2 - 6) && abs(dy) < (mapH / 2 - 10)) {
            ellipse(mapCenterX + dx, mapCenterY + dy, 3, 3);
        }
    }

    fill(255, 255, 255);
    stroke(230, 50, 50);
    strokeWeight(1.5);
    ellipse(mapCenterX, mapCenterY, 7, 7);

    popMatrix();
};

// Loop
draw = function() {
    var camX = (width / 2) - px;
    var camY = (height / 2) - py;

    if (shootCooldown > 0) { shootCooldown--; }
    if (muzzleFlashTimer > 0) { muzzleFlashTimer--; }
    if (recoil > 0) { recoil *= 0.65; }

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

    var isHoldingGlock = (inventory[activeSlot] === "Glock");

    if (keys[32]) {
        if (isHoldingGlock) {
            if (shootCooldown <= 0) {
                if (ammoCount > 0) {
                    ammoCount--;
                    shootCooldown = 9;
                    recoil = 7;
                    muzzleFlashTimer = 3;

                    var worldMouseX = mouseX - camX;
                    var worldMouseY = mouseY - camY;
                    var angleAim = atan2(worldMouseY - py, worldMouseX - px);

                    var barrelX = px + cos(angleAim) * 44;
                    var barrelY = py + sin(angleAim) * 44;
                    var bulletSpeed = 22;

                    bullets.push({
                        x: barrelX,
                        y: barrelY,
                        vx: cos(angleAim) * bulletSpeed + random(-0.3, 0.3),
                        vy: sin(angleAim) * bulletSpeed + random(-0.3, 0.3),
                        angle: angleAim,
                        life: 40
                    });

                    addParticles(barrelX, barrelY, 255, 210, 90, 8);

                    var casingAngle = angleAim + HALF_PI + random(-0.3, 0.3);
                    particles.push({
                        x: px + cos(angleAim) * 18,
                        y: py + sin(angleAim) * 18,
                        vx: cos(casingAngle) * random(2, 4),
                        vy: sin(casingAngle) * random(2, 4),
                        size: 3,
                        r: 240, g: 190, b: 60,
                        life: 1.0, decay: 0.08
                    });
                } else {
                    promptMessage = "Out of ammo!";
                    promptTimer = 40;
                    shootCooldown = 15;
                }
            }
        } else if (!isPunching) {
            isPunching = true;
            punchProgress = 0;
            hasHitTarget = false;
            activeHand = (activeHand === 0) ? 1 : 0;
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

    if (isPunching && punchProgress >= 0.3 && punchProgress <= 0.7 && !hasHitTarget && !isHoldingGlock) {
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
                        droppedItems.push({ x: crObj.x - 12, y: crObj.y, type: "wood", amount: 10 });
                        droppedItems.push({ x: crObj.x + 12, y: crObj.y, type: "glock", name: "Glock" });
                        addParticles(crObj.x, crObj.y, 220, 142, 74, 18);
                        crates.splice(k, 1);
                        promptMessage = "Destroyed Crate!";
                        promptTimer = 80;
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
                        droppedItems.push({ x: acObj.x, y: acObj.y, type: "ammo", amount: 15 });
                        addParticles(acObj.x, acObj.y, 46, 180, 90, 18);
                        ammoCrates.splice(m, 1);
                        promptMessage = "Destroyed Ammo Crate!";
                        promptTimer = 80;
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

    drawDroppedItems();

    updateAndDrawBullets();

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

    if (isHoldingGlock) {
        ellipse(22 - recoil, -10, handSize * 0.85, handSize * 0.85);
        ellipse(26 - recoil, 10, handSize * 0.85, handSize * 0.85);

        ellipse(0, 0, bodySize, bodySize);

        rectMode(CENTER);

        noStroke();
        fill(25, 30, 35);
        rect(22 - recoil, 0, 26, 10, 3);

        fill(210, 115, 60);
        rect(24 - recoil, 0, 24, 8, 2);

        fill(170, 80, 35);
        rect(32 - recoil, 0, 8, 8, 1);

        fill(20, 25, 30);
        rect(38 - recoil, 0, 8, 6, 1);

        rectMode(CORNER);

        if (muzzleFlashTimer > 0) {
            pushMatrix();
            translate(44 - recoil, 0);
            noStroke();
            fill(255, 230, 110, 230);
            ellipse(4, 0, 18, 18);
            fill(255, 140, 30, 200);
            ellipse(8, 0, 10, 10);
            popMatrix();
        }
    } else {
        ellipse(20 + leftOffset, -20, handSize, handSize);
        ellipse(20 + rightOffset, 20, handSize, handSize);

        ellipse(0, 0, bodySize, bodySize);
    }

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

    drawMinimap();

    // Inventory Hotbar
    var slotWidth = 60;
    var startX = (width / 2) - ((inventory.length * slotWidth) / 2);
    for (var invIdx = 0; invIdx < inventory.length; invIdx++) {
        var slotX = startX + (invIdx * (slotWidth + 8));
        var slotY = height - 55;

        stroke(invIdx === activeSlot ? color(255, 200, 50) : color(80, 90, 100));
        strokeWeight(invIdx === activeSlot ? 3 : 1.5);
        fill(30, 36, 42, 220);
        rect(slotX, slotY, slotWidth, 42, 8);

        noStroke();
        fill(255, 255, 255, 180);
        textSize(11);
        textAlign(LEFT, TOP);
        text("[" + (invIdx + 1) + "]", slotX + 4, slotY + 4);

        if (inventory[invIdx] === "Glock") {
            drawGlockGraphic(slotX + (slotWidth / 2) + 2, slotY + 22, 0.85, 0);
        } else {
            fill(255, 255, 255);
            textAlign(CENTER, CENTER);
            textSize(12);
            text(inventory[invIdx], slotX + (slotWidth / 2), slotY + 22);
        }
    }

    fill(255, 255, 255, 190);
    textSize(12);
    textAlign(LEFT, TOP);
    text("WASD: Move | Mouse: Aim | SPACE: Punch/Shoot | E: Pick up weapon / Destroy crate | Walk over resources | 1-6: Swap slot", 20, 70);

    if (promptTimer > 0) {
        promptTimer--;
        fill(30, 36, 42, min(220, promptTimer * 6));
        rect((width / 2) - 160, height - 105, 320, 34, 8);

        fill(255, 235, 150, min(255, promptTimer * 6));
        textAlign(CENTER, CENTER);
        textSize(14);
        text(promptMessage, width / 2, height - 88);
    }
}; 