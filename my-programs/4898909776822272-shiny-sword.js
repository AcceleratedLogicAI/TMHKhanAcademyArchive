noStroke();
pushMatrix();
scale(1, 1.5);
// Blade
fill(161, 161, 161);
translate(200, 100);
quad(0, 0, 0, 100, 10, 100, 10, 10);
// Base
fill(0, 0, 0);
rect(0, 100, 10, 50);
// Balance
rect(0, 100, 30, 10);
popMatrix();
pushMatrix();
scale(-1, 1.5);
// Blade
fill(201, 201, 201);
translate(-200, 100);
quad(0, 0, 0, 100, 10, 100, 10, 10);
// Base
fill(0, 0, 0);
rect(0, 100, 10, 50);
// Balance
rect(0, 100, 30, 10);
popMatrix();
