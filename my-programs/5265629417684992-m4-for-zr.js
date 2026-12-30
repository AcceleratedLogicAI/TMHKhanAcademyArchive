// Pretty quick one, the reference is from ZR, so yeah.
// vars
var gunX = 200;
var gunY = 220;
var gunScale = 1.1;

// weapon
var drawRifleGraphic = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(35, 40, 52);
    strokeWeight(3.5);
    strokeJoin(ROUND);
    strokeCap(ROUND);

    // stock
    fill(45, 52, 75);
    quad(-135, -10, -75, -12, -75, 18, -135, 58);
    fill(32, 36, 50);
    rect(-142, -10, 12, 65, 3);
    
    // stock slot
    fill(32, 36, 50);
    quad(-120, 20, -95, 10, -90, 22, -112, 38);

    // buffer tube red accent
    fill(225, 50, 80);
    rect(-75, -10, 16, 20, 1);

    // grip
    fill(40, 46, 68);
    beginShape();
    vertex(-38, 10);
    vertex(-20, 10);
    vertex(-28, 56);
    vertex(-48, 52);
    vertex(-42, 32);
    endShape(CLOSE);
    
    // grip detail
    fill(32, 36, 50);
    ellipse(-33, 30, 8, 18);

    // trigger guard & trigger
    fill(45, 52, 75);
    rect(-20, 8, 22, 16, 3);
    fill(240, 243, 246);
    rect(-16, 12, 14, 8, 2);
    fill(32, 36, 50);
    strokeWeight(3);
    line(-10, 12, -13, 18);
    strokeWeight(3.5);

    // magazine
    fill(48, 56, 80);
    quad(0, 12, 22, 12, 36, 65, 12, 65);
    fill(32, 36, 50);
    line(8, 25, 26, 25);
    line(11, 38, 29, 38);
    line(14, 51, 32, 51);

    // receiver body
    fill(52, 60, 85);
    rect(-60, -22, 72, 34, 3);

    // receiver red stripe
    fill(225, 50, 80);
    rect(-22, -22, 30, 14);

    // receiver details
    fill(32, 36, 50);
    rect(-50, -12, 20, 8, 2);
    ellipse(-12, -2, 7, 7);

    // rear sight
    fill(40, 46, 68);
    rect(-52, -30, 10, 8, 2);

    // top rail
    fill(38, 44, 62);
    for (var r = 0; r < 7; r++) {
        rect(-40 + (r * 7), -26, 4, 4);
    }

    // handguard
    fill(52, 60, 85);
    rect(12, -20, 80, 28, 3);

    // handguard ribs
    fill(38, 44, 62);
    for (var i = 0; i < 5; i++) {
        rect(18 + (i * 14), -22, 8, 32, 2);
    }

    // barrel
    fill(38, 44, 62);
    rect(92, -10, 52, 10, 1);

    // front sight
    fill(45, 52, 75);
    beginShape();
    vertex(98, -10);
    vertex(108, -32);
    vertex(118, -32);
    vertex(116, -10);
    endShape(CLOSE);
    fill(240, 243, 246);
    ellipse(111, -21, 6, 8);

    // suppressor tip
    fill(32, 36, 50);
    rect(144, -14, 32, 18, 3);
    line(152, -14, 152, 4);
    line(162, -14, 162, 4);

    popMatrix();
};

// render
draw = function() {
    background(240, 243, 246);

    // fixed matching angle orientation (~43 degrees upward)
    var angle = -0.75;
    
    drawRifleGraphic(gunX, gunY, gunScale, angle);
};