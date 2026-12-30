
//AIGHT IM DONE. STAYED UP WAY TOO LATE FOR THIS.










//yo mountaintop - should I make different skin variations? using the same colors for every zombie seems a bit repetitive ngl. 





























/**
 * 
 * @TODO
 * 
 * 
 * @ZOMBIE_AND_ADDONS
 * 
 * - Basic zombie @DONE
 * - Child zombie @DONE
 * - Self-destruct (bomb boi) @DONE
 * - Zombie that makes smaller zombie (piggyback) @DONE
 * - Shield zombie @DONE
 * - Shooter zombie (w/gun)
 * 
 * @TURRETS (only picked a few to start with :P)
 * 
 * - Normal turret
 * - Sniper turret
 * - Machine gun turret
 * - Flamethrower
 * - Cannon
 * - Freeze gun
 * 
 * 
*/
noStroke();

var green1 = color(30, 158, 32);//zombie shadin color
var green2 = color(129, 227, 111);//zombie skin color
var zombeye = function(x, y, s, s2, type){
    pushMatrix();
    translate(x, y);
    scale(s, s2);
    
    //eyes
    if(type === 1){
        fill(0, 0, 0);
        beginShape();
        vertex(8, 16);
        bezierVertex(12, 18, 15, 16, 18, 15);
        bezierVertex(24, 6, 5, 1, 7, 16);
        endShape();
        
        fill(196, 0, 29);
        ellipse(11, 11, 6, 6);
    }
    
    if(type === 2){
        fill(255, 255, 255);
        beginShape();
        vertex(8, 16);
        bezierVertex(12, 18, 15, 16, 18, 15);
        bezierVertex(24, 6, 5, 1, 7, 16);
        endShape();
    }
    
    
    popMatrix();
};//eye function
var body = function(x, y, s, s2){
    pushMatrix();
    translate(x, y);
    scale(s, s2);
    
    //body
    {
        fill(green1);
        ellipse(0, -2, 60, 57);
        
        fill(green2);
        ellipse(0, 0, 50, 50);
    }
    
    //hands
    {
        ellipse(-34, 22, 15, 17);
        ellipse(34, 22, 15, 17);
    }
    
    //eyes
    {
        zombeye(0, -4, 1, 1, 2);
        zombeye(0, -4, -1, 1, 1);
    }
    
    popMatrix();
};//body function



var zombie = function(x, y, r, s, s2){
    pushMatrix();
    translate(x, y);
    scale(s, s2);
    rotate(r);
    
    //main body
    body(0, 0);
    
    //scarring/face details
    {
        //bone
        {
            fill(232, 230, 211);
            beginShape();
            vertex(0, -30);
            vertex(0, -13);
            vertex(10, -2);
            vertex(17, -2);
            vertex(19, -9);
            vertex(30, -2);
            bezierVertex(34, -29, -1, -34, 0, -30);
            endShape();
        }
        
        //hole
        {
            fill(0, 0, 0);
            beginShape();
            vertex(0, -30);
            vertex(5, -13);
            vertex(10, -9);
            vertex(17, -15);
            vertex(25, -9);
            vertex(30, -2);
            bezierVertex(30, -29, -1, -34, 0, -30);
            endShape();
        }
        
        //ketchup
        {
            fill(186, 9, 9);
            line(12, -11, 15, -3);
            
            beginShape();
            vertex(9, -11);
            vertex(13, -3);
            bezierVertex(13, 14, 12, 11, 16, -16);
            
            endShape();
        }
        
        //scars
        {
            fill(34, 148, 78);
            beginShape();
            vertex(-15, 23);
            bezierVertex(-17, 13, 3, 12, -5, 13);
            vertex(-13, 21);
            endShape();
            
            beginShape();
            vertex(-14, 24);
            bezierVertex(-14, 21, 8, 12, -1, 17);
            vertex(-10, 24);
            endShape(); 
            
            beginShape();
            vertex(-21, -18);
            bezierVertex(-27, -11, -7, -9, -5, -16);
            vertex(-10, -6);
            vertex(-5, -4);
            vertex(-12, -3);
            vertex(-8, -1);
            bezierVertex(-22, 4, -19, -4, -27, 6);
            endShape();
            
            {
                fill(27, 112, 75);
                pushMatrix();
                translate(-8, 0);
                scale(0.81);
                
                beginShape();
                vertex(-21, -18);
                bezierVertex(-27, -11, -7, -9, -5, -16);
                vertex(-10, -6);
                vertex(-5, -4);
                vertex(-12, -3);
                vertex(-8, -1);
                bezierVertex(-22, 4, -19, -4, -27, 6);
                endShape();
                
                popMatrix();
            }
        }
    }
    
    
    popMatrix();
};

var childzombie = function(x, y, r){
    pushMatrix();
    translate(x, y);
    rotate(r);
    
    //main body
    {
        pushMatrix();
        translate(0, 0);
        scale(0.65);
        
        //body
        {
            fill(green1);
            ellipse(0, -2, 60, 57);
            
            fill(green2);
            ellipse(0, 0, 50, 50);
        }
        
        //hands
        {
            ellipse(-33, 26, 15, 17);
            ellipse(38, 2, 15, 17);
        }
        
        //eyes
        {
            zombeye(-4, -10, 1.25, 1.25, 1);
            zombeye(1, -10, -1.25, 1.25, 1);
        }
        
        popMatrix();
    }
    
    //scars
    {
        fill(57, 176, 102);
        ellipse(-10, -6, 5, 5);
        ellipse(-7, -7, 5, 5);
        ellipse(-10, 13, 5, 5);
        ellipse(2, 15, 5, 5);
        
        fill(33, 156, 88);
        triangle(11, -14, 3, -9, 17, -10);
        triangle(5, -19, 0, -9, -3, -17);
    }
    
    
    popMatrix();
};

var piggyback_zombie = function(x, y, r){
    pushMatrix();
    translate(x, y);
    rotate(r);
    
    childzombie(0, -42, 0);
    zombie(0, 0, 0, -1, 1);
    zombeye(0, -4, -1, 1, 1);
    zombeye(0.5, -48.5, -0.8, 0.8, 2);
    
    popMatrix();
};

var bombyzombie = function(x, y, r){
    pushMatrix();
    translate(x, y);
    rotate(r);
    
    //main body
    body(0, 0);
    
    //scarring/face details
    {
        //recycling code cuz i'm lazy
        pushMatrix();
        rotate(179);
        translate(0, 4);
        
        //bone
        {
            fill(232, 230, 211);
            beginShape();
            vertex(0, -30);
            vertex(0, -16);
            vertex(10, -13);
            vertex(17, -14);
            vertex(19, -17);
            vertex(30, -2);
            bezierVertex(34, -29, -1, -34, 0, -30);
            endShape();
        }
        
        //hole
        {
            fill(0, 0, 0);
            beginShape();
            vertex(0, -30);
            vertex(5, -19);
            vertex(10, -19);
            vertex(17, -22);
            vertex(25, -12);
            vertex(30, -2);
            bezierVertex(30, -29, -1, -34, 0, -30);
            endShape();
        }
        
        //scar
        {
            fill(67, 171, 60);
            beginShape();
            vertex(9, -11);
            vertex(13, -3);
            bezierVertex(13, 14, 12, 11, 16, -16);
            endShape();
        }
        
        popMatrix();
    }
    
    //backpack w/bomb bc i thought that be creative
    {
        fill(122, 105, 65);
        rect(-25, -29, 50, 20, 6);
        
        fill(189, 174, 134);
        rect(-20, -31, 4, 24, 2);
        rect(16, -31, 4, 24, 2);
        
        //hazard symbol
        {
            fill(0, 0, 0);
            ellipse(0, -20, 25, 25);
            
            fill(251, 255, 0);
            ellipse(0, -20, 23, 23);
            
            fill(0, 0, 0);
            arc(0, -20, 19, 19, 0, 60);
            arc(0, -20, 19, 19, 120, 180);
            arc(0, -20, 19, 19, 240, 300);
            
            fill(251, 255, 0);
            ellipse(0, -20, 7, 7);
            
            fill(0, 0, 0);
            ellipse(0, -20, 3, 3);
        }
    }
    
    //dynamite :P
    {
        pushMatrix();
        rotate(10);
        
        noFill();
        strokeWeight(2);
        stroke(156, 148, 127);
        arc(41, 0, 10, 10, -180, -90);
        arc(44, 3, 10, 5, -180, -90);
        
        noStroke();
        fill(166, 8, 8);
        rect(33, 0, 5, 21, 2);
        
        fill(207, 39, 39);
        rect(36, 2, 5, 21, 2);
        
        popMatrix();
    }
    
    zombeye(0, -4, -1, 1.0, 1);
    
    popMatrix();
    
};

var shieldzombie = function(x, y, r){
    pushMatrix();
    translate(x, y);
    rotate(r);
    
    //main body
    body(0, 0);
    zombeye(0, -4, 1, 1, 2);
    zombeye(0, -4, -1, 1, 2);
    
    //scarring/face details
    {
        //bone
        {
            fill(232, 230, 211);
            beginShape();
            vertex(-24, -22);
            vertex(-13, -13);
            vertex(-2, -11);
            vertex(4, -23);
            vertex(8, -29);
            bezierVertex(-6, -30, -16, -30, -24, -20);
            endShape();
        }
        
        //hole
        {
            fill(0, 0, 0);
            beginShape();
            vertex(-17, -22);
            vertex(-13, -16);
            vertex(-2, -18);
            vertex(-1, -23);
            vertex(3, -31);
            bezierVertex(-6, -30, -16, -30, -24, -20);
            endShape();
        }
        
        //ketchup
        {
            fill(186, 9, 9);
            line(12, -11, 15, -3);
            
            beginShape();
            vertex(18, -25);
            vertex(17, -17);
            vertex(19, -8);
            vertex(23, -6);
            vertex(26, 3);
            vertex(28, -8);
            endShape();
        }
        
        //scars
        {
            fill(49, 148, 87);
            beginShape();
            vertex(-15, 23);
            bezierVertex(-17, 13, 3, 12, -5, 13);
            vertex(-10, 21);
            endShape();
            
            beginShape();
            vertex(-14, 24);
            bezierVertex(-14, 21, 8, 12, -1, 17);
            vertex(-5, 24);
            endShape(); 
            
            fill(67, 176, 109);
            beginShape();
            vertex(-27, -18);
            bezierVertex(-27, 5, -7, -9, 4, -5);
            vertex(-10, -3);
            vertex(-12, -3);
            vertex(-8, -1);
            bezierVertex(-22, 4, -19, -4, -27, 6);
            endShape();
            
        }
    }
    
    //shield
    {
        fill(47, 192, 224, 50);
        ellipse(0, 0, 100, 100);
        
        stroke(44, 167, 191, 70);
        strokeWeight(3);
        ellipse(0, 0, 90, 90);
    }
    
    popMatrix();
};

var pewpewboi = function(x, y, r){
    pushMatrix();
    translate(x, y);
    rotate(r);
    
    //main body
    body(0, 0);
    
    //scarring/face details
    {
        //bone
        {
            noStroke();
            fill(232, 230, 211);
            beginShape();
            vertex(10, -30);
            vertex(0, -13);
            vertex(19, -9);
            vertex(28, -11);
            bezierVertex(27, -29, -1, -34, 10, -30);
            endShape();
        }
        
        //hole
        {
            fill(0, 0, 0);
            beginShape();
            vertex(13, -30);
            vertex(4, -15);
            vertex(14, -13);
            vertex(27, -15);
            bezierVertex(25, -20, 21, -27, 13, -30);
            endShape();
        }
        
        //ketchup
        {
            fill(186, 9, 9);
            ellipse(-8, -20, 5, 5);
            ellipse(-4, -24, 7, 7);
        }
        
        //scars
        {
            fill(57, 143, 90);
            beginShape();
            vertex(9, 25);
            vertex(4, 13);
            vertex(15, 21);
            endShape();
            
            beginShape();
            vertex(9, 25);
            vertex(-1, 17);
            vertex(2, 25);
            endShape(); 
            
            beginShape();
            vertex(-21, -18);
            bezierVertex(-27, -17, -7, -14, -5, -7);
            vertex(-10, -6);
            vertex(-10, 1);
            bezierVertex(-22, -6, -19, -7, -30, 6);
            endShape();
            
        }
    }
    
    //boom boom sticc
    {
        pushMatrix();
        rotate(5);
        
        fill(79, 79, 79);
        rect(30, 5, 30, 7);
        rect(30, 5, 6, 16);
        rect(37, -4, 4, 11);
        rect(49, 1, 4, 11);
        rect(37, 0, 29, 3);
        popMatrix();
    }
    
    popMatrix();
};

var riflezombie = function(x, y, r){
    pushMatrix();
    translate(x, y);
    rotate(r);
    
    //body
    body(0, 0, -1, 1);
    
    //scarring/face details
    {
        //bone
        {
            fill(232, 230, 211);
            beginShape();
            vertex(-29, 8);
            vertex(-5, -3);
            vertex(3, 4);
            vertex(-1, 16);
            vertex(9, 19);
            vertex(0, 28);
            bezierVertex(8, 26, -15, 30, -25, 13);
            endShape();
        }
        
        //hole
        {
            fill(0, 0, 0);
            beginShape();
            vertex(-28, 9);
            vertex(-8, 1);
            vertex(-1, 4);
            vertex(-7, 16);
            vertex(3, 21);
            vertex(-1, 27);
            bezierVertex(8, 26, -15, 30, -25, 13);
            endShape();
        }
        
        //scars
        {
            fill(34, 148, 78);
            beginShape();
            vertex(18, -19);
            vertex(8, -2);
            vertex(14, -25);
            endShape();
            
            beginShape();
            vertex(15, -25);
            vertex(3, -6);
            vertex(5, -25);
            endShape(); 
            /**
            beginShape();
            vertex(-21, -18);
            bezierVertex(-27, -11, -7, -9, -5, -16);
            vertex(-10, -6);
            vertex(-5, -4);
            vertex(-12, -3);
            vertex(-8, -1);
            bezierVertex(-22, 4, -19, -4, -27, 6);
            endShape();
            
            {
                fill(27, 112, 75);
                pushMatrix();
                translate(-8, 0);
                scale(0.81);
                
                beginShape();
                vertex(-21, -18);
                bezierVertex(-27, -11, -7, -9, -5, -16);
                vertex(-10, -6);
                vertex(-5, -4);
                vertex(-12, -3);
                vertex(-8, -1);
                bezierVertex(-22, 4, -19, -4, -27, 6);
                endShape();
                
                popMatrix();
            }*/
            
        }
        
    }
    
    //rifle
    {
        pushMatrix();
        translate(1, 3);
        scale(-1, 1);
        rotate(-8);
        
        fill(59, 59, 59);
        rect(-27, 11, 60, 5);
        rect(-42, 19, 81, 5);
        rect(-13, 23, 39, 5);
        rect(-14, 11, 5, 12);
        rect(16, 8, 5, 19);
        
        beginShape();
        vertex(20, 28);
        vertex(31, 22);
        vertex(41, 40);
        vertex(24, 42);
        endShape();
        
        popMatrix();
    }
    
    popMatrix();
};


zombie(106, 100, 0);
childzombie(223, 100, 0);
piggyback_zombie(331, 100, 0);
bombyzombie(459, 100, 0);
shieldzombie(110, 250, 0);
pewpewboi(269, 250, 0);
riflezombie(423, 250, 0);









{

//heeey... how ya doin?

//well i'm doin just fine :D

//i lied

//im dying insideeeeee AAAAAAAAAAAAAAAA 

}