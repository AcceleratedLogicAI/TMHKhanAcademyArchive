/**may 15 - 5:00 - 2018*//*
    
Welcome to TANK ATTACK! a large collaboration between Xenon, Xacer, and
Supersonic, this game has over 20 different troops you can place, and
over 2000 lines of code! =D we hope you enjoy your time playing! =]

I also just want to thank Xacer and Supersonic for helping so much with
this, It was my very first collab, with 2 of my closest KA friends, and it
was such a good experience. working with you guys was so awesome, and I
hope we can do it again someday. =]

[LOG]:
May 15 - release
May 16 - 200 votes! =)
May 17 - 300 votes! =}
may 18 - 400 votes! =D
may 19 - 430 votes! =P
may 20 - 460 votes! =J
may 21 - 500 votes! =] woo-hoo
may 22 - 514 votes! =Y
may 23 - 525 votes! =0
june 8 - 544 votes lol
june 19 - 548 votes heh maybe we'll get 550.
june 26 - 553 votes boi
july 21 - 561 votes hehehe
august 8 - 564 votes 
august 15 - 566 votes will it stahp?
august 27 - 575 I guess not huh. I wonder if It'll ever reach 600
september 3 - 583 welp
september 12 - 590 its not stopping is it.
september 20 - 601 yey nother 100.
october 6 - 612 up up and up
october 14 - 622 wow I wonder if It'll reach 750 one day
november 2 - dango 656 looks like programs will always keep getting votes
november 25 - whoo 684 looks like 700 is coming up...?
december 1 -  697 sooo close to 700!
december 6 - yuss 703
*//**

BAISINS! buy the new baisins breakfast cereal, made with 100% organic
sawdust. 
(disclaimer: baisins contains no breakfast, or cereal. may contain traces
of spoiled cheese. do not consume.)
*/ 





var enemySpawn = "constant";//set the first value to the type of unit, the second value to the unit id# and the third to the quantity of units.
//set the entire variable to "constant" for a constant stream of enemies.
/**

Click How for now :P

things to change-

too hard at the beginning, too easy at the end.

**/

var scene = "home";//scene variable

/** MENU SCREEEEEEN**/


var buttonPause = 0;
var trans = -100;

var orange1 = color(245, 245, 245);
var orange2 = color(56, 39, 7); // these colors are for easy refrence, so that colors can be exactly the same. ;)

var particles = []; //particle array

var Particle = function(x, y, s, o, t){
    this.x = x;
    this.y = y;
    this.o = 255;
    this.t = random(-100, 100);
    this.xv = random(-1, 1);
    this.yv = random(-1, 1);
    this.c = [0,0,0];

};

Particle.prototype.display = function() {
    pushMatrix();

    translate(this.x, this.y);
    rotate(this.t);

    noStroke();
    fill(this.c[0],this.c[1],this.c[2],this.o);
    rect(-5, -5, 5, 5, 20);
    
    popMatrix();

    this.t += 1;
    this.o -= 5;
    
    this.x += this.xv;
    this.y += this.yv;
};

Particle.prototype.dead = function(){
    if(this.o < 0){
        return true;
    }
};

var things = [];

var Thing = function(x,y) {
   
   this.x = x;
   this.y = y;
   
   this.xx = random(-1,1);
   this.yy = random(-1,1);
   
   this.s = random(5,25);

   this.c = [0,0,0];
   this.o = 0;
   
   this.r = random(-200,200);
   
   this.t = 0;
   
    this.shape = [rect,ellipse];
    this.shapeR = random(-1,1);
    this.shapeFloor = ceil(this.shapeR); //just to be savage I didn't use floor. :P
   
};

Thing.prototype.draw = function() {
    pushMatrix();
    
    translate(this.x,this.y);
    rotate(this.r);
    
    noStroke();
    fill(this.c[0],this.c[1],this.c[2],this.o);
    this.shape[this.shapeFloor](0,0,this.s,this.s);
    
    popMatrix();
    
    this.r+=random(1);
    this.o++;
    this.t++;
    
    this.x+=this.xx;
    this.y+=this.yy;
    
    if(this.t > 100) {
    this.o-=2;
}
    
};

Thing.prototype.dead = function() {
    if(this.o < 0) {
    return true; //savagery
    }
};

var buttonz = {};
var arcVertex = function(x,y,s,st,sp) {
    for(var i = min(st,sp); i < max(st,sp); i ++) {
        vertex(cos(i) * s/2 + x, sin(i) * s/2 + y);
    }
};
var button = function(x,y,s,textsize,tex,nextScene) {
    var name = x + " " + y + " " + s + " " + tex + " " + nextScene;
    if(!buttonz[name]) {buttonz[name] = {ang: 90};}
    rectMode(CENTER);
    noFill();
    strokeWeight(5);
    stroke(orange1);
    ellipse(x,y,s,s);
    textAlign(CENTER,CENTER);
    textSize(textsize);
    textFont(createFont("arial black"));
    fill(orange2);
    text(tex,x,y);
    
    var xx = cos(buttonz[name].ang) * s/2 + x;
    var yy = sin(buttonz[name].ang) * s/2 + y;
    var x2 = -cos(buttonz[name].ang) * s/2 + x;
    fill(0,0,0,map(buttonz[name].ang,-90,90,0,250));
    beginShape();
    vertex(xx,yy);
    vertex(x2,yy);
    arcVertex(x,y,s,buttonz[name].ang,180-buttonz[name].ang);
    endShape();
    if (dist(mouseX, mouseY, x, y) <= s / 2) {
        cursor(HAND);
        buttonz[name].ang += (-90 - buttonz[name].ang)/20;
        if(mouseIsPressed && buttonz[name].ang < 0) {
            buttonPause = 30;
            trans = 250;
            scene = nextScene; 
            buttonz[name].ang = 90;
        }
    } else {
        buttonz[name].ang += (90 - buttonz[name].ang)/20;
    }

rectMode(CORNER);

};

var transition = function() {
    rectMode(CENTER);
    noStroke();
    fill(0,0,0,trans+50);
    rect(300,250,800,800);
    trans-=10;
};

var callParticles = function() {
     for(var i = particles.length - 1; i > 0; i--){
           var particle = particles[i];
           particle.display();
           
           if(particle.dead() || particle.x > 600 || particle.x < 0 || particle.y > 600 || particle.y < 0){
               particles.splice(i,1);
            }
        }
    
};

var TAbackground = function(){
    noStroke();
    textAlign(CENTER,CENTER);
    textFont(createFont(" Bold"));
    background(250, 250, 250);
    fill(255, 255, 255);
    quad(100,0,200,0,500,500,400,500);
    quad(240,0,220,0,520,500,540,500);
    var screw = function(x,y,r){
        pushMatrix();
        translate(x,y);
        rotate(r);
        fill(214, 214, 214);
        ellipse(0,0,25,25);
        fill(184, 184, 184);
        rectMode(CENTER);
        rect(0,0,14,4);
        rect(0,0,4,14);
        rectMode(CORNER);
        popMatrix();
    };
    screw(20,20);
    screw(20,480);
    screw(580,480);
    screw(580,20);
};

/** PREDONE STUFF**/

// Where the home bases are
var homebases = {
    0: {x: 50, y: 275, hp: 10000},
    1: {x: 550, y: 275, hp: 10000}
};
{
var coins = 100;
}
// Array shuffling (for the wall thing, and cuz why not)
Array.prototype.shuffle = function() {
    var currentIndex = this.length;
    while(currentIndex !== 0) {
        var ran = ~~random(currentIndex);
        currentIndex --;
        var temp = this[currentIndex];
        this[currentIndex] = this[ran];
        this[ran] = temp;
    }
};
// The background colors
var backColor = color(240, 240, 240);
// {
textAlign(CENTER, CENTER);

var tankz = [], Mine;

var goodColor = color(113, 179, 0);
var badColor = color(255, 111, 0);

/*
The current selection for placement
*/
var selection = {
    id: 2,
    cat: "None" // None means no placement
};
/*
mouseIsReleased function to see if user releases the mouse
*/
var clickTimer = 0;
var mouseIsReleased = function() {
    clickTimer = mouseIsPressed ? 1: (clickTimer - 1);
    return clickTimer >= 0 && !mouseIsPressed;
};
/*
The information of each of the stuffs
*/
var tank_info = {
    // The health of each tank
    hp: "150 250 150 300 350 500 750 2500".split(" "),
    // Speed of tank
    sp: "0.7 0.5 1.5 0.5 2.5 0.4 0.75 0.3".split(" "),
    // Damage of each tank
    da: "10 20 10 25 15 50 2 150".split(" "),
    // Reload time of each tank
    re: "50 75 25 100 30 150 0.1 150".split(" "),
    // Accuracy of each tank (spread)
    ac: "0 0 0 0 0 0 10 0".split(" "),
    // Range of each tower
    ra: "150 150 150 175 200 425 200 250".split(" "),
    // Bullet speed
    bs: "5 4 6 5 7 9 4 5".split(" "),
    // Bullet size
    bz: "10 10 7 15 10 15 20 20".split(" "),
    // Cost of each tower
    co: "50 100 100 200 300 500 500 1000".split(" "),
};
var turret_info = {
    //turret's starting health
    hp: "250 500 500 1000 1500".split(" "),
    // Damage of each turret
    da: "10 25 35 1 75".split(" "),
    // Reload time of each turret
    re: "50 75 50 1 50".split(" "),
    // Accuracy of each turret (spread)
    ac: "0 0 0 15 0".split(" "),
    // Range of each turret
    ra: "200 250 300 300 300".split(" "),
    // Bullet speed
    bs: "5 4 6 10 7".split(" "),
    // Bullet size
    bz: "10 10 7 15 10".split(" "),
    // Cost of each turret
    co: "100 150 300 1000 1500".split(" "),

};
var drone_info = {
    //turret's starting health
    hp: "150 250 500".split(" "),
    sp: "2 1 0.5".split(" "),
    // Damage of each turret
    da: "15 50 50".split(" "),
    // Reload time of each turret
    re: "25 50 50".split(" "),
    // Accuracy of each turret (spread)
    ac: "5 0 0".split(" "),
    // Range of each turret
    ra: "200 250 300".split(" "),
    // Bullet speed
    bs: "10 10 12".split(" "),
    // Bullet size
    bz: "12 15 20".split(" "),
    // Cost of each turret
    co: "200 300 1000".split(" "),

};

var mine_info = {
    da: "250 500".split(" "),
    co: "250 500".split(" "),
};
var wall_info = {
    // Health
    hp: "3000 4500 5175 5175 7000".split(" "),
    // Bounce back
    bo: "5 5 5 5 20".split(" "),
    // Damage
    da: "0 1 1 1 10".split(" "),
    //cost
    co: "250 300 450 500 750".split(" "),
    //mortarColor(for cracks)
    mc: [color(77, 77, 77),color(105, 173, 16),color(209, 209, 209),color(77, 77, 77),color(51, 51, 51)],
};

// Infomation recall function
var information = {
    // Get object of info for a specific tank
    getTank: function(id) {
        var info = {};
        // Loops through each attribute and adds it to end result
        for(var attr in tank_info) {
            info[attr] = ceil(tank_info[attr][id]);
        }
        return info;
    },
    getTurret: function(id) {
        var info = {};
        // Loops through each attribute and adds it to end result
        for(var attr in turret_info) {
            info[attr] = ceil(turret_info[attr][id]);
        }
        return info;
    },
    getDrone: function(id) {
        var info = {};
        // Loops through each attribute and adds it to end result
        for(var attr in drone_info) {
            info[attr] = ceil(drone_info[attr][id]);
        }
        return info;
    },
    getMine: function(id) {
        var info = {};
        // Loops through each attribute and adds it to end result
        for(var attr in mine_info) {
            info[attr] = ceil(mine_info[attr][id]);
        }
        return info;
    },
    getWall: function(id) {
        var info = {};
        for(var i in wall_info) {
            info[i] = ceil(wall_info[i][id]);
        }
        return info;
    },
};

// }

/** GRAPHICS **/
// {

/*
x: x position
y: y position
r: rotation
t: which one
tc: color, optional
tc defaults to color(112, 186, 0)
*/
// unit graphics{
var tankG = function(x,y,r,t,tc){
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    tc = tc || color(112, 186, 0);
    switch(t){
        case 0:
            fill(92, 92, 92);
            rect(0,0,40,30,10);
            fill(105, 105, 105);
            rect(2,-3,34,24,11);
            fill(red(tc)-50, green(tc)-50, blue(tc)-50);
            rect(0,17,34,7.5,5);
            rect(0,-17,34,7.5,5);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,30,30);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(1,-2,25,25);
            rect(19,0,30,10);
            fill(red(tc)-20,green(tc)-20,blue(tc)-20);
            rect(31,0,5,12,5);
        break;
        case 1:
            fill(red(tc)-50, green(tc)-50, blue(tc)-50);
            rect(0,0,40,30,10);
            fill(red(tc)-70,green(tc)-70,blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(69, 69, 69);
            ellipse(0,0,35,30);
            fill(82, 82, 82);
            ellipse(1,-2,30,25);
            rect(19,0,30,10);
            fill(74, 74, 74);
            rect(31,0,10,15,3);
        break; 
        case 2:
            fill(92, 92, 92);
            rect(0,0,40,30,10);
            fill(105, 105, 105);
            rect(2,-3,34,24,11);
            fill(red(tc)-50, green(tc)-50, blue(tc)-50);
            rect(0,15,34,7,5);
            rect(0,-15,34,7,5);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,35,25);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(1,-2,30,20);
            rect(19,0,30,10);
            fill(red(tc)-20,green(tc)-20,blue(tc)-20);
            rect(31,0,5,12,5);
            fill(94, 94, 94);
            rect(0,0,10,2);
        break;
        case 3:
            fill(92, 92, 92);
            rect(0,0,40,30,10);
            fill(105, 105, 105);
            rect(2,-3,34,24,11);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(red(tc)-50,green(tc)-50,blue(tc)-50);
            ellipse(0,0,35,35);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(1,-2,30,30);
            rect(19,0,30,10);
            fill(red(tc)-40,green(tc)-40,blue(tc)-40);
            rect(31,0,10,15,3);
            fill(92, 92, 92);
            arc(5,-5,30,25,-90,0);
            arc(5,5,30,25,0,90);
            arc(-5,5,30,25,90,180);
            arc(-5,-5,30,25,180,270);
            
        break; 
        case 4:
            fill(92, 92, 92);
            rect(-4,0,36,30,10);
            fill(105, 105, 105);
            rect(2,-3,34,24,11);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(red(tc)-50,green(tc)-50,blue(tc)-50);
            ellipse(0,0,35,35);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(1,-2,30,30);
            rect(19,0,30,10);
            fill(red(tc)-40,green(tc)-40,blue(tc)-40);
            rect(31,0,10,15,3);
            fill(163, 163, 163);
            arc(5,-2,30,32,-114,0);
            arc(5,2,30,32,0,114);
            fill(194, 194, 194);
            arc(0,0,35,35,114,180);
            arc(0,0,35,35,180,246);
            
        break; 
        case 5:
            fill(92, 92, 92);
            rect(-4,0,36,30,10);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(red(tc)-20,green(tc)-20,blue(tc)-20);
            ellipse(0,0,30,30);
            rect(19,0,30,10);
            fill(red(tc)-40,green(tc)-40,blue(tc)-40);
            rect(31,0,10,15,3);
            fill(89, 89, 89);
            arc(5,-2,34,34,-120,0);
            arc(5,2,34,34,0,120);
            arc(1,0,37,37,120,180);
            arc(1,0,37,37,180,240);
            
        break; 
        case 6:
            fill(92, 92, 92);
            rect(-4,0,36,30,10);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(red(tc)+50,green(tc)+50,blue(tc)+50);
            ellipse(0,0,30,30);
            rect(19,0,30,10);
            fill(102, 102, 102);
            rect(29,0,15,15,3);
            fill(89, 89, 89,150);
            arc(5,-2,34,34,-120,0);
            arc(5,2,34,34,0,120);
            arc(1,0,37,37,120,180);
            arc(1,0,37,37,180,240);
            fill(red(tc)+50,green(tc)+50,blue(tc)+50);
            ellipse(29,0.34,7,7);
            
        break; 
        case 7:
            fill(92, 92, 92);
            rect(0,0,75,50,15);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,30,60,15,50);
            rect(0,-30,60,15,50);
            fill(102, 102, 102);
            rect(43,0,50,20);
            fill(94, 94, 94);
            rect(69,0,5,22,5);
            fill(red(tc)-40, green(tc)-40, blue(tc)-40);
            ellipse(0,0,60,60);
            fill(red(tc)-20, green(tc)-20, blue(tc)-20);
            ellipse(3,-3,50,50);
            rect(36,0,30,30);
            fill(red(tc)-30, green(tc)-30, blue(tc)-30);
            rect(50,0,5,33,5);
            fill(94, 94, 94);
            ellipse(5,-10,20,15);
            ellipse(5,10,20,15);
            rect(47,0,3,20,50);
            rect(37,0,3,20,50);
            rect(27,0,3,20,50);
            fill(0, 0, 0,50);
            ellipse(7,-10,25,20);
            ellipse(8,10,25,20);
            fill(red(tc)-20, green(tc)-20, blue(tc)-20);
            ellipse(-7,0,18,36);
        break; 
    }
    popMatrix();
    rectMode(CORNER);
};
var droneG = function(x,y,r,t,tc){
    tc = tc || color(112, 186, 0);
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    switch(t){
        case 0:
            stroke(red(tc)-50,green(tc)-50,blue(tc)-50);
            strokeWeight(4);
            line(-20,-20,20,20);
            line(20,-20,-20,20);
            noStroke();
            fill(92, 92, 92);
            rect(0,0,40,20,10);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,30,30);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(1,-2,25,25);
            fill(0, 0, 0);
            stroke(189, 189, 189);
            strokeWeight(2);
            ellipse(0,0,15,15);
            noStroke();
            fill(255, 255, 255,30);
            ellipse(1,-1,10,10);
            ellipse(2,-2,5,5);
            fill(97, 97, 97);
            ellipse(-20,-20,7,7);
            ellipse(20,-20,7,7);
            ellipse(-20,20,7,7);
            ellipse(20,20,7,7);
            fill(255, 255, 255,100+random(0,50));
            ellipse(-20,-20,20,20);
            ellipse(20,-20,20,20);
            ellipse(-20,20,20,20);
            ellipse(20,20,20,20);
        break;
        case 1:
            stroke(red(tc)-50,green(tc)-50,blue(tc)-50);
            strokeWeight(4);
            line(-20,-20,20,20);
            line(20,-20,-20,20);
            noStroke();
            fill(92, 92, 92);
            rect(0,0,40,20,10);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,30,30);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(1,-2,25,25);
            fill(0, 0, 0);
            stroke(189, 189, 189);
            strokeWeight(2);
            ellipse(0,0,15,15);
            noStroke();
            fill(255, 255, 255,30);
            ellipse(1,-1,10,10);
            ellipse(2,-2,5,5);
            fill(97, 97, 97);
            ellipse(-20,-20,7,7);
            ellipse(20,-20,7,7);
            ellipse(-20,20,7,7);
            ellipse(20,20,7,7);
            fill(255, 255, 255,100+random(0,50));
            ellipse(-20,-20,20,20);
            ellipse(20,-20,20,20);
            ellipse(-20,20,20,20);
            ellipse(20,20,20,20);
            fill(255, 255, 255);
            ellipse(0,0,2,2);
            rotate(frameCount*5);
            fill(61, 61, 61);
            rect(0,0,60,5,50);
            rect(0,0,5,60,50);
        break; 
        case 2:
            fill(79, 79, 79);
            rect(-11,0,80,15,5);
            rect(-22,0,80,5,5);
            fill(red(tc)-45,green(tc)-45,blue(tc)-45);
            ellipse(0,0,85,55);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(4,-4,70,45);
            fill(66, 66, 66);
            ellipse(0,0,30,30);
            rect(0,-28,20,10,5);
            rect(0,28,20,10,5);
            rect(-10,-35,20,5,5);
            rect(-10,35,20,5,5);
            fill(255, 255, 255,150+random(0,50));
            ellipse(-20,-35,5,15);
            ellipse(-20,35,5,15);
            ellipse(-60,0,10,20);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rotate(frameCount);
            rect(0,0,20,5);
        break;
    }
    popMatrix();
    rectMode(CORNER);
};
var turretG = function(x,y,r,t,tc){
    tc = tc || color(112, 186, 0);
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    switch(t){
        case 0:
            fill(82, 82, 82);
            ellipse(0,0,50,50);
            fill(115, 115, 115);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(158, 158, 158);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,35,35);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(2,-2,30,30);
            rect(19,0,30,10);
            fill(red(tc)-20,green(tc)-20,blue(tc)-20);
            rect(31,0,5,12,5);
        break;
        case 1:
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,50,50);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(red(tc)+10,green(tc)+10,blue(tc)+10);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(48, 48, 48);
            ellipse(0,0,35,35);
            fill(64, 64, 64);
            ellipse(2,-2,30,30);
            rect(19,0,30,10);
            fill(56, 56, 56);
            rect(31,0,5,12,5);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,15,15);
            fill(54, 54, 54);
            rotate(45);
            rect(0,0,2,10);
            rect(0,0,10,2);
        break; 
        case 2:
            fill(61, 61, 61);
            ellipse(0,0,50,50);
            fill(112, 112, 112);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(168, 168, 168);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(163, 163, 163);
            ellipse(0,0,35,35);
            fill(186, 186, 186);
            ellipse(2,-2,30,30);
            rect(19,0,40,10);
            fill(145, 145, 145);
            rect(37,0,5,12,5);
            rect(29,0,5,12,5);
            rect(21,0,5,12,5);
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,15,15);
            fill(204, 204, 204);
            rect(0,0,2,10);
            rect(0,0,10,2);
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,4,4);
        break;
        case 3:
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,50,50);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(red(tc)+10,green(tc)+10,blue(tc)+10);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(48, 48, 48);
            ellipse(0,0,35,35);
            fill(64, 64, 64);
            ellipse(2,-2,30,30);
            rect(19,0,30,10);
            fill(56, 56, 56);
            rect(31,0,5,12,5);
            fill(red(tc)+60,green(tc)+60,blue(tc)+60);
            scale(-0.6);
            rotate(frameCount*5);
            beginShape();
            vertex(-10,3);
            vertex(3,-23);
            vertex(-1,-3);
            vertex(10,-3);
            vertex(-3,23);
            vertex(1,3);
            endShape();
        break; 
        case 4:
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,50,50);
            fill(56, 56, 56);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(red(tc)+50,green(tc)+50,blue(tc)+50);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(48, 48, 48);
            ellipse(0,0,35,35);
            fill(64, 64, 64);
            ellipse(2,-2,30,30);
            rect(19,0,30,10);
            fill(56, 56, 56);
            rect(31,0,5,12,5);
            fill(red(tc)+60,green(tc)+60,blue(tc)+60);
            rotate(0);
            fill(red(tc)+random(0,40),green(tc)+random(0,40),blue(tc)+random(0,40));
            ellipse(0,0,25,25);
            fill(255, 255, 255,50);
            ellipse(2,-2,20,20);
            ellipse(5,-5,10,10);
        break; 
    }
    popMatrix();
    rectMode(CORNER);
};
var wallG = function(x,y,r,t,tc){
    tc = tc || color(112, 186, 0);
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    switch(t){
        case 0:
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,-13,50,25);
            rect(0,0,50,50);
            fill(red(tc)-50,green(tc)-50,blue(tc)-50);
            rect(4,-13,5,25);
            rect(0,-5,50,5);
            rect(0,18,50,5);
            stroke(77, 77, 77);
            strokeWeight(4);
            strokeCap(SQUARE);
            noFill();
            line(-25,0,25,0);
            line(-25,23,25,23);
            line(-23,0,-23,25);
            line(0,0,0,-25);
            strokeCap(ROUND);
        break;
        case 1:
            fill(46, 46, 46);
            rect(0,-13,50,25);
            rect(0,0,50,50);
            fill(31, 31, 31);
            rect(4,-13,5,25);
            rect(0,-5,50,5);
            rect(0,18,50,5);
            stroke(red(tc),green(tc),blue(tc));
            strokeWeight(4);
            strokeCap(SQUARE);
            noFill();
            line(-25,0,25,0);
            line(-25,23,25,23);
            line(-23,0,-23,25);
            line(0,0,0,-25);
            strokeCap(ROUND);
        break; 
        case 2:
            fill(61, 61, 61);
            rect(0,-13,50,25);
            rect(0,0,50,50);
            fill(48, 48, 48);
            rect(4,-13,5,25);
            rect(0,-5,50,5);
            rect(0,18,50,5);
            stroke(199, 199, 199);
            strokeWeight(4);
            strokeCap(SQUARE);
            noFill();
            line(-25,0,25,0);
            line(-25,23,25,23);
            line(-23,0,-23,25);
            line(0,0,0,-25);
            strokeCap(ROUND);
            noStroke();
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,11,10,5);
            rect(22.5,-15,5,5);
            rect(-22.5,-15,5,5);
            fill(0, 0, 0,50);
            rect(-2,13,10,5);
            rect(20,-12.5,6,5);
            rect(-24.5,-12.5,5,5);
        break;
        case 3:
            fill(196, 196, 196);
            rect(0,-13,50,25);
            rect(0,0,50,50);
            fill(173, 173, 173);
            rect(4,-13,5,25);
            rect(0,-5,50,5);
            rect(0,18,50,5);
            stroke(89, 89, 89);
            strokeWeight(4);
            strokeCap(SQUARE);
            noFill();
            line(-25,0,25,0);
            line(-25,23,25,23);
            line(-23,0,-23,25);
            line(0,0,0,-25);
            strokeCap(ROUND);
            noStroke();
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,11,20,10,5);
            (rect)(20,-14,10,10,5,0,0,5);
            (rect)(-20,-14,10,10,0,5,5,0);
        break; 
        case 4:
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            rect(0,0,50,50);
            fill(red(tc)-40,green(tc)-40,blue(tc)-40);
            rect(3,-3,40,40);
            strokeWeight(3);
            noFill();
            stroke(0, 0, 0,40);
            rect(-1,-1,47,47);
            noStroke();
            fill(48, 48, 48);
            ellipse(0,0,35,35);
            fill(87, 87, 87);
            ellipse(0,0,25,25);
            fill(255, 255, 255,50);
            ellipse(2,-2,20,20);
            ellipse(5,-5,10,10);
        break; 
    }
    popMatrix();
    rectMode(CORNER);
};
var mineG = function(x,y,r,t,tc){
    tc = tc || color(112, 186, 0);
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    switch(t){
        case 0:
            rotate(45);
            fill(99, 99, 99);
            arc(2,2,25,25,0,90);
            arc(-2,2,25,25,90,180);
            arc(2,-2,25,25,270,360);
            arc(-2,-2,25,25,180,270);
            rotate(-45);
            fill(0, 0, 0);
            if(frameCount%100 < 10){
                fill(red(tc),green(tc),blue(tc));
            }
            stroke(189, 189, 189);
            strokeWeight(2);
            ellipse(0,0,15,15);
            noStroke();
            fill(255, 255, 255,30);
            ellipse(1,-1,10,10);
            ellipse(2,-2,5,5);
        break;
        case 1:
            rotate(frameCount*2.5);
            fill(red(tc),green(tc),blue(tc));
            arc(2,2,25+cos(frameCount*5)*10,25+sin(frameCount*5)*10,0,90);
         arc(-2,2,25+cos(frameCount*5)*10,25+sin(frameCount*5)*10,90,180);
        arc(2,-2,25+cos(frameCount*5)*10,25+sin(frameCount*5)*10,270,360);
       arc(-2,-2,25+cos(frameCount*5)*10,25+sin(frameCount*5)*10,180,270);
            rotate(-45);
            fill(0, 0, 0);
            if(frameCount%100 < 10){
                fill(red(tc),green(tc),blue(tc));
            }
            stroke(189, 189, 189);
            strokeWeight(2);
            ellipse(0,0,15,15);
            noStroke();
            fill(255, 255, 255,30);
            ellipse(1,-1,10,10);
            ellipse(2,-2,5,5);
            fill(0, 0, 0,10);
            ellipse(0,0,50,50);
            ellipse(0,0,40,40);
            ellipse(0,0,30,30);
            ellipse(0,0,20,20);
            ellipse(0,0,10,10);
        break; 
    }
    popMatrix();
    rectMode(CORNER);
};
var baseG = function(x,y,r,tc){
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    fill(171, 171, 171);
    rect(0,-29,5,100,50);
    fill(214, 214, 214);
    rect(2,-29,2,100,50);
    fill(red(tc)-20,green(tc)-20,blue(tc)-20);
    rect(16,-68,30,15);
    fill(0,0,0,30);
    rect(5,-68,10,15);
    fill(100);
    var dif = 5;
    rect(dif,0,75,50);
    rect(-32+dif,-10,10,50,10);
    rect(dif,-10,25,50,5);
    rect(33+dif,-10,10,50,10);
    fill(82, 82, 82);
    rect(0,0,75,50);
    rect(-32,-10,10,50,10);
    rect(0,-10,25,50,5);
    rect(33,-10,10,50,10);
    fill(red(tc)-20,green(tc)-20,blue(tc)-20);
    ellipse(0,0,35,35);
    fill(tc);
    ellipse(1,-2,30,30);
    fill(82, 82, 82);
    arc(0,-10,20,35,0,90);
    arc(0,-10,20,35,90,180);
    fill(tc);
    arc(-7,-10,14,8,0,181);
    arc(7,-10,14,8,0,180);
    fill(71, 71, 71);
    (rect)(-34,-5,5,60,50,0,0,0);
    rect(0,21,75,5);
    popMatrix();
    rectMode(CORNER);
};
//}
// explosions{
var Pow = function(x,y,s,c){
    this.x = x;
    this.y = y;
    this.ms = s;
    this.o = 200;
    this.s = 0;
    this.color = c;
    this.t = 0;
};
Pow.prototype.update = function(){
    this.t++;
    noStroke();
    (fill)(this.color,this.o);
    ellipse(this.x,this.y,this.s,this.s);
    if(this.t < 50){
        this.s+=dist(this.s,0,this.ms,0)/10;
    }
    else{
        this.o-=3;
    }
    
};
Pow.prototype.poof = function(){
    if(this.o < 0){
        return true;
    }
};
var booms = [];
var Boom = function(x,y,s){
    this.x = x;
    this.y = y;
    this.s = s;
    this.pows = [];
    this.t = 0;
};
Boom.prototype.update = function(){
    this.t++;
    if(this.pows.length < 5 && this.t < 5){
        this.pows.push(new Pow(this.x+random(-this.s/2,this.s/2),this.y+random(-this.s/2,this.s/2),this.s+random(this.s/2,0),color(255, random(0,100), 0)));
    }
    for(var i = this.pows.length-1; i >= 0; i--){
        this.pows[i].update();
        if(this.pows[i].poof()){
            this.pows.splice(i,1);
        }
    }
};
Boom.prototype.poof = function(){
    if(this.t > 10 && this.pows.length === 0){
        return true;
    }
};

//}
// crackz{
var crackG = function(x,y,r,t,col){
    pushMatrix();
    translate(x,y);
    rotate(r);
    strokeCap(SQUARE);
    stroke(col);
    strokeWeight(2);
    switch(t){
        case 0:
            line(12,-25,7,-17);
            line(14,-8,7,-17);
            line(-25,18,-15,14);
            line(-8,18,-15,14);
            line(-10,7,-15,14);
        break;    
        case 1:
            line(12,-25,7,-17);
            line(14,-8,7,-17);
            line(-25,18,-15,14);
            line(-8,18,-15,14);
            line(-10,7,-15,14);
            line(24,15,13,14);
            line(13,14,9,7);
            line(-10,-1,-17,-12);
            line(-9,-17,-17,-12);
        break;    
        case 2:
            line(12,-25,7,-17);
            line(14,-8,7,-17);
            line(13,-8,24,-12);
            line(13,-8,8,1);
            line(-25,18,-15,14);
            line(-8,18,-15,14);
            line(-10,7,-15,14);
            line(-10,7,9,7);
            line(15,-2,9,7);
            line(24,15,13,14);
            line(13,14,9,7);
            line(13,14,-3,23);
            line(-10,-1,-17,-12);
            line(-9,-17,-17,-12);
            line(-9,-17,-18,-24);
            line(-9,-17,-2,-16);
        break;    
    }
    popMatrix();
};
//}
/*
x: x position
y: y position
t: which one
*/
var weeIcon = function(x,y,t){
    pushMatrix();
    translate(x,y);
    rectMode(CENTER);
    fill(217, 217, 217);
    noStroke();
    switch(t){
        case 0:
            rect(0,0,30,25,5);
            ellipse(0,0,30,30);
            rect(0,-18,8,15,2);
            fill(168, 168, 168);
            rect(-10,0,2,25);
            rect(10,0,2,25);
            rect(13,-6,5,2);
            rect(13,6,5,2);
            rect(-13,-6,5,2);
            rect(-13,6,5,2);
        break;
        case 1:
            ellipse(0,0,30,30);
            rect(0,-18,8,15,2);
        break;
        case 2:
            ellipse(0,0,25,25);
            rotate(45);
            rect(0,0,40,5);
            rect(0,0,5,40);
            fill(163, 163, 163);
            ellipse(0,0,10,10);
        break;
        case 3:
            rect(-4,-7,15,10,3);
            rect(10,-7,5,10,3);
            rect(5,7,15,10,3);
            rect(-9,7,5,10,3);
        break;
        case 4:
            arc(-2,-2,25,25,180,270);
            arc(2,-2,25,25,270,360);
            arc(-2,2,25,25,90,180);
            arc(2,2,25,25,0,90);
            rect(0,0,16,16);
            fill(158, 158, 158);
            ellipse(0,0,10,10);
        break;
    }
    rectMode(CORNER);
    popMatrix();
};

// }

/** MENU **/
// {

// The graphics for each of the thingz (shortcut)
var graphics = {
    "Mine": mineG,
    "Wall": wallG,
    "Drone": droneG,
    "Turret": turretG,
    "Tank": tankG,
};
// The number of types for each category
var num_types = {
    "Tank": 8,
    "Turret": 5,
    "Drone" :3,
    "Wall" : 5,
    "Mine" : 2
};

// Updates one row of shop
var updateRow = function(gx, category){
    // Graphics shortcut
    var gr = graphics[category];
    switch(category){
        case "Tank":
            var shopInfo = information.getTank(selection.id);
        break;    
        case "Turret":
            var shopInfo = information.getTurret(selection.id);
        break;
        case "Drone":
            var shopInfo = information.getDrone(selection.id);
        break;
        case "Wall":
            var shopInfo = information.getWall(selection.id);
        break;
        case "Mine":
            var shopInfo = information.getMine(selection.id);
        break;
    }
    for(var i = 0; i < num_types[category]; i ++) {
        // Box coordinates
        var bx = gx - 540 + i * 68.5;
        var by = 415;
        // The type
        var it = i;
        // Very important
        noStroke();
        
        // Draw the selected box thing
        var selectionThickness = 2;
        if(selection.id === i) {
            fill(30, 143, 13);
            if(shopInfo.co > coins){
                fill(230, 60, 60);
            }
            rect(   bx - selectionThickness, 
                    by - selectionThickness, 
                    50 + selectionThickness * 2, 
                    75 + selectionThickness * 2);
            textSize(10);
            text(coins+" / "+shopInfo.co,bx+25,by-8);        
        }
        
        // Draw the box itself
        fill(224);
        rect(bx, by, 50, 75);
        // Draw the icon
        pushMatrix();
        translate(bx + 25, by + 42);
        rotate(-90);
        // If the thing happens to be a big tank
        if(category === "Tank" && i === 7) {
            scale(0.5);
        }
        // Draw it!
        gr(0,0,0,it);
        popMatrix();
        // Is is clicked or hovered over
        if(mouseX > bx && mouseX < bx + 50 && mouseY > by && mouseY < by + 75) {
            fill(255,255,255,100);
            rect(bx,by,50,75);
            if(mouseIsPressed) {
                // Update selection
                selection.id = i;
                selection.cat = category;
            }
        }
    }
};

// The shop object
var sh = {};
var counter = 4;
for(var i in graphics) {
    // Add entry in shop
    sh[i] = { 
        // Is the row open
        open: false,
        // What is the x position
        x: counter * 55,
        // What is the closed x
        cx: counter * 55,
        // What is the open x
        ox: 550,
        // Which one is it
        icon: counter,
        // Something random
        sc: {
            x: 0
        }
    };
    // Plus plus the counter
    counter --;
}

// Updates the menu! Yay!

var updateMenu = function() {
    /* IMPORTANT: ADD STATS HERE: */
    noStroke();
    fill(125, 125, 125);
    rect(0,400,600,100);
    fill(232, 232, 232);
    textSize(40);
    text("coins: "+coins,433,450);
    /* RUNS THE ROWS */
    for(var i in sh) {
        // Create shortcut for row
        var row = sh[i];
        // Draw dat row!
        fill(166);
        rect(row.x, 400, 50, 100);
        fill(209);
        rect(row.x - 550, 400, 550, 100);
        // Draw the icon
        fill(247);
        weeIcon(row.x + 25, 450, row.icon);
        // Update the position
        if(row.open) {
            // Move the row smoothly to the end
            row.x += (row.ox - row.x) / 10;
            // Make the others closed
            for(var ii in sh) {
                if(i !== ii) {
                    sh[ii].open = false;
                    sh[ii].x += (-175 - sh[ii].x) / 5;
                }
            }
        } else {
            // Return the row to it's start position
            row.x += (row.cx - row.x) / 10;
        }
        // Update the row!
        updateRow(row.x, i);
    
        // Handle mouse events
        if(abs(mouseX - row.x - 25) < 25 && mouseY > 400) {
            
            // If the mouseIsPressed, then reverse if it is open or closed
            row.open = mouseIsPressed ? !row.open : row.open;
            // Draw the light box
            fill(255,255,255,100);
            rect(row.x, 400, 50, 100);
        }
    }
};

// }

/** TANKZ **/
// {
var bullets = [], Mine;
var Bullet = function(x,y,theta,id,side,type) {
    // Keep first position
    this.sx = x;
    this.sy = y;
    // Init x and y
    this.x = x;
    this.y = y;
    //the thing the bullet comes out of
    this.shooter = type;
    // Get infomation
    switch(type){
        case "Tank":
            var info = information.getTank(id);
        break;
        case "Turret":
            var info = information.getTurret(id);
        break;
        case "Drone":
            var info = information.getDrone(id);
        break;
    }
    // Keep id
    this.id = id;
    // Keep important stuff
    this.speed = info.bs;
    this.size = info.bz;
    this.range = info.ra;
    this.acc = info.ac;
    this.dam = info.da;
    // Init color
    this.color = side === 0 ? goodColor : badColor;
    // Init velocity
    this.theta = theta + random(-this.acc,this.acc);
    // Is it dead
    this.isDead = false;
    // What side:
    this.side = side;
    //to see if the bullet has inflicted damage yet
    this.damaged = false;
    //shape(for incinerators)
    this.shape = floor(random(0,2));
    //timer
    this.t = 0;
};
Bullet.prototype.update = function() {
    this.t++;
    // Check if the bullet has exceeded the range limit
    if(dist(this.x,this.y,this.sx,this.sy) > this.range) {
        this.isDead = true;
    }
    // Draw the bullet
    if(this.shooter === "Tank" && this.id === 5 && this.t > 0){
        this.t = 0;
        for(var i = 0; i < 1; i++){
        bullets.push(new Bullet(this.x+random(-5,5),this.y+random(-5,5),this.theta,6,this.side,"Tank"));
        }
    }
    if(this.shooter === "Drone" && this.id === 2 && this.t > 0){
        this.t = 0;
        for(var i = 0; i < 1; i++){
        bullets.push(new Bullet(this.x+random(-5,5),this.y+random(-5,5),this.theta,6,this.side,"Tank"));
        }
    }
    fill(this.color);
    if(this.shooter === "Tank" && this.id === 6) {
        if(this.side === 0){
            fill(0+random(100,200), 255, 0,150);
        }
        else{
            fill(255, 150-random(0,50), 0,150);
        }
    }
    if(this.shooter === "Turret" && this.id === 3){
        if(this.side === 0){
            fill(0+random(100,200), 255, 0);
        }
        if(this.side === 1){
            fill(255, 150-random(0,50), 0);
        }
    }
    if(this.shooter === "Drone"){
        if(this.side === 0){
            fill(146, 224, 0);
        }
        else{
            fill(255, 119, 0);
        }
    }
    noStroke();
    if(this.shooter === "Tank" && this.id === 6 && this.shape === 0){
        rectMode(CENTER);
        pushMatrix();
        translate(this.x,this.y);
        rotate(45+frameCount*5);
        rect(0, 0, this.size, this.size);
        rectMode(CORNER);
        popMatrix();
    }
    else if (this.shooter === "Turret" && this.id === 3){
        pushMatrix();
        translate(this.x,this.y);
        scale(-0.5);
        rotate(this.theta+90);
        beginShape();
        vertex(-10,3);
        vertex(3,-23);
        vertex(-1,-3);
        vertex(10,-3);
        vertex(-3,23);
        vertex(1,3);
        endShape();
        popMatrix();
        
    }
    else if(this.shooter === "Drone"){
        pushMatrix();
        translate(this.x,this.y);
        rotate(this.theta);
        rect(0,0,this.size,this.size/3,this.size/5);
        popMatrix();
    }
    else{
        ellipse(this.x, this.y, this.size, this.size);
    }
    // Update it's position
    this.x += cos(this.theta) * this.speed;
    this.y += sin(this.theta) * this.speed;
    
    // Check each tank
    for(var i = tankz.length; i --;) {
        var t = tankz[i];
        if(abs(this.x - t.x) < 25 && abs(this.y - t.y) < 25 && t.side !== this.side && !this.damaged && !(t instanceof Mine)) {
            this.isDead = true;
            t.health -= this.dam;
            this.damaged = true;
        }
    }
    for(var i = 2; i--;) {
        var h = homebases[i];
        if(abs(this.x-h.x)<30 && abs(this.y-h.y)<30 && i !== this.side) {
            h.hp -= this.dam;
            this.damaged = true;
            if(this.side === 0){
                coins+=this.dam/2;
            }
            this.isDead = true;
        }
    }
    
};

var Tank = function(x, y, t, side) {
    // X and Y position
    this.x = x;
    this.y = y;
    // Rotation amount
    this.theta = 0;
    // Id
    this.id = t;
    // Side
    this.side = side;
    // Color
    this.color = side === 0 ? goodColor : badColor;
    // Information
    this.info = information.getTank(t);
    // Health
    this.health = this.info.hp;
    this.maxHealth = this.info.hp;
    // Bounceback (from wallz)
    this.bounce = new PVector();
    //
    this.type = "Tank";
};
Tank.prototype.getTarget = function () {
    // Find a target
    var target = homebases[(this.side+1)%2];
    // Find that target
    for(var i = 0; i < tankz.length; i ++) {
        var t = tankz[i];
        if(t.side !== this.side && t.TYPE !== "Mine") {
            var td = dist(t.x, t.y, this.x, this.y);
            var ot = dist(target.x, target.y, this.x, this.y);
            if(td < ot) {
                target = {
                    x: t.x,
                    y: t.y
                };
            }
        }
    }
    return target;
};
Tank.prototype.updateTarget = function () {
    // Find a target
    var t = this.getTarget();
    // If it is too far away
    if(dist(t.x, t.y, this.x, this.y) > this.info.ra) {
        this.theta = atan2(t.y - this.y, t.x - this.x);
        this.x += cos(this.theta) * this.info.sp;
        this.y += sin(this.theta) * this.info.sp;
    } else if(frameCount % this.info.re === 0){
        this.theta = atan2(t.y - this.y, t.x - this.x);
        bullets.push(new Bullet(this.x, this.y, this.theta, this.id, this.side,this.type));
    }
};
// Update Tankz!
Tank.prototype.update = function() {
    this.updateTarget();
    // Update the bounce
    this.x += this.bounce.x;
    this.y += this.bounce.y;
    this.bounce.div(1.1);
    // Draw that tank
    tankG(this.x,this.y,this.theta,this.id,this.color);
    // Draw the health bar
    fill(184, 43, 43);
    rect(this.x-25,this.y-30,50,5);
    fill(20, 235, 0);
    rect(this.x-25,this.y-30,this.health*50/this.maxHealth,5);
};

var Turret = function(x, y, t, side){
    // X and Y position
    this.x = x;
    this.y = y;
    // Rotation amount
    this.theta = 0;
    // Id
    this.id = t;
    // Side
    this.side = side;
    // Color
    this.color = side === 0 ? goodColor : badColor;
    // Information
    this.info = information.getTurret(t);
    // Health
    this.health = this.info.hp;
    this.maxHealth = this.info.hp;
    //type
    this.TYPE = "Turret";
};
// Update turretz!
Turret.prototype.update = function(){
    // create a target
    var target = null;
    // Find that target
    for(var i = 0; i < tankz.length; i ++) {
        if(tankz[i].side !== this.side && tankz[i].TYPE !== "Mine") {
            if(target && tankz.length > target) {
                var t = tankz[i],
                    u = tankz[target];
                if(dist(t.x, t.y, this.x, this.y) < dist(u.x,u.y,this.x,this.y)) {
                   target = i; 
                }
            } else {
                target = i;
            }
        }
        
    }
    
    // Update based on target
    if(target !== null) {
        // Create shortcut
        var t = tankz[target];
        // If it is too far away
        if(dist(t.x, t.y, this.x, this.y) > this.info.ra) {
            this.theta = atan2(t.y - this.y, t.x - this.x);
        } else if(frameCount % this.info.re === 0){
            this.theta = atan2(t.y - this.y, t.x - this.x);
            bullets.push(new Bullet(this.x, this.y, this.theta, this.id, this.side,"Turret"));
        }
    }
    // Draw that tank
    turretG(this.x,this.y,this.theta,this.id,this.color);
    // Draw the health bar
    fill(184, 43, 43);
    rect(this.x-25,this.y-30,50,5);
    fill(20, 235, 0);
    rect(this.x-25,this.y-30,this.health*50/this.maxHealth,5);
};


var Drone = function(x, y, t, side) {
    // X and Y position
    this.x = x;
    this.y = y;
    // Rotation amount
    this.theta = 0;
    // Id
    this.id = t;
    // Side
    this.side = side;
    // Color
    this.color = side === 0 ? goodColor : badColor;
    // Information
    this.info = information.getDrone(t);
    // Health
    this.health = this.info.hp;
    this.maxHealth = this.info.hp;
    //type
    this.type = "Drone";
    //timer
    this.t = 0;
};
Drone.prototype = Object.create(Tank.prototype);
// Update Tankz!
Drone.prototype.update = function() {
    this.t++;
    this.updateTarget();
    // Draw that tank
    droneG(this.x,this.y,this.theta,this.id,this.color);
    // Draw the health bar
    fill(184, 43, 43);
    rect(this.x-25,this.y-30,50,5);
    fill(20, 235, 0);
    rect(this.x-25,this.y-30,this.health*50/this.maxHealth,5);
    if(this.id === 2){
        if(this.t % 400 === 0){
            if(this.side === 0){
                tankz.push(new Tank(this.x,this.y,3,0));
            }
            if(this.side === 1){
                tankz.push(new Tank(this.x,this.y,3,1));
            }
        }
    }
};

var Mine = function(x, y, t, side){
    // X and Y position
    this.x = x;
    this.y = y;
    // Rotation amount
    // Id
    this.id = t;
    // Side
    this.side = side;
    // Color
    this.color = side === 0 ? goodColor : badColor;
    // Information
    this.info = information.getMine(t);
    //mine blowup damage
    this.dam = this.info.da;
    //type
    this.TYPE = "Mine";
    this.sprayX = this.x;
    this.sprayY = this.y;
    this.kaboom = false;
};
Mine.prototype.update = function(){
    for(var i = tankz.length-1; i >= 0; i--){
        if(dist(tankz[i].x,tankz[i].y,this.x,this.y) < 40 && this.side !== tankz[i].side && tankz[i].TYPE !== "Drone"){
            this.kaboom = true;
            tankz[i].health -= this.dam;
            
        }
    }
    mineG(this.x,this.y,0,this.id,this.color);

};
// Update Minez!

// yaaaah da wallz
var Wall = function(x, y, t, side) {
    this.x = x;
    this.y = y;
    this.id = t;
    this.info = information.getWall(t);
    this.health = this.info.hp;
    this.maxHealth = this.info.hp;
    this.bounce = this.info.bo;
    this.damage = this.info.da;
    this.side = side;
    this.color = side===0?goodColor:badColor;
    this.TYPE = "Wall";
    this.crackStage = -1;
    this.mortarColor = this.info.mc;
};
Wall.prototype.update = function() {
    wallG(this.x, this.y, 0, this.id, this.color);
    for(var i = 0; i < tankz.length; i ++) {
        var t = tankz[i];
        if(t instanceof Tank) {
            if(abs(this.x - t.x)<50 && abs(this.y-t.y)<50 && this.side !== t.side) {
                var tp = new PVector(this.x, this.y);
                var ep = new PVector(t.x, t.y);
                var f = PVector.sub(tp, ep);
                f.normalize();
                f.mult(-this.bounce);
                t.bounce = new PVector() || t.bounce;
                t.bounce.add(f);
                if(t.side !== this.side) {
                    t.health -= this.damage;
                }
            }
        }
    }
    if(this.health <= this.maxHealth*0.75){
        crackG(this.x,this.y,0,0,this.mortarColor);
    }    
    if(this.health <= this.maxHealth*0.5){
        crackG(this.x,this.y,0,1,this.mortarColor);
    }
    if(this.health <= this.maxHealth*0.25){
        crackG(this.x,this.y,0,2,this.mortarColor);
    }
    
};

for(var i = 0; i < 4; i++){
    tankz.push(new Wall(225,25+i*100,0,0));
    tankz.push(new Wall(375,25+i*100,0,1));
    tankz.push(new Turret(225,75+i*100,0,0));
    tankz.push(new Turret(375,75+i*100,0,1));
}
/** AI OPPONENT**/
    var aiValues = {
        goodFactor: 0,
        badFactor: 0,
        factor: 0,
        tankDif: 0,
        turretDif: 0,
        droneDif: 0,
        wallDif: 0,
        mineDif: 0,
        spawnRate: 5,
    };
    var calculateAI = function(){
        aiValues.goodFactor = 0;
        aiValues.badFactor = 0;
        for(var i = 0; i < tankz.length; i++){
            if(tankz[i].side === 0 && tankz[i].TYPE !== "Wall" && tankz[i].TYPE !== "Mine"){
                aiValues.goodFactor+=floor((tankz[i].health)/10+((tankz[i].info.da/tankz[i].info.re))*200);
            }
            else if(tankz[i].side === 0 && tankz[i].TYPE === "Wall"){
                 aiValues.goodFactor+=floor((tankz[i].health)/20);
            }
            if(tankz[i].side === 1 && tankz[i].TYPE !== "Wall" && tankz[i].TYPE !== "Mine"){
                aiValues.badFactor+=floor((tankz[i].health)/10+((tankz[i].info.da/tankz[i].info.re))*200);
            }
            else if(tankz[i].side === 1 && tankz[i].TYPE === "Wall"){
                 aiValues.badFactor+=floor((tankz[i].health)/20);
            }
        }
        aiValues.factor = aiValues.goodFactor - aiValues.badFactor;
        if(aiValues.factor > 0){
            var a = aiValues.factor;
            if(a < 75){
                aiValues.tankDif = random(0);
                aiValues.droneDif = "none";
                aiValues.turretDif = "none";
                aiValues.spawnRate = 5;
            }
            else if(a < 125){
                aiValues.tankDif = random(0,1);
                aiValues.droneDif = random(0);
                aiValues.turretDif = random(0);
                aiValues.spawnRate = 5;
            }
            else if(a < 150){
                aiValues.tankDif = random(0,3);
                aiValues.droneDif = random(0);
                aiValues.turretDif = random(0,1);
                aiValues.spawnRate = 5;
            }
            else if(a < 200){
                aiValues.tankDif = random(1,4);
                aiValues.droneDif = random(0,1);
                aiValues.turretDif = random(1,2);
                aiValues.spawnRate = 5;
            }
            else if(a < 250){
                aiValues.tankDif = random(2,5);
                aiValues.droneDif = random(1);
                aiValues.turretDif = random(1,3);
                aiValues.spawnRate = 5;
            }
            else if(a < 350){
                aiValues.tankDif = random(3,6);
                aiValues.droneDif = random(1);
                aiValues.turretDif = random(2,3);
                aiValues.spawnRate = 4;
            }
            else if(a < 400){
                aiValues.tankDif = random(4,7);
                aiValues.droneDif = random(2);
                aiValues.turretDif = random(2,4);
                aiValues.spawnRate = 3.5;
            }
            else if(a < 500){
                aiValues.tankDif = random(5,7);
                aiValues.droneDif = random(2);
                aiValues.turretDif = random(3,4);
                aiValues.spawnRate = 2.5;
            }
            else if(a < 1000){
                aiValues.tankDif = random(5,7);
                aiValues.droneDif = random(2);
                aiValues.turretDif = random(3,4);
                aiValues.spawnRate = 1;
            }
            
        }
    };

/* Update da bulletz */
var updateBullets = function() {
    // Loop through bullets 
    for(var i = bullets.length; i--;) {
        // Create shortcut
        var b = bullets[i];
        // Update
        b.update();
        // Remove if dead
        if(b.isDead) {
            bullets.splice(i,1);
        }
    }
};



// }

/** RUN THE PROGRAM **/

var win = function(){
    TAbackground();
    fill(105, 171, 24);
    textSize(100);
    text("YOU WON",300,100);
    textSize(20);
    text("You valiently defeated the enemy! Good job!",300,200);
    tankG(300,300,0,0);
};

var lose = function(){
    TAbackground();
    fill(189, 70, 15);
    textSize(100);
    text("YOU LOST",300,100);
    textSize(20);
    text("You were decimated the enemy! Try again!",300,200);
    tankG(300,300,0,0,badColor);
};

var game = function(){
 
    calculateAI();
    pushMatrix();
    // Add stuff if necessary
    // Notice how I use "mouseY" now, because it is relative to the canvas (the shop doens't move)
    tankz.forEach(function(t) {
        if(t.x > placeX - 25 && t.x < placeX + 75 && t.y > placeY - 25 && t.y < placeY + 75 && t.side === 0) {
            canPutDown = false;
        }
    });
    var canPutDown = true;
    var placeX = floor(mouseX/50)*50;
    var placeY = floor(mouseY/50)*50;
    tankz.forEach(function(t) {
        if(t.x > placeX - 25 && t.x < placeX + 75 && t.y > placeY - 25 && t.y < placeY + 75) {
            canPutDown = false;
        }
    });
    if(mouseIsReleased() && mouseY < 400 && selection.cat !== "None" && canPutDown && tankz.length < 100) {
        switch(selection.cat) {
            // Tank!
            case "Tank":
                if(information.getTank(selection.id).co <= coins){
                    tankz.push(new Tank(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getTank(selection.id).co;
                }
                break;
            // Drone (not implemented)
            case "Drone":
                if(information.getDrone(selection.id).co <= coins){
                    tankz.push(new Drone(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getDrone(selection.id).co;
                }
                break;
            case "Wall":
                if(information.getWall(selection.id).co <= coins){
                    tankz.push(new Wall(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getWall(selection.id).co;
                }
                break;
            // Mine (not implemented)
            case "Mine":
                if(information.getMine(selection.id).co <= coins){
                    tankz.push(new Mine(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getMine(selection.id).co;
                }
                break;
            // Turret (not implemented)
            case "Turret":
                if(information.getTurret(selection.id).co <= coins){
                    tankz.push(new Turret(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getTurret(selection.id).co;
                }
                break;
            
            
        }
    }
    if(enemySpawn === "constant" && tankz.length < 100){
        if(frameCount%(aiValues.spawnRate*150) === 0 && aiValues.factor > 50){
            tankz.push(new Tank(random(400,550),random(50,350),~~(aiValues.tankDif),1));
        }
        if(frameCount%(aiValues.spawnRate*200) === 0 && aiValues.factor > 50 && aiValues.droneDif !== "none"){
            tankz.push(new Drone(random(400,550),random(50,350),~~(aiValues.droneDif),1));
        }
        if(frameCount%(aiValues.spawnRate*300) === 0 && aiValues.factor > 50){
            tankz.push(new Turret(random(400,550),random(50,350),~~(aiValues.turretDif),1));
        }
    }
    // Draw the background
    background(backColor);
    noStroke();
    // Make rect
    fill(0, 0, 0, 10);
    rectMode(CORNER);
    rect(floor(mouseX/50)*50,floor(mouseY/50)*50,50,50);
    // Draw the bulletz
    updateBullets();
    // Update tankz
    for(var i = tankz.length; i--;) {
        var t = tankz[i];
        t.update();
        if(t.health <= 2) {
            tankz.splice(i,1);
            if(t.side === 1 && t.TYPE !== "Mine"){
                coins+=t.info.co;
            }
        }
        if(t.kaboom){
            booms.push(new Boom(tankz[i].x,tankz[i].y,50));
            tankz.splice(i,1);
        } 
    }
    for(var i = booms.length; i--;){
        booms[i].update();
        if(booms[i].poof()){
            booms.splice(i,1);
        }
    }
    for(var i = 2; i --; ) {
        baseG(homebases[i].x, homebases[i].y, 0, (i===0)?goodColor:badColor);
        fill((i===0)?goodColor:badColor);
        rect(homebases[i].x-37.5,homebases[i].y+25,homebases[i].hp/124.5,5);
    }
    popMatrix();
    updateMenu();
    if(frameCount%10 === 0){
        coins++;
    }
    if(homebases[0].hp <= 0){
        scene = "lose";
    }
    if(homebases[1].hp <= 0){
        scene = "win";
    }
};

var home = function(){
    cursor(ARROW);
    TAbackground();
    button(300,325,175,40,"Play","game");
    button(100,325,175,40,"How","how");
    button(500,325,175,35,"Winners","highscores");
    callParticles();
    fill(82, 82, 82);
    textSize(150);
    textFont(createFont(" Bold"));
    text("TANK",300,75);    
    textSize(50);
    text("A T T A C K",300,175);
};

var how = function(){
    TAbackground();
    fill(97, 97, 97);
    textSize(60);
    text("HOW TO PLAY",300,50);
    textSize(25);
    text("Defeat the enemy base, while\ndefending your own. Place down\ntanks, drones, turrets, walls, and mines\nto lead your side into victory!\nclick on a shop tab to open it.\nclick on the unit you want to select it.\nthen, click on the field where you wish to place it.\nclick the tab again to close it.",300,200);
    button(300,400,150,40,"Back","home");
};

var scores = function(){
    TAbackground();
    fill(97, 97, 97);
    textSize(60);
    text("FIRST WINNERS",300,50);
    textSize(30);
    text("1) --- Doctor137\n2) --- Josiah The Calculus Way\n3) Nicholas\n4) BB-8\n5) Absent-Minded Developer\n6) Undecided programming\n(no more winners are being accepted)",300,200);
    button(300,400,150,40,"Back","home");
};

draw = function() {
    switch(scene){
        case "home":
            home();
        break;
        case "win":
            win();
        break;
        case "lose":
            lose();
        break;
        case "game":
            game();
        break; 
        case "how":
            how();
        break;   
        case "highscores":
            scores();
        break;    
    }
    transition();
    
};



