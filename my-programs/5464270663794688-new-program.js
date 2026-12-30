var r = 213;
var g = 83;
var b = 0;
// Head
strokeWeight(4);
fill(r, g, b);
rect(129, 145, 42, 54, 20);
fill(r + 40, g + 40, b + 40);
arc(150, 157, 42, 57, -180, 0);
// Legs
fill(r, g, b);
rect(129, 185, 17, 28, 20);
rect(153, 185, 17, 28, 20);
noStroke();
rect(133, 176, 35, 20);
// Shading
fill(r + 40, g + 40, b + 40);
quad(168, 155, 132, 155, 142, 180, 158, 178);
// The Visor
fill(0, 95, 168);
stroke(0, 0, 0);
rect(140, 136, 20, 15, 20);
fill(0, 145, 255);
noStroke();
rect(144, 138, 13, 7, 20);
fill(255, 255, 255);
rect(145, 139, 10, 5, 20);