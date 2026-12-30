var difficulty = 'hard'; /**easy, normal, or hard**/
/**
 * Sub to my YouTube called Multzinity pls im begging u
 * Sub, or I will send Oh-Noes after you:
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
 
 * My Score on Hard is 4124, see if you can get lower
People who beat me:
 * Obsta07 | 2921.25
 * This was coincindentally finished on my 8 years KA birthday, so I guess I'm with the trend.
Started 7/8/24
Finished and Released 7/17/24
I'm sorry for the glitchy collisions. The game runs so fast, that they break apart.

VOTES LOG
7/17/24 3:54PM
Released it at around 10:00 this morning, and it has 5 votes, making it tied with Avatar Sniper Shot for 2nd most voted game!
7/18/24 8:02AM
10 VOTES! This is now my most popular game on this account.
7/19/24 7:57PM
20 votes, going down on the HL.
**/
// Variables
frameRate(1000); // Imagine not having a 1000hz Monitor
var scene = 'home';
var r = 0;
var dy = 0;
var fireX = 0;
var parachuteY = 0;
var fade = -300;
var Nbtn = function(btn1x, btn1y, btn1w, btn1h, sceno, texto, sizeText, r, g, b, tr, tg, tb){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = sceno;   
}
// Text
textSize(sizeText);
fill(tr, tg, tb);
text(texto, btn1x, btn1y + 90);
};
var fire = function(x, y, s){
    // Fire
    pushMatrix();
    noStroke();
    translate(x, y);
    scale(s);
    fill(255, 64, 64);
    triangle(fireX, 0, 0, 20, 20, 20);
    fill(255, 136, 0);
    triangle(fireX, 5, 5, 20, 15, 20);
    fill(255, 230, 0);
    triangle(fireX, 10, 15, 20, 10, 20);
    fireX += 0.5;
    if (fireX >= 15){
        fireX = 5;
    }
    popMatrix();};
var rightPressed = false;
var leftPressed = false;
var upPressed = false;
var downPressed = false;
var keys = [];
var charSpeed = 2;
var charX = 300;
var charY = 100;
var charW = 35;
var charH = 150;
var fall = 0;
var fall1 = 1;
var timer = 0;
var difficulty = 'hard';
var rando = random(100, 500);
var col = function(colX, colY, colW, colH){
// Crate
// TOP
    if (charY + charH >= colY &&  charY + charH <= colY + charSpeed*2+fall1 &&  charX + charW >= colX && charX <= colX + colW){
        charY = colY - charH;
    } else {
        charSpeed = 2;
    }
    // Bottom
    if (charY >= colY + colH && charY <= colY + colH && charX + charW >= colX && charX <= colX + colW){
        charY = colY + colH+charSpeed*2;
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= colX &&  charX + charW <= colX + charSpeed*2 &&  charY + charH >= colY && charY <= colY + colH){
        charX = colX - charW;
    } else {
        charSpeed = 2;
    }
    // Right
    if (charX >= colX + colW && charX <= colX + colW && charY + charH >= colY && charY <= colY + colH){
        charX = colX + colW+charSpeed*2;
    } else {
        charSpeed = 2;
    }
    // Crate
    pushStyle();
    fill(122, 122, 122);
    rect(colX, colY, colW, colH);

    popStyle();
};
var col2 = function(colX, colY, colW, colH){
// Crate
// TOP
    if (charY + charH >= colY &&  charY + charH <= colY + charSpeed*2+fall1 &&  charX + charW >= colX && charX <= colX + colW){
        
        fall1 = fall1 * 0.05;
    } else {
        charSpeed = 2;
    }
    // Bottom
    if (charY >= colY + colH && charY <= colY + colH && charX + charW >= colX && charX <= colX + colW){
        
        fall1 = fall1 * 0.05;
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= colX &&  charX + charW <= colX + charSpeed*2 &&  charY + charH >= colY && charY <= colY + colH){
        
        fall1 = fall1 * 0.05;
    } else {
        charSpeed = 2;
    }
    // Right
    if (charX >= colX + colW && charX <= colX + colW && charY + charH >= colY && charY <= colY + colH){
        
        fall1 = fall1 * 0.05;
    } else {
        charSpeed = 2;
    }
    // Crate
    pushStyle();
    fill(9, 0, 255);
    rect(colX, colY, colW, colH);

    popStyle();
};
var col1 = function(colX, colY, colW, colH){
// Crate
pushMatrix();
translate(colX, colY);
// Base
strokeWeight(5);
fill(161, 161, 161);
rect(0, 0, 80, 120, 20);
// Nuclear
strokeWeight(2);
fill(255, 242, 66);
ellipse(40, 60, 60, 60);
fill(0, 0, 0);
ellipse(40, 60, 10, 10);
// Top
beginShape();
vertex(35, 50);
vertex(25, 40);
vertex(35, 35);
vertex(45, 35);
vertex(55, 40);
vertex(45, 50);
endShape();
// Bottom
beginShape();
vertex(35, 70);
vertex(25, 75);
vertex(35, 85);
vertex(45, 85);
vertex(55, 75);
vertex(45, 70);
endShape();
// Right
beginShape();
vertex(50, 52.5);
vertex(55, 42.5);
vertex(65, 52.5);
vertex(65, 62.5);
vertex(55, 72.5);
vertex(50, 62.5);
endShape();
// Left
beginShape();
vertex(30, 52.5);
vertex(25, 42.5);
vertex(15, 52.5);
vertex(15, 62.5);
vertex(25, 72.5);
vertex(30, 62.5);
endShape();
popMatrix();

// TOP
    if (charY + charH >= colY &&  charY + charH <= colY + charSpeed*2+fall1 &&  charX + charW >= colX && charX <= colX + colW){
        scene = "nucdeath";
        charY = colY - charH;
    } else {
        charSpeed = 2;
    }
    // Bottom
    if (charY >= colY + colH && charY <= colY + colH && charX + charW >= colX && charX <= colX + colW){
        scene = "nucdeath";
        charY = colY + colH+charSpeed*2;
    } else {
        charSpeed = 2;
    }
    // Left
    if (charX + charW >= colX &&  charX + charW <= colX + charSpeed*2 &&  charY + charH >= colY && charY <= colY + colH){
        scene = "nucdeath";
        charX = colX - charW;
    } else {
        charSpeed = 2;
    }
    // Right
    if (charX >= colX + colW && charX <= colX + colW && charY + charH >= colY && charY <= colY + colH){
        charX = colX + colW+charSpeed*2;
        scene = "nucdeath";
    } else {
        charSpeed = 2;
    }

};
// Draw
draw = function() {
    if (scene === 'home'){
        background(0, 217, 255);
        Nbtn(100, 315, 200, 125, 'game', "PLAY", 80, 48, 106, 212);
        pushMatrix();
    pushStyle();
    translate(500, 300);
    scale(2);
    fill(255, 0, 0);
    stroke(20, 20, 20);
    strokeWeight(3);
    // Parachute
    line(0, 20, 15, -40);
    line(0, 20, -15, -40);
    arc(0, -40, 30, 50, 180, 360);
    // Head
    ellipse(0, 0, 30, 30);
    // Hair
    line(-10, -10, -10, -20);
    line(0, -15, 0, -25);
    line(10, -10, 10, -20);
    // Eyes
    point(7.5, -2.5);
    point(-7.5, -2.5);
    // Mouth
    line(-5, 10, 5, 10);
    // Body
    line(0, 15, 0, 50);
    // Feet
    line(7.5, 80, 0, 50);
    line(-7.5, 80, 0, 50);
    // Hands
    line(0, 15, 10, 40);
    line(0, 15, -10, 40);
    popStyle();
    popMatrix();
    col1(331, 457, 82, 20);
    pushStyle();
    fill(0, 0, 0);
    textSize(79);
    textFont(createFont("fantasy"));
    text("Para-Maniac", 20, 157);
    popStyle();
    }
    if (scene === 'game'){
    keyPressed = function() {keys[keyCode] = true;};
   keyReleased = function(){keys[keyCode] = false;};
    background(0, 217, 255);
    noStroke();
    // Movement Ifs
    
    if (keys[UP] === true) {
        upPressed = true;
    } else {
        upPressed = false;
    }
    
    if (keys[DOWN] === true) {
        downPressed = true;
    } else {
        downPressed = false;
    }
    
    if (keys[LEFT] === true) {
        leftPressed = true;
    } else {
        leftPressed = false;
    }
    
    if (keys[RIGHT] === true) {
        rightPressed = true;
    } else {
        rightPressed = false;
    }
    //Movement
    if (upPressed === true){
        charY -= charSpeed;
    }
  if (downPressed === true){
        charY += charSpeed;
    }
    if (rightPressed === true){
        charX += charSpeed;
    }
    if (leftPressed === true){
        charX -= charSpeed;
    }
  
    // Death
    if (charY <= -100){
        scene = 'death';
    }
    if (charY >= 600){
        scene = 'death';
    }
    if (charX >= 600){
        scene = 'death';
    }
    if (charX <= -10){
        scene = 'death';
    }
    // Clouds
    fill(255, 255, 255);
    ellipse(20, 20 - fall/25, 200, 20);
    fill(0, 0, 0);
    // Speed Boost
    text("Part 4: Speed Bumps", 200, 12500 - fall);
    text("Part 7: THE FINAL BATTLE", 220, 32000 - fall);
    col2(0, 13500 - fall, 600, 1000);
    col1(300, 15000 - fall, 80, 120);
    col2(0, 15500 - fall, 600, 1000);
    col1(300, 15000 - fall, 80, 120);
    col2(0, 17500 - fall, 300, 5000);
    col(400, 17500 - fall, 200, 200);
    col(300, 19500 - fall, 150, 200);
    col2(0, 29000 - fall, 600, 600);
    // Character
    fill(0, 0, 0);
    text("Times moves only when you move. Arrow Keys to Move", 50, 300 - fall);
    text("Avoid nukes and blocks", 50, 550 - fall);
    text("Part 5: The Cake is a LIE", 200, 23600 - fall);
    text("Go right for free cake!", 205, 24200 - fall);
    text("             🎂", 259, 25000 - fall);
    text("See, it's not a scam", 330, 25100 - fall);
    text("Too easy", 400, 25900 - fall);
    text("POV: Getting a game with\n -10 votes", 300, 33200 - fall);
    text("Part 6: Nuclear Wasteland", 200, 26500 - fall);
    pushMatrix();
    pushStyle();
    translate(charX + 17.5, charY + 65);
    fill(255, 0, 0);
    stroke(20, 20, 20);
    strokeWeight(3);
    // Parachute
    line(0, 20, 15, -40);
    line(0, 20, -15, -40);
    arc(0, -40, 30, 50, 180, 360);
    // Head
    ellipse(0, 0, 30, 30);
    // Hair
    line(-10, -10, -10, -20);
    line(0, -15, 0, -25);
    line(10, -10, 10, -20);
    // Eyes
    point(7.5, -2.5);
    point(-7.5, -2.5);
    // Mouth
    line(-5, 10, 5, 10);
    // Body
    line(0, 15, 0, 50);
    // Feet
    line(7.5, 80, 0, 50);
    line(-7.5, 80, 0, 50);
    // Hands
    line(0, 15, 10, 40);
    line(0, 15, -10, 40);
    popStyle();
    popMatrix();
    // Side rails
    col(-20, 0, 20, 100000000000000);
    col(600, 0, 100, 1000000000000);
    fill(0, 0, 0);
    textSize(20);

    // Falling blocks
    fill(255, 255, 255);
    col(10, 300 - fall, 20, 20);
    col(400, 400 - fall, 80, 90);
    col1(100, 380 - fall, 80, 120); // Nuc
    col(440, 400 - fall, 80, 1200);
    col(50, 700 - fall, 80, 1200);
    col(50, 1400 - fall, 200, 100);
    col1(200, 1800 - fall, 80, 120); // Nuc
    col1(300, 2000 - fall, 80, 120); // Nuc
    col1(400, 2700 - fall, 80, 120); // Nuc
    col(500, 2400 - fall, 200, 100);
    col(0, 3500 - fall, 300, 100);
    col(400, 3500 - fall, 300, 100);
    // Mini Descent
    fill(0, 0, 0);
    textSize(20);
    text("Part 2: Mini Descent", 200, 4000 - fall);
    col(400, 4500 - fall, 20, 20);
    col(100, 4700 - fall, 20, 20);
    col(100, 5000 - fall, 20, 20);
    col(300, 4800 - fall, 20, 20);
    col(500, 4900 - fall, 20, 20);
    col(100, 5000 - fall, 20, 20);
    col(400, 5200 - fall, 20, 20);
    col(400, 5200 - fall, 20, 20);
    col(100, 5200 - fall, 20, 20);
    col(500, 5300 - fall, 20, 20);
    col(300, 5400 - fall, 20, 20);
    col(300, 5400 - fall, 20, 20);
    col(200, 5500 - fall, 20, 20);
    // Getting NUCLEAR
    fill(0, 0, 0);
    textSize(20);
    text("Part 3: Getting NUCLEAR", 200, 7500 - fall);
    col1(400, 8000 - fall, 80, 120);
    col1(200, 8500 - fall, 80, 120);
    col1(400, 9000 - fall, 80, 120);
    col1(500, 9200 - fall, 80, 120);
    col1(200, 9200 - fall, 80, 120);
    col1(300, 9400 - fall, 80, 120);
    col1(400, 9900 - fall, 80, 120);
    for (var i1 = 0; i1 <=600; i1 += 80){    
        col1(100 + i1, 12000 - fall, 80, 120);}
    for(var i2 = 0; i2 <= 600; i2 += 100){
    col(0 + i2, 6600 - fall, 20, 20);}
     // The Cake is a LIE
    col1(400, 23900,- fall, 80, 120);
    col1(300, 23900,- fall, 80, 120);
    col(-100, 24000 - fall, 230, 20);
    col(300, 24500 - fall, 10, 1500);
    col(400, 24000 - fall, 1500, 10);
    col1(320, 26000 - fall, 80, 120);
    col1(420, 26000 - fall, 80, 120);
    col1(520, 26000 - fall, 80, 120);
    col1(120, 24000 - fall, 80, 120);
    col(50, 24500 - fall, 100, 150);
    // Nuclear Wasteland
    col1(50, 26500 - fall, 80, 120);
    col1(300, 27000 - fall, 80, 120);
    col1(520, 27100 - fall, 80, 120);
    col1(120, 27000 - fall, 80, 120);
    col1(120, 28000 - fall, 80, 120);
    col1(0, 28000 - fall, 80, 120);
    col1(280, 28000 - fall, 80, 120);
    col1(380, 28100 - fall, 80, 120);
    col1(480, 28100 - fall, 80, 120);
    col1(480, 30100 - fall, 80, 120);
    col1(280, 30100 - fall, 80, 120);
    col1(80, 30100 - fall, 80, 120);
    col1(150, 30500 - fall, 80, 120);
    col1(500, 30700 - fall, 80, 120);
    col1(50, 30800 - fall, 80, 120);
    col1(450, 30500 - fall, 80, 120);
    col1(350, 30500 - fall, 80, 120);
    col1(300, 30900 - fall, 80, 120);
    col1(200, 31200 - fall, 80, 120);
    col1(300, 31500 - fall, 80, 120);
    // FINAL BATTLE
    col1(200, 32500 - fall, 80, 120);
    col(200, 32700 - fall, 340, 20);
    col(200, 32800 - fall, 20, 600);
    col(200, 33400 - fall, 370, 20);
    col(0, 34500 - fall, 270, 20);
    col(340, 34500 - fall, 270, 20);
    
    col(0, 36000 - fall, 470, 20);


    
    for (var i2 = 0; i2 <= 3000; i2 += 120){
    col1(330, 38500 - fall + i2, 80, 120);}
    col1(130, 41500 - fall, 80, 120);
    col(130, 38500 - fall, 80, 3000);
    col(30, 41700 - fall, 200, 30);
    col(330, 41700 - fall, 200, 30);
if (fall > 43000){
    scene = 'win';
}
    
    if (keyIsPressed && difficulty === 'easy'){

fall += 1;}
    if (keyIsPressed && difficulty === 'normal'){
fall1 += 0.001;
fall += fall1;}
if (keyIsPressed && difficulty === 'hard'){
fall1 += 0.005;
fall += fall1;}
timer += 0.25;
text(round(fall) + "M in " + round(timer/60) + "s" , 280, 20);
    }
    if (scene === 'death'){
        background(0, 217, 255);
        pushMatrix();
    pushStyle();
    translate(300, 65 + dy);
    fill(255, 0, 0);
    rotate(r);
    stroke(20, 20, 20);
    strokeWeight(3);
    // Parachute
    line(0, 20, 15, -40);
    line(0, 20, -15, -40);
    arc(0, -40, 30, 50, 180, 360);
    // Head
    ellipse(0, 0, 30, 30);
    // Hair
    line(-10, -10, -10, -20);
    line(0, -15, 0, -25);
    line(10, -10, 10, -20);
    // Eyes
    point(7.5, -2.5);
    point(-7.5, -2.5);
    // Mouth
    line(-5, 10, 5, 10);
    // Body
    line(0, 15, 0, 50);
    // Feet
    line(7.5, 80, 0, 50);
    line(-7.5, 80, 0, 50);
    // Hands
    line(0, 15, 10, 40);
    line(0, 15, -10, 40);
    popStyle();
    popMatrix();
    text("You fell down, click to restart.", 180, 20);
    r++;
    dy += 0.5;
        if (mouseIsPressed){
        Program.restart();}
        
    }
    if (scene === 'nucdeath'){
        background(0, 217, 255);
        pushMatrix();
    pushStyle();
    translate(300, 65 + dy);
    fill(0, 212, 46);
    rotate(r);
    stroke(0, 0, 0);
    strokeWeight(3);
    // Parachute
    line(0, 20, 15, -40);
    line(0, 20, -15, -40);
    arc(0, -40, 30, 50, 180, 360);
    // Head
    ellipse(0, 0, 30, 30);
    // Hair
    line(-10, -10, -10, -20);
    line(0, -15, 0, -25);
    line(10, -10, 10, -20);
    // Eyes
    point(7.5, -2.5);
    point(-7.5, -2.5);
    // Mouth
    line(-5, 10, 5, 10);
    // Body
    line(0, 15, 0, 50);
    // Feet
    line(7.5, 80, 0, 50);
    line(-7.5, 80, 0, 50);
    // Hands
    line(0, 15, 10, 40);
    line(0, 15, -10, 40);
    popStyle();
    popMatrix();
    text("You became radioactive, click to restart.", 130, 20);
    r++;
    dy += 0.5;
        if (mouseIsPressed){
        Program.restart();}
        
    }
    if (scene === 'win'){
        // Background
    background(0, 200, 255);
    // Grass
    fill(0, 255, 26);
    rect(0, 200, width, height);
    // Clouds
    fill(255, 255, 255);
    ellipse(20, 100, 200, 20);
    ellipse(300, 10, 100, 10);
    // Crater
    fill(105, 77, 77);
    arc(300, 200, 300, 300, 0, 180); 
    // Fires
    fire(230, 240, 1);
    fire(200, 200, 1.25);
    fire(250, 220, 0.75);
    fire(420, 220, 0.5);
    fire(320, 220, 3);
    /**Stick Bond**/ 
    pushMatrix();
    pushStyle();
    translate(300, parachuteY);
    fill(255, 0, 0);
    stroke(20, 20, 20);
    strokeWeight(3);
    // Parachute
    line(0, 20, 25, -50);
    line(0, 20, -25, -50);
    arc(0, -50, 50, 50, 180, 360);
    // Head
    ellipse(0, 0, 30, 30);
    // Hair
    line(-10, -10, -10, -20);
    line(0, -15, 0, -25);
    line(10, -10, 10, -20);
    // Eyes
    point(7.5, -2.5);
    point(-7.5, -2.5);
    // Mouth
    line(-5, 10, 5, 10);
    // Body
    line(0, 15, 0, 50);
    // Feet
    line(7.5, 80, 0, 50);
    line(-7.5, 80, 0, 50);
    // Hands
    line(0, 15, 10, 40);
    line(0, 15, -10, 40);
    popStyle();
    popMatrix();
    parachuteY += 0.5;
    if (parachuteY >= 600){
        background(0, 0, 0);
        textSize(50);
        text("PARA-MANIAC", 120, 350);
        fill(255, 0, 0, fade);
        textSize(40);
        text("ANIMATION STATION PART 2:", 30, 250);
        fade += 0.5;
        if (fade >= 350){
            println("Here's the link to the first part of animation station: https://www.khanacademy.org/computer-programming/animation-station-1-khantober/5431324850044928 \nYour Score is");
            println(timer);
        }
    }
    }
};
