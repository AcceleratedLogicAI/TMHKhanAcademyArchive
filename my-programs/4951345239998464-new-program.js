/**3/20/22**/

pushMatrix();
scale(1);
translate(300, 60);
/*Base*/
// Top Head
fill(255, 0, 0);
strokeWeight(2);
arc(0, 0, 100, 100, -180, 0);
// Bottom Head
fill(255, 0, 0);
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
// Top-Right Middle Line
line(15.5, -8, 25, -42.5);
// Top-Right-Right Middle Line
line(15.5, -8, 25, -42.5);
// Top-Left Middle Line
line(10, -5, -25, -42.5);
// Bottom Middle Line
line(12.5, 7, 10, 95);
// Bottom-Right Middle Line
line(15.5, 7, 25, 85);
// Bottom-Right-Right Middle Line
line(20, 5, 30, 80);
// Bottom-Left Middle Line
line(10, 5, -25, 82.5);
/**
// Connectors, in order staring from the top the top of the left eye
// Top
arc(-17.5, -19, 30, -20, 80, 180);
arc(5, -20, 15, -20, 20, 180);
arc(17.5, -20, 7.5, -20, 20, 180);
arc(30, -20, 15, -20, 20, 180);
// Bottom
arc(35, 30, 17.5, 20, -20, 180);
arc(20, 30, 2.55, 10, -20, 180);
arc(15, 30, 2.5, 10, -20, 180);
arc(5, 30, 12.5, 10, -20, 180);
arc(-20, 30, 32.5, 10, -0, 180);**/
/* The Hands*/
popMatrix();
