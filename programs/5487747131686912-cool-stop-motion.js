/**
For all you who are bad at tappy shots.

It's kinda like a flip book.
 
YAY!!! This is my first time on #1!!!!!!!!!!
 */
var scene = 0;
var clicked = false;
var drawBackground = function(){
    background(255, 255, 255);
    stroke(0, 0, 0);
    strokeWeight(3);
    fill(0, 0, 0);
    //button
    textSize(26);
    text("Click me quick", 109, 87);
    noFill();
    rect(105, 50, 175, 50, 10);
    //ground
    line(0, 380, 400, 380);
    //backboard
    rect(395, 211, 9, 52);
    line(393, 240, 388, 240);
    //hoop
    ellipse(371, 241, 32, 7);
    line(357, 239, 372, 268);
    line(369, 239, 358, 268);
    line(371, 241, 379, 268);
    line(383, 243, 365, 268);
    line(356, 241, 357, 268);
    line(386, 241, 382, 268);
};
var ballX = 0;
var ballY = 0;
var ball1 = 0;
var eyeX = 0;
var eyeY = 0;
var ball2 = 0;
var drawEye = function(){
    //eye
    ellipse(eyeX + 56, eyeY + 275, 3, 3);
};
var drawBall = function(){
    //ball
    ellipse(ballX + 89, ballY + 296, 27, 27);
    line(ballX + 89, ballY + 306, ballX + 89, ballY + 284);
    line(ballX + 76, ballY + 295, ballX + 101, ballY + 295);
    arc(ballX + 90, ballY + 274, 32, 32, 60, 127);
    arc(ballX + 89, ballY + 318, 32, 32, 233, 306);
};
var drawBall2 = function(){
    //ball
    ellipse(ball1 + 89, ball2 + 296, 27, 27);
    line(ball1 + 89, ball2 + 306, ball1 + 89, ball2 + 284);
    line(ball1 + 77, ball2 + 296, ball1 + 101, ball2 + 296);
    arc(ball1 + 111, ball2 + 296, 32, 32, 146, 213);
    arc(ball1 + 68, ball2 + 298, 32, 32, 321, 394);
};
var drawDude = function(){
    //dude
    //torso
    line(50, 291, 50, 339);
    //legs
    line(61, 378, 51, 342);
    line(41, 378, 51, 342);
    //arms
    line(85, 312, 51, 313);
    line(79, 285, 51, 304);
    //head
    ellipse(50, 275, 30, 30);
};
var drawDude2 = function(){
    //dude
    //torso
    line(50, 291, 50, 339);
    //legs
    line(61, 378, 51, 342);
    line(41, 378, 51, 342);
    //arms
    line(62, 335, 51, 302);
    line(41, 335, 51, 302);
    //head
    ellipse(50, 275, 30, 30);
};
mouseClicked = function(){
    clicked = true;
};
draw = function() {
    switch(scene){
        case 0:
        drawBackground();
        drawDude();
        drawBall();
        drawEye(eyeX = -1, eyeY = -2);
        break;
        
        case 1:
        drawBackground();
        //dude
        //torso
        line(50, 305, 50, 339);
        //legs
        line(64, 365, 51, 342);
        line(41, 364, 51, 342);
        line(64, 366, 60, 380);
        line(41, 366, 44, 380);
        //arms
        line(82, 321, 51, 328);
        line(73, 298, 51, 319);
        //head
        ellipse(50, 288, 30, 30);
        drawBall(ballX = -2, ballY = 9);
        drawEye(eyeX = -1, eyeY = 7);
        break;
        
        case 2:
        drawBackground();
        //dude
        //torso
        line(50, 279, 50, 322);
        //legs
        line(61, 368, 51, 324);
        line(41, 368, 51, 323);
        //arms
        line(85, 289, 53, 304);
        line(79, 276, 51, 295);
        //head
        ellipse(50, 262, 30, 30);
        drawBall2(ball1 = 48, ball2 = -48);
        drawEye(eyeX = -1, eyeY = -16);
        break;
        
        case 3:
        drawBackground();
        drawDude();
        drawBall(ballX = 82, ballY = -80);
        drawEye(eyeX = -1, eyeY = -4);
        break;
        
        case 4:
        drawBackground();
        drawDude2();
        drawBall2(ball1 = 114, ball2 = -118);
        drawEye(eyeX = -1, eyeY = -5);
        break;
        
        case 5:
        drawBackground();
        drawBall(ballX = 181, ballY = -146);
        drawEye(eyeX = -1, eyeY = -4);
        drawDude2();
        break;
        
        case 6:
        drawBackground();
        drawBall2(ball1 = 224, ball2 = -123);
        drawDude2();
        drawEye(eyeX = -1, eyeY = -4);
        break;
        
        case 7:
        drawBackground();
        drawBall(ballX = 274, ballY = -85);
        drawEye(eyeX = -1, eyeY = -3);
        drawDude2();
        break;
        
        case 8:
        drawBackground();
        drawBall2(ball1 = 280, ball2 = -30);
        drawEye(eyeX = -1, eyeY = -1);
        drawDude2();
        break;
        
        case 9:
        drawBackground();
        drawBall(ballX = 276, ballY = 4);
        drawEye(eyeX = -1, eyeY = 2);
        drawDude2();
        break;
        
        case 10:
        drawBackground();
        drawBall2(ball1 = 238, ball2 = 69);
        drawEye(eyeX = -1, eyeY = 3);
        drawDude2();
        break;
        
        case 11:
        drawBackground();
        drawBall(ballX = 195, ballY = 20);
        drawEye(eyeX = -1, eyeY = 2);
        drawDude2();
        break;
        
        case 12:
        drawBackground();
        drawBall2(ball1 = 160, ball2 = -7);
        drawEye(eyeX = -1, eyeY = 1);
        drawDude2();
        break;
        
        case 13:
        drawBackground();
        drawBall(ballX = 141, ballY = 27);
        drawEye(eyeX = -1, eyeY = 2);
        drawDude2();
        break;
        
        case 14:
        drawBackground();
        drawBall2(ball1 = 95, ball2 = 68);
        drawEye(eyeX = -1, eyeY = 4);
        drawDude2();
        break;
        
        case 15:
        drawBackground();
        drawBall(ballX = 35, ballY = 18);
        drawEye(eyeX = -1, eyeY = 2);
        drawDude();
        break;
        
        case 16:
        drawBackground();
        drawBall(ballX = 0, ballY = 0);
        drawEye(eyeX = -1, eyeY = -2);
        drawDude();
        break;
        
        case 17:
        scene = 0;
        break;
    
    }
    
    if(clicked === true && mouseX > 105 && mouseX < 280 && mouseY >  50 && mouseY < 100){
        scene ++;
        clicked = false;
    }
};
