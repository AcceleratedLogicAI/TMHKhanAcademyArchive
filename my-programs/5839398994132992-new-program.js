// The Background
background(0, 217, 255);
// Road
noStroke();
fill(0, 0, 0);
rect(0, height - 30, width, 30);
fill(225, 255, 0);
for (var x = 33; x <= 600; x += 100){
rect(x, 380, 50, 10);
}
// Building
fill(184, 184, 184);
rect(0, 120, width, 250);
fill(0, 0, 0);
rect(150, 300, 20, 70);
rect(350, 300, 20, 70);
rect(105, 280, 300, 30);
// Text
fill(255, 255, 255);
textSize(20);
text("Khan Square", 208, 301);
// Winston
image(getImage("creatures/Winston"), 20, 337, 50, 50);
// The