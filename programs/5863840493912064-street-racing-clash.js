//8/22/22, top of the hot list!
//8/24/22, 100 votes! Thanks guys :D
var scene = "mode", clicked = false, keys = [], shake = 0, lose = false, money = 0;

var MODE = "";

var MAX_SPEED = 12;
var CAR_SPAWN = 70;
var ACCEL = 0.1;
var TURN_SPEED = 0.2;
var BRAKE_SPEED = 0.1;

//for hot pursuit
var SHOT_COUNT = 15;
var BLASTER = false;
var GREN_COUNT = 1000;

var score;
var Score = 0;
var high = 0;
var sI = 0;

var ENEMY_SPAWN = 0.7;


function Text(x, y, tS, txt, c){
    textAlign(CENTER, CENTER);
    
    //textFont(createFont("arial Bold"));
    
    fill(0, 100);
    
    textSize(tS);
    
    text(txt, x+1, y+3);
    
    fill(c);
    text(txt, x, y);
}

var trans = {
    x1 : -200,
    x2 : 400,
    s : "",
    run : false,
    speed : 5,
    timer : 0,
    y1: 0,
    y2: 0
};
function reset(){
    trans.y2 = 0;
    trans.x1 = -200;
    trans.x2 = 400;
    trans.y1 = 0;
    trans.timer = 0;
}
function Trans(){
    
    trans.timer++;
    noStroke();
    rectMode(CORNER);
    textAlign(CENTER, CENTER);
    
    fill(0, 0, 0);
    rect(trans.x1, trans.y1, 200, 400);
    rect(trans.x2, trans.y2, 200, 400);
    
    
        trans.x1 = lerp(trans.x1, 0, 0.15);
        trans.x2 = lerp(trans.x2, 200, 0.15);
        
        if(trans.timer===52){
            scene = trans.s;
        }
        
        if(trans.timer>50){
            trans.y2 = lerp(trans.y2, 400, 0.1);
            trans.y1 = lerp(trans.y1, -400, 0.1);
        }
    
    
}
function runTrans(s){
    reset();
    trans.run = true;
    trans.s = s;
}

function button(x, y, w, h, txt, ts, c, s){
    this.x = x;
    this.y = y;
    this.w = w;
    this.txt = txt;
    this.ts = ts;
    this.o = 100;
    this.r = 0;
    this.h = h;
    this.w2 = w;
    this.h2 = h;
    this.c = c;
    this.s = s;
}
button.prototype.draw = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    noStroke();
    
    pushMatrix();
    translate(this.x, this.y);
    //rotate(this.r);
    fill(this.c);
    rect(0, 0, this.w, this.h);
    
    fill(0, 50);
    rect(0, this.h/4, this.w, this.h/2);
    
    fill(0, 50);
    rect(0, 0, this.w2, this.h2);
    
    
    Text(0, 0, this.ts, this.txt, color(255));
    popMatrix();
    
    noStroke();
    
    
    
    if(mouseX>this.x-this.w/2&&mouseX<this.x+this.w/2&&mouseY>this.y-this.h/2&&mouseY<this.y+this.h/2){
        this.o = lerp(this.o, 300, 0.06);
        this.w2 = lerp(this.w2, this.w, 0.1);
        this.h2 = lerp(this.h2, this.h, 0.1);
        cursor("pointer");
        if(clicked){
            runTrans(this.s);
            
            if(this.txt === "Normal"){
                MODE = "Normal";
            }
            if(this.txt==="Hot Pursuit"){
                MODE = "Hot Pursuit";
            }
            
            if(this.txt==="Retry"||this.txt==="Play"){
                //reset2();
            }
        }
    }
    else{
        this.r = lerp(this.r, 0, 0.06);
        this.o = lerp(this.o, 100, 0.06);
        this.w2 = lerp(this.w2, 0, 0.10);
        this.h2 = lerp(this.h2, 0, 0.1);
    }
    
    rectMode(CORNER);
};

var y3 = 25;
var playB = new button(100, 100+y3, 200, 50, "Play", 35, color(4, 214, 0), "play");
var howB = new button(100, 175+y3, 200, 50, "How", 35, color(4, 214, 0), "how");
var leadB = new button(100, 250+y3, 200, 50, "Lead", 35, color(4, 214, 0), "lead");
var shopB = new button(100, 325+y3, 200, 50, "Shop", 35, color(4, 214, 0), "shop");
var homeB = new button(200, 325, 200, 50, "menu", 35, color(0, 141, 212), "menu");
var homeB2 = new button(300, 370, 150, 39, "menu", 30, color(0, 141, 212), "menu");
var Normal = new button(95, 320, 150, 40, "Normal", 30, color(0, 21, 255), "menu");
var Hot = new button(300, 320, 150, 40, "Hot Pursuit", 25, color(0, 21, 255), "menu");

function Explo(x, y, c){
    this.x = x;
    this.y = y;
    this.w = random(10, 60);
    this.c = c;
    this.o = random(150, 250);
}
Explo.prototype.draw = function(){
    noStroke();
    fill(this.c, this.o);
    ellipse(this.x, this.y, this.w, this.w);
    
    this.o-=0.3;
};
var explo = [];

function Smoke(x, y, c){
    this.x = x;
    this.y = y;
    this.w = random(5, 10);
    this.c = c;
    this.xv = random(-0.5, 0.5);
    this.o = 300;
}
Smoke.prototype.draw = function() {
    fill(this.c, this.o);
    noStroke();
    ellipse(this.x, this.y, this.w, this.w);
    this.x+=this.xv;
    this.o-=3;
};
var smoke = [];

function Bullet(x, y, damage){
    this.x = x;
    this.y = y;
    this.yv = -10;
    this.damage = damage;
}
Bullet.prototype.draw = function(){
    fill(0);
    
    if(this.damage===1){
    ellipse(this.x, this.y, 5, 10);
}
else{
   
    ellipse(this.x, this.y, 7, 14);
}
    
    if(this.damage===1){
    this.y-=10;
    }
    else{
        this.y-=4;
    }
    
    if(this.y<-30){
        smoke = [];
        this.live = false;
        
    }
};
var bullets = [];

function Player(x, y){
    this.x = x;
    this.y = y;
    this.rot = 0;
    this.xv = 0;
    this.speed = 0;
    this.r = 0;
    this.health = 400;
    this.shots = 0;
    this.shoot = false;
    this.timer = 0;
}
Player.prototype.draw = function(){
    noStroke();
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    fill(0);
    pushMatrix();
    translate(1,13);
    rotate(this.rot);
    ellipse(0, 0, 6, 12);
    popMatrix();
    
    pushMatrix();
    translate(39, 13);
    rotate(this.rot);
    ellipse(0, 0, 6, 12);
    popMatrix();
    
    pushMatrix();
    translate(1, 67);
    ellipse(0, 0, 6, 12);
    popMatrix();
    
    pushMatrix();
    translate(39, 67);
    ellipse(0, 0, 6, 12);
    popMatrix();
    
    if(MODE==="Hot Pursuit"){
        if(BLASTER===false){
        fill(0);
        rect(-7, 20, 10, 40);
        rect(-9, 10, 5, 50);
        }
        else{
            
        }
    }
    
    
    fill(17, 0, 171);
    rect(0, 0, 40, 80, 8);
    
    fill(0);
    rect(9, 5, 8, 68);
    rect(22, 5.1, 8, 68);
    
    fill(26, 26, 26);
    rect(6, 42, 27, 21);
    
    fill(181, 181, 181);
    quad(6, 42, 6, 58, 4, 62, 4, 37);
    quad(33, 38, 36, 39, 35, 62, 33, 61);
    quad(6, 42, 4, 37, 36, 37, 34, 42);
    quad(4, 62, 6, 57, 34, 57, 35, 62);
    
    fill(28, 28, 28);
    rect(0, 70, 40, 9, 2);
    //arc(35, 74, 20, 7, -90, 90);
    
    if(MODE==="Hot Pursuit"){
        if(BLASTER){
            fill(28, 28, 28);
            rect(13, -20, 13, 70);
            rect(10, -20, 19, 9);
        }
    }
   
    
    popMatrix();
    
    
};
Player.prototype.move = function(){
    this.x+=this.xv;
    if(keys[RIGHT]){
        this.rot = lerp(this.rot, 30, 0.06);
        this.r = lerp(this.r, 10, 0.03);
        this.xv+=TURN_SPEED;
    }
    else if(keys[LEFT]){
        this.rot = lerp(this.rot, -30, 0.06);
        this.r = lerp(this.r, -10, 0.03);
        this.xv-=TURN_SPEED;
    }
    else{
        this.r = lerp(this.r, 0, 0.03);
        this.rot = lerp(this.rot, 0, 0.04);
        this.xv/=1.07;
    }
    
    if(keys[UP]){
        this.y = lerp(this.y, 270, 0.03);
        
        if(this.speed<MAX_SPEED){
        this.speed += ACCEL;
        }
    }
    else if(keys[DOWN]){
        
        if(this.speed>1.1){
            this.speed-=BRAKE_SPEED;
        }
    }
    else{
        this.y = lerp(this.y, 300, 0.02);
        //this.speed = lerp(this.speed, 8, 0.0001);
    }
    
    if(this.x<=0||this.x>=360){
        //this.speed-=3;
        this.xv = -this.xv;
    }
    
    if(MODE==="Hot Pursuit"){
        if(keys[32]&&this.shots<SHOT_COUNT&&!lose&&this.shoot){
            
            this.shots++;
            if(BLASTER===false){
            bullets.push(new Bullet(this.x-3, this.y+3, 1));
            }
            else{
                bullets.push(new Bullet(this.x+22, this.y+-18, 3));
            }
            this.timer = 14;
        }
        
        if(this.timer<0||!keys[32]){
            this.shoot = true;
        }
        else{
            this.shoot = false;
        }
        
        if(BLASTER){
           
        }
        
    }
    this.timer--;
    
    this.xv = constrain(this.xv, -5, 5);
    this.x = constrain(this.x, 0, 360);
};
Player.prototype.crash = function(col){
if(this.x+40>=col.x&&this.x<=col.x+40&&this.y+80>=col.y&&this.y<=col.y+80){
    shake = 25;
    lose = true;
    col.live = false;
    money+=score;
    //this.r = 180;
    
    for(var i = 0; i<30; i++){
        explo.push(new Explo(random(this.x-20, this.x+60), random(this.y-30, this.y+60), color(120, 120, 120)));
    }
    
    for(var i = 0; i<30; i++){
        explo.push(new Explo(random(this.x-20, this.x+60), random(this.y-30, this.y+60), color(255, 77, 0)));
    }
    
    for(var i = 0; i<10; i++){
        explo.push(new Explo(random(this.x-20, this.x+60), random(this.y-30, this.y+60), color(255, 0, 0)));
    }
    
    
}
};

var player = new Player(100, 300);
var menuPlayer = new Player(0, 0);
var shopP = new Player(0, 0);
var modeP = new Player(0, 0);

function Cars(x, y){
    this.x = x;
    this.y = y;
    this.opt = random(0, 2);
    this.c = color(random(100, 255), random(100, 255), random(100, 255));
    //this.speed = player.speed-random(4, 10);
    this.speed = 0;
    this.rot = 0;
    this.xv = random(0.5, 1.5);
    this.live = true;
    this.xv = 0;
    this.mood = "";
    this.health = 3;
    this.c2 = 0;
}
Cars.prototype.draw = function(){
    noStroke();
    fill(0);
    pushMatrix();
    translate(this.x+1, this.y+13);
    rotate(this.rot);
    ellipse(0, 0, 6, 12);
    popMatrix();
    
    pushMatrix();
    translate(this.x+39, this.y+13);
    rotate(this.rot);
    ellipse(0, 0, 6, 12);
    popMatrix();
    
    pushMatrix();
    translate(this.x+1, this.y+67);
    ellipse(0, 0, 6, 12);
    popMatrix();
    
    pushMatrix();
    translate(this.x+39, this.y+67);
    ellipse(0, 0, 6, 12);
    popMatrix();
    
    fill(this.c);
    rect(this.x, this.y, 40, 80, 8);
    
    fill(this.c2);
    rect(this.x+9, this.y+5, 8, 68);
    rect(this.x+22, this.y+5.1, 8, 68);
    
    fill(150, 150, 150);
    rect(this.x+6, this.y+42, 27, 21);
    
    fill(28, 28, 28);
    rect(this.x, this.y+70, 40, 9, 2);
    
    if(MODE==="Hot Pursuit"){
        if(this.mood==="agressive"){
            fill(255, 0, 0);
            rect(this.x+7, this.y+45, 13, 10);
            
            fill(0, 102, 255);
            rect(this.x+20, this.y+45, 13, 10);
            
            this.c = 0;
            this.c2 = 255;
        }
    }
    
};
Cars.prototype.run = function(){
this.draw();

this.y+=this.speed;

    if(MODE==="Hot Pursuit"){
        ENEMY_SPAWN = 1.15;
    }
    //if .opt > 1, aggressive else, non-agressive
    
    if(this.opt<=ENEMY_SPAWN){
        this.mood = "agressive";
    }
    else{
        this.mood = "neutral";
    }
    
    if(this.mood==="agressive"){
        if(this.health<=0){
            score+=50;
        }
        
        if(MODE!=="Hot Pursuit"){
        this.c = color(255, 0, 0);
        }
        
        if(player.x>this.x+40){
            this.x+=0.7;
        }
        if(player.x+40<this.x){
            this.x-=0.7;
        }
        this.speed = player.speed-random(4, 11.5);
    }
    else{
        this.speed = player.speed-random(2, 10);
    }
    
    
    this.x = constrain(this.x, 40, 320);
    
    if(this.y<-200){
        //this.live = false;
    }
};
//shooting in Hot pursuit
Cars.prototype.col=function(col){
    if(col.x+1.5>this.x&&col.x-1.5<this.x+40&&col.y-3<this.y+80&&col.y+3>this.y){
        if(col.damage===3){
        Score+=15;
        }
        else{
            Score+=5;
        }
        
        col.live = false;
        this.speed--;
        this.health-=col.damage;
        smoke = [];
        
        
    }
};

var cars = [];
var car = new Cars(0, 0);

var y = -50, y2 = 403;

function Scroll(){
    stroke(158, 158, 158);
    strokeWeight(20);
    fill(89, 74, 74);
    rect(2, -22, 395, 450);
    
    noStroke();
    fill(255);
    rect(85, y, 20, 50);
    rect(290, y, 20, 50);
    
    rect(190, y2, 20, 50);
    
    
    if(!lose){
    y+=player.speed;
    y2+=player.speed;
    }
    if(y>400){
        y = -50;
    }
    
    if(y2>400){
        y2 = -50;
    }
    
}

var lerps = [400, ];

var message = "YOU CRASHED";

function resetGame(){
    lerps[0] = 400;
    cars = [];
    lose = false;
    y = -50;
    y2 = 403;
    player.x = 100;
    player.y = 200;
    player.speed = 0;
    player.rot = 0;
    player.xv = 0;
    explo = [];
    Score = 0;
    bullets = [];
    sI = 0;
    message = "YOU CRASHED";
    player.shots = 0;
    for(var i = 0; i<cars.length; i++){
        cars[i].health = 3;
    }
    smoke = [];
}

function button2(x, y, w, txt, ts, s){
    this.x = x;
    this.y = y;
    this.w = w;
    this.txt = txt;
    this.ts = ts;
    this.s = s;
    this.l = 0;
    this.r = 360;
}
button2.prototype.draw = function() {
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    noStroke();
    
    fill(255, 128, 0);
    rect(this.x, this.y, this.w, this.w);

    fill(255, 255, 255, 100);
    triangle(this.x+this.w/2, this.y-this.w/2, this.x+this.w/2, this.y+this.w/2, this.x-this.w/2, this.y+this.w/2);
    
    for(var i = 0; i<this.w; i+=5.0){
        fill(200, 17);
        ellipse(this.x, this.y, i, i);
    }
    
    
    fill(0);
    textSize(this.ts);
    
    text(this.txt, this.x, this.y);
    
    noStroke();
    
    fill(0, 100);
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    rect(0, 0, this.l, this.l);
    popMatrix();
    
    if(mouseX>this.x-this.w/2&&mouseX<this.x+this.w/2&&mouseY>this.y-this.w/2&&mouseY<this.y+this.w/2){
        this.l = lerp(this.l, this.w, 0.2);
        this.r = lerp(this.r, 0, 0.2);
        cursor("pointer");
        if(clicked){
            runTrans(this.s);
            
            if(this.txt==="Retry"||this.txt==="Play"){
                resetGame();
            }
        }
    }
    
    else{
        if(this.l>0){
            this.r-=10;
            this.l-=4;
        }
    }
    
};

var b1 = new button2(75, 240, 100, "Home", 32, "menu"), b2 = new button2(200, 240, 100, "Retry", 32, "play"), b3 = new button2(325, 240, 100, "Shop", 32, "shop");

var txt;

function play(){
    scene = "play";
    
    background(122, 111, 105);
    
    score = floor(Score);
    
    if(score>100){
        CAR_SPAWN = 75;
    }
    
    pushMatrix();
    translate(random(-shake, shake), random(-shake, shake));
    
    Scroll();
    
    if(frameCount%CAR_SPAWN===0&&!lose&&cars.length<6){
        cars.push(new Cars(random(5, 395), -80));
    }
    
    if(!lose){
        
        sI++;
        
        if(player.speed>=MAX_SPEED-3){
            Score+=player.speed/200;
        }
        
    for(var i = cars.length-1; i>0; i--){
        cars[i].run();
        player.crash(cars[i]);
        for(var d = 0; d<bullets.length; d++){
            
            if(bullets[d].damage===3){
                
    smoke.push(new Smoke(bullets[d].x, bullets[d].y, color(122, 122, 122)));
    smoke.push(new Smoke(bullets[d].x, bullets[d].y, color(255, 115, 0)));
    smoke.push(new Smoke(bullets[d].x, bullets[d].y, color(255, 0, 0)));
                
                for(var j = smoke.length-1; j>0; j--){
                    smoke[j].draw();
                    
                    if(smoke[j].o<0){
                        smoke.splice(j, 1);
                    }
                }
            }
            bullets[d].draw();
            
            cars[i].col(bullets[d]);
            
            if(bullets[d].live===false||bullets[d].y<-40){
                bullets.splice(d, 1);
            }
        }
        
        if(cars[i].health<=0){
            shake = 25;
            if(cars[i].mood==="neutral"){
                //lose = true;
                //message = "YOU KILLED A CIVILIAN";
            }
            if(cars[i].mood==="agressive"){
                
            }
            for(var d = 0; d<30; d++){
        explo.push(new Explo(random(cars[i].x-20, cars[i].x+60), random(cars[i].y-30, cars[i].y+60), color(120, 120, 120)));
    }
    
    for(var d = 0; d<30; d++){
        explo.push(new Explo(random(cars[i].x-20, cars[i].x+60), random(cars[i].y-30, cars[i].y+60), color(255, 77, 0)));
    }
    
    for(var d = 0; d<10; d++){
        explo.push(new Explo(random(cars[i].x-20, cars[i].x+60), random(cars[i].y-30, cars[i].y+60), color(255, 0, 0)));
    }
        }
        
        if(cars[i].y>700||cars[i].live===false||cars[i].health<=0){
            if(cars[i].mood==="agressive"&&cars[i].health<1){
                score+=100;
            }
            cars.splice(i, 1);
        }
    }
    
    for(var i = explo.length-1; i>0; i--){
        explo[i].draw();
        
        if(!lose){
        explo[i].y+=player.speed;
        }
        
        if(explo[i].o<0){
            explo.splice(i, 1);
        }
    }
    
    
    player.draw();
    
    player.move();
    
    fill(0, 50);
    textSize(100);
    text(score, 200, 200);
    }
    
    
    
    
    for(var i = explo.length-1; i>0; i--){
        explo[i].draw();
        
        if(!lose){
        explo[i].y+=player.speed;
        }
        
        if(explo[i].o<0){
            explo.splice(i, 1);
        }
    }
    
    if(MODE==="Hot Pursuit"){
    if(player.shots>=SHOT_COUNT){
        fill(255, 0, 0);
        textSize(30);
        text("Out of Ammo", 200, 50);
    }
    else{
        fill(255, 0, 0);
        textSize(30);
        text("Shots fired: "+player.shots+"/"+SHOT_COUNT, 200, 50);
    }
    }
    fill(0);
    textSize(25);
    text("Speed: "+txt, 200, 20);
    
    txt = floor(player.speed*10);
    
    shake = lerp(shake, 0, 0.09);
    
    if(player.speed*10>10&&!keys[UP]){
        player.speed-=0.0005;
    }
    popMatrix();
    
    if(lose){
        noStroke();
        fill(0, 200);
        rect(lerps[0], 100, 400, 200);
        
        player.speed = 0;
        
        textSize(35);
        
        fill(255);
        text(message, lerps[0]+200, 120);
        
        textSize(20);
        text("Score: "+ score, lerps[0]+200, 148);
        text("Highscore: "+ high, lerps[0]+200, 170);
        
        
        pushMatrix();
        translate(lerps[0], 0);
        b1.draw();
        b2.draw();
        b3.draw();
        popMatrix();
        
        lerps[0] = lerp(lerps[0], 0, 0.08);
    }
    
    if(score>high){
        high = score;
    }
        
}
function bground(){
    background(135, 135, 135);
    
    if(MODE==="Normal"){
    fill(0, 162, 255);
    triangle(0, 0, 400, 0, 0, 400);
    }
    else{
        fill(51, 51, 51);
    triangle(0, 0, 400, 0, 0, 400);
    }
    noStroke();
    for(var i = 0; i<400; i+=6.0){
        fill(255, 4);
        //ellipse(200, 200, i, i);
    }
    
    pushStyle();
    rectMode(CENTER);
    pushMatrix();
    translate(200, 300);
    rotate(45);
    fill(89, 89, 89);
    rect(0, 0, 250, 800);
    
    for(var i = -259; i<228; i+=160){
        fill(255);
        rect(0, i, 40, 80);
    }
    popMatrix();
    popStyle();
    
    pushMatrix();
    translate(349, 190);
    rotate(45);
    scale(2.0);
    menuPlayer.draw();
    popMatrix();
    
    if(MODE==="Normal"){
    Text(200, 40, 45, "STREET RACING", color(255, 255, 0));
    }
    else{
        Text(200, 30, 45, "STREET RACING", color(255, 0, 0));
        Text(200, 70, 45, "Hot Pursuit", color(0, 15, 179));
    }
}
function menu(){
    scene = "menu";
    bground();
    
    
    fill(0);
    //rect(0, 0, 100, 400);
    
    playB.draw();
    howB.draw();
    leadB.draw();
    shopB.draw();
    
    Text(300, 120, 30, "Highscore: "+high, color(255, 0, 0));
    Text(300, 162, 26, "Top of the HL!", color(0, 0, 0));
}
function how(){
    scene = "how";
    background(255);
    fill(0);
    textSize(24);
    text("Arrow keys to move side to side. Up arrow to accelerate, down arrow to brake. If you're playing Hot Pursuit, Space bar to fire. Earn money and buy more upgrades in the shop. Missiles are highly lethal and can blow up a car upon impact.", 15, -55, 378, 400);
    
    homeB.draw();
}
function lead(){
    scene = "lead";
    background(255);
    fill(0);
    textSize(30);
    if(MODE==="Hot Pursuit"){
    text("Rager Studios - 820\nhey_yall_watch_this - 505\nSamwise - 303\nDipper98 - 254\nbravo bravo - 172", 200, 150);
    }
    else{
        text("SH426 - 273", 200, 200);
    }
    homeB.draw();
}

function button3(x, y, w, maxW, h, maxH, txt, ts, up, c, cost){
    this.x = x;
    this.y = y;
    this.w = w;
    this.txt = txt;
    this.ts = ts;
    this.up = up;
    this.r = 0;
    this.c = c;
    this.originalW = w;
    this.maxW = maxW;
    this.cost = cost;
    this.h = h;
    this.maxH = maxH;
    this.oH = h;
}
button3.prototype.draw = function() {
    rectMode(CENTER);
    fill(this.c);
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    rect(0, 0, this.w, this.h);
    
    fill(0, 40);
    rect(this.w/4, 0, this.w/2, this.h);
    
    fill(255);
    textSize(this.ts);
    text(this.txt + "\n" +"cost: "+this.cost, 0, 0);
    popMatrix();
    
    if(mouseX>this.x-this.w/2&&mouseX<this.x+this.w/2&&mouseY>this.y-this.h/2&&mouseY<this.y+this.h/2){
        this.r = lerp(this.r, 720, 0.1);
        this.w = lerp(this.w, this.maxW, 0.08);
        this.h = lerp(this.h, this.maxH, 0.08);
        if(money>=this.cost){
            cursor("pointer");
        }
        else{
            cursor("not-allowed");
        }
        
        if(clicked&&money>=this.cost){
            money-=this.cost;
            this.cost+=50;
            
            switch(this.up){
                case "max":
                    MAX_SPEED+=1;
                break;    
                case "accel":
                    ACCEL+=0.1;
                break;    
                case "turn":
                    TURN_SPEED+=0.1;
                break;    
                case "brake":
                    BRAKE_SPEED+=0.05;
                break;   
                
                case "shot":
                    SHOT_COUNT+=10;
                break;    
                case "blaster":
                    SHOT_COUNT = 10;
                    BLASTER = true;
                break;   
                  
                
            }
        }
    }
    else{
        this.w = lerp(this.w, this.originalW, 0.08);
        this.r = lerp(this.r, 0, 0.1);
        this.h = lerp(this.h, this.oH, 0.1);
    }
    
    rectMode(CORNER);
};

var accelB = new button3(110, 120,  140, 160, 70, 100, "Acceleration", 22, "accel", color(0, 149, 255), 400);
var maxB = new button3(290, 120, 130, 160, 70, 100, "Max Speed", 22, "max", color(0, 149, 255), 300);
var turnB = new button3(290, 210, 130, 160, 70, 100, "Turn Speed", 22, "turn", color(0, 149, 255), 300);
var brakeB = new button3(110, 210, 130, 160, 70, 100, "Brake Speed", 22, "brake", color(0, 149, 255), 400);

var X = 110;

//Hot Pursuit Buttons
var shotB = new button3(110, 300, 130, 160, 70, 100, "More Shots", 22, "shot", color(255, 0, 0), 400);
var blasterB = new button3(290, 300, 130, 160, 70, 100, "Missile", 22, "blaster", color(255, 0, 0), 1000);

var turnText = TURN_SPEED;

function shop(){
    scene = "shop";
    
    background(255);
    
    fill(0);
    textSize(50);
    text("SHOP", 200, 35);
    
    if(MODE==="Normal"){
    
    accelB.draw();
    maxB.draw();
    turnB.draw();
    brakeB.draw();
    
    pushMatrix();
    translate(310, 271);
    scale(1.3);
    rotate(90);
    shopP.draw();
    popMatrix();
    
    fill(0);
    pushStyle();
    textSize(15);
    textAlign(RIGHT, TOP);
    text("Acceleration: "+ACCEL, 175, 265);
    text("Max Speed: "+MAX_SPEED*10, 195, 280);
    text("Brake Speed: "+BRAKE_SPEED, 197, 295);
    text("Turn Speed: "+turnText, 175, 310);
    popStyle();
    }
    
    else{
        if(BLASTER===false){
        blasterB.draw();
        }
        else{
            X = 200;
        }
        accelB.draw();
    maxB.draw();
    turnB.draw();
    brakeB.draw();
        shotB.draw();
    }
    
    textSize(30);
    fill(0);
    text("Money: "+money, 120, 370);
    
    homeB2.draw();
}

var info = {
    x:415,
    y : 200,
    timer : 0,
    fade:0,
    rotate:-90,
    large : 1000
};

function Trail(x, y){
    this.x = x;
    this.y = y;
    this.yv = random(-2, 2);
    this.o = random(200, 300);
    this.w = random(20, 30);
}
Trail.prototype.draw = function() {
    noStroke();
    fill(0, this.o);
    ellipse(this.x, this.y, this.w, this.w);
    
    this.y+=this.yv;
    this.o-=0.6;
    this.w++;
};
var trails = [];

function Effect(x, y, w){
    this.x = x;
    this.y = y;
    this.w = w;
    this.rot = 0;
    this.xs = random(-4, 4);
    this.ys = random(-4, 4);
}
Effect.prototype.draw = function() {
    noStroke();
    fill(255, 0, 0, 100);
    rectMode(CENTER);
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.rot);
    rect(0, 0, this.w, this.w);
    popMatrix();
    rectMode(CORNER);
};
Effect.prototype.update = function(){
this.draw();

this.x+=this.xs;
this.y+=this.ys;
this.rot+=(this.xs*this.ys)*8;

this.w-=0.1;
};
var e = [];

var ww = 0, pick = "Please Choose Game Mode", t = 0, Y = 400, Y2 = 800;

function mode(){
    scene = "mode";   
    background(82, 82, 82);
    
    fill(255);
    textSize(50);
    textFont(createFont("Trebuchet MS Bold"));
    
    if(info.timer>350){
    Text(200, 50, 45, "STREET RACING", color(255, 0, 0));
    }
    
    for(var i = trails.length-1; i>0; i--){
        trails[i].draw();
        
        if(trails[i].o<0){
            trails.splice(i, 1);
        }
    }
    
    pushMatrix();
    translate(info.x, info.y);
    rotate(info.rotate);
    
    modeP.draw();
    popMatrix();
    
    if(info.timer<170){
        trails.push(new Trail(info.x+80, info.y-20));
    }
    
    if(info.x>0){
    
    info.x-=3;
    }
    else{
        info.rotate = lerp(info.rotate, 0, 0.03);
    }
    
    if(info.timer>230){
        info.y-=5;
        info.fade++;
    }
    
    if(info.timer>500){
        pushMatrix();
        translate(200, 110);
        scale(info.large);
        rotate(0);
        textSize(1);
        fill(0, 0, 0);
        text("CLASH", 0, 0);
        popMatrix();
        
        if(info.large>100){
        info.large-=5;
        }
        if(info.large===105){
            for(var i = 0; i<200; i++){
                e.push(new Effect(random(50, 350), 120, random(15, 55)));
            }
        }
    }
    
    for(var i = e.length-1; i>0; i--){
        e[i].update();
        if(e[i].w<0){
            e.splice(i, 1);
            }
        }
    
    info.timer++;
    
    if(info.timer>750){
        ww = lerp(ww, 106, 0.1);
    }
    
    fill(0);
    pushStyle();
    rectMode(CENTER);
    rect(200, 170, ww, 3);
    popStyle();
    
    fill(0);
    textSize(20);
    text(pick.substring(0, t), 200, 250);
    
    if(info.timer>880){
    t+=0.3;
    }
    
    if(info.timer>1000){
        pushMatrix();
        translate(0, Y);
        Normal.draw();
        popMatrix();
        Y = lerp(Y, 0, 0.06);
        
        pushMatrix();
        translate(0, Y2);
        Hot.draw();
        popMatrix();
        Y2 = lerp(Y2, 0, 0.06);
    }
    
    
}

draw = function() {
    cursor("default");
    textFont(createFont("Trebuchet MS Bold"));
    textAlign(CENTER, CENTER);
    switch(scene){
        case "play":
            play();
        break;    
        case "menu":
            menu();
        break;    
        case "how":
            how();
        break;    
        case "lead":
            lead();
        break;    
        case "shop":
            shop();
        break;    
        case "mode":
            mode();
        break;    
    }
    clicked = false;
    if(trans.run){
        Trans();
    }
};

mouseReleased = function(){
  clicked = true;  
};
keyPressed = function(){
keys[keyCode] = true;
};
keyReleased = function(){
keys[keyCode] = false;
};
