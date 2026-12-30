/*
    ===DANGER ZONE===
  by Captain Longtreader
  
    Made for Khantober 2023, Week 2
   
*/

size(600, 600, P2D);

var ww = 62, hh = 95;

angleMode = "degrees";

var scene = "logo", clicked = false, keys = [];

var speed = 2;
var shake = 0;
var fade = 0;

var thumb = false;

var score = 0, high = 0;

var Health = 200;
var Shots = 500;
var Missiles = 10;

//for shop
var turn = 0.4;
var damage = 5;
var shots = Shots;
var missiles = Missiles;
var health = Health;
var weakness = 10;

var Class = 1;

var scale1 = 0, scale2 = 0, fade1 = 300, fade2 = 300;

var Money = 0;

var X = 600;
var X2 = 600;

var level = 1, kills = 0, headCount = 5, runTime = 15, missionTime = 0, missed = 0;

var plane1 = (function(){
        background(0, 0);
            
            var msk = createGraphics(width, height, P2D);
            
            msk.pushMatrix();
            msk.translate(0, 0);
            msk.background(0);
            msk.noStroke();
            msk.rect(25, 31, ww/5, hh-5);
            msk.beginShape();
                msk.vertex(25, 35);
                msk.vertex(22, 43);
                msk.vertex(10, 60);
                msk.vertex(20, 67);
                msk.vertex(25, 85);
            msk.endShape();
            
            msk.pushMatrix();
            msk.translate(60, 0);
            msk.scale(-1.0, 1.0);
            msk.beginShape();
                msk.vertex(25, 35);
                msk.vertex(22, 43);
                msk.vertex(10, 60);
                msk.vertex(20, 67);
                msk.vertex(25, 85);
            msk.endShape();
            msk.popMatrix();
            
            msk.triangle(24, 32, 30, 20, 36, 32);
            
            msk.popMatrix();
            
            msk = msk.get();
            
            var bkg = createGraphics(width, height, P2D);
            
            bkg.fill(110, 110, 110);
            for(var i = 0; i<600; i+=random(0.0, 0.2)){
                bkg.fill(0, 8);
                bkg.noStroke();
                bkg.rect(i, random(0, 600), 50, 20);
            }
    
            bkg = bkg.get();
            bkg.mask(msk);
            
            image(bkg,0,0);
        
            return get();
    })();
function plane(x, y, xs, xy, c){
        noStroke();
        fill(c||48);
        pushMatrix();
    
        translate(-25, -25);
            pushMatrix();
             translate(x, y);
             scale(xs, xy);
             
             noStroke();
             
             rect(25, 31, 10, 45);
             
             pushMatrix();
                 translate(0, 0);
                 beginShape();
                     vertex(26, 35);
                     vertex(22, 43);
                     vertex(10, 60);
                     vertex(20, 67);
                     vertex(26, 82);
                 endShape();
             popMatrix();
            
             pushMatrix();
                 translate(59, 0);
                 scale(-1.0, 1.0);
                 beginShape();
                     vertex(26, 35);
                     vertex(22, 43);
                     vertex(10, 60);
                     vertex(20, 67);
                     vertex(26, 82);
                 endShape();
             popMatrix();
             
             rect(10, 51, 2, 15);
             rect(47, 51, 2, 15);
             
             
             triangle(9, 52, 11, 45, 13, 52);
             triangle(9, 67, 11, 60, 13, 67);
             
             pushMatrix();
             translate(37, 0);
             triangle(9, 52, 11, 45, 13, 52);
             triangle(9, 67, 11, 60, 13, 67);
             popMatrix();
            
             triangle(24, 32, 30, 20, 36, 32);
             
             fill(255);
             stroke(2, 2, 184);
             strokeWeight(2);
             rect(26, 44, 8, 22);
             
             noStroke();
             fill(255, 0, 0);
             rect(29, 45, 2, 20);
             
             fill(2, 2, 184);
             ellipse(30, 55, 16, 16);
             
             pushMatrix();
             translate(10, 40);
             scale(0.1);
                 fill(255);
                 beginShape();
                    vertex(176, 162);
                    vertex(147, 134);
                    vertex(182, 133);
                    vertex(204, 99);
                    vertex(223, 133);
                    vertex(260, 133);
                    vertex(233, 162);
                    vertex(240, 200);
                    vertex(205, 174);
                    vertex(168, 200);
                endShape(CLOSE);
            popMatrix();
            
             popMatrix();
             
             popMatrix();
}

function Trail(x, y, c, o){
    this.x = x;
    this.y = y;
    this.c = c;
    this.o = o||90;
    this.w = 80;
    this.yv = 8;
    this.xv = random(-0.5, 0.5);
}
Trail.prototype.draw = function() {
    noStroke();
    fill(this.c, this.o);
    ellipse(this.x, this.y, this.w, this.w);
    
    this.y+=this.yv;
    this.o-=2;
    this.w-=2.5;
    this.x+=this.xv;
};
var trails = [];

function enemyPlane(x, y, s, c){
    pushMatrix();
        translate(x, y);
        scale(s);
        rectMode(CENTER);
            noStroke();
            fill(c);
            rect(0, 0, 40, 10, 0, 0, 10, 10);
            rect(0, 30, 10, 70);
            rect(0, 40, 60, 10, 10, 10, 0, 0);
            arc(0, 65, 10, 10, 0, 180);
            
            rect(0, 70, 4, 10);
            rect(0, 75, 10+sin(frameCount*66)*4, 2, 10);
            rect(18, 46, 10+sin(frameCount*40)*4, 2, 10);
            rect(-17, 46, 10+sin(frameCount*40)*4, 2, 10);
        rectMode(CORNER);    
    popMatrix();
}
function enemyPlane2(x, y, s){
    pushMatrix();
        translate(x, y);
        scale(s);
        
        noStroke();
        fill(0, 0, 0);
        pushMatrix();
    
        translate(-25, -25);
            
             noStroke();
             
             rect(25, 31, 10, 45);
             
             pushMatrix();
                 translate(0, 0);
                 beginShape();
                     vertex(26, 35);
                     vertex(22, 43);
                     vertex(10, 60);
                     vertex(20, 67);
                     vertex(26, 90);
                 endShape();
             popMatrix();
            
             pushMatrix();
                 translate(59, 0);
                 scale(-1.0, 1.0);
                 beginShape();
                     vertex(26, 35);
                     vertex(22, 43);
                     vertex(10, 60);
                     vertex(20, 67);
                     vertex(26, 90);
                 endShape();
             popMatrix();
             
             //rect(13, 51, 2, 15);
             //rect(47, 51, 2, 15);
             
             pushMatrix();
             translate(4, 0);
             triangle(9, 52, 11, 45, 13, 52);
             triangle(9, 67, 11, 60, 13, 67);
             popMatrix();
             
             pushMatrix();
             translate(33, 0);
             triangle(9, 52, 11, 45, 13, 52);
             triangle(9, 67, 11, 60, 13, 67);
             popMatrix();
            
             triangle(25, 32, 30, 20, 35, 32);
             
             
            
             popMatrix();
             
    popMatrix();
}

function Enemy(x, y, grade){
    this.x = x;
    this.y = y;
    this.xv = 0;
    this.w = 70;
    this.h = 70;
    this.grade = grade;
    this.health = 60;
}
Enemy.prototype.draw = function() {
    noFill();
    stroke(0);
    strokeWeight(2);
    //rect(this.x, this.y, this.w, this.h);
    
    switch(this.grade){
        case 1:
            enemyPlane(this.x+this.w/2, this.y, 1.0, 0);
        break;    
        case 2:
            enemyPlane2(this.x+this.w/1.7, this.y+this.h*1.1, -1.5, 0);
        break; 
        case 3:
            enemyPlane(this.x+this.w/2, this.y, 1.0, 100);
        break;    
    }
};
var enemies = [];

function Bullet(x, y, damage){
    this.x = x;
    this.y = y;
    this.d = damage;
    this.g = 0.1;
    this.yv = 0;
    
    this.Trail = function(xx, yy){
        this.x = xx;
        this.y = yy;
        this.w = 10;
        this.o = 200;
        this.xv = 0;
        this.yv = random(speed+1, speed+3);
        
        this.draw = function() {
            noStroke();
            fill(255, 183, 0, this.o);
            ellipse(this.x, this.y, this.w, this.w);
            
            this.x+=this.xv;
            this.y+=this.yv;
            this.o-=2;
            this.w-=0.5;
        };
    };
    
    this.trail = [];
}
Bullet.prototype.draw = function() {
    switch(this.d){
        case 1:
            this.xv = random(-1.5, 1.5);
            this.x+=this.xv;
            fill(255, 149, 0, 90);
            noStroke();
            triangle(this.x-this.w/2, this.y, this.x, this.y+150, this.x+this.w/2, this.y);
            
            fill(0);
            ellipse(this.x, this.y, this.w, this.w);
            
            this.yv = 13;
            this.w = 4;
        break;
        
        case 2:
            this.trail.push(new this.Trail(this.x, this.y+this.w/2));
            for(var i = this.trail.length-1; i>-1; i--){
                this.trail[i].draw();
                
                if(this.trail[i].o<0||this.trail[i].w<0){
                    this.trail.splice(i, 1);
                }
            }
            fill(255, 149, 0, 90);
            //triangle(this.x-this.w/2, this.y+this.w, this.x, this.y+150, this.x+this.w/2, this.y+this.w);
        
            fill(0);
            noStroke();
            rect(this.x-this.w/2, this.y-this.w, this.w, this.w*2);
            triangle(this.x-this.w/2, (this.y-this.w)+1, this.x, this.y-this.w*2.0, this.x+this.w/2, (this.y-this.w)+1); 
            
            pushMatrix();
            translate(-this.w/2.5, this.w+8);
            triangle(this.x-this.w/2, (this.y-this.w)+5, this.x, this.y-this.w*2.0, this.x+this.w/2, (this.y-this.w)+1); 
            popMatrix();
            
            pushMatrix();
            translate(this.w/2.5, this.w+8);
            triangle(this.x-this.w/2, (this.y-this.w)+1, this.x, this.y-this.w*2.0, this.x+this.w/2, (this.y-this.w)+5); 
            popMatrix();
            
            //this.yv = 1.0;
            this.w = 10;
            this.yv+=this.g;
            for(var i = 0; i<enemies.length; i++){
                
                if(this.y>enemies[i].y){
                    this.x = lerp(this.x, enemies[i].x+enemies[i].w/2, 0.04);
                }
            }
            if(this.x<0){
                this.x = 500;
            }
            if(this.x>500){
                this.x = 0;
            }
        break;    
        
        case 3:
            fill(255, 149, 0, 90);
            noStroke();
            triangle(this.x-this.w/2, this.y, this.x, this.y-150, this.x+this.w/2, this.y);
            
            fill(0);
            ellipse(this.x, this.y, this.w, this.w);
            
            this.yv = -15;
            this.w = 4;
            
            if(this.y>700){
                this.live = false;
            }
        break;
    }
    this.y-=this.yv;
    
};
var bullets = [];
var bullets2 = [];

function Explo(x, y, c, w){
    this.x = x;
    this.y = y;
    this.w = w||random(5, 38);
    this.o = 100;
    this.c = c||color(89, 89, 89);
}
Explo.prototype.draw = function() {
    noStroke();
    fill(this.c, this.o);
    ellipse(this.x, this.y, this.w, this.w);
};
Explo.prototype.run = function(){
    this.o-=2;
    
    this.draw();
    
    this.y+=speed+1;
};
var explo = [];
    
function Player(x, y){
    this.x = x;
    this.y = y;
    this.w = ww;
    this.h = hh;
    this.xv = 0;
    this.r = 0;
    this.shotTime = 0;
    this.missile = 0;
    this.s = 1.5;
}
Player.prototype.draw = function() {
    
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);

    popMatrix();
    
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    
    stroke(0);
    noFill();
    //rect(0, 0, this.w, this.h);
    
    
    
    
    plane(12, 0, this.s);
    popMatrix();
};
Player.prototype.run = function(){
    if(keys[LEFT]){
        this.xv-=turn;
        this.r-=turn+0.3;
    }
    if(keys[RIGHT]){
        this.xv+=turn;
        this.r+=turn+0.3;
    }
    
    this.x+=this.xv;
    this.xv/=1.1;
    
    //this.xv = constrain(this.xv, -6, 6);
    this.r = lerp(this.r, 0, 0.05);
    //this.r = constrain(this.r, -30, 12);
    
    this.x = constrain(this.x, 0, 450);
    
    if(keys[UP]){
        this.shotTime++;
    }
    
    if(this.shotTime%4===0&&keys[UP]&&shots>0){
        bullets.push(new Bullet(this.x+32, this.y+7, 1));
        shots--;
    }
    
    if(keys[DOWN]&&this.missile<=0&&missiles>0){
        bullets.push(new Bullet(this.x+32, this.y+7, 2));
        this.missile = 500;
        shake = 5;
        missiles--;
    }
    
    if(this.x+this.w<0){
        this.x = 530;
    }
    if(this.x>550){
        this.x = -this.w;
    }
    
    if(this.y<-30){
        this.live = false;
    }
    
    this.missile-=6;
    
    this.missile = constrain(this.missile, 0, 500);
};
Player.prototype.shot = function(col){
    if(col.x>this.x&&col.x<this.x+this.w&&col.y>this.y&&col.y<this.y+this.h){
        for(var i = 0; i<17; i++){
            explo.push(new Explo(random(col.x-15, col.x+15)+7, random(col.y-7, col.y+7)+7, color(255, 111, 0)));
            explo.push(new Explo(random(col.x-15, col.x+15), random(col.y-15, col.y+15), color(87, 87, 87)));
        }
        
        health-=weakness;
        shake = 12;
        
        col.live = false;
    }
};
Player.prototype.crash = function(col){
if(this.x+this.w>col.x&&this.x<col.x+col.w&&this.y+15<col.y+col.h&&this.y+this.h>col.y){
    for(var i = 0; i<11; i++){
            explo.push(new Explo(random(this.x-this.w, this.x+this.w), random(this.y-this.h/2, this.y+this.h), color(255, 111, 0)));
            explo.push(new Explo(random(this.x-this.w, this.x+this.w), random(this.y-this.h/2, this.y+this.h), color(87, 87, 87)));
        }
        //col.live = false;
    health = 0;
    shake = 25;
}
};
var player = new Player(225, 450);

var money = 0;

function Pieces(x, y){
    this.x = x;
    this.y = y;
    this.w = random(4, 15);
    this.xv = random(-5, 5);
    this.yv = random(speed-1, speed+1);
}
Pieces.prototype.draw = function() {
    noStroke();
    fill(54, 54, 54);
    rect(this.x, this.y, this.w, this.w);
};
Pieces.prototype.run = function(){
    this.draw();
    
    this.x+=this.xv;
    this.y+=this.yv;
    this.w-=0.1;
    this.xv = lerp(this.xv, 0, 0.04);
};
var pieces = [];

Enemy.prototype.run = function(){
   
    switch(this.grade){
        case 1:
            if(frameCount%35===0){
                bullets2.push(new Bullet(this.x+this.w/2, this.y+this.h/1.1, 3));
            }
            
            for(var i = 0; i<bullets.length; i++){
                if(bullets.length>0){
                    if(bullets[i].x>this.x&&bullets[i].x<this.x+this.w/2){
                        this.xv = lerp(this.xv, 8, 0.08);
                    }
                    else if(bullets[i].x>this.x+this.w/2&&bullets[i].x<this.x+this.w){
                        this.xv = lerp(this.xv, -8, 0.08);
                    }
                    else{
                        this.xv = 0;
                    }
                }
            }
            
            
            
            this.yv = speed+0.5;
            
            this.weakness = 5;
    break;
    
    case 2:
        if(this.y>20){
            if(frameCount%5===0){
                    bullets2.push(new Bullet(this.x+this.w/2, this.y+this.h/1.1, 3));
            }
        }
        
            if(player.x<this.x+5){
                this.xv = lerp(this.xv, -3, 0.1);
            }
            if(player.x>this.x){
                this.xv = lerp(this.xv, 3, 0.1);
            }
            
            
            this.yv = speed-1;
            this.weakness = 0;
            
            if(this.x+this.w<0){
                this.x = 500;
            }
            if(this.x>500){
                this.x = -this.w;
            }
    break;    
    
    case 3:
        for(var i = 0; i<bullets.length; i++){
                if(bullets.length>0){
                    if(bullets[i].x>this.x&&bullets[i].x<this.x+this.w/2){
                        this.xv = lerp(this.xv, 11, 0.2);
                    }
                    else if(bullets[i].x>this.x+this.w/2&&bullets[i].x<this.x+this.w){
                        this.xv = lerp(this.xv, -11, 0.2);
                    }
                    else{
                        this.xv = 0;
                    }
                }
            }
            
            this.yv = speed+1;
            
            this.weakness = 10;
    break;    
    
    }
    this.x+=this.xv;
    this.y+=this.yv;
    
    if(this.y>600){
        
    }
    
    this.x = constrain(this.x, 0, 450);
   
    if(this.y>610){
        missed++;
        this.live = false;
    }
    
    if(this.health<=0){
        money+=50;
        shake = 25;
        score+=25;
        fade = 255;
        for(var i = 0; i<50; i++){
            explo.push(new Explo(random(this.x-35, this.x+35)+7, random(this.y-37, this.y+37)+7, color(255, 111, 0)));
            explo.push(new Explo(random(this.x-35, this.x+35), random(this.y-35, this.y+35), color(87, 87, 87)));
        }
        kills++;
        this.live = false;
    }
    
    //this.x = constrain(this.x, 35, 450);
};
Enemy.prototype.shot = function(col){
if(col.x>this.x&&col.x<this.x+this.w&&col.y>this.y&&col.y<this.y+this.h){
        for(var i = 0; i<17; i++){
            explo.push(new Explo(random(col.x-15, col.x+15)+7, random(col.y-7, col.y+7)+7, color(255, 111, 0)));
            explo.push(new Explo(random(col.x-15, col.x+15), random(col.y-15, col.y+15), color(87, 87, 87)));
        }
        
        if(col.d===1){
            this.health-=this.weakness+damage;
            shake = 5;
        }
        if(col.d===2){
            for(var i = 0; i<20; i++){
                pieces.push(new Pieces(random(col.x-15, col.x+15), random(col.y-15, col.y+15)));
            }
            this.health = 0;
            shake = 15;
        }
        
        
        col.live = false;
    }
};


var plain = (function(){
    for(var i = -3; i<31; i++){
        for(var j = -4; j<31; j++){
            noStroke();
            fill(15, noise(i/4, j/4)*364, noise(i/4, j/4)*65);
            rect(i*45, j*50, 80, 80);
        }
    }
        
    return get();
})();

function Ground(y){
    this.y = y;
    
    this.draw = function() {
        image(plain, 0, this.y, width, height);
        
        this.y+=speed;
    };
}
var ground = [];

function cloud2(x, y, s){
    pushMatrix();
        translate(x, y);
        scale(s);
        
        noStroke();
        fill(255, 40);
        
            ellipse(50, 50, 25, 25);
        
    popMatrix();
}

function Cloud(x, y){
    this.x = x;
    this.y = y;
    this.s = random(1, 3);
    this.draw = function() {
        
        cloud2(this.x, this.y, this.s);
        
        this.y+=(speed+6);
    };
}
var clouds = [];

for(var i = 0; i<5; i++){
    ground.push(new Ground(i*-600));
}

function Smoke(x, y){
    this.x = x;
    this.y = y;
    this.w = random(90, 180);
    this.o = 200;
    this.yv = random(-2, -5);
}
Smoke.prototype.draw = function() {
    noStroke();
    fill(100, this.o);
    ellipse(this.x, this.y, this.w, this.w);
    
    this.y+=this.yv;
    this.o-=1;
    this.w-=1;
};
var smoke = [];

//Graphic Functions
//////////////[

function tree2(x, y, s, c){
    pushMatrix();
    translate(x, y);
    scale(s);
    
    noStroke();
    
    fill(0, 100);
    ellipse(-2, 75, 70, 60);
    
    fill(89, 53, 0);
    rect(-10, 0, 17, 95, 5);
    
    fill(c);
    
    ellipse(0, 0, 100, 100);
    
    noStroke();
    
    fill(255, 25);
    ellipse(-5, -6, 84, 83);
    
    popMatrix();
}
function mountain2(x, y, s, c1, c2){
    pushMatrix();
    translate(x, y);
    scale(s);
    fill(c1);
    noStroke();
    
    triangle(-9, 300, 200, 100, 350, 300);
    
    fill(c2);
    triangle(50, 300, 200, 100, 350, 300);
    popMatrix();
}
function clump(x, y, s){
    pushMatrix();
    translate(x, y);
    scale(s);
        tree2(227, 450, 0.1, color(3, 133, 20));
        tree2(237, 452, 0.1, color(3, 133, 20));
        tree2(245, 450, 0.1, color(3, 133, 20));
        tree2(252, 452, 0.1, color(3, 133, 20));
        tree2(213, 450, 0.1, color(3, 133, 20));
        tree2(220, 452, 0.1, color(3, 133, 20));
        tree2(263, 450, 0.13, color(3, 133, 20));
        tree2(273, 452, 0.1, color(3, 133, 20));
    popMatrix();
}
function cloud(x, y, c, s){
    noStroke();
    fill(c);
    pushMatrix();
    translate(x, y);
    scale(s);
    rect(-10, 0, 60, 15, 10);
    ellipse(7, -5, 30, 30);
    ellipse(33, -5, 30, 30);
    
    popMatrix();
}
function mountain1(x, y, sx, sy, c1, c2, c3, c4){
    noStroke();
    
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
   
    fill(c1);
    beginShape();
    
    vertex(0, 400);
    vertex(50, 390);
    vertex(80, 360);
    vertex(120, 350);
    vertex(140, 300);
    vertex(180, 280);
    vertex(193, 270);
    vertex(227, 300);
    vertex(231, 300);
    vertex(235, 301);
    vertex(243, 318);
    vertex(269, 347);
    vertex(330, 400);
    
    endShape();
    
    fill(c2);
    
    beginShape();
    vertex(140, 300);
    vertex(160, 290);
    vertex(175, 282);
    vertex(186, 276);
    vertex(197, 310);
    vertex(197, 316);
    vertex(202, 319);
    vertex(197, 323);
    vertex(195, 328);
    vertex(197, 332);
    vertex(195, 338);
    vertex(191, 342);
    vertex(195, 349);
    vertex(195, 361);
    vertex(192, 369);
    vertex(199, 376);
    vertex(197, 386);
    vertex(195, 390);
    vertex(198, 395);
    vertex(194, 400);
    vertex(131, 349);
    vertex(129, 353);
    vertex(116, 362);
    vertex(106, 379);
    endShape();
    
    fill(c3);
    
    beginShape();
    vertex(212, 288);
    vertex(228, 300);
    vertex(234, 302);
    vertex(239, 310);
    vertex(247, 322);
    vertex(247, 323);
    vertex(262, 338);
    vertex(275, 352);
    vertex(285, 368);
    vertex(293, 368);
    vertex(309, 385);
    vertex(311, 385);
    vertex(318, 390);
    vertex(330, 400);
    vertex(288, 400);
    vertex(273, 386);
    vertex(273, 379);
    vertex(263, 370);
    vertex(268, 358);
    vertex(239, 345);
    vertex(221, 321);
    vertex(208, 313);
    vertex(211, 304);
    //vertex(249, 355);
    endShape();
    
    fill(c4);
    beginShape();
    vertex(0, 400);
    vertex(50, 390);
    vertex(60, 380);
    vertex(67, 380);
    vertex(67, 374);
    vertex(77, 365);
    vertex(81, 360);
    vertex(97, 357);
    vertex(99, 360);
    vertex(109, 360);
    vertex(114, 354);
    vertex(115, 354);
    vertex(111, 365);
    vertex(101, 372);
    vertex(109, 379);
    vertex(128, 386);
    vertex(108, 390);
    vertex(112, 394);
    vertex(94, 400);
    endShape();
    
    
    popMatrix();
}

//]

var bground = (function(){
    //background(255, 255, 255);
    
    pushMatrix();
            scale(6/6);
            
            background(6, 107, 207);

            
            cloud(140, 151, 255, 2.9);
            cloud(459, 151, 255, 2.9);
            
            
            noStroke();
            fill(12, 199, 43);
            rect(-5, 403, 700, 400);
            
            mountain1(-206, -591, 2.2, 2.5, color(77, 75, 75), color(166, 166, 166), color(77, 75, 75), color(166, 166, 166));
            cloud(316, 246, 255, 2.9);
            mountain1(28, -468, 1.9, 2.2, color(161, 161, 161), color(87, 82, 87), color(112, 112, 112), color(71, 70, 71));
            mountain1(245, -190, 2.2, 1.5, color(77, 75, 75), color(166, 166, 166), color(77, 75, 75), color(166, 166, 166));
            cloud(320, 50, 255, 3.1);
            cloud(0, 243, 255, 3.5);
            
            clump(327, 30, 0.9);
            clump(348, 35, 0.9);
            clump(261, 30, 0.9);
            clump(211, 35, 0.9);
            clump(254, -8, 1.0);
            clump(330, -3, 1.0);
            
            clump(330, -3, 1.0);
            clump(127, -8, 1.0);
            clump(208, -5, 1.0);
            clump(301, -3, 1.0);
            clump(179, 2, 1.0);
            clump(254, 2, 1.0);
            clump(257, 17, 1.0);
            clump(325, 24, 1.0);
            clump(325, 22, 1.0);
            clump(309, 10, 1.0);
            clump(0, 0, 1.0);
            
            clump(41, 3, 1.0);
            clump(108, 3, 1.0);
            clump(108, -120, 1.3);
            clump(47, -115, 1.3);
            clump(-28, -115, 1.3);
            clump(131, -107, 1.3);
            clump(203, -107, 1.3);
            clump(215, -139, 1.4);
            clump(135, -137, 1.4);
            clump(135, -212, 1.6);
            clump(178, -212, 1.6);
            
            tree2(102, 482, 2.0, color(1, 115, 17));
            tree2(208, 494, 2.0, color(0, 156, 21));
            
            popMatrix();
            
            filter(BLUR, 2.5);
    
    return get();

})();

var lerps = [300, 500, 600];

//for clouds
var x;

var difficulty = 200;

var lost = 36;

function resetGame(){
    difficulty = 200;
    enemies = [];
    //smoke = [];
    score = 0;
    shake = 0;
    health = Health;
    shots = Shots;
    missiles = Missiles;
    lost = 24;
    player.s = 1.5;
    player.r = 0;
    explo = [];
    player.missile = 0;
    bullets = [];
    bullets2 = [];
    runTime = 15;
    kills = 0;
    X = 9700;
    X2 = 4400;
    missed = 0;
    scale1 = 0;
    scale2 = 0;
    fade1 = 300;
    fade2 = 300;
    player.x = 225;
}

var Trans = {
    run: false, 
    
    speed: 11,
    s: "",
    
    y1: -300, 
    y2: 600
    
    
};
function reset(){
    
    Trans.speed = 8;
    
    Trans.y1 = -299;
    Trans.y2 = 599;
    
}
function trans(){
    noStroke();
    fill(0);
    rect(-100, Trans.y1-10, 800, 310);
    rect(-100, Trans.y2, 800, 400);
    fill(186, 186, 186);
    //rect(-3, Trans.y1+290, 610, 10);
    //rect(-3, Trans.y2, 610, 10);
    if(Trans.y1>=0){
        Trans.speed = -Trans.speed;
        
        for(var i = 0; i<130; i++){
            //parts.push(new System(random(0, 600), 300));
        }
        if(Trans.s==="game"){
                resetGame();
            }
        scene = Trans.s;
        
    }
    
    if(Trans.y1<=-300){
        Trans.speed = 0;
        
    }
    
    Trans.y1+=Trans.speed;
    Trans.y2-=Trans.speed;
    
}
function runTrans(s){
    Trans.s = s;
    reset();
    Trans.run = true;
}

function button(x, y, w, h, txt, ts, s){
    this.txt = txt;
    this.ts = ts;
    this.w2 = 0;
    this.w = w;
    this.h = h;
    this.s = s;
    this.x = x;
    this.y = y;
    this.o = 0;
    
    this.draw = function() {
        rectMode(CORNER);
        noStroke();
        fill(0, 119, 255);
        rect(this.x, this.y, this.w, this.h, 0, 0, 10, 10);
        
        textAlign(CENTER, CENTER);
        
        //fill(255, 255, 255);
        rectMode(CENTER);
        rect(this.x+this.w/2, this.y+this.h*1.1, this.w2/1.25, this.h/16);
        rect(this.x+this.w/2, this.y-this.h*0.1, this.w2, this.h/16);
        
        rectMode(CORNER);
        
        fill(255);
        textSize(this.ts);
        text(this.txt, this.x+this.w/2, this.y+this.h/2);
        
        fill(255, this.o);
        rect(this.x, this.y, this.w, this.h, 0, 0, 10, 10);
        
        if(scene==="menu"){
            this.y = y+lerps[0];
        }
        if(scene==="lose"){
            this.y = y+lerps[2];
        }
        
        if(mouseX>this.x&&mouseX<this.x+this.w&&mouseY>this.y&&mouseY<this.y+this.h){
            this.w2 = lerp(this.w2, this.w, 0.12);
            cursor("Pointer"); 
            
            this.o = lerp(this.o, 185, 0.08);
            
            if(clicked){
                runTrans(this.s);
                trails = [];
                
                if(this.s==="game"){
                    resetGame();
                }
                if(this.txt==="CONTINUE"){
                    level++;
                }
            }
        }
        else{
            this.w2 = lerp(this.w2, 0, 0.16);
            this.o = lerp(this.o, 0, 0.06);
        }
    };
}
var b1 = new button(30, 25, 150, 40, "PLAY", 25, "game");
var b2 = new button(30, 95, 150, 40, "HOW", 25, "how");
var b3 = new button(30, 165, 150, 40, "SHOP", 25, "shop");
var b4 = new button(30, 235, 150, 40, "LEAD", 25, "lead");
var b5 = new button(200, 315, 200, 50, "REPLAY", 30, "game");
var b6 = new button(125, 385, 150, 40, "HOME", 25, "menu");
var b7 = new button(325, 385, 150, 40, "SHOP", 25, "shop");
var b8 = new button(175, 455, 250, 50, "HOME", 35, "menu");
var b9 = new button(125, 170, 350, 50, "CONTINUE", 35, "game");
var b10 = new button(45, 525, 150, 40, "SHOP", 25, "shop");

function terrain(){
    for(var i = 0; i<ground.length; i++){
        ground[i].draw();
        
        if(ground[i].y>600){
            ground[i].y = -2390;
        }
    }
}
function weaponSystem(){
    for(var i = bullets.length-1; i>-1; i--){
        bullets[i].draw();
        
        if(bullets[i].live===false){
            bullets.splice(i, 1);
        }
    }
}
function cloudGen(){
    if(frameCount%30===0){
        for(var i = 0; i<50; i++){
            clouds.push(new Cloud(x+random(-50, 50), -270+random(-50, 50)));
        }
    }
    for(var i = clouds.length-1; i>-1; i--){
        clouds[i].draw();
        
        if(clouds[i].y>600){
            clouds.splice(i, 1);
        }
    }
}
function sideBar(){
    noStroke();
    fill(110, 110, 110);
    rect(510, -5, 600, 700);
    
    noFill();
    stroke(0);
    strokeWeight(4);
    rect(525, 50, 20, Shots/2.5);
    rect(565, 50, 20, Missiles*20.0);
    rect(525, 375, 20, Health);
    
    fill(0, 255, 0);
    rect(565, 375, 20, 200);
    
    noStroke();
    fill(0, 255, 0);
    rectMode(RIGHT);
    rect(527, 52, 16, shots/2.55);
    rect(527, 377, 16, health/1.02);
    rect(567, 52, 16, missiles*19.6);
    
    fill(110, 110, 110);
    rect(567, 377, 16, player.missile/2.5);
    
    textAlign(CENTER, CENTER);
    fill(0);
    textSize(15);
    text("B\nU\nL\nL\nE\nT\nS", 534, 100+Shots/10);
    text("M\nI\nS\nS\nI\nL\nE\nS", 574, 100+(Missiles*5));
    text("S\nH\nI\nE\nL\nD", 534, 475);
    
    textSize(10);
    text("M\nI\nS\nS\nI\nL\nE\n\nR\nE\nL\nO\nA\nD", 574, 474);

    
}
function enemySystem(){
    
    switch(Class){
        case 1:
            if(frameCount%(difficulty)===0){
                enemies.push(new Enemy(random(0, 500), -100, 3));
            }
        break; 
        case 2:
            if(frameCount%(difficulty+150)===0){
                enemies.push(new Enemy(random(0, 500), -100, 1));
            }
        break; 
        case 3:
            if(frameCount%(difficulty+200)===0){
                enemies.push(new Enemy(random(0, 500), -100, 2));
            }
        break; 
        case 4:
            if(frameCount%(difficulty+150)===0){
                enemies.push(new Enemy(random(0, 500), -100, 1));
            }
            if(frameCount%difficulty===0){
                enemies.push(new Enemy(random(0, 500), -100, 3));
            }
        break; 
        case 5:
           if(frameCount%(difficulty+150)===0&&missionTime>=5){
                enemies.push(new Enemy(random(0, 500), -100, 1));
            }
            if(frameCount%difficulty===0){
                enemies.push(new Enemy(random(0, 500), -100, 3));
            }
            if(frameCount%(difficulty+200)===0&&missionTime>13){
                enemies.push(new Enemy(random(0, 500), -100, 2));
            }
        break; 
    }
    
    for(var i = bullets2.length-1; i>-1; i--){
        bullets2[i].draw();
        
        if(bullets2[i].live===false){
            bullets2.splice(i, 1);
        }
    }
    
    for(var i = enemies.length-1; i>-1; i--){
        enemies[i].draw();
        enemies[i].run();
        
        player.crash(enemies[i]);
        
        if(enemies[i].live===false){
            enemies.splice(i, 1);
        }
    }
    
    if(frameCount%75===0){
        score+=5;
    }
    
}
function exploSystem(){
    for(var i = 0; i<bullets2.length; i++){
        player.shot(bullets2[i]);
    }
    for(var i = 0; i<bullets.length; i++){
        for(var d = 0; d<enemies.length; d++){
            enemies[d].shot(bullets[i]);
        }
    }
    for(var i = pieces.length-1; i>0; i--){
        pieces[i].run();
        
        if(pieces[i].w<0){
            pieces.splice(i, 1);
        }
    }
    for(var i = explo.length-1; i>0; i--){
        explo[i].run();
        
        if(explo[i].o<0){
            explo.splice(i, 1);
        }
    }
}
function txtAnimation(){
    pushMatrix();
        translate(250, 100);
        scale(50+sin(frameCount*3)*8);
        rotate(0+sin(frameCount*2)*8);
            textSize(1);
            fill(255, 0, 0, fade);
            text("+ $50", 0, 0);
    popMatrix();
}
function Lost(){
    if(health<=0){
        lost--;
        player.s-=0.02;
        //player.xv = -2;
        player.r +=9;
    }
    if(lost===0){
        runTrans("lose");
        lerps[0] = 300;
        lerps[1] = 500;
        lerps[2] = 600;
    }
}

var title1 = (function(){

    background(0, 0);
            
            var msk = createGraphics(width, height, P2D);
            
            msk.background(0);
            msk.noStroke();
            msk.fill(255, 255, 255);
            msk.textSize(78);
            msk.textAlign(CENTER, CENTER);
            msk.textFont(msk.createFont("Tahoma Bold"));
            msk.text("DANGER ZONE", 300, 300);
            
            msk = msk.get();
            
            var bkg = createGraphics(width, height, P2D);
        
            bkg.textSize(78);
            bkg.textAlign(CENTER, CENTER);
            bkg.textFont(bkg.createFont("Tahoma Bold"));
            bkg.fill(255, 0, 0);
            bkg.text("DANGER ZONE", 300, 300);
            
            bkg.randomSeed(11);
            
            for(var i = 0; i<600; i+=random(0.1, 0.9)){
                bkg.fill(38, 38, 38, 50);
                bkg.noStroke();
                bkg.rect(i, random(0, 554), 50, 20);
            }
    
        
            bkg = bkg.get();
            bkg.mask(msk);
            
            image(bkg,0,0);
        
            return get();

})();
var title2 = (function(){

    background(0, 0);
            
            var msk = createGraphics(width, height, P2D);
            
            msk.background(0);
            msk.noStroke();
            msk.fill(255, 255, 255);
            msk.textSize(70);
            msk.textAlign(CENTER, CENTER);
            msk.textFont(msk.createFont("Trebuchet MS Bold"));
            msk.text("DANGER", 300, 300);
            msk.text("ZONE", 300, 360);
            
            msk = msk.get();
            
            var bkg = createGraphics(width, height, P2D);
        
            bkg.textSize(70);
            bkg.textAlign(CENTER, CENTER);
            bkg.textFont(bkg.createFont("Trebuchet MS Bold"));
            bkg.fill(255, 0, 0);
            bkg.text("DANGER", 300, 304);
            bkg.text("ZONE", 300, 364);
            
            bkg.randomSeed(11);
            
            for(var i = 0; i<600; i+=random(0.1, 0.9)){
                bkg.fill(38, 38, 38, 50);
                bkg.noStroke();
                bkg.rect(i, random(0, 554), 50, 20);
            }
    
        
            bkg = bkg.get();
            bkg.mask(msk);
            
            image(bkg,0,0);
        
            return get();

})();

function Text(txt, x, y, tS, c){
    textFont(createFont("Trebuchet MS Bold"));
    textAlign(CENTER, CENTER);
    fill(c);
    textSize(tS);
    text(txt, x, y);
    
    fill(0, 100);
    textSize(tS);
    
    text(txt, x+tS/19, y+tS/32);
}

//LOGO DATA
//[

var s = 8.3, logoTimer = 0;

var theme = color(224, 155, 7);

//Animated Text
function Txt(startY, endY, msg, x, ts, Space, c){
    this.endY = endY;
    this.startY = startY;
    this.msg = msg;
    this.x = x;
    this.txt = [];
    this.ts = ts;
    this.Space = Space;
    this.TS = 0;
    this.c = c;
    
    for(var i = 0; i<this.msg.length; i++){
        this.txt.push(startY);
        this.space = this.x;
        
    }
    
    this.draw = function() {
        var spacing = this.x;
        for(var i = 0; i<this.msg.length; i++){
            pushMatrix();
            translate(spacing, this.txt[i]);
            
            scale(((this.endY-this.txt[i])/(this.startY-this.endY)*2)+this.TS);
            textSize(12);
            
            fill(this.c);
            
            text(this.msg[i], 0, 0);
            
            
            popMatrix();
            
            spacing += this.Space;
            this.TS = lerp(this.TS, this.ts, 0.013);
        }
    };
    this.run = function(){
        this.draw();
        for(var i = 0; i<this.msg.length; i++){
            if (i === 0){
                    this.txt[0] = lerp(this.txt[0], this.endY, 0.12);
                }
                else if (this.txt[i-1]<this.endY+120){
                    this.txt[i] = lerp(this.txt[i], this.endY, 0.12);
                }
        }
        
        this.done = this.txt[this.txt.length-1] < this.endY + 1;
    
    };
}
var t1 = new Txt(-600, 150, "THORN", 100, 5, 50, color(theme));
var t2 = new Txt(500, 285, "presents...", 130, 2, 16, color(theme));
var t3 = new Txt(500, 185, "Captain Longtreader", 60, 2, 16, color(theme));
var t4 = new Txt(600, 125, "MISSION COMPLETE", 115, 2, 25, color(255, 255, 255));

//Mask
var Boom = (function(){
    background(0, 0);
    
           background(0, 0);
    
            var msk = createGraphics(width, height, P2D);
            
            msk.background(0);
            msk.noStroke();
            msk.fill(255, 255, 255);
            msk.textSize(50);
            msk.textAlign(CENTER, CENTER);
            msk.textFont(msk.createFont("Trebuchet MS Bold"));
            msk.text("SEACLAW", 200, 200);
            
            msk = msk.get();
            
            var bkg = createGraphics(width, height, P2D);
        
            bkg.textSize(50);
            bkg.textAlign(CENTER, CENTER);
            bkg.textFont(bkg.createFont("Trebuchet MS Bold"));
            
            bkg.fill(theme);
            bkg.text("SEACLAW", 200, 200);
            
            for(var i = 0; i<400; i++){
                bkg.fill(0, 10);
                bkg.noStroke();
                bkg.rect(i, random(0, 400), 50, 50);
            }
        
            bkg = bkg.get();
            bkg.mask(msk);
            
            image(bkg,0,0);
    
    return get();
})();


//Explosion Particles
function Particles(x, y){
    this.x = x;
    this.y = y;
    this.w = random(1, 5);
    this.r = random(360);
    this.o = 255;
    this.xv = random(-5, 5);
    this.yv = random(-2, 2);
    
    this.draw = function() {
        rectMode(CENTER);
        
        pushMatrix();
            translate(this.x, this.y);
            rotate(this.r);
            fill(theme, this.o);
            noStroke();
            rect(0, 0, this.w, this.w);
        popMatrix();
        
        rectMode(CORNER);
        
        this.x+=this.xv;
        this.y+=this.yv;
        
        this.o--;
    };
}
var parts = [];

//]

//Shop
//[

function buyButton(x, y, w, h, txt, ts, cost, type){
    this.x = x;
    this.y = y;
    this.w = w;
    this.txt = txt;
    this.ts = ts;
    this.cost = cost;
    this.type = type;
    this.r = 0;
    this.h = h;
    this.w2 = 0;
}
buyButton.prototype.draw = function() {
    noStroke();
    
    rectMode(CENTER);
    fill(255);
    pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        
        rect(0, 0, this.w, this.h);
        
        fill(0, 75);
        rect(0, this.h/4, this.w, this.h/2);
        
        fill(0);
        textSize(this.ts);
        text(this.txt+"\n"+this.cost, 0, 0);
        
        fill(0, 80);
        rect(0, 0, this.w2, this.h);
    popMatrix();
    
    rectMode(CORNER);
};
buyButton.prototype.run = function(){
    this.draw();

    if(mouseX>this.x-this.w/2&&mouseX<this.x+this.w/2&&mouseY>this.y-this.h/2&&mouseY<this.y+this.h/2){
        
        this.w2 = lerp(this.w2, this.w, 0.14);
        
        if(money>=this.cost){
            cursor("Pointer");
        }
        else{
            cursor("Not-Allowed");
        }
        
        if(clicked){
            if(money>=this.cost){
                money-=this.cost;
                this.cost+=250;
                
                switch(this.type){
                    case "turn":
                        turn+=0.1;
                    break;
                    case "shield":
                        weakness/=2;
                    break;
                    case "bullets":
                        Shots+=50;
                    break;
                    case "missiles":
                        Missiles +=5;
                    break;    
                }
            }
        }
    }
    else{
        this.w2 = lerp(this.w2, 0, 0.12);
    }
};
var buy1 = new buyButton(170, 260, 200, 75, "TURN SPEED", 25, 250, "turn");  
var buy2 = new buyButton(440, 260, 200, 75, "SHIELD", 25, 1000, "shield");  
var buy3 = new buyButton(440, 360, 200, 75, "GUNS", 25, 500, "bullets");  
var buy4 = new buyButton(170, 360, 200, 75, "MISSILES", 25, 750, "missiles");  

//]

function complete(){
    image(bground, 0, 0);
    
    fill(0, 190);
    stroke(0);
    strokeWeight(4);
    rect(-100, 100, 800, 50);
    
    noStroke();
    rect(100, 150, 400, 90);
    
    pushMatrix();
        translate(35, 320);
        rotate(-45);
        
        plane(5, 0, 7.0);
        
    popMatrix();
    
    fill(0, 190);
    noStroke();
    rect(30, 270, 180, 600);
    
    fill(255);
    textSize(40);
    text("S T A T S", 120, 310);
    
    textSize(30);
    text("KILLS: " + kills, 120, 370);
    text("TIME: " + missionTime, 120, 420);
    text("MISSED: " + missed, 120, 470);
    
    b10.draw();
    b9.draw();
    
    t4.run();
}
function levelGenerator(){
    switch(level){
        case 1:
            headCount = 5;
            
            Class = 1;
        break;    
        case 2:
            headCount = 5;
            
            Class = 2;
        break;    
        case 3:
            headCount = 5;
            
            Class = 3;
        break;  
        case 4:
            headCount = 5;
            
            Class = 4;
        break;  
        case 5:
            headCount = 10;
            
            Class = 3;
        break;    
        case 6:
            headCount = 15;
            
            Class = 4;
        break;
        case 7:
            headCount = 15;
            
            Class = 5;
        break;   
        case 8:
            headCount = 15;
            
            Class = 3;
        break;   
        case 9:
            headCount = 20;
            
            Class = 5;
        break;    
        case 10:
            headCount = 35;
            
            Class = 5;
        break;    
    }
    
    if(kills>=headCount){
        runTime--;
    }
    if(runTime===0){
        if(level<10){
            runTrans("complete");
        }
        else{
            runTrans("win");
        }
    }
    
    if(frameCount%100===0){
        missionTime++;
    }
    
    fill(0, fade1);
    
    pushMatrix();
        translate(300, 300);
        //rotate(0+sin(frameCount*3)*18);
        scale(scale1);
        textSize(1);
        text("LEVEL  "+level, 0, 0);
    
    popMatrix();
    
    fill(0, fade2);
     pushMatrix();
        translate(300, 300);
        //rotate(0+sin(frameCount*3)*18);
        scale(scale2);
        textSize(1);
        text(headCount+" KILLS" , 0, 0);
    
    popMatrix();
    
    scale1+=3;
    
    fade1-=3;
    
    if(fade1<0){
        scale2+=3;
        fade2-=3;
    }
    
}

//buttons that print links
function links(x, y, w, h, txt, ts, link, H){
    noStroke();
    fill(110);
    rect(x, y, w, h, 0, 10, 0, 10);
    
    fill(255);
    textSize(ts);
    text(txt, x+w/2, y+h/2);
    
    if(mouseX>x&&
        mouseX<x+w&&
        mouseY>y&&
        mouseY<y+h){
        
        fill(255, 100);
        rect(x, y, w, h, 0, 10, 0, 10);
        
        h = H;
        
        cursor("Pointer");
        
        if(clicked){
            _clearLogs();
            println(link);
        }
    }
}

function game(){
    background(0, 181, 3);
    
    pushMatrix();
    translate(random(-shake, shake), random(-shake, shake));
        terrain();
    popMatrix();
    
    fill(0, 70);
    textSize(200);
    text(score, 250, 300);
    
    pushMatrix();
    translate(random(-shake, shake), random(-shake, shake));
    
    weaponSystem();
    
    enemySystem();
    
    player.draw();
    
    if(health>0){
        player.run();
    }
    
    exploSystem();
    
    cloudGen();
    
    popMatrix();
    
    x = random(0, 450);
    
    sideBar();
    txtAnimation();
    Lost();
    
    levelGenerator();
    
    
    
}
function menu(){
    image(bground, 0, 0);
    
    pushMatrix();
    translate(random(-shake, shake), random(-shake, shake));
    
    //background(255, 0, 0);
    
    shake = lerp(shake, 2, 0.08);
    
    pushMatrix();
        translate(35, 320);
        rotate(-45);
        trails.push(new Trail(185, lerps[1]+450, color(255, 132, 0)));
    
    for(var i = trails.length-1; i>0; i--){
        trails[i].draw();
        
        if(trails[i].w<0){
            trails.splice(i, 1);
        }
    }
        plane(5, lerps[1], 7.0);
    popMatrix();
    
    lerps[1] = lerp(lerps[1], 0, 0.06);
    
    popMatrix();
    
    fill(0, 160);
    noStroke();
    rect(10, 300, 190, 500, 0, 10, 0, 0);
    
    b1.draw();
    b2.draw();
    b3.draw();
    b4.draw();
    
    fill(0, 160);
    rect(-50, 50, 700, 200);
    
    image(title1, 0, -175);
    
    fill(255);
    textSize(20);
    text("C   A   P   T   A   I   N       L   O   N   G   T   R   E   A   D   E  R", 300, 168);
    
    textSize(30);
    text("HIGHSCORE  "+high, 300, 210);
}
function lose(){
    image(bground, 0, 0);
    
    smoke.push(new Smoke(random(0, 600), 650));
    
    noStroke();
    
    for(var i = smoke.length-1; i>0; i--){
        smoke[i].draw();
        
        if(smoke[i].o<0){
            smoke.splice(i, 1);
        }
    }
    
    
    if(score>high){
        high = score;
    }
    
    fill(0, 150);
    rect(lerps[2], 0, 620, 600);
    
    lerps[2] = lerp(lerps[2], 0, 0.08);
    
    fill(0, 119, 255);
    textSize(50);
    text("MISSION TERMINATED", 300, lerps[2]+200);
    
    textSize(30);
    text("SCORE "+score, 300, lerps[2]+250);
    
    b5.draw();
    b6.draw();
    b7.draw();
}
function lead(){
    image(bground, 0, 0);
    
    noStroke();
    fill(0, 160);
    rect(-5, 50, 700, 500);
    
    Text("LEAD", 300, 145, 80, color(255, 0, 0));
    
    Text("THE MULTIVERSE HERO\nAUGUST BERNING", 300, 240, 25, color(255));
    Text("\n\n\nBeat level 10 to get \nadded to the leaderboard\nSpin-off proof necessary", 300, 370, 15, color(255));
    
    b8.draw();
    
}
function how(){
    image(bground, 0, 0);
    
    noStroke();
    fill(0, 160);
    rect(-5, 50, 700, 500);
    
    Text("HOW", 300, 125, 80, color(255, 0, 0));
    
    Text("Arrow keys to move side to side\nUp arrow to fire guns\nDown arrow to fire missiles\n\nPS:\nMissiles are guided\nBuy upgrades in the shop", 300, 300, 25, color(255));
    
    b8.draw();
}
function shop(){
    image(bground, 0, 0);
    
    noStroke();
    fill(0, 160);
    rect(-5, 50, 700, 500);
    
    Text("SHOP", 300, 125, 80, color(255, 0, 0));
    Text("MONEY "+money, 300, 175, 30, color(255, 0, 0));
    
    b8.draw();
    
    buy1.run();
    buy2.run();
    buy3.run();
    buy4.run();
}
function logo(){
    background(255);
    
    pushMatrix();
    scale(width/400, height/400);
    
    logoTimer++;
    
    if(logoTimer>150){
        t2.run();
    }
    t1.run();
    
    imageMode(CENTER);
    
    if(logoTimer>100){
        pushMatrix();
            translate(330, 360);
            scale(s);
            image(Boom, 0, 0);
        
        
        if(s<4.3&&s>2.3){
            for(var i = 0; i<80; i++){
                parts.push(new Particles(random(30, 470), random(200, 250)));
            }
        }
        
        popMatrix();
        
        if(s>2.3){
            s-=1;
        }
    }
    
    for(var i = parts.length-1; i>-1; i--){
        parts[i].draw();
        if(parts[i].o<0){
            parts.splice(i, 1);
        }
    }
    
    if(logoTimer===290){
        runTrans("menu");
    }
    
    popMatrix();
    
    imageMode(CORNER);
}
function win(){
    image(bground, 0, 0);
    
    Text("VICTORY", 300, 100, 120, color(255, 0, 0));
    Text("M I S S I O N   A C C O M P L I S H E D", 300, 165, 25, 0);
    noStroke();
    fill(0, 120);
    rect(-5, 250, 700, 130);
    
    fill(255);
    textSize(17);
    text("LIKE THIS? CONSIDER SUBSCRIBING:", 300, 270);
    
    textSize(15);
    text("Spin-off now to get on the leaderboard!!!", 300, 580);
    links(100, 302, 400, 50, "HOMEPAGE", 30, "https://www.khanacademy.org/computer-programming/homepage/5745065487974400", 70);
}

function thumbnail(){
    image(bground, 0, 0);
    noStroke();
    fill(0, 190);
    //rect(-5, -5, 700, 700);
    
    translate(-285, 300);
    rotate(-50);
    plane(0, 50, 10.0, 10.0, color(31, 31, 31));
    
    resetMatrix();
    
    fill(0, 200);
    rect(-5, 25, 700, 300);
    
    image(title2, -240, -450, 1100, 1100);
    
    fill(255);
    textSize(40);
    text("C  A  P  T  A  I  N\n\nL  O  N  G  T  R  E  A  D  E  R", 300, 160);
    
    for(var i = 0; i<16; i++){
            explo.push(new Explo(random(0, 600), random(300, 600), color(255, 111, 0)));
            explo.push(new Explo(random(0, 600), random(300, 600), color(87, 87, 87)));
        }
        
        for(var i = explo.length-1; i>0; i--){
            explo[i].run();
            
            if(explo[i].o<0){
                explo.splice(i, 1);
            }
        }
}

function setup(){
    imageMode(CORNER);
    
    cursor();
    
    textAlign(CENTER, CENTER);
    
    textFont(createFont("Trebuchet MS Bold"));
    
    fade-=3;
    
    switch(scene){
        case "game":
            game();
        break;    
        case "menu":
            menu();
        break;    
        case "lose":
            lose();
        break;    
        case "lead":
            lead();
        break;    
        case "how":
            how();
        break;    
        case "shop":
            shop();
        break;    
        case "logo":
            logo();
        break;    
        case "complete":
            complete();
        break;    
        case "win":
            win();
        break;    
    }
    
    if(Trans.run){
        trans();
    }
    
    if(keys[CONTROL]){
        noLoop();
    }
    
    //background(255);
    //image(title1, 0, 0);
    
    if(thumb){
        thumbnail();
    }
    if(keys[90]){
        thumb = true;
    }
    
    shake = lerp(shake, 0, 0.06);
    
    clicked = false;
}

draw = function() {
    setup();
};

function keyPressed(){
    keys[keyCode] = true;
}
function keyReleased(){
    keys[keyCode] = false;
}

function mouseClicked(){
    clicked = true;
}


//I am good, rooster. I'm very good.



