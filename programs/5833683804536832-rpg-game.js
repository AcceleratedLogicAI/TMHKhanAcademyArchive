var keys = [];

var posX = 0;
var posY = 0;

draw = function() {
    background(70, 201, 103);
    
    function character() {
        fill(0, 251, 255);
        ellipse(300, 300, 25, 25);
    }
    
    function moveCam(camX, camY) {
    fill(11, 189, 35);
    rect(100 + camX, -100 + camY, 300, 200);
    rect(236 + camX, -67 + camY, 300, 217);
    }
    
    textSize(20);
    fill(0, 0, 0);
    text(posY, 100, 100);
    

    if (keys[UP]) {posY+=3;}
    if (keys[DOWN]) {posY-=3;}
    if (keys[LEFT]) {posX+=3;}
    if (keys[RIGHT]) {posX-=3;}
    
    moveCam(posX, posY);
    character();
};
keyPressed = function() {keys[keyCode] = true;};
keyReleased = function() {keys[keyCode] = false;};