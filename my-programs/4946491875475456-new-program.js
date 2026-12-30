// The Scenes
var scene = 1;
// The Functions
var drawPlayer = function(x, y, s, r, whichFist, punchAnimate, holdingGun){
  pushMatrix();
    translate(x, y);
    rotate(r);
    scale(s);
    translate(-200, -220);
    
    noStroke();
    fill(248, 197, 116);
    ellipse(200, 220, 353, 353);
    
    punchAnimate = 15+sin((punchAnimate-1)*15)*15;
    
    strokeWeight(20);
    stroke(50, 39, 23);
    if(whichFist === "false"){
      ellipse(69, 68, 116, 116);
      ellipse(332, 68, 116, 116);
    }else if(whichFist === "left"){
      ellipse(69+punchAnimate*3, 68-punchAnimate*5, 116, 116);
      ellipse(332, 68, 116, 116);
    }else if(whichFist === "right"){
      ellipse(69, 68, 116, 116);
      ellipse(332-punchAnimate*3, 68-punchAnimate*5, 116, 116);
    }else if (holdingGun === true){
    ellipse(87, 20, 20, 20);
    ellipse(148, 24, 116, 116);
    }
  popMatrix();
};
var stonehammer = function(x, y, s, r) {
  pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    translate(-212, -304);
    
    stroke(0, 0, 0);
    strokeWeight(7);
    
    fill(87, 47, 11);
    rect(198, 34, 26, 303, 3);
    
    pushMatrix();
      translate(104, 4);
      
      fill(100, 100, 100);
      beginShape();
      curveVertex(75, 55);
      curveVertex(75, 55);
      curveVertex(158, 54);
      curveVertex(167, 70);
      curveVertex(167, 100);
      curveVertex(165, 107);
      curveVertex(137, 107);
      curveVertex(78, 107);
      curveVertex(71, 105);
      curveVertex(57, 84);
      curveVertex(59, 75);
      curveVertex(72, 55);
      curveVertex(75, 58);
      endShape();
    popMatrix();
  popMatrix();
};
var saiga12 = function(x, y, s, r){
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    stroke(0, 0, 0);
    strokeWeight(5);
    rotate(45);
    fill(0, 0, 0);
    
    beginShape();
    vertex(-10, -60);
    vertex(10, -60);
    vertex(10, 20);
    vertex(-3, 20);
    vertex(-10, 12);
    vertex(-10, -60);
    endShape();
    strokeWeight(6);
    line(-8, 11, -8, -59);
    
    strokeWeight(5);
    beginShape();
    vertex(-10, -70);
    vertex(10, -70);
    vertex(10, -130);
    vertex(-10, -125);
    vertex(-10, -70);
    endShape();
    strokeWeight(6);
    line(-8, -74, -8, -123);
    
    fill(0, 0, 0);
    rectMode(CENTER);
    strokeWeight(1);
    rect(1, -151, 9, 30);
    rect(1, -167, 11, 36);
    rect(1, -169, 15, 13);
    
    fill(0, 0, 0);
    strokeWeight(5);
    beginShape();
    vertex(0, 27);
    vertex(11, 27);
    vertex(11, 68);
    vertex(34, 98);
    vertex(34, 94);
    vertex(34, 116);
    vertex(9, 113);
    vertex(-4, 116);
    vertex(-4, 99);
    vertex(0, 95);
    vertex(0, 27);
    endShape();
    strokeWeight(5);
    triangle(26, 103, 6, 103, 7, 74);
    strokeWeight(10);
    noFill();
    arc(14, 122, 42, 18, -136, -30);
    strokeWeight(1);
    fill(0, 0, 0);
    rect(5, 34, 10, 12);
    
    strokeWeight(5);
    fill(0, 0, 0);
    beginShape();
    vertex(17, -52);
    vertex(54, -71);
    vertex(68, -49);
    vertex(17, -26);
    vertex(17, -52);
    endShape();
    line(19, -40, 59, -61);
    
    beginShape();
    vertex(17, -15);
    vertex(17, 18);
    vertex(20, 18);
    vertex(23, 16);
    vertex(45, 29);
    vertex(49, 22);
    vertex(26, 10);
    vertex(20, -15);
    vertex(17, -15);
    endShape();
    line(45, 31, 51, 20);
    strokeWeight(3);
    fill(0, 0, 0);
    rect(21.5, -3, 13, 19, 3);
    noFill();
    arc(17, -14, 14, 32, 47, 97);
    
    strokeWeight(3);
    line(-17, -122, -17, -54);
    fill(0, 0, 0);
    ellipse(-16, -64, 2, 2);
    ellipse(-16, -82, 2, 2);
    ellipse(-16, -100, 2, 2);
    quad(-10, -114, -9, -125, -17, -124, -17, -111);
    line(-17, -34, -17, 4);
    strokeWeight(2);
    line(-17, -32, -10, -32);
    line(-17, -29, -10, -29);
    line(-17, -2, -10, -2);
    line(-17, 1, -10, 1);
    strokeWeight(5);
    line(-17, -55, -9, -55);
    
    
    popMatrix();
};
var drawCrate = function(x, y, s, type){
  pushMatrix();
    translate(x, y);
    scale(s*0.3);
    
    if(type === 1){
      //standard
      strokeWeight(20);
      stroke(25, 25, 25);
      fill(102, 51, 0);
      rect(10, 10, 380, 380);
      
      fill(77, 38, 0);
      rect(73, 73, 255, 254);
      
      fill(102, 51, 0);
      beginShape();
      vertex(74, 127);
      vertex(74, 74);
      vertex(125, 74);
      vertex(328, 275);
      vertex(327, 326);
      vertex(272, 326);
      vertex(74, 127);
      endShape();
      
      beginShape();
      vertex(274, 73);
      vertex(327, 74);
      vertex(327, 127);
      vertex(126, 325);
      vertex(74, 326);
      vertex(74, 274);
      vertex(275, 73);
      endShape();
    }else if(type === 2){
      //soviet
      strokeWeight(20);
      stroke(25, 25, 25);
      fill(102, 51, 0);
      rect(10, 10, 380, 380);
      
      fill(156, 0, 0);
      rect(73, 73, 255, 254);
      
      strokeWeight(19);
      fill(77, 38, 0);
      quad(233, 11, 289, 12, 390, 113, 390, 168);
      
      noStroke();
      fill(195, 164, 0);
      beginShape();
      curveVertex(153, 170);
      curveVertex(153, 170);
      curveVertex(170, 153);
      curveVertex(182, 166);
      curveVertex(290, 274);
      curveVertex(290, 274);
      curveVertex(290, 280);
      curveVertex(285, 287);
      curveVertex(279, 290);
      curveVertex(273, 291);
      curveVertex(273, 291);
      curveVertex(153, 171);
      endShape();
      beginShape();
      curveVertex(130, 182);
      curveVertex(130, 182);
      curveVertex(191, 123);
      curveVertex(191, 122);
      curveVertex(186, 117);
      curveVertex(186, 117);
      curveVertex(177, 120);
      curveVertex(162, 121);
      curveVertex(152, 118);
      curveVertex(151, 118);
      curveVertex(111, 157);
      curveVertex(109, 161);
      curveVertex(131, 182);
      endShape();
      
      beginShape();
      curveVertex(151, 270);
      curveVertex(151, 270);
      curveVertex(132, 290);
      curveVertex(119, 291);
      curveVertex(111, 284);
      curveVertex(111, 276);
      curveVertex(118, 268);
      curveVertex(133, 254);
      curveVertex(136, 255);
      curveVertex(151, 269);
      endShape();
      beginShape();
      curveVertex(159, 266);
      curveVertex(159, 266);
      curveVertex(138, 246);
      curveVertex(144, 241);
      curveVertex(162, 258);
      curveVertex(165, 263);
      curveVertex(162, 266);
      curveVertex(159, 266);
      endShape();
      beginShape();
      curveVertex(151, 237);
      curveVertex(151, 237);
      curveVertex(166, 224);
      curveVertex(166, 225);
      curveVertex(175, 231);
      curveVertex(191, 238);
      curveVertex(212, 240);
      curveVertex(214, 240);
      curveVertex(241, 269);
      curveVertex(241, 270);
      curveVertex(228, 273);
      curveVertex(208, 274);
      curveVertex(187, 268);
      curveVertex(170, 256);
      curveVertex(151, 238);
      endShape();
      beginShape();
      curveVertex(251, 224);
      curveVertex(251, 224);
      curveVertex(273, 245);
      curveVertex(274, 244);
      curveVertex(283, 228);
      curveVertex(290, 204);
      curveVertex(288, 177);
      curveVertex(275, 151);
      curveVertex(250, 130);
      curveVertex(222, 116);
      curveVertex(202, 109);
      curveVertex(202, 110);
      curveVertex(224, 128);
      curveVertex(246, 152);
      curveVertex(259, 177);
      curveVertex(262, 201);
      curveVertex(257, 217);
      curveVertex(252, 224);
      endShape();
    }else if(type === 3){
      //grenade
      strokeWeight(20);
      stroke(25, 25, 25);
      fill(102, 51, 0);
      rect(10, 10, 380, 380);
      
      fill(77, 77, 30);
      rect(10, 90, 380, 220);
      
      fill(77, 38, 0);
      rect(55, 10, 46, 380);
      rect(298, 10, 46, 380);
      
      strokeWeight(15);
      fill(136, 136, 136);
      rect(177, 15, 44, 40);
      rect(177, 345, 44, 40);
      
      fill(255, 214, 0);
      noStroke();
      beginShape();
      curveVertex(170, 254);
      curveVertex(170, 254);
      curveVertex(243, 212);
      curveVertex(251, 208);
      curveVertex(255, 218);
      curveVertex(257, 229);
      curveVertex(254, 245);
      curveVertex(247, 258);
      curveVertex(234, 269);
      curveVertex(218, 274);
      curveVertex(200, 274);
      curveVertex(185, 268);
      curveVertex(175, 260);
      curveVertex(170, 254);
      endShape();
      beginShape();
      curveVertex(167, 248);
      curveVertex(167, 248);
      curveVertex(241, 206);
      curveVertex(248, 201);
      curveVertex(235, 188);
      curveVertex(219, 182);
      curveVertex(202, 182);
      curveVertex(184, 188);
      curveVertex(171, 200);
      curveVertex(163, 216);
      curveVertex(162, 233);
      curveVertex(167, 248);
      endShape();
      
      beginShape();
      curveVertex(162, 182);
      curveVertex(162, 182);
      curveVertex(189, 166);
      curveVertex(194, 166);
      curveVertex(200, 176);
      curveVertex(200, 177);
      curveVertex(193, 178);
      curveVertex(180, 184);
      curveVertex(172, 191);
      curveVertex(169, 194);
      curveVertex(169, 194);
      curveVertex(163, 182);
      endShape();
      
      beginShape();
      vertex(159, 177);
      vertex(145, 155);
      vertex(129, 150);
      vertex(171, 125);
      vertex(210, 147);
      vertex(159, 176);
      endShape();
      
      noFill();
      strokeWeight(8);
      stroke(255, 214, 0);
      ellipse(219, 155, 33, 33);
      
      noStroke();
      fill(255, 214, 0);
      beginShape();
      vertex(217, 152);
      vertex(245, 172);
      vertex(272, 206);
      vertex(266, 206);
      vertex(241, 174);
      vertex(212, 154);
      vertex(218, 151);
      endShape();
    }else if(type === 4){
      // bunker
      translate(198, 198);
      scale(1.3);
      
      fill(118, 56, 0);
      strokeWeight(15);
      stroke(40, 20, 0);
      rectMode(CENTER);
      rect(0, 0, 290, 290);
      
      fill(111, 111, 111);
      rect(-27, -103, 172, 85);
      
      fill(77, 38, 0);
      rect(-27, 25, 172, 171);
      
      fill(118, 56, 0, 0);
      rect(-27, 126, 172, 37);
      
      fill(78, 33, 0);
      quad(69, -144, 24, -144, 145, -22, 145, -62);
      
      stroke(255, 255, 255);
      fill(40, 20, 0);
      strokeWeight(5);
      beginShape();
      vertex(-63, -29);
      vertex(4, -29);
      vertex(37, 27);
      vertex(4, 87);
      vertex(-63, 87);
      vertex(-97, 29);
      vertex(-63, -29);
      endShape();
      
      noStroke();
      fill(255, 255, 255);
      ellipse(-30.5, 30, 81, 81);
      fill(40, 20, 0);
      arc(-29, 29, 72, 76, 180, 235);
      pushMatrix();
      translate(-24, 70);
      rotate(125);
      arc(-29, 29, 72, 76, 180, 235);
      popMatrix();
      pushMatrix();
      translate(-69, 15);
      rotate(-117);
      arc(-29, 29, 72, 76, 180, 235);
      popMatrix();
      fill(255, 255, 255);
      ellipse(-30.5, 30, 20, 20);
      fill(40, 20, 0);
      ellipse(-30.5, 30, 13, 13);
      
      rectMode(CORNER);
    }
  popMatrix();
};
var bullet = function(x, y, r){
fill(255, 255, 255);
noStroke();
pushMatrix();
rotate(r);
rect(x, y, 30, 5);
popMatrix();
};
draw = function() {
  
// The Background
background(255, 240, 143);
// The Things
drawCrate(10, 308, 0.5, 1);
drawPlayer(105, 148, 0.2, 168, "false", false, true);
drawPlayer(294, 453, 0.2, 168, "false", false, true);
saiga12(160, 144, 0.5, 117);
// The Bullets
bullet(398, -97, 70);
// The Text
fill(0, 0, 0);
};