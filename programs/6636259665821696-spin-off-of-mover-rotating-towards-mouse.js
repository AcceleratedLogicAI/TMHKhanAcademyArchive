/**
 * TIE Fighter Chase AI with Patrol + Player plane
 */

smooth();
frameRate(60);
textFont(createFont("Trebuchet MS"));

var lastTime = millis();
var deltaTime = 0;

function TIE_Fighter(x,y,s,r,TIEC){
    noStroke();
    rectMode(CORNER);
    
    pushMatrix();
        translate(x,y);
        scale(s);
        rotate(r+90);
        
        translate(0,-31);
    fill(0, 0, 0);
    beginShape();
        vertex(168, -149);
        bezierVertex(168, -149, 163, -149, 158, -149);
        bezierVertex(135, -114, 128, -101, 124, -97);
        bezierVertex(122, -73, 115, -22, 109, 22);
        bezierVertex(112, 48, 123, 132, 125, 147);
        bezierVertex(148, 185, 156, 196, 159, 200);
        bezierVertex(164, 200, 167, 200, 169, 200);
        bezierVertex(178, 151, 187, 98, 200, 22);
        bezierVertex(197, 5, 189, -34, 170, -140);
    endShape(CLOSE);
    
    
     beginShape();
        vertex(-168, -149);
        bezierVertex(-168, -149, -162, -149, -157, -149);
        bezierVertex(-134, -112, -127, -101, -124, -97);
        bezierVertex(-114, -20, -111, 9, -109, 22);
        bezierVertex(-109, 22, -112, 50, -116, 84);
        bezierVertex(-123, 131, -123, 138, -125, 146);
        bezierVertex(-125, 146, -138, 169, -158, 199);
        bezierVertex(-162, 198, -164, 200, -168, 199);
        bezierVertex(-176, 153, -182, 113, -200, 25);
        bezierVertex(-200, 25, -192, -14, -185, -58);
        bezierVertex(-185, -58, -175, -109, -173, -120);
    endShape(CLOSE);   
    
    
    
    
    fill(TIEC);
    beginShape();
        vertex(160, -145);
        bezierVertex(160, -145, 162, -145, 166, -146);
        bezierVertex(185, -40, 193, 4, 196, 22);
        bezierVertex(180, 118, 170, 172, 166, 196);
        bezierVertex(163, 196, 161, 196, 161, 195);
        bezierVertex(164, 182, 167, 162, 171, 137);
        bezierVertex(175, 112, 180, 87, 186, 53);
        bezierVertex(190, 32, 191, 26, 192, 23);
    endShape();
    beginShape();
        vertex(158, -141);
        bezierVertex(158, -141, 181, -20, 189, 20);
        bezierVertex(169, 130, 161, 175, 158, 190);
        bezierVertex(136, 158, 130, 149, 127, 145);
        bezierVertex(122, 101, 117, 57, 114, 37);
        bezierVertex(112, 20, 113, 16, 113, 14);
        bezierVertex(117, -15, 124, -63, 128, -96);
    endShape();    
    
    beginShape();
        vertex(-156, -141);
        bezierVertex(-156, -141, -139, -113, -128, -96);
        bezierVertex(-123, -54, -115, -2, -113, 17);
        bezierVertex(-113, 17, -116, 55, -127, 145);
        bezierVertex(-141, 167, -154, 186, -156, 191);
        bezierVertex(-156, 191, -165, 147, -172, 108);
        bezierVertex(-172, 108, -184, 46, -188, 23);
        bezierVertex(-179, -25, -172, -62, -159, -132);
    endShape(CLOSE);
    beginShape();
        vertex(-165, -145);
        bezierVertex(-165, -145, -185, -34, -196, 23);
        bezierVertex(-196, 23, -182, 99, -165, 195);
        bezierVertex(-163, 194, -163, 195, -160, 194);
        bezierVertex(-165, 169, -175, 113, -191, 22);
        bezierVertex(-191, 23, -184, -21, -160, -145);
    endShape();
    

    
    fill(0, 0, 0);
    beginShape();
        vertex(157, -132);
        bezierVertex(157, -132, 182, 9, 185, 21);
        bezierVertex(168, 110, 161, 149, 154, 181);
        bezierVertex(136, 152, 133, 147, 131, 144);
        bezierVertex(126, 112, 121, 66, 116, 35);
        bezierVertex(113, 22, 114, 19, 115, 15);
        bezierVertex(118, -7, 122, -27, 131, -93);
    endShape();
    beginShape();
        vertex(-155, -132);
        bezierVertex(-155, -132, -139, -106, -130, -93);
        bezierVertex(-130, -93, -121, -30, -115, 20);
        bezierVertex(-117, 46, -125, 99, -131, 143);
        bezierVertex(-138, 155, -146, 169, -154, 180);
        bezierVertex(-154, 180, -166, 113, -184, 22);
    endShape();


    
    fill(TIEC);
    beginShape();
        vertex(134, -100);
        bezierVertex(134, -100, 138, -58, 142, -6);
        bezierVertex(147, -66, 150, -102, 151, -127);
        bezierVertex(151, -127, 153, -131, 154, -133);
        bezierVertex(154, -119, 147, -15, 146, -1);
        bezierVertex(149, 18, 150, 24, 152, 20);
        bezierVertex(169, 16, 176, 16, 185, 14);
        bezierVertex(186, 21, 188, 24, 185, 29);
        bezierVertex(172, 29, 162, 30, 153, 30);
        bezierVertex(147, 52, 147, 57, 149, 61);
        bezierVertex(155, 151, 156, 166, 158, 178);
        bezierVertex(155, 185, 152, 181, 150, 178);
        bezierVertex(144, 75, 144, 69, 143, 62);
        bezierVertex(143, 62, 136, 125, 135, 152);
        bezierVertex(130, 146, 129, 141, 127, 128);
        bezierVertex(129, 117, 132, 90, 136, 42);
        bezierVertex(135, 41, 136, 11, 134, -13);
        bezierVertex(130, -61, 128, -81, 128, -94);
    endShape();

beginShape();
vertex(-150, -128);
bezierVertex(-150, -128, -144, -43, -143, -7);
bezierVertex(-138, -56, -138, -57, -133, -100);
bezierVertex(-129, -95, -128, -89, -127, -84);
bezierVertex(-127, -84, -130, -64, -135, 17);
bezierVertex(-133, -15, -135, 50, -127, 136);
bezierVertex(-132, 85, -128, 140, -127, 131);
bezierVertex(-128, 144, -129, 147, -133, 151);
bezierVertex(-133, 151, -139, 94, -142, 65);
bezierVertex(-143, 80, -146, 126, -149, 175);
bezierVertex(-148, 175, -151, 180, -153, 183);
bezierVertex(-153, 183, -157, 182, -158, 180);
bezierVertex(-156, 156, -153, 117, -148, 59);
bezierVertex(-148, 59, -146, 37, -146, 31);
bezierVertex(-156, 30, -179, 28, -184, 29);
bezierVertex(-185, 28, -186, 22, -186, 13);
bezierVertex(-183, 14, -160, 18, -150, 20);
bezierVertex(-148, 6, -147, 2, -149, -4);
bezierVertex(-149, -4, -151, -27, -153, -61);
bezierVertex(-156, -97, -157, -106, -158, -140);
endShape(CLOSE);


    
    stroke(0,0,0);
    strokeWeight(2);
    fill(TIEC);
    ellipse(145,27,20,60);
    ellipse(141,27,20,60);
    ellipse(-145,27,20,60);
    ellipse(-141,27,20,60);    
    
    strokeWeight(2);
    beginShape();
    vertex(143, 11);
    bezierVertex(143, 11, 115, 16, 101, 15);
    bezierVertex(83, 14, 68, 11, 59, 9);
    bezierVertex(57, 32, 57, 39, 56, 50);
    bezierVertex(76, 43, 91, 41, 106, 39);
    bezierVertex(117, 40, 129, 42, 143, 45);
    endShape(CLOSE);
    
    beginShape();
    vertex(-142, 11);
    bezierVertex(-142, 11, -115, 15, -106, 18);
    bezierVertex(-106, 18, -91, 15, -58, 10);
    bezierVertex(-57, 36, -56, 42, -56, 47);
    bezierVertex(-67, 45, -85, 42, -105, 38);
    bezierVertex(-105, 38, -122, 42, -142, 45);
    endShape(CLOSE);
    
    
    strokeWeight(2);
    rect(54,19,88,5);
    rect(54,29,88,5);
    rect(54,24,88,5);
    rect(102,19,6,15);
    rect(52,12,17,7);
    rect(53,34,17,7);


    rect(-142,19,88,5);
    rect(-142,29,88,5);
    rect(-142,24,88,5);
    rect(-109,19,6,15);
    rect(-69,12,17,7);
    rect(-69,34,17,7);


    //Center stuff
    rect(-50,-40,11,35,20);
    rect(38,-41,11,35,20);

    rect(-50,-29,11,35);
    rect(38,-29,11,35);
    
    strokeWeight(3);
    beginShape();
        vertex(-32, -27);
        bezierVertex(-32, -27, 0, -27, 31, -27);
        bezierVertex(31, -27, 55, -16, 63, 16);
        bezierVertex(63, 16, 68, 49, 50, 68);
        bezierVertex(38, 82, 24, 92, 3, 92);
        bezierVertex(-16, 92, -28, 88, -44, 73);
        bezierVertex(-53, 65, -65, 49, -63, 25);
        bezierVertex(-61, 0, -51, -12, -39, -23);
    endShape(CLOSE);

    beginShape();
    vertex(-30, -30);
    bezierVertex(-30, -30, -30, -31, -30, -32);
    bezierVertex(-25, -34, -14, -38, 3, -37);
    bezierVertex(3, -37, 16, -38, 31, -33);
    bezierVertex(31, -32, 32, -32, 31, -30);
    bezierVertex(31, -30, 10, -30, -23, -30);
    endShape(CLOSE);
    


    rect(-0.5,-28,0,76);
    rect(-0.5,79,0,12);
    rect(-37,79,74,0);
    
    
    strokeWeight(1);
    
    noFill();
    beginShape();
    vertex(-45, -18);
    bezierVertex(-45, -19, -64, 21, -47, 72);
    endShape();
    
    beginShape();
    vertex(45, -16);
    bezierVertex(45, -20, 65, 16, 47, 71);
    endShape();

    rect(-26,52,49,1);
    rect(-26,52,1,9);
    rect(23,52,1,9);
    
    strokeWeight(6);
    point(32,56);
    point(-33,56);
    
    
    noStroke();
    fill(0,0,0);

    beginShape();
    vertex(-24, -11);
    bezierVertex(-24, -11, -36, -4, -37, 3);
    bezierVertex(-37, 6, -37, 17, -37, 30);
    bezierVertex(-37, 30, -31, 30, -24, 30);
    endShape();
    
    beginShape();
    vertex(-7, -23);
    bezierVertex(-7, -23, -19, -18, -20, -11);
    bezierVertex(-20, 14, -20, 27, -20, 35);
    bezierVertex(-20, 35, -17, 35, -7, 35);
    endShape();

    beginShape();
    vertex(24, 29);
    bezierVertex(24, 29, 30, 29, 38, 29);
    bezierVertex(38, 29, 38, 16, 38, 5);
    bezierVertex(37, -1, 30, -8, 24, -11);
    endShape();

    beginShape();
        vertex(7, -23);
        bezierVertex(7, -23, 20, -19, 21, -11);
        bezierVertex(21, -9, 21, 2, 21, 35);
        bezierVertex(14, 35, 9, 35, 7, 35);
    endShape();
    
    popMatrix();

}


var keys = [];
keyPressed = function () { keys[keyCode] = true; };
keyReleased = function () { keys[keyCode] = false; };

var Vec = function(x, y) { this.x = x; this.y = y; };
Vec.prototype = {
    add: function(v) { this.x += v.x; this.y += v.y; },
    sub: function(v) { return new Vec(this.x - v.x, this.y - v.y); },
    mult: function(n) { this.x *= n; this.y *= n; },
    mag: function() { return sqrt(this.x * this.x + this.y * this.y); },
    normalize: function() { var m = this.mag(); if (m > 0) { this.x /= m; this.y /= m; } },
    heading: function() { return atan2(this.y, this.x); },
    copy: function() { return new Vec(this.x, this.y); }
};

// Particle system
var Particle = function(x, y, vx, vy, life, size, col) {
    this.pos = new Vec(x, y);
    this.vel = new Vec(vx, vy);
    this.life = life;
    this.size = size;
    this.col = col;
};
Particle.prototype.update = function(dt) {
    this.pos.add(new Vec(this.vel.x * dt, this.vel.y * dt));
    this.life -= dt;
};
Particle.prototype.draw = function() {
    noStroke();
    fill(this.col);
    ellipse(this.pos.x, this.pos.y, this.size, this.size);
};

var ParticleSystem = function() {
    this.particles = [];
};
ParticleSystem.prototype.emit = function(x, y, angle, spread, speed, size, col) {
    var a = angle + random(-spread, spread);
    var s = speed * random(0.7, 1.3);
    var vx = cos(a) * s;
    var vy = sin(a) * s;
    this.particles.push(new Particle(x, y, vx, vy, 0.4, size, col));
};
ParticleSystem.prototype.update = function(dt) {
    for (var i = this.particles.length - 1; i >= 0; i--) {
        var p = this.particles[i];
        p.update(dt);
        if (p.life <= 0) {
            this.particles.splice(i, 1);
        }
    }
};
ParticleSystem.prototype.draw = function() {
    for (var i = 0; i < this.particles.length; i++) {
        this.particles[i].draw();
    }
};


var Player = function(x, y) {
    this.pos = new Vec(x, y);
    this.angle = -HALF_PI;
    this.speed = 250;
    this.minSpeed = 150;
    this.maxSpeed = 650;
    this.accel = 800;
    this.decel = 700;
    this.turnRateDeg = 5180;
};
Player.prototype.forward = function(){ return new Vec(cos(this.angle), sin(this.angle)); };
Player.prototype.update = function(dt){
    var left = keys[65] || keys[37];
    var right = keys[68] || keys[39];
    var up = keys[87] || keys[38];
    var down = keys[83] || keys[40];
    var turn = (left? -1:0) + (right? 1:0);
    this.angle += (this.turnRateDeg * PI/180) * turn * dt;
    if (up) { this.speed += this.accel * dt; }
    if (down) { this.speed -= this.decel * dt; }
    this.speed = constrain(this.speed, this.minSpeed, this.maxSpeed);
    var f = this.forward();
    f.mult(this.speed * dt);
    this.pos.add(f);
    if (this.pos.x < -50) { this.pos.x = width + 50; } else if (this.pos.x > width + 50) { this.pos.x = -50; }
    if (this.pos.y < -50) { this.pos.y = height + 50; } else if (this.pos.y > height + 50) { this.pos.y = -50; }
};
Player.prototype.draw = function(){
    pushMatrix();
    translate(this.pos.x, this.pos.y);
    rotate(this.angle);
    scale(0.2);
    TIE_Fighter(0, 0, 1, 0, color(255));
    popMatrix();
};

var TieAI = function(x, y) {
    this.pos = new Vec(x, y);
    this.vel = new Vec(0, 0);
    this.angle = 0;
    this.displayAngle = 0;
    this.displayTurnSpeed = 6;
    this.visualAngle = 0;
    this.maxSpeed = 500;
    this.turnRateDeg = 6240;
    this.mode = "patrol";
    this.seekPoint = null;
    this.timer = 0;
    this.detectRadius = 300;
    this.patrolType = 1;
    this.patrolTime = 0;
    this.patrolCenter = new Vec(width*0.35, height*0.35);
    this.patrolRadius = 90;
    this.patrolA = new Vec(80,80);
    this.patrolB = new Vec(width-80, height-80);
    this.patrolBox = {x:120, y:120, w:160, h:120};
    this.targetWaypoint = 0;
    this.waypoints = [new Vec(80,80), new Vec(320,80), new Vec(320,320), new Vec(80,320)];
    this.springK = 7;     // stiffness
    this.springD = 0.3;    // damping
    this.leanFactor = 20; // how far it leans into turn
    
   this.particles = new ParticleSystem();
   this.initThrusters(); // <-- Add this line so thrusters & particles exist
    
};
// Thruster integration in TieAI
TieAI.prototype.initThrusters = function() {
    this.thrusters = [
        new Vec(-20, 15),  // back-left
        new Vec(-20, -15), // back-right
        new Vec(20, 15),   // front-left
        new Vec(20, -15)   // front-right
    ];
    this.particles = new ParticleSystem();
};
TieAI.prototype.emitThruster = function(index, power, baseSize, col) {
    var localPos = this.thrusters[index];
    var worldX = this.pos.x + cos(this.angle) * localPos.x - sin(this.angle) * localPos.y;
    var worldY = this.pos.y + sin(this.angle) * localPos.x + cos(this.angle) * localPos.y;
    var exhaustAngle = this.angle + PI; // opposite of facing
    this.particles.emit(worldX, worldY, exhaustAngle, 0.2, 50 * power, baseSize * power, col);
};
TieAI.prototype.turnRate = function(){ return this.turnRateDeg * PI/180; };
TieAI.prototype.turnRadius = function() { return this.maxSpeed / this.turnRate(); };
TieAI.prototype.forward = function() { return new Vec(cos(this.angle), sin(this.angle)); };
TieAI.prototype.seek = function(point, dt) {
    var to = new Vec(point.x - this.pos.x, point.y - this.pos.y);
    to.normalize();
    var desiredAngle = atan2(to.y, to.x);
    var angleDiff = atan2(sin(desiredAngle - this.angle), cos(desiredAngle - this.angle));
    var maxTurn = this.turnRate() * dt;
    this.angle += constrain(angleDiff, -maxTurn, maxTurn);
};
TieAI.prototype.updatePatrol = function(dt){
    this.patrolTime += dt;
    if (this.patrolType === 1) {
        var t = this.patrolTime;
        var p = new Vec(this.patrolCenter.x + cos(t)*this.patrolRadius,
                        this.patrolCenter.y + sin(t)*this.patrolRadius);
        this.seekPoint = p;
    } else if (this.patrolType === 2) {
        var dir = ((floor(this.patrolTime) % 2)===0) ? this.patrolB : this.patrolA;
        this.seekPoint = dir;
    } else if (this.patrolType === 3) {
        var wp = this.waypoints[this.targetWaypoint];
        this.seekPoint = wp;
        if (dist(this.pos.x,this.pos.y,wp.x,wp.y) < 20) { this.targetWaypoint = (this.targetWaypoint+1)%this.waypoints.length; }
    } else if (this.patrolType === 4) {
        var t2 = this.patrolTime*0.9;
        var p2 = new Vec(this.patrolCenter.x + this.patrolRadius*cos(t2),
                         this.patrolCenter.y + this.patrolRadius*sin(2*t2)/2);
        this.seekPoint = p2;
    } else if (this.patrolType === 5) {
        if (!this.seekPoint || dist(this.pos.x,this.pos.y,this.seekPoint.x,this.seekPoint.y)<25) {
            this.seekPoint = new Vec(random(this.patrolBox.x,this.patrolBox.x+this.patrolBox.w),
                                     random(this.patrolBox.y,this.patrolBox.y+this.patrolBox.h));
        }
    }
    this.seek(this.seekPoint, dt);
};
TieAI.prototype.update = function(target, dt) {
    var rel = target.pos.sub(this.pos);
    var d = rel.mag();
    if (this.mode !== "pursue" && d <= this.detectRadius) { this.mode = "pursue"; }
    if (this.mode === "pursue" && d > this.detectRadius*1.6) { this.mode = "patrol"; this.seekPoint = null; this.timer = 0; }
    if (this.mode === "patrol") {
        this.updatePatrol(dt);
    } else {
        var relN = rel.copy(); relN.normalize();
        var fwd = this.forward();
        var bearing = atan2(fwd.x * relN.y - fwd.y * relN.x, fwd.x * relN.x + fwd.y * relN.y);
        var orbit = (abs(bearing) > radians(50) && abs(bearing) < radians(130) && d < this.turnRadius() * 1.1);
        if (orbit) {
            var side = bearing > 0 ? 1 : -1;
            var perp = new Vec(-fwd.y * side, fwd.x * side);
            var back = new Vec(-relN.x, -relN.y);
            var sideOffset = this.turnRadius() * 0.9;
            var backOffset = this.turnRadius() * 0.8;
            this.seekPoint = new Vec(target.pos.x + perp.x * sideOffset + back.x * backOffset, target.pos.y + perp.y * sideOffset + back.y * backOffset);
            this.timer = 0;
            this.mode = "veer";
        }
        if (this.mode === "veer") {
            this.seek(this.seekPoint, dt);
            if (dist(this.pos.x, this.pos.y, this.seekPoint.x, this.seekPoint.y) < this.turnRadius() * 0.4 || this.timer > 1.5) {
                this.mode = "pursue";
            }
            this.timer += dt;
        } else if (this.mode === "pursue") {
            this.seek(target.pos, dt);
        }
    }
    var f = this.forward();
    f.mult(this.maxSpeed * dt);
    this.vel = f;
    this.pos.add(this.vel);
    // Determine bias based on turn rate
    var turnBias = this.leanFactor * (atan2(sin(this.angle - this.displayAngle), cos(this.angle - this.displayAngle)));
    var targetVisualAngle = this.angle + turnBias;
// Calculate how far the visual nose should lean inside the turn
var angleError = atan2(sin(this.angle - this.displayAngle), 
                       cos(this.angle - this.displayAngle));

// Lean target is ahead of actual angle in direction of turn
var leanTarget = this.angle + (angleError > 0 ? 0.25 : -0.25); // 0.25 rad ~ 14 degrees

// Move displayAngle toward leanTarget with overshoot spring
if (this.displayVel === undefined) {this.displayVel = 0;}
var stiffness = 7;   // pull toward target
var damping   = 0.7;  // reduce oscillation
var diff = atan2(sin(leanTarget - this.displayAngle), 
                 cos(leanTarget - this.displayAngle));

this.displayVel += diff * stiffness * dt;
this.displayVel *= damping;
this.displayAngle += this.displayVel;
    
    if (this.pos.x < -50) { this.pos.x = width + 50; } else if (this.pos.x > width + 50) { this.pos.x = -50; }
    if (this.pos.y < -50) { this.pos.y = height + 50; } else if (this.pos.y > height + 50) { this.pos.y = -50; }
    
    // Calculate thrust power (straight thrust + turn-based)
    var thrustPower = 1.0;
    var turnInfluence = atan2(sin(this.angle - this.displayAngle), cos(this.angle - this.displayAngle));

    // Emit particles from back thrusters more when accelerating forward
    var baseSize = 3 + thrustPower * 2;
    var col = color(255, 150, 50); // orange-ish exhaust

    // back-left
    var backLeftPower = thrustPower + (turnInfluence > 0 ? 0.5 : -0.3);
    if (backLeftPower > 0) {this.emitThruster(0, backLeftPower, baseSize, col);}

    // back-right
    var backRightPower = thrustPower + (turnInfluence < 0 ? 0.5 : -0.3);
    if (backRightPower > 0) {this.emitThruster(1, backRightPower, baseSize, col);}
    this.particles.update(dt);    
};


TieAI.prototype.draw = function() {

    this.particles.draw();
    pushMatrix();
    translate(this.pos.x, this.pos.y);
    rotate(this.displayAngle);
    scale(0.2);
    TIE_Fighter(0, 0, 1, 0, color(196, 0, 0));
    popMatrix();
    
};
TieAI.prototype.setPatrol = function(type){ this.patrolType = constrain(floor(type),1,5); };


var player = new Player(width*0.6, height*0.6);
var ai = new TieAI(width*0.25, height*0.25);
ai.setPatrol(1);

mouseClicked = function(){ ai.setPatrol(ai.patrolType % 5 + 1); };

draw = function() {
    var now = millis();
    deltaTime = (now - lastTime) / 1000;
    lastTime = now;
    player.update(deltaTime);
    ai.update(player, deltaTime);
    background(0);
    player.draw();
    ai.draw();
};
