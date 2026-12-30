background(6, 21, 20);

pushMatrix();
translate(-154, -46);
scale(1.76, 1.56);

//The Neck{
stroke(0);
fill(255, 176, 130);
rect(197, 146, 68, 141);
noStroke();
fill(49, 54, 48, 120);
stroke(0);
rect(197, 146, 68, 141);
//}

//The Backhair{
fill(50);
pushMatrix();
translate(176, 50);
rotate(-10);
rect(0, 0, 59, 102);
popMatrix();
//}

//The Face Outline{
fill(255, 176, 130);
beginShape();
    vertex(330, 180);
    vertex(313, 195);
    vertex(273, 281);
    vertex(249, 278);
    vertex(205, 206);
    vertex(200, 149);
    vertex(181, 165);
    vertex(165, 144);
    vertex(164, 121);
    vertex(185, 95);
    vertex(197, 117);
    vertex(197, 94);
    vertex(222, 77);
    vertex(228, 42);
    vertex(261, 41);
    vertex(290, 74);
    vertex(352, 37);
endShape(CLOSE);
//}

//The Face Shadow{
noStroke();
fill(49, 54, 48, 120);
beginShape();
    vertex(249, 278);
    vertex(205, 206);
    vertex(200, 149);
    vertex(181, 165);
    vertex(165, 144);
    vertex(164, 121);
    vertex(185, 95);
    vertex(197, 117);
    vertex(197, 94);
    vertex(222, 77);
    vertex(212, 94);
    vertex(215, 109);
    vertex(226, 125);
    vertex(221, 148);
    vertex(229, 170);
    vertex(230, 201);
    vertex(222, 212);
endShape(CLOSE);
//}

//The Ear Lines{
stroke(0);
pushMatrix();
translate(0, -4);
line(164, 142, 183, 120);
line(192, 132, 183, 120);
line(192, 132, 183, 144);
line(192, 151, 183, 144);
popMatrix();
//}

//The Scar{
noFill();
pushMatrix();
translate(0, 12);
triangle(215, 140, 228, 160, 227, 160);
triangle(234, 182, 227, 160, 228, 160);
popMatrix();
//}

//The Mouth{
pushMatrix();
translate(-18, -8);
scale(1.1, 1.1);
line(227, 197, 234, 207);
line(269, 218, 234, 207);
line(269, 218, 274, 214);
popMatrix();
//}

//The Nose{
pushMatrix();
scale(1, 1.1);
translate(0, -2);
line(270, 195, 284, 121);
line(270, 195, 248, 181);
line(259, 167, 248, 181);
popMatrix();
//}

//The Front Hair{
fill(16);
beginShape();
    vertex(188, 42);
    vertex(188, 49);
    vertex(261, 51);
    vertex(289, 76);
    vertex(352, 39);
    vertex(352, 28);
    vertex(180, 32);
    vertex(177, 28);
endShape(CLOSE);

stroke(97, 93, 93);
noFill();
curve(273, 26, 280, 70, 271, 31, 223, 61);
curve(314, 26, 295, 73, 325, 31, 411, 61);
//}

//The Left Eye{
pushMatrix();
translate(44, -61);
rotate(15);
fill(255);
noStroke();
beginShape();
vertex(264, 126);
vertex(254, 135);
vertex(246, 134);
vertex(232, 125);
vertex(243, 122);
endShape();

fill(87, 188, 255);
ellipse(241, 128, 13, 12);
fill(4, 5, 5);
ellipse(241, 128, 6, 6);

fill(0);
stroke(0);
beginShape();
vertex(222, 122);
vertex(244, 138);
vertex(254, 137);
vertex(260, 130);
vertex(253, 135);
vertex(246, 135);
vertex(232, 125);
vertex(262, 124);
vertex(243, 121);
endShape();
popMatrix();
//}

//Eye function(only for the right eye.{
var eye = function(x, y, s, s2, r){
pushMatrix();
translate(x, y);
scale(s/50, s2);
rotate(r);
scale(1.0, 1.0);
fill(255);
noStroke();
beginShape();
vertex(264, 126);
vertex(254, 135);
vertex(246, 134);
vertex(232, 125);
vertex(243, 122);
endShape();

fill(87, 188, 255);
ellipse(253, 128, 13, 12);
fill(4, 5, 5);
ellipse(253, 128, 6, 6);

fill(0);
stroke(0);
beginShape();
vertex(222, 122);
vertex(244, 138);
vertex(254, 137);
vertex(260, 130);
vertex(253, 135);
vertex(246, 135);
vertex(232, 125);
vertex(262, 124);
vertex(243, 121);
endShape();
popMatrix();};
//}

//The Right Eye{
eye(554, 36, -48, 1, -6);
//}

//The eybrows{
var eybrows = function(s, x, y, r){
fill(0);
noStroke();
pushMatrix();
translate(204 + x, 97 + y);
rotate(r);
scale(1.0/s, 1.0);
beginShape();
    vertex(22, -3);
    vertex(43, -8);
    vertex(69, 10);
    vertex(74, 10);
    vertex(67, 14);
    vertex(39, -2);
endShape();
popMatrix();
};

eybrows(0, 0, 0, 9);

eybrows(-1, 152, 34, 18);

//}
popMatrix();


















