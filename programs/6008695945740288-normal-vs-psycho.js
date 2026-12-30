function milk (x, y, r) {
    translate(x, y);
    rotate(r);
    
    fill(245, 245, 245);
    rect(134,95,31,42);
    triangle(165,95,135,95,151,80);
    line(151,80,151,75);
    strokeWeight(1.2);
    quad(154,83,156,81,163,89,161,91);
    fill(0);
    text("MILK",135,109);
}

function cereal (x, y, r) {
    translate(x, y);
    rotate(r);
    
    fill(163, 120, 59);
    rect(234,89,33,50);
    line(267,88,273,85);
    line(234,88,225,85);
    
    fill(0);
    textSize(9);
    text("PUFFY\nPUFFS",236,106);
    
}

function bowl (x, y) {
    
    translate(x, y);
    
    fill(219, 219, 219);
    arc(204,126,41,32,0,180);
    ellipse(204,123,42,12);
}

function spoon (x, y) {
    translate(x, y);
    fill(196, 196, 196);
    ellipse(235,140,6,9);
    line(234,134,233,127);
}

{
    
background(207, 191, 178);

strokeWeight(2.5);
line(400,200,0,200);

line(400,135,0,135);
line(400,332,0,332);
line(400,399,0,399);

// table
{
fill(199, 112, 26);
    beginShape();
        vertex(288,149);
        vertex(266,123);
        vertex(113,124);
        vertex(132,149);
        vertex(287,149);
    endShape();
    
    line(112,125,112,163);
    line(131,149,131,180);
    line(288,149,288,180);
    line(268,149,268,162);
}

spoon(0,0);
milk(0,0,0);
bowl();
cereal(189,360,-100);
resetMatrix();

fill(255, 240, 199);
ellipse(200,68,36,36);
line(201,86,201,115);
line(230,84,202,93);
line(237,81,239,85);

fill(133, 88, 56);
ellipse(218,119,8,8);
ellipse(226,99,8,8);
ellipse(212,107,8,8);
ellipse(204,121,8,8);

line(210,60,203,60);
line(188,64,199,61);

line(201,95,182,125);

line(197,148,192,164);
line(209,148,215,164);

fill(0);
ellipse(197,68,5,5);
ellipse(210,68,5,5);

fill(139, 204, 237);
rect(53,39,50,50);
line(78,87,78,39);
line(54,65,101,65);

pushMatrix();
fill(219, 120, 21);
translate(-34,199);
var x = -96;
while (x < 423) {
    rect(x,1,x,19);
    x +=24;
}
popMatrix();

pushMatrix();
fill(219, 120, 21);
translate(-44,218);
var x = -96;
while (x < 423) {
    rect(x,1,x,19);
    x +=24;
}
popMatrix();

pushMatrix();
fill(219, 120, 21);
translate(-34,236);
var x = -96;
while (x < 423) {
    rect(x,1,x,19);
    x +=24;
}
popMatrix();

pushMatrix();
fill(219, 120, 21);
translate(-27,255);
var x = -96;
while (x < 423) {
    rect(x,1,x,19);
    x +=24;
}
popMatrix();

pushMatrix();
fill(219, 120, 21);
translate(-34,274);
var x = -96;
while (x < 423) {
    rect(x,1,x,19);
    x +=24;
}
popMatrix();

pushMatrix();
fill(219, 120, 21);
translate(-45,293);
var x = -96;
while (x < 423) {
    rect(x,1,x,19);
    x +=24;
}
popMatrix();

pushMatrix();
fill(219, 120, 21);
translate(-34,312);
var x = -96;
while (x < 423) {
    rect(x,1,x,19);
    x +=24;
}
popMatrix();

strokeWeight(2.5);
translate(0,200);
fill(199, 112, 26);
    beginShape();
        vertex(288,149);
        vertex(266,123);
        vertex(113,124);
        vertex(132,149);
        vertex(287,149);
    endShape();
    
    line(112,125,112,163);
    line(131,149,131,180);
    line(288,149,288,180);
    line(268,149,268,162);
    
textSize(12);    
milk(113,-75,41);
resetMatrix();
bowl(-10,200);
strokeWeight(2.5);
spoon(-5,0);
spoon(8,0);
spoon(8,0);
strokeWeight(1.5);
cereal(8,0);
resetMatrix();

    fill(255, 240, 199);
    ellipse(200,266,36,36);
    line(201,316,201,284);
    line(221,325,201,296);
    line(201,300,179,293);
    line(165,286,165,289);
    
    fill(0);
    ellipse(191,266,5,5);
    ellipse(211,260,5,5);
    noFill();
    arc(204,275,12,12,12,123);
    
    fill(255,255,255);
    noStroke();
    
    rect(178,291,3,10);
    rotate(23);
    rect(281,198,15,10);
    rotate(18);
    rect(336,98,15,10);
    rotate(32);
    rect(351,-103,15,10);
    rotate(13);
    rect(325,-183,15,10);
    resetMatrix();
    
    stroke(0);
    noFill();
    
    arc(156,322,101,72,-62,5);
    arc(156,328,80,65,-59,-2);
    
    line(189,349,182,367);
    line(203,349,211,367);
    
    fill(139, 204, 237);
    rect(53,232,50,50);
    fill(125, 125, 125);
    rect(59,232,7,50);
    rect(74,232,7,50);
    rect(89,232,7,50);
    
    fill(0);
    textSize(20);
    text("Normal",167,35);
    text("Psycho",167,239);
    
}