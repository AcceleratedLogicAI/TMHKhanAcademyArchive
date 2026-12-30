/**
 * my friend pushed me off a cliff
 * littlewhinging
 * 
 * based on true events
 * 
 * Inspired by Weather's "Drop the Beet" animation
*/

//Code {
var pass = false;
var BackgroundBase = (function(){
    //background
    background(5, 234, 255);
    
    //gradient
    for (var i = 0;i<300;i++){
        fill(255, 255, 255, i*6);
        noStroke();
        rect(0, i*10, 600, 10);
    }
    
    //sun
    fill(255, 255, 97);
    noStroke();
    ellipse(80, 80, 90, 90);
    fill(255, 244, 33);
    arc(80, 80, 90, 90, -90, 90);
    
    //mountain 1
    fill(125, 125, 125);
    beginShape();
        vertex(370, 348);
        vertex(483, 338);
        bezierVertex(367, 279, 380, 195, (314+429)/2, 201);
        vertex((314+429)/2, 201);
    endShape(CLOSE);
    
    fill(153, 153, 153);
    beginShape();
        vertex(372, 348);
        vertex(209, 372);
        bezierVertex(367, 279, 380, 160, 373, 216);
        vertex((314+429)/2, 201);
    endShape(CLOSE);
    
    fill(217, 217, 217);
    beginShape();
        vertex(372, 201);
        vertex(370, 241);
        vertex(365, 233);
        vertex(337, 260);
    endShape(CLOSE);
    
    fill(176, 176, 176);
    beginShape();
        vertex(372, 198);
        vertex(385, 239);
        vertex(375, 231);
        vertex(370, 242);
    endShape(CLOSE);
    //sea
    fill(89, 146, 207);
    ellipse(424, 420, 500, 200);
    
    //hill 1
    fill(0, 199, 0);
    triangle(600, 400, 600, 600, 258, 509);
    
    //hill 2
    fill(83, 217, 0);
    triangle(0, 267, 0, 600, 600, 600);
    
    //hill 3
    fill(75, 166, 0);
    beginShape();
        vertex(600, 600);
        bezierVertex(190, 135, 278, 612, 0, 347);
        vertex(0, 400);
        vertex(0, 600);
    endShape(CLOSE);
    return get(0, 0, 600, 600);
})();
var BackgroundBase2 = (function(){
    //background
    background(5, 234, 255);
    
    //gradient
    for (var i = 0;i<300;i++){
        fill(255, 255, 255, i*4);
        noStroke();
        rect(0, i*10, 600, 10);
    }
    
    //sun
    fill(255, 255, 97);
    noStroke();
    ellipse(480, 80, 90, 90);
    fill(255, 244, 33);
    arc(480, 80, 90, 90, -90, 90);
    return get(0, 0, 600, 600);
})();
function cloud(x, y, s){
    pushMatrix();
    translate(x, y);
    scale(s);
    fill(255, 255, 255);
    ellipse(246, 104, 40, 40);
    rect(248, 104, 32, 20);
    fill(224, 224, 224);
    ellipse(277, 99, 50, 50);
    ellipse(309, 104, 40, 40);
    rect(281, 104, 28, 20);
    popMatrix();
}
var clouds = [
    {
        x: -55,
        y: 51,
        s: 1.5,
        speed: random(1, 2)
    },
    {
        x: 0,
        y: 0,
        s: 1,
        speed: random(1, 2)
    },
    {
        x: 154,
        y: -16,
        s: 1,
        speed: random(1, 2)
    },
    {
        x: 416,
        y: -16,
        s: 1,
        speed: random(1, 2)
    },
    {
        x: 492,
        y: 117,
        s: 0.4,
        speed: random(1, 2)
    },
    {
        x: 692,
        y: 52,
        s: 1.5,
        speed: random(1, 2)
    },
    {
        x: 612,
        y: -12,
        s: 1.3,
        speed: random(1, 2)
    },
];
var AnimatedBackground = function(){
    image(BackgroundBase, 0, 0);
    fill(255, 255, 97);
        noStroke();
    for (var i = 0;i<360;i+=30){
        pushMatrix();
        translate(80, 80);
        rotate(i+frameCount/3);
        translate(-80, -73);
        triangle(80, 5, 65, 30, 95, 30);
        popMatrix();
    }
    fill(255, 244, 33);
    arc(80, 80, 90, 90, -90, 90);
    for (var i = 0;i<360;i+=30){
        pushMatrix();
        translate(80, 80);
        rotate(i+frameCount/3);
        translate(-80, -73);
        triangle(80, 5, 80, 30, 95, 30);
        popMatrix();
    }
    for (var i = 0;i<clouds.length;i++){
        cloud(clouds[i].x, clouds[i].y, clouds[i].s);
        clouds[i].x -= clouds[i].speed;
        if (clouds[i].x<-650){
            clouds[i].x = 800;
        }
    }
};
var AnimatedBackground2 = function(){
    image(BackgroundBase2, 0, 0);
    pushMatrix();
    translate(400, 0);
    fill(255, 255, 97);
    noStroke();
    for (var i = 0;i<360;i+=30){
        pushMatrix();
        translate(80, 80);
        rotate(i+frameCount/3);
        translate(-80, -73);
        triangle(80, 5, 65, 30, 95, 30);
        popMatrix();
    }
    fill(255, 244, 33);
    arc(80, 80, 90, 90, -90, 90);
    for (var i = 0;i<360;i+=30){
        pushMatrix();
        translate(80, 80);
        rotate(i+frameCount/3);
        translate(-80, -73);
        triangle(80, 5, 80, 30, 95, 30);
        popMatrix();
    }
    popMatrix();
    for (var i = 0;i<clouds.length;i++){
        cloud(clouds[i].x+200, clouds[i].y, clouds[i].s);
        clouds[i].x -= clouds[i].speed;
        if (clouds[i].x<-1050){
            clouds[i].x = 600;
        }
    }
};
size(600, 600, 1);
textAlign(CENTER, CENTER);
var T = createFont("Trebuchet MS");
var Bold = createFont("verdana Bold Italics");
var textTrans = 0;
var heyPos = -100;
var textTrans2 = 255;

var StickFigure = function(elbowXY, elbow2XY, handXY, hand2XY, bodyXY, headXY, legXY, leg2XY, bodyH, mouthS, bodyCoor, eyeX, mouthX, evil, sizehmm, rot){
    this.elbowXY = elbowXY;
    this.elbow2XY = elbow2XY;
    this.handXY = handXY;
    this.hand2XY = hand2XY;
    this.bodyXY = bodyXY;
    this.headXY = headXY;
    this.legXY = legXY;
    this.leg2XY = leg2XY;
    this.bodyH = bodyH;
    this.eyeX = eyeX;
    this.mouthS = mouthS;
    this.bodyCoor = bodyCoor;
    this.mouthX = mouthX;
    this.evil = evil;
    this.sizehmm = sizehmm;
    this.rot = rot;
};
StickFigure.prototype.animate = function(){
    
};
StickFigure.prototype.draw = function(){
    stroke(0, 0, 0);
    strokeWeight(3);
    
    pushMatrix();
    
    translate(this.bodyCoor[0], this.bodyCoor[1]);
    scale(this.sizehmm);
    translate(250, 250);
    rotate(this.rot);
    translate(-250, -250);
    //arm 1
    line(this.elbowXY[0], this.elbowXY[1]-20, this.handXY[0], this.handXY[1]-20);
    line(this.elbow2XY[0], this.elbow2XY[1]-20, this.bodyXY[0], this.bodyXY[1]-20);
    
    
    //arm 2
    line(this.elbow2XY[0], this.elbow2XY[1]-20, this.hand2XY[0], this.hand2XY[1]-20);
    line(this.elbowXY[0], this.elbowXY[1]-20, this.bodyXY[0], this.bodyXY[1]-20);
    
    
    //body
    line(this.bodyXY[0], this.bodyXY[1] - this.bodyH/2, this.bodyXY[0], this.bodyXY[1] + this.bodyH/2);
    
    //leg 1
    line(this.bodyXY[0], this.bodyXY[1] + this.bodyH/2, this.legXY[0], this.legXY[1]);
    line(this.bodyXY[0], this.bodyXY[1] + this.bodyH/2, this.leg2XY[0], this.leg2XY[1]);
    //head
    fill(255, 255, 255);
    
    if (!this.evil){
        ellipse(this.bodyXY[0]+this.headXY[0], this.bodyXY[1]+this.headXY[1], 40, 40);
    }
    else {
        rectMode(CENTER);
        rect(this.bodyXY[0]+this.headXY[0], this.bodyXY[1]+this.headXY[1], 40, 40);
        rectMode(CORNER);
    }
    //eyes
    strokeWeight(5);
    
    if (this.eyeX > -20){
        point(this.bodyXY[0] + this.eyeX, this.bodyXY[1]-43);
    }
    if (this.eyeX + 20 < 20){
        point(this.bodyXY[0] + this.eyeX+20, this.bodyXY[1]-43);
    }
    
    //mouth
    noStroke();
    fill(0, 0, 0);
    ellipse(this.bodyXY[0] + this.eyeX/1.8 + 10 + this.mouthX, this.bodyXY[1] - 30, this.mouthS[0], this.mouthS[1]);
    
    if (this.evil){
        pushMatrix();
        if (pass){
            translate(this.eyeX*2, -3);
        }
        stroke(0, 0, 0);
        strokeWeight(3);
        line(270, 235, 263, 229);
        if (this.eyeX < 10){
            line(276, 235, 282, 229);
        }
        popMatrix();
    }
    
    popMatrix();
};

var lw //{
= new StickFigure(
    
    //elbowXY
    [263, 312], 
    
    //elbow2XY
    [269, 311], 
    
    //handXY
    [289, 320], 
    
    //hand2XY
    [285, 322], 
    
    //bodyXY
    [273, 278], 
    
    //headXY
    [0, -38], 
    
    //legXY
    [282, 337], 
    
    //leg2XY
    [271, 339], 
    
    //bodyH
    69,
    
    //mouthS
    [9, 9],
    
    //bodyCoor
    [-5, 0],
    
    //eyeX
    10,
    
    //mouthX
    0,
    
    //evil
    false,
    
    //size
    1
    
);
//}

var bread //{
= new StickFigure(
    
    //elbowXY
    [262, 312], 
    
    //elbow2XY
    [282, 311], 
    
    //handXY
    [261, 323], 
    
    //hand2XY
    [285, 329], 
    
    //bodyXY
    [273, 278], 
    
    //headXY
    [0, -38], 
    
    //legXY
    [285, 355], 
    
    //leg2XY
    [271, 339], 
    
    //bodyH
    69,
    
    //mouthS
    [10, 1],
    
    //bodyCoor
    [-60, 0],
    
    //eyeX
    -10,
    
    //mouthX
    -4,
    
    //evil
    true,
    
    //size
    1
    
);
//}

var bread2 //{
= new StickFigure(
    
    //elbowXY
    [263, 312], 
    
    //elbow2XY
    [269, 311], 
    
    //handXY
    [289, 320], 
    
    //hand2XY
    [285, 322], 
    
    //bodyXY
    [273, 278], 
    
    //headXY
    [0, -38], 
    
    //legXY
    [282, 337], 
    
    //leg2XY
    [271, 339], 
    
    //bodyH
    69,
    
    //mouthS
    [9, 2],
    
    //bodyCoor
    [-44, 0],
    
    //eyeX
    10,
    
    //mouthX
    0,
    
    //evil
    true,
    
    //size
    1
    
);
//}

var lw2 //{
= new StickFigure(
    
    //elbowXY
    [249, 291], 
    
    //elbow2XY
    [298, 292], 
    
    //handXY
    [233, 271], 
    
    //hand2XY
    [321, 259], 
    
    //bodyXY
    [273, 278], 
    
    //headXY
    [0, -38], 
    
    //legXY
    [285, 353], 
    
    //leg2XY
    [261, 350], 
    
    //bodyH
    69,
    
    //mouthS
    [9, 9],
    
    //bodyCoor
    [-64, -45],
    
    //eyeX
    -9,
    
    //mouthX
    -4,
    
    //evil
    false,
    
    //size
    1,
    
    //rot
    0
    
);
//}

var lw3 //{
= new StickFigure(
    
    //elbowXY
    [249, 291], 
    
    //elbow2XY
    [298, 292], 
    
    //handXY
    [233, 271], 
    
    //hand2XY
    [321, 259], 
    
    //bodyXY
    [273, 278], 
    
    //headXY
    [0, -38], 
    
    //legXY
    [285, 353], 
    
    //leg2XY
    [261, 350], 
    
    //bodyH
    69,
    
    //mouthS
    [9, 9],
    
    //bodyCoor
    [-26, -292],
    
    //eyeX
    -9,
    
    //mouthX
    -4,
    
    //evil
    false,
    
    //size
    1,
    
    //rot
    180
    
);
//}

var breadCoor = [0, 0];
var minusPos = -5;
var lwyvel = -5;
var lw3vel = 20;
var streaks = [];
var timerla = 0;
var owtrans = 0;
var redflash = 0;
var shake2 = 0;
var camzoom = 1;
var camzoom2 = 1;
for (var i = 0;i<10;i++){
    streaks.push([random(0, 400), 600+i*40]); 
}
draw = function() {
    background(99, 182, 237);
    scale(camzoom2);
    translate(random(-shake2, shake2), random(-shake2, shake2));
    if (lw.bodyCoor[1] < 580){
        translate((-camzoom2)*400+400, (-camzoom2)*400+400);
        camzoom2 = lerp(camzoom2, camzoom, 0.04);
    }
    AnimatedBackground();
    pushMatrix();
    scale(1.5);
    noStroke();
    fill(79, 50, 0);
    beginShape();
    vertex(0, 350);
    vertex(0, 400);
    vertex(296, 409);
    vertex(313, 336);
    vertex(224, 343);
    vertex(39, 337);
    endShape(CLOSE);
    lw.draw();
    
    if (textTrans2 < 1){
        lw.eyeX = lerp(lw.eyeX, -28, 0.1);
    }
    
    if (frameCount > 100){
        lw.mouthS[0] = 10;
        lw.mouthS[1] = 2;
        textTrans = lerp(textTrans, 0, 0.1);
    }
    else {
        lw.mouthS[1] = sin(frameCount*10)*10;
        lw.mouthS[0] = 8+sin(frameCount*5)*3;
        textTrans = lerp(textTrans, 255, 0.1);
    }
    
    if (frameCount > 180){
        heyPos = lerp(heyPos, 100, 0.1);
    }
    stroke(0, 0, 0, textTrans);
    strokeWeight(3);
    line(292, 231, 305, 226);
    fill(0, 0, 0, textTrans);
    textFont(T, 20);
    text("Wow, what\na nice day!", 333, 198);
    
    textFont(Bold, 50);
    
    fill(0, 0, 0, textTrans2);
    pushMatrix();
    translate(heyPos, 253);
    rotate((heyPos/100)*360);
    text("HEY!", 0, 0);
    popMatrix();
    
    if (bread.bodyCoor[1] < -160){
        pass = true;
        pushMatrix();
        translate(0, 5);
        bread2.draw();
        popMatrix();
        bread2.handXY[0] += minusPos;
        minusPos += 0.3;
        bread2.elbowXY[0] += minusPos/2;
        bread2.handXY[0] = constrain(bread2.handXY[0], -100, 295);
        bread2.elbowXY[0] = constrain(bread2.elbowXY[0], -100, 265);
        
        if (bread2.handXY[0] > 294){
            lw.bodyCoor[0] = lerp(lw.bodyCoor[0], 100, 0.1);
            lw.bodyCoor[1] += lwyvel;
            lwyvel += 0.3;
            lw.rot += 34;
            if (lwyvel < -2){
                redflash = 255;
                shake2 = 10;
            }
        }
        else {
            camzoom = 1.3;
        }
    }
    if (heyPos > 95){
        textTrans2 = lerp(textTrans2, 0, 0.1);
    }
    if (lw.eyeX < -27.99 && bread.bodyCoor[1] > -160){
            camzoom2 = 1;
            camzoom = 1;
            pushMatrix();
            scale(1/1.5);
            AnimatedBackground2();
            popMatrix();
            translate(random(-2, 2), random(-2, 2));
            bread.draw();
            bread.elbowXY[1] = sin(frameCount*4*2)*20+312;
            bread.elbow2XY[1] = sin((frameCount*4+100)*2)*20+312;
            bread.handXY[1] = sin((frameCount*4+200)*2)*20+305;
            bread.hand2XY[1] = sin((frameCount*4)*2)*20+320;
            bread.legXY[1] = sin((frameCount*4)*2)*10+355;
            bread.leg2XY[1] = sin((frameCount*4+100)*2)*10+355;
            bread.headXY[1] = sin((frameCount*6)*2)*2-40;
            bread.bodyCoor[0] = sin(frameCount*10)*2-60+breadCoor[0];
            bread.sizehmm+=0.003;
            breadCoor[0]-=0.9;
            bread.bodyCoor[1] -= 0.35*3;
            fill(79, 50, 0);
            noStroke();
            beginShape();
                vertex(-2, 402);
                vertex(402, 402);
                vertex(402, 350);
                vertex(348, 345);
                vertex(300, 360);
                vertex(149, 345);
                vertex(-2, 350);
            endShape();
    }
    
    if (lw.bodyCoor[1] > 600){
        camzoom = 1;
        camzoom2 = 1;
        background(143, 10, 166);
        fill(255);
        noStroke();
        for (var i = 0;i<streaks.length;i++){
            rect(streaks[i][0], streaks[i][1], 10, 100, 10);
            streaks[i][1] -= random(20, 30);
            if (streaks[i][1] < -100){
                streaks[i][1] = 600;
                streaks[i][0] = random(0, 400);
            }
        }
        pushMatrix();
        scale(1+sin(frameCount*3)/5);
        lw2.draw();
        popMatrix();
        lw2.bodyCoor[0] += sin(frameCount*10);
        lw2.bodyCoor[1] += sin(frameCount*12);
        lw2.rot += 3;
        if (lw2.rot > 700){
            background(0, 145, 255);
            translate(random(-shake2, shake2), random(-shake2, shake2));
            image(BackgroundBase2, -10, -10, 700, 700);
            AnimatedBackground2();
            lw3.draw();
            lw3.bodyCoor[1] += lw3vel;
            lw3vel += 1;
            lw3.bodyCoor[1] = constrain(lw3.bodyCoor[1], -1000, 130);
            if (lw3.bodyCoor[1] > 129){
                timerla ++ ;
                if (timerla < 5){
                    shake2 = 10;
                }
            }
            if (timerla > 100){
                stroke(0);
                line(242, 365, 257, 348);
                noStroke();
                fill(0);
                textSize(20);
                text("ow", 264, 330);
            }
            fill(75, 139, 59);
            rect(-30, 370, 460, 50);
            if (timerla > 200){
                background(0);
                fill(255);
                textSize(60);
                text("subscribe", 200, 201);
                if (timerla < 202){
                    println("Subbing is free, only takes a second, and is all\non khan academy. Go to the link below and follow the instructions in the code.\nhttps://www.khanacademy.org/computer-programming/littlewhingings-sub-page/6637078393733120");
                }
            }
        }
    }
    popMatrix();
    fill(255, 0, 0, redflash);
    noStroke();
    rect(0, 0, 600, 600);

    redflash = lerp(redflash, 0, 0.06);
    shake2 = lerp(shake2, 0, 0.06);
};
//}
