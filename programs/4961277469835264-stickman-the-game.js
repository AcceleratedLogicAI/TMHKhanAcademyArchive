//Thumbnail === 1

//if you find the easter egg put in T&T - meep

//If you would like to name the stickman then do it here.
//https://www.khanacademy.org/computer-programming/sleepy-stickman/4967887911043072


//Hey people I just want to specify that the frog is not a frog. He is a FROWLG.
// https://www.khanacademy.org/computer-programming/worty_the_frowlg/6155947954716672


/*
people who beat the game (not in order)

1. HB_The_Pencil
2. A Reader
3. Sakura
4. ẇȏȏԀʟѧṅԀẇȏʟғ
5. ldreis405
6. cool guy
7. Levi
8. King
9. error code 442 please try again later.
10. bluluc619
and so many more

*/

//Credit to Idreis405 for name

//Mark Thompson was first to vote up and comment
//Hadleyquinn was second to vote up and comment
//Lincoln.blanchard was third to vote up and comment
//Marci 99th vote

/**

How to play

Arrow keys to move when on the level select,

When you are near a character like the fly for ex. push enter to play that level.

When you are playing a level and it is your turn hover your mouse over the attack you want to do.

beat the Frowlg to move on the final level.



**/

/**

battle strategy

When fighting the Frowlg and OhNoes get your health up super high by healing then just burn the crap out of them.

When fighting the Dupskin you may need the Burn attack which you get from the Devil.



**/






var printLink = false;

//{
//{
var creds = [
    "Credit to Idreis405 for name",
    "",
    "OhNoes ----------------- Oh-Noes",
    "the Frowlg ---- Worty the Frowlg",
    "Devil ----------- Starky Sapling",
    "Dupskin ------- Dupskin Ulitmate",
    "Sun -------------------- Winston",
    "Everything else ---- Wort-Head Productions"
    
    
    ];
var fadeIn = 0;
var s = 0;
var mmmmmmmmm = 0;
var part = ["e"];
var cloud = {
x:420,
y:random(0,200),
s:random(1,5)

};
var et =0;
var walk = {
    j:true,
    d: -1,
    moving: true,
    l:{
    x: 200,
    y: 0,
    wx : 200,
    wy : 345
        },
    is : 1,
    left: 0,
    right : 0,
    movement:{
    left: 1,
    right:-1, 
    
    },
    falling : 0
};
var ground = [[-20,300]];
var finlle = false;
var lvlSlct = true;
var talks = [
    "I did it.",
    "He's \nfinally \ngone.",
    "Coder's\nof Khan\ncan now\nrest in\npeace...",
    "knowing\nOh-noes\nis gone.",
    "I'ma \ngonna \nget \nlunch.",
    "And \nhopefully \nnever do \nthis \ncringy \nthing \nagain."
    ];
var stickman = function(x,y,size,angle,emote){

pushMatrix();
translate(x,y);
scale(size);
rotate(angle);
fill(255, 255, 255);
stroke(0, 0, 0);
strokeWeight(2);
if(emote === 0){
//body
line(0,0,0,30);

//Right leg
line(0,30,5,44);

//left leg
line(0,30,-5,44);

//Right Arm
line(0,13,4,25);

//Left Arm
line(0,13,-4,25);

//head
ellipse(0,0,20,20);
arc(-2,0,1,10,-90,90);
arc(3,0,1,10,-90,90);


}
if(emote === 1){
//body
line(0,0,0,30);

//Right leg
line(0,30,5+walk.left,44);

//left leg
line(0,30,-5+walk.right,44);

//Right Arm
line(0,13,4+(walk.right-3),25);

//Left Arm
line(0,13,-4+(walk.left+3),25);

//head
ellipse(0,0,20,20);
arc(-2,0,1,10,-90,90);
arc(3,0,1,10,-90,90);



}
if(emote === 2){
 
//body
line(0,0,0,30);

//Right leg
line(0,30,5,44);

//left leg
line(0,30,-5,44);

//Right Arm
line(0,13,4,25);

//Left Arm
line(0,13,-4,25);

//head
ellipse(0,0,20,20);
arc(-2,0,1,10,0,90);
arc(3,0,1,10,0,90);


   
}
if(emote === 3){
 
//body
line(0,0,0,30);

//Right leg
line(0,30,5,44);

//left leg
line(0,30,-5,44);

//Right Arm
line(0,13,4,25);

//Left Arm
line(0,13,-4,25);

//head
ellipse(0,0,20,20);
arc(-2,0,1,10,-30,90);
arc(3,0,1,10,-30,90);


   
}
if(emote === 4){
    
//body
line(0,0,0,30);

//Right leg
line(0,30,5,44);

//left leg
line(0,30,-5,44);

//Right Arm
line(0,13,3,26);

//Left Arm
line(0,13,-3,26);

//head
ellipse(0,0,20,20);
line(-3,4,-1,4);
line(4,4,2,4);
//extras
fill(0, 0, 0);
textAlign(BASELINE);
textSize(5);
text("Z",12,-10);
textSize(10);
text("Z",17,-15);
textSize(15);
text("Z",21,-24);

}
if(emote === 5){
    
//body
line(0,0,0,30);

//Right leg
line(0,30,5,44);

//left leg
line(0,30,-5,44);

//Right Arm
line(0,13,4,25);

//Left Arm
line(0,13,-4,25);

//head
ellipse(0,0,20,20);
textSize(20);
textAlign(CENTER,CENTER);
text("😲",0,0);
}
if(emote === 6){
    pushMatrix();
    scale(random(1,2));
//body
line(0,11,0,30);

//Right leg
line(0,30,5,44);

//left leg
line(0,30,-5,44);

//Right Arm
line(0,13,11,7);

//Left Arm
line(0,13,-11,7);

//head
ellipse(0,0,20,20);
pushMatrix();
rotate(-14);
line(-5,-6,0,-4);
line(5,-6,1,-4);
arc(-2,0,1,10,-90,0);
arc(3,0,1,10,-90,0);
popMatrix();
popMatrix();
}
if(emote === 7){
//body
line(0,0,0,30);

//Right leg
line(0,30,5,44);

//left leg
line(0,30,-5,44);

//Right Arm
line(0,13,4,25);

//Left Arm
line(0,13,-4,25);

//head
ellipse(0,0,20,20);
arc(-1,0,1,10,0,90);
arc(2,0,1,10,0,90);
strokeWeight(1);
line(-1,7,2,7);

}
if(emote === 8){
//body
line(0,0,0,30);

//Right leg
line(0,30,5,44);

//left leg
line(0,30,-5,44);

//Right Arm
line(0,13,4,25);

//Left Arm
line(0,13,-4,25);

//head
ellipse(0,0,20,20);
textSize(20);
text("😬",-12.5,7);

}
{
if(walk.left === 0){
    walk.movement.left = -    walk.movement.left;
}
if(walk.right === 0){
    walk.movement.right = -    walk.movement.right;
}
if(walk.left === -9){
    walk.movement.left = -    walk.movement.left;
}
if(walk.right === 9){
    walk.movement.right = -    walk.movement.right;
}
walk.left+=walk.movement.left;
walk.right+=walk.movement.right;
}
popMatrix();
};
var WTF = function(x,y,size,angle,emotion){
        var yy = 200;
        var yyy = 3;
        pushMatrix();
        translate(x,y);
        scale(size/200);
        rotate(angle);
        noStroke();

        fill(21, 207, 0);
        ellipse(26.7,200-200,90,90);
        arc(197-170,246-200,200,182,-180,-90);
        fill(0, 0, 0);
        ellipse(179-170,169-200,10,10);
        ellipse(229-170,170-200,10,10);
        fill(21,207,0);
        stroke(0, 0, 0);
        strokeWeight(1);
        arc(223-170,242-200,70,15,-60,161);
        fill(157, 255, 0);
        noStroke();
        ellipse(204-170,210-200,84,70);
        rect(162-170,205-200,84,41,5);
        fill(21,207,0);
        strokeWeight(1);
        stroke(0,0,0);
        arc(118-170,229-200,70,50,-80,14);
        arc(140-170,244-200,70,20,-110,185);
        strokeWeight(10);
        if(emotion === 0){
            line(170-170,155-200,185-170,155-200);
            line(225-170,155-200,235-170,155-200);
            strokeWeight(1);
            stroke(0, 0, 0);
            arc(179-170,167-200,15,10,-180,0);
            arc(229-170,168-200,15,10,-180,0);
            strokeWeight(1);
            noFill();
            arc(204-170,186-200,60,20,-180,0);
        }
        if(emotion === 1){
            line(170-170,155-200,185-165,155-198);
            line(225-175,155-198,235-170,155-200);
            strokeWeight(1);
            stroke(0, 0, 0);
            arc(179-170,167-200,15,10,-180,20);
            arc(229-170,168-200,15,10,-200,0);
            strokeWeight(1);
            noFill();
            arc(204-168,186-196,60,30,-180,0);
        }
        if(emotion === 2){
            strokeWeight(10);
            line(170-170,155-200,185-170,155-210);
            line(225-170,155-210,235-170,155-200);
            strokeWeight(1);
            noFill();
            arc(204-170,186-200,60,20,-180,0);
        }
        if(emotion === 3){
            strokeWeight(10);
            line(170-170,155-200,185-172,155-210);
            line(225-170,155-210,235-170,155-200);
            strokeWeight(1);
            stroke(0, 0, 0);
            arc(179-170,167-193,12,12,-180,0);
            arc(229-170,168-193,12,12,-180,0);
            strokeWeight(1);
            fill(242, 242, 242);
            arc(205-171,186-211,64,36,0,180);
            line(62,-17,6,-17);
        }
        if(emotion === 5){
            strokeWeight(10);
            line(170-170,155-yy,185-170,155-yy);
            line(225-170,155-yy,235-170,155-yy);
            strokeWeight(1);
            stroke(0, 0, 0);
            arc(179-170,167-198,15,10,-180,0);
            arc(229-170,168-198,15,10,-180,0);
            strokeWeight(1);
            fill(242, 242, 242);
            pushMatrix();
            translate(70,-34);
            rotate(180);
            arc(205-171,186-211,64,36,0,180);
            line(62,-17,6,-17);
            popMatrix();
                    yy+=yyy;
        if(yy>=200){
            yyy=-yyy;
        }
        if(yy<=220){
            yyy=-yyy;
            
        }
        }
        if(emotion === 4){
           
            textSize(38);
            text("👁",-16,-14);
            text("👁",36,-14);
            
            
        }
        if(emotion === 6){
            noStroke();
            fill(191, 118, 0);
            ellipse(30,-22,25,25);
            ellipse(45,-22,25,25);
            arc(51,-22,45,26,-25,180);
            arc(25,-22,55,26,-0,202);
            fill(0);
            arc(23,-45,53,54,-180,0);
            ellipse(23,-42,71,10);

        }
        if(emotion === 7){
            strokeWeight(1);
            stroke(0, 0, 0);
            arc(179-170,167-200,15,10,-180,0);
            arc(229-170,168-200,15,10,-180,0);
            fill(255, 0, 0);
            strokeWeight(random(4));
            ellipse(8,-33,20,20);
            ellipse(59,-33,20,20);
            strokeWeight(10);
        line(170-173,155-210,185-170,151-196);
        line(225-176,150-196,235-167,155-210);
        
            noStroke();
        fill(185, 0, 0);
        arc(204-170,209-200,83,80,-186,4);
        
        }
        if(emotion === 8){
            
        }
        if(emotion === 9){
            strokeWeight(1);
            fill(242, 242, 242);
            arc(205-171,186-211,64,36,0,180);
            line(62,-17,6,-17);
            textSize(90);
            text("🕶",-21,1);
            
        }
        if(emotion === 10){
        
            strokeWeight(20);
            stroke(0, 0, 0);
            line(170-172,155-204,185-165,155-198);
            line(225-175,155-198,235-163,155-204);
            strokeWeight(1);
            stroke(0, 0, 0);
            arc(179-170,167-200,15,10,-180,20);
            arc(229-170,168-200,15,10,-200,0);
            strokeWeight(1);
            fill(255);
            arc(204-170,206-196,random(80,86),70,-180,0);
            line(random(70,76),-4,random(-8,-2),-4);
            stroke(175, 0, 0);
            strokeWeight(random(4));
            fill(445,0,0);
            ellipse(random(179,182)-170,169-200,20,20);
            ellipse(random(229,232)-170,170-200,20,20);
            
        }
        popMatrix();
 
 };
 var real = true;
 var fallasleep = 0;
 var ft = 0;
 var rrrr = 0;
 var tttt = 0;
 var fffft = 0;
var startUp = function(reality){


background(255, 255, 255);
textSize(40);
fill(0, 0, 0);
text("Stickman the Game",20,40);
textFont(createFont(" Bold"));
pushMatrix();
translate(0,50);
scale(1.500);
textSize(10);
fill(255, 0, 0);
text("How to play -\n\narrow keys to move\n\npush enter when near a character to play that level\n\nhover mouse over attack name when it is your turn\n\nbeat the Frowlg to move on to the final level\n\nClick to continue",0,0,110,10000);
popMatrix();
textFont(createFont(""));
stickman(200,200,4,0,fallasleep);

ft++;
if(ft>50){
    fallasleep = 2;
}
if(ft>100){
    fallasleep = 0;
}
if(ft>150){
    fallasleep = 2;
}
if(ft>200){
    fallasleep = 4;
}
};
//}
{
var flap = 1;
var fs = 25;
var floi = function(x,y,size){
noStroke();
{
pushMatrix();
translate(x,y);
scale(size);
fill(0, 0, 0,200);
pushMatrix();
rotate(flap);
ellipse(0,0,40,3);
popMatrix();
pushMatrix();
rotate(-flap);
ellipse(0,0,40,3);
popMatrix();
fill(59, 59, 59);
ellipse(0,0,20,20);

popMatrix();
}

flap +=fs;
};
{
    //You need all these vars for animation of the penguin
var p = [];
var flag = -200;
var sped = 1;
var pf = 120;
var pf1 = 120;
var ps = 0.5;
var speedE = 10;
var penguin = function(x,y,size,angle){


pushMatrix();
translate(x,y);
scale(size);
rotate(angle+ -13+(pf/speedE));
noStroke();
fill(255, 153, 51);
ellipse(-35,pf+-32,40,20);

pushMatrix();
translate(0-50,0-30);
fill(255, 227, 125);
ellipse(3,-35,60,60);
ellipse(3,7,50,100);
ellipse(-41,38,100,50);
rect(-111,7,50,42,13);
stroke(0);
arc(-71,18,40,60,8,101);
noStroke();
fill(189, 0, 0);
triangle(-78,-140,-78,-231,120,flag);
fill(255, 255, 255);
textSize(11);
pushMatrix();
text("THE PENGUIN IS COMING",-67,-185);
popMatrix();
fill(150, 150, 150);
rect(-101,-244,30,380,20);
fill(255, 227, 125);
stroke(0, 0, 0);
arc(-103,16,60,10,-90,90);
arc(-103,26,60,10,-90,90);
arc(-103,36,58,8,-90,90);
arc(-103,43,50,5,-90,90);
popMatrix();
fill(0);
ellipse(0,0,140,200);
ellipse(0,0-120,90,90);
rect(0-30,0,100,100,4);
fill(255);
ellipse(0-41,0,55,135);
fill(255, 255, 0);
stroke(0, 0, 0);
triangle(0-80,0+-138,0-26,0-150,0,0-130);
triangle(0-68,0+-137,0-36,0-120,0,0-130);
stroke(255, 255, 255);
fill(0, 0, 0);
ellipse(0+20,0-130,20,20);
fill(255, 227, 125);
noStroke();
pushMatrix();
translate(0+35,0-30);
rotate((angle+ 234)+pf);
ellipse(3,-35,60,60);
ellipse(3,7,50,100);
ellipse(3,68,50,100);
rect(-16,96,40,40,20);
fill(255, 153, 51);

popMatrix();
ellipse(-6,pf1+-22,40,20);
popMatrix();
flag+=sped;
if(flag>-180){
sped=-sped;
}
if(flag<-200){
 sped=-sped;
}
pf1+=-ps;
pf+=ps;
if(pf>130){
    ps=-ps;
}
if(pf<115){
    ps=-ps;
}
};
}
}

{
var lvl = [
    true,
    true,
    true,
    true,
    false
    ];
var select = false;
var world = 0;
var enemyH = {

floi: 1,
Devil:100,
Dupskin:130,
frowlg:290,
OHNO : 400

};
var yourH = 130;

var turn = {
WhoseTurn:false,

yourAttacks:{
punch :{
t : "punched",
dmg : 10
    
    
},
swarm : {
Unlocked : false,    
t:"swarmed",
dmg:20    
    
},
burn:{
Unlocked : false,    
t:"burned",    
dmg:50    
},
heal:{
    Unlocked : false,
    t:"healed",
    dmg:-140
},
POWERSOFTHEFROWLG:{
    Unlocked:true,
    t:"Yep it's time",
    dmg:200
    
}
},
Eattacks:{
t: 0,
floi:"nothing",
Devil:{
t:"burn",
dmg:10    
    
},
Dupskin :{
t:"meep",    
dmg:25    
    
},
Frowlg :{
 t:"meep-ULTIMATE",    
dmg:100    
},
OHNO :{
    t:"BRRRRRRRRRR",
    dmg : random(100)
}

},




};
}
var finalAttack = {
    scene:false,
    sceneNum: 0,
    didIt:false,
    VisualRep:function(){
        
        
    if(finalAttack.sceneNum === 0){
        tttt++;
        background(158, 0, 158);
        fill(255, 255, 255);
        textFont(createFont(" Bold",18));
        text("POWERS OF THE FROWLG I SUMMON THEE",0,20);
        stickman(200,170,2,0,6);
        
        stroke(255, 255, 255);
        strokeWeight(20);
        point(random(400),random(400));
        if(tttt>300){
           finalAttack.sceneNum = 1;
           tttt = 0;
        }
        
    } 
    if(finalAttack.sceneNum === 1){
        background(255, 255, 255);
        tttt++;
        if(tttt<300){
        WTF(200,260,300,0,7);
        pushMatrix();
        translate(250,250);
        rotate(rrrr);
        rrrr+=50;
        scale(0.500);
        imageMode(CENTER);
        image(getImage("creatures/OhNoes"),0,0);
        popMatrix();
        for (var i = 0; i<part.length; i++){
            var m = random(-220,40);
            var d = random(700, 700);
    if(part.length<tttt){
    part.push([351,447,300+cos(m)*d, 300+sin(m)*d,color(random(255),random(255),random(255     ))]);}
            ellipse(part[i][2],part[i][3],20,20);
            if(part[i][2]<250){
                part[i][2]+=5;
            }
            if(part[i][2]>250){
                part[i][2]-=5;
            }
            if(part[i][3]<250){
                part[i][3]+=5;
            }
            if(part[i][3]>250){
                part[i][3]-=5;
            }
        }
        
        }
        if(tttt>300){
        WTF(200,260,300,0,10);
        fill(255, 255, 255);
        ellipse(200,200,s,s);
        s+=random(1,5);
        part.length = 0;
        if(s>700){
            finalAttack.sceneNum = 2;
        }
        }
    }
    if(finalAttack.sceneNum === 2){
        
        background(255, 255, 255);
        stickman(150,200,9,0,mmmmmmmmm);
        fill(255, 0, 0);
        text(talks[fffft],300,50);
        if(fffft===4){
            mmmmmmmmm = 7; 
        }if(fffft===5){
            mmmmmmmmm = 8;
            fill(0,0,0,fadeIn);
            rect(0,0,401,601);
            fadeIn++;
            fill(255, 255, 255);
            text("THE END",140,200);
            if(fadeIn>255){
            fill(255,255,255);
            text("or is it?",230,200);
            for(var i = 0; i<creds.length; i++){
                textSize(10);
                text(creds[i],100,(i*20)+240);
            }
            if(fadeIn>355){
                finalAttack.didIt = true;
                world = 0;
            }
            }
        
            }
    }
    
    }
    
    
};
{
draw = function() {

    if(real === true){
        startUp();
    }else{
        {
  pushMatrix();
    
    
    background(100000);
    if(turn.yourAttacks.burn.Unlocked === true){
        background(0, 255, 255);
        fill(213, 232, 0);
        for(var i = 0; i<400; i+=360/6){
            
            pushMatrix();
            translate(365,25);
            rotate(i);
            triangle(-10,10,10,20,0,60);
            popMatrix();
        }
        image(getImage("creatures/Winston"),340,3,50,50);
    }
     if(finalAttack.didIt === true){
         if(turn.yourAttacks.heal.Unlocked === true){
        fill(0, 255, 51);
        rect(1,370,398,400);
        
    }
    penguin(220,280,1,0);
    noFill();
    if(printLink === false){
    println("\n\n\nStickman the Game 2\n\nhttps://www.khanacademy.org/computer-programming/stickman-the-game-2-wip/4957401362513920");
    printLink = true;
    }
    }   
    
    if(turn.yourAttacks.heal.Unlocked === true){
        if(finalAttack.didIt === false){
                fill(0, 255, 51);
        rect(1,370,398,400);
        }
        fill(255, 255, 255);
        noStroke();
        ellipse(cloud.x,cloud.y,40,20);
        ellipse(cloud.x+30,cloud.y,40,20);
        ellipse(cloud.x+20,cloud.y-10,40,20);
        stroke(0, 0, 0);
        cloud.x-=cloud.s;
        if(cloud.x<-50){
            cloud.x = 450;
            cloud.y = random(230);
            cloud.s = random(1,5);
        }
        
        
      
            }
    
    
    {
        walk.l.y+=walk.falling;
        if(walk.moving === true){
            walk.is = 1;
            et = 0;
                if(walk.d === 1){
                    if(walk.l.x<300){
                walk.l.x+=5;
                    }
                }else{
                    if(walk.l.x>100){
                 walk.l.x-=5;    
                    }
                }
            
        }else{
            if(et<100){
            walk.is = 0;
            }
            if(et>100&&et<150){
                walk.is = 2;
            }
            if(et>150&&et<250){
                walk.is = 0;
            }
            if(et>250){
                walk.d = 1;
                walk.is = 4;
                noFill();
            }
            et++;
        }
    }
    if(lvlSlct === true){
    
    
        yourH = 130;
    for(var i = 0; i<ground.length; i++){
     {   
        if(walk.l.y>ground[i][1]-20&&walk.l.x>(ground[i][0]+walk.l.wx)-5&&walk.l.x<(ground[i][0]+walk.l.wx)+21&&(walk.l.y>ground[i][1]+40)!==true){
           walk.falling = 0;
            walk.l.y = ground[i][1]-20;
            walk.j = true;
        }
       
     }   
     if(turn.yourAttacks.swarm.Unlocked === true){
        fill(61, 158, 0);
     }
        rect(ground[i][0]+walk.l.wx,ground[i][1],20,20);
    
    
    
    }
    for(var x = 0; x<10; x++){
        if(ground.length<9){
        ground.push([(x*20)-40,(-x*20)+340]);
        }
        if(ground.length>8&&ground.length<100){
          ground.push([(x*20)+120,100]);  
          ground.push([(x*20)+120,180]);  
        }
        if(ground.length>99&&ground.length<300){
          ground.push([(-x*20)-40,320]);  
          ground.push([(-x*20)-120,100]);  
          ground.push([(-x*20)-120,180]);
          if(finlle === true){
          ground.push([(x*20)+320,180]);
          ground.push([(x*20)+500,180]);
        }
        }
        
        
        
    }
    imageMode(CORNER);
    image(getImage("avatars/duskpin-ultimate"),walk.l.wx+200,-20);
    image(getImage("avatars/starky-sapling"),walk.l.wx-320,5,100,100);
    WTF(walk.l.wx-252,155,102,0,-1);
    floi(walk.l.wx-215,285,0.300);
    if(lvl[0]===true&&select === true&&walk.l.y>=200&&walk.l.x<102){
        enemyH.floi = 2;
        world = 1;
       
    }
    if(lvl[1]===true&&select === true&&walk.l.x<=105&&walk.l.y<=99){
      world = 2;  
    }
    if(lvl[3]===true&&select === true&&walk.l.x<=105&&walk.l.y<=200&&walk.l.y>=100){
      world = 4;  
      
    }
    if(lvl[2]===true&&select === true&&walk.l.y<=100&&walk.l.x>=295){
      world = 3;  
      
    }
    if(lvl[4]===true&&select === true&&walk.l.x>295&&walk.l.y<=200&&walk.l.y>=100){
        world = 5;
    }
    
        
    if(finlle === true){
        pushMatrix();
        translate(walk.l.wx+700,82);
        scale(-1,1);
        image(getImage("creatures/OhNoes-Happy"),0,0);
        popMatrix();
    
    }
    {
    if(keyCode === UP&&keyIsPressed){
        walk.moving = true;
        if(walk.j === true){
        walk.j = false;
        walk.falling = -15;
        }
        if(walk.d === 1 && walk.l.x>299){
            walk.l.wx-=5;
        }
         if(walk.d === -1 && walk.l.x<101){
            walk.l.wx+=5;
        }
    }
    if(keyCode === LEFT&&keyIsPressed){
        walk.moving = true;
     if(walk.l.x>100){
     walk.d = -1;   
     }else{
         walk.l.wx += 5;
     }
    
    }
    if(keyCode === RIGHT&&keyIsPressed){
        walk.moving = true;
    if(walk.l.x<300){ 
     walk.d = 1;   
    }else{
        walk.l.wx -= 5;
    }
    
    }
    if(keyCode === 10){
        select = true;
    }else{
        select = false;
    }
    
    if(keyIsPressed !== true){
        walk.moving = false;
    }
     if(walk.l.y<500){
            walk.falling += 1;
        }else{
            walk.falling = 0;
            walk.l.y = 0;
            walk.l.x = 200;
            walk.l.wx = 200;
        }
        
    }
    
    
    
    
    
    pushMatrix();
    translate(walk.l.x,walk.l.y-25);
    scale(walk.d,1);
    stickman(0,0,1,0,walk.is);
    popMatrix();
    }else{
        ground.length = 0;
    }
    
    if(world === 0){
       
       lvlSlct = true; 
    }
    if(world === 1){
       lvlSlct = false;
      
       background(252, 252, 252);
       fill(0, 0, 0,100);
       rect(0,340,400,100);
       stickman(100,300,1.300,0,0);
    stroke(0, 0, 0);
       strokeWeight(2);
       floi(320,320,0.4);
       fill(51, 45, 45);
       if(turn.WhoseTurn === true){
           fill(255, 0, 0);
       }
       rect(0,0,140,50);
       fill(51, 45, 45);
       if(turn.WhoseTurn === false){
           fill(255, 0, 0);
       }
       rect(223,0,180,50);
       textSize(30);
       fill(255, 255, 255);
       text("Harmless fly",230,30);
       text("You",10,30);
       fill(51,45,45);
       text("VS",160,35);
       fill(26, 255, 0);
       rect(3,34,yourH,10);
       rect(230,34,enemyH.floi,10);
       if(enemyH.floi <= 0){
           lvl[1]= true;
           enemyH.floi = 1;
           turn.yourAttacks.swarm.Unlocked = true; 
           world = 0;
           turn.WhoseTurn = false;
           println("good job you killed the poor defensless fly\nand gained the ability to swarm your enemy");
           walk.l.x = 200;
           walk.l.y = 0;
           walk.l.wx = 200;
           turn.WhoseTurn = true; 
            et = 0;
       }
       
      if(turn.WhoseTurn === true){
           fill(255, 0, 0);
           rect(0,70,67,230);
           fill(0, 0, 0);
           rect(0,85,20,20);
           fill(255, 255, 255);
           textSize(24);
           text("punch",0,100);
           if(turn.yourAttacks.heal.Unlocked === true){
               fill(0, 0, 0);
                rect(0,173,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("heal",0,190);
               if(mouseX<67&&mouseY>183&&mouseY<183+20){
               {
               yourH-=turn.yourAttacks.heal.dmg;
               println("you healed yourself");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.burn.Unlocked === true){
               fill(0, 0, 0);
                rect(0,143,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("burn",0,160);
               if(mouseX<67&&mouseY>143&&mouseY<143+20){
               {
               enemyH.floi-=turn.yourAttacks.burn.dmg;
               println("you " +turn.yourAttacks.burn.t+ " the poor fly");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.swarm.Unlocked === true){
                fill(0, 0, 0);
                rect(0,115,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("swarm",0,130);
           if(mouseX<67&&mouseY>115&&mouseY<130){
               {
                   enemyH.floi-=turn.yourAttacks.swarm.dmg;
                   println("you " +turn.yourAttacks.swarm.t+ " the poor fly");
                   turn.WhoseTurn = false;
                   turn.Eattacks.t = 0;
               }
           }
           }
           if(mouseX<67&&mouseY>85&&mouseY<105){
               {
               enemyH.floi-=turn.yourAttacks.punch.dmg;
               println("you " +turn.yourAttacks.punch.t+ " the poor fly");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
       }
       if(turn.WhoseTurn === false){
          turn.Eattacks.t +=1;
          if(turn.Eattacks.t > 50){
              println("the harmless fly did " +turn.Eattacks.floi + ".");
              turn.Eattacks.t = 0;
              turn.WhoseTurn = true;
          }
           
           
       }
   }
    if(world === 2){
       lvlSlct = false;
       background(252, 252, 252);
       fill(0, 0, 0,100);
       rect(0,340,400,100);
       stickman(100,300,1.300,0,0);
       image(getImage("avatars/starky-sapling"),260,240);
       fill(51, 45, 45);
       if(turn.WhoseTurn === true){
           fill(255, 0, 0);
       }
       rect(0,0,140,50);
       fill(51, 45, 45);
       if(turn.WhoseTurn === false){
           fill(255, 0, 0);
       }
       rect(223,0,180,50);
       textSize(30);
       fill(255, 255, 255);
       text("Devil",230,30);
       text("You",10,30);
       fill(51,45,45);
       text("VS",160,35);
       fill(26, 255, 0);
       rect(3,34,yourH,10);
       rect(230,34,enemyH.Devil,10);
       if(yourH <= 0){
            et = 0;
           enemyH.Devil = 100;
           world = 0;
           turn.WhoseTurn = false;
           walk.l.x = 200;
           walk.l.y = 0;
           walk.l.wx = 200;
           println("you were about to die but god saved your bacon.");
       }
       if(enemyH.Devil <= 0){
        lvl[3]= true;
            et = 0;
           enemyH.Devil = 100;
           turn.yourAttacks.swarm.Unlocked = true; 
           world = 0;
           turn.WhoseTurn = false;
           println("good job you killed the poor defensless Devil\nand gained the ability to burn your enemy");
           walk.l.x = 200;
           walk.l.y = 0;
           walk.l.wx = 200;
           turn.yourAttacks.burn.Unlocked = true;    
       }
       
       if(turn.WhoseTurn === true){
           fill(255, 0, 0);
           rect(0,70,67,230);
           fill(0, 0, 0);
           rect(0,85,20,20);
           fill(255, 255, 255);
           textSize(24);
           text("punch",0,100);
           
           if(turn.yourAttacks.heal.Unlocked === true){
               fill(0, 0, 0);
                rect(0,173,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("heal",0,190);
               if(mouseX<67&&mouseY>183&&mouseY<183+20){
               {
               yourH-=turn.yourAttacks.heal.dmg;
               println("you healed yourself");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.burn.Unlocked === true){
               fill(0, 0, 0);
                rect(0,143,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("burn",0,160);
               if(mouseX<67&&mouseY>143&&mouseY<143+20){
               {
               enemyH.Devil-=turn.yourAttacks.burn.dmg;
               println("you " +turn.yourAttacks.burn.t+ " the poor Devil");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.swarm.Unlocked === true){
                fill(0, 0, 0);
                rect(0,115,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("swarm",0,130);
           if(mouseX<67&&mouseY>115&&mouseY<130){
               {
                   enemyH.Devil-=turn.yourAttacks.swarm.dmg;
                   println("you " +turn.yourAttacks.swarm.t+ " the poor devil");
                   turn.WhoseTurn = false;
                   turn.Eattacks.t = 0;
               }
           }
           }
           if(mouseX<67&&mouseY>85&&mouseY<105){
               {
               enemyH.Devil-=turn.yourAttacks.punch.dmg;
               println("you " +turn.yourAttacks.punch.t+ " the poor Devil");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
       }
       if(turn.WhoseTurn === false){
          turn.Eattacks.t +=1;
          if(turn.Eattacks.t > 50){
              println("the harmless devil did " +turn.Eattacks.Devil.t + ".");
              yourH-=turn.Eattacks.Devil.dmg;
              turn.Eattacks.t = 0;
              turn.WhoseTurn = true;
          }
           
           
       }
   }
    if(world === 3){
       lvlSlct = false;
       background(252, 252, 252);
       fill(0, 0, 0,100);
       rect(0,340,400,100);
       stickman(100,300,1.300,0,0);
       image(getImage("avatars/duskpin-ultimate"),260,240);
       fill(51, 45, 45);
       if(turn.WhoseTurn === true){
           fill(255, 0, 0);
       }
       rect(0,0,140,50);
       fill(51, 45, 45);
       if(turn.WhoseTurn === false){
           fill(255, 0, 0);
       }
       rect(223,0,180,50);
       textSize(30);
       fill(255, 255, 255);
       text("Dupskin",230,30);
       text("You",10,30);
       fill(51,45,45);
       text("VS",160,35);
       fill(26, 255, 0);
       rect(3,34,yourH,10);
       rect(230,34,enemyH.Dupskin,10);
       if(yourH <= 0){
           lvl[4]= true;
            et = 0;
           enemyH.Dupskin = 130;
           world = 0;
           turn.WhoseTurn = false;
           walk.l.x = 200;
           walk.l.y = 0;
           walk.l.wx = 200;
           println("you were about to die but god saved your bacon.");
       }
       if(enemyH.Dupskin <= 0){
            et = 0;
           enemyH.Dupskin = 130;
           turn.yourAttacks.heal.Unlocked = true; 
           world = 0;
           turn.WhoseTurn = false;
           println("good job you killed the poor defensless Dupskin\nand gained the ability to heal yourself");
           walk.l.x = 200;
           walk.l.y = 0;
           walk.l.wx = 200;
           turn.yourAttacks.burn.Unlocked = true;    
       }
       
       if(turn.WhoseTurn === true){
           fill(255, 0, 0);
           rect(0,70,67,230);
           fill(0, 0, 0);
           rect(0,85,20,20);
           fill(255, 255, 255);
           textSize(24);
           text("punch",0,100);
           if(turn.yourAttacks.heal.Unlocked === true){
               fill(0, 0, 0);
                rect(0,173,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("heal",0,190);
               if(mouseX<67&&mouseY>183&&mouseY<183+20){
               {
               yourH-=turn.yourAttacks.heal.dmg;
               println("you healed yourself");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.burn.Unlocked === true){
               fill(0, 0, 0);
                rect(0,143,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("burn",0,160);
               if(mouseX<67&&mouseY>143&&mouseY<143+20){
               {
               enemyH.Dupskin-=turn.yourAttacks.burn.dmg;
               println("you " +turn.yourAttacks.burn.t+ " the poor Dupskin");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.swarm.Unlocked === true){
                fill(0, 0, 0);
                rect(0,115,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("swarm",0,130);
           if(mouseX<67&&mouseY>115&&mouseY<130){
               {
                   enemyH.Dupskin-=turn.yourAttacks.swarm.dmg;
                   println("you " +turn.yourAttacks.swarm.t+ " the poor Dupskin");
                   turn.WhoseTurn = false;
                   turn.Eattacks.t = 0;
               }
           }
           }
           if(mouseX<67&&mouseY>85&&mouseY<105){
               {
               enemyH.Dupskin-=turn.yourAttacks.punch.dmg;
               println("you " +turn.yourAttacks.punch.t+ " the poor Dupskin");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
       }
       if(turn.WhoseTurn === false){
          turn.Eattacks.t +=1;
          if(turn.Eattacks.t > 50){
              println("the harmless Dupskin did " +turn.Eattacks.Dupskin.t + ".");
              yourH-=turn.Eattacks.Dupskin.dmg;
              turn.Eattacks.t = 0;
              turn.WhoseTurn = true;
          }
           
           
       }
   }
    if(world === 4){
       lvlSlct = false;
       background(252, 252, 252);
       fill(0, 0, 0,100);
       rect(0,340,400,100);
       stickman(100,300,1.300,0,0);
       pushMatrix();
       translate(360,270);
       scale(-1,1);
       WTF(0,0,400,0,10);
       stroke(0, 0, 0);
       strokeWeight(3);
       popMatrix();
       fill(51, 45, 45);
       if(turn.WhoseTurn === true){
           fill(255, 0, 0);
       }
       rect(0,0,140,50);
       fill(51, 45, 45);
       if(turn.WhoseTurn === false){
           fill(255, 0, 0);
       }
       rect(223,0,180,50);
       textSize(21);
       fill(255, 255, 255);
       text("Worty-The-Frowlg",230,27);
       textSize(30);
       text("You",10,30);
       fill(51,45,45);
       text("VS",160,35);
       fill(26, 255, 0);
       rect(3,34,yourH,10);
       rect(230,34,enemyH.frowlg,10);
       if(yourH <= 0){
           lvl[5]= true;
            et = 0;
           enemyH.Dupskin = 130;
           world = 0;
           turn.WhoseTurn = false;
           walk.l.x = 200;
           walk.l.y = 0;
           walk.l.wx = 200;
           println("you were about to die but god saved your bacon.");
       }
       if(enemyH.frowlg <= 0){
           lvl[4] = true;
            et = 0;
           enemyH.frowlg = 290;
           turn.yourAttacks.heal.Unlocked = true; 
           world = 0;
           turn.WhoseTurn = false;
           println("good job you killed the poor defensless Frowlg\nand gained the ability to go on to the final stage");
           walk.l.x = 200;
           walk.l.y = 0;
           walk.l.wx = 200;
          finlle = true; 
          turn.yourAttacks.POWERSOFTHEFROWLG.t = "Yep it's time";
       }
       
       if(turn.WhoseTurn === true){
           fill(255, 0, 0);
           rect(0,70,67,230);
           fill(0, 0, 0);
           rect(0,85,20,20);
           fill(255, 255, 255);
           textSize(24);
           text("punch",0,100);
           if(turn.yourAttacks.heal.Unlocked === true){
               fill(0, 0, 0);
                rect(0,173,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("heal",0,190);
               if(mouseX<67&&mouseY>183&&mouseY<183+20){
               {
               yourH-=turn.yourAttacks.heal.dmg;
               println("you healed yourself");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.burn.Unlocked === true){
               fill(0, 0, 0);
                rect(0,143,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("burn",0,160);
               if(mouseX<67&&mouseY>143&&mouseY<143+20){
               {
               enemyH.frowlg-=turn.yourAttacks.burn.dmg;
               println("you " +turn.yourAttacks.burn.t+ " the poor Frowlg");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.swarm.Unlocked === true){
                fill(0, 0, 0);
                rect(0,115,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("swarm",0,130);
           if(mouseX<67&&mouseY>115&&mouseY<130){
               {
                   enemyH.frowlg-=turn.yourAttacks.swarm.dmg;
                   println("you " +turn.yourAttacks.swarm.t+ " the poor Frowlg");
                   turn.WhoseTurn = false;
                   turn.Eattacks.t = 0;
               }
           }
           }
           if(mouseX<67&&mouseY>85&&mouseY<105){
               {
               enemyH.frowlg-=turn.yourAttacks.punch.dmg;
               println("you " +turn.yourAttacks.punch.t+ " the poor Frowlg");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
       }
       if(turn.WhoseTurn === false){
          turn.Eattacks.t +=1;
          if(turn.Eattacks.t > 50){
              println("the harmless frowlg did " +turn.Eattacks.Frowlg.t + ".");
              yourH-=turn.Eattacks.Frowlg.dmg;
              turn.Eattacks.t = 0;
              turn.WhoseTurn = true;
          }
           
           
       }
   }
    if(world === 5){
       lvlSlct = false;
       background(252, 252, 252);
       fill(0, 0, 0,100);
       rect(0,340,400,100);
       stickman(100,300,1.300,0,0);
       pushMatrix();
       translate(400,200);
       scale(-1,1);
       image(getImage("creatures/OhNoes-Hmm"),0,0,200,200);
       
       strokeWeight(3);
       popMatrix();
       fill(51, 45, 45);
       if(turn.WhoseTurn === true){
           fill(255, 0, 0);
       }
       rect(0,0,140,50);
       fill(51, 45, 45);
       if(turn.WhoseTurn === false){
           fill(255, 0, 0);
       }
       rect(223,0,180,50);
       textSize(21);
       fill(255, 255, 255);
       text("Oh-Noes",230,27);
       textSize(30);
       text("You",10,30);
       fill(51,45,45);
       text("VS",160,35);
       fill(26, 255, 0);
       rect(3,34,yourH,10);
       rect(230,34,enemyH.OHNO,10);
       if(yourH <= 0){
           lvl[5]= true;
            et = 0;
           enemyH.OHNO = 400;
           world = 0;
           turn.WhoseTurn = false;
           walk.l.x = 200;
           walk.l.y = 0;
           walk.l.wx = 200;
           println("you were about to die but god saved your bacon.");
       }
       if(enemyH.OHNO <= 0){
           finalAttack.scene = true;
           if(finalAttack.scene === true){
               world = 6;
       
    }
       }
       
       if(turn.WhoseTurn === true){
           fill(255, 0, 0);
           rect(0,70,67,230);
           fill(0, 0, 0);
           rect(0,85,20,20);
           fill(255, 255, 255);
           textSize(24);
           text("punch",0,100);
           if(turn.yourAttacks.heal.Unlocked === true){
               fill(0, 0, 0);
                rect(0,173,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("heal",0,190);
               if(mouseX<67&&mouseY>183&&mouseY<183+20){
               {
               yourH-=turn.yourAttacks.heal.dmg;
               println("you healed yourself");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.burn.Unlocked === true){
               fill(0, 0, 0);
                rect(0,143,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("burn",0,160);
               if(mouseX<67&&mouseY>143&&mouseY<143+20){
               {
               enemyH.OHNO-=turn.yourAttacks.burn.dmg;
               println("you " +turn.yourAttacks.burn.t+ " the poor OHNOES");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
               
           }
           if(turn.yourAttacks.swarm.Unlocked === true){
                fill(0, 0, 0);
                rect(0,115,20,20);
                fill(255, 255, 255);
                textSize(21);
                text("swarm",0,130);
           if(mouseX<67&&mouseY>115&&mouseY<130){
               {
                   enemyH.OHNO-=turn.yourAttacks.swarm.dmg;
                   println("you " +turn.yourAttacks.swarm.t+ " the poor OHNOES");
                   turn.WhoseTurn = false;
                   turn.Eattacks.t = 0;
               }
           }
           }
           if(mouseX<67&&mouseY>85&&mouseY<105){
               {
               enemyH.OHNO-=turn.yourAttacks.punch.dmg;
               println("you " +turn.yourAttacks.punch.t+ " the poor OHNOES");
               turn.WhoseTurn = false;
                turn.Eattacks.t = 0;
               }
           }
       }
       if(turn.WhoseTurn === false){
          turn.Eattacks.t +=1;
          if(turn.Eattacks.t > 50){
              println("the harmless OHNOES did " +turn.Eattacks.OHNO.t + ".");
              yourH-=turn.Eattacks.OHNO.dmg;
              turn.Eattacks.t = 0;
              turn.WhoseTurn = true;
          }
           
           
       }
   }
   if(world === 6){
        finalAttack.VisualRep();
   }

   
    popMatrix();   
}
    
    }
    mouseClicked = function(){
    if(real === true){
        real = false;
    }
    if(finalAttack.sceneNum === 2){
        if(fffft<talks.length-1){
        fffft +=1;
        }
    }
    
    };
    
    if(keyCode === 49){
        fallasleep = 0;
        startUp();
        var e = get(0,0,400,400);
        image(e,0,0,400,500);
        noLoop();
    }
};    
    
}
//}
