//background
noStroke();
fill(135, 210, 245);
rect(0, 0, 400, 200);
//grass at the bottom
fill(0, 255, 30);
rect(0, 500, 400 , 100);
fill(17, 189, 37);

//grass at the top
fill(0, 255, 30);
rect(0, 270, 400, 130);
pushMatrix();
rotate(50);
rect(272 ,20, 50, 100);
popMatrix();
pushMatrix();
rotate(-49);
rect(-60, 270, 50, 100);
popMatrix();
rect(0, 200, 150, 120);
rect(210, 220, 150, 50);
//trail
fill(117, 125, 143);
rect(-50, 400, 500, 150);
//details on the trail
fill(107, 107, 130);
ellipse(100, 450, 10, 10);
ellipse(300, 470, 7, 7);
fill(52, 54, 84);
ellipse(200, 530, 5, 5);
ellipse(340, 430, 5, 5);
//bushes
noStroke();
fill(11, 207, 8);
ellipse(0, 500, 150, 150);
ellipse(50 , 600 , 150, 150);
fill(14, 184, 11);
ellipse(50, 600, 25, 100);
ellipse(25, 500, 50, 25);

fill(11,207,8);
ellipse(350, 570, 150, 150);
ellipse(410, 500, 150, 150);
fill(14, 184, 11);
ellipse(310, 560, 20, 50);
ellipse(400, 500, 50, 100);
//trees
//trunk of the oak tree
fill(176, 121, 10);
rect(350,  150 , 70, 200, 5);
//details on the trunk of the oak tree
fill(143, 86, 6);
ellipse(400, 300 ,15, 30);
ellipse(360, 270, 15, 40);
ellipse(380, 320, 15, 45);
//leaves of the oak tree
fill(13, 199, 0);
ellipse(340, 150, 200, 140);
ellipse(300, 200, 150, 100);
ellipse(375, 230, 100, 55);
ellipse(400, 100, 100, 150);
ellipse(350, 100, 100 , 150);

//trunk of the pine tree
fill(105, 70, 0);
rect(50, 157, 50,  200);
//needles of the pine tree
fill(0, 135, 25);
triangle(75, 200, -50, 300, 200, 300);
triangle(75, 100, 0, 230, 150, 230);
triangle(75, 50, 20, 150, 130, 150);
//face
strokeWeight(1);
stroke(1);
fill(252, 250, 232);
ellipse(200, 200, 100, 115);
//eye1
noFill();
arc(180, 190, 30, 13, 180, 360);
arc(180, 190, 30, 13, 0, 180);
fill(0);
ellipse(175, 190, 10, 10);
fill(255);
ellipse(177, 188, 5, 5);
//eye 2
arc(220, 190, 30, 13, 180, 360);
arc(220, 190, 30, 13, 0, 180);
fill(0);
ellipse(215, 190, 10, 10);
fill(255);
ellipse(217, 188, 5, 5);
//mouth
noFill();
stroke(255, 0, 0);
line(185 ,224, 215, 224);
arc(200, 185, 50, 100, 50, 130);
fill(255, 0, 0);
ellipse(200, 230, 10, 10);
ellipse(205, 229, 10, 8);
ellipse(210 , 227, 6,  6);
ellipse(195, 230, 10, 8);
ellipse(190, 227, 9,  6);
//nose
noFill();
stroke(0 );
line(200, 191, 190, 210);
arc(195, 210, 10, 10, 30, 200);
//hands
fill(252, 250, 232);
pushMatrix();
rotate(-50);
rect(-190, 360, 12.5, 50);
popMatrix();
rect(230, 360, 12.5, 50);
//shirt
noStroke();
fill(30, 8, 199);
rect(180, 275, 50 , 100, 5);
beginShape();  
vertex(170, 280);
vertex(192, 260);
vertex(170, 370);
vertex(150, 380);
endShape(END);
ellipse(210, 270, 10, 10);
beginShape();  
vertex(230, 280); 
vertex(212, 260);
vertex(230, 370);
vertex(250, 380);
endShape(END);
ellipse(210, 270, 10, 12);
ellipse(190 , 270 , 10, 12);
stroke(18, 3, 3);
//hair
noStroke();
fill(135, 87, 5);
pushMatrix();
rotate(50);
ellipse(235, -30, 25, 80);
popMatrix();
pushMatrix();
rotate(140);
ellipse(-67, -275, 25, 80);
popMatrix();
ellipse(245, 220, 25, 100);
ellipse(150, 220, 25, 100);
//neck
fill(252, 250, 232);
stroke(0, 0, 0);
line(190, 255, 190, 267);
line(210, 255, 210, 267);
arc(200, 265, 20,20,  0, 180);
//pants
fill(0, 174, 255);
rect(205, 400, 20, 100);
rect(180 , 400, 20, 100);
//skirt
fill(140, 0, 255);
beginShape();
vertex(180, 375);
vertex(228, 375);
vertex(250, 430);
vertex(150, 430);
endShape();
//shoes
noStroke();
fill(0, 5, 97);
rect(200, 500, 10, 20);
rect(210, 520, 15, 2);
ellipse(220, 510, 30, 22);
rect(180, 500, 10, 20);
rect(190, 520, 15, 2);
ellipse(200, 510, 30, 22);