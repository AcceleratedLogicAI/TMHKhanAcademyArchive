var scene = 'page 1';

// {
var click = false;
var keys = [];
var quickKey = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;   
    quickKey[keyCode] = true; 
};
mouseClicked = function(){
    click = true;    
};
// } Keys and Clicks 

// {
var smkY = [];
var smkX = [];
var smokeSize = [];

var fireIndex = 0;
var fIndexT = 0;

var FadeIn = 230;
var txtX = 560;
var LogoTimer = 0;


for(var i = 0; i < 20; i ++){
    smkY.push(0);
    smkY[i] = i * 10;
    smkX.push(random(-8, 8));
    smokeSize.push(random(5, 15));
}
// } Logo Vars

var slideY = 0;
var raising = false;

var Button = function(x, y, txtString, txtSize, s, shape, w, h, color){
    if(mouseX > x - w/2 && mouseX < x + w/2 && mouseY >= y - h/2 && mouseY < y + h/2){
        strokeWeight(3); 
        stroke(255, 255, 255);
    }else{
        strokeWeight(1);
        noStroke();
    }
    textSize(txtSize);
    textAlign(CENTER, CENTER);
    rectMode(CENTER);
    
    fill(color);
    if(shape === "rect"){
        rect(x, y, w, h, 10); 
    }
    if(shape === "ellipse"){
        ellipse(x, y, w, h); 
    }
    fill(255, 255, 255);
    text(txtString, x, y);
    
    if(click && mouseX > x - w/2 && mouseX < x + w/2 && mouseY >= y - h/2 && mouseY < y + h/2){
        scene = s;
    }
}; 

draw = function(){
    
    switch(scene){
        case 'page 1':
            {
            background(0, 230, 255);
            
            {
                pushMatrix();
                translate(0, 40);
                rectMode(LEFT);
                background(0, 174, 255);
                
                // Drawing
                {
                    noStroke();
                    
                    
                    for(var y = 78; y < 200; y += 14){
                        fill(153, 214, 255, 20);
                        ellipse(250, y + 262, 1190 - y, 600 - y);
                        
                    }
                    
                    fill(53, 150, 24);
                    rect(-2, 200, 510, 280);
                    
                    fill(44, 138, 15);
                    bezier(0, 200, 20, 180, 50, 200, 55, 201);
                    translate(204, 0);
                    bezier(116, 202, 99, 166, 50, 200, 59, 201);
                    bezier(191, 200, 156, 180, 50, 200, 132, 201);
                    resetMatrix();
                    
                   
                    for(var i = 0; i < 20; i ++){
                        fill(255, 255, 255, smkY[i] * 1.5);
                        ellipse(91 + smkX[i], smkY[i], smokeSize[i], smokeSize[i] + 9);
                        
                        smkY[i] += -1;
                        
                        if(smkY[i] < 0){
                            smkY[i] = 213;
                            smkX[i] = random(-8, 8);
                            smokeSize[i] = random(5, 15);
                        }
                    }
                    
                    translate(-50, -197 + 40);
                    // House
                    {
                    noStroke();
                    fill(107, 84, 39);
                    quad(213, 350, 125, 380, 315, 396, 256, 346);
                    
                    fill(140, 82, 2);
                    quad(80, 394, 80, 500, 200, 510, 200, 380);
                    fill(161, 94, 0);
                    quad(292, 391, 291, 501, 200, 510, 200, 395);
                    triangle(200, 397, 293, 392, 249, 354);
                    fill(163, 141, 96);
                    quad(132, 345, 59, 407, 202, 408, 255, 346);
                    fill(0, 0, 0, 60);
                    quad(140, 349, 111, 373, 131, 373, 131, 372);
                    fill(153, 143, 122);
                    quad(139, 312, 139, 373, 167, 346, 167, 312);
                    fill(135, 130, 119);
                    quad(118, 312, 118, 373, 140, 373, 140, 312);
                    fill(0, 0, 0, 60);
                    quad(140, 373, 111, 373, 63, 407, 98, 408);
                    quad(200, 408, 81, 408, 80, 420, 200, 421);
                    quad(292, 391, 292, 412, 250, 375, 250, 355);
                    quad(200, 510, 81, 500, -23, 506, 87, 518);
                    
                    
                    fill(227, 176, 7);
                    quad(270, 433, 224, 436, 224, 507, 260, 503);
                    fill(227, 176, 7);
                    quad(95, 433, 132, 434, 132, 475, 95, 473);
                    fill(112, 63, 24);
                    quad(270, 502, 258, 503, 258, 434, 270, 433);
                    quad(95, 433, 102, 433, 102, 473, 95, 473);
                    quad(100, 469, 133, 471, 134, 475, 96, 473);
                    
                    fill(227, 176, 7, 80);
                    quad(84, 510, 60, 507, 87, 505, 115, 507);
                    quad(318, 507, 282, 513, 224, 508, 260, 503);
                    
                    stroke(0, 0, 0);
                    strokeWeight(0.3);
                    line(89, 408, 89, 500);
                    line(96, 408, 96, 500);
                    line(103, 408, 103, 433);
                    line(103, 473, 103, 501);
                    line(110, 408, 110, 433);
                    line(110, 473, 110, 501);
                    line(117, 408, 117, 433);
                    line(117, 473, 117, 501);
                    strokeWeight(0.33);
                    line(124, 408, 124, 433);
                    line(124, 473, 124, 503);
                    line(131, 408, 131, 433);
                    line(131, 473, 131, 504);
                    strokeWeight(0.36);
                    line(138, 408, 138, 505);
                    line(145, 408, 145, 505);
                    line(152, 408, 152, 506);
                    line(159, 408, 159, 506);
                    strokeWeight(0.39);
                    line(166, 408, 166, 507);
                    line(173, 409, 173, 507);
                    line(180, 409, 180, 507);
                    line(187, 408, 187, 508);
                    line(194, 408, 194, 509);
                    
                    
                    strokeWeight(0.39);
                    line(207, 403, 207, 509);
                    line(214, 395, 214, 508);
                    line(221, 386, 221, 507);
                    line(228, 380, 228, 435);
                    line(235, 369, 235, 434);
                    line(242, 362, 242, 434);
                    line(249, 354, 249, 434);
                    line(256, 360, 256, 434);
                    line(263, 367, 263, 434);
                    line(270, 371, 270, 503);
                    line(277, 377, 277, 502);
                    line(284, 383, 284, 501);
                    }
                    resetMatrix();
                    
                    noStroke();
                
                }
                
                
                rectMode(CENTER);
                popMatrix();
            }
            
            fill(255, 160);
            rect(250, 765, width, 800, 20);
            textAlign(CENTER);
            fill(0, 0, 0);
            textSize(34);
            text("𝓢𝓾𝓫𝓼𝓬𝓻𝓲𝓫𝓮 𝓽𝓸 𝓔𝓹𝓻𝓸𝓷𝔂", 250, 415);
            textSize(20);
            text("How               About               Games", 250, 516 + slideY);
            textSize(10);
            text("@Cozy Codes", 34, 11);
            
            if(mouseY > 365 && slideY > -50){
                slideY -= 10;
                
            }else if(mouseY > 365 && slideY <= -50){
                    
            }else if(mouseY < 365 && slideY < 0){
                slideY += 10;
            }else{
                stroke(0);
                strokeWeight(4);
                line(200, 480, 250, 470);
                line(300, 480, 250, 470);
            }
            
            if(mouseY > 430 && mouseX > 76 && mouseX < 140 && mouseY < 462){
                stroke(0, 0, 0);
                strokeWeight(2);
                line(76, 470, 140, 470); 
                
                if(click){
                    scene = 'how';
                }
            }
            if(mouseY > 430 && mouseX > 203 && mouseX < 273 && mouseY < 462){
                stroke(0, 0, 0);
                strokeWeight(2);
                line(203, 470, 272, 470); 
                
                if(click){
                    scene = 'about';
                }
            }
            if(mouseY > 430 && mouseX > 341 && mouseX < 418 && mouseY < 462){
                stroke(0, 0, 0);
                strokeWeight(2);
                line(418, 470, 341, 470);   
                
                if(click){
                    scene = 'games';
                }
            }
            
            }
        break;
        case 'how':
            {
            background(0, 230, 255);
            
            {
                pushMatrix();
                translate(0, 40);
                rectMode(LEFT);
                background(0, 174, 255);
                
                // Drawing
                {
                    noStroke();
                    
                    
                    for(var y = 78; y < 200; y += 14){
                        fill(153, 214, 255, 20);
                        ellipse(250, y + 262, 1190 - y, 600 - y);
                        
                    }
                    
                    fill(53, 150, 24);
                    rect(-2, 200, 510, 280);
                    
                    fill(44, 138, 15);
                    bezier(0, 200, 20, 180, 50, 200, 55, 201);
                    translate(204, 0);
                    bezier(116, 202, 99, 166, 50, 200, 59, 201);
                    bezier(191, 200, 156, 180, 50, 200, 132, 201);
                    resetMatrix();
                    
                   
                    for(var i = 0; i < 20; i ++){
                        fill(255, 255, 255, smkY[i] * 1.5);
                        ellipse(91 + smkX[i], smkY[i], smokeSize[i], smokeSize[i] + 9);
                        
                        smkY[i] += -1;
                        
                        if(smkY[i] < 0){
                            smkY[i] = 213;
                            smkX[i] = random(-8, 8);
                            smokeSize[i] = random(5, 15);
                        }
                    }
                    
                    translate(-50, -197 + 40);
                    // House
                    {
                    noStroke();
                    fill(107, 84, 39);
                    quad(213, 350, 125, 380, 315, 396, 256, 346);
                    
                    fill(140, 82, 2);
                    quad(80, 394, 80, 500, 200, 510, 200, 380);
                    fill(161, 94, 0);
                    quad(292, 391, 291, 501, 200, 510, 200, 395);
                    triangle(200, 397, 293, 392, 249, 354);
                    fill(163, 141, 96);
                    quad(132, 345, 59, 407, 202, 408, 255, 346);
                    fill(0, 0, 0, 60);
                    quad(140, 349, 111, 373, 131, 373, 131, 372);
                    fill(153, 143, 122);
                    quad(139, 312, 139, 373, 167, 346, 167, 312);
                    fill(135, 130, 119);
                    quad(118, 312, 118, 373, 140, 373, 140, 312);
                    fill(0, 0, 0, 60);
                    quad(140, 373, 111, 373, 63, 407, 98, 408);
                    quad(200, 408, 81, 408, 80, 420, 200, 421);
                    quad(292, 391, 292, 412, 250, 375, 250, 355);
                    quad(200, 510, 81, 500, -23, 506, 87, 518);
                    
                    
                    fill(227, 176, 7);
                    quad(270, 433, 224, 436, 224, 507, 260, 503);
                    fill(227, 176, 7);
                    quad(95, 433, 132, 434, 132, 475, 95, 473);
                    fill(112, 63, 24);
                    quad(270, 502, 258, 503, 258, 434, 270, 433);
                    quad(95, 433, 102, 433, 102, 473, 95, 473);
                    quad(100, 469, 133, 471, 134, 475, 96, 473);
                    
                    fill(227, 176, 7, 80);
                    quad(84, 510, 60, 507, 87, 505, 115, 507);
                    quad(318, 507, 282, 513, 224, 508, 260, 503);
                    
                    stroke(0, 0, 0);
                    strokeWeight(0.3);
                    line(89, 408, 89, 500);
                    line(96, 408, 96, 500);
                    line(103, 408, 103, 433);
                    line(103, 473, 103, 501);
                    line(110, 408, 110, 433);
                    line(110, 473, 110, 501);
                    line(117, 408, 117, 433);
                    line(117, 473, 117, 501);
                    strokeWeight(0.33);
                    line(124, 408, 124, 433);
                    line(124, 473, 124, 503);
                    line(131, 408, 131, 433);
                    line(131, 473, 131, 504);
                    strokeWeight(0.36);
                    line(138, 408, 138, 505);
                    line(145, 408, 145, 505);
                    line(152, 408, 152, 506);
                    line(159, 408, 159, 506);
                    strokeWeight(0.39);
                    line(166, 408, 166, 507);
                    line(173, 409, 173, 507);
                    line(180, 409, 180, 507);
                    line(187, 408, 187, 508);
                    line(194, 408, 194, 509);
                    
                    
                    strokeWeight(0.39);
                    line(207, 403, 207, 509);
                    line(214, 395, 214, 508);
                    line(221, 386, 221, 507);
                    line(228, 380, 228, 435);
                    line(235, 369, 235, 434);
                    line(242, 362, 242, 434);
                    line(249, 354, 249, 434);
                    line(256, 360, 256, 434);
                    line(263, 367, 263, 434);
                    line(270, 371, 270, 503);
                    line(277, 377, 277, 502);
                    line(284, 383, 284, 501);
                    }
                    resetMatrix();
                    
                    noStroke();
                
                }
                
                
                rectMode(CENTER);
                popMatrix();
            }
            
            fill(255, 190);
            rect(250, 250, width, 800, 0);
            textAlign(CENTER);
            fill(0, 0, 0);
            textSize(34);
            text("𝓢𝓾𝓫𝓼𝓬𝓻𝓲𝓫𝓮 𝓽𝓸 𝓔𝓹𝓻𝓸𝓷𝔂", 250, 45);
            textSize(20);
            text("It's simple! All you have to do is scroll down to my comment in the Tips & Thanks. It will say \n\n'Sub here: \n\nPlease Keep at top'\n\nComment a period there and that's it! It'll be filled with links to my past projects, check em out if you'd like. Let me know in the questions if you need help :)", 35, 100, 400, 400);
            
            Button(250, 470, "Return", 20, 'page 1', "rect", 200, 40, color(69, 69, 69, 100));
            
            }
        break;
        case 'about':
            {
            background(0, 230, 255);
            
            {
                pushMatrix();
                translate(0, 40);
                rectMode(LEFT);
                background(0, 174, 255);
                
                // Drawing
                {
                    noStroke();
                    
                    
                    for(var y = 78; y < 200; y += 14){
                        fill(153, 214, 255, 20);
                        ellipse(250, y + 262, 1190 - y, 600 - y);
                        
                    }
                    
                    fill(53, 150, 24);
                    rect(-2, 200, 510, 280);
                    
                    fill(44, 138, 15);
                    bezier(0, 200, 20, 180, 50, 200, 55, 201);
                    translate(204, 0);
                    bezier(116, 202, 99, 166, 50, 200, 59, 201);
                    bezier(191, 200, 156, 180, 50, 200, 132, 201);
                    resetMatrix();
                    
                   
                    for(var i = 0; i < 20; i ++){
                        fill(255, 255, 255, smkY[i] * 1.5);
                        ellipse(91 + smkX[i], smkY[i], smokeSize[i], smokeSize[i] + 9);
                        
                        smkY[i] += -1;
                        
                        if(smkY[i] < 0){
                            smkY[i] = 213;
                            smkX[i] = random(-8, 8);
                            smokeSize[i] = random(5, 15);
                        }
                    }
                    
                    translate(-50, -197 + 40);
                    // House
                    {
                    noStroke();
                    fill(107, 84, 39);
                    quad(213, 350, 125, 380, 315, 396, 256, 346);
                    
                    fill(140, 82, 2);
                    quad(80, 394, 80, 500, 200, 510, 200, 380);
                    fill(161, 94, 0);
                    quad(292, 391, 291, 501, 200, 510, 200, 395);
                    triangle(200, 397, 293, 392, 249, 354);
                    fill(163, 141, 96);
                    quad(132, 345, 59, 407, 202, 408, 255, 346);
                    fill(0, 0, 0, 60);
                    quad(140, 349, 111, 373, 131, 373, 131, 372);
                    fill(153, 143, 122);
                    quad(139, 312, 139, 373, 167, 346, 167, 312);
                    fill(135, 130, 119);
                    quad(118, 312, 118, 373, 140, 373, 140, 312);
                    fill(0, 0, 0, 60);
                    quad(140, 373, 111, 373, 63, 407, 98, 408);
                    quad(200, 408, 81, 408, 80, 420, 200, 421);
                    quad(292, 391, 292, 412, 250, 375, 250, 355);
                    quad(200, 510, 81, 500, -23, 506, 87, 518);
                    
                    
                    fill(227, 176, 7);
                    quad(270, 433, 224, 436, 224, 507, 260, 503);
                    fill(227, 176, 7);
                    quad(95, 433, 132, 434, 132, 475, 95, 473);
                    fill(112, 63, 24);
                    quad(270, 502, 258, 503, 258, 434, 270, 433);
                    quad(95, 433, 102, 433, 102, 473, 95, 473);
                    quad(100, 469, 133, 471, 134, 475, 96, 473);
                    
                    fill(227, 176, 7, 80);
                    quad(84, 510, 60, 507, 87, 505, 115, 507);
                    quad(318, 507, 282, 513, 224, 508, 260, 503);
                    
                    stroke(0, 0, 0);
                    strokeWeight(0.3);
                    line(89, 408, 89, 500);
                    line(96, 408, 96, 500);
                    line(103, 408, 103, 433);
                    line(103, 473, 103, 501);
                    line(110, 408, 110, 433);
                    line(110, 473, 110, 501);
                    line(117, 408, 117, 433);
                    line(117, 473, 117, 501);
                    strokeWeight(0.33);
                    line(124, 408, 124, 433);
                    line(124, 473, 124, 503);
                    line(131, 408, 131, 433);
                    line(131, 473, 131, 504);
                    strokeWeight(0.36);
                    line(138, 408, 138, 505);
                    line(145, 408, 145, 505);
                    line(152, 408, 152, 506);
                    line(159, 408, 159, 506);
                    strokeWeight(0.39);
                    line(166, 408, 166, 507);
                    line(173, 409, 173, 507);
                    line(180, 409, 180, 507);
                    line(187, 408, 187, 508);
                    line(194, 408, 194, 509);
                    
                    
                    strokeWeight(0.39);
                    line(207, 403, 207, 509);
                    line(214, 395, 214, 508);
                    line(221, 386, 221, 507);
                    line(228, 380, 228, 435);
                    line(235, 369, 235, 434);
                    line(242, 362, 242, 434);
                    line(249, 354, 249, 434);
                    line(256, 360, 256, 434);
                    line(263, 367, 263, 434);
                    line(270, 371, 270, 503);
                    line(277, 377, 277, 502);
                    line(284, 383, 284, 501);
                    }
                    resetMatrix();
                    
                    noStroke();
                
                }
                
                
                rectMode(CENTER);
                popMatrix();
            }
            
            fill(255, 190);
            rect(250, 250, width, 800, 0);
            textAlign(CENTER);
            fill(0, 0, 0);
            textSize(34);
            text("𝓢𝓾𝓫𝓼𝓬𝓻𝓲𝓫𝓮 𝓽𝓸 𝓔𝓹𝓻𝓸𝓷𝔂", 250, 45);
            textSize(20);
            text("This is the page where I talk about myself :P\nI'm 15, been on Khan Academy for two years. I find that I go on coding streaks, where I create a lot then I'm silent for a few months. However, I make sure all my programs are quality, or I don't post them. You subbing encourages me to keep shooting for higher quality programs. I really want to get a program above 1000 votes, haven't made it there yet :/\nK, I'm done rambling.", 35, 100, 400, 400);
            
            Button(250, 470, "Return", 20, 'page 1', "rect", 200, 40, color(69, 69, 69, 100));
            
            }
        break;
        case 'games':
            {
            background(0, 230, 255);
            
            {
                pushMatrix();
                translate(0, 40);
                rectMode(LEFT);
                background(0, 174, 255);
                
                // Drawing
                {
                    noStroke();
                    
                    
                    for(var y = 78; y < 200; y += 14){
                        fill(153, 214, 255, 20);
                        ellipse(250, y + 262, 1190 - y, 600 - y);
                        
                    }
                    
                    fill(53, 150, 24);
                    rect(-2, 200, 510, 280);
                    
                    fill(44, 138, 15);
                    bezier(0, 200, 20, 180, 50, 200, 55, 201);
                    translate(204, 0);
                    bezier(116, 202, 99, 166, 50, 200, 59, 201);
                    bezier(191, 200, 156, 180, 50, 200, 132, 201);
                    resetMatrix();
                    
                   
                    for(var i = 0; i < 20; i ++){
                        fill(255, 255, 255, smkY[i] * 1.5);
                        ellipse(91 + smkX[i], smkY[i], smokeSize[i], smokeSize[i] + 9);
                        
                        smkY[i] += -1;
                        
                        if(smkY[i] < 0){
                            smkY[i] = 213;
                            smkX[i] = random(-8, 8);
                            smokeSize[i] = random(5, 15);
                        }
                    }
                    
                    translate(-50, -197 + 40);
                    // House
                    {
                    noStroke();
                    fill(107, 84, 39);
                    quad(213, 350, 125, 380, 315, 396, 256, 346);
                    
                    fill(140, 82, 2);
                    quad(80, 394, 80, 500, 200, 510, 200, 380);
                    fill(161, 94, 0);
                    quad(292, 391, 291, 501, 200, 510, 200, 395);
                    triangle(200, 397, 293, 392, 249, 354);
                    fill(163, 141, 96);
                    quad(132, 345, 59, 407, 202, 408, 255, 346);
                    fill(0, 0, 0, 60);
                    quad(140, 349, 111, 373, 131, 373, 131, 372);
                    fill(153, 143, 122);
                    quad(139, 312, 139, 373, 167, 346, 167, 312);
                    fill(135, 130, 119);
                    quad(118, 312, 118, 373, 140, 373, 140, 312);
                    fill(0, 0, 0, 60);
                    quad(140, 373, 111, 373, 63, 407, 98, 408);
                    quad(200, 408, 81, 408, 80, 420, 200, 421);
                    quad(292, 391, 292, 412, 250, 375, 250, 355);
                    quad(200, 510, 81, 500, -23, 506, 87, 518);
                    
                    
                    fill(227, 176, 7);
                    quad(270, 433, 224, 436, 224, 507, 260, 503);
                    fill(227, 176, 7);
                    quad(95, 433, 132, 434, 132, 475, 95, 473);
                    fill(112, 63, 24);
                    quad(270, 502, 258, 503, 258, 434, 270, 433);
                    quad(95, 433, 102, 433, 102, 473, 95, 473);
                    quad(100, 469, 133, 471, 134, 475, 96, 473);
                    
                    fill(227, 176, 7, 80);
                    quad(84, 510, 60, 507, 87, 505, 115, 507);
                    quad(318, 507, 282, 513, 224, 508, 260, 503);
                    
                    stroke(0, 0, 0);
                    strokeWeight(0.3);
                    line(89, 408, 89, 500);
                    line(96, 408, 96, 500);
                    line(103, 408, 103, 433);
                    line(103, 473, 103, 501);
                    line(110, 408, 110, 433);
                    line(110, 473, 110, 501);
                    line(117, 408, 117, 433);
                    line(117, 473, 117, 501);
                    strokeWeight(0.33);
                    line(124, 408, 124, 433);
                    line(124, 473, 124, 503);
                    line(131, 408, 131, 433);
                    line(131, 473, 131, 504);
                    strokeWeight(0.36);
                    line(138, 408, 138, 505);
                    line(145, 408, 145, 505);
                    line(152, 408, 152, 506);
                    line(159, 408, 159, 506);
                    strokeWeight(0.39);
                    line(166, 408, 166, 507);
                    line(173, 409, 173, 507);
                    line(180, 409, 180, 507);
                    line(187, 408, 187, 508);
                    line(194, 408, 194, 509);
                    
                    
                    strokeWeight(0.39);
                    line(207, 403, 207, 509);
                    line(214, 395, 214, 508);
                    line(221, 386, 221, 507);
                    line(228, 380, 228, 435);
                    line(235, 369, 235, 434);
                    line(242, 362, 242, 434);
                    line(249, 354, 249, 434);
                    line(256, 360, 256, 434);
                    line(263, 367, 263, 434);
                    line(270, 371, 270, 503);
                    line(277, 377, 277, 502);
                    line(284, 383, 284, 501);
                    }
                    resetMatrix();
                    
                    noStroke();
                
                }
                
                
                rectMode(CENTER);
                popMatrix();
            }
            
            fill(255, 190);
            rect(250, 250, width, 800, 0);
            textAlign(CENTER);
            fill(0, 0, 0);
            textSize(34);
            text("𝓢𝓾𝓫𝓼𝓬𝓻𝓲𝓫𝓮 𝓽𝓸 𝓔𝓹𝓻𝓸𝓷𝔂", 250, 45);
            textSize(20);
            text("Ahh so your interested in my games huh? Well check out my dashboard to find them, I don't really have favorites, Survivor 2 is a good one though. What I really want to say here is a little message if you'll read it :)\nHow would it be if the Hot List got filled with games made by all levels of creators. And everyone shared their game creating abilities with others, so that we can all start making games!! I think that games are great way to learn and push yourself. I'm happy to help anyone who's looking to make a game.", 35, 100, 400, 400);
            
            Button(250, 470, "Return", 20, 'page 1', "rect", 200, 40, color(69, 69, 69, 100));
            
            }
        break;
    }
    
    textSize(5);
    text("Please with a cherry on top for Dominic R. 🍒", 445, 5);
    
    click = false;    
    
};