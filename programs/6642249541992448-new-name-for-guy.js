var feet = 181;
var feat = 215;
var foots = 1;
var fooots = 1;
draw= function() {
background(0, 0, 0);
feet+=foots;
if (feet===215){
    foots=-1;
}
if(feet===181){
    foots=1;
}
feat+=fooots;
if (feat>=215){
    fooots=-1;
}
if(feat<=181){
    fooots=1;
}

fill(54, 255, 158);
ellipse(feat,228,41,23);
ellipse(200,200,67,70);
ellipse(feet,234,41,22);
arc(179,196,30,30,17,103);
fill(255, 255, 255);
ellipse(182,186,10,20);
fill(0, 0, 0);
ellipse(181,187,7,10);
fill(255, 255, 255);
textAlign(CENTER);
textSize(46);
text("i need a new name\n for this guy\n\n\n\n his old name\n was noodle",200,44);
};