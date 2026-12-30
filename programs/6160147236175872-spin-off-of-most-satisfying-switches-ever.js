//Added more and doubled the speed

rectMode(CENTER);
ellipseMode(CENTER);

var MC = false;
var collision = function(x,y,w,h,x2,y2){
    if(x2 >= x - w/2 && x2 <= x + w/2 && y2 >= y - h/2 && y2 <= y + h/2){
        //println("hit");
        return true;
        
    }
};
var changeNumber = function(start, target, speed) {
    return lerp(start, target, speed);
};

var toggleSwitch = function(x, y, s) {
    this.toggle = false;
    this.x = x;
    this.y = y;
    this.s = s;
    this.toggleX = x-s/4;
    this.speed = 0.1;
};
toggleSwitch.prototype.run = function() {
    noStroke();
    fill(201, 201, 201);
    rect(this.x, this.y, this.s, this.s/2, 10);
    fill(lerpColor(color(175, 50, 50), color(50, 175, 50), ((((this.toggleX-this.x)*2)+50))/100));
    //println((((this.toggleX-this.x)*2)+50));
    rect(this.x, this.y, this.s, this.s/2, 10);
    fill(10, 10, 10);
    rect(this.toggleX, this.y, this.s/3, this.s/3, 10);
    
    if(!this.toggle){
        this.toggleX = changeNumber(this.toggleX, this.x-this.s/4, this.speed);
    }else{
        this.toggleX = changeNumber(this.toggleX, this.x+this.s/4, this.speed);
    }
    
    if(collision(this.x, this.y, this.s, this.s/2, mouseX, mouseY) && MC){
        if(this.toggle){
            this.toggle = false;
        }else{
            this.toggle = true;
        }
    }
};

var switches = [];
for(var i = 0; i < 5; i++){
    switches.push(new toggleSwitch(200, i*75+45, 100));
    switches.push(new toggleSwitch(325, i*75+45, 100));
    switches.push(new toggleSwitch(75, i*75+45, 100));
}
draw = function() {
    background(255);
    for(var i = 0; i < switches.length; i++){
        switches[i].run();
    }
    
    MC = false;
    mouseClicked = function() {
        MC = true;
    };
};