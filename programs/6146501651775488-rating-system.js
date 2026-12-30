/** Sub 
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Background
background(4, 199, 4);
// Boxes
noFill();
stroke(255);
strokeWeight(2);
rect(20, height/2 - 100, width/3, height/3);
rect(20 + width/3, height/2 - 100, 360, height/3);
line(220, 375, 20, 375);
// E
pushMatrix();
noStroke();
translate(-40, 30);
rotate(-20);
fill(0);
rect(20, 250, 20, 100);
rect(40, 330, 60, 20);
rect(40, 290, 60, 20);
rect(40, 250, 60, 20);
popMatrix();
// Rating Text
textSize(20);
text("Everyone", 25, 395);
// Why it's rated 
text("Extreme sequences of guns \nand some mild violence", 250, 250);
// Fine Print
textSize(10);
text("(c) Khan Academy Rating Association", 20, 580);