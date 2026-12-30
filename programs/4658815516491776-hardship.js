//Update 10/17/23: More than two years after making this game, I lightened the background (adding 20 to the value of each color) to make the text more readable.

var xwid = 40;
var yhei = 40;
var px = 300;
var py = (height - (yhei / 2));
var yVel = 0;
var xVel = 0;
var canJump = false;
var keys = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};
var messages = [
"hardship", "that's what makes you grow", "as you go through life", "just know", "it's the hardship", "that makes you grow", "every time you cry", "every time you pray", "every time you're struggling", "every time you don't\nknow what to do", "you're moving forwards", "you're pushing on", "every trial", "thanks for playing", "", "", "", "", "", "", "", "end a comment in 2 periods (no more) to let me know if you found this"
]; //try reading them in reverse order
var circle = function(x, y, sz){
    fill(lerpColor(color(90, 40, 160), color(0), 0.2));
    ellipse(x + (px - x) / 10, y + (300 - y) / 10, sz * 0.9, sz * 0.9);
    fill(230);
    ellipse(x, y, sz, sz);
    if(dist(x, y, px, py) < sz / 2 + 20){
        if(py < y){
            canJump = true;
        }
        if(yVel > 0){
            yVel = 0;
        }
        var newP = new PVector(px - x, py - y);
        newP.normalize();
        px = (newP.x * (sz / 2 + 20)) + x;
        py = (newP.y * (sz / 2 + 20)) + y;
    }
};
var block = function(x, y, w, h){
    fill(lerpColor(color(90, 40, 160), color(0), 0.2));
    rect(x + (px - x) / 10, y + (300 - y) / 10, w * 0.9, h * 0.9);
    fill(255);
    rect(x, y, w, h);
    if(py > y - (yhei / 2) && py < y - 10 && yVel > 0 && px + (xwid / 2) > x && px - (xwid / 2) < x + w){
        yVel = 0;
        py = y - (yhei / 2);
        canJump = true;
    }
    if(py < y + h + (yhei / 2) && py > y + 10 + h && yVel < 0 && px + (xwid / 2) > x && px - (xwid / 2) < x + w){
        yVel = 0;
        py = y + (yhei / 2) + h;
    }
    if(!keys[RIGHT] && px - (xwid / 2) < x + w && px + (xwid / 2) > x + w - 14 && py - (yhei / 2) < y + h && py + (yhei / 2) > y + 1){
        xVel = 0;
        px = x + w + (xwid / 2);
    }
    if(!keys[LEFT] && px + (xwid / 2) > x && px + (xwid / 2) < x + 14 && py - (yhei / 2) < y + h && py + (yhei / 2) > y + 1){
        xVel = 0;
        px = x - (xwid / 2);
    }
};
textFont(createFont("Courier Bold"), 30);
textAlign(CENTER, BASELINE);
var cRot = 0;
draw = function(){
    py += yVel;
    px += xVel;
    cRot += xVel;
    yVel += 0.3;
    if(keys[LEFT]){
        xVel -= 0.3;
    } else if(keys[RIGHT]){
        xVel += 0.3;
    }
    if(keys[UP] && canJump){
        yVel = -10;
        canJump = false;
    }
    if(py > (height - (yhei / 2)) && yVel > 0){
        yVel = 0;
        py = (height - (yhei / 2));
        canJump = true;
    }
    if(!keys[RIGHT] && !keys[LEFT]){
        if(xVel > 0){
            xVel -= 0.6;
        } else if(xVel < 0){
            xVel += 0.6;
        }
        if(dist(xVel, 0, 0, 0) < 0.2){
            xVel = 0;
        }
    }
    xVel = constrain(xVel, -6, 6);
    yVel = constrain(yVel, -9, 9);
    resetMatrix();
    translate(-px + 300 + xVel, 0);
    background(90, 40, 160);
    for(var i = 0; i < messages.length; i++){
        textSize(27);
        fill(lerpColor(color(90, 40, 160), color(0), 0.2));
        text(messages[i], ((i+0.5)*600) + ((px - ((i+0.5)*600)) / 10), 100 + (300 - 100) / 10);
    }
    noStroke();
    fill(lerpColor(color(90, 40, 160), color(0), 0.2));
    ellipse(px, py + (300 - py) / 10, xwid * 0.9, yhei * 0.9);
    circle(180, 460, 60);
    block(400, 330, 60, 270);
    block(600, 330, 300, 60);
    block(800, 200, 300, 60);
    block(1200, 200, 60, 400);
    circle(1400, 350, 60);
    circle(1600, 350, 60);
    circle(1800, 350, 60);
    block(1940, 200, 60, 400);
    block(2100, 0, 60, 73);
    block(2100, 110, 60, 290);
    circle(2300, 600, 60);
    circle(2300, 560, 60);
    circle(2300, 520, 60);
    circle(2300, 480, 60);
    circle(2300, 440, 60);
    circle(2300, 400, 60);
    circle(2300, 360, 60);
    circle(2300, 320, 60);
    circle(2300, 280, 60);
    circle(2600, 300, 60);
    circle(2900, 300, 60);
    circle(3200, 300, 60);
    circle(3500, 300, 60);
    block(3800, 110, 60, 190);
    block(3800, 0, 60, 73);
    block(3800, 370, 60, 230);
    circle(4000, 500, 60);
    circle(4100, 350, 60);
    circle(4200, 200, 60);
    circle(4700, 200, 60);
    block(5100, 120, 60, 500);
    circle(5500, 480, 60);
    circle(5500, 440, 60);
    circle(5500, 400, 60);
    circle(5500, 360, 60);
    circle(5500, 320, 60);
    circle(5500, 120, 60);
    circle(5500, 160, 60);
    circle(5500, 200, 60);
    circle(5500, 240, 60);
    circle(5500, 280, 60);
    circle(5700, 300, 60);
    circle(5900, 300, 60);
    circle(6100, 300, 60);
    circle(6300, 300, 60);
    circle(6500, 300, 60);
    circle(6700, 300, 60);
    circle(6900, 300, 60);
    circle(7100, 300, 60);
    block(7400, 150, 60, 500);
    block(7700, 270, 60, 60);
    block(7860, 270, 60, 60);
    block(8020, 270, 60, 60);
    block(8180, 270, 60, 60);
    pushMatrix();
    translate(px, py);
    rotate(cRot);
    translate(-px, -py);
    fill(255);
    ellipse(px, py, xwid, yhei);
    stroke(20);
    strokeWeight(5);
    arc(px, py - 2, 25, 25, 40, 140);
    strokeWeight(8);
    point(px - 8, py - 5);
    point(px + 8, py - 5);
    noStroke();
    popMatrix();
    for(var i = 0; i < messages.length; i++){
        textSize(30);
        fill(20);
        text(messages[i], (i+0.5)*600, 100);
    }
    if(keys[ALT] && keys[68] && mouseIsPressed){
        background(90, 40, 160);
        textSize(27*3.5);
        fill(lerpColor(color(90, 40, 160), color(0), 0.2));
        text("HARDSHIP", 300, 300);
        textSize(30*3.5);
        fill(255);
        text("HARDSHIP", 300, 280);
        textSize(27*1.4);
        fill(lerpColor(color(90, 40, 160), color(0), 0.2));
        text("a game with a journey", 300, 360);
        textSize(30*1.4);
        fill(20);
        text("a game with a journey", 300, 370);
    }
};