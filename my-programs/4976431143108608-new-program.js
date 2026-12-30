pushMatrix();
translate(100, 250);
// Base
noStroke();
fill(0, 0, 0);
rect(0, 0, 400, 50);
// Pillars
rect(0, 0, 20, -100);
rect(380, 0, 20, -100);
// Ceiling
triangle(0, -100, 200, -200, 400, -100);
// Burger in the Front
// You found the Easter Egg, Put "Hey TMH, really liked this simulation." I'll reply, "Thanks, subscribe if you want some more projects like this." You'll reply, "COOKIE MONSTER!" Then you'll subscribe. Easy, Right?
// First Bun
fill(255, 200, 0);
arc(200, -150, 50, 40, -180, 0);
// Tomato
fill(255, 46, 46);
rect(175, -150, 50, 10);
// Patty
fill(148, 0, 0);
rect(175, -140, 50, 10);
// Second Bun
fill(255, 200, 0);
arc(200, -130, 50, -30, -180, 0);
popMatrix();
