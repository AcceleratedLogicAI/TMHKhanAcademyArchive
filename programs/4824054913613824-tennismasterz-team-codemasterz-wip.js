//stuff{

var scene=0;

var im=get();

var keys=[];
var Keys=[];

keyPressed=function(){
    keys[keyCode]=true;
    Keys[keyCode]=true;
};
keyReleased=function(){
    keys[keyCode]=false;
    Keys[keyCode]=false;
};

var mouseIn=false;

var clicked=false;

mouseClicked=function(){
    clicked=true;
};

mouseOut=function(){
    noLoop();
};
mouseOver=function(){
    loop();
};

noStroke();
noFill();
background(0);
textAlign(CENTER,CENTER);
rectMode(CENTER);
imageMode(CENTER);
frameCount=0;

//}

function racket(xPos, yPos, Scale, Rot){
    
    // First and foremost, za setup :D
    
    pushMatrix();
    
    translate(xPos, yPos);
    
    rotate(Rot);
    
    scale(Scale);
    
    // Let's start with the handle, shall we? {
    
    // uGly StRoKe BeGoNe
    
    noStroke();
    
    fill(0);
    
    pushMatrix();
    
    rotate(30);
    
    rect(168, 166, 16, 236, 20);
    
    // The mesh grip players have on rackets lol
    
    fill(255, 255, 255);
    
    rect(162, 228, 27, 90, 20);
    
    popMatrix();
    
//}

    // The part of the racket that looks like a fly swatter 
    {
    
    // Base
    {
    noFill();
    
    stroke(255, 0, 0);
    
    strokeWeight(10);
    
    pushMatrix();
    
    rotate(30);
    
    ellipse(172, 54, 156, 229);
    
    popMatrix();
    }
    
    // Netting
    {
    pushMatrix();
    
    rotate(30);
    
    stroke(255, 255, 255);
    
    strokeWeight(3.4);
    
    line(240, 90, 105, 90);
    
    line(242, 65, 101, 65);
    
    line(242, 42, 102, 42);
    
    line(239, 19, 105, 19);
    
    line(234, -3, 113, -3);
    
    line(230, 115, 114, 115);
    
    line(216, 138, 128, 138);
    
    line(127, 136, 134, -38);
    
    line(158, -51, 145, 153);
    
    line(182, -53, 168, 161);
    
    line(202, -43, 189, 158);
    
    line(221, -25, 208, 147);
    
    line(235, 2, 225, 124);
    
    line(116, -12, 113, 114);
    
    line(123, -24, 222, -24);
    
    line(138,-41,207,-41);
    
    popMatrix();
    }
    
}
    
    popMatrix();
    
}

function home(){
    background(5, 5, 5);
    
    fill(240, 211, 19);
    textSize(75);
    textAlign(CENTER,CENTER);
    text("TennisMasterZ!",width/2,height/6);
    
    racket(width/2, height/2-height/4, height/600, 0);
    racket(0, height/2+height/4, height/600, -80);
    fill(255, 0, 0);
    noStroke();
    ellipse(width/3,height/3,(width+height)/30,(width+height)/30);
    
    
    strokeWeight(5);
    fill(0);
    stroke(255);
    rect(width/2,height/2,width/2,height/6,20);
    fill(255, 0, 0);
    text("PLAY",width/2,height/2);
    
    if(mouseX>width/2-width/4&&mouseX<width/2+width/4&&mouseY>height/2-height/12&&mouseY<height/2+height/12){
        mouseIn=((frameCount*frameCount/10)<600)?null:true;
        if((frameCount*frameCount/10)>=600&&mouseIsPressed){
            scene=2;
        }
    }
    
    image(im,width/2,height/2+frameCount*frameCount/10);
}

var points=[0,0];

function ball(){
    this.x=width/2;
    this.y=height/2;
    this.z=60;
    this.xspd=random(-width/600,width/600);
    this.yspd=random(-width/120,width/120);
    this.zspd=0;
}

ball.prototype.ground=function(){
 if(this.y<height/2){
        
        if(
            this.x>width/2-height/3&&
            this.x<width/2+height/3&&
            this.y>height/6
        ){
            points[1]++;
        }
        else{
            points[0]++;
        }
    }
    else{
        
        if(
            this.x>width/2-height/3&&
            this.x<width/2+height/3&&
            this.y>height/6
        ){
            points[0]++;
        }
        else{
            points[1]++;
        }
    }
    
    this.x=width/2;
    this.y=height/2;
    this.z=60;
    this.xspd=random(-width/600,width/600);
    this.yspd=random(-width/120,width/120);
    this.zspd=0;
};

ball.prototype.net=function(){
    if(this.yspd<0&&this.y<height/2&&this.y>height/2-10){
        points[0]++;
        this.x=width/2;

        this.y=height/2;        this.z=60;
        this.xspd=random(-width/600,width/600);
        this.yspd=random(-width/120,width/120);
        this.zspd=0;
    }
    if(this.yspd>0&&this.y>height/2&&this.y<height/2+10){
        points[1]++;
        this.x=width/2;
        this.y=height/2;
        this.z=60;
        this.xspd=random(-width/600,width/600);
        this.yspd=random(-width/120,width/120);
        this.zspd=0;
    }
};

ball.prototype.all=function(){
    this.xspd/=1.1;
    this.yspd/=1.1;
    this.zspd/=1.1;
    this.zspd-=0.1;
    
    this.x+=this.xspd;
    this.y+=this.yspd;
    this.z+=this.zspd;
    if(this.z<=0){
        this.ground();
    }
    if(this.z<50){
        this.net();
    }
    
    fill(255, 0, 0,this.z*50);
    noStroke();
    ellipse(
        this.x-(mouseX-width/2)*this.z/500,
        this.y-(mouseY-height/2)*this.z/500,
        this.z/2+25,
        this.z/2+25
    );
};

var B=new ball();

function pPaddle(constrains,keys){
    this.x=width/2;
    this.y=lerp(constrains[2],constrains[3],0.5);
    this.z=0;
    this.xspd=0;
    this.yspd=0;
    this.zspd=0;
    this.con=constrains;
    this.keys=keys;
}

pPaddle.prototype.doAllMoves=function(){
    if(keys[this.keys[0]]){
        this.xspd--;
    }
    if(keys[this.keys[1]]){
        this.yspd++;
    }
    if(keys[this.keys[2]]){
        this.yspd--;
    }
    if(keys[this.keys[3]]){
        this.xspd++;
    }
    if(keys[this.keys[4]]&&this.on){
        this.zspd=11;
    }
    
    this.x+=this.xspd;
    this.y+=this.yspd;
    this.z+=this.zspd;
    this.x=constrain(this.x,this.con[0],this.con[1]);
    this.y=constrain(this.y,this.con[2],this.con[3]);
    
    this.xspd/=1.2;
    this.yspd/=1.2;
    this.zspd/=1.1;
    this.zspd-=0.5;
    this.on=false;
    if(this.z<=0){
        this.z=0;
        this.on=true;
    }
};

pPaddle.prototype.collide=function(){
    if(dist(this.x,this.y,this.z,B.x,B.y,B.z)<30){
        B.xspd*=-2;
        B.yspd*=-2;
        B.zspd*=-1;
        B.xspd+=this.xspd;
        B.yspd+=this.yspd;
        B.zspd+=this.zspd;
        B.all();
        this.collide();
    }
};

pPaddle.prototype.all=function(){
    this.doAllMoves();
    this.collide();
    racket(
        this.x-(mouseX-width/2)*this.z/400-width/20,
        this.y-(mouseY-height/2)*this.z/400-height/20,
        this.z/1000+0.25,
        0
    );
};

var player1=new pPaddle([
    width/2-height/3,
    width/2+height/3,
    height/2+height/20,
    height/6*5
],[LEFT,DOWN,UP,RIGHT,17]);

var player2=new pPaddle([
    width/2-height/3,
    width/2+height/3,
    height/6,
    height/2-height/20
],[65,83,87,68,32]);

function game(){
    //background{
    strokeWeight(5);
    
    stroke(255);
    noFill();
    line(
        width/2-height/3,0,
        width/2-height/3,height
    );
    line(
        width/2+height/3,0,
        width/2+height/3,height
    );
    line(
        width/2-height/3,height/6,
        width/2+height/3,height/6
    );
    line(
        width/2-height/3,height/2+height/3,
        width/2+height/3,height/2+height/3
    );
    line(
        width/2,height/6,
        width/2,height/2+height/3
    );
    
    quad(
        width/2-height/3,
        height/2,
        width/2+height/3,
        height/2,
        width/2+height/3-(mouseX-width/2)/10,
        height/2-(mouseY-height/2)/10,
        width/2-height/3-(mouseX-width/2)/10,
        height/2-(mouseY-height/2)/10
    );
    
    quad(
        width/2+height/3,
        height/2,
        width/2-height/3,
        height/2,
        width/2+height/3-(mouseX-width/2)/10,
        height/2-(mouseY-height/2)/10,
        width/2-height/3-(mouseX-width/2)/10,
        height/2-(mouseY-height/2)/10
    );
    
    
    //}
    
    B.all();
    
    player1.all();
    player2.all();
    
    fill(0, 0, 255);
    text(points[0],width/8*7,height/2-height/5);
    text(points[1],width/8*7,height/2+height/5);
    
}

var scenes=[home,game];

draw= function() {
    scenes[scene]();
    if(!keyIsPressed){
        keys=[];
    }
    Keys=[];
    clicked=false;
    switch (mouseIn){
        
        case true:
            cursor("pointer");
        break;
        
        case false:
            cursor("default");
        break;
        
        case null:
            cursor("not-allowed");
        break;
        
        case undefined:
            cursor("none");
        break;
        
    }
    mouseIn=false;
};
