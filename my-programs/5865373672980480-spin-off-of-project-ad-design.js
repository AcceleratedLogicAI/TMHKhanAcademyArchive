/**Thanks to everyone on the team. Want to join?
https://www.khanacademy.org/computer-programming/spin-off-of-avatar-sniper-sht/6054591040897024**/
// Vars 
var scalelec = 0.1;
// Draw Function
draw = function() {
// Background
background(0, 0, 0);

// Electrical
var elec = function(x, y, r, g, b){
// 
// The Body
pushMatrix();
translate(x, y);
fill(r, g, b);
rect(349, 282, 250, 100);
rect(349, 223, 250, 59);
// The Warning Sign
fill(204, 255, 0);
pushMatrix();
translate(492, 293);
scale(1.4);
triangle(20, 12, 37, 40, 3, 40);
popMatrix();
fill(0, 0, 0);
textSize(20);
text("!", 519, 342);
// The Divider
line(470, 282, 470, 382);

/// Outlet
fill(0, 0, 0);
rect(368, 296, 20, 75, 20);
rect(429, 296, 20, 75, 20);
popMatrix();
};
pushMatrix();
scale(scalelec);
// Wire
strokeWeight(3);
noFill();
beginShape();
vertex(387, 236);
bezierVertex(399, -82, 234, 462, 258, 97);
endShape();
// The Wires
line(391, 222, 600, -4);
line(391, 234, 600, 8);
line(433, 302, 600, 58);
line(459, 264, 600, 90);
line(411, 361, 600, 12);
line(454, 234, 600, 8);
line(372, 264, 600, 20);
line(376, 264, 600, 90);
stroke(255, 0, 0);
line(391, 303, 600, 3);
line(391, 319, 600, 42);
line(438, 222, 600, 80);
line(391, 283, 600, 100);
line(391, 359, 600, 86);
line(493, 222, 600, 38);
stroke(0, 0, 0);
// Wire
noFill();
beginShape();
vertex(384, 361);
bezierVertex(399, 145, 286, 535, 179, 398);
endShape();
// The Electric things
elec(0, 0, 177, 184, 201);
elec(-181, -234, 212, 214, 210);
// The Side
noStroke();
fill(135, 139, 161);
rect(-1, 533, 480, 72);
// Triangle
triangle(0, 229, 0, 735, 384, 577);
// Side 2
rect(-2, 20, 72, 600);
popMatrix();

// Storage
var Storage_Boxes = function(x, y, s) {
  /** Author: Name@username **/
  pushMatrix();
  translate(x, y);
  scale(s);

//center big box
fill(128, 179, 124);
strokeWeight(3);
rect(18,140,209,169,1);
strokeWeight(1);
rect(23,145,199,159);
strokeWeight(2);
line(81,218,24,218);
line(93,250,83,218);
line(221,218,164,218);
line(102,331,164,218);
fill(255, 255, 255);
textSize(8);
text("Side",32,209,50,50);
text("Overside",187,211,50,50);
fill(82, 128, 82);
rect(18,57,210,83);
rect(22,61,200,74);
triangle(227,61,237,198,227,306);

// Side blue Box
var Blue_Box = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
fill(145, 208, 242);
rect(-75,115,92,139);
strokeWeight(1);
line(15,124,-65,124);
line(17,248,-65,248);
line(-54,247,-54,125);
var a = 125;
line(-54+10,247,-54+10,a);
line(-54+20,247,-54+20,a);
line(-54+30,247,-54+30,a);
line(-54+40,247,-54+40,a);
line(-54+50,247,-54+50,a);
line(-54+60,247,-54+60,a);
fill(131, 164, 230);
rect(-75,-47,171,158);
line(19,117,-73,-41);
  popMatrix();
};

Blue_Box(0,-57,1);
// Side red box
fill(138, 63, 63);
rect(96,-44,173,99);
rect(100,-37,162,87);
fill(194, 120, 120);
rect(231,56,38,164);
line(252,57,252,217);

//gas can
var Gas_Can = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
fill(113, 189, 199);
stroke(113, 189, 199);
rect(257,187,45,58);
ellipse(280,248,44,24);
fill(160, 224, 232);
ellipse(280,189,44,24);
fill(87, 159, 161);
arc(258,254,68,-118,51,86);
strokeWeight(1);
fill(92, 81, 81);
ellipse(280,182,33,20);
popMatrix();
};
Gas_Can(0,0,1);

//the small boxes facing the same way
stroke(0, 0, 0);
var Small_Box = function(x, y, s) {
  pushMatrix();
  translate(x, y);
  scale(s);
strokeWeight(3);
fill(97, 135, 94);
quad(14,74,15,6,69,41,69,114);
fill(42, 92, 44);
quad(122,74,126,6,69,41,69,114);
fill(77, 110, 60);
quad(15,6,70,-21,127,6,68,40);
strokeWeight(1);

quad(18,72,18,13,64,43,65,106);
fill(42, 92, 44);
quad(117,71,120,17,76,43,74,103);
fill(77, 110, 60);
quad(24,6,70,-16,114,5,70,32);
strokeWeight(2);

line(30,49,19,39);
line(63,75,52,67);
line(30,49,32,74);
line(44,84,52,67);
line(33,75,44,85);

line(76,75,117,47);


fill(255, 255, 255);
ellipse(70,26,10,5);
popMatrix();
}; // Code

Small_Box(45,261,1);
Small_Box(-243,-388,1);
Small_Box(16,-3,1.05);
Small_Box(-187,79,0.9);
Gas_Can(-510,-524,1);
Gas_Can(-556,-496,1);
Gas_Can(-611,-452,1);

  popMatrix();
};  
Storage_Boxes(247,250,scalelec);
scalelec = scalelec + 0.001;
// The Text
textSize(30);
fill(255, 255, 255);
text("AMONG US IS BACK!", 20, 25);
};
