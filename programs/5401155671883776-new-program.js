var scene = 3;
textAlign(CENTER, CENTER);
rectMode(CENTER);

var plr = [30, 20, 30, 30, 5];
var dir = [0, 0];
var speed = 3; // speed of player

{ // superShapes
// superText("test", 200, 200, 50, 0, 0, -5);
// superA(200, 220, 20, 20, 0, 180, 0);
// superR(200, 200, 20, 20, 0);
// superE(200, 200, 20, 20, 0);
// superRT(200, 200, 20, 20, 0);
// superT(200, 200, 20, 20, 0);

var superText=function(message, textX, textY, textS, textR, pointX, pointY, showdot) {
    pushMatrix();
    translate(textX, textY);
    rotate(textR);
    textSize(textS);
    text(message, pointX, pointY);
    if (showdot && showdot === 1) {
        noStroke();
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
        noFill();
    }
    popMatrix();
};
var superRT = function(triX, triY, triW, triH, triR, pointX, pointY, showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    pushMatrix();
    translate(triX, triY);
    rotate(triR);
    triangle(pointX, pointY, 
    pointX, pointY - triH, 
    pointX + triW, pointY);
    
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
    }
    popMatrix();
};
var superT = function(triX, triY, triW, triH, triR, pointX, pointY, showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    pushMatrix();
    translate(triX, triY);
    rotate(triR);
    triangle(pointX, pointY - triH, pointX + triW / 2 , 
            pointY + triH / 2, pointX -(triW / 2), 
            pointY + triH / 2);
            
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
    }
    popMatrix();
};
var superE = function(cirX, cirY, cirW, cirH, cirRot, pointX, pointY, showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    pushMatrix(); 
    translate(cirX, cirY); 
    rotate(cirRot);
    ellipse(pointX, pointY, cirW, cirH);
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
        noFill();
    }
    popMatrix();
};
var superR = function(recX, recY, recW, recH, recRot, pointX, pointY, curve, showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    if (!curve) {
        curve = 0;
    }
    pushMatrix(); 
    translate(recX, recY); 
    rotate(recRot);
    rect(pointX, pointY, recW, recH, curve);
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
    }
    popMatrix();
    
};
var superA=function(arcX,arcY,arcW,arcH,arcA1,arcA2,arcRot,pointX,pointY,showdot) {
    if (!pointX && !pointY) {
        pointX = 0;
        pointY = 0;
    }
    pushMatrix(); 
    translate(arcX, arcY); 
    rotate(arcRot);
    arc(pointX, pointY, arcW, arcH, arcA1, arcA2);
    if (showdot && showdot === 1) {
        fill(255, 0, 0);
        ellipse(pointX - pointX, pointY - pointY, 5, 5);
    }
    popMatrix();
};
} // superShapes
{ // fireflies
var firefly = function(X, Y) {
    this.position = new PVector (X, Y);
    this.size = random(4, 6);
    this.velocity = new PVector (random(-1, 1), random(-1, 1));
    this.timer = random(0, 30);
    this.timerMax = random(30, 70);
    this.r = random(60, 80);
    this.g = random(50, 255);
    this.b = random(0, 0);
};
firefly.prototype.display = function() {
    for (var i = 0; i < 8; i++) {
        fill(this.r, this.g, this.b, 25);
        ellipse(this.position.x, this.position.y, this.size + i * 4, this.size + i * 4);
    }
    
    
    
    fill(this.r, this.g, this.b, 250);
    ellipse(this.position.x + this.velocity.x * 3, this.position.y + this.velocity.y * 3, this.size + -3, this.size + -3);
    
    fill(this.r, this.g, this.b);
    ellipse(this.position.x, this.position.y, this.size , this.size);
    
    
};
firefly.prototype.update = function() {
    if (this.timer > this.timerMax) {
        this.r = random(75, 100);
        this.g = random(100, 255);
        this.timer = 0;
    } else {
        this.timer+=random(0.01, 2);
    }
    
    if (this.timer> this.timerMax) {
        this.velocity.x = random(-0.5, 0.5);
        this.velocity.y = random(-0.5, 0.5);
    }
    
    if (this.position.x > width - 175) {
        this.velocity.x = -1;
    }
    if (this.position.x < 175) {
        this.velocity.x = 1;
    }
    this.position.x += this.velocity.x;
    
    if (this.position.y > height - 250) {
        this.velocity.y = -1;
    }
    if (this.position.y < 150) {
        this.velocity.y = 1;
    }
    this.position.y += this.velocity.y;
};
var fireFlies = [];
var firefliesBack = [];
for (var fireflyNumber = 0; fireflyNumber < 60; fireflyNumber++) {
    fireFlies.push(new firefly(random(50, width - 50), random(50, height - 50)));
    firefliesBack.push(new firefly(random(50, width - 50), random(50, height - 50)));
}

var drawFireflies = function() {
    for (var i = 0; i < fireFlies.length; i++) {
        fireFlies[i].display();
        fireFlies[i].update();
    }
};
} // fireflies
{ // close clouds
var cloud = function() {
    this.MMHeight = [25, 100]; // minMaxHeight
    this.MMVel = 0.2;
    this.MMWid = [40, 90];
    this.MMHei = [12, 20];
    
    
    this.position = new PVector(random(25, width - 25), 
    random(this.MMHeight[0], this.MMHeight[1])); // 25 50
    
    this.velocity = new PVector(random(-this.MMVel, this.MMVel), 0);
    
    this.xRand1 = floor(random(-29, -6));
    this.xRand2 = floor(random(6, 29));
    this.w = random(this.MMWid[0], this.MMWid[1]);
    this.h = random(this.MMHei[0], this.MMHei[0]);
    this.direction = floor(random(1, 3));
    this.thick = floor(random(50, 150));
};
cloud.prototype.display = function() {
    noStroke();
    fill(255, 255, 255, this.thick);
    ellipse(this.position.x, this.position.y, this.w, this.h);
    ellipse(this.position.x + this.xRand1, this.position.y + 7, this.w + 9, this.h - 3);
    ellipse(this.position.x + this.xRand2, this.position.y + 3, this.w - 24, this.h - 9);
};
cloud.prototype.update = function() {
    if (this.velocity.x < 0.09 && this.velocity.x > -0.09) {
        this.velocity.x = 0.1;
    }
    if (this.position.x < -105 || this.position.x > 705) {
        this.position.y = random(this.MMHeight[0], this.MMHeight[1]);
        this.velocity = new PVector(random(-this.MMVel, this.MMVel), 0);
        this.xRand1 = floor(random(-29, -6));
        this.xRand2 = floor(random(6, 29));
        this.w = random(this.MMWid[0], this.MMWid[1]);
        this.h = random(this.MMHei[0], this.MMHei[0]);
        this.direction = floor(random(1, 3));
        this.thick = floor(random(50, 150));
        
        if (this.direction === 1) {
            this.position.x = 700;
            this.velocity.x = -0.2;
        }
        if (this.direction === 2) {
            this.position.x = -100;
            this.velocity.x = 0.2;
        }
    }
    this.position.x += this.velocity.x;
};

var Allclouds = [];
for (var cloudNumber = 0; cloudNumber < floor(random( 7, 30)); cloudNumber++) {
    Allclouds.push(new cloud());
}
var drawClouds = function() {
    for (var j = 0; j < Allclouds.length; j++) {
        Allclouds[j].display();
        Allclouds[j].update();
    }
};

} // clouds
{ // stars
var starx = [];
var stary = [];
var starColor = [];
var starSize = [];
var flicker = [];
var rotated = [];
for (var starNumber = 0; starNumber < 610; starNumber++) {
    starx.push(random(5, width - 5));
    stary.push(random(5, height - 5));
    starColor.push(color(random(0, 255), random(0, 255), random(0, 255)));
    starSize.push(random(0.5, 2));
    flicker.push(floor(random(0, 100)));
    rotated.push(floor(random(0, 360)));
}
var drawStars = function() {
    noStroke();
    for (var i = 0; i < starx.length; i++) {
        if (rotated[i] > 360) {
            rotated[i] = 0;
        }
        rotated[i]+= 0.2;
        if (flicker[i] === 0) {
            starColor[i] = color(random(0, 255), random(0, 255), random(0, 255));
        }
        flicker[i] = floor(random(0, 100));
        fill(starColor[i]);
        pushMatrix();
        translate(starx[i], stary[i]);
        rotate(rotated[i]);
        ellipse(13, 6, starSize[i], starSize[i]);
        popMatrix();
    }
};
} // stars

{ // keyboard Interactions
var keyInput = [];
keyPressed = function(){keyInput[keyCode] = true;};
keyReleased = function(){keyInput[keyCode] = false;};
var keyCheck = function() {
    if (keyInput[RIGHT]) {
    
    } 
    if (keyInput[LEFT]) {
        
    } 
    if (keyInput[UP]) {
        
    } 
    if (keyInput[DOWN]) {
        
    } 
};
} // Keyboard Functions
keyCheck();

{
    var forEach = function(Array) {var l = Array.length;for (var i = 0; i < l; i++) {
        Array[i].run();
    }
};
} // forEach



{
    var logo = function() {
        this.arr = [0, 255, 1, 0];
        this.draw = function() {
            fill(0, 0, 0, this.arr[0]);
            textSize(80);
            text("Team\nOmega", width/2, -50 + height/2);
            fill(13, 168, 49, this.arr[0]);
            text("Team\nOmega", 2 + width/2, - 50 + 2 + height/2);
        };
        this.update = function() {
            if (this.arr[0] < this.arr[1]) {
                this.arr[0] += this.arr[2];
            }
        };
        this.run = function() {
            this.draw();
            this.update();
        };
    };
    var Logo = new logo();
    var scene0 = function() {
        background(4, 14, 69);
        drawStars();
        drawClouds();
        for (var i = 0; i < firefliesBack.length; i++) {
            firefliesBack[i].display();
            firefliesBack[i].update();
        }
        Logo.run();
        drawFireflies();
        
        if (Logo.arr[0] >= Logo.arr[1]) {
        if (Logo.arr[3] < 255) {
                fill(0, 0, 0, Logo.arr[3]);
                rect(width/2, height/2, width, height);
                Logo.arr[3] += 5;
            } else {
                scene = 1;
            }
        }
    };
    
    
    
var levelFunction = function() {
    this.levelColors = [color(43, 149, 230), color(214, 43, 214)];
    this.level = 0;
    this.walls = [];
    this.numberValue = 0;
    this.playerSpawn = [200, 200];
    this.spawningPoints = [];
    
    this.setPlayer = function(x, y) {
        this.playerSpawn[0] = x;
        this.playerSpawn[1] = y;
        plr[0] = x;
        plr[1] = y;
    };
    this.addWall = function(arr) {
        this.walls.push(arr);
    };
    this.startOfLevels = function() {
        this.numberValue = 0;
        this.walls.push([0, -20, 110, 30]);
        this.walls.push([200, -20, 190, 30]);
        this.walls.push([490, -20, 110, 30]);
        this.walls.push([0, 591, 110, 30]);
        this.walls.push([200, 591, 190, 30]);
        this.walls.push([490, 591, 110, 30]);
        this.walls.push([-40, 10, 50, 115]);
        this.walls.push([-40, 200, 50, 195]);
        this.walls.push([-40, 490, 50, 115]);
        this.walls.push([590, 10, 50, 115]);
        this.walls.push([590, 200, 50, 195]);
        this.walls.push([590, 490, 50, 115]);
    };
    
    this.level0 = function() {
        this.addWall([50, 75, 140, 20]);
        this.addWall([410, 75, 140, 20]);
        this.addWall([290, 110, 20, 130]);
        this.addWall([110, 300, 390, 20]);
        this.addWall([80, 110, 100, 50]);
        this.addWall([420, 110, 100, 50]);
        for (var i = 0; i < 3; i++) {
            this.addWall([150 + i * 30, 325 + i * 25, 305 - i * 60, 20]);
            this.addWall([80 + i * 30, 410 + i * 30, 20, 20]);
            this.addWall([510 - i * 30, 410 + i * 30, 20, 20]);
        }
        
        this.setPlayer(30, 20);
        
    };
        
    this.makeLevel = function() {
        this.walls = [];
        this.startOfLevels();
        
        switch(this.level) {
            case 0: this.level0(); break;
        }
    };
    this.makeLevel();
        
        
    this.drawWalls = function() {
        background(0, 0, 0);
        rectMode(CORNER);
        noStroke();
        fill(this.levelColors[this.level]);
        for (var w=this.walls.length; w--;){
            rect.apply(null, this.walls[w]);
        }
        rectMode(CENTER);
    };
        
    this.draw = function() {
        this.drawWalls();
    };
        
    this.update = function() {
        this.sleep = "Good Idea";
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var board = new levelFunction();





var drawPlayer = function(){
    pushMatrix();
    translate(plr[0], plr[1]);
    rectMode(CORNER);
    stroke(0);
    fill(128, 0, 192);
    rect(0, 0, plr[2], plr[3], plr[4]);
    rectMode(CENTER);
    popMatrix();
};




// ****    GAME LOGIC

var intersectRect = function(a, b){
    // returns rectangle intersect  [l, t, w, h]    
    var lft = (a[0] > b[0]) ? a[0] : b[0];
    var top = (a[1] > b[1]) ? a[1] : b[1];
    var rgt = ((a[0]+a[2]) < (b[0]+b[2])) ? a[0]+a[2] : b[0]+b[2];
    var btm = ((a[1]+a[3]) < (b[1]+b[3])) ? a[1]+a[3] : b[1]+b[3];
    if (lft<rgt && top<btm){
        return [lft, top, rgt-lft, btm-top];
    }
};

var plrMove = function(){
    // next move position
    var nxt = [plr[0]+dir[0], plr[1]+dir[1], plr[2], plr[3]];
    var usr = [dir[0], dir[1]];
    // test each wall
    for (var w=board.walls.length - 1; w >= 0;  w--){

        var wal = board.walls[w];
        var mov = intersectRect(nxt, wal);

        // if next move intersects wall (move plr to wall)
        if (mov){
            // left-right check
            if (mov[2] < mov[3]){
                // left side ?
                if (mov[0] === wal[0]){
                    plr[0] = wal[0] - plr[2];
                // else right    
                }else{
                    plr[0] = wal[0] + wal[2];
                }
                // stop L/R move
                usr[0] = 0;
            // up-down check
            }else if (mov[2] > mov[3]){
                // top side ? 
                if (mov[1] === wal[1]){
                    plr[1] = wal[1] - plr[3];
                // else bottom
                }else{
                    plr[1] = wal[1] + wal[3];
                }
                // stop U/D move
                usr[1] = 0;
            // exactly diagonal
            }else{
                // stop diagonal move
                if (mov[2]>speed || mov[3]>speed){
                    usr[0]=-usr[0];
                    usr[1]=-usr[1];
                }
                
            }
        }
    }
    // do move
    plr[0] += usr[0];
    plr[1] += usr[1];
    if (plr[0] < -plr[2]) {plr[0] = width;}
    else if (plr[0] > width + plr[2]) {plr[0] = -plr[2]/2;}
    
    if (plr[1] < -plr[3]) {plr[1] = height;}
    else if (plr[1] > height + plr[3]) {plr[1] = -plr[3]/2;}
    
};
var countDown = [300];
countDown[0] = 0; // remove this
var treat = function(p, t) {
    this.p = p;
    this.t = t;
    this.types = ["Digit"];
    this.typePoints = [100];
    this.growth = [0, 20, 1];
    this.points = false;
    this.dead = false;
    this.digit = 0;
    this.onContact = function() {
        
    };
    if (this.t === 0) {
        this.digit = board.numberValue;
        this.onContact = function() {this.points = true;};
    }
    this.addPoints = function() {
        this.dead = true;
    };
    this.drawPoints = function() {
        fill(255, 255, 255, 270 - this.growth[0] / this.growth[1] * 255);
        textSize(15);
        text(this.typePoints[this.t], 0, 0 - this.growth[0]);
        
        for (var i = 0; i < 8; i++) {
            pushMatrix();
            translate(0, 0 - this.growth[0]);
            rotate(45 * i);
            rect(20 + this.growth[0], 0, 
            10 - this.growth[0] * 0.5, 2);
            popMatrix();
        }
        if (this.growth[0] < this.growth[1]) {
            this.growth[0] += this.growth[2];
        } else {
            this.addPoints();
        }
        
    };
    this.type0Draw = function() {
        fill(255, 255, 255);
        rect(0, 0, 30, 30);
        fill(255, 0, 0);
        textSize(15);
        text(this.digit, 0, 0);
    };
    this.type1Draw = function() {
        
    };
    
    this.draw = function() {
        pushMatrix();
        translate(p[0], p[1]);
        if (this.points === false) {
            if (this.t === 0) {this.type0Draw();}
            else if (this.t === 1) {this.type0Draw();}
        } else {
            this.drawPoints();
        }
        popMatrix();
    };
    this.update = function() {
        if (this.points === false) {
        if (dist(this.p[0], this.p[1], plr[0], plr[1]) < 50) {
            this.onContact();
        }
        }
    };
    this.run = function() {
        this.draw ();
        this.update();
    };
};
var goodies = function() {
    this.basket = [];
    this.addTreat = function(p, t) {
        this.basket.push(new treat(p, t));
    };
    this.addTreat([100, 200], 0);
    this.run = function() {
        for (var i = this.basket.length-1; i >= 0; i--) {
            this.basket[i].run();
            if (this.basket[i].dead) {this.basket.splice(i,1);}
        }
    };
};
//var treats = new goodies();

var drawGame = function(){
    
    if (countDown[0] <= 0) {
        
    
    plrMove();
    board.draw();
    
    drawPlayer();
    } else {
        
        countDown[0]--;
        board.draw();
        drawPlayer();
        fill(0, 0, 0, 140);
        rect(width * 0.5, height * 0.5, width, height);
        fill(255, 0, 0);
        textSize(70);
        text(floor((countDown[0] + 100)/100), width/2, height/2);
    }
};

// ****    INPUT EVENTS

var keyPressed = function(){
    if (scene === 0) {
        
    } else if (scene === 1) {
        if (keyCode === ENTER || keyCode === RETURN) {
            scene = 2;
        }
    } else if (scene === 2) {
        if (keyCode === UP) {
            scene = 3;
        }
    } else if (scene === 3) {
        switch (keyCode){
        case UP : dir[1] = -speed; break;
        case DOWN : dir[1] = speed; break;
        case LEFT : dir[0] = -speed; break;
        case RIGHT : dir[0] = speed;
        }
    }
};
    
var keyReleased = function(){
    switch (keyCode){
    case LEFT : 
    case RIGHT : dir[0] = 0; break;
    case UP : 
    case DOWN : dir[1] = 0; break;
    }
};


// ****    ANIMATION
    var fadeIn = 255;
    var scene1 = function() {
        background(0, 225, 255);
        fill(255, 0, 0);
        textSize(80);
        text("Title", width/2, 50);
        if (fadeIn > 0) {
            fill(0, 0, 0, fadeIn);
            rect(width/2, height/2, width, height);
            fadeIn--;
        }
    };
    var scene2 = function() {
        background(0, 0, 0);
        
        
    };
    var scene3 = function() {
        background(255, 0, 0);
        drawGame();
    };
} // all scenes

draw = function() {
    if (scene === 0) {scene0();}
    if (scene === 1) {scene1();}
    if (scene === 2) {scene2();}
    if (scene === 3) {scene3();}
};










