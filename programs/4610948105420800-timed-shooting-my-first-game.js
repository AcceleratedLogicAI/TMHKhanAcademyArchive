/******************************************************************************************
RANKS :) 
1st try 
Gold 3
2-3try 
Gold 2
4th try (Avg)
Gold 1
5th try
Silver 3
6-8th try
Silver 2
9th try
Silver 1
10+ tries  
Bronze


(The Winner List)
(Will be updated every Won Wed Fri)
I'm Bob ;)
Bearkirb314-2nd try 
Katherine-idk try
Boazon#Insane (offline) 3rd try 
Duck(Duke) idk try 
*******************************************************************************************/
/**The Code**/
var size1 = 50;
var size2 = 50;
var same = 150;

draw = function() {
    background(156, 156, 156);
    //person/rect 
    fill(168, 10, 10);
    rect(mouseX-25,100,size1 ,size1);
    if (mouseIsPressed){
    ellipse (mouseX,same,10,10);
    same+=7;
    } 
    //target
    ellipse(200,390,10,10);
    if (same<400&&same>390&&mouseX<205&&mouseX>195){
        background(255, 255, 255);
        textSize(30);
        text("YOU TIMED IT!!!",100,111);
        textSize(20);
        text("Make a spin-off to be added\nto the winners list",20,300);
        text("move ur mouse\ndown to exit ",20,200);
        text("click here to restart\n      ⬇",112,361);
    }
    if (same>407){
        background(0, 0, 0);
        textSize(40);
        text("You went to far",75,185);
        textSize(20);
        text("Click here to try again\n          ⬇",94,352);
    }
};
