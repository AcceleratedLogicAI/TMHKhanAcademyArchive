// The Background
background(255, 132, 0);
noStroke();
// Explosion
fill(255, 204, 0);
beginShape();
vertex(267, 158);
vertex(664, 295);
vertex(567, 667);
vertex(223, 384);
vertex(292, 422);
vertex(253, 286);
vertex(445, 446);
vertex(416, 283);
vertex(449, 374);
vertex(331, 204);
vertex(300, 244);
vertex(157, 81);
vertex(315, 325);
vertex(346, 204);
vertex(168, 196);
endShape(CLOSE);
// Sparks
fill(255, 0, 0);
ellipse(287, 20, 30, 23);
// The Ground
fill(0, 0, 0);
rect(0, 540, width, 60);
fill(255, 255, 0);
for (var i = 0; i < 8; i+=1) {
    var x = i * 75;
    rect(x + 14, 559, 37, 10);
}
// Stickman Head
fill(255, 0, 0, 0);
strokeWeight(3);
stroke(0, 0, 0);
ellipse(220, 435, 40, 40);
// Body
line(220, 455, 220, 488);
// Right Leg
line(215, 503, 220, 488);
line(215, 503, 220, 519);