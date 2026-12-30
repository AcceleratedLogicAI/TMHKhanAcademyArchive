// I'm coding again! Missed this!

// This will be in a game, coming soon you guys :D

var speed = 10;




background(217, 217, 217);

var f1car = function(x, y, s, r){
    rectMode(LEFT);
    pushMatrix();
    translate(x, y);
    scale(s);
    
    noStroke();
    fill(51, 51, 51);
    ellipse(108, -45, 30, 30);
    fill(99, 99, 99);
    arc(108, -45, 32, 32, 315, 360);
    fill(255, 199, 110);
    arc(110, -42, 24, 28, 362, 409);
    
    noFill();
    stroke(168, 168, 168);
    strokeWeight(2);
    arc(108, -40, 23, 33, 221, 275);
    
    noStroke();
    fill(255, 89, 89);
    rect(44, -74, 55, 8, 10);
    quad(46, -74, -1, -38, 7, -29, 52, -66);
    fill(255, 0, 0);
    triangle(78, -63, 99, -63, 78, -47);
    quad(46, -69, 3, -34, 87, -27, 82, -64);
    rect(45, -69, 54, 6);
    fill(207, 0, 0);
    rect(173, -31, 20, 22, 6);
    quad(78, -47, 85, -45, 91, -34, 78, -37);
    triangle(78, -47, 99, -63, 85, -44);
    
    fill(255, 0, 0);
    noStroke();
    beginShape();
    vertex(0, -38);
    vertex(-3, -42);
    vertex(-4, -44);
    vertex(-4, -48);
    vertex(-3, -51);
    vertex(-1, -53);
    vertex(-3, -63);
    vertex(-13, -44);
    endShape();
    
    beginShape();
    vertex(-66, -24);
    vertex(-58, -22);
    vertex(-45, -18);
    vertex(-39, -16);
    vertex(-33, -13);
    vertex(-29, -10);
    vertex(-22, -3);
    vertex(-12, -26);
    endShape();
   
    
    rect(3, -35, 135, 25);
    rect(-24, -69, 27, 17, 10);
    rect(-66, -69, 58, 45);
    rect(-66, -44, 62, 14);
    rect(-50, -39, 62, 11);
    rect(-50, -40, 47, 11);
    
    
    fill(255, 89, 89);
    triangle(331, -11, 273, -26, 273, -8);
    triangle(138, -11, 138, -39, 172, -8);
    rect(232, -11, 100, 4, 10);
    rect(150, -26, 100, 19);
    rect(174, -26, 100, 19);
    quad(78, -37, 72, -32, 141, -32, 138, -39);
    
    
    fill(207, 0, 0);
    triangle(296, -8, 332, -8, 326, 4);
    triangle(326, 4, 300, 1, 316, 10);
    triangle(284, 4, 300, 1, 316, 10);
    
    
    // Front Fin thing
    fill(255, 0, 0);
    triangle(300, -7, 300, 1, 326, 4);
    triangle(281, 0, 280, 10, 330, 10);
    rect(280, 10, 50, 7);
    
    // Botton
    fill(0, 0, 0);
    rect(38, -16, 175, 20);
    triangle(209, 10, 233, -6, 210, -16);
    rect(27, 0, 185, 10, 23);
    triangle(30, 10, 16, 2, 34, -16);
    rect(265, -8, 37, 4);
    
    
    fill(207, 0, 0);
    // Red Bottom
    rect(19, -11, 167, 15, 25);
    rect(96, -16, 172, 9, 25);
    
    fill(255, 0, 0);
    triangle(182, 3, 206, -16, 62, -16);
    rect(129, -21, 145, 13);
    triangle(331, -8, 273, -21, 273, -8);
    triangle(138, -33, 138, -21, 165, -8);
    
    
    fill(207, 0, 0);
    triangle(298, -8, 302, -8, 302, -4);
    triangle(300, -8, 307, -8, 302, -4);
    
    fill(255, 221, 0);
    quad(301, -15, 283, -19, 290, -8, 316, -8);
    
    fill(255, 0, 0);
    rect(3, -35,  67, 25);
    
    fill(255, 89, 89);
    quad(44, -10, 59, -16, 194, -7, 182, 2);
    triangle(55, -35, 4, 3, 20, -2);
    
    strokeWeight(2);
    stroke(140, 0, 0);
    line(41, -19, 49, -14);
    line(46, -23, 54, -18);
    line(51, -27, 59, -22);
    
    strokeWeight(1);
    fill(255, 221, 0);
    stroke(255, 255, 255);
    ellipse(150, -15, 6, 6);
    noStroke();
    quad(103, -32, 89, -13, 95, -13, 110, -32);
    quad(125, -32, 111, -12, 106, -13, 118, -32);
    
    for(var i = 0; i < 6; i ++){
        fill(255, 221, 0);
        rect(-51 + i *10, -27, 5, 5);
        rect(-66 + i *10, -42, 5, 5);
        rect(-61 + i *10, -37, 5, 5);
        rect(-56 + i *10, -32, 5, 5);
    }
    fill(255, 221, 0);
    rect(-66, -64, 69, 2);
    rect(-66, -59, 69, 2);
    fill(255, 255, 255);
    rect(-66, -50, 62, 2);
    
    pushMatrix();
    fill(255, 221, 0);
    translate(27, -26);
    rotate(-41);
    textFont(createFont("impact"));
    textSize(15);
    text("Racer", -3, 0);
    popMatrix();
    textFont(createFont("impact"));
    textSize(20);
    fill(255, 255, 255);
    text("11", 56, -45);
    
   
    // Wheels
    {
        pushMatrix();
        translate(2, -5);
        rotate(r);
        scale(0.9);
        fill(51, 51, 51);
        ellipse(0, 0, 61, 61);
        fill(20, 20, 20);
        ellipse(0, 0, 52, 52);
        strokeWeight(2);
        stroke(255, 225, 0);
        ellipse(0, 0, 35, 35);
        noStroke();
        fill(120, 120, 120);
        ellipse(0, 0, 27, 27);
        fill(158, 156, 158);
        ellipse(0, 0, 22, 22);
        
        fill(0, 0, 0);
        triangle(3, 3, 4, 8, 8, 5);
        triangle(-3, 3, -4, 8, -8, 5);
        triangle(3, -3, 4, -8, 8, -5);
        triangle(-3, -3, -4, -8, -8, -5);
        triangle(3, 0, 9, -2, 9, 2);
        triangle(-3, 0, -9, -2, -9, 2);
        triangle(0, -3, 2, -9, -2, -9);
        triangle(0, 3, 2, 9, -2, 9);
        
        popMatrix();
        
        pushMatrix();
        translate(246, -5);
        rotate(r);
        scale(0.9);
        fill(51, 51, 51);
        ellipse(0, 0, 61, 61);
        fill(20, 20, 20);
        ellipse(0, 0, 52, 52);
        strokeWeight(2);
        stroke(255, 225, 0);
        ellipse(0, 0, 35, 35);
        noStroke();
        fill(120, 120, 120);
        ellipse(0, 0, 27, 27);
        fill(158, 156, 158);
        ellipse(0, 0, 22, 22);
        
        fill(0, 0, 0);
        triangle(3, 3, 4, 8, 8, 5);
        triangle(-3, 3, -4, 8, -8, 5);
        triangle(3, -3, 4, -8, 8, -5);
        triangle(-3, -3, -4, -8, -8, -5);
        triangle(3, 0, 9, -2, 9, 2);
        triangle(-3, 0, -9, -2, -9, 2);
        triangle(0, -3, 2, -9, -2, -9);
        triangle(0, 3, 2, 9, -2, 9);
        
        popMatrix();
    
    }

    popMatrix();
    
    popMatrix();
};
var wheelSpin = 0;


draw = function() {
    f1car(108, 273, 1, wheelSpin); 
    
    wheelSpin += speed;
};

