// General Vars
var scene = 0;

/** Game Vars **/ 
var fade = 0;
// Key Stuffs
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];

// Character Stuff
var charSpeed = 1; 
var charX = 300;
var charY = 0;
var charW = 20;
var charH = 20;
var colW = 90;
var colH = 40;
var colX = 200;
var colY = 200;
var charCollide = false;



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
    this.triFire = false;
    
    this.fire = function() {
        var bulletSpeedX = 3;
        var bulletSpeedY = 3;
        if (mouseX < this.x) {
            bulletSpeedX *= -1;
        }
        if (mouseX > this.x) {
            bulletSpeedX *= 1;
            
        }
        if (mouseY < this.y) {
            bulletSpeedY *= -1;
            
        }
        
        var spread = 0.33;
        if (this.triFire) {
            for (var i = 0; i < 3; i++) {
                this.bullets.push(new Bullet1(new PVector(this.x + 10, this.y + 10), 
        new PVector(bulletSpeedX, -spread + i * spread)));
        
            }
        } else {
            this.bullets.push(new Bullet1(new PVector(this.x + 10, this.y + 10), 
        new PVector(bulletSpeedX, bulletSpeedY)));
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


// option 1 use a gun function to keep track of everything, then you just make the character around the gun for movement


var Btn = function(x, y, w, h, goToScene, r, g, b, textR, textG, textB, textS, t, xOffset){
    
this.x = x;
this.y = y;
this.w = w;
this.h = h;
this.goToScene = goToScene;
this.r = r;
this.g = g;
this.b = b;
this.t = t;



Btn.prototype.click = function() {
    if (mouseIsPressed && mouseX >= this.x && mouseX <= this.x + this.w && mouseY <= this.y + this.h && mouseY >= this.y){
   scene = this.goToScene;
}
};

Btn.prototype.draw = function() {
    textMode(CENTER);
    fill(r, g, b);
    rect(this.x, this.y, this.w, this.h);
    fill(textR, textG, textB);
    textSize(textS);
    text(t, x + xOffset, y + (h/2)+(textS/4));
};

};

var col = function(colX, colY, colW, colH){
this.colX = colX;
this.colY = colY;
this.colW = colW;
this.colH = colH;

col.prototype.draw = function() {
    fill(38, 255, 0);
    rect(this.colX, this.colY, this.colW, this.colH);
};
col.prototype.collide = function() {
    
    // TOP
    if (charY + charH >= this.colY &&  charY + charH <= this.colY + charSpeed &&  charX + charW >= colX && charX <= colX + this.colW){
        charY = this.colY - charH - charSpeed;
        charCollide = true;
    } else {
        charSpeed = 2;
        charCollide = false;
    }
    // Bottom
    if (charY >= this.colY + this.colH - charSpeed && charY <= this.colY + this.colH && charX + charW >= this.colX && charX <= this.colX + this.colW){
        charY = this.colY + this.colH+charSpeed;
       
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= this.colX &&  charX + charW <= this.colX + charSpeed &&  charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX - charW;
        
    } else {
        charSpeed = 2;
    }
    // Right
    if (charX >= this.colX + this.colW - charSpeed && charX <= this.colX + this.colW && charY + charH >= this.colY && charY <= this.colY + this.colH){
        charX = this.colX + this.colW+charSpeed;
       
    } else {
        charSpeed = 2;
    }
};

};

var gun0 = new guntype0(100, 200);

var gun1 = new guntype0(200, 200);

// Draw Function
draw = function() {
background(255, 255, 255);
    
        // Let's begin!
        keyPressed = function() {keys[keyCode] = true;};
    keyReleased = function(){keys[keyCode] = false;};

    // Movement Ifs
    
    if (keys[UP] === true) {
        upPressed = true;
    } else {
        upPressed = false;
    }
    
    if (keys[DOWN] === true) {
         downPressed = true;
    } else {
        downPressed = false;
    }
    
    if (keys[LEFT] === true) {
        leftPressed = true;
    } else {
        leftPressed = false;
    }
    
    if (keys[RIGHT] === true) {
        rightPressed = true;
    } else {
        rightPressed = false;
    }
    
    // Movement
    if (upPressed === true){
        charY -= charSpeed;
        
    }
    if (downPressed === true){
        charY += charSpeed;
    }
    if (rightPressed === true){
        charX += charSpeed;
    }
    if (leftPressed === true){
        charX -= charSpeed;
    }
    
        // Character
        fill(0, 0, 0);
        rect(charX, charY, charW, charH);
        
        // Collsion Stuff
var colArray = [200, 270, 150, 40, 20, 200, 200, 200];

        // Collision loop
        for (var i = 0; i <= colArray.length; i += 4){
            var col3 = new col(colArray[0 + i], colArray[1 + i], colArray[2 + i], colArray[3 + i]);
        col3.draw();
        col3.collide();
        
        }
        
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









