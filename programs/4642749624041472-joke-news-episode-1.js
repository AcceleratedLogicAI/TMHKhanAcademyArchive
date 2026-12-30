//check out episode 2 at:     https://www.khanacademy.org/computer-programming/joke-news-episode-2/4896381586063360
var x = 200;
var y = -88;
var speed = 0.2;
var xxx = 0;
var xSpeed = 0.2;
var X = 400;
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
   fill(255, 0, 0);
   rect(282, 368, 50, 20);
   quad(283, 368, 292, 358, 312, 358, 332, 371);
   fill(161, 158, 158);
   ellipse(291, 386, 15, 15);
    ellipse(324, 386, 15, 15);
    strokeWeight(3);
    
    stroke(0);
    fill(250, 245, 245);
    line(300, 348, 315, 322);
    text("HEEEELP!!!", 303, 310);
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
draw = function() {
    

setGradient(0, 0, width, 421, color2, color1);
graphics();
for(var i = 176; i > 0; i -=7){
        noStroke();
        fill(145, 142, 145, 10);
        ellipse(x, y, 175, 175);
        fill(255, 255, 255, 70);
        ellipse(x, y, i , i);
    y+=speed;
    speed-=0.00005;
     if(speed<0){
        speed = 0;
         xxx-=0.4;
    }}
    x+=xSpeed;
    if(x>209){
        xSpeed -=0.01;
    }
    if(x<197){
        xSpeed = 0.2;
    }
    fill(255, 0, 0);
    rect(-1, -1, 43, 15);
    rect(-1, 76, 405, 40);
    ellipse(50, 7, 7, 7);
    fill(0);
    text("LIVE", 10, 11);
    text("San Diego California: Terrifying giant ball falls from sky and is now chasing small car!", X, 100);
    X-=1;
    if(X<-503){
        X = 450;
    }
};
