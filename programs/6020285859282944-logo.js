background(230);
translate(0, 40);
fill(30);
noStroke();
rect(120, 260, 160, 30);
quad(120, 260, 150, 230, 250, 230, 280, 260);
rect(150, 130, 180, 100);
arc(150, 150, 160, 120, 90, 180);
pushMatrix();
translate(140, 70);
rotate(70);
rect(-10, 0, 20, 100);
rect(-50, -50, 100, 50);
popMatrix();

fill(230);
ellipse(200, 290, 40, 40);
arc(330, 230, 160, 120, 180, 270);

fill(235, 110, 0);
quad(170, 130, 230, 130, 230, 100, 170, 120);

stroke(235, 110, 0);
strokeWeight(8);
translate(20, -7);
line(190, 90, 190, 70);
line(200, 100, 220, 90);
line(202, 85, 215, 67);
resetMatrix();
noFill();
stroke(30);
strokeWeight(110);
// ellipse(200, 200, 500, 500);



enableContextMenu();