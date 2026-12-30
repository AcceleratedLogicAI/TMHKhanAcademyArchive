//If you don't have the font Chiller, I believe its a free download so downloading it first might make the game more enjoyable.

/***      UPDATE!!! MORE LEVELS NOW AVAILABLE***/

//Credit to Brad Rowan for inspiration, game idea,and the model which this is based off of.


var game = "main";
var keys = [];
var cc = 10000;
var cantAlpha = 0;
var levelArray = 0;
var missionAcc = false;
var missionFail = false;
var goUpgrade = false;
var goAlpha = 0;
var chill = createFont("Chiller");
var ser = createFont("serif");
textFont(ser);
var howText = "Use arrow keys to steer. Up arrow key to shoot.\n\n                                          Story: \n\n   You are living peacefully on your home planet of Korage, learning the ins and outs of leading a fighter squadron. For hundreds of years your world has been at peace, and your job of being a fighter pilot is looked down upon by most, but you keep your head up and train one of the best squadrons ever. But one day, your planet's intelligence unit picks up hundreds of monsters called Mutex heading toward your planet.  Your people believe they're doomed as this massive attack force bears down on your home. Your squadron and your planet's small fleet of Koragian fighters are immediately dispatched to intercept and attempt to destroy the Mutex fleet. Can you lead your squadron and successfully stop the Mutex, or will the Mutex and their massive fleet wipe you out like nothing? ";

keyPressed = function() {
  keys[keyCode] = true;  
};
keyReleased = function() {
  keys[keyCode] = false;  
};

var lastTime = 0;
var fps = 60;
var lastFrame = 0;
var textFPS = function() {
    if(frameCount>10) {
    var now = millis();
    if (now - lastTime > 10) {
        fps = round(1000 * (frameCount - lastFrame) / (now - lastTime));
        lastTime = now;
        lastFrame = frameCount;
    }
    fill(255, 0, 0);
    textSize(15);
    //text("fps: "+fps, 350, 40); 
    }
};

var star = function(x, y, s) {
   this.x = random(x-25, x+25);
   this.y = random(y-25, y+25);
   this.s = s;
};
star.prototype.draw = function(x, y) {
    noStroke();
    pushMatrix();
    translate(x, y);
    fill(214, 255, 255);
    ellipse(this.x, this.y, this.s, this.s);
    popMatrix();
};
var stars = [];
for(var i = 0;i<width;i+=40) {
 for(var e = 0;e<height;e+=40) {
   stars.push(new star(i, e, random(2, 7))); 
 }
}
var sky = function() {};
sky.prototype.draw = function(x, y) {
   background(0);
   pushMatrix();
   translate(x, y);
   for(var i = stars.length-1;i>=0;i--) {
    var s = stars[i];
    s.draw();
    if(s.x>width-x) {
        s.x-=width;
    }
    if(s.x<-x) {
        s.x+=width;
    }
    if(s.y>height-y) {
        s.y-=height;
    }
    if(s.y<-y) {
        s.y+=height;
    }
   }
   popMatrix();  
};
sky.prototype.re = function() {
  for(var i = stars.length-1;i>=0;i--) {
     stars.splice(i, 1);
 }
for(var i = width;i>=0;i-=40) {
 for(var e = height;e>=0;e-=40) {
   stars.push(new star(i, e, random(2, 7))); 
 }
}  
};
var sky1 = new sky();


var drawButton = function(t, x, y, s, func){
    var word = [];
    var c = 200;
    if(mouseX>x&&mouseX<x+s*t.length/1.5&&mouseY>y-s&&mouseY<y) {
    c=255;
    if(mouseIsPressed) {
     func();   
    }
}
    for(var i = 0;i< t.length;i++){
        word[i] = t.charAt(i);
        textSize(s);
        fill(c);
        if(word[i]!=="I") {
            text(word[i], x+i*s/1.5, y);
        }else{
          text(word[i], x+i*s/1.5+s/4, y);  
        }
}

};



var button = function(x, y, size, t) {
    this.origX = x;
    this.origY = y;
  this.x = x;
  this.y = y;
  this.onClick = function() {};
  this.size = size;
  this.t = t;
  this.f = 0;
  this.diff = 0;
};
button.prototype.draw = function(func) {
    this.onClick = func;
    textAlign(CENTER, CENTER);
    fill(200, 225, 255);
    textSize(this.size);
    if(this.f>360) {
     this.f = 0;   
    }
    for(var e = 0;e<2;e++) {
    for(var i = 0; i < this.t.length; i ++) {
        var x = this.t.length/2.7*this.size/2-i*this.size/2;
        var y = this.diff*tan((this.f-i*50));
        x+=15*cos(this.f-i*50);
        if(this.isMouseInside()) {
            this.f+=1.0;
            this.diff = 5;
        }else{
         this.f -=(20+this.f)/200;
             this.diff-=this.diff/10;
             if(this.diff<1) {
              this.diff = 0;   
             }
        }
     text(this.t[i], this.x-x-e*3, this.y+y-e*3);   
    }
    }
    textAlign(LEFT, BOTTOM);
};
button.prototype.isMouseInside = function() {
    return mouseX > this.x-this.size && 
    mouseX < this.x+this.size && 
    mouseY > this.y-this.size/3 && 
    mouseY < this.y+this.size/3;
           
};
button.prototype.handleMouseClick = function() {
    if (this.isMouseInside()) {
        this.onClick();
    }
};
var playButton = new button(200, 250, 50, ["P", "L", "A", "Y"], "play", "main");
var howButton = new button(200, 300, 50, ["H", "O", "W", "", "T", " ", "O"], "how", "main");
var mainButton = new button(200, 350, 50, ["B", "A", "C", "K"], "main", "how");

mouseClicked = function() {
  playButton.handleMouseClick();
  howButton.handleMouseClick();
  mainButton.handleMouseClick();
};


var drawFighter = function(x, y, c) {
    rectMode(CENTER);
    noStroke();
    //frame
    fill(c[0], c[1], c[2]);
    rect(x, y, 50, 30); 
    triangle(x, y-17, x-25, y-15, x+25, y-15);
    triangle(x, y+19, x-25, y+15, x+25, y+15);
    //cockpit
    fill(255);
    rect(x, y+5, 10, 33, 4);
    fill(0);
    rect(x, y+7, 10, 25, 4);
    //wings
    fill(255);
    rect(x-25, y, 5, 35, 3);
    rect(x+25, y, 5, 35, 3);
    fill(c[0], c[1], c[2]);
    quad(x-27, y-15, x-45, y-18, x-43, y+2, x-27, y+2);
    quad(x-27, y+10, x-32, y+10, x-43, y+2, x-27, y+2);
    
    quad(x+27, y-15, x+45, y-18, x+43, y+2, x+27, y+2);
    quad(x+27, y+10, x+32, y+10, x+43, y+2, x+27, y+2);
    //tail
    fill(255);
    rect(x, y+27, 5, 10);
    fill(c[0], c[1], c[2]);
    rect(x, y+28, 3, 12);
    
    
};

var drawEnemy = function(x, y, c) {
    rectMode(CENTER);
    noStroke();
    //frame
    fill(c[0], c[1], c[2]);
    rect(x, y, 40, 24); 
    triangle(x, y-15, x-20, y-12, x+20, y-12);
    triangle(x, y+18, x-20, y+12, x+20, y+12);
    //wings
    fill(c[0], c[1], c[2]);
    quad(x-20, y-12, x-45, y-2, x-43, y+23, x-20, y+12);
    quad(x+20, y-12, x+45, y-2, x+43, y+23, x+20, y+12);
    //tail
    fill(0);
    rect(x, y+24, 3, 14);
    
    
};

var drawShieldBar = function(x, y, amount) {
  noStroke();
  rectMode(CORNER);
  fill(190);
  quad(x, y, x+5, y+15, x+85, y+15, x+80, y);
  quad(x+5, y+15, x+8, y+24, x+48, y+24, x+45, y+15);
  fill(200, 0, 0);
  rect(x+5, y+2, amount/1.4, 10);
  fill(200, 0, 0);
  textSize(10);
  text("SHIELD", x+7, y+22);
  rectMode(CENTER);
  
    
};

var drawBar = function(x, y, value, min, max) {
  rectMode(CORNER);
  fill(180);
  strokeWeight(2);
  stroke(20);
  rect(x, y, 60, 12, 2);
  noStroke();
  fill(255-((value-min)*255/(max-min)), (value-min)*255/(max-min), 0);
  rect(x+1, y+1, (value-min)*60/(max-min), 11, 2); 
  
    
};

var fighter = function(x, y, c, k, bDam, shotSpeed, armor, user, enemy) {
  this.x =x;
  this.y =y;
  this.user = user;
  this.kills=0;
  this.armor = armor;
  if(this.user) {
      this.shieldReg = 0;
      this.shieldMax = 0;
      this.shield = this.shieldMax;
  }else{
   this.shield = 0;
   this.shieldReg = 0;
  }
  this.enemy = enemy;
  this.damage = 0;
  this.rot = 0;
  if(this.enemy) {
   this.rot = 180;   
  }
  this.c = c;
  this.k = k;
  this.vel =random(-1.5, -2.2);
  if(user) {
   this.vel = -2.1;   
  }
  this.steer = 0;
  this.setParts = false;
  this.px = [];
  this.py = [];
  this.pr = [];
  this.bullets = [];
  this.shotSpeed = shotSpeed;
  
  this.shotCount= 0;
  this.hitTimer = 0;
  this.bDam= bDam;
  
};
fighter.prototype.draw = function() {
    pushMatrix();
    if(this.user) {
    translate(200, 200);
    }else{
    translate(this.x, this.y);    
    }
    if(this.damage<100) {
        if(!this.user) {
         fill(this.c[0]*5, this.c[1]*5, this.c[2]*5);
         textSize(14);
         text(round(this.damage)+"%", -20, -10);
         textSize(10);
         text("DMG", 6, -10);
        }
    rotate(this.rot);
    scale(1/3);
    if(!this.enemy) {
    drawFighter(0, 0, this.c);
    }else{
     drawEnemy(0, 0, this.c);
    }
    }else{
        this.hitTimer ++;
      if(!this.setParts) {
            this.setParts= true;
         for(var i =0;i<15;i++) {
          this.px[i]=0;
          this.py[i]=0;
          this.pr[i]=random(0, 360);
         }
        }
        for(var i = 0;i<this.px.length;i++) {
            this.px[i]+=3*cos(this.pr[i]);
            this.py[i]+=3*sin(this.pr[i]);
          fill(this.c[0], this.c[1], this.c[2], 255-this.hitTimer*5);
          pushMatrix();
          translate(this.px[i], this.py[i]);
          rotate(frameCount*2);
          noStroke();
         rect(0, 0, 7, 7);
         popMatrix();
         if(this.hitTimer>50) {
          this.deleteMe = true;   
         }
        }  
    }
    popMatrix();
    
    
    
};
fighter.prototype.move = function() {
    var f = 1;
    if(fps>1) {
        var f = 60/fps;
    }
    this.y+=this.vel*cos(this.rot)*f;
    this.x+=this.vel*sin(this.rot-180)*f;
    this.rot+=this.steer*f;
    this.steer/=1.13;
  if(keys[this.k[2]]) {
   this.steer-=this.vel/10;   
  }
  if(keys[this.k[3]]) {
   this.steer+=this.vel/10;   
  }
};
fighter.prototype.regShield = function() {
    if(this.shield<0) {
     this.shield=0;   
    }
    if(this.shield<this.shieldMax) {
  this.shield+=this.shieldReg*this.shieldMax/30;  
    }
};
fighter.prototype.getHit = function(that) {
    for(var i = 0;i<that.bullets.length;i++) {
        var b = that.bullets[i];
        var x = b.x;
        var y = b.y;
  if(x>this.x-20&&x<this.x+20&&y>this.y-20&&y<this.y+20&&!b.hit) {
      if(this.shield > 0) {
       this.shield-=b.damage;   
      }else{
          if(this.damage<100) {
   this.damage+=b.damage*this.armor;
   if(this.damage>=100) {
    that.kills++;   
   }
          }
      }
   b.hit = true;
  }
    }
    
};
var bullet = function(x, y, r, d, c) {
     this.x = x;
     this.y = y;
     this.r = r;
     this.hit = false;
     this.hitTimer = 0;
     this.setParts = false;
     this.px = [];
     this.py = [];
     this.pr = [];
     this.deleteMe = false;
     this.life = 50;
     this.lived = 0;
     this.damage = d;
     this.c = c;
   };
bullet.prototype.draw = function() {
    this.lived++;
    var f = 1;
    if(fps>1) {
        var f = 60/fps;
    }
    if(!this.hit) {
    this.y+=10*cos(this.r)*f;
    this.x+=10*sin(this.r-180)*f;
    }
    
       if(this.lived>this.life) {
        this.deleteMe = true;   
       }
       if(!this.hit) {
    fill(this.c[0], this.c[1], this.c[2]);
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    rect(0, 0, 2, 6);
    popMatrix();
       }else{
           this.hitTimer++;
        if(!this.setParts) {
            this.setParts= true;
         for(var i =0;i<4;i++) {
          this.px[i] = this.x;
          this.py[i]=this.y;
          this.pr[i]=random(0, 360);
         }
        }
        for(var i = 0;i<this.px.length;i++) {
            this.px[i]+=3*cos(this.pr[i]);
            this.py[i]+=3*sin(this.pr[i]);
          fill(this.c[0], this.c[1], this.c[2], 255-this.hitTimer*25);  
         ellipse(this.px[i], this.py[i], 2, 2);   
        }
        if(this.hitTimer>20) {
         this.deleteMe = true;   
        }
       }
       
   };
fighter.prototype.shoot = function() {
    if(keys[this.k[0]]&&this.damage<100) {
        var f = 1;
    if(fps>1) {
        var f = 60/fps;
    }
        this.shotCount++;
        if(round(this.shotCount) % (21-this.shotSpeed/5)===0) {
            var dx = this.x;
            var dy = this.y;
            var c = [45, 45, 255];
            if(this.enemy) {
             c = [255, 45, 45];   
            }
     this.bullets.push(new bullet(dx+12*sin(this.rot+90), dy+12*cos(this.rot-90), this.rot-180, this.bDam, c));
     this.bullets.push(new bullet(dx-12*sin(this.rot+90), dy-12*cos(this.rot-90), this.rot-180, this.bDam, c));
    }}else{
     this.shotCount = -1;   
    }
};
fighter.prototype.drawBullets = function() {
  for(var i = this.bullets.length-1; i >=0; i --) {
      var b = this.bullets[i];
      b.draw(this);
      if(b.deleteMe) {
          if(b.hitTarg) {
            //this.targHits ++;  
          }
       this.bullets.splice(i, 1);   
      }
    }  
};
fighter.prototype.CPU = function(that) {
    stroke(255, 0, 0);
    strokeWeight(4);
    //line(this.x, this.y, that.x, that.y);
    this.targetRot = 90+atan2(that.y-this.y, that.x-this.x);
    keys[this.k[0]]=true;
    if(abs(this.rot-this.targetRot)>300) {
     keys[this.k[2]]=false;
     keys[this.k[3]]=false;   
    }else{
        if(this.rot<this.targetRot-3||this.rot>this.targetRot+3) {
    if(this.rot<this.targetRot-3) {
     keys[this.k[2]]=true;
     keys[this.k[3]]=false;
    }
    if(this.rot>this.targetRot+3){
     keys[this.k[3]]=true;
     keys[this.k[2]]=false;
    }}else{
     keys[this.k[3]]=false;
     keys[this.k[2]]=false;   
    }
    }
        
        
};
fighter.prototype.findTarget = function(t) {
    this.tArray = 0;
    this.tAmount = Infinity;
    
  for(var i = 0; i <t.length; i ++) {
      var d = abs(t[i].x-200-this.x)+abs(t[i].y-200-this.y);
    if(d<this.tAmount&&!t[i].hit) {
        if(abs(this.rot-(90+atan2(t[i].y-this.y, t[i].x-this.x)))<100) {
        this.tAmount = d;
        this.tArray = i;
        }
    }
  }
};

var fighters = [];
fighters.push(new fighter(200, 200, [0, 0, 100], [UP, DOWN, RIGHT, LEFT], 3, 30, 1, true, false));

var enemies = [];


var upgrade = function(up, txtUp, min, max, initC, co, head) {
   this.initC = initC;
   this.co = co;
   this.up = up;
   this.txtUp = txtUp;
   this.head = head;
   this.min = min;
   this.max = max;
   this.amount = [];
   this.selected=[];
   this.can = [];
   this.bought = [];
   for(var i = 0;i<up.length;i++) {
    this.selected[i] = false; 
    this.can[i]=false;
    this.amount[i]=(this.max[i]-this.up[i])/10;
    this.bought[i]=0;
   }
};
upgrade.prototype.draw = function(x, y) {
       for(var i = 0;i<this.txtUp.length;i++) {
           var cost = round((this.initC[i]+this.initC[i]*this.co[i]*(this.bought[i]/2)*(this.bought[i]/2))/2);
       textSize(13);
       fill(200);
       text(this.txtUp[i]+":", x-20, 25+y+i*30);
       drawBar(x+100, 15+y+i*30, this.up[i], this.min[i], this.max[i], true); 
       if(this.up[i]<this.max[i]-0.01) {
       fill(0, 200, 0);
       rect(x+170, y+14+i*30, 60, 14);
       fill(60);
       if(mouseX>x+170&&mouseX<x+230&&mouseY>y+14+i*30&&mouseY<y+14+i*30+14) {
           fill(200);
           textSize(18);
           textAlign(CENTER, CENTER);
           text("Cost :"+cost, 200, 280);
           textAlign(LEFT, BOTTOM);
         fill(255);
         if(mouseIsPressed) {
          this.can[i]=true;  
          if(cc<cost) {
            cantAlpha = 255;  
          }
         }else if (this.can[i]&&this.up[i]<this.max[i]) {
             if(cc>=cost) {
            this.can[i]=false;
            this.up[i]+=this.amount[i];
            cc-=cost;
            this.bought[i]++;
             }
         }
       }
       
       textSize(13);
       text("UPGRADE", x+170, y+28+i*30);
       }else {
          fill(0, 100, 0);
          text("MAX", x+118, y+29+i*30);
         }
       fill(255, 0, 0, cantAlpha);
       textSize(16);
       textAlign(CENTER, CENTER);
       text("NOT ENOUGH CREDITS", 200, 80);
       cantAlpha--;
       textAlign(LEFT, BOTTOM);
       }
       textSize(15);
       fill(200);
       text(this.head, x-40, y); 
       
};
var f = fighters[0];
var gunUpgrade = new upgrade([f.bDam, f.shotSpeed], ["Bullet Damage", "Gun Speed"], [2, 20], [10, 80], [5000, 5000], [1.7, 1.5], "Gun Attributes");
var f = fighters[0];
var shieldUpgrade = new upgrade([f.shieldMax, f.shieldReg], ["Shield Strength", "Shield Regeneration"], [0, 0], [200, 0.1], [5000, 5000], [1.4, 1.6], "Shield Attributes");

var paintJobs = [[0, 0, 100], [0, 100, 0], [100, 0, 100], [0, 100, 100], [100, 100, 0], [0, 200, 200], [200, 100, 0], [200, 200, 200], [20, 20, 20]];
var paintCosts = [];
var paintJob = function() {
    this.equipped = [];
    this.costs = [];
    this.bought = [];
    this.array = 0;
    this.can = false;
    for(var i =0;i<paintJobs.length;i++) {
     this.equipped[i] = false;
     this.bought[i] = false;
     this.costs[i]=5000+i*i*500;
    }
    this.equipped[0]=true;
    this.bought[0]=true;
    
};
paintJob.prototype.draw = function() {
    pushMatrix();
    translate(200, 200);
    rotate(frameCount);
    drawFighter(0, 0, paintJobs[this.array]);
    popMatrix();
    pushMatrix();
    translate(100, 200);
    rotate(frameCount);
    scale(1/3);
    var backArray = this.array-1;
    if(backArray<0) {
     backArray=paintJobs.length-1;   
    }
    drawFighter(0, 0, paintJobs[backArray]);
    popMatrix();
    pushMatrix();
    translate(300, 200);
    rotate(frameCount);
    scale(1/3);
    var frontArray = this.array+1;
    if(frontArray>=paintJobs.length) {
     frontArray=0;   
    }
    drawFighter(0, 0, paintJobs[frontArray]);
    popMatrix();
    noFill();
    strokeWeight(3);
    stroke(200);
    if(mouseX>30&&mouseX<50&&mouseY>180&&mouseY<220) {
     stroke(255);
     if(mouseIsPressed) {
      this.can = true;   
     }else if (this.can){
      this.can = false;
      this.array--;
      if(this.array<0) {
       this.array = paintJobs.length-1; 
    }
     }
    }
    triangle(30, 200, 40, 220, 40, 180);
    stroke(200);
    if(mouseX<370&&mouseX>350&&mouseY>180&&mouseY<220) {
     stroke(255);
     if(mouseIsPressed) {
      this.can = true;   
     }else if (this.can){
      this.can = false;
      this.array++;
      if(this.array>=paintJobs.length) {
       this.array = 0; 
    }
     }
    }
    triangle(370, 200, 360, 220, 360, 180);
    var a = this.array;
    var costs = [];
    var buy = false;
    for(var i = 0;i<this.costs.length;i++) {
    costs[i] = this.costs[i];
    }
    if(!this.bought[this.array]) {
        fill(200);
    textSize(16);
    textAlign(CENTER, BOTTOM);
    text("Cost: "+this.costs[this.array], 200, 130);
    textAlign(LEFT, BOTTOM);
    
    drawButton("PURCHASE", 135, 300, 25, function() {
    if(cc>=costs[a]) {
    fighters[0].c = paintJobs[a];
    cc-=costs[a];
    buy = true;
    }else{
     cantAlpha = 255; 
    }
    });
    if(buy) {
     this.bought[this.array]=true;
    }
    }else if(!this.equipped[this.array]){
        var equip = false;
      drawButton("EQUIP", 159, 300, 25, function() {equip = true;});
      if(equip) {
       for(var i = 0;i<this.equipped.length;i++) {
           this.equipped[i]=false;   
          }
        this.equipped[this.array]=true;   
      }
    }else if (this.equipped[this.array]) {
     fill(200);
     textSize(25);
     textAlign(CENTER, BOTTOM);
     text("EQUIPPED", 200, 300);
     textAlign(LEFT, BOTTOM);
    }
    fill(255, 0, 0, cantAlpha);
       textSize(16);
       textAlign(CENTER, CENTER);
       text("NOT ENOUGH CREDITS", 200, 80);
       text("NOT ENOUGH CREDITS", 200, 80);
       text("NOT ENOUGH CREDITS", 200, 80);
       cantAlpha-=4;
       textAlign(LEFT, BOTTOM);  
    
    
};
var fightPaintJob = new paintJob();

var drawMiniMap = function(x, y) {
    stroke(255);
    strokeWeight(2);
    fill(0, 100, 0, 100);
    rect(x, y, 120, 120, 10);
    noStroke();
    pushMatrix();
    translate(x, y);
    rotate(fighters[0].rot);
    fill(252, 252, 252);
    triangle(0, 0-4, 0-3, 0+4, 0+3, 0+4);
    popMatrix();
    for(var i = 1; i < fighters.length; i ++) {
        var xx = fighters[i].x/10-fighters[0].x/10+x;
        var yy = fighters[i].y/10-fighters[0].y/10+y;
        xx=min(x+60, max(x-60, xx));
        yy=min(y+60, max(y-60, yy));
    pushMatrix();
    translate(xx, yy);
    fill(0, 0, 100);
    ellipse(0, 0, 4, 4);
    popMatrix();
    }
    for(var i = 0; i < enemies.length; i ++) {
        var xx = enemies[i].x/20-fighters[0].x/20+x;
        var yy = enemies[i].y/20-fighters[0].y/20+y;
        xx=min(x+60, max(x-60, xx));
        yy=min(y+60, max(y-60, yy));
    pushMatrix();
    translate(xx, yy);
    fill(100, 0, 0);
    ellipse(0, 0, 4, 4);
    popMatrix();
    }
    
    
};
var drawFighters = function() {
   for(var i = fighters.length-1;i>0;i--) {
     var f = fighters[i];
     f.draw();
     f.move();
     if(!missionAcc) {
     f.shoot();
     f.drawBullets();
     if(enemies.length>0) {
     f.findTarget(enemies);
     var a  = i-1;
     while(a>=enemies.length) {
     if(a>=enemies.length) {
      a-=enemies.length;   
     }
     }
     f.CPU(enemies[a]);
     }
     for(var e = 0;e<enemies.length;e++) {
      f.getHit(enemies[e]);   
     }
     }
     if(f.deleteMe) {
      fighters.splice(i, 1);   
     }
    } 
    
};
var drawEnemies = function() {
    for(var i = enemies.length-1;i>=0;i--) {
     var f = enemies[i];
     f.draw();
     f.move();
     f.shoot();
     f.drawBullets();
     keys[f.k[0]]=true;
     if(fighters.length>0) {
     f.findTarget(fighters);
     var a  = i;
     while(a>=fighters.length) {
     if(a>=fighters.length) {
      a-=fighters.length;   
     }
     }
     f.CPU(fighters[a]);
     }
     for(var e =0;e<fighters.length;e++) {
      f.getHit(fighters[e]);   
     }
     if(f.deleteMe) {
      enemies.splice(i, 1);   
     }
    }
};
var drawUser = function() {
    if(fighters[0].damage<100) {
   var f = fighters[0];
     f.draw();
     
     f.move();
     if(!missionAcc) {
     f.shoot();
     }
     for(var e = 0;e<enemies.length;e++) {
     f.getHit(enemies[e]);
     } 
     f.regShield();
    }else{
     fighters[0].damage=100;   
    }
    var f = fighters[0];
    if(f.shieldMax>0) {
    drawShieldBar(300, 340, f.shield/f.shieldMax*100);
    }
    textSize(13);
    fill(255, 0, 0);
    text(round(fighters[0].damage)+"% DAMAGE", 306, 380);
    fill(0, 0, 200);
    if(fighters[0].kills!==1) {
    text(fighters[0].kills+" KILLS", 340, 30);
    }else{
     text(fighters[0].kills+" KILL", 340, 30);   
    }
    if(fighters.length-1!==1) {
    text(fighters.length-1+" ALLIES LEFT", 300, 55);
    }else{
     text(fighters.length-1+" ALLY LEFT", 300, 55);   
    }
};
var level = function(f, e, ebd, ess) {
  this.enemies = e;
  this.ebd = ebd;
  this.ess = ess;
  this.fighters = f;
  
};
level.prototype.play = function() {
    for(var i = fighters.length-1;i>0;i--) {
     fighters.splice(i, 1);   
    }
    for(var i = enemies.length-1;i>=0;i--) {
     enemies.splice(i, 1);   
    }
    for(var i = 1; i < this.fighters+1;i++) {
fighters.push(new fighter(200+80*cos(i*180), 200+i*40, [0, 0, 100], [1000*i, 1001*i, 1002*i, 1003*i], 2, 40, 1/((levelArray/2+1)), false, false));
}
 for(var i= 0;i<this.enemies;i++) {
    enemies.push(new fighter(random(-1200, 1400), random(-1200, -1200-i*200), [100, 0, 0], [-4*i, -4*i-1, -4*i-2, -4*i-3], this.ebd, this.ess, 1, false, true));
}  

    
};

var levels = [];
for(var i =0;i<20;i++) {
 levels.push(new level(2+i/3, 2+i/2, 2+i*2, round(4+i/5)*10));   
}


var missionAccFunc = function() {
     strokeWeight(3);
     stroke(200);
     fill(0, 99, 20, 150);
     rect(200, 50, 260, 40);
     textAlign(CENTER, CENTER);
     textSize(20);
     fill(200);
     text("MISSION ACCOMPLISHED", 200, 50);
     fill(50, 50, 50, 150);
     rect(200, 160, 200, 180);
     fill(200);
     textSize(16);
     text("FLIGHT DATA", 200, 100);
     textSize(14);
     text("KILLS: "+fighters[0].kills,200, 130); 
     text("LEVEL BONUS: "+(levelArray+1)*5000+" CC's", 200, 150);
     text("TOTAL: "+ round(15000*fighters[0].kills+((levelArray+1)*5000))+" CC's", 200, 170);
     textAlign(LEFT, BOTTOM);
     drawButton("ADVANCE", 155, 228, 20, function() {game="upgrade"; cc+=round(15000*fighters[0].kills+((levelArray+1)*5000));levelArray++;});
     drawButton("RETRY", 165, 248, 20, function() {game="upgrade"; });
        };
var missionFailFunc = function() {
     strokeWeight(3);
     stroke(200);
     fill(155, 0, 0, 150);
     rect(200, 50, 250, 40);
     textAlign(CENTER, CENTER);
     textSize(26);
     fill(200);
     text("MISSION FAILED", 200, 50);
     fill(50, 50, 50, 150);
     rect(200, 100, 240, 40);
     textAlign(LEFT, BOTTOM);
     drawButton("BACK TO HANGAR", 110, 112, 20, function() {game="upgrade";});
        };
     
var changeScene = function() {
  this.x = 0;
  this.y = 0;
  this.targX = -1000;
  this.targY = -500;
  this.changed = false;
};
changeScene.prototype.change = function() {
    if(!this.changed) {
     this.changed = true;
     this.targX = this.x+1000;
     this.targY = this.y+1000;
    }
  this.x+=(this.targX-this.x)/40;  
  this.y+=(this.targY-this.y)/40;
  if(abs(this.targX-this.x)<1) {
   game = "how";
   this.changed = false;
   this.doChange = false;
  }
};
changeScene.prototype.changeBack = function() {
    if(!this.changed) {
     this.changed = true;
     this.targX = this.x+1000;
     this.targY = this.y+1000;
    }
  this.x+=(this.targX-this.x)/40;  
  this.y+=(this.targY-this.y)/40;
  if(abs(this.targX-this.x)<1) {
   game = "main";
   this.changed = false;
   this.doChange = false;
  }
  
};
var howChange = new changeScene();

        
draw = function() {

    if(game ==="play") {
    sky1.draw(-fighters[0].x+200, -fighters[0].y+200);
    drawUser();
    pushMatrix();
    translate(-fighters[0].x+200, -fighters[0].y+200);
    fighters[0].drawBullets();
    drawFighters();
    drawEnemies();
    popMatrix();
    textFPS();
    drawMiniMap(70, 330);
    if(enemies.length===0) {
      missionAcc = true;  
    }
    else if(fighters[0].damage>=100) {
     missionFail = true;   
    }
    if(missionAcc&&!missionFail) {
        missionAccFunc();
    }
    if(missionFail) {
        missionFailFunc();
    }
    }
    if(game==="main") {
        
        if(goUpgrade) {
          howChange.x+=9;
          howChange.y+=9;
          goAlpha+=2;
          if(goAlpha>255) {
           game="upgrade";   
          }
        }
        
        howChange.x+=1;
        howChange.y+=1;
        sky1.draw(howChange.x, howChange.y);
        if(howChange.doChange||goUpgrade) {
         playButton.x+=10;
         playButton.y+=10;
         howButton.x+=10;
         howButton.y+=10;
        }else{
         playButton.x = playButton.origX;
         playButton.y = playButton.origY;
         howButton.x = howButton.origX;
         howButton.y = howButton.origY;
        }
      playButton.draw(function() {goUpgrade = true;});
      howButton.draw(function() {howChange.doChange = true;});
      fill(200, 235, 255);
      textFont(chill);
      textSize(90);
      textAlign(CENTER, CENTER);
      text("MUTEX WARS", playButton.x, playButton.y-150);
      rect(playButton.x-180, playButton.y-120, 360, 5);
      rect(playButton.x-180, playButton.y-110, 360, 5);
      textAlign(LEFT, BOTTOM);
      textFont(ser);
      if(howChange.doChange) {
       howChange.change();   
      }
      fill(0, 0, 0, goAlpha);
      rect(0, 0, width, height);
    }
    if(game==="upgrade") {
        goAlpha-=3;
       background(50);
       drawButton("UPGRADE FIGHTER", 100, 320, 19, function() {game="fighter";});
       drawButton("START MISSION "+(levelArray+1), 51, 370,30, function() {game="play";
       levels[levelArray].play();
       fighters[0].bDam = gunUpgrade.up[0];
       fighters[0].shotSpeed = gunUpgrade.up[1];
       fighters[0].shieldMax = shieldUpgrade.up[0];
       fighters[0].shieldReg = shieldUpgrade.up[1];
       fighters[0].shield=fighters[0].shieldMax;
       fighters[0].x = 200;
       fighters[0].y = 200;
       fighters[0].rot = 0;
       fighters[0].kills = 0;
       fighters[0].damage = 0;
       missionAcc = false;
       missionFail = false;
       sky1.re();
       
       });
       noStroke();
       rect(50, 370, 300, 4);
       textAlign(CENTER, CENTER);
       fill(200);
       textSize(25);
       text("Total CC's: " + cc, 200, 50);
       textAlign(LEFT, BOTTOM);
       gunUpgrade.draw(100, 120);
       shieldUpgrade.draw(100, 210);
       fill(0, 0, 0, goAlpha);
      rect(0, 0, width, height);
       
    }
    if(game==="fighter") {
      background(50);
       drawButton("BACK", 175, 340, 19, function() {game="upgrade";});
       textAlign(CENTER, CENTER);
       fill(200);
       textSize(25);
       text("Total CC's: " + cc, 200, 50);
       textAlign(LEFT, BOTTOM);
       fightPaintJob.draw();
    }
    if(game==="how") {
        howChange.x+=1;
        howChange.y+=1;
        sky1.draw(howChange.x, howChange.y);
        
        fill(200, 225, 255);
        textSize(15);
        text(howText, mainButton.x-190, mainButton.y-330, 400, 400);
        if(howChange.doChange) {
         mainButton.x+=10;
         mainButton.y+=10;
        }else{
         mainButton.x = mainButton.origX;
         mainButton.y = mainButton.origY;
        }
      mainButton.draw(function() {howChange.doChange = true;});
      if(howChange.doChange) {
       howChange.changeBack();   
      }
    }
};

