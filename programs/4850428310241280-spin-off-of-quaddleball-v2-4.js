/**NOW CELEBRATING BOTH 10+ UPVOTES AND 10+ SPINOFFS! THANK YOU TO ALL WHO PLAYED THIS!
    WELCOME to Quaddleball v2.4. Move your mouse up and down to control the yellow paddles. Move side to side to control the red paddles. Checkpoints at every multiple of 100 increase difficulty and add a twist. Post your high scores in Tips and Feedback to be added to the Leaderboard!
P.S. The angle of the ball's path changes every game. So if you're stuck when the ball just keeps hitting the corners back and forth, just hit restart for a bigger challenge.
    ***Remember to post your high scores under Tips and           Feedback to be added to the leaderboard!
**********ALSO! Check tips and feedback for my other gaming programs! Gaming ideas appreciated!

LEADERBOARD (no hacks or cheats, just regular 3 life Quaddleball):
    
    1. 1740 (Insane Mode) -- Timothy Smith
    2. 730 (Insane Mode) -- timmydj13
    3. 560 (Insane Mode) -- †☺michael☺†
    4. 510 (Insane Mode) -- timmydj13
    5. 470 (Insane Mode) -- timmydj13
    6. 465 (Insane Mode) -- Manchester United Fan
    7. 445 (Insane Mode) -- timmydj13
    8. 445 (Insane Mode) -- Manchester United Fan
    9. 440 (Insane Mode) -- timmydj13
    10. 435 (Insane Mode) -- Manchester United Fan
    
   

these are updates.
ORIGINAL Includes score, lives, and bidimensional paddles.
v 2.0 Increased speed. Added satellites. Tridimesionalized paddles. Added game over screen.
v 2.1 Added checkpoints and enabled paddle shrinkage. Added levels to game over screen. Added easy, intermediate, hard, and expert modes.
v 2.2 Added insane mode (400+ points to unlock). Added flashing ball.
v 2.3 Added background numbers that show location of ball.
v 2.4 Added paddle boundaries.
**/

//CODE:

//font
var f = createFont ("monospace", 12);
//x and y locations of ball
var x = 200;
var y = 200;
//speed at which ball moves, initially not at all
var speed = 0;
var speed2 = 0;
//score. goes up when ball hits paddle
var score = 0; 
//lives remaining. goes down when ball goes offscreen
var lives = 3;
//color for "Click to Start!" at beginning.
var c = 0;
//color for title
var c2 = -150;
//color for checkpoint 100 text
var c3 = 255;
//color for checkpoint 200 text
var c4 = 255;
//color for GAME OVER text
var c5 = 0;
//color for checkpoint 300 text
var c6 = 255;
//restart
var c7 = 0;
//for checkpoint 400 text
var c8 = 255;
//color for version number
var c9 = -180;
//amount of change in "Click to start" color
var ch = 20;
//same, for title
var ch2 = 2;
//same, for checkpoint 100
var ch3 = 2;
//same, for checkpoint 200
var ch4 = 2;
//same, for GAME OVER
var ch5 = 3;
//same, for checkpoint 300
var ch6 = 2;
//same, for click to restart
var ch7 = 20;
//same, for checkpoint 400
var ch8 = 2;
//same, for version number
var ch9 = 5;
//if true: show "Click to start!
var showthemhow = true;
//s * 2 = size of paddle
var s = 50;
//y location of checkpoint 100 text
var checky = 300;
//to move the y location of checkpoint 100 text
var changey = 3;
//y location of checkpoint 200 text
var checky2 = 300;
//to move checky2
var changey2 = 3;
//y location of checkpoint 300 text
var checky3 = 300;
//to move checky3
var changey3 = 3;
//y loc of checkpoint 400 text
var checky4 = 300;
//to move checky4
var changey4 = 3;
//for sin and cos
var angle = 1;
var angle2 = 1;
var angle3 = 1;
//for the level
var level = 1;
//for gameover
var GAMEOVER = false;

var draw = function() {
    
    //make boundaries
    if (mouseX >= 400 - s - 5) {
        mouseX = 400 - s - 5;
    }
    if (mouseX <= 0 + s) {
        mouseX = 0 + s;
    }
    if (mouseY >= 400 - s) {
        mouseY = 400 - s;
    }
    if (mouseY <= 0 + s + 5) {
        mouseY = 0 + s + 5;
    }
    //background
    background (0, 0, 0);
    
    //this is better w/o lines
    noStroke ();
    
    //make it all in monospace
    textFont (f, 20);
    
    //add cool background stuff
    textSize (200);
    textAlign (CENTER, TOP);
    fill (5, 5, 5);
    text (round (x), 200, 0);
    text (round (y), 200, 200);
    
    //x and y to make little circles behind ball
    fill (random (0, 255), random (0, 255), random (0, 255));
    var elx = (x - 5) + 10 * sin (angle);
    var ely = (y - 5) + 10 * cos (angle);
    ellipse (elx, ely, 5, 5);
    angle += 10;
    fill (random (0, 255), random (0, 255), random (0, 255));
    var elx2 = (x + 5) + 10 * cos (angle);
    var ely2 = (y - 5) + 10 * sin (angle);
    ellipse (elx2, ely2, 5, 5);
    fill (random (0, 255), random (0, 255), random (0, 255));
    var elx3 = (x - 5) + 10 * sin (angle2);
    var ely3 = (y + 5) + 10 * cos (angle2);
    ellipse (elx3, ely3, 5, 5);
    angle2 += 15;
    fill (random (0, 255), random (0, 255), random (0, 255));
    var elx4 = (x + 5) + 10 * cos (angle2);
    var ely4 = (y + 5) + 10 * sin (angle2);
    ellipse (elx4, ely4, 5, 5);
    fill (random (0, 255), random (0, 255), random (0, 255));
    var elx5 = x + 15 * sin (angle3);
    var ely5 = y + 15 * sin (angle3);
    ellipse (elx5, ely5, 5, 5);
    angle3 += 10;
    fill (random (0, 255), random (0, 255), random (0, 255));
    var elx6 = x - 15 * cos (angle3);
    var ely6 = y - 15 * cos (angle3);
    ellipse (elx6, ely6, 5, 5);
    
    //instructions
    if (showthemhow === true) {
        textAlign (CENTER, CENTER);
        textSize (20);
        fill (0, c, 0);
        text ("click to start!", 200, 350);
        textSize (14);
        fill (0, c2 + 100, 0);
        text ("timmydj13 productions presents...", 200, 60);
        fill (0, c2, 0);
        text ("Move mouse up and down to move yellow paddles", 200, 140);
        text ("Move mouse side to side to move red paddles", 200, 180);
        
        
        text ("+5 points per hit", 200, 220);
        text ("Out of bounds three times and you're done", 200, 260);
        textSize (30);
        text ("Ready?", 200, 300);
        c += ch; 
        if (c > 255 || c < 0) {
            ch = -ch;
            
        }
        
        //name of the game!
        textFont (f, 40);
        fill (0, c2, 0);
        text ("QUADDLEBALL", 160, 100);
        fill (0, c2 - 100, 0);
        text ("2.4", 340, 100);
        c2 += ch2;
        c9 += ch9;
    }
    
    
     //make the paddles smaller at checkpoints, and display announcement for that
    //100 POINTS checkpoint (make paddle 80 pixels)
    textFont (f, 18);
    if (score >= 100 && score <= 199) {
        fill (0, c3, 0);
        textAlign (CENTER, CENTER);
        text ("100 points! Checkpoint!", 200, checky);
        text ("Paddle Size: Decrease", 200, checky + 20);
        text ("Engage difficulty: Intermediate", 200, checky + 40);
        c3 -= ch3;
        checky -= changey;
        s = 40;
        level = 2;
        
    }
    //200 POINTS checkpoint (make paddle 60 pixels)
    if (score >= 200 && score <= 299) {
        fill (0, c4, 0);
        textAlign (CENTER, CENTER);
        text ("200 Points! Checkpoint!", 200, checky2);
        text ("Paddle Size: Decrease", 200, checky2 + 20);
        text ("Engage Difficulty: Hard", 200, checky2 + 40);
        c4 += ch4;
        checky2 -= changey2;
        s = 30;
        level = 3;
    }
    //300 POINTS checkpoint (make paddle 40 pixels)
if (score >= 300 && score <= 399) {
        fill (0, c6, 0);
        textAlign (CENTER, CENTER);
        text ("300 Points! Checkpoint!", 200, checky3);
        text ("Paddle Size: Decrease", 200, checky3 + 20);
        text ("Engage Difficulty: Expert", 200, checky3 + 40);
        c6 += ch6;
        checky3 -= changey3;
        s = 20;
        level = 4;
        
    }
    //400 POINTS checkpoint (make paddles 20 pixels)
    if (score >= 400 && score <= 499) {
        fill (0, c8, 0);
        textAlign (CENTER, CENTER);
        text ("400 Points! Checkpoint!", 200, checky4);
        text ("Paddle Size: Decrease", 200, checky4 + 20);
        text ("Engage Difficulty: Insane", 200, checky4 + 40); 
        c8 -= ch8;
        checky4 -= changey4;
        s = 10;
        level = 5;
    }
    //pink paddles
        //this is the front red block 
        fill (255, 0, 0);
        rect (mouseX - s, 390, s * 2, 10);
        rect (mouseX - s, 5, s * 2, 10);
        
        //this is the side light pink block
        fill (255, 115, 115);
        quad (mouseX + s, 400, mouseX + s, 390, mouseX + s +                       5, 385, mouseX + s + 5, 395);
        quad (mouseX + s, 15, mouseX + s, 5, mouseX + s + 5, 0, mouseX + s + 5, 10);
    
    //this is the top white block
        fill (255, 255, 255);
        quad (mouseX - s, 390, mouseX - s + 5, 385, 
        mouseX + s + 5, 385, mouseX + s, 390);
        quad (mouseX - s, 5, mouseX - s + 5, 0, 
        mouseX + s + 5, 0, mouseX + s, 5);
    
    //yellow paddles
        //this is the front yellow paddle
        fill (255, 255, 0);
        rect (0, mouseY - s, 10, s * 2);
        rect (385, mouseY - s, 10, s * 2);
    
        //this is the top white paddle
        fill (255, 255, 255);
        quad (0, mouseY - s, 5, mouseY - s - 5, 
        15, mouseY - s -5, 10, mouseY - s);
        quad (385, mouseY - s, 390, mouseY - s - 5,
        400, mouseY - s - 5, 395, mouseY - s);
    
        //this is the side light yellow paddle
        fill (255, 255, 105);
        quad (10, mouseY - s, 15, mouseY - s - 5, 
        15, mouseY + s - 5, 10, mouseY + s);
        quad (395, mouseY - s, 400, mouseY - s - 5,
        400, mouseY + s - 5, 395, mouseY + s);
    
    //ball
    fill (random (0, 255), random (0, 255), random (0, 255));
    ellipse (x, y, 20, 20);
    fill (255, 255, 255);
    ellipse (x + 5, y, 5, 7);
    
    //update location to make it move
    x += speed;
    y += speed2;
    
    //this says if the ball hits the left yellow paddle, bounce off instead of go through
    if (x + 10 > 385 && x + 10 < 390 && y > mouseY - s && y < mouseY + s)
    {speed = -abs (speed); score += 5;}
    
    //right yellow paddle
    if (x - 10 < 15 && x - 10 < 10 && y > mouseY - s && y < mouseY + s) {
        speed = abs (speed); score += 5;
    }
    
    //if the ball hits the top red paddle bounce off    
    if (y - 10 < 15 && x > mouseX - s && x < mouseX + s) 
    {speed2 = abs (speed2); score += 5;}
    
    //bottom red paddle
    if (y + 10 > 385 && x > mouseX - s && x < mouseX + s) {
        speed2 = -abs (speed2); score += 5;
    }
    
    //if ball goes offscreen, move to center, stop moving, and lose a life.
    if (x > 410 || x < -10 || y > 410 || y < -10) 
    {x = 200; y = 200; speed = 0; speed2 = 0; lives -= 1; 
    }
    
    
    //if you click, then start ball moving
         mouseClicked = function () {
        if (x === 200 && y === 200) {speed = random (6, 9); speed2 = random (7, 10); showthemhow = false;} 
        
         //if game is over, then a click starts over
     if (GAMEOVER === true) {
         lives = 3;
           score = 0; GAMEOVER = false; s = 50;}
    

    
         };
    
    
    //this displays score and lives.
    textFont (f, 12);
    textSize (12);
    textAlign (LEFT, CENTER);
    text ("score:", 10, 20);
    text (score, 55, 20);
    text ("lives:", 10, 32);
    text (lives, 55, 32);
    text ("mode:", 10, 44);
    if (level === 1) {
        text ("easy", 55, 44);
    }
    if (level === 2) {
        text ("intermediate", 55, 44);
    }
    if (level === 3) {
        text ("hard", 55, 44);
    }
    if (level === 4) {
        text ("expert", 55, 44);
    }
    if (level === 5) {
        text ("insane", 55, 44);
    }
    
    
    
    //this is the GAME OVER function. It shows the "GAME OVER" screen. It only shows if you run out of lives.
    if (GAMEOVER === true) {
        fill (0, 0, 0);
        rect (0, 0, 400, 400);
        fill (0, c5, 0);
        c5 += ch5;
        textAlign (CENTER, CENTER);
        textSize (80);
        text ("GAME", 200, 180);
        text ("OVER", 200, 240);
        textSize (40);
        text ("final score:", 160, 50);
        text (score, 340, 50);
        text ("final mode:", 150, 100);
        if (level === 1) {
        text ("easy", 335, 100);
    }
    if (level === 2) {
        text ("intr", 335, 100);
    }
    if (level === 3) {
        text ("hard", 335, 100);
    }
    if (level === 4) {
        text ("Xpert", 340, 100);
    }
    if (level === 5) {
        text ("Nsane", 340, 100);
    }
        fill (0, c7, 0);
        c7 += ch7;
        textFont (f, 20);
        text ("click to try again", 200, 320);
        if (c7 > 255 || c7 < 0) {ch7 = -ch7;}
        fill (0, 255, 0);
        textSize (14);
        text ("Copyright © 2012 timmydj13 All Rights Reserved", 200, 385);
    }
    //show game over if you're out of lives
    if (lives <= 0) { 
           GAMEOVER = true;}
    
   
   
  
};