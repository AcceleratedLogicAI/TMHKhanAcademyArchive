// The Boxes
fill(247, 255, 0);
strokeWeight(10);
rect(20, 20, 243, 250, 20);
rect(326, 20, 243, 250, 20);
rect(20, 330, 243, 250, 20);
rect(326, 330, 243, 250, 20);
// Box 1
{
// The Player 1
pushMatrix();
translate(24, 170);
rotate(-90);
fill(255, 240, 181);
strokeWeight(3);
ellipse(46, 20, 30, 30);
ellipse(38, 44, 10, 10);
ellipse(54, 44, 10, 10);
popMatrix();
// The Sword
pushMatrix();
scale(0.5);
translate(369, 73);
rotate(90);
fill(0, 0, 0);
quad(185, 210, 170, 210, 170, 165, 185, 150);
fill(125, 125, 125);
rect(170, 212, 15, 25);
popMatrix();
// Text
fill(0, 0, 0);
textSize(20);
text("No one can kill me with\nthis sword in my hand!", 42, 64);
}
