{
{
var dir = 90;//direction of car
var speed = 0;//self explanatory
var sx = 0;//speed on x axis
var sy = 0;//speed on y axis
var cx = 200;//car x coordinate
var cy = 200;//car y coordinate
var move = false;//can it move (not sure if this is being used but I don't remember what I did so it stays)
var tsize = 15;//used for troubleshooting keys
var kip = false;//defunct
var kisp = false;//defunct
var keys = [];//part of the system I nabbed from, "i saw her standing there", by Paxixx
var mdir = 90;//direction of momentum
var mntm = 0;//how much momentum
var md = false;//momentum based drift switch
var dmx = [];//
var dmy = [];//
var dmd = [];//
var dmt = 0;//
/**var gx = random(50,350);
var gy = random(50,350);
var gt = 0;
var gc = 0;**/
var se = 1;//
var de = 1;//
var te = 1;//
var lvlw = 8;//
var lvlh = 8;//
var ts = 100;
var lvl1 = [2,2,2,2,2,2,2,2,
            2,0,0,0,0,0,0,2,
            2,0,0,1,1,0,0,2,
            2,0,1,1,1,1,0,2,
            2,0,1,1,1,1,0,2,
            2,0,0,1,1,0,0,2,
            2,0,0,0,0,0,0,2,
            2,2,2,2,2,2,2,2];
var tdet = "";}//                            variables
var tile = function(x,y,t){
    if(cx>x && cx<=x+ts && cy>y && cy<=y+ts){
        this.co = true;
    }else{
        this.co = false;
    }
    noStroke();
    if(t === 0){
    fill(97, 97, 97);
    if(this.co){
        se = 1;
        de = 1;
        te = 1;
        tdet = "Platform";
    }
    }else if(t === 1){
    if(this.co){
        se = 1;
        de = 1.2;
        te = 0.8;
        tdet = "Dirt";
    }
    fill(171, 86, 0);
    }else if(t === 2){
    fill(48, 176, 39);
    if(this.co){
        se = 0.5;
        de = 1.2;
        te = 0.7;
        tdet = "Grass";
    }
    
    }
    if(cx < 0 || cx > lvlw*ts || cy < 0 || cy > lvlh*ts){
        se = 0.5;
        de = 0.5;
        te = 1;
        tdet = "Void";
        }
    
    
    
    
    
    rect(x-0.5,y-0.5,ts+1,ts+1);
    };// tile
var car = function(x,y,r,s){
    pushMatrix();
    translate(x,y);
    rotate(r);
    noStroke();
    fill(133, 133, 133);
    rect(-5,-10,10,20,3);
    fill(0, 0, 0);
    rect(-7,-12,3,5,0);
    rect(-7,7,3,5,0);
    rect(4,-12,3,5,0);
    rect(4,7,3,5,0);
    popMatrix();
    };//car
draw = function(){
    background(255, 255, 255);
    textSize(13);
    pushMatrix();
    translate(200-cx,200-cy);
    {
        if(keyIsPressed){
            kisp = true;
        }else if(!keyIsPressed){
            kisp = false;
        }
        keyPressed = function(){
            keys[keyCode] = true;
        };
        keyReleased = function(){
            keys[keyCode] = false;
        };
        if((keys[65] || keys[83] || keys[87] || keys[68] || keys[32]) === true){
            tsize = 20;
        }else{
            tsize = 10;
        }
        if(keys[87]){
            speed += 0.1;
        }else if(keys[83]){
            if(speed > 0){
                speed -= 0.15;
            }else if(speed <= 0){
            speed-=0.05;
            }
        }
        if(keys[32]){
            if(abs(dir-mdir)>10 && abs(speed)*10 > 25){
                speed += 0.025*(0-speed);
                md = true;
            }else{
                speed += 0.1*(0-speed);
                md = false;
            }
        }
        if(!(abs(dir-mdir)>10 && abs(speed)*10 > 25) && md){
        md = false;
        }
        if(keys[68]){
        dir+=2*min(2,abs(speed))*te;
        }else if(keys[65]){
        dir-=2*min(2,abs(speed))*te;
    }
        {if(md || (tdet === "Grass"&& round(speed*10)>4) || (tdet === "Dirt" && round(speed*10) > 30)){
    sx = sin(dir)*speed + sin(mdir)*mntm*se;
    sy = -cos(dir)*speed + -cos(mdir)*mntm*se;
    
    
    dmt++;
    
    
        }else if(!md){
    sx = sin(dir)*speed*se;
    sy = -cos(dir)*speed*se;
    dmt += 0;
    }}
    }//messy code that performs most essential functions  
    {    
        speed += 0.013*(0-speed)/se;
        mntm = (speed/4)*de;
        mdir+=(dir-mdir)*0.1^abs(mntm);
        cx+=sx;
        cy+=sy;
        if(md){
        dir = dir - (mdir-dir)/45;
        }else{
        dir = dir;
    }
    }//hamburger of movement functions
    {    
    constrain(cx,0,400);
    constrain(cy,0,400);
    {
        /**
    if(cx >= 390){
        cx = 389.9;
        sx = 0;
        speed = 0;
        move = false;
    }//Detects
    if(cx <= 10){
        cx = 10.1;
        sx = 0;
        speed = 0;
        move = false;
    }//Wall
    if(cy >= 390){
        cy = 389.9;
        sy = 0;
        speed = 0;
        move = false;
    }//Collisions
    if(cy <= 10){
        cy = 10.1;
        sy = 0;
        speed = 0;
        move = false;
    }//(literally)
    **///currently defunct
    }//open to undertand the secret of the universe
    fill(0, 0, 0);
    {
        text(round(cx)+", "+round(cy)+"\n"+round(speed*10) + ", " + round(mntm*10) + ", " + round(dir-mdir) + ", " + tdet + "\n\nWASD for driving, SPACEBAR for brake (can also initiate a drift).\nThe green circle is a goal. Collect as many as fast as you\ncan and post your high score.",20,20);
    }
    fill(0, 3, 168);
    ellipse(10,40,tsize,tsize);
    //text(keys.length,20,28);//finds keyCode numbers
    pushMatrix();
    stroke(0, 0, 0);
    translate(cx,cy);
    rotate(mdir);
    line(0,0,0,-mntm*20);
    popMatrix();
    }//debug and other stuff i dont remember why its important
    if(dmt > 600){
        dmt = 0;
    }//part of the drift mechanism
    for(var i = 0; i < lvlh; i++){
        for(var j = 0; j < lvlw; j++){
            tile(i*ts,j*ts,lvl1[i+j*lvlh]);
        }
    }//tile function
    for(var i = 0; i < 200; i++){
        if(dmt === i * 3){
            dmx[i] = cx;
            dmy[i] = cy;
            dmd[i] = dir;
        }
        strokeWeight(3);
        stroke(0,0,0,40);
        if(dist(dmx[i],dmy[i],dmx[i-1],dmy[i-1]) < 50){
            {
                    line(dmx[i]+(5.5*cos(dmd[i])),dmy[i]+(5.5*sin(dmd[i])),dmx[i-1]+(5.5*cos(dmd[i-1])),dmy[i-1]+(5.5*sin(dmd[i-1])));
                    line(dmx[i]-(5.5*cos(dmd[i])),dmy[i]-(5.5*sin(dmd[i])),dmx[i-1]-(5.5*cos(dmd[i-1])),dmy[i-1]-(5.5*sin(dmd[i-1])));
                }
        }
    }//drift mark function
    {
        popMatrix();
        fill(0, 0, 0);
        text(round(cx)+", "+round(cy)+"\n"+round(speed*10) + ", " + round(mntm*10) + ", " + round(dir-mdir) + ", " + tdet + "\n\nWASD for driving, SPACEBAR for brake (can also initiate a drift).",20,20);
        fill(0, 3, 168);
        ellipse(10,40,tsize,tsize);
    }//debug and other text
    car(200,200,dir+(dir-mdir)/5,0);
};//          the meat of the code
}//code