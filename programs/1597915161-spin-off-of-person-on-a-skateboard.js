
//unfinished attempt to animate
var x = 90;
var y = 10;
var Everything = x + y;
var draw = function(){
background(162, 230, 235);
//head
fill(105, 95, 57);
ellipse(x - 10, 122, 30, 35);
//eye
fill(252, 252, 252);
ellipse(x, 121, 10, 13);
fill(0, 0, 0);
ellipse(x + 2, 121, 5, 5);
//helmet
fill(255, 0, 0);
translate(-160, 29);
bezier(227, 104, 199, 72, 259, 56, 254, 81);
line(x + 152, 108, x + 145, 97);
resetMatrix();
//mouth
fill (199, 155, 180);
rotate(-324);
ellipse(Everything + 49, Everything - 43, -6, 3);
resetMatrix();
//shirt
fill(255, 170, 0);
rotate(-308);
ellipse(x + 102, 31, 52, 8);
resetMatrix();
translate(-160, 29);
rect(x + 139, 110, 18, 67, 174);
resetMatrix();
rotate(649);
ellipse(x - 240, 120, 70, 10);
resetMatrix();
//legs
rotate(5);
rect(x - 5, 196, 10, 72, 20);
resetMatrix();
rotate(-9);
rect(x - 44, 213, 10, 72, 20);
resetMatrix();
//skateboard
fill(255, 5, 5);
ellipse(x - 7, 279, 100, 8);
//wheels
fill(0, 0, 0);
ellipse(x - 30, 288, 10, 10);
ellipse(x + 14, 287, 10, 10);
//shoes
fill(250, 250, 250);
ellipse(x - 30, 275, 23, 9);
ellipse(x + 12, 275, 23, 9);

};
while (x < 300) {
    x = x + 5;
}