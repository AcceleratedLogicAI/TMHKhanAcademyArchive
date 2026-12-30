/**
My name is Tanooj Kumar Kanike. If you are seeing this because I sent this link in school, this is a game I programmed in processing javascript that 818 people liked (as of now). The account name is Pro Programmer and this is a educational website called khan acadamy. I love programming games and this is what I think is the most creative thing I have made from scratch. Scroll down this editor to see my code (past these comments). It took me 3 months to type all the code.

Made for my dad on his birthday. He is my superhero and really is my motivation and role model. Best dad I could ever have. Could we surprise him by wishing him to have a great year in T&T?

New record guys! Dance meme got 135 votes on first day and this got 200+. Thanks so much. First on hotlist 1/14/2021.

Sub to me at https://www.khanacademy.org/computer-programming/pro-programmer-subpage/5126735624224768.

Be happy if you are on the leader board in atleast one category, you can't just take all the spots.

Credits to:
ℂ𝕠𝕣𝕚𝕟 𝔽𝕚𝕤𝕥 for the batman sword. Helped me with about 4% of the graphics. Rest was my me.

Bob Lyon. Rotated, scaled and translated circle-polygon collisons! Yikes!! Most complex collisions I have ever made. I used his collision handbook for basic circle-circle and circle-polygon collisions and made the rotated, scaled and translate part myself.

Thanks to:

VEXCESS. First time using image cache. Your tutorial helped and astonished me! Thanks for keeping the framerate alive!

Pierre Étienne Bézier. First time ever using bezier curves in my graphics! They look scary at first but sooo helpful.

No SVG maker was used in the making of this program. Are my graphics improving? I tried a lot. If not, just remember I was actually going to make plain circles and lines with a level number inside. :P


I was really addicted to this game and I really liked its concept. What better way is there to get rid of an addiction other that making the game yourself, playing a 100+ times to test it and get bored of it? To put it short, I am trying to say, don't say that collisons aren't working are player sizes are wrong cause I have tested them. If you find any serious bug, you can tell me.

First time making leaderboard on any program.

**/

var v={intro:0,t:0};

v.scoreleaders=[
    "The Plaque: 1411",
    "Leafers1234: 1353",
    "Water Winston: 1129",
    "name here: 1094",
    "The Lich King: 1050",
    ];

v.topkillers=[
    "Leafers1234: 109",
    "Water Winston: 108",
    "Remus: 103",
    "KardBoardKyle: 100",
    "Timo Time 12: 86"];
    
//Thor 120 to 100

var nes={
cli:false,
keys:[]
};
var controls={
atks:8,
sp:2
};

var rotatePoint = function(px,py,cx,cy,angle){
return [cos(angle) * (px - cx) - sin(angle) * (py - cy) + cx,
                  sin(angle) * (px - cx) + cos(angle) * (py - cy) + cy];
};
var scalePoint = function(px ,py , cx, cy, sx, sy){

px*=sx;
py*=sy;
px+=cx;
py+=cy;

return [px,py];
};

//From Bob Lyon's collision library
{
var coords2Points = function (x1, y1) {
    var i, j, points = [];
    for (i = j = 0; i < arguments.length; j++) {
        points[j] = {
            x: arguments[i++],
            y: arguments[i++]
        };
    }
    return points;
};
 
var isInPolygon = function (x, y, poly) {
    var isIn = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        var xi = poly[i].x, yi = poly[i].y;
        var xj = poly[j].x, yj = poly[j].y;
        var intersect = yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi;
        if (intersect) {
            isIn = !isIn;
        }
    }
    return isIn;
};
 
var isBetween = function (c, a, b) {
    return (a - c) * (b - c) <= 0;
};
 
var isInCircle = function (x, y, cx, cy, diam) {
    var dx = x - cx;
    var dy = y - cy;
    return dx * dx + dy * dy <= diam * diam / 4;
};
 
var lineCircleCollide = function (x1, y1, x2, y2, cx, cy, diam) {
    var m = (y2 - y1) / (x2 - x1);
    if (abs(m) > 1024) {
        return lineCircleCollide(y1, x1, y2, x2, cy, cx, diam);
    }
    if (isInCircle(x2, y2, cx, cy, diam)) {
        return true;
    }
    x1 -= cx;
    x2 -= cx;
    y1 -= cy;
    y2 -= cy;
    var r = diam * diam / 4;
    var k = y1 - m * x1;
    var a = (1 + m * m) / r;
    var b = 2 * m * k / r;
    var c = k * k / r - 1;
    var discrim = b * b - 4 * a * c;
    if (discrim < 0) {
        return false;
    }
    discrim = sqrt(discrim);
    a *= 2;
    return isBetween((-b - discrim) / a, x1, x2) || isBetween((-b + discrim) / a, x1, x2);
};
 
var polygonCircleCollide = function (poly, cx, cy, diam) {
    var collide = isInPolygon(cx, cy, poly);
    for (var i = 0, j = poly.length - 1; !collide && i < poly.length; j = i, i++) {
    
        collide = lineCircleCollide(poly[j].x, poly[j].y, poly[i].x, poly[i].y, cx, cy, diam);
    }
    return collide;
};

var circleCircleCollide = function (x1, y1, diam1, x2, y2, diam2) {
    var dx = x1 - x2;
    var dy = y1 - y2;
    var dist2 = dx * dx + dy * dy;
    var sum = (diam1 + diam2) / 2;
    return dist2 <= sum * sum;
};

}

var l=0;



var g={
p:0,
//X, Y, Direction, Sp, Level, Swinged, Swing Time, Size
char:[],
lev:1,
sp:1,
x:200,
y:200,
atd:0,
att:0,
fdarr:[],
dir:0,
food:[],
xp:0,
tk:0,
lk:0,
sc:0,
dtar:[],
pla:["Captain America","Iron Man","Hawkeye","Spider Man","Black Panther","Wolverine","Batman","Thor","Hulk","Thanos"],
hir:1,
his:0,
hik:0
};

var setKALoopTimeout = function (ms) {
  var method_name = "KAInfiniteLoopSetTimeout";
  if (method_name in this) {
    this[method_name](ms >>> 0);
  }
};
setKALoopTimeout(10000); 


g.char[0]={x:200,y:200,dir:g.dir,sp:g.sp,lev:g.lev,atd:1,att:g.att-10,size:50,line:[],body:[],xp:g.xp};


var ch=[];

var move=0;
var mm=-20;

var sh=function(p){
    
if(g.p===0){
    noStroke();
    background(255, 225, 0);
    textSize(40);
    fill(0, 0, 0);
    textFont(createFont("Cambria"),50);
    for(var i=0;i<10;i++){
        if(i===1){
            fill(255, 0, 0);
        }
        else if(i===5){
            fill(204, 255, 0);
        }
        else if(i===6){
            fill(0, 255, 30);
        }
        else if(i===8){
            fill(0, 38, 255);
        }
    text("Superhero.io",200,50-i/2);
    

    }
    
    fill(0, 255, 238);
    ellipse(100,200,150,150);
    image(ch[g.hir*2-1],100,200,100,100);
    fill(217, 153, 98);
    rect(200,120,170,160);
    textFont(createFont("Times"),20);
    fill(0, 99, 12);
    text("Highscore: \n"+g.his,285,150);
    fill(130, 0, 0);
    text("Highest Kills: \n"+g.hik,285,200);
    fill(0, 15, 99);
    text("Highest Hero: \n"+g.pla[g.hir-1],285,250);
    
    stroke(0,0,0);
    strokeWeight(10);
    
    v.ulpv=1;
    textFont(createFont("arial Bold"),20);
    for(var i=30;i<400;i+=130){
        
        fill(255, 98, 0);
        rect(i,300,80,80,10);
        
        if(v.ulpv===3){
            v.bt="Leader\nBoard";
            fill(9, 0, 255);
        }
        else if(v.ulpv===1){
            v.bt="How?";
            fill(207, 207, 207);
        }
        else if(v.ulpv===2){
            v.bt="Fight!";
            fill(255, 0, 0);
        }
        
        text(v.bt,i+40,340);
        
        if(nes.cli){
            if(mouseX>i&mouseX<i+80&mouseY>300&mouseY<380){
                g.p=v.ulpv;
                if(v.ulpv===2){
                    g.char=[];
                    g.char[0]={x:200,y:200,dir:0,sp:1,lev:1,atd:1,att:-10,size:50,line:[],body:[],xp:0};
                    g.xp=0;
                    g.sc=0;
                    g.food=[];
                    g.fdarr=[];
                    g.tk=0;
                    g.lev=1;
                    g.atd=0;
                    g.att=0;
                    g.x=0;
                    g.y=0;
                    g.dir=0;
                    g.dtar=[];
                }
            
            }
        }
        v.ulpv++;
    }
    
    
    
    noStroke();
    
}
else if(g.p===1){
    background(0, 162, 255);
    if(nes.cli){
        if(mouseX<50&mouseY<50){
            g.p=0;
        }
    }
    fill(150, 150, 150);
    rect(0,0,50,50);
    fill(255, 238, 0);
    textFont(createFont("Times"),20);
    text("Back",25,25);
    textFont(createFont("Cambria"),50);
    fill(255, 98, 0);
    text("How?",200,50);
    textFont(createFont("arial"),18);
    fill(18, 0, 135);
    text("Players have a body and a weapon and spawn in an enclosed area. If a players is hit by swinging weapon on body or is touching the swinger's body, he dies. Killer gets XP according to kill. Food on ground can be collected for XP. XP is required to level up. Higher level players have larger weapons and bodies. There are 10 levels and last one is a bit different. Gameplay can be continued after reaching last level.\n\nUse mouse to move in direction. Left click to swing weapon. Right click to go double speed at the cost of XP if you have some.",30,25,350,400);
    

}
else if(g.p===2){
    
    if(g.char[0].lev>g.hir){g.hir=g.char[0].lev;}
    if(round(g.xp)>g.his){g.his=round(g.xp);}
    if(g.tk>g.hik){g.hik=g.tk;}
    background(61, 25, 0);
    
    //Environment
    pushMatrix();
    for(var i=0;i<g.food.length;i++){
    
    if(dist(200,200,g.food[i][0]+200-g.x,g.food[i][1]+200-g.y)<400){
    noStroke();
    fill(g.food[i][3]);
    ellipse(g.food[i][0]+200-g.x,g.food[i][1]+200-g.y,g.food[i][2],g.food[i][2]);
    }
    
    }
    
    stroke(0, 102, 255);
    noFill();
    rect(-1000+200-g.x,-600+200-g.y,2400,1600);
    if(g.x<-950){g.x=-950;}
    if(g.y<-550){g.y=-550;}
    if(g.x>1350){g.x=1350;}
    if(g.y>950){g.y=950;}
    
    
    
    while(g.food.length<100){
        var c=floor(random(0,7));
        var co=color(0,0,0);
        if(c===0){co=color(255,0,0);}
        else if(c===1){co=color(0,255,0);}
        else if(c===2){co=color(0,0,255);}
        else if(c===3){co=color(0,255,255);}
        else if(c===4){co=color(255,0,255);}
        else if(c===5){co=color(255,255,0);}
        else if(c===6){co=color(166, 0, 255);}
        
        var x=random(-940,1340);
        var y=random(-540,940);
        if(dist(g.char[0].x,g.char[0].y,x+200-g.x,y+200-g.y)>250){
    g.food.push([x,y,random(5,20),co]);}
    
    }
    
    while(g.char.length<10){
        
        var x1=random(-940,1340);
        var y1=random(-540,940);
        
        
        if(dist(g.char[0].x,g.char[0].y,x1+200-g.x,y1+200-g.y)>250){
            var maxr=g.lev+3;
            var mini=g.lev-2;
            if(maxr>10){maxr=10;}
            if(mini<1){mini=1;}
            
            g.char.push({x:x1,y:y1,dir:random(0,360),sp:1,lev:ceil(random(mini,maxr)),atd:0,att:-20,size:70,line:[],body:[],xp:g.xp});
            
        }
        
    }
    
    for(var i=0;i<g.char.length;i++){
        var n=g.char[i];
        
        n.size=(map(pow(g.char[0].lev/n.lev,0.5),1,2,60,20)+g.char[0].lev*1.2)/1.5;
        
        if(i===0){
        if(mouseButton===LEFT&nes.cli&n.atd===0){
            n.atd=1;
        }
        if(n.atd===0){
        n.dir=atan2(mouseY-200,mouseX-200)-90;
        g.y-=sin(n.dir-90)*controls.sp*g.sp;
        g.x-=cos(n.dir-90)*controls.sp*g.sp;
        if(mouseIsPressed&mouseButton===RIGHT&g.xp>1){g.sp=2;g.char[0].xp-=0.2;}else{g.sp=1;}
        }
        
        }
            n.cx=n.x;
            n.cy=n.y;
            
        if(i!==0){
            n.x+=200-g.x;
            n.y+=200-g.y;
                }
        
        for(var j=0;j<g.food.length;j++){
            
            if(dist(n.x,n.y,g.food[j][0]+200-g.x,g.food[j][1]+200-g.y)<n.size){
                n.xp+=g.food[j][2]/map(n.lev,0,10,2,50);
                if(i===0){g.xp+=g.food[j][2]/map(n.lev,0,10,2,50);}
                g.food.splice(j,1);
                j++;
                break;
            }
        }
        
        if(n.xp>100&n.lev<10){
            n.lev++;
            n.xp=0;
        }
        
        //Draw and find collisions co-ordinates
        
        var cha=ch[n.lev*2-1];
        var sw=ch[n.lev*2-2];
        
        pushMatrix();
        
        var ix=200-50;
        var iy=200-50;
        var iw=n.size;
        var ih=n.size;
        
        if(n.lev===2){
            iy*=0.93;
            ix*=1.05;
            
        }
        
        
        translate(n.x,n.y);
        rotate(n.dir);
        scale(iw/80,ih/80);
        translate(-200,-200);
        
        
        imageMode(CENTER);
        
        image(cha,200,200,n.lev===8?90:80,80);
        
        if(n.lev<10){
        noFill();
        stroke(0,0,0);
        strokeWeight(10);
        ellipse(200,120,40,40);
        stroke(map(n.xp,0,100,255,0),map(n.xp,0,100,0,255),0);
        arc(200,120,40,40,0,map(n.xp,0,100,0,360));
        textSize(20);
        fill(255, 77, 0);
        text(n.lev,200,120);
        }else{
            fill(255, 77, 0);
            textSize(20);
            text("MAX",200,140);
        }
        
        var swi=1;
        
        var l=[160,78,160,155];
        
        if(n.lev===1){
            swi=20;
            l[0]-=10;
            l[1]+=7;
            l[2]+=0;
            l[3]+=10;
        }
        else if(n.lev===2){
            swi=10;
            l[0]-=10;
            l[1]+=7;
            l[2]+=0;
            l[3]+=10;
        }
        else if(n.lev===3){
            swi=20;
            l[0]-=10;
            l[1]-=30;
            l[2]+=0;
            l[3]+=10;
        }
        else if(n.lev===4){
            swi=5;
            l[0]-=10;
            l[1]-=60;
            l[2]+=0;
            l[3]+=10;
        }
        else if(n.lev===5){
            swi=15;
            l[0]-=10;
            l[1]-=60;
            l[2]+=0;
            l[3]+=10;
        }
        else if(n.lev===6){
            swi=10;
            l[0]-=10;
            l[1]-=70;
            l[2]+=0;
            l[3]+=10;
        }
        else if(n.lev===7){
            swi=10;
            l[0]-=10;
            l[1]-=70;
            l[2]+=0;
            l[3]+=10;
        }
        else if(n.lev===8){
            swi=15;
            l[0]-=10;
            l[1]-=80;
            l[2]+=0;
            l[3]+=10;
        }
        else if(n.lev===9){
            swi=6;
            l[0]-=10;
            l[1]-=80;
            l[2]+=0;
            l[3]+=10;
        }
        else if(n.lev===10){
            swi=12;
            l[0]-=10;
            l[1]-=84;
            l[2]+=0;
            l[3]+=10;
        }
        
        
        var lv3=[
            rotatePoint(200-l[0],200-l[1],0,0,n.dir),
            rotatePoint(200-l[2],200-l[3],0,0,n.dir)
            ];
        var lv1=[
            rotatePoint(lv3[0][0],lv3[0][1],0,0,-(n.att+map(sin(n.att),-1,1,0,120)-swi+2)),
            rotatePoint(lv3[1][0],lv3[1][1],0,0,-(n.att+map(sin(n.att),-1,1,0,120)-swi+2)),
            rotatePoint(lv3[0][0],lv3[0][1],0,0,-(n.att+map(sin(n.att),-1,1,0,120)+swi)),
            rotatePoint(lv3[1][0],lv3[1][1],0,0,-(n.att+map(sin(n.att),-1,1,0,120)+swi)),
            ];
        var lv=[
            scalePoint(lv1[0][0],lv1[0][1],200,200,-iw/80,-ih/80),
            scalePoint(lv1[1][0],lv1[1][1],200,200,-iw/80,-ih/80),
            scalePoint(lv1[2][0],lv1[2][1],200,200,-iw/80,-ih/80),
            scalePoint(lv1[3][0],lv1[3][1],200,200,-iw/80,-ih/80),
            ];
        var lv2=[
            lv[0][0],
            lv[0][1],
            lv[1][0],
            lv[1][1],
            lv[2][0],
            lv[2][1],
            lv[3][0],
            lv[3][1],
            ];
        n.line=[
            lv[0][0]+n.x-200,
            lv[0][1]+n.y-200,
            lv[1][0]+n.x-200,
            lv[1][1]+n.y-200,
            lv[3][0]+n.x-200,
            lv[3][1]+n.y-200,
            lv[2][0]+n.x-200,
            lv[2][1]+n.y-200,
            ];
        
        translate(200,200);
        rotate(-(n.att+map(sin(n.att),-1,1,0,120)));
        translate(-200,-200);
        
        stroke(0,0,0);
        strokeWeight(10);
        
        var swlw=80;
        var swlh=80;
        var swlx=150;
        var swly=130;
        
        if(n.lev===3){swlw*=2.5;swlh*=1.5;swly-=20;}
        else if(n.lev===4){swlw*=5;swlh*=1.8;swly-=40;swlx+=5;}
        else if(n.lev===5){swlw*=5;swlh*=1.8;swly-=40;swlx+=5;}
        else if(n.lev===6){swlw*=5;swlh*=1.8;swly-=40;swlx+=5;}
        else if(n.lev===7){swlw*=5;swlh*=2.5;swly-=40;swlx+=5;}
        else if(n.lev===8){swlw*=2;swlh*=2.1;swly-=40;swlx+=5;}
        else if(n.lev===9){swlw*=2;swlh*=2;swly-=45;swlx+=5;}
        else if(n.lev===10){swlw*=2.5;swlh*=2.5;swly-=40;swlx+=5;}
        
        image(sw,swlx,swly,swlw,swlh);
        
        
        popMatrix();
        
        
        /**
        //Sword hitbox show
        stroke(255,0,0);
        beginShape();
        
        vertex(n.line[0],n.line[1]);
        vertex(n.line[2],n.line[3]);
        vertex(n.line[4],n.line[5]);
        vertex(n.line[6],n.line[7]);
        vertex(n.line[0],n.line[1]);
        endShape();
        stroke(0,0,0);
        **/
        
        
        
        n.body=[n.x,n.y,n.size,n.size];
        /**
        //Body hibox show
        fill(0,0,0,100);
        noStroke();
        ellipse(n.body[0],n.body[1],n.body[2],n.body[3]);
        **/
        
        
        //Attack
        if(n.atd===1){n.att+=controls.atks;}
        else if(n.atd===2){n.att-=controls.atks;}
        
        if(n.att<-20){n.atd=0;}
        else if(n.att>55){n.atd=2;}
    
        n.x=n.cx;
        n.y=n.cy;
    
    }
    
    for(var i=1;i<g.char.length;i++){
        var n=g.char[i];
        
        if(n.atd===0){
        n.x-=cos(n.dir-90)*controls.sp*n.sp;
        n.y-=sin(n.dir-90)*controls.sp*n.sp;
        }
        
        var sht=0;
        if(n.x<-950){n.x=-950;sht=1;}
        if(n.y<-550){n.y=-550;sht=1;}
        if(n.x>1350){n.x=1350;sht=1;}
        if(n.y>950){n.y=950;sht=1;}
        if(sht===1){n.dir+=180;}
        
        var mode=0;
        
        for(var k=0;k<g.char.length;k++){
            if(k!==i){
                
                var m=g.char[k];
                var tpx=m.x;
                var tpy=m.y;
                if(k===0){
                tpx=g.x;
                tpy=g.y;}
                
            var m=g.char[k];
                if(dist(tpx,tpy,n.x,n.y)<300){
                    if(n.atd===0&random(0,100)<1){n.atd=1;}
                mode=1;
                if(n.atd===0){
                n.dir=-atan2(tpx-n.x,tpy-n.y);}
                if(random(0,3)<2){break;}
            }
            
            }
        }
        
        if(mode===0){
            
        
        if(n.t>n.shtu||n.t===undefined){
        if(n.atd===0){
        n.dir=random(0,360);}
        n.t=0;
        n.shtu=random(150,200);
        }
        else{
            n.t++;
            
        }
        }
        
    }
    
    g.newc=[];
    for(var i=0;i<g.char.length;i++){
        g.newc.push(g.char[i]);
    }
    
    for(var i=0;i<g.char.length;i++){
        
    var n=g.char[i];
    
    for(var j=0;j<g.newc.length;j++){
            var m=g.newc[j];
            if(j!==i){

if(
    polygonCircleCollide([
        {x:n.line[0],y:n.line[1]},
        {x:n.line[2],y:n.line[3]},
        {x:n.line[4],y:n.line[5]},
        {x:n.line[6],y:n.line[7]},
        ],m.body[0],m.body[1],m.body[2])||circleCircleCollide(n.body[0],n.body[1],n.body[2],m.body[0],m.body[1],m.body[2])
        ){
            if(n.atd!==0){
                if(j!==0){
                    n.xp+=(m.lev)/(n.lev)*20;
                    if(i===0){g.xp+=(m.lev)/(n.lev)*20;g.tk++;}
                    g.dtar.push({x:m.body[0],y:m.body[1],type:(floor(random(20,22))),size:m.body[2],t:0,x1:g.x,y1:g.y});
                        g.char.splice(j,1);
                        
                }
            else{
                 g.dtar.push({x:m.body[0],y:m.body[1],type:(floor(random(20,22))),size:m.body[2],t:0,x1:g.x,y1:g.y});
                g.p=4;
                
                }
            }
}
            }
        }

    }
    
    for(var i=0;i<g.dtar.length;i++){
        var n=g.dtar[i];
        
        
        image(ch[n.type],n.x+n.x1-g.x,n.y+n.y1-g.y,n.size,n.size);
        n.size+=0.1;
        n.t++;
        if(n.t>100){
            g.dtar.splice(i,1);
            i++;
        }
    }
    
    


fill(255, 225, 0);



textSize(20);
text("Score: "+round(g.xp)+" Kills: "+g.tk+"\n Hero: "+g.pla[g.char[0].lev-1],200,25);



}
else if(g.p===3){
    background(200, 0, 255);
    if(nes.cli){
        if(mouseX<50&mouseY<50){
            g.p=0;
        }
    }
    fill(150, 150, 150);
    rect(0,0,50,50);
    fill(255, 238, 0);
    textFont(createFont("Times"),20);
    text("Back",25,25);
    textFont(createFont("Cambria"),40);
    fill(0, 4, 230);
    text("Leaderboard",200,50);
    
    textFont(createFont("arial Bold"),30);
    fill(0, 255, 0);
    

    
    text("Highscore Leaders",200,95);
    
    fill(255, 0, 0);
    text("Top Killers",200,240);
    textSize(20);

    for(var i=0;i<5;i++){
        fill(255,255,0);
    text(i+1+". "+v.scoreleaders[i],200,125+i*20);
    }
    for(var i=0;i<5;i++){
        fill(100,0,0);
    text(i+1+". "+v.topkillers[i],200,270+i*20);
    }
    fill(0, 0, 0);
    text("Spin-off Proof of Home Page Required",200,380);
}
else if(g.p===4){
    fill(252, 218, 0);
    text("Right Click to Go Back",200,350);
    if(nes.cli&mouseButton===RIGHT){g.p=0;}
}

};

imageMode(CENTER);

//A fuction I am really proud of. Fills in space between two bezier curves.
var fillb=function(p1,p2,p3,p4,p5,p6,p7,p8,d1,d2,d3,d4,d5,d6,d7,d8,q){
for(var i=0;i<q;i++){
    bezier(map(i,0,q,p1,d1),map(i,0,q,p2,d2),map(i,0,q,p3,d3),map(i,0,q,p4,d4),map(i,0,q,p5,d5),map(i,0,q,p6,d6),map(i,0,q,p7,d7),map(i,0,q,p8,d8));
}
};


//Intro variables
{
var view={
side:0
};
var ani={
t:0,
0:[0,0,0],
1:[0,1,0],
2:[1,0,0],
3:[0,0,-2],
4:[-4,6,2],
5:[0,-3.2,0],
6:[0,0,5.82],
7:[0,-4,0],
8:[0,-1,-0.1],
9:[0,0,2],
10:[0,0,-2],
11:[0,15,0],
12:[0,0,0],
13:[-1,0,0],
14:[-3.57,0,0],
15:[0,0,1.5],
16:[1,0,0]
};

v.count=0;
var nodes=[];

var edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,4],[3,0],[0,7],[1,6],[2,5]];

var dis=function(p1,p2){
return sqrt(pow(p2[0]-p1[0],2)+pow(p2[1]-p1[1],2)+pow(p2[2]-p1[2],2));
};

var Cube=function(cou,x,y,z,l,w,h,i){
    this.cou=cou;

var a=nodes.length;
    this.i=i;
    
    this.l=l;
    this.w=w;
    this.h=h;
    this.i=i;
    this.x=x;
    this.y=y;
    this.z=z;
       
this.n1=[this.x,this.y,this.z];
this.n2=[this.x+this.l,this.y,this.z];
this.n3=[this.x+this.l,this.y+this.w,this.z];
this.n4=[this.x,this.y+this.w,this.z];
this.n5=[this.x,this.y+this.w,this.z+this.h];
this.n6=[this.x+this.l,this.y+this.w,this.z+this.h];
this.n7=[this.x+this.l,this.y,this.z+this.h];
this.n8=[this.x,this.y,this.z+this.h];

    


this.n=[this.n1,this.n2,this.n3,this.n4,this.n5,this.n6,this.n7,this.n8,];
nodes[i]=this.n;
};
Cube.prototype.make=function(){

    
    view.n=0;
    view.num=Infinity;
    
    for(var k=0;k<8;k++){
        if(nodes[this.i][k][2]<view.num){
    view.n=k;view.num=nodes[this.i][k][2];}
    }
    
    noStroke();
    if(view.n===0||view.n===1||view.n===2||view.n===3){
        fill(255, 0, 0);
        quad(nodes[this.i][0][0],nodes[this.i][0][1],nodes[this.i][1][0],nodes[this.i][1][1],nodes[this.i][2][0],nodes[this.i][2][1],nodes[this.i][3][0],nodes[this.i][3][1]);
    }
    if(view.n===0||view.n===7||view.n===6||view.n===1){
        fill(255, 122, 5);
        quad(nodes[this.i][0][0],nodes[this.i][0][1],nodes[this.i][7][0],nodes[this.i][7][1],nodes[this.i][6][0],nodes[this.i][6][1],nodes[this.i][1][0],nodes[this.i][1][1]);
    }
    if(view.n===5||view.n===1||view.n===2||view.n===6){
        fill(255, 255, 0);
        quad(nodes[this.i][5][0],nodes[this.i][5][1],nodes[this.i][2][0],nodes[this.i][2][1],nodes[this.i][1][0],nodes[this.i][1][1],nodes[this.i][6][0],nodes[this.i][6][1]);
}
    if(view.n===4||view.n===3||view.n===0||view.n===7){
        fill(0, 255, 0);
        quad(nodes[this.i][4][0],nodes[this.i][4][1],nodes[this.i][3][0],nodes[this.i][3][1],nodes[this.i][0][0],nodes[this.i][0][1],nodes[this.i][7][0],nodes[this.i][7][1]);
    }
    if(view.n===4||view.n===5||view.n===6||view.n===7){
        fill(0, 255, 255);
        quad(nodes[this.i][4][0],nodes[this.i][4][1],nodes[this.i][5][0],nodes[this.i][5][1],nodes[this.i][6][0],nodes[this.i][6][1],nodes[this.i][7][0],nodes[this.i][7][1]);
    }
    if(view.n===3||view.n===2||view.n===5||view.n===4){
        fill(0, 0, 255);
        quad(nodes[this.i][3][0],nodes[this.i][3][1],nodes[this.i][2][0],nodes[this.i][2][1],nodes[this.i][5][0],nodes[this.i][5][1],nodes[this.i][4][0],nodes[this.i][4][1]);
    }

};
Cube.prototype.ry= function(t) {
var st=sin(t);
var ct=cos(t);

for(var n=0;n<nodes[this.i].length;n++){
    var node=nodes[this.i][n];
    var x=node[0];
    var z=node[2];
    nodes[this.i][n][0]=x*ct-z*st;
    nodes[this.i][n][2]=z*ct+x*st;
}
};
Cube.prototype.rx= function(t) {
var st=sin(t);
var ct=cos(t);

for(var n=0;n<nodes[this.i].length;n++){
    var node=nodes[this.i][n];
    var y=node[1];
    var z=node[2];
    nodes[this.i][n][1]=y*ct-z*st;
    nodes[this.i][n][2]=z*ct+y*st;
}
};
Cube.prototype.rz= function(t) {
var st=sin(t);
var ct=cos(t);

for(var n=0;n<nodes[this.i].length;n++){
    var node=nodes[this.i][n];
    var x=node[0];
    var y=node[1];
    nodes[this.i][n][0]=x*ct-y*st;
    nodes[this.i][n][1]=y*ct+x*st;
}
};

v.e=[
    new Cube(0,-70,-80,40,20,200,20,0),
    new Cube(0,-70,-100,40,120,20,20,1),
    new Cube(0,50,-80,40,20,80,20,2),
    new Cube(0,-50,0,40,100,20,20,3),
    new Cube(0,-70,-100,-60,20,20,100,4),
    new Cube(0,-70,-80,-80,20,60,20,5),
    new Cube(0,-70,-20,-60,20,20,100,6),
    new Cube(0,-70,0,-80,20,60,20,7),
    new Cube(0,-70,60,-100,20,60,20,8),
    new Cube(0,50,-100,-80,20,20,120,9),
    new Cube(0,-70,-100,-100,140,20,20,10),
    ];

var ins=function(t){
if(t<20){return 0;}
else if(t<110){return 1;}
else if(t<130){return 0;}
else if(t<220){return 2;}
else if(t<265){return 3;}
else if(t<310){return 4;}
else if(t<332){return 5;}
else if(t<350){return 6;}
else if(t<370){return 7;}
else if(t<385){return 8;}
else if(t<400){return 9;}
else if(t<430){return 10;}
else if(t<445){return 9;}
else if(t<475){return 11;}
else if(t<500){return 2;}
else if(t<550){return 13;}
else if(t<575){return 2;}
else if(t<600){return 14;}
else if(t<780){return 15;}
else if(t<870){return 16;}

};

}

mouseClicked=function(){
    if(v.intro===0&v.t>21){v.intro=1;}
    nes.cli=true;
    };
draw= function() {
    
    if(v.intro===0){
    
    if(v.t<22){
        resetMatrix();
        background(255,255,255,0);
        
            if(v.t===0){
                fill(204, 0, 0);
                ellipse(200,200,400,400);
                fill(255, 255, 255);
                ellipse(200,200,400-(83+1/3),400-(83+1/3));
                fill(204, 0,0);
                ellipse(200,200,400-(83+1/3)*2,400-(83+1/3)*2);
                fill(0, 0, 84);
                ellipse(200,200,150,150);
                
                fill(255,255,255);
                
                beginShape();
                vertex(200,125);
                vertex(182,177);
                vertex(128,177);
                vertex(173,210);
                vertex(155,260);
                vertex(200,230);
                vertex(245,260);
                vertex(227,210);
                vertex(272,177);
                vertex(218,177);
                endShape();
                
                
                resetMatrix(); 
                var d=get(0,0,400,400);
                background(255, 255, 255,0);
                translate(200,200);
                rotate(90);
                translate(-200,-200);
                image(d,200,200,400,200);
                resetMatrix();
            
            }
            else if(v.t===1){
                
fill(9, 0, 255);
ellipse(200,200,350,400);


var j=100;
for(var i=0;i<j;i++){
    noStroke();
    fill(map(i,0,j,0,100),map(i,0,j,0,100),255);
    ellipse(200,130,map(i,0,j,250,100),map(i,0,j,250,100));
}

noStroke();
fill(255, 189, 138);
bezier(198, 400, 107, 399, 73, 338, 56, 316);
triangle(200,402,56,317,203,317);
bezier(172, 319, 195, 283, 205, 284, 227, 319);

stroke(255, 189, 138);
pushMatrix();
translate(-5,40);
fillb(180, 252, 117, 272, 69, 263, 70, 225 ,172, 229, 121, 218, 96, 217, 71, 218,80);
stroke(0,0,0);
popMatrix();

fill(0,0,0);
ellipse(120,280,35,35);


fill(255,255,255);
textFont(createFont(""),100);
text("A",168,260);

noFill();
stroke(189, 132, 82);
strokeWeight(5);
bezier(226, 317, 218, 344, 184, 344, 174, 315);
stroke(255, 0, 0);
strokeWeight(10);
bezier(272, 355, 176, 382, 161, 361, 141, 353);
strokeWeight(1);
var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

            }
            else if(v.t===2){
                
var q=100;
noStroke();
fill(0, 166, 255);
for(var i=0;i<q;i++){
    fill(map(i,0,q,0,255),map(i,0,q,166,255),map(i,0,q,255,255));
rect(map(i,0,q,180,196),map(i,0,q,10,20),map(i,0,q,40,20),map(i,0,q,380,360),map(i,0,q,30,10));

}





var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();



            }
            else if(v.t===3){


noStroke();
fill(224, 0, 0);
ellipse(200,200,350,400);

pushMatrix();
translate(0,20);
fill(255, 0, 0);
rect(150,30,150,150);

strokeWeight(10);
stroke(82, 26, 0);
line(145,70,145,175);
line(125,25,125,185);
line(200,195,166,195);

stroke(0,0,0);
strokeWeight(1);


fill(230, 165, 0);
noStroke();
bezier(88, 271, 125, 229, 59, 215, 150, 182);
popMatrix();
bezier(152, 372, 133, 326, 94, 358, 92, 284);

pushMatrix();
translate(15,5);
bezier(278, 345, 224, 398, 166, 395, 116, 347);
popMatrix();

beginShape();
vertex(150,200);
vertex(92,284);
vertex(138,354);
vertex(200,354);
vertex(200,250);
vertex(180,250);
endShape();

stroke(255,255,255);
strokeWeight(10);
line(175,300,120,280);
stroke(0,0,0);
strokeWeight(8);

pushMatrix();
translate(0,5);
line(135,345,160,355);
line(200,355,160,355);
popMatrix();

var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();


}
            else if(v.t===4){
                noFill();
strokeWeight(10);
stroke(212, 212, 212);
line(23,146,200,146);
strokeWeight(20);
stroke(0,0,0);
bezier(84, 200, 72, 164, 53, 153, 20, 147);
strokeWeight(32);
bezier(84, 200, 108, 236, 143, 207, 169, 236);
strokeWeight(40);
bezier(229, 236, 203, 248, 191, 246, 169, 236);


var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);

            resetMatrix(); 
                var d=get(0,0,400,400);
                background(255, 255, 255,0);
                translate(200,200);
                rotate(-90);
                translate(-200,-200);
                image(d,200,200,400,200);
                resetMatrix();
            }
            else if(v.t===5){
                


noStroke();

pushMatrix();
translate(0,50);
fill(93, 0, 130);
ellipse(200,150,400,400);


fill(227, 163, 129);
bezier(359, 270, 274, 382, 142, 354, 104, 324);
popMatrix();

triangle(103,374,200,374,200,340);

fill(153, 0, 255);
bezier(115, 363, 22, 286, 38, 270, 75, 216);

beginShape();
vertex(75, 216);
vertex(116,369);
vertex(200,340);
vertex(200,316);
endShape();

fill(93, 0, 130);
bezier(200, 315, 116, 293, 87, 275, 75, 216);

fill(255,255,255);
arc(140,320,50,40,15,195);

fill(119, 0, 199);

beginShape();
vertex(167,306);
vertex(129,291);
vertex(129,13);
vertex(167,3);
vertex(167,216);
vertex(200,216);
vertex(200,266);
vertex(200,266);
vertex(167,266);
endShape();

noFill();
strokeWeight(5);
stroke(201, 129, 74);
bezier(299, 333, 220, 372, 187, 374, 180, 349);
strokeWeight(1);


var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

strokeWeight(6);
stroke(130, 69, 22);
bezier(256, 369, 250, 385, 233, 396, 159, 376);

var q=100;
noStroke();






            }
            else if(v.t===6){
                for(var j=0;j<4;j++){
for(var i=0;i<400;i++){
    fill(255,255,255);
    
    ellipse(random(10,100)+(j*80),random(198,202),2,2);
}
}
for(var i=0;i<100;i++){
    var k=random(-2,2);
    ellipse(map(i,0,100,340,375)+pow(k,2)*k/abs(k),map(i,0,100,200,170)+pow(k,2)*k/abs(k),2,2);
    ellipse(map(i,0,100,340,375)+pow(k,2)*k/abs(k),400-(map(i,0,100,200,170)+pow(k,2)*k/abs(k)),2,2);
    ellipse(map(i,0,100,340,385)+pow(k,2)*k/abs(k),map(i,0,100,200,200)+pow(k,2)*k/abs(k),2,2);
}
            
            resetMatrix(); 
                var d=get(0,0,400,400);
                background(255, 255, 255,0);
                translate(200,200);
                rotate(90);
                translate(-200,-200);
                image(d,200,200,400,200);
                resetMatrix();
            
            }
            else if(v.t===7){
                noStroke();

fill(196, 0, 0);
ellipse(200,200,400,400);

stroke(0,0,0);
strokeWeight(3.5);
noFill();
line(200,0,200,400);
line(137,388,200,388);
line(187,398,200,388);
bezier(200, 388, 182, 297, 193, 258, 99, 27);
bezier(200, 388, 187, 374, 198, 283, 27, 99);
bezier(200, 388, 59, 293, 86, 278, 0, 200);
bezier(200, 388, 126, 274, 117, 363, 28, 300);
bezier(18, 217, 25, 243, 26, 256, 28, 298);
bezier(18, 217, 43, 188, 57, 167, 58, 134);
bezier(125, 95, 121, 115, 88, 132, 58, 134);
bezier(125, 95, 162, 99, 184, 97, 200, 71);
bezier(44, 307, 57, 287, 58, 277, 60, 257);
bezier(104, 188, 103, 213, 92, 227, 60, 257);
bezier(104, 188, 130, 191, 145, 186, 152, 168);
bezier(200, 169, 190, 168, 181, 170, 152, 168);
bezier(135, 234, 128, 268, 108, 300, 73, 321);
bezier(136, 232, 152, 233, 166, 228, 166, 215);
bezier(200, 203, 196, 215, 188, 217, 166, 215);
bezier(150, 268, 143, 315, 129, 332, 101, 372);
bezier(150, 268, 163, 276, 179, 271, 178, 260);
bezier(200, 256, 200, 272, 179, 271, 178, 260);
bezier(200, 298, 200, 272, 196, 342, 178, 334);
strokeWeight(1);

strokeWeight(10);
stroke(0,0,0);
fillb(177, 382, 174, 248, 139, 304, 40, 226,176, 380, 120, 368, 42, 297, 40, 225,500);



strokeWeight(1);
stroke(255,255,255);
noFill();

fillb(177, 382, 174, 248, 139, 304, 40, 226,176, 380, 120, 368, 42, 297, 40, 225,500);


var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
            }
            else if(v.t===8){
                noStroke();
fill(0,0,0);
triangle(10,190,10,210,390,200);
fill(255,255,255);
triangle(40,191,250,196,150,175);
triangle(40,209,250,204,150,225);

            resetMatrix(); 
                var d=get(0,0,400,400);
                background(255, 255, 255,0);
                translate(200,200);
                rotate(90);
                translate(-200,-200);
                image(d,200,200,400,200);
                resetMatrix();
            
            }
            else if(v.t===9){
                

noStroke();

fill(0, 0, 0);
ellipse(200,200,360,400);

fill(20, 20, 20);
triangle(82,53,47,98,47,30);

stroke(255,255,255);
strokeWeight(4);

noFill();
beginShape();
vertex(112,25);
vertex(110,110);
vertex(120,205);
vertex(177,221);
vertex(177,245);
vertex(107,225);
vertex(107,251);
vertex(108,282);
vertex(150,328);
vertex(116,377);
endShape();

beginShape();
vertex(142,78);
vertex(147,174);
vertex(199,195);
vertex(199,270);
endShape();



fill(255,255,255);
bezier(177, 246, 163, 271, 108, 259, 126, 231);
fill(0,0,0);
bezier(150, 329, 103, 312, 85, 270, 107, 226);


noFill();
bezier(200, 270, 188, 286, 172, 284, 168, 266);

stroke(74, 74, 74);
bezier(183, 286, 193, 327, 193, 344, 183, 397);


var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
            }
            else if(v.t===12){
                for(var i=0;i<2;i++){
        
        pushMatrix();
        
        if(i===1){translate(116,20);}
        translate(0,55);
        rotate(20);
        
        if(i===0){
        scale(0.5);
        }else{scale(0.45);}
        
        fill(0, 0, 0);
        beginShape();
        vertex(191, 324);
        vertex(210, 311);
        vertex(229, 285);
        vertex(274, 310);
        vertex(289, 309);
        vertex(287, 291);
        vertex(293, 294);
        vertex(305, 290);
        vertex(307, 281);
        vertex(321, 297);
        vertex(336, 274);
        vertex(346, 248);
        vertex(345, 235);
        vertex(363, 239);
        vertex(381, 236);
        vertex(383, 268);
        vertex(367, 277);
        vertex(358, 290);
        vertex(356, 300);
        vertex(357, 311);
        vertex(344, 318);
        vertex(333, 329);
        vertex(326, 341);
        vertex(325, 351);
        vertex(312, 343);
        vertex(298, 335);
        vertex(284, 338);
        vertex(275, 347);
        vertex(260, 338);
        vertex(251, 332);
        vertex(239, 333);
        vertex(230, 338);
        vertex(223, 337);
        vertex(213, 327);
        vertex(195, 325);
        endShape();
        popMatrix();
}

var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

            resetMatrix(); 
                var d=get(0,0,400,400);
                background(255, 255, 255,0);
                translate(200,200);
                rotate(90);
                translate(-200,-225);
                image(d,200,200,400,200);
                resetMatrix();
    
            }
            else if(v.t===13){
                
noStroke();

fill(15, 15, 15);
ellipse(200,200,320,330);

triangle(90,86,48,30,48,200);

noFill();
stroke(0,0,0);

strokeWeight(10);
bezier(283, 79, 244, 37, 156, 40, 117, 76);
bezier(70, 262, 44, 239, 43, 181, 60, 145);
strokeWeight(1);

fill(0,0,0);
triangle(48,30,71,94,49,150);


fill(255, 165, 92);
noStroke();
bezier(57, 273, 78, 239, 150, 236, 185, 270);
bezier(55, 270, 82, 336, 164, 399, 270, 348);
triangle(53,270,200,324,200,270);

fill(15, 15, 15);
triangle(183,268,200,300,200,268);

fill(255,255,255);
stroke(0,0,0);
strokeWeight(8);
bezier(82, 203, 63, 220, 118, 246, 165, 222);
bezier(88, 173, 111, 188, 148, 181, 200, 210);
strokeWeight(1);

var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

noFill();
stroke(214, 95, 81);
strokeWeight(10);
bezier(153, 335, 157, 287, 197, 329, 251, 335);
            }
            else if(v.t===10){
                noFill();
                stroke(255,255,255);
strokeWeight(5);

bezier(350, 194, 316, 170, 233, 189, 45, 195);
bezier(356, 213, 305, 202, 144, 207, 45, 209);
bezier(358, 235, 309, 216, 140, 232, 50, 222);

            resetMatrix(); 
                var d=get(0,0,400,400);
                background(255, 255, 255,0);
                translate(200,200);
                rotate(90);
                translate(-200,-200);
                scale(1,-1);
                
                image(d,200,-200,490,250);
                resetMatrix();
                
            
            }
            else if(v.t===11){
                noStroke();

fill(255, 255, 0);
ellipse(200,200,320,330);

stroke(0,0,0);
noFill();

fillb(31, 110, 3, 238, 173, 211, 190, 237,31, 109, -30, 150, 9, 338, 188, 362,500);
stroke(255, 184, 122);
fillb(201, 274, 135, 279, 132, 288, 128, 346, 200, 262, 225, 300, 218, 316, 200, 366,200  );

fill(255, 184, 122);
bezier(128, 347, 183, 374, 216, 376, 271, 345);

fill(255,255,50);
strokeWeight(5);
stroke(255, 196, 0);
ellipse(200,260,40,50);
strokeWeight(1);

noStroke();
fill(255,255,255);
bezier(124, 242, 128, 266, 150, 268, 177, 254);



var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

strokeWeight(6);
noFill();
stroke(105, 51, 0);
bezier(142, 340, 149, 302, 270, 285, 256, 340);
strokeWeight(1);
            }
            else if(v.t===14){

noFill();
                translate(100,200);
scale(0.5);
stroke(92, 92, 92);
noFill();
fillb(147, 371, 143, 334, 163, 318, 184, 319,200, 371, 212, 338, 206, 343, 200, 319,200);

fill(92,92,92);
rect(180,-150,40,500);

resetMatrix();

noStroke();
fill(189, 189, 189);
rect(120,10,100,115,20);

stroke(50,255,255);
strokeWeight(4);
line(134,40,134,114);
bezier(266, 113, 134, 114, 174, 80, 136, 114);
translate(0,6);
bezier(265, 34, 260, 5, 115, 8, 135, 40);
strokeWeight(1);

resetMatrix();
var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();
    
    resetMatrix(); 
                var d=get(0,0,400,400);
                background(255, 255, 255,0);
                translate(200,200);
                rotate(-180);
                translate(-200,-200);
                image(d,200,200,400,400);
                resetMatrix();
            }
            else if(v.t===15){
                
noStroke();

var ar=[];

fill(179, 179, 179);
ellipse(200,180,260,320);

stroke(255, 209, 117);
strokeWeight(1);
noFill();

fillb(129, 250, 173, 276, 237, 278, 269, 244,122, 262, 183, 313, 251, 291, 270, 269,40);

noStroke();
fill(255, 209, 117);
bezier(155, 330, 170, 342, 209, 345, 251, 331);

beginShape();
vertex(155,331);
vertex(159,280);
vertex(201,280);
vertex(201,331);
endShape();

fill(255,255,255);
bezier(150, 260, 144, 271, 172, 298, 188, 269);
fill(0, 0, 255);
bezier(158, 262, 153, 273, 172, 281, 180, 267);

strokeWeight(20);
stroke(224, 224, 224);

translate(-10,0);
fillb(19, 103, 45, 115, 59, 117, 102, 121      ,104, 262, 104, 256, 116, 273, 141, 269,8);
translate(3,0);
bezier(101, 121, 117, 197, 121, 220, 142, 249);

resetMatrix();

noStroke();
fill(237, 237, 237);
bezier(166, 70, 182, 106, 230, 100, 232, 71);
triangle(166,73,200,75,200,30);

strokeWeight(3);
stroke(133, 105, 90);
bezier(124, 200, 153, 212, 193, 228, 237, 246);
bezier(127, 213, 163, 236, 200, 244, 241, 267);

var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

stroke(209, 142, 42);
strokeWeight(5);
noFill();
bezier(175, 323, 215, 302, 236, 301, 229, 323);

resetMatrix(); 
                var d=get(0,0,400,400);
                background(255, 255, 255,0);

                image(d,200,215,400,360);
                resetMatrix();
            }
            else if(v.t===16){
            
            noStroke();
fill(107, 107, 107);
quad(193,10,180,390,210,390,210,10);
strokeWeight(5);
stroke(0,0,0);
line(170,30,200,30);
line(170,80,200,80);

var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();
            
            resetMatrix(); 
                var d=get(0,0,400,400);
                background(255, 255, 255,0);
                translate(200,200);
                rotate(180);
                translate(-200,-200);
                image(d,200,200,400,400);
                resetMatrix();
            
            }
            else if(v.t===17){
                noStroke();

fill(0, 186, 6);
ellipse(200,215,360,360);

noStroke();
fill(0,135,15);
bezier(34, 144, 63, 86, 108, 35, 211, 36);

beginShape();
vertex(36,138);
vertex(200,34);
vertex(200,209);
vertex(50,209);
endShape();

stroke(0,135,15);
noFill();
fillb(50, 309, 21, 280, 6, 203, 37.5, 136,  50, 309, 53, 261, 55, 229, 82, 211,130);


fill(255,255,255);
bezier(115, 287, 97, 319, 143, 341, 159, 300);

fill(0,0,0);
bezier(126, 290, 111, 302, 130, 336, 154, 298);

fill(0, 80, 0);
noStroke();
bezier(173, 305, 147, 307, 47, 291, 83, 270);
bezier(172, 304, 171, 294, 62, 243, 83, 279);
noFill();

strokeWeight(20);
stroke(255,255,255);
bezier(146, 360, 177, 352, 214, 350, 250, 360);

translate(0,-3);
strokeWeight(1);
stroke(0, 0, 0);
line(164, 357, 200,357);

for(var i=178;i<200;i+=15){
line(i, 352, i,360);
}

translate(0,-2);
stroke(0,120,0);
bezier(154, 290, 218, 295, 227, 239, 243, 295);

resetMatrix();



var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

stroke(0,135,15);
noFill();
fillb(86, 210, 83, 229, 109, 252, 143, 262,111, 199, 120, 207, 136, 225, 143, 262,100);
fillb(100, 168, 56, 132, 109, 269, 214, 274,206, 201, 212, 231, 216, 249, 214, 274,1000);
fillb(199, 235, 208, 249, 226, 255, 256, 260,318, 209, 303, 235, 302, 259, 256, 260,200);
fillb(200, 10, 172, 45, 123, 21, 101, 69,202, 12, 172, 45, 196, 71, 107, 64,200);
fillb(295, 9, 280, 38, 199, 20, 170, 47,295, 9, 297, 39, 241, 65, 170, 47,200);
fillb(324, 89, 321, 80, 340, 117, 387, 153,289, 113, 295, 129, 331, 140, 387, 153,30);

noStroke();
fill(0,135,15);
translate(-10,0);
bezier(78, 260, 55, 261, 35, 219, 33, 193);
bezier(77, 260, 66, 212, 46, 219, 31, 193);
translate(10,0);
bezier(318, 209, 262, 171, 183, 130, 202, 242);
bezier(40, 106, 72, 102, 81, 121, 77, 147);
bezier(243, 71, 334, 40, 325, 34, 262, 47);


pushMatrix();
translate(-8,8);
bezier(40, 64, 63, 53, 97, 69, 94, 103);
bezier(92, 51, 79, 69, 89, 77, 95, 78);
popMatrix();
            }
            else if(v.t===18){
                pushMatrix();
translate(0,80);
scale(0.95,0.6);

noStroke();
fill(82, 41, 0);
beginShape();
vertex(249,152);
vertex(300,125);
vertex(305,245);
vertex(253,260);
endShape();
    
strokeWeight(5);
stroke(191, 143, 0);
line(15,222,255,260);
line(15,222,255,150);
strokeWeight(1);

bezier(255, 260, 233, 248, 220, 174, 255, 150);
bezier(292, 248, 259, 236, 253, 163, 290, 130);
fillb(255, 260, 233, 248, 220, 174, 255, 150,292, 248, 259, 236, 253, 163, 290, 130,100);

noStroke();
fill(191, 143, 0);
bezier(304, 244, 276, 234, 260, 166, 302, 126);
popMatrix();

noStroke();
bezier(372, 156, 348, 120, 374, 123, 286, 156);
bezier(372, 156, 397, 149, 370, 252, 352, 238);
bezier(285, 222, 278, 229, 340, 256, 352, 238);

beginShape();
vertex(287,156);
vertex(373,154);
vertex(353,240);
vertex(286,223);
endShape();

noFill();
stroke(51, 22, 0);
strokeWeight(5);
bezier(341, 243, 360, 215, 372, 189, 365, 146);

strokeWeight(3);
for(var i=0;i<3;i++){
pushMatrix();
translate(i*15,i*30);
scale(map(i,0,4,1,0.80));
bezier(381, 177, 371, 170, 373, 170, 365, 171);
popMatrix();

noStroke();
fill(255, 89, 0);
ellipse(332,224,20,10);

fill(255, 0, 0);
ellipse(339,200,20,10);

fill(0, 0, 255);
ellipse(345,183,20,10);

fill(174, 0, 255);
ellipse(349,165,20,10);

fill(0, 100, 0);
ellipse(345,145,20,10);

fill(255, 255, 0);
ellipse(300,186,30,20);
    

    
}
resetMatrix(); 
var d=get(0,0,400,400);
background(255, 255, 255,0);
translate(200,200);
rotate(90);
translate(-200,-200);
scale(1,-1);

image(d,200,-200,400,400);
resetMatrix();
            }
            else if(v.t===19){
                
fill(6, 0, 186);
ellipse(200,200,380,380);

fill(189, 82, 255);
noStroke();

beginShape();
vertex(88,356);
vertex(200,370);
vertex(200,231);
vertex(90,230);
endShape();



noFill();
stroke(255, 204, 0);



fillb(147, 12, 172, 2, 232, 1, 252, 12,166, 214, 195, 194, 225, 200, 233, 214,500);

fill(255, 204, 0);
bezier(16, 240, 5, 188, 12, 159, 22, 136);
bezier(15, 240, 46, 221, 65, 168, 21, 136);

fill(224, 179, 0);
bezier(146, 253, 166, 173, 222, 174, 258, 251);

stroke(255, 217, 64);
noFill();
bezier(175, 225, 97, 206, 68, 190, 72, 154);
bezier(156, 248, 47, 239, 54, 213, 72, 154);
fillb(175, 225, 97, 206, 68, 190, 72, 154,156, 248, 47, 239, 54, 213, 72, 154,100);

pushMatrix();
translate(0,-5);
noStroke();
fill(214, 139, 0);
bezier(220, 261, 206, 281, 196, 282, 181, 260);
bezier(207, 222, 170, 219, 183, 239, 181, 260);

beginShape();
vertex(181,260);
vertex(200,227);
vertex(200,264);
endShape();
popMatrix();

stroke(255, 225, 0);
fill(189, 82, 255);
strokeWeight(10);
bezier(93, 238, 70, 261, 60, 302, 87, 350);

noStroke();
bezier(265, 377, 213, 399, 148, 398, 87, 355);

strokeWeight(3);
stroke(0,0,0);
fill(255, 153, 0);
bezier(165, 253, 168, 278, 126, 278, 123, 245);

noFill();
stroke(113, 0, 148);
strokeWeight(2);
bezier(169, 265, 159, 277, 148, 285, 134, 289);
bezier(209, 323, 141, 298, 190, 310, 186, 266);

fill(255,255,255);
noStroke();
pushMatrix();
translate(10,-5);
bezier(201, 337, 114, 343, 90, 384, 203, 367);
popMatrix();

stroke(0,0,0);
strokeWeight(1);
line(152,352,200,352);

var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

            
            }
            else if(v.t===20){
                
                noFill();
            strokeWeight(5);
stroke(186, 160, 125);
ellipse(200,200,400,400);
strokeWeight(15);
bezier(194, 15, 175, 81, 135, 122, 39, 105);
bezier(15, 247, 104, 232, 108, 162, 39, 105);
bezier(15, 247, 104, 232, 156, 301, 115, 375);
bezier(284, 375, 240, 301, 156, 301, 115, 375);

var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

fill(255, 0, 0);
textAlign(CENTER,CENTER);
textFont("Fantasy",80);
text("Bam!",200,200);
            
            }
            else if(v.t===21){
                noFill();
            
            strokeWeight(5);
stroke(186, 160, 125);
ellipse(200,200,400,400);
strokeWeight(15);
bezier(194, 15, 175, 81, 135, 122, 39, 105);
bezier(15, 247, 104, 232, 108, 162, 39, 105);
bezier(15, 247, 104, 232, 156, 301, 115, 375);
bezier(284, 375, 240, 301, 156, 301, 115, 375);




var l = get(0,0,200,400);
scale(-1,1);
image(l,-300,200);
resetMatrix();

fill(0, 4, 255);
textAlign(CENTER,CENTER);
textFont("Fantasy",80);
text("Pow!",200,200);
            
            }
                   
        resetMatrix();
        
        
        
        if(v.t<20&v.t%2===0){
        var fliy=get(0,0,400,400);
        background(255, 255, 255,0);
        pushMatrix();
        translate(200,200);
        if(v.t!==12&v.t!==18&v.t!==10){
        scale(-1,1);}
        if(v.t===8||v.t===6||v.t===10||v.t===14||v.t===16||v.t===18||v.t===12){scale(-1,-1);}
        image(fliy,0,0,400,400);
        popMatrix();
        }
        
        
        ch.push(get(0,0,400,400));
       
       
        strokeWeight(1);
        noStroke();
        
        resetMatrix();
    }

        
    background(102, 102, 102);
    
    
   if(ani.t>900){v.intro=1;}
    
    
    for(var i=0; i<v.e.length;i+=1){
        if(ins(ani.t)!==undefined){
            if(ani[ins(ani.t)]!==undefined){
       v.e[i].rx(ani[ins(ani.t)][0]);
       v.e[i].ry(ani[ins(ani.t)][1]);
       v.e[i].rz(ani[ins(ani.t)][2]);}
    }
    
    }
    
   
    
    
    pushMatrix();
    translate(200,200);
    
    view.arr=[];
    view.fa=[];
     
    for(var i=0;i<v.e.length;i+=1){


view.arr.push(i,
    (v.e[i].n1[2]+v.e[i].n5[2])/2);
    }
    
    for(var i=0;i<view.arr.length;i+=2){
        view.numb=0;
        for(var j=0;j<view.fa.length;j++){
        
        if(view.arr[i+1]>view.arr[view.fa[j]*2+1]){break;}
        view.numb++;
        }
        view.fa.splice(view.numb,0,view.arr[i]);
        
        }
    
    for(var i=0; i<view.fa.length;i+=1){
        
    v.e[view.fa[i]].make();
    
    }
    ani.t++;
popMatrix();

    v.t++;
    }else{
        sh();
    }

nes.cli=false;
};
