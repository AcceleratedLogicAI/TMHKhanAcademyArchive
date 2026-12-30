// Variables

// The Draw Function
draw = function() {
var bullets = [];
function Bullet (x, y, r, shot){
    this.x = x;
    this.y = y; 
    this.r = r;
    this.shot = shot;
}
Bullet.prototype.collide = function(){};
Bullet.prototype.shoot = function(){
this.y++;
};
Bullet.prototype.display = function(){
fill(255, 0, 0);
ellipse(this.x, this.y, 20, 20);
};
var a = atan2(mouseY-height/2, mouseX-width/2);
// The Background
background(0, 0, 0);
if (mouseIsPressed){
var bullet1 = new Bullet(53, 20, 20, 20);
bullet1.display();
bullet1.shoot();
}
// The Gun
pushMatrix();
translate(width/2, height/2);
translate(0, 0);
rotate(a);
noStroke();
fill(255, 255, 255);
rect(0, 0, 100, 10);
popMatrix();
text(a, 200, 20);


};
