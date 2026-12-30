//background
//[
function planet(x, y, s, c, r){
pushMatrix();
    translate(x, y);
    scale(s);
    rotate(x/4);
   
    for(var i = 0; i<120; i+=1.0){
        noStroke();
        fill(c, 30);
        ellipse(0, 0, i, i);
        
    }

stroke (c);
for (var x = 0; x <134; x += 0.6) {
    fill (16, 34, 59, 6);
    ellipse (0, 0, x, x);
}
    if(r===0){
    for(var i = -15; i<15; i+=5.1){
    stroke(219, 217, 215, 50);
    noFill();
    strokeWeight(1.5);
    arc(0, i, 200, 8, -47, 231);
    }
    }
    popMatrix();
    
    noStroke();
}    

function Star(x, y){
    this.x = x;
    this.y = y;
    this.w = random(1, 6);
}
Star.prototype.draw = function() {
    noStroke();
    for(var i = 0; i<this.w; i+=0.2){
        fill(255, 10);
        ellipse(this.x, this.y, i, i);
    }
};
var stars = [];

function setGradient2(x, y,w, h, color1, color2){
    noFill();
    for(var i = y; i <= y + h; i++) {
        
      var inter = map(i, y, y + h, 0, 1);
      
      var c = lerpColor(color1, color2, inter);
      
      stroke(c);
      
      strokeWeight(2);
      
      line(x, i, x+w, x+w);
      line(i, x, x+w, x+w);
    }
    
}

setGradient2(0, 0, 600, 600, color(98, 11, 179), color(3, 6, 8));


for(var i = 0; i<1500; i++){
    stars.push(new Star(random(0, 600), random(0, 600)));
}
for(var i = stars.length-1; i>0; i--){
    stars[i].draw();
}

planet(289, 169, 0.3, color(255, 0, 179));
planet(137, 169, 1.0, color(0, 77, 255), 0);
planet(512, 360, 1.8, color(0, 255, 230), 0);
planet(45, 433, 1.8, color(13, 0, 255));

//]

//background(0);

var img = get();

var scene = "logo", 
clicked = false, 
keys = [], 
lose = false, 
shake = 0, 
score = 0;

function Trail(x, y, c){
    this.x = x;
    this.y = y;
    this.w = random(10, 15);
    this.o = random(50, 150);
    this.xv = random(-1.5, -2);
    this.yv = random(-1, 1);
    this.c = c;
}
Trail.prototype.draw = function() {
    noStroke();
    fill(this.c, this.o);
    ellipse(this.x, this.y, this.w, this.w);
    
    this.w-=0.2;
    this.o-=2;
    this.x+=this.xv;
    this.y+=this.yv;
};
var trail = [];
var trail2 = [];

function Explo(x, y, c, w){
    this.x = x;
    this.y = y;
    this.w = w;
    this.c = c;
    this.o = 300;
    this.yv = random(-2, -5);
    this.xv = random(-3, 3);
}
Explo.prototype.draw = function() {
    noStroke();
    
    fill(this.c, this.o);
    ellipse(this.x, this.y, this.w, this.w);
    
    this.o-=2.5;
    this.y+=this.yv;
    this.x+=this.xv;
};
var explo1 = [];

function Player(x, y){
    this.x = x;
    this.y = y;
    this.yv = 0;
    this.rot = 0;
    this.rock = false;
}
Player.prototype.draw = function() {
    
    noStroke();
    fill(235);
    pushMatrix();
    translate(this.x, this.y);
    if(lose){
        explo1.push(new Explo(random(0, 100), random(0, 10), color(255, 89, 0), random(15, 45)));
        explo1.push(new Explo(random(0, 100), random(0, 10), color(110, 108, 107), random(10, 20)));
        
        for(var i = explo1.length-1; i>0; i--){
        explo1[i].draw();
        
        if(explo1[i].o<0){
            explo1.splice(i, 1);
        }
    }
    
    }
    rotate(this.rot);
    
    if(!lose){
    trail.push(new Trail(random(-6, 2), 16, color(161, 161, 161)));
    trail.push(new Trail(random(-6, 2), 16, color(255, 115, 0)));
    trail.push(new Trail(random(-6, 2), 16, color(255, 98, 0)));
    }
    else{
         
    }
    
    for(var i = trail.length-1; i>0; i--){
        trail[i].draw();
        
        if(trail[i].o<0){
            trail.splice(i, 1);
        }
    }
   
    fill(61, 61, 61);
    arc(50, 16, 95, 30, -180, 0);
    arc(50, 15, 95, 30, 0, 180);
    
    fill(138, 138, 138);
    arc(2, 15, 25,25, -90, 90);
    
    
    fill(255, 0, 0);
    triangle(80, 4, 110, 15, 80, 27);
    arc(24, 1, 30, 15, -123, 69);
    arc(44, 14, 30, 4, -123, 69);
    arc(24, 29, 30, 15, -65, 121);
    popMatrix();
    
    if(lose){
        if(this.rock){
            //this.y = lerp(this.y, 570, 0.1);
        }
    //this.rot+=10;
    //this.y+=5;
   
}
};
Player.prototype.run = function(){
    this.y+=this.yv;
if(keys[UP]){
    this.rot = lerp(this.rot, -35, 0.01);
    this.yv-=0.15;
}
else if(keys[DOWN]){
    this.rot = lerp(this.rot, 35, 0.01);
    this.yv+=0.15;
}
else{
this.rot = lerp(this.rot, 0, 0.05);
}
this.yv/=1.03;
this.yv = constrain(this.yv, -6, 6);


    if(this.y<-31){
        this.y = 600;
    }
    if(this.y>600){
        this.y = -31;
    }

};
Player.prototype.col = function(col){
if(this.x+105>col.x&&this.x<col.x+40&&this.y+22>col.y&&this.y<col.y+30){
    lose = true;
    shake = 20;
    this.rock = true;
}
};
Player.prototype.coll = function(col){
if(this.x+100>col.x&&this.x+10<col.x+col.w&&this.y-10<col.y+col.h&&this.y+20>col.y){
    lose = true;
}
};
var player = new Player(30, 280);

function Rock(x, y){
    this.x = x;
    this.y = y;
    this.xv = random(-5, -8);
    this.yv = random(-0.8, 0.8);
    this.w = random(10, 50);
    this.rv = random(-5, 5);
    this.rot = 0;
    this.opt = random(0, 2);
}
Rock.prototype.draw = function() {
    
    pushMatrix();
    translate(this.x+20, this.y+20);
    scale(4.0);
    rotate(this.rot);
    
    
    if(this.opt<1){
        fill(74, 44, 30);
        beginShape();
        vertex(-5, 0);
        vertex(-4, -4);
        vertex(0, -7);
        vertex(3, -5);
        vertex(6, 0);
        vertex(3, 3);
        vertex(0, 6);
        vertex(-4, 3);
        vertex(-3, 0);
        endShape();
    }
    else{
        fill(102, 102, 102);
        beginShape();
        vertex(-5, 0);
        vertex(-3, -2);
        vertex(0, -4);
        vertex(2, -2);
        vertex(4, 0);
        vertex(3, 2);
        vertex(-2, 5);
        vertex(-5, 3);
        vertex(-6, 1);
        endShape();
    }
    popMatrix();
    
    this.x+=this.xv;
    this.y+=this.yv;
    this.rot+=this.rv;
    
    if(lose){
        //this.yv = -5;
    }
};
var rocks = [];

function Streak(x, y){
    this.x= x;
    this.y= y;
    this.w = random(30, 150);
    this.xv = random(-10, -14);
}
Streak.prototype.draw = function() {
    noStroke();
    fill(156, 192, 255, 100);
    rect(this.x, this.y, this.w, 2, 8);
    
    this.x+=this.xv;
};
var streaks = [];

function Tunnel(x, y, h){
    this.x = x;
    this.y = y;
    this.h = h;
    this.w = 50;
}
Tunnel.prototype.draw = function() {
    noStroke();
    fill(115, 58, 0);
    rect(this.x, this.y,this.w, this.h);
    
    if(!lose){
    this.x-=5;
    }
};
var tunnel = [];
var tunnel2 = [];

var spawn = 55;

var lerps = [60000, 700, 0, 16000, 600000, 700, 17000, 1700000, 0];

function resetGame(){
    lerps[0] = 600;
    lose = false;
    player.y = 280;
    player.rot = 0;
    player.yv = 0;
    explo1 = [];
    rocks = [];
    spawn = 20;
    tunnel = [];
    tunnel2 = [];
    score = 0;
    player.rock = false;
}

function System(x, y){
    this.x = x;
    this.y = y;
    this.r = 0;
    this.rv = random(-3, 3);
    this.xv = random(-1, 1);
    this.yv = random(-1.3, 1.3);
    this.w = random(5, 20);
    this.o = random(100, 300);
}
System.prototype.draw = function() {
    noStroke();
    pushMatrix();
    rectMode(CENTER);
    translate(this.x, this.y);
    rotate(this.r);
    fill(255, 0, 0, this.o);
    rect(0, 0, this.w, this.w);
    rectMode(CORNER);
    popMatrix();
    
    this.x+=this.xv;
    this.y+=this.yv;
    this.r+=this.rv;
    this.o-=3.5;
};
var parts = [];

var Trans = {
    run: false, 
    
    speed: 8,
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
    rect(-100, Trans.y1, 800, 300);
    rect(-100, Trans.y2, 800, 300);
    fill(186, 186, 186);
    rect(-3, Trans.y1+290, 610, 10);
    rect(-3, Trans.y2, 610, 10);
    if(Trans.y1>=0){
        Trans.speed = -8;
        
        for(var i = 0; i<130; i++){
            parts.push(new System(random(0, 600), 300));
        }
        if(Trans.s==="play"){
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

function button(x, y, w, s, tx, ts, c, r){
    noStroke();
    fill(c);
    pushMatrix();
    translate(x, y);
    rotate(r);
    
    ellipse(0, 0, w, w);
    for(var i = 0; i<w; i+=2.5){
        fill(255, 5);
        ellipse(0, 0, i, w);
    }
    
    
    fill(26, 0, 255);
    textSize(ts);
    text(tx, 0, 0);
    
    
    for(var i = -15; i<15; i+=5.1){
    stroke(219, 217, 215, 50);
    noFill();
    strokeWeight(1.5);
    arc(0, i, w*1.48, 8, -47, 231);
    }
    popMatrix();
    
    if(dist(mouseX, mouseY, x, y)<w/2){
        fill(0, 110);
        ellipse(x, y, w, w);
        cursor("Pointer");
        if(clicked){
            runTrans(s);
            
            
            if(s!=="menu"){
                //MAX = 300;
                //AMOUNT = 0;
                //lerps[6] = 800;
                //lerps[8] = 800;
                //lerps[7] = 800;
                //lerps[5] = 7000;
            }
        }
    }
}
function txt(tx, x, y, ts, sc, c1, c2){
    textAlign(CENTER, CENTER);
    textSize(ts);
    //textFont(createFont(tf));
    for(var i = 0; i < 368; i+= 2) {
        fill(c1, 10);
        text(tx, (sin(i) * sc)+x, (cos(i) * sc)+y);
    }
                            
    fill(c2);
    text(tx,  x, y);
}

var scores = [
    {
        Name: "The Witch King of Angmar",
        Score: 179
    }, 
    {
        Name: "Samwise #JesusIsKing",
        Score: 195
    },
    {
        Name: "Hawkeye",
        Score: 152
    },
    {
        Name: "Captain Longtreader",
        Score: 256
    }, 
    {
        Name: "Prof. P",
        Score: 173
    },
    {
        Name: "TDJ",
        Score: 176
    }
];
scores.sort(function(a, b) {
    return b.Score - a.Score;
});

var y = 0, ys = 2;

function play(){
    y  = 300+sin(frameCount*1)*170;
    pushMatrix();
    translate(random(-shake, shake), random(-shake, shake));
    for(var i = trail2.length-1; i>0; i--){
        trail2[i].draw();
        
        if(trail2[i].o<0){
            trail2.splice(i, 1);
        }
    }
    
    if(!lose){
        fill(255, 80);
        textSize(200);
        text(score, 300, 300);
    }
    
    for(var i = streaks.length-1; i>0; i--){
        streaks[i].draw();
        
        if(streaks[i].x<-300){
            streaks.splice(i, 1);
        }
    }
    
    
    if(frameCount%spawn===0&&!lose){
        streaks.push(new Streak(600, random(0, 580)));
        if(score<=50||score>=125){
        rocks.push(new Rock(700, random(0, 600)));
        }
        score++;
    }
    for(var i = rocks.length-1; i>0; i--){
        rocks[i].draw();
        
        player.col(rocks[i]);
        
        if(rocks[i].x<-100){
            rocks.splice(i, 1);
        }
    }
    
    for(var i = tunnel.length-1; i>0; i--){
           tunnel[i].draw();
            player.coll(tunnel[i]);
            if(tunnel[i].x<-100){
                tunnel.splice(i, 1);
            }
        }
        for(var i = tunnel2.length-1; i>0; i--){
            tunnel2[i].draw();
            player.coll(tunnel2[i]);
            if(tunnel2[i].x<-100){
                tunnel2.splice(i, 1);
            }
        }
    
    player.draw();
    
    popMatrix();
    
    if(!lose){
        player.run();
        
        if(score>50&&score<125||score>200){
        tunnel.push(new Tunnel(600, 0, y-200));
        tunnel2.push(new Tunnel(600, y+200, 600));
        }
        
        
    }
    else{
        noStroke();
        fill(255, 90);
        rect(lerps[0], 150, 600, 300);
        button(lerps[0]+300, 305, 100, "play", "Replay", 24, color(0, 17, 255));
        button(lerps[0]+155, 360, 100, "menu", "Menu", 24, color(0, 17, 255), -20);
        button(lerps[0]+450, 360, 100, "lead", "Lead", 24, color(0, 17, 255), 20);
        
        txt("Run Terminated", lerps[0]+300, 190,40, 3.5, color(0, 4, 255), color(255, 255, 255));
        txt("Score - "+score, lerps[0]+300, 230,30, 3.5, color(0, 4, 255), color(255, 255, 255));
        
        lerps[0] = lerp(lerps[0], 0, 0.05);
    }
    
    shake = lerp(shake, 0, 0.06);
}
function menu(){
    txt("ASTEROID", 300, 95, 80, 3.0, color(105, 105, 105), color(13, 4, 186));
    txt("BELT", 300, 183, 130, 3.0, color(105, 105, 105), color(0, 174, 255));
    
    noStroke();
    button(300, 400, 140, "play", "Play", 36, color(0, 255, 43), 0);
    button(175, 500, 140, "lead", "Lead", 36, color(2, 204, 96), -20);
    button(425, 500, 140, "how", "How", 36, color(0, 255, 208), 20);
}
function lead(){
    button(220, lerps[3], 100, "menu", "Menu", 30, color(0, 98, 255), -10);
    button(380, lerps[4], 100, "play", "Play", 30, color(0, 98, 255), 10);
    
    txt("LEAD", 300, lerps[1], 80, 2.5, color(0, 255, 38), color(9, 0, 255));
    
    for(var i = 0; i < scores.length; i++) {
        textSize(25);
        textAlign(RIGHT, RIGHT);
        fill(255);
text(scores[i].Name+"      "+scores[i].Score, 465, 200 + i * 45);
        }
        
        textAlign(CENTER, CENTER);
    
    lerps[1] = lerp(lerps[1], 80, 0.08);
    lerps[2] = lerp(lerps[2], 200, 0.06);
    lerps[3] = lerp(lerps[3], 530, 0.05);
    lerps[4] = lerp(lerps[4], 530, 0.05);
}
function how(){
    button(300, 480, 150, "menu", "Menu", 35, color(15, 15, 15), 0);
    txt("How", 300, 80, 90, 2.5, color(130, 128, 128), color(0, 191, 255));
    fill(255);
    textSize(25);
    text("Arrow keys/mouse to move;\ndon't hit asteroids\ndon't crash in tunnels", 300, 250);
}
function logo(){
    ys++;
    
    fill(255);
    textSize(40);
    textFont(createFont("Tahoma Bold"));
    text("Captain", 300, lerps[5]);
    text("Longtreader", 300, lerps[6]);
    
    textSize(50);
    textFont(createFont("Tahoma Bold Italics"));
    text("PRESENTS", 300, lerps[7]);
    
    rectMode(CENTER);
    rect(300, 310, lerps[8], 2);
    rectMode(CORNER);
    
    lerps[5] = lerp(lerps[5], 160, 0.08);
    lerps[6] = lerp(lerps[6],205, 0.08);
    lerps[7] = lerp(lerps[7],280, 0.08);
    
    if(ys>150){
        lerps[8] = lerp(lerps[8], 150, 0.1);
    }
    
    if(ys===200){
        runTrans("menu");
    }
}

draw = function() {
    image(img, 0, 0);
    textAlign(CENTER, CENTER);
    textFont(createFont("Tahoma Bold Italics"));
    cursor(ARROW);
    
    switch(scene){
        case "play":
            play();
        break;    
        case "menu":
            menu();
        break;   
        case "lead":
            lead();
        break;    
        case "how":
            how();
        break;   
        case "logo":
            logo();
        break;    
    }
    
    clicked = false;
    
    for(var i = parts.length-1; i>0; i--){
        parts[i].draw();
        
        if(parts[i].o<0){
            parts.splice(i, 1);
        }
    }
    
    if(Trans.run){
        trans();
    }
};

mouseClicked = function(){
clicked = true;
};
keyPressed = function(){
keys[keyCode] = true;
};
keyReleased = function(){
keys[keyCode] = false;
};
