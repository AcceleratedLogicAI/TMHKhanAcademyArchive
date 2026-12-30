// Write your name
var name = "Guy";
// Change FPS
frameRate(60);




/**
started 10/1/23**/
// Vars
var scene = 13;
var plus1 = 0;
var textX2 = 0;
var fade1 = 300;
var fade2 = 100;
var fade3 = 0;
var timeLine1 = 0;
var timeLine2 = 0;
var timeLine3 = 0;
var timeLine4 = 0;
var timeLine5 = 0;
var timeLine6 = 0;
var timeLine7 = 0;
var timeLine8 = 0;
var timeLine9 = 0;
var timeLine10 = 0;
var timeLine11 = 0;
var timeLine12 = 0;
var timeLine13 = 0;
var timeLine14 = 0;
var timeLine15 = 0;
var timeLine16 = 0;
var doorOpen1 = 1;
var doorOpen2 = 1;
var score1 = 0;
var kill1Plus = 0;
var kill1PlusY = 0;
var kill2Plus = 0;
var kill3Plus = 0;
var kill4Plus = 0;
var kill5Plus = 0;
var kill6Plus = 0;
var kill7Plus = 0;
var kill8Plus = 0;
var kill9Plus = 0;
var kill10Plus = 0;
var kill11Plus = 0;
var kill12Plus = 0;
var kill13Plus = 0;
var kill14Plus = 0;
var kill15Plus = 0;
var kill16Plus = 0;
var winston = function(x, y, w, h){
    image(getImage("creatures/Winston"), x, y, w, h);
};
var subtitleBox = function(x, y, w, h, t){
    textX2 += 0.5;
    // Subtitle Box
fill(0, 0, 0, 130);
rect(x, y, w, h);
// Text
fill(255, 255, 255);
textSize(20);
text(t.substring(0, textX2), x + 10, y + 20);

};
var Nbtn = function(btn1x, btn1y, btn1w, btn1h, sceno, texto, sizeText, r, g, b, tr, tg, tb){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = sceno;   
}
// Text
textSize(sizeText);
fill(tr, tg, tb);
text(texto, btn1x, btn1y + 50);
};
var personTarget = function(x, y, scene){
Nbtn(x, y, 20, 50, scene, "", 40, 20, 30, 50, 20, 40, 40);
Nbtn(x, y, 20, 20, scene, "", 40, 107, 165, 59, 122, 20, 20);
fill(0, 0, 0, 30);
quad(x, y + 50, x + 20, y + 50, x + 30, y + 90, x + 10, y + 90);

noStroke();
};
var personTarget1 = function(btn1x, btn1y, btn1w, btn1h, r, g, b, score, t){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
    score1++;
    kill1Plus = kill1Plus + 1000;
    scene = 10;
    
}

};

// Draw Function
draw = function() {
    if (scene === 1){
        noStroke();
        // Background
        background(204, 204, 204);
        // Play Button
        Nbtn(width/2 - 50, height/2, 100, 60, 2, " Play", 40, 200, 200, 0, 0, 0, 0);
        // Logo
        pushMatrix();
        translate(90, 100);
        scale(0.6);
        fill(0, 0, 0);
        
        // K
        rect(-100, -100, 17.5, 100);
        quad(-100, -70, -60, -100, -30, -100, -100, -45);
        quad(-100, -80, -30, 0, -60, 0, -90, -35);
        // H
        rect(0, -100, 20, 100);
        rect(30, -70, 50, 20);
        rect(60, -100, 20, 100);
        // A
        quad(110, 0, 130, -100, 150, -100, 130, 0);
        quad(180, 0, 130, -100, 150, -100, 200, 0);
        rect(125, -50, 25, 20);
        // N
        rect(230, -100, 20, 100);
        quad(250, -100, 330, 0, 311, 0, 250, -80);
        rect(310, -100, 20, 100);
        // O
        rect(350, -70, 5, 20);
        rect(350, -70, 20, 5);
        rect(370, -70, 5, 20);
        rect(350, -50, 25, 5);
        // F
        rect(380, -70, 5, 25);
        rect(380, -70, 20, 5);
        rect(380, -60, 20, 5);
        // D
        rect(410, -100, 15, 100);
        rect(410, -100, 50, 15);
        rect(460, -90, 15, 80);
        rect(410, -10, 50, 15);
        triangle(460, -90, 475, -90, 460, -100);
        triangle(460, -10, 475, -10, 460, 5);
        // U 
        rect(500, -100, 20, 105);
        rect(520, -10, 50, 15);
        rect(550, -100, 20, 105);
        // T
        rect(630, -100, 20, 105);
        rect(600, -100, 80, 20);
        // Y
        rect(730, -50, 20, 55);
        rect(702.5, -70, 75, 20);
        rect(702.5, -100, 20, 30);
        rect(757.5, -100, 20, 30);
        // S
        quad(280, 50, 265, 25, 180, 25, 180, 50);
        rect(180, 25, 30, 40);
        rect(180, 60, 100, 15);
        rect(250, 60, 30, 40);
        rect(180, 85, 100, 15);
        // W
        quad(410, 100, 380, 100, 420, 25, 450, 25);
        quad(410, 100, 380, 100, 350, 25, 380, 25);
        quad(350, 100, 320, 100, 350, 25, 380, 25);
        quad(350, 100, 320, 100, 280, 25, 310, 25);
        
        popMatrix();
        pushMatrix();
        // Head
        fill(125, 128, 74);
        ellipse(60, 252, 70, 80);
        triangle(95, 272, 67, 297, 95, 242);
        // Eyes
        fill(61, 61, 61);
        rect(57, 226, 35, 10, 20);
        // Body
        fill(125, 128, 74);
        rect(20, 20, 20, 20, 20);
        // Mask
        fill(0, 0, 0);
        rect(84, 251, 10, 5);
        rect(84, 261, 10, 5);
        popMatrix();
        /** E rating **/
        // Boxes
        pushMatrix();
        translate(-10, 400);
        scale(0.4);
noFill();
stroke(255);
strokeWeight(2);
rect(20, height/2 - 100, width/3, height/3);
rect(20 + width/3, height/2 - 100, 360, height/3);
line(220, 375, 20, 375);
// E
pushMatrix();
noStroke();
translate(-40, 30);
rotate(-20);
fill(0);
rect(20, 250, 20, 100);
rect(40, 330, 60, 20);
rect(40, 290, 60, 20);
rect(40, 250, 60, 20);
popMatrix();

// Rating Text
textSize(20);
text("Everyone", 25, 395);
// Why it's rated 
text("Extreme sequences of guns \nand some mild violence", 250, 250);
popMatrix();
    }
    if (scene === 2){
        background(128, 128, 128);
        // Winston
        winston(200, 200, 200, 200);
         subtitleBox(200, 500, 200, 30, "Hello, " + name);
        // Open your eyes
        fill(0, 0, 0, fade1);
        rect(0, 0, width, height);
        fade1--;
       
        timeLine1++;
        if (timeLine1 >= 500){
            scene = 3;
        }
        
    }
    if (scene === 3){
        background(128, 128, 128);
        // Winston
        winston(200, 200, 200, 200);
        subtitleBox(200, 500, 300, 30,"We have been watching you ");
       
        
       
        timeLine2++;
        if (timeLine2 >= 500){
            scene = 4;
        }
        
    }
    if (scene === 4){
       background(0, 191, 255);
       // Sun
       fill(255, 251, 0);
       ellipse(20, 20, 200, 200);
       // Lawn
       fill(0, 255, 13);
       rect(0, height/2, width, height/2);
       personTarget(400, 400, 5);
       subtitleBox(200, 500, 175, 30, "Fire at the target.");
       
       

   }
    if (scene === 5){
    background(0, 191, 255);
       // Sun
       fill(255, 251, 0);
       ellipse(20, 20, 200, 200);
       // Lawn
       fill(0, 255, 13); 
       rect(0, height/2, width, height/2);
       
       personTarget(0 + plus1, 400, 6);
       subtitleBox(200, 500, 175, 30, "It's Moving now");
       if (plus1 >= 0){
           plus1--;
       }
       if (plus1 <= 200){
           plus1 = plus1 + 300;
       }
      
}
    if (scene === 6){
        noStroke();
        background(128, 128, 128);
        fill(0, 0, 0, fade2);
        ellipse(200, 350, 300, 100);
        // Winston
        winston(200, 200, 200, 200);
        subtitleBox(200, 500, 300, 30,"NOOOOOOOOOOOOOOOOO");
       // Explosion
        fill(255, 0, 0, fade2);
       ellipse(321, 287, 150, 150);

       fade2--;
        timeLine3++;
        if (timeLine3 >= 500){
            scene = 7;
        }
    
    }
    if (scene === 7){
   noStroke();
        background(128, 128, 128);
        
        // Winston
        winston(200, 200, 200, 200);
        subtitleBox(200, 500, 300, 30,"They've bombed us!");
       

       
        timeLine4++;
        if (timeLine4 >= 500){
            scene = 8;
        }
    }
    if (scene === 8){
   noStroke();
        background(128, 128, 128);
        
        // Winston
        winston(200, 200, 200, 200);
        subtitleBox(100, 500, 350, 30,"Get out there and shoot them down!!!");
       

       
        timeLine5++;
        if (timeLine5 >= 300){
            scene = 9;
        }
    }
    if (scene === 9){
        noStroke();
       background(0, 191, 255);
       // Sun
       fill(255, 251, 0);
       ellipse(40, 10, 200, 200);
       // Lawn
       fill(0, 255, 13);
       rect(0, height/2, width, height/2);
       // Crater 
       fill(92, 7, 7);
       triangle(200, 320, 200, 449, 251, 351);
       beginShape();
       vertex(143, 360);
       vertex(212, 313);
       vertex(245, 479);
      vertex(50, 495);
       endShape();
       ellipse(200, 400, 200, 100);
       // Person
    personTarget1(400 + kill1Plus, 400 + kill1PlusY, 30, 60, 0, 0, 0, score1);
    personTarget1(365 + kill1Plus, 400 + kill1PlusY, 100, 10, 0, 0, 0, score1);
    personTarget1(400 + kill1Plus, 420 + kill1PlusY, 10, 60, 0, 0, 0, score1);
    personTarget1(400 + kill1Plus, 420 + kill1PlusY, 10, 60, 0, 0, 0, score1);
    personTarget1(420 + kill1Plus, 420 + kill1PlusY, 10, 60, 0, 0, 0, score1);
    personTarget1(400 + kill1Plus, 370 + kill1PlusY, 30, 30, 0, 0, 0, score1);
    personTarget1(400 + kill1Plus, 375 + kill1PlusY, 30, 5, 255, 0, 0, score1);
    
    }
    if (scene === 10){
        
        noStroke();
       background(0, 191, 255);
       // Sun
       fill(255, 251, 0);
       ellipse(40, 10, 200, 200);
       // Lawn
       fill(0, 255, 13);
       rect(0, height/2, width, height/2);
       // Crater 
       fill(92, 7, 7);
       triangle(200, 320, 200, 449, 251, 351);
       beginShape();
       vertex(143, 360);
       vertex(212, 313);
       vertex(245, 479);
      vertex(50, 495);
       endShape();
       ellipse(200, 400, 200, 100);
       subtitleBox(200, 500, 250, 30, "Wait, where are the rest?");
    
    timeLine6++;
    if (timeLine6 >= 300){
        scene = 11;
    }
    }
    if (scene === 11){
        noStroke();
       background(0, 191, 255);
       // Sun
       fill(255, 251, 0);
       ellipse(40, 10, 200, 200);
       // Lawn
       fill(0, 255, 13);
       rect(0, height/2, width, height/2);
       // Crater 
       fill(92, 7, 7);
       triangle(200, 320, 200, 449, 251, 351);
       beginShape();
       vertex(143, 360);
       vertex(212, 313);
       vertex(245, 479);
      vertex(50, 495);
       endShape();
       ellipse(200, 400, 200, 100);
// Get knocked out
fill(0, 0, 0, fade3);
    rect(0, 0, width, height);
    fade3 = fade3 + 2;

    }
    if (fade3 >= 500){
        scene = 12;
    }
    if (scene === 12){
        noStroke();
        // Background
        background(161, 161, 161);
        // Floor 
        fill(99, 99, 99);
        rect(0, height/2, width, width);
        // Caption
        subtitleBox(225, 500, 150, 30, "Where am I?");
        // Door
        fill(0, 0, 0);
        rect(200, 200, 50, 100);
        // Doorknob
        fill(230, 255, 0);
        ellipse(240, 250, 10, 10);
        timeLine7++;
        if (timeLine7 >= 500){
            scene = 13;
        }
    }
    if (scene === 13){
        noStroke();
        // Background
        background(161, 161, 161);
        // Floor 
        fill(99, 99, 99);
        rect(0, height/2, width, width);
        
        // Caption
        subtitleBox(225, 500, 80, 30, "What?");
      
        
        // Door
        fill(255, 255, 255);
        rect(200, 200, -50, 100);
        // Doorknob
        fill(230, 255, 0);
        ellipse(160, 250, 10, 10);
        // Opening
        fill(228, 255, 107);
        rect(200, 200, 50, 100);
        // Stelly
        fill(0, 0, 0);
        beginShape();
        vertex(200, 260);
        vertex(210, 300);
        vertex(220, 275);
        endShape();
        beginShape();
        vertex(220, 275);
        vertex(230, 300);
        vertex(240, 260);
        endShape();
        beginShape();
        vertex(200, 260);
        vertex(180, 250);
        vertex(220, 225);
        vertex(220, 275);
        endShape();
        beginShape();
        vertex(260, 250);
        vertex(220, 225);
        vertex(220, 275);
        endShape();
        fill(230, 255, 0);
        // Light
        quad(200, 300, 250, 300, 300, 400, 170, 400);
        // Stelly Shadow
        fill(0, 0, 0);
        // timeLine8++;
        if (timeLine8 >= 500){
            scene = 14;
        }
    }
    if (scene === 14){
        
    }
    
};
