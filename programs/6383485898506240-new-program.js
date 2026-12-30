

var renameThis = function(x,y,sx,sy,r,fc,sc,sw){
 /* Created with https://www.khanacademy.org/cs/curvevertexxy/4922655547326464 by Troy Cook */
    pushMatrix();
    pushStyle();
    translate(x,y);
    scale(sx,sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    beginShape();
    curveVertex(-198,-15); curveVertex(-84,-9); curveVertex(-48,-14); curveVertex(-23,-35); curveVertex(66,-94); curveVertex(112,-32); curveVertex(158,-45); curveVertex(193,-45); curveVertex(197,26); curveVertex(198,198); curveVertex(-200,196); curveVertex(-198,-27); curveVertex(-84,-9); curveVertex(-48,-57); /**/
    endShape();
    popStyle();
    popMatrix();
    
};
draw = function() {
    background(255);
    
    
    renameThis(292,313,1.6,2.3,0,0xFF0000FF,0xFF000000,3);

};