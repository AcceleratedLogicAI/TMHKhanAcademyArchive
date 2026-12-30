// The Variables
var placex = random(20, 300);
var placey = random(20, 300);
var x = random(100, 300);
var c = [0, 100, 0, 200, 0, 300, 0, 400];
var f = 1;
var y = 0;
var mx = 1;
var my = 1;
var part1 = 0;
var part2 = 0;
draw = function() {
// The Background
background(255, 255, 255);
// the AI object
var ai = function(x, y, tx, ty){
 this.x = 0;
 this.y = 0;
 this.mx = random(0, 600);
 this.my = random(0, 600);
};
var ai = new ai(20, 20, 20, 40);
ai.prototype.fun = function() {
// The Body
noStroke();
fill(255, 0, 0);
rect(this.x, this.y, 27, 41, 21);
// The Feet
rect(this.x + 3, this.y + 37, 9, 15, 10);
rect(this.x + 16, this.y + 37, 9, 15, 10);
// The Backpack
rect(this.x - 8, this.y + 7, 11, 22, 10);
// The Glass
fill(0, 255, 255);
rect(this.x + 16, this.y + 11, 14, 8);   
};
    
};
// The AI
x = x + mx;
y = y + my;
if (x >= placex){
mx = 0;
part1 = 1;
}
if (y >= placey){
my = 0;
part2 = 1;
}
if (part1 + part2 === 2){

}

};
