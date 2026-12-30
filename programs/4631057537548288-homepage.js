// For once, its not AI
// Makes the cards a little more efficient.
var drawCard = function(x, y, w, h, mainCol, darkCol) {
    stroke(0, 0, 0);
    strokeWeight(3);
    
    // Bottom 3D depth layer
    fill(darkCol);
    rect(x, y, w, h, 6);
    
    // Front face
    fill(mainCol);
    rect(x, y, w, h - 8, 6);
};

// Makes hexagons
var drawHexagon = function(cx, cy, r, outerCol, innerCol) {
    // Outer hexagon border
    stroke(0, 0, 0);
    strokeWeight(3);
    fill(outerCol);
    beginShape();
    for (var i = 0; i < 6; i++) {
        var angle = i * 60 - 90;
        vertex(cx + r * cos(angle), cy + r * sin(angle));
    }
    endShape(CLOSE);

    // Inner hexagon fill
    var rInner = r - 6;
    noStroke();
    fill(innerCol);
    beginShape();
    for (var i = 0; i < 6; i++) {
        var angle = i * 60 - 90;
        vertex(cx + rInner * cos(angle), cy + rInner * sin(angle));
    }
    endShape(CLOSE);


    stroke(0, 0, 0, 80);
    strokeWeight(2);
    noFill();
    beginShape();
    for (var i = 0; i < 6; i++) {
        var angle = i * 60 - 90;
        vertex(cx + rInner * cos(angle), cy + rInner * sin(angle));
    }
    endShape(CLOSE);
};

// Sparkle thingy
var drawSparkle = function(x, y) {
    noStroke();
    fill(255, 255, 255);
    beginShape();
    vertex(x, y - 5);
    vertex(x + 2, y - 1);
    vertex(x + 6, y);
    vertex(x + 2, y + 1);
    vertex(x, y + 5);
    vertex(x - 2, y + 1);
    vertex(x - 6, y);
    vertex(x - 2, y - 1);
    endShape(CLOSE);
};

// Fact thingy
var drawHead = function(x, y, sz, hairStyle, skinType) {
    pushMatrix();
    translate(x, y);

    var skinCol = color(255, 205, 170);
    if (skinType === 1) {
        skinCol = color(140, 85, 55);
    }

    // Head base
    stroke(0, 0, 0);
    strokeWeight(1.5);
    fill(skinCol);
    ellipse(0, 0, sz, sz);

    // Eyes
    fill(0, 0, 0);
    ellipse(-sz * 0.2, -sz * 0.05, sz * 0.15, sz * 0.15);
    ellipse(sz * 0.2, -sz * 0.05, sz * 0.15, sz * 0.15);

    // Mouth
    fill(255, 255, 255);
    stroke(0, 0, 0);
    strokeWeight(1);
    arc(0, sz * 0.08, sz * 0.5, sz * 0.35, 0, 180);

    // Hair styles
    noStroke();
    if (hairStyle === "brown_boy") {
        fill(110, 45, 25);
        arc(0, -sz * 0.05, sz * 1.05, sz * 0.9, 180, 360);
        triangle(-sz * 0.5, -sz * 0.05, -sz * 0.1, 0, -sz * 0.2, -sz * 0.3);
    } else if (hairStyle === "blonde_girl") {
        // Nah, dont like blonde girl, now its bald guy lol
    } else if (hairStyle === "dark_boy") {
        fill(40, 30, 30);
        arc(0, -sz * 0.05, sz * 1.05, sz * 0.85, 180, 360);
    } else if (hairStyle === "blonde_boy") {
        fill(245, 210, 80);
        arc(0, -sz * 0.05, sz * 1.05, sz * 0.85, 180, 360);
    }

    popMatrix();
};

// Text thingy
var drawOutlinedText = function(txt, x, y, size) {
    textSize(size);
    textAlign(CENTER, CENTER);

    fill(0, 0, 0);
    for (var ox = -2; ox <= 2; ox++) {
        for (var oy = -2; oy <= 2; oy++) {
            if (ox !== 0 || oy !== 0) {
                text(txt, x + ox, y + oy);
            }
        }
    }

    fill(255, 255, 255);
    text(txt, x, y);
};


var drawPlayButton = function(x, y) {
    stroke(0, 0, 0);
    strokeWeight(2);
    fill(140, 140, 140);
    beginShape();
    vertex(x, y - 8);
    vertex(x + 14, y);
    vertex(x, y + 8);
    endShape(CLOSE);

    // White Arrow Face
    fill(255, 255, 255);
    beginShape();
    vertex(x, y - 10);
    vertex(x + 14, y - 2);
    vertex(x, y + 6);
    endShape(CLOSE);
};


draw = function() {
    background(24, 44, 34);

    // Solo
    drawCard(20, 100, 110, 160, color(247, 168, 22), color(170, 90, 10));
    drawHexagon(75, 165, 32, color(0, 50, 180), color(0, 95, 225));
    drawSparkle(62, 142);
    drawHead(75, 168, 26, "brown_boy", 0);
    drawOutlinedText("Solo", 62, 238, 18);
    drawPlayButton(90, 238);

    // Duo
    drawCard(145, 100, 110, 160, color(50, 130, 230), color(25, 75, 160));
    drawHexagon(200, 165, 32, color(0, 90, 25), color(15, 145, 45));
    drawSparkle(187, 142);
    drawHead(192, 168, 22, "blonde_girl", 0);
    drawHead(208, 168, 22, "brown_boy", 0);
    drawOutlinedText("Duo", 188, 238, 18);
    drawPlayButton(216, 238);

    // Squad.
    drawCard(270, 100, 110, 160, color(205, 35, 35), color(130, 20, 20));
    drawHexagon(325, 165, 32, color(210, 110, 0), color(240, 180, 20));
    drawSparkle(312, 142);
    drawHead(316, 158, 18, "blonde_girl", 0);
    drawHead(325, 154, 18, "dark_boy", 1);
    drawHead(334, 158, 18, "blonde_boy", 0);
    drawHead(325, 172, 20, "brown_boy", 0);
    drawOutlinedText("Squad", 310, 238, 18);
    drawPlayButton(348, 238);
};