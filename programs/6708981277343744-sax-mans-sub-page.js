/************\
|            |
|            |
|            |
|            |
|            |
|            |
|            |
|            |
|            |
|MY SUB PAGE!|
|            |
|            |
|            |
|            |
|            |
|            |
|            |
|            |
|            |
|            |
\************/



var currentScene;
noStroke();
   
//ball vars
var ballSpeedY = 1;
var ballSpeedX = 1;
var ballX = 0;
var ballY = 0;
var x = 100;
var y = 0;
var speedX = 1;
var speedY = 1;

//Sax vars
var sx = -51;
var sy = 28;
    
//Start
var Start = function() {
    currentScene = 1;
    
    background(133, 133, 133);
    
    //Sax
    fill(random(150, 186), random(175, 186), random(186, 186));

    //foundation for Saxophone
    beginShape();
    curveVertex(sx + 1271, sy + 278);
    curveVertex(sx + 330, sy + 46);
    curveVertex(sx + 247, sy + 305);
    curveVertex(sx + 198, sy + 213);
    curveVertex(sx + 148, sy + 267);
    curveVertex(sx + 175, sy + 267);
    curveVertex(sx + 276, sy + 349);
    curveVertex(sx + 339, sy + 54);
    curveVertex(sx + 1327, sy + 406);
    endShape();
    
    //reed
    rect(sx +  318, sy + 42, 17, 14, 4);
    
    triangle(sx + 336, sy + 55, sx + 358, sy + 44, sx + 335, sy + 43);
    
    //buttons (going up to down[1-6])
    ellipse(sx + 234, sy + 136, 8, 16);//button 1
    ellipse(sx + 234, sy + 159, 8, 16);//button 2
    ellipse(sx + 236, sy + 183, 8, 16);//button 3
    ellipse(sx + 241, sy + 218, 8, 16);//button 4
    ellipse(sx + 246, sy + 242, 8, 16);//button 5
    ellipse(sx + 249, sy + 266, 8, 16);//button 6

//__________________________________________________________________________________________
    
    
    //Sub
    fill(0, 145, 255);
    rect(8, 215, 130, 45, 7);
    fill(255, 255, 255);
    textSize(25);
    text("Sub?", 45, 245);
    
    //sub Button
    if(mouseX > 8 && mouseY > 215 && mouseX < 140 && mouseY < 261) {
        
        fill(82, 186, 255);
        rect(8, 215, 130, 45, 7);
        fill(255, 255, 255);
        textSize(25);
        text("Sub?", 45, 245);
        
        if(mouseIsPressed) {
            currentScene = 2;
        }
    }
    
//__________________________________________________________________________________________
    
    //Programs
    fill(0, 145, 255);
    rect(135, 283, 130, 45, 7);
    fill(255, 255, 255);
    textSize(25);
    text("Programs", 149, 315);
    
    //Programs button
    if(mouseX > 135 && mouseY > 283 && mouseX < 267 && mouseY < 329) {
        fill(82, 186, 255);
        rect(135, 283, 130, 45, 7);
        fill(255, 255, 255);
        textSize(25);
        text("Programs", 149, 315);
        
        if(mouseIsPressed) {
            currentScene = 3;
        }
    }
    
//__________________________________________________________________________________________
    
    //bio
    fill(0, 145, 255);
    rect(263, 215, 130, 45, 7);
    fill(255, 255, 255);
    textSize(25);
    text("Bio++", 300, 245);
    
    //bio button
    if(mouseX > 263 && mouseY > 215 && mouseX < 394 && mouseY < 261) {
        
        fill(82, 186, 255);
        rect(263, 215, 130, 45, 7);
        fill(255, 255, 255);
        textSize(25);
        text("Bio++", 300, 245);
        
        if(mouseIsPressed) {
            currentScene = 4;
        }
    }
    
//__________________________________________________________________________________________
    
    //Sax Man
    textSize(28);
    text("Sax Mans's Sub Page", 85, 30);

//__________________________________________________________________________________________


    
    
    

};

//Sub
var Sub = function() {
    currentScene = 2;
    
    background(133, 133, 133);
    textSize(28);
    text("Sub?", 160, 33);
    textSize(16);
    text("You can sub by posting a single 🎷 in the sub thread.", 12, 100);
    textSize(15);
    text("Do this by right clicking and going to the emoji \nbutton. Then, type 'sax' and it should pop up!\n\n   If you can't do this, just post a single dot\n                    in the sub thread.", 50, 141);
    
    textSize(15);
    text("If you've never subbed before, subbing is an easy way\n to get notified that a person has come out with a new\n program. Basically, if you sub to me in the sub thread\n    you will receive a notification that I have come out\n        with a new program, since I will post the link\n           in the sub thread that you are now part of. ", 16, 240);
    
    //Sub
    fill(0, 145, 255);
    rect(5, 350, 130, 45, 7);
    fill(255, 255, 255);
    textSize(25);
    text("Back", 42, 380);
    
    //sub back button
    if(mouseX > 5 && mouseY > 350 && mouseX < 135 && mouseY < 396) {
        
        fill(82, 186, 255);
        rect(5, 350, 130, 45, 7);
        fill(255, 255, 255);
        textSize(25);
        text("Back", 42, 380);
        
        if(mouseIsPressed) {
            currentScene = 1;
        }
        
    }
    
};

//Programs
var Programs = function() {
    currentScene = 3;
    background(133, 133, 133);
    
    
    //Sax Man Ball {
    
    //ball
    noFill();
    fill(0, 0, 0);
    stroke(0, 0, 0);
    noFill();
    ellipse(ballX, ballY, 101, 101);
    
    x = x + speedX;
    y = y + speedY;
    
    //SAX MAN
    textSize(21);
    fill(0, 0, 255);
    text("Sax Man", ballX + -41, ballY + 7);
    noFill();
    
    //Makes the ball look like its rolling
    ellipse(ballX, ballY, x, 100);
    ellipse(ballX, ballY, 100, y);
    
    //X Ball
    if(x < 0) {
        speedX = 1;
    }
    if(x > 100) {
       speedX = -1;
    }
    
    //Y ball
    if(x < 0) {
    speedY = 1;
    }
    if(x > 100) {
       speedY = -1;
    }
    
    //positive location for the ball
   
    ballY = ballY + ballSpeedY;
    ballX = ballX + ballSpeedX;
    
    //bounce part
    if(ballY > 400) {
        ballSpeedY = 1;
        ballSpeedX = 1;
    }
    else if(ballY > 350) {
        ballSpeedY = -1;
        ballSpeedX = -1;
    }
    else if(ballX === 50) {
        ballSpeedY = 1;
        ballSpeedX = 1;
    }
    
    fill(255, 255, 255);
    
//}

    stroke(0, 0, 0);
    
    /*comment this out*/ //noStroke();

    textSize(28);
    text("Programs", 140, 33);
    textSize(18);
    text("Press any link to go to a program ", 65, 80);
    textSize(15);
    
    //link to meet mr chicken {
    
    //link to Meet mr chicken
    if(mouseX > 236 && mouseY > 94 && mouseX < 369 && mouseY < 113) {
        
       fill(255, 255, 255);
       text("--Meet Mr. Chicken", 238, 108);
       
        mouseClicked = function() {
        if(mouseIsPressed && mouseX > 236 && mouseY > 94 && mouseX < 369 && mouseY < 113) {
        println("https://www.khanacademy.org/computer-programming/meet-mr-chicken/6534797997850624");
        }
        
    };
       
    }
    

    
    noFill();
    rect(236, 94, 132, 17);
    fill(145, 213, 255);
    text("--Meet Mr. Chicken", 238, 108);
    
    //}
    
    //link to who's the best {

    //link to who's the best
    if(mouseX > 236 && mouseY > 119 && mouseX < 369 && mouseY < 139) {
        
        fill(255, 255, 255);
        text("--Who's The Best", 242, 133);
        
        mouseClicked = function() {
        if(mouseIsPressed && mouseX > 236 && mouseY > 119 && mouseX < 369 && mouseY < 139) {
            println("https://www.khanacademy.org/computer-programming/whos-the-best/5715677631954944");
            }
        };
        
        
        
        
    }
    
    noFill();
    rect(236, 119, 132, 17);
    fill(145, 213, 255);
    text("--Who's The Best", 242, 133);
    
    //}

    //link to Project "Make It Rain" {

    //link to Project "Make It Rain"
    if(mouseX > 236 && mouseY > 144 && mouseX < 369 && mouseY < 162) {
        fill(250, 250, 250);
        textSize(12);
        text("--Project 'Make It Rain'", 243, 158);
        mouseClicked = function() {
        if(mouseIsPressed && mouseX > 236 && mouseY > 144 && mouseX < 369 && mouseY < 162) {
            println("https://www.khanacademy.org/computer-programming/project-make-it-rain/5180632126144512");
        }
    };
    }
    
    noFill();
    rect(236, 144, 132, 17);
    fill(145, 213, 255);
    textSize(12);
    text("--Project 'Make It Rain'", 243, 158);
    
    //}
    
    //link to interactive project bookshelf {
    
    if(mouseX > 236 && mouseY > 169 && mouseX < 369 && mouseY < 188) {
        
        fill(255, 255, 255);
        textSize(9);
        text("--Interactive 'Project Bookshelf'", 240, 181);
        
        mouseClicked = function() {
            
            if(mouseX > 236 && mouseY > 169 && mouseX < 369 && mouseY < 188) {
                println("https://www.khanacademy.org/computer-programming/interactive-project-bookshelf/5416727887167488");
            }
            
        };
    }
    
    
    noFill();
    rect(236, 169, 132, 17);
    fill(145, 213, 255);
    textSize(9);
    text("--Interactive 'Project Bookshelf'", 240, 181);
    
    //}
    
    //Link to Stick Dance {
    
    if(mouseX > 236 && mouseY > 195 && mouseX < 369 && mouseY < 213) {
        fill(255, 255, 255);
        textSize(12);
        text("--Stick Dacnce", 262, 208);
        
            mouseClicked = function() {
            
            if(mouseX > 236 && mouseY > 195 && mouseX < 369 && mouseY < 213) {
                println("https://www.khanacademy.org/computer-programming/stick-dance-with-sound/5321185344569344");
            }
            
        };
        
    }
    
    
    noFill();
    rect(236, 195, 132, 17);
    fill(145, 213, 255);
    textSize(12);
    text("--Stick Dacnce", 262, 208);
    
    //}

    //  {
    
    
    //}
    
    //  {
    
    
    //}
    
    //  {
    
    
    //}
    
    //  {
    
    
    //}
    
    //Programs back button {

    noStroke();
    
    //Programs
    fill(0, 145, 255);
    rect(5, 350, 130, 45, 7);
    fill(255, 255, 255);
    textSize(25);
    text("Back", 42, 380);
    
    //Programs back button
    if(mouseX > 5 && mouseY > 350 && mouseX < 135 && mouseY < 396) {
        
        fill(82, 186, 255);
        rect(5, 350, 130, 45, 7);
        fill(255, 255, 255);
        textSize(25);
        text("Back", 42, 380);
        
        if(mouseIsPressed) {
            currentScene = 1;
        }
        
        
    }
    
    //}
   
    //note {
    
    textSize(12);
    text("*Note when this is filled up only my top voted programs will\n                                     show up here.", 41, 319);
    
    //}
    
    
    
    
};

//Bio
var Bio = function() {
    currentScene = 4;
    background(133, 133, 133);
    
    textSize(28);
    text("Bio++", 165, 33);
    
    //Bio
    fill(0, 145, 255);
    rect(5, 350, 130, 45, 7);
    fill(255, 255, 255);
    textSize(25);
    text("Back", 42, 380);
    
    //Bio back button
    if(mouseX > 5 && mouseY > 350 && mouseX < 135 && mouseY < 396) {
        
        fill(82, 186, 255);
        rect(5, 350, 130, 45, 7);
        fill(255, 255, 255);
        textSize(25);
        text("Back", 42, 380);
        
        if(mouseIsPressed) {
            currentScene = 1;
        }
        
    }
    
    
    textSize(20);
    text("Sax Man#5792", 130, 93);
    
    
    textSize(15);
    text("       Hello, I'm 14 years old and my name is . . . . . . \n   a secret. I love  playing my sax. I like playing jazz, \n   classical, and christian music, but I love to freestyle. \n   I've been on chess team for 6 years. We always win \n   first place, so feel free to challenge me anytime!\n\n   I want to be a computer programmer when I grow up.\n  I love programming and will probably be making mostly \n            games and animations, so sub to me!", 15, 151);
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
};

//Changes different scenes
draw = function() {
    
    if (currentScene === 1) {
        Start();
    }
    else if (currentScene === 2) {
        Sub();
    }
    else if (currentScene === 3) {
       Programs(); 
    }
    else if (currentScene === 4) {
        Bio();
    }
    
};

Start();

