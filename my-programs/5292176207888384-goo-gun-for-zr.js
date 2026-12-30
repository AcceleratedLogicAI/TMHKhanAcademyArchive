// variables
var gunX = 180;
var gunY = 200;
var gunScale = 1.35;

// weapon
var drawWeapon = function(x, y, sc, rot) {
    pushMatrix();
    translate(x, y);
    rotate(rot || 0);
    scale(sc || 1);

    stroke(42, 48, 55);
    strokeWeight(4);
    strokeJoin(ROUND);
    strokeCap(ROUND);

    // pipe
    fill(50, 62, 74);
    rect(30, 8, 28, 10, 3);

    // tank
    pushMatrix();
    translate(68, 40);
    rotate(0.38);

    // tank bottom
    fill(52, 122, 140);
    rect(-20, 18, 40, 12, 4);

    // tank body
    fill(158, 224, 52);
    rect(-20, -16, 40, 17);
    fill(112, 185, 35);
    rect(-20, 1, 40, 17);
    noFill();
    rect(-20, -16, 40, 34, 4);

    // tank top
    fill(118, 192, 204);
    rect(-20, -24, 40, 8, 3);
    popMatrix();

    // barrel
    fill(118, 192, 204);
    rect(40, -32, 60, 16);
    fill(52, 122, 140);
    rect(40, -16, 60, 16);
    noFill();
    rect(40, -32, 60, 32, 3);

    // nozzle
    fill(118, 192, 204);
    rect(100, -30, 16, 10, 2);
    fill(52, 122, 140);
    rect(100, -12, 12, 6, 2);

    // handle
    fill(242, 115, 54);
    quad(-55, -5, -25, -5, -28, 30, -60, 30);
    fill(224, 72, 46);
    quad(-60, 30, -28, 30, -32, 65, -65, 65);

    // grip outline
    noFill();
    beginShape();
    vertex(-55, -5);
    vertex(-25, -5);
    vertex(-32, 65);
    vertex(-65, 65);
    endShape(CLOSE);

    // grip pad
    fill(50, 62, 74);
    quad(-38, 2, -25, 2, -29, 42, -40, 42);

    // base cap
    fill(50, 62, 74);
    rect(-68, 65, 38, 8, 3);

    // guard
    fill(224, 72, 46);
    rect(-25, 0, 30, 22, 4);
    fill(35, 44, 53);
    rect(-20, 5, 20, 12, 2);

    // trigger
    fill(50, 62, 74);
    triangle(-14, 5, -8, 5, -14, 14);

    // body top
    fill(242, 115, 54);
    beginShape();
    vertex(-92, -36);
    vertex(45, -40);
    vertex(45, -20);
    vertex(-95, -20);
    endShape(CLOSE);

    // body bottom
    fill(224, 72, 46);
    beginShape();
    vertex(-95, -20);
    vertex(45, -20);
    vertex(42, 0);
    vertex(-90, 0);
    endShape(CLOSE);

    // body outline
    noFill();
    beginShape();
    vertex(-92, -36);
    vertex(45, -40);
    vertex(42, 0);
    vertex(-90, 0);
    endShape(CLOSE);

    // back cap
    fill(118, 192, 204);
    rect(-100, -36, 10, 32, 4);

    // highlight
    fill(250, 160, 90);
    noStroke();
    rect(-85, -37, 125, 3, 1);

    // capsule
    stroke(42, 48, 55);
    fill(50, 62, 74);
    rect(-65, -27, 75, 14, 7);

    // core
    fill(50, 62, 74);
    ellipse(0, -20, 32, 32);
    fill(118, 192, 204);
    ellipse(0, -20, 24, 24);
    fill(35, 44, 53);
    ellipse(0, -20, 17, 17);
    fill(158, 224, 52);
    ellipse(0, -20, 12, 12);

    // strap
    fill(242, 115, 54);
    rect(28, -44, 10, 58, 5);

    popMatrix();
};

// render
draw = function() {
    background(240, 243, 246);
    
    // aim
    var angle = atan2(mouseY - gunY, mouseX - gunX) * 0.1;
    drawWeapon(gunX, gunY, gunScale, angle);
};