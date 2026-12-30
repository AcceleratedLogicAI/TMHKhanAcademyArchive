// my reaction after recieving a failing grade

// Shoutout to RTJ_RogueTheJester for suggesting the table falling :-)
/** Log: 
Made 2.2.2026
Added table falling 2.3.2026
2.3.2026: 20 votes, 12th on hotlist (its hard getting high up when Gray Wolf's active :D)
2.6.2026: 49 votes, 22nd on the hotlist lol

**/
noStroke();
smooth();
var go = 0;


var scene1 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    vertex(75,193);
    vertex(78,225);
    vertex(154,224);
    vertex(158,198);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(86, 225, 80, 309);
    line(150, 225, 159, 309);
    line(86, 250, 153, 253);
    strokeWeight(5);
    
    // -- Chair --  //
    fill(0);
    rect(176, 241, 54, 11);
    rect(225, 193, 5, 56);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(182, 247, 182, 309);
    line(225, 247, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(107, 156, 138, 199);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    line(200, 234, 165, 239);
    line(165, 239, 200, 297);
    line(200, 234, 200, 173);
    line(200, 200, 135, 199);
    fill(255);
    ellipse(200, 153, 40, 40);
    
};
var scene2 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    vertex(75,193);
    vertex(78,225);
    vertex(154,224);
    vertex(158,198);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(86, 225, 80, 309);
    line(150, 225, 159, 309);
    line(86, 250, 153, 253);
    strokeWeight(5);
    
    // -- Chair --  //
    fill(0);
    rect(176, 241, 54, 11);
    rect(225, 193, 5, 56);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(182, 247, 182, 309);
    line(225, 247, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(96, 156, 130, 186);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    line(200, 234, 165, 239);
    line(165, 239, 200, 297);
    line(200, 234, 216, 173);
    line(204, 200, 135, 199);
    line(204, 200, 135, 172);
    fill(255);
    ellipse(216, 153, 40, 40);
    
    // -- My Reaction -- //
    noStroke();
    fill(0);
    pushMatrix();
    translate(235, 114);
    rotate(20);
    textSize(24);
    textFont(createFont("Comic Sans MS"));
    text("!", 0, 0);
    popMatrix();
    pushMatrix();
    translate(217, 114);
    rotate(-11);
    textSize(24);
    textFont(createFont("Comic Sans MS"));
    text("?", 0, 0);
    popMatrix();
};
var scene3 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    vertex(75,193);
    vertex(78,225);
    vertex(154,224);
    vertex(158,198);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(86, 225, 80, 309);
    line(150, 225, 159, 309);
    line(86, 250, 153, 253);
    strokeWeight(5);
    
    // -- Chair --  //
    fill(0);
    rect(187, 241, 54, 11);
    rect(236, 193, 5, 56);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(195, 247, 182, 309);
    line(238, 247, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(96, 172, 130, 157);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    line(200, 234, 165, 239);
    line(165, 239, 142, 297);
    line(200, 234, 242, 173);
    line(218, 200, 155, 199);
    line(218, 200, 167, 162);
    fill(255);
    ellipse(242, 173, 40, 40);
    
};
var scene4 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    vertex(75,193);
    vertex(78,225);
    vertex(154,224);
    vertex(158,198);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(86, 225, 80, 309);
    line(150, 225, 159, 309);
    line(86, 250, 153, 253);
    strokeWeight(5);
    
    // -- Chair --  //
    pushMatrix();
    translate(222, 259);
    rotate(20);
    fill(0);
    rect(0, 0, 54, 11);
    popMatrix();
    pushMatrix();
    rotate(-1);
    translate(271, 201);
    rect(0, 0, 5, 56);
    popMatrix();
    strokeWeight(10);
    strokeCap(SQUARE);
    line(229, 266, 182, 309);
    line(274, 266, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(96, 187, 130, 166);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    line(200, 253, 165, 239);
    line(165, 239, 125, 243);
    line(200, 252, 242, 204);
    line(234, 211, 174, 199);
    line(239, 207, 174, 162);
    fill(255);
    ellipse(242, 180, 40, 40);
    
};
var scene5 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    vertex(75,193);
    vertex(78,225);
    vertex(154,224);
    vertex(158,198);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(86, 225, 80, 309);
    line(150, 225, 159, 309);
    line(86, 250, 153, 253);
    strokeWeight(5);
    
    // -- Chair --  //
    pushMatrix();
    translate(222, 278);
    rotate(28);
    fill(0);
    rect(0, 0, 54, 11);
    popMatrix();
    pushMatrix();
    rotate(12);
    translate(271, 201);
    rect(0, 0, 5, 56);
    popMatrix();
    strokeWeight(10);
    strokeCap(SQUARE);
    line(248, 291, 182, 309);
    line(294, 291, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(96, 191, 141, 192);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    line(200, 266, 165, 239);
    line(165, 239, 125, 243);
    line(200, 267, 264, 223);
    line(238, 228, 174, 199);
    line(239, 228, 189, 172);
    fill(255);
    ellipse(264, 223, 40, 40);
    
};
var scene6 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    // Top left
    vertex(49,193);
    // Bottom left
    vertex(59,225);
    // Bottom right
    vertex(140,224);
    // Top right
    vertex(149,198);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(67, 225, 80, 309);
    line(135, 225, 159, 309);
    /////
    line(68, 250, 143, 253);
    strokeWeight(5);
    
    // -- Chair --  //
    pushMatrix();
    translate(222, 278);
    rotate(28);
    fill(0);
    rect(0, 0, 54, 11);
    popMatrix();
    pushMatrix();
    rotate(12);
    translate(271, 201);
    rect(0, 0, 5, 56);
    popMatrix();
    strokeWeight(10);
    strokeCap(SQUARE);
    line(248, 291, 182, 309);
    line(294, 291, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(73, 191, 111, 192);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    // Legs
    line(200, 285, 165, 257);
    line(165, 257, 125, 272);
    // Body
    line(200, 285, 264, 253);
    // Arms
    line(234, 265, 174, 230);
    line(234, 265, 189, 206);
    fill(255);
    ellipse(264, 253, 40, 40);
    
};
var scene7 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    // Top left
    vertex(27,210);
    // Bottom left
    vertex(39, 237);
    // Bottom right
    vertex(120,241);
    // Top right
    vertex(129,215);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(42, 237, 80, 309);
    line(113, 237, 159, 309);
    /////
    line(60, 266, 131, 266);
    strokeWeight(5);
    
    // -- Chair --  //
    pushMatrix();
    translate(222, 278);
    rotate(28);
    fill(0);
    rect(0, 0, 54, 11);
    popMatrix();
    pushMatrix();
    rotate(12);
    translate(271, 201);
    rect(0, 0, 5, 56);
    popMatrix();
    strokeWeight(10);
    strokeCap(SQUARE);
    line(248, 291, 182, 309);
    line(294, 291, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(54, 200, 88, 192);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    // Legs
    line(200, 298, 165, 277);
    line(165, 277, 125, 273);
    // Body
    line(200, 300, 264, 278);
    // Arms
    line(234, 285, 174, 261);
    line(234, 283, 189, 252);
    fill(255);
    ellipse(264, 278, 40, 40);
    
};
var scene8 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    // Top left
    vertex(27,230);
    // Bottom left
    vertex(39, 257);
    // Bottom right
    vertex(120,261);
    // Top right
    vertex(129,235);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(17, 265, 80, 309);
    line(77, 277, 159, 309);
    /////
    line(69, 279, 131, 252);
    strokeWeight(5);
    
    // -- Chair --  //
    pushMatrix();
    translate(222, 278);
    rotate(28);
    fill(0);
    rect(0, 0, 54, 11);
    popMatrix();
    pushMatrix();
    rotate(12);
    translate(271, 201);
    rect(0, 0, 5, 56);
    popMatrix();
    strokeWeight(10);
    strokeCap(SQUARE);
    line(248, 291, 182, 309);
    line(294, 291, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(54, 211, 81, 192);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    // Legs
    line(200, 298, 165, 277);
    line(165, 277, 125, 296);
    // Body
    line(200, 300, 264, 278);
    // Arms
    line(234, 285, 174, 272);
    line(234, 283, 189, 266);
    fill(255);
    ellipse(264, 278, 40, 40);
    
};
var scene9 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    // Top left
    vertex(27,260);
    // Bottom left
    vertex(39, 287);
    // Bottom right
    vertex(120,291);
    // Top right
    vertex(129,265);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(9, 299, 80, 309);
    line(78, 301, 159, 309);
    /////
    line(69, 300, 131, 288);
    strokeWeight(5);
    
    // -- Chair --  //
    pushMatrix();
    translate(222, 278);
    rotate(28);
    fill(0);
    rect(0, 0, 54, 11);
    popMatrix();
    pushMatrix();
    rotate(12);
    translate(271, 201);
    rect(0, 0, 5, 56);
    popMatrix();
    strokeWeight(10);
    strokeCap(SQUARE);
    line(248, 291, 182, 309);
    line(294, 291, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(54, 233, 66, 204);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    // Legs
    line(200, 298, 165, 277);
    line(165, 277, 125, 296);
    // Body
    line(200, 300, 264, 278);
    // Arms
    line(234, 285, 174, 272);
    line(234, 283, 189, 266);
    fill(255);
    ellipse(264, 278, 40, 40);
    
};
var scene10 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    // Top left
    vertex(27,260);
    // Bottom left
    vertex(39, 287);
    // Bottom right
    vertex(120,291);
    // Top right
    vertex(129,265);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(9, 299, 80, 309);
    line(78, 301, 159, 309);
    /////
    line(69, 300, 131, 288);
    strokeWeight(5);
    
    // -- Chair --  //
    pushMatrix();
    translate(222, 278);
    rotate(28);
    fill(0);
    rect(0, 0, 54, 11);
    popMatrix();
    pushMatrix();
    rotate(12);
    translate(271, 201);
    rect(0, 0, 5, 56);
    popMatrix();
    strokeWeight(10);
    strokeCap(SQUARE);
    line(248, 291, 182, 309);
    line(294, 291, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(77, 249, 57, 219);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    // Legs
    line(200, 298, 165, 277);
    line(165, 277, 125, 296);
    // Body
    line(200, 300, 264, 278);
    // Arms
    line(234, 285, 174, 272);
    line(234, 283, 189, 266);
    fill(255);
    ellipse(264, 278, 40, 40);
    
};
var scene11 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    // Top left
    vertex(27,260);
    // Bottom left
    vertex(39, 287);
    // Bottom right
    vertex(120,291);
    // Top right
    vertex(129,265);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(9, 299, 80, 309);
    line(78, 301, 159, 309);
    /////
    line(69, 300, 131, 288);
    strokeWeight(5);
    
    // -- Chair --  //
    pushMatrix();
    translate(222, 278);
    rotate(28);
    fill(0);
    rect(0, 0, 54, 11);
    popMatrix();
    pushMatrix();
    rotate(12);
    translate(271, 201);
    rect(0, 0, 5, 56);
    popMatrix();
    strokeWeight(10);
    strokeCap(SQUARE);
    line(248, 291, 182, 309);
    line(294, 291, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(77, 260, 49, 241);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    // Legs
    line(200, 298, 165, 277);
    line(165, 277, 125, 296);
    // Body
    line(200, 300, 264, 278);
    // Arms
    line(234, 285, 174, 272);
    line(234, 283, 189, 266);
    fill(255);
    ellipse(264, 278, 40, 40);
    
};
var scene12 = function() {
    // -- Sun and walls -- //
    noStroke();
    background(0, 221, 255);
    fill(255, 255, 0);
    ellipse(338, 266, 400, 398);
    stroke(255, 255, 0);
    strokeWeight(20);
    line(338, 266, 370, 0);
    line(338, 266, 312, 0);
    line(338, 266, 428, 0);
    noStroke();
    fill(207, 199, 199);
    rect(-1, -1, 300, 401);
    rect(-1, 100, 401, 305);
    stroke(207, 199, 199);
    strokeWeight(20);
    line(300, 50, 400, 50);
    line(350, -1, 350, 100);
    stroke(143, 137, 143);
    strokeWeight(7);
    line(-1, 300, 400, 300);
    
    // -- Clock -- //
    strokeWeight(5);
    fill(255);
    ellipse(100, 100, 50, 50);
    strokeWeight(2);
    stroke(0);
    line(100, 101, 110, 90);
    line(100, 100, 100, 83);
    
    // -- Desk -- //
    fill(224, 176, 255);
    beginShape();
    // Top left
    vertex(27,260);
    // Bottom left
    vertex(39, 287);
    // Bottom right
    vertex(120,291);
    // Top right
    vertex(129,265);
    endShape(CLOSE);
    strokeWeight(10);
    strokeCap(SQUARE);
    line(9, 299, 80, 309);
    line(78, 301, 159, 309);
    /////
    line(69, 300, 131, 288);
    strokeWeight(5);
    
    // -- Chair --  //
    pushMatrix();
    translate(222, 278);
    rotate(28);
    fill(0);
    rect(0, 0, 54, 11);
    popMatrix();
    pushMatrix();
    rotate(12);
    translate(271, 201);
    rect(0, 0, 5, 56);
    popMatrix();
    strokeWeight(10);
    strokeCap(SQUARE);
    line(248, 291, 182, 309);
    line(294, 291, 225, 309);
    
    // -- Test -- //
    strokeCap(SQUARE);
    stroke(255);
    strokeWeight(6);
    line(77, 258, 43, 256);
    
    // -- MEEEEEEEEEEEEE -- //
    strokeCap(ROUND);
    stroke(105, 103, 105);
    strokeWeight(10);
    // Legs
    line(200, 298, 165, 277);
    line(165, 277, 125, 296);
    // Body
    line(200, 300, 264, 278);
    // Arms
    line(234, 285, 174, 272);
    line(234, 283, 189, 266);
    fill(255);
    ellipse(264, 278, 40, 40);
    
};
draw = function() {
    go+=0.5;
    if(go === 0){
        scene1();
    }
    if(go === 5){
        scene2();
    }
    if(go === 10){
        scene2();
    }
    if(go === 15){
        scene3();
    }
    if(go === 20){
        scene4();
    }
    if(go === 25){
        scene5();
    }
    if(go === 30){
        scene6();
    }
    if(go === 35){
        scene7();
    }
    if(go === 40){
        scene8();
    }
    if(go === 45){
        scene9();
    }
    if(go === 50){
        scene10();
    }
    if(go === 55){
        scene11();
    }
    if(go === 60){
        scene12();
    }
    if(go > 65){
        go = 0;
    }
};