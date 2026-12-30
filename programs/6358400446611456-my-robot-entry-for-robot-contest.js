background(0, 89, 67);


// The robot
pushMatrix();
translate(0, 0);
scale(1, 1);

// The body
strokeWeight(5);
stroke(255, 255, 255, 100);
fill(199, 199, 199);
ellipse(197, 188, 165, 165);

// The eyes
strokeWeight(10);
stroke(255, 0, 0, 100);
fill(168, 0, 0);
quad(148, 185, 181, 219, 155, 224, 129, 159); // Right eye

quad(247, 185, 214, 219, 238, 224, 265, 159); // Left eye


// The mouth
beginShape();
vertex(216, 269);
bezierVertex(194, 278, 193, 276, 172, 269);
vertex(181, 249);
vertex(207, 249);
vertex(216, 269);
endShape();


// The desine on the top of the head
beginShape();
vertex(236, 111);
vertex(196, 171);
vertex(156, 111);
bezierVertex(173, 94, 208, 89, 236, 111);
endShape();


// Lines on face
noFill();
strokeWeight(5);
stroke(255, 255, 255, 100);
beginShape();
vertex(256, 135);
vertex(196, 210);
vertex(203, 224);
vertex(248, 250);
endShape();

beginShape();
vertex(138, 135);
vertex(196, 210);
vertex(191, 224);
vertex(148, 250);
endShape();

beginShape();
vertex(236, 243);
vertex(275, 203);
endShape();

beginShape();
vertex(160, 243);
vertex(119, 203);
endShape();
popMatrix();









