// Sorry for the AI program...
// Yeah, I'm gonna post 100 of these, Who'll stop me? Lol
// Instead of just giving up on the KA Community, I want to rebuild it from scratch.  I mean, for KA to just remove social features is just sad. Their blog post was AI generated too. :(. So, please tell me if you want to save KA with me.

// setup
angleMode = "degrees";
strokeCap(ROUND);
strokeJoin(ROUND);

var sans = createFont("sans-serif");
var mono = createFont("monospace");

// palette
var cBlue = color(18, 86, 154);
var cDeep = color(10, 52, 102);
var cPanel = color(14, 68, 128);
var cPanelHi = color(24, 102, 178);
var cChalk = color(246, 250, 255);
var cSky = color(152, 206, 248);
var cGrid = color(135, 198, 245);
var cOrange = color(255, 118, 52);
var cYellow = color(255, 212, 74);
var cMint = color(86, 238, 186);

// state
var keys = [];
var prevKeys = [];
var tracked = [UP, DOWN, LEFT, RIGHT, 87, 83, 65, 68, 48, 49, 50, 51, 66, 32, 10, 13, 27, 8];

var sheet = "home";
var pending = "home";
var wiping = false;
var wipeP = 0;
var t = 0;

var kbCursor = false;
var curX = 200;
var curY = 200;
var curVx = 0;
var curVy = 0;
var actX = 200;
var actY = 200;
var actClick = false;
var consumed = false;
var pointer = false;

var cardGlow = [0, 0, 0];
var modGlow = [0, 0, 0, 0];
var chGlow = [0, 0];
var btnGlow = [0, 0, 0];

var sparks = [];
var specks = [];
var ripples = [];

// geometry
var cubeV = [
    { x: -24, y: -24, z: -24 },
    { x: 24, y: -24, z: -24 },
    { x: 24, y: 24, z: -24 },
    { x: -24, y: 24, z: -24 },
    { x: -24, y: -24, z: 24 },
    { x: 24, y: -24, z: 24 },
    { x: 24, y: 24, z: 24 },
    { x: -24, y: 24, z: 24 }
];
var cubeE = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
];
var octV = [
    { x: 0, y: -22, z: 0 },
    { x: 0, y: 22, z: 0 },
    { x: 18, y: 0, z: 0 },
    { x: -18, y: 0, z: 0 },
    { x: 0, y: 0, z: 18 },
    { x: 0, y: 0, z: -18 }
];
var octE = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2]
];

// math
var isLeap = function(y) {
    return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
};

var getAbsDay = function(y, m, d) {
    var total = 0;
    for (var yy = 2020; yy < y; yy++) {
        if (isLeap(yy)) {
            total += 366;
        } else {
            total += 365;
        }
    }
    var lens = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (isLeap(y)) {
        lens[1] = 29;
    }
    for (var mm = 0; mm < m - 1; mm++) {
        total += lens[mm];
    }
    return total + d;
};

var calcStatus = function() {
    var cur = getAbsDay(year(), month(), day());
    var jan6 = getAbsDay(2027, 1, 6);
    var feb24 = getAbsDay(2027, 2, 24);
    if (cur < jan6) {
        return {
            tag: (jan6 - cur) + "D LEFT",
            col: cYellow,
            pct: constrain(1 - (jan6 - cur) / 60, 0.1, 0.92)
        };
    }
    if (cur === jan6) {
        return {
            tag: "CLOSES",
            col: cOrange,
            pct: 0.52
        };
    }
    if (cur < feb24) {
        return {
            tag: (feb24 - cur) + "D DEL",
            col: cOrange,
            pct: constrain(0.52 + (49 - (feb24 - cur)) / 100, 0.54, 0.98)
        };
    }
    return {
        tag: "ARCHIVE",
        col: cMint,
        pct: 1
    };
};

var statusInfo = calcStatus();

var inRect = function(px, py, x, y, w, h) {
    return px >= x && px <= x + w && py >= y && py <= y + h;
};

var justPressed = function(code) {
    return keys[code] === true && prevKeys[code] !== true;
};

var pad3 = function(n) {
    var v = constrain(round(n), 0, 400);
    if (v < 10) {
        return "00" + v;
    }
    if (v < 100) {
        return "0" + v;
    }
    return "" + v;
};

var ease = function(p) {
    var c = constrain(p, 0, 1);
    return 1 - pow(1 - c, 3);
};

// fx
var spawnBurst = function(x, y, col, count) {
    ripples.push({
        x: x,
        y: y,
        r: 4,
        maxR: 38,
        life: 230,
        col: col
    });
    for (var i = 0; i < count; i++) {
        var a = random(360);
        var s = random(1.1, 3.6);
        sparks.push({
            x: x,
            y: y,
            vx: cos(a) * s,
            vy: sin(a) * s,
            sz: random(2, 4),
            life: 255,
            col: i % 2 === 0 ? col : cChalk
        });
    }
};

var goSheet = function(next) {
    if (wiping || sheet === next) {
        return;
    }
    pending = next;
    wipeP = 0;
    wiping = true;
};

// init
for (var si = 0; si < 90; si++) {
    specks.push({
        x: random(16, 384),
        y: random(16, 384),
        s: random(1, 2.2),
        a: random(12, 34)
    });
}

// input
keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};

mouseMoved = function() {
    kbCursor = false;
    curX = mouseX;
    curY = mouseY;
};

mouseDragged = function() {
    kbCursor = false;
    curX = mouseX;
    curY = mouseY;
};

mouseClicked = function() {
    kbCursor = false;
    curX = mouseX;
    curY = mouseY;
    actX = mouseX;
    actY = mouseY;
    actClick = true;
    spawnBurst(mouseX, mouseY, cSky, 6);
};

// drafting
var drawPaper = function() {
    noStroke();
    var bands = 16;
    var bh = ceil(height / bands);
    for (var bi = 0; bi < bands; bi++) {
        fill(lerpColor(cBlue, cDeep, bi / (bands - 1)));
        rect(0, bi * bh, width, bh + 1);
    }

    // grain
    for (var i = 0; i < specks.length; i++) {
        var sp = specks[i];
        fill(225, 244, 255, sp.a);
        rect(sp.x, sp.y, sp.s, sp.s);
    }

    // grid
    for (var gx = 26; gx < 386; gx += 10) {
        if ((gx - 26) % 40 === 0) {
            stroke(red(cGrid), green(cGrid), blue(cGrid), 46);
            strokeWeight(1);
        } else {
            stroke(red(cGrid), green(cGrid), blue(cGrid), 19);
            strokeWeight(0.8);
        }
        line(gx, 26, gx, 356);
    }
    for (var gy = 26; gy < 356; gy += 10) {
        if ((gy - 26) % 40 === 0) {
            stroke(red(cGrid), green(cGrid), blue(cGrid), 46);
            strokeWeight(1);
        } else {
            stroke(red(cGrid), green(cGrid), blue(cGrid), 19);
            strokeWeight(0.8);
        }
        line(26, gy, 386, gy);
    }

    // crease
    stroke(255, 255, 255, 22);
    strokeWeight(1.5);
    line(200, 14, 200, 356);
    stroke(6, 28, 60, 42);
    strokeWeight(1.5);
    line(201.5, 14, 201.5, 356);
};

var drawTape = function(cx, cy, ang, w) {
    pushMatrix();
    translate(cx, cy);
    rotate(ang);
    noStroke();
    fill(255, 226, 128, 175);
    rect(-w * 0.5, -5, w, 10);
    fill(255, 255, 255, 65);
    rect(-w * 0.5, -5, w, 2.5);
    popMatrix();
};

var drawDashed = function(x1, y1, x2, y2, seg, gap) {
    var d = dist(x1, y1, x2, y2);
    if (d <= 0) {
        return;
    }
    var step = seg + gap;
    var count = floor(d / step);
    for (var i = 0; i <= count; i++) {
        var f1 = (i * step) / d;
        var f2 = min(1, (i * step + seg) / d);
        line(lerp(x1, x2, f1), lerp(y1, y2, f1), lerp(x1, x2, f2), lerp(y1, y2, f2));
    }
};

var drawTicks = function(x, y, size) {
    stroke(cChalk);
    strokeWeight(1.2);
    line(x - size, y, x + size, y);
    line(x, y - size, x, y + size);
};

var drawDimArrow = function(x1, y1, x2, y2, label) {
    stroke(cSky);
    strokeWeight(1);
    line(x1, y1, x2, y2);
    noStroke();
    fill(cSky);
    triangle(x1, y1, x1 + 5, y1 - 2.5, x1 + 5, y1 + 2.5);
    triangle(x2, y2, x2 - 5, y2 - 2.5, x2 - 5, y2 + 2.5);

    if (label) {
        var mx = (x1 + x2) * 0.5;
        textFont(mono);
        textSize(8);
        var tw = textWidth(label) + 10;
        fill(cDeep);
        rect(mx - tw * 0.5, y1 - 6, tw, 12);
        fill(cSky);
        textAlign(CENTER, CENTER);
        text(label, mx, y1);
    }
};

var drawDraftBox = function(x, y, w, h, accent, glow) {
    noStroke();
    fill(6, 26, 56, 95);
    rect(x + 3, y + 3, w, h);

    fill(red(cPanel), green(cPanel), blue(cPanel), 228);
    if (glow > 0.05) {
        fill(lerpColor(cPanel, cPanelHi, glow * 0.72), 236);
    }
    stroke(lerpColor(cSky, accent, glow));
    strokeWeight(1.2 + glow * 0.8);
    rect(x, y, w, h);

    // corners
    var cs = 6;
    stroke(cChalk);
    strokeWeight(1.5);
    line(x - 1, y + cs, x - 1, y - 1);
    line(x - 1, y - 1, x + cs, y - 1);
    line(x + w - cs, y - 1, x + w + 1, y - 1);
    line(x + w + 1, y - 1, x + w + 1, y + cs);
    line(x - 1, y + h - cs, x - 1, y + h + 1);
    line(x - 1, y + h + 1, x + cs, y + h + 1);
    line(x + w - cs, y + h + 1, x + w + 1, y + h + 1);
    line(x + w + 1, y + h + 1, x + w + 1, y + h - cs);
};

var drawBtn = function(x, y, w, h, label, accent, idx) {
    var hv = inRect(actX, actY, x, y, w, h);
    if (hv) {
        pointer = true;
    }
    btnGlow[idx] = lerp(btnGlow[idx], hv ? 1 : 0, 0.24);
    var g = btnGlow[idx];

    noStroke();
    fill(6, 24, 52, 110);
    rect(x + 2, y + 2, w, h);

    fill(lerpColor(cPanel, accent, 0.16 + g * 0.76));
    stroke(lerpColor(cSky, cChalk, g));
    strokeWeight(1.4);
    rect(x, y - g, w, h);

    textFont(mono);
    textAlign(CENTER, CENTER);
    textSize(9.5);
    if (g > 0.55) {
        fill(cDeep);
    } else {
        fill(cChalk);
    }
    text(label, x + w * 0.5, y + h * 0.5 - g);

    if (hv && actClick && !consumed) {
        consumed = true;
        spawnBurst(x + w * 0.5, y + h * 0.5, accent, 10);
        return true;
    }
    return false;
};

var drawIcon = function(kind, cx, cy, col) {
    pushMatrix();
    translate(cx, cy);
    if (kind === "community") {
        stroke(col);
        strokeWeight(1.4);
        line(0, -6.5, -6.5, 5);
        line(0, -6.5, 6.5, 5);
        line(-6.5, 5, 6.5, 5);
        fill(cDeep);
        ellipse(0, -6.5, 6, 6);
        ellipse(-6.5, 5, 5.5, 5.5);
        ellipse(6.5, 5, 5.5, 5.5);
    } else if (kind === "website") {
        noFill();
        stroke(col);
        strokeWeight(1.4);
        rect(-8.5, -6.5, 17, 13);
        line(-8.5, -2, 8.5, -2);
        noStroke();
        fill(col);
        rect(-6, -5, 2, 2);
        rect(-3, -5, 2, 2);
        stroke(cChalk);
        strokeWeight(1.2);
        line(-5, 2.5, 1, 2.5);
        line(3, 2.5, 5.5, 2.5);
    } else if (kind === "youtube") {
        noFill();
        stroke(col);
        strokeWeight(1.4);
        rect(-9, -6.5, 18, 13);
        noStroke();
        fill(col);
        triangle(-2.5, -3.5, -2.5, 3.5, 4.5, 0);
    } else if (kind === "ai") {
        noFill();
        stroke(col);
        strokeWeight(1.4);
        beginShape();
        vertex(0, -8);
        vertex(2.5, -2.5);
        vertex(8, 0);
        vertex(2.5, 2.5);
        vertex(0, 8);
        vertex(-2.5, 2.5);
        vertex(-8, 0);
        vertex(-2.5, -2.5);
        endShape(CLOSE);
    } else if (kind === "cmp") {
        noFill();
        stroke(col);
        strokeWeight(1.4);
        rect(-8, -6, 6, 12);
        rect(2, -6, 6, 12);
        line(-2, 0, 2, 0);
    } else if (kind === "code") {
        noFill();
        stroke(col);
        strokeWeight(1.5);
        line(-3, -5, -7.5, 0);
        line(-7.5, 0, -3, 5);
        line(3, -5, 7.5, 0);
        line(7.5, 0, 3, 5);
        line(-1, 5.5, 1, -5.5);
    }
    popMatrix();
};

var project = function(v, ay, ax, cx, cy) {
    var x1 = v.x * cos(ay) - v.z * sin(ay);
    var z1 = v.x * sin(ay) + v.z * cos(ay);
    var y2 = v.y * cos(ax) - z1 * sin(ax);
    var z2 = v.y * sin(ax) + z1 * cos(ax);
    var sc = 138 / (138 + z2 + 95);
    return {
        x: cx + x1 * sc,
        y: cy + y2 * sc
    };
};

var drawIsoModel = function(cx, cy) {
    var ay = t * 0.9 + map(actX, 0, width, -35, 35);
    var ax = 24 + sin(t * 0.7) * 10 + map(actY, 0, height, -14, 14);

    // ring
    noFill();
    stroke(152, 206, 248, 85);
    strokeWeight(1);
    ellipse(cx, cy, 86, 86);
    stroke(255, 212, 74, 120);
    arc(cx, cy, 94, 94, -t * 1.2, -t * 1.2 + 78);
    arc(cx, cy, 94, 94, 180 - t * 1.2, 258 - t * 1.2);

    // crosshair
    stroke(152, 206, 248, 55);
    drawDashed(cx - 50, cy, cx + 50, cy, 4, 4);
    drawDashed(cx, cy - 48, cx, cy + 48, 4, 4);

    // cube
    var ptsC = [];
    for (var i = 0; i < cubeV.length; i++) {
        ptsC.push(project(cubeV[i], ay, ax, cx, cy));
    }
    stroke(cChalk);
    strokeWeight(1.2);
    for (var e = 0; e < cubeE.length; e++) {
        var a = ptsC[cubeE[e][0]];
        var b = ptsC[cubeE[e][1]];
        line(a.x, a.y, b.x, b.y);
    }
    noStroke();
    fill(cChalk);
    for (var vi = 0; vi < ptsC.length; vi++) {
        ellipse(ptsC[vi].x, ptsC[vi].y, 3.2, 3.2);
    }

    // oct
    var ptsO = [];
    for (var j = 0; j < octV.length; j++) {
        ptsO.push(project(octV[j], -ay * 1.4, ax * 0.8, cx, cy));
    }
    stroke(cOrange);
    strokeWeight(1.5);
    for (var oe = 0; oe < octE.length; oe++) {
        var p1 = ptsO[octE[oe][0]];
        var p2 = ptsO[octE[oe][1]];
        line(p1.x, p1.y, p2.x, p2.y);
    }
    noStroke();
    fill(cYellow);
    for (var oi = 0; oi < ptsO.length; oi++) {
        ellipse(ptsO[oi].x, ptsO[oi].y, 3.5, 3.5);
    }
};

// frame
var drawFrame = function() {
    // border
    noFill();
    stroke(cChalk);
    strokeWeight(1.8);
    rect(10, 10, 380, 380);
    stroke(cSky);
    strokeWeight(1);
    rect(14, 14, 372, 372);

    // rulers
    noStroke();
    fill(8, 42, 84, 180);
    rect(14, 14, 372, 12);
    rect(14, 26, 12, 330);

    stroke(cSky);
    strokeWeight(0.9);
    line(14, 26, 386, 26);
    line(26, 14, 26, 356);

    textFont(mono);
    textSize(6.5);
    fill(cSky);
    textAlign(CENTER, CENTER);
    for (var tx = 26; tx <= 386; tx += 20) {
        var majorX = (tx - 26) % 40 === 0;
        stroke(cSky);
        if (majorX) {
            line(tx, 19, tx, 26);
            if (tx > 26 && tx < 386) {
                noStroke();
                text(tx - 26, tx, 17.5);
            }
        } else {
            line(tx, 22, tx, 26);
        }
    }

    for (var ty = 26; ty <= 356; ty += 20) {
        var majorY = (ty - 26) % 40 === 0;
        stroke(cSky);
        if (majorY) {
            line(19, ty, 26, ty);
        } else {
            line(22, ty, 26, ty);
        }
    }

    // marker
    stroke(cYellow);
    strokeWeight(1.5);
    line(constrain(actX, 26, 386), 14, constrain(actX, 26, 386), 26);
    line(14, constrain(actY, 26, 356), 26, constrain(actY, 26, 356));

    // titleblock
    noStroke();
    fill(8, 40, 82, 235);
    rect(14, 356, 372, 30);
    stroke(cChalk);
    strokeWeight(1.2);
    line(14, 356, 386, 356);
    line(148, 356, 148, 386);
    line(238, 356, 238, 386);
    line(316, 356, 316, 386);

    var shCode = "01/04";
    if (sheet === "community") {
        shCode = "02/04";
    } else if (sheet === "website") {
        shCode = "03/04";
    } else if (sheet === "youtube") {
        shCode = "04/04";
    }

    noStroke();
    textFont(mono);
    textAlign(LEFT, CENTER);
    textSize(7);
    fill(cSky);
    text("PROJECT", 22, 365);
    text("SHEET", 156, 365);
    text("CURSOR", 246, 365);
    text("STATUS", 324, 365);

    textSize(9.5);
    fill(cChalk);
    text("SAVE KA • AL-27", 22, 377);
    text(shCode, 156, 377);
    text(pad3(actX) + "," + pad3(actY), 246, 377);
    fill(statusInfo.col);
    text(statusInfo.tag, 324, 377);
};

// sheets
var drawSubBar = function(crumb) {
    if (drawBtn(32, 32, 74, 20, "< COVER", cSky, 0)) {
        goSheet("home");
    }
    noStroke();
    textFont(mono);
    textAlign(RIGHT, CENTER);
    textSize(8.5);
    fill(cSky);
    text(crumb, 374, 42);
};

var drawHome = function() {
    // statusbar
    var pulse = 0.5 + 0.5 * sin(t * 5);
    noStroke();
    textFont(mono);
    textAlign(LEFT, CENTER);
    textSize(8.5);
    fill(cSky);
    text("DWG NO. AL-2027  //  REBUILD DRAFT", 34, 41);

    fill(cDeep);
    stroke(cMint);
    strokeWeight(1);
    rect(294, 33, 82, 16);
    noStroke();
    fill(red(cMint), green(cMint), blue(cMint), 120 + 135 * pulse);
    ellipse(304, 41, 5.5, 5.5);
    fill(cChalk);
    textAlign(LEFT, CENTER);
    textSize(8);
    text("DRAFT LIVE", 312, 41);

    // hero
    drawDraftBox(32, 54, 344, 132, cYellow, 0.08);
    drawTape(44, 54, -22, 26);
    drawTape(364, 186, -24, 26);

    // divider
    stroke(152, 206, 248, 95);
    strokeWeight(1);
    drawDashed(246, 62, 246, 178, 4, 4);

    // kicker
    noStroke();
    fill(cOrange);
    rect(44, 65, 136, 16);
    textFont(mono);
    textAlign(CENTER, CENTER);
    textSize(8);
    fill(cDeep);
    text("REBUILD KA FROM SCRATCH", 112, 73);

    // masthead
    textFont(sans);
    textAlign(LEFT, CENTER);
    textSize(22);
    fill(cChalk);
    text("ACCELERATED", 44, 102);
    text("ACCELERATED", 44.5, 102);
    text("LOGIC", 44, 127);
    text("LOGIC", 44.5, 127);
    var lw = textWidth("LOGIC");
    fill(cYellow);
    text("AI", 51 + lw, 127);
    text("AI", 51.5 + lw, 127);

    // line
    stroke(cOrange);
    strokeWeight(1.8);
    line(44, 143, 224, 143);

    noStroke();
    textFont(sans);
    textSize(10);
    fill(cSky);
    text("KA retires social features in 2027.", 44, 157);
    text("Let's blueprint a new home together.", 44, 171);

    // model
    drawIsoModel(311, 117);
    noStroke();
    textFont(mono);
    textAlign(CENTER, CENTER);
    textSize(7.5);
    fill(cSky);
    text("FIG 1.0 // CORE", 311, 175);

    drawDimArrow(36, 198, 372, 198, "SELECT SHEET [1-3]");

    // cards
    var cards = [
        {
            id: "community",
            code: "A-01",
            title: "Rebuild the Community?",
            sub: "Timeline & how to vote before Jan 6",
            icon: "community",
            col: cMint
        },
        {
            id: "website",
            code: "B-02",
            title: "acceleratedlogicai.com",
            sub: "AI workspace, compare & sandboxes",
            icon: "website",
            col: cYellow
        },
        {
            id: "youtube",
            code: "C-03",
            title: "YouTube Channels",
            sub: "AcceleratedLogic AI & Extra",
            icon: "youtube",
            col: cOrange
        }
    ];

    for (var i = 0; i < cards.length; i++) {
        var cd = cards[i];
        var cy = 210 + i * 49;
        var hv = inRect(actX, actY, 32, cy, 344, 42);
        if (hv) {
            pointer = true;
        }
        cardGlow[i] = lerp(cardGlow[i], hv ? 1 : 0, 0.22);
        var g = cardGlow[i];
        var ox = g * 2;

        drawDraftBox(32 + ox, cy, 344, 42, cd.col, g);

        // tab
        noStroke();
        fill(lerpColor(cDeep, cd.col, 0.2 + g * 0.72));
        rect(33 + ox, cy + 1, 44, 40);
        stroke(cSky);
        strokeWeight(1);
        line(77 + ox, cy, 77 + ox, cy + 42);

        textFont(mono);
        textAlign(CENTER, CENTER);
        textSize(9.5);
        if (g > 0.55) {
            fill(cDeep);
        } else {
            fill(cd.col);
        }
        text(cd.code, 55 + ox, cy + 21);

        drawIcon(cd.icon, 97 + ox, cy + 21, cd.col);

        noStroke();
        textFont(sans);
        textAlign(LEFT, CENTER);
        textSize(12.5);
        fill(cChalk);
        text(cd.title, 118 + ox, cy + 14.5);
        text(cd.title, 118.4 + ox, cy + 14.5);

        textSize(9.5);
        fill(cSky);
        text(cd.sub, 118 + ox, cy + 29.5);

        // chevron
        var ax = 356 + ox + g * 3;
        noFill();
        stroke(lerpColor(cSky, cd.col, g));
        strokeWeight(1.8);
        line(ax - 4, cy + 16, ax + 1, cy + 21);
        line(ax + 1, cy + 21, ax - 4, cy + 26);

        if (hv && actClick && !consumed) {
            consumed = true;
            spawnBurst(actX, actY, cd.col, 12);
            goSheet(cd.id);
        }
    }
};

var drawCommunity = function() {
    var cx = 204;
    drawSubBar("SPEC A-01 / COMMUNITY");

    noStroke();
    textFont(sans);
    textAlign(CENTER, CENTER);
    textSize(18.5);
    fill(cChalk);
    text("REBUILD THE COMMUNITY?", cx, 66);
    text("REBUILD THE COMMUNITY?", cx + 0.4, 66);

    textFont(mono);
    textSize(8.5);
    fill(cSky);
    text("KEEPING KA'S CODING COMMUNITY ALIVE", cx, 82);

    // timeline
    drawDraftBox(32, 92, 344, 74, cMint, 0.14);
    drawDimArrow(44, 106, 364, 106, "SUNSET SCHEDULE");

    var lx1 = 76;
    var lx2 = 332;
    var ly = 128;
    stroke(cSky);
    strokeWeight(1.5);
    drawDashed(lx1, ly, lx2, ly, 6, 4);

    // trace
    var pEnd = lerp(lx1, lx2, statusInfo.pct);
    stroke(cOrange);
    strokeWeight(2.5);
    line(lx1, ly, pEnd, ly);

    var pulseX = lerp(lx1, lx2, (t * 0.008) % 1);
    noStroke();
    fill(cYellow);
    ellipse(pulseX, ly, 5.5, 5.5);

    var stops = [
        { x: lx1, lbl: "NOW", sub: "Notice live", col: cMint },
        { x: cx, lbl: "JAN 6", sub: "Posts close", col: cYellow },
        { x: lx2, lbl: "FEB 24", sub: "Posts deleted", col: cOrange }
    ];
    for (var i = 0; i < stops.length; i++) {
        var st = stops[i];
        fill(st.col);
        stroke(cDeep);
        strokeWeight(1.5);
        rect(st.x - 5, ly - 5, 10, 10);

        noStroke();
        textFont(mono);
        textAlign(CENTER, CENTER);
        textSize(8.5);
        fill(cChalk);
        text(st.lbl, st.x, 144);
        textFont(sans);
        textSize(8.5);
        fill(cSky);
        text(st.sub, st.x, 156);
    }

    // proposal
    drawDraftBox(32, 176, 344, 134, cYellow, 0.1);
    drawTape(44, 176, -18, 22);
    drawTape(364, 310, -20, 22);

    noStroke();
    fill(cMint);
    rect(46, 188, 108, 15);
    textFont(mono);
    textAlign(CENTER, CENTER);
    textSize(8);
    fill(cDeep);
    text("SEC 1.1 : PROPOSAL", 100, 195.5);

    textFont(sans);
    textAlign(LEFT, CENTER);
    textSize(10.3);
    fill(cChalk);
    text("• KA is retiring Discussions, Hotlist, Voting,", 46, 214);
    text("  Bios & Support Community in early 2027.", 46, 228);
    text("• Direct program links will keep working.", 46, 242);

    stroke(152, 206, 248, 95);
    strokeWeight(1);
    drawDashed(46, 253, 362, 253, 4, 4);

    noStroke();
    fill(cYellow);
    text("• If enough coders join, I'll rebuild a hub", 46, 265);
    text("  from scratch on acceleratedlogicai.com.", 46, 279);

    fill(cOrange);
    rect(44, 288, 320, 16);
    textFont(mono);
    textAlign(CENTER, CENTER);
    textSize(8.3);
    fill(cDeep);
    text("COMMENT OR VOTE BEFORE JAN 6 TO JOIN!", cx, 296);

    if (drawBtn(32, 320, 104, 28, "< COVER", cSky, 1)) {
        goSheet("home");
    }
    if (drawBtn(146, 320, 230, 28, "NEXT: WEBSITE >", cYellow, 2)) {
        goSheet("website");
    }
};

var drawWebsite = function() {
    var cx = 204;
    drawSubBar("SPEC B-02 / WEBSITE");

    noStroke();
    textFont(sans);
    textAlign(CENTER, CENTER);
    textSize(18.5);
    fill(cChalk);
    text("ACCELERATED LOGIC AI", cx, 66);
    text("ACCELERATED LOGIC AI", cx + 0.4, 66);

    textFont(mono);
    textSize(8.5);
    fill(cSky);
    text("TYPE URL BELOW INTO YOUR BROWSER", cx, 82);

    // browser
    drawDraftBox(32, 92, 344, 62, cYellow, 0.2);
    noStroke();
    fill(cDeep);
    rect(33, 93, 342, 16);
    fill(cOrange);
    ellipse(44, 101, 5, 5);
    fill(cYellow);
    ellipse(54, 101, 5, 5);
    fill(cMint);
    ellipse(64, 101, 5, 5);
    textFont(mono);
    textAlign(RIGHT, CENTER);
    textSize(7.5);
    fill(cSky);
    text("ADDR // WEB DESTINATION", 368, 101);

    stroke(cSky);
    strokeWeight(1);
    line(32, 109, 376, 109);

    // glint
    var gx = lerp(42, 310, (t * 0.008) % 1);
    noStroke();
    fill(255, 255, 255, 26);
    rect(gx, 111, 56, 40);

    textFont(mono);
    textAlign(CENTER, CENTER);
    textSize(16.5);
    fill(cChalk);
    text("acceleratedlogicai.com", cx, 128);
    drawDimArrow(76, 144, 332, 144, "DOMAIN");

    // modules
    var mods = [
        { code: "MOD 01", title: "AI Workspace", sub: "Browser AI tools", icon: "ai", col: cMint },
        { code: "MOD 02", title: "Logic Compare", sub: "Model test arena", icon: "cmp", col: cYellow },
        { code: "MOD 03", title: "Sandboxes", sub: "Code & run live", icon: "code", col: cSky },
        { code: "MOD 04", title: "Community Hub", sub: "Proposed KA home", icon: "community", col: cOrange }
    ];

    var mw = 166;
    var mh = 68;
    var gap = 12;
    for (var i = 0; i < 4; i++) {
        var col = i % 2;
        var row = floor(i / 2);
        var mx = 32 + col * (mw + gap);
        var my = 166 + row * (mh + gap);
        var md = mods[i];
        var hv = inRect(actX, actY, mx, my, mw, mh);
        if (hv) {
            pointer = true;
        }
        modGlow[i] = lerp(modGlow[i], hv ? 1 : 0, 0.22);
        var g = modGlow[i];

        drawDraftBox(mx, my - g * 1.5, mw, mh, md.col, g);
        drawTicks(mx + mw - 10, my + 10 - g * 1.5, 4);

        noStroke();
        fill(md.col);
        rect(mx + 10, my + 8 - g * 1.5, 42, 12);
        textFont(mono);
        textAlign(CENTER, CENTER);
        textSize(7);
        fill(cDeep);
        text(md.code, mx + 31, my + 14 - g * 1.5);

        drawIcon(md.icon, mx + 25, my + 39 - g * 1.5, md.col);

        noStroke();
        textFont(sans);
        textAlign(LEFT, CENTER);
        textSize(12);
        fill(cChalk);
        text(md.title, mx + 44, my + 34 - g * 1.5);
        text(md.title, mx + 44.35, my + 34 - g * 1.5);

        textSize(9.5);
        fill(cSky);
        text(md.sub, mx + 44, my + 50 - g * 1.5);
    }

    if (drawBtn(32, 320, 104, 28, "< COVER", cSky, 1)) {
        goSheet("home");
    }
    if (drawBtn(146, 320, 230, 28, "NEXT: YOUTUBE >", cOrange, 2)) {
        goSheet("youtube");
    }
};

var drawScope = function(x, y, w, h, col, dual) {
    noStroke();
    fill(8, 36, 72);
    rect(x, y, w, h);
    stroke(col);
    strokeWeight(1);
    rect(x, y, w, h);

    // midline
    stroke(152, 206, 248, 55);
    line(x + 2, y + h * 0.5, x + w - 2, y + h * 0.5);

    // wave
    noFill();
    stroke(col);
    strokeWeight(1.4);
    beginShape();
    for (var wx = 4; wx <= w - 4; wx += 4) {
        var wy = y + h * 0.5 + sin(wx * 9 + t * 5) * 14;
        if (dual) {
            wy = y + h * 0.5 + sin(wx * 7 + t * 4) * 10 + cos(wx * 14 - t * 6) * 6;
        }
        vertex(x + wx, wy);
    }
    endShape();

    // play
    noStroke();
    fill(cChalk);
    triangle(x + w * 0.5 - 5, y + h * 0.5 - 7, x + w * 0.5 - 5, y + h * 0.5 + 7, x + w * 0.5 + 8, y + h * 0.5);
};

var drawYoutube = function() {
    var cx = 204;
    drawSubBar("SPEC C-03 / YOUTUBE");

    noStroke();
    textFont(sans);
    textAlign(CENTER, CENTER);
    textSize(18.5);
    fill(cChalk);
    text("YOUTUBE CHANNELS", cx, 66);
    text("YOUTUBE CHANNELS", cx + 0.4, 66);

    textFont(mono);
    textSize(8.5);
    fill(cSky);
    text("DEV LOGS, AI EXPERIMENTS & UPDATES", cx, 82);

    var list = [
        {
            y: 96,
            tag: "CH-01 // MAIN",
            name: "AcceleratedLogic AI",
            handle: "@AcceleratedLogicAI",
            l1: "AI tools, web apps, dev builds &",
            l2: "updates on the site & community.",
            col: cOrange,
            hCol: cYellow,
            dual: false
        },
        {
            y: 208,
            tag: "CH-02 // EXTRA",
            name: "AcceleratedLogic Extra",
            handle: "@AcceleratedLogicExtra",
            l1: "Extra AI simulations, experiments",
            l2: "& creative coding challenges.",
            col: cYellow,
            hCol: cMint,
            dual: true
        }
    ];

    for (var i = 0; i < list.length; i++) {
        var ch = list[i];
        var hv = inRect(actX, actY, 32, ch.y, 344, 100);
        if (hv) {
            pointer = true;
        }
        chGlow[i] = lerp(chGlow[i], hv ? 1 : 0, 0.22);
        var g = chGlow[i];
        var by = ch.y - g * 1.5;

        drawDraftBox(32, by, 344, 100, ch.col, g);
        drawScope(44, by + 14, 68, 72, ch.col, ch.dual);

        noStroke();
        fill(ch.col);
        rect(124, by + 14, 88, 14);
        textFont(mono);
        textAlign(LEFT, CENTER);
        textSize(7.5);
        fill(cDeep);
        text(ch.tag, 130, by + 21);

        textFont(sans);
        textSize(14.5);
        fill(cChalk);
        text(ch.name, 124, by + 43);
        text(ch.name, 124.4, by + 43);

        textFont(mono);
        textSize(9.3);
        fill(ch.hCol);
        text(ch.handle, 124, by + 59);

        textFont(sans);
        textSize(10);
        fill(cSky);
        text(ch.l1, 124, by + 76);
        text(ch.l2, 124, by + 90);
    }

    if (drawBtn(32, 320, 104, 28, "< COVER", cSky, 1)) {
        goSheet("home");
    }
    if (drawBtn(146, 320, 230, 28, "VIEW REBUILD PLAN >", cMint, 2)) {
        goSheet("community");
    }
};

// fx
var drawFx = function() {
    for (var ri = ripples.length - 1; ri >= 0; ri--) {
        var rp = ripples[ri];
        rp.r = lerp(rp.r, rp.maxR, 0.16);
        rp.life -= 12;
        if (rp.life <= 0) {
            ripples.splice(ri, 1);
        } else {
            noFill();
            stroke(red(rp.col), green(rp.col), blue(rp.col), rp.life);
            strokeWeight(1.4);
            ellipse(rp.x, rp.y, rp.r * 2, rp.r * 2);
        }
    }

    for (var i = sparks.length - 1; i >= 0; i--) {
        var sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.93;
        sp.vy *= 0.93;
        sp.life -= 12;
        if (sp.life <= 0) {
            sparks.splice(i, 1);
        } else {
            noStroke();
            fill(red(sp.col), green(sp.col), blue(sp.col), sp.life);
            rect(sp.x - sp.sz * 0.5, sp.y - sp.sz * 0.5, sp.sz, sp.sz);
        }
    }
};

var drawCrosshair = function() {
    if (!kbCursor) {
        return;
    }
    stroke(cYellow);
    strokeWeight(1.2);
    noFill();
    ellipse(curX, curY, 18, 18);
    line(curX - 13, curY, curX - 5, curY);
    line(curX + 5, curY, curX + 13, curY);
    line(curX, curY - 13, curX, curY - 5);
    line(curX, curY + 5, curX, curY + 13);
    noStroke();
    fill(cOrange);
    ellipse(curX, curY, 3.5, 3.5);
};

var drawPlotter = function() {
    if (!wiping) {
        return;
    }
    wipeP += 0.065;
    if (wipeP >= 0.5 && sheet !== pending) {
        sheet = pending;
        for (var i = 0; i < cardGlow.length; i++) {
            cardGlow[i] = 0;
        }
        for (var j = 0; j < modGlow.length; j++) {
            modGlow[j] = 0;
        }
        for (var c = 0; c < chGlow.length; c++) {
            chGlow[c] = 0;
        }
        for (var b = 0; b < btnGlow.length; b++) {
            btnGlow[b] = 0;
        }
    }

    var p = ease(wipeP);
    var sweepY = lerp(14, 386, p);
    var bandA = sin(constrain(wipeP, 0, 1) * 180) * 235;

    noStroke();
    fill(10, 52, 102, bandA);
    rect(14, 14, 372, 372);

    stroke(cYellow);
    strokeWeight(3);
    line(14, sweepY, 386, sweepY);
    stroke(cOrange);
    strokeWeight(1.5);
    line(14, sweepY - 5, 386, sweepY - 5);

    if (wipeP >= 1) {
        wiping = false;
    }
};

// controls
var handleKeys = function() {
    var mx = 0;
    var my = 0;
    if (keys[LEFT] || keys[65]) {
        mx -= 1;
    }
    if (keys[RIGHT] || keys[68]) {
        mx += 1;
    }
    if (keys[UP] || keys[87]) {
        my -= 1;
    }
    if (keys[DOWN] || keys[83]) {
        my += 1;
    }

    if (mx !== 0 || my !== 0) {
        kbCursor = true;
        curVx = lerp(curVx, mx * 4.2, 0.25);
        curVy = lerp(curVy, my * 4.2, 0.25);
    } else {
        curVx *= 0.8;
        curVy *= 0.8;
    }

    if (kbCursor) {
        curX = constrain(curX + curVx, 26, 386);
        curY = constrain(curY + curVy, 26, 356);
        actX = curX;
        actY = curY;
        if (justPressed(32) || justPressed(10) || justPressed(13)) {
            actClick = true;
            spawnBurst(curX, curY, cYellow, 8);
        }
    }

    if (justPressed(48)) {
        goSheet("home");
    } else if (justPressed(49)) {
        goSheet("community");
    } else if (justPressed(50)) {
        goSheet("website");
    } else if (justPressed(51)) {
        goSheet("youtube");
    } else if (justPressed(27) || justPressed(8) || justPressed(66)) {
        goSheet("home");
    }
};

// loop
draw = function() {
    t += 1;
    pointer = false;
    consumed = false;

    if (!kbCursor) {
        actX = mouseX;
        actY = mouseY;
    }

    handleKeys();
    drawPaper();

    if (sheet === "home") {
        drawHome();
    } else if (sheet === "community") {
        drawCommunity();
    } else if (sheet === "website") {
        drawWebsite();
    } else if (sheet === "youtube") {
        drawYoutube();
    }

    drawFx();
    drawFrame();
    drawCrosshair();
    drawPlotter();

    if (pointer) {
        cursor("pointer");
    } else {
        cursor("default");
    }

    for (var k = 0; k < tracked.length; k++) {
        var code = tracked[k];
        prevKeys[code] = keys[code] === true;
    }
    actClick = false;
};