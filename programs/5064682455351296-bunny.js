/**
 My homework entry for Sparks tutoring page
 
 https://www.khanacademy.org/computer-programming/sparks-tutoring-page/5861093117706240
**/

var colorP = color(250, 173, 227);

var colorW = color(255, 255, 255);

//background
for (var i = 0; i < height; i++) {
    noStroke(); 
    fill(lerpColor(colorW, colorP, i / height)); 
    rect(0, i, width, -45); 
}

//ears
stroke(110, 67, 6);
strokeWeight(3);
//left
fill(255, 255, 255);
 beginShape();
curveVertex(181, 291);
curveVertex(173, 146);
curveVertex(162, 70);
curveVertex(132, 81);
curveVertex(167, 161);
curveVertex(132, 200);
 endShape();
 //inside
 fill(250, 201, 168);
 noStroke();
  beginShape();
curveVertex(181, 291);
curveVertex(170, 152);
curveVertex(157, 80);
curveVertex(140, 84);
curveVertex(170, 161);
curveVertex(132, 200);
 endShape();
 //right
fill(255, 255, 255);
stroke(110, 67, 6);
  beginShape();
curveVertex(181, 291);
curveVertex(206, 146);
curveVertex(228, 70);
curveVertex(254, 81);
curveVertex(213, 161);
curveVertex(223, 89);
 endShape();
//inside
 fill(250, 201, 168);
 noStroke();
  beginShape();
curveVertex(181, 291);
curveVertex(218, 152);
curveVertex(245, 87);
curveVertex(228, 85);
curveVertex(202, 161);
curveVertex(132, 200);
 endShape();

//body
stroke(110, 67, 6);
fill(255, 255, 255);
 beginShape();
curveVertex(167, 291);
curveVertex(225, 191);
curveVertex(237, 252);
curveVertex(156, 253);
curveVertex(172, 181);
curveVertex(288, 200);
 endShape();

//head
stroke(110, 67, 6);
fill(255, 255, 255);
ellipse(194, 165, 100, 85);

//eyes
//left eye
noStroke();
fill(110, 67, 6);
ellipse(170, 170, 16, 16);
//left eye shine
fill(255, 255, 255);
ellipse(168, 167, 3, 3);
ellipse(173, 168, 4, 4);
//right eye
fill(110, 67, 6);
ellipse(220, 170, 16, 16);
//right eye shine 
fill(255, 255, 255);
ellipse(218, 167, 3, 3);
ellipse(223, 168, 4, 4);

//mouth
noFill();
stroke(110, 67, 6);
arc(191, 172, 10, 12, 40, 141);
arc(200, 172, 10, 12, 40, 141);

//nose
noStroke();
fill(242, 191, 167);
ellipse(195, 171, 11, 7);

//carrot
stroke(110, 67, 6);
fill(255, 166, 0);
 beginShape();
curveVertex(367, 141);
curveVertex(207, 212);
curveVertex(164, 233);
curveVertex(161, 246);
curveVertex(232, 221);
curveVertex(132, 200);
 endShape();
arc(218, 221, 29, 25, -129, -4);
//texture marks
stroke(255, 110, 0);
line(171, 237, 169, 233);
line(188, 237, 184, 233);
line(197, 219, 199, 224);
line(220, 230, 215, 219);
//green floof
stroke(32, 158, 9);
strokeWeight(7);
line(231, 197, 229, 207);
line(244, 206, 232, 212);
line(245, 218, 236, 217);

//arms
//left
strokeWeight(3);
stroke(110, 67, 6);
fill(255, 255, 255);
 beginShape();
curveVertex(80, 141);
curveVertex(161, 217);
curveVertex(187, 233);
curveVertex(192, 226);
curveVertex(172, 210);
curveVertex(132, 200);
 endShape();
//right
 beginShape();
curveVertex(143, 122);
curveVertex(238, 231);
curveVertex(210, 236);
curveVertex(212, 225);
curveVertex(240, 225);
curveVertex(161, 200);
 endShape();

//feet
//right
rotate(390);
ellipse(333, 87, 27, 50);
//pads
noStroke();
fill(250, 201, 168);
ellipse(338, 79, 5, 10);
ellipse(332, 73, 5, 10);
ellipse(326, 79, 5, 10);
ellipse(332, 94, -11, 20);
//left
stroke(110, 67, 6);
fill(255, 255, 255);
rotate(-420);
ellipse(9, 285, 27, 50); 
//pads
noStroke();
fill(250, 201, 168);
ellipse(3, 276, 5, 10);
ellipse(8, 269, 5, 10);
ellipse(14, 275, 5, 10);
ellipse(9, 290, -11, 20);