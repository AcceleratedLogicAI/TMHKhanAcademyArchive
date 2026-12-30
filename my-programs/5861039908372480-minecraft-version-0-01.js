//11/1/2021
//
// Variables
var worldY = 20;
var zombie = function(x, y, health, state, color){
this.x = x;
this.y = y;
this.y = worldY;
this.health = health;
this.state = state;
this.color = color;
};
zombie.prototype.draw = function(){
    noStroke();
    fill(0, 158, 5);
    pushMatrix();
    translate(this.x, this.y);
    // Head
rect(0, 0, 30, 30);
// Hair
fill(64, 191, 0);
rect(0, 0, 10, 20);
rect(0, 0, 30, 10);
// Eye
fill(0, 0, 0);
rect(20, 15, 10, 5);
// Body
fill(0, 173, 204);
rect(5, 30, 20, 50);
// Hand
fill(0, 143, 168);
 rect(10, 30, 10, 10);
    fill(0, 158, 5);
    rect(10, 40, 10, 30);
    // Foot
    fill(0, 143, 168);
    rect(5, 80, 20, 50);
    fill(153, 153, 153);
    rect(5, 120, 20, 10);
popMatrix();


};
zombie.prototype.click = function(){
// 1
var btn1y = 300;
var btn1x = 200;
var btn1w = 80;
var btn1h = 40;
// 2
var btn2x = 270;
var btn2y = 280;
var btn2w = 40;
var btn2h = 40;
// 3
var btn3x = 200;
var btn3y = 330;
var btn3w = 20;
var btn3h = 40;
// 4
var btn4x = 260;
var btn4y = 330;
var btn4w = 20;
var btn4h = 40;
if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
this.color = color(255, 0, 0);

}

if (mouseIsPressed && mouseX >= btn2x && mouseX <= btn2x + btn2w && mouseY <= btn2y + btn2h && mouseY >= btn2y){
this.color = color(255, 0, 0);


}
if (mouseIsPressed && mouseX >= btn3x && mouseX <= btn3x + btn3w && mouseY <= btn3y + btn3h && mouseY >= btn3y){
this.color = color(255, 0, 0);


}

if (mouseIsPressed && mouseX >= btn4x && mouseX <= btn4x + btn4w && mouseY <= btn4y + btn4h && mouseY >= btn4y){
this.color = color(255, 0, 0);


}
};
zombie.prototype.hit = function(){

};
var player = function(x, y, health){

};
zombie = new zombie(20, 20);
zombie.click();
zombie.draw();
