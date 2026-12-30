// vars
var planeX = 200;
var planeY = 200;
var planeScale = 1.1;

// plane
var drawPlaneGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(25, 33, 48);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);

    // engines
    fill(40, 52, 75);
    rect(-2, -68, 12, 20, 4);
    rect(-2, 48, 12, 20, 4);

    // wings
    fill(58, 88, 160);

    // top wing
    beginShape();
    vertex(18, -15);
    vertex(6, -92);
    vertex(-18, -92);
    vertex(-12, -15);
    endShape(CLOSE);

    // bottom wing
    beginShape();
    vertex(18, 15);
    vertex(6, 92);
    vertex(-18, 92);
    vertex(-12, 15);
    endShape(CLOSE);

    // wing marks
    fill(85, 115, 185);
    noStroke();
    textSize(18);
    textAlign(CENTER, CENTER);

    stroke(25, 33, 48);

    // tail fins
    fill(58, 88, 160);

    // top fin
    beginShape();
    vertex(-45, -8);
    vertex(-68, -42);
    vertex(-52, -42);
    vertex(-32, -8);
    endShape(CLOSE);

    // bottom fin
    beginShape();
    vertex(-45, 8);
    vertex(-68, 42);
    vertex(-52, 42);
    vertex(-32, 8);
    endShape(CLOSE);

    // tail tip
    beginShape();
    vertex(-55, -4);
    vertex(-90, 0);
    vertex(-55, 4);
    endShape(CLOSE);

    // fuselage
    fill(82, 135, 212);
    beginShape();
    vertex(-80, 0);
    vertex(-45, -16);
    vertex(15, -22);
    vertex(55, -16);
    vertex(72, 0);
    vertex(55, 16);
    vertex(15, 22);
    vertex(-45, 16);
    endShape(CLOSE);

    // body shade
    fill(68, 118, 190);
    beginShape();
    vertex(-80, 0);
    vertex(-45, 0);
    vertex(15, 0);
    vertex(72, 0);
    vertex(55, 16);
    vertex(15, 22);
    vertex(-45, 16);
    endShape(CLOSE);

    // body outline
    noFill();
    beginShape();
    vertex(-80, 0);
    vertex(-45, -16);
    vertex(15, -22);
    vertex(55, -16);
    vertex(72, 0);
    vertex(55, 16);
    vertex(15, 22);
    vertex(-45, 16);
    endShape(CLOSE);

    // cockpit
    fill(150, 205, 235);
    rect(36, -11, 22, 22, 7);

    // cockpit shine
    fill(215, 240, 255);
    noStroke();
    ellipse(42, -5, 5, 5);

    popMatrix();
};

// render
draw = function() {
    background(240, 243, 246);

    // angle
    var angle = 0;
    drawPlaneGraphic(planeX, planeY, planeScale, angle);
};