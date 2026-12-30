// vars
var gunX = 170;
var gunY = 240;
var gunScale = 1.1;

// weapon
var drawSniperGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(38, 44, 54);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);

    // barrel
    fill(48, 56, 70);
    rect(20, -15, 280, 9, 2);

    // handguard cap
    fill(38, 44, 54);
    rect(82, -18, 16, 16, 4);

    // stock shadow
    fill(195, 202, 212);
    beginShape();
    vertex(-130, 20);
    vertex(-85, 38);
    vertex(-52, 52);
    vertex(-25, 48);
    vertex(-32, 28);
    vertex(15, 12);
    vertex(82, -2);
    vertex(82, 8);
    vertex(12, 18);
    vertex(-20, 18);
    vertex(-45, 56);
    vertex(-88, 46);
    vertex(-130, 50);
    endShape(CLOSE);

    // stock body
    fill(235, 238, 242);
    beginShape();
    vertex(-130, -6);
    vertex(-65, -14);
    vertex(20, -16);
    vertex(82, -18);
    vertex(82, 8);
    vertex(12, 18);
    vertex(-20, 18);
    vertex(-32, 28);
    vertex(-25, 48);
    vertex(-52, 52);
    vertex(-85, 38);
    vertex(-130, 50);
    endShape(CLOSE);

    // stock outline
    noFill();
    beginShape();
    vertex(-130, -6);
    vertex(-65, -14);
    vertex(82, -18);
    vertex(82, 8);
    vertex(12, 18);
    vertex(-20, 18);
    vertex(-32, 28);
    vertex(-25, 48);
    vertex(-52, 52);
    vertex(-85, 38);
    vertex(-130, 50);
    endShape(CLOSE);

    // cheek pad
    fill(38, 44, 54);
    rect(-125, -12, 42, 9, 3);

    // buttpad
    fill(38, 44, 54);
    rect(-142, -10, 15, 64, 5);

    // thumbhole
    fill(240, 243, 246);
    stroke(38, 44, 54);
    ellipse(-54, 25, 20, 26);

    // stock pins
    fill(38, 44, 54);
    ellipse(-115, 38, 6, 6);
    ellipse(-118, 20, 6, 6);
    ellipse(-62, 5, 7, 7);
    ellipse(68, -5, 7, 7);

    // trigger guard
    fill(48, 56, 70);
    rect(-28, 12, 22, 16, 4);
    fill(240, 243, 246);
    rect(-24, 15, 14, 10, 2);
    fill(38, 44, 54);
    line(-16, 15, -18, 22);

    // magazine
    fill(48, 56, 70);
    quad(-8, 12, 18, 12, 14, 38, -12, 38);
    fill(38, 44, 54);
    rect(-6, 20, 16, 12, 2);

    // receiver
    fill(48, 56, 70);
    rect(-45, -22, 65, 12, 2);

    // bolt
    fill(38, 44, 54);
    line(-25, -14, -20, -6);
    ellipse(-20, -4, 7, 7);

    // scope mounts
    fill(38, 44, 54);
    rect(-32, -28, 8, 8, 1);
    rect(12, -28, 8, 8, 1);

    // scope body
    fill(58, 68, 85);
    rect(-46, -37, 72, 11, 2);

    // scope ends
    quad(-60, -43, -46, -38, -46, -25, -60, -20);
    quad(26, -38, 44, -44, 44, -19, 26, -25);

    // scope glass
    fill(135, 145, 175);
    ellipse(-55, -31, 6, 15);
    ellipse(39, -31, 8, 20);

    // scope highlights
    fill(190, 200, 225);
    noStroke();
    ellipse(-54, -33, 3, 8);
    ellipse(40, -33, 4, 10);
    stroke(38, 44, 54);

    // scope knobs
    fill(38, 44, 54);
    rect(-14, -43, 10, 7, 1);

    popMatrix();
};

// render
draw = function() {
    background(240, 243, 246);

    // angle
    var angle = -0.68;
    drawSniperGraphic(gunX, gunY, gunScale, angle);
};