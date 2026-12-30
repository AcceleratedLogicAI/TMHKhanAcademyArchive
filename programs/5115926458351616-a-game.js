
var ClickToBegin;

frameRate(30);
noStroke();

var player = function() {
    this.x = 200;
    this.y = 200;
    this.r = 15;
    this.speed = 15;
    this.shield = [0]*360;
};
player.prototype.draw = function() {
    fill(255, 0, 0);
    ellipse(this.x, 400-this.y, this.r*2, this.r*2);
};
player.prototype.move = function(mX, mY) {
    var a = atan2(mY-this.y, mX-this.x);
    var move = min(this.speed, 0.2*sqrt(pow(mY-this.y,2)+pow(mX-this.x,2)));
    this.x += move * cos(a);
    this.y += move * sin(a);
};
player.prototype.check = function(part) {
    return sqrt(pow(part.x-this.x,2)+pow(part.y-this.y,2)) <= this.r + part.r;
};
var p = new player();

var particle = function(x, y, a) {
    this.x = x;
    this.y = y;
    this.r = 2;
    this.angle = a;
    this.speed = 8;
};
var particles = [];
particle.prototype.draw = function() {
    fill(0);
    ellipse(this.x, 400-this.y, this.r*2, this.r*2);
};
particle.prototype.move = function() {
    var move_again = false;
    if (this.x < this.r || this.y < this.r || this.x > 400-this.r || this.y > 400-this.r) {
        move_again = true;
    }
    this.x += this.speed * cos(this.angle);
    this.y += this.speed * sin(this.angle);
    if (move_again) {
        //this.move();
    }
};
var bounces = 0;
particle.prototype.collision = function() {
    var split = bounces % 8 === 0;
    if (this.x < this.r) {
        if (split) {particles.push(new particle(this.x, this.y, random(0,45)));}
        this.angle = random(-45,0);
    } else if (this.x > 400-this.r) {
        if (split) {particles.push(new particle(this.x, this.y, random(135,180)));}
        this.angle = random(180,225);
    } else if (this.y < this.r) {
        if (split) {particles.push(new particle(this.x, this.y, random(45,90)));}
        this.angle = random(90,135);
    } else if (this.y > 400-this.r) {
        if (split) {particles.push(new particle(this.x, this.y, random(225,270)));}
        this.angle = random(270,315);
    } else {
        return;
    }
    bounces++;
};
particles.push(new particle(300,200,0));
particles.push(new particle(200,300,90));
particles.push(new particle(100,200,180));
particles.push(new particle(200,100,270));

textAlign(CENTER, CENTER);
textFont(createFont("Trebuchet MS"));
textSize(30);

var draw = function() {
    background(255);
    
    if (frameCount > 90) {
        p.move(mouseX, 400-mouseY);
        p.draw();
        
        var l = particles.length;
        for (var i = l-1; i >= 0; i--) {
            if (p.check(particles[i])) {
                particles.splice(i,1);
                p.r = 0;
                continue;
            }
            
            particles[i].draw();
            particles[i].move();
            if (p.r > 0) {particles[i].collision();}
        }
    } else {
        p.draw();
        for (var i = 0; i < particles.leng; i--) {
            particles[i].draw();
        }
        text(floor(frameCount/30)+1, 200, 200);
    }
    
    if (p.r <= 0) {
        text("G A M E   O V E R", 200, 200);
    }
};
