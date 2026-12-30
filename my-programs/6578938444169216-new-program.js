
// Variables


// Functions
var slopeY = function(y1, y2){
    return (y2 - y1);
};

var slopeX = function(x1, x2){
    return (x2 - x1);
};

// Shooting
var x = mouseX;
var y = mouseY;
var bullets = [200, 200];
var Bullet = function(xPlus, yPlus, xTarget, yTarget){
    this.xPlus = xPlus;
    this.yPlus = yPlus;
    
    Bullet.prototype.draw = function() {
        

    ellipse(this.xPlus, this.yPlus, 20, 20);
    
    if (this.xPlus <= xTarget - 0){
        this.xPlus += slopeX(0, xTarget)/50;
    }
    
    if (this.yPlus <= yTarget - 0){
        this.yPlus += slopeY(0, yTarget)/50;
    }
    };
};


// Draw Function
draw = function() {
background(255, 255, 255);
    line(0, 0, mouseX, mouseY);
    
    
    // Adding Bullets

    // A

if (mouseIsPressed) {
    bullets.push(mouseX, mouseY);
}
for (var i = 0; i <= bullets.length; i++){
    var Bullet2 = new Bullet(0, 0, bullets[i], bullets[i + 1]);
    Bullet2.draw();
    
}

fill(255, 0, 0);
text(bullets, 20, 20);
    
    


    
};
