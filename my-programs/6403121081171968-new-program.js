var chair = function(x, y, s, r, g, b){ 
// The Bottom
stroke(102, 102, 102);
fill(r, g, b);
pushMatrix();
translate(x, y);
scale(s);
rect(0, 0, 20, 10, 20);
// The Top
rect(0, -25, 20, 30, 20);
noStroke();
rect(0, 0, 20, 10, 20);
// Light
fill(r + 40, g + 40, b + 40);
rect(0, -25, 21, 10, 20);
popMatrix();
};
chair(116, 60, 1, 1, 1, 136);