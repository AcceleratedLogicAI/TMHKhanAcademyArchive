/**3/20/22**/

pushMatrix();
scale(1);
translate(234, 200);
/*Base*/
// Top Head
fill(255, 0, 0);
noStroke();
arc(0, 0, 100, 100, -180, 0);
// Bottom Head
fill(255, 0, 0);
noStroke();
arc(0, 0, 100, -200, -180, 0);
/*Eyes */
// Left Eye
stroke(0);
strokeWeight(6);
fill(255);
beginShape();
vertex(-40, -20);
bezierVertex(-50, 20, -40, 50, 5, 0);
endShape(CLOSE);
// Right Eye, which is the one slightly smaller
pushMatrix();
scale(-1, 1);
stroke(0);
strokeWeight(6);
fill(255);
beginShape();
vertex(-40, -20);
bezierVertex(-50, -5, -50, 60, -25, 0);
endShape(CLOSE);
popMatrix();
/*Mask Lines*/
// Circle in the Middle
strokeWeight(2);
noFill();
ellipse(15, 0, 12.5, 12.5);
// Top Middle Line
line(12.5, -7.5, 10, -47.5);
// Bottom Middle Line
line(12.5, 7, 10, 95);
popMatrix();
