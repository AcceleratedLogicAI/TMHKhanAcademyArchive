/**
Note: charY - colY = the top
charY = the bottom
12/18/21
After A month of hard work I made it!!!!!!!!!!!!
Using the arrow keys, navigate through the maze, and don't go into corners. you'll get stuck
Also, please subscribe for more programs
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Vars
var scene = 2;
var charX = 40;
var charY = 40;
var money = 0;
var moneyPlus = 1;
var colX = 100;
var colW = 20;
var colH = 20;
var scroll = 0;
var level = "nothing";
// Functions

var Sbtn = function(btn1x, btn1y, btn1w, btn1h, name, moneyNeeded, moneyPlus1){
    noStroke();
    fill(255, 255, 66);
    rect(btn1x, btn1y, btn1w, btn1h);
    fill(0, 0, 0);
    textSize(30);
    text(name, btn1x, btn1y + 50);
    mouseReleased = function(){
    if (mouseX >= btn1x && money >= moneyNeeded && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
        money = money - moneyNeeded;
    moneyPlus = moneyPlus1 + 1;
        
}
};

};


var Cbtn = function(btn1x, btn1y, btn1w, btn1h, r, g, b){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    mouseReleased = function(){
    if (mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
        money = money + moneyPlus;
        
}
};
};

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
text(texto, btn1x + 20, btn1y + btn1h / 2);
};
// Draw Function
draw = function() {
if (scene === 1){
        // Background
        background(0, 0, 0);
        // Play Button
        Nbtn(width/2 - 50, height/2, 100, 100, 2, " Play", 40, 200, 200, 0, 0, 0, 0);
        

// Text
fill(255);
textSize(50);
text("THE CLICKER", 100, 100);
    }
if (scene === 2){
       background(255, 255, 255);
       fill(20, 20, 20);
       text(money + "$" + " You get  "  + moneyPlus, 20, 100);
       Cbtn(225, 225, 150, 150, 255, 255, 255);
      // Money Button
      fill(242, 255, 0);
      ellipse(300, 300, 150, 150);
      noFill();
      stroke(170, 179, 0);
      strokeWeight(15);
      arc(300, 315, 30, 50, -90, 120);
      arc(300, 270, 30, 50, -270, -50);
      strokeWeight(10);
      Nbtn(0, 0, 100, 50, 3, "SHOP", 20, 20, 20, 20, 255, 255, 255);
     
   }
if (scene === 3){
       background(255, 255, 255);
       fill(0, 0, 0);
       Sbtn(0, 50 + scroll, width, 100,"Money Swipe", 255, 250, 20, 100, 10);
       
       // 
       if (keyIsPressed && keyCode === UP){
           scroll--;
       }
       if (keyIsPressed && keyCode === DOWN){
           scroll++;
       }
       fill(0, 0, 0);
       textSize(25);
       text("You have " + money + " Dollars", 20, 20);
       Nbtn(500, 0, 100, 50, 2, "Back", 20, 20, 20, 20, 255, 255, 255);
   }
if (scene === 4){
        background(255);
        textSize(100);
        fill(0, 0, 0);
        text("You Won!", 20, 100);
    }

};