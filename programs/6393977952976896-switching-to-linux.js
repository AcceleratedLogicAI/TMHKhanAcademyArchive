/*
I'm getting rid of my Windows 10 OS and swiching to Linux Mint. Not sorry to see Windows go;
just gonna miss some of the apps. -Velociraptor105

*/


noStroke();
for(var i = 0; i < 400; i ++){
var start = color(33, 229, 255);
var end = color(0, 0, 255);
var lepo = lerpColor(start, end, i / 400);
fill(lepo);
rect(i, 0, 1, 400);
}
stroke(99, 232, 255, 200);
strokeWeight(3);
fill(33, 169, 255);

quad(150, 126, 196, 115, 196, 171, 150, 164);
quad(211, 113, 279, 98, 279, 181, 211, 173);
quad(150, 176, 196, 185, 196, 228, 150, 212);
quad(211, 187, 279, 199, 279, 255, 211, 231);

fill(230, 231, 235);
textSize(36);
textAlign(CENTER);
text("Goodbye Windows.", 200, 350);
