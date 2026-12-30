/*
Apply in the thread below to have me make you your own custom logo!
Just follow the instructions and fill out the form and I'll add you to the list!

Payment: Subscription to me suggested. Nothing required. :)
*/


var w = 400;

var Particles = function(x, y){
    
this.circ = 2;//rect or circle change to true or false

this.x = x;
this.y = y;

this.xs = random(-2, 2);
this.ys = random(-4, 0);

this.o = 300;

this.rot = 0;

this.w = 100;

this.live = true;


};

Particles.prototype.run = function(){
textSize(30);

this.x+=this.xs;
this.y+=this.ys;

noStroke();

this.w-=0.9;

if(this.circ===2){
    rectMode(CENTER);
    
    pushMatrix();
    
    translate(this.x, this.y);
    rotate(this.rot);
    
    fill(255, 34, 0, this.o);
    rect(0, 0, this.w, this.w);
    
    popMatrix();
    
    this.rot+=this.ys*this.xs;
    
    this.o-=5;
    this.w-=0.6;
    
    if(this.o<=0){
        this.live = false;
    }
}

};

var parts = [];

var x = 400;

draw = function() {
    background(0);
    
    textAlign(CENTER, CENTER);
    textFont(createFont("Trebuchet MS Italic"));
    
    parts.push(new Particles(random(0, 400), 444));
    
    for(var i = parts.length-1; i>0; i--){
        parts[i].run();
        
        
        
        if(parts[i].live===false){
            parts.splice(i, 1);
        }
        
        
    }
    fill(255);
    rectMode(CORNER);
    rect(x, 130, 800, 50);
    fill(0, 230+sin(frameCount*12)*150);
    textSize(31);
    
    translate(200, 151);
    rotate(0+sin(frameCount*150));
    text("Captain Longtreader", 0, 0);
    resetMatrix();
    
    textFont(createFont("Trebuchet MS Bold"));
    translate(200, 229);
    rotate(-3);
    textSize(50);
    fill(255);
    text("Logos+", 0, 0);
    resetMatrix();
    textFont(createFont("Trebuchet MS Italic"));
    
    fill(255);
    textSize(17);
    text("Follow the instructions in the thread below\nand sign up for a custom logo !", 200, 376);
    x-=10;
    
    if(x<-800){
        x = 400;
    }
};
