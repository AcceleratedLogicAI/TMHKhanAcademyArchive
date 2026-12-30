translate(200, 200);

pushMatrix();
translate(-200, -225);

noStroke();




fill(232, 198, 144);
ellipse(200, 180, 260, 300);
quad(70, 200, 330, 200, 300, 300, 100, 300);

quad(100, 300, 300, 300, 270, 360, 130, 360);

rectMode(CENTER);

pushMatrix();
translate(63, 195);
rotate(4);
scale(0.7, 0.3);
fill(255);
quad(110, 250, 290, 250, 260, 320, 140, 320);
stroke(0, 50);
line(130, 290, 270, 290);
popMatrix();

var eye = function(x,y,w,h) {
    pushMatrix();
    translate(x,y);
    scale(1+w/10, 1+h/10);
    noStroke();
    fill(255);
    ellipse(0, 0, 50, 30);
    stroke(10, 176, 99, 90);
    strokeWeight(3);
    fill(0);
    ellipse(0, 0, 15, 15);
    
    popMatrix();
};

eye(155, 150, -1, -2);
eye(245, 150, -1, -2);
pushMatrix();
translate(375, 0);
scale(-0.9, 1);
stroke(0, 90);
noFill();
arc(182, 212, 10, 10, 100, 280);

line(200, 166, 183, 207);
popMatrix();
stroke(0);
strokeWeight(4);

line(193, 220, 150, 240);
line(200, 220, 248, 240);

strokeWeight(5);
line(216, 142, 272, 129);

line(126, 133, 180, 138);

noStroke();
fill(0);
//triangle(180, 350, 220, 350, 200, 400);

arc(200, 352, 50, 128, 0, 180);

ellipse(200, 76, 250, 100);
rect(93, 116, 40, 82, 5);
rect(306, 116, 40, 82, 5);

stroke(0);
line(66, 70, 103, 91);
line(76, 60, 103, 91);
line(74, 68, 103, 91);
line(81, 48, 103, 91);

popMatrix();
