/**
 * 
 * Recently I've been online and working on BTC2
 * but I want people to be more aware of it so I'm starting the Hashtag #Bluey2 or #BlueyTheCircle2
 * I think the game should be wide known because it could be the biggest (PJS) game ever
 * Man this game takes alot, if you want to help then you can go to the thread below that says HELP THREAD
 * The DLC is most likely coming around after BTC3A is finished (The game will possibly be split into 3 parts)
 * Yes another demo is possibly coming on the 24th, could introduce slopes, gimmicks, more redesigned levels and enemies!
 * 
 * but still, are you up 2 it? are you up 2 the challenge?
 * 
 * Bluey The Circle 2 (actual trademark pending)
 * 
 * Also heres a statement for the future of BTC:
 * after Bluey 3 is possibly a state of dormancy for the games for now, there could be spin-off games or possibly a prequel game but due to the consistency of the games so far, its possible for more BTC games for the future, maybe outside of the platformer realm, the 2D realm...
 * Heres a demo video on youtube and 3 screenshots:
 * https://www.youtube.com/watch?v=sDn1QWCYkOk
 * https://i.sstatic.net/oTFSZfEA.png
 * https://i.sstatic.net/A2nJU1B8.png
 * https://i.sstatic.net/wjmkynPY.png
 * 
 * 
 * 
 * 
 * 
 
 
 
 
 
 
 
 
 
 **/
enableContextMenu();
smooth();
var bluY = 0;
var blueRot = 0;
var boltyX = 700;
var boltRot = 0;
var x = -100;
var y = 100;
var cblue = (4, 199, 4);

noStroke();
var bluey = function(x, y, scaley){
    noStroke();
    pushMatrix();
    translate(100, bluY);
    scale(scaley);
    rotate(blueRot);
    fill(4, 4, 209);
    ellipse(x + 0, y + 0, 90, 90);
    fill(255, 255, 255);
    ellipse(x + -20, y + -10, 30, 30);
    ellipse(x + 20, y + -10, 30, 30);
    fill(0);
    ellipse(x + -20, y + -10, 15, 15);
    ellipse(x + 20, y + -10, 15, 15);
    fill(0, 221, 255);
    ellipse(x + 0, y + 10, 20, 20);
    fill(255, 0, 0);
    arc(x + 10, y + 21, 40, 40, 3, 150);
    if(frameCount%300 < 30){
        fill(4, 4, 209);
        ellipse(x + -20, -10, 30, 30);
        ellipse(x + 20, -10, 30, 30);
        
    }
    popMatrix();
};
var bolty = function(x, y, scaley){
    pushMatrix();
    scale(scaley);
    translate(boltyX, 555);
    rotate(boltRot);
    fill(25, 168, 168);
    ellipse(x + 395, y + 400, 90, 90);
    fill(50, 235, 235);
    ellipse(x + 395, y + 400, 90, 85);
fill(25, 168, 168);
triangle(x + 383, y + 410, x + 388, y + 355, x + 397, y + 390);
triangle(x + 392, y + 390, x + 404, y + 370, x + 398, y + 440);
fill(248, 255, 41);
triangle(x + 385, y + 410, x + 390, y + 355, x + 395, y + 390);
triangle(x + 395, y + 390, x + 406, y + 370, x + 400, y + 440);
fill(255, 255, 255);
ellipse(x + 370, y + 400, 30, 20);
ellipse(x + 420, y + 400, 30,20);
fill(25, 168, 168);
ellipse(x + 370, y + 401, 15, 15);
ellipse(x + 420, y + 401, 15, 15);
fill(0, 0, 0);
ellipse(x + 370, y + 399, 15, 15);
ellipse(x + 420, y + 399, 15, 15);
noFill();
stroke(0, 0, 0);
arc(x + 380, y + 420, 20, 20, 30, 180);
if(frameCount%300 < 30){
        stroke(50, 235, 235);
        fill(50, 235, 235);
        ellipse(x + 370, y + 399, 30, 20);
        ellipse(x + 420, y + 399, 30, 20);
        
    }
    popMatrix();
    
    
};

var shadowtext = function(message, x, y, color, size, font){
    fill(0, 0, 255);
    textSize(size);
    textFont(createFont(font));
    text(message, x, y);
    fill(10, 206, 245);
    text(message, x - 2, y - 2);
    fill(255);
    text(message, x - 3, y - 3);
    
};

var main = function(){
var squareNum = 5;
    var squareSize = width/squareNum + 1.2;
    var squareColor = [color(4, 4, 209), color(50, 235, 235)];
    var currentCol = 0;
    noStroke();
    for (var i = 0; i < squareNum; i++) {
        for (var j = 0; j < squareNum; j++) {
            fill(squareColor[currentCol]);
            rect(i * squareSize, j * squareSize, squareSize, squareSize);
            currentCol++;
            if(currentCol> 1){
                currentCol = 0;
            }
        }    
    }

bluey(x, 45, 3);
bolty(boltyX - 300, -825, 3);

x = x + 3;
boltyX = boltyX - 3;

if(x > 1300){
    x  = -3;
}
if(boltyX  <  -1300){
    boltyX = +3;
}
shadowtext("2", 320, 130, 40, 170, "");
shadowtext("Bluey The Circle", 100, 100, cblue, 50, "Impact Bold");
shadowtext("Support the games upcoming release by putting #Bluey2 in your bio\n, it helps alot knowing others are in on the project. The game is almost at its next\n demo coming around September or my birthday! (24th) The games levels are:\n Emerald Expanse zone,\n Rumble/Rigid Rock zone,\nMechanical Madness zone,\nDusty Desert zone,\nWorking Woods zone,\nCasino Central zone,\n Aluminum Acropolis zone,\n Teal Trench zone,\nIsolated Icebergs zone,\n Submerged Seaweed zone,\n Sky-opils zone,\nDeath Cube zone\n", 10, 150, 4, 17, ""); 

noStroke();
fill(0, 102, 255, 100);
rect(250, 210, 400, 400);

shadowtext("Other stuff in the game includes:\nTime Attack - race the clock and beat others!\nChallenges - Are you rad enough to beat these!\n Extra Game Modes - BTC1, requested modes\n Exra Levels - unlockable extra levels from other games\n Sprite Mode - pefer BTC1 Bluey over 2? try this!\n Window mode - want the same powerups?\n Object Sprite - want custom object sprites?\n Title Card mode - BTC1, BTC2, BTC3 title cards\n Unlockable Characters - Cubio, Circland, etc", 250, 250, 4, 17, "");

shadowtext("DLC and other coming soon!", 50, 550, 40, 37, "");
shadowtext("DLC will include: BTC3 levels (half 1), a aftermath mode with harder levels and different palletes, new playable character(s)", 50, 570, 40, 10, "");

fill(36, 36, 36);
textSize(40);
textFont(createFont("Kristen ITC"));
text("Are you up            it?", 100, 130);






};

draw = function() {
    main();
    /*
    fill(0);
    text(x, 300, 300);
    text(boltyX, 300, 350);
    */
};

