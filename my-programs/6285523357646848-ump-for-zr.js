// vars
var gunX = 210;
var gunY = 200;
var gunScale = 1.05;

// weapon
var drawSMGGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(38, 44, 54);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);

    // stock
    fill(52, 65, 82);
    beginShape();
    vertex(-55, -8);
    vertex(-135, -28);
    vertex(-150, 25);
    vertex(-130, 48);
    vertex(-110, 32);
    vertex(-55, 12);
    endShape(CLOSE);

    // stock cutouts
    fill(240, 243, 246);
    beginShape();
    vertex(-72, -3);
    vertex(-125, -16);
    vertex(-112, 18);
    vertex(-72, 6);
    endShape(CLOSE);

    beginShape();
    vertex(-128, -8);
    vertex(-140, 20);
    vertex(-120, 32);
    endShape(CLOSE);

    // stock joint
    fill(42, 50, 64);
    rect(-62, -12, 14, 28, 3);

    // grip
    fill(52, 65, 82);
    beginShape();
    vertex(-28, 12);
    vertex(-10, 12);
    vertex(-14, 58);
    vertex(-38, 55);
    vertex(-32, 35);
    endShape(CLOSE);

    // grip detail
    fill(38, 44, 54);
    rect(-25, 22, 5, 22, 2);

    // trigger guard
    fill(220, 65, 25);
    rect(-12, 12, 28, 18, 4);
    fill(240, 243, 246);
    rect(-8, 16, 20, 10, 2);
    fill(38, 44, 54);
    line(-2, 16, -5, 22);

    // magazine
    pushMatrix();
    translate(22, 18);
    rotate(0.42);

    fill(52, 65, 82);
    rect(-14, 0, 28, 68, 3);

    // magazine window
    fill(38, 44, 54);
    rect(-8, 8, 12, 48, 2);

    // bullets
    fill(245, 185, 55);
    noStroke();
    for (var b = 0; b < 6; b++) {
        rect(-5, 12 + (b * 7), 6, 4, 1);
    }
    stroke(38, 44, 54);
    popMatrix();

    // lower body
    fill(235, 75, 30);
    rect(-48, -15, 128, 30, 2);

    // foregrip
    fill(52, 65, 82);
    rect(72, 12, 16, 34, 3);
    fill(38, 44, 54);
    line(74, 22, 86, 22);
    line(74, 28, 86, 28);
    line(74, 34, 86, 34);

    // upper body
    fill(255, 115, 20);
    beginShape();
    vertex(-48, -15);
    vertex(92, -15);
    vertex(98, 8);
    vertex(-48, 8);
    endShape(CLOSE);

    // upper highlight
    fill(255, 175, 30);
    beginShape();
    vertex(-48, -15);
    vertex(92, -15);
    vertex(90, -4);
    vertex(-48, -4);
    endShape(CLOSE);

    // body outline
    noFill();
    beginShape();
    vertex(-48, -15);
    vertex(92, -15);
    vertex(98, 8);
    vertex(-48, 8);
    endShape(CLOSE);

    // charging handle
    fill(38, 44, 54);
    rect(25, -6, 12, 4, 1);
    ellipse(31, -4, 8, 8);

    // top rail
    fill(42, 50, 64);
    rect(-20, -22, 85, 7, 1);
    for (var r = 0; r < 9; r++) {
        rect(-16 + (r * 9), -25, 4, 3);
    }

    // rear sight
    fill(255, 150, 25);
    beginShape();
    vertex(-42, -15);
    vertex(-30, -32);
    vertex(-18, -32);
    vertex(-18, -15);
    endShape(CLOSE);

    // front sight
    fill(255, 150, 25);
    beginShape();
    vertex(78, -15);
    vertex(85, -34);
    vertex(96, -34);
    vertex(96, -15);
    endShape(CLOSE);

    // barrel
    fill(42, 50, 64);
    rect(98, -8, 22, 12, 1);

    // muzzle brake
    fill(52, 65, 82);
    rect(118, -12, 18, 20, 2);
    fill(38, 44, 54);
    rect(122, -12, 4, 20);

    popMatrix();
};

// render
draw = function() {
    background(240, 243, 246);

    // angle
    var angle = -0.45;
    drawSMGGraphic(gunX, gunY, gunScale, angle);
};