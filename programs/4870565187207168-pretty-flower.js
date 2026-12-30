
var x = 10;
var px = 0;

//strokeWeight(2);

draw = function() {
    pushMatrix();
    translate(200,200);
    scale(0.5);
    line(sin(frameCount)*x,cos(frameCount)*x, sin(frameCount) * px, cos(frameCount) * px);
    line(-sin(frameCount)*x,-cos(frameCount)*x, -sin(frameCount) * px, -cos(frameCount) * px);
    px = x;
    x += (tan(px));
    popMatrix();
    if (frameCount > 1056) {
        noLoop();
    }
};
