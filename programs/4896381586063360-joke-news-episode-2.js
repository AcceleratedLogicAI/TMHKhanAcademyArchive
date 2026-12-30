//credit to Mila Sulthana for helping with ideas for story-line.
//check out episode 1 at:      https://www.khanacademy.org/computer-programming/joke-news-episode-1/4642749624041472 
//I would appreciate ideas for the next one!
var x = -272;
var speed = 1;
var X = 200;
var Particle = function(position) {
  this.acceleration = new PVector(0, 0.05);
  this.velocity = new PVector(random(-1.5, 1.5), random(-1, -1.7));
  this.position = position.get();
  this.timeToLive = 255.0;
};

Particle.prototype.run = function() {
  this.update();
  this.display();
};

Particle.prototype.update = function(){
  this.velocity.add(this.acceleration);
  this.position.add(this.velocity);
  this.timeToLive -= 0.7;
};

Particle.prototype.display = function() {
 noStroke();
 fill(247, 242, 242);
 ellipse(this.position.x, this.position.y, 20, 20);
 fill(5, 252, 17);
 ellipse(this.position.x, this.position.y, 14, 14);
 fill(237, 7, 122);
 ellipse(this.position.x, this.position.y, 10, 10);
 fill(249, 252, 60);
 ellipse(this.position.x, this.position.y, 4, 4);
};

Particle.prototype.isDead = function() {
  if (this.timeToLive < 0) {
      return true;
  } else {
      return false;
  }
};

var particles = [];
var setGradient = function(x, y, w, h, color1, color2) {
    noFill();

    for(var i = y; i <= y + h; i++) {
      var inter = map(i, y, y + h, 0, 1);
      var c = lerpColor(color1, color2, inter);
      stroke(c);
      line(x, i, x + w, i);
    }
};

var color1 = color(191, 195, 242);
var color2 = color(93, 77, 240);
draw = function() {
    setGradient(0, 0, width, 421, color2, color1);

  noStroke();
  fill(115, 57, 7);
    beginShape();
    vertex(0, 400);
    vertex(100, 250);
    vertex(153, 200);
    vertex(180, 168);
    vertex(220, 167);
    vertex(253, 200);
    vertex(400, 400);
    endShape(CLOSE);
   fill(94, 93, 93);
   rect(-1, 360, 450, 47);
   pushMatrix();
  translate(x+=speed, 0);
  if(x>-103){
      speed = 3.5;
  }
  fill(255, 0, 0);
   rect(282, 368, 50, 20);
   quad(283, 368, 292, 358, 312, 358, 332, 371);
   fill(161, 158, 158);
   ellipse(291, 386, 15, 15);
    ellipse(324, 386, 15, 15);
    
    popMatrix();
   if(x>-177){
  particles.push(new Particle(new PVector(200, 163)));

  for (var i = particles.length-1; i >= 1; i--) {
    var p = particles[i];
    p.run();
    if (p.isDead()) {
      particles.splice(i, 1);
    }
  }
   }
  if(x>267){
      noLoop();
      Program.restart();
  }
  fill(255, 0, 0);
  rect(-1, 88, 405, 30);
  textSize(13);
  fill(0);
 text("Santa Fe, New Mexico: Volcano erupts candy over small car!", X-=1, 106); 
 textSize(20);
 text("Clip taken at 7:47 P.M. last night", 45, 51);
 
};