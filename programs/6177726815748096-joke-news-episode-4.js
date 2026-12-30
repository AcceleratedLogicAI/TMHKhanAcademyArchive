var XX = -160;
var xxx= 0;
var rot = 0;
var X = 400;
var timer = 0;
var ss = -17;
var y = 500;
var shake = 0;
var enemy = function(x, y){
this.x = x;
this.y = y;
this.g = 0;
};
enemy.prototype.draw = function() {
    noStroke();
    fill(13, 89, 27);
    ellipse(this.x, this.y, 70, 70);
    ellipse(this.x, this.y-50, 50, 40);
    fill(0);
    ellipse(this.x-10, this.y-54, 10, 10);
    ellipse(this.x+10, this.y-54, 10, 10);
    fill(105, 27, 27);
   arc(this.x, this.y-45, 20, 25, 5, 173);
    stroke(12, 74, 23);
    strokeWeight(18);
    line(this.x, this.y+30, this.x+20, this.y+10);
    line(this.x+20, this.y+10, this.x+25, this.y+35);
    line(this.x, this.y+30, this.x-20, this.y+10);
    line(this.x-20,this.y+10, this.x-25, this.y+35);
    strokeWeight(12);
    line(this.x-10, this.y-10, this.x-26, this.y-39);
    line(this.x+10, this.y-10, this.x+26, this.y-39);
};
enemy.prototype.move = function(){
if(this.y>321&&this.x>0){
    this.g = -5;
    
    shake = 25;
    
}
this.y+=this.g;
this.g+=0.35;
if(this.y>321){
    this.g = 0;
}
if(timer>800){
    this.x-=5;
}
shake = lerp(shake, 0, 0.08);
};
function graphics(){
    pushMatrix();
    translate(random(-shake, shake), random(-shake, shake));
    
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
   popMatrix();
  if(timer<800){
    strokeWeight(3);
    
    stroke(0);
    fill(250, 245, 245);
    line(156, 348, 178, 322);
    text("HEEEELP!!!", 168, 310);
  noFill();
  ellipse(209, 304, 98, 30);
  }
}
var e = new enemy(140, 300);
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
   e.draw();
   e.move();
   xxx-=29;
   rot++;
   noStroke();
   fill(255, 0, 0);
    rect(-1, -1, 43, 15);
    fill(0);
    text("LIVE", 10, 11);
    fill(255, 0, 0);
    ellipse(50, 7, 7, 7);
    if(timer<800){
        fill(255, 0, 0);
    rect(-1, 76, 405, 40);
    fill(0);
    text("Topeka Kansas: Giant toad jumps up and down on top of small car!", X, 100);
    X-=1;
    }
    if(X<-503){
        X = 450;
    }
    timer++;
    if(timer>900){
        ss = 17;
    }
    if(timer>1300){
        background(0);
        fill(255);
        textSize(31);
        text("         Thanks for watching. \n           Hope you enjoyed. ", -25, 50);
        textSize(40);
        text("NOW GO SUB \n\n   OR ELSE\n       (Click)", 76, y);
        y-=10;
        if(y<200){
            y = 200;
        }
    }
};
mouseClicked = function(){
if(timer>1300){
    println("https://www.khanacademy.org/computer-programming/sub-to-sunflash-the-mace/5745065487974400");
}
};