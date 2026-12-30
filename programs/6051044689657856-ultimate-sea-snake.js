// Creature Constructor
var Creature = function() {
    this.position = new PVector(random(400, 410), random(300, height));
    this.velocity = new PVector(0, 0);
    this.acceleration = new PVector(0, 0);
    this.lifetime = 100;
};

// Creature Updater
Creature.prototype.update = function() {
//Chase    
    var mouse = new PVector(mouseX, mouseY);
    var dir = PVector.sub(mouse, this.position);
    var maxDir = new PVector(width, height);
    var maxMag = maxDir.mag();
    var closeness = (maxMag - dir.mag())/maxMag;
    dir.normalize();
    dir.mult(closeness);
    
    this.acceleration = dir;
    this.velocity.add(this.acceleration);
    this.velocity.limit(6);
    this.position.add(this.velocity);
    this.lifetime -= 2;
};

// Creature Displayer 
Creature.prototype.display = function() {
  noStroke();
  strokeWeight(2);
  fill(151 - this.lifetime*2, -114 + this.lifetime*2, -96 + this.lifetime*2);
  ellipse(this.position.x, this.position.y, 72, 48);
  triangle(this.position.x + 68, this.position.y - 20, this.position.x    + 68, this.position.y + 20, this.position.x + 23, this.position.y);
  fill(255, 0, 0);
  ellipse(this.position.x - 22, this.position.y, 7, 4);
  fill(0, 0, 0);
  triangle(this.position.x - 20, this.position.y + 10, this.position.x - 37, this.position.y + -2,this.position.x - 32, this.position.y + 12);
};

// Age Checker
Creature.prototype.isHead = function() {
    if (this.lifetime >= 0 && this.lifetime < 3) {
        return true;
    } else {
        return false;
    }
};

// Head Constructor
var Head = function(position) {
    Creature.call(this);
    this.lifetime = 20;
    this.position = position;
};

// Head Inheritor 
Head.prototype = Object.create(Creature.prototype);

// Spine Method
Head.prototype.spine = function(p) {
        stroke(151 - this.lifetime*2, -114 + this.lifetime*2, -96 + this.lifetime*2);
        beginShape();
        curveVertex(this.position.x + 47, this.position.y + 81 + p);
        curveVertex(this.position.x - 72, this.position.y - 19 + p);
        curveVertex(this.position.x + 50, this.position.y - 91 + p);
        curveVertex(this.position.x + 58, this.position.y - 93 + p);
        endShape();

        beginShape();
        curveVertex(this.position.x + 23, this.position.y - 184 - p);
        curveVertex(this.position.x + 104, this.position.y - 28 - p);
        curveVertex(this.position.x - 6, this.position.y + 21 - p);
        curveVertex(this.position.x - 104, this.position.y + 57 - p);
        endShape();
};

// Head Displayer
Head.prototype.display = function() {
    fill(151 - this.lifetime*3, -114 + this.lifetime*2, -96 + this.lifetime*2);
    noStroke();
    ellipse(this.position.x, this.position.y, 144, 96);
    fill(255, 0, 0);
    ellipse(this.position.x - 22, this.position.y, 14, 8);
  
    noFill();
    for (var p = 0; p < 12; p++) {
        this.spine(p);
    }
};

// Creature System Constructor
var CreatureSystem = function(position) {
    this.creatures = [];
};

// Creature Adder
CreatureSystem.prototype.addParticle = function() {
    this.creatures.push(new Creature());
};

// Creature System Runner
CreatureSystem.prototype.run = function() {
    for (var i = this.creatures.length - 1; i >= 0; i--) {
        var c = this.creatures[i];
        c.display();
        c.update();
        if (c.isHead()) {
            this.creatures.splice(i, 1);
            var head = new Head(new PVector(c.position.x, c.position.y));
            for (var m = 0; m < 100; m++) {    
                head.display();
            }    
            head.update();
        }
    }
}; 

// Makes System
var creaturesystem = new CreatureSystem(new PVector(width/2, height/2));

angleMode = "radians";

var angle = 0;//          \___tail wag variables
var aVelocity = 0.3;//    /

draw = function() {
// Draws    
    background(36, 99, 224);
    creaturesystem.addParticle();
    creaturesystem.run();

// Running Away
    noStroke();
    var amplitude = 5;                  //T
    var x = amplitude * sin(angle);     // -        Tail Wagging 
    angle += aVelocity;                 //J
    strokeWeight(2);
    fill(122, 230, 151);
    ellipse(mouseX, mouseY, 72/2, 48/2);
    triangle(mouseX + 46 + x, mouseY - 9, mouseX + 46 + x, mouseY + 9, mouseX + 7, mouseY);
    fill(0, 0, 0);
    ellipse(mouseX - 11, mouseY - 3, 13/2, 1);
    ellipse(mouseX - 14, mouseY + 3, 8/2, 1/2);
};
