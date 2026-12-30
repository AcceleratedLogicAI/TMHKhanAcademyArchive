/**
I mean no offense with the translation :P
Miss you guys =)
made this in about an hour 
*/

noStroke();

var xOff = 0;

var bgFunction = function(c) {
    background(0, 0);
    for(var i = 0; i <= 200; i += 2) {
        var yOff = 0;
        for(var j = 0; j <= 400; j += 2) {
            var bright = map(noise(xOff, yOff), 0, 1, -100, 400);
            stroke(c, bright);
            strokeWeight(2);
            point(i, j);
            yOff += 0.06;
        }
        xOff += 0.04;
    }
};

bgFunction(color(0, 97, 31));
var backGround = get(0, 0, 120, 200);

background(255, 255, 255);
noStroke();

var fill1=color(0, 0, 0);
var fill2=color(31, 21, 33);
for(var i =0; i < height; i++){
    fill(lerpColor(fill1, fill2, i/560));
    rect(0, i, width, 1);
}

image(backGround, 0, 0, 600, 600);
filter(BLUR,2);

for(var i = -29; i < 594; i += 8){
    fill(16, 122, 110, 10);
    ellipse(279, 435, i, i/ -0.5);
}

fill(0, 0, 0);
beginShape();
vertex(44, 600);
bezierVertex(19, 84, 408, -423, 533, 600);
endShape();

for(var i = -29; i < 360; i += 8){
    fill(168, 9, 9, 10);
    ellipse(279, 435, i, i/ -0.5);
}

fill(255, 255, 255);
beginShape();
vertex(138, 600);
bezierVertex(88, 84, 420, -168, 427, 600);
endShape();

fill(15, 15, 15);
ellipse(309, 619, 707, 130);

// goo
fill(0, 0, 0);
ellipse(276, 571, 215, 9);
ellipse(276, 576, 289, 9);
ellipse(276, 587, 119, 5);
ellipse(292, 581, 189, 10);
ellipse(371, 581, 189, 10);
ellipse(137, 581, 33, 3);

// portal
fill(255, 163, 255, 10);
for(var i = -29; i < 360; i += 40){
    for(var j = -29; j < 74; j += 7){
        pushMatrix();
            translate(273, 311);
            rotate(i);
            textSize(j);
            text("死神", 47, 0);
        popMatrix();
    }
}

fill(173, 0, 173, 10);
textSize(44);

for(var i = -29; i < 360; i += 40){
    pushMatrix();
    translate(273, 311);
    rotate(i);
    text("死神", 60, 0);
    popMatrix();
}

// arm
fill(26, 26, 26);

beginShape();
vertex(222, 257);
bezierVertex(206, 264, 206, 339, 172, 347);
bezierVertex(153, 355, 168, 380, 180, 390);
bezierVertex(204, 355, 208, 336, 222, 286);
endShape();

fill(28, 28, 28);
ellipse(168, 376, 29, 51);

fill(19);
ellipse(166, 376, 25, 38);

fill(0, 0, 0);
ellipse(166, 369, 25, 38);


// body
fill(0, 0, 0);
beginShape();
vertex(217, 534);
bezierVertex(208, 545, 212, 532, 193, 578);
bezierVertex(302, 565, 248, 591, 374, 574);
bezierVertex(335, 504, 382, 529, 332, 408);
endShape(CLOSE);

// body
fill(36, 36, 36);
beginShape();
vertex(227, 454);
bezierVertex(209, 494, 225, 493, 217, 534);
bezierVertex(255, 550, 260, 513, 328, 534);
bezierVertex(311, 470, 376, 492, 335, 388);
endShape();

// body
fill(28, 28, 28);
beginShape();
vertex(227, 305);
bezierVertex(209, 367, 250, 386, 219, 463);
bezierVertex(296, 470, 259, 494, 315, 517);
bezierVertex(338, 470, 316, 447, 315, 403);
endShape();

// body
fill(18, 18, 18);
beginShape();
vertex(248, 257);
bezierVertex(242, 251, 206, 251, 219, 277);
bezierVertex(243, 345, 208, 395, 324, 472);
bezierVertex(354, 453, 326, 414, 355, 371);
bezierVertex(313, 342, 358, 235, 294, 253);
endShape();

// red body
fill(77, 0, 0);
beginShape();
vertex(248, 257);
bezierVertex(276, 251, 214, 251, 239, 277);
bezierVertex(340, 345, 208, 377, 364, 435);
bezierVertex(389, 374, 326, 388, 393, 328);
bezierVertex(313, 342, 358, 235, 251, 253);
endShape();

// hood
fill(4);
beginShape();
vertex(252, 185);
bezierVertex(210, 181, 230, 224, 218, 238);
bezierVertex(217, 254, 250, 223, 237, 214);
endShape();

// hood
fill(4);
beginShape();
vertex(252, 185);
bezierVertex(233, 201, 219, 254, 270, 264);
bezierVertex(347, 264, 278, 188, 252, 185);
endShape();

// face
fill(0, 0, 0);
beginShape();
vertex(268, 214);
bezierVertex(255, 230, 219, 257, 266, 264);
bezierVertex(319, 261, 287, 228, 268, 214);
endShape();

fill(0, 0, 0);
ellipse(273, 250, 57, 38);

fill(0, 0, 0);
ellipse(273, 254, 41, 48);

fill(0, 0, 0);
ellipse(273, 250, 37, 38);

// eyes
fill(41, 0, 0);
ellipse(288, 251, 4, 4);
ellipse(261, 249, 4, 4);

// teeeth
fill(33, 33, 33);
rect(266, 257, 1, 9);
rect(269, 261, 1, 4);
rect(272, 261, 1, 7);
rect(275, 261, 1, 7);
rect(278, 261, 1, 4);
rect(281, 257, 1, 9);

// Scyth blade
fill(168, 168, 168);
beginShape();
vertex(116, 94);
bezierVertex(229, 56, 393, -16, 541, 186);
bezierVertex(529, 181, 314, -16, 164, 171);
endShape();

fill(87, 87, 87);
beginShape();
vertex(148, 146);
bezierVertex(229, 56, 393, 35, 541, 186);
bezierVertex(529, 187, 314, -16, 164, 171);
endShape();

// hand
fill(255);
ellipse(165, 370, 12, 26);

// Scyth handle
fill(54, 40, 40);
beginShape();
vertex(105, 94);
bezierVertex(228, 235, 120, 257, 173, 549);
vertex(184, 549);
bezierVertex(127, 250, 235, 238, 115, 94);
endShape(CLOSE);

// hand
fill(255, 255, 255);
rect(156, 366, 9, 2, 9);
rect(156, 370, 10, 2, 9);
rect(156, 375, 8, 2, 9);
rect(156, 379, 4, 2, 9);

for(var i = -29; i < height; i += random(40, -18)){
    for(var j = -65; j < width; j += random(31, 80)){
        noStroke();
        fill(217, 217, 217, 3);
        rect(i, j, random(-122, 148), random(9, 139));
    }    
}

// logo{
textSize(15);
fill(168, 233, 255);
text("N",581,597);
fill(87, 255, 168);
text("N",585,597);
// }

pushMatrix();
translate(-9, 15);
fill(20);
ellipse(409, 495, 69, 69);
fill(247, 156, 200, 90);
ellipse(426, 495, 9, 9);
ellipse(440, 495, 9, 9);
ellipse(435, 510, 6, 6);
stroke(20, 20, 20);
strokeWeight(30);
line(408, 522, 420, 550);
strokeWeight(20);
line(423, 555, 440, 541);
line(455, 558, 440, 541);
line(400, 555, 404, 532);
popMatrix();

text("♫",440, 509 );
text("♫",451, 491 );

textSize(123);
fill(255, 255, 255, 90);
text("你\n很\n胖",9, 136);
translate(584, 136);
scale(-1, 1);
text("你\n很\n胖",0, 0);

