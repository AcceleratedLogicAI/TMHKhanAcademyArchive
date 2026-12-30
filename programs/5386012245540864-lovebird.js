//based off my two lovebirds, Peaches and Tweety.
background(110, 212, 255);
translate(32, 0);
fill(240, 147, 229);
strokeWeight(4);
ellipse(160, 196, 256, 89);
//body
fill(150, 250, 125);
beginShape();
curveVertex(235,  238);
curveVertex(202,  106);
curveVertex(149,  78);
curveVertex(115,  101);
curveVertex(106, 146);
curveVertex(109, 197);
endShape();
quad(106, 144, 206, 174, 228, 214, 99, 215);
noStroke();
rect(108, 136, 25, 17, 25);
//peach face
fill(252, 125, 114);
beginShape();
curveVertex(213,  170);
curveVertex(200,  106);
curveVertex(169,  83);
curveVertex(130,  99);
curveVertex(122, 146);
curveVertex(213, 124);
endShape();

 beginShape();
curveVertex(165,  324);
curveVertex(197,  158);
curveVertex(203,  115);
curveVertex(161,  86);
curveVertex(130, 149);
curveVertex(286, 124);
 endShape();

rotate(384);
ellipse(239, 66, 19, 14);
ellipse(223, 80, 69, 43);
rotate(-384);
rotate(400);
ellipse(208, 27, 59, 22);
rotate(-400);
//beak
stroke(0);
strokeWeight(4);
fill(253, 255, 156);
beginShape();
curveVertex(119,  107);
curveVertex(200,  104);
curveVertex(182,  118);
curveVertex(190,  138);
curveVertex(213, 128);
curveVertex(222, 11);
endShape();
arc(198, 130, 37, 45, -86, 26);
arc(201, 122, 25, 27, 76, 174);
noFill();
arc(207, 216, 44, 161, -92, -73);
//body shape
noFill();
 arc(229, 150, 61, 73, -218, -167);
//eye
noStroke();
fill(255, 255, 255);
ellipse(156, 114, 15, 19);
fill(0);
ellipse(158, 114, 12, 16);
//doughnut
stroke(0, 0, 0);
fill(252, 216, 119);
beginShape();
curveVertex(204,  349);
curveVertex(297,  226);
curveVertex(256,  297);
curveVertex(79,  295);
curveVertex(30, 216);
curveVertex(110, 205);
endShape();

//icing
fill(240, 147, 229);

beginShape();
curveVertex(167,  334);
curveVertex(272,  187);
curveVertex(297,  243);
curveVertex(217,  243);
curveVertex(159, 202);
curveVertex(132, 200);
endShape();

beginShape();
curveVertex(183,  246);
curveVertex(233,  203);
curveVertex(195,  260);
curveVertex(117,  246);
curveVertex(97, 194);
curveVertex(132, 200);
endShape();

beginShape();
curveVertex(183,  246);
curveVertex(112,  203);
curveVertex(110,  242);
curveVertex(34,  233);
curveVertex(43, 181);
curveVertex(132, 200);
endShape();

noStroke();
rect(114, 196, 165, 45, 50);
rect(36, 176, 48, 45, 50);
rect(239, 179, 48, 45, 50);
rect(75, 193, 48, 45, 50);
rect(94, 196, 48, 45, 50);
//hole
stroke(0, 0, 0);
noFill();
arc(159, 189, 131, 16, -20, 197);
//sprinkles
stroke(38, 255, 0);//green
line(81, 180, 65, 185);
line(222, 202, 232, 210);
stroke(255, 255, 0);//yellow
line(233, 179, 247, 185);
line(156, 226, 150, 234);
stroke(157, 0, 255);//purple
line(122, 214, 105, 207);
line(43, 195, 49, 185);
stroke(0, 179, 255);//blue
line(195, 210, 186, 218);
line(72, 223, 61, 209);
stroke(255, 0, 0);//red
line(274, 211, 262, 220);
line(181, 241, 187, 237);