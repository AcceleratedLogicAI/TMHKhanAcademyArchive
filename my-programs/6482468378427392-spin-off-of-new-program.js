
// Variables


// Functions
var slopeY = function(y1, y2){
    return (y2 - y1);
};

var slopeX = function(x1, x2){
    return (x2 - x1);
};

// Shooting
var bullets = [];
var Bullet0 = function(x, y, xVel, yVel){
    this.x = x;
    this.y = y;
    this.xVel = xVel || 0;
    this.yVel = yVel || -1;
    
    this.draw = function() {
        ellipse(this.x, this.y, 20, 20);
    };
    this.update = function() {
        this.x += this.xVel;
        this.y += this.yVel;
    };
    this.run = function() {
        this.draw();
    };
};
// option 0 simply put the bullets into the array with a given velocity





var Bullet1 = function(p, a) {
    // p is a PVector that marks the position of the bullet
    // a is the PVector that causes the acceleration of the bullet
    this.position = p;
    this.acceleration = a;
    
    this.velocity = new PVector(0, 0); // velocity is null
    this.velocity.add(this.acceleration); // then we add our initial acceleration
    
    this.lifeTime = 80; // how long the bullet will live
    
    this.dead = [false, this.lifeTime]; // dead array [1] counts down to 0 than 0 is true
    
    
    
    this.draw = function() { // Bullet.protocal.draw works fine, and it works exceptionally well when you want to declare the draw function later because of other things, but for simple we can this. the draw function like it was any other variable
        pushMatrix();
        translate(this.position.x, this.position.y); // translate to position
        rotate(this.velocity.heading()); // we can rotate based on the velocities heading
        fill(255, 0, 0);
        ellipse(0, 0, 10, 3); // just a simple bullet
        popMatrix();
    };
    
    this.update = function() {
        this.position.add(this.velocity); // looks fancy but it does just as it says
        
        this.dead[1]--; // our countdown to removal
        if (this.dead[1] <= 0) {this.dead[0] = true;}
        
    };
    
    this.run = function() {
        this.draw();
        this.update();
    };
};
var guntype0 = function(x, y) {
    this.x = x;
    this.y = y;
     
    this.bullets = [];
    this.triFire = true;
    
    this.fire = function() {
        var bulletSpeed = 3;
        if (mouseX < this.x) {
            bulletSpeed *= -1;
        }
        var spread = 0.33;
        if (this.triFire) {
            for (var i = 0; i < 3; i++) {
                this.bullets.push(new Bullet1(new PVector(this.x + 10, this.y + 10), 
        new PVector(bulletSpeed, -spread + i * spread)));
        
            }
        } else {
            this.bullets.push(new Bullet1(new PVector(this.x + 10, this.y + 10), 
        new PVector(bulletSpeed, 0)));
        }
    };
    
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(255, 255, 255);
        rect(0, 0, 20, 20);
        fill(255, 0, 0);
        if (mouseX < this.x) {
            
            text("◄", 5, 14);
        } else {
            text("►", 6, 14);
        }
        popMatrix();
    };
    this.runBullets = function() {
        for (var i = this.bullets.length-1; i >= 0; i --) {
            this.bullets[i].run();
            if (this.bullets[i].dead[0]) {
                this.bullets.splice(i, 1);
            }
        }
    };
    this.run = function() {
        
        this.runBullets();
        this.draw();
    };
};
var gun0 = new guntype0(100, 200);

// option 1 use a gun function to keep track of everything, then you just make the character around the gun for movement





var Bullet2 = function(p, a) {
    // p is a PVector that marks the position of the bullet
    // a is the PVector that causes the acceleration of the bullet
    this.position = p;
    this.acceleration = a;
    this.gravity = 0.10;
    
    this.velocity = new PVector(0, 0); // velocity is null
    this.velocity.add(this.acceleration); // then we add our initial acceleration
    
    this.lifeTime = 180; // how long the bullet will live
    
    this.dead = [false, this.lifeTime]; // dead array [1] counts down to 0 than 0 is true
    
    
    
    this.draw = function() { // Bullet.protocal.draw works fine, and it works exceptionally well when you want to declare the draw function later because of other things, but for simple we can this. the draw function like it was any other variable
        pushMatrix();
        translate(this.position.x, this.position.y); // translate to position
        rotate(this.velocity.heading()); // we can rotate based on the velocities heading
        fill(255, 0, 0);
        ellipse(0, 0, 10, 3); // just a simple bullet
        popMatrix();
    };
    
    this.update = function() {
        this.position.add(this.velocity); // looks fancy but it does just as it says
        
        this.dead[1]--; // our countdown to removal
        if (this.dead[1] <= 0) {this.dead[0] = true;}
        
        this.velocity.y += this.gravity;
        
        
    };
    
    this.run = function() {
        this.draw();
        this.update();
    };
};
var guntype1 = function(x, y) {
    this.x = x;
    this.y = y;
     
    this.bullets = [];
    this.triFire = true;
    this.fireDistance = 0;
    this.maxFireDistance = 5;
    
    
    this.fire = function() {
        var bulletSpeed = 3;
        if (mouseX < this.x) {
            bulletSpeed *= -1;
        }
        var spread = 0.27;
        if (this.triFire) {
            for (var i = 0; i < 3; i++) {
                this.bullets.push(new Bullet2(new PVector(this.x + 10, this.y + 10), 
        new PVector(bulletSpeed, -this.fireDistance + -spread + i * spread)));
        
            }
        } else {
            this.bullets.push(new Bullet1(new PVector(this.x + 10, this.y + 10), 
        new PVector(bulletSpeed, -this.fireDistance)));
        
        }
    };
    
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(255, 255, 255);
        rect(0, 0, 20, 20);
        fill(255, 0, 0);
        if (mouseX < this.x) {
            
            text("◄", 5, 14);
        } else {
            text("►", 6, 14);
        }
        popMatrix();
        
        
        pushMatrix();
        translate(325, 50);
        fill(0, 0, 0);
        rect(0, 0, 50, 10);
        
        fill(255, 0, 0);
        rect(0, 0, (this.fireDistance/6) * 50, 10);
        fill(255, 0, 0);
        text("Power Meter", 0, 30);
        
        popMatrix();
    };
    this.runBullets = function() {
        for (var i = this.bullets.length-1; i >= 0; i --) {
            this.bullets[i].run();
            if (this.bullets[i].dead[0]) {
                this.bullets.splice(i, 1);
            }
        }
    };
    this.run = function() {
        this.fireDistance = dist(mouseX, mouseY, this.x, this.y) * 0.03;
            this.fireDistance = max(1, min(this.fireDistance, 5));
        this.runBullets();
        this.draw();
    };
};
var gun1 = new guntype1(300, 200);







// Draw Function
draw = function() {
background(255, 255, 255);
    line(0, 0, mouseX, mouseY);
    
    
    // Adding Bullets

    for (var i = bullets.length-1; i >= 0; i--) {
        bullets[i].run();
    }
    gun0.run();
    gun1.run();
};


mouseClicked = function() {
    gun0.fire();
    gun1.fire();
};







