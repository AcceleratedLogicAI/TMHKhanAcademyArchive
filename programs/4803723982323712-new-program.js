// Variables
var kaX = 0;
var zoomKa = 1;
var fadeKa = 300;
// Draw function
draw = function() {
    // Background
    background(0);
    // Ka World
    pushMatrix();
    translate(width/2, height/2);
    scale(zoomKa);
    fill(79, 60, 252);
    ellipse(0, 0, width, height);
    fill(26, 194, 8);
    noStroke();
    // Land
    ellipse(30, 30, 60, 30);
       ellipse(0, 50, 20, 50);
          ellipse(144, 30, 16, 103);
       ellipse(-18, 1, 70, 100);
        ellipse(209, -8, 40, 23);
       ellipse(-67, 1, 80, 130);
       // Desert
       fill(204, 201, 8);
       ellipse(20, 0, 40, 60);
       ellipse(-54, -67, 154, 100);
       // Clouds
       fill(255);
        ellipse(1, 100, 160, 100);
       ellipse(-18, 130, 70, 100);
       
    popMatrix();
    // Text
    fill(255, 255, 255, fadeKa);
    textSize(60);
text("The KA Movie".substring(0, kaX), 20, 200);
kaX += 0.1;
if (kaX >= 5){
    fadeKa--;
    zoomKa += 0.01;
}
};