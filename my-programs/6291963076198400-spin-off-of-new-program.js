{// The Variables
var bullets = [];
var riseY = 0;
var Bullet = function(x, y, riseY, run){
this.x = x;
this.y = y;
this.run = run;
this.riseY = riseY;
};
// The Draw Function
draw = function() {
// The Background
background(86, 191, 186);
// Loop-de-loop

// The Gun
pushMatrix();
translate(width/2, height/2);
var a = atan2(mouseY-height/2, mouseX-width/2);
fill(0, 44, 64);
translate(0, 0);
rotate(a);
fill(145, 5, 5);
rect(0, 0, 4000, 1);
popMatrix();
ellipse(Bullet.x, Bullet.y, 10, 10);
if (a >= -90 && a <= -87.1875 && mouseIsPressed){
   
    Bullet.x = 310;
    Bullet.y = 200;
    Bullet.riseY = -4;
    Bullet.run = 0;
}
for (var i = 0; i < bullets.length; i++){}
if (a >= -87.1875 && a <= -84.375 && mouseIsPressed){
      Bullet.x = 315;
    Bullet.y = 205;
    Bullet.riseY = -4;
    Bullet.run = 0.25;
}
if (a >= -84.375 && a <= -81.5625 && mouseIsPressed){
      Bullet.x = 320;
    Bullet.y = 210;
    Bullet.riseY = -4;
    Bullet.run = 0.5;
  
} 
if (a >= -81.5625 && a <= -78.75 && mouseIsPressed){
      Bullet.x = 325;
    Bullet.y = 215;
    Bullet.riseY = -4;
    Bullet.run = 0.75;
  
} 
if (a >= -78.75 && a <= -75.9375 && mouseIsPressed){
      Bullet.x = 330;
    Bullet.y = 220;
    Bullet.riseY = -4;
    Bullet.run = 1;
}
if (a >= -75.9375 && a <= -73.125 && mouseIsPressed){
      Bullet.x = 335;
    Bullet.y = 225;
    Bullet.riseY = -4;
    Bullet.run = 1.25;
}
if (a >= -73.125 && a <= -70.3125 && mouseIsPressed){
      Bullet.x = 340;
    Bullet.y = 230;
    Bullet.riseY = -4;
    Bullet.run = 1.5;
}
if (a >= -70.3125 && a <= -67.5 && mouseIsPressed){
      Bullet.x = 345;
    Bullet.y = 235;
    Bullet.riseY = -4;
    Bullet.run = 1.75;
}
Bullet.x = Bullet.x + Bullet.run;
Bullet.y = Bullet.y + Bullet.riseY;
text(a, 20, 20);
text(mouseX + "," + mouseY, 20, 50);
};
}