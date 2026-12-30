/**
        
                   Contest: Weather
                
         I have completed __% of Khan Academy's 
        'Intro to JS' and have been programming 
                    for __ months.
    
          I would prefer to be placed in the
          [Beginner, Intermediate, Advanced]
                       bracket
                       
    
    TODO:
     - Fill out statements above
     - Save your entry as a spin-off of this program
     - Have fun!
     
**/


rectMode(CENTER);
textAlign(CENTER, CENTER);
var black = createFont('Arial Black');
var light = createFont('Arial Narrow');

var swapTimer = 0;
var transitionTimer = 0;
var backgroundTTL = 300;
var swapping = false;
var swapDuration = 0.1;
var swapStartTime = null;

var easeOutElastic = function(t){
    var c4 = (2 * Math.PI) / 4.5;
    return !t ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
};

var precipArray = [];

for(var i = 0; i < 100; i++){
    precipArray.push({
        x: random(600),
        y: random(600),
        height: random(10, 30),
        leftOffset: -5,
        size: random(3, 10)
    });
}

var backgrounds = [
    {
        r: 0,
        scene: function(){
            //Based on https://img.freepik.com/premium-vector/cute-smiling-sun-clouds-vector-illustration_642458-373.jpg?semt=ais_hybrid
            pushMatrix();
            translate(300, 900);
            rotate(this.r);
            fill(0, 179, 255);
            noStroke();
            pushMatrix();
            translate(-300, -900);
            beginShape();
            curveVertex(86, 151);
            curveVertex(102, 102);
            curveVertex(177, 77);
            curveVertex(301, 64);
            curveVertex(432, 78);
            curveVertex(468, 148);
            curveVertex(450, 199);
            curveVertex(436, 292);
            curveVertex(464, 380);
            curveVertex(486, 462);
            curveVertex(449, 529);
            curveVertex(278, 557);
            curveVertex(132, 530);
            curveVertex(71, 452);
            curveVertex(72, 373);
            curveVertex(104, 285);
            curveVertex(100, 235);
            curveVertex(76, 181);
            curveVertex(76, 143);
            curveVertex(94, 109);
            curveVertex(143, 51);
            endShape();
            popMatrix();
            
            var n = 25;     //Number of rays
            var offset = 8; //How far offset the dark ones are
            
            //Rays behind the sun
            fill(255, 153, 0);
            for(var i = 0; i < n; i++){
                pushMatrix();
                translate(-171, -755);
                rotate(360 / n * i + offset);
                triangle(123, 0, 121, 20, 150, 13);
                popMatrix();
            }
            
            //Sun
            fill(255, 196, 0);
            ellipse(-171, -755, 250, 250);
            fill(255, 213, 0);
            ellipse(-164, -746, 230, 230);
            fill(255, 224, 51);
            ellipse(-148, -762, 200, 200);
            
            strokeWeight(1);
            stroke(48, 39, 0);
            fill(255);
            ellipse(-197, -781, 60, 60);
            ellipse(-109, -789, 50, 50);
            
            fill(48, 39, 0);
            ellipse(-189, -771, 35, 35);
            ellipse(-110, -777, 25, 25);
            fill(255);
            noStroke();
            ellipse(-201, -781, 10, 10);
            ellipse(-119, -782, 10, 10);
            
            strokeWeight(5);
            stroke(48, 39, 0);
            noFill();
            arc(-160, -700, 51, 13, 0, 180);
            
        
            noStroke();
            //Rays in front of the sun
            fill(255, 187, 0);
            for(var i = 0; i < n; i++){
                pushMatrix();
                translate(-171, -755);
                rotate(360 / n * i);
                triangle(123, 0, 121, 20, 150, 13);
                popMatrix();
            }
            
            fill(10, 122, 0);
            ellipse(0, -300, 600, 200);
            ellipse(181, -337, 400, 200);
            ellipse(-245, -337, 400, 200);
            
            textFont(black, 50);
            fill(0);
            text("C O N T E S T", 0, -350);
            popMatrix();
        }
    },
    {
        r: -90,
        scene: function(){
            pushMatrix();
            translate(300, 900);
            rotate(this.r);
            fill(117, 146, 158);
            noStroke();
            pushMatrix();
            translate(-300, -900);
            beginShape();
            curveVertex(86, 151);
            curveVertex(102, 102);
            curveVertex(177, 77);
            curveVertex(301, 64);
            curveVertex(432, 78);
            curveVertex(468, 148);
            curveVertex(450, 199);
            curveVertex(436, 292);
            curveVertex(464, 380);
            curveVertex(486, 462);
            curveVertex(449, 529);
            curveVertex(278, 557);
            curveVertex(132, 530);
            curveVertex(71, 452);
            curveVertex(72, 373);
            curveVertex(104, 285);
            curveVertex(100, 235);
            curveVertex(76, 181);
            curveVertex(76, 143);
            curveVertex(94, 109);
            curveVertex(143, 51);
            endShape();
            popMatrix();
            
            pushMatrix();
            translate(-300, -900);
            strokeWeight(3);
            stroke(0, 98, 189);
            for(var i = 0; i < precipArray.length; i++){
                line(precipArray[i].x, precipArray[i].y, precipArray[i].x + precipArray[i].leftOffset, precipArray[i].y + precipArray[i].height);
            }
            popMatrix();
            
            noStroke();
            
            pushMatrix();
            translate(0, -80);
            fill(150, 150, 150);
            ellipse(0, -800, 600, 200);
            ellipse(-207, -760, 300, 200);
            ellipse(322, -814, 300, 200);
            
            fill(168, 168, 168);
            ellipse(0, -820, 600, 200);
            ellipse(-243, -790, 300, 200);
            ellipse(177, -797, 300, 200);
            
            strokeWeight(1);
        
            pushMatrix();
            translate(328, -7);
            stroke(48, 39, 0);
            fill(255);
            ellipse(-197, -781, 40, 40);
            ellipse(-128, -789, 30, 30);
            fill(48, 39, 0);
            ellipse(-200, -774, 25, 25);
            ellipse(-130, -783, 15, 15);
            fill(255);
            noStroke();
            ellipse(-210, -781, 5, 5);
            ellipse(-134, -789, 5, 5);
            popMatrix();
            
            strokeWeight(5);
            stroke(48, 39, 0);
            noFill();
            line(118, -810, 152, -800);
            line(212, -814, 180, -803);
            arc(174, -743, 40, 12, 180, 360);
            noStroke();
            
            popMatrix();
            
            fill(61, 87, 59);
            ellipse(0, -300, 600, 200);
            ellipse(181, -337, 400, 200);
            ellipse(-245, -337, 400, 200);
            
            textFont(light, 60);
            fill(0);
            text("W E A T H E R", 0, -350);
            popMatrix();
        }
    },
    {
        r: -180,
        scene: function(){
            pushMatrix();
            translate(300, 900);
            rotate(this.r);
            fill(117, 146, 158);
            noStroke();
            pushMatrix();
            translate(-300, -900);
            beginShape();
            curveVertex(86, 151);
            curveVertex(102, 102);
            curveVertex(177, 77);
            curveVertex(301, 64);
            curveVertex(432, 78);
            curveVertex(468, 148);
            curveVertex(450, 199);
            curveVertex(436, 292);
            curveVertex(464, 380);
            curveVertex(486, 462);
            curveVertex(449, 529);
            curveVertex(278, 557);
            curveVertex(132, 530);
            curveVertex(71, 452);
            curveVertex(72, 373);
            curveVertex(104, 285);
            curveVertex(100, 235);
            curveVertex(76, 181);
            curveVertex(76, 143);
            curveVertex(94, 109);
            curveVertex(143, 51);
            endShape();
            popMatrix();
            
            pushMatrix();
            translate(-300, -900);
            fill(14, 75, 115);
            rect(300, 300, 600, 600);
            noStroke();
            fill(255);
            for(var i = 0; i < precipArray.length; i++){
                ellipse(precipArray[i].x, precipArray[i].y, precipArray[i].size, precipArray[i].size);
            }
            popMatrix();
            
            noStroke();
            
            fill(150, 150, 150);
            ellipse(0, -900, 600, 200);
            ellipse(-207, -860, 300, 200);
            ellipse(322, -914, 300, 200);
            
            fill(168, 168, 168);
            ellipse(0, -920, 600, 200);
            ellipse(-243, -890, 300, 200);
            ellipse(177, -897, 300, 200);
            
            strokeWeight(1);
        
            pushMatrix();
            translate(328, -78);
            stroke(48, 39, 0);
            fill(255);
            ellipse(-197, -781, 40, 40);
            ellipse(-128, -789, 30, 30);
            fill(48, 39, 0);
            ellipse(-200, -774, 25, 25);
            ellipse(-130, -783, 15, 15);
            fill(255);
            noStroke();
            ellipse(-210, -781, 5, 5);
            ellipse(-134, -789, 5, 5);
            popMatrix();
            
            strokeWeight(5);
            stroke(48, 39, 0);
            noFill();
            arc(174, -825, 40, 13, 0, 180);
            noStroke();
            
            fill(255, 255, 255);
            ellipse(0, -300, 600, 200);
            ellipse(181, -337, 400, 200);
            ellipse(-245, -337, 400, 200);
            
            textFont(black, 50);
            fill(0);
            text("D E A D L I N E", 0, -350);
            popMatrix();
        }
    },
    {
        r: -270,
        scene: function(){
            pushMatrix();
            translate(300, 900);
            rotate(this.r);
            fill(201, 201, 201);
            rect(0, -600, 600, 600);
            
            fill(117, 117, 117);
            
            ellipse(0, -702, 210, 50);
            ellipse(4, -720, 220, 50);
            ellipse(6, -726, 230, 50);
            ellipse(3, -742, 240, 50);
            ellipse(0, -759, 250, 50);
            
            ellipse(0, -696, 200, 50);
            ellipse(4, -679, 190, 50);
            ellipse(6, -659, 180, 50);
            ellipse(3, -640, 170, 50);
            ellipse(0, -618, 160, 50);
            
            ellipse(-8, -598, 150, 50);
            ellipse(-13, -577, 140, 50);
            ellipse(-19, -556, 130, 50);
            ellipse(-15, -539, 120, 50);
            ellipse(-11, -515, 110, 50);
            
            ellipse(-4, -489, 100, 50);
            ellipse(0, -470, 90, 50);
            ellipse(8, -448, 80, 50);
            ellipse(16, -419, 70, 50);
            
            noFill();
            stroke(153, 153, 153);
            arc(0, -624, 200, 30, 33, 217);
            arc(13, -576, 200, 33, 70, 196);
            arc(-20, -497, 200, 30, -49, 114);
            
            stroke(97, 97, 97);
            arc(-8, -663, 200, 30, -12, 217);
            arc(29, -439, 129, 33, 70, 196);
            arc(-14, -534, 145, 17, -34, 210);
            
            noStroke();
            fill(163, 151, 91);
            ellipse(0, -300, 600, 200);
            ellipse(181, -337, 400, 200);
            ellipse(-245, -337, 400, 200);
            
            pushMatrix();
            translate(0, -70);
            fill(150, 150, 150);
            ellipse(0, -800, 600, 200);
            ellipse(-207, -760, 300, 200);
            ellipse(322, -814, 300, 200);
            
            fill(168, 168, 168);
            ellipse(0, -820, 600, 200);
            ellipse(-243, -790, 300, 200);
            ellipse(177, -797, 300, 200);
            
            strokeWeight(1);
        
            pushMatrix();
            translate(328, -7);
            stroke(48, 39, 0);
            fill(255);
            ellipse(-197, -781, 40, 40);
            ellipse(-128, -789, 30, 30);
            fill(48, 39, 0);
            ellipse(-200, -774, 25, 25);
            ellipse(-130, -783, 15, 15);
            fill(255);
            noStroke();
            ellipse(-210, -781, 5, 5);
            ellipse(-134, -789, 5, 5);
            popMatrix();
            
            strokeWeight(5);
            stroke(48, 39, 0);
            noFill();
            ellipse(174, -743, 40, 27);
            noStroke();
            
            popMatrix();
            
            textFont(light, 60);
            fill(0);
            text("2 7   A P R I L ,   2 0 2 5", 0, -350);
            popMatrix();
        }
    }
    
];

draw = function() {
    background(255);
    swapTimer++;
    if(swapTimer > backgroundTTL){
        swapping = true;
    }
    
    if (swapping) {
        transitionTimer ++;
        backgrounds.forEach(function(b) {
            if (b.startRot === undefined) {
                b.startRot = b.r;
                b.targetRot = b.startRot + 90;
                swapStartTime = transitionTimer;
            }
    
            var elapsed = (transitionTimer - swapStartTime) / 1000;
            var t = Math.min(elapsed / swapDuration, 1);
    
            var easedT = easeOutElastic(t);
            b.r = b.startRot + (b.targetRot - b.startRot) * easedT;
    
            if (t >= 1) {
                b.r = b.targetRot;
                swapping = false;
                swapTimer = 0;
                delete b.startRot;
                delete b.targetRot;
            }
        });
    }


    
    backgrounds.forEach(function(b){
        b.scene();
    });
    

};