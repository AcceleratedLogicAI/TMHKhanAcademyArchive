/**
    After being revived from Dr. Winston's old laboratory (Before he vanished off Khan)...
    
    Being one of the only people who remember him, I decided he deserves one more project to     show his greatness.
    
    He will be making his grand return on a contest I found; Contest: Bread.
    
    You go, little guy.
    
    It will be released the day before the contest ends, so look out for it!
    
    Thanks to the praise #SAVETOASTY brought for the singular slice.
    
**/


// Credit to (And dedicated to) 🅳🆁 🆆🅸🅽🆂🆃🅾🅽 (no longer active) for the Toasty (Including the text box) function.




















var faces = ["I'm back?!", "OMG Seriously?"];
var faceSeed = random(0, 1000);
var TOASTY = function(x, y, w, h, emoti){
pushStyle();
background(228, 230, 172);
textAlign(CENTER);
textFont(createFont("mono"), 40);

var face = function(emot, txt){
    rectMode(CENTER);
    fill(0, 0, 0, 50);
    rect(47, (-15)-50/4, txt.length*25, 50, 200);
    triangle(33, -5, 60, -10, 70, 20);
    fill(255, 255, 255);
    rect(50, -20-50/4, txt.length*25, 50, 200);
    triangle(40, -10, 60, -10, 70, 20);
    fill(0, 0, 0, 50);
    text(txt, 47, -17);
    fill(0, 0, 0);
    text(txt, 50, -20);
if(emot === "I'm back?!"){
    fill(0);
    ellipse(100, 125, 12, 12);
}
if(emot === "OMG Seriously?"){
    fill(200, 200, 200);
    ellipse(100, 120, 75, 25);
    ellipse(100, 130, 75, 25);
    fill(255, 255, 255);
    ellipse(102, 120, 65, 20);
    ellipse(102, 130, 65, 20);
    fill(0);
    rect(100, 125, 70, 12);
    arc(65, 125.5, 10, 15, -270, -90);
    arc(135, 125.5, 10, 15, -90, 90);
    
}
};



var blink = random(0, 20);

pushMatrix();
translate(-100, -100);
translate(x, y);
scale(0.004, 0.004);
scale(w, h);

noStroke();
fill(0, 0, 0, 40);
    beginShape();
    curveVertex(20,90); 
    curveVertex(10,50); 
    curveVertex(30,30); 
    curveVertex(50,30); 
    curveVertex(70,40); 
    curveVertex(90,50); 
    curveVertex(90,50); 
    curveVertex(110,40); 
    curveVertex(130,30); 
    curveVertex(150,30); 
    curveVertex(170,50); 
    curveVertex(160,90); 
    curveVertex(160,100); 
    curveVertex(160,160); 
    curveVertex(120,180); 
    curveVertex(50,180); 
    curveVertex(20,160); 
    curveVertex(20,100); 
    curveVertex(20,90); 
    curveVertex(10,50); 
    curveVertex(30,30); 
    endShape();

strokeWeight(7);
fill(240, 224, 180);
stroke(133, 99, 19);
    beginShape();
    curveVertex(30,80); 
    curveVertex(20,40); 
    curveVertex(40,20); 
    curveVertex(60,20); 
    curveVertex(80,30); 
    curveVertex(100,40); 
    curveVertex(100,40); 
    curveVertex(120,30); 
    curveVertex(140,20); 
    curveVertex(160,20); 
    curveVertex(180,40); 
    curveVertex(170,80); 
    curveVertex(170,90); 
    curveVertex(170,150); 
    curveVertex(130,170); 
    curveVertex(60,170); 
    curveVertex(30,150); 
    curveVertex(30,90); 
    curveVertex(30,80); 
    curveVertex(20,40); 
    curveVertex(40,20); 
    endShape();
noStroke();
randomSeed(620);
for(var i = 0; i < 150; i++){
    fill(0, 0, 0, 7);
    ellipse(random(25, 175), random(25, 175), 5, 5);
}
randomSeed(faceSeed);

if(blink > 14.5 && blink < 15.5){
fill(214, 200, 160);
stroke(255, 239, 194);
strokeWeight(2);
arc(67, 75, 43, 43, -360, -180);
arc(135, 80, 43, 43, -360, -180);
noStroke();
fill(224, 210, 170);
arc(67, 75, 43, 43, -180, 0);
arc(135, 80, 43, 43, -180, 0);
    
}
else{
fill(230, 230, 230);
ellipse(67, 75, 45, 45);
ellipse(135, 80, 45, 45);

fill(255, 255, 255);
arc(67, 75, 45, 45, -270, -90);
arc(135, 80, 45, 45, -90, 90);
arc(67, 75, 30, 45, -360, 180);
arc(135, 80, 30, 45, -180, -90);
arc(67, 75, 15, 45, -90, 90);
arc(135, 80, 15, 45, -270, -90);
arc(135, 80, 45, 35, 0, 90);
arc(135, 80, 30, 35, -270, 90);
arc(67, 75, 30, 45, 180, 360);

noFill();
stroke(199, 0, 0);
strokeWeight(3);
ellipse(60, 70, 13, 13);
ellipse(145, 76, 13, 13);
noStroke();

fill(0, 0, 0);
ellipse(60, 70, 9, 9);
ellipse(145, 76, 9, 9);

}

face(emoti, emoti);

popStyle();
popMatrix();

};

    frameRate(20);
    
var draw = function() {
faceSeed = random(0, 100000);
var findFace = faces[floor(random(0, faces.length))];
TOASTY(random(230, 240), random(220, 230), 200, 200, findFace);
fill(255, 166, 0);
var f3 = createFont("times", 30);
textFont(f3);
text("Toasty is coming back!",70,50);
text("Yes, Toasty! You best get ready \nfor the day when you debut!\n     (November 17th, 2024)...",10,300);
};