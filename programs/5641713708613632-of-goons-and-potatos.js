/**
 'Of Goons and Potatos'
 
 By AquA217, Wyatt-Matthews, Ctmgamer, Rake Nightfur, and Steffan

    NOTE: PRESS SPACEBAR TO DESELECT AN ITEM.

---------------------        THE LORE        --------------------
    A family trip that goes wrong as the potato companie's enemy Mr B kidnappes the family.
    How will Miz escape the factory and save her family.
    
    Cast: (by wyatt)
    1. The Family:
      - Miz(you) <== Short for mizuchi
      - Jim(Father) <== I'm good at picking original names
      - Kate(Mother) <== Eh. The shorter the name, the better
    
    2. The Goons:
      * Mr. B(hotel owner. Not a bean, and does not speak pig latin)
      * Goon(lots of goons, each labeled with a random number. Try and stop you from escaping)
      * Roofles(dog. very creepy, since he is a small pug with mange)
---------------------      THE LORE END       --------------------

  __Helpful individuals__: (by aquA271)
    o Bransford
    o Chester
    o Isaac
    o Green Ghost
    o Gray Wolf
    o Tahla
    
    And thanks to Wingfeather for reporting bugs
    
    
    It is very old project for primavera 2022, that was completed june 2024.

**/
var whatever;

// Default {
frameRate(0);
var setKALoopTimeout = function(ms) {
  var method_name = "KAInfiniteLoopSetTimeout";
  if (method_name in this) {
    this[method_name](ms >>> 0);
  }
}; //Set KA Loop Timout function (credit to KWC for making this)
smooth(); //Makes the graphics more detailed
textAlign(CENTER, CENTER); //Align text to center
// }
// Start game variables {
var scene = "load"; 
var firstScene = 'menu'; //Where we're taken after the loading scene (for bug testing purposes)
var end = "Win", isEnd = false;
var curPage = 'load'; //Current page/scene
var trans = 0; //for transition 
//}


/**CLICK CONTROL**/
var clicked = false;
mouseClicked = function() {
  clicked = true;
};

/**KEYS CONTROL**/
var CoordsForPrintln = {
  x: 0,
  y: 0,
  w: 0,
  h: 0,
  setFirst: true
};
var keys = [];
var keyPressed = function() {
  // println(keyCode);
  keys[keyCode] = true;
};
var keyReleased = function() {
  keys[keyCode] = false;
  if (keyCode === 71) {
    var message = "newInter("; // opening
    message += CoordsForPrintln.x + ", " + CoordsForPrintln.y + ", "; // add x and y
    message += CoordsForPrintln.w + ", " + CoordsForPrintln.h; // add width and height
    message += ", function(){/* insert output code */});"; // close with empty function
    
    println(message); // print the message

    CoordsForPrintln.setFirst = true;
  }
};

/**MIZUCHI DOLL**/
function mizuchi(x, y, s) {
  pushMatrix();
  translate(x, y);
  translate(-135, -150);
  scale(s || 1);
pushStyle();
  fill(24, 64, 120);
  beginShape();
  vertex(188, 218);
  vertex(192, 213);
  vertex(198, 211);
  vertex(207, 212);
  vertex(219, 217);
  vertex(230, 219);
  vertex(247, 216);
  vertex(251, 200);
  vertex(239, 187);
  vertex(220, 184);
  vertex(197, 185);
  vertex(182, 187);
  vertex(173, 191);
  vertex(172, 207);
  endShape(CLOSE);

  fill(45, 82, 156);
  beginShape();
  vertex(234, 220);
  vertex(219, 224);
  vertex(207, 218);
  vertex(213, 233);
  vertex(229, 239);
  vertex(243, 238);
  vertex(256, 233);
  vertex(265, 220);
  vertex(269, 206);
  vertex(268, 191);
  vertex(262, 180);
  vertex(249, 170);
  vertex(244, 161);
  vertex(229, 170);
  vertex(224, 160);
  vertex(216, 168);
  vertex(205, 160);
  vertex(205, 169);
  vertex(171, 159);
  vertex(178, 170);
  vertex(163, 169);
  vertex(162, 178);
  vertex(155, 185);
  vertex(149, 190);
  vertex(160, 196);
  vertex(175, 191);
  vertex(195, 190);
  vertex(209, 185);
  vertex(221, 189);
  vertex(235, 194);
  vertex(242, 200);
  vertex(247, 207);
  vertex(245, 217);
  endShape(CLOSE);

  fill(9, 56, 105);
  beginShape();
  vertex(180, 226);
  vertex(200, 226);
  vertex(175, 223);
  vertex(175, 221);
  vertex(160, 222);
  vertex(165, 225);
  vertex(170, 230);
  vertex(175, 230);
  vertex(175, 231);
  vertex(180, 233);
  vertex(185, 230);
  endShape(CLOSE);

  fill(0, 100);
  beginShape();
  vertex(163, 188);
  vertex(188, 186);
  vertex(196, 183);
  vertex(202, 182);
  vertex(217, 183);
  vertex(233, 188);
  vertex(239, 198);
  vertex(245, 205);
  vertex(250, 204);
  vertex(250, 196);
  vertex(247, 197);
  vertex(242, 187);
  vertex(241, 188);
  vertex(232, 181);
  vertex(228, 183);
  vertex(221, 178);
  vertex(217, 180);
  vertex(210, 176);
  vertex(206, 181);
  vertex(199, 177);
  vertex(199, 179);
  vertex(192, 177);
  vertex(187, 181);
  endShape(CLOSE);

  beginShape();
  vertex(209, 219);
  vertex(208, 211);
  vertex(202, 217);
  vertex(210, 222);
  vertex(218, 230);
  vertex(221, 233);
  vertex(226, 235);
  vertex(232, 235);
  vertex(236, 236);
  vertex(243, 235);
  vertex(246, 234);
  vertex(253, 228);
  vertex(239, 232);
  vertex(230, 232);
  endShape(CLOSE);

  beginShape();
  vertex(188, 208);
  vertex(193, 202);
  vertex(201, 202);
  vertex(210, 204);
  vertex(218, 204);
  vertex(230, 210);
  vertex(235, 210);
  vertex(227, 212);
  vertex(235, 213);
  vertex(240, 202);
  vertex(238, 215);
  vertex(230, 217);
  vertex(218, 214);
  vertex(207, 207);
  vertex(192, 207);
  endShape(CLOSE);

  noStroke();
  pushMatrix();
  rotate(-15);
  translate(-170, 70);
  fill(0, 93, 199);
  scale(1.2);
  beginShape();
  vertex(218, 145);
  vertex(216, 149);
  vertex(214, 153);
  vertex(216, 152);
  vertex(223, 146);
  vertex(212, 147);
  vertex(223, 142);
  endShape(CLOSE);

  beginShape();
  vertex(245, 134);
  vertex(249, 131);
  vertex(250, 131);
  vertex(251, 135);
  vertex(254, 135);
  vertex(251, 140);
  vertex(246, 145);
  vertex(235, 168);
  vertex(237, 156);
  endShape(CLOSE);

  beginShape();
  vertex(219, 133);
  vertex(219, 127);
  vertex(214, 119);
  vertex(211, 117);
  vertex(216, 115);
  vertex(220, 122);
  vertex(227, 130);
  vertex(233, 131);
  vertex(236, 126);
  vertex(233, 120);
  vertex(231, 119);
  vertex(230, 112);
  vertex(232, 110);
  vertex(236, 119);
  vertex(238, 125);
  vertex(239, 128);
  endShape(CLOSE);

  fill(79, 148, 232);
  beginShape();
  vertex(238, 157);
  vertex(243, 168);
  vertex(251, 173);
  vertex(254, 173);
  vertex(259, 163);
  vertex(259, 154);
  vertex(257, 151);
  vertex(250, 144);
  vertex(244, 138);
  vertex(242, 128);
  vertex(241, 122);
  vertex(231, 128);
  vertex(217, 131);
  vertex(219, 146);
  vertex(225, 156);
  endShape(CLOSE);

  noFill();
  strokeWeight(2);
  stroke(13, 0, 255, 200);
  arc(252.5, 160, 10, -5, 50, 180);
  strokeWeight(1);
  arc(250, 155, 10, -5, 50, 180);

  noFill();
  strokeWeight(1);
  stroke(5, 0, 156);
  pushMatrix();
  rotate(-15);
  translate(185, 197.5);
  arc(0, 0, 5, -2.5, 1, 180);
  translate(10, 0);
  arc(0, 0, 5, -2.5, 1, 180);
  popMatrix();
  popStyle();

  popMatrix();
  popMatrix();
}

/**CHARACTER ART**/
function mizA(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
  noStroke();
  //hair
  fill(31, 23, 0);
  arc(200, 200, 65, -75, 0, 180);
  rect(167.5, 200, 65, 35);

  //bag
  fill(0);
  rect(170, 225, 60, 50, 5);

  //hood
  fill(48, 109, 173);
  ellipse(200, 230, 45, 10);

  fill(204, 176, 134);
  ellipse(200, 200, 50, 50); //head

  //shoes
  stroke(0);
  fill(200, 0, 0);
  rect(172.5, 340, 25, 15, 25, 25, 5, 5);
  rect(202, 340, 25, 15, 25, 25, 5, 5);

  noStroke();
  fill(150, 0, 0);
  rect(173.5, 347.5, 23, 7.5, 25, 25, 5, 5);
  rect(204, 347.5, 23, 7.5, 26, 25, 5, 5);

  //pants
  fill(0, 6, 71);
  rect(175, 295, 50, 25);
  rect(174, 295, 25, 50, 0, 0, 10, 10);
  rect(201, 295, 25, 50, 0, 0, 10, 10);

  fill(0, 3, 28);
  rect(174, 332, 25, 10, 105);
  rect(201, 333, 25, 10, 150);

  //jacket
  fill(48, 109, 173);
  stroke(0);
  strokeWeight(1);
  rect(175, 227.5, 50, 75, 15);
  ellipse(191.75, 241, 5, 5);
  ellipse(208.75, 241, 5, 5);
  rect(190, 240, 2.5, 20, 5);
  rect(207.5, 240, 2.5, 20, 5);

  rect(185, 270, 30, 20, 5, 5, 25, 25);

  fill(204, 176, 134);
  //neck
  triangle(192.5, 230, 207.5, 230, 200, 237.5);
  noStroke();
  rect(192.5, 220, 15, 11, 3);

  //eyes
  fill(0);
  rect(187.5, 190, 7.5, 15, 25);
  rect(205, 190, 7.5, 15, 25);

  fill(255);
  rect(192, 192.5, 2.5, 5, 25);
  rect(209, 192.5, 2.5, 5, 25);

  fill(204, 176, 134); //hands
  ellipse(172, 285, 10, 10);
  ellipse(229, 285, 10, 10);

  //sleeves
  fill(48, 109, 173);
  stroke(0);
  rect(167.5, 237.5, 7.5, 45, 30, 0, 0, 0);
  rect(225, 237.5, 7.5, 45, 0, 30, 0, 0);

  noStroke();
  fill(0, 100);
  rect(167.5, 277.5, 7.5, 5, 0, 0, 0, 0);
  rect(225, 277.5, 7.5, 5, 0, 0, 0, 0);
  popMatrix();
} // Miz (player/you)
function kateA(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
  //hair
  noStroke();
  fill(23, 4, 4);
  arc(200, 200, 65, -75, 0, 180);
  rect(167.5, 200, 65, 65);

  fill(204, 176, 134);
  ellipse(200, 200, 50, 50); //head

  //shoes
  stroke(0);
  fill(35);
  rect(172.5, 340, 25, 15, 25, 25, 5, 5);
  rect(201, 340, 25, 15, 25, 25, 5, 5);

  noStroke();
  fill(20);
  rect(173.5, 347.5, 23, 7.5, 25, 25, 5, 5);
  rect(203, 347.5, 23, 7.5, 26, 25, 5, 5);

  //pants
  fill(0);
  rect(175, 290, 50, 25);
  rect(174, 295, 25, 50);
  rect(201, 295, 25, 50);

  //jacket
  fill(40);
  stroke(0);
  strokeWeight(1);
  rect(175, 227.5, 50, 70, 15);

  fill(255);

  noStroke();
  rect(190, 230, 20, 67.5, 5);

  fill(204, 176, 134);
  //neck
  triangle(192.5, 230, 207.5, 230, 200, 237.5);
  noStroke();
  rect(192.5, 220, 15, 11, 3);

  //eyes
  fill(0);
  rect(187.5, 190, 7.5, 15, 25);
  rect(205, 190, 7.5, 15, 25);

  fill(255);
  rect(192, 192.5, 2.5, 5, 25);
  rect(209, 192.5, 2.5, 5, 25);

  fill(204, 176, 134); //hands
  ellipse(172, 285, 10, 10);
  ellipse(229, 285, 10, 10);

  //sleeves
  fill(40);
  stroke(0);
  rect(167.5, 237.5, 7.5, 45, 30, 0, 0, 0);
  rect(225, 237.5, 7.5, 45, 0, 30, 0, 0);

  noStroke();
  fill(0, 100);
  rect(167.5, 277.5, 7.5, 5, 0, 0, 0, 0);
  rect(225, 277.5, 7.5, 5, 0, 0, 0, 0);
  popMatrix();
} // Kate (mom)
function jimA(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
  noStroke();
  //hair
  fill(23, 4, 4);
  triangle(180, 200, 180, 175, 175, 200);
  triangle(200, 200, 185, 170, 175, 200);
  triangle(205, 200, 192.5, 165, 180, 200);
  triangle(220, 190, 195, 160, 195, 190);
  triangle(225, 200, 212.5, 165, 180, 200);
  triangle(225, 200, 222.5, 175, 210, 200);

  fill(219, 197, 164);
  ellipse(200, 200, 50, 50); //head

  fill(23, 4, 4);
  triangle(180, 190, 180, 185, 185, 180);
  triangle(190, 185, 180, 180, 195, 170);
  triangle(210, 185, 180, 180, 195, 170);
  triangle(215, 185, 210, 170, 195, 175);

  //shoes
  stroke(0);
  fill(35);
  rect(172.5, 340, 25, 15, 25, 25, 5, 5);
  rect(201, 340, 25, 15, 25, 25, 5, 5);

  noStroke();
  fill(20);
  rect(173.5, 347.5, 23, 7.5, 25, 25, 5, 5);
  rect(203, 347.5, 23, 7.5, 26, 25, 5, 5);

  //pants
  fill(0);
  rect(175, 290, 50, 25);
  rect(174, 295, 25, 50);
  rect(201, 295, 25, 50);

  //jacket
  fill(18, 29, 77);
  stroke(0);
  strokeWeight(1);
  rect(175, 225, 50, 70, 15);

  fill(255);

  noStroke();
  rect(190, 230, 20, 67.5, 5);

  fill(219, 197, 164);
  //neck
  noStroke();
  rect(192.5, 220, 15, 11, 3);

  //eyes
  fill(0);
  rect(187.5, 190, 7.5, 15, 25);
  rect(205, 190, 7.5, 15, 25);

  fill(255);
  rect(192, 192.5, 2.5, 5, 25);
  rect(209, 192.5, 2.5, 5, 25);

  fill(219, 197, 164); //hands
  ellipse(172, 285, 10, 10);
  ellipse(229, 285, 10, 10);

  //sleeves
  fill(18, 29, 77);
  stroke(0);
  rect(167.5, 237.5, 7.5, 45, 30, 0, 0, 0);
  rect(225, 237.5, 7.5, 45, 0, 30, 0, 0);

  noStroke();
  fill(0, 100);
  rect(167.5, 277.5, 7.5, 5, 0, 0, 0, 0);
  rect(225, 277.5, 7.5, 5, 0, 0, 0, 0);

  //bowtie
  fill(150, 0, 0);
  rect(195, 235, 10, 30);
  quad(195, 265, 205, 265, 202.5, 285, 197.5, 285);

  triangle(200, 235, 185, 230, 185, 240);
  triangle(200, 235, 215, 230, 215, 240);
  fill(200, 0, 0);
  ellipse(200, 235, 10, 10);
  popMatrix();
} // Jim (dad)
function mrbA(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
  noStroke();
  fill(219, 197, 164);
  ellipse(200, 200, 50, 50); //head

  //hair
  fill(23, 4, 4);
  ellipse(195, 182, 30, 10);
  ellipse(205, 180, 30, 10);
  ellipse(200, 175, 30, 20);

  //shoes
  stroke(0);
  fill(35);
  rect(172.5, 340, 25, 15, 25, 25, 5, 5);
  rect(201, 340, 25, 15, 25, 25, 5, 5);

  noStroke();
  fill(20);
  rect(173.5, 347.5, 23, 7.5, 25, 25, 5, 5);
  rect(203, 347.5, 23, 7.5, 26, 25, 5, 5);

  //pants
  fill(0);
  rect(175, 290, 50, 25);
  rect(174, 295, 25, 50);
  rect(201, 295, 25, 50);

  //jacket
  fill(77, 18, 28);
  stroke(0);
  strokeWeight(1);
  rect(175, 225, 50, 70, 15);

  fill(255);

  noStroke();
  rect(190, 230, 20, 67.5, 5);

  fill(219, 197, 164);
  //neck
  noStroke();
  rect(192.5, 220, 15, 11, 3);

  //eyes
  fill(0);
  rect(187.5, 190, 7.5, 15, 25);
  rect(205, 190, 7.5, 15, 25);

  fill(255);
  rect(192, 192.5, 2.5, 5, 25);
  rect(209, 192.5, 2.5, 5, 25);

  fill(219, 197, 164); //hands
  ellipse(172, 285, 10, 10);
  ellipse(229, 285, 10, 10);

  //sleeves
  fill(77, 18, 28);
  stroke(0);
  rect(167.5, 237.5, 7.5, 45, 30, 0, 0, 0);
  rect(225, 237.5, 7.5, 45, 0, 30, 0, 0);

  noStroke();
  fill(0, 100);
  rect(167.5, 277.5, 7.5, 5, 0, 0, 0, 0);
  rect(225, 277.5, 7.5, 5, 0, 0, 0, 0);

  //bowtie
  fill(0);
  rect(195, 235, 10, 30);
  quad(195, 265, 205, 265, 202.5, 285, 197.5, 285);

  triangle(200, 235, 185, 230, 185, 240);
  triangle(200, 235, 215, 230, 215, 240);
  fill(75);
  ellipse(200, 235, 10, 10);

  stroke(0);
  noFill();
  strokeWeight(2.5);
  arc(195, 212.5, 7.5, 5, 0, 140);
  arc(205, 212.5, 7.5, 5, 40, 180);
  popMatrix();
} // Mr B
function goonA(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
  noStroke();
  fill(219, 197, 164);
  ellipse(200, 200, 50, 50); //head

  //hair
  fill(44, 59, 49);
  pushMatrix();
  translate(165, 177.5);
  rotate(-25);
  rect(0, 0, 45, 20);
  fill(0);
  translate(-5, 15);
  rect(0, 0, 50, 5);
  translate(7.5, -10);
  rect(0, 0, 10, 10);
  popMatrix();

  //shoes
  stroke(0);
  fill(35);
  rect(172.5, 340, 25, 15, 25, 25, 5, 5);
  rect(201, 340, 25, 15, 25, 25, 5, 5);

  noStroke();
  fill(20);
  rect(173.5, 347.5, 23, 7.5, 25, 25, 5, 5);
  rect(203, 347.5, 23, 7.5, 26, 25, 5, 5);

  //pants
  fill(0);
  rect(175, 290, 50, 25);
  rect(174, 295, 25, 50);
  rect(201, 295, 25, 50);

  //jacket
  fill(44, 59, 49);
  stroke(0);
  strokeWeight(1);
  rect(175, 225, 50, 70, 15);

  fill(255);

  noStroke();
  rect(190, 230, 20, 67.5, 5);

  fill(219, 197, 164);
  //neck
  noStroke();
  rect(192.5, 220, 15, 11, 3);

  pushMatrix();
  fill(87, 13, 0);
  translate(202.5, 190);
  rotate(-35);
  rect(0, 0, 2, 20);
  popMatrix();

  //eyes
  fill(0);
  rect(187.5, 190, 7.5, 15, 25);
  rect(205, 190, 7.5, 15, 25);

  fill(255);
  rect(192, 192.5, 2.5, 5, 25);
  rect(209, 192.5, 2.5, 5, 25);

  fill(219, 197, 164); //hands
  ellipse(172, 285, 10, 10);
  ellipse(229, 285, 10, 10);

  //sleeves
  fill(44, 59, 49);
  stroke(0);
  rect(167.5, 237.5, 7.5, 45, 30, 0, 0, 0);
  rect(225, 237.5, 7.5, 45, 0, 30, 0, 0);

  noStroke();
  fill(0, 100);
  rect(167.5, 277.5, 7.5, 5, 0, 0, 0, 0);
  rect(225, 277.5, 7.5, 5, 0, 0, 0, 0);

  //bowtie
  fill(0);
  rect(195, 235, 10, 30);
  quad(195, 265, 205, 265, 202.5, 285, 197.5, 285);

  triangle(200, 235, 185, 230, 185, 240);
  triangle(200, 235, 215, 230, 215, 240);
  fill(75);
  ellipse(200, 235, 10, 10);

  fill(143, 137, 112);
  arc(217.5, 247.5, 7.5, 16, 0, 180);
  popMatrix();
} // Goon
function goonBackA(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
  noStroke();
  fill(219, 197, 164);
  //neck
  noStroke();
  rect(192.5, 220, 15, 6, 3);

  fill(219, 197, 164);
  ellipse(200, 200, 50, 50); //head

  fill(0, 0, 0);
  arc(200, 200, 50, -50, 0, 180);
  arc(200, 200, 50, 30, 0, 180); //hair

  //hat
  fill(44, 59, 49);
  pushMatrix();
  translate(165, 177.5);
  rotate(-25);
  rect(0, 0, 45, 20);
  fill(0);
  translate(-5, 15);
  rect(0, 0, 50, 5);
  popMatrix();

  //shoes
  stroke(0);
  fill(35);
  rect(172.5, 340, 25, 15, 25, 25, 5, 5);
  rect(201, 340, 25, 15, 25, 25, 5, 5);

  noStroke();
  fill(20);
  rect(173.5, 347.5, 23, 7.5, 25, 25, 5, 5);
  rect(203, 347.5, 23, 7.5, 26, 25, 5, 5);

  //pants
  fill(0);
  rect(175, 290, 50, 25);
  rect(174, 295, 25, 50);
  rect(201, 295, 25, 50);

  //jacket
  fill(44, 59, 49);
  stroke(0);
  strokeWeight(1);
  rect(175, 225, 50, 70, 15);
  noStroke();
  rect(190, 230, 20, 67.5, 5);

  fill(219, 197, 164); //hands
  ellipse(172, 285, 10, 10);
  ellipse(229, 285, 10, 10);

  //sleeves
  fill(44, 59, 49);
  stroke(0);
  rect(167.5, 237.5, 7.5, 45, 30, 0, 0, 0);
  rect(225, 237.5, 7.5, 45, 0, 30, 0, 0);

  noStroke();
  fill(0, 100);
  rect(167.5, 277.5, 7.5, 5, 0, 0, 0, 0);
  rect(225, 277.5, 7.5, 5, 0, 0, 0, 0);

  popMatrix();
}

function roofles(x, y) {
  pushMatrix();
  translate(x, y);
  scale(1);

  fill(155);
  stroke(0);
  strokeWeight(1);
  //Back legs
  beginShape();
  bezier(-6, 47, -19, 44, -12, 61, -3, 73);
  bezier(35, 47, 47, 32, 47, 61, 31, 75);
  endShape();

  //Body
  // left portion (arm, feet)
  bezier(1, 26, -11, 37, -3, 70, -2, 73);
  bezier(-4, 84, -12, 78, -5, 71, -2, 73);
  bezier(-2, 80, -12, 86, 2, 88, 3, 84);
  bezier(3, 80, -4, 86, 12, 91, 9, 77);
  // right portion (arm, feet)
  bezier(24, 21, 41, 28, 38, 70, 29, 73);
  bezier(28, 84, 35, 83, 34, 74, 29, 73);
  bezier(28, 80, 33, 86, 26, 88, 23, 84);
  bezier(23, 80, 25, 86, 16, 91, 19, 77);

  fill(155);
  noStroke();
  quad(0, 28, -2, 75, 30, 75, 26, 25); // fill in between
  ellipse(2, 78, 14, 10);
  ellipse(24, 78, 10, 10);
  
  // detailed outline
  noFill();
  stroke(0);
  arc(14, 80, 20, 10, 240, 305); // bottom line

  // belly lines
  beginShape();
  bezier(2, 50, 2, 52, 6, 67, 12, 63);
  bezier(26, 50, 30, 52, 23, 67, 16, 63);
  endShape();
  
  // inner hand lines
  line(9, 77, 9, 64);
  line(19, 77, 19, 64);

  noFill();
  stroke(0, 0, 0);
  arc(10, 8, 40, 40, 45, 116); // neck line

  fill(255, 170, 0);
  stroke(0);
  ellipse(12, 34, 5, 8); // gold thing
  
  
  //Head
  pushMatrix();
  translate(0, 5);
    fill(155);
    stroke(0);
    strokeWeight(1);
    bezier(-7, -19, -47, -20, -22, 44, -14, 11); // left ear
    bezier(15, -23, 33, -50, 64, 9, 32, 11); // right ear
  
    arc(9, 1, 50, 50, -38, 200); // top arc
    arc(9, 1, 51, 51, 230, 284); // bottom arc
  
    noStroke();
    ellipse(9, 1, 49, 49); // face circle
  
    //Eyes and nose
    fill(0);
    stroke(0);
    ellipse(0, -5, 5, 5); // left eye
    ellipse(15, -9, 5, 5); // right eye
    ellipse(11, 4, 10, 8); // nose
  
    fill(255);
    noStroke();
    ellipse(13, 2, 3, 3);
    ellipse(1, -6, 2, 2);
    ellipse(15, -10, 2, 2);
  
    //Mouth
    fill(255, 0, 0);
    stroke(0);
    arc(11, 10, 5, 10, 0, 180); // mouth
  
    fill(155);
    arc(6, 8, 10, 10, 0, 90);
    arc(16, 8, 10, 10, 90, 180);
  popMatrix();

  popMatrix();
} // Dog

/**ROOM ART**/
function hotel(x, y, scaleX, scaleY) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);

  //Main building shape
  rectMode(CENTER);
  fill(56, 68, 117);
  noStroke();
  rect(100, 100, 500, 350);

  fill(0, 50);
  rect(-58, 100, 160, 300);
  rect(258, 100, 160, 300);

  fill(94, 94, 94);
  rect(100, 280, 516, 10);

  //Window function
  function windows(x, y) {
    pushMatrix();
    translate(x, y);

    fill(140, 122, 86);
    rect(0, 0, 60, 60);

    fill(0, 174, 255);
    rect(0, 0, 45, 45);

    fill(255, 150);
    quad(4, -22, 10, -22, -6, 22, -12, 22);
    quad(15, -22, 17, -22, 3, 22, 1, 22);

    popMatrix();
  }

  //Draws the windows
  for (var x = -100; x < 327; x += 80) {
    for (var y = -10; y < 263; y += 73) {
      windows(x, y);
    }
  }

  //Central brown
  fill(140, 122, 86);
  rect(100, 90, 160, 370);

  //Middle-top window
  fill(0, 174, 255);
  stroke(56, 68, 117);
  strokeWeight(2);
  rect(100, -6, 130, 120);

  for (var x = 44; x < 164; x += 16) {
    for (var y = -53; y < 48; y += 16) {
      fill(56, 68, 117);
      strokeWeight(1);
      rect(x, y, 18, 1);
      rect(x, y, 1, 25);
    }
  }

  fill(255, 150);
  noStroke();
  quad(107, -65, 117, -65, 53, 52, 39, 52);
  quad(164, -28, 164, -53, 111, 52, 127, 52);

  fill(255, 100);
  quad(131, -65, 137, -65, 70, 52, 62, 52);

  //Sign
  fill(56, 68, 117);
  rect(100, 55, 100, 44);

  fill(196, 177, 139);
  textFont(createFont("impact"), 17);
  text("Mr. B's HOTEL", 99, 55);

  //Door
  fill(56, 68, 117);
  rect(100, 209, 130, 96);

  fill(0, 174, 255);
  rect(100, 212, 110, 60);

  fill(56, 68, 117);
  rect(90, 211, 5, 10, 5);
  rect(107, 211, 5, 10, 5);
  rect(99, 212, 2, 60);

  fill(255, 120);
  quad(77, 182, 83, 182, 58, 242, 52, 242);
  quad(95, 182, 106, 182, 86, 242, 71, 242);
  quad(115, 182, 119, 182, 99, 242, 94, 242);

  fill(255, 75);
  quad(156, 182, 139, 182, 115, 242, 131, 242);
  quad(57, 182, 65, 183, 46, 222, 46, 205);

  //Middle-middle window
  fill(56, 68, 117);
  rect(100, 118, 100, 50);

  fill(0, 174, 255);
  rect(100, 118, 85, 36);

  fill(255, 65);
  quad(76, 100, 85, 100, 72, 136, 65, 134);
  quad(90, 100, 94, 100, 81, 136, 79, 134);
  quad(126, 100, 133, 100, 120, 136, 114, 134);

  //Steps
  fill(128, 107, 64);
  rect(100, 255, 150, 10);
  rect(100, 265, 165, 10);
  rect(100, 275, 180, 10);


  popMatrix();
} //Hotel
function clump(x, y) {
  pushMatrix();
  translate(x, y);
  line(145, 490, 142, 495);
  line(135, 490, 137.5, 495);
  line(140, 488.5, 140, 495);
  popMatrix();
} //Clumps for rugs
function houseF() {
  background(160, 145, 100);

  noStroke();

  fill(133, 121, 84);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(122, 110, 77);
  rect(100, 100, 400, 300); //Wall

  noStroke();

  pushMatrix();
  scale(-1, 1);
  translate(-600, 0);
  //Shelves and shadows
  fill(0, 50);
  rect(100, 200, 200, 15);
  rect(100, 250, 200, 15);
  rect(100, 300, 200, 15);

  quad(100, 210, 300, 210, 250, 250, 100, 250);
  quad(100, 260, 300, 260, 250, 300, 100, 300);
  quad(100, 310, 300, 310, 200, 400, 100, 400);

  fill(0, 100);
  quad(100, 200, 100, 400, 0, 532.5, 0, 360);

  fill(48, 35, 0);
  quad(100, 200, 300, 200, 280, 185, 100, 185);
  quad(100, 250, 300, 250, 280, 235, 100, 235);
  quad(100, 300, 300, 300, 280, 285, 100, 285);

  beginShape();
  vertex(100, 200);
  vertex(100, 185);
  vertex(70, 185);
  vertex(-20, 265);
  vertex(-20, 340);
  endShape();

  beginShape();
  vertex(100, 250);
  vertex(100, 235);
  vertex(70, 235);
  vertex(-20, 315);
  vertex(-20, 390);
  endShape();

  beginShape();
  vertex(100, 300);
  vertex(100, 285);
  vertex(70, 285);
  vertex(-10, 365);
  vertex(-10, 440);
  endShape();

  fill(31, 23, 0);
  rect(100, 200, 200, 10);
  rect(100, 250, 200, 10);
  rect(100, 300, 200, 10);

  quad(100, 200, 100, 210, -20, 350, -20, 340);
  quad(100, 250, 100, 260, -20, 400, -20, 390);
  quad(100, 300, 100, 310, -10, 450, -10, 440);
  popMatrix();

  pushMatrix();
  translate(-150, 0);
  fill(87, 79, 56);
  rect(350, 325, 150, 75); //Bed back
  rect(350, 325, 15, 150); //Back leg

  //Shadow
  fill(0, 60);
  quad(510, 465, 350, 475, 395, 575, 580, 575);

  fill(87, 79, 56);
  //Front legs of bed
  rect(390, 525, 15, 50);
  rect(575, 525, 15, 50);
  triangle(387.5, 575, 405, 575, 397.5, 577.5);
  triangle(575, 575, 590, 575, 582.5, 577.5);
  rect(390, 525, 200, 10); //Bottom of bed 

  fill(0, 50);
  rect(350, 425, 15, 50);

  fill(66, 60, 43);
  quad(390, 510, 350, 410, 350, 430, 390, 535); //Side of bed (wood)

  //Shadow for front legs of bed
  rect(387.5, 525, 5, 50);
  rect(575, 535, 5, 40);

  rect(405, 535, 170, 2.5); //Shadow for bed

  fill(66, 60, 45);
  rect(350, 325, 5, 150);
  triangle(350, 475, 365, 475, 357.5, 477.5);

  fill(48, 109, 173);
  quad(390, 500, 590, 500, 500, 400, 350, 400);

  fill(41, 95, 148);
  quad(390, 500, 350, 400, 350, 420, 390, 525);
  rect(390, 500, 200, 25);

  //Pillow
  fill(225);
  pushMatrix();
  translate(370, 362.5);
  rotate(-2);
  rect(0, 0, 125, 50, 5, 75, 5, 5);
  fill(190);
  translate(1, 25);
  ellipse(0, 0, 10, 47.5);
  popMatrix();

  //Suitcase
  fill(35, 41, 71);
  rect(375, 445, 125, 25, 0, 0, 10, 15);
  fill(45, 51, 84);
  rect(375, 425, 125, 20, 10, 15, 0, 0);

  fill(28, 32, 51);
  rect(375, 425, 10, 45, 25, 0, 0, 25);

  //Zipper
  stroke(0);
  strokeWeight(1);
  line(385, 445, 495, 445);
  line(385, 445, 375, 440);

  noFill();
  pushMatrix();
  translate(490, 448.5);
  rotate(-15);
  ellipse(0, 0, 2.5, 10);
  popMatrix();

  noStroke();
  popMatrix();

  //Door
  fill(77, 65, 26);
  quad(5, 140, 75, 175, 75, 435, 5, 530);

  //Doorknob
  fill(179, 174, 75);
  rect(66, 310, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);
} //Miz's bedroom at home
function bedF(j) {
  background(160, 145, 100);

  noStroke();
  textAlign(CENTER, CENTER);
  fill(133, 121, 84);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(122, 110, 77);
  rect(100, 100, 400, 300); //Wall

  stroke(0);
  strokeWeight(7.5);
  fill(46, 68, 82);
  quad(510, 180, 590, 140, 590, 360, 510, 310); // Window

  // Window bars
  line(545, 330, 545, 167);
  line(515, 245, 585, 250);

  noStroke();

  // Window Sill
  fill(92, 83, 57);
  quad(595, 365, 510, 310, 495, 310, 580, 365); //Top
  fill(82, 74, 52);
  rect(580, 365, 14, 5); // Side (smaller)
  fill(74, 67, 44);
  quad(495, 315, 495, 310, 580, 365, 580, 370); // Side (longer)

  if (j) {
    // close open door
    fill(56, 46, 7);
    rect(232.5 + 80, 170, 85, 230);
    fill(0, 50);
    rect(325, 170, 70, 230);
    // Add key
  }
  
  fill(87, 79, 56);
  rect(350, 325, 150, 75); //Bed back
  rect(350, 325, 15, 150); //Back leg

  //Shadow
  fill(0, 60);
  quad(510, 465, 350, 475, 395, 575, 580, 575);

  fill(87, 79, 56);
  //Front legs of bed
  rect(390, 525, 15, 50);
  rect(575, 525, 15, 50);
  triangle(387.5, 575, 405, 575, 397.5, 577.5);
  triangle(575, 575, 590, 575, 582.5, 577.5);
  rect(390, 525, 200, 10); //Bottom of bed 

  fill(0, 50);
  rect(350, 425, 15, 50);

  fill(66, 60, 43);
  quad(390, 510, 350, 410, 350, 430, 390, 535); //Side of bed (wood)

  //Shadow for front legs of bed
  rect(387.5, 525, 5, 50);
  rect(575, 535, 5, 40);

  rect(405, 535, 170, 2.5); //Shadow for bed

  fill(66, 60, 45);
  rect(350, 325, 5, 150);
  triangle(350, 475, 365, 475, 357.5, 477.5);

  fill(135, 0, 0);
  quad(390, 500, 590, 500, 500, 400, 350, 400);

  fill(110, 0, 0);
  quad(390, 500, 350, 400, 350, 420, 390, 525);
  rect(390, 500, 200, 25);

  //Pillow
  fill(225);
  pushMatrix();
  translate(370, 362.5);
  rotate(-2);
  rect(0, 0, 125, 50, 5, 75, 5, 5);
  fill(190);
  translate(1, 25);
  ellipse(0, 0, 10, 47.5);
  popMatrix();

  //Closet
  fill(51, 41, 0);
  rect(130, 160, 200, 250);

  fill(56, 46, 7);
  rect(142.5, 170, 85, 230);
  rect(232.5, 170, 85, 230);
  
  if (j) {
    fill(0, 75);
    rect(232.5, 170, 85, 230);
    fill(36, 29, 0);
    rect(232, 280, 86, 5);
    
    fill(56, 46, 7);
    rect(321, 170, 13, 230);
    fill(0, 50);
    rect(321, 170, 13, 230);
  }

  fill(0);
  if (!j) {
    rect(242.5, 275, 2.5, 25);
  }
  rect(215, 275, 2.5, 25);

  fill(38, 30, 2);
  quad(130, 160, 130, 410, 120, 400, 120, 150);
  fill(43, 34, 0);
  quad(130, 160, 330, 160, 320, 150, 120, 150);

  //Door
  fill(54, 42, 0);
  quad(5, 140, 75, 175, 75, 435, 5, 530);

  //Door sign
  fill(225);
  ellipse(69, 323, 10, 30);
  quad(64, 325, 74, 325, 74, 355, 64, 360);

  fill(0, 17, 128);
  quad(64, 332.5, 74, 327.5, 74, 332.5, 64, 337.5);
  quad(64, 340, 74, 335, 74, 352.5, 64, 357.5);

  //Doorknob
  fill(179, 174, 75);
  rect(66, 310, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);

  //Suitcase
  fill(35, 41, 71);
  rect(375, 445, 125, 25, 0, 0, 10, 15);
  fill(45, 51, 84);
  rect(375, 425, 125, 20, 10, 15, 0, 0);

  fill(28, 32, 51);
  rect(375, 425, 10, 45, 25, 0, 0, 25);


  //Zipper
  stroke(0);
  strokeWeight(1);
  line(385, 445, 495, 445);
  line(385, 445, 375, 440);

  noFill();
  pushMatrix();
  translate(490, 448.5);
  rotate(-15);
  ellipse(0, 0, 2.5, 10);
  popMatrix();

  if (!j) {
    //Rope locking closet
    stroke(10);
    strokeWeight(2);
    ellipse(230, 290, 40, 10);
    ellipse(230, 292.5, 45, 10);
    ellipse(230, 287.5, 45, 10);
  }

  //Carpet
  noStroke();
  fill(80, 0, 0);
  quad(370, 585, 312, 420, 110, 420, 0, 585);
  fill(65, 0, 0);
  quad(350, 565, 305, 425, 115, 425, 30, 565);

  stroke(0, 0, 0);
  strokeWeight(1);

  clump(0, 0);
  clump(50, 20);
  clump(-10, 30);
  clump(30, 11);
  clump(133, -44);
  clump(94, -22);
  clump(-69, 55);
  clump(-51, 24);
  clump(22, -29);
  clump(134, -3);
  clump(175, 39);

  noStroke();
  //Lamp
  fill(25);
  arc(300, 125, 150, 25, 1, 180);

  for (var i = 0; i < 50; i++) {
    fill(255, 10);
    ellipse(300, 120, i, i);
  }

  fill(0);
  quad(250, 75, 225, 125, 375, 125, 350, 75);

  fill(235, 231, 150);
  rect(400, 220, 40, 40, 4, 0, 18, 0);
  fill(235, 211, 150);
  triangle(440, 260, 430, 260, 440, 250);

  fill(255, 100);
  rect(415, 217.5, 10, 5);

  fill(150);
  rect(407.5, 235, 25, 1);
  rect(407.5, 240, 25, 1);
  rect(407.5, 245, 25, 1);

  noStroke();
  fill(0, 25);
  rect(0, 0, 600, 600);

  //Highlight
  fill(255, 5);
  beginShape();
  vertex(600, 600);
  vertex(-50, 600);
  vertex(100, 400);
  vertex(500, 180);
  vertex(585, 140);
  endShape();

} //First bedroom to escape from 
function rightRoomF() {
  background(160, 145, 100);

  noStroke();

  fill(133, 121, 84);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(122, 110, 77);
  rect(100, 100, 400, 300); //Wall

  stroke(0);
  strokeWeight(7.5);
  fill(46, 68, 82);
  quad(510, 180, 590, 140, 590, 360, 510, 310); // Window

  // Window bars
  line(550, 330, 545, 167);
  line(515, 260, 585, 240);

  noStroke();

  // Window Sill
  pushMatrix();
  rotate(5);
  translate(30, -50);
  fill(92, 83, 57);
  quad(595, 365, 510, 310, 495, 310, 580, 365); //Top
  fill(82, 74, 52);
  rect(580, 365, 14, 5); // Side (smaller)
  fill(74, 67, 44);
  quad(495, 315, 495, 310, 580, 365, 580, 370); // Side (longer)
  popMatrix();

  fill(87, 79, 56);
  rect(350, 325, 150, 75); //Bed back
  rect(350, 325, 15, 150); //Back leg

  //Shadow
  fill(0, 60);
  quad(510, 465, 350, 475, 395, 575, 580, 575);

  fill(87, 79, 56);
  //Front legs of bed
  rect(390, 525, 15, 50);
  rect(575, 525, 15, 50);
  triangle(387.5, 575, 405, 575, 397.5, 577.5);
  triangle(575, 575, 590, 575, 582.5, 577.5);
  rect(390, 525, 200, 10); //Bottom of bed 

  fill(0, 50);
  rect(350, 425, 15, 50);

  fill(66, 60, 43);
  quad(390, 510, 350, 410, 350, 430, 390, 535); //Side of bed (wood)

  //Shadow for front legs of bed
  rect(387.5, 525, 5, 50);
  rect(575, 535, 5, 40);

  rect(405, 535, 170, 2.5); //Shadow for bed

  fill(66, 60, 45);
  rect(350, 325, 5, 150);
  triangle(350, 475, 365, 475, 357.5, 477.5);

  fill(235);
  quad(390, 500, 590, 500, 500, 400, 350, 400);

  fill(225);
  quad(390, 500, 350, 400, 350, 420, 390, 525);
  rect(390, 500, 200, 25);

  //Closet
  fill(51, 41, 0);
  rect(130, 160, 200, 250);

  fill(56, 46, 7);
  rect(142.5, 170, 85, 230);
  rect(232.5, 170, 85, 230);

  fill(0);
  pushMatrix();
  rotate(-5);
  rect(195, 295, 2.5, 25);
  popMatrix();
  rect(242.5, 275, 2.5, 25);

  fill(38, 30, 2);
  quad(130, 160, 130, 410, 120, 400, 120, 150);
  fill(43, 34, 0);
  quad(130, 160, 330, 160, 320, 150, 120, 150);

  //Door
  fill(54, 42, 0);
  quad(5, 140, 75, 175, 75, 435, 5, 530);

  pushMatrix();
  noStroke();
  translate(-60, 370);
  scale(0.8);
  rotate(-10);
  fill(120, 0, 0);
  beginShape();
  vertex(499, 143);
  vertex(556, 155);
  vertex(647, 159);
  vertex(594, 197);
  vertex(511, 235);
  vertex(555, 279);
  vertex(518, 285);
  vertex(518, 285);
  vertex(395, 325);
  vertex(395, 325);
  vertex(300, 316);
  vertex(266, 353);
  vertex(197, 262);
  vertex(235, 252);
  vertex(285, 158);
  vertex(358, 186);
  vertex(423, 137);
  endShape(CLOSE);
  popMatrix();

  //Pillow
  fill(215);
  pushMatrix();
  translate(275, 492.5);
  rotate(-50);
  rect(0, 0, 125, 50, 5, 75, 5, 5);
  fill(190);
  translate(1, 25);
  ellipse(0, 0, 10, 47.5);
  popMatrix();

  fill(215);
  pushMatrix();
  translate(375, 525);
  rotate(3);
  rect(0, 0, 125, 50, 5, 75, 5, 5);
  fill(190);
  translate(1, 25);
  ellipse(0, 0, 10, 47.5);
  popMatrix();

  fill(215);
  pushMatrix();
  translate(80, 400);
  rotate(-8);
  rect(0, 0, 125, 50, 5, 75, 5, 5);
  fill(190);
  translate(1, 25);
  ellipse(0, 0, 10, 47.5);
  popMatrix();

  //Door sign
  pushMatrix();
  rotate(-95);
  translate(-550, -260);
  fill(225);
  ellipse(69, 323, 10, 30);
  quad(64, 325, 74, 325, 74, 355, 64, 360);

  fill(0, 17, 128);
  quad(64, 332.5, 74, 327.5, 74, 332.5, 64, 337.5);
  quad(64, 340, 74, 335, 74, 352.5, 64, 357.5);
  popMatrix();

  //Doorknob
  fill(179, 174, 75);
  rect(66, 310, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);

  //Suitcase
  fill(69, 53, 34);
  rect(375, 445, 125, 25, 0, 0, 10, 15);
  fill(82, 64, 44);
  rect(375, 425, 125, 20, 10, 15, 0, 0);

  fill(51, 45, 28);
  rect(375, 425, 10, 45, 25, 0, 0, 25);

  //Zipper
  stroke(0);
  strokeWeight(1);
  line(385, 445, 495, 445);
  line(385, 445, 375, 440);

  noFill();
  pushMatrix();
  translate(490, 448.5);
  rotate(-15);
  ellipse(0, 0, 2.5, 10);
  popMatrix();

  //Dirt 
  stroke(0, 0, 0, 150);
  strokeWeight(1);

  pushMatrix();
  translate(-43, -20);
  clump(0, 0);
  clump(50, 20);
  clump(-10, 30);
  clump(30, 11);
  clump(133, -44);
  clump(94, -22);
  clump(-69, 55);
  clump(-51, 24);
  clump(22, -29);
  clump(78, -3);
  clump(175, -36);
  popMatrix();

  noStroke();
  //Lamp
  fill(25);
  arc(300, 125, 150, 25, 1, 180);

  fill(0);
  quad(250, 75, 225, 125, 375, 125, 350, 75);

  noStroke();
  fill(0, 75);
  rect(0, 0, 600, 600);

  //Highlight
  fill(255, 5);
  beginShape();
  vertex(600, 600);
  vertex(-50, 600);
  vertex(100, 400);
  vertex(500, 180);
  vertex(585, 140);
  endShape();
} //Room on the right of the hallway (the messy one) 
function leftRoomF() {
  background(160, 145, 100);

  pushMatrix();
  scale(-1, 1);
  translate(-600, 0);
  noStroke();

  fill(133, 121, 84);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(122, 110, 77);
  rect(100, 100, 400, 300); //Wall

  stroke(0);
  strokeWeight(7.5);
  fill(46, 68, 82);
  quad(510, 180, 590, 140, 590, 360, 510, 310); // Window

  // Window bars
  line(545, 330, 545, 167);
  line(515, 245, 585, 250);

  noStroke();

  // Window Sill
  fill(92, 83, 57);
  quad(595, 365, 510, 310, 495, 310, 580, 365); //Top
  fill(82, 74, 52);
  rect(580, 365, 14, 5); // Side (smaller)
  fill(74, 67, 44);
  quad(495, 315, 495, 310, 580, 365, 580, 370); // Side (longer)

  fill(87, 79, 56);
  rect(350, 325, 150, 75); //Bed back
  rect(350, 325, 15, 150); //Back leg

  //Shadow
  fill(0, 60);
  quad(510, 465, 350, 475, 395, 575, 580, 575);

  fill(87, 79, 56);
  //Front legs of bed
  rect(390, 525, 15, 50);
  rect(575, 525, 15, 50);
  triangle(387.5, 575, 405, 575, 397.5, 577.5);
  triangle(575, 575, 590, 575, 582.5, 577.5);

  fill(0, 50);
  rect(350, 425, 15, 50);

  //Shadow for front legs of bed
  rect(387.5, 525, 5, 50);
  rect(575, 535, 5, 40);

  fill(66, 60, 45);
  rect(350, 325, 5, 150);
  triangle(350, 475, 365, 475, 357.5, 477.5);

  fill(56, 56, 148);
  quad(390, 500, 590, 500, 500, 400, 350, 400);

  fill(46, 46, 105);
  quad(390, 500, 350, 400, 350, 450, 390, 555);
  rect(390, 500, 200, 55);

  fill(255);
  pushMatrix();
  translate(360, 380);
  rect(10, 10, 50, 15);
  ellipse(10, 12, 15, 15);
  ellipse(10, 22, 15, 15);
  ellipse(60, 12, 15, 15);
  ellipse(60, 22, 15, 15);
  popMatrix();

  //Pillow
  fill(225);
  pushMatrix();
  translate(367, 362.5);
  rotate(0);
  rect(0, 0, 125, 50, 75, 75, 10, 10);
  popMatrix();

  //Sheets
  fill(46, 46, 105);
  quad(365, 430, 527.5, 430, 520, 420, 360, 420);
  fill(36, 36, 82);
  quad(365, 430, 365, 485, 360, 468, 360, 420);

  fill(163, 183, 194);
  ellipse(220, 400, 100, 40);
  ellipse(250, 405, 60, 50);
  ellipse(200, 415, 25, 25);
  ellipse(190, 430, 5, 5);

  //Doors
  fill(54, 42, 0);
  quad(5, 140, 75, 175, 75, 435, 5, 530);

  rect(150, 150, 160, 250);

  //Door sign
  pushMatrix();
  translate(-45, 20);

  fill(225);
  ellipse(69, 323, 10, 30);
  quad(64, 325, 74, 325, 74, 355, 64, 360);

  fill(0, 79, 18);
  quad(64, 332.5, 74, 327.5, 74, 332.5, 64, 337.5);
  quad(64, 340, 74, 335, 74, 352.5, 64, 357.5);

  //Doorknobs
  fill(179, 174, 75);
  rect(66, 310, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);
  popMatrix();

  ellipse(170, 280, 12.5, 17.5);
  fill(255, 200);
  ellipse(167.5, 277.5, 2.5, 2.5);

  noStroke();
  //Lamp
  fill(25);
  arc(300, 125, 150, 25, 1, 180);

  for (var i = 0; i < 50; i++) {
    fill(255, 10);
    ellipse(300, 120, i, i);
  }

  fill(0);
  quad(250, 75, 225, 125, 375, 125, 350, 75);

  noStroke();
  fill(0, 25);
  rect(0, 0, 600, 600);

  //Highlight
  fill(255, 5);
  beginShape();
  vertex(600, 600);
  vertex(-50, 600);
  vertex(100, 400);
  vertex(500, 180);
  vertex(585, 140);
  endShape();
  popMatrix();
} //Left room with bathroom
function controlF() {
  background(50);

  noStroke();
  for (var i = 0; i < 200; i++) {
    fill(200 - i);
    rect(200, i * 2, 400, 2);
  }
  fill(0, 10);
  for (var i = 0; i < 500; i++) {
    rect(random(600), random(600), 200, 60);
  }
  fill(100, 5);
  for (var i = 0; i < 500; i++) {
    rect(random(600), random(600), 60, 60);
  }

  filter(BLUR, 60);

  fill(0, 50);
  rect(0, 0, 600, 600);

  fill(0, 30);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(0, 35);
  rect(100, 100, 400, 300); //Wall

  //Table
  fill(20);
  rect(100, 275, 250, 40);
  quad(100, 275, 150, 275, 75, 350, 25, 350);

  fill(10);
  rect(25, 350, 50, 150);
  rect(300, 310, 50, 100);

  fill(0);
  quad(75, 350, 75, 500, 110, 450, 110, 310);
  rect(110, 310, 240, 10);
  rect(300, 310, 10, 100);
  rect(300, 310, 50, 30);

  //TVs

  //TV 1 
  fill(0);
  quad(135, 210, 235, 210, 210, 207.5, 120, 207.5);
  fill(10);
  quad(135, 210, 135, 285, 120, 277.5, 120, 207.5);
  fill(12.5);
  rect(135, 210, 100, 75);

  //Screen of TV 1
  fill(53, 86, 133);
  rect(145, 220, 80, 55);

  fill(69, 52, 0);
  rect(145, 240, 10, 10);
  rect(145, 250, 20, 10);
  rect(145, 260, 80, 10);
  rect(215, 250, 10, 10);
  rect(145, 270, 80, 5);

  fill(2, 69, 0);
  rect(145, 240, 10, 2.5);
  rect(145, 250, 20, 2.5);
  rect(145, 260, 80, 2.5);
  rect(215, 250, 10, 2.5);
  rect(145, 270, 80, 2.5);

  fill(50);
  textFont(createFont('impact'));
  textSize(14);
  text('MINEKHAN', 190, 235);

  // TV 2
  fill(0);
  rect(245, 160, 75, 50);
  rect(270, 150, 25, 50);
  rect(270, 150, 35, 5);
  rect(300, 150, 5, 50);

  fill(75, 0, 0);
  rect(250, 165, 5, 40);
  fill(0, 0, 75);
  rect(255, 165, 5, 40);
  fill(20);
  rect(260, 165, 5, 40);

  fill(175);
  rect(265, 165, 10, 40);
  fill(175, 175, 20);
  rect(275, 165, 10, 40);
  fill(109, 168, 194);
  rect(280, 165, 10, 40);
  fill(28, 105, 45);
  rect(285, 165, 10, 40);
  fill(115, 56, 140);
  fill(20);
  rect(300, 165, 5, 40);
  fill(0, 0, 75);
  rect(305, 165, 5, 40);
  fill(75, 0, 0);
  rect(310, 165, 5, 40);

  //TV 3
  fill(0);
  rect(135, 130, 95, 60);
  for (var i = 0; i < 50; i++) {
    fill(random(10, 30));
    rect(140, i + 135, 85, 1);
  }

  //TV 4
  fill(0);
  rect(30, 185, 25, 50);
  quad(50, 160, 80, 160, 110, 150, 85, 150);

  fill(10);
  rect(50, 160, 30, 100);

  fill(20);
  quad(80, 160, 110, 150, 110, 240, 80, 260);

  fill(30);
  quad(85, 165, 107.5, 157.5, 107.5, 232.5, 85, 250);

  //TV 5
  fill(0);
  quad(330, 220, 255, 220, 260, 215, 335, 215);
  rect(280, 270, 25, 10);

  fill(10);
  quad(330, 220, 335, 215, 335, 265, 330, 270);
  rect(275, 280, 35, 2.5);

  fill(15);
  rect(255, 220, 75, 50);
  fill(25);
  rect(260, 226, 65, 40);

  stroke(40);
  strokeWeight(1);
  rect(265, 230, 15, 10);
  rect(285, 230, 15, 10);
  rect(305, 230, 15, 10);
  rect(265, 245, 15, 10);
  rect(285, 245, 15, 10);
  rect(305, 245, 15, 10);

  fill(0);
  noStroke();
  rect(260, 260, 65, 5);

  //TV 6
  pushMatrix();
  scale(0.8);
  translate(-20, 140);
  fill(0);
  rect(35, 185, 25, 50);
  quad(50, 160, 80, 160, 110, 150, 85, 150);

  fill(10);
  rect(50, 160, 30, 100);

  fill(20);
  quad(80, 160, 110, 150, 110, 240, 80, 260);

  fill(30);
  quad(85, 165, 107.5, 157.5, 107.5, 232.5, 85, 250);
  popMatrix();

  //TV 7
  pushMatrix();
  scale(0.6);
  translate(0, 20);
  fill(0);
  rect(40, 185, 25, 50);
  quad(50, 160, 80, 160, 110, 150, 85, 150);

  fill(10);
  rect(50, 160, 30, 100);

  fill(20);
  quad(80, 160, 110, 150, 110, 240, 80, 260);

  fill(30);
  quad(85, 165, 107.5, 157.5, 107.5, 232.5, 85, 250);
  popMatrix();

  //Glow from screen 
  fill(181, 237, 118, 15);
  beginShape();
  vertex(145, 220);
  vertex(225, 220);
  vertex(305, 310);
  vertex(300, 360);
  vertex(320, 410);
  vertex(360, 450);
  vertex(110, 450);
  vertex(110, 420);
  vertex(170, 400);
  vertex(170, 410);
  vertex(150, 320);
  vertex(155, 310);
  vertex(105, 310);
  vertex(100, 305);
  vertex(135, 255);
  vertex(145, 220);
  vertex(145, 280);

  endShape();

  //Chair 
  //Chair leg
  stroke(0);
  strokeWeight(17.5);
  line(235, 380, 235, 425);
  strokeWeight(10);
  line(205, 430, 235, 425);
  line(265, 430, 235, 425);
  strokeWeight(15);
  line(235, 435, 235, 425);
  noStroke();

  fill(0);
  ellipse(235, 445, 10, 10);
  ellipse(207.5, 435, 7.5, 7.5);
  ellipse(257.5, 435, 7.5, 7.5);

  //Chair seat
  fill(50, 0, 0);
  rect(205, 260, 75, 100, 50, 50, 0, 0);

  fill(45, 0, 0);
  rect(195, 360, 85, 25, 05);


  //Storage closet 
  pushMatrix();
  translate(0, 50);
  fill(60);
  rect(500, 100, 100, 400);
  fill(50);
  quad(500, 100, 500, 500, 425, 430, 425, 120);
  fill(25);
  quad(490, 110, 490, 480, 430, 425, 430, 125);

  stroke(0);
  strokeWeight(4);
  line(455, 442.5, 455, 122.5);
  strokeWeight(5);
  line(465, 280, 465, 250);
  strokeWeight(3);
  line(445, 275, 445, 250);
  popMatrix();

} //Control room
function closet(x, y, scaleX, scaleY) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  noStroke();
  smooth();
  background(50);
  fill(0, 30);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 485, 100, 485); //Floor

  fill(0, 35);
  rect(100, 100, 400, 385); //Wall

  //Shelving
  fill(107, 68, 26);
  noStroke();
  rect(91, 144, 421, 10);

  fill(0, 50);
  quad(91, 154, 512, 154, 500, 164, 100, 164);

  fill(107, 68, 26);
  rect(254, 154, -18, 355);
  rect(346, 154, 18, 355);

  fill(0, 100);
  rect(254, 154, -8, 355);
  rect(346, 154, 8, 355);

  for (var y = 200; y < 500; y += 60) {
    fill(107, 68, 26);
    rect(250, y, 100, 10);

    fill(0, 50);
    quad(250, y + 10, 350, y + 10, 345, y + 20, 255, y + 20);

    fill(61, 45, 14);
    rect(260, y, 80, -30);

    fill(255, 20);
    rect(295, y, 10, -30);
    rect(260, y - 30, 80, 5);
  }

  for (var y = 240; y < 500; y += 100) {
    fill(107, 68, 26);
    rect(364, y, 148, 10);

    fill(0, 50);
    quad(364, y + 10, 512, y + 10, 502, y + 20, 364, y + 20);
  }

  fill(107, 68, 26);
  rect(88, 440, 148, 10);

  fill(0, 50);
  quad(235, 450, 88, 450, 100, 460, 235, 460);

  //Broom
  fill(107, 65, 13);
  rect(197, 222, 10, 120, 4);
  rect(183, 340, 38, 7, 2);

  fill(80);
  rect(195, 240, 14, 7, 2);

  fill(61, 35, 4);
  rect(188, 333, 28, 7);

  randomSeed(29);
  for (var x = 183.5; x < 216; x += 5) {
    fill(66);
    rect(x, 347, 7, random(5, 23));
  }

  //Mop
  fill(107, 65, 13);
  rect(126, 222, 10, 120, 4);

  fill(194, 150, 74);
  arc(131, 378, 30, 69, 182, 360);

  fill(255, 50);
  ellipse(135, 357, 10, 10);

  fill(80);
  rect(124, 240, 14, 7, 2);
  rect(124, 334, 14, 14, 2);

  for (var x = 119; x < 145; x += 3) {
    fill(99, 76, 33);
    rect(x, 378, 1, -random(5, 15));
  }

  //Boxes on the top shelf
  randomSeed(30);
  for (var x = 100; x < 499; x += 100) {
    fill(38, 21, 4);
    rect(x + random(-1), 144, random(30, 100), -random(20, 63));
  }

  popMatrix();
} // Controll room closet
function bathF() {
  randomSeed(2);
  background(209, 209, 209);

  noStroke();
  fill(194, 194, 194);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(173, 173, 173);
  rect(100, 100, 400, 300); //Wall

  //Tub
  fill(230);
  rect(150, 320, 300, 100, 0, 0, 100, 100);
  fill(200);
  ellipse(300, 320, 300, 10);

  //Tub handles/faucet
  fill(143, 130, 77);
  rect(410, 297.5, 10, 20);
  arc(415, 317.5, 10, 5, 0, 180);
  rect(400, 295, 20, 10, 15);

  fill(97, 88, 51);
  rect(412.5, 310, 5, 10);
  arc(415, 320, 5, 2.5, 0, 180);
  rect(410, 310, 10, 2.5);

  //Curtain rod
  rect(150, 150, 300, 10, 100);
  rect(150, 90, 10, 65, 5, 5, 0, 0);
  rect(440, 90, 10, 65, 5, 5, 0, 0);

  //Curtain
  for (var i = 0; i < 150; i += 22.5) {
    fill(random(100, 200), 0, random(175, 255));
    rect(i + 150, 150, 25, 250, 0, 0, 10, 10);
  }

  //Sink 
  fill(250);
  rect(25, 340, 40, 160, 10, 10, 15, 0);
  fill(255);
  arc(90, 342, 125, 100, 0, 180);
  triangle(140, 372.5, 65, 380, 65, 410);

  fill(225);
  ellipse(90, 342, 125, 10);

  //Mirror
  fill(206, 229, 240);
  strokeWeight(7.5);
  stroke(143, 130, 77);
  ellipse(40, 260, 35, 125);

  noStroke();
  fill(143, 130, 77);

  //Sink handles/faucet
  fill(128, 116, 67);
  rect(30, 320, 10, 20);
  arc(35, 340, 10, 5, 0, 180);
  rect(30, 320, 20, 10, 15);

  fill(97, 88, 51);
  rect(35, 335, 5, 10);
  arc(37.5, 345, 5, 2.5, 0, 180);
  rect(32.5, 335, 10, 2.5);


  //Toilet
  fill(255);
  rect(525, 340, 40, 160, 10, 110, 0, 0);
  arc(510, 415, 110, 90, 0, 180);
  arc(545, 500, 40, 20, 0, 180);
  ellipse(494, 415, 76, 10);
  fill(200);
  ellipse(493, 415, 60, 4);

  fill(128, 116, 67);
  rect(544, 370, 12.5, 7.5, 10);

  //Water
  fill(214, 241, 255);
  ellipse(90, 344, 75, 6);
  rect(115, 342, 30, 170, 0, 15, 100, 100);
  ellipse(202.5, 500, 175, 50);
  ellipse(262.5, 520, 100, 30);
  ellipse(285, 525, 35, 30);
  ellipse(300, 542.5, 10, 5);

  fill(0, 75);
  rect(0, 0, 600, 600);
} //Bathroom
function patioF(h) {
  randomSeed(29);
  background(156, 96, 78);

  for (var i = 0; i < 600; i++) {
    noStroke();
    fill(lerpColor(color(53, 111, 161), color(230, 192, 135), i / 600));
    rect(0, i, 600, -100);
  }

  noStroke();

  for (var i = 0; i < 75; i++) {
    fill(225, 20);
    ellipse(random(0, 600), random(0, 250), random(75, 100), random(10, 25));
    ellipse(random(0, 600), random(0, 400), random(75, 100), random(10, 25));
  }

  filter(BLUR, 0);

  fill(1, 46, 18);
  rect(0, 420, 600, 200);

  for (var x = 0; x < width; x++) {
    var noiseVal = noise((100 + x) * 0.012, 100 * 0.012);
    noStroke();
    rect(x, 345 + noiseVal * 60, 2, 50);
  }

  // Fences 
  pushMatrix();
  scale(1.4);
  translate(0, 80);
  noFill();
  strokeWeight(1);
  stroke(100);
  for (var i = 0; i < 100; i++) {
    line(3 + i * 6, 40, 3 + i * 6, 200);
  }
  for (var i = 0; i < 26; i += 1) {
    line(0, 50 + i * 6, 600, 50 + i * 6);
  }

  popMatrix();

  // Tree
  noStroke();
  fill(99, 66, 0);
  rect(87, 86, 100, 500);
  fill(115, 77, 0);
  rect(87, 86, 90, 500);
  fill(130, 87, 0);
  rect(87, 86, 70, 500);
  fill(150, 100, 0);
  rect(87, 86, 40, 500);
  stroke(130, 91, 12);

  pushMatrix();
  scale(1.5);
  noStroke();
  translate(-500, -180);
  fill(99, 69, 0);
  rect(500, 200, 100, 255);

  beginShape();
  vertex(600, 400);
  vertex(600, 445);
  vertex(625, 482);
  vertex(600, 478);
  vertex(557, 450);
  vertex(587, 465);
  vertex(544, 455);
  vertex(513, 468);
  vertex(482, 465);
  endShape();
  popMatrix();

  pushMatrix();
  translate(-750, -270);
  scale(1.5);
  fill(0, 45);
  rect(500, 200, 42.5, 255);
  beginShape();
  vertex(545, 455);
  vertex(512.5, 468);
  vertex(480, 465);
  vertex(502, 455);
  endShape();

  beginShape();
  vertex(575, 325);
  vertex(573, 410);
  vertex(581, 467.5);
  vertex(606, 480);
  vertex(610, 480);
  vertex(597, 460);
  vertex(585, 410);
  endShape();

  noFill();
  stroke(0, 50);
  arc(615, 290, 79, 380, 100, 170);
  line(525, 380, 520, 440);
  line(517, 450, 520, 440);
  popMatrix();

  noStroke();
  for (var i = 0; i < 175; i++) {
    fill(random(0, 25), random(50, 100), random(0, 25));
    ellipse(random(-10, 300), random(175, -10), random(25, 30), random(25, 30));
    ellipse(random(-10, 300), random(150, -10), random(25, 50), random(25, 50));
    ellipse(random(-10, 300), random(200, -10), random(25, 50), random(25, 50));
  }

  for (var i = 0; i < 610; i++) {
    fill(random(0, 25), random(50, 100), random(0, 25), 40);
    rect(i, random(390, 600), 2.5, 20);
    rect(i, random(400, 600), 2.5, 20);
    rect(i, random(410, 600), 2.5, 20);
  }

  // Not conspicous at all...
  pushMatrix();
  translate(60, 70);
  strokeWeight(6);
  fill(59, 39, 0);
  ellipse(87, 219, 30, 30);
  stroke(115, 80, 9);
  ellipse(99, 260, 20, 20);
  stroke(135, 97, 20);
  ellipse(80, 174, 25, 25);
  popMatrix();

  noStroke();
  // Bush because I can't draw trees
  for (var i = 0; i < 15; i++) {
    fill(random(0, 25), random(50, 100), random(0, 25));
    ellipse(random(20, 180), random(435, 385), random(25, 30), random(25, 30));
    ellipse(random(20, 180), random(435, 385), random(25, 50), random(25, 50));
    ellipse(random(20, 180), random(435, 385), random(25, 50), random(25, 50));
  }

  //  bush 2
  var x = 0;
  if (h) {
    x = 50;
  } else {
    x = 0;
  }
  fill(0);
  ellipse(550, 420, 100, 20);
  for (var i = 0; i < 15; i++) {
    fill(random(0, 25), random(50, 100), random(0, 25));
    ellipse(random(600, 500) + x, random(425, 365), random(25, 30), random(25, 30));
    ellipse(random(600, 500) + x, random(425, 365), random(25, 50), random(25, 50));
    ellipse(random(600, 500) + x, random(425, 365), random(25, 50), random(25, 50));
  }

  // Bones
  pushMatrix();
  rectMode(CENTER);
  scale(0.7);
  translate(230, 275);
  fill(235);
  rect(220, 300, 30, 10);
  ellipse(200, 296, 15, 15);
  ellipse(200, 306, 15, 15);
  ellipse(235, 296, 15, 15);
  ellipse(235, 306, 15, 15);
  rect(275 - 10, 281, 30, 10);
  ellipse(200 + 60, 296, 15, 15);
  ellipse(200 + 60, 306, 15, 15);
  ellipse(235 + 60, 296, 15, 15);
  ellipse(235 + 60, 306, 15, 15);
  rect(275, 300, 30, 10);
  ellipse(200 + 60 - 10, 296 - 20, 15, 15);
  ellipse(200 + 60 - 10, 306 - 20, 15, 15);
  ellipse(235 + 60 - 10, 296 - 20, 15, 15);
  ellipse(235 + 60 - 10, 306 - 20, 15, 15);
  rect(275, 261, 30, 10);
  ellipse(200 + 60, 296 - 40, 15, 15);
  ellipse(200 + 60, 306 - 40, 15, 15);
  ellipse(235 + 60, 296 - 40, 15, 15);
  ellipse(235 + 60, 306 - 40, 15, 15);
  rect(336, 281, 30, 10);
  ellipse(200 + 110, 296, 15, 15);
  ellipse(200 + 110, 306, 15, 15);
  ellipse(235 + 110, 296, 15, 15);
  ellipse(235 + 110, 306, 15, 15);
  rect(326, 300, 30, 10);
  ellipse(200 + 120, 296 - 20, 15, 15);
  ellipse(200 + 120, 306 - 20, 15, 15);
  ellipse(235 + 120, 296 - 20, 15, 15);
  ellipse(235 + 120, 306 - 20, 15, 15);
  rectMode(CORNER);
  popMatrix();

  // Porch
  fill(120, 80, 0);
  quad(-50, 600, 650, 600, 500, 420, 100, 420);
  stroke(99, 73, 0);
  strokeWeight(2);
  for (var i = 9; i < 28; i++) {
    line(300 + cos(i * 5) * 254, 421, 300 + cos(i * 5) * 300 * sqrt(2), 300 + sin(i * 5) * 300 * sqrt(2));
  }

  //Chair  
  noStroke();
  fill(153, 110, 0);
  rect(146, 502, 10, 60);
  rect(192, 502, 10, 60);
  fill(168, 125, 0);
  rect(131, 519, 10, 60);
  rect(181, 519, 10, 60);

  fill(0, 50);
  rect(146, 502, 2, 60);
  rect(192, 502, 2, 60);
  rect(131, 519, 2, 60);
  rect(181, 519, 2, 60);
  rect(146, 502, 10, 15);
  rect(192, 502, 10, 15);
  rect(131, 519, 10, 15);
  rect(181, 519, 10, 15);

  pushMatrix();
  translate(7.5, 30);
  fill(17, 166, 0);
  quad(200, 470, 141, 470, 116, 495, 189, 495);
  fill(11, 133, 0);
  quad(189, 420, 115, 420, 116, 495, 189, 495);
  popMatrix();

  pushMatrix();
  //Chair  2
  translate(300, 0);
  fill(153, 110, 0);
  rect(120, 502, 10, 60);
  rect(172, 502, 10, 60);
  fill(168, 125, 0);
  rect(131, 519, 10, 60);
  rect(181, 519, 10, 60);

  fill(0, 50);
  rect(120, 502, 2, 60);
  rect(172, 502, 2, 60);
  rect(131, 519, 2, 60);
  rect(181, 519, 2, 60);
  rect(120, 502, 10, 15);
  rect(172, 502, 10, 15);
  rect(131, 519, 10, 15);
  rect(181, 519, 10, 15);

  pushMatrix();
  translate(7.5, 30);
  fill(0, 42, 166);
  quad(190, 470, 101, 470, 116, 495, 189, 495);
  fill(0, 7, 133);
  quad(189, 420, 115, 420, 116, 495, 189, 495);
  popMatrix();
  popMatrix();

  //table
  fill(140);
  ellipse(310, 515, 100, 30);
  rect(260, 513, 100, 6);

  fill(150);
  ellipse(310, 510, 100, 30);
  fill(160);
  ellipse(310, 512.5, 50, 10);
  rect(300, 430, 20, 80);
  arc(310, 512, 20, 10, 0, 180);

  fill(170);
  ellipse(310, 426, 100, 15);
  rect(260, 420, 100, 6);

  fill(180);
  ellipse(310, 418, 100, 15);

  fill(0, 20);
  rect(300, 435, 5, 80);
} //Patio
function poolF(l) {
  pushMatrix();
  translate(width, 0);
  scale(-1, 1);
  background(220);
  noStroke();

  fill(230);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  fill(250);
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(200);
  rect(100, 100, 400, 300); //Wall

  //Pool
  pushMatrix();
  scale(1.3, 1.3);
  translate(-60, -105);
  fill(0, 245, 255);
  quad(100, 560, 190, 420, 410, 420, 500, 560);
  fill(0, 0, 0, 20);
  quad(190, 470, 190, 420, 410, 420, 410, 470);
  fill(0, 0, 0, 30);
  quad(190, 470, 190, 420, 100, 560, 140, 560);
  quad(410, 470, 410, 420, 500, 560, 460, 560);
  popMatrix();

  //Donut
  strokeWeight(15);
  stroke(0, 20);
  noFill();
  ellipse(320, 500, 40, 25);
  stroke(255, 200, 200);
  ellipse(320, 460, 40, 25);
  noStroke();
  fill(0, 10);
  ellipse(320, 457, 35, 20);

  //Door
  fill(54, 42, 0);
  quad(5, 140, 75, 175, 75, 435, 5, 530);
  fill(179, 174, 75);
  rect(66, 310, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);


  // When using the flashlight, switch colors to 200 and 180
  //Hole
  pushMatrix();
  translate(230, 70);
  scale(0.8, 0.7);
  rotate(10);
  if (!l) {
    fill(80);
  } else {
    fill(200);
  }
  beginShape();
  vertex(436, 402);
  vertex(468, 368);
  vertex(501, 357);
  vertex(510, 372);
  vertex(506, 446);
  vertex(540, 440);
  vertex(500, 500);
  vertex(450, 450);
  endShape(CLOSE);
  if (!l) {
    fill(20);
  } else {
    fill(180);
  }
  beginShape();
  vertex(441, 403);
  vertex(472, 371);
  vertex(502, 362);
  vertex(509, 372);
  vertex(506, 451);
  vertex(536, 445);
  vertex(500, 500);
  vertex(455, 452);
  endShape(CLOSE);
  popMatrix();

  //Light
  fill(180);
  ellipse(300, 90, 100, 50);
  fill(255, 255, 155);
  ellipse(300, 100, 70, 30);
  fill(255, 255, 155, 30);
  quad(270, 90, 330, 90, 450, 600, 150, 600);

  //Sign 
  rectMode(CENTER);
  fill(0, 20);
  rect(300, 310, 100, 105);

  fill(250);
  rect(300, 300, 100, 100);
  fill(240, 50, 50);
  rect(300, 257.5, 100, 30);
  rect(300, 342.5, 100, 30);
  popMatrix();

  rectMode(CORNER);
  textAlign(CENTER, CENTER);

  fill(0);
  textSize(15);
  text("WARNING!\n\n\n\n\nRUNNING", 300, 300);
  textSize(30);
  text("NO", 300, 300);

} //Pool
function gymF() {
  //Walls
  background(21, 26, 74);
  noStroke();

  fill(82, 82, 82);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor
  fill(6, 6, 64);
  rect(100, 100, 400, 300);

  pushMatrix();
  translate(600, 0);
  scale(-1, 1);
    pushMatrix();
    translate(-30, -55);
      //Window
      noStroke();
      fill(200);
      quad(50, 201, 115, 232, 115, 421, 50, 480);
    
      fill(82, 89, 117);
      quad(54, 207, 111, 235, 111, 419, 54, 469);
    
      fill(255, 50);
      quad(91, 224, 101, 231, 94, 433, 74, 451);
    popMatrix();
  
    //Weight rack
    function rack(y) {
      pushMatrix();
      translate(0, y);
  
      fill(90);
      rect(0, 0, 150, 10);
  
      fill(60);
      rect(0, 8, 150, 3);
  
      fill(70);
      rect(147, 0, 3, 8);
  
      fill(71, 71, 71);
      rect(0, 0, 3, 8);
  
      popMatrix();
    }
  
    //Creates the weight function
    function weight(x, y, size) {
      pushMatrix();
      translate(x, y);
      scale(size);
  
      fill(40);
      beginShape();
      vertex(9, 0);
      vertex(5, 8);
      vertex(-5, 8);
      vertex(-9, 0);
      vertex(-5, -8);
      vertex(5, -8);
      endShape();
  
      fill(80);
      beginShape();
      vertex(-9, 0);
      vertex(-5, -8);
      vertex(5, -8);
      vertex(3, -10);
      vertex(-6, -10);
      vertex(-10, -2);
      vertex(-9, 1);
      endShape();
  
      popMatrix();
    }
  
    //Creates the row of weights function
    function weights(y) {
      pushMatrix();
      translate(0, y);
  
      for (var x = 15; x < 150; x += 20) {
        weight(x, 0, 1);
      }
  
      popMatrix();
    }
    
    // background(255);
    pushMatrix();
    translate(200, 300);
    scale(1.2);
    //Painting
    fill(66, 34, 0);
    rect(-50, -75/2, 100, 75);
  
    for (var y = 0; y < 65; y++) {
      fill(lerpColor(color(188, 0, 217), color(43, 43, 181), (y+255) / 75));
      rect(-45, y-33, 90, 1);
    }
    popMatrix();
    
    // dumbell rack
    pushMatrix();
    translate(190, 340);
    scale(1.1);
      pushMatrix();
      translate(-75, 0);
        fill(65);
        rect(0, 10, 10, 61);
        rect(140, 10, 10, 61);
      
        fill(85);
        rect(3, 10, 10, 60);
        rect(137, 10, 10, 60);
        rack(10);
        weights(10);
        rack(40);
        weights(40);
      popMatrix();
    popMatrix();
  
    //Mats
    fill(142, 116, 227);
    quad(300, 442, 300, 488, 95, 488, 130, 442);
    quad(300, 501, 300, 570, 38, 570, 90, 501);
  
    function treadmill(x, y, scaleX, scaleY) {
      pushMatrix();
      translate(x, y);
      scale(scaleX, scaleY);
  
      noStroke();
      fill(168);
      quad(0, 25, 88, 25, 102, 32, 0, 32);
      rect(-10, 32, 10, -60);
  
      fill(150);
      rect(3, 19, 10, -60);
  
      fill(0);
      rect(0, 25, 89, -10);
      quad(89, 15, 89, 25, 102, 32, 102, 24);
  
      stroke(0);
      strokeWeight(5);
      line(-6, -27, 8, -39);
  
      popMatrix();
    }
  
    pushMatrix();
    translate(300, 200);
    scale(0.85);
    //Closet
      noStroke();
      fill(50);
      rect(0, 0, 200, 250);
    
      fill(75);
      rect(12.5, 10, 85, 230);
      rect(102.5, 10, 85, 230);
    
      fill(0);
      rect(85, 115, 2.5, 25);
      rect(112.5, 115, 2.5, 25);
    popMatrix();
  
    pushMatrix();
    scale(-0.5, 0.5);
    translate(-1090, 385);
      fill(54, 42, 0);
      quad(5, 140, 75, 175, 75, 435, 5, 530);
    
      //Doorknob
      pushMatrix();
      translate(-45, 20);
        fill(179, 174, 75);
        rect(66, 315, 10, 10, 5);
        fill(209, 203, 86);
        ellipse(72, 315, 7.5, 20);
      popMatrix();
    popMatrix();
    
    pushMatrix();
    translate(-50, -60);
    scale(1.1);
      treadmill(496, 454, -1.3, 1.3);
      treadmill(520, 486, -1.4, 1.4);
      treadmill(541, 521, -1.5, 1.5);
    popMatrix();
  popMatrix();
  
  textSize(12);
  fill(255);
  text("Yum Yum,\nbreakfast potatoe!\nYum Yum,\nbreakfast potatoe!", 400, 300);
} //Gym 
function constructionF() {
  function skel(x, y, s, s2) {
    pushMatrix();
    translate(x, y);
    scale(s, s2);
    noStroke();
    for (var i = 0; i < 400; i += 75) {
      rect(0, i + 100, 100, 5);
      quad(100, i + 100, 100, i + 105, 110, i + 90, 110, i + 85);

      quad(0, i + 100, 5, i + 100, 95, i + 175, 90, i + 175);
      quad(0, i + 175, 5, i + 175, 95, i + 100, 90, i + 100);

      rect(110, i + 85, 2.5, 80);
      rect(100, i + 100, 2.5, 75);
      rect(0, i + 100, 2.5, 75);

      rect(45, i + 100, 2.5, 75);

      rect(0, i + 135, 100, 2.5);
    }

    rect(10, 85, 100, 2.5);
    quad(10, 85, 15, 85, 5, 100, 0, 100);
    quad(50, 85, 55, 85, 50, 100, 45, 100);
    popMatrix();
  }

  background(156, 96, 78);

  for (var i = 0; i < 600; i++) {
    noStroke();
    fill(lerpColor(color(161, 53, 53), color(230, 192, 135), i / 600));
    rect(0, i, width, -100);
  }

  noStroke();

  for (var i = 0; i < 75; i++) {
    fill(225, 20);
    ellipse(random(0, 600), random(0, 250), random(75, 100), random(10, 25));
    ellipse(random(0, 600), random(0, 400), random(75, 100), random(10, 25));
  }

  filter(BLUR, 10);

  fill(46, 33, 1);
  rect(0, 420, 600, 200);

  for (var x = 0; x < width; x++) {
    var noiseVal = noise((100 + x) * 0.012, 100 * 0.012);
    noStroke();
    rect(x, 370 + noiseVal * 60, 2, 50);
  }

  //Crane
  fill(25);
  skel(10, -30, 0.3, 0.6);
  pushMatrix();
  rotate(-2.5);
  translate(-3, 2);
  rect(0, 22.5, 350, 5);
  rect(10, 22, 35, 10);

  stroke(25);
  noFill();
  strokeWeight(1);
  arc(195, 25, 310, 20, 0, 180);
  popMatrix();

  fill(0);
  //Buildings
  skel(20, -0, 0.8);
  skel(100, -20, 0.8);
  skel(180, 10, 0.8);
  skel(270, -50, 0.9);
  skel(0, 40, 0.7);
  skel(30, 30, 0.7);
  skel(110, 20, 0.75);
  skel(210, 40, 0.7);
  skel(300, -0, 0.8);

  fill(0);


  //Wall
  fill(150);
  rect(0, 150, 350, 300);

  fill(125);
  quad(350, 150, 360, 140, 360, 440, 350, 450);

  fill(100);
  quad(0, 150, 350, 150, 360, 140, 0, 140);

  //Signs
  fill(0, 20);
  rect(50, 215, 100, 150);
  rect(205, 215, 100, 150);

  fill(235);
  rect(45, 210, 100, 150);
  rect(200, 210, 100, 150);

  fill(200, 0, 0);
  rect(200, 210, 100, 20);
  rect(200, 345, 100, 16);

  //Nails
  fill(75);
  ellipse(95, 220, 5, 5);
  ellipse(250, 220, 5, 5);

  //Text on signs
  fill(0);
  textSize(15);
  textFont(createFont(''));
  text('NO HAT\n\n\n\n\nNO ENTRY', 95, 290);
  textSize(12.5);
  text('YOU ARE\nNOW EXITING\n\n\nMr B\'s Hotel\nParadise', 250, 290);

  strokeWeight(1);
  stroke(0);
  fill(245, 225, 0);
  arc(95, 295, 50, -50, 0, 180);
  ellipse(95, 295, 60, 20);

  fill(245, 200, 0);
  ellipse(95, 295, 60, 20);

  fill(245, 225, 0);
  noStroke();
  ellipse(95, 289, 47, 15);

  fill(245, 200, 0);
  rect(90, 285, 10, 15, 5);

  fill(0, 20);
  triangle(90, 271, 100, 271, 95, 280);

} //Contruction
function ventF() {
  background(5);
  noStroke();
  for (var i = 0; i < 100; i++) {
    fill(255 - i);
    rect(200, i * 2, 400, 2);
  }
  fill(50, 10);
  for (var i = 0; i < 500; i++) {
    rect(random(600), random(600), 200, 60);
  }
  fill(255, 5);
  for (var i = 0; i < 500; i++) {
    rect(random(600), random(600), 60, 60);
  }

  filter(BLUR, 50);

  stroke(0, 25);
  strokeWeight(1);
  fill(0, 50);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-200, 600, 850, 600, 500, 400, 100, 400); //Floor

  fill(0, 30);
  rect(100, 100, 400, 300); //Wall  

  //Passage ways 
  fill(0, 40);
  triangle(0, 400, 100, 400, 0, 465);
  triangle(600, 400, 500, 400, 600, 465);

  triangle(0, 100, 100, 100, 0, 30);
  triangle(600, 100, 500, 100, 600, 30);
} //Vent
function beaker(x, y, color) {
    pushMatrix();
    translate(x, y);
    fill(255, 100);
    rect(10, 10, 20, 25);
    triangle(10, 10, 10, 20, 4, 12.5);
    arc(20, 35, 20, 5, 0, 180);

    fill(150);
    ellipse(20, 10, 20, 5);
    stroke(150);
    strokeWeight(2);
    line(5, 12.5, 12, 10);

    noStroke();
    fill(color);
    rect(10, 25, 20, 10);
    arc(20, 35, 20, 5, 0, 180);
    ellipse(20, 25, 20, 5);
    fill(0, 50);
    ellipse(20, 25, 20, 5);
    popMatrix();
  }
function labF() {

  function potatoTesters(x, y, testC) {
    pushMatrix();
    translate(x, y);
    noStroke();
    fill(255, 25);
    rect(10, 10, 75, 175);
    ellipse(47.5, 185, 75, 10);
    ellipse(47.5, 10, 75, 10);

    fill(testC);
    rect(30, 30, 35, 130, 5);
    rect(20, 40, 55, 110, 15);

    fill(255, 50);
    quad(20, 60, 20, 70, 75, 100, 75, 80);
    quad(20, 80, 20, 85, 75, 120, 75, 110);

    noFill();
    stroke(0, 125);
    strokeWeight(10);
    arc(47.5, 180, 75, 10, 0, 180);
    arc(47.5, 10, 75, -10, 0, 180);
    stroke(50);
    arc(47.5, 172.5, 75, 10, 0, 180);
    arc(47.5, 17.5, 75, -10, 0, 180);

    fill(50);
    noStroke();
    rect(10, 10, 15, 20, 15);
    rect(10, 10, 10, 25, 5, 5, 5, 0);
    rect(70, 10, 15, 20, 15);
    rect(75, 10, 10, 25, 0, 0, 0, 5);

    rect(10, 160, 15, 20, 15);
    rect(10, 155, 10, 25, 0, 5, 5, 0);
    rect(70, 160, 15, 20, 15);
    rect(75, 155, 10, 25, 5, 0, 0, 5);
    popMatrix();
  }

  background(100);
  noStroke();
  for (var i = 0; i < 200; i++) {
    fill(255 - i);
    rect(200, i * 2, 400, 2);
  }
  fill(50, 10);
  for (var i = 0; i < 500; i++) {
    rect(random(600), random(600), 200, 60);
  }
  fill(255, 5);
  for (var i = 0; i < 500; i++) {
    rect(random(600), random(600), 60, 60);
  }

  filter(BLUR, 30);

  fill(0, 125);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(0, 110);
  rect(100, 100, 400, 300); //Wall  

  //baked potato test thingy
  potatoTesters(125, 225, color(0, 17, 66));
  potatoTesters(250, 225, color(70, 28, 87));
  potatoTesters(375, 225, color(79, 58, 22));

  //Signs
  fill(150, 75);
  rect(123, 175, 100, 30);
  rect(247, 175, 100, 30);
  rect(373, 175, 100, 30);

  textFont(createFont('monospace'));
  textSize(10);
  fill(0);
  text('Potato Mix #1', 172, 190);
  text('Potato Mix #2', 298, 190);
  text('Potato Mix #3', 422, 190);

  //Monitor
  pushMatrix();
  translate(-15, 60);
  fill(15);
  rect(30, 185, 25, 50);
  quad(50, 160, 80, 160, 110, 150, 85, 150);

  fill(25);
  rect(50, 160, 30, 100);

  fill(40);
  quad(80, 160, 110, 150, 110, 240, 80, 260);

  fill(20);
  quad(85, 165, 107.5, 157.5, 107.5, 232.5, 85, 250);
  popMatrix();

  fill(50);
  rect(100, 370, 320, 76, 1);
  fill(0, 100);
  quad(100, 445, 420, 445, 435, 472, 90, 472);

  //Table
  pushMatrix();
  translate(20, 234);
  scale(0.8, 0.5);

  fill(75);
  rect(100, 275, 400, 40);
  quad(100, 275, 150, 275, 100, 325, 50, 325);

  fill(50);
  rect(50, 325, 50, 150);
  rect(450, 310, 50, 100);

  fill(45);
  quad(100, 325, 100, 475, 110, 450, 110, 310);
  rect(110, 310, 350, 10);
  rect(450, 310, 10, 100);
  rect(450, 310, 50, 30);
  popMatrix();

  //Spilled beakers 
  pushMatrix();
  translate(100, 500);
  rotate(-60);
  beaker(0, 0, color(255, 0, 255));
  resetMatrix();
  translate(300, 540);
  rotate(-90);
  beaker(0, 0, color(0, 255, 255));
  popMatrix();
  fill(255, 0, 255, 150);
  ellipse(90, 500, 50, 20);
  ellipse(120, 505, 30, 10);

  fill(0, 255, 255, 100);
  ellipse(300, 550, 200, 60);
  ellipse(280, 530, 80, 40);
} //Secret lab
function hallMidF(l) {
  randomSeed(22);
  background(160, 145, 100);

  noStroke();

  fill(133, 121, 84);
  rect(0, 0, 600, 100); // Ceiling 
  rect(0, 400, 600, 200); //Floor

  fill(80);
  rect(254, 340, 70, 50);
  fill(100);
  if (l) {
    quad(254, 340, 264, 352, 264, 380, 254, 390);
    fill(110);
    quad(254, 340, 264, 352, 308, 352, 324, 340);
    fill(100);
    quad(324, 390, 308, 380, 308, 352, 324, 340);
    fill(110);
    quad(254, 390, 264, 375, 308, 375, 324, 390);
  } else {
    rect(259, 345, 60, 40);
    fill(80);
    rect(265, 345, 5, 40);
    rect(275, 345, 5, 40);
    rect(285, 345, 5, 40);
    rect(295, 345, 5, 40);
    rect(305, 345, 5, 40);
    rect(315, 345, 5, 40);
  }

  fill(50);
  rect(100, 200, 125, 200);
  rect(350, 200, 125, 200);

  fill(100);
  rect(105, 205, 115, 195);
  rect(355, 205, 115, 195);

  rect(275, 280, 25, 40);

  fill(0);
  rect(162.5, 205, 1, 195);
  rect(412.5, 205, 1, 195);

  fill(75);
  ellipse(287.5, 292.5, 10, 10);
  ellipse(287.5, 307.5, 10, 10);

  fill(200, 200, 0);
  quad(100, 250, 100, 300, 225, 350, 225, 300);

  fill(200, 200, 0);
  quad(350, 250, 350, 300, 475, 350, 475, 300);

  fill(0);
  textFont(createFont('helvetica'));
  textSize(15);
  pushMatrix();
  translate(162.5, 300);
  rotate(22.5);
  text('OUT OF ORDER  O', 0, 0);
  translate(232.5, -95);
  text('UT OF ORDER  OF', 0, 0);
  popMatrix();

  fill(75, 0, 0);
  rect(0, 405, 600, 400);

  fill(100, 0, 0);
  rect(0, 410, 600, 400);

  for (var i = 0; i < 60; i++) {
    stroke(0, 50);
    strokeWeight(2);
    clump(random(-200, 500), random(-70, 100));
    noStroke();
  }
} //Hallway middle (with elevators)
function hallLF() {
  randomSeed(1);

  function painting() {
      
    background(145, 170, 181);

    noStroke();
    for (var i = 0; i < 75; i++) {
      fill(225, 50);
      ellipse(random(0, 600), random(0, 150), random(75, 100), random(10, 25));
      ellipse(random(0, 600), random(0, 300), random(75, 100), random(10, 25));
    }

    filter(BLUR, 6);

    stroke(255, 15);
    noFill();
    for (var i = 0; i < 400; i += 5) {
      line(0, i, 600, i);
    }
    var cl = get(0, 0, 600, 400);

    background(54, 42, 0);
    noStroke();

    pushMatrix();
    rotate(-15);
    for (var i = -100; i < 400; i++) {
      fill(69, 53, 0);
      rect(i, random(0, 600), 1, random(-200, 600));
      fill(33, 25, 0);
      rect(i, random(0, 600), 1, random(-200, 600));
      fill(74, 56, 0);
      rect(i, random(0, 600), 1, random(-200, 600));
      fill(59, 44, 0);
      rect(i, random(0, 600), 1, random(-200, 600));
    }
    popMatrix();
    filter(BLUR, 1.5);
    var k = get(0, 0, 600, 400);

    background(0, 0);
    noStroke();
    fill(217, 234, 255, 8.33);
    for (var i = 0; i < 20; i++) {
      ellipse(random(10, 240), random(290, 390), 5, 5);
    }
    for (var i = 0; i < 40; i++) {
      ellipse(random(0, 230), random(365, 400), 10, 10);
    }
    for (var i = 0; i < 40; i++) {
      ellipse(random(20, 230), random(340, 390), 10, 10);
    }
    for (var i = 0; i < 15; i++) {
      ellipse(random(30, 220), random(350, 390), 15, 15);
    }
    for (var i = 0; i < 15; i++) {
      ellipse(random(30, 230), random(350, 390), 20, 20);
    }
    filter(BLUR, 3);

    for (var i = 0; i < 10; i++) {
      ellipse(random(0, 230), random(365, 400), 15, 15);
    }
    for (var i = 0; i < 10; i++) {
      ellipse(random(20, 230), random(340, 390), 15, 15);
    }
    for (var i = 0; i < 5; i++) {
      ellipse(random(30, 220), random(350, 390), 15, 15);
    }
    for (var i = 0; i < 5; i++) {
      ellipse(random(30, 230), random(350, 390), 20, 20);
    }

    filter(BLUR);
    for (var i = 0; i < 15; i++) {
      ellipse(random(10, 240), random(290, 390), 5, 5);
    }
    var z = get(0, 0, 400, 400);

    background(0);
    fill(255);
    beginShape();
    vertex(145, 400);
    vertex(144, 369);
    vertex(163, 313);
    vertex(176, 279);
    vertex(180, 237);
    vertex(175, 184);
    vertex(161, 111);
    vertex(143, 91);
    vertex(0, 154);
    vertex(0, 400);
    endShape(CLOSE);
    var a = get(0, 0, 400, 400);

    background(54, 42, 0);
    noStroke();

    pushMatrix();
    rotate(15);
    for (var i = -100; i < 400; i++) {
      fill(69, 53, 0);
      rect(i, random(0, 600), 1, random(-200, 600));
      fill(33, 25, 0);
      rect(i, random(0, 600), 1, random(-200, 600));
      fill(74, 56, 0);
      rect(i, random(0, 600), 1, random(-200, 600));
      fill(59, 44, 0);
      rect(i, random(0, 600), 1, random(-200, 600));
    }
    popMatrix();
    filter(BLUR, 1.5);
    var b = get(0, 0, 400, 400);

    function head(x, y, s, r) {
      pushMatrix();
      translate(x, y);
      scale(s);
      rotate(r);

      beginShape();
      vertex(6, 168);
      vertex(47, 165);
      vertex(83, 147);
      vertex(94, 120);
      vertex(112, 88);
      vertex(161, 73);
      vertex(201, 73);
      vertex(234, 95);
      vertex(237, 113);
      vertex(236, 124);
      vertex(241, 133);
      vertex(215, 131);
      vertex(212, 138);
      vertex(196, 114);
      vertex(170, 124);
      vertex(164, 133);
      vertex(148, 150);
      vertex(139, 174);
      vertex(117, 201);
      vertex(3, 257);
      endShape(CLOSE);

      popMatrix();
    }

    background(0, 0);

    fill(125);
    head(-5, 0, 0.8, 0);
    ellipse(50, 175, 50, 50);
    fill(150);
    head(0, 50, 0.95, -30);
    fill(175);
    head(0, 20, 1, -5);
    fill(200);
    head(200, 10, 0.9, 40);
    fill(225);
    head(150, 150, 0.7, 80);
    fill(250);
    head(50, 70, 1, 10);

    fill(255);
    beginShape();
    vertex(0, 380);
    vertex(20, 364);
    vertex(9, 358);
    vertex(-3, 336);
    vertex(38, 301);
    vertex(193, 241);
    vertex(0, 210);
    endShape(CLOSE);

    var c = get(0, 0, 400, 400);

    background(54, 42, 0);

    noStroke();
    for (var i = 0; i < 300; i++) {
      fill(59, 138, 55, 100);
      ellipse(random(0, 500), random(0, 400), 40, 40);
    }
    for (var i = 0; i < 400; i++) {
      fill(45, 84, 0, 50);
      ellipse(random(0, 500), random(0, 400), 25, 25);
    }
    filter(BLUR, 5);

    for (var i = 0; i < 400; i += 5) {
      stroke(0, 50, 0, 75);
      strokeWeight(i / 25);
      line(0, i + 100, 400, i);
    }

    var d = get(0, 0, 400, 400);

    background(0, 30, 255);
    for (var i = 0; i < 2700; i++) {
      noStroke();
      fill(0, random(20, 150), random(175, 255), random(100, 255));
      ellipse(random(0, 600), random(0, 350), random(10, 200), random(1, 5));
    }

    filter(BLUR, 5);
    var e = get(0, 0, width, height);

    background(255);

    for (var i = 0; i < 35; i++) {
      fill(255, 255, 255);
      ellipse(200, 300, 10 * i, 5 * i);
    }

    for (var i = 0; i < 35; i++) {
      fill(17, 47, 74);
      ellipse(200, 300, 10 * i, 5 * i);
    }

    fill(37, 44, 79);
    ellipse(300, 300, 100, 267);

    for (var i = 0; i < 20; i++) {
      noFill();
      stroke(60, 89, 158);
      strokeWeight(2);
      ellipse(random(195, 210), random(275, 330), 210, 90);
    }


    for (var i = 0; i < 20; i++) {
      stroke(205, 205, 222);
      ellipse(random(195, 210), random(275, 330), 115, 65);
    }

    for (var i = 0; i < 15; i++) {
      noStroke();
      fill(0, 28, 46);
      ellipse(200, 300, 10 * i, 5 * i);
    }

    filter(BLUR, 5);

    var f = get(0, 0, 600, 400);

    background(0);
    fill(150);
    for (var i = 0; i < 50; i++) {
      ellipse(random(190, 200), random(270, 310), random(150, 300), random(0, 125));
    }

    var g = get(0, 0, 600, 400);

    background(0, 30, 255);
    for (var i = 0; i < 2700; i++) {
      noStroke();
      fill(0, random(20, 150), random(175, 255), random(100, 255));
      ellipse(random(0, 600), random(0, 600), random(10, 200), random(50, 100));
    }

    filter(BLUR, 5);
    var h = get(0, 0, 600, 400);

    function haha() {
      fill(255, 50);
      beginShape();
      vertex(323, 225);
      vertex(326, 213);
      vertex(316, 204);
      vertex(303, 197);
      vertex(315, 183);
      vertex(315, 192);
      vertex(331, 201);
      vertex(341, 211);
      vertex(349, 203);
      vertex(351, 192);
      vertex(352, 203);
      vertex(359, 207);
      vertex(376, 207);
      vertex(376, 204);
      vertex(388, 207);
      vertex(399, 204);
      endShape(CLOSE);

      beginShape();
      vertex(321, 284);
      vertex(330, 283);
      vertex(333, 287);
      vertex(343, 285);
      vertex(357, 288);
      vertex(364, 293);
      vertex(366, 295);
      vertex(395, 292);
      vertex(424, 296);
      vertex(430, 300);
      vertex(396, 306);
      vertex(361, 303);
      vertex(335, 300);
      vertex(307, 285);
      endShape(CLOSE);

      beginShape();
      vertex(545, 297);
      vertex(553, 279);
      vertex(555, 267);
      vertex(541, 262);
      vertex(530, 272);
      vertex(536, 258);
      vertex(544, 254);
      vertex(557, 257);
      vertex(569, 267);
      vertex(574, 271);
      vertex(574, 282);
      endShape(CLOSE);

      beginShape();
      vertex(291, 258);
      vertex(286, 250);
      vertex(295, 236);
      vertex(295, 231);
      vertex(280, 246);
      vertex(272, 260);
      endShape(CLOSE);

      beginShape();
      vertex(268, 363);
      vertex(276, 348);
      vertex(266, 340);
      vertex(283, 340);
      vertex(294, 346);
      vertex(296, 359);
      endShape(CLOSE);

      beginShape();
      vertex(147, 374);
      vertex(141, 363);
      vertex(133, 344);
      vertex(142, 317);
      vertex(153, 306);
      vertex(171, 298);
      vertex(192, 306);
      vertex(170, 320);
      vertex(168, 333);
      vertex(215, 351);
      vertex(238, 370);
      endShape(CLOSE);

      beginShape();
      vertex(187, 371);
      vertex(183, 360);
      vertex(191, 343);
      vertex(213, 335);
      vertex(229, 341);
      vertex(231, 350);
      vertex(217, 347);
      vertex(207, 354);
      vertex(222, 370);
      endShape(CLOSE);

      beginShape();
      vertex(104, 376);
      vertex(96, 368);
      vertex(100, 359);
      vertex(105, 365);
      vertex(108, 370);
      vertex(115, 369);
      vertex(105, 357);
      vertex(118, 351);
      vertex(118, 357);
      vertex(121, 366);
      vertex(126, 365);
      vertex(131, 361);
      vertex(133, 367);
      vertex(145, 370);
      vertex(157, 373);
      endShape(CLOSE);

      beginShape();
      vertex(154, 373);
      vertex(146, 362);
      vertex(151, 350);
      vertex(167, 338);
      vertex(165, 351);
      vertex(172, 361);
      vertex(189, 369);
      endShape(CLOSE);
    }

    background(0, 0);
    haha();
    filter(BLUR);
    var i = get(0, 0, 600, 400);

    background(0, 0);
    fill(255);
    beginShape();
    vertex(261, 272);
    vertex(294, 255);
    vertex(305, 226);
    vertex(271, 217);
    vertex(214, 241);
    vertex(195, 235);
    vertex(210, 261);
    vertex(225, 273);
    endShape(CLOSE);

    var j = get(0, 0, 600, 400);

    function boat() {
      fill(0);
      noStroke();
      beginShape();
      vertex(222, 237);
      vertex(221, 230);
      vertex(213, 236);
      vertex(211, 238);
      vertex(216, 231);
      vertex(218, 223);
      vertex(218, 218);
      vertex(223, 218);
      vertex(225, 226);
      vertex(228, 236);
      vertex(227, 243);
      endShape(CLOSE);
      ellipse(220, 215, 10, 10);

      stroke(36, 28, 0);
      strokeWeight(2);
      line(245, 180, 265, 250);

      image(k, 0, 0);

      noStroke();
      fill(225, 200);
      beginShape();
      vertex(224, 217);
      vertex(251, 200);
      vertex(280, 202);
      vertex(285, 206);
      vertex(275, 171);
      vertex(259, 149);
      vertex(232, 146);
      vertex(219, 162);
      vertex(214, 174);
      endShape(CLOSE);
    }
    //}

    b.mask(a);
    d.mask(c);
    f.mask(g);
    h.mask(i);
    k.mask(j);

    image(cl, 0, 0);

    for (var x = 0; x < 100; x++) {
      var noiseVal = noise((x) * 0.02, 0.02);
      noStroke();
      fill(31, 16, 0);
      rect(x, 0 + noiseVal * 150, 1, 200);
      rect(x + 100, 50 + noiseVal * 150, 1, 200);
      rect(x + 150, 60 + noiseVal * 150, 1, 200);
      rect(x + 200, 90 + noiseVal * 150, 1, 200);
      rect(x + 250, 100 + noiseVal * 150, 1, 200);
      rect(x + 275, 110 + noiseVal * 150, 1, 200);
      rect(x + 300, 120 + noiseVal * 150, 1, 200);
    }

    image(e, 0, 200, 600, 200);

    image(b, 0, 0);

    fill(0, 50);
    beginShape();
    vertex(149, 303);
    vertex(141, 327);
    vertex(131, 360);
    vertex(126, 382);
    vertex(134, 297);
    vertex(158, 275);
    endShape(CLOSE);

    beginShape();
    vertex(178, 250);
    vertex(177, 282);
    vertex(143, 369);
    vertex(143, 370);
    vertex(143, 398);
    vertex(108, 398);
    vertex(100, 358);
    vertex(98, 329);
    vertex(115, 327);
    vertex(120, 303);
    vertex(122, 289);
    vertex(166, 249);
    endShape(CLOSE);

    fill(0, 125);
    beginShape();
    vertex(118, 323);
    vertex(108, 349);
    vertex(120, 383);
    vertex(112, 354);
    endShape(CLOSE);

    fill(0, 200);
    beginShape();
    vertex(18, 347);
    vertex(40, 340);
    vertex(61, 335);
    vertex(87, 345);
    vertex(60, 353);
    vertex(40, 356);
    endShape(CLOSE);

    fill(0, 100);
    beginShape();
    vertex(25, 348);
    vertex(51, 363);
    vertex(84, 349);
    endShape(CLOSE);

    beginShape();
    vertex(0, 331);
    vertex(18, 324);
    vertex(32, 315);
    vertex(39, 287);
    vertex(45, 273);
    vertex(59, 250);
    vertex(0, 251);
    endShape(CLOSE);

    fill(0, 75);
    beginShape();
    vertex(20, 348);
    vertex(21, 356);
    vertex(28, 366);
    vertex(27, 377);
    vertex(39, 389);
    vertex(52, 397);
    vertex(60, 393);
    vertex(70, 396);
    vertex(88, 369);
    vertex(86, 348);
    vertex(84, 348);
    endShape(CLOSE);

    beginShape();
    vertex(135, 298);
    vertex(115, 330);
    vertex(112, 351);
    vertex(119, 377);
    vertex(130, 369);
    endShape(CLOSE);

    pushMatrix();
    rotate(sin(frameCount * -5) * 2);
    translate(sin(frameCount * -5) * 2 - 10, sin(frameCount * -5) * 5);
    fill(0);
    head(-5, 0, 0.8, 0);
    head(0, 50, 0.95, -30);
    head(0, 20, 1, -5);
    head(200, 10, 0.9, 40);
    head(150, 150, 0.7, 80);
    head(50, 70, 1, 10);

    image(d, 0, 0);

    fill(0);
    ellipse(255, 220, 5, 7.5);
    ellipse(295, 215, 5, 6);
    ellipse(235, 110, 5, 7.5);
    ellipse(240, 35, 5, 4);
    fill(200, 0, 0, 150);
    ellipse(255, 220, 5.5, 3);
    ellipse(295, 215, 4, 3);
    ellipse(235, 110, 5.5, 3);
    ellipse(240, 35, 2, 3);

    fill(170);
    triangle(260, 242, 256, 241, 256, 247.5);
    triangle(285, 237.5, 287, 240, 270, 237.5);
    triangle(245, 132, 249, 132, 247.5, 142.5);
    triangle(255, 50, 260, 47.5, 247.5, 60);

    noFill();
    strokeWeight(1.25);
    stroke(0);
    arc(85, 322.5, 20, 10, 80, 150);
    arc(85, 317.5, 10, 10, 80, 150);

    popMatrix();

    pushMatrix();
    translate(-10 - sin(frameCount * 3) * 1, 100 + sin(frameCount * 4) * 1);
    rotate(sin(frameCount * 3) * 1);
    boat();
    popMatrix();

    noStroke();
    fill(150, 200, 255, 100);
    pushMatrix();
    translate(0 + sin(frameCount * 5) * 3, 5 + sin(frameCount * 5) * 2);
    image(i, 0, 0);
    image(h, 0, 0);
    popMatrix();

    image(b, 0, 230, 150, 105);
    image(b, 39, 200, 100, 130);
    image(b, 75, 260, 50, 50);

    fill(0, 30, 255, 150);
    rect(0, 375, 600, 50, -15);

    pushMatrix();
    translate(452.5, 260);
    scale(1.75, 0.4);
    rotate(frameCount * 2);
    stroke(0, 38, 64, 25);
    strokeWeight(5);
    for (var i = 0; i < 360; i += 360 / 15) {
      var px = 0,
        py = 0;
      for (var k = 0; k <= 100; k += 10) {
        var x2 = cos(i + map(k, 0, 100, 0, frameCount)) * k;
        var y2 = sin(i + map(k, 0, 100, 0, frameCount)) * k;
        line(px, py, x2, y2);
        px = x2;
        py = y2;
      }
    }
    popMatrix();

    image(f, 275, 100, 550, 200);
    image(z, 0, 0);
    image(z, 0, 0);
    image(z, 0, 0);
    image(z, 305, -130, 500, 400);

    pushMatrix();
    translate(452.5, 240);
    scale(1.5, 0.5);
    rotate(frameCount);
    stroke(193, 216, 232, 10);
    strokeWeight(2.5);
    for (var i = 0; i < 360; i += 360 / 15) {
      var px = 0,
        py = 0;
      for (var k = 0; k <= 100; k += 10) {
        var x2 = cos(i + map(k, 0, 100, 0, frameCount)) * k;
        var y2 = sin(i + map(k, 0, 100, 0, frameCount)) * k;
        line(px, py, x2, y2);
        px = x2;
        py = y2;
      }
    }
    popMatrix();
    pushMatrix();
  }
  background(0, 0);
  painting();
  var paint = get(0, 0, 600, 400);

  textAlign(CENTER, CENTER);

  background(160, 145, 100);

  noStroke();

  fill(133, 121, 84);
  quad(-50, 0, 650, 0, 600, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 600, 400, 100, 400); //Floor

  fill(75, 0, 0);
  quad(-40, 600, 650, 600, 600, 405, 105, 405);

  fill(100, 0, 0);
  quad(-30, 600, 650, 600, 600, 410, 110, 410);

  for (var i = 0; i < 30; i++) {
    stroke(0, 50);
    strokeWeight(2);
    clump(random(-100, 500), random(0, 100));
    clump(random(-50, 500), random(-10, -70));
    noStroke();
  }

  fill(122, 110, 77);
  rect(100, 100, 500, 300); //Wall

  //Door
  fill(23, 18, 0);
  rect(0, 140, 5, 390);
  fill(54, 42, 0);
  quad(5, 140, 75, 175, 75, 435, 5, 530);

  //Frame
  rect(150, 150, 400, 200);

  //Doorknob 
  fill(179, 174, 75);
  rect(66, 310, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);

  image(paint, 160, 160, 380, 180);
  fill(0, 50);
  rect(160, 160, 380, 180);

  noFill();
  stroke(0);
  strokeWeight(1);
  arc(350, 150, 25, -10, 0, 180);

  fill(0);
  noStroke();
  ellipse(350, 145, 5, 5);
} //Hallway left
function hallRF() {
  randomSeed(32);

  function painting2() {

    background(154, 236, 252);

    noStroke();

    fill(255, 255, 255, 250);
    triangle(300 - 50, 200, 300 + 220, 200, 300 + 170, 200 - 20);
    ellipse(400, 195 - 13, 50, 30);
    ellipse(450, 195 - 13, 50, 30);
    ellipse(440, 200 - 13, 50, 20);
    ellipse(425, 195 - 20, 50, 40);
    triangle(300, 200, 400, 200, 390, 180);

    triangle(100 - 50, 100, 100 + 220, 100, 100 + 170, 100 - 20);
    ellipse(200, 85, 50, 30);
    ellipse(250, 95 - 13, 50, 30);
    ellipse(240, 100 - 13, 50, 25);
    ellipse(225, 100 - 20, 50, 40);
    triangle(200, 100, 300, 100, 190, 80);

    fill(92, 171, 255);
    rect(300, 360, 325, 50);

    fill(112, 112, 112, 25);
    rect(125, 110, 75, 25);

    fill(0, 0, 0, 15);
    rect(165, 110, 35, 25);

    fill(255, 0, 0);
    rect(125, 135, 75, 40);
    rect(125, 105, 75, 5);
    rect(125, 110, 2.5, 40);
    rect(197, 110, 2.5, 40);
    rect(145, 110, 5, 40);
    rect(175, 110, 5, 40);

    fill(235, 35, 35);
    triangle(205, 105, 120, 105, 160, 75);
    rect(152.5, 65, 10, 26);
    triangle(150, 65, 165, 65, 160, 57.5);

    fill(222, 0, 0);
    triangle(205, 105, 150, 105, 160, 75);
    rect(160, 65, 10, 26);
    fill(224, 0, 0);
    rect(125, 105, 50, 5);
    triangle(172.5, 65, 165, 65, 160, 57.5);

    fill(204, 0, 0);
    rect(150, 105, 50, 5);

    fill(227, 227, 227);
    quad(110, 350, 125, 175, 200, 175, 215, 350);
    fill(240, 240, 240);
    rect(100, 165, 125, 10);

    fill(242, 242, 242);
    quad(80, 300, 130, 280, 130, 370, 80, 360);

    fill(0, 0, 0, 20);
    quad(80, 300, 120, 280, 140, 300, 80, 305);
    triangle(105, 385, 130, 304, 100, 302.5);
    rect(80, 305, 5, 50);

    fill(0, 0, 0, 10);
    triangle(85, 306, 100, 302, 85, 360);

    fill(240, 240, 240);
    beginShape();
    vertex(110, 350);
    vertex(145, 350);
    vertex(145, 200);
    vertex(135, 175);
    vertex(112.5, 175);
    vertex(122.5, 200);
    endShape();
    fill(250, 250, 250);
    rect(100, 165, 35, 10);

    fill(219, 219, 219);
    beginShape();
    vertex(235 - 50, 350);
    vertex(266 - 50, 350);
    vertex(255 - 50, 200);
    vertex(265 - 50, 175);
    vertex(245 - 50, 175);
    vertex(235 - 50, 200);
    endShape();
    fill(227, 227, 227);
    rect(195, 165, 30, 10);

    fill(0, 0, 0, 10);
    quad(122.5, 200, 112.5, 175, 212.5, 175, 205, 200);
    quad(120, 180, 112.5, 175, 212.5, 175, 205, 180);


    fill(112, 112, 112);
    rect(100, 140, 125, 3.5);

    fill(255, 255, 255, 25);
    rect(100, 140.5, 125, 1);

    fill(255, 255, 255);
    rect(102.5, 140, 5, 25);
    rect(130, 140, 5, 25);
    fill(230, 225, 230);
    rect(160, 140, 5, 25);
    rect(190, 140, 5, 25);
    fill(204, 204, 204);
    rect(217.5, 140, 5, 25);

    fill(219, 219, 219);
    rect(145, 350, 40, 10);
    fill(235, 235, 235);
    rect(145, 340, 40, 10);
    fill(230, 230, 230);
    quad(110, 350, 145, 350, 145, 360, 105, 360);
    fill(235, 235, 235);
    rect(110, 340, 34, 10);
    fill(209, 207, 207);
    quad(185, 350, 215, 350, 220, 360, 185, 360);
    fill(227, 227, 227);
    rect(185, 340, 30, 10);

    fill(158, 138, 120);
    rect(100, 370, 170, 100);

    fill(171, 145, 127);
    beginShape();
    vertex(110, 360);
    vertex(130, 355);
    vertex(150, 360);
    vertex(170, 360);
    vertex(250, 365);
    vertex(240, 375);
    vertex(239, 380);
    vertex(165, 388);
    vertex(100, 380);
    endShape();

    fill(189, 165, 147);
    translate(0, -5);
    beginShape();
    vertex(110, 360);
    vertex(130, 355);
    vertex(150, 360);
    vertex(170, 360);
    vertex(250, 365);
    vertex(240, 375);
    vertex(239, 380);
    vertex(165, 388);
    vertex(100, 380);
    endShape();

    fill(148, 119, 100);
    beginShape();
    vertex(247.5, 370);
    vertex(240, 380);
    vertex(237.5, 390);
    vertex(275, 410);
    vertex(400, 410);
    vertex(405, 407.5);
    vertex(400, 400);
    endShape();

    fill(176, 155, 141);
    translate(0, -5);
    beginShape();
    vertex(297.5, 370);
    vertex(290, 365);
    vertex(247.5, 370);
    vertex(230, 380);
    vertex(237.5, 390);
    vertex(275, 410);
    vertex(400, 410);
    vertex(405, 407.5);
    vertex(400, 400);
    endShape();

    translate(-5, 10);
    fill(143, 133, 113);
    beginShape();
    vertex(0, 400);
    vertex(10, 375);
    vertex(40, 350);
    vertex(100, 355);
    vertex(150, 370);
    vertex(165, 385);
    vertex(190, 400);
    endShape();

    fill(161, 132, 132);
    triangle(605, 320, 620, 365, 475, 335);
    triangle(305, 360, 420, 360, 440, 325);
    fill(140, 115, 115);
    triangle(700, 360, 525, 360, 605, 320);
    fill(150, 120, 120);
    triangle(605, 360, 420, 360, 440, 325);

    fill(11, 170, 214);
    rect(165, 230, 10, 20);
    rect(165, 265, 10, 20);
    rect(165, 300, 10, 20);

    fill(255, 255, 255, 100);
    quad(172.5, 230, 175, 230, 175, 250, 167.5, 250);
    quad(172.5, 265, 175, 265, 175, 285, 167.5, 285);
    quad(172.5, 300, 175, 300, 175, 320, 167.5, 320);

    fill(217, 217, 217);
    rect(164.5, 235, 10, 1.25);
    rect(164.5, 242.5, 10, 1.25);
    rect(164.5, 270, 10, 1.25);
    rect(164.5, 277.5, 10, 1.25);
    rect(164.5, 315, 10, 1.25);
    rect(164.5, 305, 10, 1.25);

    translate(0, 1);
    stroke(173, 173, 173);
    strokeCap(SQUARE);
    strokeWeight(2);
    line(161, 228, 168.5, 222.5);
    line(178, 228, 168.5, 222.5);

    line(161, 268 - 5, 168.5, 262.5 - 5);
    line(178, 268 - 5, 168.5, 262.5 - 5);

    strokeWeight(4);
    line(119, 285, 80, 300);

    strokeWeight(2);
    line(161, 298, 168.5, 292.5);
    line(178, 298, 168.5, 292.5);

    translate(0, -1);
    stroke(245, 245, 245);
    strokeCap(SQUARE);
    strokeWeight(2);
    line(161, 228, 168.5, 222.5);
    line(178, 228, 168.5, 222.5);

    strokeWeight(4);
    line(120, 285, 80, 300);

    strokeWeight(2);
    line(161, 268 - 5, 168.5, 262.5 - 5);
    line(178, 268 - 5, 168.5, 262.5 - 5);

    line(161, 298, 168.5, 292.5);
    line(178, 298, 168.5, 292.5);

    stroke(154, 236, 252, 100);
    line(575, 370, 475, 370);
    line(425, 390, 500, 390);

    noStroke();
    fill(154, 236, 252, 100);
    quad(300, 360, 400, 360, 425, 370, 340, 370);
    triangle(360, 377.5, 340, 370, 395, 377.5);


  }
  background(0, 0);
  painting2();
  var paint2 = get(0, 0, 600, 400);

  textAlign(CENTER, CENTER);

  background(160, 145, 100);

  pushMatrix();
  scale(-1, 1);
  translate(-600, 0);
  noStroke();

  fill(133, 121, 84);
  quad(-50, 0, 650, 0, 600, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 600, 400, 100, 400); //Floor

  //Rug
  fill(75, 0, 0);
  quad(-40, 600, 650, 600, 600, 405, 105, 405);

  fill(100, 0, 0);
  quad(-30, 600, 650, 600, 600, 410, 110, 410);

  for (var i = 0; i < 30; i++) {
    stroke(0, 50);
    strokeWeight(2);
    clump(random(-100, 500), random(0, 100));
    clump(random(-50, 500), random(-10, -70));
    noStroke();
  }

  fill(122, 110, 77);
  rect(100, 100, 500, 300); //Wall

  //Door
  fill(23, 18, 0);
  rect(0, 140, 5, 390);
  fill(54, 42, 0);
  quad(5, 140, 75, 175, 75, 435, 5, 530);

  //Frame
  rect(150, 150, 400, 200);

  //Doorknob 
  pushMatrix();
  translate(-45, 20);
  fill(179, 174, 75);
  rect(66, 310, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);
  popMatrix();

  image(paint2, 160, 160, 380, 180);
  fill(0, 50);
  rect(160, 160, 380, 180);

  noFill();
  stroke(0);
  strokeWeight(1);
  arc(350, 150, 25, -10, 0, 180);

  fill(0);
  noStroke();
  ellipse(350, 145, 5, 5);
  popMatrix();
} //Hallway right
function cellarF(d) {
  function leg(x, y, s, t) {
    pushMatrix();
    translate(x, y);
    scale(s);
    if (!t) {
      fill(117, 70, 0);
    } else {
      fill(133, 80, 0);
    }

    quad(275, 300, 285, 305, 285, 200, 275, 200);

    fill(79, 47, 0);
    quad(295, 300, 285, 305, 285, 200, 295, 200);
    popMatrix();

  }

  background(100);
  noStroke();
  rectMode(CORNER);
  for (var i = 0; i < 200; i++) {
    fill(255 - i);
    rect(200, i * 2, 400, 2);
  }
  fill(50, 10);
  for (var i = 0; i < 500; i++) {
    rect(random(600), random(600), 200, 60);
  }
  fill(255, 5);
  for (var i = 0; i < 500; i++) {
    rect(random(600), random(600), 60, 60);
  }

  filter(BLUR, 30);

  fill(0, 125);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(0, 110);
  rect(100, 100, 400, 300); //Wall  

  if (!d) {
    for (var i = 0; i < 300; i += 5) {
      rect(100, i + 100, 400, 1);
    }
  }
  else {
    for (var i = 0; i < 75; i += 5) {
      rect(100, i + 100, 400, 1);
    }

    fill(0, 50);
    rect(100, 175, 400, 225);
    rect(100, 175, 400, 5);

    pushMatrix();
    translate(-20, 150);
    scale(0.75);
    noStroke();
    leg(35, 45, 0.8, false); // chair leg #1
    leg(80, 25, 0.8, false); // chair leg #2
    leg(110, 28, 0.8, false); // chair leg #3
    leg(70, 55, 0.8, false); // chair leg #4

    fill(117, 70, 0);
    quad(300, 175, 250, 211, 295, 235, 350, 190); //seat

    fill(97, 58, 0);
    quad(300, 230, 300, 245, 250, 225, 250, 210); //seat side
    quad(300, 245, 300, 229, 350, 190, 350, 205); //seat side #2

    popMatrix();
  }

  fill(80, 50, 0);
  quad(100, 396, 150, 396, 100, 510, 18, 510);
  quad(19, 505, 82, 500, 100, 510, 18, 510);
  quad(150, 390, 150, 396, 100, 510, 18, 510);

  fill(97, 60, 0);
  quad(100, 390, 150, 390, 98, 505, 18, 505);

  rectMode(CENTER);
  fill(107, 77, 0);
  ellipse(71, 400, 20, 50);
  rect(95, 400, 50, 50);
  fill(92, 60, 0);
  ellipse(122, 400, 20, 50);

  fill(117, 85, 2);
  ellipse(71 - 20, 400 + 30, 22 + 3, 50 + 3);
  rect(95 - 20, 400 + 30, 50 + 3, 50 + 3);
  fill(105, 67, 0);
  ellipse(122 - 20, 400 + 30, 22 + 3, 50 + 3);

  fill(115, 84, 6);
  ellipse(71 - 18, 400 - 23, 22 + 3, 50 + 3);
  rect(95 - 18, 400 - 23, 50 + 3, 50 + 3);
  fill(97, 62, 1);
  ellipse(122 - 18, 400 - 23, 22 + 3, 50 + 3);

  fill(128, 92, 3);
  ellipse(71 - 45, 400 + 65, 24 + 6, 50 + 6);
  rect(95 - 45, 400 + 65, 50 + 6, 50 + 6);
  fill(115, 73, 0);
  ellipse(122 - 45, 400 + 65, 24 + 6, 50 + 6);

  fill(125, 88, 1);
  ellipse(71 - 45, 400 + 10, 24 + 6, 50 + 6);
  rect(95 - 45, 400 + 10, 50 + 6, 50 + 6);
  fill(107, 69, 2);
  ellipse(122 - 45, 400 + 10, 24 + 6, 50 + 6);

  strokeCap(SQUARE);
  noFill();
  stroke(160);
  strokeWeight(5);
  arc(126, 413, 20, 20, -90, 0);
  ellipse(126, 400, 5, 5);
  arc(126 - 15, 413 - 20, 20, 20, -90, 0);
  ellipse(126 - 15, 400 - 20, 5, 5);
  stroke(165);
  arc(106, 447, 20, 20, -90, 0);
  ellipse(105, 434, 5, 5);
  arc(106 - 20, 447 - 20, 20, 20, -90, 0);
  ellipse(105 - 20, 434 - 20, 5, 5);
  stroke(170);
  arc(86, 481, 20, 20, -90, 0);
  ellipse(87, 468, 5, 5);

  strokeCap(ROUND);
  noStroke();

  fill(94, 72, 0);
  rect(400, 400, 150, 100);
  fill(112, 86, 0);
  rect(465, 400, 20, 100);
  fill(102, 80, 9);
  rect(400, 352, 170, 10);

  //register
  fill(130);
  rect(400, 342, 60, 10);
  fill(150);
  rect(400, 317, 40, 40);

  rectMode(CORNER);

  fill(0, 25);
  triangle(420, 337.5, 380, 295, 380, 337.5);
  rect(325, 357.5, 150, 10);

  pushMatrix();
  translate(-50, 250);

  noStroke();

  leg(35, 45, 0.8, false); // chair leg #1
  leg(80, 25, 0.8, false); // chair leg #2
  leg(110, 28, 0.8, false); // chair leg #3
  leg(70, 55, 0.8, false); // chair leg #4

  fill(117, 70, 0);
  quad(300, 175, 250, 211, 295, 235, 350, 190); //seat

  fill(97, 58, 0);
  quad(300, 230, 300, 245, 250, 225, 250, 210); //seat side
  quad(300, 245, 300, 229, 350, 190, 350, 205); //seat side #2

  popMatrix();
} //Cellar
function lobbyF() {
  // Room
  background(160, 145, 100);

  noStroke();

  fill(133, 121, 84);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(122, 110, 77);
  rect(100, 100, 400, 300); //Wall

  rectMode(CENTER);

  // Oh look it's a rug
  fill(75, 0, 0);
  quad(-40, 600, 650, 600, 500, 405, 105, 405);

  fill(100, 0, 0);
  quad(-30, 600, 635, 600, 495, 410, 110, 410);

  for (var i = 0; i < 15; i++) {
    stroke(0, 50);
    strokeWeight(2);
    clump(random(-100, 400), random(0, 100));
    clump(random(-50, 350), random(-10, -70));
    noStroke();
  }

  pushMatrix();
  scale(1.75, 1.25);
  translate(-120, -80);
  // Desk
  fill(110, 70, 0);
  rect(250, 380, 100, 60);
  fill(122, 87, 0);
  rect(290, 380, 20, 60);
  fill(138, 90, 0);
  rect(250, 350, 110, 10);
  fill(0, 20);
  rect(250, 357.5, 100, 5);
  rect(250, 415, 120, 10);
  rect(346, 415, 55, 35);

  // Mic
  noFill();
  stroke(97, 97, 97);
  strokeWeight(5);
  arc(250, 343, 22, 50, -90, 0);
  noStroke();
  fill(0);
  ellipse(244, 318, 10, 7);
  popMatrix();

  // Doors
  //Door
  pushMatrix();
  scale(0.8);
  translate(20, 105);
  fill(54, 42, 0);
  quad(5, 140, 75, 175, 75, 435, 5, 530);

  //Doorknob
  fill(179, 174, 75);
  rect(66, 315, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);
  popMatrix();

  //Door 2
  pushMatrix();
  scale(-0.5, 0.5);
  translate(-1080, 375);
  fill(54, 42, 0);
  quad(5, 140, 75, 175, 75, 435, 5, 530);

  //Doorknob
  pushMatrix();
  translate(-45, 20);
  fill(179, 174, 75);
  rect(66, 315, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);
  popMatrix();
  popMatrix();

  //Door 3
  pushMatrix();
  scale(-0.8, 0.8);
  translate(-750, 137.5);
  fill(54, 42, 0);
  quad(5, 140, 75, 175, 75, 435, 5, 530);

  //Doorknob
  pushMatrix();
  translate(-45, 20);
  fill(179, 174, 75);
  rect(66, 315, 10, 10, 5);
  fill(209, 203, 86);
  ellipse(72, 315, 7.5, 20);
  popMatrix();
  popMatrix();

  //Vending machine
  pushMatrix();
  scale(1.2);
  translate(-25, -67.5);
  fill(100);
  rect(355, 330, 75, 160);
  fill(122, 122, 122);
  rect(387, 330, 10, 150);

  for (var i = 0; i < 100; i += 20) {
    fill(0);
    rect(345, i + 270, 45, 2);

    rect(random(330, 360), random(270, 355), 5, 10);
    rect(random(330, 360), random(270, 350), 10, 15);
    ellipse(random(330, 360), random(270, 355), 10, 10);
  }

  fill(130, 215, 224, 175);
  rect(345, 310, 45, 100);
  fill(120);
  rect(350, 380, 50, 20);
  fill(100);
  rect(350, 387, 50, 5);

  textAlign(CENTER, CENTER);
  fill(232, 254, 255);
  textSize(15);
  text("$1", 345, 300);
  // Put candy bar under the text pls
  fill(150, 0, 150);
  triangle(345, 320, 332.5, 315, 332.5, 325);
  triangle(345, 320, 357.5, 315, 357.5, 325);
  fill(200, 0, 200);
  ellipse(345, 320, 15, 10);
  popMatrix();

  // Last and certainly least, the chair stack...

  //Sign
  fill(200);
  rect(225, 250, 125, 50);
  fill(25);
  textSize(12);
  textFont(createFont('cursive'));
  text('Mr B\'s Hotel Paradise', 225, 250);
  fill(0, 20);
  text('Mr B\'s Hotel Paradise', 225, 254);

  fill(0, 150);
  textFont(createFont('times new roman'));
  textSize(15);
  text('CHECK-IN', 225, 375);

  noStroke();
  //Lamp
  fill(25);
  arc(300, 125, 150, 25, 1, 180);

  for (var i = 0; i < 50; i++) {
    fill(255, 2);
    ellipse(300, 220, i * 5, i * 5);
  }

  for (var i = 0; i < 50; i++) {
    fill(255, 10);
    ellipse(300, 120, i, i);
  }

  quad(250, 125, 350, 125, 600, 600, 0, 600);

  fill(0);
  quad(250, 75, 225, 125, 375, 125, 350, 75);
} //Lobby
function alcoveF() {
  background(102, 78, 43);
  noStroke();

  //Wooden texture
  for (var i = -100; i < 200; i++) {
    fill(69, 53, 0);
    rect(i, random(0, 600), random(100, 500), 1);
    fill(33, 25, 0);
    rect(i, random(0, 600), random(100, 500), 1);
    fill(74, 56, 0);
    rect(i, random(0, 600), random(100, 500), 1);
    fill(59, 44, 0);
    rect(i, random(0, 600), random(100, 500), 1);
  }

  filter(BLUR, 5); //blur wood to make it look smoother

  fill(0, 25);
  rect(0, 0, 600, 600);

  fill(0, 75);
  quad(-50, 0, 650, 0, 500, 100, 100, 100); // Ceiling 
  quad(-50, 600, 650, 600, 500, 400, 100, 400); //Floor

  fill(0, 100);
  rect(100, 100, 400, 300); //Wall

  //Shelves and shadows
  fill(0, 50);
  rect(100, 200, 200, 15);
  rect(100, 250, 200, 15);
  rect(100, 300, 200, 15);

  quad(100, 210, 300, 210, 250, 250, 100, 250);
  quad(100, 260, 300, 260, 250, 300, 100, 300);
  quad(100, 310, 300, 310, 200, 400, 100, 400);

  fill(0, 100);
  quad(100, 200, 100, 400, 0, 532.5, 0, 360);

  fill(48, 35, 0);
  quad(100, 200, 300, 200, 280, 185, 100, 185);
  quad(100, 250, 300, 250, 280, 235, 100, 235);
  quad(100, 300, 300, 300, 280, 285, 100, 285);

  beginShape();
  vertex(100, 200);
  vertex(100, 185);
  vertex(70, 185);
  vertex(-20, 265);
  vertex(-20, 340);
  endShape();

  beginShape();
  vertex(100, 250);
  vertex(100, 235);
  vertex(70, 235);
  vertex(-20, 315);
  vertex(-20, 390);
  endShape();

  beginShape();
  vertex(100, 300);
  vertex(100, 285);
  vertex(70, 285);
  vertex(-10, 365);
  vertex(-10, 440);
  endShape();

  fill(31, 23, 0);
  rect(100, 200, 200, 10);
  rect(100, 250, 200, 10);
  rect(100, 300, 200, 10);

  quad(100, 200, 100, 210, -20, 350, -20, 340);
  quad(100, 250, 100, 260, -20, 400, -20, 390);
  quad(100, 300, 100, 310, -10, 450, -10, 440);

  // Cage
  fill(0);
  quad(350, 420, 500, 420, 470, 450, 320, 450);

  noStroke();
  fill(0);
  translate(0, 5.5);
  ellipse(0, 0, 5, 5);
  translate(-1.5, 0);
  rect(0, 0, 2.5, 6);
  popMatrix();

  for (var i = 0; i < 190; i += 10) {
    fill(random(0, 175), random(0, 50), random(0, 25));
    rect(i + 105, 140, 10, 50);
    fill(random(0, 150), random(0, 50), random(0, 25));
    rect(i / 2 + 105, 215, 10, 25);
    fill(random(0, 125), random(0, 50), random(0, 25));
    rect(i / 1.2 + 105, 260, 10, 30);
  }

  stroke(0);
  strokeWeight(7.5);
  fill(50, 57, 71);
  quad(510, 180, 590, 140, 590, 360, 510, 310); // Window

  // Window bars
  line(545, 330, 545, 167);
  line(515, 245, 585, 250);

  noStroke();

  // Window Sill
  fill(54, 37, 0);
  quad(595, 365, 510, 310, 495, 310, 580, 365); //Top
  fill(36, 27, 0);
  rect(580, 365, 14, 5); // Side (smaller)
  quad(495, 315, 495, 310, 580, 365, 580, 370); // Side (longer)

  //Carpet
  pushMatrix();
  scale(0.9, 1);
  translate(10, -12.5);
  noStroke();
  fill(60, 0, 0);
  quad(370, 585, 312, 420, 110, 420, 0, 585);
  fill(45, 0, 0);
  quad(350, 565, 305, 425, 115, 425, 30, 565);

  stroke(20, 0, 0);
  strokeWeight(1);

  clump(0, 0);
  clump(50, 20);
  clump(-10, 30);
  clump(30, 11);
  clump(133, -44);
  clump(94, -22);
  clump(-69, 55);
  clump(-51, 24);
  clump(22, -29);
  clump(134, -3);
  clump(175, 39);

  popMatrix();
  noStroke();

  //Highlight
  fill(255, 10);
  beginShape();
  vertex(600, 600);
  vertex(-50, 600);
  vertex(100, 400);
  vertex(500, 180);
  vertex(585, 140);
  endShape();
} //Alcove

/**PROP ART**/
function alert(x, y) {
  pushMatrix();
  translate(x, y);
  noStroke();
  fill(100, 0, 0);
  rect(0, 0, 50, 50, 20);

  fill(200, 0, 0);
  rect(5, 5, 40, 40, 15);

  fill(255, 255, 255);
  rect(21, 11, 7.5, 15);
  ellipse(25, 35, 7.5, 7.5);
  popMatrix();
} // Exclamation over red box thing
function hand() {
  strokeWeight(10);
  stroke(158, 138, 97);
  line(46, 300, 25, 290);
  line(0, 329, 10, 305);

  stroke(158, 135, 90);
  line(10, 305, 25, 290);

  stroke(163, 140, 95);
  line(35, 300, 10, 305);
  line(35, 300, 40, 310);
  line(0, 330, 10, 305);

  strokeWeight(20);
  stroke(166, 142, 98);
  line(-10, 360, 10, 320);

  strokeWeight(10);
  stroke(168, 145, 96);
  line(35, 305, 10, 310);
  line(35, 305, 40, 315);
  line(0, 330, 10, 310);

  stroke(173, 149, 102);
  line(35, 310, 10, 315);
  line(35, 315, 20, 322.5);
  line(-10, 360, 10, 315);
  noStroke();
} //Hand
function clothes(x, y, scaleX, scaleY, rotation) {
  //Inspiration: https://www.kindpng.com/picc/m/57-575153_collection-of-folded-transparent-background-folded-clothes-clipart.png
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(100);
  noStroke();
  rect(0, 0, 50, 50, 15);

  fill(0, 0, 255);
  rect(-5, -5, 50, 50, 15);

  fill(200);
  rect(-3, -13, 50, 50, 15);

  fill(150);
  quad(9, -15, 3, -11, 17, 4, 22, -6);
  quad(37, -15, 43, -11, 30, 4, 22, -6);

  fill(100);
  ellipse(23, 4, 5, 5);
  ellipse(30, -3, 5, 5);
  ellipse(23, 12, 5, 5);
  ellipse(23, 21, 5, 5);
  ellipse(23, 30, 5, 5);

  stroke(150);
  line(28, 2, 28, 36);

  popMatrix();
} // stack of clothes
function hammer(x, y, scaleX, scaleY, rotation) {
  //Inspiration: Just look up cartoon hammer, the link I tried to copy had 5,475 characters, so I skipped copying it here.
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(130, 87, 0);
  noStroke();
  rect(-4, 8, 10, 50, 10);

  fill(125);
  beginShape();
  bezier(-6, -9, 1, -10, 9, -13, 18, -1);
  vertex(-6, -9);
  vertex(-8, -7);
  vertex(-10, -7);
  vertex(-12, -9);
  vertex(-18, -9);
  vertex(-18, 1);
  vertex(-12, 1);
  vertex(-10, -1);
  vertex(-8, -1);
  vertex(-6, 1);
  vertex(-4, 1);
  vertex(-3, 10);
  vertex(4, 10);
  vertex(5, 1);
  vertex(18, -2);
  endShape(CLOSE);

  fill(100);
  ellipse(-18, -4, 4, 10);

  popMatrix();
} // hammer
function Key(x, y, scaleX, scaleY, rotation) {
  //Inspiration: https://www.replacementkeys.co.uk/images/products/=nP2h+W8UoAhTgSGsnOl+Q.png
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(200);
  noStroke();
  rect(0, 0, 20, 25, 5);

  rect(4, 14, 12, 16, 5);
  rect(7, 27, 6, 16, 5);

  fill(0, 0, 0);
  rect(5, 6, 10, 5, 25);

  popMatrix();
} // key
function coin(x, y, scaleX, scaleY, rotation) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(173, 128, 22);
  beginShape();
  bezier(-20, 0, -23, 17, 23, 17, 20, 0);
  endShape();

  fill(214, 157, 13);
  stroke(179, 133, 27);
  ellipse(0, 0, 40, 20);

  popMatrix();
} // coin
function coins(x, y, scaleX, scaleY, rotation) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  randomSeed(6);
  for (var y = 30; y > 0; y -= 6) {
    coin(random(-5, 5), y, 1, 1, 0);
  }

  popMatrix();
} // coins
function flashlight(x, y, scaleX, scaleY, rotation) {
  //Inspiration: https://thumbs.dreamstime.com/z/flat-cartoon-flashlight-isolated-white-background-electric-orange-torch-lit-lamp-switch-button-drawn-geometric-156725536.jpg
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  noStroke();
  fill(51, 119, 255);
  rect(0, 0, 20, 40);
  rect(-5, -19, 30, 10);

  fill(50);
  quad(0, 0, 20, 0, 25, -10, -5, -10);
  rect(7.5, 11, 5, 10, 15);

  fill(217, 255, 0);
  arc(10, -19, 15, 12, 182, 360);

  fill(255, 50);
  for (var x = -2; x < 25; x += 7) {
    rect(x, -19, 3, 9);
  }

  popMatrix();
} // flashlight
function roomKey(x, y, scaleX, scaleY, rotation) {
  //Inspiration: https://images.squarespace-cdn.com/content/v1/5249b361e4b031f96a69aedb/1528819823876-703QV266MP07H59G3OTO/ke17ZwdGBToddI8pDm48kJBlcc8SPz4vBhdOk6I1oYp7gQa3H78H3Y0txjaiv_0fDoOvxcdMmMKkDsyUqMSsMWxHk725yiiHCCLfrh8O1z5QPOohDIaIeljMHgDF5CVlOqpeNLcJ80NK65_fV7S1UaHRz681tVX9OucTGoZPpWUP6-Pf15N2Cj7JRXGuCM-fx2S8kTbiUyDDmn4Fl_BXvw/Welcome%21_Enjoy_Your_Stay_2018-01.jpg
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(255);
  rect(0, 0, 30, 50, 5);

  fill(0);
  triangle(7, 42, 13, 42, 10, 46);
  triangle(17, 42, 23, 42, 20, 46);

  textAlign(CENTER);
  textFont(createFont("verdana"), 5);
  text("Welcome!\nEnjoy your\nstay!", 15, 10);

  popMatrix();
} // room key
function wallet(x, y, scaleX, scaleY, rotation) {
  //Inspiration: https://fossil.scene7.com/is/image/FossilPartners/SML1433016_main?$sfcc_fos_hi-res$
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(50);
  noStroke();
  rect(0, 0, 30, 50, 5);

  fill(184, 110, 0);
  beginShape();
  vertex(0, 0);
  vertex(30, 0);
  vertex(30, 10);
  vertex(22, 10);
  vertex(15, 14);
  vertex(8, 10);
  vertex(0, 10);
  endShape();

  fill(0, 50);
  quad(15, 13, 8, 8, 15, 4, 22, 8);

  fill(61, 26, 0);
  for (var x = 2; x < 30; x += 25) {
    for (var y = 1; y < 45; y += 5) {
      rect(x, y, 1, 3, 15);
    }
  }
  stroke(61, 26, 0);
  noFill();
  arc(4, 46, 3, 3, 90, 180);
  arc(26, 46, 3, 3, 0, 90);

  noStroke();
  fill(61, 26, 0);
  rect(4, 11, 3, 1, 15);
  rect(22, 11, 3, 1, 15);

  for (var x = 6; x < 25; x += 5) {
    rect(x, 47, 3, 1, 15);
  }

  popMatrix();
} // wallet
function matches(x, y, scaleX, scaleY, rotation) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  for (var i = 0; i < 3; i++) {
    pushMatrix();
    rotate(random(-50, 50));
    translate(random(0, 10), random(0, -23));

    fill(148, 105, 40);
    rect(0, 0, 4, 30);

    fill(255, 0, 0);
    ellipse(2, 0, 5, 5);

    popMatrix();
  }

  popMatrix();
} // matches
function largeBone(x, y, scaleX, scaleY, rotation) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  noStroke();
  fill(255);
  ellipse(-30, -10, 20, 20);
  ellipse(-30, 10, 20, 20);

  quad(25, -10, -25, -10, -25, 10, 25, 10);

  ellipse(30, -10, 20, 20);
  ellipse(30, 10, 20, 20);

  popMatrix();
} // large bone
function screwdriver(x, y, scaleX, scaleY, rotation) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(173);
  noStroke();
  beginShape();
  vertex(0, 27);
  vertex(0, 12);
  vertex(-2, 8);
  vertex(0, 0);
  vertex(5, 0);
  vertex(7, 8);
  vertex(5, 12);
  vertex(5, 27);
  endShape();

  fill(120);
  rect(-2.5, 27, 10, 7, 3);
  rect(-1, 26, 7, 10, 3);
  rect(-2.5, 34, 10, 30, 4);

  popMatrix();
} // screwdriver
function muffin(x, y, scaleX, scaleY, rotation) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(99, 73, 27);
  noStroke();
  quad(-20, 0, 20, 0, 16, 20, -16, 20);

  fill(191, 127, 0);
  rect(-22, -12, 45, 13, 25);
  ellipse(-7, -10, 20, 20);
  ellipse(3, -13, 25, 25);

  popMatrix();
} // muffin
function radio(x, y, scaleX, scaleY, rotation) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(184, 166, 92);
  noStroke();
  arc(0, 0, 9, 20, 182, 360);
  rect(-3, 0, 6, 12);

  fill(77, 55, 0);
  rect(-9, 12, 65, 40, 10);

  fill(184, 166, 92);
  ellipse(36, 31, 24, 24);
  ellipse(7, 28, 13, 13);
  ellipse(7, 40, 5, 5);

  for (var x = 24; x < 51; x += 7) {
    fill(0);
    rect(x, 27, 3, 8);
  }

  popMatrix();
} // radio
function vial(x, y, scaleX, scaleY, rotation, colour) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  strokeWeight(2);
  stroke(115);
  fill(colour);
  arc(0, 0, 15, 15, -55, 235);

  noFill();
  beginShape();
  vertex(-3, -5);
  vertex(-3, -26);
  vertex(3, -26);
  vertex(3, -5);
  endShape();

  fill(colour);
  noStroke();
  rect(-3, -16, 6, 17);

  stroke(255, 150);
  noFill();
  line(-1, -13, -1, -4);
  arc(0, 0, 8, 8, 147, 243);

  popMatrix();
} // vials
function cash(x, y, scaleX, scaleY, rotation) {
  pushMatrix();
  translate(x, y);
  scale(scaleX, scaleY);
  rotate(rotation);

  fill(215);
  noStroke();
  rect(0, 0, 40, 20);

  fill(130);
  rect(0, 0, 2, 20);
  rect(40, 0, -2, 20);

  stroke(130);
  noFill();
  ellipse(20, 10, 15, 15);

  text("$  1  $", 20, 10);

  noStroke();
  fill(179, 155, 84);
  rect(18, -1, 3, 22, 5);

  popMatrix();
} // cash


/** SPEECH BUBBLES **/
var bubbles = [];

function speak(m, x, y, ts, facing) {
  this.m = m;
  this.x = x;
  this.y = y;
  this.ts = ts;
  this.facing = facing || false;
}
speak.prototype.go = function() {
  pushMatrix();
  pushMatrix();
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(this.ts);
  textFont(createFont('trebuchet ms'));
  fill(255);
  ellipse(this.x + 170, this.y - 58, 300, 200);

  if (!this.facing) {
    triangle(this.x + 63, this.y + 10, this.x + 78, this.y + 16, this.x + 58, this.y + 31);
  } else {
    triangle(this.x + 273, this.y + 34, this.x + 265, this.y - 16, this.x + 250, this.y + 21);
  }
  popMatrix();
  fill(0);
  text(this.m, this.x + 170, this.y - 55);
  popMatrix();

  if (((mouseX - (this.x + 170)) * (mouseX - (this.x + 170))) / (150 * 150) + ((mouseY - (this.y - 58)) * (mouseY - (this.y - 58))) / (100 * 100) < 1 && clicked) {
    bubbles.splice(bubbles.indexOf(this), 1);
    clicked = false;
  }
};

var newMes = function(m, x, y, ts, facing) {
  bubbles.push(new speak(m, x, y, ts, facing));
};

/**IMAGE LOADING**/
var img = {
  /*Load props*/
  "clothes": function() {
    background(0, 0);
    clothes(10, 15, 1, 1, 0);
    return get(0, 0, 65, 65);
  },
  "water_bucket": function() {
    background(0, 0);
    var c = lerpColor(color(18, 50, 59),color(255),0.3);
    pushMatrix();
    translate(5,5);
    scale(1);
        fill(191, 212, 255);
        noStroke();
        rect(2,0,36,10,10,10,0,0);
        fill(c);
        quad(0,5,40,5,35,40,5,40);
        fill(0);
        ellipse(10, 15, 5, 5);
        noFill();
        stroke(0);
        arc(10, 5, 20, 20, 90, 180);
    popMatrix();
    
    return get(0, 0, 50, 50);
  },
  
  "chairs": function() {
    background(0, 0);
    pushMatrix();
      translate(-150, -316);
    
      stroke(0);
      strokeWeight(2);
      line(151, 460, 151, 424);
      line(198, 460, 198, 424);
      line(198 + 22, 460 - 22, 198 + 22, 424 - 22);
      line(198 - 22, 460 - 22, 198 - 22, 424 - 22);
      line(198 - 22 + 5, 460 - 10 - 22, 198 - 22 + 5, 424 - 10 - 22);
      noStroke();
      fill(115, 86, 100);
      quad(180, 400, 180, 337, 150, 350, 150, 423);
      fill(105, 77, 100);
      quad(180, 400, 221, 400, 199, 423, 150, 423);
      fill(130, 97, 108);
    
      stroke(0);
      strokeWeight(2);
      line(151 + 5, 460 - 10, 151 + 5, 424 - 10);
      line(198 + 5, 460 - 10, 198 + 5, 424 - 10);
      line(198 + 22 + 5, 460 - 10 - 22, 198 + 22 + 5, 424 - 10 - 22);
      noStroke();
      quad(180 + 5, 400 - 10, 180 + 5, 337 - 10, 150 + 5, 350 - 10, 150 + 5, 423 - 10);
      fill(122, 91, 107);
      quad(180 + 5, 400 - 10, 221 + 5, 400 - 10, 199 + 5, 423 - 10, 150 + 5, 423 - 10);
      fill(135, 99, 100);
    
      stroke(0);
      strokeWeight(2);
      line(151 + 10, 460 - 20, 151 + 10, 424 - 20);
      line(198 + 10, 460 - 20, 198 + 10, 424 - 20);
      line(198 + 22 + 10, 460 - 20 - 22, 198 + 22 + 10, 424 - 20 - 22);
      noStroke();
      quad(180 + 10, 400 - 20, 180 + 10, 337 - 20, 150 + 10, 350 - 20, 150 + 10, 423 - 20);
      fill(125, 92, 100);
      quad(180 + 10, 400 - 20, 221 + 10, 400 - 20, 199 + 10, 423 - 20, 150 + 10, 423 - 20);
      popMatrix();
    
    return get(0, 0, 80, 145);
  },
  "red-beaker": function () {
        background(0, 0, 0,0);
        beaker(0, 0, color(200, 0, 0));
        return get(0, 0, 40, 45);
  },
  "yellow-beaker": function () {
        background(0, 0, 0,0);
        beaker(0, 0, color(255, 255, 0));
        return get(0, 0, 40, 45);
  },
  "hammer": function() {
    background(0, 0);
    hammer(35, 12, 1, 1, 0);
    return get(0, 0, 70, 70);
  },

  "mizhuchi_doll": function() {
    background(0, 0);
    noStroke();
    mizuchi(50, 55, 0.63);
    
    fill(255, 126, 20);
    ellipse(49, 17, 8, 8);
    fill(161, 0, 145);
    ellipse(60, 20, 8, 8);
    fill(79, 166, 91);
    ellipse(68, 27, 8, 8);
    
    return get(0, 0, 90, 55);
  },
  "mizhuchi_doll_dirty": function() {
    background(0, 0);
    noStroke();
    image(img.mizhuchi_doll, 0, 0);
    
    fill(99, 50, 0);
    noStroke();
    ellipse(21, 20, 15, 15);
    ellipse(31, 30, 10, 10);
    ellipse(41, 10, 13, 13);
    ellipse(51, 20, 15, 15);
    ellipse(61, 15, 12, 12);
    ellipse(61, 30, 10, 10);
    ellipse(71, 40, 15, 15);
    
    return get(0, 0, 90, 55);
  },
  
  "key": function() {
    background(0, 0);
    Key(12, 1, 1, 1, 0);
    return get(0, 0, 45, 45);
  },

  "coin": function() {
    background(0, 0);
    coin(25, 25, 1, 1, 0);
    return get(0, 0, 50, 50);
  },

  "coins": function() {
    background(0, 0);
    coins(30, 10, 1, 1, 0);
    return get(0, 0, 60, 60);
  },
  "coins2": function() {
    background(0, 0);
    coins(30, 10, 1, 1, 0);
    return get(0, 0, 60, 60);
  },

  "flashlight": function() {
    background(0, 0);
    flashlight(10, 20, 0.8, 0.8, 0);
    return get(0, 0, 40, 40);
  },

  "roomkey": function() {
    background(0, 0);
    roomKey(10, 0, 1, 1, 0);
    return get(0, 0, 50, 50);
  },

  "wallet": function() {
    background(0, 0);
    wallet(10, 0, 1, 1, 0);
    return get(0, 0, 50, 50);
  },

  "matches": function() {
    background(0, 0);
    matches(25, 30, 1, 1, 0);
    return get(0, 0, 60, 60);
  },

  "largebone": function() {
    background(0, 0);
    largeBone(40, 40, 1, 1, 0);
    return get(0, 0, 80, 80);
  },

  "screwdriver": function() {
    background(0, 0);
    screwdriver(30, 0, 1, 1, 0);
    return get(0, 0, 65, 65);
  },

  "muffin": function() {
    background(0, 0);
    muffin(25, 28, 1, 1, 0);
    return get(0, 0, 50, 50);
  },

  "radio": function() {
    background(0, 0);
    radio(10, 10, 1, 1, 0);
    return get(0, 0, 65, 65);
  },

  "vial": function() {
    background(0, 0);
    vial(20, 30, 1, 1, 0);
    return get(0, 0, 40, 40);
  },

  "cash": function() {
    background(0, 0);
    cash(0, 10, 1, 1, 0);
    return get(0, 0, 40, 40);
  },

  /*Load character graphics*/
  "miz": function() {
    background(0, 0);
    mizA(-150, -150);
    return get();
  },

  "jim": function() {
    background(0, 0);
    jimA(-150, -150);
    return get();
  },

  "kate": function() {
    background(0, 0);
    kateA(-150, -150);
    return get();
  },

  "mrb": function() {
    background(0, 0);
    mrbA(-150, -150);
    return get();
  },

  "goon": function() {
    background(0, 0);
    goonA(-150, -150);
    return get();
  },

  /*Load room graphics*/
  "house": function() {
    houseF();
    return get();
  },

  "bed": function() {
    bedF();
    return get();
  },

  "bed2": function() {
    bedF(true);
    return get();
  },

  "rightRoom": function() {
    rightRoomF();
    return get();
  },

  "leftRoom": function() {
    leftRoomF();
    return get();
  },

  "control": function() {
    controlF();
    return get();
  },

  "closet": function() {
    closet();
    return get();
  },

  "bath": function() {
    bathF();
    return get();
  },

  "patio": function() {
    patioF();
    return get();
  },

  "patio2": function() {
    patioF(true);
    return get();
  },

  "pool": function() {
    poolF();
    return get();
  },

  "pool2": function() {
    poolF(true);
    return get();
  },

  "gym": function() {
    gymF();
    return get();
  },

  "construction": function() {
    constructionF();
    return get();
  },

  "vent": function() {
    ventF();
    return get();
  },

  "lab": function() {
    labF();
    return get();
  },

  "hallMid": function() {
    hallMidF();
    return get();
  },

  "hallMid2": function() {
    hallMidF(true);
    return get();
  },

  "hallR": function() {
    hallRF();
    return get();
  },

  "hallL": function() {
    hallLF();
    return get();
  },

  "cellar": function() {
    cellarF(false);
    return get();
  },

  "cellar2": function() {
    cellarF(true);
    return get();
  },

  "lobby": function() {
    lobbyF();
    return get();
  },

  "alcove": function() {
    alcoveF();
    return get();
  },

};

var loadScene;
var curLoad = 0;
var loaded = false;
var load = function(s) {
    if(loaded){
        loadScene(s);
        scene = "game";
        frameRate(60);
        return;
    }

  var obj = Object.keys(img);

  img[obj[curLoad]] = img[obj[curLoad]]();
  curLoad++;

  background(0);
  textFont(createFont('trebuchet ms'));
  fill(255);
  textSize(50);
  text('Loading...\n'+curLoad + "/" + obj.length, 300, 275);


  if (curLoad >= obj.length)  {
    loaded = true;
  }
};

// Instruction to use Event handler {
/*
    Note of event handler - CtmGamer
    - This is a method I use instead of using hundreds of variables
    - How it works is:
        o if for suppose, there is a suitcase.
        o I will consider an event "Opened-suitcase".
        o Now if the suitcase is not opened then the event "Opened-suitcase" will be false.
        o How I do check whether the event is true or false? I call the isEvent function, [ isEvent("Opened-suitcase") ], if the outcome is false then the suitcase is not opened.
        o How to implement the outcome? and what do I do to open the suitcase/ what should happen when the suitcase is not opened.
        CODE:
            if(clicked && <location between so and so area>){
                if(isEvent("Opened-suitcase") === false){
                    -- I run a search whether the player has the suitcase key equipped --
                    if(selected === "key"){
                        -- I add the event that the suitcase is opened --
                        addEvent("Opened-suitcase");
                    }
                }
            }
        o Ok now the suitcased opened event has been added, so what?
            - now we can take advantage of the event by checking other variables.
            - for example, in order to take something out of the suitcase I need to open it.
                CODE:
                    if(clicked && <location between so and so area>){
                        if(isEvent("Opened-suitcase") === false){
                            -- existing code --
                        }
                        else {
                            -- to make sure only one key is taken --
                            if(!isEvent("took-key-from-suitcase"){
                                inv.add("door-key");
                                addEvent("took-key-from-suitcase")
                            }
                        }
                    }
*/
// }
/**EVENT HANDLER**/
var events = [];
// events = ["tookCloth-home","putCloth-home","tookHammer-room1","openCloset-room1","keytake-room1","takecoins-room1","openSuitcase-room1","tookflash-room1","tookroomkey-room1","opendoor-room1","takebone-room2","openbag-room3","tookcoin-room3","tookscrewdriver-room3","open-vent","finish-vent","gotham-closet","bonk-control","takeKey-control","takecoin-control","opendoor-closet","used-vending-machine","opened-pool","opened-gym","removed-bucket","trapdoor-appear","gym-closet","taken-chairs","placed-chairs","taken-key-alcove","outside-cage","matches-acquired","pickup-red-beaker","pickup-yellow-beaker","red-vial","yellow-vial","orange-vial","orange-litup","radio-started","radio-over","doll-clean","pickup-doll","pickup-water-bucket","taken-muffin","given-muffin","taken-key-cellar","cellar-gate-opened","mrb-disappear","bomb-deactivated"];

var addEvent = function(ev) {
  if (events.indexOf(ev) === -1) {
    events.push(ev);
  }
};
var removeEvent = function(ev) {
  if (events.indexOf(ev) !== -1) {
    events.splice(events.indexOf(ev), 1);
  }
};
var isEvent = function(ev, remove) {
  if (events.indexOf(ev) !== -1) {
    if (remove === true) {
      removeEvent(ev);
    }
    return true;
  }
  if (remove === "add") {
    addEvent(ev);
  }
  return false;
};
var showEvents = function(){
    var string = "events = [";
    for(var i in events){
        string += "\"" + events[i] + "\",";
    }
    string = string.substr(0, string.length-1) + "];";
    println(string);
    return string;
};

/** Inventory and item selection **/
var selected = "none";
var showSelectText = false; // this is temporary
var inv = (function() {
  // settings for inventory
  var noSlots = 6,
    slotSize = 70,
    slotTextSize = 14,
    border = 2;
  var inventory = function() {
    this.items = [];
    this.scroll = 0;
    this.noSlots = 6;
    this.hovering = "";
  };
  inventory.prototype.add = function(item) {
    if (typeof item === "string") {
      var item = item.toLowerCase();
      if (this.items.indexOf(item) === -1) {
        this.items.push(item);
        return true;
      }
      else if(item === "coins"){
        this.items.push(item);
        return true;
      }
    }
    return false;
  };
  inventory.prototype.remove = function(item) {
    if (typeof item === "string") {
      var item = item.toLowerCase();
      if (this.items.indexOf(item) !== -1) {
        this.items.splice(this.items.indexOf(item), 1);
        return true;
      }
    }
    return false;
  };
  inventory.prototype.set = function(arr) {
    this.items = (typeof arr === "object") ? arr : this.items;
  };
  inventory.prototype.search = function(item) {
    if (typeof item === "string") {
      var item = item.toLowerCase();
      return (this.items.indexOf(item) !== -1);
    }
  }; // not used
  inventory.prototype.display = function() {
    fill(99, 99, 99);
    noStroke();
    /* 
    sx is "starting x", ie What is the x coordinate of the left-most side from the center of the rectangle which is drawn horizontally center?.
    This helps me center align the rect.
    */
    var sx = width / 2 - (noSlots / 2 * slotSize),
    sy = 10 - border,
    w = slotSize * noSlots + (border * 2),
    h = slotSize + (border * 2);
    rect(sx - border, 10 - border, slotSize * noSlots + (border * 2), slotSize + (border * 2)); // main body of inventory
    
    // draw all slots (rectangles)
    for (var i = 0; i < noSlots; i++) {
      fill(153, 153, 153);
      noStroke();
      rect(sx + (i * slotSize) + 1, 10 + 1, slotSize - 2, slotSize - 2);
    }
    // draw all the items in the slot
    for (var i = 0; i < noSlots; i++) {
      fill(0);
      // var itm = this.items[i + this.scroll] || "";

      var itm = this.items[(this.scroll * noSlots) + i] || "nothing";
      if (itm !== "nothing") {
        image(img[itm], sx + (i * slotSize) + 5, 15, slotSize - 10, slotSize - 10);
      }
      
      if (itm === selected || itm === this.hovering) {
        noFill();
        stroke(0, 179, 255);
        strokeWeight(2);
        rect(sx + (i * slotSize) + 1, 10 + 1, slotSize - 2, slotSize - 2);
      }
    }

    if (this.hovering !== "" && selected === "none") {
      pushStyle();
      fill(255);
      stroke(0);
      strokeWeight(1);
      var w = 80, h = 18;
      rect(mouseX, mouseY, w, h, 4);
      fill(0);
      textSize(12);
      textAlign(CENTER, CENTER);
      text(this.hovering, mouseX+w/2, mouseY+h/2);
      popStyle();
    }
  };
  inventory.prototype.update = function() {
    // scroll through pages with keys
    if (keys[37]) {
      inv.prev();
    }
    else if (keys[39]) {
      inv.next();
    }
    this.hovering = "";

    // selectItem
    var x = width / 2 - (noSlots / 2 * slotSize),
      y = 10;
    var w = slotSize;
    
    for (var i = 0; i < noSlots; i++) {
        var inside = intersect(mouseX, mouseY, mouseX, mouseY, x + (w * i), y, x + (w * (i+1)), y + w);
        if(inside){
            var itemNo = i + (this.scroll * noSlots);
            
            this.hovering = this.items[itemNo] || "";
            if (clicked) {
                selected = this.items[itemNo] || "none";
                this.selected = itemNo;
              }
        }
    }

    noStroke();
  };
  inventory.prototype.all = function() {
    this.display();
    this.update();
  };
  inventory.prototype.next = function() {
    // this.scroll += (this.scroll + 1 <= this.items.length - noSlots) ? 1 : 0;
    this.scroll += (this.scroll + 1 <= floor(this.items.length / noSlots)) ? 1 : 0;
  };
  inventory.prototype.prev = function() {
    // this.scroll += (this.scroll - 1 >= 0) ? -1: 0;
    this.scroll += (this.scroll - 1 >= 0) ? -1 : 0;
  };

  return new inventory();
})();
var selectFunction = function() {
  if (keys[32] /* spacebar key */ || keys[70] /* F key */) {
    selected = "none";
  }
  if (selected !== "undefined" && selected !== "none") {
    image(img[selected], mouseX, mouseY);
    if (showSelectText) {
      pushStyle();
      fill(0);
      textSize(14);
      textAlign(LEFT, TOP);
      text(selected, mouseX, mouseY);
      popStyle();
    }
  }
};
var scrollButtons = function() {
  if (inv.items.length > inv.noSlots) {
    // hard coded collision
    if (clicked) {
      if (mouseY < 70) {
        if (mouseX < 40) {
          inv.prev();
        }
        else if (mouseX > width - 40) {
          inv.next();
        }
      }
    }
    
    noFill();
    stroke(255);
    strokeWeight(5);
    line(40, 25, 20, 45);
    line(40, 65, 20, 45);
    line(width - 40, 25, width - 20, 45);
    line(width - 40, 65, width - 20, 45);
  }
};
var useSelect = function(item, rm) {
  if (selected === item) {
    selected = "none";
    if (rm === true) {
      inv.remove(item);
    }
    return true;
  }
  return false;
};

/** INTERACTIVE BOXES **/
var inters = [], interShow = interShow || false;
var interBox = function(x, y, w, h, func) {
  this.x = x;
  this.y = y;
  this.w = w;
  this.h = h || w;
  this.func = func || function() {};
};
interBox.prototype.show = function() {
  fill(0, 255, 68, 60);
  noStroke();
  //rect(this.x, this.y, this.w, this.h);
}; 
interBox.prototype.interact = function(x, y) {
  try {
    if (clicked) {
      var inter = intersect(x, y, x, y, this.x, this.y, this.x + this.w, this.y + this.h);
      if (inter) {
        this.func();
        clicked = false;
      }
    }
  }
  catch (e){
    println(e);
  }
};

var newInter = function(x, y, w, h, func) {
  inters.push(new interBox(x, y, w, h, func));
};
var roomBtn = []; // the side buttons used to roam.

/** SCENE LOADING **/
// vent puzzle
var ventL = [false, false];
var ventR = [false, false];
// Tree puzzle
var knots = "";
// color puzzle
var bomb_colors = [
    color(255, 126, 20), color(161, 0, 145), color(79, 166, 91), 
    // extra
    color(255, 0 ,0), color(0, 0, 255), color(0, 255, 0)];
    
var slotColor = [4, 2, 3];

var mBtn = function(dir, func) {
roomBtn.push({
  dir: dir,
  func: func,
  all: function() {
    var x = 0,
      y = 0,
      w = 1,
      h = 1;
    var setP = function(px, py, pw, ph) {
      x = px;
      y = py;
      w = pw;
      h = ph;
    };
    switch (dir) {
      case "down":
        setP(150, 560, 300, 50);
        break;

      case "left":
        setP(0, 225, 50, 200);
        break;

      case "right":
        setP(550, 225, 50, 200);
        break;

      default:
        setP(150, 0, 300, 50);
        break;
    }

    fill(0, 100);
    rect(x, y, w, h);

    if (this.dir === "down") {
      fill(255, 100);
      triangle(250, 570, 350, 570, 300, 590);
    }
    else if (this.dir === "left") {
      fill(255, 100);
      triangle(10, 325, 30, 275, 30, 375);
    }
    else if (this.dir === "right") {
      fill(255, 100);
      triangle(590, 325, 570, 275, 570, 375);
    }
    else {
      fill(255, 100);
      triangle(250, 570, 350, 570, 300, 590);
    }

    if (clicked) {
      if (intersect(mouseX, mouseY, mouseX, mouseY, x, y, x + w, y + h)) {
        this.func();
        clicked = false;
      }
    }
  }
});
};
loadScene = function(s) {
  inters.length = 0;
  bubbles.length = 0;
    trans = 255;
  roomBtn.length = 0;
  // println(events);
  // println(inv.items);

  switch (s) {
    case "home":
      // {
      newMes("Hi, I'm Miz.\nWelcome to \"Of Goons and Potatoes\"\nWhy is this game called that? I have no idea.\n\n(click to close)", 80, 360, 13);
      newMes("Looks like you figured out how to\nmake me stop talking. (clicking on the bubble)\n\nWhenever I have something to say,\na bubble just like this will appear over me.\n\nRead it carefully.", 80, 360, 12);
      newMes("That's my mom Kate over there.\n\nShe looks like she wants to say something, as shown\nby the exclamation point symbol near her.\n\nClick her to hear what she has to say.", 80, 360, 12);

      newInter(410, 260, 70, 200, function() {
        var mes = "Miz, honey!\n\nStart packing your stuff, 'cause we're going on\na FAMILY VACATION!\n\nYour father does need a nice, long break\nfrom his baked potato business...";
        if (bubbles.length === 0) {
          newMes(mes, 140, 290, 13, true);
          addEvent("kateTalk-home");
        }
      });
      newInter(65, 350, 70, 200, function() {
        if (isEvent("kateTalk-home")) {
          var mes = "I should probably bring some clothes, then.\n\nClick on the clothes on the shelf to collect it\nand store it in the inventory.";
          if (bubbles.length === 0) {
            newMes(mes, 80, 360, 13, false);
            addEvent("mizTalk-home1");
          }
        }
      });
      newInter(375, 270, 60, 50, function() {
        if (!isEvent("tookCloth-home")) {
          inv.add("clothes");
          newMes("Now, take the clothes from inventory to\nuse it (just click it), and put it in the suitcase.\n\nIf you want to drop the object,\njust press SPACEBAR.", 80, 360, 13);
          addEvent("tookCloth-home");
        }
      });
      newInter(220, 420, 135, 60, function() {
        if (!isEvent("putCloth-home") && bubbles.length === 0) {
          if (isEvent("tookCloth-home")) {
            if (useSelect("clothes")) {
              inv.remove("clothes");
              newMes("Awesome, we're all packed!\n\nClick on the door to leave\nthe room and proceed.", 80, 360, 13);
              addEvent("putCloth-home");
            }
          }
        }
      });
      newInter(5, 150, 70, 360, function() {
        if (isEvent("putCloth-home")) {
          loadScene("cut");
        }
      });
      // }
      break;
    case "room1":
      // {
      newMes("I need to get out of here", 80, 360, 13);
      newInter(180, 450, 160, 130, function() {
        if (!isEvent("tookHammer-room1", "add")) {
          inv.add("hammer");
          newMes("A hammer, how did\nthat get under this rug?", 80, 360, 13);
        }
      });
      newInter(238, 263, 31, 22, function() {
        if (isEvent("openCloset-room1")) {
          if (!isEvent("keytake-room1", "add")) {
            inv.add("key");
          }
        }
      });
      newInter(286, 260, 29, 30, function() {
        if (isEvent("openCloset-room1")) {
          if (!isEvent("takecoins-room1", "add")) {
            inv.add("coins");
          }
        }
      });
      newInter(130, 160, 190, 240, function() {
        if (!isEvent("openCloset-room1")) {
          if (useSelect("hammer", true)) {
            addEvent("openCloset-room1");
            bubbles.length = 0;
            newMes("For some weird reason, the hammer\nbroke the cords locking the closet!\n\nHere are some stuff that might come in handy!", 80, 360, 13);
          } else {
            if (bubbles.length === 0) {
              newMes("The cords prevent me from opening the closet.", 80, 360, 13);
            }
          }
        }
      });
      newInter(388, 411, 54, 25, function() {
        if (isEvent("openSuitcase-room1")) {
          if (!isEvent("tookflash-room1", "add")) {
            inv.add("flashlight");
          }
        }
      });
      newInter(453, 416, 31, 20, function() {
        if (isEvent("openSuitcase-room1")) {
          if (!isEvent("tookroomkey-room1", "add")) {
            inv.add("roomkey");
          }
        }
      });
      newInter(374, 424, 128, 46, function() {
        if (!isEvent("openSuitcase-room1")) {
          if (useSelect("key", true)) {
            newMes("It's the key to my suitcase!\n\nLet's see if we can find anything useful...", 80, 360, 12);
            addEvent("openSuitcase-room1");
          } else {
            newMes("My suitcase is locked :(", 80, 360, 12);
          }
        }
      });
      newInter(8, 158, 66, 316, function() {
        if (!isEvent("opendoor-room1")) {
          if (useSelect("roomkey", true)) {
            loadScene("hallwayM");
            addEvent("opendoor-room1");
          }
        }
        if (isEvent("opendoor-room1")) {
          loadScene("hallwayM");
        }
      });

      newInter(394, 213, 50, 52, function() {
        loadScene("postIt");
      });
      //}
      break;
    case "postIt":
      // {
      mBtn("down", function() {
        loadScene("room1");
      });
      //}
      break;
    case "hallwayM":
      // {
      newInter(257, 340, 68, 48, function() {
        if (!isEvent("open-vent")) {
          if (useSelect("screwdriver", true)) {
            addEvent("open-vent");
          } else {
            newMes("The vent is closed.\n\nWe'd need a tool to get it open.", 80, 360, 15);
          }
        }
        if (!isEvent("finish-vent")) {
          if (isEvent("open-vent")) {
            loadScene("vent");
          }
        } else {
          loadScene("control");
        }
      });
      newInter(95, 195, 134, 210, function() {
        newMes("What part of ''Out of Order''\ndo you not understand?", 80, 360, 15);
      });
      newInter(348, 196, 130, 208, function() {
        newMes("What part of ''Out of Order''\ndo you not understand?", 80, 360, 15);
      });

      mBtn("down", function() {
        loadScene("room1");
      });
      mBtn("left", function() {
        loadScene("hallwayLeft");
      });
      mBtn("right", function() {
        loadScene("hallwayRight");
      });

      if (isEvent("comeout-vent", true)) {
        newMes("Must have gotten turned around", 80, 360, 15);
      }
      // }
      break;
    case "hallwayRight":
      // {
      newInter(518, 177, 75, 304, function() {
        loadScene("room3");
      });

      mBtn("left", function() {
        loadScene("hallwayM");
      });
      // }
      break;
    case "hallwayLeft":
      // {
      newInter(6, 162, 64, 318, function() {
        loadScene("room2");
      });
      mBtn("right", function() {
        loadScene("hallwayM");
      });
      //}
      break;
    case "room2":
      // {
      newInter(528, 180, 68, 319, function() {
        loadScene("hallwayLeft");
      });
      newInter(290, 152, 161, 250, function() {
        loadScene("bathroom");
      });
      newInter(116, 369, 113, 41, function() {
        if (!isEvent("takebone-room2", "add")) {
          inv.add("largebone");
        }
      });
      //}
      break;
    case "bathroom":
      //{
      newInter(463, 399, 85, 58, function() {
        loadScene("toilet");
      });
      mBtn("down", function() {
        loadScene("room2");
      });
      //}
      break;
    case "toilet":
      mBtn("down", function() {
        loadScene("bathroom");
      });
      break;
    case "room3":
      // {
      newInter(8, 151, 72, 327, function() {
        loadScene("hallwayRight");
      });
      newInter(387, 455, 27, 25, function() {
        if (isEvent("openbag-room3")) {
          if (!isEvent("tookcoin-room3")) {
              inv.add("coins");
              addEvent("tookcoin-room3");
          }
        }
      });
      newInter(416, 459, 39, 21, function() {
        if (isEvent("openbag-room3")) {
          if (!isEvent("tookscrewdriver-room3", "add")) {
            inv.add("screwdriver");
          }
        }
      });
      newInter(376, 426, 124, 44, function() {
        if (!isEvent("openbag-room3")) {
          if (useSelect("largebone", true)) {
            addEvent("openbag-room3");
          } else {
            newMes("The zipper is stuck. \nPerhaps I could smash it off?", 80, 360, 15);
          }
        }
      });
      // }
      break;
    case "vent":
      // {
      mBtn("left", function() {
        // L
        trans = 255;
        if (!ventL[0] && !ventR[0] && !ventL[1] && !ventR[1]) {
          ventL[0] = true;
          clicked = false;
        } else if (ventL[0] && ventR[0] && !ventL[1] && !ventR[1]) {
          ventL[1] = true;
          clicked = false;
        } else {
          ventR[0] = false;
          ventR[1] = false;
          ventL[0] = false;
          ventL[1] = false;
          addEvent("comeout-vent");
          loadScene('hallwayM');
          clicked = false;
        }
      });
      mBtn("right", function() {
        // R
        trans = 255;
        if (ventL[0] && !ventR[0] && !ventL[1] && !ventR[1]) {
          ventR[0] = true;
          clicked = false;
        } else if (ventL[0] && ventR[0] && ventL[1] && !ventR[1]) {
          ventR[1] = true;
          clicked = false;
        } else {
          ventR[0] = false;
          ventR[1] = false;
          ventL[0] = false;
          ventL[1] = false;
          addEvent("comeout-vent");
          loadScene('hallwayM');
          clicked = false;
        }
      });
      // }
      break;
    case "control":
      //{
      newInter(143, 431, 33, 35, function() {
        if (isEvent("bonk-control")) {
          if (!isEvent("takecoin-control")) {
          inv.add("coins");
          addEvent("takecoin-control");
          }
        }
      });
      newInter(177, 436, 30, 51, function() {
        if (isEvent("bonk-control")) {
          if (!isEvent("takeKey-control", "add")) {
            inv.add('key');
          }
        }
      });
      newInter(132, 266, 82, 197, function() {
        if (!isEvent("bonk-control")) {
          if (useSelect("hammer", true)) {
            addEvent("bonk-control");
            newMes("Where'd he go?", 80, 360, 15);
          } else {
            newMes("Maybe whack him on the head?\nAnd then get the key?", 80, 360, 15);
          }
        }
      });

      newInter(422, 173, 169, 376, function() {
        loadScene("closet");
      });

      mBtn("down", function() {
        loadScene("hallwayM");
      });
      addEvent("finish-vent");
      //}
      break;
    case "closet":
      // {
      if(!isEvent("gym-closet")){
        newInter(17, 153, 71, 368, function() {
        if (!isEvent("opendoor-closet")) {
          if (useSelect("key", true)) {
            addEvent("opendoor-closet");
          } else {
            newMes("It's locked. Maybe that goon had a key?", 80, 360, 15);
          }
        }
        if (isEvent("opendoor-closet")) {
          loadScene("lobby");
        }
      });
        newInter(398, 398, 81, 48, function() {
        if (!isEvent("gotham-closet")) {
          inv.add("hammer");
          addEvent("gotham-closet");
        }
      });
        newInter(405, 301, 40, 44, function(){
            if(!isEvent("pickup-water-bucket")){
                addEvent("pickup-water-bucket");
                inv.add("water_bucket");
            }
        });

        mBtn("down", function() {
        loadScene("control");
      });
      
      }
        else {
            mBtn("down", function() {
                loadScene("gym");
                removeEvent("gym-closet");
            });
            newInter(113, 218, 40, 160, function(){
                if(!isEvent("trapdoor-appear")){
                    trans = 255;
                    addEvent("trapdoor-appear");
                }
            });
            newInter(300, 530, 127, 19, function(){
                if(isEvent("trapdoor-appear")){
                    loadScene("alcove");
                }
            });
            

        }
      // }
      break;
    case "lobby":
      // {
        newInter(348, 222, 94, 192, function() {
            if(!isEvent("used-vending-machine")){
                if (useSelect("coins", true)) {
                  inv.add("key");
                  addEvent("used-vending-machine");
                }
            }
        });
        newInter(540, 254, 53, 267, function(){
            loadScene("closet");
        });
        newInter(23, 203, 53, 237, function(){
            if(isEvent("opened-pool")){
                loadScene("pool");
            }
            else {
                if(useSelect("key", true)){
                    addEvent("opened-pool");
                }
                else {
                    newMes("It's locked.", 80, 360, 15);
                }
            }
        });
        newInter(505, 280, 31, 167, function(){
            if(isEvent("opened-gym")){
                loadScene("gym");
            }
            else {
                if(useSelect("hammer", true)){
                    newMes("The doors opened.", 80, 360, 15);
                    addEvent("opened-gym");
                }
                else {
                    newMes("The doors jammed.\nNeed to break the lock open", 80, 360, 15);
                }
            }
        });
        newInter(92, 335, 81, 108, function(){
            if(!isEvent("taken-chairs")){
                inv.add("chairs");
                addEvent("taken-chairs");
            }
        });

    //   mBtn("down", function() {
    //   });
      //}
      break;
    case "pool":
        //{
        newInter(3, 386, 80, 52, function(){
            if(useSelect("flashlight", true)){
                inv.add("hammer");
            }
        });
        newInter(526, 182, 65, 316, function(){
            loadScene("lobby");
        });
        //}
        break;
    case "gym":
        //{
        newInter(59, 273, 30, 155, function(){
            loadScene("lobby");
        });
        newInter(190, 385, 39, 42, function(){
            if(!isEvent("removed-bucket")){
                addEvent("removed-bucket");
            }
        });
        newInter(130, 206, 166, 202, function(){
            if(isEvent("removed-bucket")){
                addEvent("gym-closet");
                loadScene("closet");
            }
            else {
                newMes("Bucket is blocking the way", 140, 300, 14);
            }
        });
        //}
        break;
    case "alcove":
        //{
        if(!isEvent("outside-cage")){
            newMes("Oh no, mom!", 80, 360, 32);
        }
        newInter(339, 280, 148, 161, function(){
            if(!isEvent("outside-cage")){
                if(useSelect("key", true)){
                    addEvent("outside-cage");
                    newMes("Are you okay mom?", 80, 360, 18);
                    newMes("I'm okay.\nWe need to get out of here.", 120, 360, 18, true);
                }
                else {
                    newMes("The cage is locked.\nThe key is on the shelf.", 80, 360, 18);
                }
            }
        });
        newInter(246, 205, 29, 38, function(){
            if(isEvent("placed-chairs")){
                if(!isEvent("taken-key-alcove")){
                    addEvent("taken-key-alcove");
                    inv.add("key");
                }
            }
            else {
                newMes("I'm not tall enough.", 80, 360, 18);
            }
        });
        newInter(194, 206, 121, 228, function(){
            if(!isEvent("placed-chairs")){
                if(useSelect("chairs", true)){
                    addEvent("placed-chairs");
                }
                else {
                    newMes("I need to place something\nto reach the key.", 80, 360, 18);
                }
            }
        });

        newInter(507, 182, 84, 172, function(){
            loadScene("patio");
        });
        
          mBtn("down", function() {
            addEvent("gym-closet");
            loadScene("closet");
          });
        ///}
        break;
    case "patio":
        //{
        newInter(493, 359, 106, 82, function(){
            loadScene("lab");
        });

        // 2-3-1
        newInter(131, 232, 20, 22, function(){
            knots += "t";
        });
        newInter(134, 277, 28, 26, function(){
            knots += "m";
        });
        newInter(151, 324, 19, 16, function(){
            knots += "b";
        });
         
         mBtn("down", function() {
            loadScene("alcove");
          });
        //}
        break;
    case "lab":
        //{
          mBtn("down", function() {
            loadScene("patio");
          });
          
          newInter(236, 355, 27, 27, function(){
            if(!isEvent("pickup-yellow-beaker")){
                inv.add("yellow-beaker");
                addEvent("pickup-yellow-beaker");
            }
          });
          newInter(353, 351, 29, 25, function(){
              if(!isEvent("pickup-red-beaker")){
                inv.add("red-beaker");
                addEvent("pickup-red-beaker");
            }
            
          });
        newInter(283, 350, 49, 33, function(){
            if(!isEvent("orange-litup")){
                if(isEvent("orange-vial")){
                    if(useSelect("matches", true)){
                        addEvent("orange-litup");
                        addEvent("radio-started");
                        newMes("?: \"Hey, it's me again!\"", 60, 220, 18);
                        newMes("?: \"Looks like you could\nuse some help!\"", 60, 220, 18);
                        newMes("?: \"If you want to know about\nyour father, don't worry he is fine!\"", 60, 220, 18);
                        newMes("?: \"Also, be warned!\nMr.B knows you've escaped!\nThat's all for now!\"", 60, 220, 18);
                        
                    }
                }
                else {
                    if(useSelect("yellow-beaker", true)){
                        addEvent("yellow-vial");
                    }
                    if(useSelect("red-beaker", true)) {
                        addEvent("red-vial");
                    }
                    if(isEvent("yellow-vial") && isEvent("red-vial")){
                        addEvent("orange-vial");
                    }
                }
            }
        });
        newInter(530, 237, 58, 272, function(){
            if(isEvent("radio-over")){
                loadScene("cellar");
            }
        });
        newInter(413, 506, 134, 43, function(){
            if(isEvent("orange-litup")){    
                if(!isEvent("pickup-doll")){
                    if(isEvent("doll-clean")){
                        inv.add("mizhuchi_doll");
                        addEvent("pickup-doll");
                    }
                    else {
                        if(useSelect("water_bucket", true)){
                            addEvent("doll-clean");
                        }
                    }
                }
            }
        });


        //}
        break;
    case "cellar":
        //{
          mBtn("down", function() {
            loadScene("lab");
          });
          newInter(431, 305, 46, 42, function(){
            if(!isEvent("taken-muffin")){
                addEvent("taken-muffin");
                inv.add("muffin");
            }
          });
          newInter(80, 361, 57, 177, function(){
            if(!isEvent("given-muffin")){
                if(useSelect("muffin",true)){
                    addEvent("given-muffin");
                }
                else {
                    newMes("I need to goon to leave.\nMaybe give him a muffin.", 200, 300, 18, true);
                }
            }
          });
          newInter(41, 360, 86, 70, function(){
              if(!isEvent("taken-key-cellar")){
                inv.add("key");
                addEvent("taken-key-cellar");
              }
          });
            
            newInter(252, 330, 76, 13, function(){
                if(isEvent("bomb-deactivated")){
                    loadScene("construction");
                }
            });
            
            newInter(308, 235, 42, 38, function(){
                if(isEvent("cellar-gate-opened")){
                    if(!isEvent("bomb-deactivated")){ 
                        slotColor[0] = (slotColor[0]+1 >= bomb_colors.length) ? 0 : slotColor[0]+1;
                    }
                }
            });
            newInter(353, 233, 45, 44, function(){
                if(isEvent("cellar-gate-opened")){
                    if(!isEvent("bomb-deactivated")){ 
                        slotColor[1] = (slotColor[1]+1 >= bomb_colors.length) ? 0 : slotColor[1]+1;
                    }
                }
            });
            newInter(402, 234, 45, 41, function(){
                if(isEvent("cellar-gate-opened")){
                    if(!isEvent("bomb-deactivated")){ 
                        slotColor[2] = (slotColor[2]+1 >= bomb_colors.length) ? 0 : slotColor[2]+1;
                        
                    }
                }
            });
            
          newInter(101, 105, 399, 291, function(){
          if(!isEvent("cellar-gate-opened")){
              if(useSelect("key", true)){
                  addEvent("cellar-gate-opened");
                  newMes("MUhahAaHAhhaAaHaHa", 240, 210, 18);
                  newMes("It looks like you reached this far!", 240, 210, 18);
                  newMes("But good luck\ndiffusing this bomb!", 240, 210, 18);
                  newMes("BYE BYE!", 240, 210, 18);
                  trans = 255;
              }
              else {
                  if(!isEvent("taken-muffin")){
                    newMes("I need to goon to leave.\nMaybe give him a muffin.", 200, 300, 18, true);
                  }
                  else {
                      newMes("looks like, I need a\nkey to open", 200, 300, 18, true);
                  }
              }
          }
          });
          
        //}
        break;
    case "construction":
        // {
          mBtn("down", function() {
            loadScene("cellar");
          });
          newMes("Oh no there are goons", 130, 350, 18, true);
          newInter(65, 325, 52, 171, function(){
          if(!isEvent("goon1-leave")){
                if(useSelect("coins", true)){
                    addEvent("goon1-leave");
                }
            }
          });
newInter(120, 399, 58, 170, function(){
    if(!isEvent("goon2-leave")){
        if(useSelect("coins", true)){
            addEvent("goon2-leave");
        }
    }
});

          
        //}
        break;
    default:
      break;
  }
  curPage = s;
};

var reset = function() {
  bubbles.length = 0;
  roomBtn.length = 0;
  events.length = 0;
  inters.length = 0;
  inv.items.length = 0;
  selected = "none";
};

/**DRAW SCENES AND RUN PROGRAM**/
var hotelMove = 0;
var pause = 0;
var cutHand = -25;
var blink = 0;
var downHand = 400;
var drawTrans = function(){
    fill(0, trans);
    rect(0, 0, width, height);

    trans -= 15;
};
var drawScene = function(){
    switch (curPage) {
        case 'menu':
          //{
          for (var i = 0; i < 600; i++) {
            noStroke();
            fill(lerpColor(color(74, 150, 217), color(230, 192, 135), i / 600));
            rect(0, i, width, -100);
          }

          pushMatrix();
          translate(-20, -25);
          fill(255, 255, 255, 250);
          triangle(100 - 50, 100, 100 + 220, 100, 100 + 170, 100 - 20);
          ellipse(200, 85, 50, 30);
          ellipse(250, 95 - 13, 50, 30);
          ellipse(240, 100 - 13, 50, 25);
          ellipse(225, 100 - 20, 50, 40);
          triangle(200, 100, 300, 100, 190, 80);

          translate(80, -35);
          triangle(300 - 50, 200, 300 + 220, 200, 300 + 170, 200 - 20);
          ellipse(400, 195 - 13, 50, 30);
          ellipse(450, 195 - 13, 50, 30);
          ellipse(440, 200 - 13, 50, 20);
          ellipse(425, 195 - 20, 50, 40);
          triangle(300, 200, 400, 200, 390, 180);

          popMatrix();

          for (var x = 0; x < width; x++) {
            var noiseVal = noise((100 + x) * 0.012, 100 * 0.012);
            noStroke();
            fill(4, 56, 8);
            rect(x, 500 + noiseVal * 60, 2, 50);
          }
          rect(0, 550, 600, 300);

          hotel(295, 335, 0.8, 0.8);

          pushMatrix();
          translate(0, 5);
          fill(0, 50);
          rect(300, 130, 550, 225);
          textSize(50);
          textFont(createFont('trebuchet ms'));
          text('Of', 75, 65);
          text('&', 350, 120);
          textSize(7.5);
          textFont(createFont('impact'));
          text('░██████╗░░█████╗░░█████╗░███╗░░██╗░██████╗\n██╔════╝░██╔══██╗██╔══██╗████╗░██║██╔════╝\n██║░░██╗░██║░░██║██║░░██║██╔██╗██║╚█████╗░\n██║░░╚██╗██║░░██║██║░░██║██║╚████║░╚═══██╗\n╚██████╔╝╚█████╔╝╚█████╔╝██║░╚███║██████╔╝\n░╚═════╝░░╚════╝░░╚════╝░╚═╝░░╚══╝╚═════╝░', 200, 120);
          text('██████╗░░█████╗░████████╗░█████╗░████████╗░█████╗░░██████╗\n██╔══██╗██╔══██╗╚══██╔══╝██╔══██╗╚══██╔══╝██╔══██╗██╔════╝\n██████╔╝██║░░██║░░░██║░░░███████║░░░██║░░░██║░░██║╚█████╗░\n██╔═══╝░██║░░██║░░░██║░░░██╔══██║░░░██║░░░██║░░██║░╚═══██╗\n██║░░░░░╚█████╔╝░░░██║░░░██║░░██║░░░██║░░░╚█████╔╝██████╔╝\n╚═╝░░░░░░╚════╝░░░░╚═╝░░░╚═╝░░╚═╝░░░╚═╝░░░░╚════╝░╚═════╝░', 400, 200);
          popMatrix();

          fill(255);

          textFont(createFont('trebuchet ms'));
          textSize(50);
          text('Of', 75, 65);
          text('&', 350, 120);
          textSize(7.5);
          textFont(createFont('impact'));
          text('░██████╗░░█████╗░░█████╗░███╗░░██╗░██████╗\n██╔════╝░██╔══██╗██╔══██╗████╗░██║██╔════╝\n██║░░██╗░██║░░██║██║░░██║██╔██╗██║╚█████╗░\n██║░░╚██╗██║░░██║██║░░██║██║╚████║░╚═══██╗\n╚██████╔╝╚█████╔╝╚█████╔╝██║░╚███║██████╔╝\n░╚═════╝░░╚════╝░░╚════╝░╚═╝░░╚══╝╚═════╝░', 200, 120);
          text('██████╗░░█████╗░████████╗░█████╗░████████╗░█████╗░░██████╗\n██╔══██╗██╔══██╗╚══██╔══╝██╔══██╗╚══██╔══╝██╔══██╗██╔════╝\n██████╔╝██║░░██║░░░██║░░░███████║░░░██║░░░██║░░██║╚█████╗░\n██╔═══╝░██║░░██║░░░██║░░░██╔══██║░░░██║░░░██║░░██║░╚═══██╗\n██║░░░░░╚█████╔╝░░░██║░░░██║░░██║░░░██║░░░╚█████╔╝██████╔╝\n╚═╝░░░░░░╚════╝░░░░╚═╝░░░╚═╝░░╚═╝░░░╚═╝░░░░╚════╝░╚═════╝░', 400, 200);

          rectMode(CORNER);
          mrbA(96, 22.5, 0.3);
          goonA(137, 22.5, 0.3);
          kateA(257, 122.5, 0.25);
          jimA(438, 122.5, 0.25);
          mizA(-350, -50, 2.3);

          fill(0, 0);
          if (mouseX > 330 && mouseX < 420 && mouseY > 480 && mouseY < 530) {
            cursor('pointer');
            fill(0, 25);

            if (clicked) {
              loadScene('home');
              trans = 255;
            }
          }

          rect(330, 480, 90, 50);

          textSize(22.5);
          textFont(createFont('trebuchet ms'));
          fill(0, 50);
          if (mouseX > 330 && mouseX < 420 && mouseY > 480 && mouseY < 530) {
            fill(0, 25);
          }
          text('PLAY', 375, 507.5);
          fill(255);
          if (mouseX > 330 && mouseX < 420 && mouseY > 480 && mouseY < 530) {
            fill(255, 100);
          }
          text('PLAY', 375, 505);

          //}
          break;
          
        case 'home':
          // { 
          background(255, 0, 0);
          image(img.house, 0, 0); //The background

          noStroke();
          mizuchi(245, 350, 0.6); //The Mizuchi doll. I thought it was a nice touch :P
          image(img.miz, 50, 350); //Miz, our heroine.
          if (!isEvent("tookCloth-home")) {
            clothes(382.5, 287.5, 1, 0.3); //The clothes
          }
          image(img.kate, 400, 260, 550, 550); //Mother


          /**DISPLAY/HIDE ALERTS**/
          if (!isEvent("kateTalk-home")) {
            alert(420, 210);
          } else {
            if (!isEvent("mizTalk-home1")) {
              alert(125, 325);
            }
          }
          // } // Code for the tutorial scene/Miz's bedroom 
          break;
          
        case 'cut':
          //{
          try {
            if (hotelMove < 350) {
              background(0, 0);
              for (var x = 0; x < width; x++) {
                var noiseVal = noise((100 + x) * 0.012, 100 * 0.012);
                noStroke();
                fill(4, 56, 8);
                rect(x, 450 + noiseVal * 60, 2, 50);
              }
              rect(0, 500, 600, 300);

              hotel(210, 280, 0.9, 0.9);

              var hotelCut = get();

              rectMode(CORNER);

              for (var i = 0; i < 601; i++) {
                noStroke();
                fill(lerpColor(color(74, 150, 217), color(230, 192, 135), i / 600));
                rect(0, i, width, -100);
              }

              pushMatrix();
              translate(-20, -25);
              fill(255, 255, 255, 250);
              triangle(100 - 50, 100, 100 + 220, 100, 100 + 170, 100 - 20);
              ellipse(200, 85, 50, 30);
              ellipse(250, 95 - 13, 50, 30);
              ellipse(240, 100 - 13, 50, 25);
              ellipse(225, 100 - 20, 50, 40);
              triangle(200, 100, 300, 100, 190, 80);

              translate(80, -35);
              triangle(300 - 50, 200, 300 + 220, 200, 300 + 170, 200 - 20);
              ellipse(400, 195 - 13, 50, 30);
              ellipse(450, 195 - 13, 50, 30);
              ellipse(440, 200 - 13, 50, 20);
              ellipse(425, 195 - 20, 50, 40);
              triangle(300, 200, 400, 200, 390, 180);

              popMatrix();

              image(hotelCut, 0 - hotelMove / 2, -150 - hotelMove / 2, 600 + hotelMove, 600 + hotelMove);

              fill(150);
              rect(0, 500, 600, 100);
              ellipse(300, 525, 400, 100);

              fill(100);
              rect(0, 0, 600, 50);

              fill(50);
              rect(100, 10, 400, 30);

              fill(0);
              rect(200, 15, 200, 20);
              rect(285, 15, 25, 50);
              rect(175, 65, 250, 50);

              fill(200);
              rect(180, 70, 240, 40);
              fill(255, 50);
              quad(400, 70, 350, 70, 300, 110, 350, 110);

              fill(125);
              rect(0, 545, 600, 200);

              fill(0);
              ellipse(300, 510, 300, 50);

              fill(100);
              rect(150, 550, 300, 100, 5);
              fill(75);
              rect(155, 555, 290, 100, 25);

              fill(0);
              rect(190, 567.5, 220, 25, 5);

              fill(100, 0, 0);
              rect(165, 570, 17.5, 5);
              fill(0);
              rect(165, 580, 17.5, 5);
              fill(25, 50, 0);
              rect(165, 590, 17.5, 5);
              fill(0, 0, 100);
              rect(415, 570, 17.5, 5);
              fill(50, 50, 0);
              rect(415, 580, 17.5, 5);
              fill(100, 0, 0);
              rect(415, 590, 17.5, 5);

              fill(0, 25);
              rect(460, 510, 200, 30, 50, 0, 0, 0);
              rect(0, 510, 140, 30, 0, 50, 0, 0);
              noFill();
              stroke(0);
              strokeWeight(35);
              ellipse(0, 575, 175, 175);

              line(-10, 580, 50, 530);

              noStroke();
              fill(255, 50);
              ellipse(390, 505, 15, 15);

              hotelMove += 2;
            }
            else {
              if (trans < 0) {
                image(img.lobby, -250, -450, 1500, 1500);

                pushMatrix();
                translate(0, 400 - downHand);
                pushMatrix();
                translate(0, 150);
                rotate(-25 - cutHand);
                roomKey(275, 250, 4, 4, 100);

                pushMatrix();
                scale(5);
                translate(-200, 250);
                rotate(-120);
                hand(0, 0);
                popMatrix();
                popMatrix();

                cutHand /= 1.1;

                if (cutHand < 1) {
                  pause++;
                }

                pushMatrix();
                scale(5);
                translate(50, -245);
                rotate(10);
                hand(0, 0);
                popMatrix();
                popMatrix();
              }
            }

            if (pause > 100) {
              downHand /= 1.1;
            }

            if (downHand < 1) {
              background(0);

              blink++;
            }

            if (blink > 40 && blink < 100) {
              image(img.lobby, 0, 0);
            }

            if (blink > 116) {
              background(0);
            }

            if (blink > 160) {
              loadScene('room1');
              trans = 255;
            }
          }
          catch (e) {
            println(e);
          }

          //} //cutscene
          break;

        case 'room1':
          //{
          // 
          image(img.bed, 0, 0); //Draw the background graphic

          if (isEvent("openCloset-room1")) {
            image(img.bed2, 0, 0);
            if (!isEvent("keytake-room1")) {
              Key(240, 280, 0.6, 0.4, -90);
            }
            if (!isEvent("takecoins-room1")) {
              coins(300, 266, 0.4, 0.4, 0);
            }
          }

          if (isEvent("openSuitcase-room1")) {
            if (!isEvent("tookflash-room1")) {
              flashlight(420, 420, 0.8, 0.6, 80);
            }
            if (!isEvent("tookroomkey-room1")) {
              roomKey(450, 430, 0.6, 0.4, -80);
            }
          }

          image(img.miz, 50, 350); //Miz
          //} //Room 1
          break;

        case 'postIt':
          //{
          background(112, 101, 72);

          //Post it
          pushMatrix();
          translate(130, 0);
          scale(8);
          translate(-400, -200);
          noStroke();
          fill(235, 211, 150);
          triangle(440, 260, 430, 260, 440, 250);

          fill(235, 231, 150);
          rect(400, 220, 40.8, 40.9, 4, 0, 18, 0);

          fill(255, 100);
          rect(415, 217.5, 10, 5);

          popMatrix();

          fill(0);
          textFont(createFont('chalkboard'));
          textSize(15);
          text("Hello there.\nYou have fallen into my trap!\nYou'll never escape!\n Even if you do, I've captured your parents\nand kept them in a super secure basement! \nSoon, they will have no choice\nbut to surrender their business\nand let me rise unchallenged to the\nnumber one seller of baked potatoes.\nMwahahaha!\n\n- Mr. B", 290, 330);
          //}
          break;

        case 'hallwayM':
          //{
          image(img.hallMid, 0, 0);

          image(img.miz, 50, 350); //Miz
          //}    
          break;

        case 'hallwayRight':
          //{
          image(img.hallR, 0, 0);

          image(img.miz, 50, 350); //Miz
          //}
          break;

        case 'hallwayLeft':
          //{
          image(img.hallL, 0, 0);

          image(img.miz, 50, 350); //Miz
          //}
          break;

        case 'room2':
          //{
          image(img.leftRoom, 0, 0); //Draw the background graphics

          image(img.miz, 450, 350); //Miz

          if (!isEvent("takebone-room2")) {
            fill(255);
            pushMatrix();
            translate(175, 380);
            rect(10, 10, 50, 15);
            ellipse(10, 12, 15, 15);
            ellipse(10, 22, 15, 15);
            ellipse(60, 12, 15, 15);
            ellipse(60, 22, 15, 15);
            popMatrix();
          }

          //Pillow
          fill(225);
          pushMatrix();
          translate(110, 362.5);
          rotate(0);
          rect(0, 0, 125, 50, 75, 75, 10, 10);
          popMatrix();
          //}
          break;

        case 'bathroom':
          //{
          image(img.bath, 0, 0); //Draw the background graphic

          image(img.miz, 50, 350); //Miz

          wallet(65, 342, 0.7, 0.2, 95); //pouch of money/wallet

          //}    
          break;

        case 'toilet':
          //{
          background(125);

          //Toilet
          noStroke();
          fill(255);
          rect(50, 0, 500, 200, 40, 40, 10, 10);

          fill(240);
          rect(100, 200, 400, 200);
          ellipse(300, 400, 400, 390);

          fill(75);
          ellipse(300, 400, 325, 325);

          fill(96, 114, 122);
          ellipse(300, 400, 225, 225);

          //Brochure
          pushMatrix();
          translate(250, 270);
          rotate(15);
          fill(255);
          rect(0, 0, 150, 225);

          noFill();

          translate(60, 120);
          stroke(122, 98, 49);
          strokeWeight(70);
          arc(0, 0, 40, 80, -30, 90);

          translate(15, 20);
          stroke(0, 0, 0, 50);
          strokeWeight(10);
          arc(0, 0, 40, 80, 40, 90);

          fill(0);
          translate(-32.5, -10);
          ellipse(10, 10, 0.5, 0.5);
          translate(6, -15);
          ellipse(10, 10, 0.5, 0.5);
          translate(27.5, -20);
          ellipse(10, 10, 0.5, 0.5);

          noStroke();
          translate(-75.5, -80);
          fill(50, 100, 200);
          rect(0, 0, 150, 30);

          fill(0);
          textSize(14);
          textFont(createFont('trebuchet ms'));
          translate(72.5, 15);
          text('Zuchi Baked Potatos!', 0, 0);

          textSize(7.5);
          translate(0, 25);
          text('The #1 Baked Potatos in the world!', 0, 0);

          textSize(12.5);
          translate(0, 152.5);
          text('Est. 1982', 0, 0);

          translate(-73, -207);
          fill(0, 75);
          rect(0, 0, 150, 225);
          popMatrix();
          //} 
          break;

        case 'room3':
          //{
          image(img.rightRoom, 0, 0);

          image(img.miz, 50, 350); //Miz

          if (isEvent("openbag-room3")) {
            if (!isEvent("tookscrewdriver-room3")) {
              screwdriver(390, 470, 1, 1, -90);
            }
            if (!isEvent("tookcoin-room3")) {
              coins(400, 460, 0.5, 0.5, 0);
            }
          }
          else {
            roofles(420, 350);
          }

          // image(img.roofles, 350, 350); // Doesn't work rn
          //}
          break;

        case 'vent':
          //{
          image(img.vent, 0, 0);

          if (ventR[0] && ventR[1] && ventL[0] && ventL[1]) {
            loadScene('control');
          }

          //}
          break;

        case 'control':
          //{
          image(img.control, 0, 0);

          image(img.miz, 50, 350); //Miz 

          if (!isEvent("bonk-control")) {
            goonBackA(-20, 100, 1);
          }
          if (isEvent("bonk-control")) {
            if (!isEvent("takecoin-control")) {
              coins(160, 440, 0.5, 0.5);
              noStroke();
            }
            if (!isEvent("takeKey-control")) {
              Key(180, 440, 1, 1);
            }
          }
          //}
          break;

        case 'closet':
          //{
          image(img.closet, 0, 0);

          if (!isEvent("gotham-closet")) {
            hammer(420, 420, 1, 1, -90);
          }
          if(!isEvent("gym-closet")){
              //Door
              fill(36, 26, 7);
              quad(15, 136, 86, 176, 86, 496, 15, 548);
            
              fill(166, 148, 30);
              ellipse(31, 336, 10, 10);
              fill(189, 169, 36);
              ellipse(34, 336, 8, 15);
              
              if(!isEvent("pickup-water-bucket")){
                image(img.water_bucket, 400, 300);
              }
          }
          else {
              if(isEvent("trapdoor-appear")){
                  pushMatrix();
                  translate(300, 430);
                  scale(0.2);
                  fill(69, 69, 69);
                  quad(-50, 600, 650, 600, 500, 485, 100, 485); //Floor
                  popMatrix();
                  pushMatrix();
                  translate(303, 436);
                  scale(0.19);
                  fill(26, 26, 26);
                  quad(-50, 600, 650, 600, 500, 485, 100, 485); //Floor
                  popMatrix();
              }
          }
          
          
          image(img.miz, 50, 350); //Miz 
          
          //}
          break;

        case 'lobby':
          //{
          image(img.lobby, 0, 0);

            if(!isEvent("taken-chairs")){
                image(img.chairs, 100, 310);
            }
            
          image(img.miz, 50, 350);
          // }
          break;

        case 'pool':
          //{
          image(img.pool, 0, 0);
          image(img.miz, 470, 300);
          //}
          break;

        case 'gym':
          //{
          image(img.gym, 0, 0);
          pushMatrix();
          translate(130,300);
          scale(0.6);
          image(img.miz, 0, 0);
          popMatrix();
          if(!isEvent("removed-bucket")){
              pushMatrix();
              translate(190, 390);
                fill(200);
                rect(0, 0, 36, 35);
                arc(18, 34, 36, 15, 0, 180);
              
                stroke(0);
                strokeWeight(1);
                noFill();
                ellipse(20, 10, 6, 6);
              
                strokeWeight(2);
                arc(33, 10, 26, 35, 80, 180);
              
                noStroke();
                fill(100);
                ellipse(18, 0, 36, 10);
              popMatrix();
          }
          //}
          break;

        case 'alcove':
          //{
          image(img.alcove, 0, 0);

          if(!isEvent("taken-key-alcove")){
            image(img.key, 240, 200);
          }
          if(isEvent("placed-chairs")){
            image(img.chairs, 220, 300);
          }
          image(img.miz, 40, 350);
          if(isEvent("outside-cage")){
              pushMatrix();
              translate(400, 350);
              scale(1);    
                image(img.kate, 0, 0);
              popMatrix();
          }
          else {
              pushMatrix();
              translate(400, 300);
              scale(0.7);    
                image(img.kate, 0, 0);
              popMatrix();
              pushMatrix();
                  fill(20);
                  rect(492.5, 272.5, 5, 150);
                  fill(0);
                  rect(345, 275, 5, 150);
                  rect(320, 300, 5, 150);
                  rect(465, 300, 5, 150);
                  rect(445, 300, 5, 150);
                  rect(425, 300, 5, 150);
                  rect(405, 300, 5, 150);
                  rect(385, 300, 5, 150);
                  rect(365, 300, 5, 150);
                  rect(476.5, 280, 2.5, 150);
                  rect(486, 280, 2, 150);
                  quad(350, 270, 500, 270, 470, 300, 320, 300);
                
                  //Lock 
                  fill(100);
                  pushMatrix();
                  translate(360, 360);
                  rotate(10);
                  rect(0, 0, 15, 15);
                  stroke(100);
                  noFill();
                  strokeWeight(2.5);
                  translate(7.5, 0);
                  arc(0, 0, 7.5, -10, 0, 180);
                  popMatrix();
              popMatrix();
          }
          //}
          break;

        case 'patio':
          //{
          image(img.patio, 0, 0);
          pushMatrix();
          translate(390, 270);
          scale(0.8);
              image(img.kate, 50, 0);
              image(img.miz,0, 0);
          popMatrix();
            
                pushStyle();
                fill(87, 199, 130);
                noStroke();
                if(knots === "m"){
                    ellipse(147, 289, 28, 28);
                }
                if(knots === "mt"){
                    ellipse(140, 244, 18, 18);
                }
                if(knots === "mtbd"){
                    ellipse(159, 330, 12, 12);
                }
                else {
                    if(knots === "mtb"){
                        newMes("A matchstick appeared", 120, 270, 15, true);
                        inv.add("matches");
                        knots += "d";
                        addEvent("matches-acquired");
                    }
                    else if (knots !== "" && knots !=="m" && knots !=="mt"){
                        newMes("Hmm...\nsomething went wrong", 120, 270, 15, true);
                        knots = "";
                    }
                }
                
                popStyle();
          //}
          break;

        case 'lab':
          //{
          image(img.lab, 0, 0);
          
          //Orange vials 
          pushMatrix();
          translate(90, 350);
          for (var i = 0; i < 80; i += 10) {
            fill(255, 100);
            rect(i + 20, 5, 5, 20, 0, 0, 50, 50);
            fill(255, 100);
            ellipse(i + 22.5, 5, 5, 2.5);
        
            fill(196, 105, 0);
            rect(i + 20, 20, 5, 10, 0, 0, 50, 50);
            fill(166, 86, 0);
            ellipse(i + 22.5, 20, 5, 2.5);
          }
        
          //Fire
          for (var i = 0; i < 80; i++) {
            stroke(255, 111, 0, 200);
            strokeWeight(1.5);
            line(i + 20, 10, i + random(-25, 25) + 20, -20 + random(0, 25));
            stroke(255, 255, 0, 100);
            line(i + 20, 10, i + random(-25, 25) + 20, -20 + random(0, 35) + 5);
          }
          
          noStroke();
        
          //Orange vial stand
          fill(0);
          rect(10, 10, 5, 20);
          rect(10, 10, 90, 2.5);
          rect(100, 10, 5, 20);
          popMatrix();
        
        if(!isEvent("pickup-red-beaker")){
          beaker(350, 340, color(200, 0, 0));
        }
        if(!isEvent("pickup-yellow-beaker")){
          beaker(230, 345, color(255, 255, 0));
        }
          //Empty Vials 
          pushMatrix();
          scale(1.25);
          translate(210, 275);
          var clr = color(255, 255, 255, 0);
          
          if(!isEvent("orange-vial")){
              if(isEvent("yellow-vial")){
                  clr = color(255, 255, 0); // yellow
              }
              else if(isEvent("red-vial")){
                  clr = color(200, 0, 0); // red
              }
          }
          else {
              clr = color(196, 105, 0); // orange
          }
          
          for (var i = 0; i < 30; i += 10) {
            fill(255, 100);
            rect(i + 20, 5, 5, 20, 0, 0, 50, 50);
            fill(255, 100);
            ellipse(i + 22.5, 5, 5, 2.5);
            
            fill(clr);
            rect(i + 20, 15, 5, 10, 0, 0, 50, 50);
            if(clr !== color(255, 255, 255, 0)){
                fill(0, 0, 0, 50);
                ellipse(i + 22.5, 15, 5, 2.5);
            }
          }
        
        if(isEvent("orange-vial") && isEvent("orange-litup")){
          //Fire
          for (var i = 0; i < 25; i++) {
            stroke(255, 111, 0, 200);
            strokeWeight(1.5);
            line(i + 20, 10, i + random(-25, 25) + 20, -20 + random(0, 25));
            stroke(255, 255, 0, 100);
            line(i + 20, 10, i + random(-25, 25) + 20, -20 + random(0, 35) + 5);
          }
        }
          noStroke();
          
        
          //Empty vial stand
          fill(0);
          rect(13, 10, 4, 20);
          rect(13, 10, 35, 2.5);
          rect(48, 10, 4, 20);
          popMatrix();
        
          fill(0, 50);
          quad(410, 500, 530, 500, 550, 550, 400, 550);
          fill(0, 20);
          quad(410, 500, 530, 500, 535, 510, 407.5, 510);
          
        if(isEvent("orange-litup")){    
            if(!isEvent("pickup-doll")){
                if(isEvent("doll-clean")){
                    image(img.mizhuchi_doll, 430, 490);
                }
                else {
                    image(img.mizhuchi_doll_dirty, 430, 490);
                }
            }
        }
          
          if(isEvent("radio-over")){
              pushMatrix();
              translate(590, 90);
              scale(-0.8, 0.8);
                  //Door
                  fill(48, 48, 48);
                  rect(0, 140, 5, 390);
                  fill(71, 71, 71);
                  quad(5, 140, 75, 175, 75, 435, 5, 530);
                
                  //Doorknob 
                  pushMatrix();
                  translate(-45, 20);
                  fill(179, 174, 75);
                  rect(66, 310, 10, 10, 5);
                  fill(209, 203, 86);
                  ellipse(72, 315, 7.5, 20);
                  popMatrix();
              popMatrix();
          }
          else {
              if(isEvent("radio-started")){
              pushMatrix();
              translate(-15, 60);
              fill(255, 255, 255, 200+((frameCount%5)*20));
              quad(85, 165, 107.5, 157.5, 107.5, 232.5, 85, 250);
              popMatrix();
              if(bubbles.length === 0){
                  addEvent("radio-over");
                  trans = 255;
              }
              }
          }

          //}
          break;

        case 'cellar':
          //{
          image(img.cellar, 0, 0);
          if(isEvent("cellar-gate-opened")){
              image(img.cellar2, 0, 0);
              image(img.jim, 160, 180, 500, 500);
              if(!isEvent("mrb-disappear")){
                  image(img.mrb, 230, 200, 500, 500);
                  if(bubbles.length === 0){
                      addEvent("mrb-disappear");
                      trans = 255;
                      newMes("?: \"Hey, it's me again!\nYou see that bomb?\"", -20, 230, 18);
          newMes("?: \"If you don't diffuse that,\nyour baked potato factory\nwill blow up!\"", -20, 230, 18);
          newMes("?: \"Now, where did I leave that\ndoll of mine...the patio? lab?\"", -20, 230, 18);
                  }
              }
              
              
              // BOMB {
              pushMatrix();
              translate(300, 200);
                pushStyle();
                    fill(28, 28, 28);
                    rect(0, 0, 150, 80);
                    fill(0, 0, 0);
                    rect(5, 5, 140, 20); // text
                    
                    fill(255, 0, 0, (frameCount%120)/120 * 255);
                    if(!isEvent("bomb-deactivated")){
                        textSize(18);
                        textAlign(CENTER, CENTER);
                        text("BOMB ACTIVE!", 75, 15);
                        if(slotColor[0] === 0 && slotColor[1] === 1 && slotColor[2] === 2){
                            addEvent("bomb-deactivated");
                            trans = 255;
                            newMes("A path has appeared", 180, 200, 18);
                        }
                    }
                    else {
                        pushMatrix();
                        translate(-300, -200);
                        translate(250, 270);
                        scale(0.6);
                          pushMatrix();
                          translate(0, 0);
                          scale(0.2);
                          fill(69, 69, 69);
                          quad(-50, 600, 650, 600, 500, 485, 100, 485); //Floor
                          popMatrix();
                          pushMatrix();
                          translate(3, 6);
                          scale(0.19);
                          fill(26, 26, 26);
                          quad(-50, 600, 650, 600, 500, 485, 100, 485); //Floor
                          popMatrix();
                        popMatrix();
                    }
                    
                    fill(bomb_colors[slotColor[0]], 170);
                    rect(5, 30, 140/3, 45);
                    fill(bomb_colors[slotColor[1]], 170);
                    rect(5 + (140/3), 30, 140/3, 45);
                    fill(bomb_colors[slotColor[2]], 170);
                    rect(5 + (140*2/3), 30, 140/3, 45);
                popStyle();
            popMatrix();
            //}
            
          }
          else {
            if(!isEvent("given-muffin")){
                image(img.goon, 60, 330);
            }
            if(!isEvent("taken-muffin")){
                image(img.muffin, 430, 300);
            }
          }
            
          fill(0);
          noStroke();
          ellipse(30, 260, 7, 15);
          
        image(img.miz, 460, 300);
        image(img.kate, 490, 350);
          //}
          break;

        case 'construction':
          //{
          image(img.construction, 0, 0);
        image(img.jim, 460, 300);
        image(img.miz, 390, 350);
        image(img.kate, 490, 350);
        if(!isEvent("goon1-leave")){
            image(img.goon, 50, 300);
        }
        if(!isEvent("goon2-leave")){
            image(img.goon, 100, 370);
        }
        if(isEvent("goon1-leave") && isEvent("goon2-leave")){
            loadScene("Win");
        }
          //}
          break;
      }
};

var debugging = function(){
    if (keys[71] /* G key */) {
    if (CoordsForPrintln.setFirst === true) {
      CoordsForPrintln.x = mouseX;
      CoordsForPrintln.y = mouseY;
      CoordsForPrintln.setFirst = false;
    }
    CoordsForPrintln.w = mouseX - CoordsForPrintln.x;
    CoordsForPrintln.h = mouseY - CoordsForPrintln.y;
  }
  if (keys[72] /* H key */) {
    interShow = !interShow;
    keys[72] = false;
  }
  // if(keys[72]){
  //     println(inv.items);
  // }

  if (false) // setting size for each prop image
  {
    background(0, 0);
    var c = lerpColor(color(18, 50, 59),color(255),0.5);
    pushMatrix();
    translate(5,5);
    scale(1);
        fill(191, 212, 255);
        noStroke();
        rect(2,0,36,10,10,10,0,0);
        fill(c);
        quad(0,5,40,5,35,40,5,40);
        fill(0);
        ellipse(10, 15, 5, 5);
        noFill();
        stroke(0);
        arc(10, 5, 20, 20, 90, 180);
    popMatrix();
    
    // return get(0, 0, 50, 50);
    
    noFill();
    stroke(255, 0, 0);
    strokeWeight(1);
    rect(0, 0, 50, 50);
  }
  
  if(false){
    background(0);
    // translate(0, 0);
    // hotel(100, 100);
    // houseF();
    // bedF(true);
    // rightRoomF();
    // leftRoomF();
    // bathF();
    // hallMidF();
    // image(img.hallL, 0, 0);
    // image(img.hallR, 0, 0);
    // image(img.vent, 0, 0);
    // image(img.control, 0, 0);
    // image(img.lobby, 0, 0);
    // closet();
    // poolF();
    // gymF();
    // image(img.alcove, 0, 0);
    // image(img.patio, 0, 0);
    // image(img.lab, 0, 0);
    
    // image(img.construction, 0, 0);
  }
  if(false){
    fill(255);
    noStroke();
    textSize(32);
    textAlign(LEFT, TOP);
    text(this.__frameRate, 0,0);
    
    textAlign(CENTER, CENTER);
  }
};

draw = function() {
  background(255);
  setKALoopTimeout(10000); //Stall oh noes!  
  cursor('default');
  rectMode(CORNER);

  if (scene === "load") {
    load(firstScene);
    reset();
  }
  else if (scene === "game") {
    isEnd = (curPage === end);
    if (!isEnd) {
      drawScene();
      
      if (curPage !== "menu" && curPage !== "cut") {
        if (bubbles.length > 0 && curPage !== 'load') {
          bubbles[0].go();
          clicked = false;
        }
        for (var i = 0; i < inters.length; i++) {
          if(interShow){
            inters[i].show();
          }
          inters[i].interact(mouseX, mouseY);
        }
        for (var i = 0; i < roomBtn.length; i++) {
          roomBtn[i].all();
        }

        inv.all();
        scrollButtons();
        selectFunction();
      }
    }
    else {
      background(0);
      fill(255);
      textSize(42);
      textAlign(CENTER, CENTER);
    //   text("More gameplay coming", width / 2, height / 2);
      text("You Escaped", width / 2, height / 2 - 10);
      textSize(18);
      text("(You Win)", width / 2, height / 2+ 30);
      textSize(26);
      text("click to go back to menu", width / 2, height*(3/4) + 60);
      if (clicked) {
        reset();
        loadScene("menu");
        isEnd = false;
      }
    }
  }

  drawTrans();
  
  clicked = false;
};

// End 
