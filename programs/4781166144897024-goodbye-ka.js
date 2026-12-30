/*
Lets face it, KA is dead.
They killed themselves.
Thats why so many of us are leaving.
Fortunately, some really good coders have made a NEW coding site: bigger and better than KA!
So... im going there.
Bye!

(P.S. you can find me at digitsandkineto[.]com/profile/Pickles23 now :)
*/

textFont(createFont("Comic Sans MS Bold"));

function dklogo(x,y,s,r){
pushMatrix();
rotate(r);
translate(x,y);
scale(s/10);
fill(253, 58, 64);
noStroke();
rect(0, 0, 600, 600);
fill(44, 138, 255);
beginShape();
vertex(600, 0);
vertex(600, 600);
vertex(0, 600);
endShape(CLOSE);
fill(50, 122, 254);
beginShape();
vertex(395, 600);
vertex(600, 395);
vertex(600, 600);
endShape(CLOSE);
fill(229, 58, 63);
beginShape();
vertex(336, 140);
vertex(126, 352);
vertex(128, 431);
vertex(216, 393);
vertex(359, 248);
endShape(CLOSE);
fill(255);
beginShape();
vertex(69, 459);
vertex(69, 140);
vertex(150, 140);
vertex(150, 200);
vertex(135, 200);
vertex(135, 400);
vertex(150, 400);
vertex(150, 459);
endShape(CLOSE);
beginShape();
vertex(135, 459);
vertex(187, 459);
bezierVertex(232, 459, 289, 403, 289, 361);
vertex(289, 234);
bezierVertex(289, 215, 266, 140, 182, 140);
vertex(135, 140);
vertex(135, 200);
vertex(184, 200);
bezierVertex(209, 200, 226, 226, 226, 243);
vertex(226, 354);
bezierVertex(226, 371, 198, 400, 178, 400);
vertex(135, 400);
endShape(CLOSE);
beginShape();
vertex(336, 140);
vertex(399, 140);
vertex(382, 282);
vertex(487, 140);
vertex(558, 140);
vertex(458, 282);
vertex(534, 459);
vertex(468, 459);
vertex(414, 337);
vertex(366, 402);
vertex(359, 459);
vertex(294, 459);
endShape(CLOSE);
popMatrix();
}
function kalogo(x,y,s,r){
    pushMatrix();
    rotate(r);
    translate(x,y);
    scale(s/10);
    fill(20, 191, 150);
    noStroke();
    beginShape();
    vertex(16, 57);
    bezierVertex(7, 63, 1, 73, 0, 85);
    vertex(0, 191);
    bezierVertex(1, 202, 7, 213, 16, 219);
    vertex(112, 272);
    bezierVertex(122, 277, 134, 277, 144, 272);
    vertex(240, 219);
    bezierVertex(249, 213, 255, 202, 256, 191);
    vertex(256, 85);
    bezierVertex(255, 73, 249, 63, 240, 57);
    vertex(144, 4);
    bezierVertex(134, -1, 122, -1, 112, 4);
    vertex(16, 57);
    endShape(CLOSE);
    fill(255);
    beginShape();
    vertex(226, 112);
    bezierVertex(173, 112, 133, 155, 133, 209);
    vertex(133, 212);
    vertex(123, 212);
    vertex(123, 209);
    bezierVertex(123, 155, 83, 112, 30, 112);
    bezierVertex(30, 115, 30, 118, 30, 121);
    bezierVertex(30, 162, 55, 199, 93, 213);
    bezierVertex(104, 217, 116, 219, 128, 219);
    bezierVertex(141, 219, 153, 217, 164, 213);
    bezierVertex(202, 199, 227, 162, 227, 121);
    bezierVertex(227, 118, 226, 115, 226, 112);
    endShape(CLOSE);
    ellipse(128, 86, 59, 59);
    popMatrix();
}

draw= function() {
    background(255);
    dklogo(362,0,4.5,12);
    kalogo(-50,86,11,-12);
    fill(0);
    textSize(180);
    text("⮕",199,300);
    textSize(90);
    text("Goodbye, KA!",20,527);
};