/*

Just something I made real quick for Oh Noes Appreciation Day!

2025

*/




var buddy = {
    x: 50,
    y: 200,
    size: 50,
    xVel: 0,
    yVel: 0
};

var keys = {};

keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};

var img = getImage("creatures/OhNoes-Happy");

draw = function() {
    fill(230, 230, 230, 100);
    rect(0, 0, 400, 400);
    
    if (keys[DOWN]) {
        img = getImage("creatures/OhNoes-Hmm");
    }
    
    if (keys[RIGHT]) {
        buddy.xVel += 0.5;
    }
    if (keys[LEFT]) {
        buddy.xVel -= 0.5;
    }
    buddy.x += buddy.xVel;
    if (buddy.x < 0 + buddy.size / 2 || buddy.x > 400 - buddy.size / 2) {
        buddy.x -= buddy.xVel;
        buddy.xVel *= -1;
    }
    buddy.xVel *= 0.9;
    
    if (keys[UP] && buddy.y > 292 - buddy.size / 2) {
        img = getImage("creatures/OhNoes-Happy");
        buddy.yVel = -10;
    }
    buddy.yVel += 0.3;
    buddy.y += buddy.yVel;
    if (buddy.y > 302 - buddy.size / 2) {
        buddy.y -= buddy.yVel;
        buddy.yVel *= -0.5;
    }
    buddy.yVel *= 0.99;
    
    noStroke();
    fill(166, 166, 166);
    rect(0, 300, 400, 100);
    
    imageMode(CENTER);
    image(img, buddy.x, buddy.y, buddy.size, buddy.size);
    
    textAlign(CENTER);
    textSize(50);
    fill(150, 150, 150);
    text("Oh Noes!", 200, 75);
    textSize(20);
    fill(134, 173, 114);
    text("Arrow Keys to Move", 200, 100);

};