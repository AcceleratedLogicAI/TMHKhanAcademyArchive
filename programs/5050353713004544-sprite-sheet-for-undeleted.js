// Story: Undeleted 
/**Base**/
/**
// Base
pushMatrix();
translate(200, 200);
strokeWeight(3);
stroke(143, 143, 143);
fill(148, 148, 148);
ellipse(0, 0, 40, 40);

// Hands
ellipse(20, 20, 10, 10);
ellipse(-20, 20, 10, 10);
// Eyes
stroke(209, 209, 209);
line(-5, 0, -5, 10);
line(5, 0, 5, 10);
popMatrix();
**/
/**Pistol**/
// Base
pushMatrix();
translate(200, 200);
strokeWeight(3);
stroke(143,143,143);
fill(148, 148, 148);
ellipse(0, 0, 40, 40);

//Pistol
rectMode(CENTER);
fill(102, 102, 102);
rect(0, 45, 10, 40, 20);
fill(148, 148, 148);

// Hands
ellipse(10, 50, 10, 10);
ellipse(-10, 30, 10, 10);
// Eyes
stroke(209, 209, 209);
line(-5, 0, -5, 10);
line(5, 0, 5, 10);
popMatrix();

