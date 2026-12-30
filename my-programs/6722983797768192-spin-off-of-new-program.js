{// The Variables
var bullets = [];
var riseY = 0;
var Bullet = function(x, y, riseY, run, a){
this.x = x;
this.y = y;
this.run = run;
this.riseY = riseY;
this.a = atan2(mouseY-height/2, mouseX-width/2);
};
// The Draw Function
draw = function() {
// The Background
background(86, 191, 186);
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

text(a, 20, 20);
text(mouseX + "," + mouseY, 20, 50);
};
}