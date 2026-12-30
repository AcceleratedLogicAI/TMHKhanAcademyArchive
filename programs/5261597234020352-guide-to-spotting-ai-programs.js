/**
 * With the amount of AI programs on Khan Academy, I feel like we need this.
 * 
 * Like my work? Then don't hesitate to subscribe! It's completely free and at no cost to you
 * ...and it helps you get notified whenever I release a new program!
 * 
 * https://www.khanacademy.org/computer-programming/subpage-for-xsolarix/6401789681582080
 * 
 * If I think people need it enough, I'll probably make an AI detector where you can paste
 * code and it automatically scans for the problems outlined here, and maybe even more.
 * 
 * Press the left and right arrow keys to scroll.
 * */

var title1Position = 800; 
var title1Target = 200; 
var wordAlpha = 0; 
var targetAlpha = 255; 
var scrollX = 0; 

var gradientBackground = function(c1, c2) { 
    strokeWeight(1);
    for (var y = 0; y < height; y++) { 
        var inter = map(y, 0, height, 0, 1); 
        var c = lerpColor(c1, c2, inter); 
        stroke(c); 
        line(0, y, width, y); 
    } 
}; 

var draw = function() { 
    if (title1Position > title1Target) { 
        title1Position -= (title1Position - title1Target) * 0.05; 
    } 
    wordAlpha += (targetAlpha - wordAlpha) * 0.01; 

    gradientBackground(color(255, 255, 255), color(222, 222, 222)); 
    for (var i = 0; i < 25; i++) { 
        line(i * 16, 0, i * 16, 400); 
        line(0, i * 16, 400, i * 16); 
    } 

    fill(18, 18, 18); 
    textFont(createFont("Trebuchet MS Bold"), 20); 
    text("How To...", title1Position - 30, 60); 
    textSize(30); 
    text("Find an AI Program", title1Position - 120, 100); 

    pushMatrix(); 
    translate(scrollX, 0); 

    textSize(15); 
    fill(0, 0, 0, wordAlpha); 
    text("1) Graphics", 50, 140); 
    textSize(10); 
    text("If you see low-quality \ngraphics in the program, mostly \njust simple rects and ellipses, it is\neither made by a new user or an AI. \n\nDon't use it as a sole marker that it is\nAI generated.\n\n\n\n\n\n\n\nIn HTML, there is often the opposite\nproblem: AI-generated programs involve\noverly futuristic or simplistic designs.", 50, 155); 
    
    stroke(0); 
    fill(255, 255, 255); 
    rect(50, 250, 177, 50); 
    noStroke(); 
    fill(26, 175, 212); 
    rect(51, 251, 176, 49); 
    fill(255, 247, 0); 
    ellipse(71, 262, 20, 20); 
    fill(19, 143, 50); 
    rect(51, 268, 176, 32); 

    textSize(15); 
    fill(0, 0, 0, wordAlpha); 
    text("2) Comments", 250, 140); 
    textSize(10); 
    text("Don't get me wrong,\ncomments aren't a bad\nthing. Sometimes, though,\nyou find overly complicated\nones, like...\n\n//----Main Draw Loop---//\n\nThat's a very suspicious\nsign, because most human\ncomments look shorter.\n\nIf there are AI-sounding \ncomments for simple things...\n\nx++; // Execute an \nincrement operation to \nincrease the value of x by 1.\n\n...that's almost definitely AI.", 250, 155); 

    textSize(15); 
    fill(0, 0, 0, wordAlpha); 
    text("3) Perfect Code", 400, 140); 
    textSize(10); 
    text("Humans make mistakes. Obviously. \nSo, as a continuation of that rule,\nif you see code that seems too clean,\ntoo perfect, you know that it's either\nsomeone stressing over perfection...\nor an AI. \n\nIf you take a look at my code, you'll find\nthat it's quite messy. Function calls\naren't exactly in their cleanest spots,\nand there are a lot of things that could be\noptimized or made more robust.\n\nSo, if you see something that's too good\nto be true, it could be AI. However, this\ndoes not mean that every good program is\nAI. Advanced vertex graphics, large games,\n and other detailed undertakings by trusted\nusers likely aren't.", 400, 155);
    
    textSize(15); 
    fill(0, 0, 0, wordAlpha); 
    text("4) Illegal Statements", 625, 140); 
    textSize(10); 
    text("As we all know, Khan Academy PJS is heavily\nlocked down. We can't use ES6 syntax\nlike let and const, neither can we use\nsingle-line if statements without brackets.\n\nWhile we can bypass that rule with JSHint\ncommands, AI coders often have to explicitly\ntell their chatbot to only use ES5 syntax, but it\nstill leaves artifacts, like single-line if\nstatements.\n\nWe don't use setup() and size() commands\nin this specialized version of Processing,\nneither are we taught them, so they are\nmassive red flags. Any ES6 syntax without\na JSHint command is also a warning,\nbecause, again, we aren't taught ES6,\nand it requires a very specific command\nthat AI would not automatically know.", 625, 155); 
    
    textSize(15); 
    fill(0, 0, 0, wordAlpha); 
    text("5) User Artifacts and Jargon", 875, 140); 
    textSize(10); 
    text("The ultimate proof that something is AI generated\nis when comments have phrases that explicity refer\nto a user, like....\n\n// Here is your program. Tell me if you want any changes. \n\nIn addition to that, you can find telltale signs in the output\nwording. Anything that uses words on the lines of \n'ledger', 'telemetry', and high-tech words that one would\nnot normally use...combined with the other four, that's\ndefinitely AI.", 875, 155); 

    popMatrix(); 
    stroke(0);
    
    strokeCap(ROUND);
    strokeWeight(2);
    line(30,50,128,50);
    line(120,60,130,50);
    line(120,40,130,50);
    
    line(280,50,368,50);
    line(360,60,370,50);
    line(360,40,370,50);

};

keyPressed = function() {
  if (keyCode === RIGHT) {
    scrollX -= 5;
  }
  
  if (keyCode === LEFT) {
    scrollX += 5;
  }
}; 
