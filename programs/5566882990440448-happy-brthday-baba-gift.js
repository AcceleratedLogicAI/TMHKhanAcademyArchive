noStroke();

//ground
fill(0, 255, 128);
rect(-12,299,514,135);
//Happy birthday baba sign
fill(0, 191, 255);
textSize(38);
text("Happy",18,87);
text(" birthday",129,65);
text(" baba!",286,87);
//birthday cake
 noStroke();
 rect(114,304,191,85);//first big layer
 fill(255, 255, 255);
 ellipse(125,311,20,45);//cream
ellipse(144,311,20,45);
ellipse(163,311,20,45);
ellipse(182,311,20,45);
ellipse(201,311,20,45);
ellipse(220,311,20,45);
ellipse(239,311,20,45);
ellipse(257,311,20,45);
ellipse(276,311,20,45);
ellipse(294,311,20,45);
stroke(0, 191, 255);
line(305, 305, 115, 305);
 noStroke();
 fill(0, 191, 255);// second medium layer
 rect(128,230,164,75);
fill(255, 255, 255);
var x = 139;


while (x < 294) {
ellipse(x,234,20,45);
   
    x=x+20;}
stroke(0, 191, 255);
line(293, 231, 127, 231);

fill(0, 191, 255);//third small layer
rect(153,185,109,45);
var x = 164;


while (x < 255) {
noStroke();
fill(255, 255, 255);
ellipse(x,184,20,45);
   
    x=x+20;}
    stroke(0, 191, 255);
    line(262, 185, 152, 185);
    //candles
    noStroke();
    fill(234, 255, 0);
    rect(179,147,12,37);
    rect(224,147,12,37);
     rect(167,195,12,37);
    rect(232,196,12,37);
     rect(200,195,12,37);
    rect(224,147,12,37);
    rect(179,270,12,37);
    rect(224,270,12,37);
     rect(143,271,12,37);
    rect(262,268,12,37);
    //fire
    fill(255, 102, 0);
     ellipse(185,128,12,41);
      ellipse(231,128,12,41);
      ellipse(174,176,12,41);
      ellipse(239,177,12,41);
      ellipse(207,177,12,41);
       
       ellipse(186,252,12,41);
      ellipse(230,253,12,41);
      ellipse(149,252,12,41);
      ellipse(268,253,12,41);
      //baloons
      stroke(0, 0, 0);
      var x = 41;
while (x < 148) {
    fill(0, 191, 255);
    line(x, 113, 68, 372);
    ellipse(x, 131, 40, 60);
    x += 49;}
            var x = 276;
while (x < 421) {
    fill(0, 191, 255);
    line(x, 113, 368, 373);
    ellipse(x, 131, 44, 60);
    x += 50;}
      