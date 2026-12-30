// This is it, my final game on KA. If you want to still keep in touch, feel free to comment on my yt channel:https://www.youtube.com/@AcceleratedLogicExtra. 
//This program is AI, but if KA wants to become an AI slop site, then it's time to fight fire with fire :). I am planning on creating a new community on my site, acceleratedlogicai.com, so be sure to comment on my YT channel so i can tell you when it's done
angleMode = "degrees";
var fontMono = createFont("monospace");
var fontSans = createFont("sans-serif");
var keys = [];
var state = "menu";
var isDemo = true;
var showHelp = false;
var showLevels = false;
var autoFire = false;
var soundOn = true;
var maxLevels = 15;
var level = 1;
var demoStage = 0;
var demoTimer = 0;
var worldW = 740;
var worldH = 740;
var camX = 370;
var camY = 370;
var shakeAmt = 0;
var shakeX = 0;
var shakeY = 0;
var hitstop = 0;
var slowMo = 0;
var flashA = 0;
var flashCol = [255, 255, 255];
var worldT = 0;
var score = 0;
var bestScore = 0;
var isNewBest = false;
var combo = 1;
var comboT = 0;
var maxCombo = 1;
var kills = 0;
var damageTaken = 0;
var fireLock = 0;
var introT = 0;
var clearT = 0;
var winT = 0;
var overT = 0;
var spawnT = 0;
var hazardT = 0;
var lastSfx = {};
var player = null;
var bullets = [];
var eBullets = [];
var enemies = [];
var particles = [];
var rings = [];
var ripples = [];
var drops = [];
var texts = [];
var ghosts = [];
var bolts = [];
var stars = [];
var sparks = [];
var pillars = [];
var wells = [];
var pylons = [];
var sweeps = [];
var meteors = [];
var spawnQueue = [];
var upLevels = {};
var upChoices = [];
var curLvl = null;
var rankText = "A";

// levels
var levels = [
    { n: 1, name: "WAKE UP PROTOCOL", sub: "SWARMERS & SPLITTERS", bg: [6, 12, 24], grid: [0, 145, 195], acc: [0, 235, 255], acc2: [255, 80, 175], sz: 720, cnt: 11, mix: ["drone", "drone", "split"], dark: false, boss: 0 },
    { n: 2, name: "NEON CROSSFIRE", sub: "DODGE SNIPER BEAMS", bg: [10, 12, 28], grid: [195, 140, 35], acc: [255, 190, 50], acc2: [255, 75, 95], sz: 740, cnt: 13, mix: ["drone", "shooter", "sniper", "split"], dark: false, boss: 0 },
    { n: 3, name: "VANGUARD RUSH", sub: "INCOMING LANCERS", bg: [20, 7, 14], grid: [175, 45, 75], acc: [255, 70, 100], acc2: [255, 185, 60], sz: 740, cnt: 15, mix: ["drone", "ram", "ram", "shooter", "sniper"], dark: false, boss: 0 },
    { n: 4, name: "ARC REACTOR", sub: "ELECTRIC PYLONS & SHIELDS", bg: [5, 18, 16], grid: [35, 175, 115], acc: [75, 255, 165], acc2: [80, 210, 255], sz: 760, cnt: 16, mix: ["drone", "shield", "shield", "shooter", "split"], pylons: 2, dark: false, boss: 0 },
    { n: 5, name: "IRON SENTINEL", sub: "SECTOR BOSS BATTLE", bg: [10, 14, 28], grid: [125, 145, 200], acc: [255, 205, 75], acc2: [75, 215, 255], sz: 700, cnt: 0, mix: ["drone"], pillars: 4, dark: false, boss: 1 },
    { n: 6, name: "GRAVITY WELL", sub: "SINGULARITY PULL", bg: [14, 7, 26], grid: [145, 70, 225], acc: [195, 115, 255], acc2: [0, 240, 255], sz: 760, cnt: 17, mix: ["drone", "split", "shooter", "brute"], wells: 1, dark: false, boss: 0 },
    { n: 7, name: "PRISM MATRIX", sub: "RICOCHET BUMPERS", bg: [16, 6, 22], grid: [215, 60, 175], acc: [255, 85, 210], acc2: [65, 245, 255], sz: 780, cnt: 18, mix: ["shooter", "sniper", "ram", "split", "shield"], pillars: 5, dark: false, boss: 0 },
    { n: 8, name: "SOLAR FLARE", sub: "SWEEPING HEAT BEAMS", bg: [24, 10, 5], grid: [220, 105, 30], acc: [255, 145, 45], acc2: [255, 230, 80], sz: 760, cnt: 19, mix: ["drone", "ram", "sniper", "brute", "shooter"], sweepRate: 210, dark: false, boss: 0 },
    { n: 9, name: "SWARM ENGINE", sub: "DESTROY THE HIVES", bg: [8, 20, 9], grid: [110, 205, 50], acc: [145, 255, 70], acc2: [255, 185, 45], sz: 780, cnt: 17, mix: ["hive", "hive", "split", "drone", "ram"], dark: false, boss: 0 },
    { n: 10, name: "SOLAR VORTEX", sub: "DUAL PHASE BOSS", bg: [24, 7, 10], grid: [235, 95, 55], acc: [255, 185, 55], acc2: [255, 65, 95], sz: 720, cnt: 0, mix: ["drone"], wells: 1, dark: false, boss: 2 },
    { n: 11, name: "BLACKOUT SECTOR", sub: "SPOTLIGHT ENGAGED", bg: [4, 7, 16], grid: [45, 145, 195], acc: [80, 240, 255], acc2: [255, 95, 185], sz: 760, cnt: 19, mix: ["drone", "sniper", "ram", "shield", "hive"], dark: true, boss: 0 },
    { n: 12, name: "RAIL CORRIDOR", sub: "LASER GATES ACTIVE", bg: [14, 14, 24], grid: [175, 115, 165], acc: [255, 115, 175], acc2: [145, 225, 255], sz: 780, cnt: 21, mix: ["shield", "sniper", "brute", "shooter", "ram"], pillars: 4, sweepRate: 165, dark: false, boss: 0 },
    { n: 13, name: "HYPER STORM", sub: "ORBITAL STRIKES", bg: [12, 6, 26], grid: [185, 65, 235], acc: [225, 95, 255], acc2: [95, 250, 255], sz: 780, cnt: 22, mix: ["drone", "ram", "hive", "brute", "sniper"], meteorRate: 95, dark: false, boss: 0 },
    { n: 14, name: "OVERDRIVE GAUNTLET", sub: "ALL HOSTILES UNLEASHED", bg: [22, 13, 6], grid: [235, 175, 50], acc: [255, 220, 85], acc2: [255, 70, 120], sz: 800, cnt: 25, mix: ["drone", "shooter", "sniper", "ram", "shield", "brute", "hive", "split"], pylons: 2, meteorRate: 135, dark: false, boss: 0 },
    { n: 15, name: "OMEGA ARCHITECT", sub: "FINAL 3-PHASE SHOWDOWN", bg: [9, 8, 22], grid: [165, 185, 255], acc: [255, 255, 255], acc2: [255, 85, 225], sz: 740, cnt: 0, mix: ["drone"], wells: 1, dark: false, boss: 3 }
];

// upgrades
var upgradePool = [
    { id: "twin", name: "TWIN CORE", desc: "+1 parallel\nshot stream", max: 3, col: [0, 235, 255] },
    { id: "spread", name: "NOVA FAN", desc: "+2 angled\nside bolts", max: 3, col: [85, 255, 185] },
    { id: "rate", name: "RAPID COIL", desc: "+24% faster\nfire rate", max: 5, col: [255, 220, 70] },
    { id: "dmg", name: "PLASMA AMP", desc: "+32% damage\n+10% crit", max: 5, col: [255, 105, 85] },
    { id: "pierce", name: "RAIL LANCE", desc: "+1 pierce &\nshield break", max: 4, col: [175, 130, 255] },
    { id: "bounce", name: "ECHO BOLT", desc: "+1 wall &\npillar bounce", max: 3, col: [255, 165, 65] },
    { id: "chain", name: "CHAIN ARC", desc: "Shots arc\nlightning", max: 3, col: [110, 225, 255] },
    { id: "missile", name: "HOMING POD", desc: "Auto-seeking\nmissiles", max: 3, col: [255, 120, 210] },
    { id: "orbit", name: "WING DRONE", desc: "+1 orbiting\nauto blaster", max: 4, col: [120, 255, 240] },
    { id: "spd", name: "ION THRUST", desc: "+14% speed\n-14% dash cd", max: 4, col: [75, 200, 255] },
    { id: "emp", name: "STORM CELL", desc: "+35% Nova\ngain & range", max: 4, col: [95, 175, 255] },
    { id: "mag", name: "FLUX PULL", desc: "+65% gem\nmagnet range", max: 3, col: [115, 255, 130] },
    { id: "hull", name: "AEGIS HULL", desc: "+1 Max HP\nrestore +2", max: 5, col: [95, 245, 155] },
    { id: "shield", name: "PHASE WARD", desc: "+1 Max Shield\neach level", max: 3, col: [120, 225, 255] }
];

// math
var clamp = function(v, lo, hi) {
    if (lo > hi) {
        return lo;
    }
    return constrain(v, lo, hi);
};

var distSq = function(x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    return dx * dx + dy * dy;
};

var circleHit = function(x1, y1, r1, x2, y2, r2) {
    var rr = r1 + r2;
    return distSq(x1, y1, x2, y2) <= rr * rr;
};

var segCircleHit = function(x1, y1, x2, y2, cx, cy, r) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var l2 = dx * dx + dy * dy;
    var t;
    var px;
    var py;
    if (l2 < 0.001) {
        return circleHit(x1, y1, 0, cx, cy, r);
    }
    t = clamp(((cx - x1) * dx + (cy - y1) * dy) / l2, 0, 1);
    px = x1 + t * dx;
    py = y1 + t * dy;
    return circleHit(px, py, 0, cx, cy, r);
};

var angDiff = function(a, b) {
    var d = (b - a + 180) % 360;
    if (d < 0) {
        d += 360;
    }
    return d - 180;
};

var toWX = function(sx) {
    return sx + camX - width / 2;
};

var toWY = function(sy) {
    return sy + camY - height / 2;
};

var mkBtn = function(cx, cy, w, h) {
    return { x: cx - w / 2, y: cy - h / 2, w: w, h: h, cx: cx, cy: cy };
};

var inBtn = function(px, py, b) {
    return px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h;
};

var cardRect = function(i) {
    var gap = width < 440 ? 10 : 16;
    var cw = clamp((width - gap * 4) / 3, 98, 160);
    var ch = clamp(height * 0.42, 152, 198);
    var sx = (width - (cw * 3 + gap * 2)) / 2;
    var sy = height / 2 - ch / 2 + 18;
    return { x: sx + i * (cw + gap), y: sy, w: cw, h: ch, cx: sx + i * (cw + gap) + cw / 2, cy: sy + ch / 2 };
};

var lvlBtnRect = function(idx) {
    var cols = 5;
    var c = idx % cols;
    var r = floor(idx / cols);
    var gap = width < 440 ? 8 : 12;
    var bw = clamp((width - gap * 6 - 36) / 5, 48, 72);
    var bh = clamp(bw * 0.85, 44, 62);
    var sx = (width - (bw * cols + gap * (cols - 1))) / 2;
    var sy = height * 0.27;
    return { x: sx + c * (bw + gap), y: sy + r * (bh + gap), w: bw, h: bh, cx: sx + c * (bw + gap) + bw / 2, cy: sy + r * (bh + gap) + bh / 2 };
};

// fx
var sfx = function(id, cdMs) {
    var now;
    if (!soundOn || isDemo) {
        return;
    }
    now = millis();
    if (lastSfx[id] !== undefined && now - lastSfx[id] < cdMs) {
        return;
    }
    lastSfx[id] = now;
    playSound(getSound(id));
};

var addShake = function(amt) {
    shakeAmt = min(22, max(shakeAmt, amt));
};

var addFlash = function(r, g, b, a) {
    flashCol = [r, g, b];
    flashA = max(flashA, a);
};

var addRipple = function(x, y, maxR, force) {
    if (ripples.length >= 5) {
        ripples.shift();
    }
    ripples.push({ x: x, y: y, r: 8, maxR: maxR, force: force });
};

var addRing = function(x, y, r0, r1, life, col, wt) {
    if (rings.length >= 24) {
        rings.shift();
    }
    rings.push({ x: x, y: y, r0: r0, r1: r1, r: r0, t: 0, life: life, col: col, wt: wt });
};

var addText = function(x, y, txt, col, sz) {
    if (texts.length >= 24) {
        texts.shift();
    }
    texts.push({ x: x, y: y, vy: -1.1, txt: txt, col: col, sz: sz, t: 0, life: 36 });
};

var addPart = function(x, y, vx, vy, sz, life, col, kind) {
    if (particles.length >= 160) {
        particles.shift();
    }
    particles.push({ x: x, y: y, vx: vx, vy: vy, sz: sz, t: 0, life: life, col: col, kind: kind, ang: random(0, 360), spin: random(-11, 11) });
};

var addBurst = function(x, y, cnt, spd, col, sz) {
    var i;
    var a;
    var sp;
    for (i = 0; i < cnt; i++) {
        a = random(0, 360);
        sp = random(spd * 0.3, spd);
        addPart(x, y, cos(a) * sp, sin(a) * sp, random(sz * 0.55, sz * 1.25), floor(random(14, 28)), col, i % 3 === 0 ? "sq" : "dot");
    }
};

var addBolt = function(x1, y1, x2, y2, col) {
    var pts = [{ x: x1, y: y1 }];
    var segs = 4;
    var i;
    var t;
    if (bolts.length >= 16) {
        bolts.shift();
    }
    for (i = 1; i < segs; i++) {
        t = i / segs;
        pts.push({ x: lerp(x1, x2, t) + random(-11, 11), y: lerp(y1, y2, t) + random(-11, 11) });
    }
    pts.push({ x: x2, y: y2 });
    bolts.push({ pts: pts, col: col, t: 0, life: 9 });
};

var addDrop = function(x, y, kind, val) {
    var a;
    var sp;
    if (drops.length >= 60) {
        return;
    }
    a = random(0, 360);
    sp = random(0.8, 2.3);
    drops.push({ x: x, y: y, vx: cos(a) * sp, vy: sin(a) * sp, kind: kind, val: val, t: 0, life: 600 });
};

var addGhost = function(x, y, ang, col) {
    if (ghosts.length >= 18) {
        ghosts.shift();
    }
    ghosts.push({ x: x, y: y, ang: ang, col: col, t: 0, life: 14 });
};

var initStars = function() {
    var i;
    stars = [];
    sparks = [];
    for (i = 0; i < 66; i++) {
        stars.push({ x: random(0, worldW), y: random(0, worldH), z: random(0.25, 0.85), s: random(1.2, 3.2), p: random(0, 360) });
    }
    for (i = 0; i < 26; i++) {
        sparks.push({ x: random(0, worldW), y: random(0, worldH), vy: random(-0.9, -0.25), vx: random(-0.35, 0.35), s: random(2, 4.5), p: random(0, 360) });
    }
};

// upgrades
var getUpLvl = function(id) {
    if (upLevels[id] === undefined) {
        return 0;
    }
    return upLevels[id];
};

var pickUpgrades = function() {
    var avail = [];
    var i;
    var idx;
    var tmp;
    for (i = 0; i < upgradePool.length; i++) {
        if (getUpLvl(upgradePool[i].id) < upgradePool[i].max) {
            avail.push(upgradePool[i]);
        }
    }
    for (i = avail.length - 1; i > 0; i--) {
        idx = floor(random(0, i + 1));
        tmp = avail[i];
        avail[i] = avail[idx];
        avail[idx] = tmp;
    }
    upChoices = [];
    for (i = 0; i < 3; i++) {
        if (i < avail.length) {
            upChoices.push(avail[i]);
        } else {
            upChoices.push({ id: "bonus", name: "HYPER PACK", desc: "Heal +2 HP\n+2500 score", max: 99, col: [255, 215, 70] });
        }
    }
};

var rebuildOrbits = function() {
    var i;
    player.orbits = [];
    for (i = 0; i < player.orbitCount; i++) {
        player.orbits.push({ ang: i * (360 / max(1, player.orbitCount)), cd: 6 });
    }
};

var applyUpObj = function(id) {
    if (id === "bonus") {
        player.hp = min(player.maxHp, player.hp + 2);
        score += 2500;
        return;
    }
    upLevels[id] = getUpLvl(id) + 1;
    if (id === "twin") {
        player.twin += 1;
    } else if (id === "spread") {
        player.spread += 1;
    } else if (id === "rate") {
        player.fireDelay = max(4.0, player.fireDelay * 0.78);
    } else if (id === "dmg") {
        player.dmg = round(player.dmg * 1.32);
        player.crit = min(0.75, player.crit + 0.1);
    } else if (id === "pierce") {
        player.pierce += 1;
    } else if (id === "bounce") {
        player.bounce += 1;
    } else if (id === "chain") {
        player.chain += 1;
    } else if (id === "missile") {
        player.missile += 1;
    } else if (id === "orbit") {
        player.orbitCount += 1;
        rebuildOrbits();
    } else if (id === "spd") {
        player.speed *= 1.14;
        player.dashMaxCd = max(22, round(player.dashMaxCd * 0.86));
    } else if (id === "emp") {
        player.empGain *= 1.35;
        player.empRad += 52;
    } else if (id === "mag") {
        player.magRad = round(player.magRad * 1.65);
    } else if (id === "hull") {
        player.maxHp += 1;
        player.hp = min(player.maxHp, player.hp + 2);
    } else if (id === "shield") {
        player.maxShield += 1;
        player.shield = player.maxShield;
    }
};

var buildHazards = function(lv) {
    var i;
    var a;
    var d;
    pillars = [];
    wells = [];
    pylons = [];
    sweeps = [];
    meteors = [];
    if (lv.pillars) {
        for (i = 0; i < lv.pillars; i++) {
            if (lv.pillars === 5 && i === 4) {
                pillars.push({ x: worldW / 2, y: worldH / 2, r: 26, hitF: 0 });
            } else {
                a = i * (360 / min(4, lv.pillars)) + 45;
                d = worldW * 0.25;
                pillars.push({ x: worldW / 2 + cos(a) * d, y: worldH / 2 + sin(a) * d, r: 24, hitF: 0 });
            }
        }
    }
    if (lv.wells) {
        for (i = 0; i < lv.wells; i++) {
            wells.push({ x: worldW / 2, y: worldH / 2, r: 175, pull: lv.boss === 3 ? 0.14 : (lv.boss === 2 ? 0.13 : 0.11) });
        }
    }
    if (lv.pylons) {
        for (i = 0; i < lv.pylons; i++) {
            a = i * 180;
            d = worldW * 0.23;
            pylons.push({ x: worldW / 2 + cos(a) * d, y: worldH / 2 + sin(a) * d, r: 15, t: i * 95, period: 190, blastR: 112 });
        }
    }
};

var buildQueue = function(lv) {
    var q = [];
    var i;
    var idx;
    var tmp;
    if (lv.boss > 0) {
        return q;
    }
    for (i = 0; i < lv.cnt; i++) {
        q.push(lv.mix[floor(random(0, lv.mix.length))]);
    }
    for (i = q.length - 1; i > 0; i--) {
        idx = floor(random(0, i + 1));
        tmp = q[i];
        q[i] = q[idx];
        q[idx] = tmp;
    }
    return q;
};

// spawn
var spawnEnemy = function(kind, x, y, mini, instant) {
    var sc = 1 + (level - 1) * 0.16;
    var e = {
        kind: kind, x: x, y: y, vx: 0, vy: 0, ang: random(0, 360),
        r: 12, hp: 20, maxHp: 20, spd: 1.6, pts: 100, col: [255, 75, 165],
        cd: floor(random(28, 72)), hitF: 0, spawnT: instant ? 0 : (mini ? 6 : 36),
        mini: mini ? true : false, dead: false, isBoss: false, bossId: 0,
        aimT: 0, aimAng: 0, ramT: 0, ramAng: 0, phase: 1, phaseT: 0,
        beamAng: 0, beamWarnT: 0, beamFireT: 0, beamCount: 2, orbs: [], name: ""
    };
    if (kind === "drone") {
        e.r = mini ? 8 : 11;
        e.hp = round((mini ? 12 : 20) * sc);
        e.spd = mini ? 2.55 : random(1.65, 2.2);
        e.pts = mini ? 60 : 100;
        e.col = mini ? [95, 255, 175] : [255, 75, 165];
    } else if (kind === "split") {
        e.r = 15;
        e.hp = round(34 * sc);
        e.spd = 1.35;
        e.pts = 160;
        e.col = [70, 255, 155];
    } else if (kind === "shooter") {
        e.r = 14;
        e.hp = round(40 * sc);
        e.spd = 1.3;
        e.pts = 180;
        e.col = [255, 190, 50];
        e.cd = floor(random(30, 70));
    } else if (kind === "sniper") {
        e.r = 13;
        e.hp = round(36 * sc);
        e.spd = 1.15;
        e.pts = 220;
        e.col = [255, 65, 85];
        e.cd = floor(random(35, 80));
    } else if (kind === "ram") {
        e.r = 13;
        e.hp = round(36 * sc);
        e.spd = 1.5;
        e.pts = 210;
        e.col = [255, 95, 65];
        e.cd = floor(random(40, 75));
    } else if (kind === "shield") {
        e.r = 15;
        e.hp = round(54 * sc);
        e.spd = 1.15;
        e.pts = 260;
        e.col = [70, 225, 255];
    } else if (kind === "brute") {
        e.r = 21;
        e.hp = round(110 * sc);
        e.spd = 0.85;
        e.pts = 380;
        e.col = [190, 105, 255];
        e.cd = 55;
    } else if (kind === "hive") {
        e.r = 20;
        e.hp = round(92 * sc);
        e.spd = 0.55;
        e.pts = 360;
        e.col = [145, 255, 65];
        e.cd = 95;
    }
    e.maxHp = e.hp;
    if (!mini && !instant) {
        addRing(x, y, 42, e.r + 6, 30, e.col, 2.2);
    }
    enemies.push(e);
};

var spawnBoss = function(bossId, instant) {
    var cx = worldW / 2;
    var cy = max(145, worldH * 0.28);
    var i;
    var orbCnt = bossId === 1 ? 2 : (bossId === 2 ? 3 : 4);
    var e = {
        kind: "boss", x: cx, y: cy, vx: 0, vy: 0, ang: 90,
        r: bossId === 3 ? 40 : (bossId === 2 ? 36 : 34),
        hp: bossId === 1 ? 1050 : (bossId === 2 ? 2150 : 3900),
        maxHp: 1050, spd: 1.25, pts: bossId * 3000,
        col: bossId === 1 ? [255, 205, 75] : (bossId === 2 ? [255, 115, 50] : [255, 255, 255]),
        cd: instant ? 18 : 55, hitF: 0, spawnT: instant ? 0 : 58, mini: false, dead: false,
        isBoss: true, bossId: bossId, aimT: 0, aimAng: 90, ramT: 0, ramAng: 0,
        phase: 1, phaseT: instant ? 40 : 0, beamAng: 0, beamWarnT: 0, beamFireT: 0,
        beamCount: bossId === 3 ? 4 : 2, orbs: [],
        name: bossId === 1 ? "IRON SENTINEL" : (bossId === 2 ? "SOLAR VORTEX" : "OMEGA ARCHITECT")
    };
    e.maxHp = e.hp;
    for (i = 0; i < orbCnt; i++) {
        e.orbs.push({ ang: i * (360 / orbCnt), cd: instant ? 20 + i * 14 : 45 + i * 18 });
    }
    if (!instant) {
        addRing(cx, cy, 130, e.r + 12, 48, e.col, 3.5);
        addRipple(cx, cy, 260, 14);
        sfx("retro/rumble", 300);
    }
    enemies.push(e);
};

var spawnEBullet = function(x, y, ang, spd, r, col, life) {
    if (eBullets.length >= 180) {
        return;
    }
    eBullets.push({ x: x, y: y, vx: cos(ang) * spd, vy: sin(ang) * spd, r: r, col: col, life: life, grazed: false });
};

// init
var startLevel = function(num) {
    level = clamp(num, 1, maxLevels);
    curLvl = levels[level - 1];
    worldW = curLvl.sz;
    worldH = curLvl.sz;
    initStars();
    bullets = [];
    eBullets = [];
    enemies = [];
    sweeps = [];
    meteors = [];
    spawnQueue = buildQueue(curLvl);
    buildHazards(curLvl);
    player.x = worldW / 2;
    player.y = curLvl.boss > 0 ? worldH * 0.72 : (curLvl.wells ? worldH * 0.76 : worldH / 2);
    player.vx = 0;
    player.vy = 0;
    player.invuln = 45;
    if (player.maxShield > 0 && level > 1) {
        player.shield = player.maxShield;
    }
    if (curLvl.boss > 0) {
        spawnBoss(curLvl.boss, false);
    }
    spawnT = 32;
    hazardT = 95;
    introT = 125;
    clearT = 0;
    camX = player.x;
    camY = player.y;
    fireLock = 14;
    state = "play";
};

var applyUpgrade = function(idx) {
    var up = upChoices[idx];
    if (!up) {
        return;
    }
    applyUpObj(up.id);
    addRing(player.x, player.y, 12, 95, 24, up.col, 3);
    addText(player.x, player.y - 26, up.name, up.col, 13);
    sfx("retro/coin", 80);
    startLevel(level + 1);
};

var initGame = function(startNum) {
    var boostCount = floor((startNum - 1) * 0.58);
    var pool = ["twin", "rate", "dmg", "spread", "pierce", "chain", "orbit", "missile", "hull", "shield", "emp", "bounce", "spd"];
    var i;
    isDemo = false;
    player = {
        x: 370, y: 370, vx: 0, vy: 0, r: 10, ang: -90,
        hp: 5, maxHp: 5, shield: 1, maxShield: 1,
        speed: 3.55, fireCd: 0, fireDelay: 10, shotCnt: 0,
        dmg: 15, crit: 0.1, twin: 0, spread: 0, pierce: 0,
        bounce: 0, chain: 0, missile: 0, orbitCount: 0, orbits: [],
        dashTime: 0, dashCd: 0, dashMaxCd: 60, dashDx: 0, dashDy: -1,
        emp: 100, empGain: 1, empRad: 215, magRad: 92,
        invuln: 0, hyperT: 0, recoil: 0
    };
    upLevels = {};
    upChoices = [];
    particles = [];
    rings = [];
    ripples = [];
    drops = [];
    texts = [];
    ghosts = [];
    bolts = [];
    score = 0;
    combo = 1;
    comboT = 0;
    maxCombo = 1;
    kills = 0;
    damageTaken = 0;
    isNewBest = false;
    shakeAmt = 0;
    hitstop = 0;
    slowMo = 0;
    flashA = 0;
    winT = 0;
    overT = 0;
    showLevels = false;
    showHelp = false;
    for (i = 0; i < boostCount; i++) {
        applyUpObj(pool[i % pool.length]);
    }
    startLevel(startNum);
};

// demo
var spawnDemoWave = function(stageIdx) {
    var picks = [14, 9, 12, 6];
    var lvIdx = picks[stageIdx % picks.length];
    var i;
    var a;
    var d;
    level = lvIdx + 1;
    curLvl = levels[lvIdx];
    worldW = 700;
    worldH = 700;
    initStars();
    buildHazards(curLvl);
    bullets = [];
    eBullets = [];
    enemies = [];
    sweeps = [];
    meteors = [];
    drops = [];
    demoTimer = 0;
    player.x = worldW / 2;
    player.y = worldH * 0.68;
    player.vx = 0;
    player.vy = 0;
    player.emp = 72;
    player.hp = player.maxHp;
    player.shield = player.maxShield;
    camX = worldW / 2;
    camY = worldH / 2;
    if (curLvl.boss > 0) {
        spawnBoss(curLvl.boss, true);
        enemies[0].hp = round(enemies[0].maxHp * 0.42);
        for (i = 0; i < 4; i++) {
            a = i * 90 + 45;
            spawnEnemy(i % 2 === 0 ? "drone" : "sniper", worldW / 2 + cos(a) * 185, worldH / 2 + sin(a) * 145, false, true);
        }
    } else {
        for (i = 0; i < 8; i++) {
            a = i * 45;
            d = 155 + (i % 2) * 55;
            spawnEnemy(curLvl.mix[i % curLvl.mix.length], worldW / 2 + cos(a) * d, worldH / 2 + sin(a) * d, false, true);
        }
    }
    for (i = 0; i < 10; i++) {
        a = i * 36;
        spawnEBullet(worldW / 2, worldH * 0.34, a, 3.0, 5, curLvl.acc2, 140);
    }
    addRing(worldW / 2, worldH / 2, 15, 220, 32, curLvl.acc, 4);
    addRipple(worldW / 2, worldH / 2, 260, 14);
    addFlash(curLvl.acc[0], curLvl.acc[1], curLvl.acc[2], 65);
};

var initDemoBattle = function() {
    var kit = ["twin", "twin", "spread", "rate", "rate", "rate", "dmg", "dmg", "chain", "missile", "missile", "orbit", "orbit", "orbit", "pierce", "bounce", "spd", "emp"];
    var i;
    isDemo = true;
    state = "menu";
    showLevels = false;
    showHelp = false;
    demoStage = 0;
    upLevels = {};
    particles = [];
    rings = [];
    ripples = [];
    drops = [];
    texts = [];
    ghosts = [];
    bolts = [];
    shakeAmt = 0;
    hitstop = 0;
    slowMo = 0;
    flashA = 0;
    winT = 0;
    overT = 0;
    clearT = 0;
    introT = 0;
    score = 0;
    combo = 4;
    comboT = 200;
    player = {
        x: 350, y: 480, vx: 0, vy: 0, r: 10, ang: -90,
        hp: 6, maxHp: 6, shield: 2, maxShield: 2,
        speed: 3.85, fireCd: 0, fireDelay: 10, shotCnt: 0,
        dmg: 14, crit: 0.25, twin: 0, spread: 0, pierce: 0,
        bounce: 0, chain: 0, missile: 0, orbitCount: 0, orbits: [],
        dashTime: 0, dashCd: 0, dashMaxCd: 46, dashDx: 0, dashDy: -1,
        emp: 72, empGain: 1.5, empRad: 235, magRad: 120,
        invuln: 0, hyperT: 90, recoil: 0
    };
    for (i = 0; i < kit.length; i++) {
        applyUpObj(kit[i]);
    }
    spawnDemoWave(demoStage);
};

// combat
var onEnemyKilled = function(e) {
    var k;
    var a;
    var pts = e.pts * combo;
    if (!isDemo) {
        kills += 1;
        score += pts;
        combo = min(25, combo + (e.isBoss ? 5 : 1));
        comboT = 175;
        maxCombo = max(maxCombo, combo);
    }
    player.emp = min(100, player.emp + (e.isBoss ? 55 : (e.kind === "brute" || e.kind === "hive" ? 20 : 10)) * player.empGain);
    addBurst(e.x, e.y, e.isBoss ? 44 : (e.kind === "brute" ? 22 : 13), e.isBoss ? 6.8 : 4.4, e.col, e.isBoss ? 7.2 : 5);
    addRing(e.x, e.y, e.r * 0.5, e.r * 3.2, 22, e.col, e.isBoss ? 4.5 : 2.3);
    addRipple(e.x, e.y, e.isBoss ? 260 : 128, e.isBoss ? 15 : 8);
    if (!isDemo) {
        addText(e.x, e.y - e.r, "+" + pts, e.col, e.isBoss ? 16 : 11);
    }
    if (e.isBoss) {
        addShake(isDemo ? 15 : 18);
        hitstop = isDemo ? 4 : 10;
        addFlash(255, 255, 255, isDemo ? 95 : 130);
        eBullets = [];
        sfx("retro/boom1", 80);
        if (!isDemo) {
            for (k = 0; k < 6; k++) {
                addDrop(e.x, e.y, "gem", 200);
            }
            addDrop(e.x, e.y, "hp", 2);
            if (level === maxLevels) {
                winT = 115;
                slowMo = 75;
                if (score > bestScore) {
                    bestScore = score;
                    isNewBest = true;
                }
            }
        }
    } else {
        if (e.kind === "brute" || e.kind === "hive") {
            addShake(8);
            hitstop = isDemo ? 2 : 3;
            sfx("retro/boom1", 90);
            addDrop(e.x, e.y, "gem", 150);
            if (!isDemo && random(0, 100) < 28) {
                addDrop(e.x, e.y, "hp", 1);
            }
        } else {
            addShake(3.6);
            sfx("retro/boom1", 100);
            addDrop(e.x, e.y, "gem", e.mini ? 40 : 80);
            if (!isDemo && random(0, 100) < 6) {
                addDrop(e.x, e.y, "hp", 1);
            }
        }
        if (e.kind === "split" && !e.mini && enemies.length < 18) {
            for (k = 0; k < 2; k++) {
                a = random(0, 360);
                spawnEnemy("drone", clamp(e.x + cos(a) * 14, 24, worldW - 24), clamp(e.y + sin(a) * 14, 24, worldH - 24), true, false);
            }
        }
    }
};

var damageEnemy = function(e, amt, col, isCrit, kbX, kbY, jumpsLeft) {
    var kbMult;
    var bestD;
    var bestE;
    var j;
    var d2;
    if (e.dead || e.spawnT > 0) {
        return;
    }
    e.hp -= amt;
    e.hitF = 4;
    kbMult = e.isBoss ? 0.04 : (e.kind === "brute" || e.kind === "hive" ? 0.25 : 1);
    e.vx += kbX * kbMult;
    e.vy += kbY * kbMult;
    if (!isDemo) {
        addText(e.x + random(-8, 8), e.y - e.r - 4, isCrit ? (amt + "!") : ("" + amt), isCrit ? [255, 230, 80] : col, isCrit ? 13 : 10);
    }
    if (e.hp <= 0) {
        e.dead = true;
    }
    if (jumpsLeft > 0) {
        bestD = 148 * 148;
        bestE = null;
        for (j = 0; j < enemies.length; j++) {
            if (enemies[j] !== e && !enemies[j].dead && enemies[j].spawnT <= 0) {
                d2 = distSq(e.x, e.y, enemies[j].x, enemies[j].y);
                if (d2 < bestD) {
                    bestD = d2;
                    bestE = enemies[j];
                }
            }
        }
        if (bestE !== null) {
            addBolt(e.x, e.y, bestE.x, bestE.y, [105, 235, 255]);
            damageEnemy(bestE, max(4, round(amt * 0.65)), [105, 235, 255], false, 0, 0, jumpsLeft - 1);
        }
    }
};

var cleanDeadEnemies = function() {
    var i;
    var dead;
    for (i = enemies.length - 1; i >= 0; i--) {
        if (enemies[i].dead) {
            dead = enemies[i];
            enemies.splice(i, 1);
            onEnemyKilled(dead);
        }
    }
};

var damagePlayer = function(amt) {
    var i;
    var a;
    if (isDemo) {
        if (player.invuln <= 0) {
            player.invuln = 36;
            addRing(player.x, player.y, 10, 68, 16, [0, 235, 255], 2.5);
        }
        return;
    }
    if (player.invuln > 0 || state !== "play" || winT > 0) {
        return;
    }
    damageTaken += amt;
    if (player.shield > 0) {
        player.shield -= 1;
        player.invuln = 56;
        addShake(9);
        addFlash(100, 225, 255, 95);
        addRing(player.x, player.y, 12, 95, 22, [100, 225, 255], 3.5);
        addText(player.x, player.y - 22, "WARD BREAK", [110, 235, 255], 12);
        sfx("retro/hit1", 120);
        for (i = eBullets.length - 1; i >= 0; i--) {
            if (circleHit(player.x, player.y, 115, eBullets[i].x, eBullets[i].y, eBullets[i].r)) {
                eBullets.splice(i, 1);
            }
        }
        return;
    }
    player.hp -= amt;
    player.invuln = 68;
    combo = max(1, floor(combo * 0.5));
    addShake(12);
    addFlash(255, 55, 75, 115);
    addBurst(player.x, player.y, 16, 4.4, [255, 80, 100], 5);
    addRing(player.x, player.y, 10, 105, 22, [255, 75, 95], 3);
    sfx("retro/hit1", 100);
    for (i = eBullets.length - 1; i >= 0; i--) {
        if (circleHit(player.x, player.y, 90, eBullets[i].x, eBullets[i].y, eBullets[i].r)) {
            a = atan2(eBullets[i].y - player.y, eBullets[i].x - player.x);
            eBullets[i].vx = cos(a) * 4;
            eBullets[i].vy = sin(a) * 4;
        }
    }
    if (player.hp <= 0) {
        player.hp = 0;
        if (score > bestScore) {
            bestScore = score;
            isNewBest = true;
        }
        addBurst(player.x, player.y, 38, 6.2, [0, 235, 255], 6);
        addRipple(player.x, player.y, 260, 14);
        sfx("retro/boom1", 60);
        state = "over";
        overT = 40;
    }
};

var fireMissile = function(ang) {
    if (bullets.length >= 96) {
        return;
    }
    bullets.push({
        x: player.x + cos(ang) * 12, y: player.y + sin(ang) * 12,
        vx: cos(ang) * 4.4, vy: sin(ang) * 4.4, spd: 6.4,
        r: 5, dmg: round(player.dmg * 1.45), crit: false,
        pierce: 0, bounce: 0, life: 130, missile: true,
        col: [255, 115, 215], hitIds: []
    });
};

var fireWeapon = function() {
    var ang = player.ang;
    var hyper = player.hyperT > 0;
    var streams = 1 + player.twin;
    var spOff = 8;
    var nx = -sin(ang);
    var ny = cos(ang);
    var i;
    var off;
    var spd = hyper ? 11.4 : 9.4;
    var isCrit;
    var dmg;
    var bCol = hyper ? [255, 230, 80] : [0, 240, 255];
    var fAng;
    for (i = 0; i < streams; i++) {
        if (bullets.length >= 96) {
            break;
        }
        off = (i - (streams - 1) / 2) * spOff;
        isCrit = random(0, 1) < player.crit + (hyper ? 0.25 : 0);
        dmg = round(player.dmg * (isCrit ? 1.85 : 1) * (hyper ? 1.35 : 1));
        bullets.push({
            x: player.x + cos(ang) * 14 + nx * off,
            y: player.y + sin(ang) * 14 + ny * off,
            vx: cos(ang) * spd, vy: sin(ang) * spd, spd: spd,
            r: isCrit ? 5.5 : 4, dmg: dmg, crit: isCrit,
            pierce: player.pierce + (hyper ? 1 : 0), bounce: player.bounce,
            life: 72, missile: false, col: isCrit ? [255, 225, 75] : bCol, hitIds: []
        });
    }
    for (i = 1; i <= player.spread; i++) {
        if (bullets.length >= 96) {
            break;
        }
        fAng = ang + i * 11;
        bullets.push({
            x: player.x + cos(fAng) * 12, y: player.y + sin(fAng) * 12,
            vx: cos(fAng) * (spd * 0.92), vy: sin(fAng) * (spd * 0.92), spd: spd * 0.92,
            r: 3.5, dmg: round(player.dmg * 0.78), crit: false,
            pierce: player.pierce, bounce: player.bounce, life: 58,
            missile: false, col: [85, 255, 195], hitIds: []
        });
        fAng = ang - i * 11;
        bullets.push({
            x: player.x + cos(fAng) * 12, y: player.y + sin(fAng) * 12,
            vx: cos(fAng) * (spd * 0.92), vy: sin(fAng) * (spd * 0.92), spd: spd * 0.92,
            r: 3.5, dmg: round(player.dmg * 0.78), crit: false,
            pierce: player.pierce, bounce: player.bounce, life: 58,
            missile: false, col: [85, 255, 195], hitIds: []
        });
    }
    player.shotCnt += 1;
    if (player.missile > 0 && player.shotCnt % max(2, 6 - player.missile) === 0) {
        for (i = 0; i < player.missile; i++) {
            fireMissile(ang + (i === 0 ? 45 : (i === 1 ? -45 : random(-80, 80))));
        }
    }
    addPart(player.x + cos(ang) * 16, player.y + sin(ang) * 16, cos(ang) * 1.5, sin(ang) * 1.5, 7, 5, bCol, "dot");
    player.recoil = 4.5;
    player.fireCd = max(3.0, player.fireDelay * (hyper ? 0.56 : 1));
    sfx("retro/laser1", 105);
};

var triggerDash = function(dirX, dirY) {
    var dx = dirX;
    var dy = dirY;
    var len;
    if (player.dashCd > 0 || player.dashTime > 0) {
        return;
    }
    if (dx === 0 && dy === 0) {
        dx = cos(player.ang);
        dy = sin(player.ang);
    } else {
        len = sqrt(dx * dx + dy * dy);
        dx /= len;
        dy /= len;
    }
    player.dashDx = dx;
    player.dashDy = dy;
    player.dashTime = 11;
    player.dashCd = player.dashMaxCd;
    player.invuln = max(player.invuln, 16);
    addRing(player.x, player.y, 6, 44, 15, [0, 240, 255], 2.5);
    addRipple(player.x, player.y, 96, 6);
    sfx("retro/jump1", 120);
};

var triggerNova = function() {
    var i;
    var e;
    var a;
    if (player.emp < 100) {
        return;
    }
    player.emp = 0;
    player.hyperT = 260;
    player.invuln = max(player.invuln, 35);
    addShake(isDemo ? 13 : 15);
    hitstop = isDemo ? 3 : 5;
    addFlash(85, 225, 255, isDemo ? 85 : 130);
    addRing(player.x, player.y, 14, player.empRad, 28, [0, 240, 255], 5.5);
    addRing(player.x, player.y, 10, player.empRad * 0.72, 22, [255, 230, 85], 3);
    addRipple(player.x, player.y, player.empRad * 1.35, 18);
    addText(player.x, player.y - 32, "TMH NOVA!", [255, 230, 80], 15);
    sfx("retro/boom1", 60);
    for (i = eBullets.length - 1; i >= 0; i--) {
        if (circleHit(player.x, player.y, player.empRad, eBullets[i].x, eBullets[i].y, eBullets[i].r)) {
            addPart(eBullets[i].x, eBullets[i].y, 0, 0, 5, 14, [95, 235, 255], "sq");
            eBullets.splice(i, 1);
            if (!isDemo) {
                score += 20 * combo;
            }
        }
    }
    for (i = 0; i < enemies.length; i++) {
        e = enemies[i];
        if (circleHit(player.x, player.y, player.empRad, e.x, e.y, e.r)) {
            a = atan2(e.y - player.y, e.x - player.x);
            damageEnemy(e, round(48 + player.dmg * 1.9), [95, 240, 255], true, cos(a) * 10, sin(a) * 10, 0);
        }
    }
    cleanDeadEnemies();
};

var resolvePillars = function(ent) {
    var i;
    var p;
    var d;
    var a;
    for (i = 0; i < pillars.length; i++) {
        p = pillars[i];
        d = dist(ent.x, ent.y, p.x, p.y);
        if (d < ent.r + p.r && d > 0.01) {
            a = atan2(ent.y - p.y, ent.x - p.x);
            ent.x = p.x + cos(a) * (ent.r + p.r);
            ent.y = p.y + sin(a) * (ent.r + p.r);
        }
    }
    ent.x = clamp(ent.x, ent.r + 12, worldW - ent.r - 12);
    ent.y = clamp(ent.y, ent.r + 12, worldH - ent.r - 12);
};

// update
var updateEffects = function() {
    var i;
    for (i = sparks.length - 1; i >= 0; i--) {
        sparks[i].x += sparks[i].vx;
        sparks[i].y += sparks[i].vy;
        if (sparks[i].y < 0) {
            sparks[i].y = worldH;
            sparks[i].x = random(0, worldW);
        }
        if (sparks[i].x < 0) {
            sparks[i].x = worldW;
        } else if (sparks[i].x > worldW) {
            sparks[i].x = 0;
        }
    }
    for (i = particles.length - 1; i >= 0; i--) {
        particles[i].t += 1;
        particles[i].x += particles[i].vx;
        particles[i].y += particles[i].vy;
        particles[i].vx *= 0.94;
        particles[i].vy *= 0.94;
        particles[i].ang += particles[i].spin;
        if (particles[i].t >= particles[i].life) {
            particles.splice(i, 1);
        }
    }
    for (i = rings.length - 1; i >= 0; i--) {
        rings[i].t += 1;
        rings[i].r = lerp(rings[i].r0, rings[i].r1, rings[i].t / rings[i].life);
        if (rings[i].t >= rings[i].life) {
            rings.splice(i, 1);
        }
    }
    for (i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += 11;
        ripples[i].force *= 0.93;
        if (ripples[i].r >= ripples[i].maxR) {
            ripples.splice(i, 1);
        }
    }
    for (i = texts.length - 1; i >= 0; i--) {
        texts[i].t += 1;
        texts[i].y += texts[i].vy;
        if (texts[i].t >= texts[i].life) {
            texts.splice(i, 1);
        }
    }
    for (i = ghosts.length - 1; i >= 0; i--) {
        ghosts[i].t += 1;
        if (ghosts[i].t >= ghosts[i].life) {
            ghosts.splice(i, 1);
        }
    }
    for (i = bolts.length - 1; i >= 0; i--) {
        bolts[i].t += 1;
        if (bolts[i].t >= bolts[i].life) {
            bolts.splice(i, 1);
        }
    }
    if (flashA > 0) {
        flashA = max(0, flashA - 7);
    }
    if (shakeAmt > 0.2) {
        shakeX = random(-shakeAmt, shakeAmt);
        shakeY = random(-shakeAmt, shakeAmt);
        shakeAmt *= 0.85;
    } else {
        shakeAmt = 0;
        shakeX = 0;
        shakeY = 0;
    }
};

var updateCamera = function() {
    var lookX;
    var lookY;
    var tx;
    var ty;
    var hw = width / 2;
    var hh = height / 2;
    if (isDemo) {
        tx = lerp(worldW / 2, player.x, 0.35);
        ty = lerp(worldH * 0.48, player.y, 0.25);
    } else {
        lookX = clamp(mouseX - width / 2, -width / 2, width / 2) * 0.14;
        lookY = clamp(mouseY - height / 2, -height / 2, height / 2) * 0.14;
        tx = player.x + lookX;
        ty = player.y + lookY;
    }
    if (worldW <= width) {
        tx = worldW / 2;
    } else {
        tx = clamp(tx, hw, worldW - hw);
    }
    if (worldH <= height) {
        ty = worldH / 2;
    } else {
        ty = clamp(ty, hh, worldH - hh);
    }
    camX = lerp(camX, tx, isDemo ? 0.08 : 0.14);
    camY = lerp(camY, ty, isDemo ? 0.08 : 0.14);
};

var updatePlayer = function() {
    var dx = 0;
    var dy = 0;
    var len;
    var mx = toWX(mouseX);
    var my = toWY(mouseY);
    if (player.invuln > 0) {
        player.invuln -= 1;
    }
    if (player.dashCd > 0) {
        player.dashCd -= 1;
    }
    if (player.fireCd > 0) {
        player.fireCd -= 1;
    }
    if (player.hyperT > 0) {
        player.hyperT -= 1;
    }
    if (player.recoil > 0) {
        player.recoil *= 0.72;
    }
    if (fireLock > 0) {
        fireLock -= 1;
    }
    player.ang = atan2(my - player.y, mx - player.x);
    if (player.dashTime > 0) {
        player.dashTime -= 1;
        player.x += player.dashDx * 9.8;
        player.y += player.dashDy * 9.8;
        if (player.dashTime % 2 === 0) {
            addGhost(player.x, player.y, player.ang, player.hyperT > 0 ? [255, 225, 70] : [0, 235, 255]);
        }
    } else {
        if (keys[65] || keys[LEFT]) {
            dx -= 1;
        }
        if (keys[68] || keys[RIGHT]) {
            dx += 1;
        }
        if (keys[87] || keys[UP]) {
            dy -= 1;
        }
        if (keys[83] || keys[DOWN]) {
            dy += 1;
        }
        if (dx !== 0 || dy !== 0) {
            len = sqrt(dx * dx + dy * dy);
            dx /= len;
            dy /= len;
            player.vx = lerp(player.vx, dx * player.speed, 0.34);
            player.vy = lerp(player.vy, dy * player.speed, 0.34);
            if (worldT % 3 === 0) {
                addPart(player.x - dx * 9, player.y - dy * 9, -dx * 1.4 + random(-0.5, 0.5), -dy * 1.4 + random(-0.5, 0.5), 3.6, 12, player.hyperT > 0 ? [255, 225, 80] : curLvl.acc, "dot");
            }
        } else {
            player.vx *= 0.76;
            player.vy *= 0.76;
        }
        player.x += player.vx;
        player.y += player.vy;
    }
    resolvePillars(player);
    if ((mouseIsPressed && mouseButton === LEFT || autoFire) && fireLock <= 0 && player.fireCd <= 0 && winT <= 0) {
        fireWeapon();
    }
};

var updateDemoAI = function() {
    var i;
    var bestD = 9999999;
    var target = null;
    var d2;
    var fx = cos(worldT * 0.85) * 0.75;
    var fy = sin(worldT * 0.85) * 0.75;
    var dx;
    var dy;
    var d;
    var len;
    var closeThreat = false;
    var orbitA;
    var targetAng;
    var tx;
    var ty;
    if (player.invuln > 0) {
        player.invuln -= 1;
    }
    if (player.dashCd > 0) {
        player.dashCd -= 1;
    }
    if (player.fireCd > 0) {
        player.fireCd -= 1;
    }
    if (player.hyperT > 0) {
        player.hyperT -= 1;
    }
    if (player.recoil > 0) {
        player.recoil *= 0.72;
    }
    player.emp = min(100, player.emp + 0.16);
    for (i = 0; i < enemies.length; i++) {
        if (!enemies[i].dead && enemies[i].spawnT <= 0) {
            d2 = distSq(player.x, player.y, enemies[i].x, enemies[i].y);
            if (d2 < bestD) {
                bestD = d2;
                target = enemies[i];
            }
            if (d2 < 120 * 120) {
                d = max(12, sqrt(d2));
                fx += ((player.x - enemies[i].x) / d) * (1 - d / 120) * 2.4;
                fy += ((player.y - enemies[i].y) / d) * (1 - d / 120) * 2.4;
            }
        }
    }
    for (i = 0; i < eBullets.length; i++) {
        d2 = distSq(player.x, player.y, eBullets[i].x, eBullets[i].y);
        if (d2 < 85 * 85) {
            d = max(8, sqrt(d2));
            fx += ((player.x - eBullets[i].x) / d) * (1 - d / 85) * 3.1;
            fy += ((player.y - eBullets[i].y) / d) * (1 - d / 85) * 3.1;
            if (d < 36) {
                closeThreat = true;
            }
        }
    }
    orbitA = worldT * 0.9;
    tx = worldW / 2 + cos(orbitA) * 145;
    ty = worldH * 0.56 + sin(orbitA) * 105;
    fx += (tx - player.x) * 0.012;
    fy += (ty - player.y) * 0.012;
    if (player.x < 120) {
        fx += 1.6;
    } else if (player.x > worldW - 120) {
        fx -= 1.6;
    }
    if (player.y < 140) {
        fy += 1.6;
    } else if (player.y > worldH - 120) {
        fy -= 1.6;
    }
    if (target !== null) {
        targetAng = atan2(target.y - player.y, target.x - player.x);
        player.ang += clamp(angDiff(player.ang, targetAng), -16, 16);
    } else {
        player.ang += 2.2;
    }
    if (closeThreat && player.dashCd <= 0) {
        triggerDash(fx, fy);
    }
    if (player.emp >= 100 && (eBullets.length >= 12 || enemies.length >= 3)) {
        triggerNova();
    }
    if (player.dashTime > 0) {
        player.dashTime -= 1;
        player.x += player.dashDx * 9.8;
        player.y += player.dashDy * 9.8;
        if (player.dashTime % 2 === 0) {
            addGhost(player.x, player.y, player.ang, player.hyperT > 0 ? [255, 225, 70] : [0, 235, 255]);
        }
    } else {
        len = sqrt(fx * fx + fy * fy);
        if (len > 0.05) {
            fx /= len;
            fy /= len;
            player.vx = lerp(player.vx, fx * player.speed, 0.22);
            player.vy = lerp(player.vy, fy * player.speed, 0.22);
            if (worldT % 3 === 0) {
                addPart(player.x - fx * 9, player.y - fy * 9, -fx * 1.4 + random(-0.4, 0.4), -fy * 1.4 + random(-0.4, 0.4), 3.6, 12, player.hyperT > 0 ? [255, 225, 80] : curLvl.acc, "dot");
            }
        }
        player.x += player.vx;
        player.y += player.vy;
    }
    resolvePillars(player);
    if (target !== null && player.fireCd <= 0) {
        fireWeapon();
    }
};

var updateOrbits = function() {
    var i;
    var o;
    var ox;
    var oy;
    var bestD;
    var bestE;
    var j;
    var d2;
    var a;
    for (i = 0; i < player.orbits.length; i++) {
        o = player.orbits[i];
        o.ang = (o.ang + 3.4) % 360;
        ox = player.x + cos(o.ang) * 32;
        oy = player.y + sin(o.ang) * 32;
        if (o.cd > 0) {
            o.cd -= 1;
        } else if (enemies.length > 0 && bullets.length < 95) {
            bestD = 290 * 290;
            bestE = null;
            for (j = 0; j < enemies.length; j++) {
                if (enemies[j].spawnT <= 0 && !enemies[j].dead) {
                    d2 = distSq(ox, oy, enemies[j].x, enemies[j].y);
                    if (d2 < bestD) {
                        bestD = d2;
                        bestE = enemies[j];
                    }
                }
            }
            if (bestE !== null) {
                a = atan2(bestE.y - oy, bestE.x - ox);
                bullets.push({
                    x: ox, y: oy, vx: cos(a) * 8.5, vy: sin(a) * 8.5, spd: 8.5,
                    r: 3.2, dmg: round(player.dmg * 0.65), crit: false,
                    pierce: 0, bounce: player.bounce, life: 52, missile: false,
                    col: [120, 255, 240], hitIds: []
                });
                o.cd = player.hyperT > 0 ? 11 : 19;
            }
        }
    }
};

var updateBullets = function() {
    var i;
    var b;
    var j;
    var e;
    var p;
    var nx;
    var ny;
    var dot;
    var bestD;
    var bestE;
    var ta;
    var ca;
    var da;
    var incAng;
    var already;
    var k;
    var deadB;
    for (i = bullets.length - 1; i >= 0; i--) {
        b = bullets[i];
        deadB = false;
        b.life -= 1;
        if (b.missile && enemies.length > 0) {
            bestD = 340 * 340;
            bestE = null;
            for (j = 0; j < enemies.length; j++) {
                if (!enemies[j].dead && enemies[j].spawnT <= 0) {
                    dot = distSq(b.x, b.y, enemies[j].x, enemies[j].y);
                    if (dot < bestD) {
                        bestD = dot;
                        bestE = enemies[j];
                    }
                }
            }
            if (bestE !== null) {
                ta = atan2(bestE.y - b.y, bestE.x - b.x);
                ca = atan2(b.vy, b.vx);
                da = clamp(angDiff(ca, ta), -9.5, 9.5);
                b.vx = cos(ca + da) * b.spd;
                b.vy = sin(ca + da) * b.spd;
            }
            if (b.life % 2 === 0) {
                addPart(b.x, b.y, 0, 0, 3.2, 11, [255, 115, 215], "dot");
            }
        }
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < 12 || b.x > worldW - 12) {
            if (b.bounce > 0) {
                b.vx *= -1;
                b.x = clamp(b.x, 12, worldW - 12);
                b.bounce -= 1;
                addBurst(b.x, b.y, 4, 2.2, b.col, 3);
            } else {
                deadB = true;
            }
        }
        if (!deadB && (b.y < 12 || b.y > worldH - 12)) {
            if (b.bounce > 0) {
                b.vy *= -1;
                b.y = clamp(b.y, 12, worldH - 12);
                b.bounce -= 1;
                addBurst(b.x, b.y, 4, 2.2, b.col, 3);
            } else {
                deadB = true;
            }
        }
        if (!deadB) {
            for (j = 0; j < pillars.length; j++) {
                p = pillars[j];
                if (circleHit(b.x, b.y, b.r, p.x, p.y, p.r)) {
                    p.hitF = 4;
                    if (b.bounce > 0) {
                        nx = b.x - p.x;
                        ny = b.y - p.y;
                        dot = sqrt(nx * nx + ny * ny);
                        if (dot < 0.01) {
                            dot = 1;
                        }
                        nx /= dot;
                        ny /= dot;
                        dot = b.vx * nx + b.vy * ny;
                        b.vx -= 2 * dot * nx;
                        b.vy -= 2 * dot * ny;
                        b.x = p.x + nx * (p.r + b.r + 1);
                        b.y = p.y + ny * (p.r + b.r + 1);
                        b.bounce -= 1;
                        addBurst(b.x, b.y, 5, 2.4, b.col, 3);
                    } else {
                        addBurst(b.x, b.y, 4, 2.0, b.col, 3);
                        deadB = true;
                    }
                    break;
                }
            }
        }
        if (!deadB) {
            for (j = 0; j < enemies.length; j++) {
                e = enemies[j];
                if (e.dead || e.spawnT > 0) {
                    continue;
                }
                if (circleHit(b.x, b.y, b.r, e.x, e.y, e.r)) {
                    already = false;
                    for (k = 0; k < b.hitIds.length; k++) {
                        if (b.hitIds[k] === e) {
                            already = true;
                            break;
                        }
                    }
                    if (already) {
                        continue;
                    }
                    if (e.kind === "shield") {
                        incAng = atan2(b.y - e.y, b.x - e.x);
                        if (abs(angDiff(e.ang, incAng)) < 62 && b.pierce <= 0 && !b.missile) {
                            addBurst(b.x, b.y, 5, 3, [95, 235, 255], 3);
                            if (!isDemo) {
                                addText(b.x, b.y - 10, "BLOCK", [110, 235, 255], 9);
                            }
                            deadB = true;
                            break;
                        }
                    }
                    b.hitIds.push(e);
                    damageEnemy(e, b.dmg, b.col, b.crit, b.vx * 0.25, b.vy * 0.25, player.chain);
                    addBurst(b.x, b.y, 4, 2.5, b.col, 3.2);
                    if (b.pierce > 0) {
                        b.pierce -= 1;
                    } else {
                        deadB = true;
                        break;
                    }
                }
            }
        }
        if (deadB || b.life <= 0) {
            bullets.splice(i, 1);
        }
    }
    cleanDeadEnemies();
};

var updateEBullets = function() {
    var i;
    var eb;
    var j;
    var p;
    for (i = eBullets.length - 1; i >= 0; i--) {
        eb = eBullets[i];
        eb.life -= 1;
        eb.x += eb.vx;
        eb.y += eb.vy;
        if (eb.life <= 0 || eb.x < 4 || eb.x > worldW - 4 || eb.y < 4 || eb.y > worldH - 4) {
            eBullets.splice(i, 1);
            continue;
        }
        for (j = 0; j < pillars.length; j++) {
            p = pillars[j];
            if (circleHit(eb.x, eb.y, eb.r, p.x, p.y, p.r)) {
                addBurst(eb.x, eb.y, 3, 2, eb.col, 2.8);
                eBullets.splice(i, 1);
                eb = null;
                break;
            }
        }
        if (eb === null) {
            continue;
        }
        if (player.dashTime > 0 && circleHit(player.x, player.y, player.r + 12, eb.x, eb.y, eb.r)) {
            addBurst(eb.x, eb.y, 6, 3.2, [0, 240, 255], 3.5);
            if (!isDemo) {
                addText(eb.x, eb.y - 10, "DEFLECT", [0, 240, 255], 10);
                score += 80 * combo;
            }
            player.emp = min(100, player.emp + 6 * player.empGain);
            eBullets.splice(i, 1);
            continue;
        }
        if (circleHit(player.x, player.y, player.r - 2.5, eb.x, eb.y, eb.r)) {
            damagePlayer(1);
            eBullets.splice(i, 1);
            continue;
        }
        if (!eb.grazed && circleHit(player.x, player.y, player.r + 21, eb.x, eb.y, eb.r)) {
            eb.grazed = true;
            player.emp = min(100, player.emp + 3.2 * player.empGain);
            if (!isDemo) {
                score += 30 * combo;
            }
            addBolt(player.x, player.y, eb.x, eb.y, [255, 255, 255]);
        }
    }
};

var updateHazards = function() {
    var i;
    var w;
    var d;
    var a;
    var py;
    var sw;
    var m;
    var j;
    var e;
    for (i = 0; i < pillars.length; i++) {
        if (pillars[i].hitF > 0) {
            pillars[i].hitF -= 1;
        }
    }
    for (i = 0; i < wells.length; i++) {
        w = wells[i];
        d = dist(player.x, player.y, w.x, w.y);
        if (d < w.r && d > 18 && player.dashTime <= 0) {
            a = atan2(w.y - player.y, w.x - player.x);
            player.vx += cos(a) * w.pull * 1.4;
            player.vy += sin(a) * w.pull * 1.4;
        }
        for (j = 0; j < enemies.length; j++) {
            e = enemies[j];
            if (!e.isBoss && e.spawnT <= 0) {
                d = dist(e.x, e.y, w.x, w.y);
                if (d < w.r && d > 20) {
                    a = atan2(w.y - e.y, w.x - e.x);
                    e.x += cos(a) * w.pull * 3.8;
                    e.y += sin(a) * w.pull * 3.8;
                }
            }
        }
    }
    for (i = 0; i < pylons.length; i++) {
        py = pylons[i];
        py.t += 1;
        if (py.t >= py.period) {
            py.t = 0;
            addRing(py.x, py.y, 14, py.blastR, 20, [95, 255, 195], 4);
            addRipple(py.x, py.y, py.blastR + 40, 8);
            addShake(5);
            if (circleHit(player.x, player.y, player.r, py.x, py.y, py.blastR)) {
                damagePlayer(1);
            }
            for (j = 0; j < enemies.length; j++) {
                if (circleHit(enemies[j].x, enemies[j].y, enemies[j].r, py.x, py.y, py.blastR)) {
                    damageEnemy(enemies[j], 28, [95, 255, 195], false, 0, 0, 0);
                }
            }
        }
    }
    if (curLvl.sweepRate && winT <= 0) {
        hazardT -= 1;
        if (hazardT <= 0) {
            hazardT = curLvl.sweepRate;
            sweeps.push({
                horiz: random(0, 1) < 0.5,
                pos: random(75, worldH - 75),
                warnT: 78, fireT: 42, thick: 22, col: curLvl.acc
            });
        }
    }
    for (i = sweeps.length - 1; i >= 0; i--) {
        sw = sweeps[i];
        if (sw.warnT > 0) {
            sw.warnT -= 1;
            if (sw.warnT === 0) {
                addShake(5);
                sfx("retro/rumble", 200);
            }
        } else {
            sw.fireT -= 1;
            if (sw.horiz) {
                if (segCircleHit(0, sw.pos, worldW, sw.pos, player.x, player.y, player.r + sw.thick * 0.45)) {
                    damagePlayer(1);
                }
            } else {
                if (segCircleHit(sw.pos, 0, sw.pos, worldH, player.x, player.y, player.r + sw.thick * 0.45)) {
                    damagePlayer(1);
                }
            }
            if (sw.fireT <= 0) {
                sweeps.splice(i, 1);
            }
        }
    }
    if (curLvl.meteorRate && winT <= 0 && worldT % curLvl.meteorRate === 0) {
        meteors.push({ x: clamp(player.x + random(-140, 140), 48, worldW - 48), y: clamp(player.y + random(-140, 140), 48, worldH - 48), r: 62, t: 0, life: 66 });
    }
    for (i = meteors.length - 1; i >= 0; i--) {
        m = meteors[i];
        m.t += 1;
        if (m.t >= m.life) {
            addBurst(m.x, m.y, 18, 5, [255, 130, 255], 5.5);
            addRing(m.x, m.y, 10, m.r * 1.15, 22, [255, 110, 255], 4);
            addRipple(m.x, m.y, 160, 10);
            addShake(6);
            sfx("retro/boom1", 100);
            if (circleHit(player.x, player.y, player.r, m.x, m.y, m.r * 0.85)) {
                damagePlayer(1);
            }
            for (j = 0; j < enemies.length; j++) {
                if (circleHit(enemies[j].x, enemies[j].y, enemies[j].r, m.x, m.y, m.r)) {
                    damageEnemy(enemies[j], 45, [255, 130, 255], false, 0, 0, 0);
                }
            }
            meteors.splice(i, 1);
        }
    }
    cleanDeadEnemies();
};

var updateBoss = function(e) {
    var hpPct = e.hp / e.maxHp;
    var toP = atan2(player.y - e.y, player.x - e.x);
    var i;
    var k;
    var ox;
    var oy;
    var targetX;
    var targetY;
    var bx;
    var by;
    var ba;
    var newPhase = 1;
    if (e.bossId === 1) {
        newPhase = hpPct < 0.55 ? 2 : 1;
    } else if (e.bossId === 2) {
        newPhase = hpPct < 0.52 ? 2 : 1;
    } else {
        newPhase = hpPct < 0.34 ? 3 : (hpPct < 0.67 ? 2 : 1);
    }
    if (newPhase > e.phase) {
        e.phase = newPhase;
        e.beamWarnT = 0;
        e.beamFireT = 0;
        e.cd = 45;
        if (!isDemo) {
            eBullets = [];
        }
        addShake(14);
        addFlash(255, 255, 255, isDemo ? 75 : 125);
        addRipple(e.x, e.y, 280, 16);
        addRing(e.x, e.y, 20, 210, 32, e.col, 5);
        if (!isDemo) {
            addText(e.x, e.y - e.r - 18, "PHASE " + e.phase + "!", [255, 235, 85], 16);
        }
        sfx("retro/rumble", 150);
    }
    e.phaseT += 1;
    e.ang = (e.ang + (e.phase === 3 ? 2.6 : (e.phase === 2 ? 1.8 : 1.0))) % 360;
    if (e.bossId === 1) {
        targetX = worldW / 2 + sin(e.phaseT * 1.1) * 145;
        targetY = worldH * 0.28 + sin(e.phaseT * 2.2) * 45;
        e.x = lerp(e.x, targetX, 0.04);
        e.y = lerp(e.y, targetY, 0.04);
        e.cd -= 1;
        if (e.cd <= 0) {
            if (e.phase === 1) {
                for (k = -2; k <= 2; k++) {
                    spawnEBullet(e.x, e.y, toP + k * 14, 3.6, 5, [255, 210, 80], 170);
                }
                e.cd = 62;
            } else {
                for (k = 0; k < 12; k++) {
                    spawnEBullet(e.x, e.y, e.ang + k * 30, 3.5, 5, [80, 225, 255], 175);
                }
                if (e.phaseT % 180 < 20 && enemies.length < 6) {
                    spawnEnemy("drone", e.x + random(-60, 60), e.y + 35, true, false);
                }
                e.cd = 52;
            }
        }
        if (e.phase === 2 && e.phaseT % 230 === 120) {
            sweeps.push({ horiz: random(0, 1) < 0.5, pos: player.x, warnT: 72, fireT: 36, thick: 22, col: [255, 205, 75] });
            if (!sweeps[sweeps.length - 1].horiz) {
                sweeps[sweeps.length - 1].pos = clamp(player.x, 70, worldW - 70);
            } else {
                sweeps[sweeps.length - 1].pos = clamp(player.y, 70, worldH - 70);
            }
        }
    } else if (e.bossId === 2) {
        targetX = worldW / 2 + cos(e.phaseT * 0.9) * (e.phase === 2 ? 150 : 95);
        targetY = worldH / 2 + sin(e.phaseT * 1.3) * 110;
        e.x = lerp(e.x, targetX, 0.045);
        e.y = lerp(e.y, targetY, 0.045);
        if (e.phaseT % (e.phase === 2 ? 8 : 11) === 0) {
            spawnEBullet(e.x, e.y, e.ang * 2.5, 3.5, 5.2, [255, 165, 50], 190);
            spawnEBullet(e.x, e.y, e.ang * 2.5 + 180, 3.5, 5.2, [255, 75, 100], 190);
        }
        e.cd -= 1;
        if (e.cd <= 0 && e.phase === 2) {
            for (k = 0; k < 10; k++) {
                spawnEBullet(e.x, e.y, toP + k * 36, 4.0, 5.5, [255, 95, 75], 165);
            }
            e.cd = 88;
        }
        if (e.phase === 2 && e.beamWarnT <= 0 && e.beamFireT <= 0 && e.phaseT % 240 === 60) {
            e.beamAng = toP;
            e.beamWarnT = 65;
            e.beamCount = 2;
        }
    } else {
        targetX = worldW / 2 + cos(e.phaseT * (e.phase === 3 ? 1.5 : 0.8)) * 120;
        targetY = worldH * (e.phase === 1 ? 0.3 : 0.45) + sin(e.phaseT * 1.2) * 85;
        e.x = lerp(e.x, targetX, 0.05);
        e.y = lerp(e.y, targetY, 0.05);
        if (e.phase === 1) {
            if (e.phaseT % 13 === 0) {
                for (k = 0; k < 4; k++) {
                    spawnEBullet(e.x, e.y, e.ang + k * 90, 3.6, 5, [115, 240, 255], 190);
                }
            }
            e.cd -= 1;
            if (e.cd <= 0) {
                for (k = -2; k <= 2; k++) {
                    spawnEBullet(e.x, e.y, toP + k * 12, 4.3, 5.5, [255, 95, 225], 170);
                }
                e.cd = 68;
            }
        } else if (e.phase === 2) {
            if (e.beamWarnT <= 0 && e.beamFireT <= 0 && e.phaseT % 220 === 25) {
                e.beamAng = 0;
                e.beamWarnT = 68;
                e.beamCount = 4;
            }
            if (e.phaseT % 16 === 0) {
                spawnEBullet(e.x, e.y, toP + random(-18, 18), 4.0, 5, [255, 115, 240], 170);
            }
            if (e.phaseT % 95 === 0) {
                meteors.push({ x: clamp(player.x + random(-90, 90), 50, worldW - 50), y: clamp(player.y + random(-90, 90), 50, worldH - 50), r: 62, t: 0, life: 64 });
            }
        } else {
            if (e.phaseT % 10 === 0) {
                for (k = 0; k < 3; k++) {
                    spawnEBullet(e.x, e.y, e.ang * 2 + k * 120, 3.9, 5.2, [255, 225, 95], 195);
                }
            }
            if (e.phaseT % 78 === 0) {
                meteors.push({ x: clamp(player.x + random(-60, 60), 50, worldW - 50), y: clamp(player.y + random(-60, 60), 50, worldH - 50), r: 65, t: 0, life: 60 });
            }
            if (e.beamWarnT <= 0 && e.beamFireT <= 0 && e.phaseT % 210 === 15) {
                e.beamAng = toP + 45;
                e.beamWarnT = 62;
                e.beamCount = 2;
            }
        }
    }
    if (e.beamWarnT > 0) {
        e.beamWarnT -= 1;
        if (e.beamWarnT === 0) {
            e.beamFireT = e.phase === 3 ? 95 : 115;
            addShake(7);
            sfx("retro/rumble", 150);
        }
    } else if (e.beamFireT > 0) {
        e.beamFireT -= 1;
        e.beamAng += e.bossId === 3 ? (e.phase === 3 ? 0.95 : 0.72) : 0.85;
        for (k = 0; k < e.beamCount; k++) {
            ba = e.beamAng + k * (360 / e.beamCount);
            bx = e.x + cos(ba) * 820;
            by = e.y + sin(ba) * 820;
            if (segCircleHit(e.x, e.y, bx, by, player.x, player.y, player.r + 7)) {
                damagePlayer(1);
            }
        }
    }
    for (i = 0; i < e.orbs.length; i++) {
        e.orbs[i].ang = (e.orbs[i].ang + (e.phase === 3 ? 2.4 : 1.4)) % 360;
        e.orbs[i].cd -= 1;
        if (e.orbs[i].cd <= 0) {
            ox = e.x + cos(e.orbs[i].ang) * (e.r + 28);
            oy = e.y + sin(e.orbs[i].ang) * (e.r + 28);
            spawnEBullet(ox, oy, atan2(player.y - oy, player.x - ox), 3.7, 4.5, curLvl.acc2, 165);
            e.orbs[i].cd = e.phase === 3 ? 72 : 108;
        }
    }
};

var updateEnemies = function() {
    var i;
    var j;
    var e;
    var a;
    var d;
    var p;
    for (i = 0; i < enemies.length; i++) {
        e = enemies[i];
        if (e.dead) {
            continue;
        }
        if (e.hitF > 0) {
            e.hitF -= 1;
        }
        if (e.spawnT > 0) {
            e.spawnT -= 1;
            continue;
        }
        if (e.isBoss) {
            updateBoss(e);
            if (circleHit(player.x, player.y, player.r, e.x, e.y, e.r)) {
                damagePlayer(1);
            }
            continue;
        }
        a = atan2(player.y - e.y, player.x - e.x);
        d = dist(e.x, e.y, player.x, player.y);
        if (e.kind === "drone" || e.kind === "split") {
            e.ang = a;
            e.vx = lerp(e.vx, cos(a) * e.spd, 0.14);
            e.vy = lerp(e.vy, sin(a) * e.spd, 0.14);
        } else if (e.kind === "shield") {
            e.ang += clamp(angDiff(e.ang, a), -3.2, 3.2);
            e.vx = lerp(e.vx, cos(e.ang) * e.spd, 0.12);
            e.vy = lerp(e.vy, sin(e.ang) * e.spd, 0.12);
        } else if (e.kind === "shooter") {
            e.ang = a;
            if (d > 210) {
                e.vx = lerp(e.vx, cos(a) * e.spd, 0.12);
                e.vy = lerp(e.vy, sin(a) * e.spd, 0.12);
            } else if (d < 135) {
                e.vx = lerp(e.vx, -cos(a) * e.spd, 0.12);
                e.vy = lerp(e.vy, -sin(a) * e.spd, 0.12);
            } else {
                e.vx = lerp(e.vx, -sin(a) * e.spd * 0.85, 0.1);
                e.vy = lerp(e.vy, cos(a) * e.spd * 0.85, 0.1);
            }
            e.cd -= 1;
            if (e.cd <= 0) {
                spawnEBullet(e.x + cos(a) * 12, e.y + sin(a) * 12, a - 12, 3.4, 4.5, e.col, 165);
                spawnEBullet(e.x + cos(a) * 12, e.y + sin(a) * 12, a, 3.6, 4.5, e.col, 165);
                spawnEBullet(e.x + cos(a) * 12, e.y + sin(a) * 12, a + 12, 3.4, 4.5, e.col, 165);
                e.cd = floor(random(85, 130));
            }
        } else if (e.kind === "sniper") {
            if (e.aimT > 0) {
                e.aimT -= 1;
                e.vx *= 0.8;
                e.vy *= 0.8;
                if (e.aimT > 18) {
                    e.aimAng = a;
                }
                e.ang = e.aimAng;
                if (e.aimT === 0) {
                    spawnEBullet(e.x + cos(e.aimAng) * 12, e.y + sin(e.aimAng) * 12, e.aimAng, 8.6, 4.5, [255, 75, 95], 115);
                    addPart(e.x + cos(e.aimAng) * 14, e.y + sin(e.aimAng) * 14, 0, 0, 8, 10, [255, 180, 95], "dot");
                    e.cd = floor(random(105, 155));
                }
            } else {
                e.ang = a;
                if (d < 200) {
                    e.vx = lerp(e.vx, -cos(a) * e.spd, 0.12);
                    e.vy = lerp(e.vy, -sin(a) * e.spd, 0.12);
                } else {
                    e.vx = lerp(e.vx, -sin(a) * e.spd * 0.7, 0.1);
                    e.vy = lerp(e.vy, cos(a) * e.spd * 0.7, 0.1);
                }
                e.cd -= 1;
                if (e.cd <= 0) {
                    e.aimT = 56;
                    e.aimAng = a;
                }
            }
        } else if (e.kind === "ram") {
            if (e.ramT > 0) {
                e.ramT -= 1;
                if (e.ramT > 26) {
                    e.vx *= 0.75;
                    e.vy *= 0.75;
                    e.ramAng = a;
                    e.ang = a;
                } else {
                    e.vx = cos(e.ramAng) * 6.5;
                    e.vy = sin(e.ramAng) * 6.5;
                }
                if (e.ramT === 0) {
                    e.cd = floor(random(70, 110));
                }
            } else {
                e.ang = a;
                e.vx = lerp(e.vx, cos(a) * e.spd, 0.12);
                e.vy = lerp(e.vy, sin(a) * e.spd, 0.12);
                e.cd -= 1;
                if (e.cd <= 0 && d < 260) {
                    e.ramT = 52;
                    e.ramAng = a;
                }
            }
        } else if (e.kind === "brute") {
            e.ang = (e.ang + 1.5) % 360;
            e.vx = lerp(e.vx, cos(a) * e.spd, 0.08);
            e.vy = lerp(e.vy, sin(a) * e.spd, 0.08);
            e.cd -= 1;
            if (e.cd <= 0) {
                for (j = 0; j < 8; j++) {
                    spawnEBullet(e.x, e.y, e.ang + j * 45, 3.0, 4.8, e.col, 175);
                }
                e.cd = 115;
            }
        } else if (e.kind === "hive") {
            e.ang = (e.ang + 0.9) % 360;
            e.vx = lerp(e.vx, -sin(a) * e.spd, 0.06);
            e.vy = lerp(e.vy, cos(a) * e.spd, 0.06);
            e.cd -= 1;
            if (e.cd <= 0 && enemies.length < 18) {
                spawnEnemy("drone", e.x + random(-20, 20), e.y + random(-20, 20), true, false);
                addRing(e.x, e.y, 12, 34, 16, e.col, 2);
                e.cd = 135;
            }
        }
        e.x += e.vx;
        e.y += e.vy;
        for (j = 0; j < pillars.length; j++) {
            p = pillars[j];
            d = dist(e.x, e.y, p.x, p.y);
            if (d < e.r + p.r && d > 0.01) {
                a = atan2(e.y - p.y, e.x - p.x);
                e.x = p.x + cos(a) * (e.r + p.r);
                e.y = p.y + sin(a) * (e.r + p.r);
            }
        }
        e.x = clamp(e.x, e.r + 12, worldW - e.r - 12);
        e.y = clamp(e.y, e.r + 12, worldH - e.r - 12);
        if (circleHit(player.x, player.y, player.r, e.x, e.y, e.r)) {
            damagePlayer(1);
        }
    }
};

var updateDrops = function() {
    var i;
    var dr;
    var d;
    var a;
    for (i = drops.length - 1; i >= 0; i--) {
        dr = drops[i];
        dr.t += 1;
        dr.vx *= 0.9;
        dr.vy *= 0.9;
        d = dist(dr.x, dr.y, player.x, player.y);
        if (d < player.magRad || clearT > 0 || isDemo) {
            a = atan2(player.y - dr.y, player.x - dr.x);
            dr.vx += cos(a) * (clearT > 0 ? 1.8 : 0.95);
            dr.vy += sin(a) * (clearT > 0 ? 1.8 : 0.95);
        }
        dr.x = clamp(dr.x + dr.vx, 16, worldW - 16);
        dr.y = clamp(dr.y + dr.vy, 16, worldH - 16);
        if (circleHit(player.x, player.y, player.r + 10, dr.x, dr.y, 7)) {
            if (!isDemo) {
                if (dr.kind === "hp") {
                    if (player.hp < player.maxHp) {
                        player.hp = min(player.maxHp, player.hp + dr.val);
                        addText(player.x, player.y - 20, "+HP", [95, 255, 145], 12);
                    } else {
                        score += 300 * combo;
                        addText(player.x, player.y - 20, "+SCORE", [255, 225, 75], 11);
                    }
                } else {
                    score += dr.val * combo;
                    player.emp = min(100, player.emp + 4.5 * player.empGain);
                }
                sfx("retro/coin", 85);
            } else {
                player.emp = min(100, player.emp + 5);
            }
            drops.splice(i, 1);
            continue;
        }
        if (dr.t >= dr.life) {
            drops.splice(i, 1);
        }
    }
};

var updateWave = function() {
    var kind;
    var a;
    var sx;
    var sy;
    var maxSim = min(9, 4 + floor(level * 0.4));
    if (introT > 0) {
        introT -= 1;
    }
    if (comboT > 0) {
        comboT -= 1;
        if (comboT === 0) {
            combo = 1;
        }
    }
    if (winT > 0) {
        winT -= 1;
        if (winT % 14 === 0) {
            sx = random(camX - width * 0.35, camX + width * 0.35);
            sy = random(camY - height * 0.35, camY + height * 0.35);
            addBurst(sx, sy, 22, 5.2, [random(120, 255), random(120, 255), 255], 5.5);
            addRing(sx, sy, 10, 95, 24, [255, 225, 95], 3.5);
            sfx("retro/boom1", 120);
        }
        if (winT === 0) {
            rankText = damageTaken <= 1 ? "S+" : (damageTaken <= 4 ? "S" : (damageTaken <= 8 ? "A" : (damageTaken <= 14 ? "B" : "C")));
            state = "win";
            overT = 40;
        }
        return;
    }
    if (spawnQueue.length > 0 && enemies.length < maxSim) {
        spawnT -= 1;
        if (spawnT <= 0) {
            kind = spawnQueue.shift();
            a = random(0, 360);
            sx = clamp(player.x + cos(a) * random(190, 285), 36, worldW - 36);
            sy = clamp(player.y + sin(a) * random(190, 285), 36, worldH - 36);
            spawnEnemy(kind, sx, sy, false, false);
            spawnT = max(20, 56 - level * 2);
        }
    }
    if ((spawnQueue.length === 0 && enemies.length === 0 && curLvl.boss === 0) || (curLvl.boss > 0 && enemies.length === 0 && winT <= 0)) {
        clearT += 1;
        if (clearT === 1) {
            eBullets = [];
            sweeps = [];
            meteors = [];
            addText(player.x, player.y - 34, "LEVEL CLEARED!", [255, 230, 80], 17);
            addFlash(255, 230, 120, 75);
            sfx("retro/coin", 80);
        }
        if (clearT >= 58) {
            pickUpgrades();
            state = "upgrade";
        }
    }
};

var updateDemoFlow = function() {
    var a;
    demoTimer += 1;
    if (curLvl.boss === 0 && enemies.length < 4 && demoTimer < 420) {
        a = random(0, 360);
        spawnEnemy(curLvl.mix[floor(random(0, curLvl.mix.length))], clamp(worldW / 2 + cos(a) * 210, 42, worldW - 42), clamp(worldH / 2 + sin(a) * 190, 42, worldH - 42), false, false);
    }
    if (enemies.length === 0 || demoTimer >= 520) {
        demoStage = (demoStage + 1) % 4;
        spawnDemoWave(demoStage);
    }
};

// render
var getThemeAccent = function() {
    if (curLvl && curLvl.boss === 3) {
        return [round(180 + 75 * sin(worldT * 3)), round(170 + 85 * sin(worldT * 3 + 120)), round(185 + 70 * sin(worldT * 3 + 240))];
    }
    return curLvl ? curLvl.acc : [0, 235, 255];
};

var drawStars = function() {
    var i;
    var s;
    var sx;
    var sy;
    var acc = getThemeAccent();
    noStroke();
    for (i = 0; i < stars.length; i++) {
        s = stars[i];
        sx = s.x - (camX - worldW / 2) * (1 - s.z);
        sy = s.y - (camY - worldH / 2) * (1 - s.z);
        fill(255, 255, 255, 70 + 45 * sin(worldT * 2 + s.p));
        ellipse(sx, sy, s.s, s.s);
    }
    for (i = 0; i < sparks.length; i++) {
        s = sparks[i];
        fill(acc[0], acc[1], acc[2], 70 + 45 * sin(worldT * 3 + s.p));
        ellipse(s.x, s.y, s.s, s.s);
    }
};

var warpPt = function(x, y) {
    var wx = x;
    var wy = y;
    var i;
    var rp;
    var dx;
    var dy;
    var d;
    var f;
    for (i = 0; i < ripples.length; i++) {
        rp = ripples[i];
        dx = x - rp.x;
        dy = y - rp.y;
        d = sqrt(dx * dx + dy * dy);
        if (d > 1 && abs(d - rp.r) < 58) {
            f = (1 - abs(d - rp.r) / 58) * rp.force;
            wx += (dx / d) * f;
            wy += (dy / d) * f;
        }
    }
    for (i = 0; i < wells.length; i++) {
        dx = x - wells[i].x;
        dy = y - wells[i].y;
        d = sqrt(dx * dx + dy * dy);
        if (d > 10 && d < wells[i].r) {
            f = (1 - d / wells[i].r) * 18;
            wx -= (dx / d) * f;
            wy -= (dy / d) * f;
        }
    }
    return [wx, wy];
};

var drawGrid = function() {
    var step = 48;
    var sx0 = max(0, floor((camX - width / 2) / step) * step - step);
    var sy0 = max(0, floor((camY - height / 2) / step) * step - step);
    var sx1 = min(worldW, camX + width / 2 + step);
    var sy1 = min(worldH, camY + height / 2 + step);
    var x;
    var y;
    var p1;
    var p2;
    var gc = curLvl ? curLvl.grid : [0, 145, 195];
    stroke(gc[0], gc[1], gc[2], 68);
    strokeWeight(1);
    for (x = sx0; x <= sx1; x += step) {
        for (y = sy0; y < sy1; y += step) {
            p1 = warpPt(x, y);
            p2 = warpPt(x, min(worldH, y + step));
            line(p1[0], p1[1], p2[0], p2[1]);
        }
    }
    for (y = sy0; y <= sy1; y += step) {
        for (x = sx0; x < sx1; x += step) {
            p1 = warpPt(x, y);
            p2 = warpPt(min(worldW, x + step), y);
            line(p1[0], p1[1], p2[0], p2[1]);
        }
    }
    noFill();
    stroke(gc[0], gc[1], gc[2], 215);
    strokeWeight(3);
    rect(8, 8, worldW - 16, worldH - 16);
};

var drawHazards = function() {
    var i;
    var w;
    var py;
    var sw;
    var m;
    var p;
    var prog;
    var k;
    for (i = 0; i < wells.length; i++) {
        w = wells[i];
        pushMatrix();
        translate(w.x, w.y);
        rotate(worldT * 1.4);
        noFill();
        for (k = 0; k < 3; k++) {
            stroke(195, 100, 255, 68 - k * 14);
            strokeWeight(2);
            arc(0, 0, w.r * (0.45 + k * 0.25), w.r * (0.45 + k * 0.25), k * 90, k * 90 + 210);
        }
        fill(12, 4, 28, 220);
        stroke(215, 130, 255, 210);
        strokeWeight(2.5);
        ellipse(0, 0, 28, 28);
        popMatrix();
    }
    for (i = 0; i < pylons.length; i++) {
        py = pylons[i];
        prog = py.t / py.period;
        noFill();
        stroke(85, 255, 185, 45 + prog * 155);
        strokeWeight(prog > 0.78 ? 2.5 : 1.2);
        ellipse(py.x, py.y, py.blastR * 2 * prog, py.blastR * 2 * prog);
        if (prog > 0.78) {
            stroke(255, 240, 120, 180);
            ellipse(py.x, py.y, py.blastR * 2, py.blastR * 2);
        }
        fill(12, 34, 28);
        stroke(85, 255, 185);
        strokeWeight(2.5);
        ellipse(py.x, py.y, py.r * 2, py.r * 2);
        fill(prog > 0.78 ? 255 : 85, 255, 185);
        ellipse(py.x, py.y, 10, 10);
    }
    for (i = 0; i < pillars.length; i++) {
        p = pillars[i];
        fill(p.hitF > 0 ? 185 : 28, p.hitF > 0 ? 225 : 22, p.hitF > 0 ? 255 : 46);
        stroke(curLvl.acc[0], curLvl.acc[1], curLvl.acc[2]);
        strokeWeight(2.5);
        ellipse(p.x, p.y, p.r * 2, p.r * 2);
        noFill();
        stroke(curLvl.acc2[0], curLvl.acc2[1], curLvl.acc2[2], 145);
        strokeWeight(1.5);
        ellipse(p.x, p.y, p.r * 1.15, p.r * 1.15);
    }
    for (i = 0; i < meteors.length; i++) {
        m = meteors[i];
        prog = m.t / m.life;
        noFill();
        stroke(255, 95, 225, 130 + prog * 120);
        strokeWeight(2);
        ellipse(m.x, m.y, m.r * 2, m.r * 2);
        fill(255, 85, 215, 20 + prog * 70);
        noStroke();
        ellipse(m.x, m.y, m.r * 2 * prog, m.r * 2 * prog);
    }
    for (i = 0; i < sweeps.length; i++) {
        sw = sweeps[i];
        if (sw.warnT > 0) {
            fill(sw.col[0], sw.col[1], sw.col[2], 24 + 28 * abs(sin(worldT * 10)));
            noStroke();
            if (sw.horiz) {
                rect(0, sw.pos - sw.thick / 2, worldW, sw.thick);
                stroke(sw.col[0], sw.col[1], sw.col[2], 180);
                strokeWeight(1.5);
                line(0, sw.pos, worldW, sw.pos);
            } else {
                rect(sw.pos - sw.thick / 2, 0, sw.thick, worldH);
                stroke(sw.col[0], sw.col[1], sw.col[2], 180);
                strokeWeight(1.5);
                line(sw.pos, 0, sw.pos, worldH);
            }
        } else {
            stroke(sw.col[0], sw.col[1], sw.col[2], 140);
            strokeWeight(sw.thick * 1.3);
            if (sw.horiz) {
                line(0, sw.pos, worldW, sw.pos);
                stroke(255, 255, 255);
                strokeWeight(sw.thick * 0.45);
                line(0, sw.pos, worldW, sw.pos);
            } else {
                line(sw.pos, 0, sw.pos, worldH);
                stroke(255, 255, 255);
                strokeWeight(sw.thick * 0.45);
                line(sw.pos, 0, sw.pos, worldH);
            }
        }
    }
};

var drawDrops = function() {
    var i;
    var dr;
    var bob;
    for (i = 0; i < drops.length; i++) {
        dr = drops[i];
        bob = sin(worldT * 8 + i * 30) * 2;
        pushMatrix();
        translate(dr.x, dr.y + bob);
        if (dr.kind === "hp") {
            fill(85, 255, 145);
            stroke(255);
            strokeWeight(1);
            rect(-2.5, -6, 5, 12);
            rect(-6, -2.5, 12, 5);
        } else {
            rotate(worldT * 4 + i * 20);
            fill(95, 245, 195);
            noStroke();
            quad(0, -6, 5, 0, 0, 6, -5, 0);
        }
        popMatrix();
    }
};

var drawBullets = function() {
    var i;
    var b;
    var a;
    for (i = 0; i < bullets.length; i++) {
        b = bullets[i];
        a = atan2(b.vy, b.vx);
        pushMatrix();
        translate(b.x, b.y);
        rotate(a);
        noStroke();
        fill(b.col[0], b.col[1], b.col[2], 105);
        ellipse(0, 0, b.r * 4.1, b.r * 2.0);
        fill(255);
        if (b.missile) {
            triangle(8.5, 0, -6, -4.5, -6, 4.5);
        } else {
            ellipse(0, 0, b.r * 2.5, b.r * 1.15);
        }
        popMatrix();
    }
};

var drawEBullets = function() {
    var i;
    var eb;
    for (i = 0; i < eBullets.length; i++) {
        eb = eBullets[i];
        noStroke();
        fill(eb.col[0], eb.col[1], eb.col[2], 96);
        ellipse(eb.x, eb.y, eb.r * 3.2, eb.r * 3.2);
        fill(255);
        ellipse(eb.x, eb.y, eb.r * 1.5, eb.r * 1.5);
    }
};

var drawBolts = function() {
    var i;
    var k;
    var bt;
    for (i = 0; i < bolts.length; i++) {
        bt = bolts[i];
        stroke(bt.col[0], bt.col[1], bt.col[2], (1 - bt.t / bt.life) * 255);
        strokeWeight(2.5);
        for (k = 0; k < bt.pts.length - 1; k++) {
            line(bt.pts[k].x, bt.pts[k].y, bt.pts[k + 1].x, bt.pts[k + 1].y);
        }
    }
};

var drawBoss = function(e) {
    var col = e.hitF > 0 ? [255, 255, 255] : (e.bossId === 3 ? getThemeAccent() : e.col);
    var k;
    var bx;
    var by;
    var ba;
    var ox;
    var oy;
    if (e.beamWarnT > 0 || e.beamFireT > 0) {
        for (k = 0; k < e.beamCount; k++) {
            ba = e.beamAng + k * (360 / e.beamCount);
            bx = e.x + cos(ba) * 820;
            by = e.y + sin(ba) * 820;
            if (e.beamWarnT > 0) {
                stroke(255, 225, 80, 120 + 110 * abs(sin(worldT * 12)));
                strokeWeight(3);
                line(e.x, e.y, bx, by);
            } else {
                stroke(col[0], col[1], col[2], 145);
                strokeWeight(22);
                line(e.x, e.y, bx, by);
                stroke(255);
                strokeWeight(8);
                line(e.x, e.y, bx, by);
            }
        }
    }
    pushMatrix();
    translate(e.x, e.y);
    rotate(e.ang);
    noFill();
    stroke(col[0], col[1], col[2], 105);
    strokeWeight(4);
    ellipse(0, 0, e.r * 2.55, e.r * 2.55);
    fill(18, 12, 32);
    stroke(col[0], col[1], col[2]);
    strokeWeight(3.5);
    beginShape();
    for (k = 0; k < (e.bossId === 3 ? 6 : 8); k++) {
        ba = k * (360 / (e.bossId === 3 ? 6 : 8));
        vertex(cos(ba) * e.r, sin(ba) * e.r);
    }
    endShape(CLOSE);
    fill(col[0], col[1], col[2]);
    if (e.bossId === 3) {
        quad(0, -18, 18, 0, 0, 18, -18, 0);
    } else {
        ellipse(0, 0, 24, 24);
    }
    fill(255);
    ellipse(0, 0, 10, 10);
    popMatrix();
    for (k = 0; k < e.orbs.length; k++) {
        ox = e.x + cos(e.orbs[k].ang) * (e.r + 28);
        oy = e.y + sin(e.orbs[k].ang) * (e.r + 28);
        fill(curLvl.acc2[0], curLvl.acc2[1], curLvl.acc2[2]);
        stroke(255);
        strokeWeight(1.5);
        ellipse(ox, oy, 13, 13);
    }
};

var drawEnemy = function(e) {
    var col = e.hitF > 0 ? [255, 255, 255] : e.col;
    var k;
    var a;
    if (e.spawnT > 0) {
        noFill();
        stroke(e.col[0], e.col[1], e.col[2], 180);
        strokeWeight(2);
        ellipse(e.x, e.y, e.r * 2 + e.spawnT * 1.1, e.r * 2 + e.spawnT * 1.1);
        return;
    }
    if (e.isBoss) {
        drawBoss(e);
        return;
    }
    if (e.kind === "sniper" && e.aimT > 0) {
        stroke(255, e.aimT < 18 ? 245 : 75, 85, e.aimT < 18 ? 235 : 150);
        strokeWeight(e.aimT < 18 ? 2.5 : 1.4);
        line(e.x, e.y, e.x + cos(e.aimAng) * 520, e.y + sin(e.aimAng) * 520);
    }
    if (e.kind === "ram" && e.ramT > 26) {
        stroke(255, 95, 65, 165);
        strokeWeight(1.8);
        line(e.x, e.y, e.x + cos(e.ramAng) * 180, e.y + sin(e.ramAng) * 180);
    }
    pushMatrix();
    translate(e.x, e.y);
    rotate(e.ang);
    stroke(col[0], col[1], col[2]);
    strokeWeight(2.2);
    fill(18, 12, 28);
    if (e.kind === "drone") {
        quad(e.r, 0, -4, -e.r * 0.72, -e.r, 0, -4, e.r * 0.72);
    } else if (e.kind === "split" || e.kind === "hive") {
        beginShape();
        for (k = 0; k < 6; k++) {
            a = k * 60;
            vertex(cos(a) * e.r, sin(a) * e.r);
        }
        endShape(CLOSE);
    } else if (e.kind === "shooter" || e.kind === "brute") {
        beginShape();
        for (k = 0; k < 8; k++) {
            a = k * 45;
            vertex(cos(a) * e.r, sin(a) * e.r);
        }
        endShape(CLOSE);
    } else if (e.kind === "sniper" || e.kind === "ram") {
        triangle(e.r + 3, 0, -e.r, -e.r * 0.85, -e.r, e.r * 0.85);
    } else if (e.kind === "shield") {
        ellipse(0, 0, e.r * 1.8, e.r * 1.8);
        noFill();
        stroke(115, 240, 255);
        strokeWeight(4);
        arc(0, 0, e.r * 2.55, e.r * 2.55, -62, 62);
    }
    fill(col[0], col[1], col[2]);
    noStroke();
    ellipse(0, 0, e.r * 0.55, e.r * 0.55);
    popMatrix();
    if (e.hp < e.maxHp && !isDemo) {
        noStroke();
        fill(0, 0, 0, 160);
        rect(e.x - e.r, e.y - e.r - 8, e.r * 2, 3.5);
        fill(col[0], col[1], col[2]);
        rect(e.x - e.r, e.y - e.r - 8, e.r * 2 * (e.hp / e.maxHp), 3.5);
    }
};

var drawOrbits = function() {
    var i;
    var ox;
    var oy;
    for (i = 0; i < player.orbits.length; i++) {
        ox = player.x + cos(player.orbits[i].ang) * 32;
        oy = player.y + sin(player.orbits[i].ang) * 32;
        pushMatrix();
        translate(ox, oy);
        rotate(worldT * 8);
        fill(120, 255, 240);
        stroke(255);
        strokeWeight(1);
        quad(0, -6, 5, 0, 0, 6, -5, 0);
        popMatrix();
    }
};

var drawPlayer = function() {
    var i;
    var g;
    var pCol = player.hyperT > 0 ? [255, 225, 75] : [0, 240, 255];
    var dashProg = 1 - player.dashCd / player.dashMaxCd;
    for (i = 0; i < ghosts.length; i++) {
        g = ghosts[i];
        pushMatrix();
        translate(g.x, g.y);
        rotate(g.ang);
        noStroke();
        fill(g.col[0], g.col[1], g.col[2], (1 - g.t / g.life) * 155);
        triangle(14, 0, -10, -9, -10, 9);
        popMatrix();
    }
    if (!isDemo && player.invuln > 0 && floor(worldT / 3) % 2 === 0 && player.dashTime <= 0) {
        return;
    }
    pushMatrix();
    translate(player.x, player.y);
    if (player.emp >= 100 && !isDemo) {
        noFill();
        stroke(255, 225, 75, 115 + 75 * sin(worldT * 8));
        strokeWeight(2);
        ellipse(0, 0, 42 + 4 * sin(worldT * 8), 42 + 4 * sin(worldT * 8));
    }
    if (dashProg < 1 && !isDemo) {
        noFill();
        stroke(0, 240, 255, 110);
        strokeWeight(2);
        arc(0, 0, 38, 38, -90, -90 + dashProg * 360);
    }
    if (player.shield > 0) {
        noFill();
        stroke(110, 225, 255, 130 + 60 * sin(worldT * 6));
        strokeWeight(2);
        ellipse(0, 0, 32, 32);
    }
    rotate(player.ang);
    translate(-player.recoil, 0);
    noStroke();
    fill(pCol[0], pCol[1], pCol[2], 78);
    ellipse(0, 0, 36, 36);
    fill(14, 20, 36);
    stroke(pCol[0], pCol[1], pCol[2]);
    strokeWeight(2.4);
    triangle(15, 0, -10, -10, -5, 0);
    triangle(15, 0, -5, 0, -10, 10);
    fill(255);
    noStroke();
    ellipse(2, 0, 6.5, 6.5);
    popMatrix();
};

var drawEffects = function() {
    var i;
    var pt;
    var rg;
    var tx;
    for (i = 0; i < rings.length; i++) {
        rg = rings[i];
        noFill();
        stroke(rg.col[0], rg.col[1], rg.col[2], (1 - rg.t / rg.life) * 235);
        strokeWeight(rg.wt * (1 - rg.t / rg.life) + 0.5);
        ellipse(rg.x, rg.y, rg.r * 2, rg.r * 2);
    }
    noStroke();
    for (i = 0; i < particles.length; i++) {
        pt = particles[i];
        fill(pt.col[0], pt.col[1], pt.col[2], (1 - pt.t / pt.life) * 255);
        if (pt.kind === "sq") {
            pushMatrix();
            translate(pt.x, pt.y);
            rotate(pt.ang);
            rect(-pt.sz / 2, -pt.sz / 2, pt.sz, pt.sz);
            popMatrix();
        } else {
            ellipse(pt.x, pt.y, pt.sz, pt.sz);
        }
    }
    textFont(fontMono);
    textAlign(CENTER, CENTER);
    for (i = 0; i < texts.length; i++) {
        tx = texts[i];
        textSize(tx.sz);
        fill(tx.col[0], tx.col[1], tx.col[2], (1 - tx.t / tx.life) * 255);
        text(tx.txt, tx.x, tx.y);
    }
};

var drawDarkness = function() {
    var sx = player.x - camX + width / 2;
    var sy = player.y - camY + height / 2;
    var sw = max(width, height) * 1.65;
    noFill();
    stroke(3, 5, 14, 224);
    strokeWeight(sw);
    ellipse(sx, sy, 235 + sw, 235 + sw);
    stroke(80, 235, 255, 65);
    strokeWeight(2);
    ellipse(sx, sy, 238, 238);
};

var drawCrosshair = function() {
    var col = player.hyperT > 0 ? [255, 225, 80] : getThemeAccent();
    var sp = 6 + player.recoil * 1.6;
    noFill();
    stroke(col[0], col[1], col[2], 225);
    strokeWeight(1.8);
    ellipse(mouseX, mouseY, sp * 2, sp * 2);
    line(mouseX - sp - 4, mouseY, mouseX - sp + 2, mouseY);
    line(mouseX + sp - 2, mouseY, mouseX + sp + 4, mouseY);
    line(mouseX, mouseY - sp - 4, mouseX, mouseY - sp + 2);
    line(mouseX, mouseY + sp - 2, mouseX, mouseY + sp + 4);
};

var drawRadar = function() {
    var rw = 64;
    var rx = width - rw - 10;
    var ry = height - rw - 10;
    var i;
    var px;
    var py;
    fill(6, 10, 22, 185);
    stroke(curLvl.acc[0], curLvl.acc[1], curLvl.acc[2], 145);
    strokeWeight(1.2);
    rect(rx, ry, rw, rw, 4);
    noStroke();
    for (i = 0; i < pillars.length; i++) {
        fill(120, 140, 175, 180);
        ellipse(rx + (pillars[i].x / worldW) * rw, ry + (pillars[i].y / worldH) * rw, 5, 5);
    }
    for (i = 0; i < enemies.length; i++) {
        fill(enemies[i].isBoss ? 255 : enemies[i].col[0], enemies[i].isBoss ? 225 : enemies[i].col[1], enemies[i].isBoss ? 75 : enemies[i].col[2]);
        px = rx + (enemies[i].x / worldW) * rw;
        py = ry + (enemies[i].y / worldH) * rw;
        ellipse(px, py, enemies[i].isBoss ? 7 : 3.5, enemies[i].isBoss ? 7 : 3.5);
    }
    fill(0, 245, 255);
    ellipse(rx + (player.x / worldW) * rw, ry + (player.y / worldH) * rw, 4.5, 4.5);
};

var drawHUD = function() {
    var i;
    var acc = getThemeAccent();
    var boss = null;
    var rem;
    for (i = 0; i < enemies.length; i++) {
        if (enemies[i].isBoss) {
            boss = enemies[i];
            break;
        }
    }
    strokeWeight(1);
    textFont(fontMono);
    noStroke();
    for (i = 0; i < player.maxHp; i++) {
        fill(i < player.hp ? 255 : 40, i < player.hp ? 75 : 45, i < player.hp ? 105 : 65);
        rect(12 + i * 15, 12, 12, 8, 2);
    }
    for (i = 0; i < player.maxShield; i++) {
        fill(i < player.shield ? 95 : 35, i < player.shield ? 225 : 45, i < player.shield ? 255 : 65);
        rect(12 + i * 15, 23, 12, 5, 1);
    }
    textAlign(LEFT, TOP);
    textSize(12);
    fill(255);
    text("" + score, 12, 33);
    if (combo > 1) {
        fill(255, 225, 75);
        textSize(11);
        text("x" + combo, 12, 48);
        fill(40, 35, 10, 180);
        rect(12, 62, 44, 3);
        fill(255, 225, 75);
        rect(12, 62, 44 * (comboT / 175), 3);
    }
    textAlign(CENTER, TOP);
    fill(acc[0], acc[1], acc[2]);
    textSize(11);
    text("LVL " + (level < 10 ? "0" : "") + level + "/15", width / 2, 10);
    if (boss !== null) {
        fill(12, 10, 24, 210);
        stroke(acc[0], acc[1], acc[2]);
        strokeWeight(1.5);
        rect(width / 2 - 96, 26, 192, 10, 4);
        noStroke();
        fill(boss.bossId === 3 ? acc[0] : 255, boss.bossId === 3 ? acc[1] : 95, boss.bossId === 3 ? acc[2] : 85);
        rect(width / 2 - 94, 28, 188 * max(0, boss.hp / boss.maxHp), 6, 3);
        fill(255);
        textSize(9);
        text(boss.name, width / 2, 39);
    } else {
        rem = enemies.length + spawnQueue.length;
        fill(210, 225, 255, 195);
        textSize(9);
        text(rem + " LEFT", width / 2, 25);
    }
    textAlign(RIGHT, TOP);
    textSize(9);
    fill(autoFire ? 95 : 145, autoFire ? 255 : 160, autoFire ? 175 : 185);
    text("[F]AUTO", width - 12, 11);
    fill(soundOn ? 95 : 145, soundOn ? 235 : 160, soundOn ? 255 : 185);
    text("[M]SFX", width - 12, 24);
    fill(205, 215, 240);
    text("[P]PAUSE", width - 12, 37);
    fill(10, 14, 28, 200);
    stroke(player.emp >= 100 ? 255 : 95, player.emp >= 100 ? 225 : 210, player.emp >= 100 ? 75 : 255);
    strokeWeight(1.5);
    rect(12, height - 24, 112, 11, 3);
    noStroke();
    fill(player.emp >= 100 ? 255 : 0, player.emp >= 100 ? 225 : 220, player.emp >= 100 ? 75 : 255);
    rect(14, height - 22, 108 * (player.emp / 100), 7, 2);
    textAlign(LEFT, BOTTOM);
    textSize(9);
    fill(player.emp >= 100 ? 255 : 175, player.emp >= 100 ? 230 : 215, player.emp >= 100 ? 90 : 255);
    text(player.emp >= 100 ? "NOVA READY [E]" : "NOVA " + floor(player.emp) + "%", 12, height - 27);
    fill(player.dashCd <= 0 ? 110 : 120, player.dashCd <= 0 ? 255 : 135, player.dashCd <= 0 ? 215 : 165);
    text("DASH", 132, height - 15);
    if (level === 1 && introT > 0) {
        textAlign(CENTER, BOTTOM);
        fill(220, 235, 255, 195);
        textSize(9);
        text("WASD MOVE  •  CLICK SHOOT  •  SHIFT DASH  •  E NOVA", width / 2, height - 10);
    }
    drawRadar();
};

var drawIntroBanner = function() {
    var a;
    if (introT <= 0) {
        return;
    }
    a = introT < 25 ? (introT / 25) * 255 : 255;
    fill(8, 12, 26, a * 0.85);
    noStroke();
    rect(0, height * 0.38 - 30, width, 62);
    stroke(curLvl.acc[0], curLvl.acc[1], curLvl.acc[2], a);
    strokeWeight(2);
    line(0, height * 0.38 - 30, width, height * 0.38 - 30);
    line(0, height * 0.38 + 32, width, height * 0.38 + 32);
    textAlign(CENTER, CENTER);
    textFont(fontMono);
    fill(curLvl.acc[0], curLvl.acc[1], curLvl.acc[2], a);
    textSize(10);
    text("LEVEL " + level + " OF 15", width / 2, height * 0.38 - 16);
    fill(255, 255, 255, a);
    textSize(width < 430 ? 19 : 24);
    text(curLvl.name, width / 2, height * 0.38 + 2);
    fill(curLvl.acc2[0], curLvl.acc2[1], curLvl.acc2[2], a);
    textSize(10);
    text(curLvl.sub, width / 2, height * 0.38 + 20);
};

// menu
var drawGlitchText = function(txt, x, y, sz, split) {
    textSize(sz);
    fill(255, 50, 170, 215);
    text(txt, x + split, y + split * 0.45);
    fill(0, 240, 255, 215);
    text(txt, x - split, y - split * 0.35);
    fill(255);
    text(txt, x, y);
};

var drawMenuBtn = function(btn, label, col, tSz, isMain) {
    var hov = inBtn(mouseX, mouseY, btn);
    var p = hov ? 3 : 0;
    var bx = btn.x - p;
    var by = btn.y - p * 0.6;
    var bw = btn.w + p * 2;
    var bh = btn.h + p * 1.2;
    noStroke();
    fill(8, 12, 26, hov ? 225 : (isMain ? 205 : 185));
    rect(bx, by, bw, bh, 5);
    if (hov) {
        fill(col[0], col[1], col[2], 210);
        rect(bx, by, bw, bh, 5);
    }
    noFill();
    stroke(col[0], col[1], col[2], hov ? 255 : 210);
    strokeWeight(isMain ? 2.4 : 1.7);
    rect(bx, by, bw, bh, 5);
    stroke(255, 255, 255, hov ? 255 : 165);
    strokeWeight(2);
    line(bx - 4, by + 6, bx - 4, by - 4);
    line(bx - 4, by - 4, bx + 8, by - 4);
    line(bx + bw + 4, by + bh - 6, bx + bw + 4, by + bh + 4);
    line(bx + bw + 4, by + bh + 4, bx + bw - 8, by + bh + 4);
    noStroke();
    fill(hov ? 6 : 255, hov ? 10 : 255, hov ? 20 : 255);
    textFont(fontMono);
    textAlign(CENTER, CENTER);
    textSize(tSz);
    text(label, btn.cx, btn.cy + 0.5);
};

var drawMenuOverlay = function() {
    var i;
    var acc = getThemeAccent();
    var glitch = 2.1 + min(8.5, shakeAmt * 0.55) + (worldT % 47 === 0 ? 4.2 : 0);
    var playBtn = mkBtn(width / 2, height * 0.585, min(204, width * 0.52), 38);
    var lvlBtn = mkBtn(width / 2, height * 0.70, min(204, width * 0.52), 31);
    var hlpBtn = mkBtn(width / 2, height * 0.805, min(204, width * 0.52), 27);
    var titleY = height * 0.345;
    var tmhSz = clamp(width * 0.165, 58, 86);
    var sweepX = ((worldT * 3.8) % (width + 180)) - 90;
    noStroke();
    fill(4, 6, 16, 86);
    rect(0, 0, width, height);
    fill(4, 7, 18, 128);
    rect(0, height * 0.15, width, height * 0.34);
    stroke(0, 0, 0, 32);
    strokeWeight(1);
    for (i = 0; i < height; i += 4) {
        line(0, i, width, i);
    }
    noFill();
    stroke(acc[0], acc[1], acc[2], 140);
    strokeWeight(2);
    line(12, 32, 12, 12);
    line(12, 12, 32, 12);
    line(width - 12, 32, width - 12, 12);
    line(width - 12, 12, width - 32, 12);
    line(12, height - 32, 12, height - 12);
    line(12, height - 12, 32, height - 12);
    line(width - 12, height - 32, width - 12, height - 12);
    line(width - 12, height - 12, width - 32, height - 12);
    pushMatrix();
    translate(width / 2, titleY);
    rotate(worldT * 0.7);
    noFill();
    stroke(acc[0], acc[1], acc[2], 95);
    strokeWeight(2);
    arc(0, 0, tmhSz * 2.1, tmhSz * 2.1, 0, 110);
    arc(0, 0, tmhSz * 2.1, tmhSz * 2.1, 180, 290);
    rotate(-worldT * 1.5);
    stroke(255, 70, 185, 110);
    strokeWeight(1.5);
    arc(0, 0, tmhSz * 2.4, tmhSz * 2.4, 30, 145);
    arc(0, 0, tmhSz * 2.4, tmhSz * 2.4, 210, 325);
    popMatrix();
    stroke(acc[0], acc[1], acc[2], 130);
    strokeWeight(1.2);
    line(0, height * 0.15, width, height * 0.15);
    line(0, height * 0.49, width, height * 0.49);
    noStroke();
    fill(255, 255, 255, 28);
    quad(sweepX, height * 0.15, sweepX + 26, height * 0.15, sweepX - 18, height * 0.49, sweepX - 44, height * 0.49);
    textFont(fontMono);
    textAlign(LEFT, CENTER);
    textSize(9);
    fill(255, 65, 95, 165 + 90 * abs(sin(worldT * 8)));
    ellipse(26, 24, 6.5, 6.5);
    fill(255, 235, 245, 230);
    text("LIVE ARENA", 34, 24);
    textAlign(RIGHT, CENTER);
    fill(acc[0], acc[1], acc[2], 220);
    text(curLvl.name, width - 20, 24);
    textAlign(CENTER, CENTER);
    textFont(fontMono);
    drawGlitchText("NEVER MESS WITH", width / 2, height * 0.215, clamp(width * 0.036, 13, 18), glitch * 0.55);
    textFont(fontSans);
    drawGlitchText("TMH", width / 2, titleY, tmhSz, glitch);
    textFont(fontMono);
    textSize(clamp(width * 0.025, 9.5, 11.5));
    fill(255, 225, 90, 245);
    text("15 INSANE LEVELS  •  3 BOSSES  •  OVERDRIVE", width / 2, height * 0.455);
    drawMenuBtn(playBtn, "PLAY CAMPAIGN", [0, 240, 255], 14, true);
    drawMenuBtn(lvlBtn, "SELECT LEVEL (1-15)", [255, 85, 195], 11.5, false);
    drawMenuBtn(hlpBtn, "HOW TO PLAY", [165, 200, 255], 10.5, false);
    textSize(9.5);
    if (bestScore > 0) {
        fill(255, 225, 80, 235);
        text("BEST SCORE: " + bestScore, width / 2, height * 0.905);
    } else {
        fill(200, 220, 250, 195);
        text("ENTER / CLICK PLAY  •  KA FINALE", width / 2, height * 0.905);
    }
};

var drawLevelSelect = function() {
    var i;
    var rc;
    var lv;
    var hov;
    var backBtn = mkBtn(width / 2, height * 0.88, 124, 32);
    fill(6, 9, 20, 205);
    noStroke();
    rect(0, 0, width, height);
    textFont(fontMono);
    textAlign(CENTER, CENTER);
    fill(0, 240, 255);
    textSize(19);
    text("SELECT LEVEL", width / 2, height * 0.13);
    fill(195, 220, 255);
    textSize(9);
    text("HIGHER LEVELS GRANT STARTER UPGRADES", width / 2, height * 0.20);
    for (i = 0; i < maxLevels; i++) {
        lv = levels[i];
        rc = lvlBtnRect(i);
        hov = inBtn(mouseX, mouseY, rc);
        fill(hov ? lv.acc[0] : 16, hov ? lv.acc[1] : 20, hov ? lv.acc[2] : 38, 225);
        stroke(lv.boss > 0 ? 255 : lv.acc[0], lv.boss > 0 ? 215 : lv.acc[1], lv.boss > 0 ? 75 : lv.acc[2]);
        strokeWeight(lv.boss > 0 ? 2.4 : 1.5);
        rect(rc.x, rc.y, rc.w, rc.h, 6);
        fill(hov ? 8 : 255, hov ? 12 : 255, hov ? 20 : 255);
        textSize(15);
        text((lv.n < 10 ? "0" : "") + lv.n, rc.cx, rc.cy - (lv.boss > 0 ? 5 : 0));
        if (lv.boss > 0) {
            fill(hov ? 20 : 255, hov ? 10 : 215, hov ? 0 : 75);
            textSize(7.5);
            text("BOSS", rc.cx, rc.cy + 10);
        }
    }
    drawMenuBtn(backBtn, "BACK", [185, 205, 240], 11, false);
};

var drawHelp = function() {
    var okBtn = mkBtn(width / 2, height * 0.84, 134, 32);
    var lx = width * 0.11;
    var rowSz = clamp(width * 0.026, 9.5, 11.5);
    var step = height * 0.056;
    var sy = height * 0.23;
    fill(6, 10, 22, 232);
    stroke(0, 235, 255);
    strokeWeight(2);
    rect(width * 0.06, height * 0.07, width * 0.88, height * 0.86, 10);
    textFont(fontMono);
    textAlign(CENTER, TOP);
    fill(0, 240, 255);
    textSize(16);
    text("CONTROLS & MECHANICS", width / 2, height * 0.12);
    textAlign(LEFT, TOP);
    textSize(rowSz);
    fill(235, 245, 255);
    text("WASD / ARROWS  : Move ship", lx, sy);
    text("MOUSE + CLICK  : Aim & Fire", lx, sy + step);
    text("F KEY          : Toggle Auto-Fire", lx, sy + step * 2);
    text("SHIFT / SPACE  : Phase Dash (Deflects!)", lx, sy + step * 3);
    text("E / Q KEY      : TMH Nova + Hyperfire", lx, sy + step * 4);
    text("1 / 2 / 3      : Pick Level Upgrade", lx, sy + step * 5);
    text("P / M          : Pause / Mute SFX", lx, sy + step * 6);
    fill(255, 215, 75);
    text("Graze or dash through enemy shots to", lx, sy + step * 7.4);
    text("charge your TMH Nova meter faster!", lx, sy + step * 8.15);
    drawMenuBtn(okBtn, "GOT IT", [0, 240, 255], 12, true);
};

var drawUpgrade = function() {
    var i;
    var rc;
    var up;
    var hov;
    fill(6, 10, 22, 205);
    noStroke();
    rect(0, 0, width, height);
    textFont(fontMono);
    textAlign(CENTER, CENTER);
    fill(255, 225, 80);
    textSize(18);
    text("LEVEL " + level + " CLEARED!", width / 2, height * 0.14);
    fill(215, 230, 255);
    textSize(10);
    text("PICK AN UPGRADE (CLICK OR 1-3)", width / 2, height * 0.21);
    for (i = 0; i < upChoices.length; i++) {
        up = upChoices[i];
        rc = cardRect(i);
        hov = inBtn(mouseX, mouseY, rc);
        fill(hov ? 32 : 16, hov ? 42 : 22, hov ? 68 : 42);
        stroke(up.col[0], up.col[1], up.col[2]);
        strokeWeight(hov ? 3 : 1.8);
        rect(rc.x, rc.y, rc.w, rc.h, 8);
        noStroke();
        fill(up.col[0], up.col[1], up.col[2]);
        ellipse(rc.cx, rc.y + 34, 28, 28);
        fill(10, 14, 28);
        textSize(12);
        text("" + (i + 1), rc.cx, rc.y + 34);
        fill(255);
        textSize(width < 430 ? 10 : 12);
        text(up.name, rc.cx, rc.cy + 4);
        fill(205, 220, 245);
        textSize(width < 430 ? 9 : 10);
        text(up.desc, rc.cx, rc.cy + 40);
        if (up.id !== "bonus") {
            fill(up.col[0], up.col[1], up.col[2]);
            textSize(8.5);
            text("LVL " + getUpLvl(up.id) + "/" + up.max, rc.cx, rc.y + rc.h - 14);
        }
    }
};

var drawPause = function() {
    fill(6, 10, 22, 185);
    noStroke();
    rect(0, 0, width, height);
    textAlign(CENTER, CENTER);
    textFont(fontMono);
    fill(0, 240, 255);
    textSize(28);
    text("PAUSED", width / 2, height * 0.42);
    fill(235, 245, 255);
    textSize(11);
    text("[P] RESUME   •   [R] RESTART   •   [M] SFX", width / 2, height * 0.54);
};

var drawOver = function() {
    var retryBtn = mkBtn(width / 2, height * 0.67, 170, 36);
    var menuBtn = mkBtn(width / 2, height * 0.79, 170, 30);
    fill(14, 4, 12, 215);
    noStroke();
    rect(0, 0, width, height);
    textFont(fontMono);
    textAlign(CENTER, CENTER);
    fill(255, 70, 95);
    textSize(32);
    text("SYSTEM DOWN", width / 2, height * 0.25);
    fill(255);
    textSize(12);
    text("LEVEL REACHED: " + level + " / 15", width / 2, height * 0.37);
    text("SCORE: " + score + (isNewBest ? "  (NEW BEST!)" : ""), width / 2, height * 0.44);
    text("KILLS: " + kills + "   MAX COMBO: x" + maxCombo, width / 2, height * 0.51);
    drawMenuBtn(retryBtn, "RETRY LEVEL " + level, [255, 75, 95], 12.5, true);
    drawMenuBtn(menuBtn, "MAIN MENU", [175, 195, 235], 11, false);
};

var drawWin = function() {
    var acc = getThemeAccent();
    var replayBtn = mkBtn(width / 2, height * 0.72, 175, 36);
    var menuBtn = mkBtn(width / 2, height * 0.83, 175, 30);
    fill(8, 10, 26, 222);
    noStroke();
    rect(0, 0, width, height);
    textFont(fontMono);
    textAlign(CENTER, CENTER);
    fill(acc[0], acc[1], acc[2]);
    textSize(24);
    text("NEVER MESS WITH TMH", width / 2, height * 0.20);
    fill(255, 230, 80);
    textSize(13);
    text("ALL 15 LEVELS CONQUERED!", width / 2, height * 0.29);
    fill(255);
    textSize(34);
    text("RANK " + rankText, width / 2, height * 0.41);
    textSize(12);
    text("FINAL SCORE: " + score, width / 2, height * 0.52);
    text("KILLS: " + kills + "   MAX COMBO: x" + maxCombo, width / 2, height * 0.59);
    drawMenuBtn(replayBtn, "PLAY AGAIN", [0, 240, 255], 13, true);
    drawMenuBtn(menuBtn, "MAIN MENU", [175, 195, 235], 11, false);
};

// loop
draw = function() {
    var i;
    var dx;
    var dy;
    worldT += 1;
    if (state === "menu" || state === "play") {
        if (hitstop > 0) {
            hitstop -= 1;
        } else if (slowMo > 0 && worldT % 2 === 0) {
            slowMo -= 1;
        } else {
            if (slowMo > 0) {
                slowMo -= 1;
            }
            if (isDemo) {
                updateDemoAI();
            } else {
                updatePlayer();
            }
            updateOrbits();
            updateBullets();
            updateEBullets();
            updateHazards();
            updateEnemies();
            updateDrops();
            if (isDemo) {
                updateDemoFlow();
            } else {
                updateWave();
            }
            updateEffects();
            updateCamera();
        }
    } else if (overT > 0) {
        overT -= 1;
        updateEffects();
    }
    background(curLvl.bg[0], curLvl.bg[1], curLvl.bg[2]);
    pushMatrix();
    translate(width / 2 - camX + shakeX, height / 2 - camY + shakeY);
    drawStars();
    drawGrid();
    drawHazards();
    drawDrops();
    drawBullets();
    drawEBullets();
    drawBolts();
    for (i = 0; i < enemies.length; i++) {
        drawEnemy(enemies[i]);
    }
    if (state !== "over") {
        drawOrbits();
        drawPlayer();
    }
    drawEffects();
    popMatrix();
    if (!isDemo && curLvl.dark && state === "play") {
        drawDarkness();
    }
    if (flashA > 0) {
        noStroke();
        fill(flashCol[0], flashCol[1], flashCol[2], flashA);
        rect(0, 0, width, height);
    }
    if (state === "menu") {
        if (showLevels) {
            drawLevelSelect();
        } else if (showHelp) {
            drawHelp();
        } else {
            drawMenuOverlay();
        }
        return;
    }
    drawHUD();
    drawIntroBanner();
    if (state === "play") {
        drawCrosshair();
    } else if (state === "upgrade") {
        drawUpgrade();
    } else if (state === "paused") {
        drawPause();
    } else if (state === "over") {
        drawOver();
    } else if (state === "win") {
        drawWin();
    }
    dx = 0;
    dy = 0;
};

// input
keyPressed = function() {
    var dx = 0;
    var dy = 0;
    keys[keyCode] = true;
    if (state === "menu" && !showHelp && !showLevels && keyCode === 13) {
        initGame(1);
        return;
    }
    if (state === "play") {
        if (keyCode === 16 || keyCode === 32) {
            if (keys[65] || keys[LEFT]) {
                dx -= 1;
            }
            if (keys[68] || keys[RIGHT]) {
                dx += 1;
            }
            if (keys[87] || keys[UP]) {
                dy -= 1;
            }
            if (keys[83] || keys[DOWN]) {
                dy += 1;
            }
            triggerDash(dx, dy);
        } else if (keyCode === 69 || keyCode === 81) {
            triggerNova();
        } else if (keyCode === 70) {
            autoFire = !autoFire;
        } else if (keyCode === 80) {
            state = "paused";
        } else if (keyCode === 77) {
            soundOn = !soundOn;
        }
    } else if (state === "paused") {
        if (keyCode === 80) {
            state = "play";
        } else if (keyCode === 82) {
            initGame(level);
        } else if (keyCode === 77) {
            soundOn = !soundOn;
        }
    } else if (state === "upgrade") {
        if (keyCode === 49) {
            applyUpgrade(0);
        } else if (keyCode === 50) {
            applyUpgrade(1);
        } else if (keyCode === 51) {
            applyUpgrade(2);
        }
    } else if (state === "over" && overT <= 0 && keyCode === 82) {
        initGame(level);
    }
};

keyReleased = function() {
    keys[keyCode] = false;
};

mousePressed = function() {
    var i;
    var playBtn;
    var lvlBtn;
    var hlpBtn;
    var okBtn;
    var backBtn;
    var retryBtn;
    var menuBtn;
    if (state === "menu") {
        if (showHelp) {
            okBtn = mkBtn(width / 2, height * 0.84, 134, 32);
            if (inBtn(mouseX, mouseY, okBtn)) {
                showHelp = false;
            }
            return;
        }
        if (showLevels) {
            for (i = 0; i < maxLevels; i++) {
                if (inBtn(mouseX, mouseY, lvlBtnRect(i))) {
                    initGame(i + 1);
                    return;
                }
            }
            backBtn = mkBtn(width / 2, height * 0.88, 124, 32);
            if (inBtn(mouseX, mouseY, backBtn)) {
                showLevels = false;
            }
            return;
        }
        playBtn = mkBtn(width / 2, height * 0.585, min(204, width * 0.52), 38);
        lvlBtn = mkBtn(width / 2, height * 0.70, min(204, width * 0.52), 31);
        hlpBtn = mkBtn(width / 2, height * 0.805, min(204, width * 0.52), 27);
        if (inBtn(mouseX, mouseY, playBtn)) {
            initGame(1);
        } else if (inBtn(mouseX, mouseY, lvlBtn)) {
            showLevels = true;
        } else if (inBtn(mouseX, mouseY, hlpBtn)) {
            showHelp = true;
        }
    } else if (state === "upgrade") {
        for (i = 0; i < 3; i++) {
            if (inBtn(mouseX, mouseY, cardRect(i))) {
                applyUpgrade(i);
                return;
            }
        }
    } else if (state === "over" && overT <= 0) {
        retryBtn = mkBtn(width / 2, height * 0.67, 170, 36);
        menuBtn = mkBtn(width / 2, height * 0.79, 170, 30);
        if (inBtn(mouseX, mouseY, retryBtn)) {
            initGame(level);
        } else if (inBtn(mouseX, mouseY, menuBtn)) {
            initDemoBattle();
        }
    } else if (state === "win" && overT <= 0) {
        retryBtn = mkBtn(width / 2, height * 0.72, 175, 36);
        menuBtn = mkBtn(width / 2, height * 0.83, 175, 30);
        if (inBtn(mouseX, mouseY, retryBtn)) {
            initGame(1);
        } else if (inBtn(mouseX, mouseY, menuBtn)) {
            initDemoBattle();
        }
    }
};

initDemoBattle();