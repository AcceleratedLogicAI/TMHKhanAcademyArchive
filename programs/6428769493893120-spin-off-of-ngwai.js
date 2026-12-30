/**
Player 1 controls:

W: Accelerate
A: Turn Left
S: Decelerate
D: Turn Right

Q + W: Fire fore torpedo
Q + S: Fire aft torpedo

E: Cloak


UP: Accelerate
LEFT: Turn Left
DOwN: Decelerate
RIGHT: Turn Right

/ + UP: Fire fore torpedo
/ + DOwN: Fire aft torpedo

SHIFT: Cloak



**/

//Single player = 1 Two player = 2

var GameMode = 2;

//How many ships there are of the enemy.
var Total_Amount_Of_Bad_Ships = 40;

//Good Ships Each Amount
var GSEA = 20;
var al = 200;
//Ship types. press the little arrow next to the number 40 to open up the ship list.
/**
 * Klingons
0 = Negh'Var
1 = Vor'Cha
2 = Klingon Bird of Prey (Prototype)
3 = K'Tinga
4 = Klingon Bird of Prey (Normal)
 
 * Federation
5 = Defiant
6 = Galaxy
7 = Excelsior
8 = Constitution
9 = Miranda
10 = Oberth

 * Romulans
11 = Romulan Bird of Prey
12 = Romulan Warbird (D'Deridex)

 * Dominion
13 = Jem'Hadar Light Battle Cruiser
14 = Jem'Hadar Attack Ship

 * Breen
15 = Breen Warship
16 = Chel Boalg 

17 = Tholian

18 = D'Kora

19 = Borg Cube (Work In Progress)

**/

//Range minimum for bad ships
var rangel = -0.4;

//Range maximum
var rangeg = 28.4;

//Borg In Progress
var assimilate = round(random(0,5000));

//Good ship ranges
var rangelp = -0.4;
var rangegp = 27.4;

//Who is winning the war.
var tug_o_war = 100;

var wr = [2,12,13,4,0,-6,16,22,2,1,-6,19,2,0,1,7,-8,4,14,1,19,9,-1,4,0,6,3,3,3,0,16,10,1,0,0,8,3,8,5,1,-11,-18,3,4,0,-11,-14,26,23,1,-2,-13,1,24,0,-10,14,26,2,1,-19,-2,1,20,1,-9,-15,23,13,1,-2,-17,8,32,0,-11,12,26,2,1,-11,18,20,0,0,-10,4,1,12,1,10,-2,6,4,1,-16,-15,33,17,0,-8,-10,22,28,0,18,-10,0,24,0,-9,4,7,14,0,-6,9,13,5,0,6,8,1,1,1,12,-7,3,4,0,18,7,0,9,1,-2,2,16,9,0,-10,-7,16,15,1,-9,-16,23,0,0,17,-4,0,12,1,-20,14,30,3,1,-4,-4,15,12,1,2,2,13,7,1,-7,-2,15,9,0,-11,11,29,5,0,18,-16,0,18,1,-5,-7,20,19,0,9,14,4,2,1,10,-4,3,2,0,3,0,2,11,1,7,20,3,-1,0,16,18,2,0,1,9,-14,8,13,0,14,-10,2,2,0,-18,8,35,4,0,-3,12,2,4,1,1,1,8,15,0,0,4,0,6,0,2,-19,16,29,0
];

var soundz = [getSound("retro/boom1"),getSound("retro/boom2"),getSound("retro/hit2"),getSound("retro/laser1"),getSound("retro/laser2"),getSound("retro/thruster-short"),getSound("rpg/battle-spell")];
{
var keys=[key];



keyPressed = function () {
    keys[keyCode] = true;
};

keyReleased = function () {
    keys[keyCode] = false;
};
}
keys[191]=false;
keys[81]=false;
/*
if (type===1) {
    playSound(getSound("retro/boom1"));
    
}
if (type===2) {
    playSound(getSound("retro/boom2"));
    
}
if (type===3) {
    playSound(getSound("retro/hit2"));
    
}
if (type===4) {
    playSound(getSound("retro/laser1"));
    
}
if (type===5) {
    playSound(getSound("retro/laser2"));
    
}
if (type===6) {
    playSound(getSound("retro/thruster-short"));
    
}
if (type===7) {
    playSound(getSound("rpg/battle-spell"));
    
}
*/
var volum = 1;
var haveSound = true;
var sound = function (type) {
if (haveSound===true) {
    soundz[type-1].audio.volume = volum;
playSound(soundz[type-1]);
}
};
var oAItt = 0;
var tAItt = 0;

var trAI = 0;
var er = 0;
var ordType = 0;
{
var warpNacelle = function (x,y,r,s) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
fill(190);
rect(-1,2,2,10,5);
ellipse(0,12.5+2,2,25);


fill(210);

ellipse(0,14.5,1.25,20);


fill(220);

ellipse(0,10,1,10);

fill(0,255,255,100);
arc(0,4.5,1,5,-140,-40);

popMatrix();
};
var warpNacelle2 = function (x,y,r,s) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
fill(190);
rect(-1,2,2,10,5);
arc(0,3,2,5,-180,0);

ellipse(0,12.5+2,2,25);


fill(210);

ellipse(0,14.5,1.25,20);


fill(0,50,100);

arc(0,4,1.5,3,-180,0);
arc(0,20,1.5,3,0,180);
quad(-0.75,4,0.75,4,0.75,20,-0.75,20);

fill(0,100,100);

arc(0,4,0.5,3,-180,0);
arc(0,20,0.5,3,0,180);
quad(-0.25,4,0.25,4,0.25,20,-0.25,20);

popMatrix();
};
var thing1 = function (x,y,r,s1,s2) {
        
        noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s1,s2);
    
    fill(100);
    
    quad(-5,-10,5,-10,3,-12,-3,-12);
    quad(-5,-10,5,-10,5,10,-5,10);
    
    
    noFill();
    strokeWeight(0.5);
    stroke(50);
    arc(-4.5,0,3,3,-90,90);
    arc(-4.5,-10,3,3,-45,90);
    arc(-2.5,-5,3,3,0,360);
    arc(-3,-2,3,3,-70,80);
    arc(-2.5,-8,3,3,90,250);
    
    arc(4.5,0,3,3,90,270);
    arc(4.5,-10,3,3,90,225);
    arc(2.5,-5,3,3,0,360);
    arc(3,-2,3,3,70,260);
    arc(2.5,-8,3,3,-70,90);
    
    arc(0,-5,3,3,-120,-60);
    
    
    
    
    arc(-2.5,5,3,3,0,360);
    arc(-3,2,3,3,-70,80);
    arc(-2.5,8,3,3,90,250);
    
    
    
    arc(2.5,5,3,3,0,360);
    arc(3,2,3,3,70,260);
    arc(2.5,8,3,3,-70,90);
    
    arc(0,5,3,3,-120,-60);
    
    arc(0,0,4,4,0,360);
    
    strokeWeight(1);
    noStroke();
    popMatrix();
        
        };
var look1 = function (x,y,r,s,c,a) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    pushMatrix();
    translate(0,1.25);
    warpNacelle(-11,-5,0,1);
    warpNacelle(11,-5,0,1);
    
    fill(160);
ellipse(0,-5,25,25);
    for (var i = 25; i>0; i-=2.5) {

fill(255,255,255,55);
//arc(0,-10,i,i,-140,-40);

fill(255,255,255,100-i*3);
arc(0,-5,i,i,0,360);



}
for (var i = 360; i>0; i-=22.5) {
pushMatrix();
translate(0,-5);

rotate(i);

stroke(140,140,140,20);
strokeWeight(0.25);

line(0,0,-12.5,0);

strokeWeight(1);
noStroke();
popMatrix();

}
    

    
    fill(200,200,200);
    triangle(0,-5,-10.75,1.5,10.75,1.5);
    
    quad(7.5,9,-7.5,9,-10.75,1.5,10.75,1.5);
    
    triangle(0,10.5,-7.5,9,7.5,9);
    
    arc(0,10,4,3.5,-13,180+13);

    for (var i = 0; i<=10; i+=1.5) {
        
        
        
        fill(255,255,255,20);
    triangle(0,-5,-i-0.75,1.5,i+0.75,1.5);
    
    
    quad(i*(7.5/10),9,-i*(7.5/10),9,-i-0.75,1.5,i+0.75,1.5);
    
    
    triangle(0,10.5,-i*(7.5/10),9,i*(7.5/10),9);
    
    
        
    }
    
    
    
    fill(210);
    arc(0,-5,25,25,25,32);
    arc(0,-5,25,25,148,155);
    
    
        
        
        
        
    fill(225);
arc(0,-5,3.5,3.5,-180,0);
arc(0,-5,3.5,5,0,180);

fill(235);
arc(0,-5,2,2,-180,0);
arc(0,-5,2,3,0,180);


    
fill(180);
ellipse(0,5.5,3,3);

fill(0,100,200);
ellipse(0,10,2.5,2.5);
fill(220);
ellipse(0,-5,1,1);

for (var i = 0; i<=5; i++) {
fill(255,255,255,45);
ellipse(0,10,i/2,i/2);
ellipse(0,10,i/4,i/4);
fill(255,255,255,105);
ellipse(0,-5,i/5,i/5);
}
    
    
    fill(50,50,50,200);
    quad(-3,2.5,-6,2.5,-6,9.25,-3,10);
    quad(3,2.5,6,2.5,6,9.25,3,10);
    
    quad(-3,2.5,-6,2.5,-5.5,1.5,-3.5,1.5);
    quad(3,2.5,6,2.5,5.5,1.5,3.5,1.5);
    
    fill(50,50,75);
    
    quad(-7.5,-1.5,-6.5,-2,-6.5,0.5,-7.5,0.5);
    quad(7.5,-1.5,6.5,-2,6.5,0.5,7.5,0.5);
    
    noFill();
    strokeWeight(0.5);
    
    stroke(150);
    line(-7,0,-7,-3);
    line(7,0,7,-3);
    
    strokeWeight(1);
    noStroke();
    
    fill(200);
    arc(-7,1,1.5,3,-180,0);
    arc(7,1,1.5,3,-180,0);
    
    
    
    
    {
    stroke(195);
    strokeWeight(0.25);
    
    fill(210);
    
    
    //arc(0,4,3,2,-180,0);
    
    quad(-1.5,4,0,4,0,3,-1,3);
    quad(1.5,4,0,4,0,3,1,3);
    
    quad(-1.5,4,1.5,4,2.125,7.5,-2.125,7.5);
    
    quad(-1.5,4,-2.1,7,-10,4.5,-10,3);
    quad(1.5,4,2.1,7,10,4.5,10,3);
    
    
    
    
    
    strokeWeight(1);
    
    noStroke();
    fill(100,100,125);
    quad(-2.25,7.5,2.25,7.5,1.75,8.5,-1.75,8.5);
    
    
    triangle(-1.75,8.5,1.75,8.5,0,9);
    
    
    
    fill(210);
    
    
    ellipse(0,4,3,0.5);
    
    pushMatrix();
    translate(-1.75,5.5);
    rotate(10);
    ellipse(0,0,0.5,3);
    
    popMatrix();
    
    
    pushMatrix();
    translate(1.75,5.5);
    rotate(-10);
    ellipse(0,0,0.5,3);
    
    popMatrix();
    
    fill(100,100,125);
    triangle(-9.75,4.5,-2,5.5,-2.25,7);
     triangle(9.75,4.5,2,5.5,2.25,7);
    fill(200);
    ellipse(-10,3.75,0.75,3);
    ellipse(10,3.75,0.75,3);
    
    fill(100,100,200);
    arc(-10,3.125,0.5,1.5,-180,0);
    arc(10,3.125,0.5,1.5,-180,0);
    
    arc(-10,4.5,0.5,1.5,0,180);
    arc(10,4.5,0.5,1.5,0,180);
    
    
    fill(215);
    arc(0,7.5,1.5,5,0,180);
    arc(0,5.5,1.5,4.5,-180,0);
    quad(-0.75,5.5,0.75,5.5,0.75,7.5,-0.75,7.5);
    fill(100,100,255);
    arc(0,8,0.5,3,0,180);
    
    fill(125);
    ellipse(0,4.5,1,0.5);
    
    noFill();
    strokeWeight(0.1);
    
    stroke(200, 0, 0);
    line(0,5,0,7.5);
    strokeWeight(0.25);
    stroke(100,100,200);
    quad(-1.625,4,-9,3.25,-9,3.25,-9,3.25);
    quad(1.625,4,9,3.25,9,3.25,9,3.25);
    strokeWeight(1);
    noStroke();
    }
    
    
    
    
    popMatrix();
    
    popMatrix();
        };
        
        
        var look2 = function (x,y,r,s,c,a) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    pushMatrix();
    translate(0,-3.25);
    fill(150);
rect(-3,0,6,9);
for (var i = 0; i<3; i+=0.125) {
    
    fill(255,255,255,10);
quad(-i,0,-i,9,i,9,i,0);
}

fill(130);

quad(-3,8,3,8,2,14,-2,14);

fill(150);
quad(-2,8,2,8,1,14,-1,14);

fill(130);
arc(0,14,4,4,0,180);

for (var i = 0; i<=3; i+=0.125) {
    
    fill(255,255,255,10);

quad(-i,8,i,8,i*(2/3),14,-i*(2/3),14);

fill(255,255,255,3);
quad(-i*(2/3),8,i*(2/3),8,i*(1/3),14,-i*(1/3),14);

fill(255,255,255,10);
arc(0,14,i*(4/3),i*(4/3),0,180);
    
}




pushMatrix();

translate(-0.5,7);


fill(200);

quad(-1.5,0,-7,4,-7,10,-1.5,2);

fill(50);

quad(-2.125,0.75,-6.25,4.25,-6.25,8,-2.125,2.25);

popMatrix();

pushMatrix();

translate(0.5,7);

fill(200);

quad(1.5,0,7,4,7,10,1.5,2);

fill(50);

quad(2.125,0.75,6.25,4.25,6.25,8,2.125,2.25);




popMatrix();



fill(160);
ellipse(0,-10,25,25);





warpNacelle(-8,1,0,1);
warpNacelle(8,1,0,1);






for (var i = 25; i>0; i-=2.5) {

fill(255,255,255,55);
//arc(0,-10,i,i,-140,-40);

fill(255,255,255,100-i*3);
arc(0,-10,i,i,0,360);



}
for (var i = 360; i>0; i-=30) {
pushMatrix();
translate(0,-10);

rotate(i+15);

stroke(140,140,140,20);
strokeWeight(0.25);

line(0,0,-12.5,0);

strokeWeight(1);
noStroke();
popMatrix();

}


fill(235);
arc(0,-10,3,3,-180,0);
arc(0,-10,3,5,0,180);

fill(225);
arc(0,-10,2,2,-180,0);
arc(0,-10,2,3,0,180);

fill(180);
ellipse(0,0.5,3,3);

fill(0,200,255);
ellipse(0,0.5,1.5,1.5);
fill(220);
ellipse(0,-10,1,1);

for (var i = 0; i<=5; i++) {
fill(200,255,255,45);
ellipse(0,0.5,i/5,i/5);

fill(255,255,255,105);
ellipse(0,-10,i/5,i/5);
}

popMatrix();
    popMatrix();
        };
        var look6 = function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.55);
    
    
    noStroke();


fill(150);

arc(-3.5,25,20,75,0,70);
arc(3.5,25,20,75,110,180);
fill(220);
arc(0,26,16,56,-179,0);
arc(0,36,12,37.5,0,180);
quad(8,26,7,39,-7,39,-8,26);

thing1(-3.5,30,0,0.6,0.8);
thing1(3.5,30,0,0.6,0.8);

fill(50);
ellipse(0,40,5*0.75,12.5);

fill(255,255,255,20);
for (var i = 0; i<=5; i+=0.1) {
    
ellipse(0,40,i*0.75,i*2.5);    
    
    
}

fill(210);
quad(-2,38.5,-2,43.5,-15,43,-15,38);
quad(2,38.5,2,43.5,15,43,15,38);
    fill(200);
ellipse(0,-10,42,42);
    for (var i = 28; i>0; i-=2.5) {

fill(255,255,255,55);
//arc(0,-10,i,i,-140,-40);

fill(255,255,255,100-i*3);
ellipse(0,-10,i*1.5,i*1.5);




}

noFill();
strokeWeight(0.15);
stroke(200,0,0,100);

arc(0,-10,25,25,-220,40);
arc(0,-10,27.5,27.5,-220,40);


strokeWeight(1);
noStroke();
fill(220);
arc(0,-10,16.5,16.5,-180,0);
quad(-34*0.25,-10,34*0.25,-10,34*0.25,9,-34*0.25,9);

    for (var i = 36; i>0; i-=2.5) {
    fill(100,100,200,5);
arc(0,-10,i*0.5,i*0.5,-180,0);
quad(-i*0.25,-10,i*0.25,-10,i*0.25,9,-i*0.25,9);


}

fill(200,225,255);
arc(0,-10,9,9,-180,0);
quad(-17.5*0.25,-10,17.5*0.25,-10,17.5*0.25,0,-17.5*0.25,0);
quad(-34*0.25,0,34*0.25,0,34*0.25,9,-34*0.25,9);

for (var i = 17.5; i>0; i-=5) {
    fill(100,100,255,15);
arc(0,-10,i*(10/18),i*(10/18),-180,0);
quad(-i*0.25,-10,i*0.25,-10,i*0.25,0,-i*0.25,0);
quad(-i*0.5,0,i*0.5,0,i*0.5,9,-i*0.5,9);


}

fill(200);
quad(-8,3,-1,3,-1,17,-8,17);
quad(8,3,1,3,1,17,8,17);

quad(-8,3,-1,3,-2,2,-7,2);
quad(8,3,1,3,2,2,7,2);
fill(235,235,235);
    quad(-1,15,1,15,1,14,-1,14);

for (var i = 0; i<5; i+=0.1) {
    
    fill(255,255,255,15);
    quad(-1,14-i,1,14-i,1,14,-1,14);
    
    fill(255,255,255,7.5);
quad(-(4+(i*(5/6))),3,-1,3,-1,17,-(4+(i*(5/6))),17);
quad((4+(i*(5/6))),3,1,3,1,17,(4+(i*(5/6))),17);
fill(255,255,255,15);
quad(-(4+(i*(5/6))),3,-1,3,-2,2,1+-(4+(i*(5/6))),2);
   quad((4+(i*(5/6))),3,1,3,2,2,-1+(4+(i*(5/6))),2); 
}



fill(235);
quad(-1.5,-10,1.5,-10,1.5,0,-1.5,0);
quad(-4.5,0,4.5,0,6,10,-6,10);

fill(200);
ellipse(0,-10,4,4);

fill(230);
ellipse(0,-10,3,3);
fill(240);
ellipse(0,-10,2,2);


fill(150,150,125);
arc(0,4,6,6,-180,0);

quad(-3,3.9,3,3.9,3,10,-3,10);

fill(100,100,100,150);
ellipse(0,4,4,4);

fill(150,150,125);
ellipse(0,4,2,2);

fill(100,100,100,150);
quad(-3,10,-1.5,10,-1.5,7,-3,7);
quad(3,10,1.5,10,1.5,7,3,7);


warpNacelle2(-15,25,0,2);
warpNacelle2(15,25,0,2);
    popMatrix();


};
var plating = [];
for (var i = 0; i<=360; i+=5) {
    
    plating.push(round(random(180,240)));
    
}


var look3 = function (x,y,r,s,c) {

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

pushMatrix();
translate(0,-7);
noStroke();

fill(255);
quad(-5.5,17,0,15,0,21,-5.5,21);
quad(5.5,17,0,15,0,21,5.5,21);

for (var i = 0; i<=5.5; i+=0.1) {
    fill(175,175,175,10);
quad(-i,17,0,15,0,21,-i,21);
quad(i,17,0,15,0,21,i,21);
}




fill(100);

arc(-6,22,3,2.5,0,180);
arc(6,22,3,2.5,0,180);

quad(-7.5,22,-4.5,22,-5,13,-7,13);
quad(7.5,22,4.5,22,5,13,7,13);


for (var i = 0; i<=3; i+=0.05) {
    
    fill(255,255,255,10);

arc(-6,22,i,i*(2.5/3),0,180);
arc(6,22,i,i*(2.5/3),0,180);

quad(-6-(i*0.5),22,-6+(i*0.5),22,-6+(i*(2/5)),13,-6-(i*(2/5)),13);
quad(6+(i*0.5),22,6-(i*0.5),22,6-(i*(2/5)),13,6+(i*(2/5)),13);
    
    
}


fill(255, 255, 255);
arc(-6,13,1.25,3,-180,0);
arc(6,13,1.25,3,-180,0);

fill(255, 0, 0,150);
arc(-6,13,2,4,-180,0);
arc(6,13,2,4,-180,0);


fill(150);
arc(0,10,7.5,11,-180,0);
arc(0,10,7.5,20,0,180);

fill(240,240,240,40);
for (var i = 0; i<=11; i+=1) {
    
    arc(0,10,i*(7.5/11),i,-180,0);
    arc(0,10,i*(7.5/11),i*(20/11),0,180);
}


fill(200);
ellipse(0,0,25,20);
fill(250);
ellipse(0,0,8,5);
for (var i = 0; i<=360; i+=5) {
    
    
    
    pushMatrix();
translate(0,0);
scale(1.25,1);
rotate(i);

    fill(plating[i/20]);
    quad(-0.5,-10,0.5,-10,0.125,-8,-0.125,-8);
    
    rotate(i-i+10);
    quad(-0.5,-8,0.5,-8,0.125,-5.5,-0.125,-5.5);
    
    rotate(i-i-10);
    quad(-0.25,-5.5,0.25,-5.5,0.125,-3,-0.125,-3);
    
    rotate(i);
    quad(-0.5,-2,0.5,-2,0.125,-0.75,-0.125,-0.75);
    popMatrix();
    
    
    
}

fill(230);
triangle(0,-2,-2,5,2,5);
strokeWeight(0.5);
stroke(75, 0, 0);
noFill();
arc(0,0,15,10,-250,70);

stroke(100);
strokeWeight(0.125);
pushMatrix();
translate(0,0);
scale(1.25);
fill(230);
curve(0,30,-1,5,0,-2,27,2);
curve(0,30,1,5,0,-2,-27,2);
popMatrix();

noFill();
strokeWeight(1);
for (var i = 0; i<=20; i+=1) {
    stroke(150,150,150,70);
    ellipse(0,0,i*1.25,i);
    stroke(175,175,175,50);
    ellipse(0,0,i*0.0125,i*0.0125);
}

strokeWeight(1);
noStroke();






popMatrix();
popMatrix();

};
var look22 = function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*2);
    
    
    noFill();
    
    
    fill(50);
    quad(-2,4.8,-0.75,5,-0.5,7,-2,6);
    quad(2,4.8,0.75,5,0.5,7,2,6);
    
    
    
    for (var i = 0; i<=10; i+=0.5) {
        
        fill(255,255,255,30);
    
     quad(-2,4.8,-2+(i*(1.5/10)),4.8+(i*(0.3/10)),-2+(i*(1.25/10)),4.8+(i*(2.2/10)),-2,6);
     quad(2,4.8,2-(i*(1.5/10)),4.8+(i*(0.3/10)),2-(i*(1.25/10)),4.8+(i*(2.2/10)),2,6);
     
    }
    fill(100);
    arc(0,6.5,2,2,0,180);
    fill(50);
    quad(-1.5,2,1.5,2,0.5,7,-0.5,7);
    for (var i = 0; i<=10; i+=0.5) {
        
        fill(255,255,255,30);
     quad(-(i*0.17),2,(i*0.17),2,(i*(0.75/10)),3+(i*(4/10)),-(i*(0.75/10)),3+(i*(4/10)));
     
    }
    
    fill(100);
    arc(0,0,6,10,-195,15);
    //fill(255, 0, 0);
    triangle(0,0,sin(-195+90)*3,cos(-195+90)*-5,-1,3.5);
    triangle(0,0,sin(-195+90)*-3,cos(-195+90)*-5,1,3.5);
    triangle(0,0,-1,3.5,1,3.5);
    
    
    
    for (var i = 0; i<=10; i+=0.5) {
        
        
     
        fill(245,245,245,40);
    arc(0,0,i*0.6,i,-194,15);
    
    //fill(255, 0, 0);
    triangle(0,0,sin(-195+90)*(i*0.3),cos(-195+90)*-(i*0.5),-1,i*(3.5/10));
    triangle(0,0,sin(-195+90)*-(i*0.3),cos(-195+90)*-(i*0.5),1,i*(3.5/10));
    
    fill(255,255,255,60);
    triangle(0,0,-1,i*(3.5/10),1,i*(3.5/10));
    
       
    }
    
    
    fill(200);
    quad(-0.5,-1.5,0.5,-1.5,0.75,-2,-0.75,-2);
    fill(240);
    quad(-0.25,-1.75,0.25,-1.75,0.5,-2.25,-0.5,-2.25);
    
    fill(100);
    ellipse(0,-3,0.5,1.25);
    
    fill(100);
    arc(0,-4,0.5,1.2,-180,0);
    
    fill(230, 200, 30);
    arc(0,-4,0.3,0.9,-180,0);
    
    noFill();
    strokeWeight(0.125);
    stroke(155, 0, 0);
    
    arc(-0.25,0.5,3,7,-180,-100);
    arc(0.25,0.5,3,7,-80,0);
    strokeWeight(1);
    noStroke();
    
    fill(220);
    quad(-0.5,-0.5,0.5,-0.5,0.6,1,-0.6,1);
    arc(0,-0.5,1,0.75,-180,0);
    
    quad(-0.5,1.5,0.5,1.5,0.6,1,-0.6,1);
    
    fill(255,255,255,100);
    quad(-0.45,3.5,0.45,3.5,0.5,1.5,-0.5,1.5);
    
    fill(100);

arc(-2.25,6.25,1,1,0,180);
arc(2.25,6.25,1,1,0,180);

quad(-2.75,6.25,-1.75,6.25,-1.9,4,-2.65,4);
quad(2.75,6.25,1.75,6.25,1.9,4,2.6,4);


for (var i = 0; i<=10; i+=0.25) {
    
    fill(255,255,255,10);

    quad(-2.25-(i*(0.5/10)),6.25,-2.25+(i*(0.5/10)),6.25,-2.25+(i*(0.4/10)),4,-2.25-(i*(0.4/10)),4);
quad(2.25-(i*(0.5/10)),6.25,2.25+(i*(0.5/10)),6.25,2.25+(i*(0.38/10)),4,2.25-(i*(0.4/10)),4);
    arc(-2.25,6.25,i*(1/10),i*(1/10),0,180);
    arc(2.25,6.25,i*(1/10),i*(1/10),0,180);
}


fill(255, 255, 255);
arc(-2.25,4,0.5,1,-180,0);
arc(2.25,4,0.5,1,-180,0);

fill(255, 0, 0,150);
arc(-2.25,4,0.75,1.5,-180,0);
arc(2.25,4,0.75,1.5,-180,0);
    
    
    
    popMatrix();
    
    
    
    };
var enterprise;
      background(0,0,0,0);
      look2(200,200,0,4,255);
      
      
      enterprise = get(145,90,110,215);
      
      var look27 = function (x,y,r,s) {
      
      noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
      
      image(enterprise,-55,-110);
      
      popMatrix();
      
      };
      var reliant;
      background(0,0,0,0);
      look1(200,200,0,4,255);
      
      
      reliant = get(145,125,110,170);
      
      var look28 = function (x,y,r,s) {
      
      noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
      
      image(reliant,-55,-95);
      
      popMatrix();
      
      };
      
      var excelsior;
      background(0,0,0,0);
      look6(200,125,0,5,255);
      
      
      excelsior = get(100,32,200,318);
      
      var look29 = function (x,y,r,s) {
      
      noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
      
      image(excelsior,-100,-161.5);
      
      popMatrix();
      
      };
      var galaxy;
background(0,0,0,0);
look3(200,200,0,4,255);

galaxy = get(145,125,110,145);


var look33 = function (x,y,r,s) {
pushMatrix();
translate(x,y);
rotate(r);
scale(s);

image(galaxy,-55,-75);

popMatrix();
};
var intrepid;
background(0,0,0,0);
look22(200,200,0,4);

intrepid = get(170,150,60,115);


var look281 = function (x,y,r,s) {
pushMatrix();
translate(x,y);
rotate(r);
scale(s);

image(intrepid,-30,-58.6);

popMatrix();
};

var pipez = function (x,y,r,s,w,h) {

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

noStroke();
fill(0);
rect(0,0,w,h);

for (var i = 0; i<=w; i+=0.5) {
    
    
    fill(205,255,205,4);
    rect((w/2)-(i/2),0,i,h);
}

fill(0,255,0,15);
rect(0,0,w,h);

popMatrix();

};

var pipe;
background(0,0,0,0);
pipez(200,200,0,1,50,50);

pipe = get(200,200,50,50);

var pipes = function (x,y,r,s1,s2) {
pushMatrix();
translate(x,y);
rotate(r);
scale(s1*0.02,s2*0.02);

noStroke();

image(pipe,0,0);


popMatrix();

};

var cube = function (x,y,r,s) {

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

noStroke();

fill(255,0,0,50);
//rect(-100,-100,200,200);

pipes(0,0,0,5,80);
pipes(-10,10,-90,5,80);
pipes(-30,20,-90,5,120);


pipes(-20,30,45,5,60);
pipes(-20,20,45,5,60);
pipes(-20,40,45,5,60);
pipes(-20,47,45,5,60);

pipes(-20,20,0,5,60);
pipes(-20,61,90,5,60);
pipes(-40,45,180,5,60);
pipes(-40,0,-90,5,80);

pipes(10,-10,-45,5,60);
pipes(3,-10,-45,5,40);
pipes(17,-10,-45,5,40);
pipes(17,-10,-135,5,90);
pipes(30,15,45,5,70);

pipes(-10,10,-45,5,60);
pipes(53,25,45,5,75);
pipes(53,15,45,5,75);
pipes(43,14,45,5,60);


pipes(53,-54,0,5,150);
pipes(33,-54,0,5,150);
pipes(-7,-100,0,5,150);
pipes(-90,-90,-45,5,160);

pipes(-50,-10,0,5,60);
pipes(-40,-20,0,5,60);
pipes(-32,-25,0,5,57);


pipes(-100,75,-90,5,155);
pipes(-80,85,-90,5,155);
pipes(-90,96,-90,5,155);
pipes(-70,56,-90,5,155);
pipes(-90,36,-90,5,155);
pipes(-75,16,-90,5,155);


pipes(-90,-90,0,5,182);
pipes(-70,-70,0,5,152);
pipes(-50,-90,0,5,102);
pipes(-20,-90,0,5,182);
pipes(20,-90,0,5,182);
pipes(90,-90,0,5,182);
pipes(75,-75,0,5,160);

pushMatrix();
translate(-5,-3);
rotate(90);


pipes(0,0,0,5,80);
pipes(-10,10,-90,5,80);
pipes(-30,20,-90,5,120);


pipes(-20,30,45,5,60);
pipes(-20,20,45,5,60);
pipes(-20,40,45,5,60);
pipes(-20,47,45,5,60);

pipes(-20,20,0,5,60);
pipes(-20,61,90,5,60);
pipes(-40,45,180,5,60);
pipes(-40,0,-90,5,80);

pipes(10,-10,-45,5,60);
pipes(3,-10,-45,5,40);
pipes(17,-10,-45,5,40);
pipes(17,-10,-135,5,90);
pipes(30,15,45,5,70);

pipes(-10,10,-45,5,60);
pipes(53,25,45,5,75);
pipes(53,15,45,5,75);
pipes(43,14,45,5,60);


pipes(53,-54,0,5,150);
pipes(33,-54,0,5,150);
pipes(-7,-100,0,5,150);
pipes(-90,-90,-45,5,160);

pipes(-50,-10,0,5,60);
pipes(-40,-20,0,5,60);
pipes(-32,-25,0,5,57);


pipes(-100,75,-90,5,155);
pipes(-80,85,-90,5,155);
pipes(-90,96,-90,5,155);
pipes(-70,56,-90,5,155);
pipes(-90,36,-90,5,155);
pipes(-75,16,-90,5,155);


pipes(-90,-90,0,5,182);
pipes(-70,-70,0,5,152);
pipes(-50,-90,0,5,102);
pipes(-20,-90,0,5,182);
pipes(20,-90,0,5,182);
pipes(90,-90,0,5,182);
pipes(75,-75,0,5,160);

popMatrix();


pushMatrix();
translate(-5,-5);

rotate(270);


pipes(0,0,0,5,80);
pipes(-10,10,-90,5,80);
pipes(-30,20,-90,5,120);


pipes(-20,30,45,5,60);
pipes(-20,20,45,5,60);
pipes(-20,40,45,5,60);
pipes(-20,47,45,5,60);

pipes(-20,20,0,5,60);
pipes(-20,61,90,5,60);
pipes(-40,45,180,5,60);
pipes(-40,0,-90,5,80);

pipes(10,-10,-45,5,60);
pipes(3,-10,-45,5,40);
pipes(17,-10,-45,5,40);
pipes(17,-10,-135,5,90);
pipes(30,15,45,5,70);

pipes(-10,10,-45,5,60);
pipes(53,25,45,5,75);
pipes(53,15,45,5,75);
pipes(43,14,45,5,60);


pipes(53,-54,0,5,150);
pipes(33,-54,0,5,150);
pipes(-7,-100,0,5,150);
pipes(-90,-90,-45,5,160);

pipes(-50,-10,0,5,60);
pipes(-40,-20,0,5,60);
pipes(-32,-25,0,5,57);


pipes(-100,75,-90,5,155);
pipes(-80,85,-90,5,155);
pipes(-90,96,-90,5,155);
pipes(-70,56,-90,5,155);
pipes(-90,36,-90,5,155);
pipes(-75,16,-90,5,155);


pipes(-90,-90,0,5,182);
pipes(-70,-70,0,5,152);
pipes(-50,-90,0,5,102);
pipes(-20,-90,0,5,182);
pipes(20,-90,0,5,182);
pipes(90,-90,0,5,182);
pipes(75,-75,0,5,160);

popMatrix();
popMatrix();


};

var borgCube;

background(0,0,0,0);

cube(115,110,0,1);
    cube(290,110,90,1);
    cube(110,290,180,1);
    cube(290,290,0,1);
    cube(200,200,0,1);
    
    borgCube = get(0,0,400,400);

var BorgCube = function (x,y,r,s,s1,s2,r2) {
pushMatrix();
translate(x,y);
rotate(r);
scale(s);



scale(s1,s2);
rotate(r2);
noStroke();

image(borgCube,-200,-200);

popMatrix();


};
var brgcbe;
background(0,0,0,0);
BorgCube(200,195,1,0.475,1,1,0);
    BorgCube(90,167.5,-5,0.5,0.25,1,20);
    
    BorgCube(180,80,5,0.5,1,0.25,-15);
    
    brgcbe = get(60,40,250,250);
    
var BorgVesselTypeCube = function (x,y,r,s) {

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

image(brgcbe,-125,-125);

popMatrix();
};

var lookC = function (x,y,r,s) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);


  fill(230, 186, 74);
  quad(-10,0,10,0,8.5,-3,-8.5,-3);
  quad(-6,-5,6,-5,8.5,-3,-8.5,-3);
  quad(-6,-5,6,-5,3,-6.5,-3,-6.5);
  
  quad(-10,0,10,0,10,2,-10,2);
  triangle(-10,2,-0,4,-0,2);
  triangle(10,2,0,4,0,2);
  arc(0,-6.25,9,9,-180,0);
  
  
  
  fill(255,20);
  arc(0,-6.25,9,9,-180,0);
  
  fill(0,2);
for (var i = 0; i<=20; i++) {
    
    
    arc(0,0,i,i*0.75,-180,0);
    
    arc(0,-6.25,i*0.45,i*0.45,-180,0);
}

fill(255,50);
arc(0,-9,2,2,-180,0);
quad(-1,-9,1,-9,1.25,-7,-1.25,-7);

fill(230, 186, 74);
arc(0,-9,1.5,1.5,-180,0);
quad(-0.75,-9,0.75,-9,1,-7.25,-1,-7.25);

arc(0,3,4,25,0,180);

fill(0,2);
for (var i = 0; i<=20; i++) {
    
    
    arc(0,3,i*0.2,i*1.25,0,180);
    
    
    quad(-i*0.5,0,i*0.5,0,i*0.5,2,-i*0.5,2);
  triangle(-i*0.5,2,-0,4,-0,2);
  triangle(i*0.5,2,0,4,0,2);
    
}

fill(255, 50);
quad(-3.5,-1.25,-3.5,1.5,-2.5,1.25,-2.5,-1);
quad(-3.5,-1.25,-2.5,-2.5,-1.75,-2,-2.5,-1);

quad(3.5,-1.25,3.5,1.5,2.5,1.25,2.5,-1);
quad(3.5,-1.25,2.5,-2.5,1.75,-2,2.5,-1);

quad(-0,-3.5,-2.5,-2.5,-1.75,-2,-0,-2.5);
quad(-0,-3.5,2.5,-2.5,1.75,-2,-0,-2.5);


quad(-2.5,3.25,-3.5,1.5,-2.5,1.25,-1.5,3.5);
quad(2.5,3.25,3.5,1.5,2.5,1.25,1.5,3.5);

quad(-2.5,3.25,-1.5,6,-1,6,-1.5,3.5);
quad(2.5,3.25,1.5,6,1,6,1.5,3.5);

quad(-1,10,-1.5,6,-1,6,-0.5,12);
quad(1,10,1.5,6,1,6,0.5,12);

fill(230*0.75, 186*0.75, 74*0.75);
  quad(-8.5,0,-3,0,-3,-0.5,-8,-0.5);
  quad(8.5,0,3,0,3,-0.5,8,-0.5);
  
  fill(230*0.9, 186*0.9, 74*0.9);
  quad(-1.25,-6.25,1.25,-6.25,1.25,2.5,-1.25,2.5);
  
  ellipse(0,0,5,5);
  
  fill(0, 10);
  ellipse(0,0,4,4);
  
  fill(230*0.9, 186*0.9, 74*0.9);
  ellipse(0,0,3,3);
  
  quad(-0.5,12.5,0.5,12.5,1.75,16,-1.75,16);
  quad(-1.25,17.5,-0.25,18.5,-0.5,16,-1.75,16);
  quad(1.25,17.5,0.25,18.5,0.5,16,1.75,16);
popMatrix();
};
var cardassian;

background(0,0,0,0);
lookC(200,200,0,8);
cardassian = get(110,100,180,260);

var Cardassian = function (x,y,r,s) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    image(cardassian,-90,-130);
    popMatrix();
};

var warpEngine4Svrgn = function (x,y,r,s1,s2) {

noStroke();

pushMatrix();
translate(x,y);
rotate(r);
scale(s1,s2);

fill(50);
quad(-1,-3,1,-3,0.6,7.5,-0.6,7.5);

fill(255,255, 255);

arc(0,-3,1,1,0,180);
arc(0,-3,1,2,-180,0);
fill(100);
arc(0,-3,2,4,-180,0);
arc(0,-3,2,2,0,180);
fill(200,0,0,20);
for (var i = 0; i<=13; i+=0.5) {
    
    arc(0,-3,i*0.2,i*0.4,-180,0);
arc(0,-3,i*0.2,i*0.2,0,180);
}


fill(100);
quad(-0.4,12.5,0.4,12.5,0.6,7.5,-0.6,7.5);
quad(-0.75,-1,0.75,-1,0.6,7.5,-0.6,7.5);
arc(0,-1,1.25,1.75,-180,0);

fill(255,15);
for (var i = 0; i<=10; i+=0.5) {
    
   quad(-i*0.04,12.5,i*0.04,12.5,i*0.06,7.5,-i*0.06,7.5);
quad(-i*0.075,-1,i*0.075,-1,i*0.06,7.5,-i*0.06,7.5);
arc(0,-1,i*0.125,1.75,-180,0); 
    
}

fill(50);
arc(0,0.75,1.25,3,-180,0);
arc(0,0.75,1.25,1,0,180);

fill(0,100,200);
arc(0,0.5,1,1,-180,0);
quad(-0.5,0.5,0.5,0.5,0.125,10,-0.125,10);
fill(255,15);
for (var i = 0; i<=10; i+=0.5) {
    
    
arc(0,0.5,1,1,-180,0);
quad(-i*0.05,0.5,i*0.05,0.5,i*0.0125,10,-i*0.0125,10);
    
    
}
fill(175);
quad(-0.25,-1.75,0.25,-1.75,0.25,-5,-0.25,-5);
arc(0,-5,0.5,1,-180,0);

popMatrix();

};

var sovereign = function (x,y,r,s) {
noStroke();

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

fill(100);
arc(0,7,3.5,20,0,180);

fill(255,15);
for (var i = 0; i<=10; i+=0.5) {
    
    
    arc(0,7,i*0.35,i*2,0,180);
    
}

fill(150);
arc(0,0,12,16,-180,0);
arc(0,0,12,16,0,180);

fill(255,10);
for (var i = 0; i<=10; i+=0.25) {
    
    arc(0,0,i,i*1.4,-179,0);
arc(0,0,i,i*1.4,0,180);
    
}




fill(0);
triangle(0,-2,3.5,4,-3.5,4);

arc(0,4,7,5,0,180);

fill(255,5);
for (var i = 0; i<=10; i+=0.5) {
    
    //triangle(0,-2,i*0.3,i*0.4,-i*0.3,i*0.4);
    
triangle(0,4-(i*0.6),3.5,4,-3.5,4);
arc(0,4,7,i*0.5,0,180);
    
}


noFill();
strokeWeight(0.5);

stroke(50);
arc(0,0,7,11,-220,40);

stroke(200);
arc(0,0,7,11,50,130);

strokeWeight(1);
noStroke();

fill(150);
arc(0,8,3,20,-185,5);

fill(150);
arc(0,8,3,7,5,175);

for (var i = 0; i<=10; i+=0.5) {
    
    
  fill(255,15);
arc(0,8,i*0.3,i*2,-185,5);

fill(255,15);
arc(0,8,i*0.3,i*0.7,14,166);

}


fill(200);
ellipse(0,0,1,1);
fill(150);
ellipse(0,0,0.75,0.75);



fill(150,0,0,200);
quad(-3,5,-1.5,6,-1.5,8,-3.5,6.75);
quad(3,5,1.5,6,1.5,8,3.5,6.75);


fill(100);
//quad(1.25,10,1,16,4,20,4,16);
for (var i = 0; i<5; i+=0.1) {
    
    quad(1.25,10+(i*0.5),0.75,16,4,20,4,20-(i*0.5));
    
    quad(-1.25,10+(i*0.5),-0.75,16,-4,20,-4,20-(i*0.5));
}
fill(255,3);
//quad(1.25,10,1,16,4,20,4,16);
for (var i = 0; i<5; i+=0.1) {
    
    quad(1.25,10+(i*0.5),0.75,16,4,20,4,20-(i*0.5));
    
    quad(-1.25,10+(i*0.5),-0.75,16,-4,20,-4,20-(i*0.5));
}


warpEngine4Svrgn(-4.5,15.5,0,0.9,1);
warpEngine4Svrgn(4.5,15.5,0,0.9,1);
popMatrix();


};

var svrgn;

background(0,0,0,0);
sovereign(200,125,0,8);
svrgn = get(140,55,120,300);

var Sovereign = function (x,y,r,s) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    image(svrgn,-60,-152);
    popMatrix();

};


}
{
    var vor_cha_WarpEngine = function (x,y,r,s1,s2) {
            noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s1,s2);
    translate(0,0);
    
    
    
    fill(255, 0, 0);
    arc(0,1,4,10,-180,0);
    fill(255, 255, 0, 15);
    for (var i = 0; i<=10; i++) {
        
        
    arc(0,1,i*0.4,i,-180,0);
        
    }
    
    fill(100,140,100);
    quad(-1.9,-1.5,1.25,-1.5,2,-0.5,-2,-0.5);
    quad(-0.25,-4,0.5,-3.875,1.25,-1.5,0.75,-0.5);
    quad(-0.75,1,0,1,0,-0.5,-0.75,-0.5);
    quad(-2,1,2,1,2,18,-2,18);
    quad(-1,20.5,1,20.5,2,18,-2,18);
    quad(-1,20.5,1,20.5,1.8,22,-1.8,22);
    quad(-1,26,1,26,1.8,22,-1.8,22);
    
    fill(200,10);
    for (var i = 0; i<=10; i++) {
        quad(-i*0.2,1,i*0.2,1,i*0.2,18,-i*0.2,18);
    quad(-i*0.1,20.5,i*0.1,20.5,i*0.2,18,-i*0.2,18);
    quad(-i*0.1,20.5,i*0.1,20.5,i*0.18,22,-i*0.18,22);
    quad(-i*0.1,26,i*0.1,26,i*0.18,22,-i*0.18,22);
        
    }
    
    fill(90,150,90);
    quad(0.25,1,2,1,2,10.5,0.25,10.5);
    
    fill(50);
    quad(0.75,1,2,1,2,10,0.75,10);
    fill(0);
    for (var i = 0; i<=10; i+=0.5) {
        quad(0.75,1+i*0.9,2,1+i*0.9,2,1.15+i*0.9,0.75,1.15+i*0.9);
        
        
        
    }
    
    fill(110,130,90);
    quad(0.5,18,2,18,2,12,0.5,12);
    
    fill(255, 0, 0);
    quad(0.75,14,1.75,14,1.75,16,0.75,16);
    
    fill(255, 255, 0, 15);
    for (var i = 0; i<=10; i++) {
        
        
    quad(1.25+-i*0.05,15+-i*0.1,1.25+i*0.05,15+-i*0.1,1.25+i*0.05,15+i*0.1,1.25+-i*0.05,15+i*0.1);
    }
    
    popMatrix();
            
            
        };
var warpNacelle = function (x,y,r,s) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
fill(190);
rect(-1,2,2,10,5);
ellipse(0,12.5+2,2,25);


fill(210);

ellipse(0,14.5,1.25,20);


fill(220);

ellipse(0,10,1,10);

fill(0,255,255,100);
arc(0,4.5,1,5,-140,-40);

popMatrix();
};
var warpNacelle2 = function (x,y,r,s) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
fill(190);
rect(-1,2,2,10,5);
arc(0,3,2,5,-180,0);

ellipse(0,12.5+2,2,25);


fill(210);

ellipse(0,14.5,1.25,20);


fill(0,50,100);

arc(0,4,1.5,3,-180,0);
arc(0,20,1.5,3,0,180);
quad(-0.75,4,0.75,4,0.75,20,-0.75,20);

fill(0,100,100);

arc(0,4,0.5,3,-180,0);
arc(0,20,0.5,3,0,180);
quad(-0.25,4,0.25,4,0.25,20,-0.25,20);

popMatrix();
};
var thing1 = function (x,y,r,s1,s2) {
        
        noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s1,s2);
    
    fill(100);
    
    quad(-5,-10,5,-10,3,-12,-3,-12);
    quad(-5,-10,5,-10,5,10,-5,10);
    
    
    noFill();
    strokeWeight(0.5);
    stroke(50);
    arc(-4.5,0,3,3,-90,90);
    arc(-4.5,-10,3,3,-45,90);
    arc(-2.5,-5,3,3,0,360);
    arc(-3,-2,3,3,-70,80);
    arc(-2.5,-8,3,3,90,250);
    
    arc(4.5,0,3,3,90,270);
    arc(4.5,-10,3,3,90,225);
    arc(2.5,-5,3,3,0,360);
    arc(3,-2,3,3,70,260);
    arc(2.5,-8,3,3,-70,90);
    
    arc(0,-5,3,3,-120,-60);
    
    
    
    
    arc(-2.5,5,3,3,0,360);
    arc(-3,2,3,3,-70,80);
    arc(-2.5,8,3,3,90,250);
    
    
    
    arc(2.5,5,3,3,0,360);
    arc(3,2,3,3,70,260);
    arc(2.5,8,3,3,-70,90);
    
    arc(0,5,3,3,-120,-60);
    
    arc(0,0,4,4,0,360);
    
    strokeWeight(1);
    noStroke();
    popMatrix();
        
        };
var look1 = function (x,y,r,s,c,a) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    pushMatrix();
    translate(0,1.25);
    warpNacelle(-11,-5,0,1);
    warpNacelle(11,-5,0,1);
    
    fill(160);
ellipse(0,-5,25,25);
    for (var i = 25; i>0; i-=2.5) {

fill(255,255,255,55);
//arc(0,-10,i,i,-140,-40);

fill(255,255,255,100-i*3);
arc(0,-5,i,i,0,360);



}
for (var i = 360; i>0; i-=22.5) {
pushMatrix();
translate(0,-5);

rotate(i);

stroke(140,140,140,20);
strokeWeight(0.25);

line(0,0,-12.5,0);

strokeWeight(1);
noStroke();
popMatrix();

}
    

    
    fill(200,200,200);
    triangle(0,-5,-10.75,1.5,10.75,1.5);
    
    quad(7.5,9,-7.5,9,-10.75,1.5,10.75,1.5);
    
    triangle(0,10.5,-7.5,9,7.5,9);
    
    arc(0,10,4,3.5,-13,180+13);

    for (var i = 0; i<=10; i+=1.5) {
        
        
        
        fill(255,255,255,20);
    triangle(0,-5,-i-0.75,1.5,i+0.75,1.5);
    
    
    quad(i*(7.5/10),9,-i*(7.5/10),9,-i-0.75,1.5,i+0.75,1.5);
    
    
    triangle(0,10.5,-i*(7.5/10),9,i*(7.5/10),9);
    
    
        
    }
    
    
    
    fill(210);
    arc(0,-5,25,25,25,32);
    arc(0,-5,25,25,148,155);
    
    
        
        
        
        
    fill(225);
arc(0,-5,3.5,3.5,-180,0);
arc(0,-5,3.5,5,0,180);

fill(235);
arc(0,-5,2,2,-180,0);
arc(0,-5,2,3,0,180);


    
fill(180);
ellipse(0,5.5,3,3);

fill(0,100,200);
ellipse(0,10,2.5,2.5);
fill(220);
ellipse(0,-5,1,1);

for (var i = 0; i<=5; i++) {
fill(255,255,255,45);
ellipse(0,10,i/2,i/2);
ellipse(0,10,i/4,i/4);
fill(255,255,255,105);
ellipse(0,-5,i/5,i/5);
}
    
    
    fill(50,50,50,200);
    quad(-3,2.5,-6,2.5,-6,9.25,-3,10);
    quad(3,2.5,6,2.5,6,9.25,3,10);
    
    quad(-3,2.5,-6,2.5,-5.5,1.5,-3.5,1.5);
    quad(3,2.5,6,2.5,5.5,1.5,3.5,1.5);
    
    fill(50,50,75);
    
    quad(-7.5,-1.5,-6.5,-2,-6.5,0.5,-7.5,0.5);
    quad(7.5,-1.5,6.5,-2,6.5,0.5,7.5,0.5);
    
    noFill();
    strokeWeight(0.5);
    
    stroke(150);
    line(-7,0,-7,-3);
    line(7,0,7,-3);
    
    strokeWeight(1);
    noStroke();
    
    fill(200);
    arc(-7,1,1.5,3,-180,0);
    arc(7,1,1.5,3,-180,0);
    
    
    
    
    {
    stroke(195);
    strokeWeight(0.25);
    
    fill(210);
    
    
    //arc(0,4,3,2,-180,0);
    
    quad(-1.5,4,0,4,0,3,-1,3);
    quad(1.5,4,0,4,0,3,1,3);
    
    quad(-1.5,4,1.5,4,2.125,7.5,-2.125,7.5);
    
    quad(-1.5,4,-2.1,7,-10,4.5,-10,3);
    quad(1.5,4,2.1,7,10,4.5,10,3);
    
    
    
    
    
    strokeWeight(1);
    
    noStroke();
    fill(100,100,125);
    quad(-2.25,7.5,2.25,7.5,1.75,8.5,-1.75,8.5);
    
    
    triangle(-1.75,8.5,1.75,8.5,0,9);
    
    
    
    fill(210);
    
    
    ellipse(0,4,3,0.5);
    
    pushMatrix();
    translate(-1.75,5.5);
    rotate(10);
    ellipse(0,0,0.5,3);
    
    popMatrix();
    
    
    pushMatrix();
    translate(1.75,5.5);
    rotate(-10);
    ellipse(0,0,0.5,3);
    
    popMatrix();
    
    fill(100,100,125);
    triangle(-9.75,4.5,-2,5.5,-2.25,7);
     triangle(9.75,4.5,2,5.5,2.25,7);
    fill(200);
    ellipse(-10,3.75,0.75,3);
    ellipse(10,3.75,0.75,3);
    
    fill(100,100,200);
    arc(-10,3.125,0.5,1.5,-180,0);
    arc(10,3.125,0.5,1.5,-180,0);
    
    arc(-10,4.5,0.5,1.5,0,180);
    arc(10,4.5,0.5,1.5,0,180);
    
    
    fill(215);
    arc(0,7.5,1.5,5,0,180);
    arc(0,5.5,1.5,4.5,-180,0);
    quad(-0.75,5.5,0.75,5.5,0.75,7.5,-0.75,7.5);
    fill(100,100,255);
    arc(0,8,0.5,3,0,180);
    
    fill(125);
    ellipse(0,4.5,1,0.5);
    
    noFill();
    strokeWeight(0.1);
    
    stroke(200, 0, 0);
    line(0,5,0,7.5);
    strokeWeight(0.25);
    stroke(100,100,200);
    quad(-1.625,4,-9,3.25,-9,3.25,-9,3.25);
    quad(1.625,4,9,3.25,9,3.25,9,3.25);
    strokeWeight(1);
    noStroke();
    }
    
    
    
    
    popMatrix();
    
    popMatrix();
        };
        
        
        var look2 = function (x,y,r,s,c,a) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    pushMatrix();
    translate(0,-3.25);
    fill(150);
rect(-3,0,6,9);
for (var i = 0; i<3; i+=0.125) {
    
    fill(255,255,255,10);
quad(-i,0,-i,9,i,9,i,0);
}

fill(130);

quad(-3,8,3,8,2,14,-2,14);

fill(150);
quad(-2,8,2,8,1,14,-1,14);

fill(130);
arc(0,14,4,4,0,180);

for (var i = 0; i<=3; i+=0.125) {
    
    fill(255,255,255,10);

quad(-i,8,i,8,i*(2/3),14,-i*(2/3),14);

fill(255,255,255,3);
quad(-i*(2/3),8,i*(2/3),8,i*(1/3),14,-i*(1/3),14);

fill(255,255,255,10);
arc(0,14,i*(4/3),i*(4/3),0,180);
    
}




pushMatrix();

translate(-0.5,7);


fill(200);

quad(-1.5,0,-7,4,-7,10,-1.5,2);

fill(50);

quad(-2.125,0.75,-6.25,4.25,-6.25,8,-2.125,2.25);

popMatrix();

pushMatrix();

translate(0.5,7);

fill(200);

quad(1.5,0,7,4,7,10,1.5,2);

fill(50);

quad(2.125,0.75,6.25,4.25,6.25,8,2.125,2.25);




popMatrix();



fill(160);
ellipse(0,-10,25,25);





warpNacelle(-8,1,0,1);
warpNacelle(8,1,0,1);






for (var i = 25; i>0; i-=2.5) {

fill(255,255,255,55);
//arc(0,-10,i,i,-140,-40);

fill(255,255,255,100-i*3);
arc(0,-10,i,i,0,360);



}
for (var i = 360; i>0; i-=30) {
pushMatrix();
translate(0,-10);

rotate(i+15);

stroke(140,140,140,20);
strokeWeight(0.25);

line(0,0,-12.5,0);

strokeWeight(1);
noStroke();
popMatrix();

}


fill(235);
arc(0,-10,3,3,-180,0);
arc(0,-10,3,5,0,180);

fill(225);
arc(0,-10,2,2,-180,0);
arc(0,-10,2,3,0,180);

fill(180);
ellipse(0,0.5,3,3);

fill(0,200,255);
ellipse(0,0.5,1.5,1.5);
fill(220);
ellipse(0,-10,1,1);

for (var i = 0; i<=5; i++) {
fill(200,255,255,45);
ellipse(0,0.5,i/5,i/5);

fill(255,255,255,105);
ellipse(0,-10,i/5,i/5);
}

popMatrix();
    popMatrix();
        };
        var look6 = function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.55);
    
    
    noStroke();


fill(150);

arc(-3.5,25,20,75,0,70);
arc(3.5,25,20,75,110,180);
fill(220);
arc(0,26,16,56,-179,0);
arc(0,36,12,37.5,0,180);
quad(8,26,7,39,-7,39,-8,26);

thing1(-3.5,30,0,0.6,0.8);
thing1(3.5,30,0,0.6,0.8);

fill(50);
ellipse(0,40,5*0.75,12.5);

fill(255,255,255,20);
for (var i = 0; i<=5; i+=0.1) {
    
ellipse(0,40,i*0.75,i*2.5);    
    
    
}

fill(210);
quad(-2,38.5,-2,43.5,-15,43,-15,38);
quad(2,38.5,2,43.5,15,43,15,38);
    fill(200);
ellipse(0,-10,42,42);
    for (var i = 28; i>0; i-=2.5) {

fill(255,255,255,55);
//arc(0,-10,i,i,-140,-40);

fill(255,255,255,100-i*3);
ellipse(0,-10,i*1.5,i*1.5);




}

noFill();
strokeWeight(0.15);
stroke(200,0,0,100);

arc(0,-10,25,25,-220,40);
arc(0,-10,27.5,27.5,-220,40);


strokeWeight(1);
noStroke();
fill(220);
arc(0,-10,16.5,16.5,-180,0);
quad(-34*0.25,-10,34*0.25,-10,34*0.25,9,-34*0.25,9);

    for (var i = 36; i>0; i-=2.5) {
    fill(100,100,200,5);
arc(0,-10,i*0.5,i*0.5,-180,0);
quad(-i*0.25,-10,i*0.25,-10,i*0.25,9,-i*0.25,9);


}

fill(200,225,255);
arc(0,-10,9,9,-180,0);
quad(-17.5*0.25,-10,17.5*0.25,-10,17.5*0.25,0,-17.5*0.25,0);
quad(-34*0.25,0,34*0.25,0,34*0.25,9,-34*0.25,9);

for (var i = 17.5; i>0; i-=5) {
    fill(100,100,255,15);
arc(0,-10,i*(10/18),i*(10/18),-180,0);
quad(-i*0.25,-10,i*0.25,-10,i*0.25,0,-i*0.25,0);
quad(-i*0.5,0,i*0.5,0,i*0.5,9,-i*0.5,9);


}

fill(200);
quad(-8,3,-1,3,-1,17,-8,17);
quad(8,3,1,3,1,17,8,17);

quad(-8,3,-1,3,-2,2,-7,2);
quad(8,3,1,3,2,2,7,2);
fill(235,235,235);
    quad(-1,15,1,15,1,14,-1,14);

for (var i = 0; i<5; i+=0.1) {
    
    fill(255,255,255,15);
    quad(-1,14-i,1,14-i,1,14,-1,14);
    
    fill(255,255,255,7.5);
quad(-(4+(i*(5/6))),3,-1,3,-1,17,-(4+(i*(5/6))),17);
quad((4+(i*(5/6))),3,1,3,1,17,(4+(i*(5/6))),17);
fill(255,255,255,15);
quad(-(4+(i*(5/6))),3,-1,3,-2,2,1+-(4+(i*(5/6))),2);
   quad((4+(i*(5/6))),3,1,3,2,2,-1+(4+(i*(5/6))),2); 
}



fill(235);
quad(-1.5,-10,1.5,-10,1.5,0,-1.5,0);
quad(-4.5,0,4.5,0,6,10,-6,10);

fill(200);
ellipse(0,-10,4,4);

fill(230);
ellipse(0,-10,3,3);
fill(240);
ellipse(0,-10,2,2);


fill(150,150,125);
arc(0,4,6,6,-180,0);

quad(-3,3.9,3,3.9,3,10,-3,10);

fill(100,100,100,150);
ellipse(0,4,4,4);

fill(150,150,125);
ellipse(0,4,2,2);

fill(100,100,100,150);
quad(-3,10,-1.5,10,-1.5,7,-3,7);
quad(3,10,1.5,10,1.5,7,3,7);


warpNacelle2(-15,25,0,2);
warpNacelle2(15,25,0,2);
    popMatrix();


};
var plating = [];
for (var i = 0; i<=360; i+=5) {
    
    plating.push(round(random(180,240)));
    
}


var look3 = function (x,y,r,s,c) {

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

pushMatrix();
translate(0,-7);
noStroke();

fill(255);
quad(-5.5,17,0,15,0,21,-5.5,21);
quad(5.5,17,0,15,0,21,5.5,21);

for (var i = 0; i<=5.5; i+=0.1) {
    fill(175,175,175,10);
quad(-i,17,0,15,0,21,-i,21);
quad(i,17,0,15,0,21,i,21);
}




fill(100);

arc(-6,22,3,2.5,0,180);
arc(6,22,3,2.5,0,180);

quad(-7.5,22,-4.5,22,-5,13,-7,13);
quad(7.5,22,4.5,22,5,13,7,13);


for (var i = 0; i<=3; i+=0.05) {
    
    fill(255,255,255,10);

arc(-6,22,i,i*(2.5/3),0,180);
arc(6,22,i,i*(2.5/3),0,180);

quad(-6-(i*0.5),22,-6+(i*0.5),22,-6+(i*(2/5)),13,-6-(i*(2/5)),13);
quad(6+(i*0.5),22,6-(i*0.5),22,6-(i*(2/5)),13,6+(i*(2/5)),13);
    
    
}


fill(255, 255, 255);
arc(-6,13,1.25,3,-180,0);
arc(6,13,1.25,3,-180,0);

fill(255, 0, 0,150);
arc(-6,13,2,4,-180,0);
arc(6,13,2,4,-180,0);


fill(150);
arc(0,10,7.5,11,-180,0);
arc(0,10,7.5,20,0,180);

fill(240,240,240,40);
for (var i = 0; i<=11; i+=1) {
    
    arc(0,10,i*(7.5/11),i,-180,0);
    arc(0,10,i*(7.5/11),i*(20/11),0,180);
}


fill(200);
ellipse(0,0,25,20);
fill(250);
ellipse(0,0,8,5);
for (var i = 0; i<=360; i+=5) {
    
    
    
    pushMatrix();
translate(0,0);
scale(1.25,1);
rotate(i);

    fill(plating[i/20]);
    quad(-0.5,-10,0.5,-10,0.125,-8,-0.125,-8);
    
    rotate(i-i+10);
    quad(-0.5,-8,0.5,-8,0.125,-5.5,-0.125,-5.5);
    
    rotate(i-i-10);
    quad(-0.25,-5.5,0.25,-5.5,0.125,-3,-0.125,-3);
    
    rotate(i);
    quad(-0.5,-2,0.5,-2,0.125,-0.75,-0.125,-0.75);
    popMatrix();
    
    
    
}

fill(230);
triangle(0,-2,-2,5,2,5);
strokeWeight(0.5);
stroke(75, 0, 0);
noFill();
arc(0,0,15,10,-250,70);

stroke(100);
strokeWeight(0.125);
pushMatrix();
translate(0,0);
scale(1.25);
fill(230);
curve(0,30,-1,5,0,-2,27,2);
curve(0,30,1,5,0,-2,-27,2);
popMatrix();

noFill();
strokeWeight(1);
for (var i = 0; i<=20; i+=1) {
    stroke(150,150,150,70);
    ellipse(0,0,i*1.25,i);
    stroke(175,175,175,50);
    ellipse(0,0,i*0.0125,i*0.0125);
}

strokeWeight(1);
noStroke();






popMatrix();
popMatrix();

};
var look22 = function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*2);
    
    
    noFill();
    
    
    fill(50);
    quad(-2,4.8,-0.75,5,-0.5,7,-2,6);
    quad(2,4.8,0.75,5,0.5,7,2,6);
    
    
    
    for (var i = 0; i<=10; i+=0.5) {
        
        fill(255,255,255,30);
    
     quad(-2,4.8,-2+(i*(1.5/10)),4.8+(i*(0.3/10)),-2+(i*(1.25/10)),4.8+(i*(2.2/10)),-2,6);
     quad(2,4.8,2-(i*(1.5/10)),4.8+(i*(0.3/10)),2-(i*(1.25/10)),4.8+(i*(2.2/10)),2,6);
     
    }
    fill(100);
    arc(0,6.5,2,2,0,180);
    fill(50);
    quad(-1.5,2,1.5,2,0.5,7,-0.5,7);
    for (var i = 0; i<=10; i+=0.5) {
        
        fill(255,255,255,30);
     quad(-(i*0.17),2,(i*0.17),2,(i*(0.75/10)),3+(i*(4/10)),-(i*(0.75/10)),3+(i*(4/10)));
     
    }
    
    fill(100);
    arc(0,0,6,10,-195,15);
    //fill(255, 0, 0);
    triangle(0,0,sin(-195+90)*3,cos(-195+90)*-5,-1,3.5);
    triangle(0,0,sin(-195+90)*-3,cos(-195+90)*-5,1,3.5);
    triangle(0,0,-1,3.5,1,3.5);
    
    
    
    for (var i = 0; i<=10; i+=0.5) {
        
        
     
        fill(245,245,245,40);
    arc(0,0,i*0.6,i,-194,15);
    
    //fill(255, 0, 0);
    triangle(0,0,sin(-195+90)*(i*0.3),cos(-195+90)*-(i*0.5),-1,i*(3.5/10));
    triangle(0,0,sin(-195+90)*-(i*0.3),cos(-195+90)*-(i*0.5),1,i*(3.5/10));
    
    fill(255,255,255,60);
    triangle(0,0,-1,i*(3.5/10),1,i*(3.5/10));
    
       
    }
    
    
    fill(200);
    quad(-0.5,-1.5,0.5,-1.5,0.75,-2,-0.75,-2);
    fill(240);
    quad(-0.25,-1.75,0.25,-1.75,0.5,-2.25,-0.5,-2.25);
    
    fill(100);
    ellipse(0,-3,0.5,1.25);
    
    fill(100);
    arc(0,-4,0.5,1.2,-180,0);
    
    fill(230, 200, 30);
    arc(0,-4,0.3,0.9,-180,0);
    
    noFill();
    strokeWeight(0.125);
    stroke(155, 0, 0);
    
    arc(-0.25,0.5,3,7,-180,-100);
    arc(0.25,0.5,3,7,-80,0);
    strokeWeight(1);
    noStroke();
    
    fill(220);
    quad(-0.5,-0.5,0.5,-0.5,0.6,1,-0.6,1);
    arc(0,-0.5,1,0.75,-180,0);
    
    quad(-0.5,1.5,0.5,1.5,0.6,1,-0.6,1);
    
    fill(255,255,255,100);
    quad(-0.45,3.5,0.45,3.5,0.5,1.5,-0.5,1.5);
    
    fill(100);

arc(-2.25,6.25,1,1,0,180);
arc(2.25,6.25,1,1,0,180);

quad(-2.75,6.25,-1.75,6.25,-1.9,4,-2.65,4);
quad(2.75,6.25,1.75,6.25,1.9,4,2.6,4);


for (var i = 0; i<=10; i+=0.25) {
    
    fill(255,255,255,10);

    quad(-2.25-(i*(0.5/10)),6.25,-2.25+(i*(0.5/10)),6.25,-2.25+(i*(0.4/10)),4,-2.25-(i*(0.4/10)),4);
quad(2.25-(i*(0.5/10)),6.25,2.25+(i*(0.5/10)),6.25,2.25+(i*(0.38/10)),4,2.25-(i*(0.4/10)),4);
    arc(-2.25,6.25,i*(1/10),i*(1/10),0,180);
    arc(2.25,6.25,i*(1/10),i*(1/10),0,180);
}


fill(255, 255, 255);
arc(-2.25,4,0.5,1,-180,0);
arc(2.25,4,0.5,1,-180,0);

fill(255, 0, 0,150);
arc(-2.25,4,0.75,1.5,-180,0);
arc(2.25,4,0.75,1.5,-180,0);
    
    
    
    popMatrix();
    
    
    
    };
    var vorcha1 = function (x,y,r,s,c,a) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.75);
    
    translate(0,0.5);
    vor_cha_WarpEngine(17.25,6,0,0.6,0.7);
    vor_cha_WarpEngine(-17.25,6,0,-0.6,0.7);
    {
    fill(75,100,75);
    
    quad(-5,-19,5,-19,2.5,-14.5,-2.5,-14.5);
    quad(-5,-20,5,-20,4,-25,-4,-25);
    quad(-5,-19,5,-19,5,-20,-5,-20);

    quad(-4,-25,-1,-25,-1.25,-28,-3.25,-28);
    quad(4,-25,1,-25,1.25,-28,3.25,-28);
    
    quad(-2.5,-30,-1.5,-30.5,-1.5,-28,-3,-28);
    quad(2.5,-30,1.5,-30.5,1.5,-28,3,-28);
    
    fill(150,10);
    for (var i = 0; i<10; i++) {
        
        
      quad(-i*0.5,-19,i*0.5,-19,i*0.3,-14.5,-i*0.3,-14.5);
    quad(-i*0.5,-20,i*0.5,-20,i*0.4,-25,-i*0.4,-25);
    quad(-i*0.5,-19,i*0.5,-19,i*0.5,-20,-i*0.5,-20);  
        
    }
    
    fill(100,200,100,10);
    for (var i = 0; i<10; i++) {
        
        
        quad(-1+-i*0.3,-25,-1,-25,-1.25,-28,-1.25+-i*0.2,-28);
    quad(1+i*0.3,-25,1,-25,1.25,-28,1.25+i*0.2,-28);
        
        
    }
    
    strokeWeight(0.3);
    noFill();
    stroke(0,20);
    
    triangle(-5,-19,-3,-15,0,-19);
    triangle(5,-19,3,-15,0,-19);

    triangle(-4,-25,-5,-21,0,-19);
    triangle(4,-25,5,-21,0,-19);
    
    strokeWeight(1);
    noStroke();
    fill(50,66,50);
    quad(-2.25,-18.75,2.25,-18.75,2.25,-20.5,-2.25,-20.5);
    
    quad(-1.5,-22.25,1.5,-22.25,2.25,-20.5,-2.25,-20.5);
    
    fill(75,100,75);
    quad(-2,-19,2,-19,2,-20.5,-2,-20.5);
    
    quad(-1.5,-22,1.5,-22,2,-20.5,-2,-20.5);
    
    
    
    
    fill(200,255,200,10);
    for (var i = 0; i<10; i++) {
        
        ellipse(-0.75,-21.25,i*0.15,i*0.15);
        ellipse(0.75,-21.25,i*0.15,i*0.15);
        
        quad(-i*0.2,-20.25,-0.25,-20.25,-0.25,-19.25,-i*0.2,-19.25);
        quad(i*0.2,-20.25,0.25,-20.25,0.25,-19.25,i*0.2,-19.25);
    }
    
    fill(25,75,25);
    quad(-1,-25,1,-25,0.5,-25.75,-0.5,-25.75);
    for (var i = 0; i<10; i++) {
        fill(255,0,0,15);
        ellipse(-1.75,-30.25,i*0.2,i*0.15);
        ellipse(1.75,-30.25,i*0.2,i*0.15);
        fill(0,255,0,15);
        ellipse(0,-26,i*0.3,i*0.15);
        
        fill(255,15);
        ellipse(-1.75,-30.25,i*0.1,i*0.075);
        ellipse(1.75,-30.25,i*0.1,i*0.075);
        ellipse(0,-26,i*0.2,i*0.075);
    }
    
        }
        {
    fill(75,100,75);
    quad(-3,0,3,0,2,-14.5,-2,-14.5);
    
    
    fill(150,10);
    for (var i = 0; i<10; i++) {
        
       quad(-i*0.3,0,i*0.3,0,i*0.2,-14.5,-i*0.2,-14.5); 
        
        
        
    }
    fill(75,100,75);
    quad(-2,0,2,0,1.5,-14.5,-1.5,-14.5);
    
    fill(150,10);
    for (var i = 0; i<10; i++) {
        
       quad(-i*0.2,0,i*0.2,0,i*0.15,-14.5,-i*0.15,-14.5); 
        
        
        
    }
    
    fill(100);
    arc(0,-12,8,6,0,180);
    arc(0,-12,8,2.5,-180,0);
    
    fill(80,110,80);
    arc(0,-12,7.5,5,0,180);
    arc(0,-12,7.5,2,-180,0);
    
    fill(120,20);
    for (var i = 0; i<10; i++) {
        
       arc(0,-12,i*0.75,i*0.5,0,180);
    arc(0,-12,i*0.75,i*0.2,-180,0); 
        
        
    }
    fill(100,110,100);
    quad(-1,-11,1,-11,1.5,-9.5,-1.5,-9.5);
        }
        {
        fill(150*0.6,200*0.6,150*0.6);
        
        curve(40,-55,-3,0,-3,7.5,150,0);
    curve(-40,-55,3,0,3,7.5,-150,0);
    quad(-3,0,3,0,3,7.5,-3,7.5);
    quad(-15.75,12.5,15.75,12.5,15.75,7.5,-15.75,7.5);
    arc(0,12.5,31.5,5,0,180);
    fill(50,10);
    for (var i = 0; i<=10; i++) {
        
        curve(i*4,-55,-3,0,-3,7.5,100,0);
    curve(-i*4,-55,3,0,3,7.5,-100,0);
    quad(-3,0,-3+i*0.3,0,-3+i*0.3,7.5,-3,7.5);
    quad(3,0,3+-i*0.3,0,3+-i*0.3,7.5,3,7.5);
    quad(-15.75,7.5+i*0.325,15.75,7.5+i*0.325,15.75,7.5,-15.75,7.5);
    arc(0,12.5,i*3.15,5,0,180);    
    }
    
    fill(75,100,75);
    quad(-15.75,7.5,-15.75,12.5,-16.5,12,-16.5,7);
    quad(15.75,7.5,15.75,12.5,16.5,12,16.5,7);
    
    quad(-17,6.875,-17,12.5,-16.5,12,-16.5,7);
    quad(17,6.875,17,12.5,16.5,12,16.5,7);
    
    
    
    pushMatrix();
    translate(0,1);
    scale(1.15);
    fill(75,100,75);
    curve(19,80,3,5,0,5,25,0);
    curve(-19,80,-3,5,0,5,-25,0);
    
    fill(100,120,100);
    curve(19,75,2.5,5,0,5,12,0);
    curve(-19,75,-2.5,5,0,5,-12,0);
    
    
    quad(-2.5,4,-2.5,11,-6.25,10.5,-6.25,4.5);
    quad(2.5,4,2.5,11,6.25,10.5,6.25,4.5);
    
    quad(-2.5,4,-2.5,11,2.5,11,2.5,4);
    
    fill(50);
    quad(-2.5,4.75,-2.5,10.25,-5.5,10,-5.5,5);
    quad(2.5,4.75,2.5,10.25,5.5,10,5.5,5);
    
    fill(0);
    for (var i = 0; i<=10; i++) {
        
        quad(-2.5,5+i*0.5,-2.5,5.15+i*0.5,-5.5,5.15+i*0.5,-5.5,5+i*0.5);
        quad(2.5,5+i*0.5,2.5,5.15+i*0.5,5.5,5.15+i*0.5,5.5,5+i*0.5);
        
        
    }
    
    fill(100,120,100);
    triangle(0,5,3.5,12.5,-3.5,12.5);
    arc(0,12.5,7,2,0,180);
    
    fill(255,10);
    for (var i = 0; i<=10; i++) {
        
        triangle(0,5,i*0.35,12.5,-i*0.35,12.5);
        
        arc(0,12.5,i*0.7,2,0,180);
        
    }
    
    
    fill(100,120,100);
    triangle(0,7,2.5,12,-2.5,12);
    arc(0,12,5,2,0,180);
    
    fill(255,10);
    for (var i = 0; i<=10; i++) {
        
        triangle(0,5,i*0.35,12.5,-i*0.35,12.5);
        
        arc(0,12.5,i*0.7,2,0,180);
        
    }
    
    popMatrix();
        }
    
    
    popMatrix();
        };
        
        var Negh_Var_WarpEngine = function (x,y,r,s1,s2) {
            noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s1,s2);
    translate(0,-20);
    
    
    
    fill(200, 0, 0);
    arc(0,1,4,3,-180,0);
    quad(-2,1,2,1,2,6,-2,6);
    
    
    fill(255, 255, 0, 10);
    for (var i = 0; i<=10; i++) {
        
        
    arc(0,1,i*0.4,i*0.3,-180,0);
    quad(-i*0.2,1,i*0.2,1,i*0.2,6,-i*0.2,6);
    
    
    }
    
    fill(75,100,75);
    quad(-1,55,1,55,2,6,-2,6);
    
    fill(150,15);
    for (var i = 0; i<=10; i++) {
        
        quad(-i*0.1,55,i*0.1,55,i*0.2,6,-i*0.2,6);
        
    }
    
    pushMatrix();
    translate(0.75,6.5);
    
    fill(0,50);
    for (var i = 0; i<=20; i++) {
        
        quad(-1,i-0.2,1,i,1,i+0.4,-1,i+0.6);
        
        
        
    }
    popMatrix();
    
    pushMatrix();
    translate(-0.5,30);
    
    fill(0,100);
    for (var i = 0; i<=10; i++) {
        
        quad(0.25,i-0.1,-1,i,-1,i+0.4,0.25,i+0.5);
        
        
        
    }
    popMatrix();
    
    popMatrix();
            
            
        };
    var neghvar1 = function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.9);
    translate(0,-10);
    
    {
        fill(50,75,50);
        ellipse(0,-14,5,5);
        
        fill(0,255,0,10);
        for (var i = 0; i<=10; i++) {
            
            ellipse(0,-14,i*0.5,i*0.5);
            
        }
        
        
    fill(75,100,75);
    
    quad(-1.75,-5.5,1.75,-5.5,3,-8,-3,-8);
    
    quad(-7,-10,7,-10,3,-8,-3,-8);
    quad(-7,-10,7,-10,7,-12,-7,-12);
    
    triangle(0,-12,7,-12,6.5,-14);
    quad(1,-12.25,6.5,-14,3.5,-17,1,-15);
    triangle(3.5,-17,1,-15,1,-18);
    
    triangle(0,-12,-7,-12,-6.5,-14);
    quad(-1,-12.25,-6.5,-14,-3.5,-17,-1,-15);
    triangle(-3.5,-17,-1,-15,-1,-18);
    
    triangle(0,-12,-1,-12.25,1,-12.25);
    quad(-1,-12.25,1,-12.25,1,-13.5,-1,-13.5);
    
    
    
    fill(50);
    quad(-0.75,-13.5,0.75,-13.5,0.75,-15,-0.75,-15);
    quad(-0.5,-17.5,0.5,-17.5,0.5,-15,-0.5,-15);
    
    
    for (var i = 0; i<=10; i++) {
        
        fill(150,15);
        quad(-1.75,-5.5,1.75,-5.5,1.75+i*0.125,-5.5+-i*0.25,-1.75+-i*0.125,-5.5+-i*0.25);
        
        quad(-7,-10,7,-10,3,-10+i*0.2,-3,-10+i*0.2);
    quad(-7,-10,7,-10,7,-10+-i*0.2,-7,-10+-i*0.2);
    
    triangle(0,-12,6.5+i*0.05,-14+i*0.2,6.5,-14);
    quad(1,-12.25,6.5,-14,6.5+-i*0.3,-14+-i*0.3,1,-12+-i*0.3);
    
    
    triangle(0,-12,-6.5+-i*0.05,-14+i*0.2,-6.5,-14);
    quad(-1,-12.25,-6.5,-14,-6.5+i*0.3,-14+-i*0.3,-1,-12+-i*0.3);
    
    fill(100,200,100,20);
    triangle(-1-i*0.25,-18+i*0.1,-1,-18+i*0.3,-1,-18);
    triangle(1+i*0.25,-18+i*0.1,1,-18+i*0.3,1,-18);
    
    fill(150,15);
    triangle(0,-12,-1,-12.25,1,-12.25);
    quad(-1,-12.25,1,-12.25,1,-13.5,-1,-13.5);
        
        
    }
    
    for (var i = 0; i<=10; i++) {
    fill(0,255,0,15);
        ellipse(0,-17.5,i*0.5,i*0.2);
        
        fill(255,25);
        ellipse(0,-17.5,i*0.25,i*0.125);
    }
    
    fill(75,100,75);
    quad(-1.25,-11,1.25,-11,2,-9,-2,-9);
    
    fill(80,110,80);
    quad(-1.25,-5.5,1.25,-5.5,2,-9,-2,-9);
    
    fill(75,100,75);
    arc(0,-8,10,5,-135,-45);
    
    fill(80,110,80);
    arc(0,-8.25,9,4,-135,-45);
    
    fill(50,100,50);
    ellipse(0,-9.25,2,2);
    
    fill(255,10);
    for (var i = 0; i<=10; i++) {
        
        ellipse(0,-9.25,i*0.2,i*0.2);
    }
    }
    {
        
        
        
        
        fill(50,75,50);
    quad(-10,25,-7,25,-7,26.25,-10,26.25);
    arc(-8.5,26.25,3,1,0,180);
    
    quad(10,25,7,25,7,26.25,10,26.25);
    arc(8.5,26.25,3,1,0,180);
    
    quad(-1.75,-5.5,1.75,-5.5,3.5,12,-3.5,12);
        
     fill(75,100,75);
    
    quad(-1.75,-5.5,1.75,-5.5,2.75,12,-2.75,12);
    quad(-3.5,22,3.5,22,3.5,12,-3.5,12);
    quad(-3.5,22,3.5,22,6.25,25,-6.25,25);
    quad(-3,26,3,26,3.5,25,-3.5,25);
    
    
        strokeWeight(1);
        stroke(75,100,75);
        
        noFill();
        for (var i = 0; i<=20; i++) {
        curve(10,-27-i,-3.5,12+i*0.4,-18,10+i*0.5,-36,21+-i*0.5);
        curve(-10,-27-i,3.5,12+i*0.4,18,10+i*0.5,36,21+-i*0.5);
        }
        
        
        for (var i = 20; i>=0; i--) {
            stroke(150,(20-i)*2);
        curve(10,-27-i,-3.5,12+i*0.5,-18,10+i*0.5,-36,21+-i);
        curve(-10,-27-i,3.5,12+i*0.5,18,10+i*0.5,36,21+-i);
            
        }
        
        strokeWeight(1);
        noStroke();
        
        fill(150,15);
        for (var i = 0; i<=10; i++) {
            
            
        quad(-1.75,-5.5,1.75,-5.5,i*0.35,12,-i*0.35,12);  
        quad(-i*0.35,22,i*0.35,22,i*0.35,12,-i*0.35,12);
        quad(-i*0.35,22,i*0.35,22,i*0.45,25,-i*0.45,25);
        quad(-i*0.3,26,i*0.3,26,i*0.35,25,-i*0.35,25);
        }
        
        pushMatrix();
    translate(0,10);
    scale(1.15);
    fill(50,100,50);
    quad(-3,8,-3,10,-7.5,13,-7.5,10);
    quad(-16,5,-16,7,-7.5,13,-7.5,10);
    
    quad(3,8,3,10,7.5,13,7.5,10);
    quad(16,5,16,7,7.5,13,7.5,10);
    
    fill(150,15);
    for (var i = 0; i<=10; i++) {
        
    quad(-3,9+-i*0.1,-3,9+i*0.1,-7.5,11.5+i*0.15,-7.5,11.5+-i*0.15);
    quad(-16,6+-i*0.1,-16,6+i*0.1,-7.5,11.5+i*0.15,-7.5,11.5+-i*0.15);
    
    quad(3,9+-i*0.1,3,9+i*0.1,7.5,11.5+i*0.15,7.5,11.5+-i*0.15);
    quad(16,6+-i*0.1,16,6+i*0.1,7.5,11.5+i*0.15,7.5,11.5+-i*0.15);
        
    }
    
    fill(75,100,75);
    arc(1.8,7,10,17,-179,-110);
    arc(-1.8,7,10,17,-70,0);
    
    fill(100,120,100);
    arc(1.8,7,9,16,-179,-110);
    arc(-1.8,7,9,16,-70,0);

    
    fill(150,55);
    for (var i = 0; i<=10; i++) {
        
       arc(1.8,7,i*0.9,i*1.6,-179,-110);
    arc(-1.8,7,i*0.9,i*1.6,-70,0); 
        
    }
    
    fill(100,120,100);
    arc(1.8,12,11,17,-179,-110);
    arc(-1.8,12,11,17,-70,0);
    
    quad(-2,12,2,12,1,17.5,-1,17.5);
    
    fill(100, 0, 0);
    triangle(0,4,1.8,12,-1.8,12);
    
    
    fill(150,10);
    for (var i = 0; i<=10; i++) {
        
        arc(1.8,12,i*1.1,i*1.7,-179,-110);
    arc(-1.8,12,i*1.1,i*1.7,-70,0);
    
    quad(-2,12,2,12,2+-i*0.1,12+i*0.55,-2+i*0.1,12+i*0.55);
        
        
    }
    
    
    fill(75,100,75);
    
    arc(-16,1.25,2.5,15,-270,-90);

    curve(-18,-40,-16,-6.25,-16,0,-29,0);
    
    ellipse(-16.25,-5.5,2,0.5);
    
    quad(-16.5,-5.5,-15.875,-5.5,-15.875,-6.5,-16.5,-6.5);
    
    quad(-16.325,-7.5,-16,-7.5,-16,-6.5,-16.325,-6.5);
    
    
    arc(16,1.25,2.5,15,-90,90);

    curve(18,-40,16,-6.25,16,0,29,0);
    
    ellipse(16.25,-5.5,2,0.5);
    
    quad(16.5,-5.5,15.875,-5.5,15.875,-6.5,16.5,-6.5);
    
    quad(16.325,-7.5,16,-7.5,16,-6.5,16.325,-6.5);
    
    
    popMatrix();
        
        
    }
    
    
    Negh_Var_WarpEngine(-18.5,17,0,-0.4,0.4);
    Negh_Var_WarpEngine(18.5,17,0,0.4,0.4);
    
    
    popMatrix();
    
    
    
    };
var enterprise;
      background(0,0,0,0);
      look2(200,200,0,4,255);
      
      
      enterprise = get(145,90,110,215);
      
      var look27 = function (x,y,r,s) {
      
      noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
      
      image(enterprise,-55,-110);
      
      popMatrix();
      
      };
      var reliant;
      background(0,0,0,0);
      look1(200,200,0,4,255);
      
      
      reliant = get(145,125,110,170);
      
      var look28 = function (x,y,r,s) {
      
      noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
      
      image(reliant,-55,-95);
      
      popMatrix();
      
      };
      
      var excelsior;
      background(0,0,0,0);
      look6(200,125,0,5,255);
      
      
      excelsior = get(100,32,200,318);
      
      var look29 = function (x,y,r,s) {
      
      noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
      
      image(excelsior,-100,-161.5);
      
      popMatrix();
      
      };
      var galaxy;
background(0,0,0,0);
look3(200,200,0,4,255);

galaxy = get(145,125,110,145);


var look33 = function (x,y,r,s) {
pushMatrix();
translate(x,y);
rotate(r);
scale(s);

image(galaxy,-55,-75);

popMatrix();
};
var intrepid;
background(0,0,0,0);
look22(200,200,0,4);

intrepid = get(170,150,60,115);


var look281 = function (x,y,r,s) {
pushMatrix();
translate(x,y);
rotate(r);
scale(s);

image(intrepid,-30,-58.6);

popMatrix();
};

var pipez = function (x,y,r,s,w,h) {

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

noStroke();
fill(0);
rect(0,0,w,h);

for (var i = 0; i<=w; i+=0.5) {
    
    
    fill(205,255,205,4);
    rect((w/2)-(i/2),0,i,h);
}

fill(0,255,0,15);
rect(0,0,w,h);

popMatrix();

};

var pipe;
background(0,0,0,0);
pipez(200,200,0,1,50,50);

pipe = get(200,200,50,50);

var pipes = function (x,y,r,s1,s2) {
pushMatrix();
translate(x,y);
rotate(r);
scale(s1*0.02,s2*0.02);

noStroke();

image(pipe,0,0);


popMatrix();

};

var cube = function (x,y,r,s) {

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

noStroke();

fill(255,0,0,50);
//rect(-100,-100,200,200);

pipes(0,0,0,5,80);
pipes(-10,10,-90,5,80);
pipes(-30,20,-90,5,120);


pipes(-20,30,45,5,60);
pipes(-20,20,45,5,60);
pipes(-20,40,45,5,60);
pipes(-20,47,45,5,60);

pipes(-20,20,0,5,60);
pipes(-20,61,90,5,60);
pipes(-40,45,180,5,60);
pipes(-40,0,-90,5,80);

pipes(10,-10,-45,5,60);
pipes(3,-10,-45,5,40);
pipes(17,-10,-45,5,40);
pipes(17,-10,-135,5,90);
pipes(30,15,45,5,70);

pipes(-10,10,-45,5,60);
pipes(53,25,45,5,75);
pipes(53,15,45,5,75);
pipes(43,14,45,5,60);


pipes(53,-54,0,5,150);
pipes(33,-54,0,5,150);
pipes(-7,-100,0,5,150);
pipes(-90,-90,-45,5,160);

pipes(-50,-10,0,5,60);
pipes(-40,-20,0,5,60);
pipes(-32,-25,0,5,57);


pipes(-100,75,-90,5,155);
pipes(-80,85,-90,5,155);
pipes(-90,96,-90,5,155);
pipes(-70,56,-90,5,155);
pipes(-90,36,-90,5,155);
pipes(-75,16,-90,5,155);


pipes(-90,-90,0,5,182);
pipes(-70,-70,0,5,152);
pipes(-50,-90,0,5,102);
pipes(-20,-90,0,5,182);
pipes(20,-90,0,5,182);
pipes(90,-90,0,5,182);
pipes(75,-75,0,5,160);

pushMatrix();
translate(-5,-3);
rotate(90);


pipes(0,0,0,5,80);
pipes(-10,10,-90,5,80);
pipes(-30,20,-90,5,120);


pipes(-20,30,45,5,60);
pipes(-20,20,45,5,60);
pipes(-20,40,45,5,60);
pipes(-20,47,45,5,60);

pipes(-20,20,0,5,60);
pipes(-20,61,90,5,60);
pipes(-40,45,180,5,60);
pipes(-40,0,-90,5,80);

pipes(10,-10,-45,5,60);
pipes(3,-10,-45,5,40);
pipes(17,-10,-45,5,40);
pipes(17,-10,-135,5,90);
pipes(30,15,45,5,70);

pipes(-10,10,-45,5,60);
pipes(53,25,45,5,75);
pipes(53,15,45,5,75);
pipes(43,14,45,5,60);


pipes(53,-54,0,5,150);
pipes(33,-54,0,5,150);
pipes(-7,-100,0,5,150);
pipes(-90,-90,-45,5,160);

pipes(-50,-10,0,5,60);
pipes(-40,-20,0,5,60);
pipes(-32,-25,0,5,57);


pipes(-100,75,-90,5,155);
pipes(-80,85,-90,5,155);
pipes(-90,96,-90,5,155);
pipes(-70,56,-90,5,155);
pipes(-90,36,-90,5,155);
pipes(-75,16,-90,5,155);


pipes(-90,-90,0,5,182);
pipes(-70,-70,0,5,152);
pipes(-50,-90,0,5,102);
pipes(-20,-90,0,5,182);
pipes(20,-90,0,5,182);
pipes(90,-90,0,5,182);
pipes(75,-75,0,5,160);

popMatrix();


pushMatrix();
translate(-5,-5);

rotate(270);


pipes(0,0,0,5,80);
pipes(-10,10,-90,5,80);
pipes(-30,20,-90,5,120);


pipes(-20,30,45,5,60);
pipes(-20,20,45,5,60);
pipes(-20,40,45,5,60);
pipes(-20,47,45,5,60);

pipes(-20,20,0,5,60);
pipes(-20,61,90,5,60);
pipes(-40,45,180,5,60);
pipes(-40,0,-90,5,80);

pipes(10,-10,-45,5,60);
pipes(3,-10,-45,5,40);
pipes(17,-10,-45,5,40);
pipes(17,-10,-135,5,90);
pipes(30,15,45,5,70);

pipes(-10,10,-45,5,60);
pipes(53,25,45,5,75);
pipes(53,15,45,5,75);
pipes(43,14,45,5,60);


pipes(53,-54,0,5,150);
pipes(33,-54,0,5,150);
pipes(-7,-100,0,5,150);
pipes(-90,-90,-45,5,160);

pipes(-50,-10,0,5,60);
pipes(-40,-20,0,5,60);
pipes(-32,-25,0,5,57);


pipes(-100,75,-90,5,155);
pipes(-80,85,-90,5,155);
pipes(-90,96,-90,5,155);
pipes(-70,56,-90,5,155);
pipes(-90,36,-90,5,155);
pipes(-75,16,-90,5,155);


pipes(-90,-90,0,5,182);
pipes(-70,-70,0,5,152);
pipes(-50,-90,0,5,102);
pipes(-20,-90,0,5,182);
pipes(20,-90,0,5,182);
pipes(90,-90,0,5,182);
pipes(75,-75,0,5,160);

popMatrix();
popMatrix();


};

var borgCube;

background(0,0,0,0);

cube(115,110,0,1);
    cube(290,110,90,1);
    cube(110,290,180,1);
    cube(290,290,0,1);
    cube(200,200,0,1);
    
    borgCube = get(0,0,400,400);

var BorgCube = function (x,y,r,s,s1,s2,r2) {
pushMatrix();
translate(x,y);
rotate(r);
scale(s);



scale(s1,s2);
rotate(r2);
noStroke();

image(borgCube,-200,-200);

popMatrix();


};
var brgcbe;
background(0,0,0,0);
BorgCube(200,195,1,0.475,1,1,0);
    BorgCube(90,167.5,-5,0.5,0.25,1,20);
    
    BorgCube(180,80,5,0.5,1,0.25,-15);
    
    brgcbe = get(60,40,250,250);
    
var BorgVesselTypeCube = function (x,y,r,s) {

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

image(brgcbe,-125,-125);

popMatrix();
};

var lookC = function (x,y,r,s) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);


  fill(230, 186, 74);
  quad(-10,0,10,0,8.5,-3,-8.5,-3);
  quad(-6,-5,6,-5,8.5,-3,-8.5,-3);
  quad(-6,-5,6,-5,3,-6.5,-3,-6.5);
  
  quad(-10,0,10,0,10,2,-10,2);
  triangle(-10,2,-0,4,-0,2);
  triangle(10,2,0,4,0,2);
  arc(0,-6.25,9,9,-180,0);
  
  
  
  fill(255,20);
  arc(0,-6.25,9,9,-180,0);
  
  fill(0,2);
for (var i = 0; i<=20; i++) {
    
    
    arc(0,0,i,i*0.75,-180,0);
    
    arc(0,-6.25,i*0.45,i*0.45,-180,0);
}

fill(255,50);
arc(0,-9,2,2,-180,0);
quad(-1,-9,1,-9,1.25,-7,-1.25,-7);

fill(230, 186, 74);
arc(0,-9,1.5,1.5,-180,0);
quad(-0.75,-9,0.75,-9,1,-7.25,-1,-7.25);

arc(0,3,4,25,0,180);

fill(0,2);
for (var i = 0; i<=20; i++) {
    
    
    arc(0,3,i*0.2,i*1.25,0,180);
    
    
    quad(-i*0.5,0,i*0.5,0,i*0.5,2,-i*0.5,2);
  triangle(-i*0.5,2,-0,4,-0,2);
  triangle(i*0.5,2,0,4,0,2);
    
}

fill(255, 50);
quad(-3.5,-1.25,-3.5,1.5,-2.5,1.25,-2.5,-1);
quad(-3.5,-1.25,-2.5,-2.5,-1.75,-2,-2.5,-1);

quad(3.5,-1.25,3.5,1.5,2.5,1.25,2.5,-1);
quad(3.5,-1.25,2.5,-2.5,1.75,-2,2.5,-1);

quad(-0,-3.5,-2.5,-2.5,-1.75,-2,-0,-2.5);
quad(-0,-3.5,2.5,-2.5,1.75,-2,-0,-2.5);


quad(-2.5,3.25,-3.5,1.5,-2.5,1.25,-1.5,3.5);
quad(2.5,3.25,3.5,1.5,2.5,1.25,1.5,3.5);

quad(-2.5,3.25,-1.5,6,-1,6,-1.5,3.5);
quad(2.5,3.25,1.5,6,1,6,1.5,3.5);

quad(-1,10,-1.5,6,-1,6,-0.5,12);
quad(1,10,1.5,6,1,6,0.5,12);

fill(230*0.75, 186*0.75, 74*0.75);
  quad(-8.5,0,-3,0,-3,-0.5,-8,-0.5);
  quad(8.5,0,3,0,3,-0.5,8,-0.5);
  
  fill(230*0.9, 186*0.9, 74*0.9);
  quad(-1.25,-6.25,1.25,-6.25,1.25,2.5,-1.25,2.5);
  
  ellipse(0,0,5,5);
  
  fill(0, 10);
  ellipse(0,0,4,4);
  
  fill(230*0.9, 186*0.9, 74*0.9);
  ellipse(0,0,3,3);
  
  quad(-0.5,12.5,0.5,12.5,1.75,16,-1.75,16);
  quad(-1.25,17.5,-0.25,18.5,-0.5,16,-1.75,16);
  quad(1.25,17.5,0.25,18.5,0.5,16,1.75,16);
popMatrix();
};
var cardassian;

background(0,0,0,0);
lookC(200,200,0,8);
cardassian = get(110,100,180,260);

var Cardassian = function (x,y,r,s) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    image(cardassian,-90,-130);
    popMatrix();
};

var warpEngine4Svrgn = function (x,y,r,s1,s2) {

noStroke();

pushMatrix();
translate(x,y);
rotate(r);
scale(s1,s2);

fill(50);
quad(-1,-3,1,-3,0.6,7.5,-0.6,7.5);

fill(255,255, 255);

arc(0,-3,1,1,0,180);
arc(0,-3,1,2,-180,0);
fill(100);
arc(0,-3,2,4,-180,0);
arc(0,-3,2,2,0,180);
fill(200,0,0,20);
for (var i = 0; i<=13; i+=0.5) {
    
    arc(0,-3,i*0.2,i*0.4,-180,0);
arc(0,-3,i*0.2,i*0.2,0,180);
}


fill(100);
quad(-0.4,12.5,0.4,12.5,0.6,7.5,-0.6,7.5);
quad(-0.75,-1,0.75,-1,0.6,7.5,-0.6,7.5);
arc(0,-1,1.25,1.75,-180,0);

fill(255,15);
for (var i = 0; i<=10; i+=0.5) {
    
   quad(-i*0.04,12.5,i*0.04,12.5,i*0.06,7.5,-i*0.06,7.5);
quad(-i*0.075,-1,i*0.075,-1,i*0.06,7.5,-i*0.06,7.5);
arc(0,-1,i*0.125,1.75,-180,0); 
    
}

fill(50);
arc(0,0.75,1.25,3,-180,0);
arc(0,0.75,1.25,1,0,180);

fill(0,100,200);
arc(0,0.5,1,1,-180,0);
quad(-0.5,0.5,0.5,0.5,0.125,10,-0.125,10);
fill(255,15);
for (var i = 0; i<=10; i+=0.5) {
    
    
arc(0,0.5,1,1,-180,0);
quad(-i*0.05,0.5,i*0.05,0.5,i*0.0125,10,-i*0.0125,10);
    
    
}
fill(175);
quad(-0.25,-1.75,0.25,-1.75,0.25,-5,-0.25,-5);
arc(0,-5,0.5,1,-180,0);

popMatrix();

};

var sovereign = function (x,y,r,s) {
noStroke();

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

fill(100);
arc(0,7,3.5,20,0,180);

fill(255,15);
for (var i = 0; i<=10; i+=0.5) {
    
    
    arc(0,7,i*0.35,i*2,0,180);
    
}

fill(150);
arc(0,0,12,16,-180,0);
arc(0,0,12,16,0,180);

fill(255,10);
for (var i = 0; i<=10; i+=0.25) {
    
    arc(0,0,i,i*1.4,-179,0);
arc(0,0,i,i*1.4,0,180);
    
}




fill(0);
triangle(0,-2,3.5,4,-3.5,4);

arc(0,4,7,5,0,180);

fill(255,5);
for (var i = 0; i<=10; i+=0.5) {
    
    //triangle(0,-2,i*0.3,i*0.4,-i*0.3,i*0.4);
    
triangle(0,4-(i*0.6),3.5,4,-3.5,4);
arc(0,4,7,i*0.5,0,180);
    
}


noFill();
strokeWeight(0.5);

stroke(50);
arc(0,0,7,11,-220,40);

stroke(200);
arc(0,0,7,11,50,130);

strokeWeight(1);
noStroke();

fill(150);
arc(0,8,3,20,-185,5);

fill(150);
arc(0,8,3,7,5,175);

for (var i = 0; i<=10; i+=0.5) {
    
    
  fill(255,15);
arc(0,8,i*0.3,i*2,-185,5);

fill(255,15);
arc(0,8,i*0.3,i*0.7,14,166);

}


fill(200);
ellipse(0,0,1,1);
fill(150);
ellipse(0,0,0.75,0.75);



fill(150,0,0,200);
quad(-3,5,-1.5,6,-1.5,8,-3.5,6.75);
quad(3,5,1.5,6,1.5,8,3.5,6.75);


fill(100);
//quad(1.25,10,1,16,4,20,4,16);
for (var i = 0; i<5; i+=0.1) {
    
    quad(1.25,10+(i*0.5),0.75,16,4,20,4,20-(i*0.5));
    
    quad(-1.25,10+(i*0.5),-0.75,16,-4,20,-4,20-(i*0.5));
}
fill(255,3);
//quad(1.25,10,1,16,4,20,4,16);
for (var i = 0; i<5; i+=0.1) {
    
    quad(1.25,10+(i*0.5),0.75,16,4,20,4,20-(i*0.5));
    
    quad(-1.25,10+(i*0.5),-0.75,16,-4,20,-4,20-(i*0.5));
}


warpEngine4Svrgn(-4.5,15.5,0,0.9,1);
warpEngine4Svrgn(4.5,15.5,0,0.9,1);
popMatrix();


};

var svrgn;

background(0,0,0,0);
sovereign(200,125,0,8);
svrgn = get(140,55,120,300);

var Sovereign = function (x,y,r,s) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    image(svrgn,-60,-152);
    popMatrix();

};
var nebula = function (x,y,r,s,c) {

pushMatrix();
translate(x,y);
rotate(r);
scale(s);

pushMatrix();
translate(0,-2.5);
noStroke();





pushMatrix();
translate(0,-9);

fill(100);

arc(-7,22,3,2.5,0,180);
arc(7,22,3,2.5,0,180);

quad(-8.5,22,-5.5,22,-6,13,-8,13);
quad(8.5,22,5.5,22,6,13,8,13);


for (var i = 0; i<=3; i+=0.05) {
    
    fill(255,255,255,10);

arc(-7,22,i,i*(2.5/3),0,180);
arc(7,22,i,i*(2.5/3),0,180);

quad(-7-(i*0.5),22,-7+(i*0.5),22,-7+(i*(2/5)),13,-7-(i*(2/5)),13);
quad(7+(i*0.5),22,7-(i*0.5),22,7-(i*(2/5)),13,7+(i*(2/5)),13);
    
    
}


fill(255, 255, 255);
arc(-6,13,1.25,3,-180,0);
arc(6,13,1.25,3,-180,0);

fill(255, 0, 0,150);
arc(-6,13,2,4,-180,0);
arc(6,13,2,4,-180,0);

popMatrix();

fill(100);

quad(-7,8,0,9,0,13,-7,12.25);
quad(7,8,0,9,0,13,7,12.25);
fill(255,7.5);
for (var i = 0; i<10; i+=0.1) {
    
    quad(-i*0.7,9+-i*0.1,0,9,0,13,-i*0.7,13+-i*0.025);
quad(i*0.7,9+-i*0.1,0,9,0,13,i*0.7,13+-i*0.025);
    
}


fill(200);
ellipse(0,0,25,20);
fill(250);
ellipse(0,0,8,5);
for (var i = 0; i<=360; i+=5) {
    
    
    
    pushMatrix();
translate(0,0);
scale(1.25,1);
rotate(i);

    fill(plating[i/20]);
    quad(-0.5,-10,0.5,-10,0.125,-8,-0.125,-8);
    
    rotate(i-i+10);
    quad(-0.5,-8,0.5,-8,0.125,-5.5,-0.125,-5.5);
    
    rotate(i-i-10);
    quad(-0.25,-5.5,0.25,-5.5,0.125,-3,-0.125,-3);
    
    rotate(i);
    quad(-0.5,-2,0.5,-2,0.125,-0.75,-0.125,-0.75);
    popMatrix();
    
    
    
}

fill(230);
triangle(0,-2,-2,5,2,5);
strokeWeight(0.5);
stroke(75, 0, 0);
noFill();
arc(0,0,15,10,-250,70);

stroke(100);
strokeWeight(0.125);
pushMatrix();
translate(0,0);
scale(1.25);
fill(230);
curve(0,30,-1,5,0,-2,27,2);
curve(0,30,1,5,0,-2,-27,2);
popMatrix();

noFill();
strokeWeight(1);
for (var i = 0; i<=20; i+=1) {
    stroke(125,125,150,70);
    ellipse(0,0,i*1.25,i);
    stroke(175,175,175,50);
    ellipse(0,0,i*0.0125,i*0.0125);
}

strokeWeight(1);
noStroke();




fill(200);
triangle(0,6,2.5,7.5,-2.5,7.5);
quad(-2.5,7.5,-2.5,14,-6,13.5,-5,11);
quad(2.5,7.5,2.5,14,6,13.5,5,11);
quad(-2.6,7.5,2.6,7.5,2.6,13.5,-2.6,13.5);


fill(100);
arc(0,13.4,5,1.5,0,180);

quad(-2.5,8.5,-2.5,13.5,-5.25,13.25,-4.5,11);
quad(2.5,8.5,2.5,13.5,5.25,13.25,4.5,11);

fill(150);
quad(-1.75,9,1.75,9,1.75,13.5,-1.75,13.5);


popMatrix();
popMatrix();

};
var nbla;

background(0,0,0,0);

nebula(200,200,0,5);
nbla = get(135,135,130,125);


var Nebula = function (x,y,r,s) {
pushMatrix();

translate(x,y);
rotate(r);
scale(s);

image(nbla,-65,-62.5);

popMatrix();

};

var vorcha;

background(0,0,0,0);

vorcha1(200,200,0,8);

vorcha = get(85,15,230,340);

var lookVorCha = function (x,y,r,s) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
      
      image(vorcha,-115,-185);
      
      popMatrix();
};
var neghvar;

background(0,0,0,0);

neghvar1(200,210,0,8);

neghvar = get(50,3,300,365);

var lookNeghVar = function (x,y,r,s) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    image(neghvar,-150,-206);
    popMatrix();

};
}
//Ship types and designs.
var ships = [
//0  
{
    
    //Negh'var
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    
    lUp: 25,
    costs: 400,
    
    
    //Torpedo speed
    tspd: 7.5,
    
    //Aft torpedo speed
    atspd: 5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 534,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 27.5,
    
    //Torpedo position.
    torY: [25,25,-3,-3],
    torX: [-3,3,-14,14],
    //Torpedo reload speed.
    tor_r: 1,
    
    
    //Aft torpedo position.
    atorY: [-25,-15,-15],
    atorX: [0,-7,7],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    //Torpedo max damage
    tor_d: 75,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [-25,-15,0,15,25],
    disY: [12,6,25,6,12],
    //Disrupter strength
    disT: [24,12,80,12,24],
    
    phsrClr: [0,255,100,255],
    phsrX: [],
    phsrY: [],
    phsrD: 0,
    
    //How transparent it can get when cloaking.
    minC: 9,
    
    //Can it cloak?
    canC: true,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 2.5,
    
    //Maneuverability
    mnvr: 1.5,
    
    //Max shields.
    ms: 500,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 0.5,
    
    //Ship design
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1);
    
    
    
    
    stroke(106, 138, 95,c);
    strokeWeight(1.5);
    
    line(0,-20,0,-23);
   

    strokeWeight(1);
    noStroke();
    
    fill(50, 100, 50,c);
    
    
    quad(-10,-20,10,-20,5,-17,-5,-17);
    
    arc(-1,-23,18,11,-180,-90);
    arc(1,-23,18,11,-90,0);
    
    rect(-10,-23,9,3);
    rect(1,-23,9,3);
    
    quad(-5,5,5,5,3,-17,-3,-17);
    
    
    bezier(5,8,5,-9,-1,7,25,-2);
    bezier(-5,8,-5,-9,1,7,-25,-2);
    
    quad(-25,-2,-5,8,-5,15,-25,12);
    quad(25,-2,5,8,5,15,25,12);
    
    
    quad(-20,19,-14,20,-5,12,-25,12);
    quad(20,19,14,20,5,12,25,12);
    
    
    triangle(-25,12,-28,2,-25,-10);
    triangle(25,12,28,2,25,-10);
    
    
    rect(-5,5,10,10);
    
    fill(25,100,25,c);
    triangle(0,7,-5,17.5,5,17.5);
    
    fill(100,100,100,c);
    quad(1,25,-1,25,-3,17.5,3,17.5);
    arc(0,25,2,2,0,180);
    
    fill(150,50,50,c);
    triangle(0,9,-3,17.5,3,17.5);
    
    
    quad(0.5,25,-0.5,25,-2,17.5,2,17.5);
    
    
    fill(255,100,100,c);
    arc(-25,2,3,5,-180,0);
    arc(25,2,3,5,-180,0);
    
    fill(255,0,0,c*0.78);
    arc(-25,2,2.5,4.5,-180,0);
    arc(25,2,2.5,4.5,-180,0);
    
    
    fill(75,100,75,c);
    triangle(-26.5,2,-23.5,2,-25,25);
    triangle(26.5,2,23.5,2,25,25);
    
    popMatrix();
    
    
    
    },
    
    
    
    },
    
//1  
{
    
    //vor'cha
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    
    lUp: 17,
    costs: 100,
    
    //Torpedo speed
    tspd: 7.5,
    
    //Aft torpedo speed
    atspd: 5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 534,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 27.5,
    
    //Torpedo position.
    torY: [15],
    torX: [0],
    //Torpedo reload speed.
    tor_r: 1,
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [-17.5],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    
    
    //Torpedo max damage
    tor_d: 50,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [-15.5,15.5,0],
    disY: [-1,-1,20],
    //Disrupter strength
    disT: [12,12,40],
    
    phsrClr: [0,255,100,255],
    phsrX: [],
    phsrY: [],
    phsrD: 0,
    
    //How transparent it can get when cloaking.
    minC: 7.5,
    
    //Can it cloak?
    canC: true,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 4,
    
    //Maneuverability
    mnvr: 2,
    
    //Max shields.
    ms: 350,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 1,
    
    //Ship design
    looks : function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*2.25);
    
    fill(75,100,75,c);
    
    quad(0,-8,0,-4,-1,-4,-1.5,-10);
    quad(0,-8,0,-4,1,-4,1.5,-10);
    
    
    quad(-2.25,-8,-2.25,-6,-1,-4,-1.5,-10);
    quad(2.25,-8,2.25,-6,1,-4,1.5,-10);
    
    quad(-1,-4,1,-4,1.25,0,-1.25,0);
    
    quad(-4,2,4,2,1.25,0,-1.25,0);
    
    
    
    
    
    
    quad(-4,2,-4,5,-7,5.5,-7,3.25);
    quad(4,2,4,5,7,5.5,7,3.25);
    
    
    rect(-8,2,1,6,5);
    rect(7,2,1,6,5);
    
    
    rect(-4,2,8,3);
    
    fill(50,85,50,c);
    arc(0,4.75,3,7.5,-180,0);
    
    fill(60,110,60,c);
    arc(0,4.75,2,5,-180,0);
    
    fill(200,0,0,c);
    rect(-8,2,1,1,5);
    rect(7,2,1,1,5);
    
    
    //ellipse(0,-10,5,7);
    

    popMatrix();
        },
    
    
    
    },  
    
    
 //2    
{
    
    //Klingon Bird of Prey, Version: Prototype. Can fire torpedo when cloaked.
    
    lUp: 7,
    costs: 75,
    
    affil: 534,
    radius: 15,
    torY: [10],
    torX: [0],
    
    //Aft torpedo speed
    atspd: 5,
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    tspd: 7.5,
    tor_r: 1,
    ac: 0.03515625,
    disX: [-12.5,12.5],
    disY: [8,8],
    disT: [4,4],
    mS: 4.5,
    mnvr: 2,
    tor_d: 50,
    eA: 1,
    
    minC: 6,
    
    phsrX: [],
    phsrY: [],
    
    ms: 200,
    sr: 0.0078125*2,
    
    canC: true,
    
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.25);
    
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(0,5,3,3);
  
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(-2.5,5,3,3);
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(2.5,5,3,3);
    
    fill(0,255,0,c);
    
    
    quad(-0.5,-5.5,0.5,-5.5,2,0,-2,0);
    
    rect(-4,-0.5,8,5);
    
    quad(-4,0,-10,-2,-10,1,-4,5);
    quad(4,0,10,-2,10,1,4,5);
    
    
    
    
    ellipse(0,-7,3,5);
    
    
    
    
    
    strokeWeight(1);
    stroke(0,200,0,c);
    line(-10,0,-10,-4);
    line(10,0,10,-4);
    
    
    strokeWeight(1);
    
    
    
    
    noStroke();
    
    
    
    for (var o = 0; o<30; o+=2.5) {
    
    fill(0,255,0,25/((255/c)+1));
    ellipse(0,0,o,o);
    }
    
    
    
    
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },    
    
    
//3   
{
    
    //K'tinga
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    
    lUp: 7,
    costs: 50,
    
    //Torpedo speed
    tspd: 7.5,
    
    //Aft torpedo speed
    atspd: 5.5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 534,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 27.5,
    
    //Torpedo position.
    torY: [15],
    torX: [0],
    //Torpedo reload speed.
    tor_r: 1,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [-12],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    
    
    //Torpedo max damage
    tor_d: 50,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [-13,13],
    disY: [-4,-4],
    //Disrupter strength
    disT: [12,12],
    
    phsrX: [],
    phsrY: [],
    
    
    //How transparent it can get when cloaking.
    minC: 7.5,
    
    //Can it cloak?
    canC: true,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 5,
    
    //Maneuverability
    mnvr: 2,
    
    //Max shields.
    ms: 300,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 2,
    
    //Ship design
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.125);
    
    
    
    
    fill(150,150,200,c);
    
    
    
    
    quad(-12.5,4,-11.5,4,-11.5,17,-12.5,17);
    quad(12.5,4,11.5,4,11.5,17,12.5,17);
    
    fill(150,155,150,c);
    
    
    
    quad(-0.75,-13,0.75,-13,1.5,0,-1.5,0);
    
    
    quad(-3.75,9,3.75,9,1.5,0,-1.5,0);
    
    
    triangle(-3.75,9,-1.5,0,-8,-1);
    triangle(3.75,9,1.5,0,8,-1);
    
    
    
    quad(-3.75,9,-8,-1,-12,9,-12,14);
    quad(3.75,9,8,-1,12,9,12,14);
    
    
    ellipse(0,-16,6,8);
    
    fill(125,130,125,c);
    
    triangle(0,-12,-4,-18,4,-18);
    arc(0,-18,8,4,-200,20);
    
    
    
    
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },
    
//4
{
        //Klingon Bird of Prey
        
        lUp: 2,
    costs: 40,
        
        affil: 534,
        tspd: 7.5,
        radius: 15,
    torY: [10],
    torX: [0],
    
    //Aft torpedo speed
    atspd: 5,
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    tor_r: 1,
    
    disX: [-12.5,12.5],
    disY: [8,8],
    disT: [4,4],
    mS: 4.5,
    mnvr: 2,
    tor_d: 50,
    eA: 1,
    
    phsrX: [],
    phsrY: [],
    
    minC: 7.5,
    
    
    ms: 200,
    sr: 0.0078125*2,
    
    canC: true,
    
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.25);
    
    
    
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(0,5,3,3);
  
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(-2.5,5,3,3);
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(2.5,5,3,3);
    
    fill(0,255,0,c);
    
    
    quad(-0.5,-5.5,0.5,-5.5,2,0,-2,0);
    
    rect(-4,-0.5,8,5);
    
    quad(-4,0,-10,-2,-10,1,-4,5);
    quad(4,0,10,-2,10,1,4,5);
    
    
    
    
    ellipse(0,-7,3,5);
    
    
    
    
    
    strokeWeight(1);
    stroke(0,200,0,c);
    line(-10,0,-10,-4);
    line(10,0,10,-4);
    
    
    strokeWeight(1);
    noStroke();
    
    
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },



//5
{
        //USS Defiant
        
        lUp: 25,
        
    costs: 400,
        
        
        affil: 1,
        radius: 10,
     torX: [-7,7],
      torY: [-1,-1],
    tspd: 10,
    tor_r: 3,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-10],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    phsrX: [-7,7],   
    phsrY: [5,5],  
    phsrClr: [255,50,0,255],
    disX: [],
    disY: [],
    
    tor_d: 75,
    disT: 0,
    
    
    eA: 1,
    
    mS: 3,
    mnvr: 2,
    
    ms: 700,
    sr: 0.0078125*4,
    
    phsrD: 12,
    
    
        minC: 5,
        canC: true,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*(4/3));
    
    fill(200,200,200,c);
    arc(0,3,10,18,-180,0);
    
    quad(-4.5,3,4.5,3,4,5,-4,5);
    quad(-3,6.5,3,6.5,3.5,5,-3.5,5);
    quad(-2.5,6.5,2.5,6.5,2,7,-2,7);
    
    
    fill(195,195,195,c);
    
    
    pushMatrix();
    
    translate(4.25,1);
    
    rotate(10);
    
    rect(-2,-3,4,6);
    
    
    popMatrix();
    
    pushMatrix();
    
    translate(-4.25,1);
    
    rotate(-10);
    
    rect(-2,-3,4,6);
    
    
    popMatrix();
    
    fill(220,220,220,c);
    ellipse(0,0,4,4);
    
    fill(210,210,210,c);
    
    quad(-1.5,-4,1.5,-4,0.7,-8,-0.7,-8);
    
    
    popMatrix();
    
    
    
    }
    
    
    },
    
//6
{
        //USS Galaxy
        
        lUp: 17,
    costs: 150,
        
        affil: 1,
        radius: 27.5,
     torX: [-3,3],
      torY: [10,10],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    phsrX: [-10,10],   
    phsrY: [20,20],  
    phsrClr: [255,50,0,255],
    disX: [],
    disY: [],
    
    tor_d: 50,
    disT: 0,
    
    
    eA: 2,
    
    mS: 3,
    mnvr: 2,
    
    ms: 400,
    sr: 0.0078125/2,
    
    phsrD: 8,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.25);
    
    fill(190,0,0);
    ellipse(-6.5,1,2,2);
    
    ellipse(6.5,1,2,2);
    
    
    fill(170);
    arc(0,-10,10,40,0,180);
    
    fill(190);
    
    ellipse(0,-10,25,20);
    fill(197.5);
    
    ellipse(0,-10,20,15);
    fill(210);
    
    ellipse(0,-10,15,10);
    
    fill(180);
    quad(-3,5,0,10,-7,11,-7,6);
    quad(3,5,0,10,7,11,7,6);
    
    
    fill(190);
    rect(-8,1,3,12,5);
    
    rect(5,1,3,12,5);
    
    
    
    popMatrix();
        }
    
    
    },
  
//7
{
        //Intrepid
        
        lUp: 17,
    costs: 125,
        
        affil: 1,
        radius: 27.5,
     torX: [-3,3],
      torY: [10,10],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 10.1,
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625*2,
    phsrX: [-2,2],   
    phsrY: [15,15],  
    phsrClr: [255,50,0,255],
    disX: [],
    disY: [],
    
    tor_d: 50,
    disT: 0,
    
    
    eA: 2,
    
    mS: 10,
    mnvr: 2,
    
    ms: 350,
    sr: 0.0078125*4,
    
    phsrD: 8,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.5);
    
    
    noFill();
    
    
    fill(210,210,210);
    quad(-3,2.5,3,2.5,2.25,11,-2.25,11);
    
    fill(180,180,180);
    //quad(-2.2,15,2.2,15,1.5,16.5,-1.5,16.5);
    arc(0,11,4.4,2,0,180);
    
    fill(220,220,220);
    arc(0,-2,11,20,-180,0);
    arc(0,-2,11,11,0,180);
    
    
    fill(200,200,200);
    quad(2.5,5.5,2.1,11,4.75,9.5,4.75,5.25);
    quad(-2.5,5.5,-2.1,11,-4.75,9.5,-4.75,5.25);
    
    
    
    
    fill(200,200,200);
    rect(-5,2.75,1,8,50);
    rect(4,2.75,1,8,50);
    
    
    fill(255, 0, 0);
    rect(-5,2.75,1,1,50);
    rect(4,2.75,1,1,50);
    
    
    
    
    
    popMatrix();
    
    
    
    }
    
    
    },
    
//8
{
        //USS Excelsior. Extremely fast, maneuverable, and has good aceleration and deceleration. Extreme phasers and rapid fire torpedoes.
        
        lUp: 10,
    costs: 100,
        
        
        affil: 1,
        radius: 27.5,
     torX: [0],
      torY: [10],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    phsrX: [0],   
    phsrY: [25],  
    phsrClr: [255,50,0,150],
    disX: [],
    disY: [],
    
    tor_d: 50,
    disT: 0,
    
    
    eA: 1,
    
    mS: 7,
    mnvr: 1.75,
    
    ms: 400,
    sr: 0.0078125,
    
    phsrD: 6,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.55);
    
    
    noStroke();
    
    
    fill(200);
    arc(0,12,15,40,0,180);
    fill(200);
    rect(-10,-15,20,30,20);
    
    
    fill(50);
    rect(-7.5,-15,15,20,20);
    
    
    fill(200);
    
    ellipse(0,-25,45,45);
    
    fill(220);
    
    ellipse(0,-25,40,40);
    
    rect(-20,12.5,40,5);
    fill(200);
    rect(-22.5,-5,5,50);
    rect(17.5,-5,5,50);
    
    
    popMatrix();


}
    
    
    },
    
//9
{
        //Constitution Class Vessel. Higher powered phasers and rapid fire torpedos.
        
        lUp: 4,
    costs: 50,
        
        affil: 1,  
        radius: 22.5,
      torX: [0],
      torY: [10],
      
      //Aft torpedo speed
    atspd: 5,
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
      
    tspd: 7.5,
    tor_r: 2,
    ac: 0.0234375,
    tor_d: 50,
    phsrX: [0],   
    phsrY: [20],
    phsrClr: [255,50,0,200],
    
    dspX: [],
    dspY: [],
    
    disX: [],
    disY: [],
    mS: 3.5,
    mnvr: 1.25,
    
    
    ms: 325,
    sr: 0.0078125,
    
    phsrD: 4,
    
    eA: 1.5,
    
    minC: 255,
    
    canC: false,
        looks: function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    fill(190);


rect(-3,0,6,9);
quad(-3,8,3,8,2,13.25,-2,13.25);

fill(180);
quad(-2,8,2,8,1,13.25,-1,13.25);

fill(150);
arc(0,13,4,4,0,180);

fill(200);
pushMatrix();

translate(-0.5,7);




quad(-1,-2,-9,5,-9,12,-1,1);

popMatrix();

pushMatrix();

translate(0.5,7);




quad(1,-2,9,5,9,12,1,1);

popMatrix();



fill(190);
ellipse(0,-10,25,25);





fill(190);
rect(-10,2,3,25,5);
rect(7,2,3,25,5);


fill(210);

ellipse(-8.5,14.5,2,20);

ellipse(8.5,14.5,2,20);

fill(0,255,255,100);
arc(-8.5,3.5,3,3,-150,-30);
arc(8.5,3.5,3,3,-150,-30);







fill(210);
arc(0,-10,5,5,-180,0);
arc(0,-10,5,7.5,0,180);
fill(240);
ellipse(0,-10,2,2);

fill(180);
ellipse(0,-1,3,3);

fill(200,255,255);
ellipse(0,-1,1.5,1.5);


    popMatrix();
        }
    
    
    },
    
//10
{
        //Miranda Class Vessel. Lower powered phasers than the Constitution class, but has two phaser cannons.
        
        lUp: 7,
    costs: 60,
        
        
        affil: 1,  
        
        radius: 22.5,
        tspd: 7.5,
     torX: [0],
      torY: [-3],
      
      
      atspd: 5,
      ator_r: 1,
      
      atorX: [0],
      atorY: [-10],
      
      dspX: [],
    dspY: [],
      
      disX: [],
    disY: [],
      
    ac: 0.0234375,
    tor_r: 2,
    //For two phasers
    phsrX: [-11,11],   
    phsrY: [0,0],   
    
    phsrClr: [255,0,0,150],
    
    tor_d: 50,
    disT: 0,
    
    mS: 3,
    mnvr: 1.25,
    
    ms: 325,
    sr: 0.0078125,
    
    phsrD: 3,
    
    eA: 0.25,
    
        minC: 255,
        canC: false,
        
        looks: function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    
    fill(180);
    rect(-12,0,2,22,50);
    rect(10,0,2,22,50);
    
    fill(190);
    
    
    arc(0,-5,25,25,-200,21);
    
    
    

    
    
    
    fill(200);
    triangle(-11.74,-0.72,0,-5,11.74,-0.72);
    
    quad(-11.74,-0.72,11.74,-0.72,9,8,-9,8);
    triangle(9,8,-9,8,0,11);
    
    
    fill(180);
    arc(0,-5,6,6,-180,0);
    arc(0,-5,6,8,-200,-180);
    arc(0,-5,6,8,0,20);
    
    fill(210);
    arc(0,-5,5,5,-180,0);
    arc(0,-5,5,7,0,180);
    
    
    
    
    fill(210);
    ellipse(0,9,6,5);
    
    
    
    fill(160);
    ellipse(0,-5,2,2);
    
    
    
    fill(0,0,255);
    ellipse(0,9,4,4);
    
    fill(0,255,255,150);
    ellipse(0,9,2,3);
    
    fill(0,255,255);
    ellipse(0,9,1,1);
    
    
    fill(50,65,65);
    
    quad(-6,0,-3,0,-3,10,-6,9);
    quad(6,0,3,0,3,10,6,9);
    
    
    stroke(180);
    strokeWeight(0.25);
    
    fill(210);
    
    
    arc(0,4,3,3,-180,0);
    quad(-1.5,4,1.5,4,2.5,7.5,-2.5,7.5);
    
    quad(-1.5,4,-2.1,7,-11,4.5,-11,3);
    quad(1.5,4,2.1,7,11,4.5,11,3);
    
    
    
    
    
    strokeWeight(1);
    
    noStroke();
    fill(175);
    quad(-2.5,7.5,2.5,7.5,2,8,-2,8);
    
    triangle(-2,8,2,8,0,8.5);
    
    
    
    fill(210);
    
    
    ellipse(0,4,3,0.5);
    
    pushMatrix();
    translate(-1.75,5.5);
    rotate(10);
    ellipse(0,0,0.5,3);
    
    popMatrix();
    
    
    pushMatrix();
    translate(1.75,5.5);
    rotate(-10);
    ellipse(0,0,0.5,3);
    
    popMatrix();
    
    fill(200);
    ellipse(-11,3.75,1,3);
    ellipse(11,3.75,1,3);
    
    
    popMatrix();
        }
    
    
    },
    
//11
{
        // Oberth Class Vessel. Only a wide-spread phaser for its weapon. It is maneuverable and pretty fast.
        lUp: 1,
        costs: 30,
        
        affil: 1,
        ac: 0.03515625,
        radius: 15,
        tspd: 7.5,
     torX: [],
      torY: [],
    tor_d: 50,
    tor_r: 0,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo speed
    atspd: 3.75,
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 0,
    
    
    phsrX: [0],   
    phsrY: [10],
    phsrClr: [255,50,0,150],
    disX: [],
    disY: [],
    
    disT: 0,
    
    eA: 5,
    
    phsrD: 3,
    
    mS: 4,
    mnvr: 2.5,
    
    ms: 150,
    sr: 0.0078125*3,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    
    noStroke();
    
        
    fill(125,125,125,c);
    arc(0,7.5,5,20,0,180);
    
    
    
    fill(175,175,175,c);
    rect(-7.5,-2,15,10);

    
    fill(220,220,220,c);
    ellipse(0,-5,15,15);
    
    rect(-10,-7.5,2.5,17.5,5);
    rect(7,-7.5,2.5,17.5,5);
    
    
    
    
    
    popMatrix();


}
    
    
    },


//12  
{
    
    //d'deridex
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    
    lUp: 22,
    costs: 300,
    
    //Torpedo speed
    tspd: 7.5,
    
    //Aft torpedo speed
    atspd: 5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 0,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 50,
    
    //Torpedo position.
    torY: [36],
    torX: [0],
    //Torpedo reload speed.
    tor_r: 1,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [-50],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    
    
    //Torpedo max damage
    tor_d: 250,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.02,
    
    //Disrupter X position.
    disX: [-45,45],
    disY: [12,12],
    //Disrupter strength
    disT: [35,35],
    
    phsrClr: [0,255,100,255],
    phsrX: [0],
    phsrY: [50],
    phsrD: 15,
    
    //How transparent it can get when cloaking.
    minC: 7.5,
    
    //Can it cloak?
    canC: true,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 2,
    
    //Maneuverability
    mnvr: 1,
    
    //Max shields.
    ms: 800,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 2,
    
    //Ship design
    looks : function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*3);
    translate(0,-3.5);
    fill(0,100,0,c);
    quad(-1,1,1,1,0.5,-7.5,-0.5,-7.5);
    
    fill(0,100,0,c);
    rect(-15,-4,1,10,5);
    rect(14,-4,1,10,5);
    
    fill(0,150,0,c);
    
    //arc(-1,0,30,20,91,190);
    //arc(1,0,30,20,-10,90);

    bezier(-15,-2,-14,12,-9,9,-2,16);
    
    bezier(15,-2,14,12,9,9,2,16);
    
    
    bezier(-15,-2,0,3,1,-7,-2,16);
    
    bezier(15,-2,0,3,-1,-7,2,16);
    
    
    arc(0,7,5,26.3,0,180);
    
    //rect(-10,-1,20,2);
    
    arc(0,-9.5,4,7,0,180);
    quad(-2,-9.5,2,-9.5,0.75,-12,-0.75,-12);
    triangle(0.75,-12,-0.75,-12,0,-12.5);
    
    
    
    fill(0,165,0,c);
    rect(-1,1,2,7);
    
    
    fill(0,165,0,c);
    quad(-0.5,1,0.5,1,0.25,-7.5,-0.25,-7.5);
    
    

    popMatrix();
        },
    
    
    
    },

//13
{
        // Romulan Bird of Prey, OS. Extremely maneuverable, powerful, and slooow.
        
        lUp: 10,
    costs: 75,
        
        affil: 0,
        ac: 0.03515625,
        radius: 15,
        tspd: 5,
     torY: [1],
    torX: [0],
    tor_d: 250,
    tor_r: 1,
    
       //Aft torpedo speed
    atspd: 3.75,
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 0,
    
    dspX: [],
    dspY: [],
    
    disX: [],
    disY: [],
    
    phsrX: [],
    phsrY: [],
    
    disT: 8,
    
    eA: 0,
    
    phsrD: 5,
    
    mS: 2,
    mnvr: 2,
    
    ms: 350,
    sr: 0.0078125,
    
    
    
    
        minC: 10,
        canC: true,
        
        looks: function (x,y,r,s,c) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.3);
  
  noStroke();
    fill(200,200,200,c);
   
   arc(0,-10,50,50,-190,10);
   
   quad(-24,-6,0,-11,0,17,-21,20);
   quad(24,-6,0,-11,0,17,21,20);
   
   quad(-24,-5,-21,20,-45,3,-45,-15);
   quad(24,-5,21,20,45,3,45,-15);
   
   rect(-52,-25,7,40,5);
   rect(45,-25,7,40,5);
   
   fill(255, 0, 0 ,c);
   arc(-48,-23,7,9,-180,0);
   arc(48,-23,7,9,-180,0);
   
   fill(185,185,185,c);
   ellipse(0,-12.5,15,25);
   
   arc(0,-5,10,30,0,180);
   
   fill(150,150,150,c);
   arc(0,-15,7.5,10,-180,0);
   arc(0,-15,7.5,20,0,180);
   
   
    popMatrix();

}
    
    
    },  


//14
{
        //Jem Hadar Light Battle Cruiser
        
        lUp: 22,
    costs: 150,
        
        affil: 1,
        radius: 20,
     torX: [-4,4,-12,12],
      torY: [15,15,5,5],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15,-15],
    atorX: [-5,5],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    phsrX: [-3,3],   
    phsrY: [12,12],  
    phsrClr: [200,0,255,255],
    disX: [],
    disY: [],
    
    tor_d: 75,
    disT: 0,
    
    
    eA: 1,
    
    mS: 3,
    mnvr: 2,
    
    ms: 500,
    sr: 0.0078125,
    
    phsrD: 10,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.5);
    
    fill(200,200,200);
    quad(-1,-10,-2.5,-7.5,-3.5,2,-1.6,2);
    quad(1,-10,2.5,-7.5,3.5,2,1.6,2);
    
    bezier(-3.5,2,-13,1,-14,-11,-13,1);
    bezier(3.5,2,13,1,14,-11,13,1);
    
    arc(0,2,26,14,-8,189);
    
    
    quad(-6,6,0,8,-1,10,-4,11);
    quad(6,6,0,8,1,10,4,11);
    triangle(-0.5,9,0.5,9,0,8);
    
    
    fill(150,150,150);
    quad(-2,6,2,6,1.25,-5,-1.25,-5);
    
    fill(55,55,55);
    rect(-1,-4,2,6);
    
    fill(55,55,55);
    rect(-1,-4,2,6);
    
    fill(175,175,175);
    arc(-12,0,3,15,90,270);
    
    arc(12,0,3,15,-90,90);
    
    fill(150,150,225);
    arc(-12,-5,2,5,180,270);
    
    arc(12,-5,2,5,-90,0);
    
    
    popMatrix();
    
    
    
    }
    
    
    },

//15
{
        //Jem Hadar Heavy Battle Cruiser
        
        lUp: 25,
    costs: 400,
        
        affil: 1,
        radius: 25,
     torX: [-4,4,-12,12],
      torY: [15,15,5,5],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15,-15,13],
    atorX: [-5,5,0],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    phsrX: [-4,4],   
    phsrY: [22,22],  
    phsrClr: [200,0,255,255],
    disX: [],
    disY: [],
    
    tor_d: 75,
    disT: 0,
    
    
    eA: 0,
    
    mS: 2,
    mnvr: 2,
    
    ms: 600,
    sr: 0.0078125/10,
    
    phsrD: 17.5,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*2);
    
    translate(0,-3);
    
    fill(200,200,200);
    quad(-1,-10,-2.5,-7.5,-3.5,2,-1.6,2);
    quad(1,-10,2.5,-7.5,3.5,2,1.6,2);
    
    
    
    
    quad(-3,1,3,1,5,5,-5,5);
    quad(-4.5,6.5,4.5,6.5,5,5,-5,5);
    
    triangle(-4.5,6.5,4.5,6.5,0,8);
    
    
    quad(-6,6,0,8,-1,10,-4,11);
    quad(6,6,0,8,1,10,4,11);
    triangle(-0.5,9,0.5,9,0,8);
    
    
    fill(150,150,150);
    quad(-2,6,2,6,1.25,-5,-1.25,-5);
    
    fill(55,55,55);
    rect(-1,-4,2,6);
    
    rect(-1,-9,2,4);
    
    
    
    fill(25,25,25);
    
    quad(-0.5,-8.5,0.5,-8.5,0.5,-5.5,-0.5,-5.5);
    
    ellipse(-0.75,-9,0.5,0.5);
    ellipse(0,-9,0.5,0.5);
    ellipse(0.75,-9,0.5,0.5);
    fill(55,55,55);
    rect(-1,-4,2,6);
    
    fill(175,175,175);
    arc(-9,8,3,7.5,90,270);
    
    arc(9,8,3,7.5,-90,90);
    
    fill(150,150,225);
    arc(-9,7,3,5,180,270);
    
    arc(9,7,3,5,-90,0);
    
    
    
    
    fill(200);
    quad(-5,5,-3,10,-9,10,-9,7.5);
    quad(5,5,3,10,9,10,9,7.5);
    
    
    
    
    
    fill(175,175,175);
    arc(-2,9,2,5,90,270);
    
    arc(2,9,2,5,-90,90);
    
    fill(208, 48, 240);
    arc(-2,8,2,3,180,270);
    
    arc(2,8,2,3,-90,0);
    
    
    
    popMatrix();
    
    
    
    }
    
    
    },

//16
{
        //Jem Hadar Attack Ship
        
        lUp: 17,
    costs: 125,
        
        affil: 1,
        radius: 20,
     torX: [-3,3],
      torY: [-2,-2],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-5],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625*4,
    phsrX: [0],   
    phsrY: [5],  
    phsrClr: [200,0,255,255],
    disX: [-4,4],
    disY: [10,10],
    
    tor_d: 75,
    disT: [10,10],
    
    
    eA: 1,
    
    mS: 6,
    mnvr: 3,
    
    ms: 300,
    sr: 0.0078125*2,
    
    phsrD: 3,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*2);
    
    
    fill(120,0,200);
    arc(0,0,10,10,0,180);
    
    fill(125,125,125);
    
    triangle(-5,-2,-0.5,-2,-0.5,-6);
    triangle(5,-2,0.5,-2,0.5,-6);
    
    quad(-0.5,-2,0.5,-2,0.5,-3.5,-0.5,-3.5);
    
    quad(-5,0,5,0,5,-2,-5,-2);
    
    
    rect(-8,-2,4,3,5);
    rect(4,-2,4,3,5);
    
    fill(100,75,125);
    arc(-7,0,4,10,90,270);
    arc(7,0,4,10,-90,90);
    
    popMatrix();
    
    
    
    }
    
    
    },
    

//17
{
        // Breen Warship 
        
        lUp: 25,
    costs: 400,
        
        affil: 243,
        ac: 0.03515625*3,
        radius: 18.75,
        tspd: 7.5,
     torY: [15,15],
    torX: [-3,3],
    tor_d: 75,
    tor_r: 2,
    
       //Aft torpedo speed
    atspd: 6.5,
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    disX: [],
    disY: [],
    phsrClr: [0,255,255,255],
    phsrX: [0],
    phsrY: [15],
    
    dspX: [0],
    dspY: [15],
    
    disT: 8,
    
    eA: 0,
    
    phsrD: 5,
    
    mS: 6,
    mnvr: 2.5,
    
    ms: 550,
    sr: 0.0078125,
    
    
    
    
        minC: 7.5,
        canC: true,
        
        looks: function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.5);
    
    fill(75,75,75,c);
    
    arc(-6,0,5,13,90,270);
    arc(6,0,5,13,-90,90);
    
    
    fill(50,75,50,c);
    arc(0,3,20,10,-30,210);
    
    fill(75,100,75,c);
    quad(-2,-7,2,-7,3,3,-3,3);
    
    fill(25,50,25,c);
    
    quad(-1.5,-7,1.5,-7,0.5,-12,-0.5,-12);
    
    
    fill(50,125,50,c);
    arc(0,3,20,10,0,180);
   
   
    fill(100,100,100,c);
    
    arc(-8,2,6,15,90,270);
    arc(8,2,6,15,-90,90);
   
    popMatrix();
    
    
    
    }
    
    
    },

//18
{
        // Chel Boalg
        
        lUp: 30,
    costs: 500,
        
        affil: 243,
        ac: 0.03515625*3,
        radius: 25,
        tspd: 7.5,
     torY: [-10,-10,3,3],
    torX: [-3,3,-11,11],
    tor_d: 75,
    tor_r: 2,
    
       //Aft torpedo speed
    atspd: 3.75,
    
    //Aft torpedo position.
    atorY: [-15,-15,-15],
    atorX: [-6,0,6],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    disX: [10,17.5,-10],
    disY: [8,3,8],
    phsrClr: [0,255,255,255],
    phsrX: [10],
    phsrY: [15],
    
    dspX: [0],
    dspY: [15],
    
    disT: [24,24,24],
    
    eA: 0,
    
    phsrD: 5,
    
    mS: 2,
    mnvr: 2.5,
    
    ms: 550,
    sr: 0.0078125,
    
    
    
    
        minC: 7.5,
        canC: true,
        
        looks: function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*2);
    
    
    noFill();
    stroke(37, 38, 37,c);
    strokeWeight(4);
    
    arc(3,0,6,20,-80,110);
    arc(3.5,0,9,20,-80,110);
    
    
    arc(-3,0,6,15,80,220);
    arc(-5,3,6,15,80,200);
    
    strokeWeight(1);
    stroke(26, 38, 15,c);
    
    line(-9,0,-9,-5);
    
    
    
    line(-7,-5,-5.5,-10);
    line(-4,-5,-5.5,-10);
    
    strokeWeight(1);
    stroke(100, 255, 200,c);
    
    arc(5,0,4,12,-40,20);
    
    
    
    
    strokeWeight(1);

    noStroke();
    
   fill(0,255,100,c);
    
    ellipse(4,-11,4,1.5);
    
    ellipse(4,11,4,1.5);
    ellipse(-5,11,4,1.5);
    
    fill(50,50,50,c);
    quad(-2,5,2,5,4,12,-4,12);
    
    popMatrix();
    
    
    
    }
    
    
    },
   
    
//19
{
        // Tholian. Very strong and maneuverable. Low shields but good shield regeneration.
        lUp: 10,
    costs: 60,
        
        affil: 1,
        ac: 0.052734375,
        radius: 15,
        tspd: 7.5,
     torX: [0],
      torY: [10],
      
      //Aft torpedo speed
    atspd: 3.75,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 0,
      
      
      disX: [],
    disY: [],
      
      
      
      
    tor_d: 50,
    tor_r: 3,
    
    phsrX: [5,-5],   
    phsrY: [3,3],
    
    phsrClr: [200,0,200,150],
    disT: 0,
    
    eA: 0.5,
    
    phsrD: 5,
    
    mS: 4,
    mnvr: 2.5,
    
    ms: 250,
    sr: 0.0078125*3,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.75);
    
    
    noStroke();
    
    fill(255, 200, 0, round(random(50,175)));
    ellipse(0,17.5,5,10);
    fill(255, 200, 0, round(random(50,175)));
    ellipse(-5,17.5,5,10);
    fill(255, 200, 0, round(random(50,175)));
    ellipse(5,17.5,5,10);
    fill(255, 200, 0, round(random(50,175)));
    ellipse(-2.5,17.5,5,10);
    fill(255, 200, 0, round(random(50,175)));
    ellipse(2.5,17.5,5,10);
    
    
    fill(200,200,200);
    quad(-2.5,-17.5,2.5,-17.5,12.5,15,-12.5,15);
    arc(0,-17.5,5,5,180,360);
    
    fill(255,50,0);
    triangle(0,-17.5,8,10,-8,10);
    
    fill(150,150,150);
    triangle(0,-15,8,17.5,-8,17.5);
    
    fill(255,200,100);
    triangle(0,-5,5,15,-5,15);
    
    fill(200,200,200);
    triangle(0,-5,5,15,-5,15);
    
    
    
    popMatrix();

}
    
    
    },

//20
{
        // Tholian. Very strong and maneuverable. Low shields but good shield regeneration.
        lUp: 22,
    costs: 200,
        
        affil: 243,
        ac: 0.052734375,
        radius: 20,
        tspd: 7.5,
     torX: [0],
      torY: [10],
      
      //Aft torpedo speed
    atspd: 3.75,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 0,
      
      
      disX: [],
    disY: [],
      
      
      
      
    tor_d: 50,
    tor_r: 3,
    
    phsrX: [0],   
    phsrY: [20],
    
    phsrClr: [0,255,255,255],
    disT: 0,
    
    eA: 0.5,
    
    phsrD: 15,
    
    mS: 4,
    mnvr: 2.5,
    
    ms: 350,
    sr: 0.0078125*3,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
        
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.75);
    
    
    noStroke();
    
    
    
    
    fill(200,200,200);
    quad(-2.5,-17.5,2.5,-17.5,12.5,15,-12.5,15);
    arc(0,-17.5,5,5,180,360);
    
    fill(0,255,255);
    triangle(0,-17.5,8,10,-8,10);
    
    fill(7, 37, 230);
    triangle(0,-15,8,17.5,-8,17.5);
    
    
    
    fill(200,200,200);
    triangle(0,-5,5,15,-5,15);
    
    quad(-12.5,15,12.5,15,5,22.5,-5,22.5);
    
    popMatrix();


        }
    
    
    },

//21  
{
    
    //d'kora
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    
    lUp: 15,
    costs: 120,
    
    
    //Torpedo speed
    tspd: 5,
    
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo speed
    atspd: 5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 0,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 22.5,
    
    //Torpedo position.
    torY: [15],
    torX: [0],
    //Torpedo reload speed.
    tor_r: 1,
    
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    
    
    //Torpedo max damage
    tor_d: 50,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [-19.125,-6.75,6.75,19.125],
    disY: [3.5,18.5,18.5,3.5],
    //Disrupter strength
    disT: [5,5,5,5],
    
    phsrClr: [0,255,100,255],
    phsrX: [],
    phsrY: [],
    phsrD: 0,
    
    //How transparent it can get when cloaking.
    minC: 255,
    
    //Can it cloak?
    canC: false,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 3,
    
    //Maneuverability
    mnvr: 2,
    
    //Max shields.
    ms: 250,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 0.5,
    
    //Ship design
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.5);
    
    
    fill(212, 76, 12);
    
    arc(0,-10,12,10,0,180);
    
    triangle(-6,-10,-2,-10,-4.5,-14);
    triangle(6,-10,2,-10,4.5,-14);
    
    quad(-2,-8,2,-8,3,-11,-3,-11);
    
    quad(-2,-5,2,-5,3,2,-3,2);
    
    arc(0,2,30,15,-30,210);
    
    stroke(212, 76, 12);
    strokeWeight(1.5);
    
    line(-12.75,-1,-12.75,-4);
    line(12.75,-1,12.75,-4);
    
    strokeWeight(1);
    noStroke();
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },
    
//22
{
        // Borg cube
        
        lUp: 36,
    costs: 1000,
        
        affil: 19,
        ac: 0.052734375*2,
        radius: 50,
        tspd: 7.5,
     torX: [-25,-12.5,0,12.5,25],
      torY: [50,50,50,50,50],
      
      //Aft torpedo speed
    atspd: 7.5,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [-50,-50,-50,-50,-50],
    atorX: [-25,-12.5,0,12.5,25],
    //Aft torpedo reload speed.
    ator_r: 2,
      
      
      disX: [],
    disY: [],
      
      
      
      
    tor_d: 75,
    tor_r: 2,
    
    phsrX: [0,0,0],   
    phsrY: [1,1,1],
    
    phsrClr: [0,255,200,150],
    disT: 0,
    
    eA: 2,
    
    phsrD: 50,
    
    mS: 8,
    mnvr: 4,
    
    ms: 1000,
    sr: 0.0078125*40,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r-r);
    scale(s*2.25);
    
    
    fill(200,200,200);
    
    rect(-20,-20,40,40,5);
    
    fill(50,50,50);
    
    rect(-19,-19,38,38,5);
    
    fill(0,0,0,100);
    
    rect(-15,-15,30,30,5);
    
    stroke(200,200,200);
    strokeWeight(1);
    

    
    
    for (var i = wr.length-5; i>0; i-=5) {
    if (wr[i+4]===0) {
    line(wr[i],wr[i+1],wr[i]+wr[i+2],wr[i+1]);
    }
    if (wr[i+4]===1) {
    line(wr[i],wr[i+1],wr[i],wr[i+1]+wr[i+3]);
    }
    }
    

    
    
    
    
    strokeWeight(1);
    noStroke();
    
   
    popMatrix();
    
    
    
    }
    
    
    },
    //Dead ships. Makes loop work correctly. Make all new ship before these.
    
    {
        tspd: 0,
        affil: 0,
        
        radius: 0,
        
     tor_pos: 0,
    
    tor_r: 0,
    
    phaser_pos: [],   
    
    disT: 0,
    
    eA: 0,
    
    phsrD: 0,
    
    mS: 0,
    mnvr: 0,
    
    ms: 1,
    sr: 0,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    
    noStroke();
    
    
    
    popMatrix();


}
    
    
    },
    {
        tspd: 0,
        affil: 1,
        
        radius: 0,
        
     tor_pos: 0,
    
    tor_r: 0,
    
    phaser_pos: [],   
    
    disT: 0,
    
    eA: 0,
    
    phsrD: 0,
    
    mS: 0,
    mnvr: 0,
    
    ms: 1,
    sr: 0,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    
    noStroke();
    
    
    
    popMatrix();


}
    
    
    },
    
    ];

//THIS ONE HAS THE CORRECT THINGS!
//Ship types and designs.
var ships = [
//0  
{
    
    //Negh'var
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    
    lUp: 25,
    costs: 400,
    nrgyD: 1,
    antiBorg: true,
    //Torpedo speed
    tspd: 7.5,
    
    //Aft torpedo speed
    atspd: 5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 534,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 27.5,
    
    //Torpedo position.
    torY: [25,25,-3,-3],
    torX: [-3,3,-14,14],
    //Torpedo reload speed.
    tor_r: 1,
    
    
    //Aft torpedo position.
    atorY: [-25,-15,-15],
    atorX: [0,-7,7],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    //Torpedo max damage
    tor_d: 100,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [-20,-10,0,10,20],
    disY: [12,2,27,2,12],
    //Disrupter strength
    disT: [80,40,230,40,80],
    
    phsrClr: [0,255,100,255],
    phsrX: [],
    phsrY: [],
    phsrD: 0,
    
    //How transparent it can get when cloaking.
    minC: 9,
    
    //Can it cloak?
    canC: true,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 2.5,
    
    //Maneuverability
    mnvr: 1.5,
    
    //Max shields.
    ms: 5000,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 0.5,
    
    //Ship design
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1);
    
    
    
    
    lookNeghVar(0,0,0,0.15);
    
    popMatrix();
    
    
    
    },
    
    
    
    },
    
//1  
{
    
    //vor'cha
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    nrgyD: 1,
    lUp: 17,
    costs: 100,
    antiBorg: true,
    //Torpedo speed
    tspd: 7.5,
    
    //Aft torpedo speed
    atspd: 5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 534,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 27.5,
    
    //Torpedo position.
    torY: [25,25],
    torX: [-3,3],
    //Torpedo reload speed.
    tor_r: 1,
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [-17.5],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    
    
    //Torpedo max damage
    tor_d: 100,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [-15.5,15.5,0],
    disY: [-1,-1,25],
    //Disrupter strength
    disT: [40,40,100],
    
    phsrClr: [0,255,100,255],
    phsrX: [],
    phsrY: [],
    phsrD: 0,
    
    //How transparent it can get when cloaking.
    minC: 7.5,
    
    //Can it cloak?
    canC: true,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 5,
    
    //Maneuverability
    mnvr: 2.5,
    
    //Max shields.
    ms: 3500,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 1,
    
    //Ship design
    looks : function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    lookVorCha(0,0,0,0.15);
    

    popMatrix();
        },
    
    
    
    },  
    
    
 //2    
{
    
    //Klingon Bird of Prey, Version: Prototype. Can fire torpedo when cloaked.
    nrgyD: 1,
    lUp: 7,
    costs: 75,
    antiBorg: false,
    affil: 534,
    radius: 15,
    torY: [10],
    torX: [0],
    
    //Aft torpedo speed
    atspd: 5,
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    tspd: 7.5,
    tor_r: 1,
    ac: 0.03515625,
    disX: [-12.5,12.5],
    disY: [8,8],
    disT: [6,6],
    mS: 4.5,
    mnvr: 2,
    tor_d: 50,
    eA: 1,
    
    minC: 6,
    
    phsrX: [],
    phsrY: [],
    
    ms: 200,
    sr: 0.0078125*2,
    
    canC: true,
    
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.25);
    
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(0,5,3,3);
  
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(-2.5,5,3,3);
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(2.5,5,3,3);
    
    fill(0,255,0,c);
    
    
    quad(-0.5,-5.5,0.5,-5.5,2,0,-2,0);
    
    rect(-4,-0.5,8,5);
    
    quad(-4,0,-10,-2,-10,1,-4,5);
    quad(4,0,10,-2,10,1,4,5);
    
    
    
    
    ellipse(0,-7,3,5);
    
    
    
    
    
    strokeWeight(1);
    stroke(0,200,0,c);
    line(-10,0,-10,-4);
    line(10,0,10,-4);
    
    
    strokeWeight(1);
    
    
    
    
    noStroke();
    
    
    
    for (var o = 0; o<30; o+=2.5) {
    
    fill(0,255,0,25/((255/c)+1));
    ellipse(0,0,o,o);
    }
    
    
    
    
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },    
    
    
//3   
{
    
    //K'tinga
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    nrgyD: 1,
    lUp: 7,
    costs: 50,
    antiBorg: false,
    //Torpedo speed
    tspd: 7.5,
    
    //Aft torpedo speed
    atspd: 5.5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 534,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 27.5,
    
    //Torpedo position.
    torY: [15],
    torX: [0],
    //Torpedo reload speed.
    tor_r: 1,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [-12],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    
    
    //Torpedo max damage
    tor_d: 50,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [-13,13],
    disY: [-4,-4],
    //Disrupter strength
    disT: [12,12],
    
    phsrX: [],
    phsrY: [],
    
    
    //How transparent it can get when cloaking.
    minC: 7.5,
    
    //Can it cloak?
    canC: true,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 5,
    
    //Maneuverability
    mnvr: 2,
    
    //Max shields.
    ms: 300,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 2,
    
    //Ship design
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.125);
    
    
    
    
    fill(150,150,200,c);
    
    
    
    
    quad(-12.5,4,-11.5,4,-11.5,17,-12.5,17);
    quad(12.5,4,11.5,4,11.5,17,12.5,17);
    
    fill(150,155,150,c);
    
    
    
    quad(-0.75,-13,0.75,-13,1.5,0,-1.5,0);
    
    
    quad(-3.75,9,3.75,9,1.5,0,-1.5,0);
    
    
    triangle(-3.75,9,-1.5,0,-8,-1);
    triangle(3.75,9,1.5,0,8,-1);
    
    
    
    quad(-3.75,9,-8,-1,-12,9,-12,14);
    quad(3.75,9,8,-1,12,9,12,14);
    
    
    ellipse(0,-16,6,8);
    
    fill(125,130,125,c);
    
    triangle(0,-12,-4,-18,4,-18);
    arc(0,-18,8,4,-200,20);
    
    
    
    
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },

//3   
{
    
    //K'tinga
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    nrgyD: 1,
    lUp: 7,
    costs: 50,
    antiBorg: false,
    //Torpedo speed
    tspd: 7.5,
    
    //Aft torpedo speed
    atspd: 5.5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 534,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 27.5,
    
    //Torpedo position.
    torY: [15],
    torX: [0],
    //Torpedo reload speed.
    tor_r: 2,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [-12],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    
    
    //Torpedo max damage
    tor_d: 100,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [-13,13],
    disY: [-4,-4],
    //Disrupter strength
    disT: [24,24],
    
    phsrX: [],
    phsrY: [],
    
    
    //How transparent it can get when cloaking.
    minC: 7.5,
    
    //Can it cloak?
    canC: true,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 5,
    
    //Maneuverability
    mnvr: 2,
    
    //Max shields.
    ms: 2000,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 2,
    
    //Ship design
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.125);
    
    
    
    
    fill(150,150,200,c);
    
    
    
    
    quad(-12.5,4,-11.5,4,-11.5,17,-12.5,17);
    quad(12.5,4,11.5,4,11.5,17,12.5,17);
    
    fill(150,155,150,c);
    
    
    
    quad(-0.75,-13,0.75,-13,1.5,0,-1.5,0);
    
    
    quad(-3.75,9,3.75,9,1.5,0,-1.5,0);
    
    
    triangle(-3.75,9,-1.5,0,-8,-1);
    triangle(3.75,9,1.5,0,8,-1);
    
    
    
    quad(-3.75,9,-8,-1,-12,9,-12,14);
    quad(3.75,9,8,-1,12,9,12,14);
    
    
    ellipse(0,-16,6,8);
    
    fill(125,130,125,c);
    
    triangle(0,-12,-4,-18,4,-18);
    arc(0,-18,8,4,-200,20);
    
    
    
    
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },
 
//4
{
        //Klingon Bird of Prey
        nrgyD: 1,
        lUp: 2,
    costs: 40,
        
        affil: 534,
        tspd: 7.5,
        radius: 15,
    torY: [10],
    torX: [0],
    antiBorg: false,
    //Aft torpedo speed
    atspd: 5,
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    tor_r: 1,
    
    disX: [-12.5,12.5],
    disY: [8,8],
    disT: [6,6],
    mS: 4.5,
    mnvr: 2,
    tor_d: 50,
    eA: 1,
    
    phsrX: [],
    phsrY: [],
    
    minC: 7.5,
    
    
    ms: 200,
    sr: 0.0078125*2,
    
    canC: true,
    
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.25);
    
    
    
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(0,5,3,3);
  
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(-2.5,5,3,3);
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(2.5,5,3,3);
    
    fill(0,255,0,c);
    
    
    quad(-0.5,-5.5,0.5,-5.5,2,0,-2,0);
    
    rect(-4,-0.5,8,5);
    
    quad(-4,0,-10,-2,-10,1,-4,5);
    quad(4,0,10,-2,10,1,4,5);
    
    
    
    
    ellipse(0,-7,3,5);
    
    
    
    
    
    strokeWeight(1);
    stroke(0,200,0,c);
    line(-10,0,-10,-4);
    line(10,0,10,-4);
    
    
    strokeWeight(1);
    noStroke();
    
    
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },

//4
{
        //Klingon Bird of Prey
        nrgyD: 1,
        lUp: 2,
    costs: 40,
        antiBorg: false,
        affil: 534,
        tspd: 7.5,
        radius: 15,
    torY: [10],
    torX: [0],
    
    //Aft torpedo speed
    atspd: 5,
    
    //Aft torpedo position.
    atorY: [-5],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    tor_r: 2.5,
    
    disX: [-12.5,12.5],
    disY: [8,8],
    disT: [20,20],
    mS: 4.5,
    mnvr: 2,
    tor_d: 100,
    eA: 1,
    
    phsrX: [],
    phsrY: [],
    
    minC: 7.5,
    
    
    ms: 1500,
    sr: 0.0078125*2,
    
    canC: true,
    
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.25);
    
    
    
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(0,5,3,3);
  
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(-2.5,5,3,3);
    fill(255, 200, 0, c/round(random(1,4)));
    ellipse(2.5,5,3,3);
    
    fill(0,150,0,c);
    
    
    quad(-0.5,-5.5,0.5,-5.5,2,0,-2,0);
    
    rect(-4,-0.5,8,5);
    
    quad(-4,0,-10,-2,-10,1,-4,5);
    quad(4,0,10,-2,10,1,4,5);
    
    
    
    
    ellipse(0,-7,3,5);
    
    
    
    
    
    strokeWeight(1);
    stroke(0,100,0,c);
    line(-10,0,-10,-4);
    line(10,0,10,-4);
    
    
    strokeWeight(1);
    noStroke();
    
    
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },


//5
{
        //USS Defiant
        nrgyD: 1,
        lUp: 25,
        
    costs: 400,
       antiBorg: true, 
        
        affil: 1,
        radius: 10,
     torX: [-7,7],
      torY: [-1,-1],
    tspd: 10,
    tor_r: 3,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-10],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    phsrX: [-7,7],   
    phsrY: [5,5],  
    phsrClr: [255,50,0,255],
    disX: [],
    disY: [],
    
    tor_d: 100,
    disT: 0,
    
    
    eA: 1,
    
    mS: 3,
    mnvr: 2,
    
    ms: 1500,
    sr: 0.0078125*4,
    
    phsrD: 8,
    
    
        minC: 5,
        canC: true,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*(4/3));
    
    fill(200,200,200,c);
    arc(0,3,10,18,-180,0);
    
    quad(-4.5,3,4.5,3,4,5,-4,5);
    quad(-3,6.5,3,6.5,3.5,5,-3.5,5);
    quad(-2.5,6.5,2.5,6.5,2,7,-2,7);
    
    
    fill(195,195,195,c);
    
    
    pushMatrix();
    
    translate(4.25,1);
    
    rotate(10);
    
    rect(-2,-3,4,6);
    
    
    popMatrix();
    
    pushMatrix();
    
    translate(-4.25,1);
    
    rotate(-10);
    
    rect(-2,-3,4,6);
    
    
    popMatrix();
    
    fill(220,220,220,c);
    ellipse(0,0,4,4);
    
    fill(210,210,210,c);
    
    quad(-1.5,-4,1.5,-4,0.7,-8,-0.7,-8);
    
    
    popMatrix();
    
    
    
    }
    
    
    },

//6
{
        //Sovereign
       nrgyD: 1, 
        lUp: 17,
    costs: 150,
        antiBorg: true,
        affil: 1,
        radius: 45*0.75,
     torX: [-3,3,0],
      torY: [10,10,15],
    tspd: 10,
    tor_r: 4,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15,-15],
    atorX: [-3,3],
    //Aft torpedo reload speed.
    ator_r: 3,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625*1.5,
    phsrX: [-8,8],   
    phsrY: [30,30],  
    phsrClr: [255,50,0,255],
    disX: [],
    disY: [],
    
    tor_d: 150,
    disT: 0,
    
    
    eA: 2,
    
    mS: 7,
    mnvr: 2,
    
    ms: 7000,
    sr: 0.0078125*8,
    
    phsrD: 80,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.75);
    
    Sovereign(0,0,0,0.3);
    
    
    
    popMatrix();
        }
    
    
    },
    
//6
{
        //USS Galaxy
       nrgyD: 1, 
        lUp: 17,
    costs: 150,
        antiBorg: true,
        affil: 1,
        radius: 27.5,
     torX: [-3,3],
      torY: [10,10],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15,-15],
    atorX: [-3,3],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625*2,
    phsrX: [-10,10,-8,8],   
    phsrY: [20,20,16,16],  
    phsrClr: [255,50,0,255],
    disX: [],
    disY: [],
    
    tor_d: 150,
    disT: 0,
    
    
    eA: 2,
    
    mS: 5,
    mnvr: 2,
    
    ms: 6000,
    sr: 0.0078125/2,
    
    phsrD: 25,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.25);
    
    look33(0,0,0,0.25);
    
    
    
    popMatrix();
        }
    
    
    },
 
 //6
{
        //Nebula
       nrgyD: 0.75, 
        lUp: 17,
    costs: 150,
        antiBorg: true,
        affil: 1,
        radius: 25,
     torX: [-3,3],
      torY: [-5,-5],
    tspd: 10,
    tor_r: 5,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15,-15],
    atorX: [-3,3],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [0],
    dspY: [10],
    
    ac: 0.03515625*4,
    phsrX: [-10,10],   
    phsrY: [15,15],  
    phsrClr: [255,50,0,255],
    disX: [],
    disY: [],
    
    tor_d: 100,
    disT: 0,
    
    
    eA: 2,
    
    mS: 7,
    mnvr: 4,
    
    ms: 6500,
    sr: 0.0078125/2,
    
    phsrD: 45,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.25);
    
    Nebula(0,0,0,0.2);
    
    
    
    popMatrix();
        }
    
    
    },
 
//7
{
        //Intrepid
        nrgyD: 1,
        lUp: 17,
    costs: 125,
        antiBorg: true,
        affil: 1,
        radius: 27.5,
     torX: [-3,3],
      torY: [10,10],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 10.1,
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625*2,
    phsrX: [-2,2],   
    phsrY: [15,15],  
    phsrClr: [255,50,0,255],
    disX: [],
    disY: [],
    
    tor_d: 100,
    disT: 0,
    
    
    eA: 2,
    
    mS: 10,
    mnvr: 2,
    
    ms: 3000,
    sr: 0.0078125*4,
    
    phsrD: 20,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.4);
    
    
    noFill();
    
    
    look281(0,0,0,0.25);
    
    
    
    
    
    popMatrix();
    
    
    
    }
    
    
    },
    
//8
{
        //USS Excelsior. Extremely fast, maneuverable, and has good aceleration and deceleration. Extreme phasers and rapid fire torpedoes.
        nrgyD: 1,
        lUp: 10,
    costs: 100,
        antiBorg: false,
        
        affil: 1,
        radius: 27.5,
     torX: [-4,4],
      torY: [10,10],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    phsrX: [-5,5],   
    phsrY: [20,20],  
    phsrClr: [255,50,0,150],
    disX: [],
    disY: [],
    
    tor_d: 100,
    disT: 0,
    
    
    eA: 1,
    
    mS: 7,
    mnvr: 1.75,
    
    ms: 1500,
    sr: 0.0078125,
    
    phsrD: 20,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.75);
    
    
    noStroke();
    
    
    look29(0,0,0,0.25);
    
    
    popMatrix();


}
    
    
    },
    
//9
{
        //Constitution Class Vessel. Higher powered phasers and rapid fire torpedos.
        nrgyD: 1,
        lUp: 4,
    costs: 50,
        antiBorg: false,
        affil: 1,  
        radius: 22.5,
      torX: [0],
      torY: [10],
      
      //Aft torpedo speed
    atspd: 5,
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
      
    tspd: 7.5,
    tor_r: 2,
    ac: 0.0234375,
    tor_d: 50,
    phsrX: [0],   
    phsrY: [20],
    phsrClr: [255,50,0,200],
    
    dspX: [],
    dspY: [],
    
    disX: [],
    disY: [],
    mS: 3.5,
    mnvr: 1.25,
    
    
    ms: 325,
    sr: 0.0078125,
    
    phsrD: 4,
    
    eA: 1.5,
    
    minC: 255,
    
    canC: false,
        looks: function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    look27(0,0,0,0.25);


    popMatrix();
        }
    
    
    },
    
//10
{
        //Miranda Class Vessel. Lower powered phasers than the Constitution class, but has two phaser cannons.
        nrgyD: 1,
        lUp: 7,
    costs: 60,
        antiBorg: false,
        
        affil: 1,  
        
        radius: 22.5,
        tspd: 7.5,
     torX: [0],
      torY: [-3],
      
      
      atspd: 5,
      ator_r: 1,
      
      atorX: [0],
      atorY: [-10],
      
      dspX: [],
    dspY: [],
      
      disX: [],
    disY: [],
      
    ac: 0.0234375,
    tor_r: 2,
    //For two phasers
    phsrX: [-11,11],   
    phsrY: [0,0],   
    
    phsrClr: [255,0,0,150],
    
    tor_d: 50,
    disT: 0,
    
    mS: 3,
    mnvr: 1.25,
    
    ms: 325,
    sr: 0.0078125,
    
    phsrD: 5,
    
    eA: 0.25,
    
        minC: 255,
        canC: false,
        
        looks: function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    
    look28(0,0,0,0.25);
    
    
    popMatrix();
        }
    
    
    },
 
//10
{
        //Miranda Class Vessel. Lower powered phasers than the Constitution class, but has two phaser cannons.
        nrgyD: 1,
        lUp: 7,
    costs: 60,
        antiBorg: true,
        
        affil: 1,  
        
        radius: 22.5,
        tspd: 7.5,
     torX: [0],
      torY: [-3],
      
      
      atspd: 5,
      ator_r: 2,
      
      atorX: [0],
      atorY: [-10],
      
      dspX: [],
    dspY: [],
      
      disX: [],
    disY: [],
      
    ac: 0.0234375,
    tor_r: 4,
    //For two phasers
    phsrX: [-11,11],   
    phsrY: [0,0],   
    
    phsrClr: [255,200,0,150],
    
    tor_d: 100,
    disT: 0,
    
    mS: 3,
    mnvr: 1.25,
    
    ms: 3000,
    sr: 0.0078125,
    
    phsrD: 10,
    
    eA: 0.25,
    
        minC: 255,
        canC: false,
        
        looks: function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    
    look28(0,0,0,0.25);
    
    
    popMatrix();
        }
    
    
    },
    
//11
{
        // Oberth Class Vessel. Only a wide-spread phaser for its weapon. It is maneuverable and pretty fast.
        nrgyD: 1,
        lUp: 1,
        costs: 30,
        antiBorg: false,
        affil: 1,
        ac: 0.03515625,
        radius: 15,
        tspd: 7.5,
     torX: [],
      torY: [],
    tor_d: 50,
    tor_r: 0,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo speed
    atspd: 3.75,
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 0,
    
    
    phsrX: [0],   
    phsrY: [10],
    phsrClr: [255,50,0,150],
    disX: [],
    disY: [],
    
    disT: 0,
    
    eA: 5,
    
    phsrD: 3,
    
    mS: 4,
    mnvr: 2.5,
    
    ms: 150,
    sr: 0.0078125*3,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    
    noStroke();
    
        
    fill(125,125,125,c);
    arc(0,7.5,5,20,0,180);
    
    
    
    fill(175,175,175,c);
    rect(-7.5,-2,15,10);

    
    fill(220,220,220,c);
    ellipse(0,-5,15,15);
    
    rect(-10,-7.5,2.5,17.5,5);
    rect(7,-7.5,2.5,17.5,5);
    
    
    
    
    
    popMatrix();


}
    
    
    },


//12  
{
    
    //d'deridex
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    nrgyD: 1,
    lUp: 22,
    costs: 300,
    antiBorg: false,
    //Torpedo speed
    tspd: 7.5,
    
    //Aft torpedo speed
    atspd: 5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 0,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 50,
    
    //Torpedo position.
    torY: [36],
    torX: [0],
    //Torpedo reload speed.
    tor_r: 3,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [-50],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    
    
    //Torpedo max damage
    tor_d: 400,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.02,
    
    //Disrupter X position.
    disX: [-45,45,-15,15],
    disY: [12,12,10,10],
    //Disrupter strength
    disT: [45,45,35,35],
    
    phsrClr: [0,255,100,255],
    phsrX: [0],
    phsrY: [50],
    phsrD: 35,
    
    //How transparent it can get when cloaking.
    minC: 7.5,
    
    //Can it cloak?
    canC: true,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 4,
    
    //Maneuverability
    mnvr: 2,
    
    //Max shields.
    ms: 10000,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 2,
    
    //Ship design
    looks : function (x,y,r,s,c) {
        
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*3);
    translate(0,-3.5);
    fill(0,100,0,c);
    quad(-1.5,1,1.5,1,0.5,-7.5,-0.5,-7.5);
    
    fill(0,100,0,c);
    rect(-15,-4,1,10,5);
    rect(14,-4,1,10,5);
    rect(-5,-1,10,2,5);
    
    fill(0,150,0,c);
    
    //arc(-1,0,30,20,91,190);
    //arc(1,0,30,20,-10,90);

    bezier(-15,-2,-14,12,-9,9,-2,16);
    
    bezier(15,-2,14,12,9,9,2,16);
    
    
    bezier(-15,-2,0,3,1,-7,-2,16);
    
    bezier(15,-2,0,3,-1,-7,2,16);
    
    
    arc(0,7,5,26.3,0,180);
    
    //rect(-10,-1,20,2);
    
    arc(0,-9.5,4,7,0,180);
    quad(-2,-9.5,2,-9.5,0.75,-12,-0.75,-12);
    triangle(0.75,-12,-0.75,-12,0,-12.5);
    
    
    
    fill(0,165,0,c);
    rect(-1,1,2,7);
    
    
    fill(0,165,0,c);
    quad(-1,1,1,1,0.25,-7.5,-0.25,-7.5);
    
    

    popMatrix();
        },
    
    
    
    },

//13
{
        // Romulan Bird of Prey, OS. Extremely maneuverable, powerful, and slooow.
        nrgyD: 1,
        lUp: 10,
    costs: 75,
        antiBorg: false,
        affil: 0,
        ac: 0.03515625,
        radius: 15,
        tspd: 5,
     torY: [1],
    torX: [0],
    tor_d: 250,
    tor_r: 1,
    
       //Aft torpedo speed
    atspd: 3.75,
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 0,
    
    dspX: [],
    dspY: [],
    
    disX: [],
    disY: [],
    
    phsrX: [],
    phsrY: [],
    
    disT: 8,
    
    eA: 0,
    
    phsrD: 5,
    
    mS: 2,
    mnvr: 2,
    
    ms: 350,
    sr: 0.0078125,
    
    
    
    
        minC: 10,
        canC: true,
        
        looks: function (x,y,r,s,c) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.3);
  
  noStroke();
    fill(200,200,200,c);
   
   arc(0,-10,50,50,-190,10);
   
   quad(-24,-6,0,-11,0,17,-21,20);
   quad(24,-6,0,-11,0,17,21,20);
   
   quad(-24,-5,-21,20,-45,3,-45,-15);
   quad(24,-5,21,20,45,3,45,-15);
   
   rect(-52,-25,7,40,5);
   rect(45,-25,7,40,5);
   
   fill(255, 0, 0 ,c);
   arc(-48,-23,7,9,-180,0);
   arc(48,-23,7,9,-180,0);
   
   fill(185,185,185,c);
   ellipse(0,-12.5,15,25);
   
   arc(0,-5,10,30,0,180);
   
   fill(150,150,150,c);
   arc(0,-15,7.5,10,-180,0);
   arc(0,-15,7.5,20,0,180);
   
   
    popMatrix();

}
    
    
    },  


//14
{
        //Jem Hadar Light Battle Cruiser
        nrgyD: 1,
        lUp: 22,
    costs: 150,
        antiBorg: false,
        affil: 1,
        radius: 20,
     torX: [-4,4,-12,12],
      torY: [15,15,5,5],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15,-15],
    atorX: [-5,5],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    phsrX: [-3,3],   
    phsrY: [12,12],  
    phsrClr: [200,0,255,255],
    disX: [],
    disY: [],
    
    tor_d: 100,
    disT: 0,
    
    
    eA: 1,
    
    mS: 3,
    mnvr: 2,
    
    ms: 5000,
    sr: 0.0078125,
    
    phsrD: 20,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.5);
    
    fill(200,200,200);
    quad(-1,-10,-2.5,-7.5,-3.5,2,-1.6,2);
    quad(1,-10,2.5,-7.5,3.5,2,1.6,2);
    
    bezier(-3.5,2,-13,1,-14,-11,-13,1);
    bezier(3.5,2,13,1,14,-11,13,1);
    
    arc(0,2,26,14,-8,189);
    
    
    quad(-6,6,0,8,-1,10,-4,11);
    quad(6,6,0,8,1,10,4,11);
    triangle(-0.5,9,0.5,9,0,8);
    
    
    fill(150,150,150);
    quad(-2,6,2,6,1.25,-5,-1.25,-5);
    
    fill(55,55,55);
    rect(-1,-4,2,6);
    
    fill(55,55,55);
    rect(-1,-4,2,6);
    
    fill(175,175,175);
    arc(-12,0,3,15,90,270);
    
    arc(12,0,3,15,-90,90);
    
    fill(150,150,225);
    arc(-12,-5,2,5,180,270);
    
    arc(12,-5,2,5,-90,0);
    
    
    popMatrix();
    
    
    
    }
    
    
    },

//15
{
        //Jem Hadar Heavy Battle Cruiser
        nrgyD: 1,
        lUp: 25,
    costs: 400,
        antiBorg: false,
        affil: 1,
        radius: 25,
     torX: [-4,4,-12,12],
      torY: [15,15,5,5],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-15,-15,13],
    atorX: [-5,5,0],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625,
    phsrX: [-4,4],   
    phsrY: [22,22],  
    phsrClr: [200,0,255,255],
    disX: [],
    disY: [],
    
    tor_d: 125,
    disT: 0,
    
    
    eA: 0,
    
    mS: 3,
    mnvr: 2,
    
    ms: 6000,
    sr: 0.0078125/10,
    
    phsrD: 25,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*2);
    
    translate(0,-3);
    
    fill(200,200,200);
    quad(-1,-10,-2.5,-7.5,-3.5,2,-1.6,2);
    quad(1,-10,2.5,-7.5,3.5,2,1.6,2);
    
    
    
    
    quad(-3,1,3,1,5,5,-5,5);
    quad(-4.5,6.5,4.5,6.5,5,5,-5,5);
    
    triangle(-4.5,6.5,4.5,6.5,0,8);
    
    
    quad(-6,6,0,8,-1,10,-4,11);
    quad(6,6,0,8,1,10,4,11);
    triangle(-0.5,9,0.5,9,0,8);
    
    
    fill(150,150,150);
    quad(-2,6,2,6,1.25,-5,-1.25,-5);
    
    fill(55,55,55);
    rect(-1,-4,2,6);
    
    rect(-1,-9,2,4);
    
    
    
    fill(25,25,25);
    
    quad(-0.5,-8.5,0.5,-8.5,0.5,-5.5,-0.5,-5.5);
    
    ellipse(-0.75,-9,0.5,0.5);
    ellipse(0,-9,0.5,0.5);
    ellipse(0.75,-9,0.5,0.5);
    fill(55,55,55);
    rect(-1,-4,2,6);
    
    fill(175,175,175);
    arc(-9,8,3,7.5,90,270);
    
    arc(9,8,3,7.5,-90,90);
    
    fill(150,150,225);
    arc(-9,7,3,5,180,270);
    
    arc(9,7,3,5,-90,0);
    
    
    
    
    fill(200);
    quad(-5,5,-3,10,-9,10,-9,7.5);
    quad(5,5,3,10,9,10,9,7.5);
    
    
    
    
    
    fill(175,175,175);
    arc(-2,9,2,5,90,270);
    
    arc(2,9,2,5,-90,90);
    
    fill(208, 48, 240);
    arc(-2,8,2,3,180,270);
    
    arc(2,8,2,3,-90,0);
    
    
    
    popMatrix();
    
    
    
    }
    
    
    },

//16
{
        //Jem Hadar Attack Ship
        nrgyD: 1,
        lUp: 17,
    costs: 125,
        antiBorg: false,
        affil: 1,
        radius: 20,
     torX: [-3,3],
      torY: [-2,-2],
    tspd: 10,
    tor_r: 2,
    
    //Aft torpedo speed
    atspd: 7.5,
    
    //Aft torpedo position.
    atorY: [-5],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    dspX: [],
    dspY: [],
    
    ac: 0.03515625*4,
    phsrX: [0],   
    phsrY: [5],  
    phsrClr: [200,0,255,255],
    disX: [-4,4],
    disY: [10,10],
    
    tor_d: 100,
    disT: [10,10],
    
    
    eA: 1,
    
    mS: 6,
    mnvr: 3,
    
    ms: 1500,
    sr: 0.0078125*2,
    
    phsrD: 3,
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*2);
    
    
    fill(120,0,200);
    arc(0,0,10,10,0,180);
    
    fill(125,125,125);
    
    triangle(-5,-2,-0.5,-2,-0.5,-6);
    triangle(5,-2,0.5,-2,0.5,-6);
    
    quad(-0.5,-2,0.5,-2,0.5,-3.5,-0.5,-3.5);
    
    quad(-5,0,5,0,5,-2,-5,-2);
    
    
    rect(-8,-2,4,3,5);
    rect(4,-2,4,3,5);
    
    fill(100,75,125);
    arc(-7,0,4,10,90,270);
    arc(7,0,4,10,-90,90);
    
    popMatrix();
    
    
    
    }
    
    
    },
    

//17
{
        // Breen Warship 
        nrgyD: 1,
        lUp: 25,
    costs: 400,
        antiBorg: false,
        affil: 243,
        ac: 0.03515625*3,
        radius: 18.75,
        tspd: 7.5,
     torY: [15,15],
    torX: [-3,3],
    tor_d: 100,
    tor_r: 2,
    
       //Aft torpedo speed
    atspd: 6.5,
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    disX: [-10,10],
    disY: [5,5],
    phsrClr: [0,255,100,155],
    phsrX: [-15,15],
    phsrY: [10,10],
    
    dspX: [0],
    dspY: [15],
    
    disT: [35,35],
    
    eA: 0,
    
    phsrD: 5,
    
    mS: 6,
    mnvr: 2.5,
    
    ms: 2000,
    sr: 0.0078125,
    
    
    
    
        minC: 7.5,
        canC: true,
        
        looks: function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.5);
    
    fill(75,75,75,c);
    
    arc(-6,0,5,13,90,270);
    arc(6,0,5,13,-90,90);
    
    
    fill(50,75,50,c);
    arc(0,3,20,10,-30,210);
    
    fill(75,100,75,c);
    quad(-2,-7,2,-7,3,3,-3,3);
    
    fill(25,50,25,c);
    
    quad(-1.5,-7,1.5,-7,0.5,-12,-0.5,-12);
    
    
    fill(50,125,50,c);
    arc(0,3,20,10,0,180);
   
   
    fill(100,100,100,c);
    
    arc(-8,2,6,15,90,270);
    arc(8,2,6,15,-90,90);
   
    popMatrix();
    
    
    
    }
    
    
    },

//18
{
        // Chel Boalg
        nrgyD: 1,
        lUp: 30,
    costs: 500,
        antiBorg: false,
        affil: 243,
        ac: 0.03515625*3,
        radius: 25,
        tspd: 7.5,
     torY: [-10,-10,3,3],
    torX: [-3,3,-11,11],
    tor_d: 125,
    tor_r: 2,
    
       //Aft torpedo speed
    atspd: 3.75,
    
    //Aft torpedo position.
    atorY: [-15,-15,-15],
    atorX: [-6,0,6],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    disX: [10,17.5,-10],
    disY: [8,3,8],
    phsrClr: [0,255,100,155],
    phsrX: [10,-10],
    phsrY: [15,20],
    
    dspX: [10],
    dspY: [15],
    
    disT: [40,40,40],
    
    eA: 0,
    
    phsrD: 15,
    
    mS: 2,
    mnvr: 2.5,
    
    ms: 3000,
    sr: 0.0078125,
    
    
    
    
        minC: 7.5,
        canC: true,
        
        looks: function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*2);
    
    
    noFill();
    stroke(37, 38, 37,c);
    strokeWeight(4);
    
    arc(3,0,6,20,-80,110);
    arc(3.5,0,9,20,-80,110);
    
    
    arc(-3,0,6,15,80,220);
    arc(-5,3,6,15,80,200);
    
    strokeWeight(1);
    stroke(26, 38, 15,c);
    
    line(-9,0,-9,-5);
    
    
    
    line(-7,-5,-5.5,-10);
    line(-4,-5,-5.5,-10);
    
    strokeWeight(1);
    stroke(100, 255, 200,c);
    
    arc(5,0,4,12,-40,20);
    
    
    
    
    strokeWeight(1);

    noStroke();
    
   fill(0,255,100,c);
    
    ellipse(4,-11,4,1.5);
    
    ellipse(4,11,4,1.5);
    ellipse(-5,11,4,1.5);
    
    fill(50,50,50,c);
    quad(-2,5,2,5,4,12,-4,12);
    
    popMatrix();
    
    
    
    }
    
    
    },
   
    
//19
{
        // Tholian. Very strong and maneuverable. Low shields but good shield regeneration.
        lUp: 10,
    costs: 60,
    nrgyD: 1,
        antiBorg: false,
        affil: 1,
        ac: 0.052734375,
        radius: 15,
        tspd: 7.5,
     torX: [0],
      torY: [10],
      
      //Aft torpedo speed
    atspd: 3.75,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 0,
      
      
      disX: [],
    disY: [],
      
      
      
      
    tor_d: 75,
    tor_r: 3,
    
    phsrX: [5,-5],   
    phsrY: [3,3],
    
    phsrClr: [200,0,200,150],
    disT: 0,
    
    eA: 0.5,
    
    phsrD: 5,
    
    mS: 4,
    mnvr: 2.5,
    
    ms: 250,
    sr: 0.0078125*3,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.75);
    
    
    noStroke();
    
    fill(255, 200, 0, round(random(50,175)));
    ellipse(0,17.5,5,10);
    fill(255, 200, 0, round(random(50,175)));
    ellipse(-5,17.5,5,10);
    fill(255, 200, 0, round(random(50,175)));
    ellipse(5,17.5,5,10);
    fill(255, 200, 0, round(random(50,175)));
    ellipse(-2.5,17.5,5,10);
    fill(255, 200, 0, round(random(50,175)));
    ellipse(2.5,17.5,5,10);
    
    
    fill(200,200,200);
    quad(-2.5,-17.5,2.5,-17.5,12.5,15,-12.5,15);
    arc(0,-17.5,5,5,180,360);
    
    fill(255,50,0);
    triangle(0,-17.5,8,10,-8,10);
    
    fill(150,150,150);
    triangle(0,-15,8,17.5,-8,17.5);
    
    fill(255,200,100);
    triangle(0,-5,5,15,-5,15);
    
    fill(200,200,200);
    triangle(0,-5,5,15,-5,15);
    
    
    
    popMatrix();

}
    
    
    },

//20
{
        // Tholian. Very strong and maneuverable. Low shields but good shield regeneration.
        lUp: 22,
    costs: 200,
    nrgyD: 1,
        antiBorg: false,
        affil: 243,
        ac: 0.052734375,
        radius: 20,
        tspd: 7.5,
     torX: [-3,3,0],
      torY: [5,5,10],
      
      //Aft torpedo speed
    atspd: 3.75,
    
    dspX: [0],
    dspY: [20],
    
    //Aft torpedo position.
    atorY: [],
    atorX: [],
    //Aft torpedo reload speed.
    ator_r: 0,
      
      
      disX: [],
    disY: [],
      
      
      
      
    tor_d: 125,
    tor_r: 3,
    
    phsrX: [0],   
    phsrY: [20],
    
    phsrClr: [200,0,200,150],
    disT: 0,
    
    eA: 0.5,
    
    phsrD: 25,
    
    mS: 4,
    mnvr: 2.5,
    
    ms: 3500,
    sr: 0.0078125*3,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
        
noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*0.75);
    
    
    noStroke();
    
    
    
    
    fill(200,200,200);
    quad(-2.5,-17.5,2.5,-17.5,12.5,15,-12.5,15);
    arc(0,-17.5,5,5,180,360);
    
    fill(0,255,255);
    triangle(0,-17.5,8,10,-8,10);
    
    fill(7, 37, 230);
    triangle(0,-15,8,17.5,-8,17.5);
    
    
    
    fill(200,200,200);
    triangle(0,-5,5,15,-5,15);
    
    quad(-12.5,15,12.5,15,5,22.5,-5,22.5);
    
    popMatrix();


        }
    
    
    },

//21  
{
    
    //d'kora
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    
    lUp: 15,
    costs: 120,
    antiBorg: false,
    nrgyD: 1,
    //Torpedo speed
    tspd: 5,
    
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo speed
    atspd: 5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 0,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 22.5,
    
    //Torpedo position.
    torY: [15,15],
    torX: [-3,3],
    //Torpedo reload speed.
    tor_r: 1,
    
    
    //Aft torpedo position.
    atorY: [-15],
    atorX: [0],
    //Aft torpedo reload speed.
    ator_r: 1,
    
    
    
    //Torpedo max damage
    tor_d: 100,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [-19.125,-6.75,6.75,19.125],
    disY: [3.5,18.5,18.5,3.5],
    //Disrupter strength
    disT: [25,25,25,25],
    
    phsrClr: [0,255,100,255],
    phsrX: [],
    phsrY: [],
    phsrD: 0,
    
    //How transparent it can get when cloaking.
    minC: 255,
    
    //Can it cloak?
    canC: false,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 3,
    
    //Maneuverability
    mnvr: 2,
    
    //Max shields.
    ms: 2000,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 0.5,
    
    //Ship design
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s*1.5);
    
    
    fill(212, 76, 12);
    
    arc(0,-10,12,10,0,180);
    
    triangle(-6,-10,-2,-10,-4.5,-14);
    triangle(6,-10,2,-10,4.5,-14);
    
    quad(-2,-8,2,-8,3,-11,-3,-11);
    
    quad(-2,-5,2,-5,3,2,-3,2);
    
    arc(0,2,30,15,-30,210);
    
    stroke(212, 76, 12);
    strokeWeight(1.5);
    
    line(-12.75,-1,-12.75,-4);
    line(12.75,-1,12.75,-4);
    
    strokeWeight(1);
    noStroke();
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },

//21  
{
    
    //Cardassian
    
    //Messy code but I will try explain it. It is not in the same order for all the other ships.
    
    lUp: 15,
    costs: 120,
    antiBorg: false,
    nrgyD: 1,
    //Torpedo speed
    tspd: 5,
    
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo speed
    atspd: 5,
    
    //Affiliation. Makes WASD keys always control the Klingons. If put at 1, it will be a Federation ship.
    affil: 0,
    
    //How close an enemy torpedo has to be to affect the ship. Sort of like ship size but it is a program function rather than a graphic.
    radius: 22.5,
    
    //Torpedo position.
    torY: [15,15],
    torX: [-3,3],
    //Torpedo reload speed.
    tor_r: 3,
    
    
    //Aft torpedo position.
    atorY: [-15,-15],
    atorX: [-3,3],
    //Aft torpedo reload speed.
    ator_r: 2,
    
    
    
    //Torpedo max damage
    tor_d: 300,
    
    //Ship aceleration. Keep it low because a little bit goes a looong way!
    ac: 0.04,
    
    //Disrupter X position.
    disX: [],
    disY: [],
    //Disrupter strength
    disT: [],
    
    phsrClr: [255,200,0,255],
    phsrX: [-10,10],
    phsrY: [10,10],
    phsrD: 40,
    
    //How transparent it can get when cloaking.
    minC: 255,
    
    //Can it cloak?
    canC: false,
    
    //Max ship speed. Minimum is that negated and divided by two.
    mS: 3,
    
    //Maneuverability
    mnvr: 2,
    
    //Max shields.
    ms: 4000,
    
    //Shield regeneration
    sr: 0.0078125,
    
    //Energy weapons (Phaser/Disrupter) spread. Higher this is, the more inacurate the shots are. Not neccesarily a bad thing because it makes you more likely to hit in ways.
    eA: 0.5,
    
    //Ship design
    looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    Cardassian(0,0,0,0.25);
    
    
    popMatrix();
    
    
    
    },
    
    
    
    },

//22
{
        // Borg cube
        nrgyD: 0.5,
        lUp: 36,
    costs: 1000,
        antiBorg: true,
        affil: 19,
        ac: 0.052734375*2,
        radius: 87.5,
        tspd: 7.5,
     torX: [-25,-12.5,0,12.5,25],
      torY: [50,50,50,50,50],
      
      //Aft torpedo speed
    atspd: 7.5,
    
    dspX: [],
    dspY: [],
    
    //Aft torpedo position.
    atorY: [-50,-50,-50,-50,-50],
    atorX: [-25,-12.5,0,12.5,25],
    //Aft torpedo reload speed.
    ator_r: 2,
      
      
      disX: [],
    disY: [],
      
      
      
      
    tor_d: 75,
    tor_r: 2,
    
    phsrX: [0,0,0],   
    phsrY: [1,1,1],
    
    phsrClr: [0,255,200,150],
    disT: 0,
    
    eA: 2,
    
    phsrD: 50,
    
    mS: 8,
    mnvr: 4,
    
    ms: 20000,
    sr: 0.0078125*40,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {
    noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r-r);
    scale(s);
    BorgVesselTypeCube(0,0,0,0.7);
    
    
   
    popMatrix();
    
    
    
    }
    
    
    },
    //Dead ships. Makes loop work correctly. Make all new ship before these.
    
    {
        tspd: 0,
        affil: 0,
        
        radius: 0,
        
     tor_pos: 0,
    
    tor_r: 0,
    
    phaser_pos: [],   
    
    disT: 0,
    
    eA: 0,
    
    phsrD: 0,
    
    mS: 0,
    mnvr: 0,
    
    ms: 1,
    sr: 0,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    
    noStroke();
    
    
    
    popMatrix();


}
    
    
    },
    {
        tspd: 0,
        affil: 1,
        
        radius: 0,
        
     tor_pos: 0,
    
    tor_r: 0,
    
    phaser_pos: [],   
    
    disT: 0,
    
    eA: 0,
    
    phsrD: 0,
    
    mS: 0,
    mnvr: 0,
    
    ms: 1,
    sr: 0,
    
    
    
    
        minC: 255,
        canC: false,
        
        looks : function (x,y,r,s,c) {

noStroke();
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    
    noStroke();
    
    
    
    popMatrix();


}
    
    
    },
    
    ];

//Order of which ships come out.
var ord = [[],[]];



while (ord[1].length<GSEA) {
if (GameMode===2) {
ord[0].push(round(random(rangelp,rangegp)));
}
ord[1].push(round(random(rangelp,rangegp)));

}

ord[0].push(ships.length-2);
ord[1].push(ships.length-1);


var atOnce = 4;


var amBS = Total_Amount_Of_Bad_Ships;
if (amBS>atOnce) {
    
    var amBSa=atOnce;
    
}
else{var amBSa=amBS;}
var shpty = round(random(0,ships.length-2));

//Kills on each side. Helps with loop. Don't change.
var killK = 0;
var killF = 0;

//Start positions of the Federation. Can use more solid numbers like: 550, instead but this is prefered.
var startPosFed = [width-50,height-50];
var jw = false;

//First 11 things of data help the loop. The other ones are the ships that start.

var ship = [ 0,50,50,135,1,255,1,1,1,false,0,0,0,0,0,0, 0,-1,0,      ord[0][killK],50,50,135,1,255,1,1,1,false,ships[ord[0][killK]].ms,0,1,0,0,0, 0,-1,0,  50,0,0,0,0,     ord[1][killF],startPosFed[0],startPosFed[1],315,1,255,1,1,1,false,ships[ord[1][killF]].ms,1,1,0,0,0, 0,-1,0,  50,0,0,0,0];

ship.push(ships.length-1,startPosFed[0],startPosFed[1],315,1,255,1,1,1,false,ships[ships.length-1].ms,1,1,0,0,0, 0,-1,0,  50,0,0,0,0);


var pause = false;

//Explosion stuff
var e = [];

var ex = function () {
var p = function (x,y,l,r,x1,y1) {
    noStroke();
fill(255, 230, 0, l);
ellipse(x,y,5,5);

pushMatrix();
translate(x,y);
rotate(r);
fill(255,255,0,(l*5)/dist(x,y,x1,y1));
ellipse(0,0,dist(x,y,x1,y1)/2,dist(x,y,x1,y1)/8);


popMatrix();


};

var ep = function (x,y,s,l) {
    
    strokeWeight(10/(s/10));
    noFill();
stroke(255,255,200,l/2);
ellipse(x,y,s,s);
strokeWeight(1);

noStroke();
};

if (e.length>=1) {

for (var i = 0; i<e.length; i+=2) {
    if (pause===false) {
while (e[i].length<e[i+1][3]*5) {

e[i].push(e[i+1][0],e[i+1][1],round(random(0,360)),255,(random(0.1,0.5)));



}
e[i+1][2]+=2;
}
ep(e[i+1][0],e[i+1][1],e[i+1][2],255-e[i+1][2]);

if (pause===false) {
for (var o = ship.length-24; o>0; o-=24) {

if (dist(e[i+1][0],e[i+1][1],ship[o+1],ship[o+2])<=(e[i+1][2]/2)+ships[ship[o]].radius&&dist(e[i+1][0],e[i+1][1],ship[o+1],ship[o+2])>=(e[i+1][2]/2)-ships[ship[o]].radius&&e[i+1][2]/2<=255/2) {

ship[o+10]-=random(0,e[i+1][3]*0.04);



}

}
}

for (var j = e[i].length-5; j>0; j-=5) {
    if (e[i][j+3]>=0) {


p(e[i][j],e[i][j+1],e[i][j+3],e[i][j+2],e[i+1][0],e[i+1][1]);
if (pause===false) {
e[i][j] += sin(e[i][j+2]) * e[i][j+4];
e[i][j+1] += -cos(e[i][j+2]) * e[i][j+4];

e[i][j+3] -= 2;
}




}
}



}







}






};

var sC = round(random(0,200));

//Torpedo, Disrupter, and Phaser, loops. Don't change.
var torps = [];
var dsrpt = [];
var phsr = [];
var dsp = [];
var bang = false;
var boom = false;
//Torpedo function
var torp = function () {
    
    
    //What torpedo looks like.
var torpedo = function (x,y) {
noStroke();

fill(255, 0, 0,150);

ellipse(x,y,5,5);
fill(255, 0, 0,150);

ellipse(x,y,2.5,2.5);

};


//Updates the torpedoes.
for (var i = torps.length-7; i>=0; i-=7) {
boom = false;
// i = x position. i+1 = y position. i+2 = direction. i+3 = speed. i+4 = life. i+5 = affiliation.

//Torpedo

torpedo(torps[i],torps[i+1]);

if (pause===false) {
    //if (frameCount%40) {
    //println(i);
//}
//Moves torpedo
torps[i] += sin(torps[i+2]) * torps[i+3];
torps[i+1] += -cos(torps[i+2]) * torps[i+3];

//Makes torpedo get "old"
torps[i+4] --;

//Splices and dices the "old" torpedoes
if (torps[i+4]<=0) {torps.splice(i,7);}


if (torps[i]<0||torps[i]>width||torps[i+1]<0||torps[i+1]>height) {
torps.splice(i,7);
    
}

if (boom === false) {
//Loop that makes collisions
for (var j = ship.length-24; j>0; j-=24) {

//j+1 = x. j+2 = y. j = ship type.

//If the distance between the torpedo and the ship is less than the ship's radius and the affiliation of the ship is not that as the topredo, KABOOM!
if (dist(ship[j+1],ship[j+2],torps[i],torps[i+1])<ships[ship[j]].radius&&ship[j+11]!==torps[i+5]) {
sound(1);
ship[j+10]-=round(random(ships[torps[i+6]].tor_d*0.25,ships[torps[i+6]].tor_d));
torps.splice(i,7);
boom = true;
}

}
}


if (boom === false) {
for (var j = phsr.length-7; j>=0; j-=7) {


if (dist(phsr[j],phsr[j+1],torps[i],torps[i+1])<=5) {


e.push([],[torps[i],torps[i+1],0,round(ships[torps[i+6]].tor_d*0.2)]);
torps.splice(i,7);
phsr.splice(j,7);
boom = true;
sound(1);



}
}

}
if (boom === false) {
for (var j = dsrpt.length-8; j>=0; j-=8) {


if (dist(dsrpt[j],dsrpt[j+1],torps[i],torps[i+1])<=5) {


e.push([],[torps[i],torps[i+1],0,round(ships[torps[i+6]].tor_d*0.2)]);
torps.splice(i,7);
dsrpt.splice(j,8);
boom = true;
sound(1);



}
}

}




}
}

for (var i = torps.length-7; i>=0; i-=7) 
{
    bang = false;
   for (var j = torps.length-7; j>=0; j-=7) {


if (dist(torps[j],torps[j+1],torps[i],torps[i+1])<=5&&j!==i) {


e.push([],[torps[i],torps[i+1],0,round(ships[torps[i+6]].tor_d+ships[torps[j+6]].tor_d)*0.2]);

if (j>i&&bang===false) {
    bang = true;
  torps.splice(j,7);
torps.splice(i,7);  
}
if (i>j&&bang===false) {
    bang = true;

torps.splice(i,7);
torps.splice(j,7);
i-=7;

}

i-=7;
j=-1;

sound(1);



}


} 
}



};

//Disrupter function. Same as torpedo function except has a more specific damage. Look for a "||" to know where to read.
//                          "\/"
var disr = function () {
    var disrupter = function (x,y,r,d) {
    
    strokeWeight(2);
    
    stroke(0,255,0);
    pushMatrix();
    
    translate(x,y);
    rotate(r);
    line(0,0,0,(d/2)+3);
    
    
    popMatrix();
    strokeWeight(1);
noStroke();
};


for (var i = dsrpt.length-8; i>=0; i-=8) {
if ((500-dsrpt[i+4])*(12/2)>dsrpt[i+6]) {
disrupter(dsrpt[i],dsrpt[i+1],dsrpt[i+2],dsrpt[i+6]);
}
if ((500-dsrpt[i+4])*(12/2)<=dsrpt[i+6]) {
disrupter(dsrpt[i],dsrpt[i+1],dsrpt[i+2],(500-dsrpt[i+4])*(12/2));
}
if (pause===false) {
dsrpt[i] += sin(dsrpt[i+2]) * dsrpt[i+3];
dsrpt[i+1] += -cos(dsrpt[i+2]) * dsrpt[i+3];
dsrpt[i+4] -=4;

if (dsrpt[i+4]<=0) {dsrpt.splice(i,7);}

if (dsrpt[i]<0||dsrpt[i]>width||dsrpt[i+1]<0||dsrpt[i+1]>height) {
dsrpt.splice(i,8);
    
}

for (var j = ship.length-24; j>0; j-=24) {

if (dist(ship[j+1],ship[j+2],dsrpt[i],dsrpt[i+1])<ships[ship[j]].radius&&ship[j+11]!==dsrpt[i+5]&&ship[j+5]>150) {

sound(2);

// ||
// \/

//i+6 = from what type of ship. Kronos One has a more powerful disrupter than the Bird of Preys do.
if (ships[ship[j]].affil!==19||ships[dsrpt[i+7]].antiBorg === true) {
ship[j+10]-=round(random(1,dsrpt[i+6]*100))/100;
}
dsrpt.splice(i,8);

}


}

}


}





};

//Phaser function. Same as disrupter. Different looks though.
var phs = function () {
    var ph = function (x,y,r,c,l) {
    if (r<360+180) {
        stroke(c[0],c[1],c[2],c[3]);
    strokeWeight(3);
    }
    if (r>360+350) {
        stroke(0,255,255,200);
    strokeWeight(5);
    }
    
    pushMatrix();
    
    translate(x,y);
    rotate(r);
    if (r<360+180) {
    line(0,0,0,l/2);
    }
    if (r>360+350) {
    line(0,0,0,10);
    }
    
    
    strokeWeight(1);
    
    stroke(255,255,255,150);
    
    if (r<360+180) {
    line(0,0,0,l/4);
    }
    if (r>360+350) {
    line(0,0,0,10);
    }
    
    popMatrix();
    strokeWeight(1);
noStroke();
};
    /**
    
   
    
    
    **/
    
    
    




for (var i = phsr.length-7; i>=0; i-=7) {
if ((500-phsr[i+4])*(12/2)>80) {
ph(phsr[i],phsr[i+1],phsr[i+2],[ships[phsr[i+6]].phsrClr[0],ships[phsr[i+6]].phsrClr[1],ships[phsr[i+6]].phsrClr[2],ships[phsr[i+6]].phsrClr[3]],80);
}
if ((500-phsr[i+4])*(12/2)<=80) {
ph(phsr[i],phsr[i+1],phsr[i+2],[ships[phsr[i+6]].phsrClr[0],ships[phsr[i+6]].phsrClr[1],ships[phsr[i+6]].phsrClr[2],ships[phsr[i+6]].phsrClr[3]],(500-phsr[i+4])*(12/2));
}

if (pause===false) {
phsr[i] += sin(phsr[i+2]) * phsr[i+3];
phsr[i+1] += -cos(phsr[i+2]) * phsr[i+3];
phsr[i+4] -=4;

if (phsr[i+4]<=0) {phsr.splice(i,7);}
if (phsr[i]<0||phsr[i]>width||phsr[i+1]<0||phsr[i+1]>height) {
phsr.splice(i,7);
    
}

for (var j = ship.length-24; j>0; j-=24) {

if (dist(ship[j+1],ship[j+2],phsr[i],phsr[i+1])<ships[ship[j]].radius&&ship[j+11]!==phsr[i+5]) {

if (phsr[i+2]<360+180&&ship[j+5]>150) {
    if (ships[ship[j]].affil!==19||ships[phsr[i+6]].antiBorg===true){
ship[j+10]-=round(random(0,ships[phsr[i+6]].phsrD*100))/100;
}
sound(3);
phsr.splice(i,7);
}
if (phsr[i+2]>360+350&&dist(ship[j+1],ship[j+2],phsr[i],phsr[i+1])<ships[ship[j]].radius&&ship[j+11]!==phsr[i+5]&&ships[ship[j]].affil!==534) {
    sound(3);
ship[j+10]-=round(random(0,15*100))/100;

ship[j+6]/=3;
ship[j+9]=false;

ship[j+22]+=round(random(2000,8000)/ships[ship[j]].radius);
ship[j+17]=-1;
phsr.splice(i,7);
}




}


}






}
}





};


var found = round(random(0,400));

var ps = 0;
var z = -1;
var chck = false;
//I have no idea why I named it "int". I think it is because I was thinking "ant" and didn't want it named that. Nice and distinctive at least.
var int = function () {

for (var i = ship.length-24; i>0; i-=24) {
    chck = false;
    z = -1;
er = ship[i+3];

if (pause===false) {
//Moves the ship.
ship[i+1] += sin(ship[i+3]) * ship[i+6];
ship[i+2] -= cos(ship[i+3]) * ship[i+6];

if (ship[i+22]<=0&&ship[i]<=ships.length-3) {
//If ship is a Klingon vessel
if (ship[i+11]===0&&ship[i]<ships.length-2) {
    
    
    //WASD controls
    
    //LEFT
if (keys[65]) {ship[i+3]-=ships[ship[i]].mnvr;}

//RIGHT
if (keys[68]) {ship[i+3]+=ships[ship[i]].mnvr;}

//Faster
if (keys[87]&&ship[i+6]<ships[ship[i]].mS&&keys[81]===false) {ship[i+6]+=ships[ship[i]].ac;}

//Slower
if (keys[83]&&ship[i+6]>-(ships[ship[i]].mS/2)&&keys[81]===false) {ship[i+6]-=ships[ship[i]].ac;}

//Torpedo fire!
if (keys[81]&&keys[87]&&ship[i+7]<=0&&ship[i+9]===false&&ship[i+5]>=150||keys[81]&&keys[87]&&ship[i+7]<=0&&ship[i]===2) {
    
    
    
    
     
     for (var o = 0; o<ships[ship[i]].torX.length; o++) {
     if (ships[ship[i]].torY[o]<=0) {
    torps.push(((sin(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+ships[ship[i]].tspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     if (ships[ship[i]].torY[o]>0) {
    torps.push(((sin(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+ships[ship[i]].tspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     }
    
    
    ship[i+7]=100;}

if (keys[81]&&keys[83]&&ship[i+14]<=0&&ship[i+9]===false&&ship[i+5]>=150||keys[81]&&keys[83]&&ship[i+14]<=0&&ship[i]===2) {
    
    
    
    
     
     for (var o = 0; o<ships[ship[i]].atorX.length; o++) {
     if (ships[ship[i]].atorY[o]<=0) {
    torps.push(((sin(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+-ships[ship[i]].atspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     if (ships[ship[i]].atorY[o]>0) {
    torps.push(((sin(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+-ships[ship[i]].atspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     }
    
    
    ship[i+14]=100;}


//Disrupters fire!
if (keys[49]&&ship[i+12]<=0&&ship[i+9]===false&&ship[i+5]>=150&&ship[i+10]>=30) {for (var o = 0; o<ships[ship[i]].disX.length; o++) {
     if (ships[ship[i]].disY[o]<=0) {
    dsrpt.push(((sin(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ships[ship[i]].disT[o],ship[i]);
    sound(3);
    sound(4);
     }
     if (ships[ship[i]].disY[o]>0) {
    dsrpt.push(((sin(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ships[ship[i]].disT[o],ship[i]);
    sound(3);
    sound(4);
     }
     } ship[i+12]=50;}

if (keys[49]&&ship[i+8]<=0&&ship[i+5]>=150&&ship[i+10]>=30) {
    
   
    
    
    for (var o = 0; o<ships[ship[i]].phsrX.length; o++) {
     if (ships[ship[i]].phsrY[o]<=0) {
    phsr.push(((sin(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     }
     if (ships[ship[i]].phsrY[o]>0) {
    phsr.push(((sin(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     
     }
    }
    
    
    
    ship[i+8] = 10;
}

if (keys[49]&&ship[i+23]<=0&&ship[i+5]>=150&&ship[i+10]>=30) {
    
   
    
    
    for (var o = 0; o<ships[ship[i]].dspX.length; o++) {
        //println("FIRE");
     if (ships[ship[i]].dspY[o]<=0) {
    phsr.push(((sin(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+2],ship[i+3]+360+random(-ships[ship[i]].eA,ships[ship[i]].eA)+720,ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     }
     if (ships[ship[i]].dspY[o]>0) {
    phsr.push(((sin(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+2],ship[i+3]+360+random(-ships[ship[i]].eA,ships[ship[i]].eA)+720,ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     
     }
    }
    
    
    
    ship[i+23] = 100;
}

//Cloaking


if (keys[69]&&ship[i+5]>=150&&ships[ship[i]].canC===true) {ship[i+9]=true;}
if (keys[69]&&ship[i+5]<150&&ships[ship[i]].canC===true) {ship[i+9]=false;}








}

//Federation vessel. Same basic setup as the Klingon one.
if (ship[i+11]===1&&ship[i]<ships.length-2) {
    
    //Maneuvering
if (keys[LEFT]) {ship[i+3]-=ships[ship[i]].mnvr;}
if (keys[RIGHT]) {ship[i+3]+=ships[ship[i]].mnvr;}

if (keys[UP]&&ship[i+6]<ships[ship[i]].mS&&keys[191]===false) {ship[i+6]+=ships[ship[i]].ac;}
if (keys[DOWN]&&ship[i+6]>-(ships[ship[i]].mS/2)&&keys[191]===false) {ship[i+6]-=ships[ship[i]].ac;}

if (keys[16]&&ship[i+5]>=150&&ships[ship[i]].canC===true) {ship[i+9]=true;}
if (keys[16]&&ship[i+5]<150&&ships[ship[i]].canC===true) {ship[i+9]=false;}

//Shooting
if (keys[UP]&&keys[191]&&ship[i+7]<=0&&ship[i+5]>=150||keys[UP]&&keys[191]&&ship[i+7]<=0&&ship[i]===2) {
    for (var o = 0; o<ships[ship[i]].torX.length; o++) {
     if (ships[ship[i]].torY[o]<=0) {
    torps.push(((sin(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+ships[ship[i]].tspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     if (ships[ship[i]].torY[o]>0) {
    torps.push(((sin(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+ships[ship[i]].tspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     }ship[i+7]=100;}

if (keys[DOWN]&&keys[191]&&ship[i+14]<=0&&ship[i+9]===false&&ship[i+5]>=150||keys[DOWN]&&keys[191]&&ship[i+14]<=0&&ship[i]===2) {
    
    
    
    
     
     for (var o = 0; o<ships[ship[i]].atorX.length; o++) {
     if (ships[ship[i]].atorY[o]<=0) {
    torps.push(((sin(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+-ships[ship[i]].atspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     if (ships[ship[i]].atorY[o]>0) {
    torps.push(((sin(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+-ships[ship[i]].atspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     }
    
    
    ship[i+14]=100;}





if (keys[222]&&ship[i+12]<=0&&ship[i+5]>=150&&ship[i+10]>=30) {
for (var o = 0; o<ships[ship[i]].disX.length; o++) {
     if (ships[ship[i]].disY[o]<=0) {
    dsrpt.push(((sin(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ships[ship[i]].disT[o],ship[i]);
    sound(3);
    sound(4);
     }
     if (ships[ship[i]].disY[o]>0) {
    dsrpt.push(((sin(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ships[ship[i]].disT[o],ship[i]);
    sound(3);
    sound(4);
     }
     } ship[i+12]=50;}


if (keys[222]&&ship[i+8]<=0&&ship[i+5]>=150&&ship[i+10]>=30) {
    
   
    
    
    for (var o = 0; o<ships[ship[i]].phsrX.length; o++) {
     if (ships[ship[i]].phsrY[o]<=0) {
    phsr.push(((sin(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     }
     if (ships[ship[i]].phsrY[o]>0) {
    phsr.push(((sin(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     
     }
    }
    
    
    
    ship[i+8] = 10;
}

if (keys[222]&&ship[i+23]<=0&&ship[i+5]>=150&&ship[i+10]>=30) {
    
   
    
    
    for (var o = 0; o<ships[ship[i]].dspX.length; o++) {
        //println("FIRE");
     if (ships[ship[i]].dspY[o]<=0) {
    phsr.push(((sin(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+2],ship[i+3]+360+random(-ships[ship[i]].eA,ships[ship[i]].eA)+720,ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     }
     if (ships[ship[i]].dspY[o]>0) {
    phsr.push(((sin(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+2],ship[i+3]+360+random(-ships[ship[i]].eA,ships[ship[i]].eA)+720,ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     
     }
    }
    
    
    
    ship[i+23] = 100;
}


}

if (ship[i+11]===2) {
    
    if (ship[i+16]<300) {
    ship[i+16]+=1;
    }
    if (ship[i+17]>=0) {
        
        //Faster
if (ship[i+6]<ships[ship[i]].mS&&ship[i+18]>=1) {ship[i+6]+=ships[ship[i]].ac;
if (ship[i]!==2) {
ship[i+9]=false;

}

}

//Slower
if (ship[i+6]>-(ships[ship[i]].mS/2)&&ship[i+18]===-2) {ship[i+6]-=ships[ship[i]].ac;}
        
        
        er=ship[i+3];
        
            
            
           
             oAItt = (ship[(ship[i+17]*24)+2]-ship[i+2]);
            tAItt = (ship[(ship[i+17]*24)+1]-ship[i+1]);
           if (oAItt<0) {
  trAI = round(atan(-(tAItt/oAItt)));
  }
  if (oAItt>0) {
  trAI = round(atan(-(tAItt/oAItt)))+180;
  }
  if (trAI<0) {trAI=trAI+360;}
  if (trAI>=360) {trAI=trAI-360;}
  if (er<0) {er=er+360;}
  if (er>=360) {er=er-360;}
  
  if (trAI>90&&trAI<180) {
  if (er<=90) {
          
          er+=ships[ship[i]].mnvr;
          
          
      }
      if (er>90&&er<=180) {
          if (er>trAI) {er-=ships[ship[i]].mnvr;}
          if (er<trAI) {er+=ships[ship[i]].mnvr;}
         
          
      }
      
      
      if (er>=180&&er<=270) {
          
          er-=ships[ship[i]].mnvr;
         
          
      }
      
      if (er>=270&&er<360) {
          
          if (er<trAI+180) {er-=ships[ship[i]].mnvr;}
          if (er>trAI+180) {er+=ships[ship[i]].mnvr;}
         
          
      }
      
  }
  if (trAI>180&&trAI<=270) {
  if (er<=90) {
          
          if (er<trAI-180) {er-=ships[ship[i]].mnvr;}
          if (er>trAI-180) {er+=ships[ship[i]].mnvr;}
          
          
      }
      if (er>90&&er<=180) {
          er+=ships[ship[i]].mnvr;
         
          
      }
      
      if (er>180&&er<=270) {
          
          
         if (er>trAI) {er-=ships[ship[i]].mnvr;}
          if (er<trAI) {er+=ships[ship[i]].mnvr;}
          
      }
      
      
      if (er>=270&&er<360) {
          
          er-=ships[ship[i]].mnvr;
         
          
      }
      
  }
  if (trAI<90) {
      
      if (er<90) {
          
          if (er<trAI) {er+=ships[ship[i]].mnvr;}
          if (er>trAI) {er-=ships[ship[i]].mnvr;}
          
      }
      if (er>=90&&er<180) {
          
          er-=ships[ship[i]].mnvr;
         
          
      }
      if (er>=180&&er<270) {
          
          
         if (er<trAI+180) {er-=ships[ship[i]].mnvr;}
          if (er>trAI+180) {er+=ships[ship[i]].mnvr;}
          
      }
      if (er>=270) {
          
          er+=ships[ship[i]].mnvr;
         
          
      }
  }
  if (trAI>=270) {
      
      if (er<=90) {
          er-=ships[ship[i]].mnvr;
      }
      if (er>90&&er<=180) {
          if (er<trAI-180) {
          er-=ships[ship[i]].mnvr;
          }
          if (er>trAI-180) {
          er+=ships[ship[i]].mnvr;
          }
          
      }
      if (er>180&&er<=270) {
          
          er+=ships[ship[i]].mnvr;
          
      }
      if (er>270) {
          if (er<trAI) {er+=ships[ship[i]].mnvr;}
          if (er>trAI) {er-=ships[ship[i]].mnvr;}
      }
      
      
  }
           
         if (abs(trAI+-er)<=5) {
         
         ship[i+21]=round(random(0,50));
         
         if (ship[i+21]>=40) {
           if (ship[i+7]<=0&&ship[i+9]===false&&ship[i+5]>=150||ship[i+7]<=0&&ship[i]===2)  {
    
    
    
    
     
     for (var o = 0; o<ships[ship[i]].torX.length; o++) {
     if (ships[ship[i]].torY[o]<=0) {
    torps.push(((sin(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+ships[ship[i]].tspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     if (ships[ship[i]].torY[o]>0) {
    torps.push(((sin(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].torX[o]-0)/(ships[ship[i]].torY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].torX[o],ships[ship[i]].torY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+ships[ship[i]].tspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     }
    
    
    ship[i+7]=100;}
    
           
     
     
     
     
         }
         if (ship[i+21]>=25&&ship[i+21]<40&&ship[i+10]>=30&&ship[(ship[i+17]*24)+5]>150) {
             
             if (ship[i+12]<=0&&ship[i+9]===false&&ship[i+5]>=150)  {for (var o = 0; o<ships[ship[i]].disX.length; o++) {
     if (ships[ship[i]].disY[o]<=0) {
    dsrpt.push(((sin(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ships[ship[i]].disT[o],ship[i]);
    sound(3);
    sound(4);
     }
     if (ships[ship[i]].disY[o]>0) {
    dsrpt.push(((sin(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].disX[o]-0)/(ships[ship[i]].disY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].disX[o],ships[ship[i]].disY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ships[ship[i]].disT[o],ship[i]);
    sound(3);
    sound(4);
     }
     } ship[i+12]=50;}
         }
         if (ship[i+8]<=0&&ship[i+5]>=150&&ship[i+10]>=30) {
    
   
    
    
    for (var o = 0; o<ships[ship[i]].phsrX.length; o++) {
     if (ships[ship[i]].phsrY[o]<=0) {
    phsr.push(((sin(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     }
     if (ships[ship[i]].phsrY[o]>0) {
    phsr.push(((sin(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA),ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     
     }
    }
    
    
    
    ship[i+8] = 10;
}

if (ship[i+23]<=0&&ship[i+5]>=150&&ship[i+10]>=30) {
    
   
    
    
    for (var o = 0; o<ships[ship[i]].dspX.length; o++) {
        //println("FIRE");
     if (ships[ship[i]].dspY[o]<=0) {
    phsr.push(((sin(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+2],ship[i+3]+360+random(-ships[ship[i]].eA,ships[ship[i]].eA)+720,ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     }
     if (ships[ship[i]].dspY[o]>0) {
    phsr.push(((sin(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].dspX[o]-0)/(ships[ship[i]].dspY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].dspX[o],ships[ship[i]].dspY[o],0,0))+ship[i+2],ship[i+3]+360+random(-ships[ship[i]].eA,ships[ship[i]].eA)+720,ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     
     }
    }
    
    
    
    ship[i+23] = 100;
}
         /**
        

if (keys[65]&&keys[68]&&ship[i+23]<=0&&ship[i+5]>=150&&ship[i+10]>=30&&ship[i]===15) {
    
   
    
    
    for (var o = 0; o<ships[ship[i]].phsrX.length; o++) {
     if (ships[ship[i]].phsrY[o]<=0) {
    phsr.push(((sin(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA)+720,ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     }
     if (ships[ship[i]].phsrY[o]>0) {
    phsr.push(((sin(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].phsrX[o]-0)/(ships[ship[i]].phsrY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].phsrX[o],ships[ship[i]].phsrY[o],0,0))+ship[i+2],ship[i+3]+random(-ships[ship[i]].eA,ships[ship[i]].eA)+720,ship[i+6]+12,500,ship[i+11],ship[i]);
    
    sound(4);
     
     }
    }
    
    
    
    ship[i+23] = 100;
}**/
         
         }
         
         
         
         
           if (abs(trAI-180+-er)<=22.5||abs(trAI+180+-er)<=90) {
               ship[i+21]=round(random(0,50));
         
         if (ship[i+21]===50&&ship[i+14]<=0&&ship[i+9]===false&&ship[i+5]>=150||ship[i+14]<=0&&ship[i]===2&&ship[i+21]===50) {
    
    
    
    
     
     for (var o = 0; o<ships[ship[i]].atorX.length; o++) {
     if (ships[ship[i]].atorY[o]<=0) {
    torps.push(((sin(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+-ships[ship[i]].atspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     if (ships[ship[i]].atorY[o]>0) {
    torps.push(((sin(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+1],((cos(atan((ships[ship[i]].atorX[o]-0)/(ships[ship[i]].atorY[o]-0))-ship[i+3]+180))*dist(ships[ship[i]].atorX[o],ships[ship[i]].atorY[o],0,0))+ship[i+2],ship[i+3],ship[i+6]+-ships[ship[i]].atspd,500,ship[i+11],ship[i]);
    sound(6);
     }
     }
    
    
    ship[i+14]=100;}
               
               
           }
         }  
        
        ship[i+3]=er;
        /**
        fill(255, 0, 0);
      text(""+ship[i+17],ship[i+1],ship[i+2]);
      
      stroke(0,255,0);
      strokeWeight(1);
      line(ship[i+1],ship[i+2],ship[(ship[i+17]*22)+1],ship[(ship[i+17]*22)+2]);
      strokeWeight(1);
        noStroke();
        
        **/
        
        
        
    
    
    ship[i+19] --;
    
    if (ship[i+19]<=0) {
        ship[i+19]=round(random(0,75)); ship[i+18]=round(random(-2,2)); ship[i+20]=round(random(-2,2));}
    
    if (ship[i+17]<0) {
        if (ship[i+20]===-2) {
            ship[i+3]-=ships[ship[i]].mnvr;
            
        }
        if (ship[i+20]===2) {
            ship[i+3]+=ships[ship[i]].mnvr;
            
        }
        //Faster
if (ship[i+6]<ships[ship[i]].mS&&ship[i+18]===2) {ship[i+6]+=ships[ship[i]].ac;}

//Slower
if (ship[i+6]>-(ships[ship[i]].mS/2)&&ship[i+18]===-2) {ship[i+6]-=ships[ship[i]].ac;}
        
    }
    
    
    if (ship[i+9]===false) {
        sC = round(random(0,200));
        
        if (sC===200) {ship[i+9]=true;}
    }
    if (ship[i+9]===false) {
        sC = round(random(0,400));
        
        if (sC===200) {ship[i+9]=true;}
    }
    
    
    for (var j = ship.length-24; j>0; j-=24) {
    
    if (dist(ship[i+1],ship[i+2],ship[j+1],ship[j+2])<=ship[i+16]&&i!==j&&ship[j]<ships.length-2) {
    if (ship[j+11]<=1) {
        found = round(random(0,1000));
        if (found===1000&&ship[j+5]<150||ship[j+5]>=150) {
            z = j;
    ship[i+17]=j/24;
    ship[i+16]=0;
        }
    }
    
    
    
    }
    
    
    }
    
    
    
    
    
}
}


if (ship[i+23]>0) {ship[i+23]-=1;}

if (ship[i+8]>0) {ship[i+8]-=2.5;}
if (ship[i+12]>0) {ship[i+12]-=5;}

if (ship[i+22]>0) {ship[i+22]-=1;}

//Torpedo reload.
if (ship[i+7]>0) {ship[i+7]-=ships[ship[i]].tor_r;}
if (ship[i+14]>0) {ship[i+14]-=ships[ship[i]].ator_r;}
if (ship[i+22]<=0&&ship[i+17]*24>=0&&ship[i+11]===2) {
    z = ship[i+17]*24;
if (ships[ship[i]].affil===19&&dist(ship[i+1],ship[i+2],ship[z+1],ship[z+2])<=300) {
    pushMatrix();
    translate(ship[i+1],ship[i+2]);
    if ((ship[i+2]-ship[z+2])<0) {
    rotate(atan((ship[i+1]-ship[z+1])/(ship[z+2]-ship[i+2]))+180);
    }
    else{
        rotate(atan((ship[i+1]-ship[z+1])/(ship[z+2]-ship[i+2])));
    }
    fill(0,255,0,100);
    triangle(0,0,-ships[ship[z]].radius,-dist(ship[i+1],ship[i+2],ship[z+1],ship[z+2]),ships[ship[z]].radius,-dist(ship[i+1],ship[i+2],ship[z+1],ship[z+2]));
    popMatrix();
                if (ship[(z)+10]>ships[ship[z]].ms*ships[ship[i]].nrgyD&&ships[ship[z]].antiBorg===false) {
                ship[(z)+10]-=2;
                }
                if (ship[(z)+10]>ships[ship[z]].ms*ships[ship[i]].nrgyD&&ships[ship[z]].antiBorg===true) {
                ship[(z)+10]-=0.5;
                }
}

}
//LOOOKY
if (ships[ship[i]].affil===19&&ship[i+22]<=0&&ship[i+17]*24>=0) {
    z=ship[i+17]*24;
    
        
        if (ship[i+11]===2) {
            
            
            if (dist(ship[i+1],ship[i+2],ship[z+1],ship[z+2])<=300&&ships[ship[z]].antiBorg===false) {
                
            assimilate = round(random(0,al));
            if (assimilate === 0) {
                sound(7);
                for (var j = ship.length-24; j>0; j-=24) {
                    if (ship[j+17]>=0) {ship[j+17]=-1;}
                }
                    
                    if (ship[z+11]===1&&chck === false) {
    
    chck = true;
    
    ship[z+11]=2;
    z = -1;
    killF++;
    
   amBS++;
   if (amBS>atOnce) {
    
     amBSa=atOnce;
    
}
else{ amBSa=amBS;}

    if (killF<ord[1].length-1) {
    ship.push(ord[1][killF],startPosFed[0],startPosFed[1],315,1,255,1,1,1,false,ships[ord[1][killF]].ms,1,1,0,0,0, 0,-1,0,  50,0,0,0,0);
    
    }
    
    
    
}
if (ship[z+11]===0&&chck === false) {
    chck = true;
    
    
    ship[z+11]=2;
    z = -1;
    
    killK++;
    
   amBS++; 
   if (amBS>atOnce) {
    
     amBSa=atOnce;
    
}
else{ amBSa=amBS;}

    if (killK<ord[0].length-1) {
    ship.push(ord[0][killK],50,50,135,1,255,1,1,1,false,ships[ord[0][killK]].ms,0,1,0,0,0, 0,-1,0,  50,0,0,0,0);
    }
    
    
    
    
}
                    
                    
             
                }
                
            }
            
            
        }
    
    
   
    
    
    
}
//ABOVE


if (round(ship[i+10])<=0&&ship[i+11]===1) {
    
    for (var l = ship.length-24; l>0; l-=24) {if (ship[l+17]>=0) {ship[l+17]=-1;}}
    sound(1);
    sound(2);
    killF++;
    e.push([],[ship[i+1],ship[i+2],0,50]);
    ship.splice(i,24);
    
    
    ship.push(ord[1][killF],startPosFed[0],startPosFed[1],315,1,255,1,1,1,false,ships[ord[1][killF]].ms,1,1,0,0,0, 0,-1,0,  50,0,0,0,0);
    
    
    
    
    
}
if (round(ship[i+10])<=0&&ship[i+11]===2) {
    
    amBS--;
    if (amBS>atOnce) {
    
     amBSa=atOnce;
    
}
else{ amBSa=amBS;}
if (amBSa>=1) {
        while (ship.length<(amBSa+3)*24) {
            
shpty = round(random(rangel,rangeg));



ship.push(shpty,round(random(50,width-50)),round(random(50,height-50)),round(random(0,359)),1,ships[shpty].minC,1,1,1,true,ships[shpty].ms,2,1,0,0,0, 0,-1,0,  50,0,round(random(0,50)),0,0);



}
}
    sound(1);
    sound(2);
    
    e.push([],[ship[i+1],ship[i+2],0,50]);
    ship.splice(i,24);
    
    i=ship.length-24;
    
    
    
    
}
if (round(ship[i+10])<=0&&ship[i+11]===0) {
    
    //Explosion
    
    sound(1);
    sound(2);
    killK++;
    e.push([],[ship[i+1],ship[i+2],0,50]);
    
    //Bye bye ship!
    ship.splice(i,24);
    
    //A Klingon ship is destroyed sir!
    
    
    //Another one? Ugh.
    ship.push(ord[0][killK],50,50,135,1,255,1,1,1,false,ships[ord[0][killK]].ms,0,1,0,0,0, 0,-1,0,  50,0,0,0,0);
    
    
    for (var l = ship.length-24; l>0; l-=24) {if (ship[l+17]>=0) {ship[l+17]=-1;}}
    
    
}

if (ships[ship[i]].affil===19&&ship[i+22]<=0) {
    
   /** 
    for (var j = ship.length-24; j>0; j-=24) {
    
    if (ship[j+11]!==ship[i+11]&&ships[ship[j]].affil!==19&&dist(ship[i+1],ship[i+2],ship[j+1],ship[j+2])<=200) {
    
    
    
    assimilate=round(random(100,500));
    if (assimilate===500) {
        ship[j+17]=-1; ship[i+17]=-1;
        if (ship[j+11]===1) {
    
    for (var l = ship.length-24; l>0; l-=24) {if (ship[l+17]===i/24) {ship[l+17]=-1;}}
    sound(1);
    sound(2);
    
    
    killF++;
    
   amBS++; 
    
    ship.push(ord[1][killF],startPosFed[0],startPosFed[1],315,1,255,1,1,1,false,ships[ord[1][killF]].ms,1,1,0,0,0, 0,-1,0,  50,0,0,0,0);
    
    
    
    
    
}

if (ship[j+11]===0) {
    
    //Explosion
    for (var l = ship.length-24; l>0; l-=24) {if (ship[l+17]===i/24) {ship[l+17]=-1;}}
    sound(1);
    sound(2);
    killK++;
    
   amBS++;
    
    
    //A Klingon ship is destroyed sir!
    
    
    //Another one? Ugh.
    ship.push(ord[0][killK],50,50,135,1,255,1,1,1,false,ships[ord[0][killK]].ms,0,1,0,0,0, 0,-1,0,  50,0,0,0,0);
    
    
    
    
    
}
        if (ship[j+11]<=1) {
    ship[j+11]=ship[i+11];
    
        }
        else{GSEA+=0.5;ship[j+10]=0;}
    }
    ship[j+10]-=0.25;
    }
    
    
    }
    **/
    
    
    
}

{

//Bouncing of the "walls".
if (ship[i+1]>startPosFed[0]+50-ships[ship[i]].radius) {
        
        ship[i+1]=startPosFed[0]+50-ships[ship[i]].radius;
        ship[i+3] = 360 - ship[i+3];
        er=ship[i+3];
    }
 if (ship[i+1]<0+ships[ship[i]].radius) {
        
        ship[i+1]=0+ships[ship[i]].radius;
        ship[i+3] = 360 - ship[i+3];
        er=ship[i+3];
    }   
    if (ship[i+2] < 0+ships[ship[i]].radius) {
        ship[i+2] = 0+ships[ship[i]].radius;
        ship[i+3] = (ship[i+3] < 180 ? 180 : 540) - ship[i+3];
        er=ship[i+3];
        
        
    }
if (ship[i+2] > startPosFed[1]+50-ships[ship[i]].radius) {
        ship[i+2] = startPosFed[1]+50-ships[ship[i]].radius;
        ship[i+3] = (ship[i+3] < 180 ? 180 : 540) - ship[i+3];
        er=ship[i+3];
        
    }


//Shields regenerate if they are lower than the max shield of the ship and if the ship is not cloaked.
if (ship[i+9]===false&&ship[i+10]<ships[ship[i]].ms&&ships[ship[i]].phsrX.length<=0||ship[i+9]===false&&ship[i+10]<ships[ship[i]].ms&&ships[ship[i]].disX.length<=0) {
    
    ship[i+10] += ships[ship[i]].sr;
    
    
    
    
    
}

if (ship[i+9]===false&&ship[i+10]<ships[ship[i]].ms&&ships[ship[i]].phsrX.length>0&&ship[i+10]<30&&ship[i+9]===false||ship[i+9]===false&&ship[i+10]<ships[ship[i]].ms&&ships[ship[i]].disX.length>0&&ship[i+10]<30&&ship[i+9]===false) {
    
    ship[i+10] += ships[ship[i]].sr;
    
    
    
    
    
}

if (ship[i+9]===true&&ship[i+5]>0&&ships[ship[i]].canC===true) {ship[i+5]-=6;}
if (ship[i+9]===false&&ship[i+5]<255&&ships[ship[i]].canC===true) {ship[i+5]+=9;}
//Makes bigger numbers scarce.
if (ship[i+3]<0) {ship[i+3]+=360;}
if (ship[i+3]>=360) {ship[i+3]-=360;}

}
}
if (ship[i+5]>=1&&ship[i+11]===2||ship[i+5]>=1&&ship[i+11]===3) {
//Makes ship visible.
ships[ship[i]].looks(ship[i+1],ship[i+2],ship[i+3],ship[i+4],255);

fill(0,0,0,255-ship[i+5]);
ellipse(ship[i+1],ship[i+2],5+(ships[ship[i]].radius*2),5+(ships[ship[i]].radius*2));


}
if (ship[i+11]===1||ship[i+11]===0) {
//Makes ship visible.
ships[ship[i]].looks(ship[i+1],ship[i+2],ship[i+3],ship[i+4],255);

fill(0,0,0,(255/2)-(ship[i+5]));
ellipse(ship[i+1],ship[i+2],5+(ships[ship[i]].radius*2),5+(ships[ship[i]].radius*2));


}
//Shields.
if (ship[i]<=ships.length-3) {
textAlign(LEFT,BOTTOM);
textSize(9);
fill(0,255,255,ship[i+5]);
text(""+round(ship[i+10]),ship[i+1]-20,ship[i+2]-(ships[ship[i]].radius+5));
}

}




};








//Battle or win page? I will add a menu later.
var page = 0;

//Who won?
var won = 0;


//Game things.
draw = function() {
   
    frameRate(40);
    if (killK>=ord[0].length-1&&killF>=ord[1].length-1&&page===0||amBS<=1&&page===0) {page = 1; jw=true;}
    
    //Wonderful background.
    background(0);
    
    //Battle
    if (page === 0) {
        
        
        
        if (amBS>atOnce) {
    
     amBSa=atOnce;
    
}
else{ amBSa=amBS;}
if (amBSa>=1) {
    
        while (ship.length<(amBSa+3)*24) {
            
shpty = round(random(rangel,rangeg));



ship.push(shpty,round(random(50,width-50)),round(random(50,height-50)),round(random(0,359)),1,ships[shpty].minC,1,1,1,true,ships[shpty].ms,2,1,0,0,0, 0,-1,0,  50,0,round(random(0,50)),0,0);



}
}
        
    if (killK<ord[0].length-1&&amBS>0||killF<ord[1].length-1&&amBS>0) {
    int();
    
    
    
    } 
    
    }
    
    //Makes the things run.
    torp();
    
    disr();
    
    phs();
    
   
    
    
    ex();
    
    fill(0,255,255);
    text(""+(killK+1)+"   "+(killF+1),50,50);
    //Win page
    if (page === 1){
        if (amBS>1) {
            won = -1;
        }
         else{won = 1;}
         
         if (jw===true) {tug_o_war+=won*25;jw=false;}
         
        //Resetting the variables.
        
 
        textAlign(CENTER,CENTER);
        textSize(width/40);
        if (won===-1) {
            fill(0, 255, 100);
            text("The AI's won.\n\nPress the spacebar to play again.",width/2,height/2);
        }
        if (won===1) {
            fill(220,220,220);
            text("The human players won!\n\nPress the spacebar to play again.",width/2,height/2);
        }
        
        fill(0,255,255);
        rect(width/2-100,height/2+100,tug_o_war,20);
        fill(200,0,0);
        rect(width/2-100+tug_o_war,height/2+100,(200-tug_o_war),20);
        //ship = [];
        if (keys[32]) {
            
            
            page = 0;
        ord = [[],[]];
e = [];


while (ord[1].length<GSEA) {
if (GameMode===2) {
ord[0].push(round(random(rangelp,rangegp)));
}
ord[1].push(round(random(rangelp,rangegp)));

}


ord[0].push(ships.length-2);
ord[1].push(ships.length-1);
        killK = 0;
 killF = 0;

 
 torps = [0,0,0,0,0,0];
 dsrpt = [0,0,0,0,0,0,0];
 phsr = [0,0,0,0,0,0,0];
         ship = [0,50,50,135,1,255,1,1,1,false,0,0,0,0,0,0, 0,-1,0,  50,0,0,0,0,     ord[0][killK],50,50,135,1,255,1,1,1,false,ships[ord[0][killK]].ms,0,1,0,0,0, 0,-1,0,  50,0,0,0,0,     ord[1][killF],startPosFed[0],startPosFed[1],315,1,255,1,1,1,false,ships[ord[1][killF]].ms,1,1,0,0,0, 0,-1,0,  50,0,0,0,0];


amBS = Total_Amount_Of_Bad_Ships;
if (amBS>5) {
    
     amBSa=5;
    
}
else{ amBSa=amBS;}

        
        }
    }
    
    
    if (keys[80]&&page===0) {pause=true;}
    if (keys[79]&&page===0) {pause=false;}
   if (keys[189]&&volum>0) {volum-=0.01;}
   if (keys[187]&&volum<1) {volum+=0.01;}
   
   
};



