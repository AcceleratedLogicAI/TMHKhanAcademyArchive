//{
/**
 * level 8 might be a little hard because there are many spikes.so do level 8 carefully.
 * @IMPORTANT
 * FULL CREDIT to Liam K. for blocks, collisions,
 * player, and platformer engine.
 *
 * @LINK: 
 * https://khanacademy.org/cs/i/4978980719378432
 *
**/
/**
like this? Subscribe here:
https://www.khanacademy.org/computer-programming/my-sub-page/4510064209510400

@credits
Liam K. [Frøຮτΐɴe] 'Platformer Tutorial'
https://www.khanacademy.org/computer-programming/platformer-tutorial/4978980719378432

--------------------------------------------------------------
Coming out on October 15th or sooner!Released!
My second platformer game!



--------------------------------------------------------------
@How
*Arrow keys to move
* don't touch the lava or spikes or you have to restart the level!
* The goal of each level is to reach the portal!(The purple circle in each level)
* Some text will apear at the bottom of the screen when you finished the game!
* -----------------------------------------------------------

 @other
 all levels are possible.
try to get less than 1 deaths

 Type in the tips and thanks how many seconds you beat the game in.So I can add you to the leaderboard
@leaderboard
1st place:
2nd place:
3rd place:
4th place:
5th place:
6th place:
7th place: 
8th place:
9th place:
10th place:





**/


//scenes {
var start = function() {
noStroke();
background(0, 166, 255);
for(var i = 6;i < 627;i+=50) {
    fill(81, 230, 43);
ellipse(i,252,75,75);
}
rect(0,278,700,400);
fill(255, 221, 0);
ellipse(65,85,100,100);
fill(0,0,0);
textSize(41);
text("The Tree Game",198,100);
textSize(15);
text("~ A Platformer Game ~",238,126);

fill(255, 132, 0);
rect(133,266,22,117);
fill(0, 255, 68);
ellipse(80,248,75,75);
ellipse(138,248,75,75);
ellipse(193,248,75,75);
ellipse(115,194,75,75);
ellipse(171,194,75,75);

};
var win = function() {
background(0, 0, 0);
textSize(24);
fill(255, 191, 0);
text("You Won!\nDon't forget to sub and play the next game\nI make!\n\n\n\n\n\n\nDecided to sub?The\nlink is in line 9 of the code!",100,100);
image(getImage("avatars/avatar-team"),206,191);
};
var keys = [];
//}


//player and collisions {
var rectRect = function(x1,y1,w1,h1,x2,y2,w2,h2){
    return(x1 + w1 > x2 && y1 + h1 > y2 && x1 < x2 + w2 && y1 < y2 + h2);    
};
var Player = function(x,y){
    this.x = x;
    this.y = y;
    this.w = 16;
    this.h = 16;
    
    this.xv = 0;
    this.yv = 0;
    this.grav = 0.32;
    
    this.canJump = false;
};
Player.prototype.draw = function() {
    fill(255, 0, 0);
    noStroke();
    rect(this.x,this.y,this.w,this.h);
    fill(0);
    ellipse(this.x+5,this.y+7,4,4);
    ellipse(this.x+11,this.y+7,4,4);
    
};
Player.prototype.move = function(){
    this.px = this.x;
    this.py = this.y;
    this.y += this.yv;
    this.yv += this.grav;
    
    
    this.x += this.xv;
    this.xv = 0;
    if(keys[LEFT]){
        this.xv = -3;   
    }
    if(keys[RIGHT]){
        this.xv = 3;   
    }
    //Ignore above, we didnt change anything.
    if(keys[UP]&&this.canJump){
        this.yv = -7;
        this.canJump = false;
    }
};
Player.prototype.collide = function(obj){
    if(obj.checkColl(this)){
        if(this.py <= obj.y - this.h) {
            this.y = obj.y - this.h;    
            this.canJump = true;
            this.yv=0;
        }
        else if(this.px >= obj.x + obj.w) {
            this.x = obj.x+obj.w;
            this.xv = 0;
        }
        else if(this.px  <= obj.x- this.w) {
            this.x = obj.x-this.w;
            this.xv = 0;
        }
        else if(this.py >= obj.y + obj.h){
            this.y = this.py;
            this.yv = -this.yv;
        }  
    }
};
var player = new Player(200,200);
//}


// level stuff {
var blocks = [];
var Block = function(x,y,type){
    this.x = x;
    this.y = y;
    this.w = 20;
    this.h = 20;
    
    this.type = type;
};
Block.prototype.checkColl = function(obj){
    return(rectRect(this.x,this.y,this.w,this.h,obj.x,obj.y,obj.w,obj.h));
};
Block.prototype.display = function() {
    switch(this.type){
        case 'block':
            fill(0);
            rect(this.x,this.y,this.w,this.h);
        break;
        case 'portal':
            fill(187, 0, 255);
            ellipse(this.x+10,this.y+10,20,20);
        break;
        case 'lava':
            fill(random(100, 255),0,0);
            rect(this.x,this.y,this.w,this.h);
        break;
        case 'spike':
            fill(125, 125, 125);
            triangle(this.x, this.y + this.h, this.x + this.w, this.y + this.h, this.x + this.w/2, this.y);
        break;
    }
};
var level = 0;
var levels = [

    [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b  P                         b',
        'b                      @  bbbb',
        'bbbbbbbbbbbssssbbbbbbbbbbbbbbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        //level 1
        
    ],
   [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                            b',
        'b                            b',
        'b                       @    b',
        'b                      bb    b',
        'b                            b',
        'b                  b         b',
        'b                            b',
        'b                  bbbb      b',
        'b                            b',
        'b          ss                b',
        'b          bbbbbbbb          b',
        'b       P              bbbbbbb',
        'b                           bb',
        'b                            b',
        'b                  bb     bbbb',
        'b                            b',
        'b                          bbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        //level 2
       ],
        [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b s @   s                    b',
        'bbbbbbbbbb                   b',
        'b                            b',
        'b       bbbb                 b',
        'b                            b',
        'bbbbb         bbbbbbb        b',
        'b                            b',
        'b           b                b',
        'bP                           b',
        'bbbbbbssbssbbbbbbsssbbbbbssbbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        // level 3
       ],
        [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                           @b',
        'b                        bbbbb',
        'b                           bb',
        'b                            b',
        'b                  bbbb     bb',
        'b                            b',
        'b                          bbb',
        'bP                           b',
        'b                          bbb',
        'b                            b',
        'b                          bbb',
        'b                            b',
        'bbb   bbbbbbbbb    bbb bbbbbbb',
        'bllllllllllllllllllllllllllllb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        //level 4
       ], 
       [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                           @b',
        'b                            b',
        'b                           bb',
        'b                      bb    b',
        'b                            b',
        'b                    b       b',
        'b                      bbbb  b',
        'b                    bb      b',
        'b                 s          b',
        'bP               bbbbb       b',
        'b             b              b',
        'b          b                 b',
        'b        b                   b',
        'b       b                    b',
        'b      b                     b',
        'b     b                      b',
        'b    b b                     b',
        'b   bbsssssssssssssssssssssssb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        //level 5
       ],
        [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b@   s     s   ssss          b',
        'bbbbbbbbbbbbbbbbbbbb         b',
        'bP                           b',
        'b                        b   b',
        'b                         b  b',
        'b                        bb  b',
        'b                      bbbbbsb',
        'bbbbllllbbbllllbbbllllbbblllbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        // level 6 (challenge level/bonus harder!)
       ],
        [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b             @              b',
        'b          bbbb              b',
        'b                            b',
        'b                           sb',
        'b                   bbbbbbbbbb',
        'b                  bbbbbbbbbbb',
        'b              bbbbbbbbbbbbbbb',
        'b          bbbbbbbbbbbbbbbbbbb',
        'b       bbbbbbbbbbbbbbbbbbbbbb',
        'bP     bbbbbbbbbbbbbbbbbbbbbbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        
        //level 7
       ],
        [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                           @b',
        'bP                           b',
        'bbsbsbsbsbsbsbsbsbsbsbsbsbsbsb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        //level 8
       ],
      
       //level 9
[
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                           Pb',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b          bbbbbbbbbbbbbbbbbbb',
        'b          bbbbbbbbbbbbbbbbbbb',
        'b          bbbbbbbbbbbbbbbbbbb',
        'b           bbbbbbbbbbbbbbbbbb',
        'b            bbbbbbbbbbbbbbbbb',
        'b            bbbbbbbbbbbbbbbbb',
        'b             bbbbbbbbbbbbbbbb',
        'b                            b',
        'b                          bbb',
        'b                           @b',
        'blllllllllllbbbbbbbbbbbbbbbbbb',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        //level 10
   ],     
        [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b       P                    b',
        'b       b       bbb    bbbb  b',
        'blllllllllllllllllllllllllll@b',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        //level 11
            
            ],
            [
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'b                            b',
        'bP         s                @b',
        'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        //level 12(final level!)
            
            ],

];
var drawLevel = function(){
    blocks = [];
    for(var i = 0; i < levels[level].length;i++){    
        for(var j = 0; j < levels[level][i].length;j++){
            switch(levels[level][i][j]){
                case 'b':
                    blocks.push(new Block(j*20,i*20,'block'));
                break;
                //New Code
                case 'P':
                    player.x = j*20;
                    player.y = i*20;
                break;
                case '@':
                    blocks.push(new Block(j*20,i*20,'portal'));
                break;
                case 'l':
                    blocks.push(new Block(j*20,i*20,'lava'));
                break;
                case 's':
                    blocks.push(new Block(j*20,i*20,'spike'));
                break;
                
                
            }
        }
    }
};
drawLevel();//}


//drawing stuff {
draw = function(){
    background(255,255,255);
    player.draw();
    player.move();
    for(var i = 0; i < blocks.length; i ++){
        blocks[i].display();
        if(blocks[i].type === 'block'){
            player.collide(blocks[i]);
        }
        if(blocks[i].checkColl(player)){
            switch(blocks[i].type){
                case 'portal':
                if(level < levels.length-1){
                        level ++;
                        drawLevel();
                    }
                    else{
                        println('You won!Be sure to check out the next game!I will update this program when it comes out!Also please sub!\n\nhttps://www.khanacademy.org/computer-programming/my-sub-page/4510064209510400');
                        win();
                        noLoop();
                    }
                break;
                case 'lava':
                    drawLevel();
                break;
                case 'spike':
                    drawLevel();
                break;
            }
        }
    }
};
//}


// keys {
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};

//}
//}