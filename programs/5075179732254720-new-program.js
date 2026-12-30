var bullet = [];

var Bullet = function(x, y, V, direction) {
    this.x = x;
    this.y = y;
    this.V = V;
    this.direction = direction;
    this.draw = function() {
        strokeWeight(3);
        stroke(255,200,0);
        line(this.x+this.V*cos(this.Direction), this.y+this.V*cos(this.direction),this.x-this.V*cos(this.Direction), this.y-this.V*cos(this.direction));
        
    };
};
Bullet.prototype.update = function() {
    this.x+=this.V*cos(this.direction);
    this.y+=this.V*sin(this.direction);
    this.draw();
};

var Cannon = function(x, y) {
    this.x = x;
    this.y = y;
    this.V = 10;
};
Cannon.prototype.CollisionAngle = function(target) {
    /**
    var DeltaX = target.x-this.x;
    var DeltaY = target.x - this.y;
    
    var theta = asin(
        (DeltaX*target.V*sin(target.direction)-DeltaY*target.V*cos(target.direction))/(this.V*sqrt(DeltaX^2+DeltaY^2))
        )+atan2(DeltaY, DeltaX);
    return theta;
    **/
};
Cannon.prototype.draw = function() {
    fill(0,255, 0);
    rect(this.x, this.y, 20, 20);
};
Cannon.prototype.fire = function(target) {
    if(mouseIsPressed) {
        print(true);
        bullet.push(new Bullet(this.x, this.y, this.V, this.CollisionAngle(target)));
        println(this.CollisionAngle(target));
    }
};
Cannon.prototype.update = function(target) {
    this.draw();
    this.fire(target);
};

var Target = function(x, y, V, direction) {
    this.x = x;
    this.y = y;
    this.V = V;
    this.direction = direction;
};
Target.prototype.draw = function() {
    fill(255, 0, 0);
    ellipse(this.x, this.y, 25,25);
};
Target.prototype.update = function() {
    this.x+=this.V*cos(this.direction);
    this.y+=this.V*sin(this.direction);
};
var a = new Target(20,20,3,0);
var c = new Cannon(200, 200);

draw = function() {
    background(0);
    a.draw();
    a.update();
    c.update(a);
    for(var i = 0; i < bullet.length; i++) {
        bullet[i].update();
    }
    
};
