noStroke();
background(186, 145, 20); // wooden table
fill(163, 191, 255);
rect(25, 25, 350, 350); //tablecloth
fill(255, 255, 255);
ellipse(200, 200, 350, 350); // plate
fill(201, 201, 201);
ellipse(200, 200, 300, 300); 
//taco shadow
fill(0, 0, 0, 50);
arc(177, 299, 200, 206, 180, 360);
rect(92, 223, 171, 50);
rotate(15);
rect(156, 169, 171, 50);
rotate(-15);
arc(177, 299, 200, 172, 180, 360);
//taco
fill(222, 187, 138);
arc(167, 289, 200, 206, 180, 360);
fill(109, 222, 114);
rect(82, 213, 171, 50);
rotate(15);
fill(78, 166, 46);
rect(146, 159, 171, 50);
rotate(-15);
fill(230, 204, 168); 
arc(167, 289, 200, 172, 180, 360);
//burrito shadow
fill(0, 0, 0, 50);
rotate(15);
rect(103, 16, 222, 100, 50);
//burrito
fill(191, 169, 133);
rect(93, 6, 222, 100, 50);
//pepper Shadow
fill(0, 0, 0, 50);
stroke(0, 0, 0, 50);
strokeWeight(26);
triangle(361, 181, 358, 125, 336, 133);
noStroke();
rotate(-15);
rect(272, 185, 69, 20, 15);
ellipse(296, 178, 68, 35);
noFill();
stroke(0, 0, 0, 50);
strokeWeight(10);
arc(336, 182, 50, 50, 180, 270);
//pepper
rotate(15);
fill(255, 0, 0);
stroke(255, 0, 0);
strokeWeight(26);
triangle(351, 171, 348, 115, 326, 123);
noStroke();
rotate(-15);
fill(38, 255, 0);
rect(262, 175, 69, 20, 15);
ellipse(296, 178, 68, 35);
noFill();
stroke(38, 255, 0);
strokeWeight(10);
arc(326, 172, 50, 50, 180, 270);
//fork
strokeWeight(15);
stroke(135, 135, 135);
line(50, 375, 50, 300);
line(40, 300, 60, 300);
strokeWeight(6);
line(35, 300, 35, 275);
line(65, 300, 65, 275);
line(50, 300, 50, 275);
//spoon
strokeWeight(15);
line(80, 375, 80, 300);
ellipse(81, 292, 20, 25);
//knife
line(350, 375, 350, 300);
line(344, 350, 344, 300);
//salt shaker

fill(255, 255, 255);
stroke(255, 255, 255);
strokeWeight(26);
triangle(350, 53, 357, 89, 342, 89);
noStroke();
fill(150, 150, 150);
stroke(150, 150, 150);
rect(342, 41, 13, 4, 25);
