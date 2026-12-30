
/** 

Hey guys! Soryy its been a while! I hope you like this graphic! Just a little is just something I decided to make.

The saying is just something I made on the spot haha. 

Welp without further ado! I present a graphic, again! :D

@Subscribe
https://www.khanacademy.org/computer-programming/redraven9s-sub-page/4557183706906624




Sometimes we have to look...

**/ 

//Released Sat Oct 3 26 4:14

/** Codeth Codeth here is thy Codeth **/

//{

background(0, 0, 0, 0);
 

for (var a = 0; a <= 600; a++) {
       
    var c1 = color (103, 132, 161);
    var c2 = color (0, 62, 89);
   
    stroke(lerpColor(color(c1), color(c2), a/height));
    line(0, a, width, a);
   
}



var Gradiant2 = get();

//} Gradiant

//{

background(0, 0, 0, 0);
 

for (var a = 0; a <= 600; a++) {
       
    var c1 = color (65, 84, 102, 120);
    var c2 = color (11, 69, 94, 255);
   
    stroke(lerpColor(color(c1), color(c2), a/height));
    line(0, a, width, a);
   
}



var Gradiant3 = get();

//} Gradiant

//{

background(0, 0, 0, 0);
 

for (var a = 0; a <= 600; a++) {
       
    var c1 = color (114, 174, 207);
    var c2 = color (255, 163, 71);
   
    stroke(lerpColor(color(c1), color(c2), a/height));
    line(0, a, width, a);
   
}



var Gradiant = get();

//} Gradiant

//{

background(0, 0, 0, 0);

noStroke();
fill(255, 255, 255, 6);

for (var a = 0; a <= 173; a++) {
   
    var x = random(-42, 792);
    var y = random(-6,  416);
    var s = random(1, 46);
   
   
    ellipse(x, y, s+200, s);
   
   
}

   
var Clouds = get();

//} Clouds

//{

background(0, 0, 0, 0);

noStroke();
fill(0, 33, 105, 10);

for (var a = 0; a <= 220; a++) {
   
    var x = random(-42, 792);
    var y = random(327,  558);
    var s = random(1, 11);
   
   
    ellipse(x, y, s+200, s);
   
   
}

   
var WaterTexture = get();

//} Water Texture

//{

background(0, 0, 0, 0);
 
randomSeed(57);

pushMatrix();


    for (var a = 0; a  <= 500; a++) {
 
    var w = color(255, 255, 255);
    var x = random(-200, 1000);  
    var y = random(-92, 556);    
    var r1 = random(0, 19);
   
    strokeWeight(5);
    stroke(w, r1);
    line(x, y, 400, 329);
   

}

popMatrix();


filter(BLUR, 5);

var SunLight = get();

//} Sun Light

//{

background(0, 0, 0);

background(176, 169, 146);


noStroke();
fill(168, 159, 131);
   
for (var a = 0; a <= 173; a++) {
   
    var x = random(-20, 800);
    var y = random(394,  560);
    var s = random(1, 31);
   
   
    ellipse(x, y, s+100, s);
   
   
}

fill(186, 178, 152, 50);
   
for (var a = 0; a <= 1703; a++) {
   
    var x = random(-20, 805);
    var y = random(417,  491);
    var s = random(1, 10);
   
   
    ellipse(x, y, s, s);
   
   
}


var MskImage = get(0, 0, width, height);

//} The Masked Image

//{

background(0);

noStroke();
fill(255);

pushMatrix();

beginShape();
vertex(-58, 458);
bezierVertex(256, 469, 166, 370, 520, 441);
bezierVertex(634, 465, 739, 447, 800, 454);
bezierVertex(881, 501, 1070, 589, -106, 567);
endShape();
popMatrix();


var Mask = get(0, 0, width, height);

MskImage.mask(Mask);

//} The Masked Shape

//{

background(0, 0, 0, 0);

pushMatrix();

translate(0, -21);
scale(0.4);

    stroke(23, 46, 13, 90);
   
    for (var a = 0; a <= 76; a++) {
   
    var x = random(70, 346);
    var y = random(311,  281);
    var xs = random(-20, 20);
    var ys = random(-9, -25);
   
   
    line(x, y-10, x+xs, y+ys+-45);
   
   
    }
   
    filter(BLUR, 1);
 
popMatrix();  
   
var Grass = get();

//} Grass 1

//{
background(0, 0, 0, 0);

pushMatrix();

translate(-83, 321);
rotate(-1);
image(Grass, 0, 0, width, height);

popMatrix();

pushMatrix();

translate(-142, 291);
rotate(9);
image(Grass, 160, 0, width, height);

popMatrix();

pushMatrix();

translate(-46, 278);
rotate(18);
image(Grass, 160, 0, width, height);

popMatrix();
pushMatrix();

translate(24, 307);
rotate(16);
image(Grass, 160, 0, width, height);

popMatrix();
pushMatrix();

translate(76, 370);
rotate(2);
image(Grass, 160, 0, width, height);

popMatrix();
pushMatrix();

translate(157, 377);
rotate(1);
image(Grass, 160, 0, width, height);

popMatrix();
pushMatrix();

translate(240, 371);
rotate(3);
image(Grass, 160, 0, width, height);

popMatrix();
pushMatrix();

translate(325, 363);
rotate(7);
image(Grass, 160, 0, width, height);

popMatrix();
pushMatrix();

translate(407, 372);
rotate(7);
image(Grass, 160, 0, width, height);

popMatrix();
pushMatrix();

translate(488, 388);
rotate(5);
image(Grass, 160, 0, width, height);

popMatrix();
pushMatrix();

translate(554, 429);
rotate(-7);
image(Grass, 160, 0, width, height);

popMatrix();


var Grass2 = get();

//} Grass 2

//{

background(0, 0, 0, 0);

pushMatrix();

translate(0, -21);
scale(0.4);

    stroke(46, 79, 18);
   
    for (var a = 0; a <= 250; a++) {
   
    var x = random(2, 355);
    var y = random(137,  418);
    var xs = random(-20, 20);
    var ys = random(-9, -25);
   
   
    line(x, y-10, x+xs, y+ys+-45);
   
   
    }
   
    filter(BLUR, 1);
 
popMatrix();  
   
var Grass3 = get();

//} Grass 3

//{

background(0, 0, 0, 0);

noStroke();
fill(255, 255, 255);

for (var a = 0; a <= 153; a++) {

var x = random(0, 800);
var y = random(0, 323);
var s = random(0, 4);

ellipse(x, y, s, s);  
   
   
}


var Stars = get();

//} Stars

//{

background(0, 0, 0, 0);

pushMatrix();

translate(0, -21);

    strokeWeight(2);
    stroke(25, 54, 27);
   
    for (var a = 0; a <= 250; a++) {
   
    var x = random(86, 355);
    var y = random(261,  291);
    var xs = random(-20, 20);
    var ys = random(-9, -47);
   
   
    line(x, y-10, x+xs, y+ys+-45);
   
   
    }
   
    filter(BLUR, 2);
 
popMatrix();  
   
var Grass4 = get();

//} Grass 4

//{

background(0, 0, 0, 0);

noFill();
strokeWeight(1.9);
stroke(0, 0, 0, 60);
arc(100, 310, 100, -13, -9, 23);
arc(200, 310, 100, -11, 155, 184);

var Bird = get();

//} Bird

//{

background(0, 0, 0, 0);



randomSeed(23);
for (var a = 0; a <= 17; a++) {

var x = random(297, 832);
var y = random(-229, 67);
var s = random(0, 12);

image(Bird, x, y);

   
}

for (var a = 0; a <= 9; a++) {

var x = random(-127, 215);
var y = random(-231, 45);


image(Bird, x, y);

   
}


var Birds = get(); //} Birds

//{

background(0, 0, 0);

background(94, 70, 64);


noStroke();
fill(71, 54, 50);
    
for (var a = 0; a <= 173; a++) {
    
    var x = random(-92, 491);
    var y = random(-10,  359);
    var s = random(1, 16);
    
    
    ellipse(x, y, s, s+100);
    
   
}

fill(110, 94, 88);
    
for (var a = 0; a <= 173; a++) {
    
    var x = random(-69, 525);
    var y = random(54,  183);
    var s = random(1, 6);
    
    
    ellipse(x, y, s+100, s);
    
   
}

fill(0, 0, 0, 20);
rect(0, 0, 500, 300);


var MskImage5 = get(0, 0, width, height); 

//} The Masked Image

//{

background(0); 

pushMatrix();

scale(0.5);

noStroke();
fill(255); 
beginShape();
vertex(30, 109);
bezierVertex(50, 149, 80, 148, 80, 148);
bezierVertex(144, 148, 156, 148, 211, 148);
bezierVertex(223, 148, 260, 148, 276, 109);
bezierVertex(223, 120, 29, 114, 30, 109);
endShape();


popMatrix();

var Mask = get(0, 0, width, height); 

MskImage5.mask(Mask); 

//} The Masked Shape

//{


var c = color(255, 255, 255);

background(0, 0, 0, 0);

pushMatrix();

translate(145, 325);

scale(0.2);

strokeWeight(8);
stroke(c);
noFill();
beginShape();
vertex(89, 130);
bezierVertex(123, 176, 102, 150, 129, 187);
bezierVertex(98, 223, 123, 249, 168, 244);
bezierVertex(166, 223, 173, 249, 143, 121);
bezierVertex(164, 223, 166, 249, 187, 320);
bezierVertex(151, 300, 200, 410, 184, 129);
bezierVertex(138, 131, 328, 153, 231, 234);
bezierVertex(234, 252, 265, 390, 307, 275);
endShape();

beginShape();
vertex(286, 198);
bezierVertex(270, 254, 244, 158, 302, 217);
endShape();

var f = createFont("comic sans ms");
rotate(-5);
textFont(f,55);
textAlign(LEFT);
fill(c);
text("RedRaven9", -149, 315);

popMatrix();

var Logo = get();

//} Logo

//{

background(0, 0, 0, 0);

image(Gradiant, 0, 0);
image(Clouds, 0, 0);

noStroke();
fill(255, 255, 255);
ellipse(400, 329, 100, 100);

image(Stars, 0, 0);

image(Gradiant2, 0, 329, width, 173);

pushMatrix();

translate(0, 668);
scale(1, -1);
image(Stars, 0, 0);

popMatrix();

pushMatrix();

scale(1, -1);
translate(-4, -658);
image(Birds, 0, 0);
image(Birds, 0, 0);


popMatrix();

image(Gradiant3, 0, 329, width, 173);

fill(84, 110, 133, 120);
for (var a = 0; a <= 153; a++) {

var x = random(0, 800);
var y = random(329, 329);
var s = random(0, 12);

ellipse(x, y, s+54, s);  
   
   
}


fill(255, 255, 255);
ellipse(410, 333, 50, 3);
ellipse(389, 340, 66, 3);
ellipse(404, 350, 70, 3);
ellipse(383, 359, 49, 2);
ellipse(405, 369, 30, 2);
ellipse(420, 356, 11, 2);
ellipse(436, 339, 16, 2);
ellipse(370, 333, 11, 2);


image(WaterTexture, 0, 0);

pushMatrix();

translate(44, 18);
image(MskImage5, 377, 287);

fill(52, 72, 89);
ellipse(456, 361, 100, 6);
ellipse(495, 359, 67, 6);
ellipse(407, 359, 46, 5);

popMatrix();


image(MskImage, 0, -8);



fill(85, 107, 70);

beginShape();
vertex(-58, 407);
bezierVertex(147, 393, 172, 454, 280, 461);
bezierVertex(494, 463, 465, 467, 706, 488);
bezierVertex(848, 495, 951, 442, 885, 494);
bezierVertex(764, 501, 1070, 589, -106, 567);
endShape();

image(Grass2, -45, -4);
image(Grass2, 0, 0);
image(Grass2, 13, 0);
image(Grass2, -11, -5);
image(Grass2, -11, 21);
image(Grass2, 11, 28);
image(Grass2, 11, 47);
image(Grass2, -24, 16);
image(Grass2, 2, 35);
image(Grass2, -35, 42);
image(Grass2, -209, 42);
image(Grass2, -209, 16);

pushMatrix();

translate(71, 24);
rotate(11);
image(Grass3, 0, 351);
popMatrix();
pushMatrix();

translate(236, 67);
rotate(17);
image(Grass3, 0, 351);
popMatrix();
pushMatrix();

translate(256, 85);
rotate(0);
image(Grass3, 0, 357);
popMatrix();
pushMatrix();

translate(482, 85);
rotate(11);
image(Grass3, 0, 361);
popMatrix();
pushMatrix();

translate(618, 96);
rotate(11);
image(Grass3, 0, 351);
popMatrix();
pushMatrix();

translate(668, 115);
rotate(2);
image(Grass3, 0, 351);
popMatrix();


image(Grass4, 541, 263);

pushMatrix();

rotate(-10);

image(Grass4, 282, 372);
rotate(-10);
image(Grass4, -35, 441);
popMatrix();

image(Bird, 266, -2);
image(Bird, 280, 5);
image(Bird, 276, -17);
image(Bird, 294, -4);
image(Bird, 266, -2);
image(Bird, 280, 5);
image(Bird, 276, -17);
image(Bird, 294, -4);
image(Bird, 266, -2);
image(Bird, 280, 5);
image(Bird, 276, -17);
image(Bird, 294, -4);

pushMatrix();

translate(-259, -100);

image(Bird, 243, -2);
image(Bird, 302, 16);
image(Bird, 276, -17);
image(Bird, 310, -20);
image(Bird, 277, 7);
image(Bird, 253, 16);
image(Bird, 253, -30);
image(Bird, 294, -4);

popMatrix();

image(Birds, 0, 0);


image(SunLight, 0, 0);

image(Logo, 585, 102, width, height);

fill(255); 

textFont(createFont("cursive Bold"), 33);
textAlign(CENTER);

text("Sometimes we have to look with different eyes, to see world and different skies.", 20, 90, 765, 261);

textSize(20);
text("-RedRaven9", 414, 146, 461, 327);


var Graphic = get();
//} Full Graphic

//{

enableContextMenu();

//} Save Image
