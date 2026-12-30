//Based On Planet (Art) by Classified Coder https://www.khanacademy.org/computer-programming/planet-art/6462946663251968
noStroke();

var stars = [];
var Background = color(28, 28, 36);
var planetLight = color(222, 13, 27);
var planetDark = color(232, 28, 32);

background(0, 0);
fill(255);
ellipse(187, 200, 200, 200);

var Planet = get();

background(planetLight);
pushMatrix();
    translate(200, 200);
    rotate(150);
    fill(planetDark);
    rect(-17, 96, 113, 12, 10);
    rect(0, 66, 100, 12, 14);
    rect(-34, 42, 132, 12, 10);
    rect(0, 18, 100, 12, 10);
    rect(-15, -6, 120, 12, 10);
    rect(-34, -30, 141, 12, 10);
    rect(22, -54, 100, 12, 10);
    rect(-16, -78, 100, 12, 10);
    rect(-31, -102, 100, 12, 10);
    rect(22, 77, 100, 14);
    rect(43, 53, 100, 14);
    rect(22, 29, 100, 14);
    rect(36, 5, 100, 14);
    rect(20, -19, 100, 14);
    rect(36, -43, 100, 14);
    rect(52, -67, 100, 14);
    rect(3, -91, 100, 14);
    
    fill(planetLight);
    arc(22, 84, 12, 12, -90, 90);
    arc(43, 60, 12, 12, -90, 90);
    arc(22, 36, 12, 12, -90, 90);
    arc(36, 12, 12, 12, -90, 90);
    arc(20, -12, 12, 12, -90, 90);
    arc(36, -36, 12, 12, -90, 90);
    arc(52, -59, 12, 12, -90, 90);
    arc(3, -84, 12, 12, -90, 90);
popMatrix();

var planetTexture = get();

background(Background);

for (var i = 0; i < 50; i++) {
    stars.push({
        x: random(width),
        y: random(height),
        size: random(1, 4)
    });
}
for (var i = 50; i >= 0; i--) {
    fill(48, 237, 243, 1);
    ellipse(200, 200, 200 + i, 200 + i);
}
for (var i in stars) {
    var star = stars[i];
    
    for (var i = 5; i >= 0; i--) {
        fill(255, 10);
        ellipse(star.x, star.y, star.size + i, star.size + i);
    }
    
    
    ellipse(star.x, star.y, star.size, star.size);
}

planetTexture.mask(Planet);
image(planetTexture, 12, 9, 401, 389);