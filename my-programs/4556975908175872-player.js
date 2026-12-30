// jshint esnext:true
/**Man, it's been a while since I was on KA**/
draw = function() {
let hair = random(0, 2);
let hair1 = random(0, 2);
background(255, 255, 255);
// Normal No Gun
/**{pushMatrix();
translate(200, 200);
strokeWeight(4);
stroke(0, 164, 209);
for (var i = 0; i <= 40; i+=10){
line(-20 + cos(i*455), 20 - i, -40 - hair^hair1, 20- i);
}
fill(65, 212, 252);
// Hands
rect(10, 20, 20, 20, 20);
rect(10, -40, 20, 20, 20);
// Base
ellipse(0, 0, 60, 60);
// Sunglasses 🕶
noStroke();
fill(0, 0, 0);
rect(0, -20, 10, 40, 20);
rect(0, -20, 15, 20, 200);
rect(0, 0, 15, 20, 200);
popMatrix();}**/
// With pistol
/**{pushMatrix();
translate(200, 200);
strokeWeight(4);
stroke(0, 164, 209);
for (var i = 0; i <= 40; i+=10){
line(-20 + cos(i*455), 20 - i, -40 - hair^hair1, 20- i);
}
// Pistol
stroke(74, 74, 74);
fill(125, 125, 125);
rect(0, -5, 70, 10, 40);
// Hands
fill(65, 212, 252);
stroke(0, 164, 209);
rect(40, 0, 20, 20, 20);
rect(20, -20, 20, 20, 20);
// Base
ellipse(0, 0, 60, 60);
// Sunglasses 🕶
noStroke();
fill(0, 0, 0);
rect(0, -20, 10, 40, 20);
rect(0, -20, 15, 20, 200);
rect(0, 0, 15, 20, 200);
popMatrix();}**/
// With Shotgun
/**{pushMatrix();
translate(200, 200);
strokeWeight(4);
stroke(0, 164, 209);
for (var i = 0; i <= 40; i+=10){
line(-20 + cos(i*455), 20 - i, -40 - hair^hair1, 20- i);
}
// Shotgun
stroke(74, 74, 74);
fill(143, 143, 143);
rect(0, -5, 100, 10, 40);
fill(255, 92, 92);
rect(70, -5, 10, 10, 40);
// Hands
fill(65, 212, 252);
stroke(0, 164, 209);
rect(40, 0, 20, 20, 20);
rect(20, -20, 20, 20, 20);
// Base
ellipse(0, 0, 60, 60);
// Sunglasses 🕶
noStroke();
fill(0, 0, 0);
rect(0, -20, 10, 40, 20);
rect(0, -20, 15, 20, 200);
rect(0, 0, 15, 20, 200);
popMatrix();}**/
// With Rocket Launcher
{pushMatrix();
translate(200, 200);
strokeWeight(4);
stroke(0, 164, 209);
for (var i = 0; i <= 40; i+=10){
line(-20 + cos(i*455), 20 - i, -40 - hair^hair1, 20- i);
}
// Shotgun
stroke(74, 74, 74);
fill(143, 143, 143);
rect(0, -10, 100, 20, 40);
fill(162, 0, 255);
rect(80, -5, 20, 10, 40);
// Hands
fill(65, 212, 252);
stroke(0, 164, 209);
rect(40, 10, 20, 20, 20);
rect(20, -30, 20, 20, 20);
// Base
ellipse(0, 0, 60, 60);
// Sunglasses 🕶
noStroke();
fill(0, 0, 0);
rect(0, -20, 10, 40, 20);
rect(0, -20, 15, 20, 200);
rect(0, 0, 15, 20, 200);
popMatrix();}

};
