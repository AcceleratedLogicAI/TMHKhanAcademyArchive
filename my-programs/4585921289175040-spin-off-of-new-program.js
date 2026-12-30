/**3/20/22
**/
// Background
background(54, 54, 54);
// Portal
pushMatrix();
scale(2);
translate(150, 100);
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
// Gray Part
// Right-Hand
stroke(153, 153, 153);
strokeWeight(1);
beginShape();
vertex(-40, -20);
bezierVertex(-50, -5, -50, 60, -25, 0);
endShape(CLOSE);
popMatrix();
// Left-Hand
stroke(153, 153, 153);
strokeWeight(1);
fill(255);
beginShape();
vertex(-40, -20);
bezierVertex(-50, 20, -40, 50, 5, 0);
endShape(CLOSE);
stroke(0, 0, 0);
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
/**1**/
// Top Connectors, starting from left-hand
line(-19, -13, -3, -19);
line(12, -19, -3, -19);
line(17, -16, 12, -19);
line(17, -16, 27, -9);
// Bottom Connectors, starting from left-hand
line(-13, 19, 0, 28);
line(12, 31, 0, 28);
line(12, 31, 18, 29);
line(22, 24, 18, 29);
line(22, 24, 29, 15);
/**2**/
// Good connecters starting from top-left
line(-14, -28, -29, -17);
line(-14, -28, 11, -31);
line(21, -28, 11, -31);
line(21, -28, 32, -13);
//Bottom starting from right
line(25, 35, 32, 21);
line(20, 41, 25, 35);
line(20, 41, 13, 45);
line(-6, 41, 13, 45);
line(-6, 41, -21, 26);
/**3**/
// Top connectors, starting from left-hand
line(-32, -20, -20, -35);
line(9, -36, -20, -35);
line(9, -36, 22, -32);
line(37, -20, 22, -32);
// Bottom, Starting from right-hand
line(40, 28, 26, 51);
line(22, 53, 26, 51);
line(22, 53, 13, 57);
line(-11, 53, 13, 57);
line(-11, 53, -28, 28);
/**4**/
// Top connectors, starting from left-hand
line(-40, -23, -22, -38);
line(9, -42, -22, -38);
line(9, -42, 23, -38);
line(41, -22, 23, -38);
// Bottom Connectors, starting from left-hand
line(-40, 25, -19, 68);
line(9, 74, -19, 68);
line(9, 74, 22, 68);
line(28, 64, 22, 68);
line(28, 64, 44, 43);
// Bad Connectors, in order staring from the top the top of the left eye
/**
// Top
arc(-17.5, -19, 30, -20, 80, 180);
arc(5, -20, 15, -20, 20, 180);
arc(17.5, -20, 7.5, -20, 20, 180);
arc(30, -20, 15, -20, 20, 180);
// Bottom
arc(35, 30, 17.5, 20, -20, 180);
arc(20, 30, 2.55, 10, -20, 180);
arc(15, 30, 2.5, 10, -20, 180);
arc(5, 30, 13.6, 10, -20, 180);
arc(-17, 30, 32.5, 10, -0, 180);**/

popMatrix();
/* The Logo*/
noFill();
strokeWeight(3);
// S
arc(20, 500, 20, 2, -180, 0);
line(10, 500, 10, 510);
line(30, 510, 10, 510);
line(30, 510, 30, 520);
arc(20, 520, 20, 2, 0, 180);
// P
rect(40, 500, 10, 10);
line(40, 510, 40, 520);
line(50, 510, 36, 510);
// I
line(55, 500, 55, 520);
// D
quad(60, 500, 70, 502.5, 70, 517.5, 60, 520);
// E
line(20, 20, 20, 20);