{
var ran =0;
textFont(createFont("fantasy"),20);
var game={
tileOpacity:100,
tileLoad:5,
players:1
};
var factions=[
0,//0 is alive
0,//1 capital x
0,//2 capital y
0,//3 money
0,//4 population
0,//5 territory
0,//6
0,//7
0,//8
0,//9
0,//10
0,//11
0,//12
0,//13
0,//14
0,//15
0,//16
0,//17
0,//18
0,//19
0,//20
];
var structures=[
0,//0 
0,//1 
0,//2 
0,//3 
0,//4 
0,//5 
0,//6
0,//7
0,//8
0,//9
0,//10
0,//11
0,//12
0,//13
0,//14
0,//15
0,//16
0,//17
0,//18
0,//19
0,//20
];
//100-400-buildings
/*
100 type 0=none 1=village 2=town 3=fort 4=farm 5=mine 6=
101 x
102 y
103 level
104 hp/damage
105 
106
107
108
109
110
*/
for(var i=1000;i<11000;i+=1000){
    factions[0+i]=1;
    factions[3+i]=10000;
    factions[1+i]=round(random(0,30))*20-10;
    factions[2+i]=round(random(3,30))*20-10;
}
//buildings
for(var i=1000;i<11000;i+=1000){
    for(var j=0;j<300;j+=10){
        factions[100+i+j]=round(random(0,0.6));
        factions[101+i+j]=factions[1+i]+round(random(-5,5))*20;
        factions[102+i+j]=factions[2+i]+round(random(-5,5))*20;
    }
        factions[100+i]=1;
        factions[101+i]=factions[1+i];
        factions[102+i]=factions[2+i];
}
factions[1000]=1;
factions[2000]=1;

var grid=[
0,//0 owner
0,//1 x
0,//2 y
0,//3 unit on tile
0,//4 building
0,//5 resource
0,//6 resource fertility
0,//7 unit men
0,//8 building num
0,//9 occupied
];
for(var j=10;j<9010;j+=10){
    grid[0+j]=1;
    grid[8+j]=0;
    grid[9+j]=0;
}
    //set x and y
    for(var i=0;i<31;i+=1){
    for(var j=10+(300*i);j<310+(300*i);j+=10){
            grid[1+j]=j*2-(600*i);
            grid[2+j]=80+20*i;
    }}
    

var groundPos=[];
for(var i=0;i<500;i+=1){
    groundPos[i]=random(-400,1000);
}
var frameLoad=0;
var decat=true;
var clickDelay=0;
var starting=0;
var scene="mainMap";
var clicked=false;
var keys=[];
var typed=false;
}
{
var groundVisImg;
var groundVis=function(x,y){
        translate(x+300,y+300);
    scale(1);
    noStroke();
    background(0,0,0,0);
        for(var i=0;i<2500;i++){
            fill(71+random(-20,30), 71+random(-20,30), 71+random(-20,30),random(2,28));
           ellipse(random(-300,300),random(-300,300),random(0,10),random(0,10)); 
        }
        groundVisImg = get(0,0,600,600);
    };    
var button=function(x,y,width,height){
    if(clicked&&mouseX>x&&mouseY>y&&mouseX<x+width&&mouseY<y+height){
        return true;
        
    }
    else{
        return false;
    }

};
var faction1color=function(opacity){fill(0, 0, 255,opacity);};
var faction2color=function(opacity){fill(255, 0, 0,opacity);};
var faction3color=function(opacity){fill(0, 255, 51,opacity);};
var faction4color=function(opacity){fill(255, 0, 255,opacity);};
var faction5color=function(opacity){fill(255, 162, 0,opacity);};
var faction6color=function(opacity){fill(229, 245, 5,opacity);};
var faction7color=function(opacity){fill(255, 255, 255,opacity);};
var faction8color=function(opacity){fill(153, 153, 153,opacity);};
var faction9color=function(opacity){fill(0, 0, 0,opacity);};
var faction10color=function(opacity){fill(0, 247, 255,opacity);};
}
{
var UI=function(){
    fill(222, 216, 102);
    rect(-100,-100,1000,160);
    stroke(120, 101, 33);
    if(game.players===2){
    strokeWeight(3);
    line(300,-100,300,58);}
    if(game.players===1){
    fill(0);
    textSize(20);
    textAlign(CENTER);
    text("Gold="+factions[1003]+" | Population="+factions[1004]+" | Territory="+factions[1005]*100+" km²",300,18);
    
    }
};

var mainMap=function(){
//ground
fill(52, 153, 71);
rect(-100,-100,800,800);
//ground vis
for(var i=0;i<180;i+=2){
image(groundVisImg,groundPos[1+i],groundPos[2+i],300,300);
}
//grid
for(var i=0;i<600;i+=20){
    stroke(0, 0, 0);
    strokeWeight(0.2);
    line(-200,i,800,i);
    line(i,-200,i,800);
}
    fill(0, 0, 0);
    textSize(9);
    textAlign(CENTER);
    //set territory
    for(var i=1000;i<10000;i+=1000){
            factions[5+i]=0;
        }
    //tiles
    for(var j=10;j<9010;j+=10){
        //text(j/10,grid[1+j]-10,grid[2+j]-4);
        //set capitals
        
        {
        if(grid[0+j]===1){
            faction1color(game.tileOpacity);
        }
        if(grid[0+j]===2){
            faction2color(game.tileOpacity);
        }
        if(grid[0+j]===3){
            faction3color(game.tileOpacity);
        }
        if(grid[0+j]===4){
            faction4color(game.tileOpacity);
        }
        if(grid[0+j]===5){
            faction5color(game.tileOpacity);
        }
        if(grid[0+j]===6){
            faction6color(game.tileOpacity);
        }
        if(grid[0+j]===7){
            faction7color(game.tileOpacity);
        }
        if(grid[0+j]===8){
            faction8color(game.tileOpacity);
        }
        if(grid[0+j]===9){
            faction9color(game.tileOpacity);
        }
        if(grid[0+j]===10){
            faction10color(game.tileOpacity);
        }

        }
        //set territory owned factions
        
        for(var i=1000;i<10000;i+=1000){
            if(grid[0+j]===i/1000){
                factions[5+i]+=1;
            }
        }
        
        rect(grid[1+j]-20,grid[2+j]-20,20,20);
        if(grid[9+j]===1){
            fill(255, 255, 255,50);
            ellipse(grid[1+j]-10,grid[2+j]-10,20,20);
        }
    }
    //factions
    for(var i=1000;i<10000;i+=1000){
        if(factions[0+i]>0){
        factions[100+i]=1;
        factions[101+i]=factions[1+i];
        factions[102+i]=factions[2+i];
        if(i/1000===1){
            faction1color(500);
        }
        if(i/1000===2){
            faction2color(500);
        }
        if(i/1000===3){
            faction3color(500);
        }
        if(i/1000===4){
            faction4color(500);
        }
        if(i/1000===5){
            faction5color(500);
        }
        if(i/1000===6){
            faction6color(500);
        }
        if(i/1000===7){
            faction7color(500);
        }
        if(i/1000===8){
            faction8color(500);
        }
        if(i/1000===9){
            faction9color(500);
        }
        if(i/1000===10){
            faction10color(500);
        }
        ellipse(factions[1+i],factions[2+i],20,20);
        //buildings
        for(var j=0;j<300;j+=10){
            if(factions[100+i+j]>0){
                rect(factions[101+i+j]-6,factions[102+i+j]-6,12,12);
                
            }
        }
        }
    }
    
    //set ownership of tiles
    for(var t=0;t<game.tileLoad;t+=1){
    j=round(random(0,901))*10;
    {
    
            //buildings
            for(var i=1000;i<10000;i+=1000){
                //buildings
                for(var p=0;p<300;p+=10){
                    
                if(factions[100+i+p]>0){
                for(var l=1000;l<10000;l+=1000){
                    for(var k=0;k<300;k+=10){
                    if(factions[100+l+k]>0){
            if(dist(factions[101+i+p],factions[102+i+p],grid[1+j]-10,grid[2+j]-10)<dist(factions[101+l+k],factions[102+l+k],grid[1+j]-10,grid[2+j]-10)&&dist(factions[101+i+p],factions[102+i+p],grid[1+j]-10,grid[2+j]-10)<=dist(factions[101+(grid[8+j]*10)+(grid[0+j]*1000)],factions[102+(grid[8+j]*10)+(grid[0+j]*1000)],grid[1+j]-10,grid[2+j]-10)){
                grid[0+j]=i/1000;
                grid[8+j]=p/10;
            }
            }}
                }

                }
                }
        }
        }
        grid[9+j]=0;
        for(var i=1000;i<10000;i+=1000){
                //buildings
                for(var p=0;p<300;p+=10){
                    if(factions[100+i+p]>0){
                    if(dist(factions[101+i+p],factions[102+i+p],grid[1+j]-10,grid[2+j]-10)<10){
                grid[0+j]=i/1000;
                grid[8+j]=p/10;
                grid[9+j]=1;
                    }
                }
        }
        }
    }
    
    
UI();
};
}

draw=function() {
    if(frameLoad===0)
    {
        groundVis(0,0);
        frameLoad+=1;
        resetMatrix();
    }
    if(starting<=0&&frameLoad>0){
        starting=10;}

if(scene==="mainMap"){mainMap();}

};

{
keyPressed =function() {
    keys[keyCode] = true;
  
};

keyReleased =function() {
    keys[keyCode] = false;
    typed=true;
};

mouseClicked=function(){

clicked=true;

};

mouseReleased=function(){


clicked=true;

};
}