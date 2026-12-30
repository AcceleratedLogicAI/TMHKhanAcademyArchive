/**
Start Date 1/25/2021
Finish Date 1/28/2021
Version 1.1 Date 3/8/2021
Added a homescreen
Left And Right Keys To Move
Down to attack
My First Game
I added lots of comments to explain the code, but if you need any justification just ask in the tips and thanks
At first I didn't really know what should this game do, but I figured it out after a while
I tried making it two player but it didn't work so I made it one player
This isn't the best game but I tried my best
The code is self-explanatory
Code Log
Day 1
I Added the character and the background
Took a break for three days
Day 2
Added the rest
Day 3 
Future additions:
Shop
Multiple levels
Votes Log
Day 1
2 votes
Day 2
Now 7 votes
Day 3
10 votes and going down on the HL
Day 4
Top 150 in the HL
Now without further ado I present to you: Battlebots Arena
**/
// Variables
var scene = "title";
var btn1y = 198;
var btn1x = 155;
var btn2x = 155;
var btn2y = 315;
var charX = 540;
var charHealth = 5;
var charState = "";
var titleHeight = 174;
var badguyX = 600;
var badguyHealth = 10;
// The draw function
draw = function() {
if (scene === "title"){
// The Title Screen
background(0, 0, 0);
// The Title
fill(255, 255, 255);
textSize(60);
textFont((createFont("Comic Sans")));
text("Battlebots Arena", 51, 111);
// The Play Button Object
fill(0, 98, 255);
noStroke();
rect(btn1x, btn1y, 200, 100);
textSize(59);
fill(255, 0, 0);
text("PLAY", btn1x + 20, btn1y + 50);
// The How Button object
fill(0, 21, 255);
rect(btn2x, btn2y, 201, 106);
fill(0, 0, 0);
text("How", 172, 382);
// Makes The Buttons Work
if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
scene = "game";   
cursor("pointer");
}
if (mouseX >= btn1x && mouseX <= btn1x + 200 && mouseY <= btn1y + 100 && mouseY >= btn1y){
cursor("pointer");
} else{
    cursor();
}
if (mouseX >= btn2x && mouseX <= btn2x + 200 && mouseY <= btn2y + 100 && mouseY >= btn2y){
    background(255, 255, 255);
    fill(0, 0, 0);
    textSize(40);
    background(235, 124, 124);
    text("Use The Arrow Keys. \nDown to attack", 64, 224);
}}
if (scene === "game"){
// Key Pressed if statements
    if (keyIsPressed && keyCode === RIGHT){
background(0, 0, 0);
charX = charX + 5;
        
}
    if (keyIsPressed && keyCode === LEFT){
background(0, 0, 0);
charX = charX - 5;}
        
    if (keyIsPressed && keyCode === UP){

background(0, 0, 0);
noStroke();
fill(0, 238, 255);
rect(charX,550, 20, 50);
}
    if (keyIsPressed && keyCode === DOWN && charX >= badguyX - 100 && charX <= badguyX + 100){
     background(0, 0, 0);
     badguyHealth = badguyHealth - 0.1;   
    
    }
    if (keyIsPressed && keyCode === DOWN){
        charState = "attacking";
    }
// Displays Character Stats
fill(255, 0, 0);
textSize(20);
text("Your health is " + charHealth, 23, 48);
text("You are " + charState, 20, 20);
// Displays Enemy Stats
text("Enemy Health is " + badguyHealth * 100, 400, 48);
// If statement that will stop character from moving off screen
if (charX === 600){
    charX = 10;
}
if (charX === 0){
    
    charX = 600;
}
// The bad guy
fill(255, 0, 0);
rect(badguyX, 565,20,20);
badguyX = badguyX + 1;
if (badguyX >= 600){
    background(0, 0, 0);
    badguyX = 10;
}
if (badguyHealth <= 0){
    println("You win");
    badguyX = false;
    
}
// The ifs that can kill you
if (badguyX === charX){
    charHealth = charHealth - 1;
}
if (charHealth <= 0){
    println("game over");
    charX = false;
    charHealth = false;
    badguyX = false;
}
// The Character
noStroke();
fill(0, 238, 255);
rect(charX, 550, 26, 50);
fill(255, 0, 0);
rect(charX + 20,561,6,-26);
rect(charX + -2,561,6,-26);
fill(38, 0, 255);
ellipse(charX + 17, 561, 7, 7);
ellipse(charX + 6, 561, 7, 7);

}
};
// End of Code You found the easter egg