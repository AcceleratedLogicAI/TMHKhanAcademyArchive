
// This is an attempt to make Stun from the game Frosthaven

//Ta-dam


strokeCap(ROUND);
smooth();

background(46, 46, 46);
//{
var color1 = color(102, 92, 102);
var color2 = color(55, 44, 207);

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


var func = function(col, s, r) {
    fill(col);
    pushMatrix();
    translate(200, 200);
    rotate(r);
    scale(s);
    triangle(-10, -10, -10, 10, -50, 0);
    triangle(-10, 10, 10, 10, 0, 50);
    triangle(10, 10, 10, -10, 50, 0);
    triangle(-10, -10, 10, -10, 0, -50);
    
    popMatrix();
};

func(color(0, 0, 0), 2);
func(color(0, 0, 0), 1.3, 45);
stroke(255, 255, 255);
func(color(255, 255, 255), 1);
func(color(255, 255, 255), 0.7, 45);

stroke(0, 0, 0);
func(color(0, 0, 0), 0.5);

strokeWeight(6);

//} stun shape
var shp = get();

background(255, 255, 255);
txtr.mask(shp);

image(txtr, 0, 0);

random();
