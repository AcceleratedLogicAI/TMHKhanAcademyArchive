/**
    Hey, before watching it, I understand different people have different reading speeds.
    So there is a pause button at the top left.
    Enjoy it.
    Yes, the Zoldier can speak in telekenisis, he's fluent.
**/

var speed = 1.5; // Change for different reading speeds. Bigger "speed" variable, more time. L
// Lesser "speed" variable, less time.

// Nasty, nasty code: {
var tonecol = function(col, tone) {
    var colred = red(col);
    var colgreen = green(col);
    var colblu = blue(col);
    
    return color(colred * tone, colgreen * tone, colblu * tone);
};
var cText = 0;
var txt = [
        "Hey",
        "Hey, you",
        "You're a Khan Academy User, aren't you?",
        "I can tell from the beams of intelligence radiating \n from just your presence",
        "Yeah",
        "It has that effect on people",
        "That's the reason I joined",
        "I've done Khan Academy longer than I have done coding, \n believe it or not",
        "I started when I transition from my homeland to America",
        "You wouldn't believe it, but going from an all \n Russian-speaking to an all English-speaking school is quite \n challenging a task",
        "I had to learn English, from start, as a nine year old",
        "Khan Academy was there, and with just half of a year,\n I caught up with the fifth grade math material\n of the American school I was going to attend \n- as a third grader",
        "But enough about math, since this is after all a program \n where I talk about p r o g r a m m i n g, isn't it?",
        "I found out about Khan Academy's programming scene \nwhen I was ten, at that time I really  did not have many \n friends honestly, though I was somewhat known since I was the only person in the \n whole school who was not fluent in English",
        "I found programming as an easy way to reduce stress, and because I \n had large chunks of time to spend on programming I would make endless \n PvZ and AngryBirds graphics with just \n 40 - 50 lines of code",
        "I wanted to eventually go big in Khan Academy, I wanted to remake \n a game I enjoyed playing",
        ". . . . . . .",
        "I'm still making it . . . .",
        "I've restarted many times, gave up, scrapped, and went \n back to line 1",
        "But, what kept me going, was the sight of the amazing \n things that people accomplish on this site",
        "Every day, there's someone making a game, a graphic, or \n a four-dimensional  tessseract represented in a 3-d space \n created on a 2-d screen with a 1 - dimensional \n stack of execution",
        ". . . . . . . . . . . . . .",
        "I've seen things . . . ",
        "But that's why I keep coding, so that eventually, \n  maybe, I'll be that person",
        "And heck, all it takes is time",
        "This, this model, this took me a day of preparation",
        "This scene, this text, all of this took at least two hours",
        "Let's see",
        "Oh",
        "That",
        "That thing outside the visible part of the program \n because I didn't know what to do with it",
        "That took me four days to assemble, curve by curve",
        "And you know what,",
        "I'm happy",
        "Thank's for attending my TED Talk, go Vote Up the \n Parent program made by Sparky",
        
        ];
var times = [12, 16, 24, 40, 8, 24, 24, 40, 32, 48, 24, 72, 60, 96, 72, 36, 72, 48, 36, 48, 72, 48, 36, 36, 24, 48, 48, 12, 6, 6, 48, 36, 24, 48, 72];
var time = times[0];
var sectime = 24;
var paused = false;
var R = function (x, y, m, x1, y1) {
    if(m === 0) {
        return atan2(mouseX - x, - (mouseY - y)) - 90;
    }
    else if(m === 1){
        return atan2(x1 - x, - (y1 - y)) - 90;
    }
};
var Peashooter = function(p) {
    pushMatrix();
        translate(p.x + p.tra[9], p.y + p.tra[10]);
        rotate(p.rot[10]);
        noStroke();
        
        // Character Variables: {
            var d = p.d; var f = p.f;
            var d0 = p.det[0]/p.del[0];
            var hx = p.hx;
            var pt = p.tra; var ps = p.sca;
            var pr = p.rot; var r = p.r + pr[6];
            var am = (p.ammo/p.ammm) * 10;
            var am1 = floor(am/2)-1; var am2 = ceil(am/2)-1;
            var cols = p.pallete;
            var hy = p.hy - d * 8 * cos(r);
            var p1 = pr[11];
            var ab1 = (p.abi.act[1] || p.abi.det[1]);
        //}
        
        
        // Hidden Arm: {
        pushMatrix();
            var ro = constrain(r, -40, 20) + p1;
            var add = 25;
            if(d < 0) {
                ro = constrain(r + 180, -20, 40) + p1;
                add = 0;
            }
            translate(5 + 1*d, - 52.5);
            translate(- 21 * sin(ro+add), - 21 * cos(ro+add));
            rotate(- ro/2);
            scale(- 4/5 * d * f, 4/5);
            rotate(-10 + pr[4] * 1.5 + pr[7]);
            
            fill(cols[1]);
            ellipse(-1, 4/5, 7, 8.5);
            beginShape();
                vertex(-3,-3);
                bezierVertex(2,7,-5,7,-13,9);
                bezierVertex(-9,9,-4,-3,-3,-3);
            endShape(); 
            beginShape();
                vertex(0,5);
                bezierVertex(-3,6,-6,8,-8,15);
                bezierVertex(-11,6,-6,-1,0,5);
            endShape();
            beginShape();
                vertex(-12,9);
                bezierVertex(-6,4,-5,8,-8,15);
                bezierVertex(-9,13,-9,9,-12,9);
            endShape();
            // Arm Base
            
            pushMatrix();
                translate(-10, 12);
                rotate(-pr[5] + pr[7]/2);
                
                translate(-8, 5);
                rotate(-30);
                noStroke();
                    ellipse(6, -0.3, 10, 10);
                // Base
                
                rotate(40);
                stroke(cols[4]);
                strokeWeight(0.1);
                fill(cols[0]);
                var ammo = am2;
                if(d < 0) {
                    ammo = am1;
                }
                for(var i = -1; i < ammo; i ++) {
                    pushMatrix();
                        scale(ps[4]);
                        rotate(135);
                        var a = - 1.25 * abs(i);
                            ellipse(i * 5, 0, 10 + a, 9 + a);
                    popMatrix();
                }
                // Peas
                
                fill(cols[1]);
                noStroke(); 
                beginShape();
                    vertex(8,-8);
                    bezierVertex(14,0,-2,14,-14,13);
                    bezierVertex(-3,10,6,2,8,-8);
                endShape();
                beginShape();
                    vertex(-13,12);
                    bezierVertex(-5,5,1,-3,9,-8);
                    bezierVertex(2,-14,-12,2,-13,12);
                endShape();
                fill(cols[3]);
                beginShape();
                    vertex(1, -8);
                    bezierVertex(8,-12,11,-10,9,-2);
                    bezierVertex(9,-5,4,-9,1,-8);
                endShape();
                beginShape();
                    vertex(-5,11.5);
                    bezierVertex(-13,15,-17,15,-11,5);
                    bezierVertex(-8,6,-6,8,-5,11.5);
                endShape();
            popMatrix();
            // Pea Pod
        popMatrix();
        //}
        
        // Leafy Legs: {
        pushMatrix();
            translate(0, -20);
            
            pushMatrix();
                scale(d * 5/6, 5/6);
                if(abs(ps[3]) >= 1/2) {
                    translate(20, 0);
                    scale(ps[3], 1);
                    rotate(-30 - pr[2]);
                    scale(1.5, 0.6);
                    rotate(millis());
                        
                    fill(cols[4]);
                        ellipse(0, 0, 15, 15);
                    strokeWeight(1);
                    stroke(cols[4]);
                    noFill();
                        arc(0, 0, 60, 60, -60, 60);
                        arc(0, 0, 60, 60, 120, 240);
                    fill(cols[4]);
                    noStroke();
                    beginShape();
                        vertex(-15,-6);
                        bezierVertex(-15,5,-10,0,0,0);
                        bezierVertex(-6,0,-12,-2,-15,-6);
                    endShape();
                    beginShape();
                        vertex(-15,6);
                        bezierVertex(-15,-5,-10,0,0,0);
                        bezierVertex(-6,0,-12,2,-15,6);
                    endShape();
                    beginShape();
                        vertex(-15,-6);
                        bezierVertex(-19,-3,-25,0,-30,-4);
                        bezierVertex(-30,5,-6,6,-15,-6);
                    endShape();
                    beginShape();
                        vertex(-15,6);
                        bezierVertex(-19,3,-25,0,-30,4);
                        bezierVertex(-30,-5,-6,-6,-15,6);
                    endShape();
                    beginShape();
                        vertex(-30,3);
                        bezierVertex(-24,0,-24,0,-30,-4);
                        bezierVertex(-30,-4,-30,4,-30,3);
                    endShape();
                    beginShape();
                        vertex(-22,20);
                        bezierVertex(-30,6,-30,-6,-22,-20);
                        bezierVertex(-40,-11,-40,11,-22,20);
                    endShape();
                    // Back "Rotor"
                    
                    scale(-1, 1);
                    beginShape();
                        vertex(-15,-6);
                        bezierVertex(-15,5,-10,0,0,0);
                        bezierVertex(-6,0,-12,-2,-15,-6);
                    endShape();
                    beginShape();
                        vertex(-15,6);
                        bezierVertex(-15,-5,-10,0,0,0);
                        bezierVertex(-6,0,-12,2,-15,6);
                    endShape();
                    beginShape();
                        vertex(-15,-6);
                        bezierVertex(-19,-3,-25,0,-30,-4);
                        bezierVertex(-30,5,-6,6,-15,-6);
                    endShape();
                    beginShape();
                        vertex(-15,6);
                        bezierVertex(-19,3,-25,0,-30,4);
                        bezierVertex(-30,-5,-6,-6,-15,6);
                    endShape();
                    beginShape();
                        vertex(-30,3);
                        bezierVertex(-24,0,-24,0,-30,-4);
                        bezierVertex(-30,-4,-30,4,-30,3);
                    endShape();
                    beginShape();
                        vertex(-22,20);
                        bezierVertex(-30,6,-30,-6,-22,-20);
                        bezierVertex(-40,-11,-40,11,-22,20);
                    endShape();
                    // Front "Rotor"
                } // Sprint Legs
                else {
                    noStroke();
                    fill(cols[4]);
                    pushMatrix();
                        translate(11 + pt[0], -12 + pt[1]);
                        scale(4/5, 1/5 + ps[2]);
                        beginShape();
                        vertex(0, 0);
                        bezierVertex(25, 4, 25, 7, 0, 28);
                        bezierVertex(-32, 7, -26, 3,0,0);
                        endShape();
                    popMatrix();
                    // Hidden Side Leg
                    
                    fill(cols[4]);
                    pushMatrix();
                        translate(0, 0);
                        rotate(pr[1] - pr[2]);
                        scale(ps[1], 1);
                        beginShape();
                        vertex(10,-2);
                        bezierVertex(-27,-9,-27,27,-43,23);
                        bezierVertex(-30,27,-35,-23,10,-2);
                        endShape();
                    popMatrix();
                    // Back Leg
                    
                    pushMatrix();
                        translate(20, 0);
                        rotate(pr[0] + pr[2]);
                        scale(ps[0], 1);
                        beginShape();
                        vertex(10,-2);
                        bezierVertex(-27,-9,-27,27,-43,23);
                        bezierVertex(-30,27,-35,-23,10,-2);
                        endShape();
                    popMatrix();
                    // Front Leg
                } // Legs
            popMatrix();
            
            pushMatrix();
                translate(0, 7.5);
                scale(d, 1);
                
                var ro = r;
                var rot = constrain(r, -40, 20) + p1;
                if(d < 0) {
                    ro = -r + 180;
                    rot = -constrain(r + 180, -20, 40) - p1;
                }
                
                var x = 10;
                var y = -8;
                var x1 = 5 - 21 * sin(rot + 25);
                var y1 = -35 - 21 * cos(rot + 25);
                var hhx = hx*d + 25 * cos(ro + 100);
                var hhy = hy + 12.5 + 25 * sin(ro + 100);
                // Locations
                
                var bro = R(x1, y1, 1, x, y);
                var cx = x1 + 15 * cos(bro);
                var cy = y1 + 15 * sin(bro);
                var dx = x - 5 * sin(0);
                var dy = y - 5 * cos(0);
                // Curves
                
                noFill();
                stroke(cols[1]);
                strokeWeight(9);
                strokeCap(ROUND);
                    bezier(x, y, dx, dy, cx, cy, x1, y1);
                noStroke();
                fill(cols[4]);
                    ellipse(x, y, 12.5, 10);
            popMatrix();
            noStroke();
            // Lower Body
            
            pushMatrix();
                scale(d * 5/6, 5/6);
                if(abs(ps[3]) >= 1/2) {
                    scale(ps[3], 1);
                    rotate(-30 - pr[2]);
                    scale(1.5, 0.6);
                    rotate(millis());
                        
                    fill(cols[4]);
                        ellipse(0, 0, 15, 15);    
                    strokeWeight(1);
                    stroke(cols[4]);
                    noFill();
                        arc(0, 0, 60, 60, -60, 60);
                        arc(0, 0, 60, 60, 120, 240);
                    fill(cols[4]);
                    noStroke();
                    beginShape();
                        vertex(-15,-6);
                        bezierVertex(-15,5,-10,0,0,0);
                        bezierVertex(-6,0,-12,-2,-15,-6);
                    endShape();
                    beginShape();
                        vertex(-15,6);
                        bezierVertex(-15,-5,-10,0,0,0);
                        bezierVertex(-6,0,-12,2,-15,6);
                    endShape();
                    beginShape();
                        vertex(-15,-6);
                        bezierVertex(-19,-3,-25,0,-30,-4);
                        bezierVertex(-30,5,-6,6,-15,-6);
                    endShape();
                    beginShape();
                        vertex(-15,6);
                        bezierVertex(-19,3,-25,0,-30,4);
                        bezierVertex(-30,-5,-6,-6,-15,6);
                    endShape();
                    beginShape();
                        vertex(-30,3);
                        bezierVertex(-24,0,-24,0,-30,-4);
                        bezierVertex(-30,-4,-30,4,-30,3);
                    endShape();
                    beginShape();
                        vertex(-22,20);
                        bezierVertex(-30,6,-30,-6,-22,-20);
                        bezierVertex(-40,-11,-40,11,-22,20);
                    endShape();
                    // Back "Rotor"
                    
                    scale(-1, 1);
                    beginShape();
                        vertex(-15,-6);
                        bezierVertex(-15,5,-10,0,0,0);
                        bezierVertex(-6,0,-12,-2,-15,-6);
                    endShape();
                    beginShape();
                        vertex(-15,6);
                        bezierVertex(-15,-5,-10,0,0,0);
                        bezierVertex(-6,0,-12,2,-15,6);
                    endShape();
                    beginShape();
                        vertex(-15,-6);
                        bezierVertex(-19,-3,-25,0,-30,-4);
                        bezierVertex(-30,5,-6,6,-15,-6);
                    endShape();
                    beginShape();
                        vertex(-15,6);
                        bezierVertex(-19,3,-25,0,-30,4);
                        bezierVertex(-30,-5,-6,-6,-15,6);
                    endShape();
                    beginShape();
                        vertex(-30,3);
                        bezierVertex(-24,0,-24,0,-30,-4);
                        bezierVertex(-30,-4,-30,4,-30,3);
                    endShape();
                    beginShape();
                        vertex(-22,20);
                        bezierVertex(-30,6,-30,-6,-22,-20);
                        bezierVertex(-40,-11,-40,11,-22,20);
                    endShape();
                    // Front "Rotor"
                } // Sprint Legs
                else {
                    fill(cols[4]);
                    pushMatrix();
                        translate(11 + pt[2], -4 + pt[3]);
                        scale(1, ps[2]);
                        beginShape();
                        vertex(0, 0);
                        bezierVertex(25, 4, 25, 7, 0, 28);
                        bezierVertex(-32, 7,-26,3,0,0);
                        endShape();
                    popMatrix(); // Visible Side Leg
                } // Leg
            popMatrix();
        popMatrix();
        //}
        
        // Stem Base: {
            pushMatrix();
                translate(0, -12.5);
                scale(d, 1);
                var ro = r;
                var rot = constrain(r, -40, 20) + p1;
                if(d < 0) {
                    ro = -r + 180;
                    rot = -constrain(r + 180, -20, 40) - p1;
                }
                
                var x = 5 - 21 * sin(rot + 25);
                var y = -35 - 21 * cos(rot + 25);
                var x1 = hx*d + 25 * cos(ro + 100);
                var y1 = hy + 12.5 + 25 * sin(ro + 100);
                
                var bro = R(x, y, 1, x1, y1);
                var cx = x1 + 6 * cos(ro + 100);
                var cy = y1 + 6 * sin(ro + 100);
                var dx = x + 15 * cos(bro);
                var dy = y + 15 * sin(bro);
                
                stroke(cols[1]);
                strokeWeight(9);
                noFill();
                strokeCap(ROUND);
                    bezier(x, y, dx, dy, cx, cy, x1, y1);
            popMatrix();
        //}
        
        // Head: {
        pushMatrix();
            translate(hx, hy);
            rotate(r);
            scale(1/2 + f/2, d);
                
            if(ab1) {
                noStroke();
                if(!p.abi.det[1]) {
                    fill(cols[5]);
                }
                else {
                    fill(255, 255, 125, 17/2*p.abi.det[1]+20);
                }
                    rect(-11, 4, 30, 20);
                //Helmet Backside
            }
            
            pushMatrix();
                scale(ps[7], 1);
                noStroke();
                fill(cols[4]);
                beginShape();
                    vertex(-10,-28);
                    bezierVertex(-10,-27,-20,-25,-27,-12);
                    bezierVertex(-27,-34,-24,-31,-11,-28);
                endShape();
                
                fill(cols[1]);
                beginShape();
                    vertex(-22.5, -30);
                    bezierVertex(-9.5,-32,-7.5,-30,-7.5,-17);
                    bezierVertex(-22.5,-30,-22.5,-30,-22,-30);
                endShape();
                
                translate(3, 8);
                rotate(-10);
                scale(1.25);
                fill(cols[4]);
                beginShape();
                    vertex(-10,-28);
                    bezierVertex(-10,-28,-21,-25,-27,-5);
                    bezierVertex(-30,-34,-24,-31,-11,-27);
                endShape();
                
                fill(cols[2]);
                beginShape();
                    vertex(-24, -29);
                    bezierVertex(-20,-33,-3,-30,-6,-15);
                    bezierVertex(-6,-20,-18,-32, -24,-29);
                endShape();
            popMatrix();
            // Head Leaves
            
            noStroke();
            fill(cols[1]);
                ellipse(0, 0, 50, 50); 
            fill(cols[2]);
            beginShape();
                vertex(23,8);
                bezierVertex(15,30,-15,30,-23,8);
                bezierVertex(-18,20,18,20,23,8);
            endShape();
            pushMatrix();
                beginShape();
                    vertex(20,-5);
                    bezierVertex(20,10,20,25,14,20);
                    bezierVertex(2,20,8,-11,20,-5);
                endShape();
            popMatrix();
            //Base
            
            pushMatrix();
                translate(0, 10 - 10 * ps[6]);
                stroke(cols[3]);
                strokeWeight(5);
                strokeCap(ROUND);
                fill(cols[1]);
                    arc(3, -11, 30, 30, 230, 290);
            popMatrix();
            // Big Eyebrow
            
            pushMatrix();
                translate(3, -11);
                scale(1, ps[6]);
                rotate(- d * (pr[6] + pr[12]));
                
                noStroke();
                fill(0);
                    ellipse(0, 0, 17, 17);
                fill(cols[4]);
                // Eye Base
                
                translate(6.2, 1/2);
                    ellipse(0, 0, 8, 9.6);
                fill(0);
                    ellipse(0, 0, 6, 7.2);
                // Iris
                
                translate(-6.2, -1/2);
                stroke(cols[1]);
                    noFill();
                strokeWeight(3);
                    ellipse(0, 0, 20, 20); // Eye Cover
            popMatrix();
            // Big Eye
            
            pushMatrix();
                translate(0, 8 - 8 * ps[6]);
                fill(cols[1]);
                noStroke();
                    arc(20, -12.5, 20, 25, 200, 290);
                strokeCap(ROUND);
                stroke(cols[3]);
                strokeWeight(4);
                    arc(20, -12.5, 20, 25, 230, 290);
            popMatrix();
            // Small Eyebrow
            
            pushMatrix();
                noStroke();
                translate(20, -12.5);
                
                fill(cols[1]);
                    ellipse(0, 0, 11, 11);
                // Eye Structure
                
                scale(1, ps[6]);
                rotate(- d * (pr[6] + pr[12]) - 11);
                // Rotation and Blink
                
                fill(0);
                    ellipse(0, 0, 11, 11);
                fill(cols[4]);
                // Eye Base
                
                translate(5.5, -2);
                beginShape();
                    vertex(-1/2,0);
                    bezierVertex(1/2,2.5,0,5,-2,6);
                    bezierVertex(-6,4,-4,-1,-1/2,0);
                endShape();
                pushMatrix();
                    fill(0);
                    scale(3/4);
                    translate(0, 1);
                    beginShape();
                        vertex(-1/2,0);
                        bezierVertex(1/2,2.5,0,5,-2,6);
                        bezierVertex(-6,4,-4,-1,-1/2,0);
                    endShape();
                popMatrix(); // Iris
            popMatrix();
            pushMatrix();
                translate(20, -12.5);
                rotate(45);
                
                fill(cols[1]);
                noStroke();
                beginShape();
                    vertex(5.5,0);
                    bezierVertex(14,10,-9,10,-6,-2);
                    bezierVertex(-4,5,5,5,5.5,0);
                endShape();
            popMatrix();
            // Small Eye
            
            pushMatrix();
                translate(22, 8);
                rotate(8);
                scale(1, 1 + ps[9]);
                
                noStroke();
                fill(cols[2]);
                    ellipse(0, 0, 25, 32);
                fill(cols[1]);
                    ellipse(2, 1/2, 21, 32);
                fill(cols[4]);
                    ellipse(3, 1/2, 12, 22.4);
                rotate(5);
                fill(0);
                    ellipse(2.5, -1/2, 11, 21);
                    
                if(ab1) {
                    pushMatrix();
                        translate(3, 0);
                        rotate(-15);
                        scale(1, d);
                    
                        strokeWeight(0.75);
                        rectMode(CORNER);
                        var dr = (p.det[0]/p.del[0]) * 90;
                        
                        for(var i = 0; i < 4; i ++) {
                        pushMatrix();
                        var rot = 0;
                        if(i === 1) {
                            rot = 90;
                        }
                        else if(i === 2) {
                            rot = -90;
                        }
                        else if(i === 3) {
                            rot = 180;
                        }
                        var x = 5*cos(rot + dr);
                        var y = 5*sin(rot + dr);
                        var c = 17/2 * p.abi.det[1] + 20;
                        translate(x, y);
                            if(p.abi.act[1]) {
                                fill(244, 227, 123);
                                stroke(0, 0, 0);
                                    rect(0, -3, 8, 6, 0);
                                    arc(1.5,1/2, 4, 6,90,270);
                                fill(0, 0, 0);
                                stroke(244, 227, 123);
                                    ellipse(8, 0, 4, 6);
                            }
                            if(p.abi.det[1]) {
                                fill(255,255,180,c);
                                stroke(255,255,180,c);
                                    rect(0, -3, 8, 6, 0);
                                    arc(1.5,1/2, 4, 6,90,270);
                                    ellipse(8, 0, 4, 6);
                            }
                        popMatrix();
                        }
                        rectMode(CENTER);
                    noStroke();
                    popMatrix();
                } // Gattling Barrel
            popMatrix();
            // Mouth
            
            if(ab1) {
                pushMatrix();
                    translate(-4, - 17.5);
                    rotate(-15);
                    scale(1, 1);
                    var c = 17/2*(p.abi.det[1])+20;
                    
                    if(p.abi.act[1]) {
                        noStroke();
                        fill(cols[5]);
                            arc(0, 5, 60, 60, 180, 360);
                            triangle(-30,5,-30, 25, 0, 5);
                        noFill();
                        stroke(cols[5]);
                        strokeCap(ROUND);
                            arc(10, 20, 50, 50, 115, 200);
                    }
                    // Helmet Shape
                    
                    if(p.abi.det[1]) {
                        noStroke();
                        fill(255,255,180,c);
                            arc(0, 5, 60, 60, 180, 360);
                            triangle(-30, 5, -30, 25, 0, 5);
                        noFill();
                        stroke(255,255,180,c);
                            arc(10, 20, 50, 50, 115, 200);
                    } 
                    // Glow When Ability Starts or Ends
            
                    if(!p.abi.det[1]) {
                        noStroke();
                        pushMatrix();
                            translate(15, -5);
                        fill(0);
                            ellipse(0, 0, 5, 5);
                            for(var i = 0; i < 5; i ++) {
                                rotate(72);
                                    triangle(-5,0,5,0,0,-10);
                            }
                        popMatrix();
                        // Shadow
                        
                        pushMatrix();
                            translate(15, -5);
                            scale(0.9);
                            fill(244, 227, 123);
                                ellipse(0, 0, 5, 5);
                            for(var i = 0; i < 5; i ++) {
                                rotate(72);
                                    triangle(-5,0,5,0,0,-10);
                            }
                        popMatrix(); // Star
                    }
                    // Helmet Star Icon
            popMatrix();
        }
        popMatrix();
        //}
        
        // Visible Arm: {
        pushMatrix();
            var ro = constrain(r, -40, 20) + p1;
            var add = 25;
            if(d < 0) {
                ro = constrain(r + 180, -20, 40) + p1;
                add = 0;
            }
            translate(5 + -1/2 + d/2, - 52.5);
            translate(- 21 * sin(ro+add), - 21 * cos(ro+add));
            rotate(-ro/3);
            scale(d * f, 1);
            rotate(- 33 + pr[4] * 1.5 - pr[7]);
            
            noStroke();
            fill(cols[1]);
                ellipse(-1, 4/5, 7, 8.5);
            beginShape();
                vertex(-3,-3);
                bezierVertex(2,7,-5,7,-13,9);
                bezierVertex(-9,9,-4,-3,-3,-3);
            endShape(); 
            beginShape();
                vertex(0,5);
                bezierVertex(-3,6,-6,8,-8,15);
                bezierVertex(-11,6,-6,-1,0,5);
            endShape();
            beginShape();
                vertex(-12,9);
                bezierVertex(-6,4,-5,8,-8,15);
                bezierVertex(-9,13,-9,9,-12,9);
            endShape();
            // Arm Base
            
            pushMatrix();
                translate(-10, 12);
                rotate(-pr[5] + pr[7]/2);
                
                translate(-8, 5);
                rotate(-30);
                noStroke();
                    ellipse(6, -0.3, 10, 10);
                // Base
                
                rotate(40);
                stroke(cols[4]);
                strokeWeight(0.1);
                fill(cols[0]);
                var ammo = am2;
                if(d < 0) {
                    ammo = am1;
                }
                for(var i = -1; i < ammo; i ++) {
                    pushMatrix();
                        scale(ps[4]);
                        rotate(135);
                        var a = - 1.25 * abs(i);
                            ellipse(i * 5, 0, 10 + a, 9 + a);
                    popMatrix();
                }
                // Peas
                
                fill(cols[1]);
                noStroke(); 
                beginShape();
                    vertex(8,-8);
                    bezierVertex(14,0,-2,14,-14,13);
                    bezierVertex(-3,10,6,2,8,-8);
                endShape();
                beginShape();
                    vertex(-13,12);
                    bezierVertex(-5,5,1,-3,9,-8);
                    bezierVertex(2,-14,-12,2,-13,12);
                endShape();
                fill(cols[3]);
                beginShape();
                    vertex(1, -8);
                    bezierVertex(8,-12,11,-10,9,-2);
                    bezierVertex(9,-5,4,-9,1,-8);
                endShape();
                beginShape();
                    vertex(-5,11.5);
                    bezierVertex(-13,15,-17,15,-11,5);
                    bezierVertex(-8,6,-6,8,-5,11.5);
                endShape();
            popMatrix();
            // Pea Pod
        popMatrix();
        //}
    popMatrix();
};
var FootZoldier = function(p, b) {
        // Character Variables: {
            var d = p.d;
            var r = p.r;
            var f = p.f;
            var cols = p.pallete;
            var pt = p.tra;
            var ps = p.sca;
            var pr = p.rot;
        //}    
                
        pushMatrix();
            rotate(p.rot[10]);
            noStroke();
            rectMode(CENTER);
            
            // Hidden Arm: {
            pushMatrix();
                translate(9*d, -79);
                rotate(pr[0]);
                // Transformation
                
                strokeWeight(5);
                stroke(cols[1]);
                    line(0, 0, 0, 15);
                strokeWeight(10);
                stroke(cols[0]);
                    line(0, 0, 0, 2.5);
                // Arm Base
                
                pushMatrix();
                    translate(0, 15);
                    rotate(pr[1]);
                    
                    strokeWeight(5);
                    stroke(cols[1]);
                        line(0, 0, 0, 17.5);
                    strokeWeight(10);
                    stroke(cols[0]);
                    strokeCap(PROJECT);
                        line(0, 7.5, 0, 10);
                    noStroke();
                    fill(cols[1]);
                        ellipse(0, 22.5, 8, 10);
                    // Hand
                popMatrix();
            popMatrix();
            //}
            
            // Upper Shirt: {
            pushMatrix();
                translate(-4*d, -62);
                scale(d, 1);
                // Transformation
                
                noStroke();
                fill(125);
                    rect(12, 15, 4, 9, 2);
                fill(cols[0]);
                beginShape();
                    vertex(15,-19);
                    bezierVertex(15, 30, -15, 30, -15,-20);
                    bezierVertex(-10,-30,10,-30,15,-20);
                endShape();
                beginShape();
                    vertex(-12,1);
                    bezierVertex(-15,-15,15,-15,12,1);
                    bezierVertex(18,33,-18,33,-12,1);
                endShape();
                fill(cols[1]);
                beginShape();
                    vertex(-4,-27);
                    bezierVertex(7,-29,7,-25,7,-26);
                    bezierVertex(8,-12,-5,-12,-4,-27);
                endShape();
                // Base
                
                stroke(tonecol(cols[0], 0.9));
                strokeWeight(1);
                    line(2, 19, 2, -13);
                noFill();
                    arc(1.5, -23, 17, 20, -5, 195);
                stroke(tonecol(cols[2], 0.9));
                fill(cols[2]);
                    ellipse(5,10, 2,4);
                    ellipse(5,4, 2,4);
                // Buttons and Crease
                
                noStroke();
                fill(tonecol(cols[0], 0.9));
                beginShape();
                    vertex(-9,-12);
                    bezierVertex(1,-10,0,-11,1,-11);
                    bezierVertex(-5,3,-9,-9,-9,-12);
                endShape();
                // Shirt Pocket
                
                fill(cols[2]);
                    rect(0, 15, 24, 4, 1);
                fill(125);
                    rect(-12, 15, 5, 10, 2);
                // Belt
            popMatrix();
            //}
            
            // Left Leg: {
            pushMatrix();
                translate(1.5 * d, -45);
                scale(d, 1);
                rotate(pr[7]);
                // Transformation
                
                pushMatrix();
                    fill(cols[1]); 
                    noStroke(); 
                        rect(0, 12.5, 8, 25);
                        ellipse(0, 25, 8, 8);
                    fill(cols[0]);
                        rect(0, 6, 10, 15, 4);
                popMatrix();
                // Knee
                
                pushMatrix();
                    translate(0, 25);
                    rotate(pr[8]);
                    // Transformation
                    
                    fill(cols[1]); 
                        rect(0, 7.5, 8, 15);
                        ellipse(0, 15, 8, 8);
                    fill(cols[3]);
                        rect(0, 14, 10, 6);
                    pushMatrix();
                        translate(0, 17.5);
                        rotate(pr[9]);
                        
                        fill(cols[3]); 
                            rect(0, 0, 10, 6, 2);
                            arc(4, 3, 15, 12, -90, 0); 
                    popMatrix();
                popMatrix();
                // Foot
            popMatrix();
            //}
            
            // Right Leg: {
            pushMatrix();
                translate(-10*d, -45);
                scale(d, 1);
                rotate(pr[4]);
                // Transformation
                
                pushMatrix();
                    fill(cols[1]); 
                    noStroke(); 
                        rect(0, 12.5, 8, 25);
                        ellipse(0, 25, 8, 8);
                    fill(cols[0]);
                        rect(0, 6, 10, 15, 4);
                popMatrix();
                // Knee
                
                pushMatrix();
                    translate(0, 25);
                    rotate(pr[5]);
                    // Transformation
                    
                    fill(cols[1]); 
                        rect(0, 7.5, 8, 15);
                        ellipse(0, 15, 8, 8);
                    fill(cols[3]);
                        rect(0, 14, 10, 6);
                    pushMatrix();
                        translate(0, 17.5);
                        rotate(pr[6]);
                        
                        fill(cols[3]); 
                            rect(0, 0, 10, 6, 2);
                            arc(4, 3, 15, 12, -90, 0); 
                    popMatrix();
                popMatrix();
                // Foot
            popMatrix();
            //}
            
            // Head: {
            pushMatrix();
                translate(-3*d, -85);
                var rot = constrain(r, -75, 75);
                if(d < 0) {
                    rot = constrain(r, -255, -115);
                }
                rotate(rot);
                scale(1, d);
                // Transformations
                
                stroke(tonecol(cols[1], 1));
                strokeWeight(7.5);
                    line(0, 0, 3, -5);
                noStroke();
                // Neck
                
                translate(3, -5);
                pushMatrix();
                    noStroke();    
                    fill(cols[1]);
                    beginShape();
                        vertex(4,7);
                        bezierVertex(-4,-6,0,-5,-11,-5);
                        bezierVertex(-11,-5,-1,7,3,7);
                    endShape();
                    beginShape();
                        vertex(2,7);
                        bezierVertex(8,8,20,9,20,3);
                        bezierVertex(13,-2,-2,-2,2,7);
                    endShape();
                    rectMode(CORNER);
                        rect(2, -10, 17.5, 12);
                        rect(1, -5, 18, 8, 2);
                        rect(-11, -5, 8, -10);
                        rect(-3, -5, -4, 4);
                    // Base
                    
                    fill(tonecol(cols[4], 0.9));
                        rect(-1, -10, 19, 12, 1);
                    fill(cols[5]);
                        arc(-1, 0, 20, 8, -90, 0);
                    fill(255);
                    stroke(0);
                    strokeWeight(1/4);
                        rect(2, 0, 3, -4);
                        rect(15, 0, 2.5, -3);
                    // Mouth
                    
                    noStroke();
                    fill(cols[1]);
                        rect(-2, 0, 24, 3, 5);
                    rectMode(CENTER);
                    stroke(cols[1]);
                    noFill();
                    strokeWeight(5);
                    strokeWeight(4.5);
                        line(-1, 2, -1, - 10);
                    // Lip
                popMatrix();
                // Lower Jaw
                
                pushMatrix();
                    noStroke();
                    fill(cols[1]);
                        rect(7, -12, 28, 16, 5);
                    beginShape();
                        vertex(20,-5.5);
                        bezierVertex(24,-6,28,-7,26,-13);
                        bezierVertex(12,-9,19,-8,20,-5.5);
                    endShape();
                    arc(8, -18, 38, 30, 180, 360);
                    beginShape();
                        vertex(-9,-24);
                        bezierVertex(-13,-18,-13,-11,-11,-4);
                        bezierVertex(4,9,0,-25,-9,-24);
                    endShape();
                    // Base
                    
                    fill(tonecol(cols[4], 0.9));
                        rect(9, -5, 18, 2);
                    strokeWeight(1/4);
                    stroke(0);
                    fill(255);
                        rect(15, -4, 4,4);
                        rect(9, -4, 3.5, 4);
                    stroke(cols[1]);
                    strokeWeight(5);
                    noFill();
                        arc(5, -3, 12, 12, 180, 270);
                    // Upper Jaw
                    
                    noStroke();
                    fill(243);
                    pushMatrix();
                        translate(24, -16);
                        rotate(pr[10]);
                            ellipse(0, 0, 12, 12);
                        stroke(0);
                        strokeWeight(2);
                            point(pt[0], 0);
                    popMatrix();
                    // Small Eye
                    
                    pushMatrix();
                        translate(3, -16);
                        rotate(pr[9]);
                        noStroke();
                            ellipse(0, 0, 15, 15);
                        stroke(0);
                        strokeWeight(2.5);                
                            point(pt[1], 0);
                    popMatrix();
                    // Big Eye
                    
                    pushMatrix();
                        translate(13, -10);
                        
                        fill(0);
                        noStroke();
                        rotate(15);
                            ellipse(0, 0, 1.5, 3);
                    popMatrix();
                    // Closest Nostril
                    
                    pushMatrix();
                        translate(17, -10);
                        
                        fill(0);
                        rotate(-15);
                            ellipse(0, 0, 1, 3);
                    popMatrix();
                    // Farthest Nostril
                popMatrix();
                
                fill(tonecol(cols[0], 0.8));
                noStroke();
                beginShape();
                    vertex(-17,-12);
                    bezierVertex(-9,-8,8,-32,30,-23);
                    bezierVertex(28,-57,-24,-58,-17,-12);
                endShape();
                // Helmet Shape
                
                pushMatrix();
                    translate(-5, -21);
                    rotate(-30);
                    
                    fill(cols[2]);
                        rect(0, 0, 15, 6, 3);
                    fill(tonecol(cols[2], 1.1));
                        rect(0, 0, 6, 6, 2);
                    for(var i = 0; i < 9; i ++) {
                        fill(tonecol(cols[2], 0.7));
                        if(i === 5) {
                            noFill();
                        }
                        var ix = (floor(i/3)%2)/1.5-1.5;
                        var x = i % 3 * 1.5 + ix;
                        var y = floor(i/3) * 1.5 - 1.5;
                            ellipse(x, y, 2/3, 2/3);
                    }
                popMatrix();
                // Band-Aid
            popMatrix();
            //}
            
            // Assault Paint Gun: {
                if(!p.nogun) {
                    //Prop(4, p);
                }
            //}
            
            // Visible Arm: {
            pushMatrix();
                translate(-18*d, -79);
                scale(1.1);
                rotate(pr[2]);
                // Transformation
                
                strokeWeight(5);
                stroke(cols[1]);
                    line(0, 0, 0, 15);
                strokeWeight(10);
                stroke(cols[0]);
                    line(0, 0, 0, 9);
                // Arm Base
                
                pushMatrix();
                    translate(0, 15);
                    rotate(pr[3]);
                    
                    strokeWeight(5);
                    stroke(cols[1]);
                        line(0, 0, 0, 17.5);
                    noStroke();
                    fill(cols[1]);
                        ellipse(0, 22.5, 8, 10);
                    // Hand
                popMatrix();
            popMatrix();
            //}

        popMatrix();
};        
        
var draw = function() {
    textAlign(CENTER, CENTER);
    textFont(createFont("serif"), 10);
    rectMode(CENTER);
    frameRate(24);
    
    fill(tonecol(color(145, 212, 193), 1.5));
    rect(600, 300, 1200, 600);
    for(var i = 0; i < 20; i ++) {
        noStroke();
        fill(tonecol(color(145, 212, 193), 0.857), 7.5);
            rect(600, 750, 1200, 1250 - 14 * i);
    }
    // Sky
    
    var pea = {
        vel: PVector(0, 0),
        defined: true,
        tra: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        rot: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        sca: [-1, 1, 1, 0, 1, 1, 1, 1, 1, 0],
        d: -1,
        r: -180,
        f: 1,
        pallete: [ 
            color(172,210,25), 
            color(144,175,21), 
            color(134, 164, 20),
            color(128,156,19), 
            color(96,124,60),
            color(48, 62, 30) 
        ],
        ammo: 10,
        ammm: 10,
        hy: -112.5, hx: 0,
        det: [0, 0, 0, 0, 0],
        del: [0, 0, 0, 0, 0],
        abi: {
            act: [false, false, false],
            det: [0, 0, 0],
        },
        x: 0, y: 0, h: 125, w: 60,
        wx: 10,
    };
    var zombi = {
        vel: PVector(0, 0),
        defined: true,
        tra: [0, 0],
        rot: [15, 0, -75, 0, -70, 90, 0, -70, 90, 0, 0, 0],
        sca: [],
        d: -1,
        r: -180,
        f: 1,
        pallete: [
            color(75, 83, 32), // Military Green
            color(100, 108, 107), // Zombie Grey
            color(255,204,0), // Warning Yellow
            color(86, 61, 45), // Leather Brown
            color(236, 100, 75), // Soft Red
            color(209,144,142), // Tongue Pink
        ],
        ammo: 10,
        ammm: 10,
        hy: -112.5, hx: 0,
        det: [0, 0, 0, 0, 0],
        del: [0, 0, 0, 0, 0],
        abi: {
            act: [false, false, false],
            det: [0, 0, 0],
        },
        x: 0, y: 0, h: 125, w: 60,
        wx: 10,
    };
    // Variables
    
    textFont(createFont("cursive"), 15);
    fill(58, 78, 92);
    strokeWeight(2.5);
    stroke(tonecol(color(58, 78, 92), 0.8));
        rect(25, 45, 30, 30, 5);
    fill(0);
    textSize(15);
        text("|", 27, 46);
    fill(255);
    if(mouseX > 10 && mouseX < 40) {
        if(mouseY > 30 && mouseY < 60) {
            fill(255, 225, 175);
                rect(25, 45, 30, 30, 5);
            fill(255);
                text("||", 27, 46);
            fill(112.5, 0, 0);
            
            if(mouseIsPressed && !sectime) {
                if(paused) {
                    paused = false;
                }
                else {
                    paused = true;
                }
                sectime = 24;
            }
        }
    }
        text("||", 25, 44);
    // Pause Button
    
    noStroke();
    fill(tonecol(color(85, 122, 66), 0.9));
        ellipse(350, 450, 550, 300);
    // Grass
    
    var tra = (- abs(time*1.5 - times[cText])/2+times[cText]/2) * (255/times[cText]) * 2;
    textSize(12);
    fill(255, 255, 255, tra);
        text(txt[cText], 201, 101);
    fill(0, 0, 0, tra);
        text(txt[cText], 200, 100);
    // Text
    
    if(sectime) {
        sectime --;
    }
    if(!paused) {
        if(time) {
            time --;
        }
        else if (cText < txt.length) {
            cText ++;
            time = times[cText] * speed;
        }
    }
    else {
        text("Paused", 70, 45);
    }
    // Timers

    pushMatrix();
        translate(-500, 300);
        Peashooter(pea);
    popMatrix();
    // Thing I don't know what to do with but put in for some reason

    pushMatrix();
        translate(300, 350);
        rotate(30);
        FootZoldier(zombi);
    popMatrix();
    
};
//}
// 1398 Lines, I need sleep
