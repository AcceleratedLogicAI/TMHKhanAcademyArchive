/**
Start Date 2/2/2021
Finish Date 2/2/2021
Episode One of The Battlebots Series
Based off my game Battlebots Arena
https://www.khanacademy.org/computer-programming/battlebots-arena/5224000591970304
This is pretty simple code but I still put lots of comments
**/
// The Setup
frameRate(1);
noStroke();
// The Variables
var timer = 0;
// The Draw Function
draw = function() {
// Makes the timer go
timer = timer + 1;
// The Logo
fill(255, 0, 0);
noStroke();
fill(0, 162, 255);
textSize(50);
textFont((createFont("Monospace")));
background(144, 175, 214);
text("Battlebots", 51 ,146);
text("Studios", 54 ,267);
// Scene One: The Title
var scene1 = function(){
textSize(28);
fill(255, 0, 0);
text("Battlebots The Series", 29, 169);
textSize(13);
text("The Beginning", 97, 196);
};
// Scene Two: The Narration
var scene2 = function(){
background(247, 255, 0);
fill(0, 0, 0);
textSize(17);
text("It was morning in Harmonica",20,20);
};
// Scene 3: Narration 2
var scene3 = function(){
background(228, 247, 228);
fill(0, 0, 0);
textSize(13);
text("And Nyso Marko, The smartest person in the universe,\n was watching tv",20,20);
// Head
fill(0, 255, 255);
rect(137,170,20,20);
// The Body
fill(255, 0, 0);
rect(137,186,20,60);
// The Eyes
fill(255, 0, 0);
ellipse(141,174,5,5);
ellipse(152,174,5,5);

};
// Scene 4: The tv
var scene4 = function(){
fill(0, 0, 0);
textSize(13);
rect(0,0,width,height);
fill(255, 0, 0);
text("Whoever beats nonson in the arena \nWill win A quadrillion units",10,186);
};
// Scene 5: The Talking
var scene5 = function(){
background(222, 202, 202);
// Head
fill(0, 255, 255);
rect(137,170,20,20);
// The Body
fill(255, 0, 0);
rect(137,186,20,60);
// The Eyes
fill(255, 0, 0);
ellipse(141,174,5,5);
ellipse(152,174,5,5);
textSize(17);
fill(0, 0, 0);
text("I could be rich!!!",104,95);
};
// Scene 6: More Talking
var scene6 = function(){
    background(217, 165, 165);
    textSize(15);
fill(255, 0, 0);
text("I have just the thing to defeat him",20,20);};
// Scene 7: Ultra Armor 1
var scene7 = function(){
background(121, 212, 224);
textSize(17);
fill(255, 0, 0);
rotate(0);
text("I call It Ultra Armor 1 and it's almost finished",20,20);
fill(0, 0, 0);
rect(200,200,27,68);
rect(200,163,27,27);
rect(196,208,-46,20);
rect(276,208,-46,20);
rect(196,275,15,71);
rect(216,275,15,71);
rotate(20);
rect(255,127,-68,20);
rotate(-40);
rect(198,266,-68,20);
fill(0, 238, 255);
ellipse(148,236,10,10);
ellipse(134,231,10,10);

};
// Scene 8: Talking About Ultra Armor 1 
var scene8 = function(){
background(121, 212, 224);
textSize(17);
fill(255, 0, 0);
rotate(0);
text("Now That I finished it I can use it to win\n in the arena",20,20);
pushMatrix();
fill(0, 0, 0);
rect(200,200,27,68);
rect(200,163,27,27);
rect(196,208,-46,20);
rect(276,208,-46,20);
rect(196,275,15,71);
rect(216,275,15,71);
rotate(20);
rect(255,127,-68,20);
rotate(-40);
rect(198,266,-68,20);
fill(0, 238, 255);
ellipse(148,236,10,10);
ellipse(134,231,10,10);
popMatrix();

};
// Scene 9: Still Talking
var scene9 = function(){
background(133, 117, 117);
textSize(20);
fill(255, 0, 0);
text("Let me take for a test run",20,20);};
// Scene 10: The Explosion
var scene10 = function(){
background(153, 144, 144);
fill(0, 0, 0);
rect(200,200,27,68);
rect(200,163,27,27);
rect(196,208,-46,20);
rect(276,208,-46,20);
rect(196,275,15,71);
rect(216,275,15,71);
rotate(20);
rect(255,127,-68,20);
rotate(-40);
rect(198,266,-68,20);
fill(0, 238, 255);
ellipse(148,236,10,10);
ellipse(134,231,10,10);
fill(255, 234, 0);
ellipse(200,200,20,20);
fill(255, 162, 0);
ellipse(282,200,20,73);
fill(255, 51, 0);
ellipse(153,180,170,-116);
fill(255, 234, 0);
ellipse(200,200,20,20);
};
var scene11 = function(){
background(97, 85, 85);
fill(255, 0, 0);
textSize(20);
text("Emphasis on the almost",20,47); 
};
var scene;
// Makes the scene change 
if (timer >= 5 && timer <= 10){
    background(0, 179, 255);
    scene1();
}
if (timer >= 10 && timer <= 15){
    scene2();
}
if (timer >= 15 && timer <= 20){
    scene3();
}
if (timer >= 20 && timer <= 25){
    scene4();
}
if (timer >= 25 && timer <= 30){
    scene5();
}
if (timer >= 30 && timer <= 35){
    scene6();
}
if (timer >= 35 && timer <= 40){
    scene7();
}
if (timer >= 40 && timer <= 45){
    scene8();
}
if (timer >= 45 && timer <= 50){
    scene9();
}
if (timer >= 50 && timer <= 55){
    scene10();
}
if (timer >= 55 && timer <= 60){
    scene11();
}
if (timer >= 60 && timer <= 65){
    
}
};
