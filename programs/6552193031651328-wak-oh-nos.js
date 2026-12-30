var face = function(x, y, faceSize) {
var eyeSize = 1/10*faceSize;
var mouthSize = 7/30*faceSize;
var a = 1/6*faceSize;


fill(255, 255, 0);
ellipse(x, y, faceSize, faceSize);// face
fill(17, 0, 255);
ellipse(x + a, y - a, eyeSize, eyeSize);// left eye
ellipse(x - a, y - a, eyeSize, eyeSize);// right eye
fill(252, 0, 0);
ellipse(x, y + a, mouthSize, mouthSize);// mouth

};
var x = 50;
var y = 200; 
var score = 0;
var Time = 500;
var w = getSound("rpg/hit-whack");
var ohnos = getImage("creatures/OhNoes");
var ti = random(1, 10);
var t = floor(ti);
draw = function() {
var ri = random(1, 10);
var r = floor(ri);
stroke(0, 21, 255);


background(0, 0, 0);
fill(122, 106, 34);
rect(50, 50, 300, 300, 40);

fill(92, 74, 13);
ellipse(100, 100, 50, 25);
ellipse(200, 100, 50, 25);
ellipse(300, 100, 50, 25);
ellipse(100, 200, 50, 25);
ellipse(200, 200, 50, 25);
ellipse(300, 200, 50, 25);
ellipse(100, 300, 50, 25);
ellipse(200, 300, 50, 25);
ellipse(300, 300, 50, 25);

if (t === 1){
image(ohnos, 75, 60, 50, 50);
}

if (t === 2){
image(ohnos, 175, 60, 50, 50);
}

if (t === 3){
image(ohnos, 275, 60, 50, 50);
}

if (t === 4){
image(ohnos, 75, 160, 50, 50);
}

if (t === 5){
image(ohnos, 175, 160, 50, 50);
}

if (t === 6){
image(ohnos, 275, 160, 50, 50);
}

if (t === 7){
image(ohnos, 75, 260, 50, 50);
}

if (t === 8){
image(ohnos, 175, 260, 50, 50);
}

if (t === 9){
image(ohnos, 275, 260, 50, 50);
}

if (mouseIsPressed && mouseX < 125 && mouseX > 75 && mouseY < 113 && mouseY > 60 && t === 1){
t = r;
score = score + 1;
playSound(w);
}

if (mouseIsPressed && mouseX < 225 && mouseX > 175 && mouseY < 113 && mouseY > 60 && t === 2){
t = r;
score = score + 1;
playSound(w);
}

if (mouseIsPressed && mouseX < 325 && mouseX > 275 && mouseY < 113 && mouseY > 60 && t === 3){
t = r;
score = score + 1;
playSound(w);
}

if (mouseIsPressed && mouseX < 125 && mouseX > 75 && mouseY < 213 && mouseY > 160 && t === 4){
t = r;
score = score + 1;
playSound(w);
}

if (mouseIsPressed && mouseX < 225 && mouseX > 175 && mouseY < 213 && mouseY > 160 && t === 5){
t = r;
score = score + 1;
playSound(w);
}

if (mouseIsPressed && mouseX < 325 && mouseX > 275 && mouseY < 213 && mouseY > 160 && t === 6){
t = r;
score = score + 1;
playSound(w);
}

if (mouseIsPressed && mouseX < 125 && mouseX > 75 && mouseY < 313 && mouseY > 260 && t === 7){
t = r;
score = score + 1;
playSound(w);
}

if (mouseIsPressed && mouseX < 225 && mouseX > 175 && mouseY < 313 && mouseY > 260 && t === 8){
t = r;
score = score + 1;
playSound(w);
}

if (mouseIsPressed && mouseX < 325 && mouseX > 275 && mouseY < 313 && mouseY > 260 && t === 9){
t = r;
score = score + 1;
playSound(w);
}
fill(255, 255, 255);
text("score:" + score, 50, 50);
text("doble wake to get 2 points", 125, 50);

Time = Time - 1;

if (Time === 0 || Time < 0){
background(255, 255, 255);
fill(255, 0, 0);
textSize(30);
text("times up you got " + score + " points", 29, 200);

if (mouseIsPressed && mouseX < 125 && mouseX > 75 && mouseY < 113 && mouseY > 60 && t === 1){
t = r;
score = score - 1;
}

if (mouseIsPressed && mouseX < 225 && mouseX > 175 && mouseY < 113 && mouseY > 60 && t === 2){
t = r;
score = score - 1;
}

if (mouseIsPressed && mouseX < 325 && mouseX > 275 && mouseY < 113 && mouseY > 60 && t === 3){
t = r;
score = score - 1;
}

if (mouseIsPressed && mouseX < 125 && mouseX > 75 && mouseY < 213 && mouseY > 160 && t === 4){
t = r;
score = score - 1;
}

if (mouseIsPressed && mouseX < 225 && mouseX > 175 && mouseY < 213 && mouseY > 160 && t === 5){
t = r;
score = score - 1;
}

if (mouseIsPressed && mouseX < 325 && mouseX > 275 && mouseY < 213 && mouseY > 160 && t === 6){
t = r;
score = score - 1;
}

if (mouseIsPressed && mouseX < 125 && mouseX > 75 && mouseY < 313 && mouseY > 260 && t === 7){
t = r;
score = score - 1;
}

if (mouseIsPressed && mouseX < 225 && mouseX > 175 && mouseY < 313 && mouseY > 260 && t === 8){
t = r;
score = score - 1;
}
}
}; 

