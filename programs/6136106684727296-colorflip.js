// I'm still working on the ghost game, it's just taking a while, so I took a break for a little bit

/**CREDITS**//**
All code - Chromedog
Inspiration from a (non-video) game called flipslide made by Pandasaurus 
**/

//{
var scene = "menu";
var allscores = [["Chromedog",1813],["Coolcodingstudios",757],["The Multiverse Hero",816],["Nuclear Studios",1275],["whalien 52",685],["Malycia | Peace",892],["AMF",1222]];
allscores.sort(function(a, b){
    return b[1] - a[1];
});
var hiscore = 0;
smooth();

textFont(createFont("Trebuchet Ms"),30);
textAlign(3,3);
imageMode(3);
var scl1 = 1;
var scl2 = 1;
var keys = [];
for(var i = 0; i < 100; i++) {
keys[i] = false;    
}
keyPressed = function() {
    keys[keyCode] = true;    
};
keyReleased = function() {
    keys[keyCode] = false;    
};
var _Delay = 0;
var button = function(x, y, w, txt, func,txts,r){
    pushMatrix();
    
        
        textSize(txts);
        
        translate(x*scl1,y*scl2);//So we can rotate without it going wonky
        rotate(r);
        ellipse(0,0,w*scl1,w*scl2);//Its at 0,0 because we translated by x,y
        
   
        fill(0);//So we can see it. Notice I didn't type a fill command before the circle. That is so later, if somebody does fill(255, 0, 0); before they use this function, the button will be red
        text(txt, 0, 0);


            if(dist(mouseX,mouseY,x*scl1,y*scl2)<=(w*scl1)/2) {//Is the mouse inside the circle?
            
            cursor("pointer");//Then: change the mouse to the clicky hand,
            fill(0,20);//Make a transparent cirle on top of the button,
            ellipse(0,0,(w*scl1)+10,(w*scl2)+10);//Make it bigger so there's an outline
            
            if(mouseIsPressed && _Delay > 15) {//Is the mouse inside the circle and is it pressed? Also is the delay > 15?
            
            func();//Do the function for this button
            _Delay=0;//Set the delay used above to 0, so if you hold down, it pauses between doing the function
            
            }
            
        
        }
      
    popMatrix();
    };
//} Vars

//{
var RED = color(255,0,0);
var GREEN = color(0,255,0);
var YELLOW = color(255,255,0);
var BLUE = color(0,0,255);
var colors = [RED,GREEN,YELLOW,BLUE];
var side = 3;
var flip = false;
var prot = 0;
var rot = 0;
var rotty = 0;
var lrot = false;
var rrot = false;
var sqc = [BLUE,RED,GREEN,YELLOW];
var places = [BLUE,RED,false,false,YELLOW,GREEN,false,false];
//} In game vars

//{
var shift_func = function(type) {
    if(type==="left"){
        var nxt_ = [places[0],places[1]];
        places.splice(0,2);
        places.push(nxt_[0]);
        places.push(nxt_[1]);
        //println(places);
    }
    if(type==="right"){
        //println(places);
        var nxt = [places[6],places[7]];
        var nxt2 = [places[6],places[7],places[0],places[1],places[2],places[3],places[4],places[5]];
        places = nxt2;
        
        //println(places);
        //places.unshift(nxt[1]);
        ///println(places);
    }
    if(type==="flip") {
        if(places[2]===false) {
        var p0 = places[0];
        var p1 = places[1];
        places[0] = places[5];
        places[5] = p0;
        places[1] = places[4];
        places[4] = p1;
        }else{
        var p2 = places[2];
        var p3 = places[3];
        places[2] = places[7];
        places[7] = p2;
        places[3] = places[6];
        places[6] = p3;
        }
        //println(places);
    }
};
noStroke();
rectMode(3);
var turn_del = 0;
var handleKey = function(del,keycode,func,unkeycode) {
    unkeycode = unkeycode||"none";
    if(unkeycode!=="none") {
    if(turn_del>del&&keys[keycode]&&keys[unkeycode]===false) {
        func();
        turn_del = 0;
    } 
    if(keys[unkeycode]) {
    keys[unkeycode] = false;    
    }
    }else{
    if(turn_del>del&&keys[keycode]) {
        func();
        turn_del = 0;
    }    
    }
};
var sqr = function(pl,c,h) {
    this.pl = pl;
    this.c = c;
    this.h = h;
};
var lsttime;
var timer = 100;
var score = 0;
var next;
sqr.prototype.display = function() {
    fill(lerpColor(this.c,0,0.5));
    if(this.pl===1) {
    rect(175,175,40,40,0,0,Infinity,0);
    }
    if(this.pl===2) {
    rect(225,175,40,40,0,0,0,Infinity);
    }
    if(this.pl===3) {
    rect(175,225,40,40,0,Infinity,0,0);
    }
    if(this.pl===4) {
    rect(225,225,40,40,Infinity,0,0,0);
    }
    fill(this.c);
    if(this.pl===1) {
    rect(175,175,30,30,0,0,Infinity,0);
    if(this.h) {
    fill(lerpColor(this.c,0,0.5));
    rect(175,175,40,5);
    }else{
    fill(lerpColor(this.c,0,0.5));
    rect(175,175,5,40);
    }
    }
    if(this.pl===2) {
    rect(225,175,30,30,0,0,0,Infinity);
    if(this.h) {
    fill(lerpColor(this.c,0,0.5));
    rect(225,175,40,5);
    }else{
    fill(lerpColor(this.c,0,0.5));
    rect(225,175,5,40);
    }
    }
    if(this.pl===3) {
    rect(175,225,30,30,0,Infinity,0,0);
    if(this.h) {
    fill(lerpColor(this.c,0,0.5));
    rect(175,225,40,5);
    }else{
    fill(lerpColor(this.c,0,0.5));
    rect(175,225,5,40);
    }
    }
    if(this.pl===4) {
    rect(225,225,30,30,Infinity,0,0,0);
    if(this.h) {
    fill(lerpColor(this.c,0,0.5));
    rect(225,225,40,5);
    }else{
    fill(lerpColor(this.c,0,0.5));
    rect(225,225,5,40);
    }
    }
};
sqr.prototype.test = function() {
    if(this.pl===1&&this.h&&places[1]===this.c) {
        next();
    }
    if(this.pl===1&&!this.h&&places[2]===this.c) {
        next();
    }
    if(this.pl===2&&this.h&&places[4]===this.c) {
        next();
    }
    if(this.pl===2&&!this.h&&places[3]===this.c) {
        next();
    }
    if(this.pl===3&&this.h&&places[0]===this.c) {
        next();
    }
    if(this.pl===3&&!this.h&&places[7]===this.c) {
        next();
    }
    if(this.pl===4&&this.h&&places[5]===this.c) {
        next();
    }
    if(this.pl===4&&!this.h&&places[6]===this.c) {
        next();
    }    
};
var s1 = new sqr(2,RED,true);
var stest = new sqr(2,RED,true);
var howsqr = new sqr(2,RED,true);
var nextTimer = 0;
var completed = 0;
var test;
var redo = function() {
s1.pl = round(random(1,4));
s1.h = round(random(0,2));
s1.c = colors[round(random(0,3))];
stest.pl = s1.pl;
stest.h = s1.h;
stest.c = s1.c;
test(stest.pl,stest.h,stest.c);
};
var test = function(pl,h,c) {
    if(pl===1&&h&&places[1]===c) {
        redo();
    }
    if(pl===1&&!h&&places[2]===c) {
        redo();
    }
    if(pl===2&&h&&places[4]===c) {
        redo();
    }
    if(pl===2&&!h&&places[3]===c) {
        redo();
    }
    if(pl===3&&h&&places[0]===c) {
        redo();
    }
    if(pl===3&&!h&&places[7]===c) {
        redo();
    }
    if(pl===4&&h&&places[5]===c) {
        redo();
    }
    if(pl===4&&!h&&places[6]===c) {
        redo();
    }
};
var particle = function(x,y,col,life) {
    this.x = x;
    this.y = y;
    this.col = col;
    this.xv = random(-5,5)*2.5;
    this.yv = random(-5,5)*2.5;
    this.xa = -0.25;
    this.ya = -0.25;
    this.life = life;
    this.r = random(360);
    this.size = random(10,25);
    
};
particle.prototype.all = function() {
    this.life -=3;
    this.x += this.xv;
    this.y += this.yv;
    if(this.xv<0) {
    this.xv-=this.xa;    
    }else{
    this.xv+=this.xa;    
    }
    if(this.yv<0) {
    this.yv-=this.ya;    
    }else{
    this.yv+=this.ya;    
    }
    fill(lerpColor(this.col,0,0.5),this.life);
    pushMatrix();
    translate(this.x,this.y);
    rotate(this.r);
    rect(0,0,this.size,this.size);
    popMatrix();
    fill(this.col,this.life);
    pushMatrix();
    translate(this.x,this.y);
    rotate(this.r);
    rect(0,0,this.size-5,this.size-5);
    popMatrix();
    this.r+=this.xv;
};
particle.prototype.reset = function() {
    this.x = 200;
    this.y = 200;
    this.life = 255;
    this.xv = random(-5,5)*2.5;
    this.yv = random(-5,5)*2.5;
    this.r = random(360);
    this.size = random(10,25);
    
};
var particlesarray = [];
var particles = function() {
    for(var i in particlesarray) {
        particlesarray[i].all(); 
    }
};
next = function() {
nextTimer++;
lsttime = timer;
particlesarray = [];
if(nextTimer>5) {
for(var i = 0; i < 50; i++) {
    particlesarray.push(new particle(200,200,s1.c,random(255)));
}
score += round(timer+5);
timer = 100;
completed++;
nextTimer = 0;
s1.pl = round(random(1,4));
s1.h = round(random(0,2));
s1.c = colors[round(random(0,3))];
stest.pl = s1.pl;
stest.h = s1.h;
stest.c = s1.c;
test(stest.pl,stest.h,stest.c);
}
};
//} In game functions

//{
function logo(x,y,s,r) {
var c1 = color(255, 255/2, 255/5);
var c2 = color(255/5, 255/2, 255);
pushMatrix();
translate(x,y);
scale(s);
rotate(r);
translate(-200,-200);
noStroke();
rectMode(3);
fill(lerpColor(c1,c2,0));
rect(150,150,100,100);
fill(lerpColor(c1,c2,0.25));
rect(250,125,100,50);
fill(lerpColor(c1,c2,0.5));
rect(250,275,100,50);
fill(lerpColor(c1,c2,0.75));
rect(150,250,100,100);
fill(0);
popMatrix();
pushMatrix();
translate(x,y);
scale(s/2);
rotate(r);
translate(-130,-177.5);
beginShape();
vertex(150,106);
vertex(163,116);
bezierVertex(189,116,185,140,185,140);
bezierVertex(184,145,187,153,185,155);
bezierVertex(185,155,183,170,185,173);
bezierVertex(185,173,195,188,200,190);
bezierVertex(210,208,200,182,220,215);
bezierVertex(220,215,230,220,235,243);
bezierVertex(235,243,245,250,245,250);
bezierVertex(255,255,265,245,280,252);
bezierVertex(280,252,250,275,230,255);
bezierVertex(228,250,225,263,220,263);
bezierVertex(220,263,225,272,222,272);
bezierVertex(222,272,200,274,190,277);
vertex(189,275);
vertex(183,277);
bezierVertex(180,265,200,270,205,266);
bezierVertex(205,266,200,265,196,258);
bezierVertex(190,262,175,258,172,262);
bezierVertex(167,255,178,254,182,250);
bezierVertex(178,243,170,235,170,235);
bezierVertex(170,235,162,245,167,260);
bezierVertex(167,260,164,260,164,262);
bezierVertex(164,262,165,270,160,275);
bezierVertex(160,275,155,280,146,275);
bezierVertex(146,275,145,268,155,265);
bezierVertex(155,265,148,264,145,260);
bezierVertex(145,260,150,255,155,255);
bezierVertex(155,255,157,230,155,225);
bezierVertex(155,225,140,200,140,190);
bezierVertex(140,190,140,185,142,185);
bezierVertex(142,175,160,150,150,135);
bezierVertex(150,135,145,125,142,120);
bezierVertex(142,120,140,107,150,106);
endShape();
popMatrix();
}
var Logo = {
    x: 500,
    y: 500,
    s: 0,
    r: 360*5,
    xx: 100,
    yy: 200,
    ss: 0.5,
    rr: 0,
    go: true
    
};
var outlineText = function(msg,x,y,s,col) {
    textSize(s);
    fill(lerpColor(col,0,0.5));
    for(var i = 0; i < 360; i+=5) {
    text(msg,x+cos(i)*2,y+sin(i)*2);    
    }
    fill(col);
    text(msg,x,y);
};
background(0);
for(var x = 0; x <= 450; x+=37.5) {
    for(var y = 0; y <= 400; y+=40) {
        pushMatrix();
            translate(x,y);
            rotate(25);
            outlineText("Colorflip",0,0,19,lerpColor(255/2-50,255/2-70,y/400));
        popMatrix();
    }
}
var bdrop = get();
var backdrop = function() {
    pushMatrix();
    translate(200-frameCount%400,200);
    image(bdrop,0,0,400,400);
    image(bdrop,400,0,400,400);
    popMatrix();
    fill(0,150);
    rect(200,200,400,400);
};
var restartPlay = function() {
    s1 = new sqr(2,RED,true);
    nextTimer = 0;
    completed = 0;
    timer = 100;
    score = 0;
    side = 3;
    flip = false;
    prot = 0;
    rot = 0;
    rotty = 0;
    lrot = false;
    rrot = false;
    places = [BLUE,RED,false,false,YELLOW,GREEN,false,false];
    
};
var gameThing = function(r,s) {
    fill(200-cos(nextTimer*50)*20);
    pushMatrix();
    translate(200,200);
    rotate(r);
    scale(s,abs(s));
    translate(-200,-200);
    rect(200,200,100,100);
    stroke(0);
    strokeWeight(5);
    line(200,150,200,250);
    line(150,200,250,200);
    strokeWeight(25);
    point(200,200);
    noStroke();
    fill(lerpColor(BLUE,0,0.5));
    rect(140,225,20,50,0,0,0,Infinity);
    fill(lerpColor(RED,0,0.5));
    rect(140,175,20,50,Infinity,0,0,0);
    fill(lerpColor(GREEN,0,0.5));
    rect(260,225,20,50,0,0,Infinity,0);
    fill(lerpColor(YELLOW,0,0.5));
    rect(260,175,20,50,0,Infinity,0,0);
    fill(BLUE);
    rect(140,225,10,40,0,0,0,Infinity);
    fill(RED);
    rect(140,175,10,40,Infinity,0,0,0);
    fill(GREEN);
    rect(260,225,10,40,0,0,Infinity,0);
    fill(YELLOW);
    rect(260,175,10,40,0,Infinity,0,0);
    popMatrix();    
};
//} Functions

//{
var menuColor = RED;
var menuCstate = 1;
var menuCtimer = 0;
var menu = function() {
    background(0);
    backdrop();
    outlineText("ColorFlip",200,100,50,menuColor);
    outlineText("Co",127.5,100,50,RED);
    outlineText("lo",177.5,100,50,YELLOW);
    outlineText("Fl",237.5,100,50,GREEN);
    outlineText("ip",279,100,50,BLUE);
    outlineText("hiscore: "+hiscore,200,130,20,menuColor);
    fill(lerpColor(RED,0,0.5));
    button(200,250,75,"",function(){restartPlay();scene="play_1";},0,0);
    fill(RED);
    ellipse(200,250,65,65);
    fill(lerpColor(RED,0,0.5));
    triangle(192.5,240,192.5,260,212.5,250);
    fill(RED);
    pushMatrix();
    translate(200,250);
    scale(0.75);
    translate(-200,-250);
    triangle(192.5,240,192.5,260,212.5,250);
    popMatrix();
    fill(lerpColor(GREEN,0,0.5));
    button(100,250,75,"",function(){restartPlay();scene="how";},0,0);
    fill(GREEN);
    ellipse(100,250,65,65);
    outlineText("?",100,250,25,GREEN);
    fill(lerpColor(YELLOW,0,0.5));
    button(300,250,75,"",function(){restartPlay();scene="scores";},0,0);
    fill(YELLOW);
    ellipse(300,250,65,65);
    fill(lerpColor(YELLOW,0,0.5));
    rect(285,255,10,15);
    rect(300,247.5,15,30);
    rect(315,252.5,10,20);
    fill(YELLOW);
    rect(285,255,5,10);
    rect(300,247.5,10,25);
    rect(315,252.5,5,15);
    
};
var howpage = 0;
var how_del = 0;
var how = function() {
    how_del++;
    background(0);
    backdrop();
    outlineText("How to play",200,100,50,GREEN);
    if(howpage===0) {
    outlineText("You will control this rectangle.",200,200,20,GREEN);
    outlineText("A colored square will show up in one\nof the center tiles.",200,310,20,GREEN);
    pushMatrix();
    translate(0,50);
    gameThing(0,0.5);
    popMatrix();
    outlineText("Click to continue",200,375,20,frameCount%50>15?GREEN:0);
    }
    if(howpage===1) {
    outlineText("For this puzzle, a red square showed\nup in the top right tile.",200,190,20,GREEN);
    
    outlineText("Notice it has a horizontal line in it",200,310,20,GREEN);
    pushMatrix();
    translate(0,50);
    gameThing(0,0.5);
    popMatrix();
    outlineText("Click to continue",200,375,20,frameCount%50>15?GREEN:0);
    pushMatrix();
    translate(200,250);
    scale(0.5);
    translate(-200,-200);
    howsqr.display();
    popMatrix();
    }
    if(howpage===2) {
    outlineText("Our goal for this puzzle it to get\nthe rectangle to look like this.",200,190,20,GREEN);
    
    outlineText("Why? The rectangle's red part needs\nto be touching the square and the...",200,310,20,GREEN);
    pushMatrix();
    translate(0,50);
    gameThing(0,-0.5);
    popMatrix();
    outlineText("Click to continue",200,375,20,frameCount%50>15?GREEN:0);
    pushMatrix();
    translate(200,250);
    scale(0.5);
    translate(-200,-200);
    howsqr.display();
    popMatrix();
    }
    if(howpage===3) {
    outlineText("...horizontal line means the rectangle\nneeds to end up horizontally.",200,190,20,GREEN);
    
    outlineText("You can control the rectangle by\npressing the left arrow key to...",200,310,20,GREEN);
    pushMatrix();
    translate(0,50);
    gameThing(0,-0.5);
    popMatrix();
    outlineText("Click to continue",200,375,20,frameCount%50>15?GREEN:0);
    pushMatrix();
    translate(200,250);
    scale(0.5);
    translate(-200,-200);
    howsqr.display();
    popMatrix();
    }
    if(howpage===4) {
    outlineText("...rotate it counterclockwise, and\nthe right arrow key will rotate it\nclockwise.\nBut how do you get the red\nrectangle to go to the right place?\nYou can also press the space button to flip\nthe rectangle.\nThere will be a timer at the top. If it runs\nout and you haven't solved the puzzle,\nyou lose. Scoring is based on how\nlong it takes you to complete\neach puzzle. This may seem complicated,\nbut you'll get the hang of it.",200,240,15,GREEN);
    
    outlineText("Click to return to the menu.",200,375,20,frameCount%50>15?GREEN:0);
    pushMatrix();
    translate(200,250);
    scale(0.5);
    translate(-200,-200);
    
    popMatrix();
    }
    if(howpage===5) {
    restartPlay();
    scene = "menu";
    }
    if(mouseIsPressed&&how_del>10) {
    howpage++;
    how_del = 0;
    
    }
};
var end = function() {
    
    var s = score;
    if(s>hiscore) {
    hiscore = s;    
    }
    background(0);
    backdrop();
    outlineText("You ran out of time but\ngot a score of: "+s,200,100,30,YELLOW);
    fill(lerpColor(RED,0,0.5));
    button(200,300,75,"",function(){restartPlay();scene="play_1";},0,0);
    fill(RED);
    ellipse(200,300,65,65);
    fill(0);
    triangle(192.5,240+50,192.5,260+50,212.5,250+50);
    fill(lerpColor(GREEN,0,0.5));
    button(100,300,75,"",function(){restartPlay();scene="leadbe";},0,0);
    fill(GREEN);
    ellipse(100,300,65,65);
    fill(0);
    textSize(10);
    text("Be on the\nleaderboard",100,300);
    fill(lerpColor(BLUE,0,0.5));
    button(300,300,75,"",function(){restartPlay();scene="menu";},0,0);
    fill(BLUE);
    ellipse(300,300,65,65);
    fill(0);
    rect(300,307.5,20,15);
    triangle(280,300,320,300,300,280);
    fill(BLUE);
    rect(300,310,5,10);
};
var play_1 = function() {
    turn_del++;
    timer-=score/2500||0.25;
    background(0);
    backdrop();
    particles();
    gameThing(rot,side-2);
    
    handleKey(5,37,function(){lrot = true;});
    handleKey(5,39,function(){rrot = true;});
    handleKey(10,32,function(){flip = true;});
    
    if(flip&&side===3) {
        
        side = 1;
        flip = false;
        shift_func("flip");
        }
    if(flip&&side===1) {
        
        side = 3;
        flip = false;
        shift_func("flip");
        }
    if(lrot) {
        rot = lerp(rot,prot-90,0.5);
        if(keys[RIGHT]) {
        rot = prot-90;    
        }
        if(round(rot)===prot-90) {
            timer -= 10;
            rot = round(rot);
            prot = round(rot);
            rotty -= 90;
            lrot = false;
            shift_func("left");
        }
    }
    if(rrot) {
        rot = lerp(rot,prot+90,0.5);
        if(keys[LEFT]) {
        rot = prot+90;    
        }
        if(round(rot)===prot+90) {
            timer -= 10;
            rot = round(rot);
            prot = round(rot);
            rotty+=90;
            rrot = false;
            shift_func("right");
        }
    }
    if(rotty>270) {
    rotty = 0;    
    }
    if(rotty<0) {
    rotty = 270;    
    }
    
    s1.display();
    s1.test();
    fill(lerpColor(s1.c,0,0.5));
    rect(200,50,105,25);
    fill(s1.c);
    rect(200,50,round(timer),20);
    outlineText(score,200,20,25,s1.c);
    if(timer<0) {
    scene = "end";
    }    
};
var leadbe = function() {
    background(0);
    outlineText(hiscore,200,200,100,YELLOW);
    outlineText("Press the button that says spin-off.\nCopy the link that you are redirected\nto and paste in in the Tips & Thanks below\nwith a rating of this game (on a scale of\n1-10) to be on the leaderboard.",200,75,20,YELLOW);
    fill(lerpColor(BLUE,0,0.5));
    button(325,325,75,"",function(){restartPlay();scene="menu";},0,0);
    fill(BLUE);
    ellipse(325,325,65,65);
    fill(0);
    rect(325,307.5+25,20,15);
    triangle(280+25,325,320+25,325,325,280+25);
    fill(BLUE);
    rect(325,335,5,10);
};
var scores = function() {
    background(0);
    backdrop();
    outlineText("Top ten scores",200,50,50,YELLOW);
    if(allscores.length>=10) {
    for(var i = 0; i < 10; i++) {
    textAlign(2,3);
    outlineText((i+1)+") "+allscores[i][1]+" --- "+allscores[i][0],50,i*25+150,20,YELLOW);
    textAlign(3,3);
    }
    }else{
    for(var i = 0; i < allscores.length; i++) {
    textAlign(2,3);
    outlineText((i+1)+") "+allscores[i][1]+" --- "+allscores[i][0],50,i*25+150,20,YELLOW);
    textAlign(3,3);
    }  
    }
    fill(lerpColor(BLUE,0,0.5));
    button(325,325,75,"",function(){restartPlay();scene="menu";},0,0);
    fill(BLUE);
    ellipse(325,325,65,65);
    fill(0);
    rect(325,307.5+25,20,15);
    triangle(280+25,325,320+25,325,325,280+25);
    fill(BLUE);
    rect(325,335,5,10);
};
//} Scene functions

//{
draw = function() {
    if(Logo.go) {
    background(255);
logo(Logo.x,Logo.y,Logo.s,Logo.r);  
Logo.x = lerp(Logo.x,Logo.xx,0.1);
Logo.y = lerp(Logo.y,Logo.yy,0.1);
Logo.s = lerp(Logo.s,Logo.ss,0.1);
Logo.r = lerp(Logo.r,Logo.rr,0.1);
if(round(Logo.r)===0) {
    Logo.xx = 200;
    Logo.yy = 200;
    Logo.rr = -360;
    Logo.ss = 2;
}
if(round(Logo.r)===-360) {
    Logo.xx = 600;   
}
if(round(Logo.x)===600) {
    Logo.go = false;    
}
}else{
    menuCtimer++;
    if(menuCstate===1) {
    menuColor = lerpColor(menuColor,YELLOW,0.1);
    if(menuCtimer>50) {
    menuCstate = 2;
    menuColor = YELLOW;
    menuCtimer = 0;
    }
    }
    if(menuCstate===2) {
    menuColor = lerpColor(menuColor,GREEN,0.1);
    if(menuCtimer>50) {
    menuCstate = 3;
    menuColor = GREEN;
    menuCtimer = 0;
    }
    }
    if(menuCstate===3) {
    menuColor = lerpColor(menuColor,BLUE,0.1);
    if(menuCtimer>50) {
    menuCstate = 4;
    menuColor = BLUE;
    menuCtimer = 0;
    }
    }
    if(menuCstate===4) {
    menuColor = lerpColor(menuColor,RED,0.1);
    if(menuCtimer>50) {
    menuCstate = 1;
    menuColor = RED;
    menuCtimer = 0;
    }
    }
    _Delay++;
    cursor();
    switch(scene) {
        case "menu":
        menu();    
        break;
        case "play_1":
        play_1();    
        break;
        case "end":
        end();
        break;
        case "how":
        how();
        break;
        case "scores":
        scores();
        break;
        case "leadbe":
        leadbe();
    }
}
};
//} Draw function




