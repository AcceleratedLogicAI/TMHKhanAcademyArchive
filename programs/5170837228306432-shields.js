/***********************************************
 * A drawing with PJS
************************************************/
noStroke();//defining noStroke(): at the begginging so the program doesn't have too many messy lines everywhere...:) 
//key functions and object functions {
var keys = [];
var keypressed = function() {
keys[keyCode] = true;
};
var keyreleased = function() {
keys[keyCode] = false;
};
//}

//names of the shields vars delets if not needed {
var namesOfShields = {
shield1function:"The minecraft shield...",
shield2function:"The la-start shield...",
shield3function:"The frisbee shield...",
shield4topfunction:"The begginers shield...",
shield5topfunction:"The elementel shield...",
};
//}

//the shields functions/objects {
var shield1 = function() {
    fill(255, 0, 0);
    
fill(150, 92, 21);
rect(155,186,91,106,5);
fill(150,150,150);
rect(160,193,81,92,5);
fill(255, 213, 0);
beginShape();
vertex(200,195);
vertex(192,220);
vertex(170,220);
vertex(188,235);
vertex(180,260);
vertex(200,245);
vertex(220,260);
vertex(212,235);
vertex(230,220);
vertex(208,220);
vertex(200,200);
endShape();
};
var shield2 = function() {
    fill(150,150,150);
    noStroke();
rect(46,186,91,106,5, 5, 96, 132);
fill(150, 92, 21);
rect(52,194,78,90,5, 5, 74, 76);
fill(0, 0, 0);
stroke(0, 0, 0);
line(60, 273, 60, 195);
line(80, 283, 80, 195);
line(100, 283, 100, 195);
line(120, 274, 120, 195);


};
var shield3 = function() {
    var x = -6;
    var y = -3;
    noStroke();
    fill(255, 0, 0);
ellipse(x + 327,y + 236,100,100);
fill(145, 130, 130);
ellipse(x + 327,y + 236,73,74);
fill(38, 0, 255);
ellipse(x + 327, y + 238,50,50);
fill(255, 0, 0);
var x = 121;
beginShape();
vertex(x + 200,195);
vertex(x + 192,220);
vertex(x + 170,220);
vertex(x + 188,235);
vertex(x + 180,260);
vertex(x + 200,245);
vertex(x + 220,260);
vertex(x + 212,235);
vertex(x + 230,220);
vertex(x + 208,220);
vertex(x + 200,200);
endShape();
};
var shield4 = function() {
    fill(53, 133, 230);
ellipse(200,104,100,100);
fill(255, 0, 0);
ellipse(200,104,76,72);
fill(230, 230, 55);
ellipse(200,104,50,50);
fill(0,0,0);
stroke(0, 0, 0);
strokeWeight(6);
point(165,78);
point(216,66);
point(240,86);
point(188,62);
point(157,102);
point(163,132);
point(214,145);
point(185,144);
point(242,108);
point(234,132);
noStroke();
fill(0, 204, 255);
triangle(202,84,184,116,217,116);
};
var shield5 = function() {
    fill(150,150,150);
rect(24,46,100,113,119,111,0,0);
fill(150,91,23);
rect(30,52,87,102,119,111,0,0);
stroke(0, 0, 0);
strokeWeight(1);
rect(38,68,71,80,119,111,0,0);
fill(0, 0, 0);
line(84,147,84,70);
line(67,147,67,70);
line(52,147,52,73);
line(95,147,95,73);
strokeWeight(5);
point(102,69);
point(45,69);
point(111,85);
point(113,105);
point(113,125);
point(64,61);
point(82,61);
point(113,145);
point(37,83);
point(35,101);
point(35,120);
point(35,144);
};
shield1();
shield2();
shield3();
shield4();
shield5();
//}


var bow1 = function() {
//start here
noFill();
strokeWeight(5);
arc(206, 205, 44, 100, 257, 363);
arc(246,222,44,56,513,574);
arc(205,234,44,100,363,449);
strokeWeight(4);
fill(92, 92, 92);
line(203,286,203,156);
line(151,219,237,219);
strokeWeight(3);
triangle(235,228,235,214,249,219);
};
bow1();