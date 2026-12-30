background(89, 216, 255);

var centerX = 200;
var centerY = 100;
var bodyLength = 85;
var bodyHeight = 50;
var bodyColour = color(162, 0, 255);

draw = function() {
    noStroke();
    fill(bodyColour);
    // body
    ellipse(centerX, centerY, bodyLength, bodyHeight);
    // tail
    var tailWidth = bodyLength/4;
    var tailHeight = bodyHeight/2;
    triangle(centerX-bodyLength/2, centerY,
             centerX-bodyLength/2-tailWidth, centerY-tailHeight,
             centerX-bodyLength/2-tailWidth, centerY+tailHeight);
    // eye
    fill(0, 0, 0);
    ellipse(centerX+bodyLength/4, centerY, bodyHeight/5, bodyHeight/5);
};

mouseClicked = function() {
    noStroke();
    var fishColour = color(random(0, 255), random(0, 255), random(0, 255));
    fill(fishColour);
    // body
    ellipse(mouseX, mouseY, bodyLength, bodyHeight);
    // tail
    var tailWidth = bodyLength/4;
    var tailHeight = bodyHeight/2;
    triangle(mouseX-bodyLength/2, mouseY,
             mouseX-bodyLength/2-tailWidth, mouseY-tailHeight,
             mouseX-bodyLength/2-tailWidth, mouseY+tailHeight);
    // eye
    fill(0, 0, 0);
    ellipse(mouseX+bodyLength/4, mouseY, bodyHeight/5, bodyHeight/5);
};

var drawPebbles = function() {
noStroke();
fill(122, 118, 98);
ellipse(368, 400, 407, 93);
ellipse(83, 393, 310, 41);
};

var drawSeaweed = function() {
noFill();
stroke(14, 97, 15);
strokeWeight(15);
bezier(388, 407, 321, 316, 425, 347, 358, 258);
bezier(333, 407, 283, 360, 371, 352, 316, 300);
bezier(241, 407, 180, 323, 293, 365, 223, 286);
bezier(202, 407, 164, 323, 228, 372, 187, 304);
bezier(166, 407, 109, 301, 193, 347, 132, 237);
bezier(75, 407, 35, 333, 108, 385, 59, 318);
bezier(31, 407, 4, 318, 76, 366, 21, 289);
};

drawPebbles();
drawSeaweed();

fill(0, 0, 0);
textSize(25);
text("Click on the screen to spawn fish!", 13, 14, 600, 59);