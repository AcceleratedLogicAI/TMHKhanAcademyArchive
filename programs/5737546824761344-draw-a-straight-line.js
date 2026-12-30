/*
How: Hold left-click to draw. Try to draw a straight line. Right click to clear. Start in the left shaded region and end in the right. Click next to see your results after you finished drawing.
*/

var points = [];
var slopes = [];

var scene = 0;

textFont(createFont("Verdana"));

var start = false, end = false;

var scenesButton = function(x, y, w, h, txt, txtX, txtY, txtSize){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.txt = txt;
    this.txtX = txtX;
    this.txtY = txtY;
    this.txtSize = txtSize;
};

scenesButton.prototype.isOver = function(){
    if(mouseX > this.x && mouseX < this.x+this.w && mouseY > this.y && mouseY < this.y+this.h){
        return true;
    }
    else{
        return false;
    }
};

scenesButton.prototype.draw = function() {
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(255, 140, 0);
    rect(this.x, this.y, this.w, this.h, 10);
    fill(0, 0, 0);
    textSize(this.txtSize);
    text(this.txt, this.txtX, this.txtY);
    
    if(mouseX > this.x && mouseX < this.x+this.w && mouseY > this.y && mouseY < this.y+this.h){
        cursor(HAND);
    }
};


var clear = function(arr){
    arr.splice(0, arr.length);
};

var next = new scenesButton(546, 2, 46, 20, "Next", 553, 18, 15);
var play = function() {
    scene = 0;
    background(255, 255, 255);
    
    noStroke();
    fill(163, 163, 163, 100);
    rect(0, 0, 69, height);
    fill(0, 0, 0, 100);
    rect(width-69, 0, 69, height);
    
    if(mouseIsPressed && mouseButton === LEFT){
        if(start === false && mouseX < 69){
            points.push([mouseX, mouseY]);
            start = true;
        }
        if(start === true && end === false){
            if(mouseX !== points[points.length-1][0] || mouseY !== points[points.length-1][1]){
                points.push([mouseX, mouseY]);
            }
        }
        if(start === true && end === false && mouseX > width-69){
            end = true;
        }
    }
    
    if(!mouseIsPressed){
        if(!(start && end)){
            clear(points);
            start = false;
            end = false;
        }
    }
    
    stroke(255, 0, 0);
    strokeWeight(3);
    noFill();
    beginShape();
    for(var i=0; i<points.length; i++){
        vertex(points[i][0], points[i][1]);
    }
    endShape();
    
    if(end){
        next.draw();
    }
};

var leftR = 69-300;
var rightR = width-69;

var checked = false;
var avg = 0;
var mad = 0;

var again = new scenesButton(237, 503, 96, 40, "Again", 262, 525, 17);
var result = function(){
    scene = 1;
    background(255, 255, 255);
    
    if(!checked){
        for(var i=1; i<points.length; i++){
            if(points[i-1][0] > 69){
                slopes.push(atan2(points[i][1]-points[i-1][1], points[i][0]-points[i-1][0]));
            }
        }
        
        for(var i=0; i<slopes.length; i++){
            avg += slopes[i];
        }
        avg /= slopes.length;
        
        for(var i=0; i<slopes.length; i++){
            mad += abs(avg - slopes[i]);
        }
        mad/=slopes.length;
        checked = true;
    }
    
    stroke(255, 0, 0, 125);
    strokeWeight(3);
    noFill();
    beginShape();
    for(var i=0; i<points.length; i++){
        if(points[i][0] > 69){
            vertex(points[i][0], points[i][1]);
        }
    }
    endShape();
    
    textSize(55);
    fill(0, 0, 0);
    textAlign(CENTER);
    if(mad === 0){
        text("Perfect!", 300, 100);
    }
    else if(mad < 5){
        text("Great!", 300, 100);
    }
    else if(mad < 10){
        text("Nice!", 300, 100);
    }
    else if(mad < 20){
        text("Hmmm", 300, 100);

    }
    else{
        text("Yikes!", 300, 100);
    }
    textSize(22);
    text("Your consistency was " + (100-mad).toFixed(3) + "%", 300, 174);
    
    textAlign(CORNER);
    again.draw();
    
};

draw = function() {
    cursor("default");
    if(scene === 0){
        play();
    }
    else if(scene === 1){
        result();
    }
};


mouseOut = function(){
    if(!(start && end) && scene === 0){
        clear(points);
        start = false;
        end = false;
    }
};

mouseClicked = function(){
    if(scene === 0 && next.isOver() && end === true){
        scene = 1;
    }
    else if(scene === 1 && again.isOver()){
        clear(points);
        clear(slopes);
        start = false;
        end = false;
        avg = 0;
        mad = 0;
        scene = 0;
        checked = false;
    }
    else if(scene === 0 && mouseButton === RIGHT){
        clear(points);
        start = false;
        end = false;
    }
};