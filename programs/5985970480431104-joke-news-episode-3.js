var timer = 0;
var speed = 0;
var XX = -160;
var enemy = function(x,y){
this.y = y;
this.x = x;
this.g = 0;
};
var xxx = 0;
var X = 400;
enemy.prototype.draw = function() {
    fill(201, 145, 66);
    noStroke();
    arc(this.x+1, this.y, 60, 40, -176, 1);
    ellipse(this.x+10, this.y-22, 6, 24);
    noFill();
    strokeWeight(2);
    stroke(255, 255, 255);
    ellipse(this.x+10, this.y-20, 10, 30);
    fill(0);
    noStroke();
    ellipse(this.x+23, this.y-9, 5, 5);
    fill(252, 249, 249);
    ellipse(this.x-25, this.y-15, 20, 20);
};
enemy.prototype.hop = function(){
if(this.y>380){
    this.g = -3;
}
this.y+=this.g;
this.g+=0.25;
if(this.y>380){
    this.g = 0;
}

};
var x = -300;
var e = new enemy(68, 370);
var e1 = new enemy(43, 374);
var e2 = new enemy(33, 382);
var e3= new enemy(23, 374);
function graphics(){
    
     fill(255, 221, 0);
    ellipse(357, 41, 80, 80);
    strokeWeight(23);
    noFill();
    stroke(255, 89, 0, 100);
    ellipse(357, 41, 83, 83);
    fill(13, 110, 4);
    noStroke();
    rect(-10, 370, 450, 60000000000);
    pushMatrix();
    translate(xxx,0);
    if(xxx<-1127){
        xxx = 614;
    }
   
    arc(300, 376, 60, 70, -177, 3);
    arc(339, 376, 72, 76, -177, 3);
    arc(535, 376, 72, 76, -177, 3);
    
      arc(571, 376, 60, 70, -177, 3);
    arc(639, 376, 72, 76, -177, 3);
    fill(250, 250, 250, 120);
    ellipse(40, 20, 279, 60);
    ellipse(137, 20, 202, 60);
    ellipse(228, 21, 265, 59);
    
    ellipse(400, 20, 279, 60);
    ellipse(537, 20, 202, 60);
    ellipse(628, 21, 265, 59);
    ellipse(500, 20, 279, 60);
    ellipse(637, 20, 202, 60);
    ellipse(728, 21, 265, 59);
    ellipse(-80, 20, 279, 60);
    ellipse(-53, 20, 202, 60);
    ellipse(-38, 21, 265, 59);
    stroke(92, 58, 7);
    strokeWeight(6);
    line(20, 389, 20, 330);
    line(39, 389, 39, 350);
   fill(5, 140, 8);
   noStroke();
   ellipse(20, 333, 38, 38);
   ellipse(40, 347, 32, 32);
   
   popMatrix();
   fill(99, 99, 99);
   rect(-10, 379, 450, 400);
  
    strokeWeight(3);
    
    stroke(0);
    fill(250, 245, 245);
    line(156, 348, 178, 322);
    text("HEEEELP!!!", 153, 310);
  noFill();
  ellipse(190, 304, 98, 30);
}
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
draw  = function() {
     setGradient(0, 0, width, 421, color2, color1);
     graphics();
noStroke();

pushMatrix();
translate(XX, 0);
  fill(255, 0, 0);
   rect(282, 368, 50, 20);
   quad(283, 368, 292, 358, 312, 358, 332, 371);
   fill(161, 158, 158);
   ellipse(291, 386, 15, 15);
    ellipse(324, 386, 15, 15);
    
   popMatrix();
   xxx-=7.0;
    e.draw();
    e.hop();
    e1.draw();
    e1.hop();
    timer++;
    if(timer>200){
        e2.draw();
        e2.hop();
    }
    if(timer>400){
        e3.draw();
        e3.hop();
    }
    fill(255, 0, 0);
    rect(-1, 100, 405, 40);
    rect(-1, -1, 37, 14);
    ellipse(41, 7, 7, 7);
    fill(0);
    textSize(13);
    text("Phoenix, Arizona: Big Bad mean Bunnies chase small car!", X-=2, 123);
    if(X<-344){
        X = 400;
    }
    text("LIVE", 5, 12);
    
};






