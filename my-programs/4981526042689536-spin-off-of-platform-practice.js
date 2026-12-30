
var roomNumber = 0;
var scene = 5; // scene 5 is the game and scene6 is the menu
var menuToggle = function() {
    if (scene === 5) {
        scene = 6;
    } else {
        scene = 5;
    }
};
//Key Functions
{
var keys = [];


var keyReleased = function() {
    keys[keyCode] = false;
};
}

//collision detection function
var collide = function(obj1, obj2) {
    if (obj1.x < obj2.x + obj2.w && obj1.x + obj1.w > obj2.x &&           obj1.y < obj2.y + obj2.h && obj1.y + obj1.h > obj2.y) {
        return true; //collision is true
    }    
};

var blocks = []; //array for pushing blocks

//Player OOC
{
    
    
    
var Player = function(x, y, w, h) {
    this.x = x; 
    this.y = y;
    this.w = w;
    this.h = h;
    this.dir = 0; // what direction is the player facing
    this.moving = [false, 0, 0, 5]; // is the player moving, what frame the player is drawn at, the countdown timer between frames, where the countdown resets to
    this.money = 0; // amount of zenny
    this.velx = 0; // velocity of x and y
    this.vely = 0;
    this.shots = []; // holds the shots fired by mega man
    this.firingRate = [0, 25]; // fires on [0] = 0 then counts down from [1]
    this.shotSpeed = 6; // how fast the buster bullets move
    this.teleportingIn = true;
    this.moveSpeed = 2.0; // how fast mega man is
    this.falling = false; // keeps track if megaman is falling
    this.gravity = 0.80; // strength of gravity
    this.jumpForce = -20;
};

var you = new Player(300, 0, 30, 55);
Player.prototype.keyCheck = function() {
    if (keys[UP] && !this.falling) {
        this.vely = this.jumpForce;
        this.falling = true;
        if (this.gravity > 0.25) {
            this.gravity -= 0.1;
        }
        if (this.jumpForce > -10) {
            this.jumpForce -= 0.1;
        }
    } // jump
    
    if (keys[LEFT]) {
        this.dir = 1; // change direction
        this.moving[0] = true; // moving is true
        this.velx = -this.moveSpeed; // move left
        if (this.moveSpeed < 7) {
            this.moveSpeed += 0.002;
        }
    }                   
    if (keys[RIGHT]) {
        this.dir = 0;
        this.moving[0] = true;
        this.velx = this.moveSpeed;
        if (this.moveSpeed < 7) {
            this.moveSpeed += 0.002;
        }
    }
};
Player.prototype.update = function() {
    if (this.firingRate[0] > 0) {
        this.firingRate[0] --;
    } // counts down the time between shots
    
    this.keyCheck(); // check for keys moving the player
    
    if (this.moving[0]) { // if you are moving go between frames
        if (this.moving[2] < 0) {
            this.moving[2] = this.moving[3];
            if (this.moving[1] === 0) {
                this.moving[1] = 1;
            } else {
                this.moving[1] = 0;
            }
        } else {
            this.moving[2] --;
        }
    }
    //failsafe
    if (!keys[RIGHT] && !keys[LEFT]) { // if you aren't moving
        this.velx = 0;
        this.moving[0] = false;
    }

    //moves player
    this.x += this.velx;
    //APPLY COLLISION WITH X POS
    this.applyCollision(this.velx, 0);
    
    this.falling = true;
    this.y += this.vely;
    //APPLY COLLISION WITH Y POS
    this.applyCollision(0, this.vely);
    this.vely += this.gravity;
    
    // makes player on the screen stop at exactly 0 and 570
    this.x = constrain(this.x, 0, 600 - this.w);
    if (this.x === 570) { // if 570 changes rooms to the next one and start the player one pixel in
        if (roomNumber < 10) {
            this.x = 1;
            roomNumber++;
        }
    }
    if (this.x === 0) {
        if (roomNumber > 0) {
            this.x = 569;
            roomNumber--;
        }
    }
    
};

Player.prototype.applyCollision = function(velx, vely) {
    for (var i = 0; i < blocks.length; i++) {
        if (blocks[i].roomNumber === roomNumber) {
        if (collide(this, blocks[i])) {
            if(blocks[i].type === "B"){
                if(vely > 0){
                    this.vely = 0;
                    this.falling = false;
                    if (this.teleportingIn) {
                        this.teleportingIn = false;
                    }
                    this.y = blocks[i].y - this.h;
                }   
                if(vely < 0){
                    this.vely=0;
                    this.falling = true;
                    this.y = blocks[i].y + blocks[i].h;
                }
                if(velx<0){
                    this.velx = 0;
                    this.x = blocks[i].x + blocks[i].w;
                }
                if(velx > 0 ){
                    this.velx = 0;
                    this.x = blocks[i].x - this.w;
                }
            }
            
            if(blocks[i].type === "C" && blocks[i].mY === 0){
                this.money += 10;
                blocks[i].mY = 700;
            }
        }
        }
    }
};

Player.prototype.Shots = function(direction) {
    this.x = you.x;
    this.y = you.y;
    this.w = 5;
    this.h = 5;
    this.vel = 0;
    this.bulletScene = roomNumber;
    this.dead = false;
    if (direction) {
        this.vel = -you.shotSpeed;
        this.posX = you.x + 0;
        this.posY = you.y + 25;
    } else {
        this.vel = you.shotSpeed;
        this.posX = you.x + 30;
        this.posY = you.y + 25;
    }
    this.x = this.posX;
    this.y = this.posY;
    this.draw = function() {
        fill(255, 0, 0);
        ellipse(this.posX, this.posY, this.w, this.h);
    };
    this.update = function() {
        this.posX += this.vel;
        if (this.bulletScene !== roomNumber) {
            this.dead = true;
        }
        if (this.posX < 0 || this.posX > width + 20) {
            this.dead = true;
        }
        for (var i = 0; i < blocks.length; i++) {
            if (blocks[i].roomNumber === roomNumber) {
                if (this.posX < blocks[i].x + blocks[i].w && 
                    this.posX + this.w > blocks[i].x && 
                    this.posY < blocks[i].y + blocks[i].h && 
                    this.posY + this.h > blocks[i].y) {
                if(blocks[i].type === "B"){
                        this.dead = true;
                    }
                }
            }
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};

Player.prototype.allBullets = function() {
    for (var i = 0; i < this.shots.length; i++) {
        you.shots[i].run();
    }
    for (var i = 0; i < this.shots.length; i++) {
        if (you.shots[i].dead === true) {
            you.shots.splice(i, 1);
        }
    }
};


var playerFaceRightNoMoving = function() {
    noStroke();
    pushMatrix();
    translate(0, 0);
    fill(255, 0, 0, 0);
    rect(0, 0, 30, 55);
    fill(0, 7, 102);
    ellipse(19, 49, 14, 8);
    fill(29, 222, 206);
    ellipse(15, 25, 10, 30);
    ellipse(20, 25, 20, 5);
    ellipse(15, 44, 5, 18);
    fill(0, 7, 102);
    ellipse(15, 10, 20, 20);
    ellipse(15, 35, 7, 10);
    fill(230, 184, 138);
    ellipse(20.0, 8.4, 10, 6);
    ellipse(22.8, 11.2, 5, 10);
    ellipse(19.2, 12.3, 11, 13);
    ellipse(15.9, 14.8, 13, 11);
    fill(255, 255, 255);
    ellipse(21.5, 11.6, 4, 6);
    fill(0, 0, 0);
    ellipse(22.1, 11.6, 1, 2);
    
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 6, 6);
    fill(255, 0, 0);
    ellipse(14.4, 10.0, 4, 4);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 3, 3);
    fill(29, 222, 206);
    ellipse(17, 45, 5, 18);
    fill(0, 7, 102);
    ellipse(20, 51, 14, 8);
    rect(23.9, 21, 6.4, 8);
    popMatrix();
};
var playerFaceLeftNoMoving = function() {
    noStroke();
    pushMatrix();
    scale(-1, 1);
    translate(-30, 0);
    fill(255, 0, 0, 0);
    rect(0, 0, 30, 55);
    fill(0, 7, 102);
    ellipse(19, 49, 14, 8);
    fill(29, 222, 206);
    ellipse(15, 25, 10, 30);
    ellipse(20, 25, 20, 5);
    ellipse(15, 44, 5, 18);
    fill(0, 7, 102);
    ellipse(15, 10, 20, 20);
    ellipse(15, 35, 7, 10);
    fill(230, 184, 138);
    ellipse(20.0, 8.4, 10, 6);
    ellipse(22.8, 11.2, 5, 10);
    ellipse(19.2, 12.3, 11, 13);
    ellipse(15.9, 14.8, 13, 11);
    fill(255, 255, 255);
    ellipse(21.5, 11.6, 4, 6);
    fill(0, 0, 0);
    ellipse(22.1, 11.6, 1, 2);
    
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 6, 6);
    fill(255, 0, 0);
    ellipse(14.4, 10.0, 4, 4);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 3, 3);
    fill(29, 222, 206);
    ellipse(17, 45, 5, 18);
    fill(0, 7, 102);
    ellipse(20, 51, 14, 8);
    rect(23.9, 21, 6.4, 8);
    popMatrix();
};
var playerFaceRightMoving0 = function() {
    noStroke();
    pushMatrix();
    translate(0, 0);
    fill(255, 0, 0, 0);
    rect(0, 0, 30, 55);
    
    fill(29, 222, 206);
    ellipse(15, 25, 10, 30);
    ellipse(20, 25, 20, 5);
    
    fill(29, 222, 206);
    ellipse(11, 44, 5, 18);
    fill(0, 7, 102);
    ellipse(15, 50, 14, 8);
    
    fill(0, 7, 102);
    ellipse(15, 10, 20, 20);
    ellipse(15, 35, 7, 10);
    fill(230, 184, 138);
    ellipse(20.0, 8.4, 10, 6);
    ellipse(22.8, 11.2, 5, 10);
    ellipse(19.2, 12.3, 11, 13);
    ellipse(15.9, 14.8, 13, 11);
    fill(255, 255, 255);
    ellipse(21.5, 11.6, 4, 6);
    fill(0, 0, 0);
    ellipse(22.1, 11.6, 1, 2);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 6, 6);
    fill(255, 0, 0);
    ellipse(14.4, 10.0, 4, 4);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 3, 3);
    
    fill(29, 222, 206);
    ellipse(18, 45, 5, 18);
    fill(0, 7, 102);
    ellipse(21, 51, 14, 8);
    
    fill(0, 7, 102);
    rect(23.9, 21, 6.4, 8);
    popMatrix();
};

var playerFaceRightMoving1 = function() {
    noStroke();
    pushMatrix();
    translate(0, 0);
    fill(255, 0, 0, 0);
    rect(0, 0, 30, 55);
    
    fill(29, 222, 206);
    ellipse(15, 25, 10, 30);
    ellipse(20, 25, 20, 5);
    
    fill(29, 222, 206);
    ellipse(18, 44, 5, 18);
    fill(0, 7, 102);
    ellipse(22, 50, 14, 8);
    
    fill(0, 7, 102);
    ellipse(15, 10, 20, 20);
    ellipse(15, 35, 7, 10);
    fill(230, 184, 138);
    ellipse(20.0, 8.4, 10, 6);
    ellipse(22.8, 11.2, 5, 10);
    ellipse(19.2, 12.3, 11, 13);
    ellipse(15.9, 14.8, 13, 11);
    fill(255, 255, 255);
    ellipse(21.5, 11.6, 4, 6);
    fill(0, 0, 0);
    ellipse(22.1, 11.6, 1, 2);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 6, 6);
    fill(255, 0, 0);
    ellipse(14.4, 10.0, 4, 4);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 3, 3);
    
    fill(29, 222, 206);
    ellipse(12, 45, 5, 18);
    fill(0, 7, 102);
    ellipse(16, 51, 14, 8);
    
    fill(0, 7, 102);
    rect(23.9, 21, 6.4, 8);
    popMatrix();
};
var playerFaceLeftMoving0 = function() {
    noStroke();
    pushMatrix();
    translate(30, 0);
    scale(-1, 1);
    fill(255, 0, 0, 0);
    rect(0, 0, 30, 55);
    
    fill(29, 222, 206);
    ellipse(15, 25, 10, 30);
    ellipse(20, 25, 20, 5);
    
    fill(29, 222, 206);
    ellipse(11, 44, 5, 18);
    fill(0, 7, 102);
    ellipse(15, 50, 14, 8);
    
    fill(0, 7, 102);
    ellipse(15, 10, 20, 20);
    ellipse(15, 35, 7, 10);
    fill(230, 184, 138);
    ellipse(20.0, 8.4, 10, 6);
    ellipse(22.8, 11.2, 5, 10);
    ellipse(19.2, 12.3, 11, 13);
    ellipse(15.9, 14.8, 13, 11);
    fill(255, 255, 255);
    ellipse(21.5, 11.6, 4, 6);
    fill(0, 0, 0);
    ellipse(22.1, 11.6, 1, 2);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 6, 6);
    fill(255, 0, 0);
    ellipse(14.4, 10.0, 4, 4);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 3, 3);
    
    fill(29, 222, 206);
    ellipse(18, 45, 5, 18);
    fill(0, 7, 102);
    ellipse(21, 51, 14, 8);
    
    fill(0, 7, 102);
    rect(23.9, 21, 6.4, 8);
    popMatrix();
};
var playerFaceLeftMoving1 = function() {
    noStroke();
    pushMatrix();
    translate(30, 0);
    scale(-1, 1);
    fill(255, 0, 0, 0);
    rect(0, 0, 30, 55);
    
    fill(29, 222, 206);
    ellipse(15, 25, 10, 30);
    ellipse(20, 25, 20, 5);
    
    fill(29, 222, 206);
    ellipse(18, 44, 5, 18);
    fill(0, 7, 102);
    ellipse(22, 50, 14, 8);
    
    fill(0, 7, 102);
    ellipse(15, 10, 20, 20);
    ellipse(15, 35, 7, 10);
    fill(230, 184, 138);
    ellipse(20.0, 8.4, 10, 6);
    ellipse(22.8, 11.2, 5, 10);
    ellipse(19.2, 12.3, 11, 13);
    ellipse(15.9, 14.8, 13, 11);
    fill(255, 255, 255);
    ellipse(21.5, 11.6, 4, 6);
    fill(0, 0, 0);
    ellipse(22.1, 11.6, 1, 2);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 6, 6);
    fill(255, 0, 0);
    ellipse(14.4, 10.0, 4, 4);
    fill(128, 128, 128);
    ellipse(14.4, 10.0, 3, 3);
    
    fill(29, 222, 206);
    ellipse(12, 45, 5, 18);
    fill(0, 7, 102);
    ellipse(16, 51, 14, 8);
    
    fill(0, 7, 102);
    rect(23.9, 21, 6.4, 8);
    popMatrix();
};

var playerImgs = [playerFaceRightNoMoving, playerFaceRightMoving0, playerFaceRightMoving1, playerFaceLeftNoMoving, playerFaceLeftMoving0, playerFaceLeftMoving1];
Player.prototype.draw = function() {
    noStroke();
    pushMatrix();
    translate(this.x, this.y);
    scale(1);
    
    fill(203, 212, 34, 0);
    rect(0, 0, this.w, this.h);
    if (this.teleportingIn) {
        for (var i = 0; i < 5; i++) {
            fill(4, 0, 255);
            rect(random(10), random(33), random(5), random(10,30));
            fill(70, 146, 184);
            rect(random(10), random(33), random(5), random(10,30));
        }
        
    }
    if (!this.teleportingIn) {
    if (this.dir === 0) {
        if (this.moving[0] === false) {
            playerFaceRightNoMoving();
            //playerImgs[0]();
        } else if (this.moving[0] === true) {
            if (this.moving[1] === 0) {
                playerFaceRightMoving0();
                //playerImgs[1]();
            } else if (this.moving[1] === 1) {
                playerFaceRightMoving1();
                //playerImgs[2]();
            }
        }
    } else if (this.dir === 1) {
        // facing left
        
        if (this.moving[0] === false) {
            playerFaceLeftNoMoving();
            //playerImgs[3]();
        } else if (this.moving[0] === true) {
            if (this.moving[1] === 0) {
                playerFaceLeftMoving0();
                //playerImgs[4]();
            } else if (this.moving[1] === 1) {
                playerFaceLeftMoving1();
                //playerImgs[5]();
            }
        }
    }
    }
    popMatrix();
};
Player.prototype.run = function() {
    this.draw();
    this.update();
    this.allBullets();
};
}

//Block Object
{
var Block = function(x, y, w, h, type, roomNumber) {
    //these must stay the same
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.mY = 0;
    this.roomNumber = roomNumber;
    this.type = type;
};
Block.prototype.run = function() {
    //draw the blocks
    noStroke();
    
    //Ground ("B" = Block)
    if(this.type === "B"){
        fill(145, 97, 0);
        rect(this.x, this.y, this.w, this.h);
        fill(74, 156, 36);
        rect(this.x, this.y + 0, this.w, this.h * 0.3);
        fill(57, 120, 28);
        rect(this.x, this.y + 0, this.w, this.h * 0.17);
    }
    
    //Coin
    if(this.type === "C"){
        fill(255, 225, 0);
        ellipse(this.x, this.mY + this.y, this.w, this.h);
        fill(0, 0, 0);
        textAlign(CENTER, CENTER);
        text("$", this.x, this.y + this.mY);
    }
    
};
}



//drawBlocks Function
{
var drawBlocks = function() {
    //change x, y, size, and color for each block if you want
    
    blocks.push(new Block(75, 340, 130, 40, "B", 0));
    blocks.push(new Block(103, 70, 15, 18, "C", 0));
    for (var i = 0; i < 4; i++) {
        blocks.push(new Block(0, 570, width, 30, "B", i));
    }
};

drawBlocks(); //apply the block drawings
}

mouseClicked = function() {
    if (scene === 6) {
        // work with the menu
    }
};
var scene5 = function() {
    background(42, 140, 43);
    if (scene === 5) {
        you.run(); //run player
    }
    for (var i = 0; i < blocks.length; i++) {
        if (blocks[i].roomNumber === roomNumber) {
            blocks[i].run(); //run blocks
        }
    }
};

var scene6 = function() {
    fill(10, 255, 247, 150);
    rect(0, 0, width, height);
    
    noFill();
    stroke(0, 26, 255);
    strokeWeight(10);
    rect(5, 5, width - 10, height - 10, 8);
    fill(255, 0, 0);
    text("Zenny : " + you.money, 100, 20);
    
};







var keyCheck = function() {
    if (keyCode === 81) {
        menuToggle();
    }
    if (keyCode === 32) {
        if (you.firingRate[0] === 0) {
            you.shots.push(new you.Shots(you.dir));
            you.firingRate[0] = you.firingRate[1];
        }
    }
};
var keyPressed = function() {
    keys[keyCode] = true;
    //println(keyCode);
    keyCheck();
    
    
};



var draw = function() {
    if (scene === 5) {
        scene5();
    }
    if (scene === 6) {
        scene5();
        you.draw();
        scene6();
    }
};
