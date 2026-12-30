var dynithiumLogo = function(x, y) {
pushMatrix();
translate(x, y);
strokeWeight(5);
// D
line(0, 0, 0, 60);
line(20, 20, 0, 60);
line(0, 0, 20, 0);
line(20, 20, 20, 0);

// y
line(25, 40, 35, 60);
line(45, 40, 25, 80);

// n
line(55, 60, 55, 40);
line(55, 40, 70, 40);
line(70, 60, 70, 40);
// i
line(80, 60, 80, 50);
line(80, 40, 80, 40);
// t
line(95, 60, 95, 40);
line(100, 50, 90, 50);
// h
line(110, 60, 110, 40);
line(110, 50, 120, 50);
line(120, 50, 120, 60);
// i 
line(130, 60, 130, 50);
line(130, 40, 130, 40);
// u
line(140, 60, 140, 40);
line(155, 60, 140, 60);
line(155, 60, 155, 40);
// u
line(140, 60, 140, 40);
line(155, 60, 140, 60);
line(155, 60, 155, 40);
// m
line (165, 40, 165, 60);
line (165, 40, 175, 60);
line (185, 40, 175, 60);
line (185, 40, 185, 60);
popMatrix();

};
dynithiumLogo(20, 20);