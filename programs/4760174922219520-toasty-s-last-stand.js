// Toasty's final program.

// Also an entry for Contest: Bread, in celebration of national bread day.

// This didn't come how I wanted it to at all. (In other words, I ran out of time from personal stuff)

// But in short, simply click around to help Toasty save his friends and destroy the bread factory (That turns all bread into toast)!

// // Credit to (And dedicated to) 🅳🆁 🆆🅸🅽🆂🆃🅾🅽 (no longer active) for the Toasty (Including the text box) function.

// Apologies doc, I wish I could have done more...

// Sub page: https://www.khanacademy.org/computer-programming/sub-to-obsta07/6295863248863232

/**

IMPORTANT: New emotions were made for Toasty not made by Dr.                 Winston. (Scared #2 exception)

 **/



// CODE STARTS HERE


// f-f-f-framerate
frameRate(20);

// Main variables
var scene = 1;
var toastx = 200;
var title = 0;
var title2 = 0;

// Toasty stuff
var faces = [];
var faceSeed = random(0, 1000);
var TOASTY = function(x, y, w, h, emoti){
    
// Alignment
pushStyle();
textAlign(CENTER);
textFont(createFont("mono"), 40);

// Main face
var face = function(emot, txt){
    rectMode(CENTER);
    fill(0, 0, 0, 50);
    if (scene !== 1){
    rect(47, (-15)-50/4, txt.length*25, 50, 200);
    triangle(33, -5, 60, -10, 70, 20);
    fill(255, 255, 255);
    rect(50, -20-50/4, txt.length*25, 50, 200);
    triangle(40, -10, 60, -10, 70, 20);
    fill(0, 0, 0, 50);
    text(txt, 47, -17);
    fill(0, 0, 0);
    text(txt, 50, -20);
}

// EMOTIONS
    // Normal
    if(scene === 1 || scene !== 11){
        fill(0);
        ellipse(100, 125, 12, 12);
    }
    
    // Scared
    if(scene === 10){
        fill(0, 0, 0);
        ellipse(100,130,100,50);
        fill(255, 0, 0);
        ellipse(90,145,30,20);
        fill(212, 0, 0);
        ellipse(90,145,5,15);
    }
    
    // Scared #2
    if(scene === 2){
        fill(200, 200, 200);
        ellipse(100, 120, 75, 25);
        ellipse(100, 130, 75, 25);
        fill(255, 255, 255);
        ellipse(102, 120, 65, 20);
        ellipse(102, 130, 65, 20);
        fill(0);
        rect(100, 125, 70, 12);
        arc(65, 125.5, 10, 15, -270, -90);
        arc(135, 125.5, 10, 15, -90, 90);
    }

    // Angry
    if(scene === 7){
        stroke(74, 50, 14);
        strokeWeight(10);
        line(40,30,100,70);
        line(156,30,100,70);
        strokeWeight(1);
        arc(100,150,100,100,180,360);
        noStroke();
        fill(255, 0, 0);
        ellipse(90,145,30,20);
        fill(212, 0, 0);
        ellipse(90,145,5,15);
    }

    // Happy
    if(scene === 11){
        stroke(0, 0, 0);
    
        strokeWeight(1);
        arc(100,110,90,10,0,180);
        noStroke();
    }
    
    // Happy #2
    if(scene === 15){
        strokeWeight(1);
        arc(100,110,120,100,0,180);
        noStroke();
    
    }
};


// Blink randomly
var blink = random(0, 20);

// Shaping him out...
pushMatrix();
translate(-100, -100);
translate(x, y);
scale(0.004, 0.004);
scale(w, h);

noStroke();
fill(0, 0, 0, 40);
    beginShape();
    curveVertex(20,90); 
    curveVertex(10,50); 
    curveVertex(30,30); 
    curveVertex(50,30); 
    curveVertex(70,40); 
    curveVertex(90,50); 
    curveVertex(90,50); 
    curveVertex(110,40); 
    curveVertex(130,30); 
    curveVertex(150,30); 
    curveVertex(170,50); 
    curveVertex(160,90); 
    curveVertex(160,100); 
    curveVertex(160,160); 
    curveVertex(120,180); 
    curveVertex(50,180); 
    curveVertex(20,160); 
    curveVertex(20,100); 
    curveVertex(20,90); 
    curveVertex(10,50); 
    curveVertex(30,30); 
    endShape();

strokeWeight(7);
fill(240, 224, 180);
stroke(133, 99, 19);
    beginShape();
    curveVertex(30,80); 
    curveVertex(20,40); 
    curveVertex(40,20); 
    curveVertex(60,20); 
    curveVertex(80,30); 
    curveVertex(100,40); 
    curveVertex(100,40); 
    curveVertex(120,30); 
    curveVertex(140,20); 
    curveVertex(160,20); 
    curveVertex(180,40); 
    curveVertex(170,80); 
    curveVertex(170,90); 
    curveVertex(170,150); 
    curveVertex(130,170); 
    curveVertex(60,170); 
    curveVertex(30,150); 
    curveVertex(30,90); 
    curveVertex(30,80); 
    curveVertex(20,40); 
    curveVertex(40,20); 
    endShape();
noStroke();

// Sets up emotion
randomSeed(60);
for(var i = 0; i < 150; i++){
    fill(0, 0, 0, 7);
    ellipse(random(25, 175), random(25, 175), 5, 5);
}
randomSeed(faceSeed);

// Eyes if blinking
if(blink > 14.5 && blink < 15.5){
fill(214, 200, 160);
stroke(255, 239, 194);
strokeWeight(2);
arc(67, 75, 43, 43, -360, -180);
arc(135, 80, 43, 43, -360, -180);
noStroke();
fill(224, 210, 170);
arc(67, 75, 43, 43, -180, 0);
arc(135, 80, 43, 43, -180, 0);
    
}

// Otherwise...
else{
fill(230, 230, 230);
ellipse(67, 75, 45, 45);
ellipse(135, 80, 45, 45);

fill(255, 255, 255);
arc(67, 75, 45, 45, -270, -90);
arc(135, 80, 45, 45, -90, 90);
arc(67, 75, 30, 45, -360, 180);
arc(135, 80, 30, 45, -180, -90);
arc(67, 75, 15, 45, -90, 90);
arc(135, 80, 15, 45, -270, -90);
arc(135, 80, 45, 35, 0, 90);
arc(135, 80, 30, 35, -270, 90);
arc(67, 75, 30, 45, 180, 360);

noFill();
stroke(199, 0, 0);
strokeWeight(3);
ellipse(60, 70, 13, 13);
ellipse(145, 76, 13, 13);
noStroke();

fill(0, 0, 0);
ellipse(60, 70, 9, 9);
ellipse(145, 76, 9, 9);

}

// Final touches for emotion picked...
face(emoti, emoti);

popStyle();
popMatrix();



};
    
// The main attraction!
var draw = function() {
// Important for emotions
    faceSeed = random(0, 100000);

    // Scene call
    if (scene === 1) {
    
    noStroke();
        background(191, 187, 191);
        fill(77, 76, 76);
        //Factory
        rect(0,450,700,200);
        fill(107, 104, 104);
        rect(300,250,300,200);
        rect(350,200,50,100);
        rect(500,200,50,100);
        // Toasty
        TOASTY(toastx, random(520,528),30,30,faces[0]);
        fill(0, 0, 0);
        // Smoke + Anything black
        ellipse(400,70,50,50);
        ellipse(390,140,50,50);
        ellipse(400+150,70,50,50);
        ellipse(390+140,140,50,50);
        rect(320,350,80,100);
        textSize(15);
        // Title appearing and Toasty movement
        text("Obsta07 presents...".substring(0, title), 20, 60);
        textSize(25);
        text("TOASTY'S LAST STAND".substring(0, title2),20,200);
        toastx++;
        title+=0.5;
        // If reaches door, move to the next scene
        if (title > 30){
            title2+=0.2;
        }
        if (toastx > 450){
            scene++;
        }
    }
    if (scene === 2) {
        // Conveyor and stuff
        background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 350, 650, 100);
        rect(180,450,20,200);
        rect(180+200,450,20,200);
        stroke(0, 0, 0);
        // I stink at for loops
        line(50,450,50,350);
        line(120,450,120,350);
        line(190,450,190,350);
        line(260,450,260,350);
        line(330,450,330,350);
        line(400,450,400,350);
        line(470,450,470,350);
        line(540,450,540,350);
        // Toasty
        TOASTY(random(340,350),random(310,300),200,200,"Ahhhh! Oh hey everyone!");
        
    }
    if (scene === 3) {
        // Conveyor and stuff
        background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 350, 650, 100);
        rect(180,450,20,200);
        rect(180+200,450,20,200);
        stroke(0, 0, 0);
        // I stink at for loops
        line(50,450,50,350);
        line(120,450,120,350);
        line(190,450,190,350);
        line(260,450,260,350);
        line(330,450,330,350);
        line(400,450,400,350);
        line(470,450,470,350);
        line(540,450,540,350);
        // Toasty
        TOASTY(random(340,350),random(310,300),200,200,"You see, I'm on a mission right now...");
    }
    if (scene === 4) {
        // Conveyor and stuff
        background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 350, 650, 100);
        rect(180,450,20,200);
        rect(180+200,450,20,200);
        stroke(0, 0, 0);
        // I stink at for loops
        line(50,450,50,350);
        line(120,450,120,350);
        line(190,450,190,350);
        line(260,450,260,350);
        line(330,450,330,350);
        line(400,450,400,350);
        line(470,450,470,350);
        line(540,450,540,350);
        // Toasty
        TOASTY(random(340,350),random(310,300),200,200,"I'm going to avenge my comrades!");
    }
    if (scene === 5) {
        // Conveyor and stuff
        background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 350, 650, 100);
        rect(180,450,20,200);
        rect(180+200,450,20,200);
        stroke(0, 0, 0);
        // I stink at for loops
        line(50,450,50,350);
        line(120,450,120,350);
        line(190,450,190,350);
        line(260,450,260,350);
        line(330,450,330,350);
        line(400,450,400,350);
        line(470,450,470,350);
        line(540,450,540,350);
        // Toasty
        TOASTY(random(340,350),random(310,300),200,200,"After the torture I was put through...");
    }
    if (scene === 6) {
        // Conveyor and stuff
        background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 350, 650, 100);
        rect(180,450,20,200);
        rect(180+200,450,20,200);
        stroke(0, 0, 0);
        // I stink at for loops
        line(50,450,50,350);
        line(120,450,120,350);
        line(190,450,190,350);
        line(260,450,260,350);
        line(330,450,330,350);
        line(400,450,400,350);
        line(470,450,470,350);
        line(540,450,540,350);
        // Toasty
        TOASTY(random(340,350),random(310,300),200,200,"I'm taking action. You know why?");
    }
    if (scene === 7) {
        // Conveyor and stuff
        background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 350, 650, 100);
        rect(180,450,20,200);
        rect(180+200,450,20,200);
        stroke(0, 0, 0);
        // I stink at for loops
        line(50,450,50,350);
        line(120,450,120,350);
        line(190,450,190,350);
        line(260,450,260,350);
        line(330,450,330,350);
        line(400,450,400,350);
        line(470,450,470,350);
        line(540,450,540,350);
        // Toasty
        TOASTY(random(340,350),random(310,300),200,200,"BECAUSE I'M SICK OF IT!!!!");
    }
    if (scene === 8) {
        // Conveyor and stuff
        background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 350, 650, 100);
        rect(180,450,20,200);
        rect(180+200,450,20,200);
        stroke(0, 0, 0);
        // I stink at for loops
        line(50,450,50,350);
        line(120,450,120,350);
        line(190,450,190,350);
        line(260,450,260,350);
        line(330,450,330,350);
        line(400,450,400,350);
        line(470,450,470,350);
        line(540,450,540,350);
        // Toasty
        TOASTY(random(340,350),random(310,300),200,200,"Sorry, got a little angry... but you see...");
    }
    if (scene === 9) {
        // Conveyor and stuff
        background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 350, 650, 100);
        rect(180,450,20,200);
        rect(180+200,450,20,200);
        stroke(0, 0, 0);
        // I stink at for loops
        line(50,450,50,350);
        line(120,450,120,350);
        line(190,450,190,350);
        line(260,450,260,350);
        line(330,450,330,350);
        line(400,450,400,350);
        line(470,450,470,350);
        line(540,450,540,350);
        // Toasty
        TOASTY(random(340,350),random(310,300),200,200,"I need your help! There's not much ti-");
        toastx=340;
    }
    if (scene === 10) {
    // Conveyor and stuff
        background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 350, 650, 100);
        rect(180,450,20,200);
        rect(180+200,450,20,200);
        stroke(0, 0, 0);
        // I stink at for loops
        line(50,450,50,350);
        line(120,450,120,350);
        line(190,450,190,350);
        line(260,450,260,350);
        line(330,450,330,350);
        line(400,450,400,350);
        line(470,450,470,350);
        line(540,450,540,350);
        // Toasty + more movement
        TOASTY(toastx,random(310,300),200,200,"OH NO!! We're moving!");
        toastx+=3;
        if (toastx > 750){
            scene++;
            toastx=200;
        }
}
    if (scene === 11) {
    background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 400, 650, 100);
        rect(180,500,20,200);
        rect(180+200,500,20,200);
        stroke(0, 0, 0);
        // I stink at for loops...
        line(50,450+50,50,400);
        line(120,500,120,400);
        line(190,500,190,400);
        line(260,500,260,400);
        line(330,500,330,400);
        line(400,500,400,400);
        line(470,500,470,400);
        line(540,500,540,400);
        fill(0, 0, 0);
        // Toasty
        TOASTY(toastx+120,350,200,200,"Okay, we made it!");
        
}
    if (scene === 12) {
    background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 400, 650, 100);
        rect(180,500,20,200);
        rect(180+200,500,20,200);
        stroke(0, 0, 0);
        // I stink at for loops...
        line(50,450+50,50,400);
        line(120,500,120,400);
        line(190,500,190,400);
        line(260,500,260,400);
        line(330,500,330,400);
        line(400,500,400,400);
        line(470,500,470,400);
        line(540,500,540,400);
        fill(0, 0, 0);
        // Toasty
        TOASTY(toastx+120,350,200,200,"All you need to do now is...");
}
    if (scene === 13) {
    title = 0;
background(107, 104, 104);
        strokeWeight(1);
        fill(118, 122, 118);
        rect(-1, 400, 650, 100);
        rect(180,500,20,200);
        rect(180+200,500,20,200);
        stroke(0, 0, 0);
        // I stink at for loops...
        line(50,450+50,50,400);
        line(120,500,120,400);
        line(190,500,190,400);
        line(260,500,260,400);
        line(330,500,330,400);
        line(400,500,400,400);
        line(470,500,470,400);
        line(540,500,540,400);
        fill(0, 0, 0);
        // Toasty
        TOASTY(toastx+150,350,200,200,"Press the button that stops it!");

}
    if (scene === 14) {
     background(107, 104, 104);
     fill(0, 0, 0);
     // Instructions
        text("Which button do you think \nstops the machine  ?\n\n\n\n\n\n\n\nRight click        OR left click\n for red...             for green!",100,120);
    // Buttons
        fill(255, 0, 0);
    ellipse(150,300,200,200);
    fill(0, 255, 0);
    ellipse(400,300,200,200);
 
 }
    if (scene === 15){
     background(107, 104, 104);
        strokeWeight(1);
        // Toasty
        TOASTY(toastx+150,350,200,200,"Yes, you did it!!");
 
 }    
    if (scene === 16){
     background(107, 104, 104);
        strokeWeight(1);
        // Toasty
        TOASTY(toastx+150,350,200,200,"The factory is no more, but...");  
 }
    if (scene === 17) {
     background(107, 104, 104);
        strokeWeight(1);
        // Toasty
        TOASTY(toastx+150,350,200,200,"As you recall, this was my last program."); 
 }
    if (scene === 18) {
        background(107, 104, 104);
        strokeWeight(1);
        // Toasty
        TOASTY(toastx+150,350,200,200,"Even obsta07's pressure to finish.."); 
    }
    if (scene === 19) {
         background(107, 104, 104);
        strokeWeight(1);
        // Toasty
        TOASTY(toastx+150,350,200,200,"Led him to stop using me..."); 
    }
    if (scene === 20) {
         background(107, 104, 104);
        strokeWeight(1);
        // Toasty
        TOASTY(toastx+150,350,200,200,"Farewell..."); 
    }
    if (scene === 21) {
    background(1, 2, 77);
    // Grass
    fill(23, 54, 4);
    rect(0,500,700,130);


    fill(255, 255, 255);
  



    // Moon
    ellipse(550,30,50,50);

    // Gravestone
    fill(84, 76, 76);
    arc(310,500,200,300,181,360);

    // Other details
    textSize(30);
    textAlign(CENTER,CENTER);
    fill(0, 0, 0);
    text("RIP ",315,390);
    textSize(20);
    text("TOASTY",310,470);
    textSize(40);
    text("THE END?!?".substring(0, title),300,200);
        title+=0.1;
    }
    
    // Game Over
    if (scene === 500) {
    background(156, 168, 168);
    fill(0, 0, 0);
    text("    GAME OVER...\n\n Restart to try again!", 165, 260);
}


    

// Scene control + lose conditions
mouseClicked=function(){
        if (mouseButton === LEFT && scene !== 1 && scene !== 10 && scene!==21) {
        scene++;
        
        // If chose wrong...
        if (scene === 15){
            scene = 500;
        }
    }
    // Either mouse button works!
    if (mouseButton === RIGHT && scene !== 1 && scene !== 10 && scene!==21) {
        scene++;
    }
    }; 
};