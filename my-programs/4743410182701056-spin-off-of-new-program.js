
// Variables


// Functions

// Shooting
var x = mouseX;
var y = mouseY;

var Bullet = function(xTarget, yTarget, x, y){

    this.xTarget = xTarget;
    this.yTarget = yTarget;
    this.x = x;
    this.y = y;
    
    Bullet.prototype.draw = function() {
        

    ellipse(this.x, this.y, 20, 20);
    
    if (this.x <= this.xTarget - this.x){
        this.x += (this.xTarget - this.x)/50;
    }
    
    if (this.y <= this.yTarget - this.y){
        this.y += (this.yTarget - this.y)/50;
    }
    };
    
    return (x, y);
};
var Bullet2 = new Bullet(0, 0, 0, 0);

var gun = function(x, y, bullets){
    this.bullets = [0, 0];
    this.x = x;
    this.y = y;
    
    gun.prototype.fire = function(){
        this.bullets.push(mouseX, mouseY);
        this.x--;
    };
    
    gun.prototype.draw = function() {
        rect(this.x, this.y, 20, 20);
        for (var i = 0; i >= this.bullets.length; i++){
            rect(this.bullets[0 + i], this.bullets[1 + i], 20, 20); 
        }
    
        };

};

var gun1 = new gun(20, 20, [20, 20, 200, 20]);
// Draw Function
draw = function() {
background(255, 255, 255);
    line(0, 0, mouseX, mouseY);


    
    // Adding Bullets

    // A



   
    Bullet2.draw();
gun1.draw();
    


    
};

mouseClicked = function(){
gun1.fire();
};
