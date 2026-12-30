var xwid = 40;
var yhei = 70;
var px = 300;
var py = (height - (yhei / 2));
var yVel = 0;
var xVel = 0;
var canJump = false;
var keys = [];
var onSlip = 0;
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};
var cam = [0, 0];
var level = 0;
var bullets = [];
var miniparts = [];
var starts = [
    [300, (height - (yhei / 2))], 
    [300, (height - (yhei / 2))], 
    [300, (200 - (yhei / 2))], 
    [300, (height - (yhei / 2))], 
    [300, (height - (yhei / 2))],
    [300, (-1000 - (yhei / 2))],
    [300, height - yhei / 2],
    [300, height - yhei / 2],
    [300, height - yhei / 2],
    [300, height - yhei / 2],
    [300, height - yhei / 2],
    [300, 200 - yhei / 2],
    [300, height - yhei / 2],
    [300, height - yhei / 2],
    [300, height - yhei / 2],
];
var ports = [
    [565, -135], 
    [1715, 115], 
    [2015, -635], 
    [3445, -235], 
    [3415, -35],
    [300, 565],
    [2865, -235],
    [120, -335],
    [300, -885],
    [3765, -35],
    [1900, 165],
    [820, -1735],
    [300, -1600],
    [2665, -35],
    [2665, 300],
];
var B3D = function(x, y, wid, hei, dep){
    var povX = px;
    var povY = py;
    noStroke();
    if(povY >= y){
        fill(235);
        quad(x + wid, y, x, y, lerp(x, povX, dep / 800), lerp(y, povY, dep / 800), lerp(x + wid, povX, dep / 800), lerp(y, povY, dep / 800));
    } else {
        fill(220);
        quad(x + wid, y + hei, x, y + hei, lerp(x, povX, dep / 800), lerp(y + hei, povY, dep / 800), lerp(x + wid, povX, dep / 800), lerp(y + hei, povY, dep / 800));
    }
    fill(225);
    quad(x + wid, y, x + wid, y + hei, lerp(x + wid, povX, dep / 800), lerp(y + hei, povY, dep / 800), lerp(x + wid, povX, dep / 800), lerp(y, povY, dep / 800));
    quad(x, y, x, y + hei, lerp(x, povX, dep / 800), lerp(y + hei, povY, dep / 800), lerp(x, povX, dep / 800), lerp(y, povY, dep / 800));
    if(povY < y){
        fill(235);
        quad(x + wid, y, x, y, lerp(x, povX, dep / 800), lerp(y, povY, dep / 800), lerp(x + wid, povX, dep / 800), lerp(y, povY, dep / 800));
    } else {
        fill(220);
        quad(x + wid, y + hei, x, y + hei, lerp(x, povX, dep / 800), lerp(y + hei, povY, dep / 800), lerp(x + wid, povX, dep / 800), lerp(y + hei, povY, dep / 800));
    }
    fill(245);
    rect(x, y, wid, hei);
};
var jn = false;
var glparts = [];
var lava = function(x, y){
    fill(255);
    rect(x - 20, y - 6, 41, 26);
    for(var i = 0; i < 40; i++){
        rect(x - 20 + i, y - 14 + sin((i + x - frameCount / 7) * 5) * (6 + sin(frameCount)), 1.5, 15);
    }
    if((frameCount + (x * 17)) % 41 === 0 && x + cam[0] > -100 && x + cam[0] < 700 && y + cam[1] > -100 && y + cam[1] < 700){ // Why 41? The contents of this if() statement create a new particle coming out of the lava. I don't want there to be any visible patterns in the way the bubbles come out. However, lava is generated in 40x40 pixel blocks - not as the large rows you see them as. I wanted to ensure that you wouldn't get particles coming out from different blocks in ways that didn't seem random when viewed together. So, I chose a prime number of frames to pass between each new generation of a particle from a block.
        glparts.push([x + random(-30, 30), y, 20, random(-1, 1), -2]);
    }
    if(dist(x, 0, px, 0) < 20 + xwid/2 && dist(0, y + 2, 0, py) < 16 + yhei/2){
        px = starts[level][0];
        py = starts[level][1];
        glparts = [];
        bullets = [];
        miniparts = [];
    }
};
var re = [];
var gr = [];
var bl = [];
for(var i = 0; i < 900; i++){
    re.push(0);
}
for(var i = 0; i < 900; i++){
    gr.push(0);
}
for(var i = 0; i < 900; i++){
    bl.push(0);
}
noStroke();
var Portal = function(x, y, l){
    this.x = x;
    this.y = y;
    this.l = l;
    this.parts = [];
};
Portal.prototype.all = function(){
    noStroke();
    fill(255);
    if(dist(this.x, this.y, px, py) < xwid / 2 + 20){
        // fill(255, 0, 0);
        level++;
        px = starts[level][0];
        py = starts[level][1];
        this.x = ports[level][0];
        this.y = ports[level][1];
        glparts = [];
        bullets = [];
        miniparts = [];
    }
    // println(dist(this.x, this.y, px, px));
    ellipse(this.x, this.y, 40, 40);
    if(frameCount%2 === 0){
        this.parts.push([this.x, this.y, 18, random(-3, 3), random(-3, 3)]);
    }
    for(var i = 0; i < this.parts.length; i++){
        ellipse(this.parts[i][0], this.parts[i][1], this.parts[i][2], this.parts[i][2]);
        this.parts[i][0] += this.parts[i][3];
        this.parts[i][1] += this.parts[i][4];
        this.parts[i][2] -= 1;
        if(this.parts[2] <= 0){
            this.parts.shift();
        }
    }
};
var Bullet = function(x, y){
    this.x = x;
    this.y = y;
    var distx = x - (px + xVel * 3);
    var disty = y - py;
    this.xs = ((px + xVel * 3) - x);
    this.ys = ((py) - y - (disty / 1.2) - 200);
    var ts = abs(this.xs) + abs(this.ys);
    this.xs /= (ts / 12);
    this.ys /= (ts / 12);
    this.ox = this.x;
    this.oy = this.y;
    this.active = true;
};
Bullet.prototype.all = function(){
    if(this.active){
        fill(255);
        ellipse(this.x, this.y, 12, 12);
        this.x += this.xs;
        this.y += this.ys;
        if(dist(this.x, this.y, this.ox, this.oy) > 40){
            this.ys += 0.3;
        }
        if(dist(this.x, 0, px, 0) < xwid / 2 + 5 && dist(this.y, 0, py, 0) < yhei / 2 + 5){
            glparts = [];
            bullets = [];
            miniparts = [];
            px = starts[level][0];
            py = starts[level][1];
        }
    }
};
Bullet.prototype.scan = function(x, y, w, h){
    if((dist(this.x, 0, x, 0) < w / 2 + 5 && dist(this.y, 0, y, 0) < h / 2 + 5) && this.active){
        this.active = false;
        for(var i = 0; i < 20; i++){
            miniparts.push([this.x, this.y, 10, random(-3, 3), random(-3, 3), 255]);
        }
    }
};
var turret = function(x, y, o){
    var distx = x - (px + xVel * 1.2);
    var disty = y - py;
    var offset = o || 0; 
    var r = -atan2(((px + xVel * 1.2) - x), ((py) - y - (disty / 1.2) - 200));
    fill(255);
    noStroke();
    ellipse(x, y, 45, 45);
    pushMatrix();
    translate(x, y);
    rotate(r);
    rect(-8, 20, 16, 20);
    rect(-10, 30, 20, 10);
    popMatrix();
    if((frameCount + offset)%100 === 0 && dist(x, y, px, py) < 400){
        bullets.push(new Bullet(x, y));
    }
};
var stickBlock = function(x, y, w, h){
    B3D(x, y, w, h, 75);
    for(var i = 0; i < bullets.length; i++){
        bullets[i].scan(x + w / 2, y + h / 2, w, h);
    }
    if(py > y - (yhei / 2) && py < y - 10 && yVel > 0 && px + (xwid / 2) > x && px - (xwid / 2) < x + w){
        yVel = 0;
        py = y - (yhei / 2);
        canJump = true;
    }
    if(py < y + h + (yhei / 2) && py > y + 10 + h && yVel < 0 && px + (xwid / 2) > x && px - (xwid / 2) < x + w){
        yVel = 0;
        py = y + (yhei / 2) + h;
        if(keys[UP]){
            yVel = -0.5;
            canJump = true;
        }
    }
    if(xVel <= 0 && px - (xwid / 2) < x + w && px + (xwid / 2) > x + w - 14 && py - (yhei / 2) < y + h && py + (yhei / 2) > y + 1){
        xVel = 0;
        px = x + w + (xwid / 2);
        if(keys[LEFT]){
            yVel = -0.15;
            canJump = true;
            if(keys[UP]){
                yVel = -1;
                jn = true;
            }
        }
    }
    if(xVel >= 0 && px + (xwid / 2) > x && px + (xwid / 2) < x + 14 && py - (yhei / 2) < y + h && py + (yhei / 2) > y + 1){
        xVel = 0;
        px = x - (xwid / 2);
        if(keys[RIGHT]){
            yVel = -0.15;
            canJump = true;
            if(keys[UP]){
                yVel = -1;
                jn = true;
            }
        }
    }
};
var port = new Portal(565, -135, 1);
draw = function(){
    for(var i = 0; i < 900; i++){
        re[i] = sin((frameCount+100)/3 + (floor(i/30) * 1.5)) * 70 + 70;
    }
    for(var i = 0; i < 900; i++){
        gr[i] = sin((frameCount+350)/2.5 + 100 + (floor(i%30) * 1.5)) * 70 + 70;
    }
    for(var i = 0; i < 900; i++){
        bl[i] = sin((frameCount+250)/2 + 200 + (floor((i/30 + i%30)) * 1.5)) * 70 + 70;
    }
    for(var i = 0; i < 30; i++){
        for(var j = 0; j < 30; j++){
            fill(re[i*30+j], gr[i*30+j], bl[i*30+j]);
            rect(i * 30, j * 30, 30, 30);
        }
    }
    
    cam[0] = -px + 300;
    cam[1] = constrain(-py + 300, 0, Infinity);
    pushMatrix();
    translate(cam[0], cam[1]);
    fill(255);
    rect(px - xwid / 2, py - yhei / 2, xwid, yhei);
    py += yVel;
    px += xVel;
    yVel += 0.3;
    if(keys[LEFT] && xVel >= -6){
        xVel -= 0.5;
    } else if(keys[RIGHT] && xVel <= 6){
        xVel += 0.5;
    }
    if(keys[UP] && canJump && !jn){
        yVel = -10;
        canJump = false;
    }
    jn = false;
    if(py > (height - (yhei / 2)) && yVel > 0){
        yVel = 0;
        py = (height - (yhei / 2));
        canJump = true;
    }
    if(!keys[RIGHT] && !keys[LEFT]){
        if(onSlip <= 0){
            if(xVel > 0){
                xVel -= 0.5;
            } else if(xVel < 0){
                xVel += 0.5;
            }
        } else {
            if(xVel > 0){
                xVel -= 0.025;
            } else if(xVel < 0){
                xVel += 0.025;
            }
        }
        if(dist(xVel, 0, 0, 0) < 0.2){
            xVel = 0;
        }
    }
    xVel = constrain(xVel, -6, 6);
    yVel = constrain(yVel, -12, 9);
    onSlip--;
    for(var i = 0; i < glparts.length; i++){
        ellipse(glparts[i][0], glparts[i][1], glparts[i][2], glparts[i][2]);
        glparts[i][0] += glparts[i][3] * sin(frameCount + (i*17));
        glparts[i][1] += glparts[i][4];
        glparts[i][2] -= 0.5;
        if(glparts[2] <= 0){
            glparts.shift();
        }
    }
    for(var i = 0; i < miniparts.length; i++){
        fill(255, miniparts[i][5]);
        ellipse(miniparts[i][0], miniparts[i][1], miniparts[i][2], miniparts[i][2]);
        miniparts[i][0] += miniparts[i][3];
        miniparts[i][1] += miniparts[i][4];
        miniparts[i][2] -= 1;
        miniparts[i][5] -= 1;
        if(miniparts[2] <= 0){
            miniparts.shift();
        }
    }
    for(var i = 0; i < bullets.length; i++){
        bullets[i].all();
    }
    if(level === 0){
        stickBlock(450, 400, 150, 40);
        stickBlock(0, 150, 150, 40);
        stickBlock(450, -100, 150, 40);
        fill(255);
        textFont(createFont("Tahoma Bold"), 65);
        textAlign(CENTER, CENTER);
        text("GETTING A GRIP", 300, 300);
        // println(xVel);
        // println(yVel);
    } else if(level === 1){
        stickBlock(450, 400, 150, 40);
        stickBlock(900, 150, 150, 40);
        stickBlock(1600, 150, 150, 40);
        fill(255);
        textSize(15);
        text('This is an easter egg! If you found it, end a comment with ".," in the T&T!', -1000, 500);
        text("Keep going ->", 1150, 170);
        text("Can't make it? Try jumping after you fall off the block.", 1325, 500);
    } else if(level === 2){
        stickBlock(150, 200, 300, 40);
        stickBlock(700, -600, 40, 900);
        stickBlock(1000, -600, 150, 40);
        stickBlock(1450, -600, 150, 40);
        stickBlock(1900, -600, 150, 40);
        for(var j = 0; j < 60; j++){
            lava(-900 + (j * 40), 580);
        }
        fill(255);
        textSize(15);
        text('Move into the\nwall to grip it!', 520, 80);
        text('Press UP while gripping\nto climb up the wall!', 520, -170);
        text('Want to move faster?\nTry jumping off the wall\nand right back on it!', 520, -420);
        text('This is lava. Try not to touch it!', 550, 480);
        text('Wrong direction :)', -50, 480);
    } else if(level === 3){
        stickBlock(580, 560, 40, 40);
        stickBlock(1420, 560, 40, 40);
        stickBlock(480, 160, 40, 180);
        stickBlock(740, 160, 40, 180);
        stickBlock(1000, 160, 40, 180);
        stickBlock(1260, 160, 40, 180);
        stickBlock(1520, 160, 40, 180);
        stickBlock(2120, 400, 150, 40);
        stickBlock(2520, 200, 150, 40);
        stickBlock(2920, 0, 150, 40);
        stickBlock(3320, -200, 150, 40);
        turret(1000, -80);
        for(var j = 0; j < 20; j++){
            lava(640 + (j * 40), 580);
        }
        fill(255);
        textSize(15);
        text("This is a turret. It's good at aiming when you're nearby and\nlow down, but the accuracy decreases as you get further away.", 1000, 100);
    } else if(level === 4){
        stickBlock(400, 400, 440, 40);
        stickBlock(400, 250, 40, 40);
        stickBlock(500, 250, 40, 40);
        stickBlock(600, 250, 40, 40);
        stickBlock(700, 250, 40, 40);
        stickBlock(800, 250, 40, 40);
        stickBlock(1100, 100, 40, 240);
        
        stickBlock(1400, 200, 440, 40);
        stickBlock(1400, 50, 40, 40);
        stickBlock(1600, 50, 40, 40);
        stickBlock(1800, 50, 40, 40);
        
        stickBlock(2100, -100, 40, 240);
        
        stickBlock(2400, 0, 440, 40);
        stickBlock(2600, -150, 40, 40);
        
        stickBlock(3000, 0, 440, 40);
        
        stickBlock(340, 500, 40, 100);
        stickBlock(1180, 500, 40, 100);
        
        turret(620, 100);
        turret(1620, -100);
        turret(2620, -300);
        
        for(var j = 0; j < 20; j++){
            lava(400 + (j * 40), 580);
        }
        
        fill(255);
        textSize(15);
        text("The bullets from turrets\nbreak when they hit blocks.", 620, 350);
    } else if(level === 5){
        stickBlock(200, -1000, 200, 40);
        stickBlock(40, -800, 40, 100);
        stickBlock(520, -600, 40, 100);
        stickBlock(40, -500, 40, 100);
        stickBlock(520, -400, 40, 100);
        stickBlock(100, -200, 400, 40);
        for(var j = 0; j < 10; j++){
            lava(120 + (j * 40), -220);
        }
        stickBlock(520, 0, 40, 600);
        stickBlock(40, 200, 40, 400);
        lava(540, -20);
        turret(540, -650, 200);
        turret(60, 150, 200);
    } else if(level === 6){
        stickBlock(500, 300, 40, 300);
        turret(900, 350);
        turret(900, 450);
        stickBlock(1100, 400, 40, 40);
        stickBlock(1350, 250, 40, 40);
        stickBlock(1600, 100, 40, 40);
        stickBlock(1850, -50, 320, 40);
        turret(2020, 100);
        turret(2020, -350);
        stickBlock(2300, -50, 200, 40);
        stickBlock(2700, -200, 200, 40);
        turret(2720, -950);
        for(var j = 0; j < 6; j++){
            lava(1910 + (j * 40), -70);
        }
    } else if(level === 7){
        stickBlock(460, 300, 40, 100);
        stickBlock(100, 100, 40, 100);
        stickBlock(460, -100, 40, 100);
        stickBlock(100, -300, 40, 100);
        turret(120, 350);
        turret(480, 150);
        turret(120, -50);
        turret(480, -250);
        fill(255);
        textSize(15);
        text("Try positioning yourself in several places\n beneath the turret to see when it has the best\nand worst accuracy. Take advantage of that.", 300, 470);
    } else if(level === 8){
        stickBlock(600, -40, 40, 640);
        stickBlock(-40, -40, 40, 640);
        stickBlock(100, -40, 400, 40);
        stickBlock(200, 300, 200, 40);
        turret(300, 200);
        stickBlock(460, -350, 40, 100);
        stickBlock(100, -350, 40, 100);
        turret(300, -300);
        turret(-50, -400, 50);
        turret(650, -400, 50);
        stickBlock(460, -550, 40, 100);
        stickBlock(100, -550, 40, 100);
        turret(300, -500);
        turret(-50, -600, 50);
        turret(650, -600, 50);
        stickBlock(460, -750, 40, 100);
        stickBlock(100, -750, 40, 100);
        turret(300, -700);
        stickBlock(200, -850, 200, 40);
    } else if(level === 9){
        stickBlock(400, 560, 40, 40);
        stickBlock(300, 400, 40, 40);
        stickBlock(750, 200, 40, 40);
        stickBlock(1200, 0, 40, 40);
        stickBlock(1640, 560, 40, 40);
        turret(525, 100);
        turret(975, -100);
        stickBlock(1540 + sin(frameCount) * 220, 0, 80, 40);
        turret(1860, -300);
        stickBlock(2100 + sin(frameCount+175) * 220, 0, 80, 40);
        stickBlock(2705, 0, 40, 40);
        stickBlock(3000, 0, 360, 40);
        turret(3200, 200);
        stickBlock(3600, 0, 200, 40);
        for(var i = 0; i < 30; i++){
            lava(460 + i*40, 580);
        }
        for(var i = 0; i < 7; i++){
            lava(3060 + i*40, -20);
        }
        fill(255);
        textSize(15);
        text("This block moves. Apologies in advance.", 1250, -100);
    } else if(level === 10){
        for(var i = 0; i < 5; i++){
            stickBlock(380 + i * 200, 520, 40, 80);
        }
        for(var i = 0; i < 5; i++){
            stickBlock(460 + i * 200, 320, 80, 40);
        }
        turret(400, 210);
        turret(500, 210, -10);
        turret(600, 210, -20);
        turret(700, 210, -30);
        turret(800, 210, -40);
        turret(900, 210, -50);
        turret(1000, 210, -60);
        turret(1100, 210, -70);
        turret(1200, 210, -80);
        turret(1300, 210, -90);
        stickBlock(1800, 200, 200, 40);
        stickBlock(2800, 400, 40, 40);
        stickBlock(3200, 200, 40, 40);
        stickBlock(3600, 0, 40, 40);
        stickBlock(3200, -200, 40, 40);
        stickBlock(2800, -400, 40, 40);
        stickBlock(2400, -400, 40, 40);
        stickBlock(2000, -400, 40, 40);
        fill(255);
        textSize(15);
        text("How do you get up here?", 1900, 100);
        text("Leap of faith", 2020, -500);
    } else if(level === 11){
        stickBlock(200, 200, 200, 40);
        stickBlock(0, 0, 100, 40);
        stickBlock(500, 0, 100, 40);
        stickBlock(280, -310, 40, 120);
        stickBlock(280, -610, 40, 120);
        stickBlock(280, -910, 40, 120);
        turret(100, -250);
        turret(100, -550);
        turret(100, -850);
        turret(500, -250, 50);
        turret(500, -550, 50);
        turret(500, -850, 50);
        stickBlock(500, -1100, 200, 40);
        stickBlock(1000, -1100, 200, 40);
        stickBlock(1500, -1100, 200, 40);
        stickBlock(1800, -1300, 40, 40);
        stickBlock(2000, -1500, 40, 40);
        stickBlock(1800, -1700, 40, 40);
        stickBlock(1300, -1700, 40, 40);
        stickBlock(800, -1700, 40, 40);
        for(var i = 0; i < 5; i++){
            lava(1520 + i * 40, -1120);
        }
        for(var i = 0; i < 40; i++){
            lava(-400 + i*40, 580);
        }
        fill(255);
        textSize(15);
        text("Is there any way through?", 1350, -1200);
    } else if(level === 12){
        stickBlock(40, 400, 200, 40);
        lava(220, 380);
        stickBlock(360, 200, 200, 40);
        lava(380, 180);
        stickBlock(40, 0, 200, 40);
        lava(220, -20);
        stickBlock(360, -200, 200, 40);
        lava(380, -220);
        stickBlock(40, -400, 200, 40);
        lava(220, -420);
        stickBlock(360, -600, 200, 40);
        lava(380, -620);
        
        turret(-100, 420);
        turret(700, 220);
        turret(-100, 20);
        turret(700, -180);
        turret(-100, -380);
        turret(700, -580);
        
        stickBlock(280, -850, 40, 80);
        stickBlock(280, -1050, 40, 80);
        stickBlock(280, -1250, 40, 80);
        stickBlock(280, -1450, 40, 80);
        turret(0, -850);
        turret(600, -1050);
        turret(0, -1250);
        turret(600, -1450);
        
    } else if(level === 13){
        stickBlock(300, 300, 40, 40);
        stickBlock(500, 300, 40, 40);
        stickBlock(700, 300, 40, 40);
        stickBlock(900, 300, 40, 40);
        stickBlock(1100, 300, 40, 40);
        stickBlock(1300, 300, 40, 40);
        turret(420, 250, frameCount);
        turret(620, 250, frameCount);
        turret(820, 250, frameCount);
        turret(1020, 250, frameCount);
        turret(1220, 250, frameCount);
        for(var i = 0; i < 5; i++){
            lava(400 + i * 200, 580);
            lava(440 + i * 200, 580);
        }
        if(frameCount%600 < 150){
            stickBlock(1700, 400, 200, 40);
        } else if(frameCount%600 < 300){
            stickBlock(1900, 300, 200, 40);
        } else if(frameCount%600 < 450){
            stickBlock(2100, 200, 200, 40);
        } else {
            stickBlock(2300, 100, 200, 40);
        }
        stickBlock(2500, 0, 200, 40);
        fill(255);
        textSize(15);
        text("Patience is key", 1800, 500);
    } else if(level === 14){
        fill(255);
        textSize(400);
        text("YOU WON!", 1200, 300);
    }
    if(level !== 14){
        fill(255, 100);
        textSize(30);
        textAlign(LEFT);
        text("Level: " + (level+1), 20 - cam[0], 50 - cam[1]);
        textAlign(CENTER, CENTER);
    }
    port.all();
    popMatrix();
};
