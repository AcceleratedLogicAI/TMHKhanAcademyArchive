//Click the screen to activate using the arrow keys
//Arrow keys to move
//Press the spacebar when over a door to open it
//Move off the screen to go to other scenes

/**Thanks to IceWolf10 for (most of) the tree graphics 

Thanks to Green Ghost for the player graphic**/
























var TIMER1=0;
var dvde=3;

var Ol = false;
var x1 = -50;

// These are the players variables
var px = 280;
var py = 450;
var ph = 10;
var pw = 10;


var Glow = function(c, x, y, s) {
    noStroke();
    
    //For Loop for the glow
    for(var i = 0; i < 15; i++) {
        //Multiply i by a negative number to decrease the value
        (fill)(c, i * -5 + 28);
        ellipse(x, y, i * 4 + s, i * 4 + s);
    }
    
    //Center of glow
    (fill)(c, 140);
    ellipse(x, y, s, s);
};
var tree1 = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(145, 100, 16);
    line(x+174, y+368,x+174,y+507);
    noStroke();
    fill(42, 148, 24);
    ellipse(x+174, y+347, 116, 106);
    fill(47, 171, 22);
    arc(x+174, y+347, 116, 106, -89, 90);
    popMatrix();
}; //
var treeP = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(145, 100, 16);
    line(x+174, y+368,x+174,y+507);
    noStroke();
    fill(240, 118, 236);
    ellipse(x+174, y+347, 116, 106);
    fill(225, 107, 255);
    arc(x+174, y+347, 116, 106, -89, 90);
    popMatrix();
}; //
var tree2 = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(145, 100, 16);
    line(x+174, y+368,x+174,y+507);
    line(x+235, y+394,x+174,y+422);
    line(x+122, y+394,x+174,y+442);
    noStroke();
    fill(42, 148, 24);
    ellipse(x+177, y+347, 116, 106);
    fill(47, 171, 22);
    arc(x+177, y+347, 116, 106, -89, 90);
    fill(42, 148, 24);
    ellipse(x+246, y+387, 78, 75);
    fill(47, 171, 22);
    arc(x+246, y+388, 78, 75, -89, 90);
    fill(42, 148, 24);
    ellipse(x+105, y+380, 78, 75);
    fill(47, 171, 22);
    arc(x+105, y+380, 78, 75, -89, 90);
    popMatrix();
}; // 
var treeP2 = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(145, 100, 16);
    line(x+174, y+368,x+174,y+507);
    line(x+235, y+394,x+174,y+422);
    line(x+122, y+394,x+174,y+442);
    noStroke();
    fill(230, 101, 228);
    ellipse(x+177, y+347, 116, 106);
    fill(151, 22, 171);
    arc(x+177, y+347, 116, 106, -89, 90);
    fill(230, 101, 228);
    ellipse(x+246, y+387, 78, 75);
    fill(185, 72, 207);
    arc(x+246, y+388, 78, 75, -89, 90);
    fill(230, 101, 228);
    ellipse(x+105, y+380, 78, 75);
    fill(141, 22, 171);
    arc(x+105, y+380, 78, 75, -89, 90);
    popMatrix();
}; //
var tree3 = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(145, 100, 16);
    line(x+174, y+368,x+174,y+507);
    noStroke();
    fill(42, 148, 24);
    ellipse(x+177, y+434, 116, 106);
    ellipse(x+177, y+377, 92, 87);
    ellipse(x+177, y+328, 66, 63);
    fill(47, 171, 22);
    arc(x+177, y+434, 116, 106, -89, 90);
    arc(x+177, y+377, 92, 87, -89, 90);
    arc(x+177, y+328, 66, 63, -89, 90);
    popMatrix();
}; // 
var tree4 = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(145, 100, 16);
    line(x+174, y+368,x+174,y+507);
    noStroke();
    fill(42, 148, 24);
    triangle(x+208, y+468, x+129, y+468, x+176, y+284);
    fill(47, 171, 22);
    triangle(x+174, y+468, x+219, y+468, x+176, y+284);
    popMatrix();
}; // 
var tree5 = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(145, 100, 16);
    line(x+174, y+368,x+174,y+507);
    line(x+215, y+368,x+174,y+453);
    noStroke();
    fill(42, 148, 24);
    rect(x+127, y+293, 98, 123, 35);
    fill(47, 171, 22);
    rect(x+176, y+293, 49, 123, 35);
    noStroke();
    rect(x+176, y+293, 22, 123);
    popMatrix();
}; // 
var treeP5 = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(145, 100, 16);
    line(x+174, y+368,x+174,y+507);
    line(x+215, y+368,x+174,y+453);
    noStroke();
    fill(237, 71, 255);
    rect(x+127, y+293, 98, 123, 35);
    fill(245, 153, 255);
    rect(x+176, y+293, 49, 123, 35);
    noStroke();
    rect(x+176, y+293, 22, 123);
    popMatrix();
}; // 
var tree6 = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(145, 100, 16);
    line(x+174, y+368,x+174,y+507);
    noStroke();
    fill(42, 148, 24);
    ellipse(x+174, y+368, 64, 194);
    fill(47, 171, 22);
    arc(x+174, y+368, 64, 194, -89, 90);
    popMatrix();
}; // 
var tree1G = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(79/dvde, 79/dvde, 79/dvde);
    line(x+174, y+368,x+174,y+507);
    noStroke();
    fill(105/dvde, 105/dvde, 105/dvde);
    ellipse(x+174, y+347, 116, 106);
    fill(77/dvde, 77/dvde, 77/dvde);
    arc(x+174, y+347, 116, 106, -89, 90);
    popMatrix();
}; //
var tree2G = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(87/dvde, 87/dvde, 87/dvde);
    line(x+174, y+368,x+174,y+507);
    line(x+235, y+394,x+174,y+422);
    line(x+122, y+394,x+174,y+442);
    noStroke();
    fill(82/dvde, 82/dvde, 82/dvde);
    ellipse(x+177, y+347, 116, 106);
    fill(122/dvde, 122/dvde, 122/dvde);
    arc(x+177, y+347, 116, 106, -89, 90);
    fill(82/dvde, 82/dvde, 82/dvde);
    ellipse(x+246, y+387, 78, 75);
    fill(121/dvde, 122/dvde, 121/dvde);
    arc(x+246, y+388, 78, 75, -89, 90);
    fill(82/dvde, 82/dvde, 82/dvde);
    ellipse(x+105, y+380, 78, 75);
    fill(122/dvde, 122/dvde, 122/dvde);
    arc(x+105, y+380, 78, 75, -89, 90);
    popMatrix();
}; // 
var tree3G = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(122/dvde, 122/dvde, 122/dvde);
    line(x+174, y+368,x+174,y+507);
    noStroke();
    fill(124/dvde, 130/dvde, 123/dvde);
    ellipse(x+177, y+434, 116, 106);
    ellipse(x+177, y+377, 92, 87);
    ellipse(x+177, y+328, 66, 63);
    fill(99/dvde, 99/dvde, 99/dvde);
    arc(x+177, y+434, 116, 106, -89, 90);
    arc(x+177, y+377, 92, 87, -89, 90);
    arc(x+177, y+328, 66, 63, -89, 90);
    popMatrix();
}; //
var tree4G = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(138/dvde, 135/dvde, 130/dvde);
    line(x+174, y+368,x+174,y+507);
    noStroke();
    fill(92/dvde, 92/dvde, 92/dvde);
    triangle(x+208, y+468, x+129, y+468, x+176, y+284);
    fill(115/dvde, 115/dvde, 115/dvde);
    triangle(x+174, y+468, x+219, y+468, x+176, y+284);
    popMatrix();
}; //
var tree5G = function(x, y, s) {
    pushMatrix();
    translate(x, y);
    scale(s/1000);
    strokeWeight(9);
    stroke(122/dvde, 122/dvde, 122/dvde);
    line(x+174, y+368,x+174,y+507);
    line(x+215, y+368,x+174,y+453);
    noStroke();
    fill(110/dvde, 110/dvde, 110/dvde);
    rect(x+127, y+293, 98, 123, 35);
    fill(148/dvde, 148/dvde, 148/dvde);
    rect(x+176, y+293, 49, 123, 35);
    noStroke();
    rect(x+176, y+293, 22, 123);
    popMatrix();
}; // 
var Tree=function(x, y){



noStroke();

rectMode(LEFT);

fill(10, 87, 15);
pushMatrix();
rectMode(CENTER);


fill(135, 83, 27);
rect(x, y-40, 7, 108, 20);

fill(10, 87, 15);
rect(x, y-98, 10, 10, 5);
rect(x, y-88, 20, 10, 5);
rect(x, y-78, 25, 10, 5);
rect(x, y-68, 30, 10, 5);
rect(x, y-58, 35, 10, 5);
rect(x, y-48, 40, 10, 5);
rect(x, y-38, 45, 10, 5);
rect(x, y-28, 50, 10, 5);
rect(x, y-18, 55, 10, 5);
rect(x, y-8, 60, 10, 5);
popMatrix();
rectMode(LEFT);

};
var shroom = function(x, y, s, r, c1, c2){
pushMatrix();
translate(x, y);
scale(s);
rotate(r);
fill(c2);
quad(-5, 0, 5, 0, 3, -10, -3, -10);
strokeWeight(1);
stroke(c1);
fill(c1);
arc(0, -9, 26, -20, -3, 183);
fill(255);
noStroke();
ellipse(8, -14, 3, 3);
ellipse(-3, -16, 3, 3);
ellipse(-9, -14, 3, 3);
ellipse(2, -14, 3, 3);
popMatrix();
};
var X = [];
var Y = [];
var amnt =400;
for(var i =0; i<amnt; i++){
X.push(random(-100, 600));
Y.push(random(-650,0));}
var array = ['snow', 'rain', 'lightrain', 'glow'];
var anum = random(0, 3);
var anum2 = round(anum);
var weather = function(n){
if(n===array[1]){for (var i = 0; i < amnt; i ++) {
    noStroke();
fill(0, 27, 179);
ellipse(X[i], Y[i], 3, 3);
Y[i]+=random(1, 10);
//X[i]+=random(-1,0.5);
if(Y[i]>605){Y[i]=random(-50, 0);X[i]=random(-1, 601);}

}}
if(n===array[0]){for (var i = 0; i < amnt; i ++) {
    noStroke();
fill(255, 255, 255);
ellipse(X[i], Y[i], 5, 5);
Y[i]+=random(1, 10);
X[i]+=1;
if(Y[i]>605){Y[i]=random(-50, 0);X[i]=random(-100, 601);}

}}
if(n===array[2]){for (var i = 0; i < amnt/4; i ++) {
    noStroke();
fill(0, 43, 255);
ellipse(X[i], Y[i], 2, 2);
Y[i]+=random(1, 10);
X[i]+=1;
if(Y[i]>605){Y[i]=random(-50, 0);X[i]=random(-100, 601);}

}}
};
var circleGradient=function(size, colorDistribution, x, y, c1, c2){

for (var i = size; i--;){
    noStroke();
    fill(lerpColor(c1, c2, i/colorDistribution));
    ellipse(x, y, i, i);
    
    
}
};
{
    var backgroundGradient=function(size, colorDistribution, c1, c2){
    
strokeWeight(1);
for (var i = size; i--;){
    noStroke();
    stroke(lerpColor(c1, c2, i/colorDistribution));
    line(0, i, 600, i);
    
}
};//gradient for sky
var backgroundGradient2=function(size, colorDistribution, c1, c2){
    
strokeWeight(1);
for (var i = size; i--;){
    noStroke();
    stroke(lerpColor(c1, c2, i/colorDistribution));
    line(0, i+175, 600, i+175);
    
    
}
};//gradient for land
var skyline = function(){
    randomSeed(102);
    noFill();
    beginShape();
    stroke(0, 0, 0);
    strokeWeight(6);
    vertex(0,200);
    for(var i = 0; i < 405; i+=2){vertex(i, random(169, 181));
    endShape();
    }
};//function that draws the skyline
 
 var redP = function(x, y){  
     pushMatrix();
     translate(x, y);
backgroundGradient(177, 400, color(255, 71, 71), color(255, 213, 0));//calls sky gradient

for(var i =0; i<349; i++){
    fill(84, 84, 84, 20);
    noStroke();
    ellipse(random(-10, 410), random(0, 45), random(40, 60), random(10, 20));
}//draws clouds/atmosphere
    
backgroundGradient(49, 49, color(255, 0, 0, 100), color(255, 213, 0, 25));//transparent gradient to give clouds/atmosphere realistic effect

//filter(BLUR,2);//blurs sky & clouds
    
circleGradient(139, 140, 200, 175, color(179, 25, 25), color(255, 242, 0, 10));//calls sun gradient

skyline();//calls skyline function

backgroundGradient2(227, 228, color(184, 0, 0), color(71, 71, 71));//calls ground gradient

{
fill(191, 191, 191, 50);
noStroke();
beginShape();
for(var i =0; i<219; i++){
    curveVertex(random(-102, 481), random(174, 421));
}
endShape();
}//texture on ground

{
fill(255, 0, 0, 12);
beginShape();
for(var i =0; i<47; i++){
    curveVertex(random(-102, 508), random(-190, 522));
}
endShape();
}//red mist
popMatrix();
};}//red plain function

var scene = 'logo';//whatever scene it starts on

var clicked = false;//the screen is not being clicked

var deaths = 0;

var button = function(x, y, w, h, rounded, sceneWhenClicked, txt, txtSize){
    //stroke stuff
    stroke(255, 255, 255);
    strokeWeight(5);
    
    //removes fill
    noFill();
  
    
    if(mouseX>x&&mouseX<x+w&&mouseY>y&&mouseY<y+h){//collision for button (if mouse is inside button)
      fill(255,255, 255, 100);//transparent fill for button
      if(clicked){
          
          scene=sceneWhenClicked;
          
          px = 300;
          py = 50;
          
    
    
      }//if the button is clicked, it will switch scenes
    }
rect(x, y, w, h, rounded);//calls rect for button

//text stuff
textSize(txtSize);
textAlign(CENTER, CENTER);
fill(255, 255, 255);
text(txt, x + w/2, y + h/2);
};

var keys =[];

var trampolineStrength = -15;//strength of the trampolines

//vars
var pspeed = 0; // speedof player when not moving 
var pgrav = 0; // Players current falling rate

// This tells us if the player can jump or not
var pcanJump = false;

//functions for different blocks

var blockFor = function(x, y, w, h, r, c1) {
noStroke();
    // First, lets draw a rectangle based off our coordinates:
    fill(c1);
    rect(x, y, w, h, r);
{ for(var i = 0; i < (w+h); i++){
        fill(random(0, 100));
        rect(random(x, x+(w-4)), random(y, y+(h-4)), random(1, 5), random(1,5), 5);
    }}

    if(px + pw > x && px < x + w && py + ph > y && py < y + h) {//makes sure that plyr is colliding with block^^


        // First, we check if we are colliding horizontally. We add the players gravity to the blocks y coordinate so we will not be colliding vertically at the same time. Works the same as the above if statement, besides the difference just mentioned.
        if(px + pw > x && px < x + w && (py - pgrav) + ph > y && (py - pgrav) < y + h) {

            // Ok, now we check if the players speed is more than 0, this means we are moving to the right.
            if(pspeed > 0) {
                
                // If the players speed is more than 0, then we are logically moving to the right and thus colliding on the left side of the block. Lets set the players x coordinate to that side.
                px = x - pw;
            } else if(pspeed < 0) {
                
                // If the players speed is less than 0, then we are logically moving to the left and thus colliding on the right side of the block. Lets set the players x coordinate to that side. 
                px = x + w;
            }

            // Now lets set the players speed to 0, this way we don't keep moving.
            pspeed = 0;
        }

        // Second, we neeed to check if we are colliding vertically. We add the players speed to the blocks x coordinate so we will not be colliding horizontally at the same time. This is why it was important for us to adjust the pspeed variable, otherwise, we would not know what direction we are moving in, left or right! Otherwise, this statement works just like a button.
        if((px + pspeed) + pw > x && (px + pspeed) < x + w && py + ph > y && py < y + h) {
            // So now we know we are collidiing.
        
            // Lets see if the player is falling. We can do this by checking if the players gravity is more than 0.
            if(pgrav >= 0) {
                // We're falling. This means we are colliding with the top of the block. Lets make some neccessary adjustments.
                
                // We need to make the player stop falling. We can do this by setting the players gravity to 0.
                pgrav = 0;
                
                // Next, lets set the players y coordinate to the top of the block, since thats where we are colliding.
                py = y - ph;
                
                // Finally, since we know we are on top of the block, we can allow the player to jump.
                pcanJump = true;
                
            } else {
                // Else, we are jumping. We know that we are thus colliding with the bottom of the block. Lets make some neccessary adjustments.
                
                // We need to make it so the player will bounce right off the bottom of the block. We can do this by setting the gravity to a number more than 0, so he will start falling.
                pgrav = 0.1;
                
                // Next, lets set the players y coordinate to the bottom of the block so he is flush and can't go through it.
                py = y + h;
            }
        }
    }
    
};

var block = function(x, y, w, h, r, c1) {
    noStroke();
    // First, lets draw a rectangle based off our coordinates:
    fill(c1);
    rect(x, y, w, h, r);

    if(px + pw > x && px < x + w && py + ph > y && py < y + h) {//makes sure that plyr is colliding with block^^

        if(px + pw > x && px < x + w && (py - pgrav) + ph > y && (py - pgrav) < y + h) {

            if(pspeed > 0) {
 
                px = x - pw;
            } else if(pspeed < 0) {

                px = x + w;
            }

            pspeed = 0;
        }

        if((px + pspeed) + pw > x && (px + pspeed) < x + w && py + ph > y && py < y + h) {
  
            if(pgrav >= 0) {

        
                pgrav = 0;
                
  
                py = y - ph;
                pcanJump = true;
                
            } else {
 

                pgrav = 0.1;

                py = y + h;
            }
        }
    }
    
};

var block2 = function(x, y, w, h, r, c1, c2) {
    noStroke();
    // First, lets draw a rectangle based off our coordinates:
    fill(c1);
    rect(x, y, w, h, r);
    fill(c2);
    triangle(x, y, x+w, y, x+w, y+h);

    if(px + pw > x && px < x + w && py + ph > y && py < y + h) {//makes sure that plyr is colliding with block^^

        if(px + pw > x && px < x + w && (py - pgrav) + ph > y && (py - pgrav) < y + h) {

            if(pspeed > 0) {
 
                px = x - pw;
            } else if(pspeed < 0) {

                px = x + w;
            }

            pspeed = 0;
        }

        if((px + pspeed) + pw > x && (px + pspeed) < x + w && py + ph > y && py < y + h) {
  
            if(pgrav >= 0) {

        
                pgrav = 0;
                
  
                py = y - ph;
                pcanJump = true;
                
            } else {
 

                pgrav = 0.1;

                py = y + h;
            }
        }
    }
    
};

var trampoline = function(x, y, w, h, r, c1) {
noStroke();
    // First, lets draw a rectangle based off our coordinates:
    fill(c1);
    rect(x, y, w, h, r);

    if(px + pw > x && px < x + w && py + ph > y && py < y + h) {//makes sure that plyr is colliding with block^^


        if(px + pw > x && px < x + w && (py - pgrav) + ph > y && (py - pgrav) < y + h) {


            if(pspeed > 0) {

                px = x - pw;
            } else if(pspeed < 0) {

                px = x + w;
            }

            pspeed = 0;
        }

        if((px + pspeed) + pw > x && (px + pspeed) < x + w && py + ph > y && py < y + h) {

            if(pgrav >= 0) {
                pgrav = trampolineStrength;
  
                py = y - ph;

                pcanJump = false;
                
            } else {
                pgrav = 0.1;
                py = y + h;
            }
        }
    }
    
};

var lava = function(x, y, w, h, r, color1, newX, newY){
    noStroke();
    fill(color1);
    rect(x, y, w, h, r);
  
    
    if(px+pw>x+1&&px<x+w-1&&py+ph>y+1&&py<y+h-1){
        px=newX;
        py=newY;
          pspeed=0;
        pgrav=10; 
        deaths++;
    }

};

var data = function(x, y, w, h, color1, Data){
    noStroke();
    fill(color1);
    rect(x, y, w, h);
  
    
    if(px+pw>x+1&&px<x+w-1&&py+ph>y+1&&py<y+h-1){
println(Data);
    }

};

var dataPortal = function(x, y, w, h, color1, Data){
    noStroke();
    fill(color1);
        circleGradient((w+h)/2+(15), (w+h)/2, x+w/2, y+h/2, color(247, 255, 0, 0), color(247, 255, 0, 10));
    rect(x, y, w, h);
    
  
    
    if(px+pw>x+1&&px<x+w-1&&py+ph>y+1&&py<y+h-1){
println(Data);
    }

};

var teleporter = function(x, y, w, h, r, color1, fx, fy){
    noStroke();
    fill(color1);
    rect(x, y, w, h, r);
    rect(fx, fy, w, h, r);
    fill(0);
    rect(x+w/4, y+h/4, w/2, h/3);
    rect(fx+w/4, fy+h/4, w/2, h/3);
    stroke(0);
    strokeWeight(2);
    line(x+1, y, x+1, y-h/1.5);
    line(fx+1, fy, fx+1, fy-h/1.5);
    noStroke();
    fill(0);
    ellipse(x+1, y-h/1.5, 10, 2);
    ellipse(fx+1, fy-h/1.5, 10, 2);
    
    if(px+pw>x+1&&px<x+w-1&&py+ph>y+1&&py<y+h-1){
        px=fx+w/3;
        py=fy;
    }
    /*if(px+pw>fx+1&&px<fx+w-1&&py+ph>fy+1&&py<fy+h-1){
        px=x;
        py=y;
    }*/
    

};

var portal = function(x, y, w, h, r, color1, nextScene, xx, yy){
    noStroke();
    circleGradient((w+h)/2+(15), (w+h)/2, x+w/2, y+h/2, color(247, 255, 0, 0), color(247, 255, 0, 10));
    fill(color1);
    rect(x, y, w, h, r);
  
    
    if(px+pw>x+1&&px<x+w-1&&py+ph>y+1&&py<y+h-1){
        pspeed=0;
        pgrav=10;
      scene=nextScene;
      px=xx;
      py=yy;
    }

};

var door = function(x, y, w, h, r, color1, nextScene, xx, yy){
    noStroke();
    fill(color1);
    rect(x, y, w, h, r);
  
    
    if(px+pw>x+1&&px<x+w-1&&py+ph>y+1&&py<y+h-1&&keys[32]){
        pspeed=0;
        pgrav=10;
      scene=nextScene;
      px=xx;
      py=yy;
    }

};

var glitchpiece = function(x, y, w, h, r, color1, nextScene, xx, yy){
    noStroke();
    fill(color1);
    rect(x, y, w, h, r);
  
    
    if(px+pw>x+1&&px<x+w-1&&py+ph>y+1&&py<y+h-1){
        pspeed=0;
        pgrav=10;
      scene=nextScene;
      px=xx;
      py=yy;
    }

};

var ladder = function(x, y, w, h, r, c1) {
noStroke();
    // First, lets draw a rectangle based off our coordinates:
    fill(c1);
    rect(x, y, 2, h, r);
    rect(x+w, y, 2, h, r);
    for(var i = 0; i < h; i+=h/20){
       fill(74, 33, 0);
       rect(x, i+y, w, 2);
    }
    block(x, y, w, 2, 0, color(c1));
    noStroke();

    if(px + pw > x && px < x + w && py + ph > y && py < y + h) {//makes sure that plyr is colliding with block^^

           if(keys[38]){Ol=true;}
           //py=y;
           if(py<y+ph&&Ol){
        pgrav=0;
        Ol=false;
    }

    }
        if(!(px + pw > x && px < x + w && py + ph > y && py < y + h &&keys[38])) {//makes sure that plyr is colliding with block^^
Ol=false;
    }

    //}
    
    
};

var sign = function(x, y, w, h, c, T, Th, Ts, v1, v2){
    noStroke();
    fill(163, 90, 0);
    rect(x, y, w, h/2);
    strokeWeight(w/7);
    stroke(163, 90, 0);
    strokeCap(SQUARE);
    //strokeCap(ROUND);
    line(x+w/2, y+h/2, x+w/2, y+h);
    
    noStroke();
    strokeCap(ROUND);
    strokeWeight(1);
  
    
    if(px+pw>x+1&&px<x+w-1&&py+ph>y+1&&py<y+h-1){
textSize(Ts);
fill(255, 255, 255);
fill(c);
textAlign(CENTER, CENTER);
text(T, x+w/2+v1, y-Th+v2);
    }

};

//background function
var b = function(c1, c2){
    //gradient background
        for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(0 , i, 600, i);
        //basic text stuff
textFont(createFont('Avenir'));
textAlign(CENTER, CENTER);
    }
};

var rx = 0;
var bx=600;
var sw =-1;
var ly =0;
var txt4logo = 'Ryland Bickley';
var timer4logo=0;
var texT4logo = function(x, y){
    pushMatrix();
    translate(x, y);
    for(var i = 0; i<txt4logo.length;i++){
        fill(255, 255, 255);
        textSize(35);
        if(timer4logo>20*i){
            text(txt4logo[i], i*19, 146);
        }
    }
    timer4logo+=5.0;
    popMatrix();
};
var Rylandslogo=function(){
  
    
smooth();    



var c1 = color(1, 3, 38);
var c2 = color(2, 29, 184);


for(var i = 0; i < width; i ++) {
        stroke(lerpColor(c2, c1, i/width));
        line(i, 600, i, 0);
    } 

strokeCap(SQUARE);

if(rx>199){
    strokeWeight(sw);
    stroke(0, 0, 0);
    line(300, 0, 300, ly);
    if(ly<600){ly+=5;}
    if(ly>599&&sw<=599){
        sw+=5;
    }

}


pushMatrix();
translate(0, -50);
noFill();
stroke(255);
strokeWeight(2);
arc(rx, 250, 55, 35, 90, 270);
line(rx, 264, rx-30, 312);

arc(bx, 250, 55, 35, -90, 90);
arc(bx, 291, 55, 45, -90, 90);
line(bx, 234, bx, 313);


    textAlign(CENTER);

    textFont(createFont('monospace'));
    texT4logo(185, 214);
    
popMatrix();
if(bx>300&&rx<600){bx-=15;
rx+=15;}
if(sw>601){scene='menu';}






if(clicked){scene='menu';}






};

/////////

var player = function() {
    noStroke();
    fill(230, 200, 50);
    triangle(px, py, px + pw / 3 * 2, py, px + pw * 3 / 4, py - ph / 2);
    triangle(px + pw / 2, py, px + pw, py, px + pw * 6 / 5, py - ph / 2);
    fill(50, 150, 255);
    rect(px, py, pw, ph, 1);
    fill(255, 255, 255, 90);
    rect(px + pw / 2, py + ph / 8, pw / 2.5, ph / 2.5, 1);
    fill(0, 0, 0, 40);
    rect(px + pw / 8, py + ph / 2, pw / 2.5, ph / 2.5, 1);
    fill(0, 0, 0);
    ellipse(px + pw / 4, py + ph / 3, pw / 4, ph / 3);
    ellipse(px + pw / 4 * 3, py + ph / 3, pw / 4, ph / 3);
    fill(255, 255, 255);
    ellipse(px + pw / 3.5, py + ph / 3.6, pw / 6, ph / 5);
    ellipse(px + pw * 0.78, py + ph / 3.6, pw / 6, ph / 5);
};//player code

//scenes:
var menu = function(){

    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(255, 255, 255), color(71, 71, 255));//background
fill(0);
textSize(100);
textFont(createFont('Avenir Bold Italic'));
fill(0, 100);
text('SUBSCRIBE', 300, 85);
fill(0);
text('SUBSCRIBE', 300, 80);
textSize(25);
textFont(createFont('monospace'));
text('To Ryland Bickley', 300, 150);

/*{noStroke();
fill(143, 10, 10);
rect(-5, 353, 194, 269);
fill(99, 66, 0);
rect(108, 282, 223, 337);}*/
randomSeed(10);
for(var i =-10; i<600; i+=60){
    noStroke();
    fill(153, 153, 153);
    rect(i, random(301, 205), random(60, 70), 375);
}
{ noStroke();
   fill(125, 125, 125);
 rect(373, 193, 200, 394);
 for(var y = 200; y <563; y+=20){
noStroke();
    for(var i = 378; i <564; i+=20){
fill(255, 208, 0);
        rect(i, y, 10, 10);
    }

}
 fill(105, 105, 105);
 rect(0, 300, 100, 300);
  for(var y = 311; y <563; y+=20){
noStroke();
    for(var i = 10; i <79; i+=20){
fill(255, 208, 0);
        rect(i, y, 10, 10);
    }

}
  fill(64, 64, 64);
 rect(85, 219, 200, 359);
  for(var y = 226; y <563; y+=25){
noStroke();
    for(var i = 91; i <279; i+=20){
fill(255, 208, 0);
        rect(i, y, 10, 10);
    }

}
   fill(112, 111, 112);
 rect(233, 363, 250, 359);
    fill(112, 111, 112);
 rect(-58, 328, 250, 359);
    fill(38, 38, 38);
 rect(550, 287, 250, 359);
 for(var y = 294; y <563; y+=25){
noStroke();
    for(var i = 564; i <595; i+=20){
fill(255, 208, 0);
        rect(i, y, 10, 10);
    }

}

fill(255);
rect(243, 371, 225, 50);
//fill(255);
rect(-51, 345, 225, 50);
fill(0, 0, 0);
rect(274, 520, 26, 50);
rect(15, 520, 26, 50);
rect(312, 520, 28, 25);
rect(354, 520, 28, 25);
rect(396, 520, 28, 25);
rect(440, 520, 28, 25);
rect(132, 520, 28, 25);
rect(67, 520, 28, 25);
rect(67, 457, 28, 25);
rect(12, 457, 28, 25);
rect(132, 457, 28, 25);
fill(173, 173, 173);
rect(243, 446, 225, 20, 10);
fill(0, 0, 0);
text('How to Sub', 358, 394);
text('About', 80, 369);
tree2(84, 213, 500);
tree2(283, 213, 500);
//tree3(325, 213, 500);
fill(252, 252, 252);
sign(552, 545, 25, 25, color(0, 0, 0), '<--->\nEXPLORE AROUND', 65, 13, -53, 22);

  block(0, 570, 600, 25,0, color(230, 230, 230));
block(0, 575, 600, 25,0, color(0, 0, 0));
for(var i =0; i<width;i+=30){
    fill(251, 255, 0);
    rect(i, 574, 10, 3, 5);
}
}

if(TIMER1<5){
fill(0, 0, 0, 200);
rect(125, 200, 350, 200);
fill(255, 255, 255);
text('ARROW KEYS TO MOVE\nUSE THE SPACEBAR WHEN\nOVER A DOOR TO OPEN IT', 300, 300);
}
TIMER1+=2/60;

door(274, 520, 25, 50, 0, color(0, 0, 0), 'how', 300, 500);
door(17, 520, 25, 50, 0, color(0, 0, 0), 'scores', 300, 500);


player();

block(-2, 590, 604, 25, 0, color(110, 70, 0));

//fill(255, 0, 0);
//rect(0, 574, 600, 50);

//tree2(22, 97, 499);
///tree2(262, 97, 499);


    
    //buttons
    //button(221, 174, 150, 70, 10, 'lvl1', 'BEGIN', 32);
    //button(221, 285, 150, 70, 10, 'how', 'HOW', 32);
    //button(221, 463, 150, 70, 10, 'scores', 'SCORES', 32);
    weather(array[anum2]);
        //background(255, 255, 255);
      
      if(px+pw<-1){
      scene='lvl1';
      px=590;
      }  
      
      if(px+pw>601){
      scene='lvl3';
      px=10;
      py=560;
      } 
        

};//menu

var levelOne = function(){

    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(255, 255, 255), color(71, 71, 255));//background
fill(0);

if(TIMER1<5){
fill(0, 0, 0, 200);
rect(125, 200, 350, 200);
fill(255, 255, 255);
text('ARROW KEYS TO MOVE\nUSE THE SPACEBAR WHEN\nOVER A DOOR TO OPEN IT', 300, 300);
}
TIMER1+=2/60;

randomSeed(10);
for(var i =-10; i<600; i+=60){
    noStroke();
    fill(153, 153, 153);
    rect(i, random(301, 205), random(60, 70), 375);
}

//door(274, 520, 25, 50, 0, color(0, 0, 0), 'how', 300, 500);
//door(17, 520, 25, 50, 0, color(0, 0, 0), 'scores', 300, 500);
noStroke();
        fill(112, 111, 112);
 rect(581, 328, 250, 359);

player();

block(-2, 590, 604, 25, 0, color(110, 70, 0));

//fill(255, 0, 0);
//rect(0, 574, 600, 50);

//tree2(22, 97, 499);
///tree2(262, 97, 499);


    
    //buttons
    //button(221, 174, 150, 70, 10, 'lvl1', 'BEGIN', 32);
    //button(221, 285, 150, 70, 10, 'how', 'HOW', 32);
    //button(221, 463, 150, 70, 10, 'scores', 'SCORES', 32);

        //background(255, 255, 255);
      
      if(px+pw>601){
      scene='menu';
      px=10;
      py=560;
      }  
      
       
      fill(105, 42, 42);
rect(40, 275, 200, 350);
for(var y = 289; y <497; y+=45){
noStroke();
    for(var i = 50; i <216; i+=40){
fill(0, 0, 0);
        rect(i, y, 20, 20);
    }

}


      
        block(0, 575, 600, 25,0, color(230, 230, 230));
block(0, 580, 600, 25,0, color(0, 0, 0));
for(var i =0; i<width;i+=30){
    fill(251, 255, 0);
    rect(i, 579, 10, 3, 5);
}
        
    weather(array[anum2]);
    
    pushMatrix();
    strokeWeight(2);
    stroke(0, 0, 0);
    translate(320, 475);
    rotate(45);
    fill(255, 145, 0);
    rect(47,1, 35, 35);
    rect(186,-140, 35, 35);
    popMatrix();
    
    noStroke();
    fill(0, 0, 0);
    rect(351, 557, 3, 20);
    rect(549, 557, 3, 20);
    
    textSize(10);
    text('WORK                                                             WORK', 451, 533);
    
    sign(436, 543, 25, 25, color(0, 0, 0), 'PROJECTS IN THE WORKS:\n\nSome new ideas\n\nIndefinitely suspended collaborations\n\nPossible collaboration with Pinpoint12', 34, 13, 0, -98);
    
        sign(6, 550, 25, 25, color(0, 0, 0), 'MORE UPDATES ON THE WAY', 300, 13, 257, -60);
    block(377, 568, 150, 38, 0, color(110, 70, 0));
    
    door(71, 525, 25, 50, 0, color(0, 0, 0), 'lvl2', 300, 500);

fill(171, 171, 171);
    rect(115, 511, 105, 40);
    
    textSize(10);
    fill(0, 0, 0);
    text('Condemned Building!\nEnter at your own risk', 167, 530);
    
    strokeWeight(2);
    stroke(247, 255, 0);
    line(70, 547, 98, 570);
    line(70, 560, 98, 552);
    line(70, 537, 98, 527);
    line(70, 570, 98, 565);
    line(70, 533, 98, 544);
    noStroke();
    
     //calls player
 player();
 
block(0, 0, 10, 650, 0, color(110, 70, 0, 0));

};//work scene
var levelTwo = function(){
    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(0, 0, 0), color(0, 0, 0));//background

textFont(createFont('monospace'));

/*{noStroke();
fill(143, 10, 10);
rect(-5, 353, 194, 269);
fill(99, 66, 0);
rect(108, 282, 223, 337);}*/

//door(274, 520, 25, 50, 0, color(0, 0, 0), 'how', 300, 300);



fill(196, 196, 196);
rect(100, 80, 395, 514);
sign(339, 543, 25, 25, color(0, 0, 0), 'Some Older Projects', 116, 13, 0, 0);
block(100, 79, 20, 513, 0, color(79, 79, 79));
block(480, 79, 20, 513, 0, color(79));
block(100, 324, 349, 20, 0, color(79));
block(100, 67, 400, 20, 0, color(79));

ladder(450, 304, 25, 264, 0, color(82, 53, 0));

door(274, 520, 25, 50, 0, color(0, 0, 0), 'lvl1', 100, 500);
block(100, 569, 400, 21, 0, color(79));
player();

block(-2, 590, 604, 25, 0, color(110, 70, 0));
textSize(10);
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(167, 478, 55, 55, -2);
data(167, 478, 55, 55, color(1, 1, 1, 1), ' https://www.khanacademy.org/computer-programming/lava-run/6239744881754112\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(360, 478, 55, 55, -2);
data(360, 478, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/khan-run-official-release-khantober/5112580078206976\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(167, 241, 55, 55, -2);
data(167, 241, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/fireballs-a-collab-with-yinyang-studios-and-ryland-bickley/5793780734656512\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(360, 241, 55, 55, -2);
data(360, 241, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/target-practice/5778984944435200\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(264, 241, 55, 55, -2);
data(264, 241, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/evil-cupid/5063209822093312\n\n\n');
noStroke();

fill(0, 0, 0);
text('Lava\nRun', 195, 505);
text('Khan\nRun', 388, 505);
text('Target\nPractice', 388, 268);
text('Evil\nCupid', 292, 268);
text('Fire -\nBalls', 196, 268);

};//inside condemned building
var levelThree = function(){

    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(255, 255, 255), color(71, 71, 255));//background
fill(0);

if(TIMER1<5){
fill(0, 0, 0, 200);
rect(125, 200, 350, 200);
fill(255, 255, 255);
text('ARROW KEYS TO MOVE\nUSE THE SPACEBAR WHEN\nOVER A DOOR TO OPEN IT', 300, 300);
}
TIMER1+=2/60;

randomSeed(10);
for(var i =-10; i<600; i+=60){
    noStroke();
    fill(153, 153, 153);
    rect(i, random(301, 205), random(60, 70), 375);
}

//door(274, 520, 25, 50, 0, color(0, 0, 0), 'how', 300, 500);
//door(17, 520, 25, 50, 0, color(0, 0, 0), 'scores', 300, 500);
noStroke();
        fill(112, 111, 112);
 rect(581, 328, 250, 359);

player();

block(-2, 590, 604, 25, 0, color(110, 70, 0));
      
          fill(38, 38, 38);
 rect(-59, 287, 250, 359);
 for(var y = 294; y <563; y+=25){
noStroke();
    for(var i = 6; i <195; i+=20){
fill(255, 208, 0);
        rect(i, y, 10, 10);
    }

}
       
      fill(125, 125, 125);
rect(40, 275, 520, 308);
for(var y = 289; y <497; y+=45){
noStroke();
    for(var i = 50; i <554; i+=40){
fill(255, 213, 0);
        rect(i, y, 20, 20);
    }

}

fill(0);
rect(129, 512, 140, 50);
fill(255, 255, 255);
textSize(15);
text('Art Exhibit', 200, 535);

fill(255, 213, 0);
rect(289, 512, 110, 50);
rect(427, 512, 110, 50);



      
        block(0, 575, 600, 25,0, color(230, 230, 230));
block(0, 580, 600, 25,0, color(0, 0, 0));
for(var i =0; i<width;i+=30){
    fill(251, 255, 0);
    rect(i, 579, 10, 3, 5);
}
        
    weather(array[anum2]);
    

    

    door(71, 525, 25, 50, 0, color(0, 0, 0), 'lvl4', 300, 500);
    

    
     //calls player
 player();
 
 if(px+pw>601){
      scene='lvl6';
      px=10;
      py=560;
      }  
      
      strokeWeight(5);
      fill(255, 255, 255);
      stroke(0);
      rect(300, 184, 200, 78);
      fill(255, 0, 0);
      text('Warning: Minor Lag\nIn Art Exhibit', 399, 221);
      noStroke();
      
      fill(0, 0, 0);
      rect(318, 263, 10, 15);
      rect(363, 263, 10, 15);
      rect(421, 263, 10, 15);
      rect(467, 263, 10, 15);
      
     if(px+pw<-1){
      scene='menu';
      px=580;
      py=550;
      }  

};//art gallery
var levelFour = function(){
    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(0, 0, 0), color(0, 0, 0));//background

textFont(createFont('monospace'));

fill(196, 196, 196);
rect(51, 80, 695, 514);
//block(36, 79, 20, 513, 0, color(79, 79, 79));
//block(581, 79, 20, 513, 0, color(79));
//block(100, 324, 484, 20, 0, color(79));
block(36, 67, 600, 20, 0, color(79));

//ladder(450, 304, 25, 264, 0, color(82, 53, 0));



block(-2, 579, 604, 25, 0, color(110, 70, 0));


stroke(0);
strokeWeight(2);
fill(255, 255, 255);
//rect(264, 241, 55, 55, -2);

noStroke();

redP(100, 100);
block(36, 79, 20, 503, 0, color(79, 79, 79));

fill(0);
rect(0, 0, 36, 570);

fill(196, 196, 196);
rect(51, 87, 54, 481);
rect(51, 87, 540, 41);
rect(507, 87, 94, 481);
rect(51, 501, 667, 81);

door(71, 520, 25, 50, 0, color(0, 0, 0), 'lvl3', 100, 500);
block(36, 569, 650, 21, 0, color(79));
sign(288, 543, 25, 25, color(0, 0, 0), '"THE RED PLAIN"', 17, 10, 0, 0);
sign(547, 543, 25, 25, color(0, 0, 0), '---->', 17, 10, 0, 0);

data(195, 509, 50, 25, color(255, 255, 255), 'https://www.khanacademy.org/computer-programming/the-red-plain/6522036985430016\n\n\n');
fill(0);
text('LINK', 219, 518);
player();

glitchpiece(0, 50, 37, 600, 0, color(0, 0, 0, 1), 'lvl4', 200, 520);

if(px+pw>590){
      scene='lvl5';
      px=100;
      py=570;
      } 

};//inside art gallery
var levelFive = function(){
    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(0, 0, 0), color(0, 0, 0));//background

textFont(createFont('monospace'));

fill(196, 196, 196);
rect(-22, 80, 465, 514);
block(-10, 84, 20, 264, 0, color(79, 79, 79));
//block(581, 79, 20, 513, 0, color(79));
block(8, 328, 393, 20, 0, color(79));
block(-4, 67, 461, 20, 0, color(79));

ladder(405, 308, 25, 269, 0, color(82, 53, 0));



block(-2, 579, 458, 25, 0, color(110, 70, 0));


stroke(0);
strokeWeight(2);
fill(255, 255, 255);
//rect(264, 241, 55, 55, -2);

noStroke();
block(437, 79, 20, 503, 0, color(79, 79, 79));

{block(-2, 590, 604, 25, 0, color(110, 70, 0));
textSize(10);
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(167, 478, 55, 55, -2);
data(167, 478, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/lost-in-space-khantober/6008755816529920\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(264, 478, 55, 55, -2);
data(264, 478, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/harvest-in-a-hayfield/6535044859723776\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(167, 241, 55, 55, -2);
data(167, 241, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/triangular-leaf-khantober/5103831539154944\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(70, 241, 55, 55, -2);
data(70, 241, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/winter-cabin/6069157061558272\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(264, 241, 55, 55, -2);
data(264, 241, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/lake-views-khantober/4690003352518656\n\n\n');
noStroke();

fill(0, 0, 0);
text('Lost\nin\nSpace', 195, 505);
text('Harvest\nin a\nHayfield', 292, 505);
text('Winter\nCabin', 99, 268);
text('Lake\nViews', 292, 268);
text('Triangle\nLeaf', 196, 268);}


block(-5, 578, 462, 21, 0, color(79));
block(-1, 559, 25, 21, 0, color(79));
block(19, 570, 25, 21, 0, color(79));
sign(67, 553, 25, 25, color(0, 0, 0), 'More art links', 17, 10, 0, 0);


player();

glitchpiece(458, 50, 145, 600, 0, color(0, 0, 0), 'lvl5', 200, 550);

if(px+pw<-1){
      scene='lvl4';
      px=580;
      py=540;
      } 

};//inside art gallery pt. 2 
var levelSix = function(){

    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(255, 255, 255), color(71, 71, 255));//background
fill(0);

if(TIMER1<5){
fill(0, 0, 0, 200);
rect(125, 200, 350, 200);
fill(255, 255, 255);
text('ARROW KEYS TO MOVE\nUSE THE SPACEBAR WHEN\nOVER A DOOR TO OPEN IT', 300, 300);
}
TIMER1+=2/60;

randomSeed(10);
for(var i =-10; i<226; i+=60){
    noStroke();
    fill(153, 153, 153);
    rect(i, random(301, 205), random(60, 70), 375);
}
fill(153, 153, 153);
rect(228, 293, 66, 300);
rect(266, 359, 66, 300);

fill(14, 20, 128);
rect(110, 327, 327, 300);

fill(255, 255, 255);
rect(153, 362, 241, 35);
fill(0, 0, 0);
textSize(20);
text('===ARCADE===', 273, 378);

fill(255, 255, 84);
rect(223, 511, 71, 35);
rect(325, 511, 71, 35);
rect(156, 443, 35, 35);
rect(206, 443, 35, 35);
rect(256, 443, 35, 35);
rect(306, 443, 35, 35);
rect(356, 443, 35, 35);

door(168, 527, 25, 50, 0, color(0, 0, 0), 'lvl7', 300, 500);
//door(17, 520, 25, 50, 0, color(0, 0, 0), 'scores', 300, 500);
noStroke();


player();

block(-2, 590, 604, 25, 0, color(110, 70, 0));

      
      if(px+pw>601){
      scene='lvl8';
      px=30;
      py=560;
      }  
      if(px+pw<-1){
          scene='lvl3';
          px=590;
          py=550;
      }
      
      sign(520, 549, 25, 25, color(0, 0, 0), 'The country\n---->', 17, 10, 0, 0);
       



      
        block(0, 575, 600, 25,0, color(230, 230, 230));
block(0, 580, 600, 25,0, color(0, 0, 0));
for(var i =0; i<width;i+=30){
    fill(251, 255, 0);
    rect(i, 579, 10, 3, 5);
}
        
    weather(array[anum2]);
    



    
     //calls player
 player();

};//arcade
var levelSeven = function(){
    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(0, 0, 0), color(0, 0, 0));//background

textFont(createFont('monospace'));

fill(196, 196, 196);
rect(100, 80, 395, 514);
sign(339, 543, 25, 25, color(0, 0, 0), 'Games!\n\nCheck for even more\non Ryland Bickley\'s Profile', 116, 12, 0, 0);
block(100, 79, 20, 513, 0, color(79, 79, 79));
block(480, 79, 20, 513, 0, color(79));
block(100, 324, 349, 20, 0, color(79));
block(100, 67, 400, 20, 0, color(79));

ladder(450, 304, 25, 264, 0, color(82, 53, 0));

door(274, 520, 25, 50, 0, color(0, 0, 0), 'lvl6', 100, 500);
block(100, 569, 400, 21, 0, color(79));
player();

block(-2, 590, 604, 25, 0, color(110, 70, 0));
textSize(10);
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(167, 478, 55, 55, -2);
data(167, 478, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/tiles/6240438605676544\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(360, 478, 55, 55, -2);
data(360, 478, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/color-drop/4831412652179456\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(167, 241, 55, 55, -2);
data(167, 241, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/moon-patrol/5895100658712576\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(360, 241, 55, 55, -2);
data(360, 241, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/jetpack-invasion-updated/5125552375234560\n\n\n');
fill(255, 255, 255);
stroke(0);
strokeWeight(2);
rect(264, 241, 55, 55, -2);
data(264, 241, 55, 55, color(1, 1, 1, 1), 'https://www.khanacademy.org/computer-programming/fortress-defender/5696355385114624\n\n\n');
noStroke();

fill(0, 0, 0);
text('TILES', 195, 505);
text('Color\nDrop', 388, 505);
text('Jetpack\nInvasion', 388, 268);
text('Fortress\nDefender', 292, 268);
text('Moon\nPatrol', 196, 268);

};//inside arcade
var levelEight =function(){
    
    //background for level
b(color(199, 203, 255), color(112, 119, 255));
textSize(20);
fill(0);

tree2(116, 117, 499);

dataPortal(390, 196, 25, 25, color(225, 255, 0), 'Play WORLDS II here:\n\nhttps://www.khanacademy.org/computer-programming/worlds-ii/5124299250827264');
dataPortal(158, 343, 25, 25, color(225, 255, 0), 'Play WORLDS here:\n\nhttps://www.khanacademy.org/computer-programming/worlds/5114644217823232');
dataPortal(119, 72, 25, 25, color(225, 255, 0), 'Play WORLDS III here:\n\nhttps://www.khanacademy.org/computer-programming/worlds-iii/5975079560364032');
tree4(-20, 224, 499);
tree5(25, 226, 499);
tree3(350, 225, 499);
tree1(208, 225, 499);
treeP5(266, 7, 499);
Tree(250, 579);
tree3G(-20, -81, 499);
for (var i = 0; i < amnt; i ++) {
    noStroke();
fill(0, 43, 255);
ellipse(X[i], Y[i], 2, 2);
Y[i]+=random(1, 10);
X[i]+=1;
if(Y[i]>605){Y[i]=random(-50, 0);X[i]=random(-100, 601);}

}

 //calls player
 player();
    
 //calls various block functions   
block(-10, 590, 650, 25,50, color(94, 58, 5));
block(168, 428, 336, 25,50, color(94, 58, 5));
block(551, 501, 25, 25,50, color(94, 58, 5));
block(354, 342, 25, 25,50, color(94, 58, 5));
block(177, 228, 25, 25,50, color(94, 58, 5));
block(353, 253, 190, 25,50, color(251, 130, 255));
block(18, 126, 183, 25,50, color(105, 105, 105));

if(px+pw<-1){
    scene='lvl6';
    px=580;
    py=550;
}
if(px+pw>601){
    scene='lvl9';
    px=20;
    py=350;
}

};//worlds
var levelNine =function(){
    
    //background for level
b(color(199, 203, 255), color(112, 119, 255));
textSize(20);
fill(0);

dataPortal(277, 90, 25, 25, color(225, 255, 0), 'Play The Jungle here:\n\nhttps://www.khanacademy.org/computer-programming/the-jungle-updated/6554099634307072');

randomSeed(10);
        fill(100);
        rect(0, 400, 600, 200);
        rect(212, 193, 148, 178);
        rect(174, 263, 148, 178);
        rect(258, 277, 148, 178);
        rect(116, 359, 331, 178);
        blockFor(114, 289, 42, 111, 0, color(77, 77, 77));
        blockFor(136, 320, 40, 40, 0, color(77, 77, 77));
        blockFor(154, 280, 40, 40, 0, color(77, 77, 77));
        blockFor(173, 240, 40, 40, 0, color(77, 77, 77));
        blockFor(192, 200, 40, 40, 0, color(77, 77, 77));
        blockFor(208, 160, 40, 40, 0, color(77, 77, 77));
        blockFor(226, 120, 120, 40, 0, color(77, 77, 77));
        blockFor(323, 160, 40, 40, 0, color(77, 77, 77));
        blockFor(340, 200, 40, 40, 0, color(77, 77, 77));
        blockFor(381, 280, 40, 40, 0, color(77, 77, 77));
        blockFor(360, 240, 40, 40, 0, color(77, 77, 77));
        blockFor(403, 320, 40, 40, 0, color(77, 77, 77));
        blockFor(444, 360, 40, 40, 0, color(77, 77, 77));
        ////
           block(205, 360, 122, 40, 0, color(77, 77, 77));
        block(225, 320, 90, 40, 0, color(77, 77, 77));
        block(243, 280, 79, 40, 0, color(77, 77, 77));
        block(266, 240, 40, 40, 0, color(77, 77, 77));
        blockFor(192, 200, 40, 40, 0, color(77, 77, 77));
        blockFor(208, 160, 130, 40, 0, color(77, 77, 77));
        blockFor(226, 120, 120, 40, 0, color(77, 77, 77));
        blockFor(281, 160, 40, 40, 0, color(77, 77, 77));
        blockFor(340, 200, 40, 40, 0, color(77, 77, 77));
        block(280, 279, 40, 40, 0, color(77, 77, 77));
        block(298, 320, 40, 40, 0, color(77, 77, 77));
        block(323, 360, 40, 40, 0, color(77, 77, 77));
        
        block(444, 398, 40, 72, 0, color(77, 77, 77));
        block(205, 398, 158, 72, 0, color(77, 77, 77));
        block(-2, 444, 343, 149, 0, color(77, 77, 77));
        block(323, 468, 40, 72, 0, color(77, 77, 77));
        block(580, 398, 277, 204, 0, color(77, 77, 77));
        block(322, 515, 273, 108, 0, color(77, 77, 77));
        block(550, 450, 40, 20, 0, color(77, 77, 77));
        block(415, 450, 40, 20, 0, color(77, 77, 77));
        
                fill(128, 81, 0);
        rect(248, 70, 10, 50);
        rect(316, 70, 10, 50);
        rect(241, 70, 93, 10);
        

tree3(-54, 99, 499);
block(-17, 399, 40, 77, 0, color(77, 77, 77));

if(px+pw<-1){
    scene='lvl8';
    px=590;
    py=550;
}
if(px+pw>601){
    scene='lvl10';
    px=20;
    py=550;
}


for (var i = 0; i < amnt; i ++) {
    noStroke();
fill(0, 43, 255);
ellipse(X[i], Y[i], 2, 2);
Y[i]+=random(1, 10);
X[i]+=1;
if(Y[i]>605){Y[i]=random(-50, 0);X[i]=random(-100, 601);}

}
//displays amount of deaths


 //calls player
 player();
    
 //calls various block functions   
block(-10, 590, 650, 25,50, color(94, 58, 5));


if(px+pw<-1){
    scene='lvl6';
    px=580;
    py=550;
}
if(px+pw>601){
    scene='lvl10';
    px=20;
    py=550;
}

};//jungle
var levelTen =function(){
    
    //background for level
b(color(255, 255, 255), color(87, 81, 179));



 //calls player
 player();
    
 //calls various block functions   

block(-10, 585, 650, 25,50, color(6, 92, 29));

block(418, -26, 25, 625,50, color(6, 92, 29, 1));

tree2(223, 224, 499);

    sign(324, 558, 25, 25, color(0, 0, 0), 'THE END', 11, 13, 0, 0);

if(px+pw<13){
    scene='lvl9';
    px=500;
    py=500;
}

};//
//blank levels
var levelEleven = function(){};//
var levelTwelve = function(){};//
var levelThirteen = function(){};//
var levelFourteen = function(){};//
var levelFifteen = function(){};//
var levelSixteen = function(){};//
var levelSeventeen = function(){};//
var levelEighteen = function(){};//
var winScene = function(){};//
var extra = function(){};//

//other scenes
var logo = function(){
    background(255, 0, 0);
Rylandslogo();
};//logo
var how = function(){
    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(0, 0, 0), color(0, 0, 0));//background

textFont(createFont('monospace'));

/*{noStroke();
fill(143, 10, 10);
rect(-5, 353, 194, 269);
fill(99, 66, 0);
rect(108, 282, 223, 337);}*/

//door(274, 520, 25, 50, 0, color(0, 0, 0), 'how', 300, 300);



fill(196, 196, 196);
rect(100, 307, 395, 313);
sign(339, 543, 25, 25, color(0, 0, 0), 'JUST POST ONE PERIOD IN THE SUB THREAD\nBELOW THIS PROGRAM TO BE NOTIFIED WHEN I\nRELEASE NEW PROGRAMS.\nALL SPAM WILL BE FLAGGED.', 54, 13, -56, -98);
block(100, 307, 20, 313, 0, color(79, 79, 79));
block(480, 307, 20, 313, 0, color(79));
block(100, 307, 400, 20, 0, color(79));

door(274, 520, 25, 50, 0, color(0, 0, 0), 'menu', 300, 500);
block(100, 569, 400, 21, 0, color(79));
player();

block(-2, 590, 604, 25, 0, color(110, 70, 0));


};
var scores  = function(){
    
//basic text stuff
textFont(createFont('Avenir Bold Italic'));
textAlign(CENTER, CENTER); 

b(color(0, 0, 0), color(0, 0, 0));//background

textFont(createFont('monospace'));

/*{noStroke();
fill(143, 10, 10);
rect(-5, 353, 194, 269);
fill(99, 66, 0);
rect(108, 282, 223, 337);}*/

//door(274, 520, 25, 50, 0, color(0, 0, 0), 'how', 300, 300);



fill(196, 196, 196);
rect(100, 307, 395, 313);
sign(339, 543, 25, 25, color(0, 0, 0), 'I\'m a programmer here on Khan Academy\nthat has made many games and graphics.\n\nOutside of KA, I\'m a huge sports fan,\nmy favorite being (American) football.\n\nI\'m not as active as I used to be,\nbut I hope I\'ll still be able to release\na program every now and then', 54, 13, -56, -66);
block(100, 307, 20, 313, 0, color(79, 79, 79));
block(480, 307, 20, 313, 0, color(79));
block(100, 307, 400, 20, 0, color(79));

door(274, 520, 25, 50, 0, color(0, 0, 0), 'menu', 43, 500);
block(100, 569, 400, 21, 0, color(79));
player();

block(-2, 590, 604, 25, 0, color(110, 70, 0));


};

  

//the draw function
draw = function(){
    {
        if(pgrav>0){pcanJump=false;}//player can't jump in midair
        
    // Draws the background
    fill(255, 255, 255, 200);
    rect(-1, -1, 601, 601);
    

    
    // Makes the player fall
    pgrav += 0.5;
    
    // Reset the players speed to zero. This way, if we don't press the left or right arrow keys, nothing will happen.
    pspeed = 0;
    
// Makes the player move!
if(keys[37]) {
// Set the speed to -5 (5 pixels to the left per frame)
pspeed = -5;

}//moves to the left
if(keys[39]) {
// Set the speed to 5 (5 pixels to the right per frame)
pspeed = 5;
}//moves to the right

keyPressed=function(){keys[keyCode]=true;};
keyReleased=function(){keys[keyCode]=false;};
if(Ol===false){
if(keys[38] && pcanJump === true) {
        // Make the player jump
        pgrav = -10;
        
    }//jumps
    
    // gravity.
py += pgrav;
    }
if(Ol){py-=2;}
px += pspeed;
    // Makes the player fall
    

pcanJump = false;
    
    // Checks if the y position is at the bottom of the screen
    if(py > height-ph) {
        // Stops the player from falling
        pgrav = 0;
        py = height-ph;
        pcanJump = true;
    }
    }//more game mechanics

    
    smooth();//smooths out frameRate
    
  switch(scene){//calls each scene
     
     //menu: 
    case 'menu':
          menu();
          break;
    case 'how':
          how();
          break;
    case 'scores':
          scores();
          break;
    case 'lvl1':
          levelOne();
          break;
    case 'lvl2':
          levelTwo();
          break;
    case 'lvl3':
          levelThree();
          break;
    case 'lvl4':
          levelFour();
          break;
    case 'lvl5':
          levelFive();
          break;
    case 'lvl6':
          levelSix();
          break;
    case 'lvl7':
          levelSeven();
          break;
    case 'lvl8':
          levelEight();
          break;
    case 'lvl9':
          levelNine();
          break;
    case 'lvl10':
          levelTen();
          break;
    case 'lvl11':
          levelEleven();
          break;
    case 'lvl12':
          levelTwelve();
          break;
    case 'lvl13':
          levelThirteen();
          break;
    case 'lvl14':
          levelFourteen();
          break;
    case 'lvl15':
          levelFifteen();
          break;
    case 'lvl16':
          levelSixteen();
          break;
    case 'lvl17':
          levelSeventeen();
          break;
    case 'lvl18':
          levelEighteen();
          break;
    case 'winScene':
          winScene();
          break;
    case 'extra':
          extra();
          break;
    case 'logo':
          logo();
          break;
          
         
}
clicked=false;//draws over and over that the screen is not being clicked
//Ol=false;
};

mouseClicked=function(){clicked=true;};



























/*

//This is a spin-off of Digital Dragon's Club template, but this is all my original code. Why? Because when I first made my sub-page, I didn't know how to make buttons so I spin-offed his template and used that. Since then, I have updated this so it is all my original code.

var scene = 'menu';

var clicked = false;

var button = function(x, y, w, h, rounded, sceneWhenClicked, txt, txtSize){
    stroke(255, 255, 255);
    strokeWeight(5);
    noFill();
  
    
    if(mouseX>x&&mouseX<x+w&&mouseY>y&&mouseY<y+h){
      fill(255,255, 255, 100);
      if(clicked){scene=sceneWhenClicked;}
    }
rect(x, y, w, h, rounded);
textSize(txtSize);
textAlign(CENTER, CENTER);
fill(255, 255, 255);
text(txt, x + w/2, y + h/2);
};

var button2 = function(x, y, w, h, rounded, sceneWhenClicked, txt, txtSize, data){
    stroke(255, 255, 255);
    strokeWeight(5);
    noFill();
  
    
    if(mouseX>x&&mouseX<x+w&&mouseY>y&&mouseY<y+h){
      fill(255,255, 255, 100);
      if(clicked){
          println(data);
          
      }
    }
rect(x, y, w, h, rounded);
textSize(txtSize);
textAlign(CENTER, CENTER);
fill(255, 255, 255);
text(txt, x + w/2, y + h/2);
};

var button3 = function(x, y, w, h, rounded, sceneWhenClicked, txt, txtSize){
    stroke(0, 0, 0);
    strokeWeight(5);
    noFill();
  
    
    if(mouseX>x&&mouseX<x+w&&mouseY>y&&mouseY<y+h){
      fill(0, 0, 0, 100);
      if(clicked){scene=sceneWhenClicked;}
    }
rect(x, y, w, h, rounded);
textSize(txtSize);
textAlign(CENTER, CENTER);
fill(0, 0, 0);
text(txt, x + w/2, y + h/2);
};

var score = 100;

var goalie = function(x, y, r, headColor, jerseyColor, gloveColor, size){

pushMatrix();
scale(size);
translate(x, y);
rotate(r);

noStroke();
fill(jerseyColor);
ellipse(216, 197, 20, 50);

fill(headColor);
ellipse(216, 169, 16, 20);


{
fill(gloveColor);
ellipse(196, 182, 10, 10);
ellipse(236, 182, 10, 10);
}



popMatrix();
};

var character = function(x, y, size){

translate(x, y);
scale(size);

{
noStroke();
fill(230);
rect(68, 59, 30, 47);
image(getImage("avatars/leaf-green"), 74, 68, 25, 25);
}//shirt

{

fill(201, 184, 125);
noStroke();
ellipse(86, 56, 10, 15);

}//neck

{fill(186, 173, 123);
noStroke();
ellipse(53, 105, 11, 11);
ellipse(112, 105, 11, 11);
}//hands

{
noStroke();
fill(0);

//left
beginShape();
vertex(67, 104);
vertex(67, 69);
vertex(59, 105);
vertex(48, 104);
vertex(58, 60);
vertex(64, 58);
vertex(82, 55);
vertex(81, 104);
endShape();




//right
beginShape();
vertex(99, 104);
vertex(100, 70);
vertex(107, 104);
vertex(117, 104);
vertex(109, 60);
vertex(104, 58);
vertex(90, 56);
vertex(88, 104);
endShape();

}//jacket

{

fill(186, 173, 123);
ellipse(86, 45.5, 24, 30);

fill(186, 173, 123);

stroke(0);
strokeWeight(1);
noFill();
arc(87, 50, 8, 5, 0, 132);

fill(0);
ellipse(82, 44, 5, 2);
ellipse(92, 44, 5, 2);

}//face and head

{
stroke(66);
strokeWeight(1);
fill(0, 0, 255);
arc(86, 39, 23, -18, 0, 181);
strokeWeight(2);
fill(92, 90, 90);
stroke(0);
arc(86, 39, 24, -8, 0, 181);
}//hat

{
    fill(2, 8, 122);

noStroke();

beginShape();
vertex(54, 163);
vertex(67, 104);
vertex(99, 104);
vertex(111, 163);
vertex(94, 163);
vertex(84, 120);
vertex(69, 163);
vertex(48, 163);
endShape();
}//pants

{
fill(0);
rect(92, 162, 25, 11, 10);
rect(46, 162, 25, 11, 10);
}//shoes

{
strokeWeight(2);
stroke(100);
line(68, 105, 97, 105);
noFill();
stroke(0);
rect(79, 102, 10, 5, 5);
}//belt


resetMatrix();

};

var farmGraphic=function(){






scale(0.5);
translate(389, 0);






smooth();

randomSeed(1);

var haybale=function(s, x, y, r){

scale(s);
translate(x, y);
rotate(r);

fill(219, 203, 21);
noStroke();
for(var i = 0; i < 450;  i ++){rect(random( 57, 110), random(200, 282), 3, random(6, 10));}
fill(255, 221, 0);
for(var i = 0; i < 450;  i ++){rect(random( 57, 110), random(200, 282), 3, random(6, 10));}

stroke(189, 42, 42);
line(113, 216, 57, 217);
line(113, 275, 57, 275);

};//hay bale function

var tractor=function(x, y, s){
    
translate(x, y);
scale(s);
    
pushMatrix();
translate(-87, 0);

fill(0, 0, 0, 100);
strokeWeight(2);
stroke(0);
rect(212, 68, 48, 68);
triangle(279, 118, 261, 73, 261, 134);
triangle(210, 120, 181, 98, 210, 70);

popMatrix();

noStroke();

fill(36, 36, 36);
rect(63, 133, 237, 71);

fill(0);
ellipse(114, 188, 95, 95);
ellipse(243, 201, 75, 75);

rect(44, 34, 20, 178);
rect(-35, 194, 81, 18);






fill(255, 234, 0);
ellipse(114, 188, 75, 75);
ellipse(243, 201, 50, 50);

fill(0);
ellipse(114, 163, 8, 8);
ellipse(114, 214, 8, 8);
ellipse(87, 187, 8, 8);
ellipse(139, 187, 8, 8);
ellipse(96, 169, 8, 8);
ellipse(132, 170, 8, 8);
ellipse(94, 206, 8, 8);
ellipse(132, 206, 8, 8);

ellipse(227, 202, 5, 5);
ellipse(260, 202, 5, 5);
ellipse(244, 218, 5, 5);
ellipse(244, 184, 5, 5);
ellipse(231, 188, 5, 5);
ellipse(258, 188, 5, 5);
ellipse(256, 214, 5, 5);
ellipse(231, 213, 5, 5);

ellipse(114, 188, 30, 30);
ellipse(244, 200, 20, 20);

fill(0, 94, 13);

beginShape();
vertex(64, 168);
vertex(81, 145);
vertex(109, 134);
vertex(138, 140);
vertex(161, 161);
vertex(174, 211);
vertex(201, 212);
vertex(204, 190);
vertex(218, 166);
vertex(241, 158);
vertex(268, 166);
vertex(280, 180);
vertex(286, 204);
vertex(308, 204);
vertex(309, 116);
vertex(192, 116);
vertex(193, 119);
vertex(176, 133);
vertex(155, 133);
vertex(118, 117);
vertex(91, 97);
vertex(64, 123);

endShape();

fill(238, 255, 0);
quad(184, 123, 174, 133, 308, 133, 308, 123);

fill(0);
rect(293, 133, 14, 59);

fill(255, 0, 0);
rect(294, 123, 15, 10, 10);
rect(168, 64, 10, 7, 15);
rect(119, 64, 10, 7, 15);
rect(65, 121, 10, 7, 10);


};//tractor function

{var c1 = color(255, 255, 255);
var c2 = color(56, 56, 255);



    
var gradientstuff = 199;


for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(-14 , i-gradientstuff, 412, i-gradientstuff);
    }}//gradient

{
    
noStroke();
fill(80, 0, 145);



beginShape();

vertex(-14, 137);
vertex(11, 152);
vertex(24, 169);
vertex(47, 154);
vertex(64, 129);
vertex(88, 147);
vertex(113, 152);
vertex(125, 170);
vertex(158, 149);
vertex(187, 134);
vertex(209, 138);
vertex(231, 149);
vertex(245, 168);
vertex(258, 177);
vertex(288, 185);
vertex(309, 163);
vertex(323, 156);
vertex(353, 130);
vertex(391, 114);
vertex(432, 204);
vertex(-4, 204);//

endShape();

}//hills    
    
{fill(255, 183, 0);
noStroke();
rect(-1, 201, 412, 212);}//field

{    
fill(207, 207, 4);
noStroke();    
for(var i = 0; i < 6000;  i ++){ellipse(random( 0, 412), random(200, 400), 4, 4);}

fill(207, 198, 31);
for(var i = 0; i < 6000;  i ++){ellipse(random( 0, 412), random(200, 400), 4, 4);}

fill(212, 192, 8);
for(var i = 0; i < 10000;  i ++){ellipse(random( 0, 412), random(200, 400), 4, 4);}
}//field for loops

{
pushMatrix();
var haybale2=function(){haybale(0.6, 351, 333, 90);};
haybale2(1, 123, 494, 180);
haybale(1, 115, 494, 180);
haybale(1, 62, 494, 180);
haybale(1, 8, 492, 180);

haybale(1, 62, 579, 180);
haybale(1, 115, 494, 180);
haybale(1, 62, 494, 180);
haybale(1, 8, 492, 180);

haybale(1, 62, 583, 180);
haybale(1, 115, 494, 180);
haybale(1, 62, 494, 180);
haybale(1, 8, 492, 180);

haybale(1, 8, 589, 180);
haybale(1, 115, 499, 180);

popMatrix();
pushMatrix();
var haybale2=function(){haybale(0.3, 1073, 542, 90);};
haybale2(1, 123, 582, 180);
haybale(1, 115, 494, 180);
haybale(1, 62, 494, 180);
haybale(1, 8, 492, 180);

haybale(1, 62, 579, 180);
haybale(1, 115, 494, 180);
haybale(1, 62, 494, 180);
haybale(1, 8, 492, 180);

haybale(1, 62, 583, 180);
haybale(1, 115, 494, 180);
haybale(1, 62, 494, 180);
haybale(1, 8, 492, 180);

haybale(1, -1, 589, 180);
haybale(1, 115, 499, 180);
haybale(1, 226, 493, 180);


var haybale2=function(){haybale(2.3, 320, 221, 180);};
haybale2(1, 123, 582, 180);
haybale(1, 115, 494, 180);
haybale(1, 62, 494, 180);
haybale(1, 8, 492, 180);

haybale(1, 62, 579, 180);
haybale(1, 115, 494, 180);
haybale(1, 62, 494, 180);
haybale(1, 8, 492, 180);

haybale(1, 62, 582, 180);
haybale(1, 115, 494, 180);
haybale(1, 62, 494, 180);
haybale(1, 8, 492, 180);

haybale(1, 170, 578, 180);
haybale(1, 227, 498, 180);

popMatrix();
}//(VERY messy) hay bale code
pushMatrix();
tractor(54, 245, 0.5);//calls tractor code

//haybales on tractor
haybale(1, 243, 96, 90);
haybale(1, 116, 497, 180);
popMatrix();
resetMatrix();
noStroke();
};
var trees = function(){
    randomSeed(100);
    for(var i = 0; i < 405; i+=3){vertex(i, random(169, 191));}};
var morning=function(){
    scale(0.5);
     translate(800, 0);
 randomSeed(100);    
var c1 = color(28, 93, 117);
var c2 = color(95, 138, 191);



var Glow = function(c, x, y, s) {
    noStroke();
    
    //For Loop for the glow
    for(var i = 0; i < 50; i++) {
        //Multiply i by a negative number to decrease the value
        (fill)(c, i * -1 + 28);
        ellipse(x, y, i * 4 + s, i * 4 + s);
    }
    
    //Center of glow
    (fill)(c, 140);
    ellipse(x, y, s, s);
};

for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(i , 208, i, 404);
    }


{

noStroke();
fill(168, 168, 168);
beginShape();
vertex(-2, 167);//
vertex(0, 321);
vertex(50, 231);
vertex(17, 229);
vertex(194, 316);
vertex(227, 342);
vertex(267, 320);
vertex(305, 302);
vertex(295, 198);//
endShape();

fill(115, 115, 115);
beginShape();
vertex(0, 200);//
vertex(0, 240);
vertex(14, 322);
vertex(39, 350);
vertex(85, 378);
vertex(103, 337);
vertex(137, 301);
vertex(180, 278);
vertex(228, 268);
vertex(272, 280);
vertex(286, 304);
vertex(320, 331);
vertex(339, 350);
vertex(374, 369);
vertex(399, 342);
vertex(399, 200);//
endShape();

}//mountains (reflection)

fill(219, 219, 219, 35);
for(var i = 0; i<100; i++){ellipse(random(0, 400), random(200, 400), 75, 10);}


{
fill(99, 91, 47);
beginShape();
vertex(0, 200);
vertex(0, 322);
vertex(39, 291);
vertex(80, 281);
vertex(140, 264);
vertex(210, 260);
vertex(289, 274);
vertex(323, 279);
vertex(421, 321);
vertex(400, 200);
endShape();

//filter(BLUR, 4);

fill(0, 92, 43);

beginShape();
vertex(0, 200);
vertex(0, 296);
vertex(39, 267);
vertex(80, 260);
vertex(140, 242);
vertex(210, 238);
vertex(289, 250);
vertex(323, 251);
vertex(421, 297);
vertex(400, 200);
endShape();

//filter(BLUR, 2);
}//land


var c1 = color(204, 207, 255);
var c2 = color(140, 146, 255);


for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(i , 0, i, 198);
    }
    
Glow(color(247, 255, 0), 153, 132, 48); 
noStroke();
fill(255, 255, 0, 100);
ellipse(153, 132, 75, 75);

{

noStroke();
fill(181, 181, 181);
beginShape();
vertex(-2, 167);
vertex(0, 128);
vertex(50, 176);
vertex(17, 176);
vertex(194, 119);
vertex(227, 98);
vertex(267, 116);
vertex(305, 129);
vertex(295, 198);
endShape();

fill(115, 115, 115);
beginShape();
vertex(0, 200);
vertex(0, 163);
vertex(14, 120);
vertex(39, 102);
vertex(85, 76);
vertex(103, 98);
vertex(137, 120);
vertex(180, 159);
vertex(228, 171);
vertex(272, 151);
vertex(286, 129);
vertex(320, 95);
vertex(339, 72);
vertex(374, 48);
vertex(399, 71);
vertex(399, 200);
endShape();
}//mountains

{
strokeWeight(2);
stroke(0, 64, 2);
beginShape();
fill(0, 64, 2);
vertex(0, 200);
trees();
vertex(400, 200);
endShape();
}//trees

Glow(color(255, 245, 51, 100), 153, 287, -40);

var bird = function(r, x, y, strkwt, h, s){
    
    scale(s);
    rotate(r);
    translate(x, y);

noFill();
stroke(0);
strokeWeight(strkwt);

arc(50, 50, 20, h, 0, 180);
arc(69, 50, 20, h, 0, 180);

resetMatrix();
};


bird(5, 233, 6, 1, -10);
bird(-11, 826, 172, 2, -10, 0.3);
bird(-4, 469, 31, 1.5, -10, 0.7);
bird(-13, 274, 77, 1, -10, 0.9);

resetMatrix();
};
var leaf = function(){

var c1 = color(138, 138, 138);
var c2 = color(255);

for(var i = 0; i < 207; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(0 , i, 195, i);
    }

translate(22, 40);
scale(0.34);

noStroke();
fill(130, 0, 0);

triangle(52, 174, 123, 170, 49, 92);
triangle(200, 280, 158, 132, 157, 303);
triangle(127, 81, 76, 73, 47, 104);
triangle(176, 136, 182, 114, 124, 124);
triangle(215, 148, 276, 152, 260, 110);
triangle(374, 95, 381, 219, 359, 152);
triangle(274, 173, 271, 282, 208, 210);
triangle(111, 304, 96, 205, 159, 205);
triangle(131, 112, 162, 213, 120, 142);
triangle(259, 278, 347, 224, 336, 150);
triangle(296, 218, 263, 180, 277, 151);
triangle(247, 81, 229, 127, 274, 146);
triangle(413, 34, 374, 35, 378, 168);
triangle(276, 152, 318, 100, 363, 122);
triangle(182, 93, 223, 9, 257, 41);
triangle(73, 139, 31, 2, 50, 41);
triangle(261, 0, 223, 9, 257, 41);
triangle(296, 139, 251, 130, 233, -34);
triangle(173, 29, 125, 112, 189, 85);
triangle(267, -38, 215, -42, 178, 27);
triangle(267, -40, 284, 56, 259, 0);
triangle(241, -17, 165, 21, 129, 105);

fill(143, 48, 0);
triangle(153, 367, 210, 270, 188, 284);
triangle(110, 303, 158, 206, 158, 303);
triangle(61, 222, 49, 99, 11, 138);
triangle(125, 137, 126, 79, 47, 104);
triangle(253, 77, 182, 94, 179, 124);
triangle(268, 205, 276, 152, 260, 150);
triangle(333, 276, 381, 218, 361, 152);
triangle(179, 212, 272, 281, 223, 210);
triangle(115, 169, 99, 205, 48, 174);
triangle(158, 172, 159, 213, 137, 142);
triangle(268, 281, 318, 237, 272, 270);
triangle(181, 119, 170, 136, 217, 138);
triangle(431, 9, 373, 93, 378, 168);
triangle(413, 101, 375, 46, 363, 110);
triangle(275, 152, 265, 126, 294, 132);
triangle(209, 93, 181, 94, 257, 41);
triangle(55, 66, 81, 72, 49, 42);
triangle(230, 8, 200, 9, 189, 78);
triangle(310, 110, 292, 133, 276, 85);
triangle(206, 2, 170, 33, 189, 85);
triangle(267, -38, 248, -57, 214, -41);
triangle(267, 88, 285, 56, 253, 32);
triangle(184, 34, 198, -33, 129, 105);


fill(117, 41, 0);
triangle(189, 284, 220, 221, 209, 272);
triangle(67, 266, 102, 206, 110, 303);
triangle(50, 42, 50, 99, 12, 138);
triangle(158, 169, 125, 92, 124, 123);
triangle(264, 77, 259, 112, 242, 67);
triangle(351, 125, 296, 218, 274, 152);
triangle(268, 281, 333, 275, 349, 210);
triangle(218, 137, 157, 130, 180, 213);
triangle(121, 206, 99, 205, 124, 133);
triangle(225, 210, 179, 213, 261, 151);
triangle(260, 110, 189, 151, 222, 146);
triangle(431, 9, 381, 215, 377, 168);
triangle(316, 101, 375, 46, 363, 110);
triangle(240, 66, 256, 40, 264, 84);
triangle(129, 125, 181, 115, 257, 41);
triangle(85, 445, 120, 421, 168, 341);
triangle(230, 8, 200, 9, 232, -33);
triangle(124, 110, 147, 133, 187, 85);
triangle(234, -36, 201, 9, 178, 27);
triangle(267, -40, 242, -21, 259, 0);
triangle(311, 113, 239, 56, 283, 55);
triangle(226, -80, 249, -56, 215, -41);


fill(107, 0, 0);
triangle(161, 350, 196, 270, 180, 284);
triangle(54, 167, 102, 207, 66, 267);
triangle(81, 71, 50, 62, 50, 101);
triangle(158, 129, 158, 173, 124, 123);
triangle(215, 86, 238, 58, 247, 80);
triangle(377, 86, 346, 218, 334, 152);
triangle(203, 281, 272, 280, 223, 210);
triangle(262, 150, 215, 143, 180, 213);
triangle(109, 304, 125, 123, 159, 205);
triangle(66, 112, 112, 167, 124, 133);
triangle(196, 269, 179, 211, 216, 238);
triangle(270, 262, 263, 176, 297, 217);
triangle(225, 210, 266, 180, 261, 151);
triangle(247, 81, 183, 120, 222, 146);
triangle(416, 72, 442, 56, 391, 172);
triangle(352, 125, 317, 100, 363, 109);
triangle(241, 69, 223, 9, 257, 41);
triangle(13, 139, 31, 2, 50, 41);
triangle(166, 333, 120, 421, 168, 341);
triangle(260, 1, 228, 8, 233, -34);
triangle(198, 29, 125, 112, 189, 85);
triangle(234, -36, 215, -42, 178, 27);
triangle(258, 37, 284, 56, 259, 0);
triangle(311, 113, 298, 21, 282, 55);

//filter(INVERT);
//filter(GRAY);
//filter(BLUR);
//filter(DILATE); 
//filter(ERODE);
//filter(THRESHOLD);
//filter(OPAQUE);//(doesn't work on this program)
//filter(POSTERIZE);

//Are there any other filter(); commands I'm missing??

resetMatrix();
};
var volcanoes = function(){




scale(0.4);
translate(992, 400);






var game2col1 = color(173, 161, 155);
var game2col2 = color(0);

for(var i = 0; i < height; i++) {
    stroke(lerpColor(game2col1, game2col2, i/height));
    line(0, i, 600, i);}


noStroke();

fill(32, 32, 32);

beginShape();
    vertex(215, 399);
    vertex(194, 307);
    vertex(241, 277);
    vertex(262, 256);
    vertex(307, 229);
    vertex(336, 209);
    vertex(355, 202);
    vertex(373, 192);
    vertex(374, 205);
    vertex(379, 233);
    vertex(391, 255);
    vertex(399, 280);
    vertex(414, 304);
    vertex(417, 322);
    vertex(420, 347);
    vertex(425, 365);
    vertex(426, 381);
    vertex(426, 398);
endShape();

beginShape();

vertex(102, 361);
vertex(88, 393);
vertex(31,257);
vertex(17,235);
vertex(0,217);
vertex(-1,398);

endShape();

fill(33, 33, 33);
beginShape();
    vertex(0, 400);
    vertex(12, 380);
    vertex(28, 366);
    vertex(36, 355);
    vertex(56, 327);
    vertex(73, 316);
    vertex(99, 288);
    vertex(109, 281);
    vertex(132, 261);
    vertex(158, 227);
    vertex(164, 228);
    vertex(186, 233);
    vertex(194, 253);
    vertex(207, 270);
    vertex(212, 297);
    vertex(216, 331);
    vertex(226, 399);
    
endShape();

beginShape();

vertex(528, 266);
vertex(497, 213);
vertex(449, 169);
vertex(349, 398);
vertex(644, 400);

endShape();

noStroke();
beginShape();

vertex(614, 313);
vertex(590, 268);
vertex(575, 255);
vertex(552, 190);
vertex(532, 217);
vertex(517, 238);
vertex(517, 475);
endShape();


//lava
strokeWeight(3);
stroke(168, 0, 0);
noFill();
beginShape();
    vertex(143, 251);
    vertex(151, 274);
    vertex(168, 289);
    vertex(186, 327);
    vertex(200, 391);
    vertex(192, 359);
    vertex(186, 327);
    vertex(167, 338);
    vertex(159, 359);
    vertex(154, 362);
    vertex(147, 369);
    vertex(138, 379);
    vertex(141, 394);
endShape();

beginShape();
vertex(1, 221);
vertex(30, 288);
vertex(30, 320);
vertex(47, 391);
endShape();

beginShape();
vertex(-2, 277);
vertex(30, 320);
vertex(11, 345);
vertex(-1, 391);
endShape();

beginShape();
vertex(180, 232);
vertex(134, 320);
vertex(125, 329);
vertex(30, 484);
vertex(121, 484);
vertex(230, 359);
vertex(238, 311);
vertex(293, 236);
endShape();

beginShape();
vertex(372, 195);
vertex(354, 206);
vertex(335, 236);
vertex(332, 286);
vertex(342, 315);
vertex(353, 352);
vertex(392, 402);
vertex(345, 396);
vertex(293, 351);
vertex(280, 329);
vertex(242, 310);

endShape();

beginShape();
vertex(380, 239);
vertex(324, 285);
vertex(234, 392);
vertex(293, 436);
vertex(449, 436);
vertex(449, 367);
vertex(415, 337);
vertex(391, 334);
vertex(358, 286);
vertex(336, 249);
endShape();

beginShape();
vertex(552, 192);
vertex(548, 269);
vertex(524, 300);
vertex(493, 329);
vertex(400, 367);
vertex(338, 488);
vertex(436, 488);
vertex(532, 363);
vertex(524, 348);
vertex(501, 325);
vertex(466, 300);
vertex(444, 240);
vertex(455, 223);
vertex(452, 206);
vertex(449, 171);
vertex(455, 223);
vertex(499, 258);
vertex(545, 270);
vertex(554, 304);
vertex(576, 330);
vertex(592, 368);
vertex(604, 411);
endShape();


//lava lake
fill(255, 0, 0);
rect(-1, 398, 602, 204);


//shore and islands
fill(122, 88, 79);
noStroke();

beginShape();

vertex(-1, 394);
vertex(600, 410);
vertex(604,431);
vertex(520,453);
vertex(425,433);
vertex(366,419);
vertex(306,431);
vertex(283,450);
vertex(230,451);
vertex(181,430);
vertex(137,432);
vertex(53,425);
vertex(-1,436);

endShape();

fill(51);

beginShape();

vertex(-1, 393);
vertex(600, 396);
vertex(604,418);
vertex(520,433);
vertex(425,417);
vertex(366,406);
vertex(306,413);
vertex(283,433);
vertex(230,433);
vertex(181,419);
vertex(137,419);
vertex(53,412);
vertex(-1,419);

endShape();

fill(122, 88, 79);
beginShape();

vertex(616, 505);
vertex(536, 486);
vertex(465, 481);
vertex(347, 482);
vertex(265, 484);
vertex(137, 501);
vertex(48, 501);
vertex(-9, 507);
vertex(-9, 572);
vertex(100, 588);
vertex(141, 571);
vertex(229, 600);
vertex(310, 574);
vertex(437, 590);
vertex(538, 575);
vertex(605, 593);




endShape();

fill(51);
beginShape();

vertex(616, 505);
vertex(536, 486);
vertex(465, 481);
vertex(347, 482);
vertex(265, 484);
vertex(137, 476);
vertex(48, 484);
vertex(-9, 495);
vertex(-9, 557);
vertex(100, 574);
vertex(141, 557);
vertex(229, 585);
vertex(310, 557);
vertex(437, 570);
vertex(536, 557);
vertex(605, 571);

endShape();
resetMatrix();
};

    var menu = function(){
        {
    
    randomSeed(5);
    
textFont(createFont('Avenir Bold'));

background(65, 106, 219);

for(var i = 169; i<416; i+=30){
    stroke(48, 48, 48);
    strokeWeight(5);
    fill(117, 117, 117);
    arc(301, i, 651, -138, 0, 180);
}

{
    fill(0);
    rect(238, 36, 126, 91);
    fill(255, 234, 0);
textAlign(CENTER);
textSize(29);
text('Score:\n'+score, 300, 73);
}//score board

    for(var i =0; i<score/1.5; i++){
        noStroke();
        var fanX = random(0, 600);
        var fanY = random(152, 373);
        fill(color(random(0, 255), random(0, 255), random(0, 255)));
        ellipse(fanX, fanY, 20, 50);
        fill(156, 158, 86);
        ellipse(fanX, fanY-30, 17, 20);
    }//fans



fill(0, 0, 0);
rect(-1, 358, 601, 50);

{strokeWeight(7);
stroke(255, 255, 255);
noFill();
rect(100, 236, 400,172, 5);

for(var y = 239; y <421; y+=10){

    for(var i = 103; i <496; i+=10){
        strokeWeight(1);
        stroke(255, 255, 255);
        rect(i, y, 10, 10);
    }

}}//goal

{

fill(25, 140, 39);
rect(-1, 400, 601, 200);

strokeWeight(2);
stroke(255, 255, 255);
arc(2, 403, 50, 50, 0, 90); 
arc(598, 403, 50, 50, 90, 180); 

line(69, 401, 100, 568);
line(496, 568, 100, 568);
line(496, 568, 526, 401);
arc(304, 569, 157, 108, 0, 180);
}//ground

    goalie(-16, 41, 0, color(214, 206, 101),color(0, 38, 255), color(116, 173, 124), 1.5);


}

textSize(70);
fill(255, 255, 255);
textFont(createFont('Avenir Bold Italic'));
text('SUBSCRIBE TO\nRYLAND BICKLEY', 300, 72);
 
button(225, 414, 150, 76, 10, 'sub', 'SUB', 40); 
button(420, 414, 150, 76, 10, 'about', 'ABOUT', 35); 
button(36, 414, 150, 76, 10, 'projects', 'PROJECTS', 28); 
button(36, 509, 150, 76, 10, 'upcoming', 'UPCOMING', 25); 
button(229, 509, 150, 76, 10, 'other', 'OTHER', 40);
button(421, 509, 150, 76, 10, 'galleryWarning', 'GALLERY', 30);
    };
    var sub = function(){
        background(120, 120, 120);
        var c1 = color(105, 105, 105);
var c2 = color(41, 70, 255);

for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(0 , i, 600, i);
    }
    fill(255, 255, 255);
    textSize(70);
    text('SUB', 300,76);
    textSize(20);
    text('JUST POST ONE PERIOD IN THE SUB THREAD BELOW\nTHIS PROGRAM TO BE NOTIFIED WHEN I RELEASE\nNEW PROGRAMS. ALL SPAM WILL BE FLAGGED.',300, 247);
        
          button(27, 527, 50, 50, 10,'menu', 'Menu', 10);  
    };
    var aboutScene = function(){
        background(0, 0, 0);
                var c1 = color(105, 105, 105);
var c2 = color(41, 70, 255);

for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(0 , i, 600, i);
    }
    
    //character(95, 55, 2.5);
    fill(255, 255, 255);
    textSize(70);
    text('ABOUT', 300,76);
    textSize(20);
    text("I'M AN TEENAGE CODER HERE ON KHAN. I'VE BEEN\nPROGRAMMING FOR A LITTLE MORE THAN A YEAR.\n\nMY FAVORITE THING TO DO IS PLAY SOCCER (I'M A\nGOALKEEPER), WHICH SHOULD EXPLAIN THE MENU\nGRAPHIC xD. HOWEVER, I PREFER TO WATCH NFL GAMES\nTO MLS GAMES ON TV (I'M A HUGE STEELER FAN).\n\nI LIKE TO MAKE GAMES AND GRAPHICS, ALONG WITH THE\nOCCASIONAL TUTORIAL IF I'M FEELING INSPIRED.\n\nRANDOM FACT ABOUT ME: MY FAVORITE FOOD IS PIZZA",300, 298);
          button(27, 527, 50, 50, 10,'menu', 'Menu', 10);  
    };
    var otherScene = function(){
        background(0, 0, 0);
                var c1 = color(105, 105, 105);
var c2 = color(41, 70, 255);

for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(0 , i, 600, i);
    }
    fill(255, 255, 255);
    textSize(70);
    text('OTHER', 300,76);
    textSize(19);
    text("...",300, 300);
        
          button(27, 527, 50, 50, 10,'menu', 'Menu', 10);  
    };
    var upcomingScene = function(){
        background(28, 94, 43);
         
          
                  var c1 = color(105, 105, 105);
var c2 = color(41, 70, 255);

for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(0 , i, 600, i);
    }
    fill(255, 255, 255);
    textSize(70);
    text('UPCOMING', 300,76);
    textSize(20);
    text('PINPOINT12 AND I HAVE STARTED WORKING ON AN EPIC\nCOLLAB! TO CHECK OUT THE WIP, CLICK ON THE BUTTON\nBELOW. PLEASE DO NOT VOTE UP THE WIP.\n\nYOU MIGHT RECOGNIZE THAT THE MENU GRAPHIC IS\nEERILY SIMILAR TO THE GAME GRAPHIC(S) xD',300, 247);
        button2(250, 400, 100, 50, 10, '', 'LINK', 27, 'https://www.khanacademy.org/computer-programming/new-program/5798522855784448\n\n');
         button(27, 527, 50, 50, 10,'menu', 'Menu', 10); 
    };
    var galleryWarningScene = function(){
        background(28, 94, 43);
                var c1 = color(105, 105, 105);
var c2 = color(255, 43, 43);

for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(0 , i, 600, i);
    }
    fill(255, 255, 255);
    textSize(70);
    text('WARNING', 300,76);
    textSize(20);
    text('THE FOLLOWING SCREEN IS INCREDIBLY LAGGY. IF YOU \nHAVE OLD OF VERY SLOW COMPUTER IT COULD CRASH\nIT. HOWEVER, IF YOU HAVE A RELATIVLEY NEW COMPUTER\n EVERYTHING SHOULD WORK FINE.\n\n YOU CAN VIEW THE GALLERY BY CLICKING "CONTINUE"\nOR YOU CAN CLICK THE "LINKS" BUTTON TO GET THE\n TO MY BEST GRAPHICS.',300, 247);
    
            button2(250, 455, 100, 50, 10, '', 'LINKS', 27, 'https://www.khanacademy.org/computer-programming/lost-in-space-khantober/6008755816529920\nhttps://www.khanacademy.org/computer-programming/harvest-in-a-hayfield/6535044859723776\nhttps://www.khanacademy.org/computer-programming/lake-views-khantober/4690003352518656\nhttps://www.khanacademy.org/computer-programming/game-graphic/6494753979400192\nhttps://www.khanacademy.org/computer-programming/triangular-leaf-khantober/5103831539154944');
            
                        button(250, 378, 100, 50, 10, 'gallery', 'CONTINUE', 17);
        
         
          button(27, 527, 50, 50, 10,'menu', 'Menu', 10);  
    };
    var projectsScene = function(){
        background(43, 57, 186);
        
var c1 = color(105, 105, 105);
var c2 = color(41, 70, 255);

for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(0 , i, 600, i);
    }
    fill(255, 255, 255);
    textSize(70);
    text('PROJECTS', 300,76);
    textSize(20);
    text('TWO OF MY BEST GAMES ARE "WORLDS II" AND \n"JETPACK INVASION"\n\nYOU CAN CLICK MY NAME BELOW THE PROGRAM AND\nTO GO TO MY PROFILE, WHERE YOU WILL SEE A PROJECTS\nTAB. CLICK THAT TAB TO VIEW ALL OF MY PROJECTS.\n\nCLICK THE BUTTON BELOW TO VIEW LINKS TO MY TWO\nTOP PROJECTS',300, 247);
    button2(250, 400, 100, 50, 10, '', 'LINKS', 25, '\nhttps://www.khanacademy.org/computer-programming/worlds-ii/5124299250827264\n\nhttps://www.khanacademy.org/computer-programming/jetpack-invasion/5125552375234560\n\n\n\n');
          button(27, 527, 50, 50, 10,'menu', 'Menu', 10);  
    };
    var gallery=function(){
    smooth();
    //background(255, 0, 0);
    background(255, 255, 255);
{

scale(0.5);
translate(600, 600);


smooth();

fill(0, 0, 0);
rect(-243, -196, 900, 900);
randomSeed(20);

var Glow = function(c, x, y, s) {
    noStroke();
    
    //For Loop for the glow
    for(var i = 0; i < 10; i++) {
        //Multiply i by a negative number to decrease the value
        (fill)(c, i * -1 + 28);
        ellipse(x, y, i * 7 + s, i * 7 + s);
    }
    
    //Center of glow
    (fill)(c, 140);
    ellipse(x, y, s, s);
};

{
var c1 = color(0, 160, 196);
var c2 = color(46, 71, 194);
}//colors for 1st gradient

fill(255, 255, 255); 

ellipse(163, 200, 200, 200); 
ellipse(625,602, 550, 550);
ellipse(100, 500, 10, 10);
//draw the shape. It can be anything, really

Glow(color(0, 175, 255), 164, 200, 202);
Glow(color(17, 0, 255), 625, 602, 552);
Glow(color(255, 255, 255), 100, 500, 5);

var imgShape = get(0, 0, width, height); //get the image

background(0, 0, 0); //background is really important when dealing with get

strokeWeight(2);
var c1 = color(0, 160, 196);
var c2 = color(46, 71, 194);
    for(var i = 0; i < width; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(0 , i-265, 296, i-65);
    }
    
        var c1=color(255, 0, 0);
    var c2=color(232, 129, 18);
    
    
    for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(700 , i+390, 300, i);
    }

    
    
    var c1=color(255, 135, 255);
    var c2=color(255, 255, 255);
    
    
    for(var i = 0; i < height; i ++) {
        stroke(lerpColor(c1, c2, i/width));
        line(196 , i+335, -2, i+335);
    }
    
    
    
for(var i = 0; i<250; i++){
    
    noStroke();
    fill(71, 96, 237, 75);
    ellipse( random(0, 400), random(0, 390), 100, 20);
    
}//circles

for(var i = 0; i<350; i++){
    
    noStroke();
    fill(235, 175, 70, 25);
    ellipse( random(350, 700), random(305, 603), 100, 15);
    
}//circles

filter(BLUR, 0.7);

var maskImg = get(0, 0, width, height); //get the image you want to mask

maskImg.mask(imgShape); 
background(0); //also, add the background after you use mask

var star = function(x, y, d) {
ellipse(x, y, d, d);
Glow(color(255, 255, 255), x, y, random(-45, -60));
};//star function

for(var i = 0; i < 800; i++){
    
    
    noStroke();
    fill(255);


star(random(0, 600), random(0, 600), random(2, 5), random(2,5));
    
}//stars

image(maskImg, 0, 0); //draw the masked image

var alien = function(x, y, s, r){
    
    translate(x, y);
    scale(s);
    rotate(r);
    
fill(255, 255, 255, 50);
ellipse(92, 20, 20, 10);
ellipse(73, 44, 20, 10);
ellipse(83, 39, 20, 10);
ellipse(83, 33, 20, 10);
ellipse(83, 25, 20, 10);

noStroke();
fill(0, 255, 111);
ellipse(50, 42, 10, 15);

stroke(158, 158, 158);
fill(59, 140, 129, 100);
arc(49, 44, 24, -28, 0, 181);

fill(153, 81, 81);
noStroke();
ellipse(50, 50, 60, 15);

fill(255, 0, 0);
ellipse(40, 57, 5, 5);
ellipse(60, 57, 5, 5);

fill(12, 0, 173);
ellipse(50, 50, 5, 5);

fill(0);
ellipse(47, 39, 2, 2);
ellipse(51, 39, 2, 2);


};

alien(217, 349, 1, 5);

//filter(INVERT);

resetMatrix();

}

volcanoes();
farmGraphic();
leaf();
morning();


fill(255, 255, 255);
noStroke();
rect(-1, 201, 400, 400);

fill(0);
textAlign(CENTER);
textFont(createFont('Avenir Bold Italic'), 40);
text('MY GRAPHICS', 200, 256);

textSize(25);
text('Triangular Leaf\n\nHarvest in a Hayfield\n\nLake Views\n\nGame Graphic\n\nLost in Space', 200, 322);
                   button3(10, 540, 50, 50, 10, 'menu', 'Menu', 10); 
};

draw = function(){
    smooth();
  switch(scene){
    case 'menu':
          menu();
          break;
    case 'sub':
          sub();
          break;
    case 'gallery':
        gallery();
        break;
    case 'galleryWarning':
        galleryWarningScene();
        break;
    case 'about':
        aboutScene();
        break;
    case 'projects':
        projectsScene();
        break;
    case 'upcoming':
        upcomingScene();
        break;
    case 'other':
        otherScene();
        break;
          
         
}
clicked=false;
};
mouseClicked=function(){
    clicked=true;};
    */