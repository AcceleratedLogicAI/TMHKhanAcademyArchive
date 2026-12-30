// vars
var gunX = 190;
var gunY = 200;
var gunScale = 1.15;

// weapon
var drawP90Graphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(42, 48, 58);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);

    // barrel
    fill(62, 68, 80);
    rect(65, -12, 38, 8, 1);

    // muzzle
    fill(72, 78, 92);
    beginShape();
    vertex(95, -18);
    vertex(128, -18);
    vertex(122, 2);
    vertex(95, 2);
    endShape(CLOSE);
    fill(42, 48, 58);
    rect(106, -14, 5, 12);

    // buttpad
    fill(45, 50, 62);
    beginShape();
    vertex(-115, -35);
    vertex(-92, -37);
    vertex(-90, 40);
    vertex(-118, 35);
    endShape(CLOSE);

    // main body
    fill(252, 250, 230);
    beginShape();
    vertex(-92, -37);
    vertex(65, -35);
    vertex(68, -12);
    vertex(78, -12);
    vertex(78, 22);
    vertex(70, 22);
    vertex(58, 48);
    vertex(32, 52);
    vertex(15, 38);
    vertex(-8, 38);
    vertex(-25, 52);
    vertex(-62, 36);
    vertex(-90, 40);
    endShape(CLOSE);

    // body stripes
    fill(185, 215, 235);
    noStroke();
    rect(-91, 2, 168, 14);

    fill(215, 245, 240);
    beginShape();
    vertex(-91, 16);
    vertex(77, 16);
    vertex(77, 22);
    vertex(70, 22);
    vertex(58, 48);
    vertex(32, 52);
    vertex(15, 38);
    vertex(-8, 38);
    vertex(-25, 52);
    vertex(-62, 36);
    vertex(-90, 40);
    endShape(CLOSE);

    // body outline
    stroke(42, 48, 58);
    noFill();
    beginShape();
    vertex(-92, -37);
    vertex(65, -35);
    vertex(68, -12);
    vertex(78, -12);
    vertex(78, 22);
    vertex(70, 22);
    vertex(58, 48);
    vertex(32, 52);
    vertex(15, 38);
    vertex(-8, 38);
    vertex(-25, 52);
    vertex(-62, 36);
    vertex(-90, 40);
    endShape(CLOSE);

    // body slot
    fill(42, 48, 58);
    rect(-35, -25, 45, 3, 2);

    // rear grip cutout
    fill(240, 243, 246);
    beginShape();
    vertex(-32, 22);
    vertex(-8, 22);
    vertex(-5, 38);
    vertex(-20, 42);
    vertex(-35, 32);
    endShape(CLOSE);

    // front grip cutout
    fill(240, 243, 246);
    rect(8, 20, 28, 16, 6);

    // trigger
    fill(42, 48, 58);
    rect(12, 22, 6, 12, 2);

    // optic handle base
    fill(65, 70, 82);
    beginShape();
    vertex(-12, -35);
    vertex(0, -60);
    vertex(72, -60);
    vertex(82, -22);
    vertex(82, -5);
    vertex(68, -5);
    vertex(68, -35);
    endShape(CLOSE);

    // handle window
    fill(240, 243, 246);
    beginShape();
    vertex(12, -48);
    vertex(60, -48);
    vertex(62, -28);
    vertex(12, -28);
    endShape(CLOSE);

    // magazine block
    fill(45, 50, 62);
    rect(20, -25, 50, 20, 2);

    // sight slot
    fill(35, 38, 45);
    rect(68, -38, 4, 12, 1);


    popMatrix();
};

// render
draw = function() {
    background(240, 243, 246);

    // angle
    var angle = 0;
    drawP90Graphic(gunX, gunY, gunScale, angle);
};