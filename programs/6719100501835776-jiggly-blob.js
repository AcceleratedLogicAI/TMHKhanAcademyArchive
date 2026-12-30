/** 

WASD to move but S doesn't do anything


if you touch the ceiling you win (its easy if you know how to do it)

The blob is a bunch of points that are connected to both their neighbors using a spring force. Then, a pressure force is applied on each point in a direction going away from it's neighbors. I also used the normalized dot product of the direction and the direction to the center. This finds out if the direction is going towards the center. If so, then reverse the direction, preventing the blob 'deflating' if you press it against a wall. The strength of the pressure force is calculated by the volume of the blob. The method I used to appoximate the volume of the blob is pretty weird but works. I don't know if it is an already exsisting method, since I didn't properly find a way to calculate the volume of a oval-like blob. I just calculated the average position of the blob, by going through all the points. Then, I went though all the points and got the average distance of all the points. After, I used the area of a circle formula, pi*r^2.


the top number on the screen if the frame rate and the second is the pressure force. The pressure force is proportional to the volume of the blob

**/

var points=[];

var radius=1;
var detail=20;
var x=300;
var y=300;
var col=color(random(255),random(255),random(255),random(90,255));

for(var i=0;i<360;i+=360/detail){
    
    points.push({
        
        pos:new PVector(radius*cos(i)+x,radius*sin(i)+y),
        vel:new PVector(),
        acc:new PVector(),
    });
}

var avgPos=new PVector();
var avgVolume=PI*radius*radius;
var avgDist=0;
var dt=1;
var pm=millis();
var f,d,rl,s,j,n,p1,p2,pressure,win;
rl=sin(360/detail)*radius;
var movement=new PVector();
var keys={};
var canJump=0;
var win=false;

keyPressed=function(){
    
    keys[key.toString().toLowerCase()]=true;
};

keyReleased=function(){
    
    keys[key.toString().toLowerCase()]=false;
};

draw= function() {
    
    movement.x*=0.9;
    
    if(movement.y<0.7){
        
        movement.y+=0.1;
    }
    
    if(keys.a){
        
        movement.add(-0.2,0);
    }
    
    if(keys.d){
        
        movement.add(0.2,0);
    }
    
    if(keys.w && canJump>=2){
        
        movement.add(0,-0.4);
        canJump=0;
    }
    
    avgPos.mult(0);
    avgDist=0;
    background(64, 194, 157);
    dt=(millis()-pm)*0.5;
    dt=4;
    
    for(var i in points){
        
        avgPos.add(points[i].pos);
    }
    
    avgPos.div(points.length);
    
    for(var i in points){
        
        avgDist+=dist(points[i].pos.x,points[i].pos.y,avgPos.x,avgPos.y);
        
    }
    
    avgDist/=points.length;
    avgVolume=PI*sq(avgDist);
    avgVolume=avgDist;
    fill(col);
    beginShape();


    for(var i=0;i<points.length;i++){
        
        // points[i].vel.add(0,0.3);
        stroke(255);
        strokeWeight(4);
        
        for(var _j=-1;_j<2;_j+=2){
            
            j=_j+i;
            
            if(j===-1){
                
                j=points.length-1;
                
            } else if(j===points.length){
                
                j=0;
            }
            
            if(_j===-1){
                
                p1=new PVector(points[j].pos.x,points[j].pos.y);
            }
            
            if(_j===1){
                
                p2=new PVector(points[j].pos.x,points[j].pos.y);
            }
            
            f=PVector.sub(points[i].pos,points[j].pos);
            d=f.mag();
            s=d-rl;
            f.normalize();
            f.mult(s);
            f=PVector.div(f,-2);
            points[i].acc.add(f);
            line(points[i].pos.x,points[i].pos.y,points[j].pos.x,points[j].pos.y);
            
        }
        
        var towardsCenter=PVector.sub(points[i].pos,avgPos);
        towardsCenter.normalize();
        var p=new PVector(points[i].pos.x,points[i].pos.y);
        var f1=PVector.sub(p,p1);
        var f2=PVector.sub(p,p2);
        f1.normalize();
        f2.normalize();
        var vel=PVector.add(f1,f2);
        vel.normalize();
        if(vel.dot(towardsCenter)<0){
            
            vel.mult(-1);
        }
        
        pressure=(630)/(avgVolume);
        vel.mult(pressure);

        points[i].vel.add(points[i].acc);
        
        points[i].vel.add(movement);
        points[i].vel.add(vel);
        points[i].vel.mult(0.15);
        
        points[i].vel.mult(dt);
        points[i].pos.add(points[i].vel);
        points[i].acc.mult(0);
        
        if(points[i].pos.y>=585){
            
            canJump++;
        }
        
        if(points[i].pos.y<=0 && frameCount>150){
            
            win=true;
        }
        
        points[i].pos.x=constrain(points[i].pos.x,10,590);
        points[i].pos.y=constrain(points[i].pos.y,0,585);
        vertex(points[i].pos.x,points[i].pos.y);
        
    }
    
    endShape(CLOSE);
    
    fill(0);
    textSize(12);
    text(this.__frameRate+'\n\n'+pressure,20,20);
    pm=millis();
    
    if(win){
        
        textSize(25);
        text('you win yay',240,200);
    }
    
    if(keys.y){
        
        Program.restart();
        background(255);
    }
};

