 /** Subscribe?
 https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// The Background
background(0, 11, 135);
// The Buildings
noStroke();
fill(102, 102, 102);
quad(0, 400, 153, 385, 155, 20, 0, 20);
// The Building
fill(150, 150, 150);
rect(150, 0, width, height);
// The Road
fill(0, 0, 0);
triangle(0, 400, 150, 400, 150, 385);
// The Little Yellow
fill(255, 255, 0);
triangle(139, 400, 91, 400, 137, 392);
// The Windows
rect(0, 30, 50, 30);
rect(70, 30, 50, 30);
rect(0, 100, 50, 30);
rect(70, 100, 50, 30);
rect(0, 170, 50, 30);
rect(70, 170, 50, 30);
rect(0, 240, 50, 30);
rect(70, 240, 50, 30);
// The Rects
stroke(0, 0, 0);
noFill();
rect(224, 20, 30, 10);
rect(239, 30, 30, 10);
rect(303, 20, 30, 10);
rect(224, 65, 30, 10);
rect(270, 227, 30, 10);
rect(224, 20, 30, 10);
rect(329, 242, 30, 10);
rect(162, 315, 30, 10);
rect(170, 164, 30, 10);
rect(348, 227, 30, 10);
// The Anti Oh-noes Sign
image(getImage("creatures/OhNoes"), 240, 136, 60, 60);
stroke(255, 0, 0);
strokeWeight(10);

ellipse(269, 164, 75, 75);
line(297, 140, 243, 182);
