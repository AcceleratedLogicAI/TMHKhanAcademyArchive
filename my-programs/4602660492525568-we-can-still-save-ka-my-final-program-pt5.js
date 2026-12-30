// Sorry for the AI program...
// Yeah, I'm gonna post 100 of these, Who'll stop me? Lol
// Instead of just giving up on the KA Community, I want to rebuild it from scratch.  I mean, for KA to just remove social features is just sad. Their blog post was AI generated too. :(. So, please tell me if you want to save KA with me.

// setup
angleMode = "degrees";
strokeCap(ROUND);
strokeJoin(ROUND);

var serifFont = createFont("serif");
var sansFont = createFont("sans-serif");
var monoFont = createFont("monospace");

// palette
var cEmTop = color(18, 62, 52);
var cEmMid = color(11, 38, 32);
var cEmBot = color(7, 23, 20);
var cBrass = color(206, 162, 76);
var cBrassHi = color(246, 218, 138);
var cBrassDim = color(128, 92, 34);
var cTicket = color(249, 240, 218);
var cTicketDim = color(230, 216, 188);
var cFlap = color(30, 28, 25);
var cFlapLow = color(21, 19, 17);
var cInk = color(32, 24, 20);
var cMuted = color(98, 82, 68);
var cCrimson = color(178, 52, 48);
var cCrimsonDark = color(126, 32, 30);
var cJade = color(26, 118, 90);
var cJadeDark = color(16, 82, 62);
var cAmber = color(214, 146, 38);
var cAmberDark = color(148, 92, 14);
var cIvory = color(255, 247, 224);

// state
var keys = [];
var prevKeys = [];
var tracked = [UP, DOWN, LEFT, RIGHT, 87, 83, 65, 68, 48, 49, 50, 51, 66, 82, 32, 10, 13, 27, 8];

var screen = "home";
var nextScreen = "home";
var shutterOn = false;
var shutterP = 0;
var t = 0;

var kbOn = false;
var curX = 200;
var curY = 210;
var curVx = 0;
var curVy = 0;
var actX = 200;
var actY = 210;
var actClick = false;
var consumed = false;
var pointer = false;

var ticketAmt = [0, 0, 0];
var tagAmt = [0, 0, 0, 0];
var ytAmt = [0, 0];
var btnAmt = [0, 0, 0];

var motes = [];
var punches = [];
var flaps = [];
var flapCount = 17;
var charset = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&.!/-";

// helpers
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
            tag: (jan6 - cur) + "D TO JAN 6",
            col: cAmber,
            pct: constrain(1 - (jan6 - cur) / 60, 0.08, 0.92)
        };
    }
    if (cur === jan6) {
        return {
            tag: "CLOSES TODAY",
            col: cCrimson,
            pct: 0.5
        };
    }
    if (cur < feb24) {
        return {
            tag: (feb24 - cur) + "D TO FEB 24",
            col: cCrimson,
            pct: constrain(0.5 + (49 - (feb24 - cur)) / 98, 0.52, 0.98)
        };
    }
    return {
        tag: "DEPARTED",
        col: cJade,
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

var easeOut = function(p) {
    var c = constrain(p, 0, 1);
    return 1 - pow(1 - c, 3);
};

// fx
var spawnPunch = function(x, y, col, count) {
    var cols = [col, cBrassHi, cTicket, cIvory];
    for (var i = 0; i < count; i++) {
        if (punches.length > 60) {
            punches.shift();
        }
        var a = random(360);
        var s = random(1.1, 3.6);
        punches.push({
            x: x,
            y: y,
            vx: cos(a) * s,
            vy: sin(a) * s - 0.8,
            r: random(2.2, 4.4),
            life: 255,
            col: cols[i % cols.length]
        });
    }
};

var randChar = function() {
    var idx = floor(random(charset.length));
    return charset.charAt(idx);
};

var setFlapText = function(msg) {
    var upper = msg.toUpperCase();
    var pad = floor((flapCount - upper.length) * 0.5);
    if (pad < 0) {
        pad = 0;
    }
    for (var i = 0; i < flapCount; i++) {
        var ch = " ";
        var srcIdx = i - pad;
        if (srcIdx >= 0 && srcIdx < upper.length) {
            ch = upper.charAt(srcIdx);
        }
        var f = flaps[i];
        f.target = ch;
        f.nextChar = randChar();
        f.delay = i * 2;
        f.prog = 0;
        f.steps = 2 + (i % 3);
        f.active = true;
    }
};

var getHeaderFor = function(name) {
    if (name === "plan") {
        return "REBUILD KA 2027";
    }
    if (name === "web") {
        return "SITE & AI TOOLS";
    }
    if (name === "yt") {
        return "YOUTUBE CHANNELS";
    }
    return "ACCELERATED LOGIC";
};

var goScreen = function(target) {
    if (shutterOn || screen === target) {
        return;
    }
    nextScreen = target;
    shutterP = 0;
    shutterOn = true;
};

// init
for (var fi = 0; fi < flapCount; fi++) {
    flaps.push({
        shown: " ",
        nextChar: " ",
        target: " ",
        delay: 0,
        prog: 0,
        steps: 0,
        active: false
    });
}
setFlapText("ACCELERATED LOGIC");

for (var mi = 0; mi < 34; mi++) {
    motes.push({
        x: random(16, 384),
        y: random(16, 384),
        r: random(1, 2.3),
        sp: random(0.12, 0.34),
        ph: random(360)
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
    kbOn = false;
    curX = mouseX;
    curY = mouseY;
    actX = mouseX;
    actY = mouseY;
};

mouseDragged = function() {
    kbOn = false;
    curX = mouseX;
    curY = mouseY;
    actX = mouseX;
    actY = mouseY;
};

mouseClicked = function() {
    kbOn = false;
    curX = mouseX;
    curY = mouseY;
    actX = mouseX;
    actY = mouseY;
    actClick = true;
};

// brass
var drawGear = function(cx, cy, rOut, rIn, teeth, rot, colFill, colStroke) {
    pushMatrix();
    translate(cx, cy);
    rotate(rot);
    fill(colFill);
    stroke(colStroke);
    strokeWeight(1.2);

    var step = 360 / teeth;
    beginShape();
    for (var i = 0; i < teeth; i++) {
        var a0 = i * step;
        var a1 = a0 + step * 0.22;
        var a2 = a0 + step * 0.5;
        var a3 = a0 + step * 0.72;
        vertex(cos(a0) * rIn, sin(a0) * rIn);
        vertex(cos(a1) * rOut, sin(a1) * rOut);
        vertex(cos(a2) * rOut, sin(a2) * rOut);
        vertex(cos(a3) * rIn, sin(a3) * rIn);
    }
    endShape(CLOSE);

    var holeR = rIn * 0.56;
    fill(cEmMid);
    ellipse(0, 0, holeR * 2, holeR * 2);

    strokeWeight(2);
    for (var s = 0; s < 4; s++) {
        var sa = s * 90;
        line(cos(sa) * holeR, sin(sa) * holeR, -cos(sa) * holeR, -sin(sa) * holeR);
    }

    fill(colStroke);
    ellipse(0, 0, rIn * 0.28, rIn * 0.28);
    popMatrix();
};

var drawBg = function() {
    noStroke();
    var step = 10;
    for (var y = 0; y < 400; y += step) {
        var col = cEmBot;
        if (y < 190) {
            col = lerpColor(cEmTop, cEmMid, y / 190);
        } else {
            col = lerpColor(cEmMid, cEmBot, (y - 190) / 210);
        }
        fill(col);
        rect(0, y, 400, step + 1);
    }

    // lattice
    stroke(206, 162, 76, 18);
    strokeWeight(1);
    for (var lx = -400; lx < 800; lx += 44) {
        line(lx, 0, lx + 400, 400);
        line(lx + 400, 0, lx, 400);
    }

    // glow
    noStroke();
    for (var g = 5; g >= 1; g--) {
        fill(246, 210, 122, 12);
        ellipse(200, 72, 95 * g, 64 * g);
    }

    // gears
    drawGear(34, 366, 36, 29, 12, t * 0.35, color(56, 48, 28, 120), color(182, 140, 62, 90));
    drawGear(80, 384, 22, 17, 9, -t * 0.56, color(56, 48, 28, 110), color(182, 140, 62, 85));
    drawGear(368, 366, 36, 29, 12, -t * 0.35, color(56, 48, 28, 120), color(182, 140, 62, 90));
    drawGear(322, 384, 22, 17, 9, t * 0.56, color(56, 48, 28, 110), color(182, 140, 62, 85));

    // motes
    noStroke();
    for (var mi = 0; mi < motes.length; mi++) {
        var mt = motes[mi];
        mt.y -= mt.sp;
        if (mt.y < 10) {
            mt.y = 390;
            mt.x = random(16, 384);
        }
        var tw = 0.4 + 0.6 * sin(t * 2 + mt.ph);
        fill(246, 218, 138, 95 * tw);
        ellipse(mt.x, mt.y, mt.r, mt.r);
    }
};

var drawDecoFrame = function() {
    noFill();
    stroke(cBrass);
    strokeWeight(2);
    rect(8, 8, 384, 384, 4);

    stroke(246, 218, 138, 110);
    strokeWeight(1);
    rect(13, 13, 374, 374, 2);

    // corners
    var cs = 14;
    fill(cBrass);
    noStroke();
    rect(6, 6, cs, 4);
    rect(6, 6, 4, cs);
    rect(394 - cs, 6, cs, 4);
    rect(390, 6, 4, cs);
    rect(6, 390, cs, 4);
    rect(6, 394 - cs, 4, cs);
    rect(394 - cs, 390, cs, 4);
    rect(390, 394 - cs, 4, cs);

    fill(cBrassHi);
    ellipse(13, 13, 4.5, 4.5);
    ellipse(387, 13, 4.5, 4.5);
    ellipse(13, 387, 4.5, 4.5);
    ellipse(387, 387, 4.5, 4.5);
};

var drawClock = function(cx, cy, r) {
    // sunburst
    pushMatrix();
    translate(cx, cy + 12);
    for (var ri = -7; ri <= 7; ri++) {
        var ang = -90 + ri * 11;
        stroke(246, 218, 138, 65 - abs(ri) * 7);
        strokeWeight(1.5);
        line(0, 0, cos(ang) * 74, sin(ang) * 44);
    }
    popMatrix();

    // dial
    fill(cBrassDim);
    stroke(cBrassHi);
    strokeWeight(1.6);
    ellipse(cx, cy, r * 2 + 6, r * 2 + 6);

    fill(cIvory);
    stroke(cInk);
    strokeWeight(1);
    ellipse(cx, cy, r * 2, r * 2);

    // ticks
    for (var ti = 0; ti < 12; ti++) {
        var ta = ti * 30;
        var inner = ti % 3 === 0 ? r - 4.2 : r - 2.6;
        stroke(cInk);
        strokeWeight(ti % 3 === 0 ? 1.4 : 0.8);
        line(cx + cos(ta) * inner, cy + sin(ta) * inner, cx + cos(ta) * (r - 1), cy + sin(ta) * (r - 1));
    }

    var hrA = ((hour() % 12) + minute() / 60) * 30 - 90;
    var minA = (minute() + second() / 60) * 6 - 90;
    var secA = second() * 6 - 90;

    stroke(cInk);
    strokeWeight(1.8);
    line(cx, cy, cx + cos(hrA) * (r * 0.5), cy + sin(hrA) * (r * 0.5));
    strokeWeight(1.2);
    line(cx, cy, cx + cos(minA) * (r * 0.72), cy + sin(minA) * (r * 0.72));
    stroke(cCrimson);
    strokeWeight(1);
    line(cx, cy, cx + cos(secA) * (r * 0.78), cy + sin(secA) * (r * 0.78));

    noStroke();
    fill(cBrassDim);
    ellipse(cx, cy, 3.5, 3.5);
};

// flap
var updateFlaps = function() {
    for (var i = 0; i < flapCount; i++) {
        var f = flaps[i];
        if (!f.active) {
            continue;
        }
        if (f.delay > 0) {
            f.delay -= 1;
            continue;
        }
        f.prog += 0.24;
        if (f.prog >= 0.5 && f.shown !== f.nextChar) {
            f.shown = f.nextChar;
        }
        if (f.prog >= 1) {
            f.prog = 0;
            if (f.steps > 0) {
                f.steps -= 1;
                if (f.steps === 0) {
                    f.nextChar = f.target;
                } else {
                    f.nextChar = randChar();
                }
            } else {
                f.shown = f.target;
                f.active = false;
            }
        }
    }
};

var drawFlapBoard = function(x, y, w, h, showBulbs) {
    // casing
    noStroke();
    fill(8, 12, 10, 150);
    rect(x + 2, y + 4, w, h, 5);

    fill(cBrassDim);
    stroke(cBrassHi);
    strokeWeight(1.5);
    rect(x, y, w, h, 5);

    fill(18, 17, 15);
    stroke(cInk);
    strokeWeight(1);
    rect(x + 5, y + 5, w - 10, h - 10, 3);

    // bulbs
    if (showBulbs) {
        for (var bi = 0; bi < 11; bi++) {
            var bx = x + 16 + bi * ((w - 32) / 10);
            var wave = 0.45 + 0.55 * sin(t * 5 - bi * 32);
            noStroke();
            fill(246, 212, 122, 48 * wave);
            ellipse(bx, y + 2.5, 7, 7);
            fill(lerpColor(cAmberDark, cBrassHi, wave));
            ellipse(bx, y + 2.5, 3, 3);

            fill(246, 212, 122, 48 * wave);
            ellipse(bx, y + h - 2.5, 7, 7);
            fill(lerpColor(cAmberDark, cBrassHi, wave));
            ellipse(bx, y + h - 2.5, 3, 3);
        }
    }

    // tiles
    var tileW = 17;
    var gap = 2;
    var totalW = flapCount * tileW + (flapCount - 1) * gap;
    var startX = x + (w - totalW) * 0.5;
    var tileY = y + 9;
    var tileH = h - 18;
    var midY = tileY + tileH * 0.5;

    for (var i = 0; i < flapCount; i++) {
        var f = flaps[i];
        var tx = startX + i * (tileW + gap);

        noStroke();
        fill(cFlap);
        rect(tx, tileY, tileW, tileH * 0.5, 2);
        fill(cFlapLow);
        rect(tx, midY, tileW, tileH * 0.5, 2);

        textFont(monoFont);
        textAlign(CENTER, CENTER);
        textSize(tileH * 0.58);
        fill(cIvory);
        text(f.shown, tx + tileW * 0.5, midY + 0.5);

        // flip
        if (f.active && f.delay <= 0) {
            if (f.prog < 0.5) {
                var fH = tileH * 0.5 * (1 - f.prog * 2);
                fill(lerpColor(cFlap, color(8, 8, 8), f.prog * 1.4));
                rect(tx, midY - fH, tileW, fH);
            } else {
                var uH = tileH * 0.5 * ((f.prog - 0.5) * 2);
                fill(lerpColor(color(68, 56, 38), cFlapLow, (f.prog - 0.5) * 2));
                rect(tx, midY, tileW, uH);
            }
        }

        // hinge
        fill(8, 8, 8);
        rect(tx, midY - 0.7, tileW, 1.4);
        fill(cBrass);
        rect(tx - 0.5, midY - 1.5, 1.6, 3);
        rect(tx + tileW - 1.1, midY - 1.5, 1.6, 3);
    }

    var hv = inRect(actX, actY, x, y, w, h);
    if (hv) {
        pointer = true;
    }
    if (hv && actClick && !consumed) {
        consumed = true;
        spawnPunch(actX, actY, cBrassHi, 10);
        setFlapText(getHeaderFor(screen));
    }
};

// ui
var drawBrassBtn = function(x, y, w, h, label, accent, txtCol, idx) {
    var hv = inRect(actX, actY, x, y, w, h);
    if (hv) {
        pointer = true;
    }
    btnAmt[idx] = lerp(btnAmt[idx], hv ? 1 : 0, 0.24);
    var amt = btnAmt[idx];
    var by = y - amt * 1.6;

    noStroke();
    fill(6, 14, 12, 145);
    rect(x + 2, y + 3, w, h, 4);

    fill(accent);
    stroke(lerpColor(cBrass, cBrassHi, amt));
    strokeWeight(1.4);
    rect(x, by, w, h, 4);

    stroke(255, 248, 220, 75 + amt * 75);
    strokeWeight(1);
    line(x + 5, by + 2.5, x + w - 5, by + 2.5);

    noStroke();
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(10);
    fill(txtCol);
    text(label, x + w * 0.5, by + h * 0.5 + 0.5);
    text(label, x + w * 0.5 + 0.3, by + h * 0.5 + 0.5);

    if (hv && actClick && !consumed) {
        consumed = true;
        spawnPunch(x + w * 0.5, by + h * 0.5, cBrassHi, 10);
        return true;
    }
    return false;
};

var drawTicketShape = function(x, y, w, h, fillCol, strokeCol) {
    var c = 6;
    noStroke();
    fill(6, 14, 12, 140);
    beginShape();
    vertex(x + 2 + c, y + 4);
    vertex(x + 2 + w - c, y + 4);
    vertex(x + 2 + w, y + 4 + c);
    vertex(x + 2 + w, y + 4 + h - c);
    vertex(x + 2 + w - c, y + 4 + h);
    vertex(x + 2 + c, y + 4 + h);
    vertex(x + 2, y + 4 + h - c);
    vertex(x + 2, y + 4 + c);
    endShape(CLOSE);

    fill(fillCol);
    stroke(strokeCol);
    strokeWeight(1.5);
    beginShape();
    vertex(x + c, y);
    vertex(x + w - c, y);
    vertex(x + w, y + c);
    vertex(x + w, y + h - c);
    vertex(x + w - c, y + h);
    vertex(x + c, y + h);
    vertex(x, y + h - c);
    vertex(x, y + c);
    endShape(CLOSE);
};

var drawPerfLine = function(x, y1, y2, col) {
    stroke(col);
    strokeWeight(1.2);
    for (var py = y1; py < y2; py += 6) {
        line(x, py, x, min(py + 3, y2));
    }
};

var drawIcon = function(kind, cx, cy, col) {
    pushMatrix();
    translate(cx, cy);
    if (kind === "spark") {
        fill(col);
        noStroke();
        beginShape();
        vertex(0, -8);
        vertex(2.3, -2.3);
        vertex(8, 0);
        vertex(2.3, 2.3);
        vertex(0, 8);
        vertex(-2.3, 2.3);
        vertex(-8, 0);
        vertex(-2.3, -2.3);
        endShape(CLOSE);
    } else if (kind === "compare") {
        fill(cTicket);
        stroke(col);
        strokeWeight(1.6);
        rect(-8, -6.5, 6, 13, 1.5);
        rect(2, -6.5, 6, 13, 1.5);
        line(-2, 0, 2, 0);
    } else if (kind === "code") {
        noFill();
        stroke(col);
        strokeWeight(1.8);
        line(-3, -5, -7.5, 0);
        line(-7.5, 0, -3, 5);
        line(3, -5, 7.5, 0);
        line(7.5, 0, 3, 5);
        line(-1.2, 5.5, 1.2, -5.5);
    } else if (kind === "community") {
        stroke(col);
        strokeWeight(1.6);
        line(0, -6, -6, 4.5);
        line(0, -6, 6, 4.5);
        line(-6, 4.5, 6, 4.5);
        fill(cTicket);
        ellipse(0, -6, 5.8, 5.8);
        ellipse(-6, 4.5, 5.2, 5.2);
        ellipse(6, 4.5, 5.2, 5.2);
    }
    popMatrix();
};

var drawTopRail = function() {
    var pulse = 0.5 + 0.5 * sin(t * 5);

    noStroke();
    fill(cFlap);
    stroke(cBrass);
    strokeWeight(1);
    rect(20, 17, 118, 19, 3);
    noStroke();
    fill(red(cJade), green(cJade), blue(cJade), 110 + 135 * pulse);
    ellipse(31, 26.5, 6.5, 6.5);
    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(8.2);
    fill(cIvory);
    text("STATION AL-27", 40, 26.8);

    fill(cFlap);
    stroke(statusInfo.col);
    strokeWeight(1);
    rect(272, 17, 108, 19, 3);
    noStroke();
    fill(statusInfo.col);
    ellipse(283, 26.5, 5.8, 5.8);
    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(8.2);
    fill(cIvory);
    text(statusInfo.tag, 292, 26.8);
};

var drawSubRail = function(crumb) {
    if (drawBrassBtn(22, 17, 74, 21, "< BOARD", cFlap, cBrassHi, 0)) {
        goScreen("home");
    }
    noStroke();
    textFont(monoFont);
    textAlign(RIGHT, CENTER);
    textSize(8.4);
    fill(cBrassHi);
    text(crumb, 376, 27.5);
};

// screens
var drawHome = function() {
    drawTopRail();
    drawClock(200, 50, 15);
    drawFlapBoard(24, 78, 352, 48, true);

    noStroke();
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(8.2);
    fill(cBrassHi);
    text("KA SOCIAL DEPARTS 2027  •  NEW HOME AHEAD", 200, 138);

    // board
    fill(cFlap);
    stroke(cBrass);
    strokeWeight(1.2);
    rect(24, 150, 352, 39, 3);

    var cols = [
        { x: 82, lbl: "NOW", val: "OPEN", col: cJade },
        { x: 200, lbl: "JAN 6, 2027", val: "CLOSES", col: cAmber },
        { x: 318, lbl: "FEB 24, 2027", val: "DELETED", col: cCrimson }
    ];
    stroke(cBrassDim);
    strokeWeight(1);
    line(142, 156, 142, 181);
    line(258, 156, 258, 181);

    for (var ci = 0; ci < 3; ci++) {
        var c = cols[ci];
        noStroke();
        textFont(monoFont);
        textAlign(CENTER, CENTER);
        textSize(7.2);
        fill(cBrassHi);
        text(c.lbl, c.x, 161);

        fill(c.col);
        ellipse(c.x - 24, 174, 5, 5);
        textSize(8.8);
        fill(cIvory);
        text(c.val, c.x + 5, 174);
    }

    // progress
    var pX = 32;
    var pW = 336;
    fill(14, 14, 12);
    rect(pX, 184, pW, 3);
    fill(statusInfo.col);
    rect(pX, 184, pW * statusInfo.pct, 3);
    var dotX = lerp(pX, pX + pW, (t * 0.008) % 1);
    fill(cBrassHi);
    ellipse(dotX, 185.5, 4, 4);

    // tickets
    var tickets = [
        {
            id: "plan",
            gate: "GATE 01",
            title: "Rebuild the Community?",
            sub: "See timeline & vote before Jan 6",
            col: cCrimson,
            colDark: cCrimsonDark
        },
        {
            id: "web",
            gate: "GATE 02",
            title: "acceleratedlogicai.com",
            sub: "AI workspace, compare & sandboxes",
            col: cJade,
            colDark: cJadeDark
        },
        {
            id: "yt",
            gate: "GATE 03",
            title: "YouTube Channels",
            sub: "AcceleratedLogic AI & Extra",
            col: cAmber,
            colDark: cAmberDark
        }
    ];

    for (var i = 0; i < tickets.length; i++) {
        var tk = tickets[i];
        var tx = 24;
        var ty = 200 + i * 56;
        var tw = 352;
        var th = 48;
        var hv = inRect(actX, actY, tx, ty, tw, th);
        if (hv) {
            pointer = true;
        }
        ticketAmt[i] = lerp(ticketAmt[i], hv ? 1 : 0, 0.24);
        var amt = ticketAmt[i];
        var oy = -amt * 2;

        drawTicketShape(tx, ty + oy, tw, th, cTicket, lerpColor(cBrass, cBrassHi, amt));

        // stub
        noStroke();
        fill(tk.col);
        rect(tx + 4, ty + oy + 4, 62, th - 8, 2);
        fill(tk.colDark);
        rect(tx + 4, ty + oy + th - 14, 62, 10, 2);

        textFont(monoFont);
        textAlign(CENTER, CENTER);
        textSize(8.2);
        fill(cIvory);
        text(tk.gate, tx + 35, ty + oy + 19);
        textSize(7.4);
        text("BOARDING", tx + 35, ty + oy + th - 9);

        drawPerfLine(tx + 72, ty + oy + 4, ty + oy + th - 4, cMuted);
        noStroke();
        fill(cEmMid);
        ellipse(tx + 72, ty + oy, 8, 8);
        ellipse(tx + 72, ty + oy + th, 8, 8);

        // copy
        textFont(serifFont);
        textAlign(LEFT, CENTER);
        textSize(14.5);
        fill(cInk);
        text(tk.title, tx + 86, ty + oy + 17);
        text(tk.title, tx + 86.35, ty + oy + 17);

        textFont(sansFont);
        textSize(9.8);
        fill(cMuted);
        text(tk.sub, tx + 86, ty + oy + 34);

        // punch
        var px = tx + tw - 24 + amt * 3;
        var py = ty + oy + th * 0.5;
        fill(hv ? tk.col : cTicketDim);
        stroke(cInk);
        strokeWeight(1);
        ellipse(px, py, 20, 20);
        noFill();
        stroke(hv ? cIvory : cInk);
        strokeWeight(1.8);
        line(px - 2.5, py - 4, px + 2, py);
        line(px + 2, py, px - 2.5, py + 4);

        if (hv && actClick && !consumed) {
            consumed = true;
            spawnPunch(actX, actY, tk.col, 14);
            goScreen(tk.id);
        }
    }

    noStroke();
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(8);
    fill(cBrassHi);
    text("[1-3] GATES  •  [R] FLIP  •  WASD: POINTER", 200, 376);
};

var drawPlan = function() {
    drawSubRail("GATE 01 // REBUILD");
    drawFlapBoard(24, 46, 352, 42, false);

    // timeline
    drawTicketShape(24, 98, 352, 70, cTicket, cBrass);
    noStroke();
    fill(cCrimson);
    rect(28, 102, 344, 15, 2);
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(8);
    fill(cIvory);
    text("TIMELINE  •  SOCIAL FEATURE SUNSET", 200, 109.5);

    var lx1 = 72;
    var lx2 = 328;
    var ly = 132;
    stroke(cInk);
    strokeWeight(2.5);
    line(lx1, ly, lx2, ly);
    stroke(cBrassDim);
    strokeWeight(1);
    line(lx1, ly + 3, lx2, ly + 3);

    var trainX = lerp(lx1, lx2, (t * 0.008) % 1);
    noStroke();
    fill(cCrimson);
    rect(trainX - 6, ly - 5, 12, 6, 2);
    fill(cBrassHi);
    ellipse(trainX + 3, ly - 2, 2.5, 2.5);

    var stops = [
        { x: lx1, lbl: "NOW", sub: "Notice live", col: cJade },
        { x: 200, lbl: "JAN 6", sub: "Posts close", col: cAmber },
        { x: lx2, lbl: "FEB 24", sub: "All deleted", col: cCrimson }
    ];
    for (var i = 0; i < stops.length; i++) {
        var st = stops[i];
        fill(st.col);
        stroke(cInk);
        strokeWeight(1.4);
        ellipse(st.x, ly, 11, 11);

        noStroke();
        textFont(monoFont);
        textAlign(CENTER, CENTER);
        textSize(8.5);
        fill(cInk);
        text(st.lbl, st.x, 146);
        textFont(sansFont);
        textSize(8.6);
        fill(cMuted);
        text(st.sub, st.x, 158);
    }

    // dispatch
    drawTicketShape(24, 178, 352, 148, cTicket, cBrass);

    noStroke();
    fill(cFlap);
    rect(34, 188, 134, 16, 2);
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(7.8);
    fill(cBrassHi);
    text("CONDUCTOR'S DISPATCH", 101, 196);

    // stamp
    pushMatrix();
    translate(332, 200);
    rotate(-9);
    noFill();
    stroke(cCrimson);
    strokeWeight(1.8);
    rect(-32, -9, 64, 18, 2);
    noStroke();
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(8.5);
    fill(cCrimson);
    text("URGENT", 0, 0.5);
    popMatrix();

    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(10.6);
    fill(cInk);
    text("KA is retiring Discussions, Hotlist, Voting,", 36, 219);
    text("Profile Bios, and the Support Community.", 36, 234);
    text("Direct links to your programs stay safe.", 36, 249);

    stroke(cMuted);
    strokeWeight(1);
    for (var dx = 36; dx < 364; dx += 8) {
        line(dx, 261, min(dx + 4, 364), 261);
    }

    noStroke();
    fill(cInk);
    text("If enough coders want it, I'll rebuild a", 36, 274);
    text("community hub on acceleratedlogicai.com.", 36, 289);

    fill(cAmber);
    stroke(cInk);
    strokeWeight(1.1);
    rect(36, 300, 328, 19, 3);
    noStroke();
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(8.8);
    fill(cInk);
    text("★ COMMENT OR VOTE BEFORE JAN 6 TO JOIN ★", 200, 309.5);

    if (drawBrassBtn(24, 338, 110, 34, "< BOARD", cFlap, cBrassHi, 1)) {
        goScreen("home");
    }
    if (drawBrassBtn(146, 338, 230, 34, "NEXT: SITE & TOOLS >", cJade, cIvory, 2)) {
        goScreen("web");
    }
};

var drawWeb = function() {
    drawSubRail("GATE 02 // WEBSITE");
    drawFlapBoard(24, 46, 352, 42, false);

    // destination
    noStroke();
    fill(6, 14, 12, 145);
    rect(26, 101, 352, 58, 5);
    fill(cFlap);
    stroke(cBrassHi);
    strokeWeight(1.6);
    rect(24, 98, 352, 58, 5);

    // sheen
    var sx = lerp(34, 304, (t * 0.008) % 1);
    noStroke();
    fill(246, 218, 138, 26);
    rect(sx, 100, 56, 54);

    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(8);
    fill(cBrassHi);
    text("NEXT DESTINATION  •  TYPE IN BROWSER", 200, 114);

    textSize(17.5);
    fill(cIvory);
    text("acceleratedlogicai.com", 200, 135);

    // tags
    var tags = [
        { title: "AI Workspace", sub: "Browser AI tools", icon: "spark", col: cJade },
        { title: "Logic Compare", sub: "Model test arena", icon: "compare", col: cCrimson },
        { title: "Sandboxes", sub: "Code & run live", icon: "code", col: cAmberDark },
        { title: "Community Hub", sub: "Proposed KA home", icon: "community", col: color(42, 92, 142) }
    ];

    var tw = 170;
    var th = 73;
    var gap = 12;
    for (var i = 0; i < 4; i++) {
        var col = i % 2;
        var row = floor(i / 2);
        var tx = 24 + col * (tw + gap);
        var ty = 170 + row * (th + gap);
        var tg = tags[i];
        var hv = inRect(actX, actY, tx, ty, tw, th);
        if (hv) {
            pointer = true;
        }
        tagAmt[i] = lerp(tagAmt[i], hv ? 1 : 0, 0.22);
        var oy = -tagAmt[i] * 2;

        drawTicketShape(tx, ty + oy, tw, th, cTicket, lerpColor(cBrass, cBrassHi, tagAmt[i]));

        noStroke();
        fill(tg.col);
        rect(tx + 4, ty + oy + 4, tw - 8, 9, 2);

        fill(cEmMid);
        ellipse(tx + tw - 12, ty + oy + 8.5, 4, 4);

        drawIcon(tg.icon, tx + 26, ty + oy + 36, tg.col);

        noStroke();
        textFont(serifFont);
        textAlign(LEFT, CENTER);
        textSize(13.2);
        fill(cInk);
        text(tg.title, tx + 46, ty + oy + 33);
        text(tg.title, tx + 46.3, ty + oy + 33);

        textFont(sansFont);
        textSize(9.8);
        fill(cMuted);
        text(tg.sub, tx + 16, ty + oy + 56);
    }

    if (drawBrassBtn(24, 338, 110, 34, "< BOARD", cFlap, cBrassHi, 1)) {
        goScreen("home");
    }
    if (drawBrassBtn(146, 338, 230, 34, "NEXT: YOUTUBE >", cAmber, cInk, 2)) {
        goScreen("yt");
    }
};

var drawYt = function() {
    drawSubRail("GATE 03 // YOUTUBE");
    drawFlapBoard(24, 46, 352, 42, false);

    var channels = [
        {
            y: 100,
            tag: "PLATFORM A  •  MAIN",
            name: "AcceleratedLogic AI",
            handle: "@AcceleratedLogicAI",
            l1: "AI tools, web apps, dev builds, and",
            l2: "updates on the site & new community.",
            col: cCrimson,
            colDark: cCrimsonDark,
            hCol: cCrimsonDark
        },
        {
            y: 220,
            tag: "PLATFORM B  •  EXTRA",
            name: "AcceleratedLogic Extra",
            handle: "@AcceleratedLogicExtra",
            l1: "Extra AI simulations, experiments,",
            l2: "and creative coding challenges.",
            col: cAmber,
            colDark: cAmberDark,
            hCol: cAmberDark
        }
    ];

    for (var i = 0; i < channels.length; i++) {
        var ch = channels[i];
        var hv = inRect(actX, actY, 24, ch.y, 352, 106);
        if (hv) {
            pointer = true;
        }
        ytAmt[i] = lerp(ytAmt[i], hv ? 1 : 0, 0.22);
        var cy = ch.y - ytAmt[i] * 2;

        drawTicketShape(24, cy, 352, 106, cTicket, lerpColor(cBrass, cBrassHi, ytAmt[i]));

        // stub
        noStroke();
        fill(ch.col);
        rect(28, cy + 4, 68, 98, 3);
        fill(ch.colDark);
        rect(28, cy + 72, 68, 30, 3);

        // dial
        fill(cFlap);
        stroke(cBrassHi);
        strokeWeight(1.4);
        ellipse(62, cy + 38, 42, 42);
        noStroke();
        fill(cIvory);
        triangle(57, cy + 30, 57, cy + 46, 70, cy + 38);

        // eq
        for (var bi = 0; bi < 5; bi++) {
            var bh = 4 + (0.5 + 0.5 * sin(t * (4 + bi) + i * 75 + bi * 55)) * 14;
            fill(cBrassHi);
            rect(41 + bi * 9, cy + 95 - bh, 5, bh, 1);
        }

        drawPerfLine(102, cy + 4, cy + 102, cMuted);
        noStroke();
        fill(cEmMid);
        ellipse(102, cy, 8, 8);
        ellipse(102, cy + 106, 8, 8);

        // info
        fill(cFlap);
        rect(116, cy + 14, 118, 16, 2);
        textFont(monoFont);
        textAlign(CENTER, CENTER);
        textSize(7.4);
        fill(cBrassHi);
        text(ch.tag, 175, cy + 22);

        textFont(serifFont);
        textAlign(LEFT, CENTER);
        textSize(17.5);
        fill(cInk);
        text(ch.name, 116, cy + 45);
        text(ch.name, 116.4, cy + 45);

        textFont(monoFont);
        textSize(9.2);
        fill(ch.hCol);
        text(ch.handle, 116, cy + 62);

        textFont(sansFont);
        textSize(10.2);
        fill(cMuted);
        text(ch.l1, 116, cy + 79);
        text(ch.l2, 116, cy + 93);
    }

    if (drawBrassBtn(24, 338, 110, 34, "< BOARD", cFlap, cBrassHi, 1)) {
        goScreen("home");
    }
    if (drawBrassBtn(146, 338, 230, 34, "REBUILD PLAN >", cCrimson, cIvory, 2)) {
        goScreen("plan");
    }
};

// fx
var drawPunches = function() {
    noStroke();
    for (var i = punches.length - 1; i >= 0; i--) {
        var p = punches[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.96;
        p.life -= 11;
        if (p.life <= 0) {
            punches.splice(i, 1);
        } else {
            fill(red(p.col), green(p.col), blue(p.col), p.life);
            ellipse(p.x, p.y, p.r, p.r);
        }
    }
};

var drawKbCursor = function() {
    if (!kbOn) {
        return;
    }
    pushMatrix();
    translate(curX, curY);
    rotate(t * 2.2);
    noFill();
    stroke(cBrassHi);
    strokeWeight(1.5);
    ellipse(0, 0, 18, 18);
    line(-11, 0, -5, 0);
    line(5, 0, 11, 0);
    line(0, -11, 0, -5);
    line(0, 5, 0, 11);
    noStroke();
    fill(cCrimson);
    quad(0, -4, 4, 0, 0, 4, -4, 0);
    popMatrix();
};

var drawShutter = function() {
    if (!shutterOn) {
        return;
    }
    shutterP += 0.055;
    if (shutterP >= 0.5 && screen !== nextScreen) {
        screen = nextScreen;
        setFlapText(getHeaderFor(screen));
        for (var a = 0; a < ticketAmt.length; a++) {
            ticketAmt[a] = 0;
        }
        for (var b = 0; b < tagAmt.length; b++) {
            tagAmt[b] = 0;
        }
        for (var c = 0; c < ytAmt.length; c++) {
            ytAmt[c] = 0;
        }
        for (var d = 0; d < btnAmt.length; d++) {
            btnAmt[d] = 0;
        }
    }

    var slats = 8;
    var slatH = height / slats;
    for (var i = 0; i < slats; i++) {
        var midY = i * slatH + slatH * 0.5;
        var local = 0;
        if (shutterP < 0.5) {
            local = easeOut(shutterP * 2 - i * 0.04);
        } else {
            local = easeOut((1 - shutterP) * 2 - (slats - 1 - i) * 0.04);
        }
        var hh = (slatH + 2) * local;
        if (hh > 0.5) {
            noStroke();
            fill(cFlap);
            rect(0, midY - hh * 0.5, width, hh);
            stroke(cBrass);
            strokeWeight(1.2);
            line(0, midY - hh * 0.5, width, midY - hh * 0.5);
            line(0, midY + hh * 0.5, width, midY + hh * 0.5);
        }
    }

    if (shutterP >= 1) {
        shutterOn = false;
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
        kbOn = true;
        curVx = lerp(curVx, mx * 4.2, 0.26);
        curVy = lerp(curVy, my * 4.2, 0.26);
    } else {
        curVx *= 0.8;
        curVy *= 0.8;
    }

    if (kbOn) {
        curX = constrain(curX + curVx, 16, 384);
        curY = constrain(curY + curVy, 16, 384);
        actX = curX;
        actY = curY;
        if (justPressed(32) || justPressed(10) || justPressed(13)) {
            actClick = true;
            spawnPunch(curX, curY, cBrassHi, 8);
        }
    }

    if (justPressed(48)) {
        goScreen("home");
    } else if (justPressed(49)) {
        goScreen("plan");
    } else if (justPressed(50)) {
        goScreen("web");
    } else if (justPressed(51)) {
        goScreen("yt");
    } else if (justPressed(82)) {
        setFlapText(getHeaderFor(screen));
        spawnPunch(200, 96, cBrassHi, 10);
    } else if (justPressed(27) || justPressed(8) || justPressed(66)) {
        goScreen("home");
    }
};

// loop
draw = function() {
    t += 1;
    pointer = false;
    consumed = false;

    handleKeys();
    updateFlaps();
    drawBg();

    if (screen === "home") {
        drawHome();
    } else if (screen === "plan") {
        drawPlan();
    } else if (screen === "web") {
        drawWeb();
    } else if (screen === "yt") {
        drawYt();
    }

    drawPunches();
    drawDecoFrame();
    drawKbCursor();
    drawShutter();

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