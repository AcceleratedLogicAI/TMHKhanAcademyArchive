// Sorry for the AI program...
// Yeah, I'm gonna post 100 of these, Who'll stop me? Lol
// Instead of just giving up on the KA Community, I want to rebuild it from scratch.  I mean, for KA to just remove social features is just sad. Their blog post was AI generated too. :(. So, please tell me if you want to save KA with me.

// config
angleMode = "degrees";
strokeCap(ROUND);
strokeJoin(ROUND);

var serifFont = createFont("serif");
var sansFont = createFont("sans-serif");
var monoFont = createFont("monospace");

// palette
var cPaper = color(245, 240, 230);
var cCard = color(255, 252, 245);
var cInk = color(24, 26, 32);
var cMuted = color(88, 92, 106);
var cLine = color(214, 206, 192);
var cRed = color(232, 72, 43);
var cBlue = color(33, 76, 224);
var cGold = color(242, 180, 32);
var cAmberTxt = color(166, 106, 0);
var cGreen = color(22, 154, 107);

// state
var keys = [];
var prevKeys = [];
var tracked = [UP, DOWN, LEFT, RIGHT, 87, 83, 65, 68, 66, 48, 49, 50, 51, 10, 13, 32, 27, 8];

var scene = "home";
var pendingScene = "home";
var wiping = false;
var wipeProg = 0;
var wipeDir = 1;
var wipeCol = cGreen;
var t = 0;

var mouseClick = false;
var mouseMovedFlag = false;
var mouseActive = false;
var pointerCursor = false;

var camX = 0;
var camY = 0;
var camOffX = 0;
var camOffY = 0;

var selectedIdx = 0;
var cardHover = [0, 0, 0];
var cardPress = [0, 0, 0];
var tileHover = [0, 0, 0, 0];
var btnHover = [0, 0, 0];
var emblemBoost = 0;
var tickerOff = 0;
var tickerText = "JAN 6: POSTS CLOSE   ★   FEB 24: DISCUSSIONS DELETED   ★   PROGRAMS STAY BY LINK   ★   REBUILD KA WITH US   ★   ";

var specks = [];
var confetti = [];
var rings = [];

// grain
for (var gi = 0; gi < 110; gi++) {
    specks.push({
        x: random(10, width - 10),
        y: random(10, height - 10),
        s: random(0.8, 1.9),
        dark: gi % 3 !== 0,
        a: random(14, 34)
    });
}

// math
var easeInOut = function(x) {
    var v = constrain(x, 0, 1);
    if (v < 0.5) {
        return 4 * v * v * v;
    }
    var k = -2 * v + 2;
    return 1 - k * k * k / 2;
};

var justPressed = function(code) {
    return keys[code] === true && prevKeys[code] !== true;
};

var getDoy = function(y, m, d) {
    var lens = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)) {
        lens[1] = 29;
    }
    var total = d;
    for (var i = 0; i < m - 1; i++) {
        total += lens[i];
    }
    return total;
};

var calcStatus = function() {
    var y = year();
    var m = month();
    var d = day();
    var cur = y * 365 + floor((y - 1) / 4) + getDoy(y, m, d);
    var jan6 = 2027 * 365 + floor(2026 / 4) + getDoy(2027, 1, 6);
    var feb24 = 2027 * 365 + floor(2026 / 4) + getDoy(2027, 2, 24);

    if (cur < jan6) {
        return {
            label: (jan6 - cur) + "D TO JAN 6",
            col: cGold,
            txt: cInk
        };
    }
    if (cur === jan6) {
        return {
            label: "CLOSES TODAY",
            col: cRed,
            txt: cCard
        };
    }
    if (cur < feb24) {
        return {
            label: (feb24 - cur) + "D TO FEB 24",
            col: cRed,
            txt: cCard
        };
    }
    return {
        label: "ARCHIVE MODE",
        col: cBlue,
        txt: cCard
    };
};

var statusInfo = calcStatus();

// fx
var spawnBurst = function(x, y, col, count) {
    var swatches = [col, cInk, cGold, cRed, cBlue, cGreen];
    rings.push({
        x: x,
        y: y,
        r: 4,
        maxR: 34,
        life: 255,
        col: col
    });
    for (var i = 0; i < count; i++) {
        var ang = random(360);
        var spd = random(1.4, 4.1);
        confetti.push({
            x: x,
            y: y,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd - 0.8,
            rot: random(360),
            vr: random(-9, 9),
            sz: random(3.5, 6),
            kind: floor(random(3)),
            life: 255,
            col: swatches[i % swatches.length]
        });
    }
};

var startWipe = function(next, dir, col) {
    if (wiping || scene === next) {
        return;
    }
    pendingScene = next;
    wipeDir = dir || 1;
    wipeCol = col || cInk;
    wipeProg = 0;
    wiping = true;
};

// input
keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};

mouseMoved = function() {
    mouseActive = true;
    mouseMovedFlag = true;
};

mouseDragged = function() {
    mouseActive = true;
};

mouseClicked = function() {
    mouseActive = true;
    mouseClick = true;
};

// paper
var drawPaper = function() {
    background(cPaper);

    // halftone
    noStroke();
    var ox = camX * -5;
    var oy = camY * -4;
    for (var gx = 16; gx < width; gx += 18) {
        for (var gy = 40; gy < height - 28; gy += 18) {
            var dCorner = min(dist(gx, gy, width - 10, 42), dist(gx, gy, 18, height - 26));
            if (dCorner < 175) {
                var rr = map(dCorner, 0, 175, 3.6, 0.4);
                fill(218, 208, 190, 115);
                ellipse(gx + ox, gy + oy, rr, rr);
            }
        }
    }

    // specks
    for (var i = 0; i < specks.length; i++) {
        var sp = specks[i];
        if (sp.dark) {
            fill(40, 36, 30, sp.a);
        } else {
            fill(255, 255, 255, sp.a + 35);
        }
        rect(sp.x, sp.y, sp.s, sp.s);
    }

    // fx
    for (var rIdx = rings.length - 1; rIdx >= 0; rIdx--) {
        var rg = rings[rIdx];
        rg.r = lerp(rg.r, rg.maxR, 0.18);
        rg.life -= 15;
        if (rg.life <= 0) {
            rings.splice(rIdx, 1);
        } else {
            noFill();
            strokeWeight(2);
            stroke(red(rg.col), green(rg.col), blue(rg.col), rg.life);
            ellipse(rg.x, rg.y, rg.r * 2, rg.r * 2);
        }
    }

    for (var cIdx = confetti.length - 1; cIdx >= 0; cIdx--) {
        var cf = confetti[cIdx];
        cf.x += cf.vx;
        cf.y += cf.vy;
        cf.vy += 0.14;
        cf.vx *= 0.96;
        cf.rot += cf.vr;
        cf.life -= 10;
        if (cf.life <= 0) {
            confetti.splice(cIdx, 1);
        } else {
            pushMatrix();
            translate(cf.x, cf.y);
            rotate(cf.rot);
            noStroke();
            fill(red(cf.col), green(cf.col), blue(cf.col), cf.life);
            if (cf.kind === 0) {
                rect(-cf.sz * 0.5, -cf.sz * 0.5, cf.sz, cf.sz);
            } else if (cf.kind === 1) {
                ellipse(0, 0, cf.sz, cf.sz);
            } else {
                quad(0, -cf.sz * 0.6, cf.sz * 0.5, 0, 0, cf.sz * 0.6, -cf.sz * 0.5, 0);
            }
            popMatrix();
        }
    }
};

// primitives
var drawPrintCard = function(x, y, w, h, r, shadowOff, fillCol, strokeCol) {
    noStroke();
    fill(cInk);
    rect(x + shadowOff, y + shadowOff, w, h, r);

    fill(fillCol);
    stroke(strokeCol || cInk);
    strokeWeight(1.6);
    rect(x, y, w, h, r);
};

var drawIcon = function(kind, cx, cy, col) {
    pushMatrix();
    translate(cx, cy);

    if (kind === "community") {
        stroke(col);
        strokeWeight(1.6);
        line(0, -6.2, -6.5, 4.8);
        line(0, -6.2, 6.5, 4.8);
        line(-6.5, 4.8, 6.5, 4.8);
        fill(cCard);
        ellipse(0, -6.2, 6.2, 6.2);
        ellipse(-6.5, 4.8, 5.6, 5.6);
        ellipse(6.5, 4.8, 5.6, 5.6);
    } else if (kind === "website") {
        fill(cCard);
        stroke(col);
        strokeWeight(1.6);
        rect(-8.5, -6.5, 17, 13, 2);
        line(-8.5, -2, 8.5, -2);
        noStroke();
        fill(col);
        ellipse(-5.3, -4.3, 1.9, 1.9);
        ellipse(-2.3, -4.3, 1.9, 1.9);
        stroke(col);
        strokeWeight(1.4);
        line(-4.5, 2.2, 0.5, 2.2);
        line(2.5, 2.2, 5.2, 2.2);
    } else if (kind === "youtube") {
        fill(col);
        stroke(cInk);
        strokeWeight(1.2);
        rect(-9.5, -6.6, 19, 13.2, 3);
        noStroke();
        fill(cCard);
        triangle(-2.8, -3.5, -2.8, 3.5, 4.2, 0);
    } else if (kind === "spark") {
        fill(col);
        stroke(cInk);
        strokeWeight(1.2);
        beginShape();
        vertex(0, -8);
        vertex(2.4, -2.4);
        vertex(8, 0);
        vertex(2.4, 2.4);
        vertex(0, 8);
        vertex(-2.4, 2.4);
        vertex(-8, 0);
        vertex(-2.4, -2.4);
        endShape(CLOSE);
    } else if (kind === "compare") {
        fill(cCard);
        stroke(col);
        strokeWeight(1.6);
        rect(-8, -6.5, 6.2, 13, 1.5);
        rect(1.8, -6.5, 6.2, 13, 1.5);
        stroke(cInk);
        line(-1.8, 0, 1.8, 0);
    } else if (kind === "code") {
        noFill();
        stroke(col);
        strokeWeight(1.8);
        line(-3.2, -4.8, -7.8, 0);
        line(-7.8, 0, -3.2, 4.8);
        line(3.2, -4.8, 7.8, 0);
        line(7.8, 0, 3.2, 4.8);
        line(-1.2, 5.5, 1.2, -5.5);
    } else if (kind === "playInk") {
        fill(cInk);
        noStroke();
        triangle(-4.5, -6, -4.5, 6, 6.5, 0);
    } else if (kind === "playWhite") {
        fill(cCard);
        noStroke();
        triangle(-4.5, -6, -4.5, 6, 6.5, 0);
    }
    popMatrix();
};

// emblem
var drawEmblem = function(x, y, w, h) {
    var hover = mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
    if (hover) {
        pointerCursor = true;
        emblemBoost = lerp(emblemBoost, 1, 0.14);
        if (mouseClick) {
            spawnBurst(x + w * 0.5, y + h * 0.5, cGold, 16);
        }
    } else {
        emblemBoost = lerp(emblemBoost, 0, 0.1);
    }

    var cx = x + w * 0.5;
    var cy = y + h * 0.5;
    var px = camX * 3.5;
    var py = camY * 2.5;

    // frame
    fill(cGold);
    stroke(cInk);
    strokeWeight(1.6);
    rect(x, y, w, h, 4);

    // sun
    noStroke();
    fill(cRed);
    arc(cx + px * 0.5, y + 66 + py * 0.3, 62, 62, 180, 360);

    // rays
    pushMatrix();
    translate(cx, y + 54);
    rotate(t * (0.45 + emblemBoost * 2.2));
    stroke(cInk);
    strokeWeight(1.3);
    for (var i = 0; i < 12; i++) {
        var ang = i * 30;
        line(cos(ang) * 35, sin(ang) * 35, cos(ang) * 40, sin(ang) * 40);
    }
    popMatrix();

    // hills
    noStroke();
    fill(cBlue);
    rect(x + 2, y + 66, w - 4, h - 68);
    fill(cGreen);
    triangle(x + 2, y + h - 2, x + 2, y + 70, x + 56, y + h - 2);
    fill(cCard);
    triangle(x + 36, y + h - 2, x + 68, y + 68, x + w - 2, y + h - 2);

    // horizon
    stroke(cInk);
    strokeWeight(1.5);
    line(x, y + 66, x + w, y + 66);

    // diamond
    var by = y + 31 + sin(t * 2.8) * 3;
    pushMatrix();
    translate(cx + px * 0.8, by + py * 0.6);
    rotate(sin(t * 2) * 8 + emblemBoost * t * 3);
    fill(cCard);
    stroke(cInk);
    strokeWeight(1.4);
    quad(0, -10, 9, 0, 0, 10, -9, 0);
    noStroke();
    fill(cInk);
    ellipse(0, 0, 4.5, 4.5);
    popMatrix();

    // tag
    fill(cInk);
    noStroke();
    rect(x + 12, y + h - 18, w - 24, 13, 2);
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(7.5);
    fill(cCard);
    text("EST. 2027", cx, y + h - 11.5);
};

// controls
var drawStampBtn = function(x, y, w, h, label, fillCol, txtCol, idx, shadowMax) {
    var hover = mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
    if (hover) {
        pointerCursor = true;
    }
    btnHover[idx] = lerp(btnHover[idx], hover ? 1 : 0, 0.25);
    var amt = btnHover[idx];
    var press = (hover && mouseIsPressed) ? 1 : 0;
    var off = shadowMax || 3;
    var shift = -amt * 1.4 + press * 2.8;
    var bx = x + shift;
    var by = y + shift;

    noStroke();
    fill(cInk);
    rect(x + off, y + off, w, h, 4);

    fill(fillCol);
    stroke(cInk);
    strokeWeight(1.6);
    rect(bx, by, w, h, 4);

    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(10.5);
    fill(txtCol);
    text(label, bx + w * 0.5, by + h * 0.5);
    text(label, bx + w * 0.5 + 0.35, by + h * 0.5);

    if (hover && mouseClick) {
        spawnBurst(mouseX, mouseY, fillCol, 10);
        return true;
    }
    return false;
};

// chrome
var drawHeaderBar = function(crumb) {
    stroke(cInk);
    strokeWeight(1.5);
    line(8, 34, width - 8, 34);

    if (crumb === "HOME") {
        var blink = 0.4 + 0.6 * abs(sin(t * 2.6));
        noStroke();
        fill(red(cRed), green(cRed), blue(cRed), 255 * blink);
        rect(17, 17, 8, 8);

        textFont(monoFont);
        textAlign(LEFT, CENTER);
        textSize(9.5);
        fill(cInk);
        text("SAVE KA DISPATCH", 31, 21.5);
        text("SAVE KA DISPATCH", 31.3, 21.5);

        // pill
        var pw = 96;
        var px = width - pw - 16;
        fill(statusInfo.col);
        stroke(cInk);
        strokeWeight(1.3);
        rect(px, 13, pw, 16, 3);
        noStroke();
        textFont(monoFont);
        textAlign(CENTER, CENTER);
        textSize(8.5);
        fill(statusInfo.txt);
        text(statusInfo.label, px + pw * 0.5, 21.2);
    } else {
        if (drawStampBtn(16, 12, 68, 17, "← MENU", cCard, cInk, 0, 2)) {
            startWipe("home", -1, cInk);
        }
        textFont(monoFont);
        textAlign(RIGHT, CENTER);
        textSize(9);
        fill(cMuted);
        text(crumb, width - 17, 21.5);
    }
};

var drawTicker = function() {
    var y = 186;
    var h = 20;

    noStroke();
    fill(cInk);
    rect(8, y, width - 16, h);

    textFont(monoFont);
    textSize(9);
    textAlign(LEFT, CENTER);
    var tw = textWidth(tickerText);
    tickerOff = (tickerOff + 0.65) % tw;

    fill(cGold);
    var startX = 8 - tickerOff;
    for (var i = 0; i < 3; i++) {
        text(tickerText, startX + i * tw, y + h * 0.5 + 0.4);
    }

    // mask
    noStroke();
    fill(cPaper);
    rect(0, y - 1, 8, h + 2);
    rect(width - 8, y - 1, 8, h + 2);

    // rules
    stroke(cInk);
    strokeWeight(1.5);
    line(8, y, width - 8, y);
    line(8, y + h, width - 8, y + h);
};

var drawHomeCard = function(idx, x, y, w, h, num, title, sub, iconKind, accent, numTxtCol) {
    var hover = mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
    if (hover) {
        pointerCursor = true;
        if (mouseMovedFlag) {
            selectedIdx = idx;
        }
    }

    var active = hover || selectedIdx === idx;
    cardHover[idx] = lerp(cardHover[idx], active ? 1 : 0, 0.22);
    var press = (hover && mouseIsPressed) ? 1 : 0;
    cardPress[idx] = lerp(cardPress[idx], press, 0.35);

    var amt = cardHover[idx];
    var shift = -amt * 2 + cardPress[idx] * 3.5;
    var cx = x + shift;
    var cy = y + shift;

    // shadow
    noStroke();
    fill(cInk);
    rect(x + 3.5, y + 3.5, w, h, 4);

    // body
    fill(active ? color(255, 253, 248) : cCard);
    stroke(cInk);
    strokeWeight(1.6);
    rect(cx, cy, w, h, 4);

    // spine
    noStroke();
    fill(accent);
    rect(cx + 1, cy + 1, 36, h - 2, 3, 0, 0, 3);
    stroke(cInk);
    strokeWeight(1.4);
    line(cx + 37, cy, cx + 37, cy + h);

    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(11);
    fill(numTxtCol);
    text(num, cx + 19, cy + h * 0.5 + 0.5);

    drawIcon(iconKind, cx + 58, cy + h * 0.5, accent);

    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(13);
    fill(cInk);
    text(title, cx + 80, cy + 15);
    text(title, cx + 80.4, cy + 15);

    textSize(9.8);
    fill(cMuted);
    text(sub, cx + 80, cy + 30);

    // arrow
    var ax = cx + w - 26 + amt * 2.5;
    var ay = cy + h * 0.5;
    fill(active ? accent : cPaper);
    stroke(cInk);
    strokeWeight(1.2);
    rect(ax - 9, ay - 9, 18, 18, 3);
    noFill();
    stroke(active ? numTxtCol : cInk);
    strokeWeight(1.6);
    line(ax - 3.5, ay, ax + 3.5, ay);
    line(ax + 0.5, ay - 3.2, ax + 3.8, ay);
    line(ax + 0.5, ay + 3.2, ax + 3.8, ay);

    if (hover && mouseClick) {
        spawnBurst(mouseX, mouseY, accent, 14);
        return true;
    }
    return false;
};

var drawFooterBar = function() {
    stroke(cInk);
    strokeWeight(1.5);
    line(8, 368, width - 8, 368);

    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(8.5);
    fill(cMuted);
    text("KEYS: [1][2][3] OR CLICK", 17, 380);

    textAlign(RIGHT, CENTER);
    text("↑↓ + ENTER  •  WASD", width - 17, 380);
};

// home
var drawHome = function() {
    drawHeaderBar("HOME");

    // hero
    drawPrintCard(18, 44, 364, 132, 4, 4, cCard, cInk);

    // kicker
    fill(cBlue);
    stroke(cInk);
    strokeWeight(1.2);
    rect(30, 56, 126, 18, 2);
    noStroke();
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(8.5);
    fill(cCard);
    text("COMMUNITY PROJECT", 93, 65.2);

    // masthead
    textFont(serifFont);
    textAlign(LEFT, CENTER);
    textSize(30);
    fill(cInk);
    text("Accelerated", 30, 96);
    text("Accelerated", 30.7, 96);

    text("Logic", 30, 124);
    text("Logic", 30.7, 124);
    var lw = textWidth("Logic");
    fill(cRed);
    text(".AI", 34 + lw, 124);
    text(".AI", 34.7 + lw, 124);

    stroke(cInk);
    strokeWeight(1.3);
    line(30, 141, 256, 141);

    textFont(sansFont);
    textSize(10.3);
    fill(cMuted);
    text("KA is retiring social features in 2027.", 30, 154);
    text("Let's build a new home together.", 30, 166.5);

    drawEmblem(270, 55, 98, 110);
    drawTicker();

    if (drawHomeCard(0, 18, 217, 364, 42, "01", "Rebuild the Community?", "Timeline & how to vote before Jan 6", "community", cGreen, cCard)) {
        startWipe("community", 1, cGreen);
    }
    if (drawHomeCard(1, 18, 267, 364, 42, "02", "acceleratedlogicai.com", "AI workspace, compare & sandboxes", "website", cBlue, cCard)) {
        startWipe("website", 1, cBlue);
    }
    if (drawHomeCard(2, 18, 317, 364, 42, "03", "YouTube Channels", "AcceleratedLogic AI & Extra", "youtube", cRed, cCard)) {
        startWipe("youtube", 1, cRed);
    }

    drawFooterBar();
};

// community
var drawCommunity = function() {
    var cx = width * 0.5;
    drawHeaderBar("01 / COMMUNITY");

    textFont(serifFont);
    textAlign(CENTER, CENTER);
    textSize(23);
    fill(cInk);
    text("Rebuild the Community?", cx, 53);
    text("Rebuild the Community?", cx + 0.5, 53);

    noStroke();
    fill(cGreen);
    rect(cx - 56, 65, 112, 3);

    textFont(sansFont);
    textSize(10);
    fill(cMuted);
    text("Keeping KA's maker spirit alive after 2027", cx, 76);

    // timeline
    drawPrintCard(18, 88, 364, 70, 4, 3.5, cCard, cInk);
    noStroke();
    fill(cGreen);
    rect(19, 89, 362, 16, 3, 3, 0, 0);
    stroke(cInk);
    strokeWeight(1.2);
    line(18, 105, 382, 105);

    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(8.5);
    fill(cCard);
    text("KEY DATES", 28, 97.2);

    var lx1 = 68;
    var lx2 = 332;
    var ly = 121;
    stroke(cInk);
    strokeWeight(2.2);
    line(lx1, ly, lx2, ly);

    var pxDot = lerp(lx1, lx2, (t * 0.008) % 1);
    noStroke();
    fill(cRed);
    ellipse(pxDot, ly, 6, 6);

    var stops = [
        { x: lx1, lbl: "NOW", sub: "Notice live", col: cGreen },
        { x: cx, lbl: "JAN 6", sub: "Posts close", col: cGold },
        { x: lx2, lbl: "FEB 24", sub: "All deleted", col: cRed }
    ];

    for (var i = 0; i < stops.length; i++) {
        var st = stops[i];
        fill(st.col);
        stroke(cInk);
        strokeWeight(1.6);
        ellipse(st.x, ly, 12, 12);

        noStroke();
        textFont(monoFont);
        textAlign(CENTER, CENTER);
        textSize(9);
        fill(cInk);
        text(st.lbl, st.x, 136);
        textFont(sansFont);
        textSize(8.5);
        fill(cMuted);
        text(st.sub, st.x, 148);
    }

    // manifesto
    drawPrintCard(18, 169, 364, 159, 4, 3.5, cCard, cInk);

    fill(cInk);
    noStroke();
    rect(30, 181, 70, 16, 2);
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(8.5);
    fill(cGold);
    text("THE PLAN", 65, 189.2);

    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(11);
    fill(cInk);
    text("KA is retiring Discussions, Hotlist, Voting,", 30, 211);
    text("Profile Bios, and the Support Community.", 30, 227);
    text("Your programs stay safe via direct link.", 30, 243);

    stroke(cLine);
    strokeWeight(1.3);
    line(30, 256, 370, 256);

    fill(cInk);
    text("If enough coders want it, I can rebuild a", 30, 269);
    text("community hub on acceleratedlogicai.com.", 30, 285);

    // cta
    fill(cGold);
    stroke(cInk);
    strokeWeight(1.3);
    rect(30, 297, 340, 22, 3);
    noStroke();
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(9.5);
    fill(cInk);
    text("★ COMMENT OR VOTE BEFORE JAN 6 TO JOIN ★", cx, 308.5);

    if (drawStampBtn(18, 341, 112, 34, "← HOME", cCard, cInk, 1, 3)) {
        startWipe("home", -1, cInk);
    }
    if (drawStampBtn(142, 341, 240, 34, "VISIT WEBSITE  →", cBlue, cCard, 2, 3)) {
        startWipe("website", 1, cBlue);
    }
};

// website
var drawWebsite = function() {
    var cx = width * 0.5;
    drawHeaderBar("02 / WEBSITE");

    textFont(serifFont);
    textAlign(CENTER, CENTER);
    textSize(23);
    fill(cInk);
    text("Accelerated Logic AI", cx, 53);
    text("Accelerated Logic AI", cx + 0.5, 53);

    noStroke();
    fill(cBlue);
    rect(cx - 56, 65, 112, 3);

    textFont(sansFont);
    textSize(10);
    fill(cMuted);
    text("Type this URL into your browser to visit", cx, 76);

    // url
    drawPrintCard(18, 88, 364, 62, 4, 3.5, cCard, cInk);
    noStroke();
    fill(cBlue);
    rect(19, 89, 362, 18, 3, 3, 0, 0);
    stroke(cInk);
    strokeWeight(1.2);
    line(18, 107, 382, 107);

    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(8.5);
    fill(cCard);
    text("BROWSER ADDRESS", 28, 98.2);

    noStroke();
    fill(cRed);
    ellipse(348, 98, 5.5, 5.5);
    fill(cGold);
    ellipse(358, 98, 5.5, 5.5);
    fill(cGreen);
    ellipse(368, 98, 5.5, 5.5);

    // sweep
    var barX = map((t * 0.9) % 180, 0, 180, 36, 300);
    fill(242, 180, 32, 95);
    rect(barX, 134, 64, 7);

    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(17.5);
    fill(cInk);
    text("acceleratedlogicai.com", cx, 128);
    text("acceleratedlogicai.com", cx + 0.4, 128);

    // tiles
    var tiles = [
        { title: "AI Workspace", sub: "Browser AI tools", icon: "spark", col: cGreen },
        { title: "Logic Compare", sub: "Model test arena", icon: "compare", col: cBlue },
        { title: "Sandboxes", sub: "Code & run live", icon: "code", col: cGold },
        { title: "Community Hub", sub: "Proposed KA home", icon: "community", col: cRed }
    ];

    var gap = 12;
    var tw = (364 - gap) * 0.5;
    var th = 72;

    for (var i = 0; i < 4; i++) {
        var cIdx = i % 2;
        var rIdx = floor(i / 2);
        var tx = 18 + cIdx * (tw + gap);
        var ty = 166 + rIdx * (th + gap);
        var tl = tiles[i];
        var hv = mouseX >= tx && mouseX <= tx + tw && mouseY >= ty && mouseY <= ty + th;
        if (hv) {
            pointerCursor = true;
        }
        tileHover[i] = lerp(tileHover[i], hv ? 1 : 0, 0.22);
        var amt = tileHover[i];
        var off = -amt * 2;

        noStroke();
        fill(cInk);
        rect(tx + 3.5, ty + 3.5, tw, th, 4);

        fill(cCard);
        stroke(cInk);
        strokeWeight(1.6);
        rect(tx + off, ty + off, tw, th, 4);

        noStroke();
        fill(tl.col);
        rect(tx + off + 1, ty + off + 1, tw - 2, 7, 3, 3, 0, 0);
        stroke(cInk);
        strokeWeight(1.1);
        line(tx + off, ty + off + 8, tx + off + tw, ty + off + 8);

        drawIcon(tl.icon, tx + off + 24, ty + off + 34, i === 2 ? cAmberTxt : tl.col);

        textFont(sansFont);
        textAlign(LEFT, CENTER);
        textSize(12);
        fill(cInk);
        text(tl.title, tx + off + 44, ty + off + 34);
        text(tl.title, tx + off + 44.35, ty + off + 34);

        textSize(9.8);
        fill(cMuted);
        text(tl.sub, tx + off + 14, ty + off + 57);
    }

    if (drawStampBtn(18, 341, 112, 34, "← HOME", cCard, cInk, 1, 3)) {
        startWipe("home", -1, cInk);
    }
    if (drawStampBtn(142, 341, 240, 34, "YOUTUBE CHANNELS  →", cRed, cCard, 2, 3)) {
        startWipe("youtube", 1, cRed);
    }
};

// youtube
var drawYoutube = function() {
    var cx = width * 0.5;
    drawHeaderBar("03 / YOUTUBE");

    textFont(serifFont);
    textAlign(CENTER, CENTER);
    textSize(23);
    fill(cInk);
    text("YouTube Channels", cx, 53);
    text("YouTube Channels", cx + 0.5, 53);

    noStroke();
    fill(cRed);
    rect(cx - 56, 65, 112, 3);

    textFont(sansFont);
    textSize(10);
    fill(cMuted);
    text("Dev logs, experiments & community updates", cx, 76);

    var channels = [
        {
            y: 92,
            tag: "CH 01",
            name: "AcceleratedLogic AI",
            handle: "@AcceleratedLogicAI",
            line1: "AI tools, web apps, dev builds, and",
            line2: "updates on the site & new community.",
            col: cRed,
            txtCol: cCard,
            handleCol: cRed,
            playKind: "playWhite"
        },
        {
            y: 215,
            tag: "CH 02",
            name: "AcceleratedLogic Extra",
            handle: "@AcceleratedLogicExtra",
            line1: "Extra AI simulations, experiments,",
            line2: "and creative coding challenges.",
            col: cGold,
            txtCol: cInk,
            handleCol: cAmberTxt,
            playKind: "playInk"
        }
    ];

    for (var i = 0; i < channels.length; i++) {
        var ch = channels[i];
        var hv = mouseX >= 18 && mouseX <= 382 && mouseY >= ch.y && mouseY <= ch.y + 108;
        if (hv) {
            pointerCursor = true;
        }
        tileHover[i] = lerp(tileHover[i], hv ? 1 : 0, 0.22);
        var amt = tileHover[i];
        var ox = -amt * 2;
        var oy = -amt * 2;
        var bx = 18 + ox;
        var by = ch.y + oy;

        noStroke();
        fill(cInk);
        rect(21.5, ch.y + 3.5, 364, 108, 4);

        fill(cCard);
        stroke(cInk);
        strokeWeight(1.6);
        rect(bx, by, 364, 108, 4);

        // tab
        noStroke();
        fill(ch.col);
        rect(bx + 1, by + 1, 58, 106, 3, 0, 0, 3);
        stroke(cInk);
        strokeWeight(1.4);
        line(bx + 59, by, bx + 59, by + 108);

        textFont(monoFont);
        textAlign(CENTER, CENTER);
        textSize(8.5);
        fill(ch.txtCol);
        text(ch.tag, bx + 30, by + 20);
        drawIcon(ch.playKind, bx + 30, by + 58, ch.txtCol);

        // info
        textFont(serifFont);
        textAlign(LEFT, CENTER);
        textSize(16.5);
        fill(cInk);
        text(ch.name, bx + 74, by + 26);
        text(ch.name, bx + 74.4, by + 26);

        textFont(monoFont);
        textSize(9.5);
        fill(ch.handleCol);
        text(ch.handle, bx + 74, by + 44);

        stroke(cLine);
        strokeWeight(1.2);
        line(bx + 74, by + 57, bx + 346, by + 57);

        textFont(sansFont);
        textSize(10.8);
        fill(cInk);
        text(ch.line1, bx + 74, by + 74);
        text(ch.line2, bx + 74, by + 91);

        // eq
        for (var bi = 0; bi < 4; bi++) {
            var bh = 4 + (0.5 + 0.5 * sin(t * (3.6 + bi) + i * 75 + bi * 50)) * 12;
            noStroke();
            fill(cInk);
            rect(bx + 324 + bi * 6, by + 40 - bh, 3.8, bh, 1);
        }
    }

    if (drawStampBtn(18, 341, 112, 34, "← HOME", cCard, cInk, 1, 3)) {
        startWipe("home", -1, cInk);
    }
    if (drawStampBtn(142, 341, 240, 34, "COMMUNITY PLAN  →", cGreen, cCard, 2, 3)) {
        startWipe("community", 1, cGreen);
    }
};

// wipe
var drawWipe = function() {
    if (!wiping) {
        return;
    }
    wipeProg += 0.055;
    if (wipeProg >= 0.48 && scene !== pendingScene) {
        scene = pendingScene;
        for (var i = 0; i < tileHover.length; i++) {
            tileHover[i] = 0;
        }
        for (var j = 0; j < btnHover.length; j++) {
            btnHover[j] = 0;
        }
    }

    var p = easeInOut(wipeProg);
    var lead = lerp(-width - 40, width + 40, p);
    var coverX = wipeDir > 0 ? lead : width - lead - width;

    noStroke();
    fill(cGold);
    rect(coverX - 18 * wipeDir, 0, width + 36, height);
    fill(wipeCol);
    rect(coverX, 0, width, height);

    if (wipeProg >= 1) {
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

    camOffX = lerp(camOffX, mx * 0.9, 0.14);
    camOffY = lerp(camOffY, my * 0.9, 0.14);

    if (justPressed(48)) {
        startWipe("home", -1, cInk);
    } else if (justPressed(49)) {
        startWipe("community", 1, cGreen);
    } else if (justPressed(50)) {
        startWipe("website", 1, cBlue);
    } else if (justPressed(51)) {
        startWipe("youtube", 1, cRed);
    }

    if (scene === "home") {
        if (justPressed(UP) || justPressed(87)) {
            selectedIdx = (selectedIdx + 2) % 3;
        }
        if (justPressed(DOWN) || justPressed(83)) {
            selectedIdx = (selectedIdx + 1) % 3;
        }
        if (justPressed(10) || justPressed(13) || justPressed(32)) {
            if (selectedIdx === 0) {
                startWipe("community", 1, cGreen);
            } else if (selectedIdx === 1) {
                startWipe("website", 1, cBlue);
            } else if (selectedIdx === 2) {
                startWipe("youtube", 1, cRed);
            }
        }
    } else {
        if (justPressed(27) || justPressed(8) || justPressed(66) || justPressed(LEFT) || justPressed(65)) {
            startWipe("home", -1, cInk);
        }
    }
};

// loop
draw = function() {
    t += 1;
    pointerCursor = false;

    handleKeys();

    var tx = mouseActive ? map(mouseX, 0, width, -1, 1) : sin(t * 0.5) * 0.3;
    var ty = mouseActive ? map(mouseY, 0, height, -1, 1) : cos(t * 0.4) * 0.2;
    camX = lerp(camX, constrain(tx + camOffX, -1.2, 1.2), 0.1);
    camY = lerp(camY, constrain(ty + camOffY, -1.2, 1.2), 0.1);

    drawPaper();

    if (scene === "home") {
        drawHome();
    } else if (scene === "community") {
        drawCommunity();
    } else if (scene === "website") {
        drawWebsite();
    } else if (scene === "youtube") {
        drawYoutube();
    }

    // border
    noFill();
    stroke(cInk);
    strokeWeight(1.8);
    rect(8, 8, width - 16, height - 16);

    drawWipe();

    if (pointerCursor) {
        cursor("pointer");
    } else {
        cursor("default");
    }

    for (var k = 0; k < tracked.length; k++) {
        var code = tracked[k];
        prevKeys[code] = keys[code] === true;
    }
    mouseClick = false;
    mouseMovedFlag = false;
};