var t = year();
var t1 = hour();
var t2 = minute();
var t3 = minute() + 1;
// Background
background(255, 255, 255);
// Divider Lines
strokeWeight(10);
line(0, 300, 600, 300);
line(300, 0, 300, 600);
/**1**/
// Chalkboard
fill(0, 143, 2);
noStroke();
rect(0, 0, 295, 295);
fill(255, 255, 255);
textFont(createFont("Google Sans"));
text("Oct 1, " + t + "\n" + t1 + ":" + t2, 20, 196);
// Shirt
strokeWeight(2);
stroke(0, 0, 0);
fill(0, 0, 0);
rect(100, 100, 100, 200, 20);
rect(0, 100, 300, 50, 20);

textSize(17.5);
fill(255, 255, 255);
text("   Keep \n   Calm\n    and\nRead On", 110, 165);
// Face
image(getImage("creatures/OhNoes"), 80, 40);
// Words
textSize(10);
text("Teacher: Please finish your book by the end of the month\nand take the test, I don't expect any of you to do so", 20, 20); 
/**2**/
fill(0, 143, 2);
rect(304, 0, 295, 295);
fill(255, 255, 255);
text("Oct 1, " + t + "\n" + t1 + ":" + t3, 333, 196);
pushMatrix();
translate(306, 0);
// Shirt
strokeWeight(2);
stroke(0, 0, 0);
fill(0, 0, 0);
rect(100, 100, 100, 200, 20);
rect(0, 100, 300, 50, 20);
image(getImage("creatures/OhNoes"), 80, 40);
popMatrix();