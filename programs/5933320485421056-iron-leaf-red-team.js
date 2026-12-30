
var ironleaf = function(x, y, s){
    
    pushMatrix();
        
        translate(x, y);
        scale(s);
        
fill(240, 40, 40);
strokeWeight(3);
//left side
beginShape();
curveVertex(317,459);
curveVertex(265,116);
curveVertex(138,111);
curveVertex(124,316);
curveVertex(241,267);
//curveVertex(112,-7);
//curveVertex(20,20);
endShape();
//right side body
beginShape();
curveVertex(53,26);
curveVertex(255,123);
curveVertex(257,315);
curveVertex(238,194);
curveVertex(250,72);

endShape();

//foot part right
beginShape(); 
curveVertex(231,205);
curveVertex(257,314);
curveVertex(204,315);
curveVertex(318,280);
endShape();
//left foot
beginShape();
curveVertex(162,215);
curveVertex(186,315);
curveVertex(123,313);
curveVertex(193,240);
endShape();

//backback big part
beginShape();
curveVertex(173,104);
curveVertex(89,258);
curveVertex(90,175);
curveVertex(222,134);
endShape();

//backpack bottom part
beginShape();
curveVertex(133,221);
curveVertex(112,259);
curveVertex(86,259);
curveVertex(77,241);


endShape();

beginShape();
curveVertex(20,177);
curveVertex(116,167);
curveVertex(86,179);
curveVertex(20,305);

endShape();



strokeWeight(3);
stroke(255, 0, 0);
line(255,316,238,141);
line(112,230,115,170);
line(112,230,118,170);
noStroke();
//fill in the foot parts
rect(142,185,80,99);
rect(216,175,43,109);
rect(202,275,54,40);
rect(124,205,43,109);
rect(137,275,49,40);
rect(183,273,20,20);
rect(87,193,26,66);
rect(90,174,23,37);
rect(100,168,17,10);


stroke(0, 0, 0);
strokeWeight(3);
//band at left foot
fill(255, 255, 5);
rect(120,297,64,13,11);
rect(203,297,56,13,11);
fill(184, 37, 37);
rect(115,248,152,22,20);
noFill();
arc(178,283,94,20,27,81);
arc(195,188,162,29,22,160);
//circle beside head
fill(240, 40, 40);
ellipse(154,151,39,49);
//foot part
strokeWeight(3);
stroke(0, 0, 0);
line(202,317,202,293);
line(185,315,185,293);

//helment part
fill(255, 255, 5);
beginShape();
vertex(209,129);
vertex(190,102);
vertex(221,102);
vertex(225,107);
vertex(244,107);
vertex(254,102);
vertex(271,122);
endShape();

//vizer
strokeWeight(3);
stroke(8, 8, 8);
fill(0, 136, 255);
rect(198,118,102,61,154);
//chest blaster
fill(13, 224, 252);
ellipse(230,234,47,47);
fill(161, 237, 247);
ellipse(230,234,30,30);

//leaf on backpack
image(getImage("avatars/leaf-red"),78,193,40,40);

//leaf blasters on feet
image(getImage("avatars/leaf-red"),110,314,40,40);
image(getImage("avatars/leaf-red"),122,314,40,40);
image(getImage("avatars/leaf-red"),136,314,40,40);
image(getImage("avatars/leaf-red"),151,314,40,40);
image(getImage("avatars/leaf-red"),155,314,40,40);

//second row left foot
image(getImage("avatars/leaf-red"),121,331,40,40);
image(getImage("avatars/leaf-red"),133,331,40,40);
image(getImage("avatars/leaf-red"),142,331,40,40);

//final row
image(getImage("avatars/leaf-red"),129,347,40,40);

//leaf blasters on right foot
image(getImage("avatars/leaf-red"),189,312,40,40);
image(getImage("avatars/leaf-red"),205,314,40,40);
image(getImage("avatars/leaf-red"),220,314,40,40);
image(getImage("avatars/leaf-red"),228,314,40,40);
image(getImage("avatars/leaf-red"),207,314,40,40);

//second row right foot
image(getImage("avatars/leaf-red"),197,331,40,40);
image(getImage("avatars/leaf-red"),215,331,40,40);
image(getImage("avatars/leaf-red"),208,331,40,40);

//final row right foot
image(getImage("avatars/leaf-red"),202,347,40,40);
popMatrix();
            
            
};

ironleaf(10,-6,1);