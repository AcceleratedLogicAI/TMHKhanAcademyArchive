
var blossImg = (function () {
    background(0, 0, 0, 0);
    
    pushMatrix();
        translate(48, 50);
        
        noStroke();
        fill(242, 145, 240);

        ellipse(15, 15, 50, 50);
        
        strokeWeight(3);
        stroke(0, 0, 0);
        
        arc(14, -6, 19, 19, 210, 340);
        
        arc(-6, 13, 19, 19, 120, 240);
        arc(14, 34, 19, 19, 30, 150);
        arc(31, 32, 17, 18, -40, 134);
        arc(-3, 31, 17, 18, 50, 224);
         arc(-2, -3, 17, 18, 140, 324);
          arc(32, -2, 17, 18, 220, 414);
           arc(36, 16, 19, 19, 300, 430);
   
   
    popMatrix();

    return get(30, 30, 67, 67);
})();
var player;
var keys = [];
var clicked = false;
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};
var bullets = [];
textFont(createFont("trebuchet ms"), 15);


var shake = 0;

var rectCollide = function(rect1, rect2) {
    return rect1.x + rect1.w > rect2.x && rect1.x - rect2.w < rect2.x && rect1.y + rect1.h > rect2.y && rect1.y - rect2.h < rect2.y;
};



var blocks = [];
var cam = {
    x: 0,
    y: 0
};

function roofVent(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);
    strokeWeight(2);

    fill(163, 163, 163);
    rect(0, 0, 65, 65, 5);
    fill(179, 179, 179);
    rect(5, 5, 55, 55, 5);
    fill(163, 163, 163);
    ellipse(33, 33, 45, 45);

    line(18, 18, 18, 50);
    line(18 + 7, 12, 18 + 7, 53);
    line(18 + 14, 13, 18 + 14, 53);
    line(18 + 21, 13, 18 + 21, 53);
    line(18 + 28, 16, 18 + 28, 50);


    fill(0, 0, 0);
    ellipse(4, 5, 1, 1);
    ellipse(62, 4, 1, 1);
    ellipse(4, 61, 1, 1);
    ellipse(62, 61, 1, 1);
    popMatrix();


}

function roofVent2(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s);

    strokeWeight(2);

    fill(163, 163, 163);
    rect(20, -20, 65, 65, 5);

    fill(171, 171, 171);
    rect(25, -15, 55, 55, 5);

    fill(0, 0, 0);
    ellipse(24, -15, 1, 1);
    ellipse(81, -15, 1, 1);
    ellipse(24, 41, 1, 1);
    ellipse(81, 42, 1, 1);
    strokeWeight(1.7);
    pushMatrix();
    translate(-3, -3);
    scale(1.1);
    line(35, 10, 35, 20);
    line(40, 5, 40, 25);
    line(45, 0, 45, 30);
    line(50, -5, 50, 35);
    line(55, 0, 55, 30);
    line(60, 5, 60, 25);
    line(65, 10, 65, 20);
    popMatrix();
    popMatrix();


}

function block(x, y, w, h, collision, color) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;


    this.canCollide = collision;



    this.color = color;



    this.draw = function() {


        noStroke();
        if (this.canCollide) {
            fill(this.color);
            stroke(0, 0, 0);
            strokeWeight(5);
        } else {
            noFill();
            noStroke();
        }

        rect(this.x, this.y, this.w, this.h, 3);




    };
}


var windowsR = [];

function windowRIGHT(x, y, w, h, color) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.color = color;

    this.draw = function() {


        fill(this.color);
        stroke(0, 0, 0);
        strokeWeight(5);

        rect(this.x, this.y, this.w, this.h);
        noStroke();
        fill(this.color);
        stroke(0, 0, 0);
        strokeWeight(5);
        rect(this.x + 30, this.y, this.w / 2, this.h, 0, 60, 30, 0);
        noStroke();



    };

}

var windowsU = [];

function windowUP(x, y, w, h, color) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.color = color;


    this.draw = function() {


        fill(this.color);
        stroke(0, 0, 0);
        strokeWeight(5);

        rect(this.x, this.y, this.w, this.h);
        noStroke();
        fill(this.color);
        stroke(0, 0, 0);
        strokeWeight(5);
        rect(this.x, this.y - 15, this.w, this.h / 2, 30, 30, 0, 0);
        noStroke();



    };

}

var windowsD = [];

function windowDOWN(x, y, w, h, color) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.color = color;


    this.draw = function() {


        fill(this.color);
        stroke(0, 0, 0);
        strokeWeight(5);

        rect(this.x, this.y, this.w, this.h);
        noStroke();
        fill(this.color);
        stroke(0, 0, 0);
        strokeWeight(5);
        rect(this.x, this.y + 30, this.w, this.h / 2, 0, 0, 30, 30);
        noStroke();



    };

}


var windowsL = [];

function windowLEFT(x, y, w, h, color) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.color = color;


    this.draw = function() {


        fill(this.color);
        stroke(0, 0, 0);
        strokeWeight(5);

        rect(this.x, this.y, this.w, this.h);
        noStroke();
        fill(this.color);
        stroke(0, 0, 0);
        strokeWeight(5);
        rect(this.x - 15, this.y - 0, this.w / 2, this.h, 30, 0, 0, 30);
        noStroke();



    };

}

var inouts = [];

function inOut(x, y, w, h, bt) {

    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.buildingType = bt;
    this.draw = function() {
        noStroke();
        noFill();


        rect(this.x, this.y, this.w, this.h);


    };
    this.collide = function() {


        if (rectCollide(this, player)) {


        } else if (this.buildingType === "house1a") {
            fill(130, 165, 189);
            stroke(0, 0, 0);
            strokeWeight(4);
            fill(130, 165, 189);
            rect(-111, 143, 540, 294, 5);

            fill(138, 182, 212);
            rect(-85, 163, 540 / 1.1, 294 / 1.15, 5);
            noStroke();
            fill(130, 164, 186);
            rect(-65, 173, 540 / 1.2, 294 / 1.25, 5);

            stroke(0, 0, 0);
            //rect(110,440,320,140);
            roofVent(280, 330, 1);


            roofVent2(180, 350, 1);
            roofVent(-30, 180, 1);


            roofVent2(30, 200, 1);
        }




        if (rectCollide(this, player)) {



        } else {


            switch (this.buildingType) {

                case "house2":

                    stroke(46, 46, 46);
                    pushMatrix();
                    translate(-200, 30);
                    stroke(0, 0, 0);
                    strokeWeight(4);
                    fill(255, 167, 135);
                    rect(270, 800, 420, 540, 2);

                    strokeWeight(4);
                    fill(255, 140, 125);
                    rect(300, 830, 360, 480, 3);

                    noStroke();
                    fill(255, 166, 133);
                    rect(320, 850, 320, 430, 6);

                    fill(159, 177, 194);
                    //rect(267,110,415,570,6);


                    popMatrix();




                    break;

            }

        }




    };

}

function bulletImg(x, y) {
    pushMatrix();
    translate(x, y);
    strokeWeight(1);
    fill(10, 10, 10);
    rect(-2, 1, 4, 12);

    arc(0, 0, 4, 13, 180, 360);
    popMatrix();

}
var enemies = [];
function enemy (x,y) {
    this.x =x ;
    this.y = y;
    this.w = 38;
    this.h=38;
    this.angle = 0;
    this.px=x;
    this.py=y;
    
    this.xVel = 0;
    this.yVel = 0;
    
    this.draw= function() {
        
        rect(this.x, this.y, this.w, this.h);
        pushMatrix();
          ellipse(this.x+20, this.y+20, this.w, this.h);
                translate(this.x,this.y);
        rotate(this.angle);

        fill(255, 0, 0);
        ellipse(20, 30, this.w/5, this.h/5);
                  fill(255, 0, 0);




        popMatrix();

    };
    this.move =function () {
 
            this.px = this.x;
            this.py = this.y;
    this.angle = atan2(player.y - this.y-cam.y,player.x - this.x-cam.x);
     if(player.x < this.x - 38) {
        this.x -=3;

    }
    if(player.x > this.x + 45) {
        this.x +=3;

    }
         if(player.y < this.y- 45) {
        this.y -=3;

    }
    if(player.y > this.y + 38) {
        this.y +=3;

    }
        this.x+=this.xVel;
        this.y+=this.yVel;
        
    };
    
}
var burbs = [];

//HERE IS MY PINK THING OBJECT
function burb(x, y) {
    //in object for collisiosss
    this.x = x;

    this.y = y;

    this.w = 50;
    this.h = 50;
    

    this.draw = function() {
        ///inner collisionsss

     image(blossImg, this.x - blossImg.width / 2, this.y - blossImg.height / 2, blossImg.width, blossImg.height);
        
        //}
    };


}


function Player(x, y) {

    //var set{
    this.x = x;
    this.y = y;
    this.w = 38;
    this.h = 38;
    this.angle = 0;
    this.xVel = 0;
    this.yVel = 0;
    this.dx = 0;
    this.dy = 0;
    this.bullets = [];
    this.turretX = 0;
    this.turretY = 0;
    this.turretW = 4;
    this.bulletSpeed = 7;
    this.turretLength = 38;

    this.maxAmmo = 50;
    this.ammo = this.maxAmmo;
    this.recoil = -4;

    this.health = 200;

    //maximum reload time
    this.maxReloadTime = 150;
    //actual reload time
    this.reloadTime = this.maxReloadTime;
    //}var end
    this.draw = function() {
        stroke(0, 0, 0);
        fill(236, 237, 165);
        strokeWeight(3);
        noFill();
        noStroke();
        rect(this.x, this.y, this.w, this.h);
        stroke(0, 0, 0);
        pushMatrix();
        translate(this.x + 15, this.y + 15);
        rotate(this.angle);

        noStroke();
        for (var i = 0; i < 15; i++) {
            fill(171, 183, 252,i);
            ellipse(0, 0, this.w*1.3, this.h*1.3);
        }
        stroke(0, 0, 0);


        fill(236, 237, 165);
        ellipse(-5 + this.turretX, +21 + this.turretY, this.w / 3, this.h / 3);
        ellipse(2 + this.turretX, +21 + this.turretY, this.w / 3, this.h / 3);


        noFill();
        strokeWeight(6);
        stroke(0, 0, 0);

        //arc(-15, 13, 5, 20, 100, 300);


        strokeWeight(3);
        fill(236, 237, 165);
        ellipse(0 + this.turretX, 0 + this.turretY, this.w, this.h);

        line(-5, 5, -5, 12);
        line(2, 5, 2, 12);

        strokeWeight(1);
        fill(0, 0, 0);


        rect(-5 + this.turretX, 19 + this.turretY, this.turretW, this.turretLength);

        rect(0 + this.turretX, 32 + this.turretY, this.turretW * 3, 50 / 9, 1, 0, 50, 0);

        rect(-4 + this.turretX, 58 + this.turretY - 5, this.turretW / 2, this.turretLength / 4, 50);

        if(mouseIsPressed) {
       
            
        }


        popMatrix();
    };

    this.checkCollision = function() {
        //normal block collision
        if (this.xVel !== 0) {
            this.x += this.xVel;

            for (var i = 0; i < blocks.length; i++) {

                if (rectCollide(this, blocks[i]) && blocks[i].canCollide) {
                    if (this.xVel < 0) {
                        this.x = blocks[i].x + blocks[i].w;
                        this.xVel = 0;
                    }
                    if (this.xVel > 0) {
                        this.x = blocks[i].x - this.w;
                        this.xVel = 0;
                    }




                }


            }
        }
        if (this.yVel !== 0) {
            this.y += this.yVel;
            for (var i = 0; i < blocks.length; i += 1) {
                if (rectCollide(this, blocks[i]) && blocks[i].canCollide) {
                    if (this.yVel < 0) {
                        this.y = blocks[i].y + blocks[i].h;
                        this.yVel = 0;
                    }
                    if (this.yVel > 0) {
                        this.y = blocks[i].y - this.h;
                        this.yVel = 0;
                    }
                }
            }
        }
                  
    };

    this.windowRIGHTcollision = function() {


        for (var i = windowsR.length - 1; i >= 0; i--) {

            if (rectCollide(this, windowsR[i])) {
                if (this.xVel < 0) {
                    this.x = windowsR[i].x + windowsR[i].w;
                    this.xVel = 0;
                }
                if (this.xVel > 0) {
                    this.x = windowsR[i].x - this.w;
                    this.xVel = 0;
                }


            }
        }


    };
    this.windowLEFTcollision = function() {


        for (var i = windowsL.length - 1; i >= 0; i--) {

            if (rectCollide(this, windowsL[i])) {
                if (this.xVel < 0) {
                    this.x = windowsL[i].x + windowsL[i].w;
                    this.xVel = 0;
                }
                if (this.xVel > 0) {
                    this.x = windowsL[i].x - this.w;
                    this.xVel = 0;
                }


            }
        }


    };
    this.windowUPcollision = function() {
        for (var i = 0; i < windowsU.length; i += 1) {
            if (rectCollide(this, windowsU[i])) {
                if (this.yVel < 0) {
                    this.y = windowsU[i].y + windowsU[i].h;
                    this.yVel = 0;
                }
                if (this.yVel > 0) {
                    this.y = windowsU[i].y - this.h;
                    this.yVel = 0;
                }
            }
        }

    };

    this.windowDOWNcollision = function() {
        for (var i = 0; i < windowsD.length; i += 1) {
            if (rectCollide(this, windowsD[i])) {
                if (this.yVel < 0) {
                    this.y = windowsD[i].y + windowsD[i].h;
                    this.yVel = 0;
                }
                if (this.yVel > 0) {
                    this.y = windowsD[i].y - this.h;
                    this.yVel = 0;
                }
            }
        }

    };

    this.move = function() {
        this.angle = atan2(mouseY - this.y - cam.y, mouseX - this.x - cam.x) - 90;
        this.x = constrain(this.x, -1000, 770);
        this.y = constrain(this.y, 0, 1720);

        //calculate the x and y (unit vector) based on the angle
        this.dx = cos(this.angle + 90);
        this.dy = sin(this.angle + 90);
        if (keys[LEFT] || keys[65]) {
            this.xVel = -5;
        } else if (keys[RIGHT] || keys[68]) {
            this.xVel = +5;
        } else {
            this.xVel = lerp(this.xVel, 0, 0.1) || 0;
        }

        if (keys[UP] || keys[87]) {
            this.yVel = -3;
        } else if (keys[DOWN] || keys[83]) {
            this.yVel = +3;
        } else {
            this.yVel = lerp(this.yVel, 0, 0.1) || 0;
        }
    };
    this.fire = function() {
        //sethis.xVel = +3;olor for the bullets
        noStroke();
        fill(0, 0, 0);
        //wethis.xVel = 0;ackwards through the bullets array so we don't
        //get a flickering effect when a bullet is removed from the array
        for (var i = this.bullets.length - 1; i >= 0; i--) {

            //get the current bullet
            var bullet = this.bullets[i];
            pushMatrix();
            translate(bullet.x + 15, bullet.y + 16);
            rotate(bullet.angle);

            //draw thae bullet
            fill(0, 0, 0);
            rectMode(CENTER);
            rect(-bullet.w / 2, 0, bullet.w * 1.2, bullet.h / 2.5);

            arc(-1, 2, 5, 20, 0, 180);
            rectMode(CORNER);
            popMatrix();

            //move the bullet in the direction it should move
            bullet.x += bullet.vx;
            bullet.y += bullet.vy;

            //check if the bullet went off the screen and remove it if it did
            for (var j = blocks.length - 1; j >= 0; j--) {
                if (rectCollide(bullet, blocks[j])) {
                    this.bullets.splice(i, 1);

                }

            }
            if (bullet.x + bullet.w < -2000 || bullet.x > width * 100 ||
                bullet.y + bullet.h < -2000 || bullet.y > height * 100) {

                this.bullets.splice(i, 1);
            }



        }
    };
}

//houses start here{

//blossom house 1 top up{

inouts.push(new inOut(-150, 120, 610, 340, "house1a"));
blocks.push(new block(-85, 140, 95, 30, true, color(130, 165, 189)));

blocks.push(new block(110, 140, 110, 30, true, color(130, 165, 189)));

blocks.push(new block(320, 140, 110, 30, true, color(130, 165, 189)));
blocks.push(new block(400, 170, 30, 70, true, color(130, 165, 189)));

blocks.push(new block(400, 340, 30, 100, true, color(130, 165, 189)));
//blocks.push(new block(390, 500, 40, 80, true, color(130, 165, 189)));
//blocks.push(new block(330, 540, 60, 40, true, color(130, 165, 189)));

//blocks.push(new block(150, 540, 60, 40, true, color(130, 165, 189)));



blocks.push(new block(-85, 410, 95, 30, true, color(130, 165, 189)));

blocks.push(new block(110, 410, 100, 30, true, color(130, 165, 189)));
blocks.push(new block(330, 410, 70, 30, true, color(130, 165, 189)));

blocks.push(new block(-113, 340, 30, 100, true, color(130, 165, 189)));
blocks.push(new block(-112, 140, 30, 100, true, color(130, 165, 189)));



//blocks.push(new block(109, 400, 40, 180, true, color(130, 165, 189)));

windowsR.push(new windowRIGHT(400, 240, 30, 100, color(164, 202, 227, 100)));

//windowsR.push(new windowRIGHT(390, 400, 40, 100,color(164, 202, 227, 100)));
windowsU.push(new windowUP(220, 140, 100, 30, color(164, 202, 227, 100)));
windowsU.push(new windowUP(10, 140, 100, 30, color(164, 202, 227, 100)));
windowsD.push(new windowDOWN(10, 410, 100, 30, color(164, 202, 227, 100)));
//}blossom 1 house end here
//blossom 2 house start here {

inouts.push(new inOut(40, 800, 480, 600, "house2"));
blocks.push(new block(340, 830, 150, 30, true, color(255, 167, 135)));
blocks.push(new block(70, 830, 150, 30, true, color(255, 167, 135)));
windowsR.push(new windowRIGHT(460, 950, 30, 100, color(164, 202, 227, 100)));
windowsR.push(new windowRIGHT(460, 1150, 30, 100, color(164, 202, 227, 100)));

windowsL.push(new windowLEFT(70, 950, 30, 100, color(164, 202, 227, 100)));
windowsL.push(new windowLEFT(70, 1150, 30, 100, color(164, 202, 227, 100)));



blocks.push(new block(340, 1340, 150, 30, true, color(255, 167, 135)));
blocks.push(new block(70, 1340, 150, 30, true, color(255, 167, 135)));
blocks.push(new block(70, 1050, 30, 100, true, color(255, 167, 135)));
blocks.push(new block(70, 1250, 30, 120, true, color(255, 167, 135)));
blocks.push(new block(70, 830, 30, 120, true, color(255, 167, 135)));



blocks.push(new block(460, 1050, 30, 100, true, color(255, 167, 135)));
blocks.push(new block(460, 1250, 30, 120, true, color(255, 167, 135)));
blocks.push(new block(460, 830, 30, 120, true, color(255, 167, 135)));

//}blossom house 2 end here


//blossom burbs pinkkk yesss{

blocks.push(new block(-193,625,10,220,true,color(184, 115, 51)));

blocks.push(new block(-193,825,10,225,true,color(184, 115, 51)));


blocks.push(new block(-193,1055,10,210,true,color(184, 115, 51)));
blocks.push(new block(-193,1275,10,220,true,color(184, 115, 51)));

blocks.push(new block(-200,825,25,25,true,color(184, 115, 51)));
blocks.push(new block(-200,1260,25,25,true,color(184, 115, 51)));
blocks.push(new block(-200,1470,25,25,true,color(184, 115, 51)));
blocks.push(new block(-200,602,25,25,true,color(184, 115, 51)));
blocks.push(new block(-200,1050,25,25,true,color(184, 115, 51)));


blocks.push(new block(-450,610,250,10,true,color(184, 115, 51)));

blocks.push(new block(-440,600,25,25,true,color(184, 115, 51)));

blocks.push(new block(-680,610,240,10,true,color(184, 115, 51)));

blocks.push(new block(-680,600,25,25,true,color(184, 115, 51)));

//}

//}



enemies.push(new enemy(100,100));
var player = new Player(300, 1500);

function fillIns() {
    noStroke();
    fill(130, 165, 189);
    rect(403, 156, 25, 18);
    rect(380, 413, 37, 25);

    rect(-90, 143, 37, 25);
    rect(-92, 413, 37, 25);
    //rect(362, 542, 37, 37);
    //rect(137, 542, 37, 37);
    //rect(97, 402, 37, 37);

    fill(255, 167, 135);

    noStroke();

    rect(90, 833, 30, 25);
    rect(90, 1343, 30, 25);

    rect(435, 833, 30, 25);

    rect(440, 1343, 30, 25);


    stroke(0, 0, 0);
    strokeWeight(5);


    //line(101, 400, 149, 400);

}

function buildingGround() {
    noFill();
    stroke(0, 0, 0);
    noStroke();
    stroke(0, 0, 0);
    strokeWeight(6);
    fill(201, 201, 201);
    rect(210, 440, 120, 30, 0, 0, 30, 30);


    rect(-150, 240, 37, 100, 30, 0, 0, 30);
    noStroke();
    rect(-80, 172, 480, 240);

    rect(150, 361, 240, 78);


    noStroke();
    //rect(210, 539, 120, 40);
    rect(-110, 211, 60, 160);
    fill(0, 0, 0);
    noStroke();
    triangle(300 - 27, 589 - 140, 309 - 27, 604 - 140, 288 - 27, 604 - 140);

    triangle(148 - 284, 123 + 160, 161 - 284, 132 + 160, 149 - 284, 142 + 160);


    stroke(0, 0, 0);
    strokeWeight(4);
    fill(201, 201, 201);
    rect(220, 802, 120, 30, 30, 30, 0, 0);
    rect(220, 1373, 120, 30, 0, 0, 30, 30);
    noStroke();
    rect(100, 835, 360, 535);
    fill(0, 0, 0);

    triangle(300 - 27 + 10, 589 + 790, 309 - 27 + 10, 604 + 790, 288 - 27 + 10, 604 + 790);



    triangle(300 - 27 + 7, 589 + 235, 309 - 27 + 8, 604 + 206, 288 - 27 + 8, 604 + 206);

    for (var i = 0; i < 10; i++) {
        stroke(0, 0, 0);
        strokeWeight(0.1);
        line(50 * i - 100, 170, 50 * i - 100, 440);




    }
    for (var i = 0; i < 5; i++) {
        stroke(0, 0, 0);
        line(-100, 200 + i * 50, 400, 200 + i * 50);

    }
    for (var i = 0; i < 20; i++) {
        stroke(0, 0, 0);
        line(100, 800 + i * 50, 500, 800 + i * 50);

    }
    for (var i = 0; i < 8; i++) {

        line(50 * i + 100, 1370, 50 * i + 100, 800);




    }

}


textAlign(CENTER, CENTER);


function boundaries() {
    fill(0, 0, 0);
    rect(800, 0, 300, 3000);
    stroke(0, 0, 0);
    rect(-1000, -300, 3000, 300);
    rect(-1000, 1750, 3000, 300);
    rect(-1300, -300, 300, 3000);
}
draw = function() {
    //add the bullet to the bullets array
    background(106, 140, 69);

    pushMatrix();


    //CAM FUNCTION
    cam.x = round(width / 2 - player.x);
    cam.y = round(height / 2 - player.y);

    translate(cam.x, cam.y);
    //idk light lord of someone prob not made shake
    translate(random(-shake, shake), random(-shake, shake));
    for (var i = -500; i < 1350; i += 50) {

        stroke(94, 125, 62);
        line(i - 500, 0, i - 500, 1750);

    }
    for (var i = 0; i < 1800; i += 50) {

        stroke(94, 125, 62);

        line(-1000, i, 800, i);
    }
    ///boundaries();



    noStroke();
    fill(176, 176, 176, 60);
    rect(-125, 130, 570, 320);
    rect(55, 820, 450, 560);
    buildingGround();

    for (var i = 0; i < windowsR.length; i++) {

        windowsR[i].draw();
    }
       for (var i = 0; i < enemies.length; i++) {

       //enemies[i].draw();
       //enemies[i].move();
    }

    for (var i = 0; i < windowsL.length; i++) {

        windowsL[i].draw();
    }

    for (var i = 0; i < windowsU.length; i++) {

        windowsU[i].draw();
    }


    for (var i = 0; i < windowsD.length; i++) {

        windowsD[i].draw();
    }



    for (var i = 0; i < blocks.length; i++) {

        blocks[i].draw();
    }
     for(var i = 0; i <burbs.length; i++){
      burbs[i].draw();
    }

    fillIns();
    player.fire();
    player.draw();
    player.move();
    player.checkCollision();
    player.windowRIGHTcollision();
    player.windowUPcollision();
    player.windowDOWNcollision();
    player.windowLEFTcollision();
    for (var i = 0; i < inouts.length; i++) {

        inouts[i].draw();
        inouts[i].collide();
    }
    popMatrix();
    shake = lerp(shake, 0, 0.1);

    //if you have no more bullets

    if (player.ammo === 0) {
        //draw an arc/percentage showing the reload action
        pushStyle();
        noFill();
        stroke(0, 0, 0);
        strokeWeight(3);
        strokeCap(SQUARE);
        arc(543, 540, 55, 55, -90, 270 - map(player.reloadTime, player.maxReloadTime, 0, 0, 360));
        fill(0, 0, 0);
        textAlign(CENTER, CENTER);
        text("reloading...", 445, 395, 200, 200);
        textSize(20);

        strokeWeight(1);
        popStyle();

        //if the reload time is complete then reset the reload time and number of bullets
        if (player.reloadTime-- === 0) {
            player.reloadTime = player.maxReloadTime;
            player.ammo = player.maxAmmo;
        }
    }
    fill(0, 0, 0);
    text(player.ammo + "/50", 443, 450, 200, 200);
    text("drum gun", 445, 475, 200, 200);
    strokeWeight(2);
    bulletImg(366 + 70 + 100, 330 + 200);
    bulletImg(372 + 170, 330 + 200);
    bulletImg(372 + 177, 330 + 200);


};
//fire bullet in the direction of where you clicked on the screen
mousePressed = function() {
    if (player.ammo > 0) {

        player.bullets.push({
            x: player.x + player.dx * (player.turretLength + 22),
            y: player.y + player.dy * (player.turretLength + 19),
            w: 4,
            h: 15,
            angle: player.angle,
            vx: player.dx * player.bulletSpeed,
            vy: player.dy * player.bulletSpeed
        });
        player.ammo -= 1;
        player.xVel = player.recoil * player.dx;
        player.yVel = player.recoil * player.dy;
        shake = 2;
  
    }

};

