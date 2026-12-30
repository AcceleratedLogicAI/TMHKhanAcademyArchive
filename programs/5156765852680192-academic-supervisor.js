// General Variables
var scene = 1;
// Interest Variables
var listOfInterests = ["Math", "Science", "Social Studies", "Computer Science"];
var Btn = function(x, y, w, h, r, g, b, textR, textG, textB, textS, t, subject){
    
this.x = x;
this.y = y;
this.w = w;
this.h = h;
this.r = r;
this.g = g;
this.b = b;
this.t = t;
this.subject = subject;


Btn.prototype.click = function() {
    if (mouseIsPressed && mouseX >= this.x && mouseX <= this.x + this.w && mouseY <= this.y + this.h && mouseY >= this.y){
   scene = this.goToScene;
}
};

Btn.prototype.draw = function() {
    textMode(CENTER);
    noStroke();
    fill(r, g, b);
    rect(this.x, this.y, this.w, this.h);
};



};
var playButton = function(x, y, w, h){
    fill(0, 0, 0);
    rect(x, y, w, h);
    if (mouseIsPressed && mouseX >= x && mouseX <= x + w && mouseY <= y + h && mouseY >= y){

   scene = "quiz";
    }
    
};
var Btn1 = Btn(20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 200, 20);
draw = function() {
    if (scene === 1){
        background(219, 219, 219);
playButton(200, 200, 200, 20);}
    if (scene === "quiz"){
        background(0, 0, 0);
    }
};
