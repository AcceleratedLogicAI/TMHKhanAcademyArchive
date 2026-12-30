
// This is an attempt to make Bane from the game Frosthaven

//Ta-dam


strokeCap(ROUND);
smooth();

background(46, 46, 46);
//{
var color1 = color(46, 46, 46);
var color2 = color(161, 161, 161);

for (var i = 0;i < 400;i ++) {
    stroke(lerpColor(color1, color2, i/400));
    line(i, 0, i, 400);
}

//} background

var txtr = get();

//{
background(0, 0);
stroke(0, 0, 0);
fill(255, 255, 255);
beginShape();
vertex(200, 380);
vertex(30, 200);
vertex(200, 30);
vertex(370, 200);
endShape(CLOSE);

fill(0, 0, 0);

//{
beginShape();
vertex(200, 330);
vertex(185, 310);
vertex(185, 260);
vertex(215, 260);
vertex(215, 310);
endShape();

beginShape();
vertex(200, 190);
vertex(185, 180);
vertex(185, 145);
vertex(165, 145);
vertex(160, 135);
vertex(240, 135);
vertex(235, 145);
vertex(215, 145);
vertex(215, 180);
endShape();

beginShape();
vertex(210, 120);
vertex(190, 120);
vertex(190, 90);
vertex(180, 90);
vertex(180, 80);
vertex(220, 80);
vertex(220, 90);
vertex(210, 90);
endShape();
//} sword
arc(200, 225, 110, 114, 0, 180);
arc(175, 225, 60, 58, 180, 360);
arc(225, 225, 60, 58, 180, 360);

fill(255, 255, 255);
noFill();
stroke(255, 255, 255);
strokeWeight(6);
arc(200, 243, 47, 30, 0, 180);
arc(182, 251, 10, 30, 116, 198);

arc(219, 252, 10, 30, 333, 428);

var renameThis = function(x,y,sx,sy,r,fc,sc,sw){
 /* Created with https://www.khanacademy.org/cs/curvevertexxy/4922655547326464 by Troy Cook */
    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    beginShape();
    curveVertex(8,-38); curveVertex(3,-73); curveVertex(-10,-68); curveVertex(3,-36); curveVertex(-5,1); curveVertex(18,2); curveVertex(8,-38); curveVertex(3,-73); curveVertex(-10,-68); /**/
    endShape();
    popStyle();
    popMatrix();
};
renameThis(203,280,0.3,0.3,0,0xFF0000FF, color(255, 255, 255),4);

//} shapes
var shp = get();

background(255, 255, 255);
txtr.mask(shp);

image(txtr, 0, 0);

random();
