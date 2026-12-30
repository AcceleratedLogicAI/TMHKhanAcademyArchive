/** Sub for better programs:
 * https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
var t = 0;
var gravRate = 0.98; // play around with this
var grav;
var pY = 0;
draw = function() {
    background(255, 255, 255);
    noStroke();
    fill(0, 0, 0);
    ellipse(height/2, pY, 20, 20);
    grav = gravRate * t;
    t++;
    pY = pY + grav;
    stroke(0, 0, 0);
    line(0, 380, width, 380);
    if (pY >= 375){
        pY = pY - grav;
    }
    text("rounded gravity " + round(grav), 20, 20);
    text("real gravity " + grav, 20, 40);
    
};