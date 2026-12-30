/**Factor is a platformer with a level maker. It is my first platformer I've  made and it is the second full game I've made. It is factory like themed hence the name Factor. If you have any ideas for additions to the game let me know in the Tips and Thanks. 
  
  Use WASD or the arrow keys to move
  
  Low graphics mode just in case your computer is like mine
  **/
  var lowGraphics=false;
  /**
There are currently 10 different blocks

Blocks:

--Empty--
--Metal Block--
--Treadmill--
--Piston--
--Start Point--
--Switch--
--Lava--
--Ice--
--One Way--
--Invisible Block--

For creaton of a level you will need a name, a creator, and a level.
To name the level go to the Level Maker and press the Name button.
To restart a level press "r" or go to the pause screen and press "Restart"

In the Level Maker the hotkey to Test your level is "s" and to stop testing your level "e"

If you find any bugs let me know in the Tips and Thanks

Idea From ScusX and his "Platformer"

**/

//Block Picked
var blockPick=1;

//Switch Count
var switchCount=0;

//Allow Switch Count
var allowSwitchCount=false;

//Player Switch Count
var playerSwitchCount=0;

//Level Count Var
var levelLength=0;

//Keys Pressed
var keys=[];

//Gravity Speed
var gravity = 0.1 ;

//Allow Gravity
var allowGravity=true;

//Allow Jump
var allowJump=false;

//Player Speed
var playerSpeed=1;

//Player Spawn Place
var playerX = 10;
var playerY = 10;

//Rooms
var room=[];

//Room Name
var names=[];

//My Room 
var myRooms=[];

//My Room Name
var myRoomNames=[];

//Custom Room Num Var
var myNum = 1;

//Allow Movement
var allowMovement = [true,true,true,true];

//Allow Proceeding When On Start 
var allowCount=true;

//Reset Room
var resetRoom=false;

//Allow Update
var allowBlockUpdate=true;

//Allow invisible Blocks Show On Level Maker
var allowInvisibleBlockShow=false;

//Allow Level Code Giver
var allowCustomLevelPrint = false;

//Allow Naming Screen
var displayNamingScreen = false;

//Allow Naming
var allowNaming=[false,false];

//Text Opacity
var textOpac=0;

//Name Text
var customRoomName=[
    [],
    []
    ];

//Previous Key
var prevKey=0;

//Name Previous Key
var namePrevKey=0;

//Display Custom Level Screen
var displayCustomLevelScreen=false;

//Allow Block Place
var allowCustomBlockPlace=false;

//Display Home Screen
var displayHomeScreen=true;

//Allow Proceeding
var allowProceed=false;

//Display Levels
var displayLevelPick=false;

//Allow Text
var displayText = false;

//Display Official Level
var displayOffLevel=false;

//Friction
var friction=0.1;

//Custom Room
var customRoom = [
    
    [4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
    
    ];
    
//Display Level Completed Screen
var levelCompleted=false;

//Random Completion
var randoComple = random(0,5);

//Direction X Movement
var direction = 0; 

var startOverRoom=false;

var allowPause=false;

var displayPause=false;

var myLevelLength=0;

var isClicked = false;

mouseClicked=function(){
isClicked = true;
};

var customLevelFormatTeller = function() {

println("var myRoom"+myNum+"= [");

for(var i=0;i<customRoom.length;i++){
    
println("["+customRoom[i]+"],");
}
println("];");
println("myRooms.push(myRoom"+myNum+");");

println("");

print("myRoomNames"+".push(["+'"');
for (var i=0;i<customRoomName[0].length;i++){
print(customRoomName[0][i]);
}
print('"'+","+'"');

for (var i=0;i<customRoomName[1].length;i++){
print(customRoomName[1][i]);
}

print('"'+"]);");


for(var i=0;i<10;i++){
println("");
}
println("Post The Above In The Tips and Thanks For Me To Add Your Level");
/*
println("var room"+myNum+"= [");

for(var i=0;i<customRoom.length;i++){
    
println("["+customRoom[i]+"],");
}
println("];");
println("room.push(room"+myNum+");");

println("");

print("names"+".push(["+'"');
for (var i=0;i<customRoomName[0].length;i++){
print(customRoomName[0][i]);
}
print('"'+","+'"');

for (var i=0;i<customRoomName[1].length;i++){
print(customRoomName[1][i]);
}

print('"'+"]);");

println("");
*/
myNum++;

};


var Player = function(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.SwitchCount = 0;
    this.playerSpeed=playerSpeed;
    this.eyesY = 0;
    this.eyesX = 0;
};

Player.prototype.draw = function() {
    
    if(gravity>0.1){
        this.eyesY=-2;
    }else if(gravity<-0.1){
        this.eyesY=1;
    }else{
      this.eyesY=-1;  
    }
    
    
    fill(0, 102, 255);
    ellipse(this.x,this.y,this.w,this.h);
    
    if(lowGraphics===false){
    fill(255, 255, 255);
    ellipse(this.x+3,this.y,this.w-13,this.h-13);
    ellipse(this.x-3,this.y,this.w-13,this.h-13);
    fill(0, 0, 0);
    ellipse(this.x+3-this.eyesX,this.y-this.eyesY,this.w-15,this.h-15);
    ellipse(this.x-3-this.eyesX,this.y-this.eyesY,this.w-15,this.h-15);
    }
    
        this.x = constrain(this.x, 10,390);
    this.y = constrain(this.y, 9,410);
    
};

Player.prototype.hop = function() {
    
    //this.eyesY=1;
    gravity=-3.0;
};

Player.prototype.fall = function() {

//this.eyesY=-1;

    this.y+=gravity;
    gravity+=0.1;
    
    if(this.y>410){
        playerSwitchCount=0;
        this.y=playerY;
        this.x=playerX;
        gravity=0.1;
        resetRoom=true;
    }
    
    if(this.y<8){
        gravity=0.1;
    }
    gravity=constrain(gravity,-10,5);
};

Player.prototype.right = function() {

    
    this.eyesX=-1;
        
    if(direction<1){
direction+=0.1;
}
    

    
};

Player.prototype.left = function() {

   this.eyesX=1;
    if(direction>-1){
direction-=0.1;
}
    
};


Player.prototype.checkForSwitchActivation = function(switches) {

if     ((switches.x+switches.w-2 >= this.x-(this.w/2) && switches.x+2 <= this.x+(this.w/2))                  &&
        (switches.y+switches.h-2 >= this.y-(this.h/2) && switches.y+2 <= this.y+(this.h/2)) ) {
        
        playerSwitchCount++;
        switches.y-=999;
    }else if(resetRoom===true){
         allowCustomLevelPrint=false;
        //playerSwitchCount=switchCount;
        levelLength-=1;
        resetRoom=false;
        gravity=0.1;
        allowSwitchCount=true;
    }
    
   if     ((switches.x+switches.w-2 >= this.x-(this.w/2) && switches.x+2 <= this.x+(this.w/2))                  &&
        (switches.y+switches.h-2+999 >= this.y-(this.h/2) && switches.y+2+999 <= this.y+(this.h/2)) ) {
        
        allowMovement[0]=true;
        allowMovement[1]=true;
        allowMovement[2]=true;
        allowMovement[3]=true;
          
          allowJump=false;
          allowGravity=true;
        }

};

Player.prototype.checkForLavaTouching = function(lava){

 if     ((lava.x+lava.w-2 >= this.x-(this.w/2) && lava.x+2 <= this.x+(this.w/2))                  &&
        (lava.y+lava.h-2 >= this.y-(this.h/2) && lava.y+2 <= this.y+(this.h/2)) ) {
            
                    this.x=playerX;
                    this.y=playerY;
                    playerSwitchCount=0;
                    gravity=0.1;
                    resetRoom=true;
            
        }


};

Player.prototype.wallCollision = function(wall){

//Bottom Collision
if     ((wall.x+wall.w-2 >= this.x-(this.w/2) && wall.x+2 <= this.x+(this.w/2))                  &&
    (wall.y+wall.h >= this.y-(this.h/2) && wall.y+(wall.h/2) <= this.y+(this.h/2)) ) {
            this.y=wall.y+wall.h+(this.h/2);
            gravity=0.1;
            
            
    }

//Top Collision
if     ((wall.x+wall.w-2 >= this.x-(this.w/2) && wall.x+2 <= this.x+(this.w/2))                  &&
    (wall.y+(wall.h/2) >= this.y-(this.h/2) && wall.y <= this.y+(this.h/2)) ) {
        this.y=wall.y-this.h/2+1;
            allowMovement[1]=true;
        allowJump=true;
        allowGravity=false;
        friction=0.1;
        
    }
    
    if     ((wall.x+wall.w-2 >= this.x-(this.w/2) && wall.x+2 <= this.x+(this.w/2))                  &&
    (wall.y+(wall.h/2) >= this.y-(this.h/2) && wall.y-1 <= this.y+(this.h/2)) ) {

        gravity=0.1;
        
    }
        
    //Left Collision

if  ((wall.x+(wall.w) >= this.x-(this.w/2) && wall.x+(wall.w/2) <= this.x+this.w)                  &&
    (wall.y+wall.h-2 >= this.y-(this.h/2) && wall.y+2 <= this.y+(this.h/2))) {

allowMovement[2]=false;
direction=0;
}


//Right Collision
if  ((wall.x+(wall.w/2) >= this.x-(this.w/2) && wall.x <= this.x+(this.w/2))                  &&
    (wall.y+wall.h-2 >= this.y-(this.h/2) && wall.y+2 <= this.y+(this.h/2))) {

allowMovement[3]=false;
direction=0;
}






};

Player.prototype.checkForEmptyTouching = function(empty){

if     ((empty.x+empty.w-2 >= this.x-(this.w/2) && empty.x+2 <= this.x+(this.w/2))                  &&
        (empty.y+empty.h-2 >= this.y-(this.h/2) && empty.y+2 <= this.y+(this.h/2)) ) {
        
        allowMovement[0]=true;
        allowMovement[1]=true;
        allowMovement[2]=true;
        allowMovement[3]=true;
          
          allowJump=false;
          allowGravity=true;
        }

};

Player.prototype.checkForStartPointTouching = function(start){
    
    if     ((start.x+start.w-2 >= this.x-(this.w/2) && start.x+2 <= this.x+(this.w/2))                  &&
        (start.y+start.h-2 >= this.y-(this.h/2) && start.y+2 <= this.y+(this.h/2)) ) {if(switchCount===playerSwitchCount&&playerSwitchCount>0&&switchCount>0){
            //allowCount=true;
            //println("ok");
            playerSwitchCount=0;
            levelCompleted=true;
        } 
            
        }else{
            //allowCount=false;
            
        }
        
    
    

if(allowSwitchCount===true){
    playerSwitchCount=0;
        this.x=start.x+10;
        this.y=start.y+10;
        playerX=start.x+10;
        playerY=start.y+10;
        allowSwitchCount=false;
        gravity=0.1;
        startOverRoom=true;
        
    }

};

Player.prototype.checkForSpringTouching = function(spring){


if     ((spring.x+spring.w-9 >= this.x-(this.w/2) && spring.x+9 <= this.x+(this.w/2))                  &&
    (spring.y+(spring.h/2) >= this.y-(this.h/2) && spring.y <= this.y+(this.h/2)) ) {
        this.y=spring.y-this.h/2+1;
            allowMovement[1]=true;
        allowJump=true;
        allowGravity=false;
        gravity = -4.0;
        this.y+=gravity;
    gravity+=0.1;
    
    if(this.y>410){
        this.y=playerY;
        this.x=playerX;
        gravity=0.1;
        resetRoom=true;
    }
    
    if(this.y<8){
        gravity=0.1;
    }
    if (lowGraphics===false){
        spring.Y-=5;
    }
    }else if(spring.Y<spring.y){
        spring.Y+=5;
}
    
    
};

Player.prototype.checkForInvisibleTouching = function(invisible){


if     ((invisible.x+invisible.w >= this.x-(this.w/2) && invisible.x <= this.x+(this.w/2))                  &&
        (invisible.y+invisible.h >= this.y-(this.h/2) && invisible.y <= this.y+(this.h/2))) {
            
            allowInvisibleBlockShow=false;
            invisible.y-=999;
        }

    //Top Collision
if     ((invisible.x+invisible.w-2 >= this.x-(this.w/2) && invisible.x+2 <= this.x+(this.w/2))                  &&
    (invisible.y+invisible.h+999 >= this.y-(this.h/2) && invisible.y+(invisible.h/2)+999 <= this.y+(this.h/2)) ) {
            this.y=invisible.y+invisible.h+(this.h/2)+999;
            gravity=0.1;
            
    }

//Bottom Collision
if     ((invisible.x+invisible.w-2 >= this.x-(this.w/2) && invisible.x+2 <= this.x+(this.w/2))                  &&
    (invisible.y+(invisible.h/2)+999 >= this.y-(this.h/2) && invisible.y+999 <= this.y+(this.h/2)) ) {
        this.y=invisible.y-this.h/2+1000;
            allowMovement[1]=true;
        allowJump=true;
        allowGravity=false;
        friction=0.1;
       
    }
    
    if     ((invisible.x+invisible.w-2 >= this.x-(this.w/2) && invisible.x+2 <= this.x+(this.w/2))                  &&
    (invisible.y+(invisible.h/2)+999 >= this.y-(this.h/2) && invisible.y-1+999 <= this.y+(this.h/2)) ) {

        gravity=0.1;
        
    }
        
    //Left Collision

if  ((invisible.x+(invisible.w) >= this.x-(this.w/2) && invisible.x+(invisible.w/2) <= this.x+this.w)                  &&
    (invisible.y+invisible.h-2+999 >= this.y-(this.h/2) && invisible.y+2+999 <= this.y+(this.h/2))) {

allowMovement[2]=false;
direction=0;
}


//Right Collision
if  ((invisible.x+(invisible.w/2) >= this.x-(this.w/2) && invisible.x <= this.x+(this.w/2))                  &&
    (invisible.y+invisible.h-2+999 >= this.y-(this.h/2) && invisible.y+2+999 <= this.y+(this.h/2))) {

allowMovement[3]=false;
direction=0;
}
    
};

Player.prototype.checkForLeftTreadMillTouching = function(tread){

if     ((tread.x+tread.w-2 >= this.x-(this.w/2) && tread.x+2 <= this.x+(this.w/2))                  &&
    (tread.y+tread.h >= this.y-(this.h/2) && tread.y+(tread.h/2) <= this.y+(this.h/2)) && allowMovement[3]===true) {
            //this.y=tread.y+tread.h+(this.h/2);
            //gravity=0.1;
           
            if(direction<1.5){
        direction+=0.2;
    }
            
    }

//Top Collision
if     ((tread.x+tread.w-2 >= this.x-(this.w/2) && tread.x+2 <= this.x+(this.w/2))                  &&
    (tread.y+(tread.h/2) >= this.y-(this.h/2) && tread.y <= this.y+(this.h/2)) && allowMovement[2]===true) {
        //this.y=tread.y-this.h/2+1;
          //  allowMovement[1]=true;
        //allowJump=true;
        //allowGravity=false;
        
        if(direction>-1.5){
        direction-=0.2;
    }
    }

};

Player.prototype.checkForRightTreadMillTouching = function(tread){

if     ((tread.x+tread.w-2 >= this.x-(this.w/2) && tread.x+2 <= this.x+(this.w/2))                  &&
    (tread.y+tread.h >= this.y-(this.h/2) && tread.y+(tread.h/2) <= this.y+(this.h/2)) && allowMovement[2]===true) {
            //this.y=tread.y+tread.h+(this.h/2);
            //gravity=0.1;
            if(direction>-1.5){
            direction-=0.2;
            }
            
    }

//Top Collision
if     ((tread.x+tread.w-2 >= this.x-(this.w/2) && tread.x+2 <= this.x+(this.w/2))                  &&
    (tread.y+(tread.h/2) >= this.y-(this.h/2) && tread.y <= this.y+(this.h/2)) && allowMovement[3]===true) {
        //this.y=tread.y-this.h/2+1;
          //  allowMovement[1]=true;
        //allowJump=true;
        //allowGravity=false;
        if(direction<1.5){
        direction+=0.2;
    }}

};

Player.prototype.iceFriction = function(wall) {
{

//Bottom Collision
if     ((wall.x+wall.w-2 >= this.x-(this.w/2) && wall.x+2 <= this.x+(this.w/2))                  &&
    (wall.y+wall.h >= this.y-(this.h/2) && wall.y+(wall.h/2) <= this.y+(this.h/2)) ) {
            this.y=wall.y+wall.h+(this.h/2);
            gravity=0.1;
            
            
            
    }

//Top Collision
if     ((wall.x+wall.w-2 >= this.x-(this.w/2) && wall.x+2 <= this.x+(this.w/2))                  &&
    (wall.y+(wall.h/2) >= this.y-(this.h/2) && wall.y <= this.y+(this.h/2)) ) {
        this.y=wall.y-this.h/2+1;
            allowMovement[1]=true;
        allowJump=true;
        allowGravity=false;
        friction=0.02;
        
    }
    
    if     ((wall.x+wall.w-2 >= this.x-(this.w/2) && wall.x+2 <= this.x+(this.w/2))                  &&
    (wall.y+(wall.h/2) >= this.y-(this.h/2) && wall.y-1 <= this.y+(this.h/2)) ) {

        gravity=0.1;
        
    }
        
    //Left Collision

if  ((wall.x+(wall.w) >= this.x-(this.w/2) && wall.x+(wall.w/2) <= this.x+this.w)                  &&
    (wall.y+wall.h-2 >= this.y-(this.h/2) && wall.y+2 <= this.y+(this.h/2))) {

allowMovement[2]=false;
direction=0;
}


//Right Collision
if  ((wall.x+(wall.w/2) >= this.x-(this.w/2) && wall.x <= this.x+(this.w/2))                  &&
    (wall.y+wall.h-2 >= this.y-(this.h/2) && wall.y+2 <= this.y+(this.h/2))) {

allowMovement[3]=false;
direction=0;
}






}
};

Player.prototype.oneWayRight = function(empty){

if  ((empty.x+(empty.w) >= this.x-(this.w/2) && empty.x+(empty.w*0.95) <= this.x+this.w)                  &&
    (empty.y+empty.h-2 >= this.y-(this.h/2) && empty.y+2 <= this.y+(this.h/2))) {
if(this.x-this.w*0.4>empty.x+(empty.w)){
    
allowMovement[2]=false;

if(direction<0){
    this.x-=direction;
direction=0;
}}

}





};

Player.prototype.oneWayLeft = function(empty){



    if  ((empty.x+(empty.w*-0.5) >= this.x-(this.w/2) && empty.x <= this.x+(this.w/2))                  &&
    (empty.y+empty.h-2 >= this.y-(this.h/2) && empty.y+2 <= this.y+(this.h/2))) {

if(this.x>empty.x-this.w/2){
allowMovement[3]=false;

if(direction>0){
direction=0;
}}}};

Player.prototype.oneWayUp = function(wall){
if     ((wall.x+wall.w-2 >= this.x-(this.w/2) && wall.x+2 <= this.x+(this.w/2))                  &&
    (wall.y+(wall.h/2) >= this.y-(this.h/2) && wall.y <= this.y+(this.h/2)) ) {
        if(this.y<=wall.y-this.h*0.3&&gravity>0){
        this.y=wall.y-this.h/2+1;
            allowMovement[1]=true;
        allowJump=true;
       allowGravity=false;
        friction=0.1;
        gravity=0;
        } 
    }};

Player.prototype.oneWayDown = function(wall){

if     ((wall.x+wall.w-2 >= this.x-(this.w/2) && wall.x+2 <= this.x+(this.w/2))                  &&
    (wall.y+wall.h >= this.y-(this.h/2) && wall.y+(wall.h/2) <= this.y+(this.h/2)) ) {
    
    if(gravity<0){
            this.y=wall.y+wall.h+(this.h/2);
            gravity=0.1;
        }
            
    }
};
    


Player.prototype.reset = function(){

this.x=playerX;
this.y=playerY;

allowGravity=true;
gravity=0.1;
allowMovement[1]=true;
allowJump=false;
direction=0;



};


var Empty = function(x,y,w,h){
this.x=x;
this.y=y;
this.w=w;
this.h=h;
};

Empty.prototype.draw = function(){
fill(166, 166, 166);
rect(this.x,this.y,this.h,this.w);
};


var Block = function(x,y,w,h){
this.x=x;
this.y=y;
this.w=w;
this.h=h;
};

Block.prototype.draw = function(){
if(lowGraphics===false){

                stroke(69, 69, 69);
                    strokeWeight(this.h/(20/3));
                    fill(84, 84, 84);
                    rect(this.x+1,this.y+1,this.w-3,this.h-3);
                    noStroke();
                    
                    stroke(46, 46, 46);
                    
                    
                    point(this.x+3,this.y+3);
                    point(this.x+this.w-3,this.y+this.h-3);
                    point(this.x+3,this.y+this.h-3);
                    point(this.x+this.w-3,this.y+3);
                    strokeWeight(1);
                    noStroke();
            }else{
                fill(84, 84, 84);
                    rect(this.x,this.y,this.w,this.h); 
                }
            

};


var InvisibleBlock = function(x,y,w,h){
    this.x = x;
    this.y = y;
    this.h=h;
    this.w=w;

};

InvisibleBlock.prototype.draw = function() {
    
noStroke();
fill(166, 166, 166);
rect(this.x+1,this.y+1,this.h-2,this.w-2);
noStroke();
stroke(0, 0, 0);
strokeWeight(this.h/20);
fill(166, 166, 166);
rect(this.x,this.y+999,this.h,this.w);
noStroke();

if(allowInvisibleBlockShow===true){
    
    stroke(0, 0, 0);
strokeWeight(this.h/20);
//noStroke();
fill(166, 166, 166);
rect(this.x,this.y,this.h,this.w);
noStroke();
    
}

};


var Switch = function(x,y,w,h,color) {
    this.x = x;
    this.y = y;
    this.h=h;
    this.w=w;
    this.color=color;
};

Switch.prototype.draw = function() {
    fill(166, 166, 166);
rect(this.x,this.y,this.h,this.w);
rect(this.x,this.y+999,this.h,this.w);

this.count++;

    if (lowGraphics===false){
    fill(120, 120, 120);
rect(this.x+2, this.y+2, this.w-4, this.h-4);
rect(this.x+2, this.y+2+999, this.w-4, this.h-4);

fill(148, 148, 148);
rect(this.x+4, this.y+4, this.w-8, this.h-8);
rect(this.x+4, this.y+4+999, this.w-8, this.h-8);

stroke(79, 79, 79);
strokeWeight(this.h/20);
line(this.x+2,this.y+2,this.x+4,this.y+4);
line(this.x+this.w-2,this.y+this.h-2,this.x+this.w-4,this.y+this.h-4);
line(this.x+2,this.y+this.h-2,this.x+4,this.y+this.h-4);
line(this.x+this.w-2,this.y+2,this.x+this.w-4,this.y+4);

line(this.x+2,this.y+2+999,this.x+4,this.y+4+999);
line(this.x+this.w-2,this.y+this.h-2+999,this.x+this.w-4,this.y+this.h-4+999);
line(this.x+2,this.y+this.h-2+999,this.x+4,this.y+this.h-4+999);
line(this.x+this.w-2,this.y+2+999,this.x+this.w-4,this.y+4+999);
noStroke();
    }
    fill(255, 0, 0);
    ellipse(this.x+this.w/2,this.y+this.h/2,this.w-12,this.h-12);
    fill(50, 255, 0);
    ellipse(this.x+10,this.y+10+999,this.w-12,this.h-12);
    
};


var Lava = function(x,y,w,h){
    this.x = x;
    this.y = y;
    this.h=h;
    this.w=w;

};

Lava.prototype.draw=function(){
    noStroke();
fill(255, 34, 0);
                    rect(this.x,this.y,this.w,this.h);
                    
};


var StartPoint = function(x,y,w,h){
this.x=x;
this.y=y;
this.w=w;
this.h=h;

};

StartPoint.prototype.draw = function() {
     
     fill(166, 166, 166);
rect(this.x,this.y,this.h,this.w);

    if (lowGraphics===false){
    fill(120, 120, 120);
rect(this.x+2, this.y+2, this.w-4, this.h-4);

fill(148, 148, 148);
rect(this.x+4, this.y+4, this.w-8, this.h-8);

stroke(79, 79, 79);
strokeWeight(this.h/20);
line(this.x+2,this.y+2,this.x+4,this.y+4);
line(this.x+this.w-2,this.y+this.h-2,this.x+this.w-4,this.y+this.h-4);
line(this.x+2,this.y+this.h-2,this.x+4,this.y+this.h-4);
line(this.x+this.w-2,this.y+2,this.x+this.w-4,this.y+4);

noStroke();
    }
    fill(0, 115, 255);
    ellipse(this.x+this.w/2,this.y+this.h/2,this.w-12,this.h-12);
     
};


var SpringBlock = function(x,y,w,h){
this.x=x;
this.y=y;
this.h=h;
this.w=w;
this.Y=y;
};

SpringBlock.prototype.draw= function() {
    
    fill(166, 166, 166);
            rect(this.x,this.y,this.w,this.h/8);
    
    if(lowGraphics===false){
fill(0, 0, 0, 0);
            stroke(110, 110, 110);
            ellipse(this.x+(this.w/2),this.Y+5,this.w-8,this.h-12);
            ellipse(this.x+(this.w/2),this.Y+7,this.w-8,this.h-12);
            ellipse(this.x+(this.w/2),this.Y+9,this.w-8,this.h-12);
            ellipse(this.x+(this.w/2),this.Y+11,this.w-8,this.h-12);
            noStroke();

                stroke(69, 69, 69);
                    strokeWeight(this.h/(20/3));
                    fill(84, 84, 84);
                    rect(this.x+1,this.y+1,this.w-3,this.h-3);
                    noStroke();
                    
                    stroke(46, 46, 46);
                    strokeWeight(this.h/(20/3));
                    
                    point(this.x+3,this.y+6);
                    point(this.x+this.w-3,this.y+this.h-3);
                    point(this.x+3,this.y+this.h-3);
                    point(this.x+this.w-3,this.y+6);
                    strokeWeight(1);
                    noStroke();
                    
                    fill(117, 70, 0);
                     rect(this.x,this.Y,this.w,this.h/8);
                     
                    fill(38, 38, 38);
                     rect(this.x,this.Y,this.w/8,this.h/8);
                     
                     rect(this.x+this.w,this.Y,this.w/-7.5,this.h/8);
                    
            }else{
                fill(84, 84, 84);
                    rect(this.x,this.y,this.w,this.h); 
                
                fill(117, 70, 0);
            rect(this.x,this.Y,this.w,this.h/7);
                
            }
            
};


var TreadMill = function(x,y,w,h,way){
this.x=x;
this.y=y;
this.h=h;
this.w=w;
this.Y=y;
this.way=way;
};

TreadMill.prototype.draw= function() {
    
    fill(166, 166, 166);
            rect(this.x,this.y,this.w,this.h);
    
    if(lowGraphics===false){
noStroke();
stroke(66, 66, 66);
strokeWeight(this.h/(20/3));
rect(this.x+1,this.y+1.5,this.w-3,this.h-4);

noStroke();
fill(166, 166, 166);
rect(this.x,this.y,this.w*0.17,this.h*0.17);
rect(this.x+this.w/1.17,this.y,this.w*0.17,this.h*0.17);

rect(this.x,this.y+this.h/1.17,this.w*0.17,this.h*0.17);
rect(this.x+this.w/1.17,this.y+this.h/1.17,this.w*0.17,this.h*0.17);

fill(112, 112, 112);
                ellipse(this.x+this.w/2,this.y+this.h/2,this.w*0.7,this.h*0.7);
                
    fill(71, 71, 71);
                ellipse(this.x+this.w/2,this.y+this.h/2,this.w*0.4,this.h*0.4);

            }else{
                fill(84, 84, 84);
                    rect(this.x,this.y,this.w,this.h); 
                
                
            }
            fill(0, 0, 0);
textAlign(CENTER,CENTER);
textSize(this.h/2);
text(this.way,this.x+this.w/2,this.y+this.h/2);
textAlign(LEFT,LEFT);
strokeWeight(1);
noStroke();
};

TreadMill.prototype.leftAttach= function() {
    
    fill(166, 166, 166);
            rect(this.x,this.y,this.w,this.h);
    
    if(lowGraphics===false){
noStroke();
stroke(66, 66, 66);
strokeWeight(this.h/(20/3));
rect(this.x+1,this.y+1.5,this.w-3,this.h-4);

noStroke();
fill(166, 166, 166);

rect(this.x+this.w/1.17,this.y,this.w*0.17,this.h*0.17);

rect(this.x+this.w/1.17,this.y+this.h/1.17,this.w*0.17,this.h*0.17);

rect(this.x,this.y+3.5,this.w-4,this.h-7);

fill(112, 112, 112);
                ellipse(this.x+this.w/2,this.y+this.h/2,this.w*0.7,this.h*0.7);
                
    fill(71, 71, 71);
                ellipse(this.x+this.w/2,this.y+this.h/2,this.w*0.4,this.h*0.4);

            }else{
                fill(84, 84, 84);
                    rect(this.x,this.y,this.w,this.h); 

                
                
            }
            
            fill(0, 0, 0);
textAlign(CENTER,CENTER);
textSize(this.h/2);
text(this.way,this.x+this.w/2,this.y+this.h/2);
textAlign(LEFT,LEFT);
strokeWeight(1);
noStroke();
            
};

TreadMill.prototype.rightAttach= function() {
    
    fill(166, 166, 166);
            rect(this.x,this.y,this.w,this.h);
    
    if(lowGraphics===false){
noStroke();
stroke(66, 66, 66);
strokeWeight(this.h/(20/3));
rect(this.x+1,this.y+1.5,this.w-3,this.h-4);

noStroke();
fill(166, 166, 166);
rect(this.x,this.y,this.w*0.17,this.h*0.17);

rect(this.x,this.y+this.h/1.17,this.w*0.17,this.h*0.17);

rect(this.x+4,this.y+3.5,this.w,this.h-7);

fill(112, 112, 112);
                ellipse(this.x+this.w/2,this.y+this.h/2,this.w*0.7,this.h*0.7);
                
    fill(71, 71, 71);
                ellipse(this.x+this.w/2,this.y+this.h/2,this.w*0.4,this.h*0.4);

            }else{
                fill(84, 84, 84);
                    rect(this.x,this.y,this.w,this.h); 
                
                
            }
            fill(0, 0, 0);
textAlign(CENTER,CENTER);
textSize(this.h/2);
text(this.way,this.x+this.w/2,this.y+this.h/2);
textAlign(LEFT,LEFT);
strokeWeight(1);
noStroke();
};

TreadMill.prototype.bothAttach= function() {
    
    fill(166, 166, 166);
            rect(this.x,this.y,this.w,this.h);
    
    if(lowGraphics===false){
noStroke();
stroke(66, 66, 66);
strokeWeight(this.h/(20/3));
rect(this.x+1,this.y+1.5,this.w-3,this.h-4);

noStroke();
fill(166, 166, 166);

rect(this.x,this.y+3.5,this.w,this.h-7);

fill(112, 112, 112);
                ellipse(this.x+this.w/2,this.y+this.h/2,this.w*0.7,this.h*0.7);
                
    fill(71, 71, 71);
                ellipse(this.x+this.w/2,this.y+this.h/2,this.w*0.4,this.h*0.4);


            }else{
                fill(84, 84, 84);
                    rect(this.x,this.y,this.w,this.h); 
                
                
            }
            
            fill(0, 0, 0);
textAlign(CENTER,CENTER);
textSize(this.h/2);
text(this.way,this.x+this.w/2,this.y+this.h/2);
textAlign(LEFT,LEFT);
strokeWeight(1);
noStroke();
            
};


var IceBlock = function(x,y,w,h){
this.x=x;
this.y=y;
this.h=h;
this.w=w;
};

IceBlock.prototype.draw = function() {
    noStroke();
    strokeWeight(this.w/20);
    fill(255, 255, 255);
     rect(this.x,this.y,this.w,this.h);
    
    if(lowGraphics===false){
                
        stroke(0, 183, 255,200); 
     }
    
    
     fill(147, 212, 245,200);
     rect(this.x,this.y,this.w,this.h);
     
};


var OneWay = function(x,y,w,h,way){
this.x=x;
this.y=y;
this.h=h;
this.w=w;
this.way=way;
};

OneWay.prototype.draw = function() {
    pushMatrix();
    translate(this.x+this.w/2,this.y+this.h/2);
   
    
    if(this.way==="UP"){rotate(270);}else if(this.way==="DOWN"){rotate(90);}else if(this.way==="LEFT"){rotate(180);}translate(-this.w/2,-this.h/2);
    if(!lowGraphics){
    fill(122, 122, 122);
    strokeWeight(this.w*0.1);
    stroke(105, 105, 105);
    rect(this.w*0.05,this.h*0.05,this.w*0.9,this.h*0.9);
     noStroke();
    fill(84, 79, 84);
    triangle(this.w*0.1,(this.h*0.3),this.w*0.1,(this.h*0.7),(this.w*0.4)+this.w*0.1,(this.h*0.5));
    triangle(this.w*0.5,(this.h*0.3),this.w*0.5,(this.h*0.7),(this.w*0.4)+this.w*0.5,(this.h*0.5));
    fill(84, 84, 84);
    rect(this.w*0.85,0,this.w*0.15,this.h);
    
    stroke(59, 59, 59);
    strokeWeight(this.w*0.1);
    point(this.h*0.15,this.w*0.15);
    point(this.h*0.15,this.w*0.85);
    point(this.h*0.80,this.w*0.15);
    point(this.h*0.80,this.w*0.85);
    }else{
         noStroke();
     fill(140, 140, 140);
     rect(0,0,this.w,this.h);
    fill(84, 79, 84);
    triangle(this.w*0.1,(this.h*0.3),this.w*0.1,(this.h*0.7),(this.w*0.4)+this.w*0.1,(this.h*0.5));
    triangle(this.w*0.5,(this.h*0.3),this.w*0.5,(this.h*0.7),(this.w*0.4)+this.w*0.5,(this.h*0.5));
    fill(84, 84, 84);
    rect(this.w*0.85,0,this.w*0.15,this.h);
    }
    popMatrix();
};


var player = new Player(0, 0, 18, 18, 18);



/*Room Format {

_ Means a Number 

var room_=[
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    [e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e],
    
    ];

 room.push(room_);


}*/
/**>>>>>>>>>>>>>CUSTOM ROOMS<<<<<<<<<<<<<**/
var myRoom2= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
[5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
];
myRooms.push(myRoom2);
myRoomNames.push(["Gotta Flip 'em All","Hokeycat"]);

var myRoom1= [
[2,2,0,1,1,1,1,1,1,1,1,1,7,1,1,1,1,1,1,1],
[2,2,7,1,1,1,1,1,1,1,7,7,13,7,1,1,1,1,1,1],
[2,2,7,7,7,7,7,7,7,1,1,1,13,1,7,7,1,1,1,1],
[2,2,2,2,2,2,2,7,1,7,7,7,13,1,1,7,1,1,1,1],
[7,7,7,7,7,7,2,7,1,1,1,1,1,7,7,7,1,1,1,1],
[7,1,1,4,4,4,2,7,1,1,1,1,13,7,1,1,1,1,1,1],
[7,1,7,4,4,4,7,1,1,1,1,1,13,7,1,1,1,1,1,1],
[7,1,1,7,7,7,7,1,1,1,1,1,13,7,7,1,1,1,1,1],
[7,13,1,1,1,1,7,1,1,1,1,1,13,7,7,1,1,1,1,1],
[7,13,1,1,1,1,1,1,1,1,1,1,13,7,1,1,1,1,1,1],
[7,7,7,7,7,7,7,7,7,7,7,7,7,7,1,1,1,1,1,1],
[1,1,1,1,1,1,1,3,3,3,3,3,3,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,7,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];
myRooms.push(myRoom1);
myRoomNames.push(["maze","GavrielC"]);


var myRoom2= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1],
[2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[2,1,1,1,1,1,1,1,1,10,2,2,2,2,2,2,2,2,1,1],
[2,1,1,2,1,1,1,1,1,1,3,2,1,2,2,2,2,2,1,1],
[2,1,1,2,2,1,1,1,10,1,3,2,1,2,0,1,1,2,1,1],
[2,1,1,2,0,1,1,2,1,4,3,2,1,1,13,1,1,1,1,1],
[2,1,1,2,2,2,2,1,1,13,2,2,1,1,13,1,1,1,1,1],
[2,1,1,1,1,1,1,1,1,13,1,1,1,1,13,1,1,2,1,1],
[2,1,1,1,1,1,1,1,2,13,1,1,1,1,13,1,1,2,1,1],
[2,1,1,1,1,1,1,2,2,2,5,2,1,1,13,1,1,2,1,0],
[2,1,1,1,1,1,1,2,0,0,0,1,2,2,2,1,1,2,1,5],
[2,1,1,1,1,1,2,2,0,0,2,1,1,1,1,1,1,2,1,1],
[2,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,3,1,1],
[2,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,3,1,1],
[2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,3,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,3,3],
];

myRooms.push(myRoom2);
myRoomNames.push(["Rake 8","GavrielC"]);

var myRoom1= [
[4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,7,7,1],
[1,7,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,7,1],
[1,1,7,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,1],
[1,1,1,7,7,7,1,1,1,1,1,1,1,1,1,1,0,13,7,1],
[1,1,1,1,1,7,7,7,7,7,7,7,7,7,7,7,7,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,13,7,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,7,7,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,1,1,1,1],
[7,7,7,7,0,1,1,1,1,1,1,1,1,7,7,7,1,1,1,1],
[1,1,1,7,7,7,7,7,7,7,7,7,7,7,7,7,1,1,1,1],
[1,1,1,1,1,1,3,3,3,3,3,3,3,3,3,3,1,1,1,1],
];
myRooms.push(myRoom1);
myRoomNames.push(["Impossable","GavrielC"]);

var myRoom2= [
[4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[3,3,3,2,7,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[3,3,3,3,3,3,2,2,7,2,7,7,7,2,7,7,1,1,1,1],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,14,2,13,2],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,14,2,13,2],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,14,2,13,2],
[5,3,3,3,3,3,3,5,3,3,3,3,3,3,3,5,14,2,13,2],
[5,5,3,3,3,3,3,5,5,3,3,3,5,5,3,5,14,2,13,2],
[1,5,5,3,5,5,3,5,5,5,3,3,5,5,3,2,14,2,13,2],
[1,1,5,3,5,5,3,5,5,5,3,5,5,1,3,2,14,2,13,2],
[1,1,1,3,1,1,3,1,1,1,3,1,1,1,3,2,14,2,13,2],
[1,1,1,3,1,1,3,1,1,1,3,1,1,1,3,2,14,2,13,2],
[1,1,1,3,1,1,3,1,1,1,3,1,1,1,3,2,14,2,13,2],
[1,1,1,3,1,1,3,1,1,1,3,1,1,1,3,2,14,2,13,2],
[1,1,1,3,1,1,3,1,1,1,3,1,1,1,3,2,14,2,13,2],
[1,1,1,3,1,1,3,1,1,1,3,1,1,1,3,2,14,2,13,2],
[1,1,1,3,1,1,3,1,1,1,3,1,1,1,3,2,14,2,13,2],
[1,1,1,3,1,1,3,1,1,1,3,1,1,1,3,2,14,0,13,2],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2],
];
myRooms.push(myRoom2);
myRoomNames.push(["Dont Fall!","TechSquidy"]);

var myRoom1= [
[1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1],
[1,1,1,1,1,7,7,7,7,7,7,7,2,2,2,2,2,2,1,1],
[1,1,1,1,1,7,1,1,1,1,1,1,1,1,1,1,1,2,1,1],
[5,1,1,1,1,7,1,1,1,1,7,7,7,1,7,7,1,2,1,1],
[1,1,1,1,1,7,5,1,2,14,2,7,1,1,1,7,1,2,1,1],
[1,1,1,1,1,7,1,1,7,14,1,7,1,5,1,7,1,2,1,1],
[1,1,1,1,1,7,1,1,7,14,1,7,1,3,1,7,1,2,1,1],
[1,1,1,1,1,7,1,5,7,14,1,1,1,3,1,7,1,2,1,1],
[1,1,1,1,1,7,1,1,7,14,1,1,5,10,5,7,1,2,1,1],
[1,1,1,1,1,7,1,0,7,4,1,1,7,3,7,1,1,2,1,1],
[1,1,1,1,1,7,1,1,7,9,9,9,9,1,8,8,8,8,1,1],
[1,1,1,1,1,7,5,1,1,2,1,1,1,3,1,1,1,1,1,1],
[1,1,1,1,1,1,2,2,2,2,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];
myRooms.push(myRoom1);
myRoomNames.push(["THE...","GavrielC"]);

var myRoom1= [
[4,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[5,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,5,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,5,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,5,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,5,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,5,1,1,0,0,0,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,5,1,1,0,0,0,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,5,1,1,0,0,0,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,5,1,1,0,0,0,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,5,1,1,0,0,0,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,5,1,1,0,0,0,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,5,1,1,0,0,0,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,5,1,1,0,0,0,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,5,1,1,0,0,0,0],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,5,1,1,0,0,0],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,5,1,1,0,0],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,5,1,1,0],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,5,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,5,5],
];
myRooms.push(myRoom1);
myRoomNames.push(["Flip em all 2","TechSquidy"]);

{
var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1],
[1,1,2,2,2,1,1,2,2,2,2,2,2,1,1,2,2,2,1,1],
[1,2,2,2,2,1,1,2,2,2,2,2,2,1,1,2,2,2,2,1],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
];
room.push(room1);
names.push(["Getting Started","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
[1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2],
[1,1,1,1,1,1,1,1,2,1,1,2,2,2,2,2,2,2,2,2],
[1,1,1,1,1,2,1,1,2,1,1,2,2,2,2,2,2,2,2,2],
[4,1,2,1,1,2,1,1,2,1,1,2,2,2,2,2,2,2,2,2],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
];
room.push(room1);
names.push(["Climbing Up","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,2,1,2,1,1,2,1,2,1,1,1,1,1,1],
[1,1,1,1,2,1,2,1,2,2,2,2,1,2,1,2,1,1,1,1],
[4,1,2,1,2,1,2,2,2,2,2,2,2,2,1,2,1,2,1,0],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
];
room.push(room1);
names.push(["Keep Climbing","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1],
[1,1,2,2,2,2,2,2,2,2,2,1,1,1,1,2,1,1,1,1],
[4,2,2,2,2,2,2,2,2,2,2,1,1,1,1,2,1,1,1,0],
[2,2,2,2,2,2,2,2,2,2,2,2,5,5,2,2,2,5,5,2],
];
room.push(room1);
names.push(["A Bouncy Solution","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,0,1,1,0,1,1,0,1,1,0,1,1,1,1,1],
[1,1,2,1,1,2,1,1,2,1,1,2,1,1,2,1,1,2,1,1],
[4,2,2,1,1,2,1,1,2,1,1,2,1,1,2,1,1,2,2,1],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
];
room.push(room1);
names.push(["More Switches!?","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,0],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2],
[1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,2,2,2],
[1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,5,2,2,2],
[1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2],
[1,1,0,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2],
[1,1,1,2,2,2,2,2,2,5,2,2,2,2,2,2,2,2,2,2],
[1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
[4,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
[2,2,5,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
];
room.push(room1);
names.push(["Bouncing Up","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1],
[1,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,0],
[1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,1,1,1,2,2],
[1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,2,2,2],
[4,1,1,2,2,1,2,1,2,2,1,1,1,0,1,1,2,2,2,2],
[2,2,2,2,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2],
];
room.push(room1);
names.push(["A Deep Pit","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[2,2,2,2,2,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[2,2,2,2,2,2,3,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,3,3,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[4,1,1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1,0],
[2,2,2,2,2,2,2,3,3,3,2,2,2,2,2,2,2,2,2,2],
];
room.push(room1);
names.push(["Lava Trouble","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[4,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,0],
[2,2,2,10,10,10,3,3,3,10,3,3,3,10,10,10,10,10,10,10],
];
room.push(room1);
names.push(["Slippery Floor","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,13],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,13],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1],
[4,1,1,1,1,1,1,1,1,1,1,1,1,1,11,1,1,1,1,0],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,5],
];
room.push(room1);
names.push(["One Way In","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,8,8,8,8,13],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
[2,2,9,9,9,9,9,3,3,3,3,3,2,2,2,2,2,2,2,5],
];
room.push(room1);
names.push(["Speeding Up","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1],
[2,9,9,9,9,9,1,1,2,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1],
[1,9,9,9,9,9,9,1,2,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1],
[5,1,1,1,8,8,2,13,2,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1],
[4,1,1,1,1,1,1,1,12,1,1,1,1,1,1,1,1,1,1,0],
[2,2,2,2,2,2,2,5,2,2,2,2,2,2,2,2,2,2,2,2],
];
room.push(room1);
names.push(["Getting Over It","Darden"]);

var room1= [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,13],
[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,13],
[2,2,2,2,2,7,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
];
room.push(room1);
names.push(["Down the Hatch","Darden"]);

var room1= [
[4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,7,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,7,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,7,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,7,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,7,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,7,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,7,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,7,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
[1,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7],
];
room.push(room1);
names.push(["Nothing?","Darden"]);

var room1= [
[1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1,1,1,2,2],
[1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1,1,3,2],
[1,1,1,1,1,0,3,3,1,1,1,1,2,9,3,1,1,0,3,3],
[1,1,1,1,9,3,3,3,1,1,1,1,1,1,3,1,1,1,1,3],
[3,1,1,1,2,2,1,1,1,1,2,1,1,1,3,3,1,1,3,3],
[3,10,1,1,11,1,1,1,1,1,1,1,1,1,3,3,1,1,3,3],
[1,1,1,1,2,0,1,1,1,1,1,1,1,3,3,3,1,1,3,3],
[1,1,0 ,1,3,1,9,5,1,1,1,1,1,0,3,2,1,1,3,3],
[1,3,5,3,3,3,2,3,1,1,1,8,8,3,3,2,1,3,3,3],
[1,1,2,1,7,3,1,2,3,4,3,1,1,1,1,1,1,3,3,3],
[1,1,2,1,1,1,1,1,1,2,3,1,8,8,8,8,8,3,3,3],
[5,1,2,2,0,1,1,1,1,1,1,1,1,1,1,1,1,3,3,1],
[1,1,1,3,7,1,7,1,1,1,0,1,1,1,1,1,1,1,1,1],
[1,5,1,3,3,3,3,1,1,7,3,2,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,3,3,3,3,1,3,3,3,10,3,3,10,14,14],
[1,1,2,2,3,3,1,1,1,1,1,1,1,1,1,1,1,3,0,1],
[1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,3,1],
[13,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1],
[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[2,2,2,2,9,1,1,1,1,9,1,1,1,1,1,8,8,8,2,2],
];
room.push(room1);
names.push(["Chaos","Darden"]);

var myRoom1= [
[10,1,10,3,3,3,3,1,1,0,3,1,3,3,3,1,1,1,1,1],
[1,10,4,1,1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1],
[10,1,10,13,9,9,9,3,1,1,3,1,9,9,10,3,10,3,1,1],
[3,0,1,1,1,1,1,1,2,14,2,1,3,1,1,1,1,3,0,1],
[3,3,8,8,8,8,1,1,3,1,1,1,3,0,1,1,1,1,3,1],
[2,3,3,1,0,1,13,1,3,9,9,5,3,3,1,1,1,1,3,1],
[2,3,1,1,1,1,1,1,1,0,2,1,1,12,1,1,1,1,3,1],
[2,3,1,1,1,1,1,1,7,1,3,1,8,2,13,3,3,0,3,1],
[3,3,1,1,1,1,1,1,3,3,3,1,1,3,1,1,3,7,3,1],
[3,1,1,9,9,1,1,3,1,1,3,1,0,3,1,1,2,3,3,1],
[3,13,1,1,1,1,3,1,1,1,3,1,1,3,1,1,12,1,1,1],
[3,1,1,1,1,1,3,1,2,1,3,1,3,3,5,5,8,8,8,3],
[3,10,1,1,1,1,3,1,3,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,13,3,1,3,8,8,9,9,9,9,9,9,9,9,1],
[1,1,1,0,1,1,3,1,1,1,1,1,1,1,1,1,1,1,3,1],
[1,1,1,7,3,3,3,3,9,9,9,9,9,9,9,9,9,1,3,1],
[3,1,3,3,3,3,1,1,1,1,1,1,1,1,1,1,3,1,3,1],
[3,13,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,1,3,1],
[3,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,0,1,7,1],
[3,8,8,8,8,8,9,1,1,1,1,8,1,1,1,1,8,8,8,8],
];
room.push(myRoom1);
names.push(["The X Factor","Darden"]);



}



var playerMovement = function() {
    strokeWeight(1);
    noStroke();
keyPressed = function() {
    keys[keyCode]=true;
};

keyReleased = function() {
    keys[keyCode]=false;
    if (keyCode===82){
        playerSwitchCount=0;
        gravity=0.1;
        //resetRoom=true;
        allowSwitchCount=true;
        player.reset();
    
    }
};
    
if ((keys[UP]&&allowMovement[0]===true&&allowGravity===false&&allowJump===true)||(keys[87]&&allowMovement[0]===true&&allowGravity===false&&allowJump===true)) {
    
        if(allowJump===true){
        player.hop();
        allowJump=false;
        allowGravity=true;
        }
        }
        
    if((allowGravity===true&&allowJump===false&&allowMovement[1]===true)){
        player.fall();
    }
    
    if (keys[LEFT]&&allowMovement[2]===true&&!keys[RIGHT]&&!keys[68]||keys[65]&&allowMovement[2]===true&&!keys[RIGHT]&&!keys[68]) {
        player.left();
        
    }/*else{
        player.draw();
        if(direction>0){
            direction-=0.1;
        }
    }*/
    
    else if(keys[RIGHT]&&allowMovement[3]===true&&!keys[LEFT]&&!keys[65]||keys[68]&&allowMovement[3]===true&&!keys[LEFT]&&!keys[65]) {
        player.right();
        
    }  
    else{
        player.eyesX=0;
        if(direction>=friction){
            direction-=friction;
            //println("left");
        }
        if(direction<=-friction){
            direction+=friction;
           // println("Right");
        }else if(direction>-friction&&direction<friction){
            direction=0;
        }
    }
    player.draw();
    player.x += direction;
    

    
};

 //Blocks
    /*{
    var block=[];
    var switches = [];
    var empty = [];
    var lava = [];
    var startPoint = [];
    var springBlock = [];
    var invisibleBlock = [];
    var treadMill = [];
    var leftAttachTreadmill = [];
    var rightAttachTreadmill = [];
    var bothAttachTreadmill = [];
    var treadMill2 = [];
    var leftAttachTreadmill2 = [];
    var rightAttachTreadmill2 = [];
    var bothAttachTreadmill2 = [];
}
*/

var drawRoom = function(Room,w,h,offset,Name,roomName){

this.Room=Room;
this.roomName=roomName;
this.Name=Name;
this.delay=0;

this. switches=[];
           this. empty=[];
           this. block=[];
           this. lava=[];
           this. startPoint=[];
           this. springBlock=[];
           this. invisibleBlock=[];
           this. treadMill=[];
           this. leftAttachTreadmill=[];
           this. rightAttachTreadmill=[];
           this. bothAttachTreadmill=[];
            this.treadMill2=[];
            this.leftAttachTreadmill2=[];
            this.rightAttachTreadmill2=[];
        this.bothAttachTreadmill2=[];
        this.iceBlock=[];
        this.oneWayR=[];
        this.oneWayL=[];
        this.oneWayU=[];
        this.oneWayD=[];

this.w=w;
this.h=h;
this.offset=offset;
this.allowBlockUpdate=false;
this.allowProceeded=false;

};

drawRoom.prototype.draw = function() {


if(//switchCount=
this.allowBlockUpdate===false){
   // levelCompleted=true;
    allowCount=false;
    //this.allowed=false;
   // println("ok");
   displayPause=false;
    this.allowBlockUpdate=true;
   this.delay=10;
   this.allowProceed=false;
   
             playerX=-10;
             playerY=-10;
             
             var rooms = this.Room;
             var names = this.Name;
             
           this. switches=[];
           this. empty=[];
           this. block=[];
           this. lava=[];
           this. startPoint=[];
           this. springBlock=[];
           this. invisibleBlock=[];
           this. treadMill=[];
           this. leftAttachTreadmill=[];
           this. rightAttachTreadmill=[];
           this. bothAttachTreadmill=[];
            this.treadMill2=[];
            this.leftAttachTreadmill2=[];
            this.rightAttachTreadmill2=[];
        this.bothAttachTreadmill2=[];
        this.iceBlock=[];
            this.oneWayR=[];
            this.oneWayL=[];
            this.oneWayU=[];
            this.oneWayD=[];
            
            switchCount=0;
            playerSwitchCount=0;
            
            player.checkForSwitchActivation.SwitchCount=0;
         
         
         
         
    for(var row=0; row<rooms.length; row++) {
        for(var col=0; col<rooms[row].length; col++) {
            var id = rooms[row][col];
            switch(id) {
                case 0:
                    
                    this.switches.push(new Switch(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h));
                    switchCount++;
                    break;
                    
                    case 1:
                    this.empty.push(new Empty(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h));
                        
                        break;
                        
                    case 2:
                       this.block.push(new Block(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h));
                        break;
                    
                    case 3:
                        this.lava.push(new Lava(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h));
                        break;
                        
                    case 4:
                this.startPoint.push(new StartPoint(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h));
                        break;
                    case 5:
                this.springBlock.push(new SpringBlock(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h));
                        break;
                    case 7:
                    this.invisibleBlock.push(new InvisibleBlock(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h));
                        break;
                    case 8:
                        
                        if(rooms[row][col-1]!==8&&rooms[row][col+1]!==8){
                this.treadMill.push(new TreadMill(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,"<"));}
                        
                        else if(rooms[row][col+1]!==8){
                    this.leftAttachTreadmill.push(new TreadMill(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,"<"));}
    else if(rooms[row][col-1]!==8){
        this.rightAttachTreadmill.push(new TreadMill(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,"<"));
    }
                    else{
        this.bothAttachTreadmill.push(new TreadMill(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,"<"));
                    }
                    
                        break;
                        
                    case 9:
                        
                        if(rooms[row][col-1]!==9&&rooms[row][col+1]!==9){this.treadMill2.push(new TreadMill(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,">"));}
                        
                        else if(rooms[row][col+1]!==9){
                    this.leftAttachTreadmill2.push(new TreadMill(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,">"));}
    else if(rooms[row][col-1]!==9){
        this.rightAttachTreadmill2.push(new TreadMill(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,">"));
    }
                    else{
        this.bothAttachTreadmill2.push(new TreadMill(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,">"));
                    }
                    
                        break;
                        
                    case 10:
                        this.iceBlock.push(new IceBlock(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h));
                        break;
                        
                    case 11:
                        this.oneWayR.push(new OneWay(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,"RIGHT"));
                        break;
                        
                    case 12:
                        this.oneWayL.push(new OneWay(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,"LEFT"));
                        break;
                        
                    case 13:
                        this.oneWayU.push(new OneWay(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,"UP"));
                        break;
                        
                    case 14:
                        this.oneWayD.push(new OneWay(col*this.w+this.offset,row*this.h+this.offset,this.w,this.h,"DOWN"));
                        break;
            }}}
 if(allowProceed===true){
 levelLength++;
 
 }
 allowCount=false;
 allowSwitchCount=true;
 gravity=0.1;
 if(levelLength>=room.length){
     levelLength=0;
 }
this.delay++;
  if(this.allowBlockUpdate===true){
 this.textOpac=255;
}
}
    
    if(this.delay>10){
        player.reset();
        this.allowProceed=true;
        
        
         if(switchCount>0&&displayCustomLevelScreen===true&&allowBlockUpdate===true){
             

        allowCustomLevelPrint=true;
    }else if(switchCount===0&&allowBlockUpdate===true&&displayCustomLevelScreen===true){
        println("You Must Have At Least One Switch In Your Level.");
        println("           Add One Then Test It Again!");
        keyCode=69;
    }else if(switchCount===playerSwitchCount&&displayOffLevel===true&&this.allowBlockUpdate===true){
            this.allowProceeded=true;
        }
    this.delay=0;
    }
    
    if(switchCount>0&&displayOffLevel===true&&this.allowProceed===true&&switchCount===playerSwitchCount&&allowCount===true){
            println("ait");
        }
//background(0, 0, 0);

noStroke();
for (var i = 0; i < this.switches.length; i++) {
        this.switches[i].draw();
        if (this.allowBlockUpdate===true){
        player.checkForSwitchActivation(this.switches[i]);
        
        }

    }
    
    if(startOverRoom===true){
       playerSwitchCount=0;
       for (var i = 0; i < this.switches.length; i++) {
        if(this.switches[i].y<0){
            this.switches[i].y+=999;}
    }
    for (var i = 0; i < this.invisibleBlock.length; i++) {
        if(this.invisibleBlock[i].y<0){
            this.invisibleBlock[i].y+=999;}
    }
    startOverRoom=false;
   // println("works");
    }
    
    
    
for (var i = 0; i < this.empty.length; i++) {
    
        this.empty[i].draw();
        if (this.allowBlockUpdate===true){
        player.checkForEmptyTouching(this.empty[i]);
        }
    }
    
    for (var i = 0; i < this.startPoint.length; i++) {
    
        this.startPoint[i].draw();
        if (this.allowBlockUpdate===true){
        player.checkForStartPointTouching(this.startPoint[i]);
        player.checkForEmptyTouching(this.startPoint[i]);
        }
    }
    
     for (var i = 0; i < this.oneWayR.length; i++) {
    
        this.oneWayR[i].draw();
        if (this.allowBlockUpdate===true){
        player.checkForEmptyTouching(this.oneWayR[i]);
        player.oneWayRight(this.oneWayR[i]);
        }
    }
    
    for (var i = 0; i < this.oneWayL.length; i++) {
    
        this.oneWayL[i].draw();
        if (this.allowBlockUpdate===true){
        player.checkForEmptyTouching(this.oneWayL[i]);
        player.oneWayLeft(this.oneWayL[i]);
        }
    }
    
    for (var i = 0; i < this.oneWayU.length; i++) {
    
        this.oneWayU[i].draw();
        if (this.allowBlockUpdate===true){
        player.checkForEmptyTouching(this.oneWayU[i]);
        player.oneWayUp(this.oneWayU[i]);
        }
    }
    
    
    for (var i = 0; i < this.oneWayD.length; i++) {
    
        this.oneWayD[i].draw();
        if (this.allowBlockUpdate===true){
        player.checkForEmptyTouching(this.oneWayD[i]);
        player.oneWayDown(this.oneWayD[i]);
        }
    }
    
for (var i = 0; i < this.block.length; i++) {
    
        this.block[i].draw();
        if (this.allowBlockUpdate===true){
        player.wallCollision(this.block[i]);
        }
    }
    
for (var i = 0; i < this.lava.length; i++) {
    
        this.lava[i].draw();
        if (this.allowBlockUpdate===true){
        player.checkForLavaTouching(this.lava[i]);
        }
        }
    

    
for (var i = 0; i < this.springBlock.length; i++) {
    
        this.springBlock[i].draw();
        if (this.allowBlockUpdate===true){
        player.checkForSpringTouching(this.springBlock[i]);
        player.wallCollision(this.springBlock[i]);
        }
    }
    
for (var i = 0; i < this.treadMill.length; i++) {
        
        
        this.treadMill[i].draw();
        

        if (this.allowBlockUpdate===true){
       player.checkForLeftTreadMillTouching(this.treadMill[i]);
       player.wallCollision(this.treadMill[i]);
}
        
    }
    
for (var i = 0; i < this.leftAttachTreadmill.length; i++) {
        
        
        this.leftAttachTreadmill[i].leftAttach();
        

        if (this.allowBlockUpdate===true){
        player.checkForLeftTreadMillTouching(this.leftAttachTreadmill[i]);
       player.wallCollision(this.leftAttachTreadmill[i]);
        }
        
    }
    
for (var i = 0; i < this.rightAttachTreadmill.length; i++) {
        
        
        this.rightAttachTreadmill[i].rightAttach();
        

        if (this.allowBlockUpdate===true){
       player.checkForLeftTreadMillTouching(this.rightAttachTreadmill[i]);
       player.wallCollision(this.rightAttachTreadmill[i]);
        }
        
    }
    
for (var i = 0; i < this.bothAttachTreadmill.length; i++) {
        
        
        this.bothAttachTreadmill[i].bothAttach();
        

        if (this.allowBlockUpdate===true){
       player.checkForLeftTreadMillTouching(this.bothAttachTreadmill[i]);
       player.wallCollision(this.bothAttachTreadmill[i]);
        
        }
        
    }
    
for (var i = 0; i < this.treadMill2.length; i++) {
        
        
        this.treadMill2[i].draw();
        

        if (this.allowBlockUpdate===true){
       player.checkForRightTreadMillTouching(this.treadMill2[i]);
       player.wallCollision(this.treadMill2[i]);
}
        
    }
    
for (var i = 0; i < this.leftAttachTreadmill2.length; i++) {
        
        
        this.leftAttachTreadmill2[i].leftAttach();
        

        if (this.allowBlockUpdate===true){
        player.checkForRightTreadMillTouching(this.leftAttachTreadmill2[i]);
       player.wallCollision(this.leftAttachTreadmill2[i]);
        }
        
    }
    
for (var i = 0; i <this. rightAttachTreadmill2.length; i++) {
        
        
        this.rightAttachTreadmill2[i].rightAttach();
        

        if (this.allowBlockUpdate===true){
       player.checkForRightTreadMillTouching(this.rightAttachTreadmill2[i]);
       player.wallCollision(this.rightAttachTreadmill2[i]);
        }
        
    }
    
for (var i = 0; i < this.bothAttachTreadmill2.length; i++) {
        
        
        this.bothAttachTreadmill2[i].bothAttach();
        

        if (this.allowBlockUpdate===true){
       player.checkForRightTreadMillTouching(this.bothAttachTreadmill2[i]);
       player.wallCollision(this.bothAttachTreadmill2[i]);
        
        }
        
    }
    
for (var i = 0; i < this.iceBlock.length; i++) {
        
        
        this.iceBlock[i].draw();

        if (this.allowBlockUpdate===true){
       player.iceFriction(this.iceBlock[i]);
        }
        
    }

for (var i = 0; i < this.invisibleBlock.length; i++) {
        
        
        this.invisibleBlock[i].draw();

        if (this.allowBlockUpdate===true){
       player.checkForInvisibleTouching(this.invisibleBlock[i]);
        }
        
    }
    
   
    
    
if(this.allowBlockUpdate===true&&allowCount===true&&allowSwitchCount===false){
    
    this.allowProceed=false;
    this.allowBlockUpdate=false;
}
    
    if(this.allowBlockUpdate===true&&switchCount===playerSwitchCount&&allowCustomLevelPrint===true&&allowCount===true){
        println("ok");
        customLevelFormatTeller();
        allowCustomLevelPrint=false;
        this.allowBlockUpdate=false;
        keyCode=69;
    }
   
   if(this.textOpac>0){ 
this.textOpac-=5;
}else{
    displayText = false;
}
fill(0,0,0,this.textOpac);

if(displayText===true){
    if(displayCustomLevelScreen===true){
textSize(30);
for(var i =0;i<customRoomName[0].length;i++){
text(customRoomName[0][i],i*18-((customRoomName[0].length*18/2))+200,150);
}
textSize(20);
text("by",190,180);
for(var i =0;i<customRoomName[1].length;i++){
text(customRoomName[1][i],i*14-((customRoomName[1].length*14/2))+200,210);
}
}
else {
    textAlign(CENTER,CENTER);
   
    textSize(30);
    text(this.Name,200,150);
    textSize(20);
text("by",200,180);
text(this.roomName,200,210);
    textAlign(LEFT,CENTER);
}
}

};

    var offLevel = new drawRoom(room[0],20,20,40,"","");

    var customRooms =new drawRoom(customRoom,18,18,40,"");
    
    var customsRooms =new drawRoom(customRoom,20,20,0,"");


    var roomCompleted = function(texts,function1,namesed,function2,nameed) {

noStroke();
fill(0, 0, 0, 150);
rect(0,0,400,400);

fill(51, 51, 51);
rect(47,52,300,300,20);

fill(120, 120, 120);
rect(50,50,300,300,20);

if(mouseX>110&&mouseX<290&&mouseY>175&&mouseY<215){
fill(71, 70, 70);
 if(isClicked){
   function1();
    
}
}else{
fill(92, 92, 92);
}
rect(110,175,180,40,10);
if(mouseX>110&&mouseX<290&&mouseY>225&&mouseY<265){
fill(71, 70, 70);
 if(isClicked){
    displayText=true;
    levelCompleted=false;
    randoComple=random(0,5);
    playerSwitchCount=0;
    displayPause=false;
                    gravity=0.1;
                    resetRoom=true;
}
}else{
    fill(92, 92, 92);
}
rect(110,225,180,40,10);
if(mouseX>110&&mouseX<290&&mouseY>275&&mouseY<315){
fill(71, 70, 70);
 if(isClicked){
function2();


}
}else{
fill(92, 92, 92);
}
rect(110,275,180,40,10);

textAlign(CENTER);
textSize(22);

fill(0, 0, 0);
text(namesed,200,90);

textSize(18);
text("Retry Level",200,250);

text(nameed,200,300);

text(texts,200,200);
textAlign(LEFT);

fill(143);
strokeWeight(3);
stroke(80);
rect(100,100,200,60,0);
fill(61);
noStroke();
if(round(randoComple)===0){
    rect(102,149,197,10);
    rect(132,139,30,10);
    rect(222,119,10,30);
    rect(192,129,10,20);
    
    rect(252,109,10,40);
    rect(282,109,10,40);
}else
if(round(randoComple)===1){
 rect(102,149,197,10);
 rect(192,119,20,30);
 rect(132,139,10,10);
 rect(262,139,10,10);
 rect(152,129,10,20);
 rect(242,129,10,20);
 rect(172,119,10,30);
  rect(222,119,10,30);
}else
if(round(randoComple)===2){
    rect(102,149,197,10);
    rect(122,139,30,10);
    rect(132,129,20,20);
    rect(142,119,10,20);
    for(var i=172;i<289;i+=30){
        rect(i,119,10,10);
    }
}else
if(round(randoComple)===3){
     rect(102,149,40,10);
     rect(172,149,50,10);
     rect(182,139,40,10);
     rect(192,129,30,10);
     rect(202,119,20,10);
     rect(262,149,37,10);
}else
{
    rect(102,149,140,10);
    
    rect(122,139,10,10);
    rect(142,129,10,20);
    rect(162,119,10,30);
    
    rect(270,149,29,10);
}
    
    
};

    var pauseButton = function(){
    
    stroke(0, 0, 0);
    strokeWeight(2);
    fill(71, 71, 71,100);
    if ((sqrt((mouseX-380)*(mouseX-380)+(mouseY-20)*(mouseY-20))) <= 30){
        fill(54, 54, 54,100);
        if(isClicked){
            displayPause=true;
        }
    }
    ellipse(380,20,30,30);
    
    noStroke();
    fill(64, 64, 64,150);
    rect(373.5,12.5,5,15);
    rect(381.5,12.5,5,15);
    
    //fill(194, 194, 194,150);
    //rect(380,15,5,5);
    };
    
    var allowBlockPlace=[true,true];
    
    var highlightCustomSquare = function(x,y,w,h,color) {
    
    
    
    if (mouseX>x-(w/2)&&mouseX<x+w/2&&mouseY>y-h/2&&mouseY<y+h/2&&allowCustomBlockPlace===true&&allowBlockPlace[0]&&allowBlockPlace[1]){
        
        rectMode(CENTER);
        fill(0, 0, 0, 0);
        stroke(color);
        rect(x,y,w,h);
        noStroke();
        rectMode(LEFT);
        
       if(mouseIsPressed){
     var p= floor((x-40)/18);
    var s= floor((y-40)/18);
    
    customRoom[s][p]=blockPick;
    customRooms =new drawRoom(customRoom,18,18,40,"");
    }
    }
   
    
    };
    
    var blockPickSidebar = function(x,y,w,h,Block,blockId,offset,tex){
    this.x=x;
    this.y=y;
    this.w=w;
    this.h=h;
    this.Block=Block;
    this.blockId=blockId;
    this.offset=offset;
    this.tex=tex;
    if(this.Block===TreadMill){
        this.lTread=new TreadMill(this.x+27,this.y,this.w,this.h,"<");
        this.rTread=new TreadMill(this.x+48,this.y,this.w,this.h,">");
    }
    if(this.Block===OneWay){
    this.rWay=new OneWay(this.x+27,this.y+9,this.w,this.h,"RIGHT");
    this.lWay=new OneWay(this.x+48,this.y+9,this.w,this.h,"LEFT");
    this.uWay=new OneWay(this.x+27,this.y-12,this.w,this.h,"UP");
    this.dWay=new OneWay(this.x+48,this.y-12,this.w,this.h,"DOWN");
    }
    };
    
    var t=0;
    
    blockPickSidebar.prototype.draw = function(){
    
     var block=new this.Block(this.x,this.y-this.offset,this.w,this.h,this.tex);
     
     
    block.draw(this.x,this.y,this.w,this.h,this.tex);
    
    if(mouseX>this.x&&mouseX<this.x+this.w&&mouseY>this.y&&mouseY<this.y+this.h&&allowCustomBlockPlace===true&&this.Block===OneWay){
        allowBlockPlace[1]=false;
        
        
    }
    if(mouseX>this.x&&mouseX<this.x+this.w*3+12&&mouseY>this.y-15&&mouseY<this.y+this.h*2&&allowCustomBlockPlace===true&&!allowBlockPlace[1]&&this.Block===OneWay){
        
            t=0;
        strokeWeight(1);
        stroke(5, 5, 5);
        fill(153, 153, 153);
   
        rect(this.x+24,this.y-15,this.w*2+8,this.h*2+8,4);
        
        this.rWay.draw();
        this.lWay.draw();
        this.uWay.draw();
        this.dWay.draw();
        
        if(mouseX>this.x+27&&mouseX<this.x+27+this.w&&mouseY>this.y+9&&mouseY<this.y+9+this.h){
            if(isClicked){
                this.tex="RIGHT";
                this.blockId=11;
            blockPick=this.blockId;
             }
        }else if(mouseX>this.x+48&&mouseX<this.x+48+this.w&&mouseY>this.y+9&&mouseY<this.y+9+this.h){
          if(isClicked){            this.tex="LEFT";
                this.blockId=12;
                blockPick=this.blockId;
             }
        }else if(mouseX>this.x+27&&mouseX<this.x+27+this.w&&mouseY>this.y-12&&mouseY<this.y-12+this.h){
            if(isClicked){
            this.tex="UP";
                this.blockId=13;
                blockPick=this.blockId;
             }
        }else if(mouseX>this.x+48&&mouseX<this.x+48+this.w&&mouseY>this.y-12&&mouseY<this.y-12+this.h){
            if(isClicked){
            this.tex="DOWN";
                this.blockId=14;
                blockPick=this.blockId;
             }
        }
        
    }else if(!allowBlockPlace[1]){
        
        
        t++;
        
        if(t>15){
     
        allowBlockPlace[1]=true;
        }}
    if(mouseX>this.x&&mouseX<this.x+this.w&&mouseY>this.y&&mouseY<this.y+this.h&&allowCustomBlockPlace===true&&this.Block===TreadMill){
        allowBlockPlace[0]=false;
        
        
    }
    if(mouseX>this.x&&mouseX<this.x+this.w*3+12&&mouseY>this.y&&mouseY<this.y+this.h&&allowCustomBlockPlace===true&&!allowBlockPlace[0]&&this.Block===TreadMill){
            t=0;
        strokeWeight(1);
        stroke(5, 5, 5);
        fill(153, 153, 153);
        rect(this.x+24,this.y-2,this.w*2+8,this.h+4,4);
        noStroke();
        
        this.lTread.draw();
        this.rTread.draw();
        if(this.tex==="<"){   
            
            if(this.x+48<mouseX&&this.x+48+this.w>mouseX&&this.y<mouseY&&this.y+this.h>mouseY){
                if(isClicked){
                this.tex=">";
                this.blockId=9;
                blockPick=this.blockId;
                 }
            }
        }else{
           
            if(this.x+27<mouseX&&this.x+27+this.w>mouseX&&this.y<mouseY&&this.y+this.h>mouseY){
                if(isClicked){
            this.tex="<";
                this.blockId=8;
                blockPick=this.blockId;
                 }
        }}
        
       
        }else if(!allowBlockPlace[0]){
        
        
        t++;
        
        if(t>15){
        allowBlockPlace[0]=true;
        }}
    
    
    if(mouseX>this.x&&mouseX<this.x+this.w&&mouseY>90&&mouseY<305&&allowCustomBlockPlace===true){
        if(isClicked){
        this.allow=false;
    }}
    
    if(mouseX>this.x&&mouseX<this.x+this.w&&mouseY>this.y&&mouseY<this.y+this.h&&allowCustomBlockPlace===true){
         if(isClicked){
        this.allow=false;
        this.allow=true;
        blockPick=this.blockId;
         }
    }else{
        stroke(55, 55, 55);
    }
    
    
    
    if(mouseX>this.x&&mouseX<this.x+this.w&&mouseY>this.y&&mouseY<this.y+this.h&&allowCustomBlockPlace===true){
        
        stroke(30,30,30);
    }
    
    if(this.allow===true&&allowCustomBlockPlace===true){
        stroke(0, 0, 0);
    }
    
    fill(0, 0, 0, 0);
     
     rect(this.x,this.y,this.w,this.h);
     noStroke();
    
    
    
    };
   
   
   var displayOffRoom = [];
var displayMyRoom=[];

for(var i =0;i<room.length;i++){
    
    noStroke();
    var Roo00mss = new drawRoom(room[i],20,20,0,"");
    
    Roo00mss.draw();

   displayOffRoom[i] = get(0,0,400,400);
   //background(0, 0, 0);
    }   
    
for(var i =0;i<myRooms.length;i++){
    
    noStroke();
    var Roo0o0mss = new drawRoom(myRooms[i],20,20,0,"");
    
    Roo0o0mss.draw();

   displayMyRoom[i] = get(0,0,400,400);
   //background(0, 0, 0);
    }   
   
   var customLevelScreenButton = function(x,y,w,h,texT,functions){
   
   
   stroke(0, 0, 0);
   strokeWeight(1);
   
   fill(171, 171, 171);
   
   if(mouseX>x&&mouseY>y&&mouseX<x+w&&mouseY<y+h&&allowCustomBlockPlace===true){
       fill(145, 145, 145);
       
       if(isClicked){
           functions();
       }
       
   }
   
   rect(x,y,w,h,3);
   
   noStroke();
   
   fill(0, 0, 0);
   textAlign(CENTER,CENTER);
   textSize(15);
   text(texT,x+w/2,y+h/2);
   
   textAlign(LEFT,LEFT);
   textSize(10);
   
   };
   
   //Display Sidebar Blocks
   {
    var block1=new blockPickSidebar(10,70,18,18,Empty,1,0,"");
    var block2=new blockPickSidebar(10,100,18,18,Block,2,0,"");
    var block3=new blockPickSidebar(10,280,18,18,Lava,3,0,"");
    var block4=new blockPickSidebar(10,250,18,18,SpringBlock,5,0,"");
    var block5=new blockPickSidebar(10,340,18,18,Switch,0,0,"");
    var block6=new blockPickSidebar(10,310,18,18,StartPoint,4,0,"");
    var block7=new blockPickSidebar(10,160,18,18,InvisibleBlock,7,999,"");
    var block8=new blockPickSidebar(10,190,18,18,TreadMill,8,0,"<");
    var block9=new blockPickSidebar(10,220,18,18,OneWay,11,0,"RIGHT");
    var block10=new blockPickSidebar(10,130,18,18,IceBlock,10,0,"");
}

    var customLevelScreen = function() {
    
   if (allowBlockUpdate===false){
    customRooms.draw();
    //customsRooms.draw();

    allowInvisibleBlockShow=true;
    
    
    
    
   
   
    for(var i=4;i<400;i+=18){
        strokeWeight(0.5);
        stroke(0, 0, 0);
        line(i,40,i,400);
    }
    
    for(var i=4;i<400;i+=18){
        stroke(0, 0, 0);
        strokeWeight(0.5);
        line(40,i,400,i);
        noStroke();
    }
    
    for(var i=40;i<400;i+=18){
        for(var j=40;j<400;j+=18){
    highlightCustomSquare(i+9,j+9,18,18,color(255, 255, 255));
    
        
        
        }}
    
    strokeWeight(1);
    
    fill(0, 0, 0);
    rect(0,0,400,40);
    rect(0,0,40,400);
    
    fill(92, 92, 92);
    rect(0,0,400,39);
    rect(0,0,39,400);
    
    {
    block1.draw();
    block2.draw();
    block3.draw();
    block4.draw();
    block5.draw();
    block6.draw();
    block7.draw();
    block8.draw();
    block9.draw();
    block10.draw();
    }
    
    customLevelScreenButton(40,5,60,30,"Clear",function(){customRoom=[
        
    [4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
        
        
        ];
        customRooms = new drawRoom(customRoom,18,18,40);
    });
    customLevelScreenButton(130,5,60,30,"Exit",function(){
        
         displayHomeScreen=true;
        //allowCustomLevelPrint=false;
        displayCustomLevelScreen=false;
        allowBlockUpdate=true;
        allowInvisibleBlockShow=false;
        
    });
    customLevelScreenButton(220,5,60,30,"Test",function(){
        keyCode=83;
        
    });
    customLevelScreenButton(310,5,60,30,"Name",function(){
    displayNamingScreen=true;
    });
    
    
    }
    
    else {
        allowInvisibleBlockShow=false;
        //customsRooms.draw();
        //playerMovement();
        
    }
   
    if(keyCode===83&&allowBlockUpdate===false&&allowCustomBlockPlace===true){
        
        customsRooms=new drawRoom(customRoom,20,20,0,customRoomName);
        displayText=true;
        gravity=0.1;
    
        allowBlockUpdate=true;
   
        keyCode=0;
        
        
    }
    
    if(keyCode===69&&allowBlockUpdate===true&&allowCustomBlockPlace===true){
        
        
        keyCode=0;
        displayOffLevel=false;
 

levelCompleted=false;
displayPause=false;
randoComple=random(0,5);
             allowBlockUpdate=false;
    }
    
    
    if(allowBlockUpdate===true){
       // background(0,0,0);
        //
        //allowGravity=true;allowJump=false;allowMovement[1]=true;
       
        customsRooms.draw();
       
         //player.draw();
         
         if(levelCompleted){
             roomCompleted("Get Level Code",function(){
             levelCompleted=false;
            randoComple=random(0,5);
            allowBlockUpdate=false;
            customLevelFormatTeller();
             },"Level Test Completed",function(){displayOffLevel=false;
 

levelCompleted=false;
displayPause=false;
randoComple=random(0,5);
//displayCustomLevelScreen=false;
allowBlockUpdate=false;},"Level Maker");
        }else
        if(!displayPause){
             playerMovement();  
        pauseButton();
       
        }else{
        roomCompleted("Continue",function(){
             levelCompleted=false;
            randoComple=random(0,5);
            displayPause=false;
           // allowBlockUpdate=false;
            //customLevelFormatTeller();
             },"Paused",function(){
             displayOffLevel=false;
 

levelCompleted=false;
displayPause=false;
randoComple=random(0,5);
             allowBlockUpdate=false;
             },"Level Maker");
        }  
        
        //allowGravity=true;
        //player.y+=90;
       
    
    }
    
    if (displayNamingScreen===true){
        allowCustomBlockPlace=false;
        
        keyCode=69;
        
        fill(0,0,0,200);
        rect(0,0,width,height);
        
        fill(0, 0, 0);
        rect(49,49,302,302,5);
        
        fill(71, 71, 71);
        rect(50,50,300,300,5);
        
        fill(0, 0, 0);
        textAlign(CENTER,CENTER);
        textSize(20);
        text("Level Name",200,90);
        fill(0, 0, 0,100);
        
        if(isClicked){
            allowNaming[0]=false;
            allowNaming[1]=false;
        }
        
        if(mouseX>100&&mouseX<300&&mouseY>110&&mouseY<160){
            fill(0,0,0,120);
            if(isClicked){
                allowNaming[0]=true;
            }
        }
        
        rect(100,110,200,50,10);
        
        
        keyPressed=function(){
            
        if (allowNaming[0]===true&&keyCode!==157&&keyCode!==16&&keyCode!==17&&keyCode!==18&&keyCode!==RIGHT&&keyCode!==LEFT&&keyCode!==DOWN&&keyCode!==UP&&keyCode!==8&&customRoomName[0].length<18){
            
            namePrevKey++;
            customRoomName[0].push(key);
        }
        
        if (allowNaming[1]===true&&keyCode!==157&&keyCode!==16&&keyCode!==17&&keyCode!==18&&keyCode!==RIGHT&&keyCode!==LEFT&&keyCode!==DOWN&&keyCode!==UP&&keyCode!==8&&customRoomName[1].length<18){
            
            prevKey++;
            customRoomName[1].push(key);
        }
        
    if (allowNaming[0]===true&&keyCode===BACKSPACE&&customRoomName[0].length>0){
            customRoomName[0].splice(customRoomName[0].length-1);
        }
        
    if (allowNaming[1]===true&&keyCode===BACKSPACE&&customRoomName[1].length>0){
            customRoomName[1].splice(customRoomName[1].length-1);
        }
        
        
        };
        
    var font = createFont("monospace");
    textFont(font);
            fill(0, 0, 0);
            textSize(15);
            textAlign(LEFT,CENTER);
            for(var i=0;i<customRoomName[0].length;i++){
            text(customRoomName[0][i],i*10+110,105,180,50);
            }
            for(var i=0;i<customRoomName[1].length;i++){
            text(customRoomName[1][i],i*10+110,195,180,50);
            }
        
        fill(0, 0, 0);
        textSize(20);
        textAlign(CENTER,CENTER);
        text("Creator",200,180);
        fill(0, 0, 0,100);
        if(mouseX>100&&mouseX<300&&mouseY>200&&mouseY<250){
            fill(0,0,0,120);
          
            if(isClicked){
                allowNaming[1]=true;
            }
        }
        rect(100,200,200,50,10);
        
        
        fill(0, 0, 0, 90);
        if(mouseX>150&&mouseX<250&&mouseY>275&&mouseY<325){
            fill(0,0,0,120);
            if(isClicked){
                displayNamingScreen=false;
                allowCustomBlockPlace=true;
            }
        }
        rect(150,275,100,50,10);

        fill(0, 0, 0);
        textSize(20);
        textAlign(CENTER,CENTER);
        text("Submit",200,300);
        
        
        textAlign(LEFT,CENTER);
        textSize(10);
    }
    
    };

var Size=1;
var SwitchFrame = 0;
var levelPickScene=0;


var drawHomeScreen = function(){

noStroke();
if(levelPickScene===0){
image(displayOffRoom[levelLength],0,0);
}else{image(displayMyRoom[myLevelLength],0,0);}
fill(0,0,0,150);
rect(0,0,400,400);

strokeWeight(2);
stroke(0, 0, 0);
fill(143, 143, 143);
rect(50,25,300,50,9);
noStroke();


textSize(40);
textAlign(CENTER,CENTER);

if(mouseX>50&&mouseX<350&&mouseY>25&&mouseY<75){
     if(isClicked){
        displayOffLevel=true;
            displayHomeScreen=false;
            displayText=true;
            if(levelPickScene===0){
            offLevel=new drawRoom(room[levelLength],20,20,0,names[levelLength][0],names[levelLength][1]);
            }else{
                offLevel=new drawRoom(myRooms[myLevelLength],20,20,0,myRoomNames[myLevelLength][0],myRoomNames[myLevelLength][1]);
            }
    }
   if(!lowGraphics){
if(Size<0){
    SwitchFrame=1;
}

Size-=0.1;
}
else{
    Size=-1;
    SwitchFrame=1;
}
}else{
    if(!lowGraphics){
    Size+=0.1;
    if(Size>0){
    SwitchFrame=0;
}}
else{
    Size=1;
    SwitchFrame=0;
}
}
Size=constrain(Size,-1,1);
 pushMatrix();
translate(200,50);
if(SwitchFrame===0){


scale(Size,1);
fill(214, 214, 214);
text("Factor",1,0);

fill(0, 0, 0);
text("Factor",0,0);

}else{
    scale(-Size,1);
    fill(214, 214, 214);
text("Play",1,0);

fill(0, 0, 0);
text("Play",0,0);
}
popMatrix();
strokeWeight(2);
stroke(0, 0, 0);
fill(143, 143, 143);
if(mouseX>100&&mouseX<300&&mouseY>150&&mouseY<350){

    fill(128, 128, 128);
    if(isClicked){
        displayLevelPick=true;
        displayHomeScreen=false;
    }
}
rect(100,150,200,200,9);
noStroke();


strokeWeight(2);
stroke(0, 0, 0);
fill(143, 143, 143);
if(mouseX>90&&mouseX<310&&mouseY>100&&mouseY<130){
    
    fill(128, 128, 128);
    
     if(isClicked){
        displayHomeScreen=false;
        
        displayCustomLevelScreen=true;
        allowBlockUpdate=false;
        allowCustomBlockPlace=true;
    }
}
quad(70,100,90,130,310,130,330,100);
noStroke();

fill(61, 61, 61);
rect(100,330,200,20);

rect(140,310,40,20);
rect(160,290,40,20);
rect(180,270,20,60);

rect(220,270,20,20);
rect(260,270,20,20);

fill(0,0,0);
textSize(20);
text("Levels",200,175);

text("Level Maker",200,114);


stroke(0, 0, 0);
strokeWeight(9);
line(50,75,100,150);
line(350,75,300,150);
line(300,350,300,150);
line(100,350,100,150);
fill(0,0,0,0);
arc(200,350,200,50,0,180);

fill(255, 0, 0);
//text(mouseX+" : "+mouseY,90,90);
};

    

var scroller = 0;
var scrollerY = 0;
var scrolling = false;

    
    var levelSquare =function(y,Rooom,roomId,namees,ro0o0om){
        this.rooom=Rooom;
        

        
        stroke(0, 0, 0);
        fill(102, 102, 102);
        rect(90,y,225,70);
        
        if(mouseX>90&&mouseX<315&&mouseY>y&&mouseY<y+70&&mouseY>35&&mouseY<350&&!scrolling){
        fill(133, 133, 133,200);
         if(isClicked){
            displayOffLevel=true;
            displayLevelPick=false;
            displayText=true;
            offLevel=new drawRoom(ro0o0om,20,20,0,namees[roomId][0],namees[roomId][1]);
            if(levelPickScene===0){
            levelLength=roomId;}else{
            myLevelLength=roomId;
            }
        }
        }else{
    fill(145, 145, 145, 200);
}



rect(100,y+10,205,50);

fill(102, 102, 102);
        rect(150,y+10,10,50);
        
        noStroke();
        rect(151,y+5,8,60);
pushMatrix();
translate(105,y+15);
scale(0.1);
noStroke();
image(this.rooom,0,0);
fill(0, 0, 0, 0);
stroke(0, 0, 0);
strokeWeight(20);
rect(-10,-10,420,420);
noStroke();
popMatrix();

fill(0, 0, 0);
textAlign(CENTER);
textSize(15);
text(namees[roomId][0],230,y+25);
textSize(12);

text("by",230,y+40);
text(namees[roomId][1],230,y+55);
textAlign(LEFT);
};




var drawLevelPick = function(){
   
   noStroke();
   if(levelPickScene===0){
image(displayOffRoom[levelLength],0,0);
}else{image(displayMyRoom[myLevelLength],0,0);}

    
    


fill(0,0,0,150);
rect(0,0,400,400);

stroke(0, 0, 0);
strokeWeight(2);
fill(170);
rect(50,-10,300,420,5);

noStroke();
fill(150);
rect(74,-10,255,420,5);

fill(90,90,90);

if(levelPickScene===0){
if((room.length)*-100+400>30){
    scrollerY=50;
}else{
scrollerY=map(scroller,0,360,50,((room.length)*-100)+370);
}


for(var i=0;i<room.length;i++){
noStroke();
var y=i*100+scrollerY;
if(y>-30&&y<360){
levelSquare(y,displayOffRoom[i],i,names,room[i]);
}
}
}else{
    if((myRooms.length)*-100+400>30){
    scrollerY=50;
}else{
scrollerY=map(scroller,0,360,50,((myRooms.length)*-100)+370);
}


for(var i=0;i<myRooms.length;i++){
noStroke();
var y=i*100+scrollerY;
if(y>-30&&y<360){
levelSquare(i*100+scrollerY,displayMyRoom[i],i,myRoomNames,myRooms[i]);
}
}
}

scroller=constrain(scroller,0,360);

fill(120, 120, 120, 200);
rect(350,-10,20,420);

fill(125, 125, 125);
rect(350,scroller,20,40);
stroke(74, 74, 74);
line(352,scroller+10,367,scroller+10);
line(352,scroller+20,367,scroller+20);
line(352,scroller+30,367,scroller+30);


if(mouseIsPressed&&mouseX>350&&mouseX<370&&mouseY>scroller&&mouseY<scroller+40&&scroller<361&&scroller>-1){
    scrolling=true;
   // scroller=mouseY-20;
    
}
if(mouseIsPressed&&scrolling===true){
    scroller=mouseY-20;
}

if(isClicked ){
scrolling=false;
}

noStroke();
fill(171, 171, 171);
rect(52,-10,297,50);
rect(52,360,297,50);

stroke(0, 0, 0);
line(72,360,329,360);
line(72,40,329,40);
line(72,40,72,359);
line(330,40,330,359);

fill(143, 143, 143);
if(mouseX>150&&mouseX<250&&mouseY>5&&mouseY<35){
    fill(133, 133, 133);
  if(isClicked){
    displayLevelPick=false;
    displayHomeScreen=true;
    }
}
rect(150,5,100,30,5);

fill(0);
textAlign(CENTER,CENTER);
textSize(20);
text("Back",200,20);

fill(143);
if(mouseX>100&&mouseX<180&&mouseY>365&&mouseY<395){
    fill(133);
   if(isClicked){
        levelPickScene=0;
    }
}else if(levelPickScene===0){
    fill(123);
}
rect(100,365,80,30,5);

fill(143);
if(mouseX>220&&mouseX<300&&mouseY>365&&mouseY<395){
    fill(133);
    if(isClicked){
        levelPickScene=1;
    }
}else if(levelPickScene===1){
    fill(123);
}
rect(220,365,80,30,5);

fill(0, 0, 0);
textSize(14);
text("Levels",140,380);
textSize(9);
text("Collective Levels",260,380);


   };
 

draw= function() {
    background(166, 166, 166);
    if(displayCustomLevelScreen===true){
    customLevelScreen();
    }
    else if(displayHomeScreen===true){
        var font = createFont("sans-serif");
    textFont(font);
        drawHomeScreen();
    }
    else if(displayLevelPick===true){
        
        drawLevelPick();
        
    }
    else if(displayOffLevel===true){
        if(levelPickScene===0){
        noStroke();
        offLevel.draw();
        //displayText=true;
        if(levelCompleted===false&&!displayPause){
        playerMovement();
        pauseButton();
        //levelCompleted=true;
        }else if(displayPause){
        roomCompleted("Continue",function(){ displayText=true;
    displayPause=false;
    levelCompleted=false;
    randoComple=random(0,5);},"Paused",function(){displayOffLevel=false;
 
displayHomeScreen=true;
levelCompleted=false;
displayPause=false;
randoComple=random(0,5);
displayCustomLevelScreen=false;
allowBlockUpdate=false;},"Home Screen");
        }else{
            roomCompleted("Next Level",function(){ displayText=true;
      //      println(levelLength);
    levelLength++;
    if(levelLength>=room.length){
        levelLength=0;
    }
    //println(levelLength);
    offLevel= new drawRoom(room[levelLength],20,20,0,names[levelLength][0],names[levelLength][1]);
    levelCompleted=false;
    randoComple=random(0,5);},"Level Completed",function(){
        levelLength++;
        displayOffLevel=false;
 
displayHomeScreen=true;
levelCompleted=false;
displayPause=false;
randoComple=random(0,5);
displayCustomLevelScreen=false;
allowBlockUpdate=false;
    if(levelLength>=room.length){
        levelLength=0;
    }
    },"Home Screen");
        }
        noStroke();
    }
    else if(levelPickScene===1)
    {
       
        noStroke();
        offLevel.draw();
        //displayText=true;
        if(levelCompleted===false&&!displayPause){
        playerMovement();
        pauseButton();
        //levelCompleted=true;
        }else if(displayPause){
        roomCompleted("Continue",function(){ displayText=true;
    displayPause=false;
    levelCompleted=false;
    randoComple=random(0,5);},"Paused",function(){displayOffLevel=false;
 
displayHomeScreen=true;
levelCompleted=false;
displayPause=false;
randoComple=random(0,5);
displayCustomLevelScreen=false;
allowBlockUpdate=false;},"Home Screen");
        }else{
            roomCompleted("Next Level",function(){ displayText=true;
    myLevelLength++;
    if(myLevelLength>=myRooms.length){
        myLevelLength=0;
    }
    offLevel= new drawRoom(myRooms[myLevelLength],20,20,0,myRoomNames[myLevelLength][0],myRoomNames[myLevelLength][1]);
    levelCompleted=false;
    randoComple=random(0,5);},"Level Completed",function(){displayOffLevel=false;
 
displayHomeScreen=true;
levelCompleted=false;
displayPause=false;
randoComple=random(0,5);
displayCustomLevelScreen=false;
allowBlockUpdate=false;},"Home Screen");
        
        noStroke();
    }}}
       isClicked=false;
       };
