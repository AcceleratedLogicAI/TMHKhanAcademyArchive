var r = 0;
var r1 = 0;
draw = function() {

  noStroke();
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,310,400,90);
{
    pushMatrix();
    rotate(0);
    translate(192, 0);
    strokeWeight(12);
    stroke(255, 217 + r, 15 + r);
    fill(255 -r, 217 + r, 15 + r);
    rect(0 -r1, 290, 5, 20);
    rect(10 + r, 290, 5, 20);
    rect(r1, 268, 17, 20);
    rect(18, 269 + r, 10, 10);
    
    strokeWeight(1);
    stroke(0 - r, 0, 0);
fill(255, 0, 0);
ellipse(10 - r, 277, 10, 10);
r -= 2;
if (r <= -150 && r >-300){
    fill(0, 0, 0);
    textSize(10);
    text("uh oh",20,250);
}
if (r <= -300){
    r1 += 2;
}
pushMatrix();

image(getImage("creatures/Winston"), 2, 249 - r1, 15, 15);
popMatrix();
    popMatrix();

}
fill(0, 0, 0);
textSize(20);
text("🎵Winston's Mech has gone INSANE🎵".substring(0, -r/5),2,25);
};
