
// nothing specific, I just thought that 'morrison' wouold look good in this sort of design

function foo(px, py, s) {
    function v(x, y) {
        vertex(px + x*s, py + y*s);
    }
    
    var n = 0.55;
    function quarter(x1, y1, x2, y2, xm, ym) {
        vertex(x1*s + px, y1*s + py);
        bezierVertex(px + lerp(x1, xm, n)*s, py + lerp(y1, ym, n)*s, px + lerp(x2, xm, n)*s, py + lerp(y2, ym, n)*s, px + x2*s, py + y2*s);
    }
    
    // counter-clockwise
    beginShape();
    // top left corner to bottom of first O
    v(0, 0);
    v(0, 5);
    v(1, 5);
    v(1, 1);
    v(2, 1);
    v(2, 5);
    v(3, 5);
    v(3, 1);
    v(4, 1);
    v(4, 5);
    
    // inside of O
    v(6.5, 5);
    quarter(6.5, 4, 5, 2.5, 5, 4);
    quarter(5, 2.5, 6.5, 1, 5, 1);
    quarter(6.5, 1, 8, 2.5, 8, 1);
    quarter(8, 2.5, 6.5, 4, 8, 4);
    v(6.5, 5);
    
    // middle of O to end of first R underneath
    v(11, 5);
    v(9, 3);
    v(11, 3);
    v(11, 5);
    v(14, 5);
    
    // second R underneath, + left of I, to underneath curve of S
    v(12, 3);
    v(14, 3);
    v(14, 1);
    v(15, 1);
    v(15, 4);
    v(14, 4);
    v(14, 5);
    
    // curve of S
    quarter(18, 5, 20, 3, 20, 5);
    v(20, 5);
    
    // inside of O
    v(22.5, 5);
    quarter(22.5, 4, 21, 2.5, 21, 4);
    quarter(21, 2.5, 22.5, 1, 21, 1);
    quarter(22.5, 1, 24, 2.5, 24, 1);
    quarter(24, 2.5, 22.5, 4, 24, 4);
    v(22.5, 5);
    
    // underneath o and N
    v(25, 5);
    v(25, 1);
    v(26, 1);
    v(26, 5);
    v(27, 5);
    v(27, 0);
    
    // top half of S
    quarter(19, 0, 17, 2, 17, 0);
    v(17, 3);
    v(18, 3);
    quarter(18, 2, 19, 1, 18, 1);
    v(20, 1);
    
    // bottom half of S to I
    v(20, 2);
    v(19, 2);
    quarter(19, 3, 18, 4, 19, 4);
    
    // I back to M
    v(18, 4);
    v(16, 4);
    v(16, 1);
    v(17, 1);
    v(17, 0);
    
    // loop of second R
    v(12.5, 0);
    quarter(12.5, 1, 13, 1.5, 13, 1);
    quarter(13, 1.5, 12.5, 2, 13, 2);
    quarter(12.5, 2, 12, 1.5, 12, 2);
    quarter(12, 1.5, 12.5, 1, 12, 1);
    v(12.5, 0);
    
    // loop of first R
    v(9.5, 0);
    quarter(9.5, 1, 10, 1.5, 10, 1);
    quarter(10, 1.5, 9.5, 2, 10, 2);
    quarter(9.5, 2, 9, 1.5, 9, 2);
    quarter(9, 1.5, 9.5, 1, 9, 1);
    v(9.5, 0);
    
    v(0, 0);
    endShape();
}

background(255, 68, 0);
var logoColor1 = color(255, 107, 38);
var logoColor2 = color(255, 217, 64);
noStroke();

for(var y = 0; y < 3; y += 1) {
    fill(lerpColor(logoColor2, logoColor1, y/2));
    foo(20, 330 - y*60, 10);
}

/*
stroke(255, 0, 0, 30);
for(var i = 0; i < width; i += 10) {
    //line(0, i, 400, i);
    //line(i, 0, i, 400);
}

strokeCap(SQUARE);
noFill();
stroke(logoColor);
strokeWeight(10);
arc(50, 120, 70, 70, 181, 270);
arc(240, 120, 70, 70, 271, 360);


arc(210, 110, 50, 50, 181, 270);
arc(180, 100, 50, 50, 0, 90);

noStroke();
fill(logoColor);
rect(10, 120, 10, 10);
rect(270, 120, 10, 10);

rect(30, 90, 10, 40);
rect(50, 80, 50, 50);
rect(100, 80, 50, 30);

rect(150, 80, 30, 10);
rect(160, 90, 10, 30);
rect(150, 120, 30, 10);

rect(210, 80, 50, 50, 0, 25, 0, 0);

triangle(90, 100, 90, 130, 120, 130);
triangle(120, 100, 120, 130, 150, 130);

fill(bgColor);
ellipse(75, 105, 30, 30);
ellipse(235, 105, 30, 30);

ellipse(105, 95, 10, 10);
ellipse(135, 95, 10, 10);
*/
