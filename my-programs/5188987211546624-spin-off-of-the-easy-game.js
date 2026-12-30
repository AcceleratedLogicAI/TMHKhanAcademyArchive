/**
* Please subscribe here to see more:
* https://www.khanacademy.org/computer-programming/subscribe-to-jausher/5031918582956032
* 
* 
* @CREDITS
* Thank you so much gamechief for teaching me how to make games! :)
* Also thank you so much An03m0us for inserting the logo! :)
* Thank you Tegoon for making the portal work
* Logo made by Chester Banks

**/


textAlign(CENTER, CENTER);
textFont(createFont('Avenir Bold'));

var scene = 'Logo';


var winstate=false;
var level=0;
var sx=0;



var logo;
var Logo = function(){
this.DARK = true;
this.timer = 90;
this.y1 = 400;
this.y2 = 400;
this.y3 = 400;
this.trans = 255;

this.Leak = function(){
this.angle = random(360);
this.out = 0;
this.a = random(200);
this.hue = random(255);
this.sz = random(20);
};
this.Leak.prototype.draw = function() {
pushStyle();
pushMatrix();
translate(200, 200);
colorMode(HSB);
noStroke();
if(logo.DARK){
fill(255, 0, 255, 10);
} else {
fill(0, 0, 0, 10);
}
ellipse(sin(this.a+frameCount*this.sz)*5 + sin(this.angle) * this.out, sin(this.a+frameCount*this.sz)*5 + cos(this.angle) * this.out, this.sz * 2, this.sz * 2);
fill(this.hue, 255, 150);
ellipse(sin(this.a+frameCount*this.sz)*5 + sin(this.angle) * this.out, sin(this.a+frameCount*this.sz)*5 + cos(this.angle) * this.out, this.sz, this.sz);
popMatrix();
popStyle();

this.out += this.sz / 5;
};
this.Leaks = [];

background(0);
};
Logo.prototype.draw = function() {
colorMode(RGB);

noStroke();
if(this.DARK){
fill(0, 0, 0, frameCount < 10 ? 255 : 10);
} else {
fill(255, 255, 255, frameCount < 10 ? 255 : 10);
}
rect(0, 0, width, height);

this.Leaks.push(new this.Leak());

for(var i in this.Leaks){
this.Leaks[i].draw();
if(this.Leaks[i].out > 350){
this.Leaks.splice(i, 1);
i --;
}
}

fill(255, 255, 255);
rect(72, 178 - this.y1, 250, 50, 5);
fill(25);
textSize(50);
text('JAUSHER', 200, 200 - this.y2);
fill(255);
textSize(36);
text('p r e s e n t s', 200, 236 - this.y3);

noStroke();
fill(255, 255, 255, 255 - this.trans);
rect(0, 0, width, height);

this.timer --;
if(this.timer < 0){
this.y1 /= 1.1;
}
if(this.y1 < 50){
this.y2 /= 1.1;
}
if(this.y2 < 50){
this.y3 /= 1.1;
}
if(this.y3 < 0.0001){
this.trans /= 1.1;
}
if(this.trans < 1){
scene = 'Game';
}
};
logo = new Logo();

draw = function() {
if(scene === 'Logo'){
logo.draw();
}
if(scene === 'Game'){
var spx=20;
var spy=360;
var px = spx;
var py = spy;
var gravity = 0;
var canJump = false;
var input = [];
keyPressed = function(){input[keyCode] = true;};
keyReleased = function(){input[keyCode] = false;};
var block = function(x, y){
fill(100);
rect(x, y, 20, 20);
if(px+20>x&&px+20<x+5&&py+19>y&&py<y+19){px = x-20;}
if(px>x+15&&px<x+20&&py+19>y&&py<y+19){px = x+20;}
if(py+20>y&&py+20<y+5&&px+20>x&&px<x+20){py = y-20; canJump = true; gravity = 0;}
if(py<y+20&&py>y+15&&px+20>x&&px<x+20){py = y+20; gravity = 1;}
};
var lava = function(x, y){
fill(255, 0, 0);
rect(x, y, 20, 20);
if(px+20>x&&px<x+20&&py+20>y&&py<y+20){px = spx; py = spy;}
};

var portal = function(x, y){
fill(0, 255, 247);
rect(x, y, 20, 20);//the basic block
if(px+20>x && px<x+20 && py+20>y && py+20<y+3){
winstate = true;
}if(px+20>x && px<x+20 && py<y+20 && py>y+17){
winstate = true;
}if(px+20>x && px+20<x+3 && py+20>y && py<y+20){
winstate = true;
}if(px<x+20 && px>x+17 && py+20>y && py<y+20){
winstate = true;
}
if (winstate){
winstate=false;
level++;
px=spx;
py=spy;
}
};

var trampoline = function(x,y){
fill(100, 0, 255);
rect(x, y, 20, 20);
if(px+20>x&&px+20<x+5&&py+19>y&&py<y+19){px = x-20;}
if(px>x+15&&px<x+20&&py+19>y&&py<y+19){px = x+20;}
if(py+20>y&&py+20<y+5&&px+20>x&&px<x+20){py = y-20; gravity = -6;}
if(py<y+20&&py>y+15&&px+20>x&&px<x+20){py = y+20; gravity = 1;}
};
draw = function() {

background(0);
fill(24, 115, 184);
rect(px, py, 20, 20);
if(input[UP]&&canJump){gravity = -4;}
canJump = false;
if(input[LEFT]){px -= 2;}
if(input[RIGHT]){px += 2;}
switch (level) {
case 0: 
block(147, 339);
block(190, 300);
block(240, 256);
block(300, 200);
portal(341, 149);
for(var i = 0; i < 64; i +=20){block(i, 380);
}

for(var i = 147; i < 391; i +=17){lava(i, 376);
}


lava(80, 378);
lava(100, 378);
break;
case 1:
for(var i = 0; i < 50; i +=20){block(i, 380);
}
for(var i = 0; i < 64; i +=20){block(300+i, 280);
}

block(225,268);
lava(225,255);
block(70,357);
lava(70,344);
block(101,315);
block(145,291);
lava(145,277);
block(181,244);
block(206,161);
lava(206,153);
block(258,211);
block(158,134);
lava(110,110);
block(65,77);
portal(30,30);



for(var i = 0; i < 322; i +=20){lava(60+i, 380);
}
break;
case 2:

block(20,384);
for(var i = 0; i < 349; i +=20){lava(40+i, 384);
}
lava(0,384);
block(-8,322);
trampoline(77,160);
block(-4,240);
block(193,159);




portal(351,130);
break;
case 3:
px=900;
py=900;
fill(255);
text("Congratulations!\nYou won the game!",200,200);

}




py += gravity;
gravity += 0.1;
gravity = constrain(gravity, -Infinity, 6);
};
}
};

