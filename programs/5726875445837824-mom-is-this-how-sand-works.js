//Move your mouse around a lot.
//https://www.khanacademy.org/computer-programming/no-son-this-is-how-sand-wait-what/5352936735457280
//PLEASE STOP VOTING UP. THIS DOES NOT DESERVE THIS MANY VOTES. THANK YOU.
var inc = 1;
var sz = 150;
var dots = [];
smooth();
var curtheme = [color(220, 192, 139), color(0, 0, 0)];
var dsr = function(x, y, s) {
    image(getImage("creatures/OhNoes"), x, y, s, s);
};
var getpoints = function() {
    dots = [];
    background(255, 255, 255);
    dsr(0, 0, sz);
    for(var i = 0; i < sz; i += inc) {
        for(var j = 0; j < sz; j += inc) {
            var g = get(i, j);
            if(g === color(255, 255, 255)) {
                continue;
            }
            var r = random(0, 360);
            var d = random(0, 200);
            dots.push([i*400/sz, j*400/sz, g, 200+cos(r)*d, 200+sin(r)*d]);
        }
    }
    background(255, 255, 255);
};
getpoints();
draw = function() {
    background(255, 255, 255);
    noStroke();
    for(var i = 0; i < dots.length; i++) {
        fill(dots[i][2]);
        rect(dots[i][3], dots[i][4], 400/sz, 400/sz);
        if(dist(mouseX, mouseY, dots[i][3], dots[i][4]) <= 50) {
            dots[i][3] += (dots[i][0]-dots[i][3])/10;
            dots[i][4] += (dots[i][1]-dots[i][4])/10;
        }
    }
};