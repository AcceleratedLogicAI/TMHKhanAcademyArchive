// The Variables
var x = 100;
var st = 0;
var em = 0;
var es = 0;
var tex = 58;
var timer = 0;
draw = function() {
var m = month();
var y = year();
var d = day();
var mi = minute();
var h = hour();
// The Background
background(17, 189, 31);
timer++;
// The Car
noStroke();
rotate(18);
pushMatrix();
fill(0, 255, 0);
rect(x, 20, 133, 53, 10);
fill(0, 217, 255);
rect(x + 60, 28, 30, 40);
rotate(-18);
x++;
popMatrix();

// The Earthquake
strokeWeight(st + 0);
stroke(0, 0, 0);
line(em, es, 0, 0);
em++;
st = st + 0.1;
// The Live thing
fill(255, 0, 0);
noStroke();
rotate(-18);
rect(225, 471, 200, 87);
fill(255, 255, 255);
textSize(50);
text("LIVE", 252, 526);
// The Text
fill(255, 0, 0);
rect(0, 560, width, 40);
fill(0, 0, 0);
textSize(30);
text("Green car gets chased by earthquake in MT. Tam, San Fransisco today, which is " + month() + "/" + day() + "/" + year() + " at " + hour() + ":" + minute() + ". Red car driver stays home. Says 'someone is out to get him.'", tex, 597);
tex--;
if(timer>2029){
Program.restart();
}
};