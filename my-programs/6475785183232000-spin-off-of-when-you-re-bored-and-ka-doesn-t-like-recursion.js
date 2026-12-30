/*
Hey everyone! It's been a while hasn't it? Anyways I was kinda bored, so I made this...
Not exactly sure what it is, but its slightly mesmerizing....
Enjoy,
тєςтσиις нσяιzσи
*/





{
rectMode(CENTER);
var circleOfCircles = function(x, y, w, n, r) {
    var a = 360/n;
    var s = 2*PI*(w/2)*(a/360);
    pushMatrix();
    colorMode(HSB);
    translate(x, y);
    rotate(r);
    for (var i = 0; i < n; i++) {
        var x = cos(i*a) * w,
        y = sin(i*a) * w;
        fill((255/2)*sin(i*a+5)+(255/2), 255, 255);
        ellipse(x, y, s, s);
    }
    popMatrix();
    colorMode(RGB);
};
var circleOfCirclesOfCircles = function(x, y, w, n, r) {
    var a = 360/n;
    var s = 2*PI*(w/2)*(a/360);
    pushMatrix();
    translate(x, y);
    rotate(r);
    for (var i = 0; i < n; i++) {
        var x = cos(i*a) * w,
        y = sin(i*a) * w;

        circleOfCircles(x, y, s, n/2, (i*10) - r);
    }
    popMatrix();
};
var circleOfCirclesOfCirclesOfCircles = function(x, y, w, n, r) {
    var a = 360/n;
    var s = 2*PI*(w/2)*(a/360);
    pushMatrix();
    translate(x, y);
    rotate(r);
    for (var i = 0; i < n; i++) {
        var x = cos(i*a) * w,
        y = sin(i*a) * w;
        circleOfCirclesOfCircles(x, y, s, n/2, (i*10) - r);
    }
    popMatrix();
};
background(0);
draw = function() {
    fill(0, 0, 0, 10);
    rect(width/2, height/2, width, height);
    noStroke();
    for (var i = 0; i < 10; i++) {
        var s = width/(2 + i*2);
        fill(0, 0, 0, 10);
        rect(width/2, height/2, width, height);
        circleOfCirclesOfCircles(200, 200, width/3-s, 10, frameCount*((width-s)/500));
    }
};
}