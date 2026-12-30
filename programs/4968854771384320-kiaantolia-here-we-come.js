// stole gradient here:
//https://www.khanacademy.org/computer-programming/sunset-gradient/5480971883249664

// really easy but was rushed


size(600, 500, 1);
background(0, 0);
// {

background(0);
resetMatrix();
background(0, 0);
fill(255, 255, 255);
noStroke();
ellipseMode(CORNER);
ellipse(40, 40, 100, 100);
filter(BLUR, 15);
ellipseMode(CENTER);
stroke(255, 0, 0);
noFill();
//rect(0, 0, 130, 130);
var litt = get(0, 0, 130, 130);


// CHANGE COLORS AS FIT

var sky = color(0, 8, 77);
var ground = color(217, 141, 0);
var seats = color(66, 66, 66);

background(sky);

var sky1 = color(0, 22, 84);
var sky2 = color(28, 84, 112);
for (var y = 0 ; y < 200 ; y+=4) {
    noStroke();
    fill(lerpColor(sky1,sky2,y/200));
    rect(0,y,width,4);
}










rectMode(CORNER);
noStroke();

// floodlights

function floodlight(x, y, s, ang) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        fill(54, 54, 54);
        rect(11, 59, 28, 83);
        rect(2, 26, 49, 55);
        
        image(litt, -39, -11);
        translate(24, 34);
        rotate(ang);
        for(var i = 0; i < 62; i += 5) {
            fill(255, 10);
            scale(1.015);
            
            
            triangle(0, 0, 70 + i, 400, -70 - i, 400);
            
        }
        
        
    popMatrix();
    
    
    
}

translate(0, 7);

for(var i = 0; i < 100; i++) {
    var x = random(width);
    var y = random(0, 200);
    var s = random(3, 6);
    noStroke();
    fill(255, 150);
    ellipse(x, y, s, s);
    fill(255);
    ellipse(x, y, s/2, s/2);
}

// seats
fill(26, 26, 26);
rect(0, 166, width, 52);
fill(seats);
rect(0, 186, width, 137);
stroke(120, 120, 120);
var x = -161;
var y = 1;
for(var i = 0; i < 182; i += 18) {
    for(var j = 173; j < 292; j += 8) {
        fill(0 - ((j/3)+x));
        rect(i + y, j, 17, 9, 2);
        rect(i + y + 210, j, 17, 9, 2);
        rect(i + y + (210*2), j, 17, 9, 2);
    }
}



noStroke();
// floor
fill(ground);
rect(0, 298, width, 200);
var a = 8;

for(var i = 0; i < 500; i++) {
    var x = random(width);
    var y = random(300, 400);
    stroke(0, a);
    //line(x, y, x + 23, y);
    fill(0, a);
    noStroke();
    ellipse(x, y, 43, 2);
}





fill(255);
noStroke();
rectMode(CENTER);

rect(width/2, 350, 5, 105);
stroke(255);
noFill();
strokeWeight(5);

ellipse(width/2, 345, 90, 60);

fill(163, 95, 0);
noStroke();
rect(27, 345, 118, 58);
rect(width -24, 345, 118, 58);

stroke(255);
noFill();
strokeWeight(5);

var aa = 218;
ellipse(width/2 - aa, 345, 66, 52);
ellipse(width/2 + aa, 345, 66, 52);



ellipse(0, 346, 234, 90);
ellipse(width, 346, 234, 90);






noStroke();







rectMode(CORNER);












// dark filter
fill(0, 80);
rect(0, 169, width, height);

// light beams
floodlight(30, 25, 1, -15);
floodlight(138, 53, 0.8, -12);
floodlight(515, 30, 1, 15);
floodlight(515 -97, 53, 0.8, 12);

// stroke(255, 0, 0);
// line(300, 0, 300, 400);
// line(0, 200, width, 200);

// }
var backdrop = get(0, 0, width, height);
resetMatrix();
