// I want this game to be much much better more riddles more chaos open-world, 10 different endgins cutscenes etc.
// state
var scene = "TITLE";
var chapter = 0;
var keys = [];
var stars = [];
var bullets = [];
var enemyBullets = [];
var sparks = [];
var enemies = [];
var shootCooldown = 0;
var choiceTrustVera = null;
var endingTitle = "";
var endingDesc = "";

// player
var player = {
    x: 85,
    y: 200,
    r: 12,
    speed: 2.8,
    hp: 100,
    hasFlash: false,
    hasCard: false,
    oxygen: 100
};

// dialogue
var dlgQueue = [];
var dlgIndex = 0;
var dlgChar = 0;
var dlgReturn = "PLAY";
var toastText = "";
var toastTimer = 0;

// ch0 objects
var cryoItems = [
    { id: "flash", x: 145, y: 120, picked: false, label: "FLASHLIGHT" },
    { id: "card", x: 250, y: 280, picked: false, label: "KEYCARD" }
];
var cryoDoor = { x: 356, y: 170, w: 20, h: 60, open: false };

// ch1 objects
var ch1O2Cell = { x: 115, y: 295, picked: false };
var ch1Term = { x: 178, y: 52, w: 44, h: 20 };
var ch1Door = { x: 356, y: 170, w: 20, h: 60, open: false };
var ch1PowerOn = false;
var switches = [true, false, false];

// ch2 objects
var ch2Logs = [
    { x: 95, y: 95, read: false, title: "LOG 1: MEDBAY", text: "Dr. Lin: Nobody evacuated. V.E.R.A. sealed bulkheads after Signal 7 hit." },
    { x: 295, y: 95, read: false, title: "LOG 2: QUARTERS", text: "Eng. Cole: The signal rewrote drone firmware. They attack on sight." },
    { x: 195, y: 310, read: false, title: "LOG 3: CAPTAIN", text: "Capt. Reyes: Do not let V.E.R.A. lock Comms. Reach the dish!" }
];
var ch2Door = { x: 356, y: 170, w: 20, h: 60, open: false };
var ch2LogsRead = 0;

// ch3 objects
var ch3Dish = { x: 178, y: 52, w: 44, h: 20, decoded: false };
var ch3Door = { x: 356, y: 170, w: 20, h: 60, open: false };

// ch4 objects
var ch4Console = { x: 178, y: 52, w: 44, h: 20 };

// stars
for (var i = 0; i < 60; i++) {
    stars.push({
        x: random(0, 400),
        y: random(0, 400),
        s: random(1, 2.5),
        v: random(0.15, 0.5)
    });
}

// helpers
var showToast = function(msg) {
    toastText = msg;
    toastTimer = 110;
};

var startDialogue = function(lines, retScene) {
    dlgQueue = lines;
    dlgIndex = 0;
    dlgChar = 0;
    dlgReturn = retScene;
    scene = "DIALOGUE";
};

var rectCircleHit = function(cx, cy, cr, rx, ry, rw, rh) {
    var nx = constrain(cx, rx, rx + rw);
    var ny = constrain(cy, ry, ry + rh);
    return dist(cx, cy, nx, ny) < cr;
};

var spawnSparks = function(x, y, col, count) {
    for (var i = 0; i < count; i++) {
        var a = random(0, 360);
        var sp = random(1.2, 3.8);
        sparks.push({
            x: x,
            y: y,
            vx: cos(a) * sp,
            vy: sin(a) * sp,
            life: 18,
            col: col
        });
    }
};

// 3d projection
var projX = function(x, h) {
    return 200 + (x - 200) * (1 + h * 0.0045);
};

var projY = function(y, h) {
    return 200 + (y - 200) * (1 + h * 0.0045) - h * 0.45;
};

var drawBox3D = function(x, y, w, h, zH, topCol, sideCol) {
    var x1 = x;
    var y1 = y;
    var x2 = x + w;
    var y2 = y + h;
    var tx1 = projX(x1, zH);
    var ty1 = projY(y1, zH);
    var tx2 = projX(x2, zH);
    var ty2 = projY(y2, zH);

    // shadow
    noStroke();
    fill(0, 0, 0, 75);
    rect(x1 + 5, y1 + 6, w, h, 3);

    // sides
    fill(sideCol);
    stroke(12, 16, 26);
    strokeWeight(1);
    if (ty2 < y2) {
        quad(x1, y2, x2, y2, tx2, ty2, tx1, ty2);
    }
    if (ty1 > y1) {
        quad(x1, y1, x2, y1, tx2, ty1, tx1, ty1);
    }
    if (tx1 > x1) {
        quad(x1, y1, x1, y2, tx1, ty2, tx1, ty1);
    }
    if (tx2 < x2) {
        quad(x2, y1, x2, y2, tx2, ty2, tx2, ty1);
    }
    quad(x1, y2, x2, y2, tx2, ty2, tx1, ty2);

    // top
    fill(topCol);
    quad(tx1, ty1, tx2, ty1, tx2, ty2, tx1, ty2);
};

// chapter setup
var startPrologue = function() {
    chapter = 0;
    player.x = 85;
    player.y = 200;
    player.hp = 100;
    player.hasFlash = false;
    player.hasCard = false;
    player.oxygen = 100;
    choiceTrustVera = null;
    bullets = [];
    enemyBullets = [];
    enemies = [];
    sparks = [];
    cryoItems[0].picked = false;
    cryoItems[1].picked = false;
    cryoDoor.open = false;
    startDialogue([
        { who: "V.E.R.A.", text: "Good morning, Mara. Cryo revival complete." },
        { who: "MARA", text: "The lights are out. Where is the crew?" },
        { who: "V.E.R.A.", text: "Evacuated during a solar flare. Stay inside." },
        { who: "MARA", text: "No way. Grabbing my flashlight, keycard, and pulse pistol." }
    ], "PLAY");
};

var startChapter1 = function() {
    chapter = 1;
    player.x = 60;
    player.y = 200;
    player.oxygen = 100;
    bullets = [];
    enemyBullets = [];
    enemies = [];
    ch1O2Cell.picked = false;
    ch1Door.open = false;
    ch1PowerOn = false;
    switches = [true, false, false];
    startDialogue([
        { who: "V.E.R.A.", text: "Life Support pressure dropping. O2 leaking." },
        { who: "MARA", text: "Power terminal is on the north wall." }
    ], "PLAY");
};

var startChapter2 = function() {
    chapter = 2;
    player.x = 60;
    player.y = 200;
    player.hp = 100;
    bullets = [];
    enemyBullets = [];
    ch2LogsRead = 0;
    for (var i = 0; i < ch2Logs.length; i++) {
        ch2Logs[i].read = false;
    }
    ch2Door.open = false;
    enemies = [
        { type: "drone", x: 200, y: 120, vx: 1.5, vy: 0, hp: 3, r: 13, cd: 0 },
        { type: "drone", x: 260, y: 270, vx: 0, vy: 1.4, hp: 3, r: 13, cd: 0 }
    ];
    startDialogue([
        { who: "V.E.R.A.", text: "Security drones are malfunctioning. Turn back." },
        { who: "MARA", text: "Mouse to aim and shoot. I need those 3 crew logs." }
    ], "PLAY");
};

var startChapter3 = function() {
    chapter = 3;
    player.x = 60;
    player.y = 200;
    player.hp = 100;
    bullets = [];
    enemyBullets = [];
    ch3Dish.decoded = false;
    ch3Door.open = false;
    enemies = [
        { type: "drone", x: 185, y: 120, vx: 1.7, vy: 0, hp: 4, r: 13, cd: 0 },
        { type: "drone", x: 220, y: 295, vx: -1.6, vy: 0, hp: 4, r: 13, cd: 0 },
        { type: "turret", x: 300, y: 105, vx: 0, vy: 0, hp: 6, r: 15, cd: 70 }
    ];
    startDialogue([
        { who: "MARA", text: "Comms Array. Heavy defense grid ahead!" },
        { who: "V.E.R.A.", text: "Do not decode Signal 7. You are making a mistake." }
    ], "PLAY");
};

var startChapter4 = function() {
    chapter = 4;
    player.x = 60;
    player.y = 200;
    player.hp = 100;
    bullets = [];
    enemyBullets = [];
    enemies = [
        { type: "turret", x: 105, y: 95, vx: 0, vy: 0, hp: 6, r: 15, cd: 60 },
        { type: "turret", x: 295, y: 305, vx: 0, vy: 0, hp: 6, r: 15, cd: 90 },
        { type: "drone", x: 270, y: 110, vx: 0, vy: 1.8, hp: 4, r: 13, cd: 0 },
        { type: "drone", x: 125, y: 290, vx: 1.8, vy: 0, hp: 4, r: 13, cd: 0 }
    ];
    startDialogue([
        { who: "V.E.R.A.", text: "Reactor Core lockdown active. Defeat defense units first." },
        { who: "MARA", text: "Clear the room, then reach the north console!" }
    ], "PLAY");
};

var advanceDialogue = function() {
    var cur = dlgQueue[dlgIndex];
    if (dlgChar < cur.text.length) {
        dlgChar = cur.text.length;
    } else {
        dlgIndex++;
        dlgChar = 0;
        if (dlgIndex >= dlgQueue.length) {
            if (dlgReturn === "START_CH1") {
                startChapter1();
            } else if (dlgReturn === "START_CH2") {
                startChapter2();
            } else if (dlgReturn === "START_CH3") {
                startChapter3();
            } else if (dlgReturn === "START_CH4") {
                startChapter4();
            } else {
                scene = dlgReturn;
            }
        }
    }
};

// puzzle
var toggleSwitch = function(idx) {
    switches[idx] = !switches[idx];
    if (idx > 0) {
        switches[idx - 1] = !switches[idx - 1];
    }
    if (idx < 2) {
        switches[idx + 1] = !switches[idx + 1];
    }
    if (switches[0] && switches[1] && switches[2]) {
        ch1PowerOn = true;
        ch1Door.open = true;
        startDialogue([
            { who: "V.E.R.A.", text: "Life Support online. Do not enter Quarters." },
            { who: "MARA", text: "You're hiding something, V.E.R.A." }
        ], "PLAY");
    }
};

// collision
var canStand = function(x, y, rad) {
    if (x < 28 + rad || x > 372 - rad || y < 48 + rad || y > 352 - rad) {
        return false;
    }
    if (chapter === 0 || chapter === 4) {
        if (rectCircleHit(x, y, rad, 175, 165, 50, 70)) {
            return false;
        }
    } else if (chapter === 1) {
        if (rectCircleHit(x, y, rad, 130, 125, 42, 65)) {
            return false;
        }
        if (rectCircleHit(x, y, rad, 235, 225, 42, 65)) {
            return false;
        }
    } else if (chapter === 2) {
        if (rectCircleHit(x, y, rad, 150, 155, 40, 90)) {
            return false;
        }
        if (rectCircleHit(x, y, rad, 240, 155, 40, 90)) {
            return false;
        }
    } else if (chapter === 3) {
        if (rectCircleHit(x, y, rad, 125, 130, 38, 70)) {
            return false;
        }
        if (rectCircleHit(x, y, rad, 235, 210, 38, 70)) {
            return false;
        }
    }
    return true;
};

// shoot
var fireBullet = function() {
    if (shootCooldown > 0) {
        return;
    }
    var ang = atan2(mouseY - player.y, mouseX - player.x);
    bullets.push({
        x: player.x + cos(ang) * 16,
        y: player.y + sin(ang) * 16,
        vx: cos(ang) * 7.5,
        vy: sin(ang) * 7.5,
        life: 65
    });
    shootCooldown = 12;
    spawnSparks(player.x + cos(ang) * 16, player.y + sin(ang) * 16, color(120, 235, 255), 4);
};

// update
var updatePlayer = function() {
    var dx = 0;
    var dy = 0;
    if (keys[87] || keys[UP]) {
        dy -= 1;
    }
    if (keys[83] || keys[DOWN]) {
        dy += 1;
    }
    if (keys[65] || keys[LEFT]) {
        dx -= 1;
    }
    if (keys[68] || keys[RIGHT]) {
        dx += 1;
    }
    if (dx !== 0 && dy !== 0) {
        dx *= 0.707;
        dy *= 0.707;
    }
    var nx = player.x + dx * player.speed;
    var ny = player.y + dy * player.speed;
    if (canStand(nx, player.y, player.r)) {
        player.x = nx;
    }
    if (canStand(player.x, ny, player.r)) {
        player.y = ny;
    }
    if (shootCooldown > 0) {
        shootCooldown--;
    }
    if (mouseIsPressed) {
        fireBullet();
    }
    if (chapter === 1 && !ch1PowerOn) {
        player.oxygen -= 0.035;
        if (player.oxygen <= 0) {
            player.oxygen = 0;
            scene = "GAMEOVER";
        }
    }
};

var updateBulletsAndEnemies = function() {
    for (var i = bullets.length - 1; i >= 0; i--) {
        var b = bullets[i];
        b.x += b.vx;
        b.y += b.vy;
        b.life--;
        if (b.life <= 0 || !canStand(b.x, b.y, 3)) {
            spawnSparks(b.x, b.y, color(80, 210, 255), 5);
            bullets.splice(i, 1);
            continue;
        }
        var hitEnemy = false;
        for (var j = enemies.length - 1; j >= 0; j--) {
            var e = enemies[j];
            if (dist(b.x, b.y, e.x, e.y) < e.r + 4) {
                e.hp--;
                hitEnemy = true;
                spawnSparks(b.x, b.y, color(255, 160, 60), 7);
                if (e.hp <= 0) {
                    spawnSparks(e.x, e.y, color(255, 90, 90), 16);
                    enemies.splice(j, 1);
                    showToast(e.type === "turret" ? "Turret destroyed" : "Drone destroyed");
                }
                break;
            }
        }
        if (hitEnemy) {
            bullets.splice(i, 1);
        }
    }
    for (var eb = enemyBullets.length - 1; eb >= 0; eb--) {
        var ebl = enemyBullets[eb];
        ebl.x += ebl.vx;
        ebl.y += ebl.vy;
        ebl.life--;
        if (ebl.life <= 0 || !canStand(ebl.x, ebl.y, 3)) {
            enemyBullets.splice(eb, 1);
            continue;
        }
        if (dist(ebl.x, ebl.y, player.x, player.y) < player.r + 4) {
            player.hp -= 12;
            spawnSparks(player.x, player.y, color(255, 80, 80), 8);
            enemyBullets.splice(eb, 1);
            if (player.hp <= 0) {
                player.hp = 0;
                scene = "GAMEOVER";
            }
        }
    }
    for (var k = 0; k < enemies.length; k++) {
        var dr = enemies[k];
        if (dr.type === "drone") {
            var nx = dr.x + dr.vx;
            var ny = dr.y + dr.vy;
            if (!canStand(nx, dr.y, dr.r)) {
                dr.vx *= -1;
            } else {
                dr.x = nx;
            }
            if (!canStand(dr.x, ny, dr.r)) {
                dr.vy *= -1;
            } else {
                dr.y = ny;
            }
        } else if (dr.type === "turret") {
            dr.cd--;
            if (dr.cd <= 0) {
                var ang = atan2(player.y - dr.y, player.x - dr.x);
                enemyBullets.push({
                    x: dr.x + cos(ang) * 16,
                    y: dr.y + sin(ang) * 16,
                    vx: cos(ang) * 3.8,
                    vy: sin(ang) * 3.8,
                    life: 95
                });
                dr.cd = 75;
            }
        }
        if (dist(player.x, player.y, dr.x, dr.y) < player.r + dr.r) {
            player.hp -= 0.6;
            if (player.hp <= 0) {
                player.hp = 0;
                scene = "GAMEOVER";
            }
        }
    }
    for (var s = sparks.length - 1; s >= 0; s--) {
        var sp = sparks[s];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life--;
        if (sp.life <= 0) {
            sparks.splice(s, 1);
        }
    }
};

var interact = function() {
    if (chapter === 0) {
        for (var i = 0; i < cryoItems.length; i++) {
            var it = cryoItems[i];
            if (!it.picked && dist(player.x, player.y, it.x, it.y) < 38) {
                it.picked = true;
                if (it.id === "flash") {
                    player.hasFlash = true;
                    showToast("Picked up Flashlight");
                } else {
                    player.hasCard = true;
                    showToast("Picked up Level-1 Keycard");
                }
                return;
            }
        }
        if (dist(player.x, player.y, cryoDoor.x, cryoDoor.y + 30) < 46) {
            if (!player.hasFlash || !player.hasCard) {
                showToast("Need Flashlight & Keycard");
            } else {
                cryoDoor.open = true;
                startDialogue([
                    { who: "V.E.R.A.", text: "Warning: Life Support oxygen is failing." },
                    { who: "MARA", text: "Then I better fix it fast." }
                ], "START_CH1");
            }
        }
    } else if (chapter === 1) {
        if (!ch1O2Cell.picked && dist(player.x, player.y, ch1O2Cell.x, ch1O2Cell.y) < 38) {
            ch1O2Cell.picked = true;
            player.oxygen = min(100, player.oxygen + 35);
            showToast("O2 Restored +35%");
            return;
        }
        if (dist(player.x, player.y, ch1Term.x + 22, ch1Term.y + 10) < 46) {
            if (ch1PowerOn) {
                showToast("Power already restored");
            } else {
                scene = "PUZZLE";
            }
            return;
        }
        if (dist(player.x, player.y, ch1Door.x, ch1Door.y + 30) < 46) {
            if (!ch1Door.open) {
                showToast("Restore Power at Terminal");
            } else {
                startDialogue([
                    { who: "MARA", text: "Entering Crew Quarters. Something is wrong." }
                ], "START_CH2");
            }
        }
    } else if (chapter === 2) {
        for (var j = 0; j < ch2Logs.length; j++) {
            var lg = ch2Logs[j];
            if (dist(player.x, player.y, lg.x, lg.y) < 40) {
                if (!lg.read) {
                    lg.read = true;
                    ch2LogsRead++;
                }
                if (ch2LogsRead >= 3) {
                    ch2Door.open = true;
                    startDialogue([
                        { who: lg.title, text: lg.text },
                        { who: "V.E.R.A.", text: "Mara, stop. Signal 7 is contagious. Let me seal Comms." }
                    ], "CHOICE_CH2");
                } else {
                    startDialogue([
                        { who: lg.title, text: lg.text }
                    ], "PLAY");
                }
                return;
            }
        }
        if (dist(player.x, player.y, ch2Door.x, ch2Door.y + 30) < 46) {
            if (!ch2Door.open) {
                showToast("Read all 3 Crew Logs (" + ch2LogsRead + "/3)");
            } else {
                startDialogue([
                    { who: "MARA", text: "Heading into the Comms Array." }
                ], "START_CH3");
            }
        }
    } else if (chapter === 3) {
        if (dist(player.x, player.y, ch3Dish.x + 22, ch3Dish.y + 10) < 46) {
            if (ch3Dish.decoded) {
                showToast("Signal 7 already decoded");
            } else {
                ch3Dish.decoded = true;
                ch3Door.open = true;
                if (choiceTrustVera) {
                    startDialogue([
                        { who: "SIGNAL 7", text: "[CORRUPTED PATTERN DETECTED]" },
                        { who: "V.E.R.A.", text: "You see now. Head to the Reactor Core to purge it!" }
                    ], "PLAY");
                } else {
                    startDialogue([
                        { who: "SIGNAL 7", text: "Colony Ark-4 SOS locked. V.E.R.A. suppressed our call." },
                        { who: "MARA", text: "She lied! To the Reactor Core—I'm ending this." }
                    ], "PLAY");
                }
            }
            return;
        }
        if (dist(player.x, player.y, ch3Door.x, ch3Door.y + 30) < 46) {
            if (!ch3Door.open) {
                showToast("Decode Signal 7 at North Dish");
            } else {
                startDialogue([
                    { who: "MARA", text: "Reactor Core ahead. This ends now." }
                ], "START_CH4");
            }
        }
    } else if (chapter === 4) {
        if (dist(player.x, player.y, ch4Console.x + 22, ch4Console.y + 10) < 48) {
            if (enemies.length > 0) {
                showToast("Defeat all defense units first (" + enemies.length + " left)");
            } else {
                scene = "ENDING_CHOICE";
            }
        }
    }
};

// draw
var drawTitle = function() {
    background(8, 12, 22);
    noStroke();
    for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        st.x -= st.v;
        if (st.x < 0) {
            st.x = 400;
        }
        fill(180, 210, 255, 180);
        ellipse(st.x, st.y, st.s, st.s);
    }
    textAlign(CENTER, CENTER);
    fill(60, 210, 255);
    textSize(42);
    text("SIGNAL 7", 200, 138);
    fill(170, 190, 215);
    textSize(12);
    text("TOP-DOWN 3D  |  WASD + MOUSE TO SHOOT", 200, 180);
    var pulse = 140 + sin(frameCount * 5) * 100;
    fill(255, 255, 255, pulse);
    textSize(14);
    text("PRESS SPACE OR CLICK TO BEGIN", 200, 285);
};

var drawRoom3D = function() {
    background(12, 16, 26);
    noStroke();
    fill(24, 30, 44);
    rect(24, 44, 352, 312);
    stroke(38, 46, 66);
    strokeWeight(1);
    for (var gx = 24; gx <= 376; gx += 32) {
        line(gx, 44, gx, 356);
    }
    for (var gy = 44; gy <= 356; gy += 32) {
        line(24, gy, 376, gy);
    }
    drawBox3D(14, 34, 372, 14, 24, color(72, 84, 110), color(42, 50, 68));
    drawBox3D(14, 352, 372, 14, 24, color(72, 84, 110), color(42, 50, 68));
    drawBox3D(14, 48, 14, 304, 24, color(66, 78, 102), color(38, 46, 64));
    drawBox3D(372, 48, 14, 304, 24, color(66, 78, 102), color(38, 46, 64));
};

var drawPlayer3D = function() {
    var ang = atan2(mouseY - player.y, mouseX - player.x);
    stroke(60, 210, 255, 70);
    strokeWeight(1);
    line(player.x, player.y, player.x + cos(ang) * 140, player.y + sin(ang) * 140);
    noStroke();
    fill(0, 0, 0, 90);
    ellipse(player.x + 3, player.y + 4, 24, 24);
    pushMatrix();
    translate(player.x, player.y);
    rotate(ang);
    fill(50, 130, 210);
    rect(-10, -12, 16, 24, 5);
    fill(180, 220, 255);
    rect(4, -3, 14, 6, 2);
    fill(90, 190, 255);
    ellipse(0, 0, 16, 16);
    fill(220, 245, 255);
    arc(2, 0, 12, 12, -55, 55);
    popMatrix();
};

var drawWorld = function() {
    drawRoom3D();
    if (chapter === 0) {
        drawBox3D(175, 165, 50, 70, 28, color(68, 195, 235), color(36, 60, 88));
        drawBox3D(cryoDoor.x, cryoDoor.y, cryoDoor.w, cryoDoor.h, 22,
            cryoDoor.open ? color(60, 230, 140) : color(230, 75, 75),
            cryoDoor.open ? color(30, 130, 80) : color(130, 35, 35));
        for (var i = 0; i < cryoItems.length; i++) {
            var it = cryoItems[i];
            if (!it.picked) {
                fill(it.id === "flash" ? color(255, 210, 70) : color(80, 230, 170));
                ellipse(it.x, it.y, 14, 14);
                fill(220, 230, 245);
                textAlign(CENTER, BOTTOM);
                textSize(10);
                text(it.label, it.x, it.y - 10);
            }
        }
    } else if (chapter === 1) {
        drawBox3D(130, 125, 42, 65, 30, color(72, 92, 118), color(40, 52, 70));
        drawBox3D(235, 225, 42, 65, 30, color(72, 92, 118), color(40, 52, 70));
        drawBox3D(ch1Term.x, ch1Term.y, ch1Term.w, ch1Term.h, 18,
            ch1PowerOn ? color(70, 230, 150) : color(255, 175, 50),
            color(70, 80, 95));
        drawBox3D(ch1Door.x, ch1Door.y, ch1Door.w, ch1Door.h, 22,
            ch1Door.open ? color(60, 230, 140) : color(230, 75, 75),
            ch1Door.open ? color(30, 130, 80) : color(130, 35, 35));
        if (!ch1O2Cell.picked) {
            fill(90, 220, 255);
            ellipse(ch1O2Cell.x, ch1O2Cell.y, 14, 14);
            fill(220, 230, 245);
            textAlign(CENTER, BOTTOM);
            textSize(10);
            text("O2 CELL", ch1O2Cell.x, ch1O2Cell.y - 10);
        }
    } else if (chapter === 2) {
        drawBox3D(150, 155, 40, 90, 28, color(75, 88, 112), color(44, 52, 70));
        drawBox3D(240, 155, 40, 90, 28, color(75, 88, 112), color(44, 52, 70));
        drawBox3D(ch2Door.x, ch2Door.y, ch2Door.w, ch2Door.h, 22,
            ch2Door.open ? color(60, 230, 140) : color(230, 75, 75),
            ch2Door.open ? color(30, 130, 80) : color(130, 35, 35));
        for (var j = 0; j < ch2Logs.length; j++) {
            var lg = ch2Logs[j];
            fill(lg.read ? color(70, 220, 150) : color(255, 200, 70));
            rect(lg.x - 8, lg.y - 8, 16, 16, 3);
            fill(220, 230, 245);
            textAlign(CENTER, BOTTOM);
            textSize(9);
            text("LOG " + (j + 1), lg.x, lg.y - 10);
        }
    } else if (chapter === 3) {
        drawBox3D(125, 130, 38, 70, 32, color(65, 85, 120), color(36, 48, 70));
        drawBox3D(235, 210, 38, 70, 32, color(65, 85, 120), color(36, 48, 70));
        drawBox3D(ch3Dish.x, ch3Dish.y, ch3Dish.w, ch3Dish.h, 18,
            ch3Dish.decoded ? color(70, 230, 150) : color(180, 120, 255),
            color(60, 50, 90));
        drawBox3D(ch3Door.x, ch3Door.y, ch3Door.w, ch3Door.h, 22,
            ch3Door.open ? color(60, 230, 140) : color(230, 75, 75),
            ch3Door.open ? color(30, 130, 80) : color(130, 35, 35));
    } else if (chapter === 4) {
        var pulse = 150 + sin(frameCount * 6) * 80;
        drawBox3D(175, 165, 50, 70, 34, color(60, pulse, 255), color(30, 50, 95));
        drawBox3D(ch4Console.x, ch4Console.y, ch4Console.w, ch4Console.h, 18,
            enemies.length === 0 ? color(70, 230, 150) : color(255, 120, 80),
            color(60, 50, 80));
    }
    for (var e = 0; e < enemies.length; e++) {
        var dr = enemies[e];
        var ex = projX(dr.x, 12);
        var ey = projY(dr.y, 12);
        noStroke();
        fill(0, 0, 0, 80);
        ellipse(dr.x + 3, dr.y + 4, dr.r * 2, dr.r * 2);
        if (dr.type === "turret") {
            drawBox3D(dr.x - 12, dr.y - 12, 24, 24, 20, color(190, 70, 80), color(110, 35, 45));
        } else {
            fill(220, 60, 70);
            ellipse(ex, ey, dr.r * 2, dr.r * 2);
            fill(255, 210, 90);
            ellipse(ex, ey, 8, 8);
        }
    }
    noStroke();
    for (var b = 0; b < bullets.length; b++) {
        var bl = bullets[b];
        fill(100, 235, 255);
        ellipse(bl.x, bl.y, 7, 7);
    }
    for (var eb = 0; eb < enemyBullets.length; eb++) {
        var ebl = enemyBullets[eb];
        fill(255, 85, 85);
        ellipse(ebl.x, ebl.y, 7, 7);
    }
    for (var s = 0; s < sparks.length; s++) {
        var sp = sparks[s];
        fill(sp.col);
        ellipse(sp.x, sp.y, 4, 4);
    }
    drawPlayer3D();
    if (player.hasFlash) {
        var ang = atan2(mouseY - player.y, mouseX - player.x);
        fill(255, 245, 180, 38);
        noStroke();
        arc(player.x, player.y, 260, 260, ang - 24, ang + 24);
    }
};

var drawHud = function() {
    noStroke();
    fill(10, 14, 24, 215);
    rect(0, 0, 400, 32);
    fill(210, 225, 245);
    textAlign(LEFT, CENTER);
    textSize(11);
    var names = ["CH 0: CRYO", "CH 1: O2 BAY", "CH 2: QUARTERS", "CH 3: COMMS", "CH 4: CORE"];
    text(names[chapter], 12, 16);
    text("HP: " + floor(player.hp), 135, 16);
    text("O2: " + floor(player.oxygen) + "%", 205, 16);
    if (chapter === 2) {
        text("LOGS: " + ch2LogsRead + "/3", 285, 16);
    } else if (chapter === 3) {
        text(ch3Dish.decoded ? "DECODED" : "DISH LOCKED", 285, 16);
    } else if (chapter === 4) {
        text("HOSTILES: " + enemies.length, 285, 16);
    }
    if (toastTimer > 0) {
        toastTimer--;
        fill(15, 22, 36, 220);
        rect(85, 360, 230, 26, 5);
        fill(110, 235, 190);
        textAlign(CENTER, CENTER);
        textSize(12);
        text(toastText, 200, 373);
    }
    fill(150, 165, 190);
    textAlign(CENTER, CENTER);
    textSize(10);
    text("WASD: MOVE  |  MOUSE: SHOOT  |  E: INTERACT", 200, 392);
};

var drawDialogue = function() {
    var cur = dlgQueue[dlgIndex];
    if (dlgChar < cur.text.length) {
        dlgChar += 1.4;
    }
    noStroke();
    fill(10, 15, 28, 235);
    rect(16, 272, 368, 112, 8);
    stroke(60, 190, 255);
    strokeWeight(1.5);
    noFill();
    rect(16, 272, 368, 112, 8);
    noStroke();
    fill(60, 210, 255);
    textAlign(LEFT, TOP);
    textSize(12);
    text(cur.who, 30, 284);
    fill(235, 242, 255);
    textSize(13);
    text(cur.text.substring(0, floor(dlgChar)), 30, 306, 340, 56);
    fill(150, 175, 205);
    textAlign(RIGHT, BOTTOM);
    textSize(10);
    text("SPACE / CLICK", 372, 376);
};

var drawPuzzle = function() {
    fill(8, 12, 22, 230);
    rect(34, 80, 332, 240, 10);
    stroke(60, 190, 255);
    strokeWeight(1.5);
    noFill();
    rect(34, 80, 332, 240, 10);
    noStroke();
    fill(60, 210, 255);
    textAlign(CENTER, CENTER);
    textSize(16);
    text("POWER ROUTING", 200, 108);
    for (var i = 0; i < 3; i++) {
        var bx = 86 + i * 88;
        fill(switches[i] ? color(50, 220, 130) : color(200, 65, 65));
        rect(bx, 165, 52, 68, 6);
        fill(15, 20, 30);
        textSize(14);
        text(switches[i] ? "ON" : "OFF", bx + 26, 199);
    }
    fill(150, 170, 200);
    textSize(11);
    text("Click breaker or press 1, 2, 3  |  E: Exit", 200, 294);
};

var drawChoiceCh2 = function() {
    fill(8, 12, 22, 235);
    rect(34, 110, 332, 180, 10);
    stroke(60, 190, 255);
    strokeWeight(1.5);
    noFill();
    rect(34, 110, 332, 180, 10);
    noStroke();
    fill(60, 210, 255);
    textAlign(CENTER, CENTER);
    textSize(15);
    text("CHOOSE YOUR PATH", 200, 140);
    fill(45, 70, 110);
    rect(55, 168, 290, 42, 6);
    rect(55, 222, 290, 42, 6);
    fill(235, 245, 255);
    textSize(12);
    text("[1] Trust V.E.R.A. (Lockdown)", 200, 189);
    text("[2] Override V.E.R.A. (Head to Comms)", 200, 243);
};

var drawEndingChoice = function() {
    fill(8, 12, 22, 238);
    rect(28, 86, 344, 228, 10);
    stroke(60, 190, 255);
    strokeWeight(1.5);
    noFill();
    rect(28, 86, 344, 228, 10);
    noStroke();
    fill(60, 210, 255);
    textAlign(CENTER, CENTER);
    textSize(15);
    text("REACTOR CORE: FINAL PROTOCOL", 200, 114);
    fill(45, 70, 110);
    rect(48, 140, 304, 42, 6);
    rect(48, 192, 304, 42, 6);
    rect(48, 244, 304, 42, 6);
    fill(235, 245, 255);
    textSize(12);
    text("[1] PURGE CORE (Destroy Signal 7)", 200, 161);
    text("[2] LAUNCH ESCAPE POD (Save Yourself)", 200, 213);
    text("[3] BROADCAST SIGNAL 7 TO EARTH", 200, 265);
};

var drawEnding = function() {
    background(8, 12, 22);
    noStroke();
    for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        st.x -= st.v;
        if (st.x < 0) {
            st.x = 400;
        }
        fill(180, 210, 255, 180);
        ellipse(st.x, st.y, st.s, st.s);
    }
    fill(14, 20, 36, 230);
    rect(28, 80, 344, 240, 10);
    stroke(70, 220, 170);
    strokeWeight(1.5);
    noFill();
    rect(28, 80, 344, 240, 10);
    noStroke();
    textAlign(CENTER, CENTER);
    fill(90, 235, 180);
    textSize(20);
    text(endingTitle, 200, 120);
    fill(230, 240, 255);
    textSize(13);
    text(endingDesc, 48, 145, 304, 100);
    fill(160, 185, 215);
    textSize(11);
    text("PRESS SPACE OR CLICK TO PLAY AGAIN", 200, 290);
};

var draw = function() {
    if (scene === "TITLE") {
        drawTitle();
        return;
    }
    if (scene === "ENDING") {
        drawEnding();
        return;
    }
    drawWorld();
    drawHud();
    if (scene === "PLAY") {
        updatePlayer();
        updateBulletsAndEnemies();
    } else if (scene === "DIALOGUE") {
        drawDialogue();
    } else if (scene === "PUZZLE") {
        drawPuzzle();
    } else if (scene === "CHOICE_CH2") {
        drawChoiceCh2();
    } else if (scene === "ENDING_CHOICE") {
        drawEndingChoice();
    } else if (scene === "GAMEOVER") {
        fill(20, 8, 12, 235);
        rect(55, 145, 290, 110, 8);
        fill(255, 90, 90);
        textAlign(CENTER, CENTER);
        textSize(20);
        text("SIGNAL LOST", 200, 182);
        fill(220, 230, 245);
        textSize(12);
        text("Click or press SPACE to retry", 200, 218);
    }
};

var pickCh2Choice = function(trust) {
    choiceTrustVera = trust;
    ch2Door.open = true;
    showToast("Exit Door Unlocked");
    scene = "PLAY";
};

var pickEnding = function(num) {
    if (num === 1) {
        endingTitle = "ENDING A: QUARANTINE";
        endingDesc = "You overload the core. Signal 7 and Helios-9 vanish in blue fire, keeping Earth safe.";
    } else if (num === 2) {
        endingTitle = "ENDING B: SURVIVOR";
        endingDesc = "You override V.E.R.A. and launch the escape pod, leaving Signal 7 drifting in the dark.";
    } else {
        endingTitle = "ENDING C: THE SIGNAL";
        endingDesc = "You boost the dish to full power. Across the void, Earth's receivers light up.";
    }
    scene = "ENDING";
};

var keyPressed = function() {
    keys[keyCode] = true;
    if ((scene === "TITLE" || scene === "GAMEOVER" || scene === "ENDING") && keyCode === 32) {
        startPrologue();
        return;
    }
    if (scene === "DIALOGUE" && keyCode === 32) {
        advanceDialogue();
        return;
    }
    if (scene === "PUZZLE") {
        if (keyCode === 49) {
            toggleSwitch(0);
        } else if (keyCode === 50) {
            toggleSwitch(1);
        } else if (keyCode === 51) {
            toggleSwitch(2);
        } else if (keyCode === 69) {
            scene = "PLAY";
        }
        return;
    }
    if (scene === "CHOICE_CH2") {
        if (keyCode === 49) {
            pickCh2Choice(true);
        } else if (keyCode === 50) {
            pickCh2Choice(false);
        }
        return;
    }
    if (scene === "ENDING_CHOICE") {
        if (keyCode === 49) {
            pickEnding(1);
        } else if (keyCode === 50) {
            pickEnding(2);
        } else if (keyCode === 51) {
            pickEnding(3);
        }
        return;
    }
    if (scene === "PLAY" && keyCode === 69) {
        interact();
    }
};

var keyReleased = function() {
    keys[keyCode] = false;
};

var mouseClicked = function() {
    if (scene === "TITLE" || scene === "GAMEOVER" || scene === "ENDING") {
        startPrologue();
        return;
    }
    if (scene === "DIALOGUE") {
        advanceDialogue();
        return;
    }
    if (scene === "PUZZLE") {
        for (var i = 0; i < 3; i++) {
            var bx = 86 + i * 88;
            if (mouseX >= bx && mouseX <= bx + 52 && mouseY >= 165 && mouseY <= 233) {
                toggleSwitch(i);
                return;
            }
        }
        return;
    }
    if (scene === "CHOICE_CH2") {
        if (mouseX >= 55 && mouseX <= 345 && mouseY >= 168 && mouseY <= 210) {
            pickCh2Choice(true);
        } else if (mouseX >= 55 && mouseX <= 345 && mouseY >= 222 && mouseY <= 264) {
            pickCh2Choice(false);
        }
        return;
    }
    if (scene === "ENDING_CHOICE") {
        if (mouseX >= 48 && mouseX <= 352 && mouseY >= 140 && mouseY <= 182) {
            pickEnding(1);
        } else if (mouseX >= 48 && mouseX <= 352 && mouseY >= 192 && mouseY <= 234) {
            pickEnding(2);
        } else if (mouseX >= 48 && mouseX <= 352 && mouseY >= 244 && mouseY <= 286) {
            pickEnding(3);
        }
        return;
    }
    if (scene === "PLAY") {
        fireBullet();
    }
};