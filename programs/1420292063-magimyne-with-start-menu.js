/** UPDATE, October 2022: 
 * Hello everyone :) Thanks for playing Magimyne! I made it when I was fourteen and just experimenting with code. Ten years later, I've been through college for a film degree and am a high school teacher in Florida teaching digital media arts (film/photo/virtual production). While I don't do much coding anymore, I do a lot of virtual production in Unreal Engine for my job and I've seen some of these principles come into play there. Even though I ended up in a different field of work, I'm pretty grateful to KA for providing me with a space to explore the digital world creatively & for the community for encouraging me with positive feedback as I learned. Thank you all, and keep coding! :)
 * -timmdj13, 2022
 * 
 * (I probably can't fix any existing bugs - sorry! I tried looking through the code and it looks like soup to me now. Been awhile and it was a mess when I wrote it!)
 * 
 * 
 * 
 * 
/**Hey all!
I'd just like to apologize for leaving this unfinished for so long; I really appreciate all of your kind comments and support :) So thank you.
I've not been around because I started a YouTube channel, TinyTurtles Tv (https://www.youtube.com/channel/tinyturtlestv), which now demands most of my creative attention.
Again, thank you all so much for playing! I hope you enjoy the game even with its glitches. 

-- timmydj13, 2016

**/









var gameState = 0;
//start menu variables
var cS = [255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 0, 0, 0, 0];
var sS = [1, 1, 0, 0];
var tS = [0, 0];
                //first level variables
            var c1 = [255, -10];
            var cabinetOpen = false;
            var elevatorOpen = false;
            var onCodeBox = false;
            var closetOpen = false;
            var cabinetMoved = false;
            var overBlue = false;
            var overRed = false;
            var overPurple = false;
            var found1 = false;
            var found2 = false;
            var found3 = false;
            var foundAll = false;
            var bluex = 180;
            var bluey = 295;
            var blueXspeed = 0;
            var blueYspeed = 0;
            var redx = 380;
            var redy = 315;
            var redXspeed = 0;
            var redYspeed = 0;
            var purplex = 100;
            var purpley = 370;
            var purpleXspeed = 0;
            var purpleYspeed = 0;
            //highlights balls if found
            var highlight = false;
            //text font
            var f = createFont ("monospace", 20);
            //x location of cabinet
            var cabinetX = 250;
            //x location of rug
            var rugX = 80;
            //x location of elevator
            var elevatorX = 130;
            //x location of closet
            var closetX = 350;
            var overCabinet = false;
            var overNextLevel = false;
            var overKey = false;
            var overSwitch = false;
            var overCodeBox = false;
            var overBack = false;
            var overRug = false;
            //x pos of end text
            var textX = [0, 400];
            //speed of cabinet
            var cabSpeed = 0;
            //speed of switch
            var switchSpeed = 0;
            //speed of elevator
            var elevatorSpeed = 0;
            //speed of closet
            var closetSpeed = 0;
            //speed of rug
            var rugSpeed = 0;
            //switch y
            var switchY = 205;
            //color of texts
            var c = [255, 255, 255];
            var ch = [25, 50, 10];
            //button arrays
            var colors = [105, 155, 205, 255];
            var xG = [100, 150, 200, 250];
            var xG2 = [100, 150, 200, 250];
            var xG3 = [100, 150, 200, 250];
            var xG4 = [100, 150, 200, 250];
            var num1 = 0;
            var num2 = 0;
            var num3 = 0;
            var num4 = 0;
            var overR1 = false;
            var overR2 = false;
            var overR3 = false;
            var overR4 = false;
            var overY1 = false;
            var overY2 = false;
            var overY3 = false;
            var overY4 = false;
            var overG1 = false;
            var overG2 = false;
            var overG3 = false;
            var overG4 = false;
            var overB1 = false;
            var overB2 = false;
            var overB3 = false;
            var overB4 = false;
            var codeCracked = false;
            
            //second level
            var boxX = 160;
var boxSpeed = 0;
var boxMoved = false;
var buttonSpeed = 0;
var buttonX = 345;
var hammer = false;
var hammerX = 150;
var hammerY = 297;
var switchY2 = 68;
var switchSpeed2 = 0;
var lidY = 75;
var lidSpeed = 0;
var darkness = 255;
var closetX2 = 21;
var closetSpeed2 = 0;
var holdingKey = false;
var keyUsed = false;
var containerOpen = false;
var overKey = false;
var overBox = false;
var overDoor = false;
var overHammer = false;
var overPower = false;
var overSign = false;
var overTV = false;
var overBack2 = false;
var overSwitch2 = false;
var overContainer = false;
var tvOn = false;
var onSign = false;
var lightOn = false;
var signY = 20;
var signSpeed = 3;
var lineY = 140;
var keyLoc = [175, 190];
var redLoc = [306, 200];
var blueLoc = [40, 300];
var purpleLoc = [155, 83];
var redSpeed = [0, 0];
var blueSpeed = [0, 0];
var purpleSpeed = [0, 0];
var overBall = [false, false, false];
var smashedScreen = false;
var f = createFont ("monospace", 12);
var g = createFont ("fantasy", 12);
//colors
var Tex2 = [0, 400];
var Tey2 = [0, 400];
var c2 = [1, 250];
var ch2 = [20, 30];
var ang2 = 1;
var foundAll2 = false;
    ///THIRD LEVEL VARIABLES///////////
var f = createFont ("monospace", 12);
//ORDER OF VARIABLES IN X LOCATION ARRAY
        //[0] cabinet x location, [1] key x location, [2] side panel x location, [3] red ball x location, [4] purple ball x location, [5] screwdriver x location, [6] blue x location, [7] green blocks x location1, [8] green blocks x location2
var x3 = [221, 130, 5, 20, 250, 360, 305, 10, 390];
//ORDER OF VARIABLES IN Y LOCATION ARRAY
        //[0] rug y location, [1] trapdoor y location, [2] poster y location, [3] key y location, [4] arrow y location, [5] red y location, [6] purple y location, [7] screwdriver y location, [8] grate y location, [9] blue y location, [10] text y location, [11] text2 y location
var y3 = [325, 360, 100, 118, 26, 350, 320, 370, 20, 35, 100, 400];
//ORDER OF VARIABLES IN SPEED ARRAY:
        //[0] rug Y speed, [1] trapdoor y speed, [2] cabinet x speed, [3] poster y speed, [4] arrow y speed, [5] side panel x speed, [6] red ball y speed, [7] red ball x speed, [8] purple ball y speed, [9] purple ball x speed, [10] grate y speed, [11] blue ball y speed, [12] blue ball x speed, [13] text y speed, [14] text2 x speed
var speed3 = [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5];
//ORDER OF VARIABLES IN OVER ARRAY:
        //[0] over rug, [1] over trapdoor, [2] over open trapdoor, [3] over cabinet, [4] over circuit box, [5] over back button, [6] over back to first room, [7] over poster, [8] over key, [9] over purple ball, [10] over grate, [11] over blue ball
var over3 = [false, false, false, false, false, false, false, false, false, false, false];
//ORDER OF VARIABLES IN ACCOMPLISHED ARRAY
        //[0] breaker box on, [1] rug moved, [2] trapdoor opened, [3] poster moved, [4] key held, [5] cabinet opened, [6] panel opened, [7] red found, [8] purple found, [9] screwdriver held, [10] grate dropped, [11] all found
var done3 = [false, false, false, false, false, false, false, false, false, false, false, false];
//ORDER OF VARIABLES IN ON ARRAY
        //[0] in breaker box
var on3 = [false];
//ORDER OF VARIABLES IN GAME ARRAY
        //[0] left highlight y, [1] left center highlight y, [2]right center highlight y, [3] right highlight y, [4] red done, [5] blue done, [6] green done, [7] purple done, [8] all done!
        var game3 = [70, 70, 70, 70, false, false, false, false, false];
//ORDER OF VARIABLES IN COLORS/SIZE ARRAY
        //[0] c of code text, [1] ch of code text, [2] c of lightbulb on circuit box, [3] color of text, [4] ch of text, [5] size of text in gw-function,
var c3 = [1, 30, 100, 10, 30, 5];
var roomState3 = 1;




///FOURTH LEVEL VARIABLES/////////////////////////////////////////////////////////////////////////////////////////////////
var f4 = createFont ("monospace", 20);
//ORDER OF VARIABLES IN GAME ARRAY:
    // [0] num1, [1] num2, [2] num3, [3] code1, [4] code2, [5] code3, [6] tile1, [7] tile2, [8] tile3, [9] tile4, [10] tile5, [11] tile6, [12] sin angle
    var game4 = [0, 0, 0, round (random (0, 9)), round (random (0, 9)), round (random (0, 9)), false, false, false, false, false, false, 1];
//ORDER OF VARIABLES IN ON ARRAY:
    // [0] on lock, [1] projector on
    var on4 = [false, false];
//ORDER OF VARIABLES IN OVER ARRAY:
    // [0] over cabinet, [1] over num1, [2] over num2, [3] over num3, [4] over panel, [5] over tile1, [6] over tile2, [7] over tile3, [8] over tile4, [9] over tile5, [10] over tile6, [11] over projector, [12] over blue, [13] over red, [14] over purple, [15] over back
    var over4 = [false, false, false, false, false, false, false, false, false, false, false, false];
//ORDER OF VARIABLES IN DONE ARRAY
    // [0] cabinet unlocked, [1] tiles on, [2] game complete
    var done4 = [false, false, false];
//ORDER OF VARIABLES IN SPEED ARRAY
    // [0] panel y speed, [1] safe x speed, [2] red y speed, [3] red x speed, [4] blue y speed, [5] blue x speed, [6] purple y speed, [7] purple x speed
    var speed4 = [0, 0, 0, 0, 0, 0, 0, 0];
//ORDER OF VARIABLES IN Y LOCATION ARRAY
    // [0] panel y location, [1] red y location, [2] blue y location, [3] purple y location
    var y4 = [380, 250, 140, 365];
//ORDER OF VARIABLES IN X LOCATION ARRAY
    // [0] safe x location, [1] red x location, [2] blue x location, [3] purple x location
    var x4 = [300, 75, 335, 280];
//ORDER OF VARIABLES IN COLORS ARRAY
    // [0] opac of projection, [1] opac of tile colors, [2] ch of tile colors, [3] c of ball highlight, [4] ch of ball highlight, [5] c of ball
    var c4 = [255, 100, 12, 0, 25, 0];
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
///////////////////START MENU FUNCTION///////////////////////
var startMenu = function () {
    scale (sS[0], sS[1]);
    translate (tS[0], tS[1]);
    background (107, 107, 107);
this.colorMode = RGB;
     noStroke ();
     fill (43, 43, 43);
     ellipse (10, 10, 15, 15);
     ellipse (390, 10, 15, 15);
     ellipse (390, 390, 15, 15);
     ellipse (10, 390, 15, 15);
     fill (87, 87, 87);
     ellipse (10, 10, 10, 10);
     ellipse (390, 10, 10, 10);
     ellipse (390, 390, 10, 10);
     ellipse (10, 390, 10, 10);
     fill (46, 46, 46);
     rect (30, 20, 340, 360);
     fill (179, 179, 179);
     rect (70, 110, 260, 255);
     fill (189, 189, 189);
     rect (50, 40, 300, 60);
     fill (0, 0, 0);
     textFont (f, 20);
     textAlign (CENTER, CENTER);
     text ("WELCOME TO", 200, 50);
     textSize (50);
     text ("MAGIMYNE", 200, 75);
     //1st level square
     stroke (0, 0, 0);
     fill (0, 0, 0);
     rect (80, 120, 115, 115, 5);
     fill (48, 148, 56);
     rect (85, 125, 105, 105);
     fill (21, 87, 25);
     rect (140, 140, 50, 90);
     fill (39, 135, 46);
     quad (130, 130, 130, 230, 140, 230, 140, 140);
     fill (13, 51, 15);
     quad (130, 130, 140, 140, 190, 140, 190, 130);
     fill (50, 165, 60);
     rect (85, 125, 10, 105);
     noStroke ();
     textSize (20);
     fill (cS[0], cS[1], cS[2]);
     text ("LEVEL ONE", 137, 230);
     text ("LEVEL ONE", 138, 230);
     
     //Second Level
     stroke (0, 0, 0);
     fill (0, 0, 0);
     rect (205, 120, 115, 115, 5);
     fill (166, 57, 57);
     rect (210, 125, 105, 105);
     fill (113, 237, 113);
     quad (230, 200, 315, 200, 315, 180, 250, 180);
     fill (100, 217, 100);
     rect (230, 200, 85, 30, 0);
     noStroke ();
     fill (20, 133, 24);
     rect (234, 207, 81, 20, 20);
     rect (234, 215, 81, 15);
     rect (250, 207, 65, 20);
     fill (0, 0, 0);
     rect (240, 210, 81, 22, 20);
     rect (240, 218, 79, 17);
     fill (163, 163, 163);
     rect (243, 213, 75, 18, 20);
     rect (243, 220, 75, 10);
     fill (0, 0, 0);
     rect (245, 215, 75, 17, 20);
     rect (245, 220, 75, 10);
    stroke (0, 0, 0);
    fill (245, 245, 245);
    quad (220, 150, 220, 126, 270, 126, 270, 150);
    stroke (0, 0, 0);
    line (230, 128, 260, 128);
    line (230, 133, 260, 133);
    line (230, 138, 260, 138);
    line (230, 143, 260, 143);
    fill (222, 222, 222);
    rect (300, 130, 15, 32);
    fill (255, 255, 255);
    quad (315, 130, 315, 128, 302, 128, 300, 130);
    fill (0, 0, 0);
    rect (306, 135, 6, 20);
    fill (71, 71, 71);
    rect (304, 149, 10, 5, 5);
    noStroke ();
    fill (cS[3], cS[4], cS[5]);
    text ("LEVEL TWO", 262, 230);
    text ("LEVEL TWO", 263, 230);
    //Level Four
    fill (0, 0, 0);
    rect (205, 240, 115, 115, 5);
    //left small wall
    fill (95, 0, 133);
    noStroke ();
    rect (210, 245, 105, 105);
    fill (111, 0, 163);
    arc (315, 245, 453, 240, 91, 180);
    fill (133, 0, 199);
    arc (315, 245, 310, 200, 91, 180);
    fill (157, 0, 235);
    arc (315, 245, 112, 128, 91, 180);
    fill (175);
    rect (196, 200, 9, 150);
    rect (200, 355, 120, 10);
    fill (0, 0, 0);
    rect (205, 245, 5, 106); 
    rect (210, 350, 105, 5);
    //projector
    fill (144, 213, 245);
    arc (280, 263, 25, 25, -180, 0);
    fill (26, 39, 128);
    arc (280, 263, 25, 25, 0, 180);
    fill (67, 114, 209);
    ellipse (280, 262, 25, 20);
    fill (20, 116, 201);
    rect (300, 235, 15, 30);
    fill (61, 185, 219);
    triangle (300, 235, 325, 235, 300, 265);
    fill (45, 153, 189);
    rect (303, 238, 20, 24);
    fill (0, 0, 0);
    ellipse (314, 251, 11, 10);
    fill (20, 116, 201);
    ellipse (314, 249, 12, 12);
    fill (39, 152, 245);
    ellipse (314, 248, 10, 10);
    fill (115, 236, 255);
    ellipse (314, 247, 7, 5);
    fill (71, 65, 250);
    quad (300, 235, 300, 265, 275, 270, 275, 250);
    fill (171, 192, 255);
    triangle (300, 235, 275, 270, 275, 250);
    fill (27, 25, 138);
    quad (297, 239, 297, 263, 277, 267, 277, 251);
    fill (0, 0, 0);
    ellipse (292, 253, 5, 15);
    ellipse (281, 257, 4, 12);
    fill (43, 64, 148);
    quad (325, 265, 300, 265, 275, 270, 300, 270); 
    noFill ();
    strokeWeight (3);
    stroke (0, 0, 0);
    bezier (290, 270, 292, 280, 310, 280, 310, 268);
    noStroke ();
    fill (0, 0, 0);
    rect (210, 240, 108, 5, 5);
    rect (315, 240, 5, 105, 5);
    fill (175);
    rect (211, 235, 115, 5);
    rect (320, 235, 5, 115);
    fill (cS[9], cS[10], cS[11]);
    textSize (19);
    text ("LEVEL FOUR", 262, 348);
    text ("LEVEL FOUR", 263, 348);

    strokeWeight (1);
    //Level Three
    stroke (0, 0, 0);
    fill (0, 0, 0);
    rect (80, 240, 115, 115, 5);
    fill (17, 19, 77);
    rect (85, 245, 105, 105);
    fill (45, 79, 166);
    rect (85, 255, 105, 95);
    noStroke ();
    //poster
    fill (0, 5, 107);
    rect (85, 290, 70, 60);
    fill (0, 123, 168);
    rect (93, 298, 54, 50, 2);
    rect (93, 290, 54, 60);
    fill (181, 187, 255);
    rect (86, 290, 72, 10, 2);
    rect (86, 290, 70, 10);
    fill (0, 0, 0, 50);
    rect (85, 300, 70, 8); 
    fill (cS[6], cS[7], cS[8]);
    textFont (f, 17);
    text ("LEVEL THREE", 138, 350);
    text ("LEVEL THREE", 139, 350);
    fill (255, 255, 255, cS[12]);
    rect (0, 0, 400, 400);
    ///zoom in
    if (sS[0] <= 20) {
        sS[0] += sS[2];
        sS[1] += sS[3];
    }
    cS[12] += cS[13];
    if (cS[12] >= 300) {
        cS[13] = -10;
    }
    if (cS[13] <= 0) {
        if (tS[0] === -85 && tS[1] === -125) {
            gameState = 1;}
            if (tS[0] === -210 && tS[1] === -125){
             gameState = 2;   
            }
            if (tS[0] === -85 && tS[1] === -245) {
                gameState = 3;
            }
            if (tS[0] === -210 && tS[1] === -245) {
                gameState = 4;
            }
            
    }
    //highlight
    if (mouseX >= 80 && mouseX <= 195 && mouseY >= 120 && mouseY <= 235 && gameState === 0) {
        cS[2] = 0; 
    } else {
        cS[2] = 255;
    }
    if (mouseX >= 205 && mouseX <= 320 && mouseY >= 120 && mouseY <= 235 && gameState === 0) {
        cS[5] = 0;
    } else {
        cS[5] = 255;
    }
    if (mouseX >= 80 && mouseX <= 195 && mouseY >= 240 && mouseY <= 355 && gameState === 0) {
        cS[8] = 0;
    } else {
        cS[8] = 255;
    }
    if (mouseX >= 205 && mouseX <= 320 && mouseY >= 240 && mouseY <= 355 && gameState === 0) {
        cS[11] = 0;
    } else {
        cS[11] = 255;
    }
    if (foundAll === true) {
        fill (13, 255, 0);
        quad (105, 170, 100, 180, 140, 210, 140, 202);
        quad (140, 210, 140, 202, 180, 130, 180, 150);
    }
    fill (255, 255, 255, cS[14]);
    rect (0, 0, 400, 400);
    
};
    
    //////////LEVEL ONE FUNCTION////////////////////
    
            var levelOne = function () {
               background (255, 0, 0);
           //ground
            fill (166, 181, 255);
            quad (-150, 400, 80, 320, 320, 320, 550, 400);
            //left wall
            fill (50, 165, 60);
            quad (0, 350, 80, 320, 80, 50, 0, 30);
            //right wall 
            quad (400, 370, 320, 320, 320, 50, 400, 30);
            //ceiling 
            fill (43, 133, 50);
            quad (-150, 0, 80, 50, 320, 50, 550, 0);
            //back wall
            fill (48, 148, 56);
            rect (80, 50, 240, 270);
            //prize silhouettes
            fill (0, 0, 255, 50);
            ellipse (45, 25, 25, 25);
            fill (255, 255, 255, 50);
            ellipse (40, 20, 5, 7);
            fill (255, 0, 0, 50);
         ellipse (90, 25, 25, 25);
            fill (255, 255, 255, 50);
            ellipse (85, 20, 5, 7);
            fill (150, 0, 255, 50);
            ellipse (135, 25, 25, 25);
            fill (255, 255, 255, 50);
            ellipse (130, 20, 5, 8);
               stroke (0, 0, 0);

            //elevator switch

            fill (122, 122, 122);

            rect (240, 200, 15, 30, 2);

            fill (51);

            rect (245, 205, 5, 20);

            fill (0);

            rect (243, switchY, 9, 5);

            noStroke ();

            //cabinet (on right)

            fill (173, 133, 31);

            rect (cabinetX, 190, 50, 140, 2);

            fill (135, 104, 25);

            rect (cabinetX + 5, 195, 40, 130, 2);

            quad (cabinetX, 190, cabinetX, 330, cabinetX - 10, 320, cabinetX - 10, 188);

            fill (240, 206, 127);

            quad (cabinetX - 10, 188, cabinetX, 190, cabinetX + 50, 190, cabinetX + 40, 188);

            //highlight balls function

            if (highlight === true) {

                fill (c[2], c[2], c[2], c[2]);

                ellipse (45, 25, 30, 30);

                ellipse (90, 25, 30, 30);

                ellipse (135, 25, 30, 30);

                c[2] += ch[2];

                if (c[2] >= 270 || c[2] <= 50) {

                    ch[2] = -ch[2];

                }

            }

        //elevator

            //this only shows when open, since its drawn behind door.

            fill (12, 46, 15);

            rect (120, 100, 105, 209);

            fill (58, 179, 62);

            rect (130, 300, 90, 10);

            

                //the message

                fill (255, 0, 0);

                rect (155, 200, 10, 10, 1);

                fill (255, 255, 0);

                rect (165, 210, 10, 10, 1);

                fill (255, 0, 0);

                rect (155, 220, 10, 10, 1);

                fill (0, 0, 255);

                rect (185, 230, 10, 10, 1);

              

        

            

            //edges
            fill (39, 135, 46);
            quad (120, 100, 120, 320, 130, 310, 130, 110);
            fill (47, 153, 54);
            quad (120, 320, 130, 310, 227, 310, 230, 320);
            fill (47, 122, 52);
           quad (227, 310, 230, 320, 230, 100, 227, 110);
            fill (13, 51, 15);
            quad (120, 100, 130, 110, 227, 110, 230, 100);
            //prize 1
            fill (0, 0, 255);
           ellipse (bluex, bluey, 25, 25);
            fill (255, 255, 255);
            ellipse (bluex - 5, bluey - 5, 5, 7);           
           //purple ball and container
            fill (227, 227, 227);
            quad (80, 355, 110, 355, 105, 365, 85, 365);
            fill (197, 203, 214);
            quad (80, 355, 85, 365, 70, 375, 50, 375);
            quad (110, 355, 105, 365, 120, 375, 140, 375);
            fill (158, 158, 158);
            quad (70, 375, 85, 365, 105, 365, 120, 375);
            fill (150, 0, 255);
            ellipse (purplex, purpley, 25, 25);
            fill (255, 255, 255);
            ellipse (purplex - 5, purpley - 5, 5, 7);
            fill (166, 181, 255);
            quad (50, 370, 150, 370, 100, 390, 50, 390);
            //rug
            fill (153, 19, 19);
            quad (rugX, 340, rugX + 150, 340, rugX + 200, 390, rugX - 50, 390);
            fill (255, 208, 20);
            quad (rugX + 5, 345, rugX + 145, 345, rugX + 185, 385, rugX - 35, 385);         
                    //door
            fill (21, 87, 25);
            rect (elevatorX, 110, 225 - elevatorX, 200);
            //closet edges
            fill (48, 156, 57);
            rect (330, 105, 20, 220);
            fill (166, 181, 255);
            quad (350, 325, 328, 326, 399, 370, 396, 348);
            fill (36, 105, 38);
            quad (330, 105, 350, 105, 396, 95, 396, 89);
            stroke (255, 255, 255);
            strokeWeight (2);
            line (396, 90, 396, 350);
            line (331, 106, 331, 325);
            //this shows when you open closet.
            //noStroke ();
stroke (0, 0, 0);
strokeWeight (1);
            fill (15, 26, 16);
            quad (350, 105, 395, 95, 395, 315, 350, 315);
            fill (72, 179, 91);
            quad (395, 315, 350, 315, 350, 325, 395, 347);
            fill (34, 92, 36);
            rect (350, 312, 45, 3);
            //prize 2 (red)
            fill (255, 0, 0);
            ellipse (redx, redy, 25, 25);
            fill (255, 255, 255);
            ellipse (redx - 5, redy - 5, 5, 8);
            noStroke ();
            //door of closet
            fill (23, 84, 26);
            quad (closetX, 105, 395, 95, 395, 350, closetX, 325);
            //code box
            fill (143, 143, 143);
           rect (250, 130, 40, 40);
            fill (112, 112, 112);
            rect (255, 135, 30, 30);
            quad (250, 130, 250, 170, 248, 165, 248, 128);
            fill (191, 191, 191);
            quad (248, 128, 250, 130, 290, 130, 288, 128);
            fill (255, 0, 0);
            rect (258, 138, 10, 10, 1);
            fill (0, 0, 255);
            rect (272, 138, 10, 10, 1);
            fill (0, 255, 0);
            rect (258, 152, 10, 10, 1);
            fill (255, 255, 0);
            rect (272, 152, 10, 10, 1);
        //purple ball and container
            fill (227, 227, 227);
            quad (80, 355, 110, 355, 105, 365, 85, 365);
            fill (197, 203, 214);
            noStroke ();
            quad (80, 355, 85, 365, 70, 375, 50, 375);

            quad (110, 355, 105, 365, 120, 375, 140, 375);

            fill (158, 158, 158);

            quad (70, 375, 85, 365, 105, 365, 120, 375);

            fill (150, 0, 255);

            ellipse (purplex, purpley, 25, 25);

            fill (255, 255, 255);

            ellipse (purplex - 5, purpley - 5, 5, 7);

            fill (166, 181, 255);
            noStroke ();
            quad (36, 368, 154, 369, 100, 398, 44, 390);

            //rug
    stroke (0, 0, 0);
            fill (153, 19, 19);

            quad (rugX, 340, rugX + 150, 340, rugX + 200, 390, rugX - 50, 390);

            fill (230, 187, 14);

            quad (rugX + 5, 345, rugX + 145, 345, rugX + 185, 385, rugX - 35, 385);

            

            if (num1 === 0 && num2 === 1 && num3 === 0 && num4 === 3)

            {

                codeCracked = true;

            }

            //define "over next level button"

            if (mouseX >= 320 && mouseX <= 370 && mouseY >= 20 && mouseY <= 70 && foundAll === true) {

                overNextLevel = true;

            } else {

                overNextLevel = false;

            }

            //define "over cabinet on right"

            if (mouseX >= cabinetX - 10 && mouseX <= cabinetX + 50 && mouseY >= 188 && mouseY <= 330 && onCodeBox === false) {

                overCabinet = true;

            } else {

                overCabinet = false;

            }

            

            //define "over switch"

            if (mouseX >= 240 && mouseX <= 255 && mouseY >= switchY - 5 && mouseY <= switchY + 30 && cabinetX > 269 && onCodeBox === false) {

                overSwitch = true;

            } else {

                overSwitch = false;

            }

            

            //define "over code box"

            if (mouseX >= 240 && mouseX <= 290 && mouseY >= 130 && mouseY <= 170) {

                overCodeBox = true;

            } else {

                overCodeBox = false;

            }

            //define "over back button"

            if (mouseX >= 340 && mouseX <= 390 && mouseY >= 10 && mouseY <= 60 && onCodeBox === true) {

                overBack = true;

            } else {

                overBack = false;

            }

            //define "over next level"

            if (mouseX >= 310 && mouseX <= 370 && mouseY >= 20 && mouseY <= 70 && foundAll === true) {

                overNextLevel[0] = true;

            } else {

                overNextLevel[0] = false;

            }

        

            //move cabinet

            if (cabinetX <= 270) {

            cabinetX += cabSpeed;

            }

            

            //move rug

            if (rugX <= 185) {

                rugX += rugSpeed;

            }

            //move switch

            if (switchY <= 218) {

                switchY += switchSpeed;

                

            }

            //move balls

            if (bluey >= 30) {

                bluex += blueXspeed;

                bluey += blueYspeed;

            }

            if (redy >= 30) {

                redx += redXspeed;

                redy += redYspeed;

            }

            if (purpley >= 30) {

                purplex += purpleXspeed;

                purpley += purpleYspeed;

            }

            //move elevator

            if (elevatorX <= 210) {

                

                elevatorX += elevatorSpeed;

            }

            

            //open closet

            if (codeCracked === true && closetX <= 390) {       

                closetX += 3;

                onCodeBox = false;

                closetOpen = true;

            }

            //no more code box once you beat it

            if (codeCracked === true) {

                overCodeBox = false;

            }

            //draw what happens when you click the code box

            if (onCodeBox === true) {

                //make everything behind darker.

                fill (0, 0, 0, 100);

                rect (0, 0, 400, 400);

                //light gray back 

                fill (138, 138, 138);

                rect (70, 50, 260, 325);

                //dark gray part

                fill (112, 112, 112);

                rect (90, 135, 220, 220);

                //left quadrilateral

                quad (70, 50, 70, 375, 60, 365, 60, 60);

                //insert code text

                fill (0, 0, 0);

                rect (90, 70, 220, 50);

                fill (0, c[0], 0);

                textFont (f, 20);

                textAlign (CENTER, CENTER);

                text ("INSERT CODE", 200, 95);

                c [0] -= ch[0];

                if (c[0] >= 285 || c[0] <= 0) {

                    ch[0] = -ch[0];

                }

                

            //highlights

            fill (255, 255, 255);

            rect (xG [num1], 145, 50, 50, 5);

            rect (xG2 [num2], 195, 50, 50, 5);

            rect (xG3 [num3], 245, 50, 50, 5);

            rect (xG4 [num4], 295, 50, 50, 5);

                //first column (red)

                fill (255, 0, 0);

                rect (colors [0], 150, 40, 40, 5);

                rect (colors [0], 200, 40, 40, 5);

                rect (colors [0], 250, 40, 40, 5);

                rect (colors [0], 300, 40, 40, 5);

                //column 2 (yellow)

                fill (255, 255, 0);

                rect (colors [1], 150, 40, 40, 5);

                rect (colors [1], 200, 40, 40, 5);

                rect (colors [1], 250, 40, 40, 5);

                rect (colors [1], 300, 40, 40, 5);

                //column 3 (green)

                fill (0, 255, 0);

                rect (colors [2], 150, 40, 40, 5);

                rect (colors [2], 200, 40, 40, 5);

                rect (colors [2], 250, 40, 40, 5);

                rect (colors [2], 300, 40, 40, 5);

                //column 4 (blue)

                fill (0, 0, 255);

                rect (colors [3], 150, 40, 40, 5);

                rect (colors [3], 200, 40, 40, 5);

                rect (colors [3], 250, 40, 40, 5);

                rect (colors [3], 300, 40, 40, 5);

                

                

                //back button

                fill (120, 120, 120);

                rect (340, 10, 50, 50);

                fill (79, 79, 79);

                rect (345, 15, 40, 40);

                quad (340, 10, 340, 60, 336, 58, 336, 12);

                fill (255, 255, 255);

                textSize (15);

                text ("BACK", 365, 32);

                

                //highlights

                

            }

            //define "over buttons on code box"

            //top red

            if (mouseX >= colors [0] && mouseX <= colors[0] + 40 && mouseY >= 150 && mouseY <= 190 && onCodeBox === true) {

                overR1 = true;

            } else {overR1 = false;}

            //second red

            if (mouseX >= colors [0] && mouseX <= colors[0] + 40 && mouseY >= 200 && mouseY <= 240 && onCodeBox === true) {

                overR2 = true;

            } else {overR2 = false;}

            //third red 

            if (mouseX >= colors [0] && mouseX <= colors[0] + 40 && mouseY >= 250 && mouseY <= 290 && onCodeBox === true) {

                overR3 = true;

            } else {overR3 = false;}

            //last red

            if (mouseX >= colors [0] && mouseX <= colors[0] + 40 && mouseY >= 300 && mouseY <= 340 && onCodeBox === true) {

                overR4 = true;

            } else {overR4 = false;}

            //first yellow

            if (mouseX >= colors [1] && mouseX <= colors [1] + 40 && mouseY >= 150 && mouseY <= 190 && onCodeBox === true) {

                overY1 = true;

            } else {overY1 = false;}

            ///second yellow

            if (mouseX >= colors [1] && mouseX <= colors [1] + 40 && mouseY >= 200 && mouseY <= 240 && onCodeBox === true) {

                overY2 = true;

            } else {overY2 = false;}

            //third yellow

            if (mouseX >= colors [1] && mouseX <= colors [1] + 40 && mouseY >= 250 & mouseY <= 290 && onCodeBox === true) {

                overY3 = true;

            } else {overY3 = false;}

            //fourth yellow

            if (mouseX >= colors [1] && mouseX <= colors [1] + 40 && mouseY >= 300 && mouseY <= 340 && onCodeBox === true) {

                overY4 = true;

            } else {

                overY4 = false;

            }

            //first green

            if (mouseX >= colors [2] && mouseX <= colors [2] + 40 && mouseY >= 150 && mouseY <= 190 && onCodeBox === true) {

                overG1 = true;

            } else {overG1 = false;}

            //second green 

            if (mouseX >= colors [2] && mouseX <= colors [2] + 40 && mouseY >= 200 && mouseY <= 240 && onCodeBox === true) {

                overG2 = true;

            } else {overG2 = false;}

            //third green

            if (mouseX >= colors [2] && mouseX <= colors [2] + 40 && mouseY >= 250 && mouseY <= 290 && onCodeBox === true) {

                overG3 = true;

            } else {overG3 = false;}

            //fourth green

            if (mouseX >= colors [2] && mouseX <= colors [2] + 40 && mouseY >= 300 && mouseY <= 340 && onCodeBox === true) {

                overG4 = true;

            } else {overG4 = false;}

            //first blue

            if (mouseX >= colors [3] && mouseX <= colors [3] + 40 && mouseY >= 150 && mouseY <= 190 && onCodeBox === true) {

                overB1 = true;

            } else {overB1 = false;}

            //second blue

            if (mouseX >= colors [3] && mouseX <= colors [3] + 40 && mouseY >= 200 && mouseY <= 240 && onCodeBox === true) {

                overB2 = true;

            } else {overB2 = false;}

            //third blue

            if (mouseX >= colors [3] && mouseX <= colors [3] + 40 && mouseY >= 250 && mouseY <= 290 && onCodeBox === true) {

                overB3 = true;

            } else {overB3 = false;}

            //fourth blue

            if (mouseX >= colors [3] && mouseX <= colors [3] + 40 && mouseY >= 300 && mouseY <= 340 && onCodeBox === true) {

                overB4 = true;

            } else {overB4 = false;}

            //define "over rug"

            if (mouseX >= 50 && mouseX <= 300 && mouseY >= 350 && mouseY <= 380 && onCodeBox === false) {

                overRug = true;

            } else {

                overRug = false;

            }

            //define "over blue ball"

            if (mouseX >= bluex - 12 && mouseX <= bluex + 12 && mouseY >= bluey - 12 && mouseY < bluey + 12 && elevatorOpen === true && onCodeBox === false) {

                overBlue = true;

            } else {

                overBlue = false;

            }

            //define "over red ball"

            if (mouseX >= redx - 12 && mouseX <= redx + 12 && mouseY >= redy - 12 && mouseY <= redy + 12 && closetOpen === true && onCodeBox === false) {

                overRed = true;

            } else {

                overRed = false;

            }

            //define "over purple ball"

            if (mouseX >= purplex - 12 && mouseX <= purplex + 12 && mouseY >= purpley - 12 && mouseY <= purpley + 12 && onCodeBox=== false && rugX >= 160) {

                overPurple = true;

            } else {

                overPurple = false;

            }

            //define "blue found"

            if (bluey <= 30) {

                found1 = true;

            }

            //define "red found"

            if (redy <= 30) {

                found2 = true;

            }

            //define "purple found"

            if (purpley <= 30) {

                found3 = true;

            }

            //define "all found"

            if (found1 === true && found2 === true && found3 === true) {

                foundAll = true;

            }
            //draw rect
            noStroke ();
            fill (255, 255, 255, c1[0]);
            rect (0, 0, 400, 400);
            c1[0] += c1[1];
            //game won function
            if (foundAll === true) {
                gameState = 0;
                    tS[0] = 0;
                    tS[1] = 0;
                    sS [0] = 1;
                    sS[1] = 1;
                    sS[2] = 0;
                    sS[3] = 0;
                highlight = true;
                fill (c[1], c[1], 0, c[1]);
                textSize (20);
                text ("STAGE COMPLETE!", 200, 200);
                c[1] += ch[1];
                if (c[1] >= 260 || c[1] <= 0) {
                    ch[1] = -ch[1];
                }

                fill (255, 255, 0);

                text ("HIT ANY KEY FOR MORE LEVELS! * *", textX[0], 250);

                text ("HIT ANY KEY FOR MORE LEVELS! * *", textX[1], 250);

                text ("HIT ANY KEY FOR MORE LEVELS! * *", textX [1], 150);

                text ("HIT ANY KEY FOR MORE LEVELS! * *", textX [0], 150);

            

            textX [1] += 3;

            textX [0] += 3;

            if (textX [0] >= 600) {

                textX [0] = -200;

            }

            if (textX [1] >= 600) {

                textX [1] = -200;

            }

            fill (255, 255, 255, 100);

            rect (30, 360, 340, 20, 5);

            fill (0, 0, 0);

            textSize (11);

            text ("Copyright © 2013 timmydj13 All Rights Reserved", 200, 370);

            fill (255, 0, 0);

            triangle (320, 20, 335, 30, 320, 40);

            fill (255, 255, 0);

            triangle (335, 20, 350, 30, 335, 40);

            fill (255, 0, 0);

            triangle (350, 20, 365, 30, 350, 40);

            fill (255, 255, 255, 100);

            rect (290, 45, 100, 50, 5);

            fill (0, 0, 0);

            textSize (15);

            text ("Hit any", 340, 55);

            text ("key for", 340, 69);

            text ("NEXT LEVEL", 340, 83);
            
}

};



    

var levelTwo = function () {

    

    background (255, 255, 255);

    //ground

    //noStroke ();
    stroke (0, 0, 0);
    fill (153, 153, 153);
    quad (-50, 400, 110, 300, 800, 300, 600, 400);
    //left red wall
    fill (207, 68, 68);
    quad (0, 370, 110, 300, 110, 0, 0, 0);
    //left gray wall
    fill (117, 117, 117);
    quad (0, 370, 110, 300, 110, 200, 0, 240);
    //left separating bar
    fill (77, 77, 77);
    quad (0, 235, 0, 245, 110, 205, 110, 195);
    //right red wall
    fill (166, 57, 57);
    rect (110, 0, 290, 300);
    //right gray wall
    fill (97, 97, 97);
    quad (110, 300, 110, 200, 400, 200, 400, 300);
    //right separating bar
    fill (69, 69, 69);
    rect (110, 195, 290, 10);
    //ball silhouettes
    stroke (0, 0, 0);
    fill (255, 0, 0, 120);
    ellipse (97, 30, 25, 25);
    fill (0, 0, 255, 120);

    ellipse (49, 30, 25, 25);

    fill (150, 0, 255, 120);

    ellipse (140, 30, 25, 25);

    fill (255, 255, 255, 50);

    ellipse (45, 25, 5, 7);

    ellipse (90, 25, 5, 7);

    ellipse (135, 25, 5, 7);

    //closet 

    fill (166, 57, 57);

    rect (80, 80, 20, 225);

    fill (219, 100, 100);

    quad (80, 80, 100, 80, 20, 65, 20, 70);

    strokeWeight (1);

    stroke (255, 255, 255);

    line (20, 65, 20, 356);

    fill (153);

    stroke (0, 0, 0);

    quad (80, 305, 103, 305, 21, 360, 21, 336);

    //shows inside closet

    fill (0, 0, 0);

    quad (80, 305, 21, 336, 21, 70, 80, 80);

    fill (204, 30, 30);

    quad (21, 336, 21, 300, 80, 300, 80, 305);

    fill (122, 0, 0);

    rect (21, 295, 59, 5);

    //turn on light

        if (switchY2 <= 57) {

            lightOn = true;

        }

        if (lightOn === true) {

            darkness = 70;

            fill (82, 82, 82);

            rect (45, 75, 8, 30, 2);

            fill (71, 71, 71);

            ellipse (48, 100, 30, 15);

            fill (255, 191, 0);

            ellipse (48, 101, 20, 7);

            fill (255, 191, 0, 50);

            quad (40, 105, 58, 105, 70, 310, 21, 310);

            arc (45, 310, 50, 20, 0, 180);

        }

        //blue ball

    fill (0, 0, 255);

    ellipse (blueLoc[0], blueLoc[1], 25, 25);

    fill (255, 255, 255);

    ellipse (blueLoc[0] - 5, blueLoc[1] - 5, 5, 7);

    

    //darkness

    fill (0, 0, 0, darkness);

    quad (21, 70, 21, 336, 80, 305, 80, 80);

    //door 

    fill (133, 12, 12);

    quad (closetX2, 69, closetX2, 336, 80, 305, 80, 80);

    

    //TV shadow

    fill (0, 0, 0, 130);

    quad (230, 300, 370, 325, 160, 400, -200, 400);

    //TV

    fill (100, 217, 100);

    rect (230, 120, 140, 140, 0);

    fill (76, 166, 76);

    quad (370, 120, 390, 110, 390, 250, 370, 260);

    fill (113, 237, 113);

    quad (230, 120, 370, 120, 390, 110, 250, 110);

    fill (20, 133, 24);

    rect (234, 127, 130, 110, 20);

    fill (0, 0, 56);

    rect (240, 130, 120, 100, 20);

    fill (0, 0, 0);

    rect (240, 130, 112, 92, 20);

    fill (163, 163, 163);

    rect (243, 133, 102, 82, 20);

    fill (0, 0, 0);

    rect (245, 135, 102, 82, 20);

    fill (72, 138, 72);

    quad (230, 260, 235, 265, 365, 265, 370, 260);

    quad (235, 265, 365, 265, 370, 270, 230, 270);

    fill (57, 107, 57);

    quad (365, 265, 370, 260, 390, 250, 385, 255);

    quad (365, 265, 370, 270, 390, 260, 385, 255);

    fill (100, 217, 100);

    rect (230, 270, 140, 55, 2);

    fill (76, 166, 76);

    quad (370, 270, 370, 325, 390, 310, 390, 260);

    rect (235, 280, 125, 30, 20);

    fill (20, 133, 24);

    rect (241, 283, 115, 20, 20);

    fill (0, 0, 0);

    ellipse (357, 247, 20, 20);

    fill (255, 0, 0);

 rect(buttonX, 240, 365 - buttonX, 15, 100);

 noFill ();

 stroke (0, 0, 0);

 ellipse (buttonX + 7, 247, 14, 15);

 fill (0, 0, 0);

 textFont (f, 15);
 textAlign (CENTER, CENTER);
 text ("UBTV", 252, 250);

    //light switch

    fill (222, 222, 222);

    rect (350, 50, 20, 32);

    fill (148, 148, 148);

    quad (370, 50, 370, 82, 372, 80, 372, 48);

    fill (255, 255, 255);

    quad (370, 50, 372, 48, 352, 48, 350, 50);

    fill (0, 0, 0);

    rect (357, 55, 6, 20);

    fill (71, 71, 71);

    rect (355, switchY2, 10, 5, 5);

    

    //shelves

    fill (135, 90, 16);

    rect (130, 100, 80, 200);

    fill (163, 113, 33);

    quad (130, 300, 115, 310, 195, 310, 210, 300);

    fill (64, 44, 12);

    quad (195, 310, 210, 300, 210, 100, 195, 110);

    fill (56, 35, 12);

    quad (115, 310, 130, 300, 130, 100, 115, 110);

    fill (112, 83, 24);

    rect (115, 308, 80, 3);

    rect (115, 110, 3, 200);

    rect (115, 110, 80, 3);

    rect (192, 110, 3, 200);

    fill (94, 65, 22);

    rect (122, 200, 70, 10);

    fill (148, 103, 25);

    quad (122, 200, 130, 195, 192, 195, 192, 200);

    quad (115, 110, 130, 100, 210, 100, 192, 110);

    fill (38, 24, 8, 200);

    quad (122, 210, 130, 220, 192, 220, 192, 210);

    quad (118, 113, 130, 123, 192, 123, 192, 113);

    

    //container with purple ball
    fill (87, 50, 11);
    quad (130, 75, 180, 75, 200, 70, 150, 70);   
    fill (161, 126, 37);
    quad (130, lidY, 180, lidY, 200, 70, 150, 70);
    if (containerOpen === true) {
    fill (150, 0, 255);
    ellipse (purpleLoc[0], purpleLoc[1], 25, 25);
    fill (255, 255, 255);
    ellipse (purpleLoc[0] - 5, purpleLoc[1] - 5, 5, 7);
    }
    fill (107, 82, 33);
    rect (130, 75, 50, 30);
    fill (56, 42, 5);
    quad (180, 75, 180, 105, 200, 100, 200, 70);
    fill (0, 0, 0);
    ellipse (155, 88, 5, 5);
    triangle (155, 86, 157, 95, 153, 95);
    //key
    noFill ();
    stroke (255, 191, 0);
    strokeWeight(3);
    ellipse (keyLoc[0], keyLoc[1], 5, 5);
    noStroke ();
    fill (255, 191, 0);
    rect (keyLoc[0] + 3, keyLoc[1] - 1, 10, 2);
    rect (keyLoc[0] + 8, keyLoc[1] -1, 2, 4);
    rect (keyLoc[0] + 11, keyLoc[1] - 1, 2, 4);
    //box
    strokeWeight (1);
    stroke (145, 126, 34);
    fill (255, 215, 94);
    rect (boxX, 177, 20, 20);
    fill (143, 113, 21);
    quad (boxX + 20, 177, boxX + 20, 197, boxX + 28, 194, boxX + 28, 173);
    fill (255, 232, 138);
    quad (boxX, 177, boxX + 20, 177, boxX + 28, 173, boxX + 10, 173);
    line (boxX + 10, 177, boxX + 21, 173);
    stroke (0, 0, 0);
    //hammer
if (hammer === false) {
        fill (97, 58, 0);
        rect (hammerX + 30, hammerY - 5, 10, 7, 20);
        fill (148, 148, 148);
        quad (hammerX + 25, hammerY - 15, hammerX + 25, hammerY + 5, hammerX + 32, hammerY + 10, hammerX + 32, hammerY - 10);     
    fill (97, 58, 0);
    rect (hammerX - 20, hammerY - 5, 50, 7, 5);
    fill (212, 212, 212);
    rect (hammerX - 15, hammerY - 3, 25, 1, 10);
    fill (199, 199, 199);
        quad (hammerX + 25, hammerY - 15, hammerX + 32, hammerY - 10, hammerX + 37, hammerY - 10, hammerX + 30, hammerY - 15);
        fill (66, 66, 66);
        rect (hammerX + 32, hammerY - 10, 5, 20);
}
    //sign
    fill (245, 245, 245);
    quad (240, signY, 240, 80, 290, 80, 291, signY);
    fill (41, 41, 41);
    ellipse (242, 22, 3, 3);
    ellipse (288, 22, 3, 3);
    noFill ();
    stroke (0, 0, 0);
    strokeWeight (1);
    rect (245, 25, 40, 50);
    line (250, 30, 280, 30);
    line (250, 35, 280, 35);
    line (250, 40, 280, 40);
    line (250, 45, 280, 45);
   line (250, 50, 280, 50);
    line (250, 55, 280, 55);
    
    //move button

    if (buttonX <= 350) {

        buttonX += buttonSpeed;

    }

    //hold key
    if (holdingKey === true) {
       keyLoc[0] = mouseX;
        keyLoc[1] = mouseY;
    }

    //move red ball
    if (redLoc[1] >= 40) {
        redLoc[0] += redSpeed[0];
        redLoc[1] += redSpeed[1];
    }
    //move blue ball 
    if (blueLoc[1]  >= 40) {
        blueLoc[0] += blueSpeed[0];
        blueLoc[1] += blueSpeed[1];
        }

    //move purple ball
    if (purpleLoc[1] >= 40) {
        purpleLoc[0] += purpleSpeed[0];
        purpleLoc [1] += purpleSpeed[1];
    }

    //move switch
    if (switchY2 >= 57) {
        switchY2 += switchSpeed2;
    }

    //move door
    if (closetX2 <= 100) {
        closetX2 += closetSpeed2;
    }

    //open container

    if (lidY >= 50) {

        lidY += lidSpeed;

    }

    //move box

    if (boxX >= 135) {

        boxX += boxSpeed;

    }

    //define over box

    if (mouseX >= boxX && mouseX <= boxX + 25 && mouseY >= 170 && mouseY <= 200 && onSign === false) {

        overBox = true;

    } else {

        overBox = false;

    }

    //define over key

    if (mouseX >= keyLoc[0] - 3 && mouseX <= keyLoc[0] + 12 && mouseY >= keyLoc[1] - 4 && mouseY <= keyLoc[1] + 4 && onSign === false && boxMoved === true) {

        overKey = true;

    } else {

        overKey = false;

    }

    //define "over back button"

    if (mouseX >= 345 && mouseX <= 395 && mouseY >= 20 && mouseY <= 70 && onSign === true) {

        overBack2 = true;

    } else {

        overBack2 = false;

    }

    //define "over power button"

    if (mouseX >= buttonX && mouseX <= buttonX + 15 && mouseY >= 239 & mouseY <= 255 && buttonX < 350 && onSign === false) {

        overPower = true;

    } else {overPower = false;}

    //define "over hammer"

    if (mouseX >= hammerX - 20 && mouseX <= hammerX + 40 && mouseY >= hammerY - 15 && mouseY <= hammerY + 10 && onSign === false) {

        overHammer = true;

    } else {overHammer = false;}

    //define "over TV (with hammer)"

    if (mouseX >= 240 && mouseX <= 360 && mouseY >= 130 && mouseY <= 230 && tvOn === true && hammer === true && onSign === false) {

        overTV = true;

    } else {overTV = false;}

    

    //define "over sign"

    if (mouseX >= 240 && mouseX <= 290 && mouseY >= 20 && mouseY <= 80 && onSign === false) {

        overSign = true;

    } else {overSign = false;}

    

    //define "over red ball"

    if (mouseX >= redLoc[0] - 12 && mouseX <= redLoc[0] + 12 && mouseY >= redLoc[1] - 12 && mouseY <= redLoc[1] + 12 && onSign === false && smashedScreen === true) {

        overBall[0] = true;

    } else {

        overBall[0] = false;

    }

  //define over blue

    if (mouseX >= blueLoc[0] - 12 && mouseX <= blueLoc[0] + 12 && mouseY >= blueLoc[1] - 12 && mouseY <= blueLoc[1] + 12 && lightOn === true && onSign === false) {

        overBall[1] = true;

    } else {

        overBall[1] = false;

    }

    //define over purple

    if (mouseX >= purpleLoc[0] - 12 && mouseX <= purpleLoc[0] + 12 && mouseY >= purpleLoc[1] - 12 && mouseY <= purpleLoc[1] + 12 && onSign === false && containerOpen === true) {

        overBall[2] = true;

    } else {

        overBall[2] = false;

    }

    

    //define over switch

    if (mouseX >= 350 && mouseX <= 370 && mouseY >= 48 && mouseY <= 80 && onSign === false) {

        overSwitch2 = true;

    } else {

        overSwitch2 = false;

    }

    //define "over door"

    if (mouseX >= closetX2 && mouseX <= closetX2 + 80 && mouseY >= 80 && mouseY <= 320 && onSign === false) {

        overDoor = true;

    } else {

        overDoor = false;

    }

    //define "over container"

    if (mouseX >= 130 && mouseX <= 200 && mouseY >= 75 && mouseY <= 105 && onSign === false && holdingKey === true){

        overContainer = true;

    } else {

        overContainer = false;

    }

    //tv on function

    if (tvOn === true && buttonX >= 349) {

        

        fill (117, 230, 255);

        rect (240, 130, 120, 100, 20);

        fill (0, 0, 0, c2[0]);

        textFont (f, 12);

        textAlign (CENTER, CENTER);

        text ("BREAKING NEWS\n\n\nBURSTS ONTO\nGAMING SCENE", 300, 182);

        textSize (18);

        text ("MAGIMYNE", 300, 175);

        c2[0] += ch2[0];

        if (c2[0] >= 270 || c2[0] <= 0) {

            ch2[0] = -ch2[0];

        }

        }

        //smashed screen function

        if (smashedScreen === true) {

            hammer = false;

            hammerX = 310;

            hammerY = 350;

            overHammer = false;

            fill (117, 230, 255);

            rect (240, 130, 120, 100, 20);

            fill (0, 0, 0);

            triangle (300, 200, 350, 150, 300, 140);

            triangle (290, 204, 347, 204, 260, 159);

            stroke (255, 0, 0);

            strokeWeight (2);

            line (340, 150, 340, 154);

            line (338, 155, 310, 155);

            line (310, 155, 310, 179);

            line (309, 180, 275, 180);

            stroke (0, 0, 255);

            line (335, 200, 305, 200);

            line (305, 200, 305, 142);

            stroke (0, 255, 0);

            line (280, 170, 280, 187);

            noStroke ();

            fill (255, 0, 0);
            stroke (0, 0, 0);
            ellipse (redLoc[0], redLoc[1], 25, 25);

            fill (255, 255, 255);
            noStroke ();
            ellipse (redLoc[0] - 5, redLoc[1] - 5, 5, 7);

            fill (117, 230, 255);

            rect (250, 204, 104, 20);

            fill (0, 0, 0, 100);

            triangle (300, 189, 350, 151, 300, 140);

            triangle (290, 204, 347, 204, 260, 159);
    strokeWeight (1);
        }

        //hammer (picked up)

        if (hammer === true) {

        fill (97, 58, 0);

        rect (hammerX + 5, hammerY - 40, 10, 80, 5);

        fill (148, 148, 148);

        quad (hammerX - 10, hammerY - 40, hammerX + 20, hammerY - 30, hammerX + 15, hammerY - 38, hammerX - 20, hammerY - 50); 

        fill (199, 199, 199);

        quad (hammerX + 20, hammerY - 30, hammerX + 15, hammerY - 38, hammerX + 40, hammerY - 38, hammerX + 45, hammerY - 30);

        fill (66, 66, 66);

        quad (hammerX + 15, hammerY - 38, hammerX - 20, hammerY - 50, hammerX + 15, hammerY - 50, hammerX + 40, hammerY - 38);

        fill (212, 212, 212);

        rect (hammerX + 8, hammerY - 20, 2, 50);

        fill (97, 58, 0);

        rect (hammerX + 5, hammerY - 55, 10, 10, 5);

    }

        //hammer function

        if (hammer === true) {

            hammerX = mouseX;

            hammerY = mouseY;

        }

        //sign function

        if (onSign === true) {

            fill (0, 0, 0, 100);

            rect (0, 0, 400, 400);

            fill (255, 255, 255);

            rect (75, 50, 250, 300);

            fill (0, 0, 0);

            triangle (78, 44, 91, 65, 68, 41);

            ellipse (75, 43, 20, 10);

            triangle (300, 68, 312, 44, 305, 44);

            ellipse (310, 42, 20, 10);

            noFill ();

            stroke (0, 0, 0);

            rect (85, 60, 230, 280);

            fill (0, 0, 0);

            textFont (f, 25);

            textAlign (CENTER, CENTER);

            text ("SALE SALE SALE!", 200, 80);

            textSize (25);

            text ("50% OFF", 200, 120);

            textSize (15);

            text ("All green UB Retro TVs!", 200, 160);

            text ("The brand you can trust\nwhen it comes to\nunbreakableness!", 200, 210);

            text ("Guaranteed completely\nunbreakable*", 200, 270);

            textSize (15);

            text ("*", 140, 331);

            textSize (10);

            text ("when power is off", 200, 330);

            noStroke ();

            fill (224, 224, 224);

            rect (346, 16, 48, 48);

            fill (115, 115, 115);

            rect (350, 20, 40, 40);

            quad (346, 15, 346, 64, 340, 59, 340, 20);

            fill (255, 255, 255);

            textFont (f, 12);

            text ("CLOSE", 370, 38);

            

        }

        //key used function

        if (keyUsed === true) {

            keyLoc[0] = 145;

            keyLoc[1] = 90;

        }
noStroke ();
            fill (255, 255, 255, c1[0]);
            rect (0, 0, 400, 400);
            c1[0] += c1[1];
        //level won function 
    if (blueLoc[1] <= 40 && purpleLoc[1] <= 40 && redLoc[1] <= 40) {
        foundAll2 = true;
    } 
    if (foundAll2 === true) {
        fill (255, 0, 255, c2[1]);
        textFont (f, 25);
        text ("STAGE COMPLETE!", 200, Tey2[0]);
        rect (80, 200, 240, 5);
        text ("HIT ANY KEY", 200, Tey2[1]);
        text ("FOR NEXT LEVEL", 200, Tey2[1] + 20);
        if (Tey2[0] <= 180) {
            Tey2[0] += 5;
        }
        if (Tey2[1] >= 220) {
            Tey2[1] -= 5;
        }
        c2[1] += ch2[1];
        if (c2[1] >= 300 || c2[1] <= 20) {
            ch2[1] = -ch2[1];
        }
        stroke (255, 0, 255);
        var cirX2 = 200 + 150 * sin (ang2);
        var cirY2 = 200 + 100 * cos (ang2);
        var cirX22 = 200 + 150 * cos (ang2);
        var cirY22 = 200 + 100 * sin (ang2);
        ellipse (cirX2, cirY2, 20, 20);
        ellipse (cirY2, cirX2, 20, 20);
        ellipse (cirX22, cirY22, 20, 20);
        ellipse (cirY22, cirX22, 20, 20);
        ang2 += 10;
    }
        

};
//THIRD LEVEL FUNCTION/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
var levelThree = function () {
    
    if (roomState3 === 1) {
        
    //back wall
    stroke (0, 0, 0);
    strokeWeight (1);
    background (45, 79, 166);
    //ceiling
    
    fill (17, 19, 77);
    quad (-100, 0, 60, 50, 340, 50, 500, 0);
    //floor
    fill (29, 34, 143);
    quad (-50, 400, 60, 320, 340, 320, 450, 400);
    //left wall
    fill (50, 93, 179);
    quad (-100, 0, 60, 50, 60, 320, -50, 400);
    //right wall
    quad (500, 0, 340, 50, 340, 320, 450, 400);
    //silhouettes
    //ball silhouettes
fill (0, 0, 255, 150);
ellipse (85, 28, 25, 25);
fill (150, 0, 255, 100); 
ellipse (145, 25, 25, 25);

fill (255, 255, 255, 100);
ellipse (90, 23, 5, 8);
fill (255, 255, 255, 100);
ellipse (150, 20, 5, 8);    
            //message
            textAlign (CENTER, CENTER);
            if (mouseX >= 20 && mouseX <= 220 && mouseY >= 10 && mouseY <= 60 && roomState3 === 1) {
                fill (255, 255, 255);
            textFont (f, 12);
            text ("It seems there are only\n two balls in this area.", 120, 50);
            }
            
    //hole under trapdoor
    fill (0, 0, 0);
    quad (90, 330, 130, 330, 160, 360, 60, 360);
    //ladder
    fill (77, 63, 8);
    rect (95, 340, 26, 5, 5);
    rect (95, 350, 26, 5, 5);
    rect (95, 336, 5, 24, 5);
    rect (120, 336, 5, 24, 4);
    fill (0, 0, 0, 100);
    quad (90, 330, 130, 330, 160, 360, 60, 360);
    //trapdoor
    stroke (0, 0, 0);
    strokeWeight (1);
    fill (54, 45, 9);
    quad (90, 330, 130, 330, 160, y3[1], 60, y3[1]);
    line (100, 330, 80, y3[1]);
    line (108, 330, 100, y3[1]);
    line (116, 330, 120, y3[1]);
    line (124, 330, 140, y3[1]);
    strokeWeight (3);
    line (100, y3[1] - 5, 120, y3[1] - 5);
    line (110, y3[1], 110, y3[1] - 5);
    
    //rug
    strokeWeight (1);
    fill (255, 255, 255);
    quad (80, y3[0], 150, y3[0], 195, y3[0] + 40, 35, y3[0] + 40); 
    fill (0, 0, 255);
    quad (82, y3[0] + 2, 148, y3[0] + 2, 189, y3[0] + 38, 41, y3[0] + 38);
    fill (0, 153, 255);
    quad (85, y3[0] + 6, 144, y3[0] + 6, 175, y3[0] + 33, 56, y3[0] + 33);
    fill (0, 0, 0, 150);
    quad (82, y3[0] + 2, 148, y3[0] + 2, 189, y3[0] + 38, 41, y3[0] + 38);
    //cabinet
    fill (30, 85, 212);
    rect (220, 240, 140, 100);
    noStroke ();
    
    fill (38, 49, 204);
    rect (220, 285, 100, 7);
    fill (143, 150, 255);
    rect (220, 282, 100, 3);
    stroke (255, 255, 255);
    line (220, 285, 280, 285);
    
    noStroke ();
    fill (0, 0, 0, 150);
    rect (220, 292, 80, 10);
    rect (220, 240, 80, 10);
    
    fill (143, 150, 255);
    rect (220, 325, 60, 10);
    fill (0, 22, 168);
    rect (220, 323, 60, 2);
    noFill ();
    stroke (16, 5, 163);
    strokeWeight (5);
    rect (218, 238, 140, 100);
    stroke (0, 0, 0);
    strokeWeight (1);
    rect (216, 236, 144, 105);
    fill (0, 7, 84);
    quad (216, 236, 216, 342, 205, 330, 205, 234);
    fill (134, 127, 227);
    quad (216, 236, 205, 234, 350, 234, 360, 236);
    stroke (184, 184, 184);
    strokeWeight (2);
    line (216, 237, 216, 338);
    line (217, 237, 355, 237);
    line (222, 336, 354, 336);
    line (355, 334, 355, 242);
    
    //purple ball
    fill (150, 0, 255);
    noStroke ();
    ellipse (x3[4], y3[6], 25, 25);
    fill (255, 255, 255);
    ellipse (x3[4] + 5, y3[6] - 5, 5, 8);
    //
    strokeWeight (1);
    stroke (0, 0, 0);
    fill (134, 127, 227);
    line (221, 240, 355, 240);
    rect (x3[0], 241, 66, 94);
    fill (122, 116, 214);
    rect (286, 241, 67, 94);
    fill (87, 95, 230);
    noStroke ();
    rect (x3[0] + 3, 278, 11, 24, 5);
    rect (338, 278, 11, 24, 5);
    fill (0, 0, 255);
    rect (x3[0] + 5, 280, 7, 20, 5);
    rect (340, 280, 7, 20, 5);
    fill (0, 0, 0);
    ellipse (x3[0] + 8, 288, 5, 5);
    triangle (x3[0] + 8, 288, x3[0] + 10, 294, x3[0] + 6,  294);
    
        //behind poster
        fill (4, 0, 128);
        rect (120, 100, 30, 20);
        fill (0, 85, 255);
        quad (120, 100, 120, 120, 115, 125, 115, 100);
        quad (150, 100, 150, 120, 155, 125, 155, 100);
        fill (0, 0, 82);
        quad (120, 120, 150, 120, 155, 125, 115, 125);
        stroke (3, 0, 84);
        line (115, 100, 155, 100);
        line (115, 101, 155, 101);
            //key
            noFill ();
            stroke (255, 255, 0);
            strokeWeight (2);
            ellipse (x3[1], y3[3], 5, 5);
            noStroke();
            fill (255, 255, 0);
            rect (x3[1] + 3, y3[3] - 1, 9, 2);
            rect (x3[1] + 7, y3[3] - 1, 2, 5);
            rect (x3[1] + 10, y3[3] - 1, 2, 5);
            strokeWeight (1);
            noStroke ();
    //poster
    fill (0, 5, 107);
    rect (100, y3[2], 70, 200 - y3[2]);
    fill (0, 123, 168);
    rect (108, y3[2] + 8, 54, 184 - y3[2], 2);
    fill (181, 187, 255);
    rect (98,  y3[2], 74, y3[2] - 90, 2);
    fill (0, 0, 0, 50);
    rect (100, y3[2] + 10 + y3[2] - 100, 70, 8); 
        //behind grate
        fill (0, 0, 0);
        quad (240, 20, 370, 20, 330, 45, 280, 45);
        fill (13, 18, 107);
        triangle (280, 45, 280, 20, 240, 20);
        triangle (330, 45, 330, 20, 370, 20);
            //blue ball
            fill (0, 0, 255);
            ellipse (x3[6], y3[9], 25, 25);
            fill (255, 255, 255);
            ellipse (x3[6] + 5, y3[9] - 5, 5, 8);
                //cover it up
                fill (17, 19, 77);
                rect (295, 45, 30, 4);
        
    //grate
    fill (92, 92, 92);
    quad (240, y3[8], 370, y3[8], 330, y3[8] + 25, 280, y3[8] + 25);
    fill (0, 0, 0);
    quad (255, y3[8] + 5, 355, y3[8] + 5, 345, y3[8] + 10, 265, y3[8] + 10);
    quad (270, y3[8] + 15, 340, y3[8] + 15, 330, y3[8] + 20, 280, y3[8] + 20);
    fill (51, 51, 51);
    ellipse (252, y3[8] + 3, 10, 5);
    ellipse (358, y3[8] + 3, 10, 5);
    
    //circuit box
    fill (31, 31, 66);
    quad (10, 150, 40, 155, 40, 200, 10, 210);
    fill (2, 1, 31);
    rect (6, 150, 4, 60);
    fill (0, 14, 94);
    quad (14, 154, 37, 158, 37, 197, 14, 205);
    fill (255, 255, 0);
    triangle (22, 165, 30, 167, 22, 185);
    triangle (26, 173, 34, 175, 26, 193);
    //light bulb
    noStroke ();
    fill (255, 255, 0, c3[2]);
    ellipse (25, 140, 20, 16);
    fill (31, 31, 66);
    rect (22, 148, 5, 7, 5);
    stroke (31, 31, 36);
    line (24, 140, 24, 150);
            //if circuit box is on
            if (done3[0] === true) {
                c3[2] = 255;
            }
            
    //MOVE THINGS (NOT MOUSE CLICKED)
    //move rug
    if (y3[0] <= 370) {
        y3[0] += speed3[0];
    }
    //move trapdoor open
    if (y3[1] >= 300) {
        y3[1] += speed3[1];
    }
    //move cabinet open
    if (x3[0] <= 270) {
        x3[0] += speed3[2];
    }
    //move poster
    if (y3[2] <= 130) {
        y3[2] += speed3[3];
    }
    //hold key
    if (done3[4] === true) {
        y3[3] = mouseY;
        x3[1] = mouseX;
    }
    //drop key once done
    if (done3[5] === true) {
        y3[3] = 360;
        x3[1] = 250;
    }
    //drop screwdriver once done
    if (y3[8] >= 300) {
        done3[9] = false;
        y3[7] = 390;
    }
    
    
    //move purple ball
    if (y3[6] >= 30) {
        x3[4] += speed3[8];
        y3[6] += speed3[9];
    }
    //move grate
    if(y3[8] <= 350) {
        y3[8] += speed3[10];
    } 
    //move blue ball
    if (y3[9] >= 28) {
        y3[9] += speed3[11];
        x3[6] += speed3[12];
    }
    
    ////DEFINE OVERS/////////
        //rug
    if (mouseX >= 80 && mouseX <= 190 && mouseY >= y3[0] && mouseY <= y3[0] + 40 && roomState3 === 1 && on3[0] === false) {
        over3[0] = true;
    } else {
        over3[0] = false;
    }
        //trapdoor
    if (mouseX >= 60 && mouseX <= 160 && mouseY >= 330 && mouseY <= y3[1] && roomState3 === 1 && done3[1] === true && on3[0] === false) {
        over3[1] = true;
    } else {
        over3[1] = false;
    }
    //cabinet door 
    if (mouseX >= 220 && mouseX <= 360 && mouseY >= 240 && mouseY <= 340 && roomState3 === 1 && on3[0] === false) {
        over3[3] = true;
    } else {
        over3[3] = false;
    }

    //open trapdoor
    if (mouseX >= 60 && mouseX <= 160 && mouseY >= 330 && mouseY <= 360 && roomState3 === 1 && done3[2] === true && on3[0] === false) {
        over3[2] = true;
    } else {
        over3[2] = false;
    }
    //over circuit box
    if (mouseX >= 10 && mouseX <= 40 && mouseY >= 150 && mouseY <= 210 && done3[0] === false && roomState3 === 1 && on3[0] === false) {
        over3[4] = true;
    } else {
        over3[4] = false;
    }
    //over back button
    if (mouseX >= 230 && mouseX <= 310 && mouseY >= 300 && mouseY <= 340 && on3[0] === true && roomState3 === 1) {
        over3[5] = true;
    } else {
        over3[5] = false;
    }
    //over poster
    if (mouseX >= 100 && mouseX <= 170 && mouseY >= 100 && mouseY <= 200 && roomState3 === 1) {
        over3[7] = true;
    } else {
        over3[7] = false;
    }
    //over key
    if (mouseX >= x3[1] - 3 && mouseX <= x3[1] + 10 && mouseY >= y3[3] - 3 && mouseY <= y3[3] + 3 && done3[3] === true && on3[0] === false) {
        over3[8] = true;
    } else {
        over3[8] = false;
    }
    //over red ball
    if (mouseX >= x3[3] - 12 && mouseX <= x3[3] + 12 && mouseY <= y3[5] - 12 && mouseY <= y3[5] + 12 && roomState3 === 2 && done3[6] === true) {
        over3[9] = true;
    } else {
        over3[9] = false;
    }
    //over purple ball
    if (mouseX >= x3[4] - 12 && mouseX <= x3[4] + 12 && mouseY >= y3[6] - 12 && mouseY <= y3[6] + 12 && roomState3 === 1 && done3[5] === true) {
        over3[9] = true;
    } else {
        over3[9] = false;
    }
    //over grate
    if (mouseX >=  240 && mouseX <= 370 && mouseY >= 20 && mouseY <= 60 && roomState3 === 1 && done3[9] === true) {
        over3[10] = true;
    } else {
        over3[10] = false;
    }
    //over blue ball
    if (mouseX >= x3[6] - 12 && mouseX <= x3[6] + 12 && mouseY >= y3[9] - 12 && mouseY <= y3[9] + 12 && done3[10] === true && roomState3 === 1) {
        over3[11] = true;
    } else {
        over3[11] = false;
    }
    //DISPLAY MESSAGES
    if (over3[2] === true) {
        if (done3[0] === true) {
            fill (255, 255, 255);
        textFont (f, 20);
        text ("Go down?", 115,  260);
        }
        if (done3[0] === false) {
            fill (255, 255, 255);
            textFont (f, 20);
            text ("Ugh, too dark.", 115, 260);
        }
        
    }
    }
    //define "done"
        //rug moved
    if (y3[0] >= 360) {
        done3[1] = true;
    }
        //trapdoor opened
    if (y3[1] <= 299) {
        done3[2] = true;
    }
    //poster moved
    if (y3[3] >= 110) {
        done3[3] = true;
    }
    //cabinet opened
    if (x3[0] >= 265) {
        done3[5] = true;
    }
        //red done
    if (game3[0] === 70 && game3[1] === 170 && game3[2] === 120 && game3[3] === 220) {
        game3[4] = true;
    }
        //blue done
    if (game3[0] === 220 && game3[1] === 70 && game3[2] === 220 && game3[3] === 120) {
        game3[5] = true;
    }
        //green done
    if (game3[0] === 120 && game3[1] === 220 && game3[2] === 170 && game3[3] === 70) {
        game3[6] = true;
    }
        //purple done 
    if (game3[0] === 170 && game3[1] === 120 && game3[2] === 70 && game3[3] === 170) {
        game3[7] = true;
    }
        //all colors done
    if (game3[4] === true && game3[5] === true && game3[6] === true && game3[7] === true) {
        done3[0] = true;
    }
    //grate moved
    if (y3[8] >= 300) {
        done3[10] = true;
    }
    //all found
    if (x3[3] === 47 && y3[5] === 26 && x3[4] === 145 && y3[6] === 26 && x3[6] === 85 && y3[9] === 28) {
        done3[11] = true;
    }  
    
    
   //panel opened 
   if (x3[2] >= 79 && roomState3 === 2) {
       done3[6] = true;
   }
        //circuit box function
        if (on3[0] === true) {
            fill (0, 0, 0, 10);
            rect (0, 0, 400, 400);
            fill (51, 51, 51);
            rect (50, 20, 300, 360);
            fill (11, 11, 61);
            rect (70, 40, 260, 320);
            fill (38, 38, 38);
            quad (50, 20, 50, 380, 40, 370, 40, 30);
            fill (0, 0, 0);
            rect (85, 50, 230, 230, 5);
            fill (255, 255, 255);
            rect (90, 55, 220, 50, 5);
            fill (0, 0, 0);
            rect (94, 59, 220, 220, 5);
           
            
            
            //buttons
            if (game3[4] === false) {
                //red
                noStroke ();
                fill (255, 0, 0);
                rect (105, 75, 40, 40, 5);
                rect (155, 175, 40, 40, 5);
                rect (205, 125, 40, 40, 5);
                rect (255, 225, 40, 40, 5);
            }
            if (game3[5] === false) {
                //blue 
                noStroke();
                fill (0, 0, 255);
                rect (105, 225, 40, 40, 5);
                rect (155, 75, 40, 40, 5);
                rect (205, 225, 40, 40, 5);
                rect (255, 125, 40, 40, 5);
            }
            if (game3[6] === false) {
                //green
                noStroke ();
                fill (0, 255, 0);
                rect (105, 125, 40, 40, 5);
                rect (155, 225, 40, 40, 5);
                rect (205, 175, 40, 40, 5);
                rect (255, 75, 40, 40, 5);
            }
            if (game3[7] === false) {
                //purple
                noStroke ();
                fill (255, 0, 255);
                rect (105, 175, 40, 40, 5);
                rect (155, 125, 40, 40, 5);
                rect (205, 75, 40, 40, 5);
                rect (255, 175, 40, 40, 5);
            }
            //highlights
            if (done3[0] === false) {
            noFill ();
            stroke (255, 255, 255);
            strokeWeight (5);
            ellipse (125, game3[0] + 25, 30, 30);
            ellipse (175, game3[1] + 25, 30, 30);
            ellipse (225, game3[2] + 25, 30, 30);
            ellipse (275, game3[3] + 25, 30, 30); 
            }
            //back button
            noStroke ();
            fill (61, 61, 61);
            rect (228, 298, 80, 40, 5);
            fill (87, 87, 87);
            rect (230, 300, 80, 40, 5);
            fill (31, 29, 29);
            rect (240, 311, 55, 5, 5);
            rect (250, 324, 45, 5, 5);
            noFill ();
            stroke (31, 29, 29);
            strokeWeight (5);
            bezier (295, 314, 300, 315, 300, 325, 295, 326);
            fill (31, 29, 29);
            noStroke ();
            triangle (240, 325, 252, 317, 252, 335);
            stroke (0, 0, 0);
            strokeWeight (1);
            fill (0, 0, 0);
            textFont (f, 10);
            textAlign (CENTER, CENTER);
            text ("BACK", 270, 320);
            //text box
        fill (0, 0, 0);
        rect (80, 290, 140, 55, 5);
        fill (222, 222, 222);
        rect (83, 293, 133, 40, 5);
        fill (0, 0, 0);
        rect (86, 296, 135, 40, 5);
        fill (0, c3[0], 0);
        textFont (f, 20);
        textAlign (CENTER, CENTER);
        if (done3[0] === false) {
        text ("SOLVE", 150, 317);
        }
        if (done3[0] === true) {
            fill (0, c3[0], 0);
            text ("WELL DONE!", 155, 317);
            textSize (40);
            text ("GOOD\nJOB", 200, 160);
        }
        c3[0] += c3[1];
        if (c3[0] >= 300 || c3[0] <= 0) {
            c3[1] = -c3[1];} 
        }
       
    if (roomState3 === 2) {
        background (143, 143, 143);
        stroke (0, 0, 0);
        fill (122, 122, 122);
        quad (0, 0, 100, 0, 100, 320, 0, 400);
        fill (71, 71, 71);
        quad (0, 400, 100, 320, 400, 320, 400, 400);
            //cobweb in corner
        stroke (240, 240, 240);
        noFill ();
        bezier (80, 310, 90, 325, 100, 330, 115, 335);
        bezier (120, 305, 110, 325, 115, 330, 115, 335);
        bezier (80, 310, 90, 315, 100, 315, 120, 305);
        bezier (90, 322, 100, 325, 100, 325, 115, 315);
        bezier (101, 330, 100, 325, 100, 335, 114, 328);
        bezier (95, 313, 93, 320, 100, 330, 115, 335);
        bezier (110, 310, 103, 320, 103, 330, 115, 335);
        //painting on wall
        noStroke ();
        fill (77, 63, 5);
        quad (10, 50, 90, 40, 90, 200, 10, 240);
        fill (82, 117, 255);
        quad (20, 60, 82, 50, 80, 195, 20, 225);
        fill (94, 219, 103);
        arc (40, 215, 40, 80, -193, -14);
        arc (60, 205, 50, 40, -210, -31);
        fill (250, 189, 5);
        arc (82, 50, 70, 70, 92, 172);
        //painting on ground
        fill (0, 0, 0, 200);
        quad (240, 250, 220, 340, 210, 340, 215, 320);
        fill(66, 54, 4);
        stroke (0, 0, 0);
        quad (240, 250, 340, 250, 360, 340, 220, 340);
        ellipse (240, 250, 20, 15);
        ellipse (340, 250, 20, 15);
        ellipse (360, 340, 20, 15);
        ellipse (220, 340, 20, 15);
        noStroke ();
        quad (241, 251, 339, 251, 359, 339, 221, 339);
        fill (99, 19, 153);
        quad (251, 261, 329, 261, 345, 329, 235, 329);
        fill (255, 0, 0);
        ellipse (280, 280, 50, 20);
        fill (9, 0, 255);
        ellipse (310, 300, 40, 20);
        fill (0, 255, 0);
        ellipse (270, 315, 50, 18);
        //ladder
        noStroke ();
        fill (0, 0, 0, 20);
        rect (120, -10, 70, 180, 5);
         fill (82, 76, 12);
            rect (120, -10, 8, 180, 5);
            rect (180, -10, 8, 180, 5);
            rect (120, 10, 65, 5, 5);
            rect (120, 50, 65, 5, 5);
            rect (120, 90, 65, 5, 5);
            rect (120, 130, 65, 5, 5);
            
            //light
            noStroke ();
            fill (69, 69, 82);
            quad (200, -20, 380, -2, 420, 20, 160, 20);
            fill (117, 117, 117);
            quad (160, 20, 420, 20, 380, 30, 200, 30);
            fill (47, 47, 79);
            quad (180, 22, 395, 22, 375, 28, 205, 28);
            fill (255, 255, 120);
            rect (210, 20, 160, 10, 5);
            fill (255, 255, 255);
            rect (220, 22, 140, 5, 5);
            fill (117);
            rect (200, 20, 180, 2);
            fill (255, 255, 0, random (70, 100));
            quad (210, 22, 370, 22, 380, 350, 200, 350);
            arc (290, 350, 180, 50, 0, 180);
            
           //red ball silhouette
        fill (255, 0, 0, 100);
ellipse (47, 26, 25, 25);
fill (255, 255, 255, 100);
ellipse (52, 21, 5, 8);
                //message
                if (mouseX >= 10 && mouseX <= 70 && mouseY >= 10 && mouseY <= 70) {
                textFont (f,12);
                fill (255, 255, 255);
                text ("There's the\n third.", 45, 50);
                }
            //trapdoor exit arrow
            fill (0, 0, 0);
            rect (90, y3[4], 20, 54, 5);
            fill (0, 0, 0);
            triangle (100, y3[4] - 21, 120, y3[4] + 4, 80, y3[4] + 4);
            fill (255, 255, 255);
            rect (94, y3[4] + 9, 5, 42, 5);
            //move arrow 
            y3[4] += speed3[4];
            if (y3[4] <= 25 || y3[4] >= 40) {
                speed3[4] = -speed3[4];
            }
            //move panel
            if (x3[2] <= 80) {
            x3[2] += speed3[5];}
            //inside panel
            fill (0, 0, 0);
            quad (5, 300, 50, 280, 50, 350, 5, 385);
            fill (138, 138, 138);
            triangle (50, 350, 5, 385, 5, 350);
            fill (255, 255, 255);
            rect (5, 346, 45, 4);
            //red ball
            fill (255, 0, 0);
            ellipse (x3[3], y3[5], 25, 25);
            fill (255, 255, 255);
            ellipse (x3[3] + 5, y3[5] - 5, 5, 8);
            //move red ball
    if (y3[5] >= 35) {
    x3[3] += speed3[6];
    y3[5] += speed3[7];
    }
            //door
            fill (133);
            quad (x3[2], 299, 50, 279, 50, 351, x3[2], 386);
            
            
    }   
        
//draw the screwdriver in both rooms since it needs to switch between, so draw it outside the "room if statements"
        noStroke ();
        fill (173, 173, 173);
        rect (x3[5], y3[7], 8, 5);
        quad (x3[5] + 8, y3[7], x3[5], y3[7] + 5, x3[5] + 13, y3[7] + 4, x3[5] + 13, y3[7] + 1);
        rect (x3[5] + 13, y3[7] + 1, 10, 3);
        fill (31, 31, 31);
        rect (x3[5] + 22, y3[7] - 1, 18, 7, 3);
        //move screwdriver
        if (done3[9] === true) {
            x3[5] = mouseX - 20;
            y3[7] = mouseY - 5;
        }
    ///cover up screwdriver in first room 
        if (roomState3 === 1) {
            fill (29, 34, 143);
            rect (356, 365, 46, 20);
        }
        noStroke ();
            fill (255, 255, 255, c1[0]);
            rect (0, 0, 400, 400);
            c1[0] += c1[1];
        //game won function
    if (x3[3] === 47 && y3[5] === 26 && x3[4] === 145 && y3[6] === 26 && x3[6] === 85 && y3[9] >= 27 && y3[9] <= 29 )
    {   textFont (f, 20);    
        textSize (c3[5]);
    fill (0, 255, 0, c3[3]);
        text ("STAGE COMPLETE", 200, y3[10]);
        text ("HIT ANY KEY", 200, y3[11]);
        text ("FOR NEXT LEVEL!!", 195, y3[11] + 25);
        if (y3[10] <= 180) {
            y3[10] += speed3[13];
        }
        if (y3[10] >= 160 && c3[5] <= 30) {
            c3[5] += 2;
        }
        if (y3[11] >= 250) {
            y3[11] -= speed3[14];
        }
        c3[3] += c3[4];
        if (c3[3] >= 260 || c3[3] <= 5) {
            c3[4] = -c3[4];
        }
        noFill ();
        stroke (0, 255, 0, c3[3]);
        strokeWeight (2);
        if (roomState3 === 2) {
        ellipse (x3[3], y3[5], 30, 30);}
        if (roomState3 === 1) {
            ellipse (x3[4], y3[6], 30, 30);
            ellipse (x3[6], y3[9], 30, 30);
        }
        fill (0, 255, 0, c3[3]);
        rect (x3[7], 100, 15, 15);
        rect (x3[7]- 20, 102, 10, 10);
        rect (x3[7] - 40, 102, 10, 10);
        rect (x3[7] - 55, 105, 5, 5);
        rect (x3[7] - 70, 105, 5, 5);
        rect (x3[7] - 90, 102, 10, 10);
        rect (x3[7] - 110, 102, 10, 10);
        rect (x3[7] - 135, 100, 15, 15);
        rect (x3[8], 340, 15, 15);
        rect (x3[8]- 20, 342, 10, 10);
        rect (x3[8] - 40, 342, 10, 10);
        rect (x3[8] - 55, 345, 5, 5);
        rect (x3[8] - 70, 345, 5, 5);
        rect (x3[8] - 90, 342, 10, 10);
        rect (x3[8] - 110,342, 10, 10);
        rect (x3[8] - 135, 340, 15, 15);
        x3[7] += 5;
        x3[8] -= 5;
        if (x3[7] >= 540) {
            x3[7] = -10;
        }
        if (x3[8] <= -10) {
            x3[8] = 545;
        }
        game3[8] = true;
    }
};
            
var levelFour = function () {
    background (255, 255, 255);
    noStroke ();
    //ceiling
    fill (97, 10, 97);
    rect (0, 0, 400, 31);
    quad (0, 30, 0, 80, 150, 80, 210, 30);
    fill (100, 2, 115);
    arc (0, 0, 505, 90, 0, 90);
    fill (193, 38, 201);
    arc (0, 0, 350, 70, 0, 90);
    fill (221, 102, 227);
    arc (0, 0, 140, 50, 0, 90);
    //left small wall
    fill (95, 0, 133);
    noStroke ();
    rect (0, 80, 150, 200);
    fill (111, 0, 163);
    arc (150, 80, 433, 302, 91, 179);
    fill (133, 0, 199);
    arc (150, 80, 310, 200, 91, 179);
    fill (157, 0, 235);
    arc (150, 80, 112, 128, 91, 179);
    fill (0, 0, 0, 100);
    rect (140, 87, 10, 200);
    rect (0, 80, 200, 7);
    //middle wall
    fill (112, 0, 181);
    quad (150, 80, 150, 280, 210, 340, 210, 30);
    fill (51, 0, 77, 250);
    triangle (150, 80, 180, 310, 150, 280);
    fill (68, 0, 107, 150);
    quad (150, 80, 210, 200, 210, 340, 150, 280);
    triangle (150, 80, 174, 61, 210, 200);
    //front wall
    fill (89, 0, 145);
    rect (210, 30, 190, 310);
    fill (129, 0, 194);
    rect (210, 30, 190, 180);
    arc (400, 210, 380, 169, 91, 180);
    fill (139, 0, 209);
    arc (400, 30, 340, 351, 91, 180);
    fill (191, 0, 255);
    arc (400, 30, 215, 200, 91, 180);
    //silhouettes
    fill (255, 0, 0, 150);
    ellipse (75, 25, 25, 25);
    fill (0, 0, 255, 150);
    ellipse (128, 25, 25, 25);
    fill (150, 0, 255, 150);
    ellipse (178, 25, 25, 25);
    fill (255, 255, 255, 150);
    ellipse (80, 20, 5, 8);
    ellipse (133, 20, 5, 8);
    ellipse (183, 20, 5, 8);
        //projection
        if (on4[1] === true) {
            fill (255, 255, 0, c4[0]);
            c4[0] = random (40, 150);
            quad (130, 82, 130, 105, 60, 200, 60, 100);
            arc (60, 150, 100, 100, -269, -90);
            ellipse (60, 150, 100, 100);
            bezier (60, 200, 95, 198, 116, 171, 108, 135);
            resetMatrix ();
            fill (61, 0, 61, random (100, 150));
            textSize (20);
            textAlign (CENTER, CENTER);
            textFont (f4, 20);
            text (game4[3], 40, 150);
            text (game4[4], 60, 150);
            text (game4[5], 80, 150);
        }
    //projector
    fill (0, 0, 94);
    ellipse (147, 46, 30, 8);
    fill (20, 75, 168);
    ellipse (147, 48, 28, 8);
    fill (0, 0, 94);
    ellipse (147, 50, 15, 5);
    fill (9, 13, 31);
    rect (142, 50, 10, 30, 5);
    fill (80, 90, 143);
    rect (144, 50, 3, 30);
    fill (144, 213, 245);
    arc (130, 93, 25, 25, -180, 0);
    fill (26, 39, 128);
    arc (130, 93, 25, 25, 0, 180);
    fill (67, 114, 209);
    ellipse (130, 92, 25, 20);
    fill (20, 116, 201);
    rect (150, 65, 25, 30);
    fill (61, 185, 219);
    triangle (150, 65, 175, 65, 150, 95);
    fill (45, 153, 189);
    rect (153, 68, 20, 24);
    fill (0, 0, 0);
    ellipse (164, 81, 11, 10);
    fill (20, 116, 201);
    ellipse (164, 79, 12, 12);
    fill (39, 152, 245);
    ellipse (164, 78, 10, 10);
    fill (115, 236, 255);
    ellipse (164, 77, 7, 5);
    fill (71, 65, 250);
    quad (150, 65, 150, 95, 125, 100, 125, 80);
    fill (171, 192, 255);
    triangle (150, 65, 125, 100, 125, 80);
    fill (27, 25, 138);
    quad (147, 69, 147, 93, 127, 97, 127, 81);
    fill (0, 0, 0);
    ellipse (142, 83, 5, 15);
    ellipse (131, 87, 4, 12);
    fill (43, 64, 148);
    quad (175, 95, 150, 95, 125, 100, 150, 100); 
    noFill ();
    strokeWeight (3);
    stroke (0, 0, 0);
    bezier (140, 100, 142, 110, 160, 110, 160, 98);
    noStroke ();
        if (on4[1] === true) {
            fill (255, 255, 0, random (150, 250));
            ellipse (164, 79, 11, 11);
        }
    //baseboards
    fill (237, 138, 255);
    rect (0, 282, 148, 8);
    fill (235, 175, 123);
    quad (0, 280, 0, 282, 148, 282, 150, 280);
    fill (162, 0, 255);
    quad (148, 282, 148, 290, 208, 350, 208, 342);
    fill (226, 143, 247);
    quad (148, 282, 150, 280, 210, 340, 208, 342);
    quad (210, 340, 208, 342, 400, 342, 400, 340);
    fill (199, 56, 235);
    rect (208, 342, 192, 8);
        //secret compartment
        fill (47, 5, 61);
        quad (208, 350, 240, 380, 330, 380, 290, 350);
        fill (116, 72, 138);
        quad (230, 370, 240, 380, 305, 380, 290, 370);
        fill (86, 0, 107);
        quad (290, 350, 330, 380, 305, 380, 290, 370);
            //purple ball
            fill (150, 0, 255);
            ellipse (x4[3], y4[3], 25, 25);
            fill (255, 255, 255);
            ellipse (x4[3] + 5, y4[3] - 5, 5, 8);
    //floor
    fill (0, 0, 0);
    quad (0, 290, 45, 290, 50, 300, 0, 300);
    quad (100, 290, 148, 290, 158, 300, 108, 300);
    quad (50, 300, 60, 320, 125, 320, 108, 300);
    quad (60, 320, 70, 340, 0, 340, 0, 320);
    quad (125, 320, 140, 340, 198, 340, 178, 320);
    quad (70, 340, 140, 340, 170, 380, 90, 380);
    triangle (0, 365, 5, 380, 0, 380);
    quad (5, 380, 90, 380, 100, 400, 10, 400);
    quad (208, 350, 240, y4[0], 330, y4[0], 290, 350);
    quad (170, 380, 240, 380, 260, 400, 185, 400);
    quad (330, 380, 360, 400, 400, 400, 400, 380); 
    triangle (360, 350, 410, 380, 400, 350);
    fill (0, 0, 0, 100);
    quad (0, 290, 0, 320, 208, 350, 148, 290);
    //highlights on floor
    if (game4[6] === true) {
        fill (255, 0, 0, c4[1]);
        quad (0, 300, 50, 300, 60, 320, 0, 320);
    }
    if (game4[7] === true) {
         fill (255, 0, 0, c4[1]);
         quad (50, 300, 60, 320, 125, 320, 108, 300);
    }
    if (game4[8] === true) {
         fill (255, 0, 0, c4[1]);
         quad (108, 300, 125, 320, 178, 320, 158, 300);
    }
    if (game4[9] === true) {
         fill (255, 0, 0, c4[1]);
         quad (60, 320, 70, 340, 140, 340, 125, 320);
    }
    if (game4[10] === true) {
         fill (255, 0, 0, c4[1]);
         quad (70, 340, 90, 380, 170, 380, 140, 340);
    }
    if (game4[11] === true) {
         fill (255, 0, 0, c4[1]);
         quad (90, 380, 100, 400, 185, 400, 170, 380);
    }
    c4[1] += c4[2];
    if (c4[1] >= 300 || c4[1] <= 0) {
        c4[2] = -c4[2];
    }
    noFill();
        //behind cabinet
        fill (109, 57, 168);
        quad (299, 160, 380, 160, 360, 150, 299, 150);
        fill (89, 0, 173);
        quad (380, 160, 360, 150, 360, 100, 380, 100);
        fill (48, 11, 79);
        rect (299, 100, 61, 50);
            //blue ball
            fill (0, 0, 255);
            ellipse (x4[2], y4[2], 25, 25);
            fill (255, 255, 255);
            ellipse (x4[2] + 5, y4[2] - 5, 5, 8);
    //cabinet
    fill (247, 198, 247);
    rect (x4[0], 100, 80, 60);
    fill (0, 0, 0);
    triangle (x4[0], 160, x4[0] + 80, 160, x4[0] + 80, 100);
    quad (x4[0], 100, x4[0] - 5, 105, x4[0] - 5, 161, x4[0], 160);
    quad (x4[0] - 5, 161, x4[0], 160, x4[0] + 80, 160, x4[0] + 75, 161);
    fill (119, 19, 128);
    rect (x4[0] + 5, 105, 70, 50);
    fill (0, 0, 0);
    rect (x4[0] + 9, 109, 62, 42);
    fill (221, 135, 240);
    triangle (x4[0] + 10, 151, x4[0] + 71, 151, x4[0] + 71, 109);
    fill (95, 14, 102);
    rect (x4[0] + 12, 112, 55, 36);
        //lock
        fill (60, 11, 92);
        rect (x4[0] + 30, 125, 20, 11, 2);
        fill (0, 0, 0);
        rect (x4[0] + 32, 127, 4, 7, 5);
        rect (x4[0] + 38, 127, 4, 7, 5);
        rect (x4[0] + 44, 127, 4, 7, 5);
        fill (255, 255, 255);
        rect (x4[0] + 34, 128, 1, 3, 5);
        rect (x4[0] + 40, 128, 1, 3, 5);
        rect (x4[0] + 46, 128, 1, 3, 5); 
        
        
        //cabinet function
        if (on4 [0] === true) {
            fill (0, 0, 0, 100);
            rect (0, 0, 400, 400);
            fill (241, 184, 255);
            rect (40, 60, 320, 280);
            fill (0, 0, 0);
            triangle (40, 340, 360, 340, 360, 60);
            fill (126, 32, 158);
            rect (60, 80, 280, 240);
            fill (0, 0, 0);
            rect (80, 100, 240, 200);
            fill (252, 189, 255);
            triangle (80, 300, 320, 300, 320, 100);
            fill (105, 22, 135);
            rect (95, 115, 210, 170);
            fill (85, 15, 102);
            rect (130, 160, 140, 80, 5);
            fill (0, 0, 0);
            rect (140, 170, 30, 60, 5);
            rect (185, 170, 30, 60, 5);
            rect (230, 170, 30, 60, 5);
            fill (255, 255, 0);
            textAlign (CENTER, CENTER);
            textFont (f4, 40);
            text (game4[0], 155, 200);
            text (game4[1], 200, 200);
            text (game4[2], 245, 200);
            fill (14, 4, 20);
            rect (100, 350, 200, 40);
            fill (204, 160, 222);
            rect (100, 350, 190, 30);
            triangle (100, 380, 100, 390, 110, 380);
            triangle (290, 350, 290, 360, 300, 350);
            fill (126, 16, 163);
            rect (110, 360, 180, 20);
            fill (255, 255, 255);
            textFont (f4, 20);
            textAlign (CENTER,CENTER);
            text ("BACK", 200, 369);
            
        }
        //display red ball
        if (done4[1] === true) {
            
            
            if (on4[0] === false) {
                stroke (255, 255, 0, c4[3]);
            strokeWeight (5);
            noFill ();
            ellipse (75, 250, 60, 40);
            strokeWeight (3);
            ellipse (75, 250, 40, 60);
            fill (255, 0, 0, c4[5]);
            noStroke ();
            ellipse (x4[1], y4[1], 25, 25);
            fill (255, 255, 255, c4[5]);
            ellipse (x4[1] + 5, y4[1] - 5, 5, 8);
            }
            c4[3] += c4[4];
            if (c4[3] >= 400) {
                c4[4] = -5;
            }
            if (c4[4] >= 0) {
            c4[5] += c4[4];}
        }
    //define overs
        //over cabinet
    if (mouseX >= 300 && mouseX <= 380 && mouseY >= 100 && mouseY <= 160 && on4[0] === false && done4[0] === false) {
        over4[0] = true;
    } else {
        over4[0] = false;
    }
    //over buttons
    if (mouseX >= 140 && mouseX <= 170 && mouseY >= 170 && mouseY <= 230 && on4[0] === true) {
        over4[1] = true;
    } else {
        over4[1] = false;
    }
    if (mouseX >= 185 && mouseX <= 215 && mouseY >= 170 && mouseY <= 230 && on4[0] === true) {
        over4[2] = true;
    } else {
        over4[2] = false;
    }
    if (mouseX >= 230 && mouseX <= 260 && mouseY >= 170 && mouseY <= 230 && on4[0] === true) {
        over4[3] = true;
    } else {
        over4[3] = false;
    }
    //over panel
    if (mouseX >= 208 && mouseX <= 330 && mouseY >= 350 && mouseY <= 380 && on4[0] === false) {
        over4[4] = true;
    } else {
        over4[4] = false;
    }
    // over tiles 1-6
        if (mouseX >= 0 && mouseX <= 50 && mouseY >= 300 && mouseY <= 320 && on4[0] === false) {
            over4[5] = true;
        } else {
            over4[5] = false;
        }
        if (mouseX >= 50 && mouseX <= 115 && mouseY >= 300 && mouseY <= 320 && on4[0] === false) {
            over4[6] = true;
        } else {
            over4[6] = false;
        }
        if (mouseX >= 116 && mouseX <= 178 && mouseY >= 300 && mouseY <= 320 && on4[0] === false) {
            over4[7] = true;
        } else {
            over4[7] = false;
        }
        if (mouseX >= 60 && mouseX <= 140 && mouseY >= 320 && mouseY <= 340 && on4[0] === false) {
            over4[8] = true;
        } else {
            over4[8] = false;
        }
        if (mouseX >= 70 && mouseX <= 170 && mouseY >= 340 && mouseY <= 380 && on4[0] === false) {
            over4[9] = true;
        } else {
            over4[9] = false;
        }
        if (mouseX >= 90 && mouseX <= 185 && mouseY >= 380 && mouseY <= 400 && on4[0] === false) {
            over4[10] = true;
        } else {
            over4[10] = false;
        }
        //over projector
        if (mouseX >= 130 && mouseX <= 175 && mouseY >= 65 && mouseY <= 95 && on4[0] === false) {
            over4[11] = true;
        } else {
            over4[11] = false;
        }
        //over back
        if (mouseX >= 100 && mouseX <= 300 && mouseY >= 350 && mouseY <= 390 && on4[0] === true) {
            over4[15] = true;
        } else {
            over4[15] = false;
        }
        //over red ball
        if (mouseX >= x4[1] - 12 && mouseX <= x4[1] + 12 && mouseY >= y4[1] - 12 && mouseY <= y4[1] + 12 && on4[0] === false) {
            over4[13] = true;
        } else {
            over4[13] = false;
        }
        //over blue ball
        if (mouseX >= x4[2] - 12 & mouseX <= x4[2] + 12 && mouseY >= y4[2] - 12 && mouseY <= y4[2] + 12 && on4[0] === false && done4[0] === true) {
            over4[12] = true;
        } else {
            over4[12] = false;
        }
        //over purple ball
        if (mouseX >= x4[3] - 12 && mouseX <= x4[3] + 12 && mouseY >= y4[3] - 12 && mouseY <= y4[3] + 12 && on4[0] === false && y4[0] <= 340) {
            over4[14] = true;
        } else {
            over4[14] = false;
        }noStroke ();
            fill (255, 255, 255, c1[0]);
            rect (0, 0, 400, 400);
            c1[0] += c1[1];
    //DO THINGS (NOT MOUSE CLICKED)
        //move panel
        if (y4[0] >= 310) {
            y4[0] += speed4[0];
        }
        //move safe/cabinet
        if (x4[0] >= 220) {
            x4[0] += speed4[1];
        }
        //change speed of cabinet
        if (game4[0] === game4[3] && game4[1] === game4[4] && game4[2] === game4[5]) {
            speed4[1] = -1;
            on4[0] = false;
            done4[0] = true;
        }
        //move red
        if (y4[1] >= 30) {
            y4[1] += speed4[2];
            x4[1] += speed4[3];
        }
        //move blue 
        if (y4[2] >= 30) {
            y4[2] += speed4[4];
            x4[2] += speed4[5];
        }
        //move purple
        if (y4[3] >= 30) {
            y4[3] += speed4[6];
            x4[3] += speed4[7];
        }
        
//DEFINE DONE  
    
        //tiles turned on
        if (game4[6] === true && game4[7] === true && game4[8] === true && game4[9] === true && game4[10] === true && game4[11] === true) {
            done4[1] = true;
        }
        //game won function
        //silhouettes
    //fill (255, 0, 0, 150);
    //ellipse (75, 25, 25, 25);
   // fill (0, 0, 255, 150);
    //ellipse (128, 25, 25, 25);
    //fill (150, 0, 255, 150);
    //ellipse (178, 25, 25, 25);
    //fill (255, 255, 255, 150);
    //ellipse (80, 20, 5, 8);
    //ellipse (133, 20, 5, 8);
    //ellipse (183, 20, 5, 8);
    if (x4[1] === 75 && x4[2] === 128 && x4[3] === 178 && y4[1] === 25) {
            var sin4 = 200 + game4[12]/10 * sin (game4[12]);
            var cos4 = 200 + game4[12]/10 * cos (game4[12]);
            game4[12] += 10;
            textAlign (CENTER, CENTER);
            fill (255, 255, 0);
            textFont (f4, 30);
            text ("STAGE COMPLETE!", sin4, cos4 - 20);
            fill (0, 255, 255);
            text ("MORE LEVELS\nCOMING SOON!", sin4, cos4 + 30);
            if (game4[12] >= 2800) {
                game4[12] = 0;
            }
        }
};
            

            var draw = function() {
            if (gameState === 0) {
            startMenu ();}
             if (gameState === 1) {
                 levelOne ();
             }
             if (gameState === 2) {
                levelTwo ();
             }
             if (gameState === 3) {
                 levelThree ();
             }
             if (gameState === 4) {
                 levelFour ();
             }

             ///all the mouseClicked functions

            mouseClicked = function () {
                //START MENU
                if (mouseX >= 80 && mouseX <= 195 && mouseY >= 120 && mouseY <= 235 && gameState === 0 && foundAll === false) {
            tS[0] = -85;
            tS[1] = -125;
            sS[2] = 0.5;
            sS[3] = 0.5;
            cS[13] = 10;
            cS[15] = 10;
        }
        if (mouseX >= 205 && mouseX <= 320 && mouseY >= 120 && mouseY <= 235 && gameState === 0) {
            tS[0] = -210; tS[1] = -125;
            sS[2] = 0.5;
            sS[3] = 0.5;
            cS[13] = 10;
            cS[15] = 10;
        }
        if (mouseX >= 80 && mouseX <= 195 && mouseY >= 240 && mouseY <= 355 && gameState === 0) {
            tS[0] = -85; tS[1] = -245;
            sS[2] = 0.5;
            sS[3] = 0.5;
            cS[13] = 10;
            cS[15] = 10;
        }
        if (mouseX >= 205 && mouseX <= 320 && mouseY >= 240 && mouseY <= 355 && gameState === 0) {
            tS[0] = -210; tS[1] = -245;
            sS[2] = 0.5; sS[3] = 0.5;
            cS[13] = 10;
            cS[15] = 10;
        }
    
                //next level
                if (overNextLevel[0] === true) {
                    gameState = 2;
                }
                //move cabinet
                if (overCabinet === true) {

                    cabSpeed = 2;

                    cabinetMoved = true;

                }

                

                //move switch

                if (overSwitch === true) {

                    switchSpeed = 3;

                }

                

                //open elevator

                if (overSwitch === true) {

                    elevatorSpeed = 5;

                    elevatorOpen = true;

                }

                //engage code box

                if (overCodeBox === true) {

                    onCodeBox = true;

                } 

                //move rug

                if (overRug === true) {

                    rugSpeed = 3;

                }

                

                //go back

                if (overBack === true) {

                    onCodeBox = false;

                }

                //pick up blue ball

                if (overBlue === true) {

                    blueYspeed = -10;

                    blueXspeed = -5;

                }

                //pick up red ball

                if (overRed === true) {

                    redYspeed = -10;

                    redXspeed = -10;

                }

                //pick up purple ball

                if (overPurple === true) {

                    purpleXspeed = 0.5;

                    purpleYspeed = -5;

                }

                //switch highlights

                if (overR1 === true) {

                    num1 = 0;

                }

                

                if (overR2 === true) {

                    num2 = 0;

                }

                if (overR3 === true) {

                    num3 = 0;

                }

                if (overR4 === true) {

                    num4 = 0;

                }

                if (overY1 === true) {

                    num1 = 1;

                }

                if (overY2 === true) {

                    num2 = 1;

                }

                if (overY3 === true) {

                    num3 = 1;

                }

                if (overY4 === true) {

                    num4 = 1;

                }

                if (overG1 === true) {

                    num1 = 2;

                }

                if (overG2 === true) {

                    num2 = 2;

                }

                if (overG3 === true){

                    num3 = 2; 

                }

                if (overG4 === true) {

                    num4 = 2;

                }

                if (overB1 === true) {

                    num1 = 3;

                }

                if (overB2 === true) {

                    num2 = 3;

                }

                if (overB3 === true) {

                    num3 = 3;

                }

                if (overB4 === true) {

                    num4 = 3;

                }
/// SECOND LEVEL MOUSE CLICKED ///////////////////////

                if (overPower === true) {

            buttonSpeed = 1;

            tvOn = true;

        }

        if (overTV === true) {

            smashedScreen = true;            

        }        

        if (overHammer === true) {

            hammer = true;

        }

        if (overSign === true) {

            onSign = true;

        }

        if  (overBack2 === true) {

            onSign = false;

        }

        if (overBall[0] === true) {

            redSpeed [0]= -12.3;

            redSpeed[1] = -10;

        }

        if (overBall[1] === true) {

            blueSpeed [0] = 0.3;

            blueSpeed [1] = -10;

        }

        if (overBall[2] === true) {

            purpleSpeed[0] = -3;

            purpleSpeed[1] = -10.5;

        }

        if (overSwitch2 === true) {

            switchSpeed2 = -3;

        }

        if (overDoor === true) {

            closetSpeed2 = 3;

        }

        if (overContainer === true) {

            lidSpeed = -2;

            containerOpen = true;

            keyUsed = true;

        }

        if (overBox === true) {

            boxSpeed = - 2;

            boxMoved = true;

        }

        if (overKey === true) {

            holdingKey = true;

        }if (overPower === true) {

            buttonSpeed = 1;

            tvOn = true;

        }

        if (overTV === true) {

            smashedScreen = true;            

        }        

        if (overHammer === true) {
            hammer = true;
        }
        
        if (hammer === true && hammerX === mouseX && mouseY === hammerY && overTV === false) {
            hammer = false; hammerY = 350;
        }
        if (overSign === true) {

            onSign = true;

        }

        if  (overBack2 === true) {

            onSign = false;

        }

        if (overBall[0] === true) {

            redSpeed [0]= -12.3;

            redSpeed[1] = -10;

        }

        if (overBall[1] === true) {

            blueSpeed [0] = 0.3;

            blueSpeed [1] = -10;

        }

        if (overBall[2] === true) {

            purpleSpeed[0] = -3;

            purpleSpeed[1] = -10.5;

        }

        if (overSwitch2 === true) {

            switchSpeed2 = -3;

        }

        if (overDoor === true) {

            closetSpeed2 = 3;

        }

        if (overContainer === true) {

            lidSpeed = -2;

            containerOpen = true;

            keyUsed = true;

        }

        if (overBox === true) {

            boxSpeed = - 2;

            boxMoved = true;

        }

        if (overKey === true) {

            holdingKey = true;

        }
        ///THIRD LEVEL MOUSE CLICKED///////////////////
         //move rug
      if (over3[0] === true) {
          speed3[0] = 1;
      }  
      //move trapdoor
      if (over3[1] === true) {
          speed3[1] = -1;
      }
      //go down trapdoor
      if (over3[2] === true && done3 [0] === true) {
          roomState3 = 2;
      }
      //open cabinet
      if (over3[3] === true && done3[4] === true) {
          speed3[2] = 2;
      }
      //display breaker box
      if (over3[4] === true) {
          on3[0] = true;
      }
      //move highlight1
      if (mouseX >= 100 && mouseX <= 150 && mouseY >= 70 && mouseY <= 120 && on3[0] === true) {game3[0] = 70;}
      if (mouseX >= 100 && mouseX <= 150 && mouseY >= 121 && mouseY <= 170&& on3[0] === true) {game3[0] = 120;}
      if (mouseX >= 100 && mouseX <= 150 && mouseY >= 171 && mouseY <= 220&& on3[0] === true) {game3[0] = 170;}
      if (mouseX >= 100 && mouseX <= 150 && mouseY >= 221 && mouseY <= 270&& on3[0] === true) {game3[0] = 220;}
      //move highlight2
      if (mouseX >= 151 && mouseX <= 200 && mouseY >= 70 && mouseY <= 120&& on3[0] === true) {game3[1] = 70;}
      if (mouseX >= 151 && mouseX <= 200 && mouseY >= 121 && mouseY <= 171&& on3[0] === true) {game3[1] = 120;}
      if (mouseX >= 151 && mouseX <= 200 && mouseY >= 171 && mouseY <= 220 && on3[0] === true) {game3[1] = 170;}
      if (mouseX >= 151 && mouseX <= 200 && mouseY >= 221 && mouseY <= 270 && on3[0] === true) {game3[1] = 220;}
      //move highlight3
      if (mouseX >= 201 && mouseX <= 251 && mouseY >= 70 && mouseY <= 120 && on3[0] === true) {game3[2] = 70;} 
      if (mouseX >= 201 && mouseX <= 251 && mouseY >= 121 && mouseY <= 170 && on3[0] === true) {game3[2] = 120;}
      if (mouseX >= 201 && mouseX <= 251 && mouseY > 171 && mouseY <= 220 && on3[0] === true) {game3[2] = 170;}
      if (mouseX >= 201 && mouseX <= 251 && mouseY >= 221 && mouseY <= 270 && on3[0] === true) {game3[2] = 220;} 
      //move highlight4
      if (mouseX >= 251 && mouseX <= 300 && mouseY >= 70 && mouseY <= 120 & on3[0] === true) {game3[3] = 70;}
      if (mouseX >= 251 && mouseX <= 300 && mouseY >= 121 && mouseY <= 170 & on3[0] === true) {game3[3] = 120;}
      if (mouseX >= 251 && mouseX <= 300 && mouseY >= 171 && mouseY <= 220 & on3[0] === true) {game3[3] = 170;}
      if (mouseX >= 251 && mouseX <= 300 && mouseY >= 221 && mouseY <= 270 & on3[0] === true) {game3[3] = 220;}
      
      //back
      if (over3[5] === true) {
          on3[0] = false;
          game3[0] = 70; game3[1] = 70; game3[2] = 70; game3[3] = 70; game3[4] = false; game3[5] = false; game3[6] = false; game3[7] = false;
      }
      //move poster
      if (over3[7] === true && on3[0] === false) {
          speed3[3] = 1;
      }
      //hold key
      if (over3[8] === true && done3[9] === false) {
            done3[4] = true;
      }
      //go back to main room
      if (mouseX >= 70 && mouseX <= 130 && mouseY >= 0 && mouseY <= 100 && roomState3 === 2) {
          roomState3 = 1;
      }
      //move panel
      if (mouseX >= 5 && mouseX <= 50 && mouseY >= 279 && mouseY <= 386 && roomState3 === 2) {
          speed3[5] = 1; 
      }
      //move red ball
      if (mouseX >= x3[3] - 12 && mouseX <= x3[3] + 12 && mouseY >= y3[5] - 12 && mouseY <= y3[5] + 12 && roomState3 === 2) {        
          speed3[7] = -12;
          speed3[6] = 1;
      }
      //move purple ball
      if (over3[9] === true) {
          speed3[8] = -5;
          speed3[9] = -14;
      }
      //pick up screwdriver
      if (mouseX >= x3[5] && mouseX <= x3[5] + 40 && mouseY >= y3[7] && mouseY <= y3[7] + 20 && roomState3 === 2) {
          done3[9] = true;
      }
      //drop grate
      if (over3[10] === true) {
          speed3[10] = 20;
      }
      if (over3[11] === true) {
          speed3[11] = -0.7;
          speed3[12] = -22;
          
      }
      
      ////FOURTH LEVEL MOUSE CLICKED
      //go to lock
        if (over4[0] === true) {
            on4[0] = true;
        }
        //num 1-3
        if (over4[1] === true) {
            if (game4[0] < 10) {
            game4[0] += 1;} 
            if (game4[0] === 10) {
                game4[0] = 0;
            }
        }
        if (over4[2] === true) {
            if (game4[1] < 10) {
              game4[1] += 1;  
            }
            if (game4[1] === 10) {
                game4[1] = 0;
            }
            
        }
        if (over4[3] === true) {
            if (game4[2] < 10) {
            game4[2] += 1;}
            if (game4[2] === 10) {
                game4[2] = 0;
            }
        }
        //move panel
        if (over4[4] === true) {
            speed4[0] = -1;
        }
        //turn on tiles 1-6 
        if (over4[5] === true) {
            game4[6] = true;
        }
        if (over4[6] === true) {
            game4[7] = true;
        }
        if (over4[7] === true) {
            game4[8] = true;
        }
        if (over4[8] === true) {
            game4[9] = true;
        }
        if (over4[9] === true) {
            game4[10] = true;
        }
        if (over4[10] === true) {
            game4[11] = true;
        }
        //turn on projector
        if (over4[11] === true) {
            on4[1] = true;
        }
        //go back
        if (over4[15] === true) {
            on4[0] = false;
        }
        //move red
        if (over4[13] === true) {
            speed4[2] = -5;
        }
        //pick up blue
        if (over4[12] === true) {
            speed4[4] = -5;
            speed4[5] = -9;
        }
        //move purple
        if (over4[14] === true) {
            speed4[6] = -10;
            speed4[7] = -3;
        }
            };

            

        

            };

           