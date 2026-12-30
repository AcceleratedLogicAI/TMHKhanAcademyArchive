rectMode(CENTER);
imageMode(CENTER);
textAlign(CENTER, CENTER);
var keys = [];
var dust = [];
var lines = [];
var place = "hobbiton";
var nextPlace = "";
var p;
var camX = 0;
var camY = 0;
var fade = 0;
var pdead = false;
var trans = false;
var heart = getImage("space/healthheart");
keyPressed = function(){
    keys[keyCode] = keys[key.toString().toLowerCase()] = true;
};
keyReleased = function(){
    keys[keyCode] = keys[key.toString().toLowerCase()] = false;
};
var rotateCoords = function(cx, cy, originX, originY, theta){
    var x2 = cos(theta) * (cx - originX) + sin(theta) * (cy - originY) + originX;
    var y2 = cos(theta) * (cy - originY) - sin(theta) * (cx - originX) + originY;
    return {x: x2, y: y2};
};
var getCorrectAngle = function(point1, point2){
    var deltaX = point1.x-point2.x;
    var deltaY = point1.y-point2.y;
    var aR = Math.atan2(deltaX, -deltaY); // Mapped axes!
    var aD = aR * (180 / Math.PI);
    if (aD < 0) {
        aD += 360;
    }
    return aD;
};
var collide = function(x1, y1, x2, y2, s1, s2){
    var s = s1/2+s2/2;
    return x1>x2-s/2&&x1<x2+s/2&&y1>y2-s/2&&y1<y2+s/2;
};
var Particle = function(x, y, velx, vely){
    this.x = x;
    this.y = y;
    this.velx = velx;
    this.vely = vely;
    this.s = random(5, 8);
    this.a = 0;
    this.fade = 200;
    this.del = false;
    this.display = function(){
        noStroke();
        fill(130, 100, 0, this.fade);
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.fade);
        rect(0, 0, this.s, this.s);
        popMatrix();
    };
    this.update = function(){
        this.x+=this.velx;
        this.y+=this.vely;
        this.fade-=2;
        this.s-=0.08;
        if(this.fade<0||this.s<0){
            this.del = true;
        }
    };
};
var Sting = function(x, y, w, h, light, a){
    pushMatrix();
    translate(x, y);
    rotate(a);
    noStroke();
    translate(0, -h/4);
    fill(171, 171, 171);
    arc(0, h/6.5, w/4, h/20, 0, 180);
    beginShape();
    curveVertex(0, -h/2);
    vertex(w/30, h/6);
    vertex(w/20, -h/4);
    vertex(0, -h/2);
    vertex(-w/20, -h/4);
    vertex(-w/30, h/6);
    endShape(CLOSE);
    fill(133, 133, 133);
    beginShape();
    curveVertex(0, -h/2);
    vertex(w/30, h/6);
    vertex(w/20, -h/4);
    vertex(0, -h/2);
    vertex(0, h/6);
    endShape(CLOSE);
    fill(82, 143, 255, light);
    beginShape();
    curveVertex(0, -h/2);
    vertex(w/20, h/6);
    vertex(w/15, -h/4);
    vertex(0, -h/2);
    vertex(-w/15, -h/4);
    vertex(-w/20, h/6);
    endShape(CLOSE);
    fill(82, 69, 12);
    beginShape();
    vertex(-w/30, h/6);
    vertex(w/30, h/6);
    vertex(w/50, h/3);
    vertex(-w/50, h/3);
    endShape(CLOSE);
    fill(171, 171, 171);
    arc(0, h/2.6, w/10, h/10, 0, 180);
    beginShape();
    vertex(-w/19, h/2.5);
    vertex(w/19, h/2.5);
    vertex(w/50, h/3);
    vertex(-w/50, h/3);
    endShape(CLOSE);
    popMatrix();
};
var Bilbo = function(x, y, w, h, a, dir, armL1a, armL2a, armR1a, armR2a, llA, llA2, rlA, rlA2){
    armL1a+=90;
    armR1a+=90;
    if(dir === 0){
        noStroke();
        pushMatrix();
        translate(x, y);
        rotate(a);
        fill(79, 65, 0);
        ellipse(0, -w/3, w/2.5, h/2.3);
        fill(196, 162, 118);
        ellipse(0, -h/3, w/3, h/3);
        rect(0, -h/7, w/7, h/3);
        arc(w/7, h/2, w/5, h/8, 180, 360);
        rect(-w/16, h/2.7, w/12, h/4);
        rect(w/15, h/2.7, w/12, h/4);
        arc(-w/7, h/2, w/5, h/8, 180, 360);
        fill(0);
        ellipse(w/20, -h/2.6, w/20, h/20);
        ellipse(-w/20, -h/2.6, w/20, h/20);
        fill(79, 65, 0);
        arc(-w/10, -h/3, w/5, h/3, 90, 270);
        arc(w/10, -h/3, w/5, h/3, -90, 90);
        arc(0, -h/2.2, w/3, h/8, 180, 360);
        noFill();
        stroke(0);
        strokeWeight(w/50);
        arc(0, -h/3.6, w/8, h/15, 0, 180);
        noStroke();
        fill(50, 56, 0);
        rect(0, 0, w/4, w/3, h/10);
        rect(-w/16, h/5, w/10, h/4);
        rect(w/15, h/5, w/10, h/4);
        pushMatrix();
        translate(w/8, -h/15);
        rotate(45);
        fill(196, 162, 118);
        rect(w/10, 0, w/4, h/18, h/10);
        ellipse(w/5, 0, w/9, h/9);
        fill(50, 56, 0);
        rect(w/50, 0, w/6, h/10, h/10);
        popMatrix();
        pushMatrix();
        translate(-w/8, -h/15);
        rotate(135);
        fill(196, 162, 118);
        rect(w/10, 0, w/4, h/18, h/10);
        ellipse(w/5, 0, w/9, h/9);
        fill(50, 56, 0);
        rect(w/50, 0, w/6, h/10, h/10);
        popMatrix();
        popMatrix();
    }else{
        noStroke();
        pushMatrix();
        translate(x, y);
        rotate(a);
        scale(dir, 1);
        pushMatrix();
        translate(0, -h/15);
        rotate(armR1a);
        pushMatrix();
        translate(w/10, 0);
        rotate(constrain(armR2a, -50, 50));
        fill(196, 162, 118);
        rect(w/30, 0, w/8, h/15, h/10);
        ellipse(w/10, 0, w/10, h/9);
        popMatrix();
        fill(67, 74, 0);
        rect(w/50, 0, w/6, w/10, h/10);
        popMatrix();
        fill(79, 65, 0);
        arc(0, -h/3, w/2.5, h/2.3, 90, 330);
        fill(196, 162, 118);
        ellipse(0, -h/3, w/3, h/3);
        rect(0, -h/7, w/7, h/3);
        fill(0);
        ellipse(w/20, -h/2.6, w/20, h/20);
        fill(79, 65, 0);
        arc(-w/10, -h/3, w/5, h/3, 90, 270);
        arc(0, -h/2.2, w/3, h/8, 180, 360);
        arc(-w/8, -h/2.1, w/3, h/1.6, 0, 90);
        noFill();
        stroke(0);
        strokeWeight(w/50);
        arc(w/7, -h/3.6, w/8, h/15, 90, 180);
        noStroke();
        fill(50, 56, 0);
        rect(0, 0, w/6, w/3, h/10);
        pushMatrix();
        translate(0, h/12);
        rotate(llA);
        //Left Leg
        fill(196, 162, 118);
        pushMatrix();
        translate(0, h/4);
        rotate(constrain(llA2, -20, 20));
        rect(0, h/20, w/12, h/8);
        arc(w/30, h/6, w/5, h/8, 180, 360);
        popMatrix();
        fill(50, 56, 0);
        rect(0, h/8, w/10, h/4);
        popMatrix();
        fill(196, 162, 118);
        pushMatrix();
        translate(0, h/12);
        rotate(rlA);
        pushMatrix();
        translate(0, h/4);
        rotate(constrain(rlA2, -20, 20));
        rect(0, h/20, w/12, h/8);
        arc(w/30, h/6, w/5, h/8, 180, 360);
        popMatrix();
        fill(50, 56, 0);
        rect(0, h/8, w/10, h/4);
        popMatrix();
        pushMatrix();
        translate(0, -h/15);
        rotate(armL1a);
        pushMatrix();
        translate(w/10, 0);
        rotate(constrain(armL2a, -50, 50));
        fill(196, 162, 118);
        rect(w/30, 0, w/8, h/15, h/10);
        ellipse(w/10, 0, w/10, h/9);
        popMatrix();
        fill(67, 74, 0);
        rect(w/50, 0, w/6, w/10, h/10);
        popMatrix();
        popMatrix();
    }
};
var Troll = function(x, y, w, h, a, dir, armLA, armRA, stone){
    if(!stone){
        if(dir === 0){
            fill(196, 179, 147);
            noStroke();
            pushMatrix();
            translate(x, y);
            rect(0, h/30, w/2.5, h/2.4, w/10);
            rect(-w/8, h/3.5, w/5, h/4, w/10);
            rect(w/8, h/3.5, w/5, h/4, w/10);
            (rect)(-w/6, h/2.3, w/4, h/8, w/10, 0, w/10, w/10);
            (rect)(w/6, h/2.3, w/4, h/8, 0, w/10, w/10, w/10);
            pushMatrix();
            translate(-w/6, -h/8);
            rotate(armLA);
            rect(0, h/10, w/6, h/4, w/10);
            ellipse(0, h/4, w/6, h/6);
            popMatrix();
            pushMatrix();
            translate(w/6, -h/8);
            rotate(armRA);
            rect(0, h/10, w/6, h/4, w/10);
            ellipse(0, h/4, w/6, h/6);
            popMatrix();
            ellipse(0, -h/4, w/3.3, h/3.3);
            fill(0);
            ellipse(w/13, -h/3.4, w/20, h/20);
            ellipse(-w/13, -h/3.4, w/20, h/20);
            noFill();
            stroke(0);
            strokeWeight(w/50);
            arc(0, -h/5, w/8, h/20, 180, 360);
            noStroke();
            fill(87, 74, 0);
            rect(0, h/5, w/2.3, h/10, w/20);
            popMatrix();
        }else{
            fill(196, 179, 147);
            noStroke();
            pushMatrix();
            translate(x, y);
            scale(dir, 1);
            rect(0, h/50, w/4, h/2.4, w/10);
            rect(0, h/3.5, w/5, h/4, w/10);
            (rect)(w/20, h/2.3, w/4, h/8, 0, w/10, w/10, w/10);
            pushMatrix();
            translate(0, -h/8);
            rotate(armLA);
            rect(0, h/10, w/6, h/4, w/10);
            ellipse(0, h/4, w/6, h/6);
            popMatrix();
            pushMatrix();
            translate(0, -h/8);
            rotate(armRA);
            rect(0, h/10, w/6, h/4, w/10);
            ellipse(0, h/4, w/6, h/6);
            popMatrix();
            ellipse(0, -h/4, w/3.3, h/3.3);
            fill(0);
            ellipse(w/30, -h/3.4, w/20, h/20);
            noFill();
            stroke(0);
            strokeWeight(w/50);
            arc(w/9, -h/5, w/8, h/20, 180, 270);
            noStroke();
            fill(87, 74, 0);
            rect(0, h/5, w/3.5, h/10, w/20);
            popMatrix();
        }
    }else{
        if(dir === 0){
            fill(150);
            noStroke();
            pushMatrix();
            translate(x, y);
            rect(0, h/30, w/2.5, h/2.4, w/10);
            rect(-w/8, h/3.5, w/5, h/4, w/10);
            rect(w/8, h/3.5, w/5, h/4, w/10);
            (rect)(-w/6, h/2.3, w/4, h/8, w/10, 0, w/10, w/10);
            (rect)(w/6, h/2.3, w/4, h/8, 0, w/10, w/10, w/10);
            pushMatrix();
            translate(-w/6, -h/8);
            rotate(armLA);
            rect(0, h/10, w/6, h/4, w/10);
            ellipse(0, h/4, w/6, h/6);
            popMatrix();
            pushMatrix();
            translate(w/6, -h/8);
            rotate(armRA);
            rect(0, h/10, w/6, h/4, w/10);
            ellipse(0, h/4, w/6, h/6);
            popMatrix();
            ellipse(0, -h/4, w/3.3, h/3.3);
            ellipse(w/13, -h/3.4, w/20, h/20);
            ellipse(-w/13, -h/3.4, w/20, h/20);
            noStroke();
            rect(0, h/5, w/2.3, h/10, w/20);
            popMatrix();
        }else{
            fill(150);
            noStroke();
            pushMatrix();
            translate(x, y);
            scale(dir, 1);
            rect(0, h/50, w/4, h/2.4, w/10);
            rect(0, h/3.5, w/5, h/4, w/10);
            (rect)(w/20, h/2.3, w/4, h/8, 0, w/10, w/10, w/10);
            pushMatrix();
            translate(0, -h/8);
            rotate(armLA);
            rect(0, h/10, w/6, h/4, w/10);
            ellipse(0, h/4, w/6, h/6);
            popMatrix();
            pushMatrix();
            translate(0, -h/8);
            rotate(armRA);
            rect(0, h/10, w/6, h/4, w/10);
            ellipse(0, h/4, w/6, h/6);
            popMatrix();
            ellipse(0, -h/4, w/3.3, h/3.3);
            ellipse(w/30, -h/3.4, w/20, h/20);
            noStroke();
            rect(0, h/5, w/3.5, h/10, w/20);
            popMatrix();
        }
    }
};
var Gandalf = function(x, y, w, h, a, mouthH, dir, staff, arm1A, arm2A){
    arm1A+=90;
    arm2A+=90;
    if(dir === 0){
        pushMatrix();
        translate(x, y);
        rotate(a);
        fill(217, 202, 158);
        noStroke();
        ellipse(0, -h/6, w/3.5, h/3.5);
        fill(0);
        ellipse(-w/20, -h/6, w/30, h/30);
        ellipse(w/20, -h/6, w/30, h/30);
        noFill();
        stroke(0);
        strokeWeight(w/200+h/200);
        arc(0, -h/9, w/8, h/10, 0, 180);
        arc(0, -h/9, w/8, h/10-mouthH, 0, 180);
        noStroke();
        fill(200);
        beginShape();
        vertex(-w/5, -h/5);
        vertex(-w/5, -h/5);
        vertex(w/5, -h/4.5);
        vertex(w/10, -h/3);
        vertex(w/40, -h/2);
        vertex(-w/15, -h/3);
        endShape(CLOSE);
        beginShape();
        vertex(-w/8, h/2);
        vertex(-w/8, h/2);
        vertex(w/8, h/2);
        vertex(w/13, -h/20);
        vertex(w/40, -h/30);
        vertex(-w/15, -h/20);
        endShape(CLOSE);
        pushMatrix();
        translate(w/40, 0);
        rotate(arm1A);
        rect(w/9, 0, w/3, h/10, w/20);
        fill(217, 202, 158);
        ellipse(w/4, 0, w/10, h/10);
        popMatrix();
        fill(200);
        pushMatrix();
        translate(-w/40, 0);
        rotate(arm2A);
        rect(w/9, 0, w/3, h/10, w/20);
        fill(217, 202, 158);
        ellipse(w/4, 0, w/10, h/10);
        popMatrix();
        if(staff){
            stroke(135, 99, 0);
            noFill();
            strokeWeight(w/50+h/50);
            pushMatrix();
            translate(w/40, 0);
            rotate(arm1A);
            line(w/4, -h/4, w/4, h/2);
            popMatrix();
        }
        noStroke();
        fill(230);
        arc(0, -h/20, w/6, h/2, 0, 180);
        popMatrix();
    }else{
        pushMatrix();
        translate(x, y);
        scale(dir, 1);
        rotate(a);
        fill(200);
        noStroke();
        pushMatrix();
        translate(0, 0);
        rotate(arm2A);
        rect(w/9, 0, w/3, h/10, w/20);
        fill(217, 202, 158);
        ellipse(w/4, 0, w/10, h/10);
        popMatrix();
        fill(217, 202, 158);
        noStroke();
        ellipse(0, -h/6, w/3.5, h/3.5);
        fill(0);
        ellipse(w/20, -h/6, w/30, h/30);
        noFill();
        stroke(0);
        strokeWeight(w/200+h/200);
        arc(w/12, -h/9, w/8, h/10, 90, 180);
        arc(w/12, -h/9, w/8, h/10-mouthH, 90, 180);
        noStroke();
        fill(200);
        beginShape();
        vertex(-w/5, -h/5);
        vertex(w/5, -h/4.5);
        vertex(w/15, -h/3);
        vertex(0, -h/2);
        vertex(-w/15, -h/3);
        endShape(CLOSE);
        beginShape();
        vertex(-w/8, h/2);
        vertex(-w/8, h/2);
        vertex(w/8, h/2);
        vertex(w/13, -h/20);
        vertex(w/40, -h/30);
        vertex(-w/15, -h/20);
        endShape(CLOSE);
        if(staff){
            stroke(135, 99, 0);
            strokeWeight(w/50+h/50);
            pushMatrix();
            translate(0, 0);
            rotate(arm1A);
            line(w/4, -h/4, w/4, h/2);
            popMatrix();
        }
        noStroke();
        fill(200);
        pushMatrix();
        translate(0, 0);
        rotate(arm1A);
        rect(w/9, 0, w/3, h/10, w/20);
        fill(217, 202, 158);
        ellipse(w/4, 0, w/10, h/10);
        popMatrix();
        noStroke();
        fill(230);
        arc(w/15, -h/15, w/20, h/2, 0, 180);
        popMatrix();
    }
};
var Thorin = function(x, y, w, h, a, dir, arm1A, arm2A){
    arm1A+=90;
    arm2A+=90;
    if(dir === 0){
        pushMatrix();
        translate(x, y);
        rotate(a);
        fill(217, 202, 158);
        noStroke();
        ellipse(0, -h/6, w/3.5, h/3.5);
        fill(0);
        ellipse(-w/20, -h/6, w/30, h/30);
        ellipse(w/20, -h/6, w/30, h/30);
        noFill();
        stroke(0);
        strokeWeight(w/200+h/200);
        line(w/20, -h/15, -w/20, -h/15);
        noStroke();
        fill(115, 84, 0);
        beginShape();
        vertex(-w/8, h/2);
        vertex(-w/8, h/2);
        vertex(w/8, h/2);
        vertex(w/13, -h/20);
        vertex(w/40, -h/30);
        vertex(-w/15, -h/20);
        endShape(CLOSE);
        pushMatrix();
        translate(w/40, 0);
        rotate(arm1A);
        fill(115, 84, 0);
        rect(w/9, 0, w/3, h/10, w/20);
        fill(217, 202, 158);
        ellipse(w/4, 0, w/10, h/10);
        popMatrix();
        fill(200);
        pushMatrix();
        translate(-w/40, 0);
        rotate(arm2A);
        fill(115, 84, 0);
        rect(w/9, 0, w/3, h/10, w/20);
        fill(217, 202, 158);
        ellipse(w/4, 0, w/10, h/10);
        popMatrix();
        noStroke();
        fill(0);
        arc(0, -h/20, w/6, h/4, -5, 185);
        arc(0, -h/5, w/3.5, h/3.5, 180, 360);
        stroke(0);
        strokeWeight(w/20);
        line(w/8, 0, w/8.5, -h/5);
        line(-w/8, 0, -w/8.5, -h/5);
        popMatrix();
    }else{
        pushMatrix();
        translate(x, y);
        scale(dir, 1);
        rotate(a);
        fill(115, 84, 0);
        noStroke();
        pushMatrix();
        translate(0, 0);
        rotate(arm2A);
        rect(w/9, 0, w/3, h/10, w/20);
        fill(217, 202, 158);
        ellipse(w/4, 0, w/10, h/10);
        popMatrix();
        noStroke();
        ellipse(0, -h/6, w/3.5, h/3.5);
        fill(0);
        ellipse(w/20, -h/6, w/30, h/30);
        noFill();
        stroke(0);
        strokeWeight(w/200+h/200);
        line(w/20, -h/12, w/9, -h/12);
        noStroke();
        fill(115, 84, 0);
        beginShape();
        endShape(CLOSE);
        beginShape();
        vertex(-w/8, h/2);
        vertex(-w/8, h/2);
        vertex(w/8, h/2);
        vertex(w/13, -h/20);
        vertex(w/40, -h/30);
        vertex(-w/15, -h/20);
        endShape(CLOSE);
        noStroke();
        fill(115, 84, 0);
        pushMatrix();
        translate(0, 0);
        rotate(arm1A);
        rect(w/9, 0, w/3, h/10, w/20);
        fill(217, 202, 158);
        ellipse(w/4, 0, w/10, h/10);
        popMatrix();
        noStroke();
        fill(0);
        arc(w/15, -h/15, w/10, h/4, -10, 180-10);
        arc(0, -h/6, w/3.5, h/3.5, 100, 340);
        pushMatrix();
        translate(-w/16, -h/20);
        rotate(5);
        rect(0, 0, w/9, h/4, w/20);
        popMatrix();
        popMatrix();
    }
};
var Cave = function(x, y, w, h){
    noStroke();
    fill(100);
    beginShape();
    vertex(x, y+h/2);
    vertex(x+w/2, y+h/2);
    vertex(x+w/2.5, y+h/3);
    vertex(x+w/4, y+h/4);
    vertex(x+w/5, y+h/4);
    vertex(x+w/8, y+h/7);
    vertex(x+w/10, y+h/20);
    vertex(x-w/7, y-h/4);
    vertex(x-w/3, y-h/4);
    vertex(x-w/2.5, y-h/6);
    vertex(x-w/2, y+h/2);
    endShape(CLOSE);
    fill(50);
    ellipse(x-w/4.5, y+h/7, w/2.5, h/1.4);
};
var stalmix = function(x, y, w, h, dir){
    pushMatrix();
    translate(x, y);
    scale(dir);
    fill(150);
    noStroke();
    triangle(0, -h/2, -w/3, h/2, w/3, h/2);
    popMatrix();
};
var Chair = function(x, y, w, h, dir){
    pushMatrix();
    translate(x, y);
    scale(dir, 1);
    fill(163, 114, 0);
    noStroke();
    rect(0, h/20, w/1.5, h/5, w/20+h/20);
    rect(-w/5, h/4, w/5, h/2, w/20+h/20);
    rect(w/4, 0, w/5, h, w/20+h/20);
    popMatrix();
};
var Table = function(x, y, w, h){
    pushMatrix();
    translate(x, y);
    fill(153, 125, 0);
    noStroke();
    rect(0, -h/10, w, h/5, w/20+h/20);
    rect(-w/4, h/6, w/5, h/1.5, w/20+h/20);
    rect(w/4, h/6, w/5, h/1.5, w/20+h/20);
    popMatrix();
};
var Tree1 = function(x, y, w, h){
    noStroke();
    fill(89, 80, 0);
    rect(x, y+h/4, w/3, h/2, 5);
    pushMatrix();
    translate(x-w/5, y+h/5);
    rotate(35);
    rect(0, 0, w/4, h/10, 10);
    popMatrix();
    fill(0, 200, 0);
    ellipse(x, y-h/6, w/1.6, h/1.6);
    ellipse(x-w/3, y, w/3, h/3);
};
var Tree2 = function(x, y, w, h, a){
    noStroke();
    pushMatrix();
    translate(x, y);
    rotate(a);
    fill(120, 84, 0);
    rect(0, h/6, w/5, h/1.5, w/20);
    pushMatrix();
    translate(w/7, 0);
    rotate(45);
    rect(0, 0, w/10, h/3, w/20);
    popMatrix();
    pushMatrix();
    translate(-w/7, h/6);
    rotate(-45);
    rect(0, 0, w/10, h/3, w/20);
    popMatrix();
    fill(0, 200, 0);
    ellipse(0, -h/5, w/2.5, h/2.5);
    popMatrix();
};
var Bookshelf = function(x, y, w, h){
    stroke(130, 117, 0);
    strokeWeight(w/10);
    fill(125, 77, 0);
    rect(x, y, w, h, 1);
    fill(130, 117, 0);
    noStroke();
    rect(x, y-h/6, w, h/10);
    rect(x, y+h/6, w, h/10);
    fill(255, 187, 0);
    rect(x-w/3, y, w/10, h/4.4);
    fill(255, 216, 110);
    rect(x-w/4.5, y, w/10, h/4.4);
    for(var i = -2; i < 3; i++){
        fill(255-(cos(i*40)*100), 216-(cos(i*40)*100), 110+(i*40));
        rect((x-w/6)+i*11, y+h/3, w/10, h/4.4);
    }
};
var Fireplace = function(x, y, w, h){
    stroke(130, 117, 0);
    strokeWeight(w/10);
    fill(125, 77, 0);
    rect(x, y+h/5, w/1.1, h/2);
    noStroke();
    rect(x, y+h/4, w/1.24, h/2);
    fill(173, 121, 0);
    rect(x, y-h/7, w+1, h/5);
    fill(240);
    rect(x-w/5, y-h/7, w/7, h/7);
    var rx = random(-3, 3);
    var ry = random(-3, 3);
    fill(255, 94, 0);
    triangle(x+rx, y+h/6+ry, x+w/6, y+h/2, x-w/6, y+h/2);
    fill(255, 179, 0);
    triangle(x+rx, y+h/4+ry, x+w/8, y+h/2, x-w/8, y+h/2);
    var rx = random(-3, 3);
    var ry = random(-3, 3);
    fill(255, 94, 0);
    triangle((x+w/4)+rx, y+h/4+ry, x+w/2.7, y+h/2, x+w/10, y+h/2);
    fill(255, 179, 0);
    triangle((x+w/4)+rx, y+h/3+ry, x+w/3, y+h/2, x+w/8, y+h/2);
    var rx = random(-3, 3);
    var ry = random(-3, 3);
    fill(255, 94, 0);
    triangle((x-w/4)+rx, y+h/4+ry, x-w/2.7, y+h/2, x-w/10, y+h/2);
    fill(255, 179, 0);
    triangle((x-w/4)+rx, y+h/3+ry, x-w/3, y+h/2, x-w/8, y+h/2);
};
var Sign = function(x, y, w, h, txt, txtS){
    fill(120, 84, 0);
    noStroke();
    rect(x, y-h/4, w, h/2, w/10);
    rect(x, y, w/5, h);
    if(p.x<x+w/2&&p.x>x-w/2){
        fill(0);
        textSize(txtS);
        text(txt, x, y-h);
    }
};
var HobbitHole = function(x, y, w, h, open){
    noStroke();
    fill(74, 171, 0);
    arc(x, y+h/2, w, h/1.1, 181, 360);
    fill(59, 53, 0);
    ellipse(x, y+h/3, w/3, h/3);
    pushMatrix();
    translate(x, y+h/3);
    if(open){
        translate(-w/6.7, 0);
        scale(0.1, 1);
    }
    fill(110, 94, 6);
    ellipse(0, 0, w/3, h/3);
    fill(200, 255, 0);
    ellipse(0, 0, w/30, h/30);
    popMatrix();
    fill(56, 59, 0);
    stroke(110, 99, 0);
    strokeWeight(w/40);
    ellipse(x+w/3, y+h/3, w/5, h/5);
    line(x+w/2.4, y+h/3, x+w/4, y+h/3);
    line(x+w/3, y+h/2.35, x+w/3, y+h/4);
    fill(56, 59, 0);
    stroke(110, 99, 0);
    strokeWeight(w/40);
    ellipse(x-w/3, y+h/3, w/5, h/5);
    line(x-w/2.4, y+h/3, x-w/4, y+h/3);
    line(x-w/3, y+h/2.35, x-w/3, y+h/4);
};
var Inn = function(x, y, w, h, open){
    noStroke();
    fill(94, 67, 0);
    rect(x, y+h/2.5, w, h/5);
    beginShape();
    fill(82, 57, 0);
    vertex(x+w/2.4, y+h/6);
    vertex(x+w/1.9, y+h/3);
    vertex(x-w/1.9, y+h/3);
    vertex(x-w/2.4, y+h/6);
    endShape(CLOSE);
    pushMatrix();
    translate(x, y+h/2.35);
    fill(66, 56, 0);
    rect(0, 0, w/10, h/7);
    if(open){
        translate(-w/20, 0);
        scale(0.1, 1);
    }
    fill(120, 98, 0);
    rect(0, 0, w/10, h/7);
    fill(200, 255, 0);
    ellipse(w/40, h/100, w/50, h/50);
    popMatrix();
    fill(105, 86, 0);
    stroke(133, 102, 0);
    strokeWeight(w/100);
    rect(x+w/3, y+h/2.5, w/10, h/10);
    line(x+w/3.5, y+h/2.5, x+w/2.7, y+h/2.5);
    line(x+w/3, y+h/2.8, x+w/3, y+h/2.25);
    rect(x-w/3, y+h/2.5, w/10, h/10);
    line(x-w/3.5, y+h/2.5, x-w/2.65, y+h/2.5);
    line(x-w/3, y+h/2.8, x-w/3, y+h/2.25);
};
var Sword = function(x, y, w, h, type){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = type;
    this.a = 0;
    this.light = 0;
    this.display = function(){
        if(this.type === "sting"){
            Sting(this.x, this.y, this.w, this.h, this.light, this.a);
        }
    };
};
var Line = function(x1, y1, x2, y2, s){
    this.x1 = x1;
    this.x2 = x2;
    this.y1 = y1;
    this.y2 = y2;
    this.s = s;
    this.p1 = new PVector(x1, y1);
    this.p2 = new PVector(x2, y2);
    var dx = x1-x2;
    var dy = y1-y2;
    this.a2 = getCorrectAngle(this.p1, this.p2);//atan2(dy, dx);
    this.a = atan2(dy, dx);
    this.x = x2+dx/2;
    this.y = y2+dy/2;
    this.display = function(){
        stroke(0);
        strokeWeight(this.s*2);
        line(this.x1, this.y1, this.x2, this.y2);
    };
};
var Player = function(x, y, y2, w, h){
    this.x = x;
    this.y = y;
    this.y2 = y2;
    this.w = w;
    this.h = h;
    this.dir = 0;
    this.velx = 0;
    this.vely = 0;
    this.a = 0;
    this.falling = false;
    this.armLa = 0;
    this.armRa = 0;
    this.armLa2 = 0;
    this.armRa2 = 0;
    this.llegA = 0;
    this.rlegA = 0;
    this.lleg2A = 0;
    this.rleg2A = 0;
    this.shadowS = 0;
    this.counter = 0;
    this.rot = 90;
    this.eX = 0;
    this.eY = 0;
    this.swordX = x;
    this.swordY = y;
    this.swordA = 0;
    this.run = false;
    this.sword = new Sword(this.x+this.w/3, this.y, this.w/1.5, this.h/1.5, "sting");
    this.sword.a = this.a+35;
    this.xp = x;
    this.yp = y;
    this.currVelx = 0;
    this.currDir = 0;
    this.hasSword = false;
    this.createDust = true;
    this.lives = 5;
    this.health = 100;
    this.dead = false;
    this.dispup = true;
    this.rb = true;
    this.holdingSword = false;
    this.walking = function(){
        this.counter++;
        this.rlegA=cos(this.counter*this.velx*2)*20;
        this.llegA=-cos(this.counter*this.velx*2)*20;
        this.rleg2A=abs(cos(this.counter*this.velx))*20;
        this.lleg2A=abs(cos(this.counter*this.velx))*20;
        this.armLa=-cos(this.counter*this.velx)*20;
        this.armRa=cos(this.counter*this.velx)*20;
        if(this.counter%10===1&&this.createDust){
            dust.push(new Particle(this.x, this.y+this.h/2.5, abs(this.velx/100)*this.dir, random(-2, 0)));
        }
    };
    this.standing = function(){
        this.a = lerp(this.a, this.rot-90, 0.1);
        this.counter=0;
        this.rlegA=0;
        this.llegA=0;
        this.rleg2A=0;
        this.lleg2A=0;
        this.armLa=0;
        this.armRa=0;
    };
    this.jumping = function(){
        this.a = lerp(this.a, 20*this.dir, 0.1);
        this.armLa = lerp(this.armLa, 0, 0.1);
        this.armRa = lerp(this.armRa, 0, 0.1);
        this.rlegA = lerp(this.rlegA, 30, 0.1);
        this.llegA = lerp(this.llegA, -40, 0.1);
    };
    this.fall = function(){
        this.a = lerp(this.a, -10*this.dir, 0.1);
        this.armLa = lerp(this.armLa, 0, 0.1);
        this.armRa = lerp(this.armRa, 0, 0.1);
        this.rlegA = lerp(this.rlegA, -40, 0.1);
        this.llegA = lerp(this.llegA, -40, 0.1);
    };
    this.running = function(){
        this.a = lerp(this.a, (this.rot-90)+20*this.dir, 0.1);
        this.counter+=3;
        this.rlegA=cos(this.counter*this.velx*2)*40;
        this.llegA=-cos(this.counter*this.velx*2)*40;
        this.rleg2A=abs(cos(this.counter*this.velx))*40;
        this.lleg2A=abs(cos(this.counter*this.velx))*40;
        this.armLa=-cos(this.counter*this.velx)*80;
        this.armRa=cos(this.counter*this.velx)*80;
        if(this.counter%4===1&&this.createDust){
            dust.push(new Particle(this.x, this.y+this.h/3, -this.dir*abs(this.velx/2+random(-2, 2)), random(-2, 0)));
        }
    };
    this.block = function(){
        //this.sword.x = this.x+this.w/2;
    };
    this.display = function(){
        noStroke();
        if(this.dir ===-1&&this.hasSword){
            this.sword.display();
        }
        fill(50, 50, 50, 100);
        ellipse(this.x, this.y2+this.h/2, this.w/1.5+this.shadowS, (this.h+this.shadowS)/4);
        Bilbo(this.x, this.y, this.w, this.h, this.a, this.dir, this.armLa, this.armLa2, this.armRa, this.armRa2, this.llegA, this.lleg2A, this.rlegA, this.rleg2A);
        if(this.dir===1&&this.hasSword){
            this.sword.display();
        }
        if(dist(this.velx, 0, 0, 0)<0.1&&this.hasSword){
            this.sword.display();
        }
    };
    this.update = function(){
        if(this.health<=0){
            this.health = 100;
            this.lives--;
        }
        if(this.lives<=0){
            this.dead = true;
        }
        this.currVelx = this.velx;
        this.currDir = this.dir;
        this.falling = true;
        this.x+=this.velx;
        this.y+=this.vely;
        this.shadowS = abs(this.y2-this.y)/4;
        if(this.run){
            this.velx = constrain(this.velx, -4, 4);
        }else{
            this.velx = constrain(this.velx, -2, 2);
        }
        this.vely+=0.1;
        if(this.y>this.y2){
            this.y = this.y2+0.1;
            this.vely = 0;
            this.falling = false;
        }
        
        if(keys[SHIFT]){
            this.run = true;
        }else{
            this.run = false;
        }
        if(keys[LEFT]){
            this.velx-=0.5;
            this.dir = -1;
            if(!this.falling){
                if(!this.run){
                    this.walking();
                }else{
                    this.running();
                }
            }
        }else if(keys[RIGHT]){
            this.velx+=0.5;
            this.dir = 1;
            if(!this.falling){
                if(!this.run){
                    this.walking();
                }else{
                    this.running();
                }
            }
        }else{
            this.velx*=0.9;
        }
        this.collide();
        if(keys[UP]&&!this.falling){
            this.vely=-constrain(abs(this.velx*1.1), 1, 3);
            this.falling = true;
        }
        if(this.falling){
            this.velx = this.currVelx;
            this.dir = this.currDir;
            if(this.vely<0){
                this.jumping();
            }else{
                this.fall();
            }
        }else{
            this.a = lerp(this.a, this.rot-90, 0.1);
        }
        if(this.rb){
            this.rot = lerp(this.rot, 90, 0.1);
        }
        this.rot = constrain(this.rot, 90-45, 90+45);
        if(!this.holdingSword){
            this.sword.x = this.x+cos(this.a+90)*this.w/4;
            this.sword.y = this.y+sin(this.a+90)*this.h/4;
            this.sword.a = this.a-((90+45)*this.dir);
            this.sword.h = this.h/2;
        }
        if(this.holdingSword){
        this.sword.h = this.h/1.5;
        this.eX = (this.x)+cos(this.armLa+90)*this.w/8;
        this.eY = (this.y-this.h/15)+sin(this.armLa+90)*this.h/8;
        this.sword.x = this.eX+cos(this.armLa2+90+this.armLa)*this.w/10;
        this.sword.y = this.eY+sin(this.armLa2+90+this.armLa)*this.h/10;
        if(this.dir === -1){
            this.sword.a = (this.armLa2+90+this.armLa+180);
        }else{
            this.sword.a = (this.armLa2+90+this.armLa);
        }
        }
        if(this.velx<-0.2){
            this.dir = -1;
        }else if(this.velx>0.2){
            this.dir = 1;
        }else{
            if(dist(this.velx, 0, 0, 0)<0.2&&!this.falling){
                this.dir = 0;
                this.standing();
            }else{
            }
            if(dist(this.velx, 0, 0, 0)<0.2){
                this.sword.x = this.x+this.w/6;
                this.sword.y = this.y+this.h/5;
                this.sword.a = this.a+180;
                this.sword.h = this.h/3;
            }
        }
        if(keys.n&&this.hasSword){
            this.holdingSword = true;
        }
        if(keys.m&&this.hasSword){
            this.holdingSword = false;
        }
    };
    this.collide = function(){
        for(var i = 0; i < lines.length; i++){
            var l = lines[i];
            var d = dist(l.x1, l.y1, l.x2, l.y2);
            var r = rotateCoords(this.x, this.y, l.x, l.y, l.a);
            this.x = r.x;
            this.y = r.y;
            var p = rotateCoords(this.velx, this.vely, 0, 0, l.a);
            this.velx = p.x;
            this.vely = p.y;
            if(this.x>l.x-d/2-this.w/2&&this.x<l.x+d/2+this.w/2&&this.y>l.y-this.h/2-l.s&&this.y<l.y+this.h/2+l.s){
                if(this.y<l.y){
                    this.y=l.y-this.h/2-l.s;
                    this.vely=0;
                    this.falling = false;
                    this.rb = true;
                    this.walking();
                }else if(this.y>l.y){
                    this.y=l.y+this.h/2+l.s;
                    this.vely=0;
                    this.falling = false;
                    this.rb = true;
                    this.walking();
                }else{
                    this.rb = false;
                }
            }
            var r = rotateCoords(this.x, this.y, l.x, l.y, -l.a);
            this.x = r.x;
            this.y = r.y;
            var p = rotateCoords(this.velx, this.vely, 0, 0, -l.a);
            this.velx = p.x;
            this.vely = p.y;
        }
    };
};
var p = new Player(300, 350, 350, 50, 50);
var HobbitonBack = function(x){
    pushMatrix();
    translate(x, 0);
    background(0, 250, 255);
    fill(63, 145, 0);
    rect(0, height/1.3, 10000, height/4);
    for(var i = -20; i < 20; i++){
        Tree1(i*140, height/1.6, 50, 50);
    }
    for(var i = -10; i < 10; i++){
        HobbitHole(i*300, height/1.5, 50, 50);
    }
    for(var i = -20; i < 20; i++){
        Tree1((i*140)-200, height/1.4, 50, 50);
    }
    popMatrix();
};
var scenes = {
    "hobbiton": {
        stats: {
            holeOpen: false,
            doorOpen: false,
            start: true,
            readNote: false,
            gandalfX: 300,
            gandalfDir: 0,
        },
        run: function(){
            p.createDust = true;
            var stats = this.stats;
            HobbitonBack(-camX/2);
            Tree1(-width/6, height/2, 100, 100);
            Tree1(width/1.4, height/2, 100, 100);
            fill(74, 171, 0);
            arc(100, height/1.2, width*2, height/1.6, 180, 360);
            rect(0, height/1.1, 10000, height/4);
            fill(94, 90, 41);
            rect(0, height/1.08, 10000, height/10);
            Tree1(-width/2, height/1.4, 100, 100);
            Tree1(-width, height/1.4, 100, 100);
            HobbitHole(100, height/2, 300, 300, stats.holeOpen);
            Inn(4000, height/4.5, 500, 500, stats.doorOpen);
            if(!stats.readNote){
                p.x = constrain(p.x, -500, 600);
                Sign(600, height/1.25, 50, 50, "<Go into the hole first.<", 20);
            }else{
                p.x = constrain(p.x, -500, 4500);
                Sign(600, height/1.25, 50, 50, ">To Green Dragon Inn.>", 20);
            }
            if(p.x<150&&p.x>50){
                fill(0);
                textSize(20);
                if(!stats.holeOpen){
                    text("Press Q to open", 100, 200);
                }else{
                    text("Press E to enter", 100, 200);
                }
                if(keys.q){
                    stats.holeOpen = true;
                }
            }else{
                stats.holeOpen = false;
            }
            if(p.x<4030&&p.x>3980){
                fill(0);
                textSize(20);
                if(!stats.doorOpen){
                    text("Press Q to open", 4000, 200);
                }else{
                    text("Press E to enter", 4000, 200);
                }
                if(keys.q){
                    stats.doorOpen = true;
                }
            }else{
                stats.doorOpen = false;
            }
            if(stats.holeOpen){
                if(keys.e){
                    nextPlace = "hobbithole";
                    trans = true;
                }
            }
            if(stats.doorOpen){
                if(keys.e){
                    nextPlace = "inn";
                    trans = true;
                }
            }
            if(keys.s&&stats.start){
                stats.start = false;
                p.dispup = true;
            }
            fill(0, 0, 0, 50);
            ellipse(stats.gandalfX, height/1.08, 50, 15);
            if(stats.start){
                Gandalf(stats.gandalfX, height/1.25, 100, 100, 0, abs(cos(frameCount*2)*10), 0, true, -90, 45);
                fill(0);
                textSize(20);
                text("Use the Arrow Keys to move,\nand hold down Shift to run.\nIf you achieve anything,\nit will explain how to use it.\nWhen standing in front of a door,\npress Q to open it and E to enter or exit.\nAll other instructions will be explained later.\nPress S to start\n(I believe I saw a note on your mantlepiece)", 300, 200);
                p.dispup = false;
            }else{
                stats.gandalfDir = 1;
                if(stats.gandalfX<4000){
                    stats.gandalfX++;
                    Gandalf(stats.gandalfX, height/1.25, 100, 100, 0, 0, stats.gandalfDir, true, -90+cos(frameCount*4)*10, cos(frameCount*6)*45);
                }else{
                    stats.gandalfDir = 0;
                    Gandalf(stats.gandalfX, height/1.25, 100, 100, 0, 0, stats.gandalfDir, true, -90, 45);
                }
            }
            if(p.x<4080+50&&p.x>4080-50){
                fill(0);
                textSize(20);
                text("It seems you found the note they left you!\nPlease go in to the Inn\nwhere Thorin is waiting to speak to you.", 4080, height/2);
            }
        },
    },
    "hobbithole": {
        stats: {
            note: "Thorin and Company to Burglar Bilbo greeting! For your hospitality our sincerest thanks, and for your offer of professional assistance our grateful acceptance. Terms: cash on delivery, up to and not exceeding one fourteenth of total profits (if any); all travelling expenses guaranteed in any event; funeral expenses to be defrayed by us or our representatives, if occasion arises and the matter is not otherwise arranged for. Thinking it unnecessary to disturb your esteemed repose, we have proceeded in advance to make requisite preparations, and shall await your respected person at the Green Dragon Inn, Bywater, at 11 a.m. sharp. Trusting that you will be punctual, “ We have the honour to remain Yours deeply\n Thorin & Co.\n(Credit to The Hobbit for that note)",
            readNote: false,
            read: false,
    
        },
        run: function(){
            p.createDust = false;
            var stats = this.stats;
            background(112, 86, 0);
            Bookshelf(300, 300, 100, 100);
            Fireplace(0, 300, 100, 100);
            noFill();
            stroke(130, 124, 0);
            strokeWeight(10);
            arc(100, height, width/4, height/15, 180, 360);
            p.x = constrain(p.x, -width/2, width);
            scenes.hobbiton.stats.gandalfX = 4080;
            if(p.x>-50&&p.x<50&&!stats.readNote){
                fill(0);
                textSize(15);
                text("It seems there is a note on the mantelpiece.\nPress E to read the note", 0, height/2);
                if(keys.e){
                    stats.readNote = true;
                }
            }
            if(p.x<150&&p.x>50){
                fill(0);
                textSize(20);
                text("Press E to exit", 100, 200);
                if(keys.e){
                    nextPlace = "hobbiton";
                    trans = true;
                }
            }
            if(stats.readNote){
                fill(0);
                textSize(15);
                text(stats.note, -camX, 0, width, 500);
                text("Press Q to exit reading", width/2-camX, height/4);
                p.dispup = false;
                if(keys.q){
                    stats.readNote = false;
                    p.dispup = true;
                }
                scenes.hobbiton.stats.readNote = true;
            }
        },
    },
    "inn": {
        stats: {
            speaking: false,
            start: false,
            words: "Do you like my new haircut?\nI just got it the other day\nAnyhow, I am Thorin Oakenshield\nOr however it is spelled.\nAll the gold in the mountain\nwe are trying to save is going to be divided\nevenly among us.\nlets get started right away!\nPress E to stop speaking.\nPress S to start your journey!",
        },
        run: function(){
            p.createDust = false;
            var stats = this.stats;
            pushMatrix();
            background(122, 102, 42);
            translate(4000, 0);
            noFill();
            stroke(130, 124, 0);
            strokeWeight(10);
            arc(0, height, width/4, height/15, 180, 360);
            Chair(200, height/1.2, 50, 50, 1);
            Chair(100, height/1.2, 50, 50, -1);
            Table(150, height/1.22, 50, 60);
            p.x = constrain(p.x, 4000-width, 4000+width);
            if(p.x<4000+20&&p.x>4000-20){
                fill(0);
                textSize(20);
                text("Press E to exit", 0, 200);
                if(keys.e){
                    nextPlace = "hobbiton";
                    trans = true;
                }
            }
            Thorin(300, height/1.3, 100, 100, 0, 0, -45, 45);
            if(p.x>4000+250&&p.x<4000+350){
                if(!stats.speaking){
                    fill(0);
                    textSize(20);
                    text("Press Q to talk", 300, height/2);
                }
                if(keys.q){
                    stats.speaking = true;
                    p.dispup = false;
                }
            }
            if(stats.speaking){
                fill(0);
                textSize(20);
                text(stats.words, 300, height/2);
                if(keys.e){
                    stats.speaking = false;
                    p.dispup = true;
                }
                if(keys.s){
                    nextPlace = "trollforest";
                    trans = true;
                    p.dispup = true;
                }
            }
            if(fade>248&&nextPlace === "trollforest"){
                p.x = 0;
                camX = 0;
            }
            popMatrix();
        },
    },
    "trollforest": {
        stats: {
            dayTime: 0,
            trollsStone: false,
            turnDay: false,
            game: false,
            p: false,
        },
        run: function(){
            p.x = constrain(p.x, -500, 2000);
            
            p.createDust = true;
            var stats = this.stats;
            background(lerpColor(color(0, 40, 115), color(0, 170, 255), stats.dayTime));
            fill(lerpColor(color(0, 100, 0), color(0, 200, 0), stats.dayTime));
            rect(0, height/1.1, 10000, height/4);
            for(var i = -50; i < 50; i++){
                Tree2(i*150, height/1.8, width/2, height/2);
            }
            Troll(300, 270, 200, 200, 0, 1, 0, 0, stats.trollsStone);
            Troll(600, 270, 200, 200, 0, -1, 0, 0, stats.trollsStone);
            Troll(450, 230, 200, 200, 0, 0, 45, -45, stats.trollsStone);
            if(p.x>250&&!stats.trollsStone&&!stats.game){
                fill(255);
                textSize(width/20);
                text("You've been seen!", 300, 100);
                nextPlace = "trollgame";
                stats.game = true;
                p.x = 0;
                trans = true;
            }
            stats.dayTime = scenes.trollgame.stats.dayTime;
            Cave(2000, height/2.5, width, height);
            if(p.x>1850){
                fill(0);
                textSize(width/20);
                if(!stats.p){
                    text("Press E to enter the trolls Cave!", p.x, p.y-100);
                    if(keys.e){
                        trans = true;
                        nextPlace = "trollcave";
                        stats.p = true;
                    }
                }
                if(fade>=249){
                    p.x = 0;
                }
            }
            if(!p.dispup){
                fill(0);
                textSize(width/20);
                text("This is just a demo\nyou can subscribe to me or\nNinja Programming for\nwhen the full version comes out!\n(Links in T&T)", p.x, p.y-100);
            }
        },
    },
    "trollgame": {
        stats: {
            dayTime: 0,
            trollsStone: false,
            turnDay: false,
            a1: 0,
            t1: false,
            r1: false,
            r2: false,
            a2: 0,
            t2: false,
            a3: 0,
        },
        rocks: [],
        rock: function(x, y, w, h, a){
            fill(150);
            noStroke();
            pushMatrix();
            translate(x, y);
            rotate(a);
            rect(0, 0, w, h, w/10);
            popMatrix();
        },
        run: function(){
            p.x = constrain(p.x, -200, 200);
            p.createDust = true;
            var stats = this.stats;
            background(lerpColor(color(0, 40, 115), color(0, 170, 255), stats.dayTime));
            fill(lerpColor(color(0, 100, 0), color(0, 200, 0), stats.dayTime));
            rect(0, height/1.1, 10000, height/4);
            for(var i = -5; i < 5; i++){
                Tree2(i*150, height/1.8, width/2, height/2);
            }
            Troll(-250, height/1.4, 200, 200, 0, 1, stats.a1, stats.a1, stats.trollsStone);
            Troll(250, height/1.4, 200, 200, 0, -1, stats.a2, stats.a2, stats.trollsStone);
            if(!stats.trollsStone){
                fill(lerpColor(150, 0, stats.dayTime));
                textSize(width/20);
                text("Don't get hit by the rocks!\nSurvive until daytime.", 0, 200);
                for(var i = 0; i < this.rocks.length; i++){
                    var r = this.rocks[i];
                    this.rock(r.x, r.y, r.s, r.s, r.a);
                    r.x+=r.velx;
                    r.y+=r.vely;
                    r.vely+=0.2;
                    r.a+=5;
                    if(collide(r.x, r.y, p.x, p.y, r.s, p.w/2+p.h/2)){
                        this.rocks.splice(i, 1);
                        p.lives--;
                    }
                }
                if(random(0, 10)<1&&!stats.t1&&dist(stats.a1, 0, 0, 0)<1){
                    stats.t1 = true;
                    stats.r1 = false;
                }
                if(random(0, 10)<1&&!stats.t2&&dist(stats.a2, 0, 0, 0)<1){
                    stats.t2 = true;
                    stats.r1 = false;
                }
                if(stats.t1){
                    stats.a1 = lerp(stats.a1, 300, 0.1);
                    if(stats.a1>270){
                        stats.t1 = false;
                        this.rocks.push({x: -245, y: 200, s: random(20, 30), a: random(360), velx: dist(-250, 0, p.x, 0)/50, vely: random(-3, 3)});
                    }
                }else{
                    stats.a1 = lerp(stats.a1, 0, 0.1);
                }
                if(stats.t2){
                    stats.a2 = lerp(stats.a2, 300, 0.1);
                    if(stats.a2>270){
                        this.rocks.push({x: 245, y: 200, s: random(20, 30), a: random(360), velx: -dist(250, 0, p.x, 0)/50, vely: random(-3, 3)});
                        stats.t2 = false;
                    }
                }else{
                    stats.a2 = lerp(stats.a2, 0, 0.1);
                }
            }
            if(stats.dayTime<=1){
                stats.dayTime+=0.001;
                if(stats.dayTime>0.5){
                    stats.trollsStone = true;
                    fill(0);
                    text("You held off the trolls until daybreak!", p.x, p.y-100);
                    trans = true;
                    nextPlace = "trollforest";
                    scenes.trollforest.stats.trollsStone = true;
                }
            }
        },
    },
    "trollcave": {
        stats: {
            foundSword: false,
            disp: true,
        },
        run: function(){
            p.x = constrain(p.x, 0, 1000);
            background(100);
            for(var i = -50; i < 50; i++){
                stalmix(i*150+cos(i-10)*10, height/1.3+cos(i*20)*10, width/4, height/4, 1);
                stalmix(i*150+cos(i)*20, height/5+sin(i*50)*20, width/4, height/4, -1);
            }
            if(p.x>950){
                this.stats.foundSword = true;
            }
            if(this.stats.foundSword){
                fill(0);
                textSize(width/20);
                if(this.stats.disp){
                    text("You found a Sword!\nPress W to open items subscreen and equip it!\nPress X to attack with it!\nPress W to open items subscreen and unequip it!", p.x, p.y-100);
                }
                p.hasSword = true;
                if(keys.w||keys.x){
                    this.stats.disp = false;
                }
            }else{
                Sting(950, height/1.3, 50, 50, false, 0);
            }
            if(p.x<50){
                text("Press Q to exit", p.x, p.y-100);
                if(keys.q){
                    nextPlace = "trollforest";
                    trans = true;
                    p.dispup = false;
                }
            }
        },
    },
    "gameover": {
        run: function(){
            background(0);
            fill(255);
            textSize(50);
            text("Game\nOver", p.x, 200);
            textSize(20);
            text("(The real game will have a save file)", p.x, 260);
            p.dispup = false;
        },
    },
};
var displayScene = function(scene){
    scenes[scene].run();
};
draw = function() {
    camX = lerp(camX, width/2-p.x, 0.1);
    fade = constrain(fade, -1, 256);
    if(p.lives<=0&&!pdead){
        nextPlace = "gameover";
        trans = true;
        pdead = true;
    }
    if(trans){
        if(fade<=255){
            fade+=3;
        }else{
            place = nextPlace;
            trans = false;
        }
    }else{
        fade-=3;
    }
    pushMatrix();
    translate(camX, camY);
    displayScene(place);
    if(p.dispup){
        p.display();
        p.update();
    }
    for(var i = 0; i < lines.length; i++){
        lines[i].display();
    }
    for(var i = 0; i < dust.length; i++){
        dust[i].display();
        dust[i].update();
    }
    popMatrix();
    noStroke();
    fill(255, 0, 0);
    rect(width/7, 50, p.health, 10);
    for(var i = 0; i < p.lives; i++){
        if(i === p.lives-1){
            image(heart, width/20+i*30, 20, 30+cos(frameCount)*5, 30+cos(frameCount)*5);
        }else{
            image(heart, width/20+i*30, 20, 30, 30);
        }
    }
    fill(255, 255, 255, fade);
    rect(width/2, height/2, width, height);
};
