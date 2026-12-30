// Please watch until the ghost floats away :D

var Wind = 0; // The wind
var wind = 0; // The wind. Ps i have this so that the ghost part doesnt move at the same time :)
var WindSpeed = 0.5; // How fast the wind is blowing
var Story = 0; // This is the story bar at the bottom of the program
var Talking = 14; // This lets the pumpkin when the story starts
var TalkSpeed = 0.5; // This is how fast it talks
var PumpkinHeight = -77; // this is the height of the ghost you,ll see why when you get to the end of the story :D
var GhostFloat = 0.2; // Makes the ghost float

draw = function() {
    background(8, 5, 77); // The background
    
    strokeWeight(0.5); // This is how thick the stroke is
    
    // The pumpkin moon
    pushMatrix();
    translate(-719, -243);
    scale(3, 3);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    beginShape();
    vertex(288, 124);
    bezierVertex(288, 130, 272, 133, 267, 124);
    bezierVertex(238, 150, 241, 66, 266, 86);
    bezierVertex(278, 74, 288, 91, 288, 86);
    bezierVertex(306, 61, 320, 148, 288, 124);
    endShape();
    
    // Lines on pumpkin moon
    noFill();
    stroke(36, 24, 3, 50);
    beginShape();
    vertex(266, 86);
    bezierVertex(260, 106, 268, 118, 267, 124);
    endShape();
    
    noFill();
    stroke(36, 24, 3, 50);
    beginShape();
    vertex(288, 86);
    bezierVertex(290, 106, 289, 118, 288, 124);
    endShape();
    
    // Eyes on moon
    noStroke();
    fill(224, 215, 224);
    ellipse(264, 96, 10, 10);
    ellipse(290, 96, 10, 10);
    
    // Mouth on moon
    arc(277, 112, 26, 24, 0, 180);
    
    // Teeth on moon
    fill(255, 255, 255);
    rect(269, 112, 4, 3);
    rect(280, 112, 4, 3);
    rect(275, 121, 4, 3);
    popMatrix();
    
    
    // The pumpkin ghost body
    pushMatrix();
    translate(-266, PumpkinHeight);
    scale(2, 2);
    noStroke();
    fill(255, 255, 255, 80);
    beginShape();
    vertex(278, 106);
    bezierVertex(Wind+281, 144, 366, 154, 385, 153);
    bezierVertex(Wind+367, 197, wind+342, 176, 333, 200);
    bezierVertex(Wind+305, 218, wind+294, 204, 281, 209);
    bezierVertex(Wind+249, 208, wind+246, 223, 229, 197);
    bezierVertex(Wind+206, 185, wind+197, 193, 180, 157);
    bezierVertex(173, 144, wind+249, 154, 278, 106);
    endShape();
    
    // The pumpkin ghost head
    stroke(0, 0, 0);
    fill(189, 60, 0);
    beginShape();
    vertex(288, 124);
    bezierVertex(288, 130, 272, 143, 267, 124);
    bezierVertex(238, 150, 241, 66, 266, 86);
    bezierVertex(278, 74, 288, 91, 288, 86);
    bezierVertex(306, 61, 320, 148, 288, 124);
    endShape();
    
    // Lines on pumpkin
    noFill();
    stroke(36, 24, 3, 50);
    beginShape();
    vertex(266, 86);
    bezierVertex(260, 106, 268, 118, 267, 124);
    endShape();
    
    noFill();
    stroke(36, 24, 3, 50);
    beginShape();
    vertex(288, 86);
    bezierVertex(290, 106, 289, 118, 288, 124);
    endShape();
    
    // Face
    
    // Eye's
    noStroke();
    fill(125, 64, 4);
    ellipse(263, 99, 13, 13);
    ellipse(288, 99, 13, 13);
    
    fill(0, 0, 0);
    ellipse(263, 99, 11, 11);
    ellipse(288, 99, 11, 11);
    
    // Mouth
    fill(0, 0, 0);
    arc(277, 112, 18, Talking, 0, 180);
    
    fill(189, 60, 0);
    rect(279, 112, 3, 2); // Tooth
    
    // Top of head
    fill(18, 133, 0);
    beginShape();
    vertex(282, 83);
    bezierVertex(280, 76, 270, 80, 270, 68);
    bezierVertex(265, 80, 277, 84, 272, 81);
    endShape();
    popMatrix();
    
    // Background for text
    strokeWeight(5);
    stroke(199, 90, 18);
    fill(255, 111, 0);
    rect(30, 407, 540, 168, 50);
    
    // Top of background
    stroke(2, 110, 6);
    fill(34, 255, 0);
    beginShape();
    vertex(323, 407);
    bezierVertex(292, 373, 293, 383, 269, 369);
    bezierVertex(280, 405, 283, 387, 282, 407);
    vertex(323, 407);
    endShape();
    
    // Face on background
    noStroke();
    fill(240, 92, 0);
    ellipse(204, 452, 50, 50); // Eye
    ellipse(381, 452, 50, 50); // Eye
    arc(295, 502, 155, 128, 0, 180); // Mouth
    
    fill(255, 111, 0);
    rect(227, 501, 16, 16); // Tooth
    rect(345, 501, 16, 16); // Tooth
    
    // Text on background
    if (Story === 0) {
        textSize(32);
        fill(255, 255, 255);
        text("Want to hear the story? \n   Hover over the rect. \n  To pause move your \n    mouse off the rect", 132, 450);
    }
    
    // The introduction
    if (Story > 0 & Story < 65) {
        
        textSize(32);
        fill(255, 255, 255);
        text("Hello, My name is GhostKin, You \ncan call me Kin for short. My full \nname is GhostKin Ghost Pumpkin ", 58, 461);
        
        
    }
    
    // Kin's parents introduction
    if (Story > 65 & Story < 122) {
        
        textSize(32);
        fill(255, 255, 255);
        text("The reason why im a pumpkin and \na ghost is because my mom was a \nghost and my dad was a pumpkin.\nThey made me a scary pumpkin face!", 47, 445);
        
    }
    
    // The story
    if (Story > 122 & Story < 187) {
        
        textSize(32);
        fill(255, 255, 255);
        text("I never liked my scary face because\n the humans were to scared of me\nso i took my head off and replaced \n it with a new pumpkin i found in the \n                        patch", 47, 433);
        
    }
    if (Story > 187 & Story < 252) {
        
        textSize(32);
        fill(255, 255, 255);
        text("But i had no face, it was pretty sad :( \nSo i carved a friendly face so that I\n             wouldn't be scary", 47, 459);
        
        pushMatrix();
        translate(-266, -77);
        scale(2, 2);
        strokeWeight(1);
        
    }
    if (Story > 252 & Story < 317) {
        
        textSize(32);
        fill(255, 255, 255);
        text("   Which is the one i have now :)\n But for some reason people were \n            still scared of me!", 47, 454);
        
    }
    if (Story > 317 & Story < 382) {
        
        textSize(32);
        fill(255, 255, 255);
        text("Then i realized that i didnt have a \nbody :O So i gave up went home :(\n    It was sad but then someone \n                    knocked!", 47, 459);
        
    }
    if (Story > 382 & Story < 447) {
        
        textSize(32);
        fill(255, 255, 255);
        text("I answered the door and there was \nabunch of kids. They asked me why \nI left. I said because your scared of \nme. They replied we weren't scared", 47, 446);
    }
    if (Story > 447 & Story < 512) {
        
        textSize(32);
        fill(255, 255, 255);
        text("We were having fun, Please come \nback! I said sure ill come back.\nSo we went trick or treating together.", 47, 457);
    }
    if (Story > 512) {
        
        textSize(61);
        fill(255, 255, 255);
        text("Happy Halloween!\n      Good Bye", 47, 469);
    }
    
    
    fill(240, 92, 0);
    rect(0, 597, Story, 3); // Time bar for story
    
    
    
    if (mouseX > 30 & mouseX < 570 & mouseY > 407 & mouseY < 575) {
        
        Story += 0.1;
        
        if (Talking > 15) {
        TalkSpeed = -0.5;
        }
        
        if (Talking < 5) {
        TalkSpeed = +0.5;
        }
        
        
        // move the mouth
        Talking = Talking + TalkSpeed;
        
    } else {
        Talking = 14; // Make it stop talking
    } // This makes the ghost be able to talk
    
    // Makes the ghost float
    if (Story < 550) {
        if (PumpkinHeight > -40) {
        GhostFloat = -0.2;
        } // This is the float function
        
        if (PumpkinHeight < -77) {
        GhostFloat = +0.2;
        } // This is the float function
        
        
        // move the ghost body
        PumpkinHeight = PumpkinHeight + GhostFloat;
    }
    if (Story > 550) {
        PumpkinHeight -= 10;
    } // This makes the ghost flought away at the end
    
        if (Wind > 15) {
        WindSpeed = -0.5;
        } // This is the wind function
        
        if (Wind < 5) {
        WindSpeed = +0.5;
        } // This is the wind function
        
        
        // move the ghost body
        Wind = Wind + WindSpeed;
        
        if (wind > 15) {
        WindSpeed = -0.5;
        } // This is the wind function
        
        if (wind < 5) {
        WindSpeed = +0.5;
        } // This is the wind function
        
        
        // move the ghost body
        wind = wind + WindSpeed;
    
};