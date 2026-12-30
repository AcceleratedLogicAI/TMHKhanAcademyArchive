noStroke();
scale(1.5);

/** Player **/
function player() {
    
//Head
fill(255, 204, 84);
ellipse(50, 50, 30, 30);

//Back Arm
pushMatrix();
fill(255, 204, 84);
rotate(50);
rect(80, 20, 10, 20, 50);
fill(130, 130, 130);
rect(80, 35, 10, 10);
popMatrix();

//Legs
pushMatrix();
rotate(5);
fill(255, 204, 84);
rect(45, 95, 10, 27.5, 50);
fill(130, 130, 130);
rect(45, 115, 10, 10);
popMatrix();

pushMatrix();
rotate(-10);
fill(255, 204, 84);
rect(35, 105, 10, 27.5, 50);
fill(130, 130, 130);
rect(35, 125, 10, 10);
popMatrix();

//Shirt
fill(250, 84, 47);
rect(35, 62.5, 30, 40, 10);

//Front Arm
pushMatrix();
fill(255, 204, 84);
rotate(-50);
rect(-30, 90, 10, 35, 50);
fill(130, 130, 130);
rect(-30, 115, 10, 10);
popMatrix();

}
player();

/** Plane **/
function plane() {
pushMatrix();
rotate(90);
translate(-50, -150);
//Body
ellipse(150, 150, 20, 110);

//Wings
pushMatrix();
translate(300, 280);
rotate(180);
triangle(150, 150, 250, 130, 50, 130);
popMatrix();

//Propeller
rect(125, 95, 50, 2);

//Back
rect(135, 200, 30, 10);
popMatrix();
}
plane();

/** Coin **/
function coin() {
    fill(255, 200, 3);
    ellipse(200, 50, 15, 15);
    fill(0, 0, 0);
    textFont("", 8);
    text("$", 198, 52.5);
}
coin();