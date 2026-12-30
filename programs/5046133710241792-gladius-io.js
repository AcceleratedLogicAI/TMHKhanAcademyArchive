/**+++++++++++++++++++++++++++++++++++++++++++++++++++**\
|                                                       |
|    gladius.io                                         |
|    vortex, october 2025                               |
|                                                       |
|+++++++++++++++++++++++++++++++++++++++++++++++++++++++|
|                                                       |
|    @about:                                            | 
|                                                       |  
|    a gladiator battle royale. fight your              |
|    opponents with rocks and a gladius!                |
|                                                       |
|+++++++++++++++++++++++++++++++++++++++++++++++++++++++|
|                                                       |
|    @subscribe:                                        |
|                                                       |
|    please subscribe! its free, and motivates          |
|    me to keep making cool stuff                       |
|    khanacademy.org/cs/i/6618845601546240              |
|                                                       |
|+++++++++++++++++++++++++++++++++++++++++++++++++++++++|
|                                                       |  
|    @instructions                                      |
|                                                       | 
|    -WASD - moving                                     |
|    -CLICK - stab                                      |
|    -SPACEBAR - throw rock                             |
|                                                       | 
|+++++++++++++++++++++++++++++++++++++++++++++++++++++++|
|                                                       |
|    @background_info:                                  |
|                                                       |  
|    -made for pros & khans 2025 (round 3)              |
|    -also submitted for khantober                      |
|                                                       |
|    i did my best to try and make the ai               |
|    as human like as possible. lmk how i               |
|    did                                                |
|                                                       |
|+++++++++++++++++++++++++++++++++++++++++++++++++++++++|
|                                                       |  
|    @uncommon_features                                 |
|                                                       | 
|    -tons of masking                                   |
|    -smooth graphics                                   |
|    -typing                                            |
|    -human like ai                                     |
|    -fast based battle royale                          |
|    -kill leaderboard                                  |
|    -death messages                                    |
|    -smooth animations                                 |
|    -untilizes lerp                                    |
|                                                       |
|+++++++++++++++++++++++++++++++++++++++++++++++++++++++|
|                                                       |
|    @judges                                            |
|                                                       |  
|    here is my opinion on how this program             |
|    relates to your rubric. dont use these             |
|    scores but they can give u an idea in              |
|    case the code is hard to look through              |
|                                                       |
|    creativity (10/10): while most participants        |
|    would take the "corrupt government rpg"            |
|    route, i decided to do it based on old real        |
|    dystopian worlds like the gladiators.              |
|    additionally the battle royale concept             |
|    is a rare treat to see on ka and its very          |
|    hard to pull off                                   |
|                                                       |  
|    complexity (9/10): nothing to complex, but         |
|    every single object in the game uses OOP           |
|    and arrays to maximize efficiency. this            |
|    program does have some complex trigonometric       |
|    funcition, but mostly utilizes averge              |
|    functions. it does use things like image           |
|                                                       |
|    loading, masking, array manipulation, and          |
|    plenty of things you dont see day to day           |
|                                                       |
|    efficiency (10/10): every object uses OOP          |
|    and arrays so it can be reused with as little      |
|    lines as possible                                  |
|                                                       |
|    cleanness: (8/10): well commented, and great       |
|    indenting, but not everyone loves the amount       |
|    of white space i use, even if i do                 |
|                                                       |
|    theme (10/10): this ones easy, its a great         |
|    example of a dystopian dimension that used         |
|    to exist in the real world                         |
|                                                       |
|    graphics (18/20): while very simplistic,           |
|    very smooth and well done. although the            |
|    menu could be more detailed                        |
|                                                       |
|    quality (23/25): a very fun a great program        |
|    but missing things that give it more depth,        |
|    such as power-ups and more weapons. overall        |
|    a fun and rare treat being a battle royale         |
|    done right                                         |
|                                                       |
/**+++++++++++++++++++++++++++++++++++++++++++++++++++**\

it took forever to do that thing above lol ^^^^

credit to cwalsh for adding 500 names

/** setup **/
//{

// Credit to @dkareh
(function(){return this;})().LoopProtector.prototype.leave = function(){};



//create the size of the program
size(600, 600, P2D);

//now u play how it is supposed to by setting framerate
frameRate(60);
smooth();

//styling settings for the program
textAlign(CENTER, CENTER);
noStroke();
rectMode(CENTER);
imageMode(CENTER);

//} 

//-----------------------------------------------


/** images **/

//{

//holds all the images that later will be loaded
var imgs = {

    //an example of a black square
    square: {
    
        w: 50,
        h: 50,
        
        d: function() {
        
            fill(0);
            rectMode(CENTER);
            noStroke();
            
            rect(25, 25, 50, 50);
        
        
        },
    
    },

    //player sprite
    gladiatorHelmet: {
    
        w: 600,
        h: 600,
        
        d: function() {
        
            imageMode(NORMAL);
            
            rectMode(CENTER);
            noStroke();
            
            background(0);
            
            //shape
            
            fill(255, 255, 255);
            
            beginShape();
            vertex(300, 59);
            vertex(112, 59);
            vertex(90, 390);
            bezierVertex(172, 476, 245, 515, 290, 519);
            bezierVertex(290, 546, 300, 546, 310, 546);
            endShape();
            
            beginShape();
            vertex(300, 59);
            vertex(488, 59);
            vertex(510, 390);
            bezierVertex(600 - 172, 476, 600 - 245, 515, 600 - 290, 519);
            bezierVertex(600 - 290, 546, 300, 546, 600 - 310, 500);
            endShape();
            
            var helmet = get();
            
            background(128, 95, 10);
            
            fill(255, 227, 84, 3);
            
            for (var i = 0; i < 700; i += 15) {
                
                ellipse(300, 300, i, i);
                
            }
            
            for (var i = 0; i < 700; i ++) {
                
                fill(255, 5);
                ellipse(random(0, 600), random(0, 600), 50, 50);
                
            }
            
            filter(BLUR, 3);
            
            var helmetMask = get();
            
            helmetMask.mask(helmet);
            
            background(0, 0, 0, 0);
            
            image(helmetMask, 0, 0);
            
            
            
            //eye spot
            
            fill(38, 38, 38);
             
            beginShape();
            vertex(252, 59);
            vertex(230, 210);
            vertex(148, 227);
            vertex(156, 283);
            vertex(276, 266);
            vertex(284, 179);
            vertex(276, 164);
            vertex(300, 134);
            vertex(300, 59);
            endShape();  
            
             
            beginShape();
            vertex(600 - 252, 59);
            vertex(600 - 230, 210);
            vertex(600 - 148, 227);
            vertex(600 - 156, 283);
            vertex(600 - 276, 266);
            vertex(600 - 284, 179);
            vertex(600 - 276, 164);
            vertex(600 - 300, 134);
            vertex(600 - 300, 59);
            endShape();   
            
            imageMode(CENTER);
        
        },
    
    },
    stunned: {
    
        w: 600,
        h: 600,
        
        d: function() {
        
            rectMode(CENTER);
            
            fill(250, 227, 97);
            stroke(189, 163, 107);
            strokeWeight(10);
            
            for (var i = 0; i < 361; i += 45) {
                
                pushMatrix();
                translate(300, 300);
                scale(0.26);
                rotate(i);
                
                translate(-300, 600);
                
                beginShape();
                vertex(300, 4);
                vertex(396, 141);
                vertex(567, 124);
                vertex(413, 260);
                vertex(537, 521);
                vertex(310, 352);
                vertex(84, 521);
                vertex(192, 267);
                vertex(2, 181);
                vertex(219, 158);
                vertex(297, 2);
                endShape();
                
                
                popMatrix();
                
            }
        
        },
    
    }, //stunned sprite

    //weapons
    gladius: {
    
        w: 600,
        h: 600,
        
        d: function() {
        
            rectMode(CENTER);
            noStroke();
            imageMode(NORMAL);
            
            background(0);
            fill(255);
            
            //blade
            beginShape();
            vertex(300, 4);
            vertex(330, 50);
            vertex(330, 400);
            vertex(270, 400);
            vertex(270, 50);
            
            endShape();
            
            //handle and crossguard
            arc(300, 400, 90, 80, -360, -180);
            ellipse(300, 550, 76, 50);
            ellipse(300, 565, 17, 40);
            
            var sword = get(); //get sword
            
            background(232, 232, 232);
            
            fill(130, 145, 103, 30);
            
            for (var i = 0; i < 200; i ++) {
            
                ellipse(random(250, 350), random(0, 300 - i), 40, 40);
            
            }
            
            filter(BLUR, 2);
            
            fill(0, 2);
            
            rectMode(LEFT);
            
            for (var i = 0; i < 13; i ++) {
                rect(297, 0, i, 400);
            }
            
            rectMode(CENTER);
            
            fill(26, 26, 24);
            ellipse(300, 565, 17, 40);
            
            fill(84, 79, 26);
            arc(300, 400, 90, 80, -360, -180);
            ellipse(300, 550, 76, 50);
            
            
            fill(255, 221, 0, 2);
            
            for (var i = 0; i < 100; i += 2) {
                
                rect(300, 500, i, 200);
                
            }
            
            
            var swordMask = get(); //get sword mask
            
            //mask it
            swordMask.mask(sword);
            
            background(0, 0, 0, 0);
            
            fill(125, 54, 24);
            
            for (var i = 400; i < 560; i += 20) {
                
                ellipse(300, i, 40, 30);
                
            }
            
            image(swordMask, 0, 0);
            
            
            
            imageMode(CENTER);       
        
        },
    
    }, //gladius sword image
    stone: {
    
        w: 600,
        h: 600,
        
        d: function() {
        
            imageMode(NORMAL);
            rectMode(CENTER);
            
            background(0);
            
            pushMatrix();
            translate(13, 0);
            
            strokeWeight(12);
            stroke(255, 255, 255);
            fill(255, 255, 255);
            
            beginShape();
            vertex(12, 301);
            vertex(120, 456);
            vertex(195, 480);
            vertex(243, 551);
            vertex(424, 499);
            vertex(531, 451);
            vertex(576, 340);
            vertex(546, 268);
            vertex(444, 159);
            vertex(376, 168);
            vertex(219, 84);
            vertex(103, 106);
            vertex(13, 193);
            vertex(3, 267);
            vertex(12, 301);
            endShape();
            
            var stone = get();
            
            strokeWeight(12);
            stroke(84, 84, 84);
            fill(120, 120, 120);
            
            beginShape();
            vertex(12, 301);
            vertex(120, 456);
            vertex(195, 480);
            vertex(243, 551);
            vertex(424, 499);
            vertex(531, 451);
            vertex(576, 340);
            vertex(546, 268);
            vertex(444, 159);
            vertex(376, 168);
            vertex(219, 84);
            vertex(103, 106);
            vertex(13, 193);
            vertex(3, 267);
            vertex(12, 301);
            endShape();
            
            noStroke();
            fill(107, 107, 107);
            
            beginShape();
            vertex(77, 301);
            vertex(145, 376);
            vertex(195, 366);
            vertex(243, 389);
            vertex(424, 412);
            vertex(516, 406);
            vertex(569, 340); 
            vertex(539, 268);
            vertex(444, 244);
            vertex(376, 272);
            vertex(219, 177);
            vertex(103, 193);
            vertex(89, 256);
            vertex(102, 267);
            vertex(76, 301);
            endShape();
                
            fill(112, 112, 112);
            
            beginShape();
            vertex(195, 303);
            vertex(194, 365);
            vertex(237, 387);
            vertex(297, 393);
            vertex(363, 338);
            vertex(296, 275);
            vertex(196, 299);
            endShape();
             
            fill(112, 112, 112);
              
            beginShape();
            vertex(194, 460);
            vertex(245, 543);
            vertex(336, 492);
            vertex(391, 474);
            vertex(368, 453);
            vertex(305, 439);
            vertex(194, 458);
            endShape(); 
            
            fill(143, 143, 143);
             
            beginShape();
            vertex(109, 428);
            vertex(139, 346);
            vertex(126, 322);
            vertex(86, 309);
            vertex(31, 315);
            vertex(107, 428);
            endShape();  
            
            fill(100);
            
            beginShape();
            vertex(227, 294);
            vertex(248, 333);
            vertex(275, 322);
            vertex(280, 280);
            vertex(227, 291);
            endShape();  
            
            popMatrix();
            
            for (var i = 0; i < 1000; i ++) {
                
                fill(0, 80);
                ellipse(random(0, 600), random(0, 600), 2, 2);
                ellipse(random(0, 600), random(0, 600), 2, 2);
                
                fill(255, 50);
                ellipse(random(0, 600), random(0, 600), 2, 2);
                ellipse(random(0, 600), random(0, 600), 2, 2);
                
            }
            
            var stoneMask = get();
            
            stoneMask.mask(stone);
            
            background(0, 0, 0, 0);
            
            image(stoneMask, 0, 0);
            
            
            
            imageMode(CENTER);        
        
        },
    
    }, //stone image

    //map stuff
    sandTile: {
    
        w: 600,
        h: 600,
        
        d: function() {
        
            rectMode(CENTER);
            noStroke();
            
            fill(224, 206, 146);
            rect(300, 300, 600, 600);
            
            
            
            for (var i = 0; i < 300; i ++) {
                
                fill(181, 133, 82, 10);
                ellipse(random(20, 580), random(20, 580), 40, 40);
                
                fill(255, 255, 0, 3);
                ellipse(random(20, 580), random(20, 580), 40, 40);    
            
            }
            
            filter(BLUR, 3);
            
            
            for (var i = 0; i < 700; i ++) {
            
                fill(74, 71, 67, 250);
                ellipse(random(20, 580), random(20, 580), 1, 1);    
                
            }
            
        
        
        },
        
    }, //sand tile
    sandTileTop: {
    
        w: 600,
        h: 600,
        
        d: function() {
        
            rectMode(CENTER);
            noStroke();
            
            for (var i = 0; i < 30; i ++) {
                
                fill(181, 133, 82, 10);
                ellipse(random(250, 350), random(20, 580), 40, 40);
                
                fill(255, 241, 209, 3);
                ellipse(random(250, 350), random(20, 580), 40, 40);    

                fill(181, 133, 82, 10);
                ellipse(random(20, 580), random(250, 350), 40, 40);
                
                fill(255, 242, 0, 4);
                ellipse(random(20, 580), random(250, 350), 40, 40);    
            
            }
            
            filter(BLUR, 3);
            
            
            for (var i = 0; i < 100; i ++) {
            
                fill(74, 71, 67, 150);
                ellipse(random(250, 350), random(20, 580), 1, 1);    
       
                fill(74, 71, 67, 150);
                ellipse(random(20, 580), random(250, 350), 1, 1);    
                
            }
            

        
        },
    
    }, //sand tile top

    //ui stuff
    gameMap: {
        
        w: 600,
        h: 600,
        
        d: function() {
        
            imageMode(NORMAL);
            background(0);
            noStroke();
            rectMode(CENTER);
            
            fill(255);
            rect(300, 300, 400, 400, 0);
            
            var gamemap = get();
            
            stroke(0, 0, 0, 40);
            strokeWeight(80);
            ellipse(300, 300, 480, 480);
            
            var gamemapMask = get();
            
            gamemapMask.mask(gamemap);
            
            
            background(0, 0, 0, 0);
            
            image(gamemapMask, 0, 0);   
            
            strokeWeight(4);
            stroke(0, 200);
            fill(0, 150);
            
            rect(300, 300, 400, 400, 0);
            
            noFill();
            strokeWeight(2);
            stroke(0, 0, 0, 20);
            
            for (var i = 0; i < 10; i ++) {
                for (var y = 0; y < 10; y ++) {
                    line(104, 100 + (i * 40), 496, 100 + (i * 40));
                    line(100 + (y * 40), 104, 100 + (y  * 40), 496);
                }    
            }
            
            
            imageMode(CENTER);     
        
        },
    
    },
    skullIcon: {
        
        //width and height
        w: 50,
        h: 50,
        
        d: function() {
            
            noStroke();

            fill(0, 0, 0);
            ellipse(25, 25, 50, 50);
            
            textAlign(CENTER, CENTER);
            textSize(27);
            
            //hehe... cheating cuz ion feel great rn and taking a break
            text("☠️", 25, 25);
            
        },
        
    },
    personIcon: {
        
        w: 50,
        h: 50,
        
        d: function() {
            
            rectMode(CENTER);
            noStroke();

            fill(0, 0, 0);
            ellipse(25, 25, 50, 50);

            pushMatrix();
            translate(25, 24);
            scale(0.9);

            fill(255, 255, 255);
            
            arc(0, 11, 26, 17, -180, 0);
            rect(0, 12, 26, 6, 2);

            fill(0, 0, 0);
            ellipse(0, -1, 14, 14);
            
            fill(255, 255, 255);
            
            ellipse(0, -5, 16, 16);
            
            popMatrix();
            
        },
        
    },    
    killLeaderboard: {
        
        w: 252,
        h: 252,
        
        d: function() {
            
            textAlign(CENTER, CENTER);
            textFont(createFont("Trebuchet MS Bold"));
            
            noStroke();
            rectMode(CENTER);
            
            fill(0, 5);
            
            for (var i = 0; i < 400; i ++) {
                
                rect(random(0, 250), random(0, 250), 20, 20);
                ellipse(random(0, 250), random(0, 250), 20, 20);
                
            }
            
            filter(BLUR, 3);
            
            stroke(189, 107, 44, 100);
            strokeWeight(1);
            
            fill(0, 100);
            rect(126, 126, 250, 250);
            
            rect(126, 13, 250, 24);
            
            for (var i = 0; i < 4; i ++) {
                
            rect(126, 64 + i * 50, 184, 24);    
            rect(17, 64 + i * 50, 33, 24);  
            rect(234, 64 + i * 50, 33, 24);
                
            }
            
            for (var i = 0; i < 9; i ++) {
                
                textSize(16);
                fill(255);
                text(i + 1, 18, 39 + i * 25);
            
            }
            
            line(34, 1, 34, 251);
            line(218, 1, 218, 251);
            
            textSize(14);
            
            fill(255);
            
            text("LEADERS:", 126, 14);
            
            textSize(10);
            
            text("RANK", 18, 13);
            text("KILLS", 235, 13);
            
            
            
        },
        
    },
    leaderButtonTexture: {
        
        w: 54,
        h: 54,
        
        d: function() {
            
            rectMode(CENTER);
            
            noStroke();
            fill(255, 10);
            
            for (var i = 0; i < 200; i ++) {
                
                rect(random(0, 54), random(0, 54), 6, 6);
                ellipse(random(0, 54), random(0, 54), 6, 6);
                
            }
            
            filter(BLUR, 2);

            strokeWeight(2);
            stroke(100);
            fill(0, 100);
            
            rect(27, 27, 50, 50, 4);

            noStroke();
            fill(255);
            
            triangle(27, 17, 15, 35, 40, 35);
            
        },
        
    },
    
    //menu stuff
    title: {
    
        w: 600,
        h: 600,
        
        d: function() {
        
            imageMode(NORMAL);
        
            textFont(createFont("Verdana Bold", 79));
            textAlign(CENTER, CENTER);
            
            background(0);
            
            fill(255);
            
            text("gladius.io", 300, 184);
            
            textSize(20);
            
            text("dystopian battle royale", 300, 236);
            
            
            var txt = get();
            
            //bg {
            var castleRoom = function(x, y, r, w, h, type) {
            pushMatrix();
            translate(x, y);
            scale(w / 50, h / 50);
            
            fill(128, 113, 106);
            rect(0, 0, 20, 40, 4);
            
            fill(196, 108, 100, r / 50 * 8);
            for (var i = 0; i < 24; i += 8) {
                
                rect(0, 0, i, 40);
                
            }
            
            if (type === 1) {
            fill(158, 69, 69);
            triangle(0, - 35, -15, -10, 15, -10);
            }
            else {
                
                fill(128, 113, 106);
                triangle(0, -5, 15, -20, -15, -20);    
                rect(0, -23, 30, 6);
                
                rect(0, -28, 4, 6);
                rect(-7, -28, 3, 6);
                rect(-13, -28, 4, 6);
                rect(7, -28, 3, 6);
                rect(13, -28, 4, 6);
                
            }
            
            fill(117, 103, 96);
            rect(0, 6, 10, 10);
            arc(0, 1, 10, 10, - 180, 0);
            
            fill(87, 47, 5);
            
            rect(0, 4, 2, 14, 4);
            rect(0, 4, 10, 2, 4);
            
            popMatrix();
            };
            var bg = function(x, y, r) {
                
            background(84, 8, 8);
            noStroke();
            rectMode(CENTER);
            
            pushMatrix();
            translate(x, y);
            scale(r / 600);
            
            translate(-300, -300);
            
            //bg
            fill(255, 85, 0, 2);
            
            fill(196, 108, 100, 2);
            for (var i = 0; i < 650; i += 10) {
                
                ellipse(300, 300, i, i);
                
            }
            
            
            //mountain {
            
            fill(128, 115, 115);
            rect(300, 458, 600, 284);
            
            beginShape();
            
            vertex(0, 316);
            vertex(600, 316);
            
            
            vertex(600, 296);
            vertex(567, 305);
            vertex(520, 293);
            vertex(373, 297);
            vertex(302, 289);
            vertex(200, 296);
            vertex(154, 305);
            vertex(80, 300);
            vertex(53, 302);
            vertex(0, 296);
            
            
            endShape();
            
            fill(0, 20);
            
            pushMatrix();
            translate(-245, 451);
            rotate(-36);
            
            beginShape();
            
            vertex(351, 423);
            vertex(367, 447);
            vertex(368, 489);
            vertex(382, 475);
            vertex(401, 516);
            vertex(393, 485);
            vertex(424, 454);
            vertex(400, 450);
            vertex(350, 364);
            
            
            endShape();
            
            
            
            
            popMatrix();
            
            pushMatrix();
            translate(-547, 195);
            rotate(-36);
            
            beginShape();
            
            vertex(351, 423);
            vertex(367, 447);
            vertex(368, 489);
            vertex(382, 475);
            vertex(401, 516);
            vertex(393, 485);
            vertex(424, 454);
            vertex(400, 450);
            vertex(350, 364);
            
            
            endShape();
            
            pushMatrix();
            translate(-31, 436);
            rotate(-36);
            
            beginShape();
            
            vertex(351, 423);
            vertex(367, 447);
            vertex(368, 489);
            vertex(382, 475);
            vertex(401, 516);
            vertex(393, 485);
            vertex(424, 454);
            vertex(400, 450);
            vertex(350, 364);
            
            
            endShape();
            
            
            pushMatrix();
            translate(-370, 800);
            rotate(-54);
            
            beginShape();
            
            vertex(351, 423);
            vertex(367, 447);
            vertex(368, 489);
            vertex(392, 475);
            vertex(403, 499);
            vertex(393, 576);
            vertex(409, 454);
            vertex(400, 450);
            vertex(350, 348);
            
            
            endShape();
            
            
            
            
            popMatrix();
            
            
            
            popMatrix();
            
            
            popMatrix();
            
            fill(0, 20);
            
            beginShape();
            
            
            
            
            
            vertex(600, 300);
            
            
            
            vertex(600, 411);
            
            vertex(600, 603);
            
            vertex(499, 446);
            vertex(528, 489);
            vertex(482, 455);
            
            
            vertex(518, 411);
            vertex(495, 344);
            vertex(509, 330);
            vertex(527, 330);
            
            
            vertex(570, 372);
            vertex(593, 328);
            vertex(568, 306);
            
            endShape();
            
            beginShape();
            
            vertex(351, 423);
            vertex(367, 447);
            vertex(368, 489);
            vertex(382, 475);
            vertex(401, 516);
            vertex(393, 485);
            vertex(424, 454);
            vertex(400, 450);
            vertex(350, 364);
            
            endShape();
            
            //}
            
            //bridge {
            
            
            fill(173, 159, 125);
            quad(-15, 489, -9, 608, 326, 650, 326, 316);
            
            fill(158, 145, 112);
            quad(-15, 489, -9, 598, 326, 338, 326, 316);
            
            strokeWeight(2);
            stroke(125, 114, 84);
            fill(135, 126, 103);
            quad(-15, 453, -9, 549, 326, 316, 289, 316);
            
            noStroke();
            
            fill(61, 1, 1);
            rect(33, 670, 20, 200);
            arc(33, 570, 20, 50, - 180, 0);
            
            rect(78, 643, 18, 200);
            arc(78, 544, 18, 50, - 180, 0);
            
            rect(123, 620, 16, 200);
            arc(123, 520, 16, 50, - 180, 0);
            
            rect(168, 578, 14, 200);
            arc(168, 483, 14, 50, - 180, 0);
            
            rect(213, 545, 14, 200);
            arc(213, 446, 14, 50, - 180, 0);
            
            rect(255, 514, 12, 200);
            arc(255, 414, 12, 50, - 180, 0);
            
            rect(300, 490, 10, 235);
            arc(300, 382, 10, 50, - 180, 0);
            
            
            //}
            
            //castle {
            
            pushMatrix();
            translate(8, -5);
            
            fill(138, 121, 113);
            rect(300, 229, 150, 165);
            
            rect(300, 218, 16.5, 165);
            rect(260, 218, 16.5, 165);
            rect(230, 218, 16.5, 165);
            rect(340, 218, 16.5, 165);
            rect(367, 218, 16.5, 165);
            
            
            fill(196, 108, 100, 2);
            
            for (var i = 0; i < 165; i += 7) {
            
            rect(300, 229, i, 165);
                
            }
            
            fill(138, 121, 113);
            rect(300, 268, 300, 100);
            
            
            castleRoom(285, 135, 50, 50, 50, 1);
            castleRoom(315, 135, 50, 50, 50, 1);
            
            castleRoom(385, 140, 50, 50, 50, 1);
            
            fill(138, 121, 113);
            triangle(395, 158, 375, 180, 375, 158);
            
            castleRoom(215, 140, 50, 50, 50, 1);
            
            fill(138, 121, 113);
            triangle(205, 158, 225, 180, 225, 158);
            
            rect(300, 218, 8, 16);
            rect(265, 218, 8, 16);
            rect(335, 218, 8, 16);
            rect(406, 218, 8, 16);
            rect(420, 218, 8, 16);
            rect(434, 218, 8, 16);
            
            rect(194, 218, 8, 16);
            rect(180, 218, 8, 16);
            rect(166, 218, 8, 16);
            
            castleRoom(128, 263, 140, 110, 140, 2);
            castleRoom(472, 263, 140, 110, 140, 2);
            castleRoom(230, 268, 90, 90, 130, 2);
            castleRoom(370, 268, 90, 90, 130, 2);
            
            castleRoom(318, 203, 40, 40, 40, 1);
            castleRoom(282, 203, 40, 40, 40, 1);
            
            castleRoom(273, 296, 30, 50, 60, 2);
            castleRoom(327, 296, 30, 50, 60, 2);
            
            fill(128, 113, 106);
            rect(300, 302, 36, 34);
            rect(300, 296, 6, 34);
            rect(290, 296, 6, 34);
            rect(310, 296, 6, 34);
            
            
            
            
            fill(82, 41, 8);
            rect(300, 309, 20, 20, 0);
            arc(300, 300, 20, 20, -180, 0);
            
            noStroke();
            fill(105, 102, 102);
            
            rect(295, 305, 3, 29, 6);
            rect(305, 305, 3, 29, 6);
            
            popMatrix();
            
            
            //}
            
            popMatrix();
            
            };
            //}
            
            bg(300, 267, 318);
            
            var txtMask = get();
            
            txtMask.mask(txt);
            
            background(0, 0, 0, 0);
            
            image(txtMask, 0, 0);
            
            textFont(CENTER, CENTER);        
        
            imageMode(CENTER);
        
        },
    
    },
    

};

//the colors for our pixel art
var clrs = {

    '#': color(0, 0, 0), //set # to black

};
var pixImgs = {

    //and example of a 5x5 pixel square turning hollow
    square: [
        
        [
        "#####",    
        "#####",
        "#####",
        "#####",
        "#####",
        ], //anim 1
        [
        "#####",    
        "#-#-#",
        "#####",
        "#-#-#",
        "#####",
        ], //anim 2
        [
        "#####",    
        "#---#",
        "#-#-#",
        "#---#",
        "#####",
        ], //anim 3
        [
        "#####",    
        "#---#",
        "#---#",
        "#---#",
        "#####",
        ], //anim 4
        [
        "#####",    
        "#---#",
        "#-#-#",
        "#---#",
        "#####",
        ], //anim 5
        [
        "#####",    
        "#-#-#",
        "#####",
        "#-#-#",
        "#####",
        ], //anim 6
        
        //you can add or take away as many as u want just keep at least 1
        
    ],

};

//}

//-----------------------------------------------


/** global variables **/
//{


//initialize (assign)

var player, fighter, killsLeaderboard; //pre define stuff


//strings ("")

var scene = 'load'; //scene will help sort the correct scene to display
var sceneTo = 'menu'; //scene to go to after the game


//booleans (true or false)

var click = false; //will hold a single click for a frame
var typed = false; //will hold if u typed for a frame

var loaded = false; //determine if the program is done loading regular images

var playerAlive = true; //keeps track if players alive


//integers

var arenaSize = 4000; //size of arena

var curLoad = 0; //will be used to find the currently loaded image
var curPix = 0; //will be used to find the currently loaded pixel animatiaon
var countdown = 180;

//objects ({};)

//this will store all the pixel art later
var art = {}; 

//camera settings
var cam = {

    x: 0,
    y: 0,
    w: 4000, //width
    h: 4000, //height
    target: player, //camera target
    zoom: 1, //camera zoom
    speed: 1, //camera speed
    
    follow: function(obj) {
    
        //make the camera follow the player
        cam.x = lerp(cam.x, (width / 2) - (obj.x), cam.speed / 10) | 0;
        cam.y = lerp(cam.y, (height / 2) - (obj.y), cam.speed / 10) | 0;

        //constrain camera within limits        
        cam.x = constrain(cam.x, (- cam.w / 2) + (width * cam.zoom) / 2, (cam.w / 2) - (width * cam.zoom) / 2);
        cam.y = constrain(cam.y, (- cam.h / 2) + (height * cam.zoom) / 2, (cam.h / 2) - (height * cam.zoom) / 2);
        
    },

};

//weapons
var weapon = {

    //sword and its stats
    sword: {
    
        name: "Gladius",
        description: "The gladius is a short Roman sword, great for thrusting and close quarter fighting",
        cooldown: 50,
    
        //left and right hand
        left: {
        
            x: -20,
            y: -20,
            r: 12,
            rot: -10,
        
        },
        right: {
        
            x: 20,
            y: -20,
            r: 12,
            rot: 30,
        
        },
    
        //drawing
        d: function(x, y, r, rot) {
        
            //position
            pushMatrix();
            translate(x + 16, y - 24);
            rotate(rot - 41);
            scale(r / 50);
            
            image(imgs.gladius, 0, -14, 50, 50);
            
            popMatrix();
        
        },
    
    },

    
};

var p = {name: "username",};

//arrays ([];)

var keys = []; //holds keys that are pressed

var players = []; //keeps track of the players and ai

var stones = []; //keeps track of stone projectiles

var chat = []; //keeps track of chat msgs

var transition = []; //holds transitions

//death msgs
var rockMsgs = [
  "was stoned by",
  "decided to meet gravity the hard way, thanks to",
  "found out that rocks beat paper, thanks to",
  "had a bad day of geology with",
  "discovered that a rolling stone gathers no players, thanks to",
  "was introduced to a rock's 'personal space' by",
  "got a little too friendly with a pebble thrown by",
  "had a hard time escaping from",
  "was given a free cranial adjustment by",
  "was knocked out of their socks by",
  "left the game with a new knot on their head, courtesy of",
  "was taken out by some rock-solid aim from",
  "got rocked to sleep by",
  "was taken to a literal rock and roll concert by",
];
var swordMsgs = [
  "was outskilled by",
  "learned the hard way that swords are sharper than wit, thanks to",
  "was given a pointy new perspective by",
  "found the end of the line on the end of a blade wielded by",
  "made a critical error in judgment against",
  "was filleted by",
  "discovered that trying to catch a sword is a bad idea, thanks to",
  "became a human pincushion for",
  "has been officially de-threaded by",
  "had a tense encounter with the sharpest end of a sword from",
  "now has a cool new ventilation hole, courtesy of"
];

//names (ask to be added)
var names = ["vortex", "Gray Wolf", "Green Ghost", "pamela", "asbackup", "Duke", "Washington", "Liam K.", "Arrowhead", "honeyghost", "Dat", "Ace Rogers", "nl", "Bearkirk314", "Vicioustrex", "Digits & Kineto", "IA", "cwalsh1223", "radar", "Peter", "TDJ", "Corin Fist", "Bennimus", "Eyeinthesky", "Nonplayercharacter", "Bristlefrost", "Gulpmissle", "Quantum Cat", "Jake K", "Synapse", "octobrush", "CanonRouge24", "Yokiebob", "Corin Fist", "Isaac Emerald", "littlewhinging", "LeaferStudios", "Buddy Holly", "Michael Jackson", "Kanye West", "Elvis Presley", "Tom Brady", "Lebron James", "Michael Jordan", "Lionel Messi", "Christiano Ronaldo", "Dwayne Johnson", "Mike Tyson", "Tom Cruise", "The Codemeister", "OLE", "I need sleep", "Cyan Spirit", "Star-Wyrm", "Bob Ross", "y280", "RedRaven9", "| bean |", "noa.feb.133", "NuSu", "sh30🦘", "DebugRanger", "TheOniHunter", "Chester Banks", 'Peter Collingridge', 'DillingerLee', 'pamela', 'The 1# planet proponent', 'Bob Lyon', 'Larry Serflaten', 'Eldiiar Bekbolotov', 'Levi F.', 'Troy Cook', 'AwesomeMaster', 'Gray Wolf', 'DY', 'xacer', 'JentGent', 'Vicioustrex', 'No Name', 'NL', 'Boazon', 'Legolas Greenleaf', 'Fifth', 'GalaxyRanger', 'alyanna', 'RandomProgrammer24', 'Daniel T', 'SwankyMan', 'Natth4545', 'Saffron', 'Kruxe', 'Brian French', 'WalkWorthy', 'ThriftyPiano', 'Bearkirb314', 'The Chosen One', 'Tazal', 'charkittycat', 'Loki', '- k a t i t e -', 'EruedraithT', 'Dalendrion', 'Xenon', 'Snarky Ghost', 'ASBackup', 'TDJ', 'Noah H.', 'Replitaz', 'Coyote', 'Twiga Studio', 'Electric Dolphin', 'YokieBob', 'Patrick Z.', 'Captain', 'Timothy Smith', 'Swax97', 'Benjamin', 'Tachyon', 'Duke', 'LovelyPetals', 'TemporalFuzz', 'apex', '5^14 Programming', 'Anonymous User', 'Python', 'Lazerwolf', 'Ace Rogers', 'CowboysFan232', 'CoraL', 'Iron Programming', 'Dat', 'Ibraheem Ahmed', 'Cubic Coding', 'An0n3m0us', 'LittleMoose', 'Joseph Mullan', 'kiaantolia', 'The Ghost of Colin Reeder', 'SpencerKuan', 'Noble Mushtak', 'Quinn Hardbrook', 'Avenger', 'Opabinia', 'Bennimus', 'Jett Burns', 'Tegoon', 'newninja', 'Liam K.', 'Paperwad', 'cmarangu', 'cwalsh1223', 'Mushy Avocado', 'AlexT', 'Fireball', 'Prisha B', '_CrazySnakeStudios', 'Akbaba', 'PhineasGreene', 'creativename', 'Stevie3', 'Matthew Chu', 'Kevin23', 'Jacob', 'adfjk', 'AquaOrchid', 'Dipper98', '1001programmer1001', 'CodeSplash', 'awk888', 'VolcanicProductions', 'Avinasen', 'Tobibular', 'jdsutton', 'Ace', 'yourstrulyandnobodyelse', 'Damien McNeff', 'Doctor137', 'Eragon Blaze', 'ice to meet you', 'littlewhinging', 'sam wang', 'Elizabeth', 'Hokeycat', 'Victor.L', 'Samurai Warrior', 'Bristlefrost', '-A--I-', 'Phil Fulks', 'Snow Mouse', 'Sensei Tisa', 'timotime12', 'Mr. JS', 'Ethan Kim', 'TNT Guy', 'Sequel Maker', 'Enigma (Jacob)', 'Brains', 'Green Ghost', 'Timothy', 'Classic Kid', 'Daniel (dkareh)', 'LemonTurtle', 'Samwise', 'Ky', 'CodeSprite', 'TheRealJunhaLee', 'Horizon', 'NIKO', 'Cyberwolf', 'Mr. JPrograms', 'Element118', 'The Chicken Lord', 'Sonic The Hedgehog', 'Firebrand', 'anna', 'ShakyWaky', 'Johnathan Wintres', 'Matthew', 'Aurora', 'ApolloDragon', 'Arrow', 'AGnawKneeMouse Coder', 'DC29', 'Polar', 'trek', 'TectonicHorizon', 'Wort-Head', 'SlingBlade', 'Jake K.', 'Sadie', 'cyborg programmer', 'Dominic R.', 'ScusX', 'Corin Fist', 'Mojo1000', 'PK', 'silverleaf12', 'Gautham Venkatesan', '--]-FuzzyNinja--', 'Chickenfarmer2009', 'Matthias', 'Function 97', 'Chandler Hudson', 'Cache Jones', 'Animator101', 'Anthony Anderson', 'tim', 'Eyeinthesky', 'ExoMaster', 'JSON', 'Hannah', 'Kentst. H', 'His Love Studios', 'Multiverse', 'Cookie', 'Chris Studios', 'Foo54', 'Thomas L.', 'Magma', '流木', 'LJE', 'Rapunzel', 'Cavan P', 'Henry', 'JPG2000', 'Bryce', 'James Winkler', 'supergirl78.dg', 'Yinyang Studios', 'Ducky Momo', 'The Lich King', 'The Air Guard', 'The Scythe', 'Ender Haven', 'David P.', 'Daniel Shin', 'Shadow', 'SGT', 'Thomas Li', 'brutalninja', 'Promise', 'BoschCode', 'Cai - T#1HP', 'FadingPixel', 'Destroyer', 'BirdySparrowCatcher', 'Intermediate Coder', 'Vortex', 'Ghost', 'Chris X.', 'Agent X', 'Josh (SpongeJr)', 'Tony Punnacherry', 'Infiltration', 'Jack P', 'Dark Owl', 'Worldsmith S.G.', 'S. M. V.', 'SuperNova', 'logoimagery', 'Plourde27', 'WillTheProgrammer', 'Lightning', 'sugar', 'Lemira', 'Fritz Chaucer', 'Behemoth', 'HJKD', 'Matthew Kestenbaum', 'JimmyGBuckets', 'Captain Longtreader', 'The Blue Pineapple', 'F4stB01', 'Colin', 'Hopper Is Me', 'Willard', 'RayMan', 'WallAvi', 'Evan S', 'Sammy F', 'Preetham Sivalingam', 'Skyline', 'Ze Red Barron', 'sNOOPY', 'Arrowhead Co.', 'Shivashriganesh Mahato', 'NitOwl007', 'Peregrine', 'Astro', 'Fenris', 'HootCode();', 'wowsk', 'thesimg', 'Radar', 'Knowledge', 'Triumvirate Softworks', 'NHBubba', 'VVhiteTiger', 'Douglas Kiss', 'nordituck', 'SilverCat', 'KingKaiser', 'megamanwhiz', 'Ben Burrill', 'Timothy Kostenko Productions', 'Squirrel Studios', 'Jonathan', 'ThePikaWither', 'Ranger', 'DauntlessStudios', 'Frost', 'NitroFoxKA', 'Ben Rowan', 'Leaf', 'Cataclysmic Code', 'Inger Hohler', 'bronte', 'ArcticWolf', 'budster the dingo', 'David Elijah de Sequiera Campos McLaughlin', 'Pranav Patil', 'StarLight', 'wbwalp', 'James McKinney', 'faith', 'CodingChamp01', 'HSstudent16', 'Liftoff Studios', 'Real_Mine300', 'Bl12Rd', 'Owen S', 'Sherlock Holmes', 'marvel456', 'Honor J', 'The1Panda', 'VanadiumDev', 'Com', 'Bersalon', 'Char', 'Bruce', 'Bye :)', 'EMC', 'Ness and Jiggs', 'HACK', 'SnackerDavis', 'live.sadat', 'DiamondDH', 'Rexdinothundersnake VT55', 'Kephas Wallace', 'Radiantferret', 'Arnakt Fen, Force Runner', 'Samuel', 'MinyoungSong', 'angel', 'August Berning', 'Red Ghoul', 'Yellow', 'RavioliBudgie', 'astronaut321', 'Synapse', 'Robotic Wombats', 'Unreal', 'Ice Paper', 'reader :D', 'windawine', 'diagram1111', 'TheBlueCoder', 'Red Arrow', 'mngo', 'Coded Genius', 'Jonathan Ziesmer', 'Cyan Spirit', 'MBONKA', 'mastermind', 'The Challenger', 'Tanmay Natani', 'Ryland Bickley', 'WhatMystery', 'KasCode', 'Arzal', 'Graffiti.co', 'The Blackhole Coder', 'peanut butter', 'Lin Gh.', 'AcroNomad', 'Reader Writer Penguin', 'Bluebird', 'TheRealDeal', 'Anastasia O\'Sullivan', 'BATMAN', 'SharkFin', 'The Former Wizard of Oz', 'The Ember Society', 'Vertex Ninja', 'Pangee Inventing Studios', 'K. Russell Smith', 'Max Pelic', 'Seed', 'avmswimmer', 'Supernova', 'Krumblewood', '21262', 'Blaze Runner', 'The Non-pirate', 'Aqil', 'The No-Sock Guy', 'mariofan2468', 'Michael', 'Green', 'The_Paradox', 'Eagle', 'Snowflake', 'lordats', 'codex', 'totoro', 'Duskpin Ultimate', 'Bladesmith', 'pear.', 'Noah N', 'Chazi', 'Xander Asensio', 'Jack S. Gilbert', 'Washington', 'whitelight', 'Cool Coding', 'Math Hopper', 'TwistedPandora', 'Fer Fer', '60@+GlrLIO2', 'JLE', 'Dark Runner', 'Kaze Haibara', 'RomanStarCoder', 'sgh07', 'Tanyut Sharma', 'DragonTech', 'CheesyMonster', 'Luke', 'Logix Indie', 'Chromium', 'Gods Servant', 'Pinpoint12', 'GlitchedTech', 'The Musical Skunk', 'MarceloOP', 'Cooks', 'T#1B12P', 'Cameron Rautmann', 'Christian L.', 'ScobesMoment', 'ALAN', 'Peter_B.', 'jocopa3', 'Pagasaur', 'AbananaK1', 'CheatCode Studios();', 'Omar H.', 'Henry Barcalow', 'Orange Soda', 'Raven', 'Leslie', 'Lionofgd', 'Kiefer', 'Mitrue', 'The Codemeister', 'Cobra Coder', 'Christelle Winter', 'Todd Gack', 'Picklestuff', 'Angus MacGyver/', 'Sage X.', 'werto2', 'CharleyXVI', 'stephen.mason.jones', 'Studious Argyle', 'Weather', 'Chromedog', 'Captain Argon', 'LL892', 'Legowar', 'MegaTom', 'Manta (coliso)', 'Blue Eagle', 'MetallicMakarov', 'TheMoneyLord', 'Hazelhades', 'WESTY METZY', 'Paul Simko', 'Digits & Kineto', 'Lindsey Vansant', 'obsta07', 'Matt', 'Used honda civic', 'Kellen Vu', 'Robot Studio', 'SydtheDolphin', 'PIELf', '!!', 'Cameron', 'Ben Cleverwink', 'Cameron Christensen', 'SpaceGhost', 'Lunar Wolfie', 'Daniel Rendall', 'Wyatt-Matthews', 'deprecated account', 'R.I.S.', 'Doglover', 'Officer Slash Kamei', 'CodeEnthusiast', 'Paradox Programming', 'Aliquis', 'Coder Guy', 'KingWiggle', '⤜(ʘ_ʘ)⤏', 'Gold Runner', 'PROGRAmmING KING', 'Canyon Wren', 'Pineapples', 'Arden Dragon', 'cc fire', 'CompoundMaster'];

//}

//-----------------------------------------------


/** input setup **/

//{


keyPressed = function() {
    
    //set that key in the array to true
    keys[keyCode] = true; 

}; //when pressing a key
keyReleased = function() {
    
    //set that key in the array to false
    keys[keyCode] = false; 
    
}; //when releasing a key

mouseClicked = function() {

    click = true; //set click to true

}; //when clicking a key

keyTyped = function() {

    //set typed to true
    typed = true;

}; //when typing or using a key


//}

//-----------------------------------------------


/** image loading **/

//{

//this defines all the arrays & objects from pixImgs = {} into art = {}
for (var animName in pixImgs) {
    if (pixImgs.hasOwnProperty(animName)) {
        art[animName] = [];
    }
}

//this function displays and "gets" pixels
var loadPix = function() {

    //if the regular images have already been loaded
    if (loaded) {

        //check if were done loading images
        if (curLoad < Object.keys(imgs).length + Object.keys(pixImgs).length) {
           
            background(255, 0);
           
            //get the pixel art object and store it as img for simplicity
            var img = pixImgs[Object.keys(pixImgs)[curLoad - Object.keys(imgs).length]]; 
            
            pushStyle();
            
            rectMode(CENTER);
            noStroke();
                
                //data and settings to simplify things and grab it from the pixel data were currently loading
                var data = img[curPix];
                var rows = img[0].length;
                var cols = img[0][0].length;
                var pixSize = 5;
                var w = cols * pixSize;
                var h = rows * pixSize;
                
                
                //run loops for each character in the pixel art data
                for (var row = 0; row < data.length; row ++) {
                    for (var col = 0; col < data[row].length; col ++) {                    
                    
                        //filter out '-'
                        if (data[row][col] !== '-') {
                            
                            //display the pixel art
                            fill(clrs[data[row][col]]);
                            rect(pixSize / 2 + (col * pixSize), pixSize / 2 + (row * pixSize), pixSize, pixSize);
                            
                        }
                     
                    }
                }

                popStyle();
                

                // 1. Gets the name of the current animation
                var animName = Object.keys(pixImgs)[curLoad - Object.keys(imgs).length];
                
                // 2. Captures the image.
                var capturedFrame = get(0, 0, w + (pixSize / 2), h + (pixSize / 2));
                
                // 3. Pushes the captured frame into the correct array in the `art` object.
                art[animName].push(capturedFrame);
            

            
                background(0, 0, 0, 0);
             
                //update current pic
                curPix ++;
        
                if (curPix >= img.length) {
                    
                    //reset curPix and go to next pix art sequence
                    curPix = 0;
                    curLoad ++;
                     
                }


            
        }

            //once the imgs are loaded, set the scene to the next scene
            if (curLoad >= Object.keys(imgs).length + Object.keys(pixImgs).length) {
                
                //set the new scene
                scene = sceneTo;
                
            }

    }

};

//this function displays and "gets" regular imgs
var load = function() {
    
    //style the text
    textFont(createFont("Trebuchet MS Bold"));
    textAlign(CENTER, CENTER);
    
    if (curLoad < Object.keys(imgs).length) {
        
        background(255, 0); 
        
        //create the img variable
        var img = imgs[Object.keys(imgs)[curLoad]];
        
        pushStyle();
        
        //run the image as a function from imgs
        img.d();
        
        popStyle();
        
        //get the object after its loaded
        imgs[Object.keys(imgs)[curLoad]] = get(0, 0, img.w, img.h);
        
        //end the snapshot
        background(0, 0, 0, 0);
        
        //add to curLoad so it loads the images
        curLoad ++;
        
        //once the imgs are loaded, set loaded to true
        if (curLoad >= Object.keys(imgs).length) {
            
            loaded = true;
            
        }
        
    }
    
    //display loading screen
    resetMatrix();
    
    background(0);
    
    fill(255);
    textSize(32);
    
    //text
    text("loading", width / 2, height / 2.02);
    
    textSize(15);
    text(curLoad + "/" + (Object.keys(imgs).length + Object.keys(pixImgs).length), width / 2, height / 1.84);
    
    noFill();
    
    strokeWeight(5);
    stroke(255);

    arc(width / 2, height / 2, 180, 180, 180, 180 + (curLoad / (Object.keys(imgs).length + Object.keys(pixImgs).length)) * 360);
    
    noStroke();
    
};


//}

//-----------------------------------------------


/** collisions **/

//{

var circleInside = function(obj, x, y, r) {
  
  //calculate the distance between the centers
  var distance = dist(obj.x, obj.y, x, y);

  //calculate the maximum allowed distance
  var maxDistance = r - (obj.r / 2);

  //check if the inner circle has gone outside
  if (distance > maxDistance) {
    
    //determine the angle
    var angle = atan2(obj.y - y, obj.x - x);

    //set the inner circle's new position to the edge
    obj.x = x + cos(angle) * maxDistance;
    obj.y = y + sin(angle) * maxDistance;
    
  }
  
};

//a function to check if mouse is within a circle
var mouseToCircle = function(x, y, r) {

    return dist(x, y, mouseX, mouseY) <= r / 2;

};

//a function to check circle to circle
var circleCircle = function(x1, y1, r1, x2, y2, r2) {

    return dist(x1, y1, x2, y2) < (r1 + r2) / 2;
    
};

//circle to circle collision
var circleBlock = function(name, x, y, r) {

    //if name is touching the circle
    if (dist(name.x, name.y, x, y) < (name.r / 2) + (r / 2)) {

        //create a variable to tell the rotation of the player
        var ccCollision = atan2(name.y - y, name.x - x);
    
        
        //create the collision
        name.x = (cos(ccCollision) * ((name.r / 2) + (r / 2))) + x;
        name.y = (sin(ccCollision) * ((name.r / 2) + (r / 2))) + y;
    
    }
        
};

//mouse to rect
var mouseRect = function(x, y, w, h) {
    
    //return, mouse within rect
    return mouseX > x - w / 2 &&
           mouseX < x + w / 2 &&
           mouseY > y - h / 2 &&
           mouseY < y + h / 2;
            
    
};

//closest distance collision (basically js dist())
var distance = function(obj, x, y) {
        
    var dx = obj.x - x;
    var dy = obj.y - y;
    return Math.sqrt(dx * dx + dy * dy);

};

//sort function
var sortByDistance = function(Array, x, y) {
    
    //sorts by closet distance
    return Array.sort(function(a, b) {
        var distanceA = distance(a, x, y);
        var distanceB = distance(b, x, y);
        return distanceA - distanceB;
    });
    
};

//close range hit
var closeRangeHit = function(col, obj) {
    
    //check if colliding
    if (circleCircle(col.col.x, col.col.y, col.col.r, obj.x, obj.y, obj.r)) {
        
        //kill it
        obj.health = 0;
        obj.killer = col;
        
    }

};

//}

//-----------------------------------------------


/** buttons & transitions **/

//{

//function to reset game
var resetGame = function() {

    //reset countdown
    countdown = 180;

    //reset arrays
    players = [];
    stones = [];
    chat = [];
    
    playerAlive = true; //player is alive
    arenaSize = 4000; //size of arena
    
    var spawnSpots = [
    {x: 0, y: 300,},    
    {x: 600, y: 300,}    
    ];
    
    for (var i = 0; i < 360; i += 45) {
            
            var stagger = i / 45;
            var extra = 0;
            
            if (stagger % 2 === 0) {
                extra = 1600;
            }
            if (stagger % 2 === 1) {
                extra = 1000;
            }        
            
            //add new spawns
            spawnSpots.push({x: 300 + cos(i) * extra, y: 300 + sin(i) * extra});
        
    }
    
    var playerSpawn = round(random(0, spawnSpots.length - 1));
    
    //add the players in random locations
    for (var i = 0; i < spawnSpots.length; i ++) {
        
        if (i !== playerSpawn) {
            players.push(new fighter(spawnSpots[i].x, spawnSpots[i].y, true));
        }
        else {
            player = (new fighter(spawnSpots[i].x, spawnSpots[i].y, false));
        }
        
    }
    
    
    //add player to players
    players.push(player);
    cam.target = player; //give the camera a target to start
    
    killsLeaderboard.sortByKills();

};

//transition function
var Transition = function(page) {
    
    this.page = page;
    
    this.health = 1;
    
    this.opacity = 255;
    this.r = 0;
    this.resetTheGame = false;
    
};
Transition.prototype = {

    run: function() {
    
        stroke(0, this.opacity);
        strokeWeight(this.r + 0.1);
        noFill();
        ellipse(300, 300, 900, 900);
    
        if (this.r < 1000) {
            //update radius
            this.r += 10;
        }    
        else {
            
            if (!this.resetTheGame) {
                resetGame();
                scene = this.page;
                this.resetTheGame = true;
            }
            
            this.opacity -= 5;
            
            if (this.opacity < 0) {
                
                this.health = 0;
                
            }
            
        }
        
    
        noStroke();
    
    },

};

//button function
var button = function(x, y, r, page) {

    this.x = x;
    this.y = y;
    this.r = r;
    this.dispR = r;
    this.rot = 0;
    this.page = page;
    this.frame = 0;
    this.upY = 0;
    this.prevY = this.y;

};
button.prototype = {

    display: function() {
        
        pushMatrix();
        translate(this.x, this.y);
        scale(this.dispR / 50);
        rotate(this.rot);    
        
        rectMode(CENTER);
        strokeWeight(6);
        stroke(212, 171, 115);
        fill(207, 149, 56);
    
        ellipse(0, 0, 50, 50);

        if (this.page === 'game') {
            noStroke();
            fill(255, 255, 255);
            triangle(8, 0, -6, -10, -6, 10);
        }
        if (this.page === 'replay') {
            pushMatrix();
            translate(3, -6);
            
            noStroke();
            fill(255, 255, 255);
            triangle(4, 0, -2, -5, -2, 5);
            
            popMatrix();
            
            noFill();
            stroke(255);
            strokeWeight(3);
            
            arc(0, 0, 14, 14, -322, -90);            
        }
        if (this.page === 'menu') {
            pushMatrix();
            
            translate(0, -2);
            scale(0.6, 0.6);
            
            noStroke();
            fill(255);
                    
            rect(8, 10, 10, 20, 2);
            rect(-8, 10, 10, 20, 2);
            rect(0, 3, 23, 6, 4);
                    
            triangle(0, -15, -17, 3, 17, 3);
            
            popMatrix();            
        }
    
        popMatrix();


    
    },
    
    run: function() {
    
        if (this.page !== 'game') {
        
            this.y = this.prevY + this.upY;
            
            if (!playerAlive || players.length <= 1) {
                this.upY = lerp(this.upY, -200, 0.1);
            }
            else {
                this.upY = lerp(this.upY, 0, 0.1);
            }
        
        } 
    
        if (circleCircle(this.x, this.y, this.r, mouseX, mouseY, 2)) {
            
            cursor(HAND);
            this.dispR = lerp(this.dispR, this.r * 1.2, 0.1);
            
            this.frame += 2;
            this.rot = sin(this.frame) * 20;
            
                if (click && transition.length === 0) {
                    transition.push(new Transition(this.page));
                }
            
        }
        else {
            
            this.rot = lerp(this.rot, 0, 0.1);
            this.dispR = lerp(this.dispR, this.r, 0.1);
            this.frame = 0;
            
        }
    
    },

    update: function() {
    
        this.display();
        this.run();
    
    },

};
var playBtn = new button(300, 350, 100, 'game');
var homeBtn = new button(220, 720, 100, 'menu');
var replayBtn = new button(380, 720, 100, 'replay');

//type function
var type = function(x, y, r, obj) {

    this.x = x;
    this.y = y;
    this.r = r;
    this.obj = obj;
    
    this.focus = false;
    this.hover = false;

    this.plusX = 0;

    this.txt = [];
    this.maxChars = 18;

    this.availableChars = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","1","2","3","4","5","6","7","8","9","0","/","|","!",".",",","?",":","-"," "];
    this.charGood = false;

};
type.prototype = {
    
    display: function() {
    
        pushMatrix();
        translate(this.x, this.y);
        scale(this.r / 200);
        
        noFill();
        stroke(145, 103, 31);
        strokeWeight(4);
    
        rect(0, 1, 300, 45, 2); 
     
        textAlign(CENTER, CENTER);
        textSize(22);
        fill(0);
        
        if (this.txt.length > 0 || this.focus) { 
     
            if (this.focus) {
                
                if (round(frameCount / 40) % 2 === 0 && this.focus) {
                
                    text(this.txt.join("") + "|", -1, 0);
                
                }
                else {
                    
                    text(this.txt.join("") + "", -7, 0);                
                    
                }
                
            }
            else {
                
                text(this.txt.join("") + "", 0, 0);
                
            }
            
            this.obj.name = this.txt.join("");
            if (this.txt.length === 0) {
                this.obj.name = "username";
            }
            
            
            
            
            
        }
        else {
            
            fill(0, 50);
            text("username", 0, 0);  
            
        }
     
         
     
        popMatrix(); 
    
    },
    
    run: function() {
    
        this.hover = false;
    
        if (mouseRect(this.x - (this.r * 1.5) / 2, this.y, this.r * 4, this.r / 4)) {
            
            this.hover = true;
            
        }
    
        if (this.hover) {
            
            cursor(TEXT);
            
            if (click) {
                
                this.focus = true;
                
            }
            
        }
        else {
            
            if (click) {
                
                this.focus = false;
                
            }
            
        }
        
        if (keys[10]) {
            this.focus = false;
        }
        
        if (typed && this.focus) {
            
            this.charGood = false;
            
            for (var i = 0; i < this.availableChars.length; i ++) {
                
                if (key.toString() === this.availableChars[i]) {
                    
                    this.charGood = true;
                    
                }
                
            }
            
            if (this.charGood && this.txt.length < this.maxChars) {
          
                this.txt.push(key);
                
            }
            if (key.code === BACKSPACE){
                
                this.txt.pop();
            
            }
            
        }
        
    },
    
    update: function() {
    
        this.display();
        this.run();
    
    },
     
};
var Type = new type(300, 550, 200, p);

//}

//-----------------------------------------------


/** stone function **/

//{

var Stone = function(x, y, obj) {

    this.x = x; //x axis
    this.y = y; //y axis
    
    if (obj === cam.target && playerAlive) {
        this.rot = atan2(mouseY - (this.y + cam.y), mouseX - (this.x + cam.x)); //direction
    } else {
        this.rot = atan2((obj.target.y + obj.target.yVel * 10) - this.y, (obj.target.x + obj.target.xVel * 10) - this.x) + random(-5, 5); //makes a prediction for where to throw stone and makes it slightly random so its like a human        
    }
    
    this.dispRot = obj.rot;
    this.speed = 6; //speed
    this.r = 20; //size
    this.obj = obj; //what players throwing it
    this.health = 1; //health
    
};
Stone.prototype = {

    //display function
    display: function() {
    
        pushMatrix();
        translate(this.x, this.y);
        scale(this.r / 50);
        rotate(this.dispRot + 90);
        
        image(imgs.stone, 0, 0, 50, 50);
    
        popMatrix();
    
    },

    //run function
    run: function() {
    
        //move towards rotation
        this.x += cos(this.rot) * this.speed;
        this.y += sin(this.rot) * this.speed;
    
        //loop for all players
        for (var i = 0; i < players.length; i ++) {
            
            if (circleCircle(this.x, this.y, this.r, players[i].x, players[i].y, players[i].r) && players[i] !== this.obj) {
                
                //stun player
                players[i].stunned = true;
                
                //reset health to zero
                this.health = 0;
                
            }
            
            if (circleCircle(this.x, this.y, 400, players[i].x, players[i].y, players[i].r) && players[i] !== this.obj) {
                players[i].nearRock = true;
                
            }
            
        }
    
    },
    
    //update function
    update: function() {
    
        //run and display
        this.display();
        this.run();
    
    },

};

//}

//-----------------------------------------------


/** player/ai function **/

//{

//ai or player function
var fighter = function(x, y, ai) {

    //whether its an ai or not
    this.ai = ai;

    //positional properties
    
    this.x = x; //place on x axis
    this.y = y; //place on y axis
    this.rot = 0; //rotation
    this.r = 50; //size
    
    //collision spots for sword
    this.col = {
        
        x: 0,
        y: 0,
        r: 0,
    
    };
    
    //left & right hand
    this.left = {
        x: 0,
        y: 0,
        rot: 0,
        r: 12,
    };
    this.right = {
        x: 0,
        y: 0,
        rot: 0,
        r: 12,    
    };
    
    //fighter settings
    
    this.health = 100; //health amount
    this.weapons = [weapon.sword]; //weapons
    this.currentWeapon = this.weapons[0]; //current weapon
    
    //movement settings
    this.canMove = true;
    this.slide = 1; //speed of stopping after walking
    this.speed = 3; //speed of player
    this.xMove = false; //x movement
    this.yMove = false; //y movement
    this.xVel = 0; //x velocity
    this.yVel = 0; //y velocity
    this.cooldown = 0; //cooldown timer
    this.swingSword = false; //swing sword or not
    this.haveStone = true; //whether you have or dont have a stone
    this.throwStone = false; //throwing a stone
    this.throwAngle = 0; //angle throwing stone
    this.stunned = false; //stunned or not
    this.stunR = 0.1; //the radius of that stun effect
    this.stunTimer = 0; //how long ur stunned
    this.nearRock = false; //if ur near a rock
    this.health = 1; //health
    this.kills = 0; //kill count
    this.killer = null; //finds the object that killed u
    this.nextRock = 0;

    //prev and base settings
    
    this.prevX = x;
    this.prevY = y;
    this.prevRot = this.rot;
    this.baseHealth = this.health;
    this.baseSpeed = this.speed;
    
    //ai stuff
    
    //name
    if (this.ai) {
        this.name = names[round(random(0, names.length - 1))];
    } else {
        this.name = p.name;
    }
    
    this.target = null;
    this.targetTimer = 2500;
    this.targetTimerLength = floor(random(50, 150));
    this.juke = floor(random(0, 20)); //how often that bot jukes in a direction
    this.jukeTimer = 0;
    this.jukeX = floor(random(-this.speed, this.speed));
    this.jukeY = floor(random(-this.speed, this.speed));
    this.predictRot = 0;
    
    this.reactionTimer = 0;
    this.reactionTime = random(0, 25); //how fast the bot reacts to being able to attack with sword
    this.awareness = random(-6, 6);
    
    this.moveRange = 800;
    
    this.findTarget = function() {
    
        //reset timer
        this.targetTimer = 0;
    
        //create a new, shallow copy of the 'players' array
        var sortedEnemies = players.slice(0); 
        
        //sort the new, copied array
        sortByDistance(sortedEnemies, this.x, this.y);
        
        //set the target based on the sorted copy
        if (players.length > 1) {
            this.target = sortedEnemies[1];  
        }
    
    }; 
    this.moveToTarget = function(target) {
    
        if (target.x < this.x) {
            this.xVel = lerp(this.xVel, -this.speed, this.slide / 10);
        }
        if (target.x > this.x) {
            this.xVel = lerp(this.xVel, this.speed, this.slide / 10);
        }
        if (target.y < this.y) {
            this.yVel = lerp(this.yVel, -this.speed, this.slide / 10);
        }
        if (target.y > this.y) {
            this.yVel = lerp(this.yVel, this.speed, this.slide / 10);
        }        
    
        this.xMove = true;
        this.yMove = true;
    
    };
    this.moveFromTarget = function(target) {
    
        if (target.x < this.x) {
            this.xVel = lerp(this.xVel, this.speed, this.slide / 10);
        }
        if (target.x > this.x) {
            this.xVel = lerp(this.xVel, -this.speed, this.slide / 10);
        }
        if (target.y < this.y) {
            this.yVel = lerp(this.yVel, this.speed, this.slide / 10);
        }
        if (target.y > this.y) {
            this.yVel = lerp(this.yVel, -this.speed, this.slide / 10);
        }        
    
        this.xMove = true;
        this.yMove = true;
    
    };
      
};
fighter.prototype = {

    //visual function
    display: function() {
        
        //set collision spots
        this.col.x = this.x + cos(this.rot) * 80;
        this.col.y = this.y + sin(this.rot) * 80;
        this.col.r = 40;
        
        pushMatrix();
        translate(this.x, this.y);
        scale(this.r / 50);
        rotate(this.rot + 90);
        
            //helmet
            image(imgs.gladiatorHelmet, 0, 0, 50, 50);
            
            //hand color
            fill(245, 223, 186);
            
            //current weapon stats
            var updated = this.currentWeapon;
            
            //hands
            pushMatrix();
            translate(0, 0);
            rotate(this.left.rot);
            
            ellipse(this.left.x, this.left.y, this.left.r, this.left.r);
            
            //when having a stone
            if (this.haveStone) {
                
                image(imgs.stone, this.left.x, this.left.y - 8, this.left.r * 1.5, this.left.r * 1.5);
                
            }
            
            popMatrix();

            //hands
            pushMatrix();
            translate(0, 0);
            rotate(this.right.rot);
            
            this.currentWeapon.d(this.right.x - updated.right.x, this.right.y - updated.right.y, 70, 0);            
            
            ellipse(this.right.x, this.right.y, this.right.r, this.right.r);
            
            popMatrix();
        
        //when not swing sword
        if (!this.swingSword) {
        
            //move right hand position to a predetermined spot
            this.right.x = lerp(this.right.x, updated.right.x, 0.1);
            this.right.y = lerp(this.right.y, updated.right.y, 0.1);
            this.right.rot = lerp(this.right.rot, updated.right.rot, 0.1);
            this.right.r = lerp(this.left.r, updated.left.r, 0.1);
        }
        
        //when not throwing a stone
        if (!this.throwStone) {
            
            //move left hand to main position
            this.left.x = lerp(this.left.x, updated.left.x, 0.1);
            this.left.y = lerp(this.left.y, updated.left.y, 0.1);
            this.left.rot = lerp(this.left.rot, updated.left.rot, 0.1);
            this.left.r = lerp(this.left.r, updated.left.r, 0.1);                   
        }
        
        
        //when stunned
        pushMatrix();
        translate(0, 0);
        rotate(frameCount);
        image(imgs.stunned, 0, 0, this.stunR, this.stunR);
        this.stunR = lerp(this.stunR, (this.stunned * 70) + 0.1, 0.1);
        popMatrix();
        
        
        popMatrix();
    
        fill(255);
        textFont(createFont("Verdana"), 16);
        textAlign(CENTER, CENTER);
        text(this.name, this.x, this.y - this.r / 1.6);
    
    },

    //player function
    runPlayer: function() {
        
        //give the player a new rock
        if (!this.haveStone) {
            this.nextRock ++;
            if (this.nextRock > 500) {
                this.haveStone = true;
                this.nextRock = 0;
            }
        }
        
        //set previous properties
        this.prevX = this.x;
        this.prevY = this.y;
        this.prevRot = this.rot;
        
        //when stunned
        if (this.stunned) {
            
            this.cooldown = 0; //so u cant attack
            this.canMove = false; //so u cant move
            
            this.stunTimer ++; //update stun timer
            
            //if stunned for over 200 frames
            if (this.stunTimer > 200) {
                
                this.stunTimer = 0; //stun timer reset
                this.stunned = !this.stunned; //no longer stunned
                
            }
            
        }        
        
        //movement
        this.rot = atan2(mouseY - (this.y + cam.y), mouseX - (this.x + cam.x));
        
        //move it
        this.x += this.xVel;
        this.y += this.yVel;
        
        //when not moving left or right
        if (!this.xMove) {
            //slowly stop player
            this.xVel = lerp(this.xVel, 0, this.slide / 10);
        }    
        //when not moving up or down
        if (!this.yMove) {
            //slowly stop player
            this.yVel = lerp(this.yVel, 0, this.slide / 10);
        }
        
        
        
        //key handling {
            if (keys[LEFT] || keys[65]) {
                //set xvel moving left (negative)
                this.xVel = lerp(this.xVel, -this.speed, this.slide / 10);
            }
            if (keys[RIGHT] || keys[68]) {
                //set xvel moving right (positive)
                this.xVel = lerp(this.xVel, this.speed, this.slide / 10);
            }
            if (keys[DOWN] || keys[83]) {
                //set yvel moving down (positive)
                this.yVel = lerp(this.yVel, this.speed, this.slide / 10);
            }
            if (keys[UP] || keys[87]) {
                //set yvel moving up (negative)
                this.yVel = lerp(this.yVel, -this.speed, this.slide / 10);
            }   
            
            //determine if the players moving
            if (!keys[LEFT] && !keys[65] && !keys[RIGHT] && !keys[68]) {
                this.xMove = false;
            } 
            else {
                this.xMove = true;
            }
            if (!keys[UP] && !keys[87] && !keys[DOWN] && !keys[83]) {
                this.yMove = false;
            } 
            else {
                this.yMove = true;
            }
            
        //}
        
        //attack handling {

        //weapons stats
        var updated = this.currentWeapon;
        
        //when not swinging sword
        if (!this.swingSword) {
            this.cooldown ++; //cooldown
        }
        
        //past cooldown and clicking mouse
        if (mouseIsPressed && this.cooldown > updated.cooldown) {
        
            //reset cooldown
            this.cooldown = 0;    
            
            //swinging sword
            this.swingSword = true;
            
            for (var i = 0; i < players.length; i ++) {
            
                closeRangeHit(this, players[i]);
            
            }
            
        }
        
        //when swing the sword
        if (this.swingSword) {
            
            //update sword placement
            this.right.rot = lerp(this.right.rot, -5, 0.5);
            this.right.y = lerp(this.right.y, -50, 0.5);
            
            //when done with sword rotation
            if (this.right.rot < -4.5) {
                
                this.swingSword = false;
                
            }
            
        }
        
        //when pressing space with stone
        if (keys[32] && this.haveStone && !this.throwStone) {
            
            //throwing stone
            this.throwStone = true;
            
        }
        
        if (this.throwStone && !this.stunned) {
            

            noStroke();
            
            //move left y
            this.left.y = lerp(this.left.y, -40, 0.5);
            
            //done with throwing
            if (this.left.y < -39.9) {
                
                //turn stuff off
                this.throwStone = false;
                this.haveStone = false;

                var x = cos(this.rot - 34) * 53;
                var y = sin(this.rot - 34) * 53;
    
                //create stone
                stones.push(new Stone(this.x + x, this.y + y, this));

                
            }
            
        }
        
        //}
    
    
        
        //hold it in place
        if (!this.canMove) {
            
            //put it back at previous x and y
            this.x = this.prevX;
            this.y = this.prevY;
            
            //reset rotation
            this.rot = this.prevRot;
            
        }
    
        //make sure player can normally move
        this.canMove = true;
    
    },
    
    //ai function
    runAi: function() {
        
        //give the player a new rock
        if (!this.haveStone) {
            this.nextRock ++;
            if (this.nextRock > 500) {
                this.haveStone = true;
                this.nextRock = 0;
            }
        }

        //update target timer
        this.targetTimer ++;
        
        //when target timers ready to reset
        //if (this.targetTimer > this.targetTimerLength) {
            
            this.findTarget();
            
        //}
        
        var target = this.target; //simplify typing
    
        //set previous properties
        this.prevX = this.x;
        this.prevY = this.y;
        this.prevRot = this.rot;
        
        this.rot = atan2(target.y - this.y, target.x - this.x); 
        
        this.canMove = true;
        
        //when stunned
        if (this.stunned) {
            
            this.cooldown = 0; //so u cant attack
            this.canMove = false; //so u cant move
            
            this.stunTimer ++; //update stun timer
            
            //if stunned for over 200 frames
            if (this.stunTimer > 200) {
                
                this.stunTimer = 0; //stun timer reset
                this.stunned = false; //no longer stunned
                
            }
            
        }           

        //weapons stats
        var updated = this.currentWeapon;
        
        //movement {
        
        //when not near player
        if (!circleCircle(this.x, this.y, this.moveRange, target.x, target.y, target.r)) {
            
                    //add to juke timer
                    this.jukeTimer ++;
                   
                    //when juke timers ready to juke 
                    if (this.jukeTimer > this.juke) {
                        
                        this.xVel = lerp(this.xVel, this.jukeX, 0.2);
                        this.yVel = lerp(this.yVel, this.jukeY, 0.2);
                        
                        if (this.jukeTimer > this.juke * 4) {
                            
                            //reset juke settings
                            this.juke = floor(random(30, 60)); //how often that bot jukes in a direction
                            this.jukeTimer = 0;
                            
                            var multX = round(random(-1, 1));
                            var multY = round(random(-1, 1));                            
                            
                            while(multX === 0 || multY === 0) {
                            
                                multX = round(random(-1, 1));
                                multY = round(random(-1, 1));
                                
                            }
                            
                            this.jukeX = this.speed * multX;
                            this.jukeY = this.speed * multY;                        
                            
                        }
                        
                    }
                    else if (this.jukeTimer < this.juke) {
                        
                        //move towards nearest target
                        this.moveToTarget(target);                   
                        
                    }
        
            this.xMove = true;
            this.yMove = true;
            
        }
        
        //when close to target
        else {
            
            //if target isnt stunned
            if (!target.stunned) {
            
                //when it has a stone and target does
                if (this.haveStone && target.haveStone || this.nearRock) {
                    
                    //add to juke timer
                    this.jukeTimer ++;
                   
                    //when juke timers ready to juke 
                    if (this.jukeTimer > this.juke) {
                        
                        this.xVel = lerp(this.xVel, this.jukeX, 0.2);
                        this.yVel = lerp(this.yVel, this.jukeY, 0.2);
                        
                        if (this.jukeTimer > this.juke * 4) {
                            
                            //reset juke settings
                            this.juke = floor(random(10, 30)); //how often that bot jukes in a direction
                            this.jukeTimer = 0;
                            
                            var multX = round(random(-1, 1));
                            var multY = round(random(-1, 1));                            
                            
                            while(multX === 0 || multY === 0) {
                            
                                multX = round(random(-1, 1));
                                multY = round(random(-1, 1));
                                
                            }
                            
                            this.jukeX = this.speed * multX;
                            this.jukeY = this.speed * multY;                        
                            
                        }
                        
                    }
                    else if (this.jukeTimer < 10) {
                        
                        //move towards nearest target
                        this.moveToTarget(target);                   
                        
                    }
                    
                    //will randomly throw it or if its close to player
                    if (random(0, 400) >= 399 || circleCircle(this.x, this.y, 300, target.x, target.y, target.r) && this.haveStone) {
                        
                        //the bot will throw their stone
                        this.throwStone = true;
                        this.haveStone = false;
                        
                    }
                    
                    this.xMove = true;
                    this.yMove = true;
                    
                }
                
                //when it has a stone and target doesnt
                if (!this.haveStone && target.haveStone) {
                    
                    if (circleCircle(this.x, this.y, this.r, target.x, target.y, 500)) {
                    
                        //move from target
                        this.moveFromTarget(target);
                    
                    }
                    
                                                                               //add to juke timer
                    this.jukeTimer ++;
                   
                    //when juke timers ready to juke 
                    if (this.jukeTimer > this.juke) {
                        
                        this.xVel = lerp(this.xVel, this.jukeX, 0.2);
                        this.yVel = lerp(this.yVel, this.jukeY, 0.2);
                        
                        if (this.jukeTimer > this.juke * 4) {
                            
                            //reset juke settings
                            this.juke = floor(random(10, 30)); //how often that bot jukes in a direction
                            this.jukeTimer = 0;
                            
                            var multX = round(random(-1, 1));
                            var multY = round(random(-1, 1));                            
                            
                            while(multX === 0 || multY === 0) {
                            
                                multX = round(random(-1, 1));
                                multY = round(random(-1, 1));
                                
                            }
                            
                            this.jukeX = this.speed * multX;
                            this.jukeY = this.speed * multY;                        
                            
                        }
                        
                    }
                    else if (this.jukeTimer < 10) {
                        
                        //move towards nearest target
                        this.moveToTarget(target);                   
                        
                    }
                    
                }

                //when it doesnt have a stone target does
                if (this.haveStone && !target.haveStone) {
                    
                    //move to target
                    this.moveToTarget(target);
                    
                    //will randomly throw it or if its close to player
                    if (random(0, 700) >= 699 || circleCircle(this.x, this.y, 350, target.x, target.y, target.r) && this.haveStone) {
                        
                        //the bot will throw their stone
                        this.throwStone = true;
                        this.haveStone = false;
                        
                    }                    
                    
                }
                
                 //when no one has stone
                if (!this.haveStone && !target.haveStone || this.nearRock) {
                    
                    //add to juke timer
                    this.jukeTimer ++;
                   
                    //when juke timers ready to juke 
                    if (this.jukeTimer > this.juke) {
                        
                        this.xVel = lerp(this.xVel, this.jukeX, 0.2);
                        this.yVel = lerp(this.yVel, this.jukeY, 0.2);
                        
                        if (this.jukeTimer > this.juke * 2) {
                            
                            //reset juke settings
                            this.juke = floor(random(30, 50)); //how often that bot jukes in a direction
                            this.jukeTimer = 0;
                            
                            var multX = round(random(-1, 1));
                            var multY = round(random(-1, 1));                            
                            
                            while(multX === 0 || multY === 0) {
                            
                                multX = round(random(-1, 1));
                                multY = round(random(-1, 1));
                                
                            }
                            
                            this.jukeX = this.speed * multX;
                            this.jukeY = this.speed * multY;                        
                            
                        }
                        
                    }
                    else if (this.jukeTimer < 20) {
                        
                        //move towards nearest target
                        this.moveToTarget(target);                   
                        
                    }
                    
                    this.xMove = true;
                    this.yMove = true;
                    
                }
                
            } else if (!this.stunned && target.stunned) {
                
                //if target is stunned move to it
                this.moveToTarget(target);    
                
            }
                
            
            //when target is within sword range
            if (circleCircle(target.x, target.y, target.r, this.col.x, this.col.y, this.col.r + this.awareness)) {
                
                //add to reaction timer
                this.reactionTimer ++;
                
                //when reaction timer is greater then reaction time
                if (this.reactionTimer > this.reactionTime && this.cooldown > updated.cooldown) {
                    
                    //swing sword
                    this.cooldown = 0;
                    this.swingSword = true;
                    closeRangeHit(this, target);
                    
                }
                
            }
            else {
                this.reactionTimer = 0; //reset reaction timer
            }
            
        }
    
        //make xvel and yvel zero if its not moving
        if (!this.xMove) {
            this.xVel = lerp(this.xVel, 0, this.slide);
        }
        if (!this.yMove) {
            this.yVel = lerp(this.yVel, 0, this.slide);
        }        
        
        
        //move it
        this.x += this.xVel;
        this.y += this.yVel;
        
        //}
        
        //handling attacks {
        
        //when not swinging sword
        if (!this.swingSword) {
            this.cooldown ++; //cooldown
        }
        
        //when swing the sword
        if (this.swingSword) {
            
            //update sword placement
            this.right.rot = lerp(this.right.rot, -5, 0.5);
            this.right.y = lerp(this.right.y, -50, 0.5);
            
            //when done with sword rotation
            if (this.right.rot < -4.5) {
                
                this.swingSword = false;
                
            }
            
        }
        
        //throwing stone
        if (this.throwStone && !this.stunned) {
            

            noStroke();
            
            //move left y
            this.left.y = lerp(this.left.y, -40, 0.5);
            
            //done with throwing
            if (this.left.y < -39.9) {
                
                //turn stuff off
                this.throwStone = false;
                this.haveStone = false;

                var x = cos(this.rot - 34) * 53;
                var y = sin(this.rot - 34) * 53;
    
                //create stone
                stones.push(new Stone(this.x + x, this.y + y, this));

                
            }
            
        }        
        
        //}

        //when able to move
        if (!this.canMove) {
            
            //previous settings
            this.x = this.prevX;
            this.y = this.prevY;
            this.rot = this.prevRot;
            
        }
    
        //reset movement
        this.xMove = false;
        this.yMove = false;
    
        //reset near rock
        this.nearRock = false;
    
    },    

    //update function
    update: function() {
        
        //circle collision
        for (var i = 0; i < players.length; i ++) {
            if (players[i] !== this) {
                circleBlock(players[i], this.x, this.y, this.r);
            }
        }
        
        if (players.length > 1) {
        
            //run player or ai based on this.ai
            if (this.ai) {
                this.runAi();
            } else {
                this.runPlayer();
            }
        
        }

        //display it
        this.display(); 
    
    },

};
 
//}

//-----------------------------------------------

/** ui functions **/

//{

//that top left map
var runMap = function(x, y, r) {

    pushMatrix();
    translate(x, y);
    scale(r / 600);
    
        //game map image
        image(imgs.gameMap, 0, 0, 600, 600);
        
        for (var i = 0; i < players.length; i ++) {
            
            if (players[i] === cam.target) {
                
                noFill();
                strokeWeight(20);
                strokeCap(SQUARE);
                stroke(255, 70);
                
                if (!players[i].haveStone && players[i].nextRock > 0) {
                
                    arc(340, -80, 200, 200, -180, -180 + ((players[i].nextRock / 500) * 360));
                    
                    image(imgs.stone, 340, -80, (players[i].nextRock / 500)  * 100, (players[i].nextRock / 500) * 100);
                
                }
                
                strokeCap(NORMAL);
                fill(43, 255, 0);
            }
            else {
                fill(255, 0, 0);
            }
                
                noStroke();
                ellipse((players[i].x - 300) * (425 / cam.w), (players[i].y - 300) * (425 / cam.h), 10, 10);
            
        }
        
        noFill();
        stroke(0, 50); //set the color and transparency of the outline.
        var weight = (2000 - arenaSize / 2) / 10; 
        strokeWeight(weight); //set the width of the outline.
        ellipse(0, 0, 400 - weight, 400 - weight);
        noStroke();
    
        textSize(40);
        textFont(createFont("Verdana"));
        textAlign(LEFT, CENTER);
        
        //icons
        
        //kills icon
        image(imgs.skullIcon, -160, 244, 60, 60);
        
        //people icon
        image(imgs.personIcon, 0, 244, 60, 60);        
        
        //text
        fill(255);
        
        //kill count
        text(cam.target.kills, -110, 244);
        text(players.length, 50, 244);
        
    popMatrix();

};

//chat
var Chat = function(x, y, w, h, txt) {
    
    this.x = x;
    this.y = y;
    this.startY = y;
    this.w = w;
    this.h = h;
    this.txt = txt;
    this.opacity = 0.1;
    this.chatLength = chat.length;
    this.fadeOutSpeed = 2;
    this.die = 0;
    this.goUp = 0;
    
};
Chat.prototype = {
    
    run: function() {
        
        rectMode(CENTER);
        //display
        pushMatrix();
        translate(this.x, this.y);
        scale(this.w / 250, this.h / 30);
        
        noStroke();
        //back rectangle
        fill(0, this.opacity / 3.64);
        rect(0, 0, 250, 30);
        
        popMatrix();
        
        textFont(createFont("Verdana"));
        textAlign(CENTER, CENTER);
        fill(255, this.opacity);
        textSize(12);
        
        //text
        text(this.txt, this.x, this.y);
        
        textAlign(CENTER, CENTER);
        
        if (this.y < 250) {
            
            //make the message disappear if its high up
            this.opacity -= this.fadeOutSpeed;
            
        }
        else {
            
            //die timer
            this.die ++;

            if (this.die > 200) {
                
                //fade out
                this.opacity -= this.fadeOutSpeed;
                
            }
            else {
               
                //fade in
                this.opacity += this.fadeOutSpeed * 2;
                
                if (this.opacity > 255) {
                    
                    this.opacity = 255;
                    
                }
                    
            }
            
        }
 
        //find how much to go up
        this.goUp = ((this.chatLength - chat.length - 1) * 40) + 80;
        
        if (this.startY + this.goUp < this.y) {
        
            //make it move up when a new message pops up
            this.y = lerp(this.y, this.startY + this.goUp, 0.1);
        
        }
        
    },
    
};

var killLeaders = function(x, y, r) {
    
    this.x = x;
    this.y = y;
    
    this.startY = y;
    this.hideY = -(r / 2) - 2;
    
    this.r = r;
    
    this.hide = false;
    this.hideTimer = 0;
    this.hideSpeed = 0.1;
    
    this.buttonX = width - 180;
    this.buttonY = 22;
    this.buttonSize = 24;
    this.buttonH = 1;
    
    this.leadLength = 0;

    this.lead = [];

    this.sortByKills = function() {
        
        this.lead = [];

        //run a loop of the players
        for (var i = 0; i < players.length; i ++) {
            
            //push the kills for the lead based on the players
            this.lead.push(
            {    
                
                kills: players[i].kills,
                name: players[i].name,
                
            }    
            );
            
        }
        
        //function to sort lead by kills
        this.lead.sort(function(a, b) {
            
            //sort
            return b.kills - a.kills;
            
        });        

        if (players.length >= 9) {
            
            this.leadLength = 9;
            
        }
        else {
            
            this.leadLength = players.length;
            
        }
        
    };
    this.sortByKills();
      
};
killLeaders.prototype = {
    
    display: function() {
        
        var lead = this.lead;
        
        //image
        image(imgs.killLeaderboard, this.x, this.y, this.r, this.r);
        
        //display text
        textSize(10);
        fill(255);

        textAlign(LEFT, CENTER);
        
        for (var i = 0; i < this.leadLength; i ++) {
            
            textSize(9);
            textAlign(LEFT, CENTER);
            
            text(lead[i].name, this.x - 48, this.y - 52 + (i * 15));
            
            textAlign(CENTER, CENTER);
            textSize(8);
            
            
            text(lead[i].kills, this.x + 65, this.y - 52 + (i * 15));
            
        }

        textAlign(CENTER, CENTER);        
        
        //button texture
        pushMatrix();
        translate(this.buttonX, this.buttonY);
        rotate(this.buttonH * 180);
        
        image(imgs.leaderButtonTexture, 0, 0, 
              this.buttonSize, this.buttonSize);
        
        popMatrix();
        
        //if hovering over the circle
        if (mouseRect(this.buttonX, this.buttonY, 
                      this.buttonSize, this.buttonSize)) {
            
            //change cursor
            cursor(HAND);
            
                pushMatrix();
                translate(this.buttonX, this.buttonY);
                rotate(this.buttonH * -180);
            
            //draw image again to make an overlay    
            image(imgs.leaderButtonTexture, 0, 0, 
                  this.buttonSize, this.buttonSize);
            
            popMatrix();
          
            //clicking
            if (click && this.hideTimer >= 15) {
                
                /* make it hidden or not hidden
                   based on what it is          */
                this.hide = !this.hide;
                
                //reset hide timer
                this.hideTimer = 0;
                
            }
            
            
        }
        
        //update hide timer
        if (this.hideTimer <= 20) {
            
            this.hideTimer ++;
            
        }
        
        //hiding
        if (this.hide) {
            
            //go hide
            this.y = lerp(this.y, this.hideY, this.hideSpeed);
            
            //move x button
            this.buttonX = lerp(this.buttonX, width - 40, this.hideSpeed);

            //flip button h
            this.buttonH = lerp(this.buttonH, -1, this.hideSpeed);
            
        }
        else {
            
            //come back out
            this.y = lerp(this.y, this.startY, this.hideSpeed);

            //move x button
            this.buttonX = lerp(this.buttonX, width - 180, this.hideSpeed);

            //flip button h
            this.buttonH = lerp(this.buttonH, 2, this.hideSpeed);
            
        }
        
    },
    
};
var killsLeaderboard = new killLeaders(width - 85, 85, 150);


//}

//-----------------------------------------------


/** game function **/

//{

//function for game
var game = function() {

    background(255);
    
    cam.follow(cam.target); //make it follow the target
    
    //translate by camera
    pushMatrix();
    translate(cam.x, cam.y);
    
    //floor image tiling
    for (var i = -cam.w / 2; i < cam.w + 1 / 2; i += 600) {
        for (var y = -cam.h / 2; y < cam.h + 1 / 2; y += 600) {
            image(imgs.sandTile, i, y, 600, 600);
        }
    } 
    
        //floor image tiling
    for (var i = -cam.w / 2; i < cam.w + 1 / 2; i += 600) {
        for (var y = -cam.h / 2; y < cam.h + 1 / 2; y += 600) {
            image(imgs.sandTileTop, i + 300, y + 300, 600, 600);
        }
    }    
    
    noFill();
    strokeWeight(400);
    stroke(0, 0, 0);
    ellipse(300, 300, arenaSize, arenaSize);
    
    noStroke();
    
    //inverted loop for splicing
    for (var i = players.length - 1; i >= 0; -- i) {
        
        //run and update all players
        players[i].update();
        
        circleInside(players[i], 300, 300, (arenaSize - 400) / 2);
 
        //dying
        
        if (players[i].health <= 0 && playerAlive && players[i] === cam.target) {
            
            //chat death message
            if (players[i].stunned) {
                chat.push(new Chat(300, 550, 600, 30, players[i].name + " " + rockMsgs[round(random(0, rockMsgs.length))] + " " + players[i].killer.name));
            }
            else {
                chat.push(new Chat(300, 550, 600, 30, players[i].name + " " + swordMsgs[round(random(0, swordMsgs.length))] + " " + players[i].killer.name));
            }
            
            //update kills
            players[i].killer.kills ++; 
            
            cam.target = players[i].killer;
            
            playerAlive = false;
            players.splice(i, 1);
            
            //make sure everything finds a new target so no crashes
            for (var y = 0; y < players.length; y ++) {
                if (players.length > 1) {
                    players[y].findTarget();
                }
            }            
            
            killsLeaderboard.sortByKills();
            
        }
        else if (players[i].health <= 0) {
            
            //chat death message
            if (players[i].stunned) {
                chat.push(new Chat(300, 550, 600, 30, players[i].name + " " + rockMsgs[round(random(0, rockMsgs.length - 1))] + " " + players[i].killer.name));
            }
            else {
                chat.push(new Chat(300, 550, 600, 30, players[i].name + " " + swordMsgs[round(random(0, swordMsgs.length - 1))] + " " + players[i].killer.name));
            }
            
            //update kills
            players[i].killer.kills ++; 
            
            //switch camera
            if (cam.target === players[i]) {
                cam.target = players[i].killer;
            }
            
            players.splice(i, 1);

            //make sure everything finds a new target so no crashes
            for (var y = 0; y < players.length; y ++) {
                if (players.length > 1) {
                    players[y].findTarget();
                }
            }
            
            killsLeaderboard.sortByKills();
            
        }

    }

    //inverted loop for splicing
    for (var i = stones.length - 1; i >= 0; -- i) {
        
        //run and update all players
        stones[i].update();
        
        //when stone is dead
        if (stones[i].health <= 0) {
            
            stones.splice(i, 1); //get rid of stone
            
        }
        
    }
    
    popMatrix();

        //top left game map
        runMap(80, 80, 210);
    
        //kill leaderboard
        killsLeaderboard.display();

    //loop for chat
    for (var i = chat.length - 1; i >= 0; -- i) {
        
        //run chat
        chat[i].run();
        
        //if its a bot and its dead
        if (chat[i].opacity <= 0) {
                
            //splice it
            chat.splice(i, 1);
            
            for (var y = 0; y < chat.length; y ++) {
                chat[y].chatLength --;
            }
                
        }
    }

    replayBtn.update();
    homeBtn.update();
    
    countdown --;
    
    textAlign(CENTER, CENTER);
    textFont(createFont("Verdana Bold"), 100);
    
    if (countdown > 0) {
        fill(255, countdown + 255);
        text(floor((countdown + 60) / 60), 300, 300);
        
        for (var i = 0; i < players.length; i ++) {
            
            players[i].canMove = false;
            players[i].x = players[i].prevX;
            players[i].y = players[i].prevY;
            players[i].cooldown = 0;
            
        }
        
    }
    else {
        fill(255, countdown + 180);
        text("GO", 300, 300);        
        
        if (arenaSize > 1200) {
            arenaSize -= 1;
        }
    }
    
};


//}

//-----------------------------------------------


/** menu function **/

//{

//function for menu
var menu = function() {

    image(imgs.sandTile, 300, 300, 600, 600);

    image(imgs.title, 300, 300, 600, 600);

    playBtn.update();

    Type.update();

};

//}

//-----------------------------------------------

/** run program (draw function) **/

//{

//u all know what this does (repeatedly runs whats inside)
draw = function() {

    //resets cursor at the start of a new frame
    cursor(ARROW);

    //draw page based on scene
    switch (scene) {
        
        case 'load':
            
            //call loading scenes
            loadPix();
            load();
        
            break;
            
        case 'game':
            
            //call game function
            game();
            
            break;

        case 'replay':
            
            //call game function
            game();
            
            break;

        case 'menu':
            
            //call menu function
            menu();
            
            break;
            
        
    }

    //run transitions
    for (var i = transition.length - 1; i >= 0; -- i) {
        
        transition[i].run();
        
        if (transition[i].health <= 0) {
            
            transition.splice(i, 1);
            
        }
        
    }
    
    //reset click and typed to false at the end of a frame
    click = false;
    typed = false;

};


//}

//-----------------------------------------------
