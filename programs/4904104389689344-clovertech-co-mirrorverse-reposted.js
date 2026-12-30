
/***************************
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * Also to Dipper98 for the Game Idea:
 * 
 * Go Play Glitch!:
https://www.khanacademy.org/computer-programming/glitch-game  /4773928902115328
 * 
 * 
 * 
 * lukyluki presents to you...
 * 
 * 
 *                                            
 * █▀▄▀█ █ █▀█ █▀█ █▀█ █▀█ █░█ █▀▀ █▀█ █▀ █▀▀
 * █░▀░█ █ █▀▄ █▀▄ █▄█ █▀▄ ▀▄▀ ██▄ █▀▄ ▄█ ██▄
 * 
 * 
 * 
 * */ 





{
var keys = [];
var multiplayer = false;
var xinaf = 0;
var yinaf = 0;
var xinaf2 = 0;
var yinaf2 = 0;
var xinaf3 = 0;
var yinaf3 = 0;
var px = 100;
var py = 345;
var pxs = 2;
var pys = 3;
var scene = 1;
var gravity = 1;
var mirror = false;
var r = 255;
var r2 = 0;
var r3 = 0;
var lv = 1;
var camerax =0; 
var cameray =0;

var play = function(){
    
  draw = function() {
      
{
      translate(camerax, cameray);

camerax = lerp(camerax, 300-px, 0.05);
cameray = lerp(cameray, 300-py, 0.05);
 
      
keyPressed = function () {
    keys[keyCode] = true;
    keys[key.code] = true;
};
keyReleased = function () {
    keys[keyCode] = false;
    keys[key.code] = false;
};  

if (mirror === false){
background(0, 0, 0);
}
if (mirror === true){
background(255, 0, 0);
}
noStroke();

var block = function(x, y){
    
xinaf = x;
yinaf = y;
    
fill(255, 0, 0);
rect(xinaf, yinaf, 25, 25, 10);

if (py >= yinaf-26 && py <= yinaf+26 && px >= xinaf-24 && px <= xinaf+24) {
        pys = 0;
        py = yinaf-26;
            if (keys[UP]||keys[32]){
        
     pys = -13;
        

}
            
            
}  

if (mirror === true){
    
fill(0, 0, 0);
rect(xinaf, yinaf, 25, 25, 10);    
    
}
    
};
var portal = function(x, y){
    
xinaf2 = x;
yinaf2 = y;    

fill(0, 132, 255);
rect(xinaf2, yinaf2, 30, 30, 200);

if (py >= yinaf2-1 && py <= yinaf2+31 && px >= xinaf2-1 && px <= xinaf2+31) {
            
lv++;   
px = 100;
py = 345;  
mirror = false;
            
} 
    
};
var bounce = function(x, y){
    
xinaf3 = x;
yinaf3 = y;
    
fill(255, 0, 255);
rect(xinaf3, yinaf3, 25, 25, 10);

if (py >= yinaf3-26 && py <= yinaf3+26 && px >= xinaf3-24 && px <= xinaf3+24) {
        
     pys = -20;
    
}


var player = function(){
    
pys += gravity;
py += pys;

if (keys[LEFT]||keys[97]){
    pxs = 3;
    
  px -= pxs;  

}


if (keys[RIGHT]||keys[100]){
    pxs = 3;
    
  px += pxs; 
    
}

if (mirror === false){
    
 r = 255;   
    
}
if (mirror === true){
    
 r = 0;   
    
}

    
 fill(r, r2, r3);
rect(px, py, 25, 25, 10);  
    
};

};

var player = function(){
    
if (mirror === false){
fill(255, 0, 0);
rect(px, py, 25, 25, 40); 
}
if (mirror === true){
fill(0, 0, 0);
rect(px, py, 25, 25, 40); 
}

pys += gravity;
py += pys;

if (keys[RIGHT]){
    
 px += pxs;   
    
}

if (keys[LEFT]){
    
 px -= pxs;   
    
}
    
};

}//Stuff That I Never Need To Touch Again

var level = function(){
 
player(); 

if (py > 1000){
    
px = 100;
py = 345;  
mirror = false;
    
}

textAlign(CENTER);
textSize(25);

{    
if (lv === 1){
    
if (mirror === false){
    
    scene = 1;
block(100, 400);
block(125, 400);
block(150, 400);
block(175, 400);
block(200, 400);
block(225, 400);
block(250, 400);
block(275, 400);
block(300, 400);
block(325, 400);
block(350, 400);
block(375, 400);
block(400, 400);
block(425, 400);
block(450, 400);
block(475, 400);
portal(470, 370);

fill(r, r2, r3);
text("Welcome to the Mirrorverse\nUse Arrow keys to move", 300, 300);

}
if (mirror === true){
    
    scene = 2;
portal(470, 370);

}

}
if (lv === 2){
    
if (mirror === false){
    
    scene = 1;

block(100, 400);
block(125, 400);
block(150, 400);
block(175, 400);
block(200, 400);
block(225, 400);
block(250, 400);
block(275, 400);
block(300, 400);
block(325, 400);
block(350, 400);
block(375, 400);
block(400, 400);
block(425, 400);
block(450, 400);
block(475, 400);
portal(470, 370);

fill(r, r2, r3);
text("Here we have a platformer...", 300, 300);

}

if (mirror === true){
    
    scene = 2;

portal(470, 370);

}

}
if (lv === 3){
    
if (mirror === false){
    
    scene = 1;

block(100, 400);
block(125, 400);
block(150, 400);
block(175, 400);
block(200, 400);
block(225, 400);
block(250, 400);
block(275, 400);
block(300, 400);
block(325, 400);
block(350, 400);
block(375, 400);
block(400, 400);
block(425, 400);
block(450, 400);
block(475, 400);
portal(470, 370);

fill(r, r2, r3);
text("But not any platformer", 300, 300);

}

if (mirror === true){
    
    scene = 2;

portal(470, 370);

}

}
if (lv === 4){
    
if (mirror === false){
    
    scene = 1;

block(100, 400);
block(125, 400);
block(150, 400);
block(175, 400);
block(200, 400);
block(225, 400);
block(250, 400);
portal(470, 370);

fill(r, r2, r3);
text("Click!", 300, 300);

}

if (mirror === true){
    
    scene = 2;

block(275, 400);
block(300, 400);
block(325, 400);
block(350, 400);
block(375, 400);
block(400, 400);
block(425, 400);
block(450, 400);
block(475, 400);
portal(470, 370);

}

}
if (lv === 5){
    
if (mirror === false){
    
    scene = 1;

block(100, 400);
block(125, 400);
block(150, 400);
block(175, 400);
block(200, 400);
block(225, 400);
block(250, 400);
block(275, 400);
block(300, 400);
block(325, 400);
block(350, 400);
block(375, 400);
block(400, 400);
block(425, 400);
block(450, 400);
block(475, 400);
portal(470, 370);

fill(r, r2, r3);
text("When you click it mirrors\nHave Fun!", 300, 300);

}

if (mirror === true){
    
    scene = 2;

portal(470, 370);

}

}
if (lv === 6){
    
if (mirror === false){
    
    scene = 1;


block(100, 400);

bounce(150, 400);


block(250, 400);
block(275, 400);
block(300, 400);







}

if (mirror === true){
    
    scene = 2;
    
    

block(325, 400);
block(350, 425);
block(375, 450);
block(400, 450);
block(450, 450);
block(475, 450);
block(500, 450);
block(525, 450);
block(550, 450);
block(575, 450);
block(600, 450);
portal(600, 420);


}

}
if (lv === 7){
    
if (mirror === false){
    
    scene = 1;
    
block(100, 400);
block(150, 450);  
block(200, 500);  
block(250, 550);  
block(300, 600);


fill(r, r2, r3);
text("Made By John", 300, 300);



}

if (mirror === true){
    
    scene = 2;


block(325, 575);  
block(375, 525);
block(425, 475);  
block(475, 425); 
portal(475, 395);


}

}
if (lv === 8){
    
if (mirror === false){
    
    scene = 1;

block(100, 400);
block(75, 400);
block(50, 400);

}

if (mirror === true){
    
    scene = 2;



}

}
if (lv > 8){
    
block(100, 400);
block(125, 400);
block(150, 400);
block(175, 400);
block(200, 400);
block(225, 400);
block(250, 400);
block(275, 400);
block(300, 400);
block(325, 400);
block(350, 400);
block(375, 400);
block(400, 400);
block(425, 400);
block(450, 400);
block(475, 400);
block(500, 400);

fill(r, r2, r3);
text("The End!", 300, 300);    
    
}

}//Levels


};

{

mouseClicked = function(){
    
    if (mirror === false){
      
   mirror = true; 
      
  }else if (mirror === true){
      
   mirror = false;   
      
  }
      
    
};

}//More Stuff That I Never Need To Touch Again

level();
      
  };  
  
  
    
};

var home = function(){
    
  draw = function() {
      
     noStroke();
   background(0, 0, 0);
   fill(255, 0, 0);
   rect(300, 0, width, height);
   fill(255, 0, 0);
textAlign(CENTER, CENTER);
textSize(70);
text("ɱιɾɾσɾ", 160, 160);
fill(0);
text("ʋҽɾʂҽ", 440, 160);

fill(255);
textSize(40);
rect(200, 350, 200, 70, 30);
fill(255, 0, 0);
text("ʂƚ", 273, 382);
fill(0);
text("ɾƚ", 322, 382);
fill(123);
text("α", 299, 382);

mouseClicked = function(){
    
if (mouseX > 199 && mouseY > 349 && mouseX < 401 && mouseY < 421){
     
    play(); 
      
  }
    
};




      
  };  
    
};

home();
}//The Code