// Variables
    var cubeOn = -7;

draw = function() {
    background(255, 255, 255);
    // Base Cube
var deathCube = function(x, y, s, r){
    noStroke();
pushMatrix();
translate(x, y);
scale(s);
rotate(r);
rectMode(CENTER);
    // Base
    fill(0, 0, 0);
    rect(0, 0, 100, 100);
    // Laser 
    fill(255, 43, 43);
    rect(0, 0, 100, 10);
    quad(0, 30, -30, 0, 0, -30, 30, 0);
popMatrix();
};
// Turning on Cube
var deathCube1 = function(x, y, s, r){
    
    noStroke();
pushMatrix();
translate(x, y);
scale(s);
rotate(r);
rectMode(CENTER);
    // Base
    fill(0, 0, 0);
    rect(0, 0, 100, 100);
    // Laser 
    fill(cubeOn, 0, 0);
    rect(0, 0, 100, 10);
    quad(0, 30, -30, 0, 0, -30, 30, 0);
popMatrix();

};
// Broken Cube
var deathCube2 = function(x, y, s, r){
    noStroke();
pushMatrix();
translate(x, y);
scale(s);
rotate(r);
rectMode(CENTER);
    // Base
    fill(0, 0, 0);
    rect(0, 0, 100, 100);
    // Laser 
    fill(255, 43, 43);
    rect(0, 0, 100, 10);
    quad(0, 30, -30, 0, 0, -30, 30, 0);
    // Broken Parts
    beginShape();
    vertex(-45, 10);
    vertex(-40, 35);
    vertex(-20, 40);
    vertex(-30, 20);
    vertex(-10, 20);
    endShape();
    // Broken Parts
    beginShape();
    vertex(45, 10);
    vertex(40, 35);
    vertex(17, 40);
    vertex(30, 20);
    vertex(10, 20);
    endShape();
    // Spike
    fill(64, 64, 64);
    triangle(50, -50, -50, -50, 0, -125);
popMatrix();
};
deathCube(200, 200, 1, 0);
deathCube1(50, 200, 1, 0);
deathCube2(350, 200, 1, 0);
cubeOn++;
};
