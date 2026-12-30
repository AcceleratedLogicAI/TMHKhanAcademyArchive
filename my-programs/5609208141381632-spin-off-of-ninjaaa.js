// an x variable
var x = -100;
// y variable
var y = 310;
// a draw function snow is falling
draw = function() {
    // a nice blue background
    background(0, 255, 170);
    // ninja function
    var Ninja = function(ninjaX, ninjaY, R, G, B){
        // the mode of the rectangle
        rectMode(CENTER);
        // NO stroke
        noStroke();
        // RGB
        fill(R, G, B);
        // ninja body
        rect(ninjaX, ninjaY, 50, 80);
        // ninja skin
        fill(255, 154, 107);
        rect(ninjaX, ninjaY - 16, 45, 20);
        // eyeSize
        strokeWeight(12);
        // eyes
        stroke(0, 0, 0);
        line(ninjaX - 8, ninjaY - 14, ninjaX - 8, ninjaY - 14);
        line(ninjaX + 8, ninjaY - 14, ninjaX + 8, ninjaY - 14);
        // angry eyebrows
        strokeWeight(1.75);
        line(ninjaX - 15, ninjaY - 24, ninjaX - 2, ninjaY - 20);
        line(ninjaX + 15, ninjaY - 24, ninjaX + 2, ninjaY - 20);
        // gold belt
        fill(255, 183, 0);
        noStroke();
        rect(ninjaX, ninjaY + 14, 50, 10);
        // arm 
        fill(R, G, B);
        rect(ninjaX + 35, ninjaY + 1, 20, 15);
        // sword
        fill(97, 97, 97);
        rect(ninjaX + 50, ninjaY - 44, 10, 130);
        rect(ninjaX + 50, ninjaY + -13, 40, 10);
    };
    // calling the ninja function
    Ninja(x, y, 0, 0, 0);
    // making the ninja move
    x += 3;
    // making ninja teleport back when of screen
    if(x > 500){
        x = -100;
    }
    // ground
    fill(0, 150, 0);
    rect(200, 375, width, 50);
    // fly button
    strokeWeight(8);
    stroke(0, 0, 0);
    fill(255, 0, 0);
    rect(200, 100, 120, 100);
    textSize(71);
    textAlign(CENTER, CENTER);
    textFont(createFont("arial"));
    fill(0, 0, 0);
    text("Fly", 200, 100);
};
