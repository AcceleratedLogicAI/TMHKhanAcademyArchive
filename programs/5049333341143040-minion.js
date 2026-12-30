//Sub: https://www.khanacademy.org/cs/-/4706293902163968

//Reference: https://pngimg.com/image/36291

function drawMinion(x, y, size, type) {
    
if (type === "facing-front") {
pushMatrix();

//Change Scale & Translate
scale(size);
translate(x, y);

//Hair
stroke(0, 0, 0);
strokeWeight(2);
line(70, 20, 70, 25);
line(65, 20, 70, 25);
line(75, 20, 70, 25);

//Body
noStroke();
fill(255, 217, 0);
ellipse(70, 50, 40, 50);
rect(50, 50, 40, 50);
ellipse(70, 100, 40, 25);

//Google Strap
fill(0, 0, 0);
rect(52, 37, 36, 5, 2);
fill(255, 255, 255);
rect(60, 37, 2, 5);
rect(78, 37, 2, 5);

//Eye
noStroke();
fill(255, 255, 255);
ellipse(70, 40, 15, 9.5);
fill(0, 0, 0);
ellipse(70, 40, 5, 5);

//Google
noFill();
stroke(0, 0, 0);
strokeWeight(3);
ellipse(70, 40, 15, 15);

//Smile
noFill();
stroke(0, 0, 0);
strokeWeight(2);
arc(70, 55, 30, 20, 40, 140);

//Suspender Straps
noStroke();
pushMatrix();
rotate(-15);
fill(0, 77, 255);
rect(60, 92, 10, 2.5);
popMatrix();
pushMatrix();
rotate(15);
fill(0, 77, 255);
rect(67, 56, 10, 2.5);
popMatrix();

//Block Strap Edges
fill(255, 255, 255);
rect(90, 50, 10, 50);
rect(40, 50, 10, 50);

//Arms
noStroke();
fill(255, 217, 0);
pushMatrix();
rotate(60);
rect(111, -38, 30, 7.5, 50);
popMatrix();
pushMatrix();
rotate(-60);
rect(-70, 82, 30, 7.5, 50);
popMatrix();

//Hands
fill(0, 0, 0);
ellipse(41, 100, 10, 10);
ellipse(98, 102, 10, 10);

//Suspenders
fill(0, 77, 255);
rect(55, 70, 30, 30);
arc(70, 99, 40, 30, 0, 180);
pushMatrix();
translate(60, 70);
triangle(20, 20, 30, 30, 20, 30);
popMatrix();
pushMatrix();
rotate(270);
translate(-120, 30);
triangle(20, 20, 30, 30, 20, 30);
popMatrix();
fill(255, 217, 0);
arc(70, 69, 35, 7.5, 0, 180);
fill(0, 0, 0);
ellipse(82, 75, 3, 3);
ellipse(58, 75, 3, 3);

//Legs
fill(0, 77, 255);
rect(57.5, 108, 10, 15, 20);
rect(72.5, 108, 10, 15, 20);
fill(0, 0, 0);
ellipse(63, 120, 10, 10);
ellipse(78, 120, 10, 10);

popMatrix();


} else if (type === "facing-left") {
pushMatrix();

//Change Scale & Translate
scale(size);
translate(x, y);    

//Hair
stroke(0, 0, 0);
strokeWeight(2);
line(70, 20, 70, 25);
line(65, 20, 70, 25);
line(75, 20, 70, 25);

//Body
noStroke();
fill(255, 217, 0);
ellipse(70, 50, 40, 50);
rect(50, 50, 40, 50);
ellipse(70, 100, 40, 25);

//Google
fill(0, 0, 0);
rect(87.5, 40, 7, 20, 10);

//Google Strap
fill(0, 0, 0);
rect(50, 45, 40, 7.5);
fill(255, 255, 255);
rect(87, 45, 1, 7.5);

//Smile
pushMatrix();
noFill();
stroke(0, 0, 0);
strokeWeight(2);
arc(95, 63, 25, 10, 0, 180);
popMatrix();

//Block Edge Of Smile
noStroke();
fill(255, 255, 255);
rect(90, 61, 20, 20);

//Back Arm
pushMatrix();
rotate(40);
fill(255, 217, 0);
rect(90, 20, 10, 40, 10);
popMatrix();

//Suspenders
noStroke();
fill(0, 77, 255);
rect(50, 75, 40, 25);
arc(70, 96, 40, 40, 0, 180);

//Front Arm
pushMatrix();
rotate(-50);
fill(255, 217, 0);
rect(-20, 110, 10, 40, 10);
popMatrix();

//Hands
fill(0, 0, 0);
ellipse(101.5, 105, 10, 10);
ellipse(36, 105, 10, 10);

//Legs
pushMatrix();
translate(40, -15);
rotate(20);
fill(0, 77, 255);
rect(57.5, 108, 10, 15, 20);
fill(0, 0, 0);
ellipse(63, 120, 10, 10);
popMatrix();
pushMatrix();
translate(-24, 24);
rotate(-15);
fill(0, 77, 255);
rect(72.5, 108, 10, 15, 20);
fill(0, 0, 0);
ellipse(78, 120, 10, 10);
popMatrix();

popMatrix();


} else if (type === "facing-right") {
pushMatrix();

//Change Scale & Translate
scale(size);
translate(x, y);    

//Hair
stroke(0, 0, 0);
strokeWeight(2);
line(70, 20, 70, 25);
line(65, 20, 70, 25);
line(75, 20, 70, 25);

//Body
noStroke();
fill(255, 217, 0);
ellipse(70, 50, 40, 50);
rect(50, 50, 40, 50);
ellipse(70, 100, 40, 25);

//Google
fill(0, 0, 0);
rect(47.5, 40, 7, 20, 10);

//Google Strap
fill(0, 0, 0);
rect(50, 45, 40, 7.5);
fill(255, 255, 255);
rect(55, 45, 1, 7.5);

//Smile
pushMatrix();
noFill();
stroke(0, 0, 0);
strokeWeight(2);
arc(47.5, 63, 25, 10, 0, 180);
popMatrix();

//Block Edge Of Smile
noStroke();
fill(255, 255, 255);
rect(30, 61, 20, 20);

//Back Arm
pushMatrix();
rotate(40);
fill(255, 217, 0);
rect(90, 20, 10, 40, 10);
popMatrix();

//Suspenders
noStroke();
fill(0, 77, 255);
rect(50, 75, 40, 25);
arc(70, 96, 40, 40, 0, 180);

//Front Arm
pushMatrix();
rotate(-50);
fill(255, 217, 0);
rect(-20, 110, 10, 40, 10);
popMatrix();

//Hands
fill(0, 0, 0);
ellipse(101.5, 105, 10, 10);
ellipse(36, 105, 10, 10);

//Legs
pushMatrix();
translate(40, -15);
rotate(20);
fill(0, 77, 255);
rect(57.5, 108, 10, 15, 20);
fill(0, 0, 0);
ellipse(63, 120, 10, 10);
popMatrix();
pushMatrix();
translate(-24, 24);
rotate(-15);
fill(0, 77, 255);
rect(72.5, 108, 10, 15, 20);
fill(0, 0, 0);
ellipse(78, 120, 10, 10);
popMatrix();

popMatrix();

}

}

//Main Minion
drawMinion(-5, -7.5, 3, "facing-front");

//Front Minion
drawMinion(0, 0, 1, "facing-front");

//Left Minion
drawMinion(0, 110, 1, "facing-left");

//Back Minion
drawMinion(260, 0, 1, "facing-back");

//Right Minion
drawMinion(260, 110, 1, "facing-right");