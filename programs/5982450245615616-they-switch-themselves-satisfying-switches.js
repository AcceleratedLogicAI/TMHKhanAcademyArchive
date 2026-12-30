/**
 Update 19/7
 Added click mode and auto play switches
 Adjusted switch logic to allow elongated switches
*/

// speed of switch (restart to see changes)
var switchSpeed = 10;
// speed of moving along switches
var speed = 6;
// how long between each cycle
var waitBetween = 0;


var _switch = function(x, y, w, h, colH){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.colH = colH;
    this.toggled = false;
    this.canToggle = false;
    this.off = 0;
    this.t = 0;
    this.m = 1;
    this.speed = speed;
    this.swSpeed = switchSpeed;
};
_switch.prototype.over = function(){
    return mouseX>this.x-this.w/2&&mouseX<this.x+this.w/2&&mouseY>this.y-this.h/2&&mouseY<this.y+this.h/2;
};
_switch.prototype.toggle = function(){
    this.toggled = !this.toggled;
    this.m = 0;
};
_switch.prototype.reset = function(){
    this.canToggle = true;
    this.t = this.off+5;
};
_switch.prototype.draw = function() {
    noStroke();
    fill(80, 80, 100);
    rect(this.x-this.w/2, this.y-this.h/2, this.w, this.h, 50);
    strokeWeight(this.h-6);
    colorMode(HSB);
    if(this.toggled){
        stroke(lerp((this.colH+127.5)%255, this.colH, this.m), 255, 240);
        point(lerp(this.x-this.w/2+this.h/2, this.x+this.w/2-this.h/2, this.m), this.y);
    }else {
        stroke(lerp(this.colH, (this.colH+127.5)%255, this.m), 220, 255);
        point(lerp(this.x+this.w/2-this.h/2, this.x-this.w/2+this.h/2, this.m), this.y);
    }
    colorMode(RGB);
    this.m += switchSpeed/200;
    this.m *= 1+switchSpeed/100;
    if(this.m > 1){
        this.m = 1;
    }
    this.t -= this.speed/10;
    if(this.t < 0 && this.canToggle){
        this.canToggle = false;
        this.toggle();
    }
};

var switches = [];
var posRect = {x:50,y:80,w:500,h:500};
var spacing = {x:49,y:29, xs:10, ys:8};
var setup = function(){
    smooth();
    frameRate(60);
    textAlign(CENTER, CENTER);
    textFont(createFont("Arial Bold"));
    
    for(var i=posRect.x;i<posRect.x+posRect.w;i+=spacing.x){
        for(var o=posRect.y;o<posRect.y+posRect.h;o+=spacing.y){
            var h = map(i+o, posRect.x+posRect.y, posRect.x+posRect.y+posRect.h+posRect.w, 0, 255);
            var cur = new _switch(i, o, spacing.x-spacing.xs, spacing.y-spacing.ys, h);
            cur.off = cur.t = h/5;
            switches.push(cur);
        }
    }
};
setup();

var w = waitBetween;
var canClick = true;
var clickMode = false;
var autoPlay = false;
var ccs = new _switch(81,38,60,20,124);
var aps = new _switch(512,38,60,20,45);
draw = function() {
    background(255);
    for(var i=0;i<switches.length;i++){
        switches[i].draw();
    }  
    if(switches[switches.length-1].canToggle === false){
        w --;
        if(w < 0){
            if(autoPlay){
                for(var i=0;i<switches.length;i++){
                    switches[i].reset();
                }
                w = waitBetween;
            }else {
                canClick = true;
            }
        }
    }
    ccs.draw();
    aps.draw();
    fill(50,50,100);
    textSize(12);
    text("Individual click mode",79,16);
    text("Toggle auto play",510,16);
    textSize(24);
    text("Satisfying switches\nThey switch themselves", 300, 29);
};

mouseClicked = function(){
    if(canClick && !autoPlay && !clickMode && mouseY > 60){
        for(var i=0;i<switches.length;i++){
            switches[i].reset();
        }
        w = waitBetween;
        canClick = false;
    }
    if(ccs.over()){
        ccs.toggle();
        clickMode = ccs.toggled;
    }
    if(aps.over()){
        aps.toggle();
        autoPlay = aps.toggled;
    }
    if(clickMode){
        for(var i=0;i<switches.length;i++){
            if(switches[i].over()){
                switches[i].toggle();
            }
        }
    }
};
