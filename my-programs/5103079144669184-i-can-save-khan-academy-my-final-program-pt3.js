// Sorry for the AI program...
// Yeah, I'm gonna post 100 of these, Who'll stop me? Lol
// Instead of just giving up on the KA Community, I want to rebuild it from scratch.  I mean, for KA to just remove social features is just sad. Their blog post was AI generated too. :(. So, please tell me if you want to save KA with me.

// setup
angleMode = "degrees";
strokeCap(SQUARE);
strokeJoin(MITER);

var sansFont = createFont("sans-serif");
var monoFont = createFont("monospace");

// palette
var cTealTop = color(0, 134, 136);
var cTealBot = color(0, 86, 102);
var cFace = color(198, 198, 198);
var cFaceAlt = color(214, 214, 214);
var cHi = color(255, 255, 255);
var cMid = color(132, 132, 132);
var cDark = color(24, 24, 28);
var cNavy = color(10, 36, 106);
var cNavy2 = color(58, 128, 200);
var cScreen = color(10, 22, 46);
var cCream = color(255, 250, 208);
var cCyan = color(64, 232, 255);
var cGold = color(248, 196, 48);
var cRed = color(206, 48, 48);
var cRedDark = color(120, 18, 28);
var cGreen = color(26, 146, 86);
var cGreenDark = color(14, 78, 66);
var cSelect = color(12, 54, 142);

// state
var keys = [];
var prevKeys = [];
var tracked = [UP, DOWN, LEFT, RIGHT, 87, 83, 65, 68, 48, 49, 50, 51, 77, 10, 13, 32, 27, 8];

var scene = "home";
var lastScene = "home";
var startOpen = false;
var hoverIcon = -1;
var selectedIcon = 0;

var zooming = false;
var zoomProg = 0;
var zoomFrom = { x: 40, y: 40, w: 32, h: 32 };
var zoomTo = { x: 76, y: 14, w: 310, h: 346 };

var winX = 76;
var winY = 14;
var winW = 310;
var winH = 346;

var t = 0;
var mouseClick = false;
var actClick = false;
var actX = 0;
var actY = 0;
var pointerCursor = false;
var clickConsumed = false;

var buddy = {
    x: 356,
    y: 346,
    vx: 0,
    vy: 0,
    dir: 1,
    active: false,
    step: 0
};

var clouds = [];
var sparkles = [];
var pops = [];
var eqPhase = [0, 1.4, 2.7, 4.1, 0.8, 3.2];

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

var pad2 = function(n) {
    if (n < 10) {
        return "0" + n;
    }
    return "" + n;
};

var calcStatus = function() {
    var cur = getAbsDay(year(), month(), day());
    var jan6 = getAbsDay(2027, 1, 6);
    var feb24 = getAbsDay(2027, 2, 24);
    if (cur < jan6) {
        var left = jan6 - cur;
        return {
            shortTxt: left + "D LEFT",
            banner: left + " days left to post (Jan 6, 2027)",
            pct: constrain(1 - left / 60, 0.08, 0.94),
            col: cGold,
            led: color(56, 238, 128)
        };
    }
    if (cur === jan6) {
        return {
            shortTxt: "TODAY",
            banner: "Posts close today (Jan 6, 2027)!",
            pct: 0.5,
            col: cRed,
            led: cRed
        };
    }
    if (cur < feb24) {
        var left2 = feb24 - cur;
        return {
            shortTxt: left2 + "D DEL",
            banner: "Deleted in " + left2 + " days (Feb 24, 2027)",
            pct: constrain(0.5 + (49 - left2) / 98, 0.52, 0.98),
            col: cRed,
            led: cRed
        };
    }
    return {
        shortTxt: "ARCHIVE",
        banner: "Posts removed Feb 24, 2027",
        pct: 1,
        col: cCyan,
        led: cCyan
    };
};

var statusInfo = calcStatus();

var justPressed = function(code) {
    return keys[code] === true && prevKeys[code] !== true;
};

var inRect = function(px, py, x, y, w, h) {
    return px >= x && px <= x + w && py >= y && py <= y + h;
};

// fx
var spawnPops = function(x, y, col, count) {
    var cols = [col, cHi, cGold, cCyan, cRed];
    for (var i = 0; i < count; i++) {
        var ang = random(360);
        var spd = random(1.2, 3.8);
        pops.push({
            x: x,
            y: y,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd - 0.6,
            s: floor(random(3, 6)),
            life: 255,
            col: cols[i % cols.length]
        });
    }
};

var triggerZoom = function(sx, sy, sw, sh, tx, ty, tw, th) {
    zooming = true;
    zoomProg = 0;
    zoomFrom.x = sx;
    zoomFrom.y = sy;
    zoomFrom.w = sw;
    zoomFrom.h = sh;
    zoomTo.x = tx;
    zoomTo.y = ty;
    zoomTo.w = tw;
    zoomTo.h = th;
};

var openScene = function(next, ox, oy) {
    startOpen = false;
    if (next === "desktop") {
        if (scene !== "desktop") {
            lastScene = scene;
            triggerZoom(winX, winY, winW, winH, 110, 382, 74, 16);
            scene = "desktop";
        }
        return;
    }
    var srcX = ox;
    var srcY = oy;
    if (srcX === undefined) {
        srcX = 39;
        srcY = 60;
    }
    if (scene !== next) {
        triggerZoom(srcX - 18, srcY - 18, 36, 36, winX, winY, winW, winH);
        scene = next;
        lastScene = next;
    }
    if (next === "home") {
        selectedIcon = 0;
    } else if (next === "community") {
        selectedIcon = 1;
    } else if (next === "website") {
        selectedIcon = 2;
    } else if (next === "youtube") {
        selectedIcon = 3;
    }
};

// init
for (var ci = 0; ci < 7; ci++) {
    clouds.push({
        x: random(-60, width + 40),
        y: 34 + ci * 44 + random(-8, 8),
        w: floor(random(56, 98)),
        sp: random(0.14, 0.36)
    });
}

for (var si = 0; si < 26; si++) {
    sparkles.push({
        x: floor(random(8, width - 8)),
        y: floor(random(10, 360)),
        p: random(360),
        s: si % 3 === 0 ? 3 : 2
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
    if (buddy.active) {
        actX = mouseX;
        actY = mouseY;
    }
};

mouseClicked = function() {
    mouseClick = true;
    actX = mouseX;
    actY = mouseY;
    actClick = true;
};

// ui
var drawBevel = function(x, y, w, h, faceCol) {
    noStroke();
    fill(faceCol || cFace);
    rect(x, y, w, h);

    fill(cHi);
    rect(x, y, w - 1, 1);
    rect(x, y, 1, h - 1);

    fill(cFaceAlt);
    rect(x + 1, y + 1, w - 3, 1);
    rect(x + 1, y + 1, 1, h - 3);

    fill(cDark);
    rect(x, y + h - 1, w, 1);
    rect(x + w - 1, y, 1, h);

    fill(cMid);
    rect(x + 1, y + h - 2, w - 2, 1);
    rect(x + w - 2, y + 1, 1, h - 2);
};

var drawSunken = function(x, y, w, h, bgCol) {
    noStroke();
    fill(bgCol || cHi);
    rect(x, y, w, h);

    fill(cMid);
    rect(x, y, w - 1, 1);
    rect(x, y, 1, h - 1);

    fill(cDark);
    rect(x + 1, y + 1, w - 3, 1);
    rect(x + 1, y + 1, 1, h - 3);

    fill(cHi);
    rect(x, y + h - 1, w, 1);
    rect(x + w - 1, y, 1, h);

    fill(cFaceAlt);
    rect(x + 1, y + h - 2, w - 2, 1);
    rect(x + w - 2, y + 1, 1, h - 2);
};

var drawBtn = function(x, y, w, h, label, accent, txtCol) {
    var hover = !startOpen && inRect(actX, actY, x, y, w, h);
    var pressed = hover && mouseIsPressed && !buddy.active;
    if (hover) {
        pointerCursor = true;
    }

    if (pressed) {
        drawSunken(x, y, w, h, accent || cFace);
    } else {
        drawBevel(x, y, w, h, accent || cFace);
    }

    if (hover && !pressed) {
        noFill();
        stroke(cDark);
        strokeWeight(1);
        rect(x + 3, y + 3, w - 6, h - 6);
    }

    var off = pressed ? 1 : 0;
    noStroke();
    textFont(sansFont);
    textAlign(CENTER, CENTER);
    textSize(10.5);
    fill(txtCol || cDark);
    text(label, x + w * 0.5 + off, y + h * 0.5 + off);
    text(label, x + w * 0.5 + off + 0.35, y + h * 0.5 + off);

    if (hover && actClick && !clickConsumed) {
        clickConsumed = true;
        spawnPops(x + w * 0.5, y + h * 0.5, accent || cGold, 10);
        return true;
    }
    return false;
};

var drawGradBar = function(x, y, w, h, c1, c2) {
    noStroke();
    var steps = 16;
    var sw = w / steps;
    for (var i = 0; i < steps; i++) {
        fill(lerpColor(c1, c2, i / (steps - 1)));
        rect(x + i * sw, y, ceil(sw) + 1, h);
    }
};

// sprites
var drawFlag = function(x, y) {
    noStroke();
    fill(cRed);
    rect(x, y, 5, 5);
    fill(cGreen);
    rect(x + 6, y, 5, 5);
    fill(color(46, 118, 224));
    rect(x, y + 6, 5, 5);
    fill(cGold);
    rect(x + 6, y + 6, 5, 5);
};

var drawMiniIcon = function(kind, x, y) {
    noStroke();
    if (kind === "home") {
        fill(cDark);
        rect(x, y, 12, 10);
        fill(cCyan);
        rect(x + 2, y + 2, 8, 6);
        fill(cFace);
        rect(x + 3, y + 10, 6, 2);
    } else if (kind === "community") {
        fill(cHi);
        rect(x + 1, y, 10, 12);
        fill(cDark);
        rect(x, y, 1, 12);
        rect(x + 11, y, 1, 12);
        rect(x, y, 12, 1);
        rect(x, y + 11, 12, 1);
        fill(cGreen);
        rect(x + 2, y + 2, 8, 2);
        fill(cMid);
        rect(x + 2, y + 6, 7, 1);
        rect(x + 2, y + 8, 5, 1);
    } else if (kind === "website") {
        fill(color(46, 128, 224));
        rect(x + 1, y + 1, 10, 10);
        fill(cHi);
        rect(x + 3, y + 3, 2, 4);
        rect(x + 6, y + 4, 3, 3);
        fill(cDark);
        rect(x + 2, y, 8, 1);
        rect(x + 2, y + 11, 8, 1);
    } else if (kind === "youtube") {
        fill(cRed);
        rect(x, y + 1, 12, 10);
        fill(cHi);
        triangle(x + 4, y + 3, x + 4, y + 9, x + 9, y + 6);
    }
};

var drawDesktopSprite = function(kind, cx, cy) {
    noStroke();
    var sx = cx - 14;
    var sy = cy - 13;

    // shadow
    fill(0, 52, 62, 130);
    rect(sx + 3, sy + 4, 28, 24);

    if (kind === "home") {
        fill(cDark);
        rect(sx + 1, sy, 26, 20);
        fill(cFace);
        rect(sx + 2, sy + 1, 24, 18);
        fill(cScreen);
        rect(sx + 4, sy + 3, 20, 13);
        fill(cCyan);
        rect(sx + 6, sy + 5, 8, 2);
        rect(sx + 6, sy + 8, 14, 2);
        fill(cGold);
        rect(sx + 6, sy + 11, 6, 2);
        fill(cMid);
        rect(sx + 10, sy + 20, 8, 3);
        fill(cFace);
        rect(sx + 5, sy + 23, 18, 3);
        fill(cDark);
        rect(sx + 5, sy + 26, 18, 1);
    } else if (kind === "community") {
        fill(cDark);
        rect(sx + 3, sy, 22, 26);
        fill(cHi);
        rect(sx + 4, sy + 1, 20, 24);
        fill(cGreen);
        rect(sx + 4, sy + 1, 20, 6);
        fill(cDark);
        rect(sx + 7, sy + 10, 14, 2);
        rect(sx + 7, sy + 14, 12, 2);
        fill(cRed);
        rect(sx + 7, sy + 18, 7, 3);
        fill(cGold);
        rect(sx + 16, sy + 18, 5, 3);
    } else if (kind === "website") {
        fill(cDark);
        rect(sx, sy + 1, 28, 23);
        fill(cFace);
        rect(sx + 1, sy + 2, 26, 21);
        fill(cNavy2);
        rect(sx + 1, sy + 2, 26, 5);
        fill(cHi);
        rect(sx + 3, sy + 9, 22, 12);
        fill(cGreen);
        rect(sx + 5, sy + 11, 6, 6);
        fill(cCyan);
        rect(sx + 13, sy + 11, 9, 3);
        fill(cMid);
        rect(sx + 13, sy + 16, 10, 2);
    } else if (kind === "youtube") {
        fill(cDark);
        rect(sx, sy + 2, 28, 22);
        fill(cRed);
        rect(sx + 1, sy + 3, 26, 20);
        fill(cHi);
        rect(sx + 2, sy + 4, 24, 1);
        triangle(cx - 4, cy - 5, cx - 4, cy + 5, cx + 6, cy);
        fill(cGold);
        rect(sx + 4, sy + 19, 10, 2);
        fill(cHi);
        rect(sx + 14, sy + 19, 8, 2);
    }
};

var drawGlobe = function(cx, cy, r) {
    noStroke();
    fill(18, 54, 108);
    ellipse(cx, cy, r * 2, r * 2);

    noFill();
    strokeWeight(1);
    stroke(0, 218, 255, 130);
    ellipse(cx, cy, r * 2, r * 2);
    ellipse(cx, cy, r * 2, r * 1.1);
    ellipse(cx, cy, r * 2, r * 0.45);
    line(cx - r, cy, cx + r, cy);

    for (var i = 0; i < 3; i++) {
        var ang = (t * 1.2 + i * 60) % 180;
        var w = abs(cos(ang)) * r * 2;
        stroke(90, 235, 255, 140);
        ellipse(cx, cy, max(2, w), r * 2);
    }

    // orbit
    var oa = t * 1.8;
    var ox = cx + cos(oa) * (r + 9);
    var oy = cy + sin(oa) * 11;
    stroke(cGold);
    strokeWeight(1.2);
    noFill();
    arc(cx, cy, (r + 9) * 2, 22, 180, 360);
    noStroke();
    fill(cGold);
    rect(ox - 2.5, oy - 2.5, 5, 5);
    fill(cHi);
    rect(ox - 1, oy - 1, 2, 2);

    // nodes
    for (var ni = 0; ni < 4; ni++) {
        var na = t * 1.2 + ni * 90;
        var nx = cx + cos(na) * (r * 0.65);
        var ny = cy + sin(na * 1.3) * (r * 0.45);
        fill(ni % 2 === 0 ? cGold : cCyan);
        rect(nx - 2, ny - 2, 4, 4);
    }
};

var drawCrtPlay = function(x, y, w, h, bgTop, bgBot, accent) {
    drawSunken(x, y, w, h, bgBot);
    noStroke();
    fill(bgTop);
    rect(x + 2, y + 2, w - 4, h - 4);

    // bars
    var scanY = y + 4 + ((t * 0.7) % (h - 10));
    fill(255, 255, 255, 34);
    rect(x + 2, scanY, w - 4, 3);

    fill(bgBot);
    for (var sy = y + 4; sy < y + h - 4; sy += 4) {
        rect(x + 2, sy, w - 4, 1);
    }

    // play
    var cx = x + w * 0.5;
    var cy = y + h * 0.5;
    fill(cDark);
    triangle(cx - 6, cy - 8, cx - 6, cy + 10, cx + 10, cy + 1);
    fill(accent);
    triangle(cx - 7, cy - 9, cx - 7, cy + 9, cx + 9, cy);
};

// background
var drawDesktop = function() {
    var bands = 14;
    var bh = ceil(372 / bands);
    noStroke();
    for (var bi = 0; bi < bands; bi++) {
        fill(lerpColor(cTealTop, cTealBot, bi / (bands - 1)));
        rect(0, bi * bh, width, bh + 1);
    }

    // grid
    stroke(255, 255, 255, 14);
    strokeWeight(1);
    for (var gx = 0; gx < width; gx += 20) {
        line(gx, 0, gx, 372);
    }
    for (var gy = 0; gy < 372; gy += 20) {
        line(0, gy, width, gy);
    }

    // clouds
    noStroke();
    for (var ci = 0; ci < clouds.length; ci++) {
        var cl = clouds[ci];
        cl.x += cl.sp;
        if (cl.x > width + 30) {
            cl.x = -cl.w - 20;
        }
        var cx = floor(cl.x);
        var cy = floor(cl.y);
        fill(164, 218, 220, 75);
        rect(cx, cy + 10, cl.w, 8);
        fill(222, 246, 246, 95);
        rect(cx + 8, cy + 4, cl.w - 16, 8);
        rect(cx + 20, cy - 2, cl.w - 42, 8);
    }

    // twinkles
    for (var si = 0; si < sparkles.length; si++) {
        var sp = sparkles[si];
        var a = 55 + 95 * abs(sin(t * 1.4 + sp.p));
        fill(210, 252, 252, a);
        rect(sp.x, sp.y, sp.s, sp.s);
    }
};

var drawDesktopIcons = function() {
    var items = [
        { id: "home", label: "Welcome", y: 26 },
        { id: "community", label: "Plan.txt", y: 106 },
        { id: "website", label: "Web.url", y: 186 },
        { id: "youtube", label: "YT.app", y: 266 }
    ];

    hoverIcon = -1;
    for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var ix = 12;
        var iy = it.y;
        var iw = 54;
        var ih = 58;
        var hv = !startOpen && inRect(actX, actY, ix, iy, iw, ih);
        if (hv) {
            hoverIcon = i;
            pointerCursor = true;
        }
        var sel = (selectedIcon === i) || hv;

        drawDesktopSprite(it.id, ix + iw * 0.5, iy + 20);

        if (sel) {
            noStroke();
            fill(cSelect);
            rect(ix + 2, iy + 39, iw - 4, 15);
            noFill();
            stroke(cGold);
            strokeWeight(1);
            rect(ix + 2, iy + 39, iw - 4, 15);
        }

        noStroke();
        textFont(sansFont);
        textAlign(CENTER, CENTER);
        textSize(9.5);
        if (!sel) {
            fill(0, 48, 56);
            text(it.label, ix + iw * 0.5 + 1, iy + 47.5);
        }
        fill(cHi);
        text(it.label, ix + iw * 0.5, iy + 46.5);

        if (hv && actClick && !clickConsumed) {
            clickConsumed = true;
            spawnPops(ix + iw * 0.5, iy + 20, cGold, 10);
            openScene(it.id, ix + iw * 0.5, iy + 20);
        }
    }
};

var drawPops = function() {
    noStroke();
    for (var i = pops.length - 1; i >= 0; i--) {
        var p = pops[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.life -= 12;
        if (p.life <= 0) {
            pops.splice(i, 1);
        } else {
            fill(red(p.col), green(p.col), blue(p.col), p.life);
            rect(floor(p.x), floor(p.y), p.s, p.s);
        }
    }
};

// chrome
var drawWindowFrame = function(title, kind, c1, c2) {
    noStroke();
    fill(0, 42, 52, 130);
    rect(winX + 4, winY + 4, winW, winH);

    drawBevel(winX, winY, winW, winH, cFace);
    drawGradBar(winX + 3, winY + 3, winW - 6, 20, c1, c2);

    drawMiniIcon(kind, winX + 8, winY + 7);

    noStroke();
    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(10.5);
    fill(cHi);
    text(title, winX + 25, winY + 13.5);
    text(title, winX + 25.4, winY + 13.5);

    // buttons
    var minX = winX + winW - 39;
    var clsX = winX + winW - 21;
    var by = winY + 5;

    if (drawBtn(minX, by, 16, 15, "_", cFace, cDark)) {
        openScene("desktop");
    }
    if (drawBtn(clsX, by, 16, 15, "×", cFace, cDark)) {
        openScene("desktop");
    }

    // menu
    var my = winY + 24;
    noStroke();
    fill(cFace);
    rect(winX + 3, my, winW - 6, 17);
    fill(cMid);
    rect(winX + 4, my + 16, winW - 8, 1);

    var tabs = [
        { id: "home", lbl: "Home", x: winX + 7, w: 46 },
        { id: "community", lbl: "Plan", x: winX + 55, w: 42 },
        { id: "website", lbl: "Website", x: winX + 99, w: 56 },
        { id: "youtube", lbl: "YouTube", x: winX + 157, w: 58 }
    ];

    for (var i = 0; i < tabs.length; i++) {
        var tb = tabs[i];
        var hv = !startOpen && inRect(actX, actY, tb.x, my + 1, tb.w, 15);
        var active = scene === tb.id;
        if (hv) {
            pointerCursor = true;
        }
        if (hv) {
            noStroke();
            fill(cSelect);
            rect(tb.x, my + 1, tb.w, 15);
            fill(cHi);
        } else if (active) {
            drawSunken(tb.x, my + 1, tb.w, 15, cFaceAlt);
            fill(cDark);
        } else {
            fill(cDark);
        }
        noStroke();
        textFont(sansFont);
        textAlign(CENTER, CENTER);
        textSize(9.5);
        text(tb.lbl, tb.x + tb.w * 0.5, my + 8.5);
        if (active && !hv) {
            text(tb.lbl, tb.x + tb.w * 0.5 + 0.3, my + 8.5);
        }

        if (hv && actClick && !clickConsumed) {
            clickConsumed = true;
            openScene(tb.id, tb.x + tb.w * 0.5, my + 8);
        }
    }
};

// views
var drawHomeWin = function() {
    drawWindowFrame("Welcome.exe - LogicOS 27", "home", cNavy, cNavy2);

    var ix = winX + 10;
    var iw = winW - 20;

    // banner
    drawSunken(ix, winY + 48, iw, 104, cScreen);
    noStroke();
    for (var sy = winY + 51; sy < winY + 150; sy += 4) {
        fill(0, 0, 0, 38);
        rect(ix + 2, sy, iw - 4, 1);
    }

    drawGlobe(ix + 54, winY + 100, 33);

    // badge
    var blink = 0.45 + 0.55 * sin(t * 5);
    fill(18, 48, 86);
    stroke(cCyan);
    strokeWeight(1);
    rect(ix + 100, winY + 60, 118, 17);
    noStroke();
    fill(red(statusInfo.led), green(statusInfo.led), blue(statusInfo.led), 255 * blink);
    rect(ix + 106, winY + 66, 5, 5);
    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(8.5);
    fill(cCyan);
    text("KA UPDATE 2027", ix + 116, winY + 68.5);

    // title
    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(17.5);
    fill(0, 10, 26);
    text("ACCELERATED", ix + 101, winY + 95);
    fill(cHi);
    text("ACCELERATED", ix + 100, winY + 94);
    text("ACCELERATED", ix + 100.5, winY + 94);

    fill(0, 10, 26);
    text("LOGIC AI", ix + 101, winY + 116);
    fill(cGold);
    text("LOGIC AI", ix + 100, winY + 115);
    text("LOGIC AI", ix + 100.5, winY + 115);

    textSize(10.2);
    fill(198, 224, 245);
    text("Rebuild KA together.", ix + 100, winY + 136);

    // notice
    drawSunken(ix, winY + 159, iw, 27, cCream);
    noStroke();
    fill(statusInfo.col);
    rect(ix + 8, winY + 166, 12, 12);
    fill(cDark);
    textFont(sansFont);
    textAlign(CENTER, CENTER);
    textSize(9.5);
    text("!", ix + 14, winY + 172.5);

    textAlign(LEFT, CENTER);
    textSize(10);
    fill(cDark);
    text(statusInfo.banner, ix + 27, winY + 173);

    // launchers
    var rows = [
        {
            id: "community",
            y: winY + 194,
            title: "Community Plan",
            sub: "Timeline & vote before Jan 6",
            icon: "community",
            accent: cGreen
        },
        {
            id: "website",
            y: winY + 243,
            title: "acceleratedlogicai.com",
            sub: "AI workspace, compare & code",
            icon: "website",
            accent: cNavy2
        },
        {
            id: "youtube",
            y: winY + 292,
            title: "YouTube Channels",
            sub: "AcceleratedLogic AI & Extra",
            icon: "youtube",
            accent: cRed
        }
    ];

    for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var hv = !startOpen && inRect(actX, actY, ix, r.y, iw, 42);
        if (hv) {
            pointerCursor = true;
        }
        drawBevel(ix, r.y, iw, 42, hv ? cFaceAlt : cHi);

        noStroke();
        fill(r.accent);
        rect(ix + 5, r.y + 5, 32, 32);
        drawMiniIcon(r.icon, ix + 15, r.y + 15);

        textFont(sansFont);
        textAlign(LEFT, CENTER);
        textSize(11.5);
        fill(cDark);
        text(r.title, ix + 45, r.y + 14.5);
        text(r.title, ix + 45.4, r.y + 14.5);

        textSize(9.5);
        fill(color(74, 78, 92));
        text(r.sub, ix + 45, r.y + 29);

        if (drawBtn(ix + iw - 54, r.y + 10, 47, 22, "Open", cFace, cDark)) {
            openScene(r.id, ix + iw - 30, r.y + 21);
        }

        if (hv && actClick && !clickConsumed) {
            clickConsumed = true;
            spawnPops(ix + 21, r.y + 21, r.accent, 10);
            openScene(r.id, ix + iw * 0.5, r.y + 21);
        }
    }
};

var drawCommunityWin = function() {
    drawWindowFrame("Plan.txt - Rebuild KA", "community", cGreenDark, cGreen);

    var ix = winX + 10;
    var iw = winW - 20;

    // timeline
    drawSunken(ix, winY + 48, iw, 74, cHi);
    noStroke();
    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(8.5);
    fill(cGreenDark);
    text("SUNSET PROGRESS:", ix + 10, winY + 60);

    // bar
    drawSunken(ix + 10, winY + 70, iw - 20, 14, cFaceAlt);
    var fillW = floor((iw - 26) * statusInfo.pct);
    noStroke();
    for (var bx = ix + 13; bx < ix + 13 + fillW; bx += 9) {
        var segW = min(7, ix + 13 + fillW - bx);
        fill(statusInfo.col);
        rect(bx, winY + 73, segW, 8);
    }

    var stops = [
        { x: ix + 42, lbl: "NOW", sub: "Notice", col: cGreen },
        { x: ix + iw * 0.5, lbl: "JAN 6", sub: "Closed", col: cGold },
        { x: ix + iw - 42, lbl: "FEB 24", sub: "Deleted", col: cRed }
    ];
    for (var si = 0; si < stops.length; si++) {
        var st = stops[si];
        fill(st.col);
        rect(st.x - 4, winY + 90, 8, 8);
        textFont(monoFont);
        textAlign(CENTER, CENTER);
        textSize(8.5);
        fill(cDark);
        text(st.lbl, st.x, winY + 105);
        textFont(sansFont);
        textSize(8);
        fill(color(88, 92, 102));
        text(st.sub, st.x, winY + 115);
    }

    // notepad
    drawSunken(ix, winY + 129, iw, 162, cHi);

    // scrollbar
    var sbX = ix + iw - 15;
    drawBevel(sbX, winY + 131, 13, 13, cFace);
    drawBevel(sbX, winY + 276, 13, 13, cFace);
    noStroke();
    fill(cFaceAlt);
    rect(sbX, winY + 144, 13, 132);
    drawBevel(sbX, winY + 148, 13, 44, cFace);
    fill(cDark);
    triangle(sbX + 6.5, winY + 135, sbX + 3.5, winY + 140, sbX + 9.5, winY + 140);
    triangle(sbX + 6.5, winY + 285, sbX + 3.5, winY + 280, sbX + 9.5, winY + 280);

    // text
    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(10.8);
    fill(cGreenDark);
    text("Why rebuild the community?", ix + 10, winY + 146);
    text("Why rebuild the community?", ix + 10.35, winY + 146);

    textSize(9.8);
    fill(cDark);
    text("• KA is retiring Discussions, Hotlist,", ix + 10, winY + 165);
    text("  voting, bios & Support Community.", ix + 10, winY + 179);
    text("• Jan 6, 2027: No new posts or votes.", ix + 10, winY + 196);
    text("• Feb 24, 2027: Posts permanently deleted.", ix + 10, winY + 210);
    text("• Programs stay safe via direct link!", ix + 10, winY + 224);

    stroke(cFace);
    strokeWeight(1);
    line(ix + 10, winY + 236, sbX - 8, winY + 236);

    noStroke();
    fill(cNavy);
    text("If enough coders want it, I'll rebuild a", ix + 10, winY + 249);
    text("community hub on acceleratedlogicai.com.", ix + 10, winY + 263);

    fill(cCream);
    rect(ix + 8, winY + 271, sbX - ix - 14, 16);
    fill(cDark);
    textAlign(CENTER, CENTER);
    textSize(8.8);
    text("Comment or vote before Jan 6 to join!", ix + (sbX - ix) * 0.5, winY + 279);

    if (drawBtn(ix, winY + 300, 96, 32, "← Home", cFace, cDark)) {
        openScene("home", ix + 48, winY + 316);
    }
    if (drawBtn(ix + 104, winY + 300, iw - 104, 32, "Open Website →", cNavy2, cHi)) {
        openScene("website", ix + 190, winY + 316);
    }
};

var drawWebsiteWin = function() {
    drawWindowFrame("Web.url - Browser", "website", cNavy, cNavy2);

    var ix = winX + 10;
    var iw = winW - 20;

    // address
    drawBevel(ix, winY + 48, iw, 28, cFace);
    noStroke();
    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(9.5);
    fill(cDark);
    text("Address", ix + 6, winY + 62);

    drawSunken(ix + 48, winY + 52, iw - 80, 20, cHi);
    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(9.5);
    fill(cMid);
    text("http://", ix + 53, winY + 62.5);
    fill(cDark);
    text("acceleratedlogicai.com", ix + 94, winY + 62.5);
    if (floor(t / 18) % 2 === 0) {
        fill(cNavy);
        rect(ix + 225, winY + 56, 5, 11);
    }

    // throbber
    drawSunken(ix + iw - 27, winY + 51, 22, 22, cScreen);
    noStroke();
    fill(cCyan);
    var dotAng = t * 4;
    ellipse(ix + iw - 16 + cos(dotAng) * 5, winY + 62 + sin(dotAng) * 5, 3, 3);
    fill(cGold);
    ellipse(ix + iw - 16 - cos(dotAng) * 5, winY + 62 - sin(dotAng) * 5, 3, 3);

    // viewport
    drawSunken(ix, winY + 82, iw, 210, cHi);

    // header
    drawGradBar(ix + 2, winY + 84, iw - 4, 42, cNavy, color(34, 112, 188));
    noStroke();
    textFont(sansFont);
    textAlign(CENTER, CENTER);
    textSize(14);
    fill(cHi);
    text("Accelerated Logic AI", ix + iw * 0.5, winY + 99);
    text("Accelerated Logic AI", ix + iw * 0.5 + 0.4, winY + 99);
    textSize(9);
    fill(cCream);
    text("Type the URL above into your browser", ix + iw * 0.5, winY + 115);

    // grid
    var cards = [
        { title: "AI Workspace", sub: "Browser AI tools", col: cGreen, tag: "TOOLS" },
        { title: "Logic Compare", sub: "Model test arena", col: cNavy2, tag: "ARENA" },
        { title: "Sandboxes", sub: "Code & run live", col: cGold, tag: "CODE" },
        { title: "Community Hub", sub: "Proposed KA home", col: cRed, tag: "NEW" }
    ];

    var cw = 131;
    var ch = 66;
    var gap = 10;
    for (var i = 0; i < 4; i++) {
        var col = i % 2;
        var row = floor(i / 2);
        var cx = ix + 9 + col * (cw + gap);
        var cy = winY + 135 + row * (ch + gap);
        var cd = cards[i];
        var hv = !startOpen && inRect(actX, actY, cx, cy, cw, ch);
        if (hv) {
            pointerCursor = true;
        }
        drawBevel(cx, cy, cw, ch, hv ? cCream : cFaceAlt);

        noStroke();
        fill(cd.col);
        rect(cx + 2, cy + 2, cw - 4, 14);
        textFont(monoFont);
        textAlign(LEFT, CENTER);
        textSize(8);
        fill(i === 2 ? cDark : cHi);
        text(cd.tag, cx + 7, cy + 9);

        textFont(sansFont);
        textAlign(LEFT, CENTER);
        textSize(11);
        fill(cDark);
        text(cd.title, cx + 8, cy + 31);
        text(cd.title, cx + 8.35, cy + 31);

        textSize(9);
        fill(color(74, 78, 92));
        text(cd.sub, cx + 8, cy + 49);
    }

    // footer
    noStroke();
    textFont(monoFont);
    textAlign(CENTER, CENTER);
    textSize(8.2);
    fill(cMid);
    text("STATUS: ONLINE • READY TO VISIT", ix + iw * 0.5, winY + 283);

    if (drawBtn(ix, winY + 300, 96, 32, "← Home", cFace, cDark)) {
        openScene("home", ix + 48, winY + 316);
    }
    if (drawBtn(ix + 104, winY + 300, iw - 104, 32, "YouTube Channels →", cRed, cHi)) {
        openScene("youtube", ix + 190, winY + 316);
    }
};

var drawYoutubeWin = function() {
    drawWindowFrame("YT.app - Media Player", "youtube", cRedDark, cRed);

    var ix = winX + 10;
    var iw = winW - 20;

    // lcd
    drawSunken(ix, winY + 48, iw, 30, cScreen);
    noStroke();
    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(9);
    fill(color(74, 240, 146));
    text("NOW PLAYING: 2 CHANNELS", ix + 10, winY + 63.5);

    for (var ei = 0; ei < 6; ei++) {
        var eh = 4 + floor((0.5 + 0.5 * sin(t * 6 + eqPhase[ei] * 55)) * 13);
        fill(eh > 12 ? cGold : color(74, 240, 146));
        rect(ix + iw - 54 + ei * 7, winY + 71 - eh, 5, eh);
    }

    var channels = [
        {
            y: winY + 86,
            tag: "MAIN CHANNEL",
            name: "AcceleratedLogic AI",
            handle: "@AcceleratedLogicAI",
            line1: "AI tools, web apps, dev builds &",
            line2: "updates on site & community.",
            top: color(186, 36, 44),
            bot: color(92, 16, 22),
            acc: cHi
        },
        {
            y: winY + 194,
            tag: "EXTRA CHANNEL",
            name: "AcceleratedLogic Extra",
            handle: "@AcceleratedLogicExtra",
            line1: "AI simulations, experiments &",
            line2: "creative coding challenges.",
            top: color(206, 134, 18),
            bot: color(98, 56, 8),
            acc: cCream
        }
    ];

    for (var i = 0; i < channels.length; i++) {
        var ch = channels[i];
        var hv = !startOpen && inRect(actX, actY, ix, ch.y, iw, 98);
        if (hv) {
            pointerCursor = true;
        }
        drawBevel(ix, ch.y, iw, 98, hv ? cFaceAlt : cFace);
        drawCrtPlay(ix + 10, ch.y + 18, 60, 60, ch.top, ch.bot, ch.acc);

        noStroke();
        fill(ch.top);
        rect(ix + 80, ch.y + 12, 86, 14);
        textFont(monoFont);
        textAlign(LEFT, CENTER);
        textSize(7.8);
        fill(cHi);
        text(ch.tag, ix + 84, ch.y + 19);

        textFont(sansFont);
        textSize(12.2);
        fill(cDark);
        text(ch.name, ix + 80, ch.y + 39);
        text(ch.name, ix + 80.35, ch.y + 39);

        textFont(monoFont);
        textSize(8.8);
        fill(ch.top);
        text(ch.handle, ix + 80, ch.y + 54);

        textFont(sansFont);
        textSize(9.5);
        fill(color(62, 66, 78));
        text(ch.line1, ix + 80, ch.y + 72);
        text(ch.line2, ix + 80, ch.y + 85);
    }

    if (drawBtn(ix, winY + 300, 96, 32, "← Home", cFace, cDark)) {
        openScene("home", ix + 48, winY + 316);
    }
    if (drawBtn(ix + 104, winY + 300, iw - 104, 32, "Community Plan →", cGreen, cHi)) {
        openScene("community", ix + 190, winY + 316);
    }
};

var drawDesktopHint = function() {
    var bx = 112;
    var by = 136;
    drawBevel(bx, by, 210, 74, cCream);
    drawMiniIcon("home", bx + 99, by + 10);
    noStroke();
    textFont(sansFont);
    textAlign(CENTER, CENTER);
    textSize(11);
    fill(cDark);
    text("All windows minimized", bx + 105, by + 36);
    text("All windows minimized", bx + 105.35, by + 36);
    textSize(9.5);
    fill(color(74, 78, 92));
    text("Click any icon or press Start", bx + 105, by + 54);
};

// taskbar
var drawTaskbar = function() {
    var ty = 372;
    drawBevel(0, ty, width, 28, cFace);

    // start
    var sHv = inRect(actX, actY, 4, ty + 4, 62, 20);
    if (sHv) {
        pointerCursor = true;
    }
    if (startOpen) {
        drawSunken(4, ty + 4, 62, 20, cFaceAlt);
    } else {
        drawBevel(4, ty + 4, 62, 20, cFace);
    }
    drawFlag(10, ty + 8.5);
    noStroke();
    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(10.5);
    fill(cDark);
    text("Start", 26, ty + 14.5);
    text("Start", 26.4, ty + 14.5);

    if (sHv && actClick && !clickConsumed) {
        clickConsumed = true;
        startOpen = !startOpen;
    }

    // tab
    var tabName = "Welcome.exe";
    if (lastScene === "community") {
        tabName = "Plan.txt";
    } else if (lastScene === "website") {
        tabName = "Web.url";
    } else if (lastScene === "youtube") {
        tabName = "YT.app";
    }
    var tHv = !startOpen && inRect(actX, actY, 72, ty + 4, 114, 20);
    if (tHv) {
        pointerCursor = true;
    }
    if (scene !== "desktop") {
        drawSunken(72, ty + 4, 114, 20, cFaceAlt);
    } else {
        drawBevel(72, ty + 4, 114, 20, cFace);
    }
    drawMiniIcon(lastScene, 78, ty + 8);
    noStroke();
    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(9.5);
    fill(cDark);
    text(tabName, 95, ty + 14.5);

    if (tHv && actClick && !clickConsumed) {
        clickConsumed = true;
        if (scene === "desktop") {
            openScene(lastScene, 129, ty + 14);
        } else {
            openScene("desktop");
        }
    }

    // tray
    drawSunken(262, ty + 4, 134, 20, cFace);
    noStroke();
    fill(statusInfo.led);
    rect(269, ty + 11.5, 6, 6);
    textFont(monoFont);
    textAlign(LEFT, CENTER);
    textSize(8.5);
    fill(cDark);
    text(statusInfo.shortTxt, 279, ty + 14.5);

    var sep = floor(t / 30) % 2 === 0 ? ":" : " ";
    var hh = hour();
    var ap = hh >= 12 ? "P" : "A";
    hh = hh % 12;
    if (hh === 0) {
        hh = 12;
    }
    var clockStr = hh + sep + pad2(minute()) + ap;
    textAlign(RIGHT, CENTER);
    text(clockStr, 390, ty + 14.5);
};

var drawStartMenu = function() {
    if (!startOpen) {
        return;
    }
    var mx = 4;
    var my = 208;
    var mw = 156;
    var mh = 164;

    noStroke();
    fill(0, 0, 0, 110);
    rect(mx + 3, my + 3, mw, mh);
    drawBevel(mx, my, mw, mh, cFace);

    // spine
    drawGradBar(mx + 3, my + 3, 20, mh - 6, cNavy, cNavy2);
    pushMatrix();
    translate(mx + 13, my + mh - 14);
    rotate(-90);
    noStroke();
    textFont(sansFont);
    textAlign(LEFT, CENTER);
    textSize(11);
    fill(cHi);
    text("LogicOS 27", 0, 0);
    popMatrix();

    var items = [
        { id: "home", lbl: "Welcome.exe", icon: "home", y: my + 8 },
        { id: "community", lbl: "Plan.txt", icon: "community", y: my + 38 },
        { id: "website", lbl: "Web.url", icon: "website", y: my + 68 },
        { id: "youtube", lbl: "YT.app", icon: "youtube", y: my + 98 },
        { id: "desktop", lbl: "Minimize All", icon: "home", y: my + 132 }
    ];

    stroke(cMid);
    strokeWeight(1);
    line(mx + 27, my + 127, mx + mw - 6, my + 127);

    for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var hv = inRect(actX, actY, mx + 24, it.y, mw - 28, 26);
        if (hv) {
            pointerCursor = true;
            noStroke();
            fill(cSelect);
            rect(mx + 24, it.y, mw - 28, 26);
        }
        drawMiniIcon(it.icon, mx + 30, it.y + 7);
        noStroke();
        textFont(sansFont);
        textAlign(LEFT, CENTER);
        textSize(10);
        fill(hv ? cHi : cDark);
        text(it.lbl, mx + 48, it.y + 13);

        if (hv && actClick && !clickConsumed) {
            clickConsumed = true;
            openScene(it.id, mx + 80, it.y + 13);
        }
    }

    if (actClick && !clickConsumed && !inRect(actX, actY, mx, my, mw, mh)) {
        startOpen = false;
        clickConsumed = true;
    }
};

var drawZoomRect = function() {
    if (!zooming) {
        return;
    }
    zoomProg += 0.14;
    if (zoomProg >= 1) {
        zooming = false;
        return;
    }
    var x = lerp(zoomFrom.x, zoomTo.x, zoomProg);
    var y = lerp(zoomFrom.y, zoomTo.y, zoomProg);
    var w = lerp(zoomFrom.w, zoomTo.w, zoomProg);
    var h = lerp(zoomFrom.h, zoomTo.h, zoomProg);
    noFill();
    stroke(cHi);
    strokeWeight(2);
    rect(x, y, w, h);
    stroke(cDark);
    strokeWeight(1);
    rect(x + 1, y + 1, w - 2, h - 2);
};

// buddy
var drawBuddy = function() {
    if (!buddy.active) {
        return;
    }
    var bx = floor(buddy.x);
    var by = floor(buddy.y + sin(buddy.step) * 2);
    noStroke();
    fill(0, 0, 0, 90);
    rect(bx - 7, floor(buddy.y) + 8, 14, 3);

    // shell
    fill(cDark);
    rect(bx - 8, by - 9, 16, 16);
    fill(cCyan);
    rect(bx - 7, by - 8, 14, 14);
    fill(cHi);
    rect(bx - 5, by - 7, 10, 4);
    // eyes
    fill(cDark);
    rect(bx - 4 + buddy.dir, by - 1, 2, 3);
    rect(bx + 2 + buddy.dir, by - 1, 2, 3);
    // antenna
    fill(cGold);
    rect(bx - 1, by - 12, 2, 3);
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
        buddy.active = true;
        buddy.vx = lerp(buddy.vx, mx * 3.8, 0.28);
        buddy.vy = lerp(buddy.vy, my * 3.8, 0.28);
        if (mx !== 0) {
            buddy.dir = mx;
        }
        buddy.step += 16;
    } else {
        buddy.vx *= 0.78;
        buddy.vy *= 0.78;
    }

    if (buddy.active) {
        buddy.x = constrain(buddy.x + buddy.vx, 10, width - 10);
        buddy.y = constrain(buddy.y + buddy.vy, 12, 366);
        if (mx !== 0 || my !== 0) {
            actX = buddy.x;
            actY = buddy.y;
        }
        if (justPressed(32) || justPressed(10) || justPressed(13)) {
            actX = buddy.x;
            actY = buddy.y;
            actClick = true;
            spawnPops(buddy.x, buddy.y, cCyan, 8);
        }
    }

    if (justPressed(48)) {
        openScene("home");
    } else if (justPressed(49)) {
        openScene("community");
    } else if (justPressed(50)) {
        openScene("website");
    } else if (justPressed(51)) {
        openScene("youtube");
    } else if (justPressed(77)) {
        startOpen = !startOpen;
    } else if (justPressed(27) || justPressed(8)) {
        if (startOpen) {
            startOpen = false;
        } else {
            openScene("desktop");
        }
    }
};

// loop
draw = function() {
    t += 1;
    pointerCursor = false;
    clickConsumed = false;

    if (!buddy.active) {
        actX = mouseX;
        actY = mouseY;
    }

    handleKeys();
    drawDesktop();
    drawDesktopIcons();

    if (scene === "home") {
        drawHomeWin();
    } else if (scene === "community") {
        drawCommunityWin();
    } else if (scene === "website") {
        drawWebsiteWin();
    } else if (scene === "youtube") {
        drawYoutubeWin();
    } else {
        drawDesktopHint();
    }

    drawZoomRect();
    drawPops();
    drawTaskbar();
    drawStartMenu();
    drawBuddy();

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
    actClick = false;
};