/** (This is a school project lol)

Media: Khan Academy (surely it will work)

Game plan: Run around as a little paintbrush and paint every canvas of a world, and when you are done painting, the rest of the story falls into place. Pretty much railroaded after that, only making different endings if there is ample time. Most of the time is gonna be spent coding the graphics tbh.

Instructions: 
Should be obvious from the entry graphic, WASD to moe and space to paint stuff

 * 
 * 
 * 
**/

// stuff for the scene at the end, controls typing
var show1 = 0;
var daY = 0;
var show2 = 0;
var cover = 0;

// dialogue (dont open to avoid spoilers){ 
    var speak1 = "Let's start from the beginning, shall we? You were always an active person,\nloved climbing and being outdoors. You had been learning climbing, but tried\nclimbing a slippery cliff, and fell off, paralyzing you waist down. Then you\nstarted writing, drawing, and creating things. At first, you were quite bad at\nit and produced nothing but wadded-up paper stained by your tears. That is what\nyou now remember. However, there is more to this story.\n\nAt first, you created tiny worlds of your own making. Pictures, books, and even\ngames. Worlds, made of your own imagination, where you could be whatever you\nwished. Where nothing could hold you back. But, inevitably, you became bored with\nthis. No matter what you made, nothing could change the state you were in, only\ndistract you from it.\n\nSo you sought to bend physics and reality itself to your will. You sought the\nimpossible: A way to bring your own unreality into reality. So, I was made. You\nspent countless hours toiling away, without sleep or much to eat or drink, and\nthen you passed out as soon as I was activated. You've been asleep for weeks, held\nin stasis by your own imagination.\n\nImagination, as it turns out, can be a dangerous thing when the mere act of\nimagining something could bring it to life in an instant. I am not the judge\nhowever, merely the paintbrush by which you are able to shape reality. \n\nSo go on, painter, and bring your dreams to life.\nYou need only pick of the brush,\nand begin to paint.";
    var speak2 = "Something's wrong, but I don't know what. I didn't make this thing, I am sure\nof it. Who could possilby be trusted with the ability to shape reality to their \nliking? I refuse to believe I ever became so desperate as to take all of the\ncreative ability into my own hands. That is what this is, is it not? An attempt\nto make it so that nobody, apart from myself is capable of making anything.\n\nBut how do I fix this? Can it be fixed? If this creation has a mind of its own,\nthen can it not do the same?\n\nEnough questions. Time to fix this. If I am the artist,\ncan I not undo my own work?";
    
//}

var f = createFont("monospace");
var scene = 0; // determines what scene you are on
var k = []; // so multiple keypresses can happen at once. Not necessary to do, but it's a pet peeve of mine to only be able to press one key at a time
var rev = []; // array to control which scenes have been revealed to far. Default false

keyPressed = function() {
    k[keyCode] = true;
    // println("Key: " + key.toString(keyCode) + ", keyCode: " + keyCode);
}; // set a key to true in the array if pressed
keyReleased = function() {
    k[keyCode] = false;
}; // set a key in the array to false if released

// character constructor function, pretty basic. Maybe add animation later?
var character = function(x, y, r){
    this.x = x;
    this.y = y;
};

// draw the character. pretty self-explanatory
character.prototype.draw = function(){
    pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        noStroke();
        
        //handle
        fill(161, 91, 0);
        rectMode(CENTER);
        ellipse(0, 0, 20, 60);
        rect(0, 30, 15, 20);
        triangle(0, 30, 30, 60, -30, 60);
        rect(0, 62, 60, 6);
        fill(181, 111, 0);
        ellipse(3, 0, 17, 60);
        rect(2, 30, 12, 20);
        triangle(4, 32, 30, 60, -21, 60);
        rect(5, 62, 50, 6);
        
        //metal bit
        fill(155);
        rect(0, 80, 60, 30);
        fill(200);
        quad(30, 65, -20, 65, -20, 95, 30, 95);
        
        //brush part
        fill(0, 59, 61);
        quad(-30, 95, 30, 95, 30, 140, -30, 140);
        fill(0, 89, 91);
        quad(-20, 95, 30, 95, 30, 140, -20, 140);
        
    popMatrix();
};

// bro needs to be able to move around
character.prototype.move = function(){
    if(k[65] || k[37]){
        this.x-=5;
    }
    if(k[87] || k[38]){
        this.y-=5;
    }
    if(k[68] || k[39]){
        this.x+=5;
    }
    if(k[83] || k[40]){
        this.y+=5;
    }
    if(k[32]){
        this.r = 20*sin(frameCount*15);
    }
    else {
        this.r = 0;
    }
};

// Calls an instance of our character
var Paintbrush = new character(550, 450);

// Saves me a bit of time
var arrow = function(x, y, r, c1, c2, c3, a){
    pushMatrix();
        translate(x, y);
        rotate(r);
        rectMode(CENTER);
        noStroke();
        fill(c1, c2, c3, a);
        rect(0, 0, 25, 50);
        triangle(25, -25, -25, -25, 0, -50);
    popMatrix();
};



draw = function() {
    // background(255); 
    
    
    // Draws scenes based on the scene variable, which will determine the text/graphic of the scene
    //{
    if (scene === 0){
        pushMatrix();
        
            if(!rev[0]){
                background(0, 155, 155);
                textAlign(CENTER);
                noStroke();
                fill(0, 255, 255);
                textSize(50);
                text("paint.", 300, 300);
                textSize(25);
                fill(255);
                text(" ==>\ntry moving with WASD\nreveal the scene with space", 360, 500);
                arrow(525, 300, 90, 0, 205, 205);
                arrow(75, 300, -90, 0, 205, 205);
                arrow(300, 75, 0, 0, 205, 205);
            }
            else {
                // background graident
                for(var i = 0; i < 20; i++){
                    fill(i*10, 0, 255-i*7.5);
                    rect(300, i*30 + 15, 600, 30);
                }
                
                // stars
                for(var i = 0; i < 8; i++){
                    fill(255, 255, 255, 40);
                    rect(200, 100, 1, 1,  -i*8);
                    rect(374, 239, 1, 1,  -i*6);
                    rect(117, 324, 1, 1,  -i*5);
                    rect(505, 100, 1, 1,  -i*4);
                }
                
                // arrows
                arrow(525, 300, 90, 255, 255, 255, 50);
                arrow(75, 300, -90, 255, 255, 255, 50);
                arrow(300, 75, 0, 255, 255, 255, 50);
                
            }
            if(k[32] && !rev[0]){
                // reveal
                rev[0] = true;
                
                // say hello to our boi the nebulous narrator
                println("0) what was that voice? who am i? where am I?");
            }
            
            //scene transition
            if(Paintbrush.x > 600){
                Paintbrush.x = 0;
                scene = 1;
            }
            if(Paintbrush.x < 0){
                Paintbrush.x = 600;
                scene = 3;
            }
            if(Paintbrush.y < 0){
                Paintbrush.y = 600;
                scene = 2;
            }
            if(Paintbrush.y > 600){
                Paintbrush.y-=5;
            }
            
        popMatrix();
    }
    else if (scene === 1){
        pushMatrix();
        
            if(!rev[1]){
                background(0, 155, 155);
                textAlign(CENTER);
                noStroke();
                fill(0, 255, 255);
                textSize(40);
                text("im...beginning to...\nremember", 300, 300);
                textSize(25);
                text("where was I sitting?", 300, 450);
                arrow(75, 300, -90, 0, 205, 205);
                arrow(300, 75, 0, 0, 205, 205);
            }
            else {
                // floor and walls
                background(255);
                rectMode(CENTER);
                fill(205);
                rect(300, 500, 600, 200);
                fill(225);
                rect(300, 200, 600, 400);
                
                // desk
                stroke(0);
                strokeWeight(5);
                fill(135, 102, 61);
                quad(350, 350, 351, 424, 340, 400, 340, 350);
                fill(205);
                noStroke();
                rect(356, 428, 50, 15);
                stroke(0);
                fill(173, 135, 88);
                beginShape();
                    vertex(150, 420);
                    vertex(250, 420);
                    vertex(250, 350);
                    vertex(350, 350);
                    vertex(350, 420);
                    vertex(370, 420);
                    vertex(370, 335);
                    vertex(150, 335);
                    vertex(150, 420);
                endShape();
                fill(135, 102, 61);
                quad(150, 335, 370, 335, 360, 300, 160, 300);
                strokeWeight(3);
                rect(200, 360, 80, 25, 2);
                rect(200, 395, 80, 25, 2);
                strokeWeight(2);
                fill(173, 135, 88);
                rect(200, 360, 25, 6);
                rect(200, 395, 25, 6);
                noStroke();
                
                // stuff on desk
                fill(255);
                quad(285, 305, 325, 305, 330, 330, 280, 330);
                strokeWeight(1);
                stroke(0);
                line(290, 310, 320, 310);
                line(289, 315, 321, 315);
                line(286.5, 320, 322.5, 320);
                line(286, 325, 324, 325);
                
                // chair
                strokeWeight(5);
                fill(120, 80, 0);
                rect(320, 400, 10, 30, 5);
                rect(280, 400, 10, 30, 5);
                fill(170, 130, 50);
                rect(300, 380, 50, 15, 5);
                
                
                
                noStroke();
                
                // arrows
                arrow(75, 300, -90, 255, 255, 255, 100);
                arrow(300, 75, 0, 255, 255, 255, 100);
                
            }
            if(k[32] && !rev[1]){
                // reveal
                rev[1] = true;
                
                // say hello to our boi the nebulous narrator
                println("1) there. the desk, with that horribly uncomfortable chair. so many projects, so many hours spent writing and drawing and planning the next project. so many tears. I still cannot recall what sort of stories I had written...");
            }
            
            //scene transition
            if(Paintbrush.x > 600){
                Paintbrush.x-=5;
            }
            if(Paintbrush.x < 0){
                Paintbrush.x = 600;
                scene = 0;
            }
            if(Paintbrush.y < 0){
                Paintbrush.y = 600;
                scene = 6;
            }
            if(Paintbrush.y > 600){
                Paintbrush.y-=5;
            }
            
        popMatrix();
    }
    else if (scene === 2){
        pushMatrix();
            if(!rev[2]){
                background(0, 155, 155);
                textAlign(CENTER);
                noStroke();
                fill(0, 255, 255);
                textSize(40);
                text("I had written...", 300, 300);
                textSize(25);
                text("... about water?", 300, 450);
                arrow(75, 300, -90, 0, 205, 205);
                arrow(300, 75, 0, 0, 205, 205);
                arrow(525, 300, 90, 0, 205, 205);
                arrow(300, 525, 180, 0, 205, 205);
            }
            else {
                scale(1.5);
                for(var i = 0; i < 400; i++){
                    fill(0, 255-(i/1.8), 255);
                    rect(200, i, 402, 1);
                }
    
                noFill();
                stroke(237, 255, 156);
                strokeWeight(5);
                bezier(60, 213, 94, 218, 27, 166, 80, 161);
                bezier(60, 213, 118, 196, 77, 203, 80, 182);
                bezier(56, 213, 86, 196, 52, 116, 49, 161);
                stroke(0, 255, 183);
                strokeWeight(10);
                point(80, 161);
                point(80, 182);
                point(49, 161);
                stroke(255, 100);
                strokeWeight(5);
                point(82, 159);
                point(82, 180);
                point(51, 160);
                
                noStroke();
                fill(179, 255, 0);
                arc(83, 227, 60, 40, -242, -64);
                fill(172, 245, 0);
                arc(44, 217, 41, 67, -111, 62);
                fill(170, 237, 0);
                arc(28, 231, 60, 51, -114, 61);
                fill(153, 219, 0);
                arc(72, 255, 60, 40, -230, -53);
                
                fill(127, 181, 0);
                arc(83, 272, 60, 37, -206, -28);
                fill(132, 189, 0);
                arc(24, 273, 60, 61, -149, 25);
                
                
                fill(255, 246, 189);
                rect(200, 375, 402, 50);
                fill(204, 207, 168);
                bezier(-46, 325, 45, 195, 269, 352, 200, 356);
                bezier(430, 346, 455, 227, 183, 289, 118, 370);
                noFill();
                strokeWeight(10);
                stroke(0, 155, 0);
                bezier(300, 340, 274, 186, 364, 150, 280, 92);
                bezier(287, 340, 419, 186, 277, 210, 370, 142);
                bezier(246, 340, 292, 292, 170, 18, 269, 142);
                noStroke();
                fill(180);
                rect(200, 310, 80, 100, 50, 50, 0, 0);
                fill(200);
                rect(205, 310, 70, 90, 50, 50, 0, 0);
                fill(0, 180, 0);
                ellipse(231, 320, 20, 20);
                ellipse(206, 342, 20, 20);
                ellipse(219, 332, 20, 20);
                ellipse(210, 327, 20, 20);
                ellipse(218, 314, 20, 20);
            
                fill(227, 230, 187);
                bezier(-46, 350, 66, 255, 116, 352, 200, 350);
                bezier(430, 350, 206, 250, 283, 343, 151, 350);
                
                fill(199, 199, 255);
                ellipse(81, 327, 50, 40);
                fill(186, 186, 232);
                ellipse(81, 324, 40, 30);
                fill(180, 180, 222);
                ellipse(81, 322, 30, 20);
                
                fill(186, 186, 222);
                ellipse(81, 292, 50, 40);
                fill(194, 194, 242);
                ellipse(81, 295, 40, 30);
                fill(204, 204, 255);
                ellipse(81, 298, 30, 20);
                
                fill(250, 250, 250);
                ellipse(79, 323, 15, 15);
                fill(255, 255, 255);
                ellipse(81, 321, 8, 8);
                
                fill(255, 246, 189);
                bezier(-46, 372, 116, 320, 156, 269, 200, 400);
                bezier(452, 410, 399, 295, 239, 297, 78, 400);
                
                fill(255, 255, 200, 70);
                quad(90, 0, 43, 400, 65, 400, 101, 0);
                quad(200, 0, 290, 400, 258, 400, 186, 0);
                quad(138, 0, 168, 400, 136, 400, 124, 0);
                quad(236, 0, 400, 350, 402, 313, 260, 0);
                
                fill(0, 255, 255, 80);
                ellipse(103, 282, 30, 30);
                ellipse(115, 245, 20, 20);
                ellipse(94, 219, 10, 10);
                
                noStroke();
                
                // arrows
                pushMatrix();
                    scale(1/1.6);
                    arrow(75, 300, -90, 255, 255, 255, 100);
                    arrow(300, 75, 0, 255, 255, 255, 100);
                    arrow(575, 300, 90, 255, 255, 255, 100);
                    arrow(300, 575, 180, 255, 255, 255, 100);
                popMatrix();
                
            }
            if(k[32] && !rev[2]){
                // reveal
                rev[2] = true;
                
                // say hello to our boi the nebulous narrator
                println("2) water. the ocean had always calmed my nerves after a long day, helped me to think more clearly. I wish I could have visited it in all it's splendor, but my eyesight prevents me from doing much away from this desk these days");
            }
            
            
            
            
            
            
            //scene transition
            if(Paintbrush.x > 600){
                Paintbrush.x = 0;
                scene = 6;
            }
            if(Paintbrush.x < 0){
                Paintbrush.x = 600;
                scene = 4;
            }
            if(Paintbrush.y < 0){
                Paintbrush.y = 600;
                scene = 5;
            }
            if(Paintbrush.y > 600){
                Paintbrush.y = 0;
                scene = 0;
            }
            
        popMatrix();
        
    }
    else if (scene === 3){
        background(0);
        pushMatrix();
            textAlign(CENTER);
            textSize(50);
            fill(255);
            text(scene, 300, 300);
            
            if(!rev[3]){
                background(0, 155, 155);
                textAlign(CENTER);
                noStroke();
                fill(0, 255, 255);
                textSize(50);
                text("who was I?", 300, 300);
                textSize(25);
                fill(255);
                text("someone.", 300, 450);
                arrow(525, 300, 90, 0, 205, 205);
                arrow(300, 75, 0, 0, 205, 205);
                
            }
            else {
                pushMatrix();
                    scale(1.5);
                    for(var i = 0; i < 400; i++){
                        fill(i/2, 0, 200-i/2);
                        rect(200, i, 400, 1);
                    }


                    // Mountains
                    fill(180);
                    beginShape();
                    vertex(300, 320);
                    vertex(500, 320);
                    vertex(397, 255);
                    vertex(389, 237);
                    vertex(380, 220);
                    vertex(371, 210);
                    vertex(348, 139);
                    vertex(336, 204);
                    vertex(327, 219);
                    vertex(321, 243);
                    vertex(305, 261);
                    endShape();
                    fill(200);
                    beginShape();
                    vertex(352, 210);
                    vertex(364, 228);
                    vertex(364, 251);
                    vertex(372, 269);
                    vertex(364, 301);
                    vertex(286, 283);
                    vertex(320, 245);
                    vertex(328, 219);
                    vertex(335, 205);
                    vertex(348, 139);
                    endShape();
                    
                    fill(180);
                    beginShape();
                    vertex(100, 400);
                    vertex(300, 400);
                    vertex(276, 225);
                    vertex(261, 165);
                    vertex(243, 130);
                    vertex(228, 35);
                    vertex(189, 76);
                    vertex(163, 140);
                    vertex(133, 188);
                    vertex(81, 240);
                    vertex(0, 292);
                    vertex(0, 400);
                    endShape();
                    fill(200);
                    beginShape();
                    vertex(100, 400);
                    vertex(-14, 400);
                    vertex(177, 225);
                    vertex(199, 165);
                    vertex(192, 130);
                    vertex(228, 35);
                    vertex(189, 76);
                    vertex(163, 140);
                    vertex(133, 188);
                    vertex(81, 240);
                    vertex(0, 292);
                    vertex(0, 400);
                    endShape();
                    
                    fill(240);
                    beginShape();
                    vertex(243, 130);
                    vertex(228, 35);
                    vertex(189, 76);
                    vertex(163, 140);
                    vertex(192, 161);
                    vertex(202, 144);
                    vertex(230, 164);
                    endShape();
                    fill(255);
                    beginShape();
                    vertex(217, 102);
                    vertex(228, 35);
                    vertex(189, 76);
                    vertex(164, 140);
                    vertex(192, 160);
                    vertex(196, 153);
                    vertex(207, 118);
                    endShape();
                    
                    
                    // Hills
                    fill(21, 209, 0);
                    bezier(85, 400, 222, 166, 358, 235, 462, 400);
                    
                    
                    // Another hill
                    fill(19, 224, 0);
                    bezier(-65, 400, 71, 166, 208, 370, 250, 400);
                    
                    // The Other hill
                    fill(21, 250, 0);
                    bezier(100, 400, 275, 251, 524, 370, 400, 400);
                    
                    // Rock
                    fill(150);
                    beginShape();
                    vertex(282, 347);
                    vertex(278, 335);
                    vertex(288, 317);
                    vertex(306, 311);
                    vertex(324, 317);
                    vertex(334, 332);
                    vertex(332, 341);
                    vertex(320, 350);
                    vertex(301, 354);
                    endShape();
                    fill(170);
                    beginShape();
                    vertex(282, 347);
                    vertex(278, 335);
                    vertex(288, 317);
                    vertex(306, 311);
                    vertex(318, 317);
                    vertex(324, 332);
                    vertex(319, 341);
                    vertex(308, 350);
                    vertex(301, 354);
                    endShape();
                    
                    // Trees
                    fill(100, 60, 0);
                    rect(238, 330, 20, 100);
                    rect(59, 259, 18, 91);
                    rect(112, 295, 9, 91);
                    rect(334, 259, 18, 50);
                    fill(120, 80, 0);
                    rect(236, 330, 18, 100);
                    rect(57, 259, 16, 91);
                    rect(110, 295, 7, 91);
                    rect(330, 259, 16, 50);
                    fill(0, 200, 0);
                    triangle(59, 172, 23, 281, 91, 287);
                    triangle(115, 194, 134, 278, 91, 272);
                    triangle(329, 194, 369, 263, 304, 261);
                    triangle(236, 194, 275, 310, 209, 309);
                    fill(0, 220, 0);
                    triangle(59, 172, 23, 281, 76, 287);
                    triangle(115, 194, 121, 278, 91, 272);
                    triangle(329, 194, 356, 263, 304, 261);
                    triangle(236, 194, 259, 310, 209, 309); 
                    
                    
                    
                popMatrix();
                
                // arrows
                arrow(525, 300, 90, 255, 255, 255, 50);
                arrow(300, 75, 0, 255, 255, 255, 50);
                
            }
            if(k[32] && !rev[3]){
                // reveal
                rev[3] = true;
                
                // say hello to our boi the nebulous narrator
                println("3) I was someone, certainly, but... who are you? And why am I suddenly remembering mountains? nothing but hills, trees, rocks and stony snow-covered peaks. completely free from the mark of mankind...");
            }
            
            //scene transition
            if(Paintbrush.x > 600){
                Paintbrush.x = 0;
                scene = 0;
            }
            if(Paintbrush.x < 0){
                Paintbrush.x+=5;
            }
            if(Paintbrush.y < 0){
                Paintbrush.y = 600;
                scene = 4;
            }
            if(Paintbrush.y > 600){
                Paintbrush.y-=5;
            }
            
        popMatrix();
        
    }
    else if (scene === 4){
        pushMatrix();
        
            if(!rev[4]){
                background(0, 155, 155);
                textAlign(CENTER);
                noStroke();
                fill(0, 255, 255);
                textSize(40);
                text("I can see it now", 300, 300);
                textSize(25);
                text("I'm standing over a pond,\ngazing into it", 300, 400);
                arrow(525, 300, 90, 0, 205, 205);
                arrow(300, 75, 0, 0, 205, 205);
                arrow(300, 525, 180, 0, 205, 205);
            }
            else {
                // background
                background(0, 0, 50);
                for(var i = 0; i < 10; i++){
                    fill(i*10, 0, 50+i*10);
                    ellipse(300, 300, 700-i*30, 700-i*30);
                }
                fill(50, 30, 0);
                rect(300, 500, 600, 200);
                fill(255, 0, 205, 50);
                ellipse(300, 400, 100, 100);
                ellipse(300, 400, 80, 80);
                ellipse(300, 400, 60, 60);
                
                for(var i = 0; i < 15; i++){
                    fill(0, 0, 75+i*6);
                    arc(300, 400, 400-i*7, 200-i*10, 0, 180);
                }
                
                for(var i = 0; i < 10; i++){
                    fill(50);
                    ellipse(90 + 500*sin(i*6), 417 + 96*sin(i*20), 50, 30);
                    fill(70);
                    ellipse(92 + 500*sin(i*6), 415 + 96*sin(i*20), 40, 20);
                }
                
                noStroke();
                
                // arrows
                arrow(525, 300, 90, 255, 255, 255, 100);
                arrow(300, 75, 0, 255, 255, 255, 100);
                arrow(300, 525, 180, 255, 255, 255, 100);
            
            
            }
            
            if(!rev[4] && k[32]){
                rev[4] = true;
                println("4) a peacful place, that pond. the place that started it all, all of the writing and drawing. how did I get there? why did I start all of this?");
                
            }
            
            //scene transition
            if(Paintbrush.x > 600){
                Paintbrush.x = 0;
                scene = 2;
            }
            if(Paintbrush.x < 0){
                Paintbrush.x+=5;
            }
            if(Paintbrush.y < 0){
                Paintbrush.y = 600;
                scene = 8;
            }
            if(Paintbrush.y > 600){
                Paintbrush.y = 0;
                scene = 3;
            }
            
        popMatrix();
        
    }
    else if (scene === 5){
        pushMatrix();
            if(!rev[5]){
                background(0, 155, 155);
                textAlign(CENTER);
                noStroke();
                fill(0, 255, 255);
                textSize(20);
                text("I had been climbing, on a small cliff.\nI fell that day", 300, 300);
                arrow(525, 300, 90, 0, 205, 205);
                arrow(75, 300, -90, 0, 205, 205);
                arrow(300, 525, 180, 0, 205, 205);
            }
            else {
                background(150, 255, 255);
                rectMode(CENTER);
                noStroke();
                
                // hills
                fill(60, 255, 60);
                rect(300, 500, 600, 200);
                fill(150, 255, 150);
                bezier(150, 400, 236, 223, 578, 206, 669, 400);
                fill(100, 255, 100);
                bezier(-50, 400, 22, 329, 280, 254, 369, 400);
                
                // river
                fill(0, 205, 205);
                rect(300, 500, 600, 60);
                fill(0, 225, 225);
                rect(300, 500, 600, 44);
                fill(0, 255, 255);
                rect(300, 500, 600, 28);
                
                //cliff
                fill(100);
                triangle(629, 530, 344, 501, 327, 409);
                fill(120);
                triangle(629, 530, 522, 386, 327, 409);
                fill(110);
                triangle(629, 530, 522, 386, 602, 329);
                fill(130);
                triangle(327, 409, 522, 386, 602, 329);
                fill(120);
                triangle(327, 409, 384, 332, 602, 329);
                fill(0, 225, 0);
                rect(506, 346, 300, 50, 40);
                fill(0, 255, 0);
                rect(496, 341, 280, 40, 20);
                
                // black hole sun (maybe not the soundgarden song)
                fill(255, 255, 100, 125);
                ellipse(50, 50, 200, 200);
                ellipse(40, 40, 180, 180);
                ellipse(30, 30, 150, 150);
                
                
                // arrows
                arrow(525, 300, 90, 255, 255, 255, 100);
                arrow(75, 300, -90, 255, 255, 255, 100);
                arrow(300, 525, 180, 255, 255, 255, 100);
                
            }
            if(k[32] && !rev[5]){
                // reveal
                rev[5] = true;
                
                // say hello to our boi the nebulous narrator
                println("5) it was a totally normal day, just went for a swim with my family. had been taking climbing lessons, and thought I could climb a small cliff. Made it most of the way up, but then... splash");
            }
            
            //scene transition
            if(Paintbrush.x > 600){
                Paintbrush.x = 0;
                scene = 7;
            }
            if(Paintbrush.x < 0){
                Paintbrush.x = 600;
                scene = 8;
            }
            if(Paintbrush.y < 0){
                Paintbrush.y+=5;
            }
            if(Paintbrush.y > 600){
                Paintbrush.y = 0;
                scene = 2;
            }
            
        popMatrix();
        
    }
    else if (scene === 6){
        background(0);
        pushMatrix();
            
            if(!rev[6]){
                background(0, 155, 155);
                textAlign(CENTER);
                noStroke();
                fill(0, 255, 255);
                textSize(40);
                text("I started writing\nthat day", 300, 300);
                textSize(25);
                text("what else could I do?", 300, 450);
                arrow(75, 300, -90, 0, 205, 205);
                arrow(300, 75, 0, 0, 205, 205);
                arrow(300, 525, 180, 0, 205, 205);
            }
            else {
                // floor and walls
                background(255);
                rectMode(CENTER);
                fill(205);
                rect(300, 500, 600, 200);
                fill(225);
                rect(300, 200, 600, 400);
                
                // desk
                stroke(0);
                strokeWeight(5);
                fill(135, 102, 61);
                quad(350, 350, 351, 424, 340, 400, 340, 350);
                fill(205);
                noStroke();
                rect(356, 428, 50, 15);
                stroke(0);
                fill(173, 135, 88);
                beginShape();
                    vertex(150, 420);
                    vertex(250, 420);
                    vertex(250, 350);
                    vertex(350, 350);
                    vertex(350, 420);
                    vertex(370, 420);
                    vertex(370, 335);
                    vertex(150, 335);
                    vertex(150, 420);
                endShape();
                fill(135, 102, 61);
                quad(150, 335, 370, 335, 360, 300, 160, 300);
                strokeWeight(3);
                rect(200, 360, 80, 25, 2);
                rect(200, 395, 80, 25, 2);
                strokeWeight(2);
                fill(173, 135, 88);
                rect(200, 360, 25, 6);
                rect(200, 395, 25, 6);
                noStroke();
                
                // stuff on desk
                for(var i = 0; i < 20; i++){
                    fill(255);
                    quad(285-120+i*8, 305-10*sin(i*100), 325-120+i*8, 305-10*sin(i*100), 330-120+i*8, 330-10*sin(i*100), 280-120+i*8, 330-10*sin(i*100));
                    strokeWeight(1);
                    stroke(0);
                    line(290-120+i*8, 310-10*sin(i*100), 320-120+i*8, 310-10*sin(i*100));
                    line(289-120+i*8, 315-10*sin(i*100), 321-120+i*8, 315-10*sin(i*100));
                    line(286.5-120+i*8, 320-10*sin(i*100), 322.5-120+i*8, 320-10*sin(i*100));
                    line(286-120+i*8, 325-10*sin(i*100), 324-120+i*8, 325-10*sin(i*100));
                }
                
                // stuff on the floor
                
                for(var i = 0; i < 25; i++){
                    fill(255);
                    quad(285-250+i*8, 305+200-40*sin(i*100), 325-250+i*8, 305+200-40*sin(i*100), 330-250+i*8, 330+200-40*sin(i*100), 280-250+i*8, 330+200-40*sin(i*100));
                    strokeWeight(1);
                    stroke(0);
                    line(290-250+i*8, 310+200-40*sin(i*100), 320-250+i*8, 310+200-40*sin(i*100));
                    line(289-250+i*8, 315+200-40*sin(i*100), 321-250+i*8, 315+200-40*sin(i*100));
                    line(286.5-250+i*8, 320+200-40*sin(i*100), 322.5-250+i*8, 320+200-40*sin(i*100));
                    line(286-250+i*8, 325+200-40*sin(i*100), 324-250+i*8, 325+200-40*sin(i*100));
                }
                for(var i = 0; i < 25; i++){
                    fill(255);
                    quad(285+100+i*9, 305+160-50*sin(i*100), 325+100+i*9, 305+160-50*sin(i*100), 330+100+i*9, 330+160-50*sin(i*100), 280+100+i*9, 330+160-50*sin(i*100));
                    strokeWeight(1);
                    stroke(0);
                    line(290+100+i*9, 310+160-50*sin(i*100), 320+100+i*9, 310+160-50*sin(i*100));
                    line(289+100+i*9, 315+160-50*sin(i*100), 321+100+i*9, 315+160-50*sin(i*100));
                    line(286.5+100+i*9, 320+160-50*sin(i*100), 322.5+100+i*9, 320+160-50*sin(i*100));
                    line(286+100+i*9, 325+160-50*sin(i*100), 324+100+i*9, 325+160-50*sin(i*100));
                }
                
                // chair
                strokeWeight(5);
                fill(120, 80, 0);
                rect(320, 400, 10, 30, 5);
                rect(280, 400, 10, 30, 5);
                fill(170, 130, 50);
                rect(300, 380, 50, 15, 5);
                
                noStroke();
                
                // arrows
                arrow(75, 300, -90, 255, 255, 255, 100);
                arrow(300, 75, 0, 255, 255, 255, 100);
                arrow(300, 525, 180, 255, 255, 255, 100);
                
            }
            if(k[32] && !rev[6]){
                // reveal
                rev[6] = true;
                
                println("6) I became paralyzed from the waist down then. I couldn't run anymore, so I pursued the only other passions I knew: writing, and drawing. I spent a long time thinking");
            }
            
            //scene transition
            if(Paintbrush.x > 600){
                Paintbrush.x-=5;
            }
            if(Paintbrush.x < 0){
                Paintbrush.x = 600;
                scene = 2;
            }
            if(Paintbrush.y < 0){
                Paintbrush.y = 600;
                scene = 7;
            }
            if(Paintbrush.y > 600){
                Paintbrush.y = 0;
                scene = 1;
            }
            
        popMatrix();
        
    }
    else if (scene === 7){
        background(0);
        pushMatrix();
            
            if(!rev[7]){
                background(0, 155, 155);
                textAlign(CENTER);
                noStroke();
                fill(0, 255, 255);
                textSize(30);
                text("I... think I remember\n...it all now", 300, 300);
                textSize(20);
                fill(255);
                text("can you see me yet?", 300, 400);
                arrow(75, 300, -90, 0, 205, 205);
                arrow(300, 525, 180, 0, 205, 205);
                
            }
            else {
                pushMatrix();
                    
                    for(var i = 0; i < 60; i++){
                        rectMode(CENTER);
                        noStroke();
                        fill(i*5, i*3.5, 55);
                        rect(300, 590-i*10, 600, 10);
                        fill(255, 255, 255, 10);
                        pushMatrix();
                            translate(300, 300);
                            rotate(i*10);
                            rect(0, 0, 200, 200);
                            fill(0, 25, 255, 10);
                            ellipse(0, 0, 140-i*1.5, 140-i);
                        popMatrix();
                    }
                    
                    
                    
                popMatrix();
                
                // arrows
                arrow(75, 300, -90, 255, 255, 255, 50);
                arrow(300, 525, 180, 255, 255, 255, 50);
                
            }
            if(k[32] && !rev[7]){
                // reveal
                rev[7] = true;
                
                println("7) it's as if peering through a fog... there is something in front of me, but all I see is a sea of images and half-memories. I should be able to open my eyes soon. wait...");
            }
            
            //scene transition
            if(Paintbrush.x > 600){
                Paintbrush.x-=5;
            }
            if(Paintbrush.x < 0){
                Paintbrush.x = 600;
                scene = 5;
            }
            if(Paintbrush.y < 0){
                Paintbrush.y+=5;
            }
            if(Paintbrush.y > 600){
                Paintbrush.y = 0;
                scene = 6;
            }
            
        popMatrix();
        
    }
    else if (scene === 8){
        background(0);
        pushMatrix();
            if(!rev[8]){
                background(0, 155, 155);
                textAlign(CENTER);
                noStroke();
                fill(0, 255, 255);
                textSize(40);
                text("There you are.", 300, 300);
                fill(255);
                textSize(25);
                text("wake up", 300, 400);
                arrow(525, 300, 90, 0, 205, 205);
                arrow(300, 525, 180, 0, 205, 205);
            }
            else {
                background(255, 251, 239);
                rectMode(CENTER);
                noStroke();
                fill(200, 200, 180);
                rect(300, 500, 600, 200);
                fill(255, 255, 100, 100);
                ellipse(300, 60, 100, 100);
                ellipse(300, 60, 70, 70);
                ellipse(300, 60, 30, 30);
                fill(100);
                triangle(300, -100, 200, 60, 400, 60);
                fill(120);
                quad(250, 0, 350, 0, 380, 60, 220, 60);
                fill(140);
                quad(270, 0, 330, 0, 350, 60, 250, 60);
                
                fill(0, 90, 110);
                beginShape();
                    vertex(200, 500);
                    vertex(400, 530);
                    vertex(480, 450);
                    vertex(400, 400);
                    vertex(150, 400);
                endShape();
                
                fill(0, 50, 70);
                beginShape();
                    vertex(210, 490);
                    vertex(395, 520);
                    vertex(465, 450);
                    vertex(385, 400);
                    vertex(165, 400);
                endShape();
                
                fill(0, 130, 150);
                beginShape();
                    vertex(150, 400);
                    vertex(400, 400);
                    vertex(480, 252);
                    vertex(380, 160);
                    vertex(218, 166);
                endShape();
                
                fill(0, 90, 110);
                beginShape();
                    vertex(168, 400);
                    vertex(388, 400);
                    vertex(467, 252);
                    vertex(375, 170);
                    vertex(229, 176);
                endShape();
                
                pushMatrix();
                    strokeCap(ROUND);
                    strokeWeight(3);
                    stroke(0, 205, 255);
                    translate(-200, -15);
                    rotate(0);
                    fill(110);
                    quad(450, 450, 500, 500, 500, 300, 450, 250);
                    fill(130);
                    quad(550, 450, 500, 500, 500, 300, 550, 250);
                    fill(130);
                    quad(450, 250, 500, 200, 550, 250, 500, 300);
                    line(500, 350, 475, 325);
                    line(475, 400, 475, 325);
                    line(475, 400, 500, 425);
                    line(500, 400, 500, 425);
                    line(500, 400, 525, 375);
                    line(525, 450, 525, 375);
                    line(525, 450, 550, 425);
                    line(525, 450, 525, 473);
                    line(525, 450, 500, 475);
                    line(475, 450, 500, 475);
                    line(475, 450, 475, 400);
                    line(475, 400, 450, 375);
                    line(500, 300, 500, 350);
                    line(525, 275, 500, 300);
                    line(500, 250, 475, 275);
                    line(500, 250, 475, 225);
                    line(500, 250, 525, 225);
                    line(450, 250, 475, 275);
                    line(450, 250, 450, 300);
                    line(500, 250, 525, 275);
                    line(525, 325, 525, 275);
                    line(525, 325, 550, 300);
                    
                    pushMatrix();
                    translate(475, 400);
                    rotate(55);
                    ellipse(0, 0, 25, 20);
                    popMatrix();
                    pushMatrix();
                    translate(525, 450);
                    rotate(-55);
                    ellipse(0, 0, 25, 20);
                    popMatrix();
                    ellipse(500, 250, 25, 25);
                popMatrix();
                
                // arrows
                arrow(525, 300, 90, 25, 25, 25, 50);
                arrow(300, 525, 180, 25, 25, 25, 50);
                
            }
            if(k[32] && !rev[8]){
                // reveal
                rev[8] = true;
                
                println("8) what... are you? and why was I in such deep a sleep? what is really going on here?");
            }
            
            //scene transition
            if(Paintbrush.x > 600){
                Paintbrush.x = 0;
                scene = 5;
            }
            if(Paintbrush.x < 0){
                Paintbrush.x+=5;
            }
            if(Paintbrush.y < 0){
                Paintbrush.y+=5;
            }
            if(Paintbrush.y > 600){
                Paintbrush.y = 0;
                scene = 4;
            }
            
        popMatrix();
        
    }
    else if (scene === 9){
        background(0);
        textAlign(CENTER);
        fill(255);
        textSize(15);
        textFont(f);
        text(speak1.substring(0, show1), 300, 300-daY);
        if(show1 < speak1.length){
            show1+=0.25;
            daY+=0.05;
        }
        else {
            scene = 10;
        }
    }
    else if (scene === 10){
        background(0);
        
        textAlign(CENTER, CENTER);
        textSize(15);
        fill(0, 255, 255);
        text(speak2.substring(0, show2), 300, 300);
        
        if(show2 < speak2.length){
            show2+=0.25;
        }
        else {
            pushMatrix();
            background(0);
            fill(15);
            rect(300, 500, 600, 200);
            
            fill(0, 255, 255);
            text("Get rid of this thing\nblot it out of existence with that brush", 300, 100);
            fill(0, 90, 110);
            
            
            beginShape();
                vertex(200, 500);
                vertex(400, 530);
                vertex(480, 450);
                vertex(400, 400);
                vertex(150, 400);
            endShape();
            
            fill(0, 50, 70);
            beginShape();
                vertex(210, 490);
                vertex(395, 520);
                vertex(465, 450);
                vertex(385, 400);
                vertex(165, 400);
            endShape();
            
            fill(0, 130, 150);
            beginShape();
                vertex(150, 400);
                vertex(400, 400);
                vertex(480, 252);
                vertex(380, 160);
                vertex(218, 166);
            endShape();
            
            fill(0, 90, 110);
            beginShape();
                vertex(168, 400);
                vertex(388, 400);
                vertex(467, 252);
                vertex(375, 170);
                vertex(229, 176);
            endShape();
            
            pushMatrix();
                strokeCap(ROUND);
                strokeWeight(3);
                stroke(0, 205, 255);
                translate(-200, -15);
                rotate(0);
                fill(110);
                quad(450, 450, 500, 500, 500, 300, 450, 250);
                fill(130);
                quad(550, 450, 500, 500, 500, 300, 550, 250);
                fill(130);
                quad(450, 250, 500, 200, 550, 250, 500, 300);
                line(500, 350, 475, 325);
                line(475, 400, 475, 325);
                line(475, 400, 500, 425);
                line(500, 400, 500, 425);
                line(500, 400, 525, 375);
                line(525, 450, 525, 375);
                line(525, 450, 550, 425);
                line(525, 450, 525, 473);
                line(525, 450, 500, 475);
                line(475, 450, 500, 475);
                line(475, 450, 475, 400);
                line(475, 400, 450, 375);
                line(500, 300, 500, 350);
                line(525, 275, 500, 300);
                line(500, 250, 475, 275);
                line(500, 250, 475, 225);
                line(500, 250, 525, 225);
                line(450, 250, 475, 275);
                line(450, 250, 450, 300);
                line(500, 250, 525, 275);
                line(525, 325, 525, 275);
                line(525, 325, 550, 300);
                
            pushMatrix();
                translate(475, 400);
                rotate(55);
                ellipse(0, 0, 25, 20);
            popMatrix();
            pushMatrix();
                translate(525, 450);
                rotate(-55);
                ellipse(0, 0, 25, 20);
            popMatrix();
            
        popMatrix();
            scene = 11;
        }
        
    }
    else if (scene === 11){
        
        if(k[32]){
            fill(0);
            ellipse(Paintbrush.x, Paintbrush.y, 250, 250);
            cover++;
        }
        if(cover >= 100){
            scene = 12;
        }
    }
    else {
        pushMatrix();
            scale(1.5);
                for(var i = 0; i < 400; i++){
                    fill(0, 255-(i/1.8), 255);
                    rect(200, i, 402, 1);
                }
    
                noFill();
                stroke(237, 255, 156);
                strokeWeight(5);
                bezier(60, 213, 94, 218, 27, 166, 80, 161);
                bezier(60, 213, 118, 196, 77, 203, 80, 182);
                bezier(56, 213, 86, 196, 52, 116, 49, 161);
                stroke(0, 255, 183);
                strokeWeight(10);
                point(80, 161);
                point(80, 182);
                point(49, 161);
                stroke(255, 100);
                strokeWeight(5);
                point(82, 159);
                point(82, 180);
                point(51, 160);
                
                noStroke();
                fill(179, 255, 0);
                arc(83, 227, 60, 40, -242, -64);
                fill(172, 245, 0);
                arc(44, 217, 41, 67, -111, 62);
                fill(170, 237, 0);
                arc(28, 231, 60, 51, -114, 61);
                fill(153, 219, 0);
                arc(72, 255, 60, 40, -230, -53);
                
                fill(127, 181, 0);
                arc(83, 272, 60, 37, -206, -28);
                fill(132, 189, 0);
                arc(24, 273, 60, 61, -149, 25);
                
                
                fill(255, 246, 189);
                rect(200, 375, 402, 50);
                fill(204, 207, 168);
                bezier(-46, 325, 45, 195, 269, 352, 200, 356);
                bezier(430, 346, 455, 227, 183, 289, 118, 370);
                noFill();
                strokeWeight(10);
                stroke(0, 155, 0);
                bezier(300, 340, 274, 186, 364, 150, 280, 92);
                bezier(287, 340, 419, 186, 277, 210, 370, 142);
                bezier(246, 340, 292, 292, 170, 18, 269, 142);
                noStroke();
                fill(180);
                rect(200, 310, 80, 100, 50, 50, 0, 0);
                fill(200);
                rect(205, 310, 70, 90, 50, 50, 0, 0);
                fill(0, 180, 0);
                ellipse(231, 320, 20, 20);
                ellipse(206, 342, 20, 20);
                ellipse(219, 332, 20, 20);
                ellipse(210, 327, 20, 20);
                ellipse(218, 314, 20, 20);
            
                fill(227, 230, 187);
                bezier(-46, 350, 66, 255, 116, 352, 200, 350);
                bezier(430, 350, 206, 250, 283, 343, 151, 350);
                
                fill(199, 199, 255);
                ellipse(81, 327, 50, 40);
                fill(186, 186, 232);
                ellipse(81, 324, 40, 30);
                fill(180, 180, 222);
                ellipse(81, 322, 30, 20);
                
                fill(186, 186, 222);
                ellipse(81, 292, 50, 40);
                fill(194, 194, 242);
                ellipse(81, 295, 40, 30);
                fill(204, 204, 255);
                ellipse(81, 298, 30, 20);
                
                fill(250, 250, 250);
                ellipse(79, 323, 15, 15);
                fill(255, 255, 255);
                ellipse(81, 321, 8, 8);
                
                fill(255, 246, 189);
                bezier(-46, 372, 116, 320, 156, 269, 200, 400);
                bezier(452, 410, 399, 295, 239, 297, 78, 400);
                
                fill(255, 255, 200, 70);
                quad(90, 0, 43, 400, 65, 400, 101, 0);
                quad(200, 0, 290, 400, 258, 400, 186, 0);
                quad(138, 0, 168, 400, 136, 400, 124, 0);
                quad(236, 0, 400, 350, 402, 313, 260, 0);
                
                fill(0, 255, 255, 80);
                ellipse(103, 282, 30, 30);
                ellipse(115, 245, 20, 20);
                ellipse(94, 219, 10, 10);
                
                noStroke();
                
        popMatrix();
        
        textAlign(CENTER);
        textSize(20);
        fill(0, 255, 255);
        text("And... it's over. Back to normal life. Drawing and writing.\nPeace", 300, 550);
        
    }
    
    if(rev[0] && rev[1] && rev[2] && rev[3] && rev[4] && rev[5] && rev[6] && rev[7] && rev[8] && scene !== 9){
        textSize(50);
        textAlign(CENTER);
        fill(255);
        text("click", 300, 300);
        if(mouseIsPressed){
            scene = 9;
        }
    }
    
    //}
    
    Paintbrush.draw(); // draws our character on top of everything
    Paintbrush.move();
};





