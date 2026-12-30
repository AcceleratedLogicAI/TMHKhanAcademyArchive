/*
Ive got your back. :)
Milestone: Checked on it and WOW 17 votes overnight thanks a ton!
Now it is my 2nd most voted project! (Thanks skye.)

I think every day i'll post a new stickman comic (starting tommorow) so stay updated!
*/



var f = createFont("fantasy");

var smileyWidth = 7;
var smileyHeight = 7;
var smileySpeed1 = 0.2;
var smileySpeed2 = 0.2;

var armX = 140;
var armY = 235;
var armSpeed = -0.7;

draw = function() {
    
     background(255, 255, 255);

    {
        fill(255, 255, 255);
        ellipse(100, 200, 50, 50);
        fill(0, 0, 0);
        ellipse(105, 200, 7, 9);
        ellipse(115, 200, 7,9);
        arc(110, 210, smileyWidth, smileyHeight, -13, 171);
        line(100, 225, 100, 280);
        line(100, 240, 70, 265);
        line(100, 240, armX, armY);
        ellipse(armX, armY, 5, 5);
        line(armX - 5, armY + 30, armX + 5, armY - 35);
        line(100, 280, 85, 320);
        line(101, 280, 115, 320);
        
        {
            line(80, 170, 70, 145);
            textSize(15);
            textFont(f);
            text("I've got your back!", 22, 140);
        }//Speech bubble
        
        
        armY += armSpeed;
        smileyWidth += smileySpeed1;
        smileyHeight += smileySpeed2;
        
        {
            
            {
                if(armY <= 225) {
                    armSpeed = 0.5;
            }
                if(armY >= 240) {
                    armSpeed = -0.7;
            }
            }//Arm moving
            
            {
                if(smileyWidth >= 9) {
                    smileySpeed1 = -0.2;
            }
                if(smileyWidth <= 6) {
                    smileySpeed1 = 0.2;
            }
                if(smileyHeight >= 9) {
                    smileySpeed2 = -0.2;
            }
                if(smileyHeight <= 6) {
                    smileySpeed2 = 0.2;
            }
            }//Mouth moving
        }//If statements for the mouth and arm moving
    }//Stick person 1
    
    {
        fill(255, 255, 255);
        ellipse(275, 200, 50, 50);
        fill(0, 0, 0);
        ellipse(280, 210, 5, 9);
        ellipse(270, 210, 5, 9);
        ellipse(275, 220, 5, 5);
        line(275, 225, 240, 245);
        line(240, 245, 275, 260);
        line(275, 225, 305, 245);
        line(305, 245, 275, 245);
        line(275, 290, 265, 320);
        line(275, 290, 290, 320);
    }//Stick person 2
};
