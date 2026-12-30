var numStars = 2000;
var numGalaxies = 3;
colorMode(HSB);

var galaxies = new Array(numGalaxies);
for(var i = 0; i < galaxies.length; i++){
    galaxies[i] = [random(width), random(height), random(-1, 1), random(-1, 1)];
}
var stars = new Array(numStars);
var arms = 5;
for(var i = 0; i < stars.length; i++){
    var j = i%numGalaxies;
    var gx = galaxies[j][0];
    var gy = galaxies[j][1];
    var f = i/numGalaxies;
    var d = 2+f/10;
    var a = (f%arms)*360/arms+f/10+random(2, d);
    var a2 = a-80;
    stars[i] = [gx+cos(a)*d, gy+sin(a)*d, cos(a2)+galaxies[j][2], sin(a2)+galaxies[j][3]];
}

background(0);
stroke(255);
strokeWeight(2);
var draw = function() {
    fill(0, 0, 0, 10);
    rect(0, 0, width, height);
    for(var i = 0; i < stars.length; i++){
        stroke((i%numGalaxies)*255/numGalaxies, 100, 255);
        var x = stars[i][0];
        var y = stars[i][1];
        var vx = stars[i][2];
        var vy = stars[i][3];
        point(x, y);
        for(var j = 0; j < galaxies.length; j++){
            var gx = galaxies[j][0];
            var gy = galaxies[j][1];
            var d = dist(x, y, gx, gy);
            d*=d;
            stars[i][2]+=(gx-x)/d;
            stars[i][3]+=(gy-y)/d;
        }
        stars[i][0]+=stars[i][2];
        stars[i][1]+=stars[i][3];
    }
    
    for(var i = 0; i < galaxies.length; i++){
        stroke((i%numGalaxies)*255/numGalaxies, 255, 255);
        var x = galaxies[i][0];
        var y = galaxies[i][1];
        ellipse(x, y, 5, 5);
        for(var j = 0; j < galaxies.length; j++){
            var gx = galaxies[j][0];
            var gy = galaxies[j][1];
            var d = 0.1+dist(x, y, gx, gy);
            d*=d;
            galaxies[i][2]+=(gx-x)/d;
            galaxies[i][3]+=(gy-y)/d;
        }
        galaxies[i][0]+=galaxies[i][2];
        galaxies[i][1]+=galaxies[i][3];
    }
};