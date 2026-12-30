/*
This is an old unfinished game that I thought I would post anyway. If you would like me to continue working on it please let me know.

Use the down key to slide and knock down enemys and use the up key to jump. You have to buy a double jump to beat level two. To get the doube jump, press the "JUMP" button in the shop.(you have to get all of the gold from level one to buy the double jump)

ADDED A THIRD LEVEL!!!

I have seen that many people want me to finish this game. I have become a better coder since when I created this game and I am working on a better version.


<!><!><!>ATTENTION PLATERS!!!!!!!!!!<!><!><!>
PLEASE HELP ME CREATE LEVELS!!!!
If you would please help create levels I will leave credits and you will be improving this game. Just code the new level and make a spin-off, then send me the link and I'll add the level with credits to the creater. Here is how...

#1 Change the variable "scene" to equal 1.
#2 Go into the "level1" function.
#3 Leave the "backgrounds", "moon", and "player" function calls alone.
#4 Delete the block function calls and create new ones where ever you wnat blocks. Like this... block(x position,y position,width,height);
#4 To place a ninja, scroll down until you see something like this... 

var nin = new nnj(375);
var nin1 = new nnj(292);
var nin2 = new nnj(375);
var nin3 = new nnj(375);
var nin4 = new nnj(375);
var nin5 = new nnj(352);
var nin6 = new nnj(410);
var nin7 = new nnj(405);
var nin8 = new nnj(520);
var nin9 = new nnj(520);
var nin10 = new nnj(455);
var nin11 = new nnj(455);
var nin12 = new nnj(455);
var nin13 = new nnj(455);
var nin14 = new nnj(375);


Each of these is a new ninja. The number you see is the y position of the ninja(measuring from their heads so you have to place them about 25 pixel higher than the ground they are standing on)

Go into the "level1" function again and create a ninja by calling 

ninja(x position, the "nin" variable you just made);

#5 To place the end tent(you have to leave the "scenex" and "sceney" in the function call), tent(scenex + x position of starting tent,sceney + y position of starting tent,scenex + x position of end tent,sceney + y position of end tent);

#6 And finally, to create a gold... gold(x posotion, y position,(starting at one) increase this number by one each time you make a new gold);

Just look at the "level1" function to see an example of how to make a level.

Thank you for your contribution!
*/
 
{
//misc.
var scenenum = 0;
var scenex = 0;
var sceney = -122;
var score = 0;
var bigscore = 0;
var scene = 0;
var fnt = createFont("fantasy");
var txtsz = [80,50,50,50,50,50,50,50,50,20,20,50,50,50];
var ptype = 'boy';
var playerotate = 0;
var f = 330;
var x = 115;
var y = 237;
//key & mouse arrays
var keys = [];
var mouses = [];
//hair and skin color
var hcol = color(0, 0, 0);
var scol = color(255, 139, 38);
// size,run and stab direction
var s = 30;
var stdi = 1;
// right,left, and jump stuff
var r = 0;
var l = 0;
var u = 7;
var j = 0;
var dj = 0;
var cdj = true;
var ju = 7;
var pu = 1/6;
var gravity = 3;
var speed = 0;
var slide = false;
var slidetime = -20;
var deathtime = 100;
var legro = 0;
var runsp = 10;
var armro = 0;
var armsp = 10;
//RunNinjaRun stuff
var rtime = 0;
var slashx = -83;
var slashy = 150;
var stopscene = false;
var jumpnum = 1;
}//vars

//Objects
var wall = function(x,y,w,h,s,st,str,tr,ap){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.s = s;
    this.st = st;
    this.str = str;
    this.tr = tr;
    this.ap = ap;
};
var nnj = function(y){
    this.y = y;
    this.y1 = y;
    this.li = true;
};

//Funtions
var backgrounds = function(x,x1){
    background(112, 112, 112);
    
    fill(87, 86, 86);
    noStroke();
    quad(x,400,
    x + 250,400,
    x + 150,150,
    x + 80,150);
    triangle(x + 80,150,
    x + 106,150,
    x + 95,100);
    triangle(x + 107,150,
    x + 150,150,
    x + 128,130);
    
    fill(87, 86, 86);
    noStroke();
    quad(x1,400,
    x1 + 250,400,
    x1 + 150,150,
    x1 + 80,150);
    triangle(x1 + 80,150,
    x1 + 106,150,
    x1 + 95,100);
    triangle(x1 + 107,150,
    x1 + 150,150,
    x1 + 128,130);
    
    
    
    
    
    
};
var character = function(){
        
        
        
    if (ptype === 'boy'){
        //sliding
        if (slide || scenenum === -1){
            pushMatrix();
            translate(x + 5,y + 23);
            rotate(-47);
            noStroke();
            fill(hcol);
            ellipse(0,-10,s*2/7,s/3);//hair
            fill(scol);
            ellipse(1,-8,s*2/8,s*2/6);//head
            fill(255, 0, 0);
            rect(-4,-13,8,2);//band
            fill(0, 0, 0);
            ellipse(2,-9,2,2);
            rect(2,-7,2,1);
            stroke(0, 0, 0);
            strokeWeight(3);
            line(0,-3,0,4);
            strokeWeight(2);
            line(1,4,5,15);
            line(0,4,-2,10);
            line(-3,10,-5,5);
            strokeWeight(1 + 1/2);
            line(1,-4,5,2);
            noStroke();
            popMatrix();
        }
        //jumping
        else if (j === 1){
            
            pushMatrix();
            translate(x + 5,y + 15);
            rotate(playerotate);
            fill(0, 0, 0);
            stroke(0, 0, 0);
            ellipse(0,-5,8,8);
            strokeWeight(2);
            line(0,0,0,10);
            line(5,0,0,10);
            line(5,0,10,10);
            strokeWeight(1);
            if (stdi === 1){playerotate += 50;}
            if (stdi === 2){playerotate -= 50;}
            popMatrix();
        }
        //running
        else{
            noStroke();
            fill(hcol);
            ellipse(x + 5,y + 5,s*2/7,s/3);//hair
            fill(scol);
            ellipse(x + 6,y + 7,s*2/8,s*2/6);//head
            fill(255, 0, 0);
            rect(x + 1,y + 2,8,2);//band
            fill(0, 0, 0);
            ellipse(x + 7,y + 6,2,2);
            rect(x + 7,y + 8,2,1);
            stroke(0, 0, 0);
            strokeWeight(3);
            line(x + 5,y + 12,x + 5,y + 18);//body
            pushMatrix();
            translate(x + 5,y + 19);
            rotate(-legro);
            strokeWeight(2);
            line(0,0,-2,6);
            line(-3,6,-7,8);
            popMatrix();
            pushMatrix();
            translate(x + 5,y + 19);
            rotate(legro - 70);
            strokeWeight(2);
            line(0,0,-2,6);
            line(-3,6,-7,8);
            popMatrix();
            pushMatrix();
            translate(x + 6,y + 11);
            rotate(armro);
            strokeWeight(1 + 1/2);
            line(0,0,0,5);
            line(0,5,5,4);
            stroke(255, 0, 0);
            strokeWeight(1);
            line(3,5,3,4);
            noStroke();
            popMatrix();
            pushMatrix();
            stroke(0, 0, 0);
            translate(x + 6,y + 11);
            rotate(-armro);
            strokeWeight(1 + 1/2);
            line(0,0,0,5);
            line(0,5,5,4);
            stroke(255, 0, 0);
            strokeWeight(1);
            line(3,5,3,4);
            noStroke();
            popMatrix();
        }
        }
        if (legro >= 100 || legro <= -20){runsp = -runsp;}
        legro += runsp;
        if (armro >= 90 || armro <= -90){armsp = -armsp;}
        armro += armsp;
        
        
};

var moon = function(x,y){
    
    for(var i = 0; i < 112; i ++){
        noFill();
        stroke(i/1);
        ellipse(x,y,i,i);
    }
    fill(56, 56, 56);
    noStroke();
    ellipse(x,y,50,50);
    fill(50, 50, 50);
    stroke(40, 40, 40);
    ellipse(x - 9,y - 8,15,15);
    ellipse(x + 7,y - 12,7,7);
    ellipse(x - 12,y + 10,7,7);
    ellipse(x + 8,y + 13,10,10);
    ellipse(x + 14,y - 3,4,4);
    ellipse(x,y,3,3);
    noStroke();
};
var player = function(p){
    character();
    if (scenenum === 1 && rtime >= 50){
    x = constrain(x,0,390);
        if (j === 1 && u > -3){
            u -= pu;
            if (y > 150){y -= u;}
            else{sceney += u;}
        }
        if (y < 250){y += gravity;}
        else{sceney -= gravity;}
        if (keys[DOWN] && slide === false && slidetime <= -20)
        {slide = true; slidetime = 20;}
        if (slidetime <= 0){slide = false;}
        if (keys[DOWN] === false){slide = false; slidetime = -20;}
        if (slidetime > -20){slidetime -= 1/2;}
        if (cdj && dj && keys[UP] && jumpnum > 1){u = 7; cdj = false;}
        if (slide && scenenum === 1){scenex -= 1;}
    }
};
var tent = function(tx,ty,x1,y1){
    noStroke();
    fill(179, 139, 79);
    triangle(tx,ty,tx + 50,ty,tx + 25,ty - 70);
    stroke(163, 126, 72);
    strokeWeight(3);
    line(tx + 25,ty - 67,tx + 35,ty - 2);
    strokeWeight(1);
    stroke(138, 104, 57);
    line(tx + 22,ty - 55,tx + 30,ty - 57);
    line(tx + 23,ty - 45,tx + 30,ty - 47);
    line(tx + 25,ty - 35,tx + 35,ty - 37);
    noStroke();
    noStroke();
    fill(179, 139, 79);
    triangle(x1,y1,x1 + 50,y1,x1 + 25,y1 - 70);
    stroke(163, 126, 72);
    strokeWeight(3);
    line(x1 + 25,y1 - 67,x1 + 35,y1 - 2);
    strokeWeight(1);
    stroke(138, 104, 57);
    line(x1 + 22,y1 - 55,x1 + 30,y1 - 57);
    line(x1 + 23,y1 - 45,x1 + 30,y1 - 47);
    line(x1 + 25,y1 - 35,x1 + 35,y1 - 37);
    noStroke();
    if (x >= x1 + 10){stopscene = true;}
};


var nin = new nnj(375);
var nin1 = new nnj(292);
var nin2 = new nnj(375);
var nin3 = new nnj(375);
var nin4 = new nnj(375);
var nin5 = new nnj(352);
var nin6 = new nnj(410);
var nin7 = new nnj(405);
var nin8 = new nnj(520);
var nin9 = new nnj(520);
var nin10 = new nnj(455);
var nin11 = new nnj(455);
var nin12 = new nnj(455);
var nin13 = new nnj(455);
var nin14 = new nnj(620);
var nin15 = new nnj(687);
var nin16 = new nnj(778);
var nin17 = new nnj(375);
var nin18 = new nnj(375);
var nin19 = new nnj(375);
var nin20 = new nnj(375);
var nin21 = new nnj(375);
var nin22 = new nnj(375);
var nin23 = new nnj(375);
var nin24 = new nnj(375);
var nin25 = new nnj(375);
var nin26 = new nnj(375);
var nin27 = new nnj(375);
var nin28 = new nnj(375);
var nin29 = new nnj(375);
var nin30= new nnj(375);

// A bunch of zeros that I may never use
var golds = [
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
];
var goldro = 0;

var block = function(bx,by,bw,bh){
    noStroke();
    fill(102, 54, 2);
    rect(scenex + bx,sceney + by,bw,bh);
    fill(2, 125, 9);
    rect(scenex + bx,sceney + by,bw,3);
    
    if (scenex + bx <= 400 &&
    scenex + bx + bw >= 0 &&
    sceney + by <= 400 && 
    sceney + by + bh >= 0){
    //grass
    for(var i = scenex + bx; i < scenex + bx + bw - 10; i += 15){
        noFill();
        stroke(2, 125, 9);
        strokeWeight(1);
        arc(i + 13,sceney + by,10,10,180,218);
        arc(i + 2,sceney + by,10,10,308,360);
        arc(i + 10,sceney + by,10,10,180,218);
        arc(i - 1,sceney + by,10,10,308,360);
        noStroke();
    }
    }
    
    
    {
    if (x + (s/3) >= scenex + bx &&
    x <= scenex + bx + bw &&
    y + s >= sceney + by &&
    y + s <= sceney + by + 6){
        j = 0;
        cdj = true;
        dj = false;
        u = ju;
        y = constrain(y,0,sceney + by - s);
        if (keys[UP]){j = 1;}
    }
    
    
    if (x + (s/3) + 1 >= scenex + bx &&
    x + (s/3) <= scenex + bx + 2 &&
    y + s >= sceney + by + 2 &&
    y <= sceney + by + bh)
    {
        if (slide && y + 15 <= sceney + by + bh)
        {x = constrain(x,0,scenex + bx - (s/3) - 2); scenenum = -1;}
        else if (slide === false)
        {x = constrain(x,0,scenex + bx - (s/3) - 2); scenenum = -1;}
        
    }
    
    if (x <= scenex + bx + bw &&
    x + s/3 >= scenex + bx &&
    y >= sceney + by &&
    y <= sceney + by + bh)
    {
        if (slide && y + 15 <= sceney + by + bh){u = -1/10; scenenum = -1;}
        if (slide === false){u = -1/10; scenenum = -1;}
    }
    
    
    
    
    
    }//jump offs
};
var ninja = function(nx,n){
    var ny = n.y1;
    if (scenenum === -1 && deathtime <= 1){n.li = true; n.y = ny;}
    if (n.li){
        if (x < scenex + nx - 50){
            fill(0, 0, 0);
            ellipse(scenex + nx,sceney + n.y + 5,8,10);
            strokeWeight(3);
            stroke(0, 0, 0);
            line(scenex + nx,sceney + n.y + 5,scenex + nx + 5,sceney + n.y + 16);
            line(scenex + nx + 5,sceney + n.y + 16,scenex + nx + 8,sceney + n.y + 21);
            line(scenex + nx + 14,sceney + n.y + 25,scenex + nx + 8,sceney + n.y + 21);
            line(scenex + nx + 5,sceney + n.y + 16,scenex + nx - 2,sceney + n.y + 17);
            line(scenex + nx - 2,sceney + n.y + 18,scenex + nx - 4,sceney + n.y + 23);
            strokeWeight(2);
            line(scenex + nx + 4,sceney + n.y + 11,scenex + nx + 10,sceney + n.y + 13);
            line(scenex + nx + 4,sceney + n.y + 11,scenex + nx + -4,sceney + n.y + 16);
            strokeWeight(1);
        }
        if (x >= scenex + nx - 50 && x <= scenex + nx){
            fill(0, 0, 0);
            ellipse(scenex + nx + 10,sceney + n.y + 0,8,10);
            strokeWeight(3);
            stroke(0, 0, 0);
            line(scenex + nx + 9,sceney + n.y + 3,scenex + nx + 7,sceney + n.y + 9);
            line(scenex + nx + 5,sceney + n.y + 12,scenex + nx + 6,sceney + n.y + 17);
            line(scenex + nx + 10,sceney + n.y + 25,scenex + nx + 6,sceney + n.y + 18);
            line(scenex + nx + 6,sceney + n.y + 11,scenex + nx - 2,sceney + n.y + 7);
            line(scenex + nx - 3,sceney + n.y + 7,scenex + nx - 9,sceney + n.y + 9);
            strokeWeight(2);
            line(scenex + nx + 9,sceney + n.y + 6,scenex + nx + 14,sceney + n.y + 10);
            line(scenex + nx + 8,sceney + n.y + 6,scenex + nx + 0,sceney + n.y + 5);
            strokeWeight(1);
        }
        if (x >= scenex + nx - 20 && 
        x <= scenex + nx && 
        y >= sceney + n.y - 10 && 
        slide === false){scenenum = -1;}
        if (x >= scenex + nx - 25 && y >= sceney + n.y && slide){n.li = false;}
        if (x >= scenex + nx - 50 && x <= scenex + nx && y < sceney + n.y){n.y -= 8;}
    }
    if (n.li === false){
        fill(0, 0, 0);
        ellipse(scenex + nx - 9,sceney + n.y + 23,10,8);
        strokeWeight(3);
        stroke(0, 0, 0);
        line(scenex + nx - 9,sceney + n.y + 23,scenex + nx + 5,sceney + n.y + 20);
        line(scenex + nx + 16,sceney + n.y + 25,scenex + nx + 21,sceney + n.y + 21);
        line(scenex + nx + 15,sceney + n.y + 25,scenex + nx + 8,sceney + n.y + 21);
        line(scenex + nx + 5,sceney + n.y + 21,scenex + nx + 15,sceney + n.y + 20);
        line(scenex + nx + 15,sceney + n.y + 20,scenex + nx + 23,sceney + n.y + 16);
        strokeWeight(2);
        line(scenex + nx + -7,sceney + n.y + 21,scenex + nx + 1,sceney + n.y + 27);
        line(scenex + nx + -6,sceney + n.y + 21,scenex + nx + 2,sceney + n.y + 17);
        strokeWeight(1);
        if (n.y < ny){n.y += 3;}
        }
};
var gold = function(gx,gy,n){
    if (scenenum === -1 && deathtime <= 1){golds[n] = 0;}
    if (golds[n] === 0){
        pushMatrix();
        translate(scenex + gx,sceney + gy);
        rotate(goldro);
        fill(255, 213, 0);
        noStroke();
        rect(-5,-2.5,10,5);
        for (var i = 0;i < 30; i ++){
            noFill();
            stroke(255, 213, 0,i*3);
            ellipse(0,0,i,i);
        }
        popMatrix();
        if (x + 10 >= scenex + gx &&
        x <= scenex + gx &&
        y + 30 >= sceney + gy &&
        y <= sceney + gy){score += 10; golds[n] = 1;}
    }
};






var comtime = 100;
var jumpy = -31;
var jumpcost = 30;
var runninjarun = function(x,y){
    if (rtime < 50){
        fill(0, 0, 0);
        textFont(fnt,30);
        if (rtime >= 10){text("RUN",x,y);}
        if (rtime >= 20){
            fill(199, 2, 2);
            noStroke();
            ellipse(x + slashx,slashy + 30,20,20);
            triangle(x + slashx,slashy + 20,
            x + slashx,slashy + 40,
            x + slashx + 107,slashy + 8);
            fill(0, 0, 0);
            text("NINJA",x - 8,y + 37);
            if (slashx < -20){slashx += 10; slashy -= 2;}
        }
        if (rtime >= 30){text("RUN",x,y + 74);}
        if (rtime <= 50){rtime += 1/2;}
    }
    if (stopscene && comtime > 0){
        fill(0, 0, 0);
        noStroke();
        textFont(fnt,30);
        text("Level Complete",107,181);
        ellipse(101,189,10,10);
        triangle(101,184,101,194,332,189);
    }
    if (stopscene){comtime --;}
    if (comtime <=  1){scenenum = 0;}
};
var playscene = function(px,py,px1,py1){
    
    backgrounds(0,118);
    var button1 = function(){
        textFont(fnt);
        //button ellipse
        stroke(97, 46, 2);
        fill(140, 58, 3,150);
        ellipse(200,150,txtsz[0],txtsz[0]);
        //button txt
        fill(122, 122, 122);
        textSize(txtsz[0]*3/8);
        textAlign(CENTER,CENTER);
        text("Play",200,145);
        //button ifs
        if (mouseX >= 160 &&
        mouseX <= 240 &&
        mouseY >= 110 &&
        mouseY <= 200)
        {txtsz[0] = 90;}
        else{txtsz[0] = 80;}
        //button clicked
        if (mouses[LEFT] && 
        scenenum === 0 &&
        mouseX >= 160 &&
        mouseX <= 240 &&
        mouseY >= 110 &&
        mouseY <= 200){}
    };
    var button2 = function(){
        //button ellipse
        stroke(97, 46, 2);
        fill(140, 58, 3,150);
        ellipse(280,220,txtsz[1],txtsz[1]);
        //button txt
        fill(122, 122, 122);
        textSize(txtsz[1]/3);
        textAlign(CENTER,CENTER);
        text("Player",280,218);
        textAlign(TOP,RIGHT);
        //button ifs
        if (mouseX >= 255 &&
        mouseX <= 305 &&
        mouseY >= 195 &&
        mouseY <= 245)
        {txtsz[1] = 55;}
        else{txtsz[1] = 50;}
        //button clicked
        if (mouses[LEFT] && 
        scenenum === 0 &&
        mouseX >= 255 &&
        mouseX <= 305 &&
        mouseY >= 195 &&
        mouseY <= 245){scenenum = -2;}
    };
    var button3 = function(){
        //button ellipse
        stroke(97, 46, 2);
        fill(140, 58, 3,150);
        ellipse(120,220,txtsz[2],txtsz[2]);
        //button txt
        fill(122, 122, 122);
        textSize(txtsz[2]*3/8);
        textAlign(CENTER,CENTER);
        text("How",120,217);
        textAlign(TOP,RIGHT);
        //button ifs
        if (mouseX >= 95 &&
        mouseX <= 145 &&
        mouseY >= 195 &&
        mouseY <= 245)
        {txtsz[2] = 55;}
        else{txtsz[2] = 50;}
        //button clicked
        if (mouses[LEFT] && 
        scenenum === 0 &&
        mouseX >= 95 &&
        mouseX <= 145 &&
        mouseY >= 195 &&
        mouseY <= 245){scenenum = -3;}
    };
    var button4 = function(){
        //button ellipse
        stroke(97, 46, 2);
        fill(140, 58, 3,150);
        ellipse(200,260,txtsz[14]*2,txtsz[14]);
        //button txt
        fill(122, 122, 122);
        textSize(txtsz[14]/2);
        textAlign(CENTER,CENTER);
        text("Mission",200,256);
        textAlign(TOP,RIGHT);
        //button ifs
        if (mouseX >= 150 &&
        mouseX <= 250 &&
        mouseY >= 235 &&
        mouseY <= 285)
        {txtsz[14] = 55;}
        else{txtsz[14] = 50;}
        //button clicked
        if (mouses[LEFT] && 
        scenenum === 0 &&
        mouseX >= 150 &&
        mouseX <= 250 &&
        mouseY >= 235 &&
        mouseY <= 285){scenenum = -4;}
    };
    moon(350,50);
    block(0,330,400,100);
    player();
    button1();
    button2();
    button3();
    button4();
    
    fill(0, 0, 0);
    textFont(fnt,20);
    text("Land of Java",140,100);
    fill(18, 150, 3);
    text("Land of Java",143,100);
    fill(0, 0, 0);
    textFont(fnt,33);
    text("The Legend of the Script",15,70);
    /*
    //E
    block(px,py,10,50);
    block(px + 10,py,20,10);
    block(px + 10,py + 20,15,10);
    block(px + 10,py + 40,20,10);
    
    //x
    block(px + 40,py + 20,10,10);
    block(px + 50,py + 30,10,10);
    block(px + 60,py + 40,10,10);
    block(px + 60,py + 20,10,10);
    block(px + 40,py + 40,10,10);
    
    //p
    block(px + 80,py + 20,8,50);
    block(px + 88,py + 20,15,10);
    block(px + 103,py + 20,5,30);
    block(px + 88,py + 40,15,10);
    
    //e
    block(px + 118,py + 20,5,30);
    block(px + 123,py + 40,15,10);
    block(px + 123,py + 20,10,6);
    block(px + 123,py + 30,10,6);
    block(px + 133,py + 20,3,16);
    
    //d
    block(px + 146,py + 20,5,30);
    block(px + 151,py + 20,10,6);
    block(px + 151,py + 40,10,10);
    block(px + 161,py,8,50);
    
    //i
    block(px + 175,py + 20,5,30);
    block(px + 175,py + 10,5,6);
    
    //t
    block(px + 191,py + 10,8,40);
    block(px + 185,py + 20,20,6);
    
    //i
    block(px + 210,py + 20,5,30);
    block(px + 210,py + 10,5,6);
    
    //o
    block(px + 220,py + 20,20,6);
    block(px + 220,py + 40,20,10);
    block(px + 220,py + 20,5,30);
    block(px + 235,py + 20,5,30);
    
    //n
    block(px + 250,py + 15,5,35);
    block(px + 255,py + 20,10,6);
    block(px + 265,py + 20,5,30);
    
    
    
    
    //E
    block(px1,py1,10,50);
    block(px1 + 10,py1,20,10);
    block(px1 + 10,py1 + 20,15,10);
    block(px1 + 10,py1 + 40,20,10);
    
    //a
    block(px1 + 53,py1 + 20,5,30);
    block(px1 + 40,py1 + 20,18,6);
    block(px1 + 43,py1 + 30,10,6);
    block(px1 + 43,py1 + 40,10,10);
    block(px1 + 40,py1 + 30,3,20);
    
    //r
    block(px1 + 150,py1 + 20,5,30);
    block(px1 + 155,py1 + 22,10,6);
    block(px1 + 160,py1 + 24,5,6);
    
    //t
    block(px1 + 176,py1 + 10,8,40);
    block(px1 + 170,py1 + 20,20,6);
    
    //h
    block(px1 + 200,py1,8,50);
    block(px1 + 208,py1 + 20,10,6);
    block(px1 + 218,py1 + 20,5,30);
    */
};
var homescene = function(){
    backgrounds(0,118);
    fill(0, 0, 0,150);
    quad(38,40,350,65,361,339,51,367);
    gold(97 - scenex,98 - sceney,0);
    fill(145, 145, 145);
    textFont(fnt,20);
    text(bigscore,90,134);
    //run button
    fill(0, 0, 0,150);
    noStroke();
    quad(231,279,331,276,328,334,226,328);
    textFont(fnt,30);
    fill(100, 0, 0);
    text("RUN",248,305);
    textFont(fnt,15);
    text("(spacebar)",245,322);
    if (keys[32]){scenenum = 1; scene ++; scenex = 0; sceney = -120; scenenum = 1; 
    deathtime = 100; x = 120; y = 240; rtime = 0; slashx = -83; slashy = 150; 
    comtime = 100; stopscene = false;}
    //jumps
    textFont(fnt,20);
    text("JUMPS",225,jumpy + 188);
    textAlign(CENTER,CENTER);
    text(jumpcost,259,jumpy + 196);
    textAlign(TOP,RIGHT);
    fill(0, 0, 0,100);
    noStroke();
    quad(124,jumpy + 166,183,jumpy + 166,180,jumpy + 203,133,jumpy + 198);
    fill(0, 0, 0);
    rect(136,jumpy + 172,5,20,10);
    rect(146,jumpy + 172,5,20,10);
    rect(156,jumpy + 172,5,20,10);
    rect(166,jumpy + 172,5,20,10);
    if (jumpnum > 0){
        fill(255, 200, 0);
        rect(136,jumpy + 172,5,20,10);
    }
    if (jumpnum > 1){
        fill(255, 200, 0);
        rect(146,jumpy + 172,5,20,10);
    }
    if (jumpnum > 2){
        fill(255, 200, 0);
        rect(156,jumpy + 172,5,20,10);
    }
    if (jumpnum > 3){
        fill(255, 200, 0);
        rect(166,jumpy + 172,5,20,10);
    }
    if (mouseX >= 235 &&
    mouseX <= 285 &&
    mouseY >= jumpy + 186 &&
    mouseY <= jumpy + 206 &&
    mouses[LEFT] && 
    bigscore >= jumpcost){
        jumpnum ++; bigscore -= jumpcost;
        if (jumpcost === 30){jumpcost = 200;}
    }
};
var level1 = function(){
    backgrounds(0,118);
    moon(350,50);
    block(0,400,400,400);
    block(400,400,400,400);
    block(800,400,400,400);
    block(1200,400,400,400);
    block(1600,400,400,400);
    block(300,333,50,50);
    block(500,355,50,50);
    block(600,355,50,50);
    block(689,317,50,87);
    block(773,303,175,102);
    block(1147,355,50,50);
    block(1147,276,28,50);
    block(1392,321,28,50);
    block(1481,321,28,50);
    block(1647,355,28,50);
    
    
    
    ninja(251,nin,375);
    ninja(711,nin1,292);
    ninja(1083,nin2,375);
    ninja(1323,nin3,375);
    ninja(1700,nin4,375);
    
    gold(418,382,1);
    gold(800,272,2);
    gold(1025,272,3);
    
    player();
    
    tent(scenex + 97,sceney + 403,scenex + 1800,sceney + 403);
    gold(48 - scenex,47 - sceney,0);
    
};
var level2 = function(){
    backgrounds(0,118);
    moon(350,50);
    block(0,400,400,400);
    block(290,171,50,208);
    block(443,354,20,216);
    block(508,288,38,354);
    block(697,288,20,301);
    block(758,373,20,301);
    block(822,288,273,301);
    block(900,100,68,164);
    block(1095,430,88,164);
    block(1272,264,88,164); 
    block(1451,200,224,346);
    block(1451,-199,50,346);
    block(1792,-137,50,429);
    block(1792,429,392,429);
    
    
    ninja(765,nin5,352);
    ninja(1115,nin6,410);
    ninja(1933,nin7,405);
    
    gold(451,328,5);
    gold(768,235,6);
    gold(1431,188,7);
    gold(1381,214,8);
    gold(1703,214,9);
    gold(1755,287,10);
    
    
    player();
    
    tent(scenex + 97,sceney + 403,scenex + 2002,sceney + 432);
};
var level3 = function(){
    backgrounds(0,118);
    moon(350,50);
    block(0,400,400,400);
    block(480,400,30,400);
    block(590,400,30,400);
    block(700,370,30,400);
    block(510,550,80,200);
    block(620,550,80,200);
    block(730,550,80,200);
    block(810,300,80,500);
    block(890,353,80,500);
    block(970,480,227,500);
    block(1255,421,30,39);
    block(1255,644,203,236);
    block(1363,421,30,39);
    block(1473,421,30,39);
    block(1532,712,30,39);
    block(1622,712,274,254);
    block(1915,801,221,254);
    
    ninja(540,nin8);
    ninja(660,nin9);
    ninja(1009,nin10);
    ninja(1098,nin11);
    ninja(1047,nin12);
    ninja(1147,nin13);
    ninja(1400,nin14);
    ninja(1542,nin15);
    ninja(1960,nin16);
    
    player();
    
    tent(scenex + 97,sceney + 403,scenex + 2057,sceney + 804);
};


{
var keyPressed = function(){keys[keyCode] = true;};
var keyReleased = function(){
    keys[keyCode] = false; 
    if (keyCode === UP && cdj){dj = true;}
};
var mousePressed = function(){mouses[mouseButton] = true;};
var mouseReleased = function(){mouses[mouseButton] = false;};
}//KeyPressed/Released && mousePressed/Released Functions


draw = function() {
    if (scenenum === -1){deathtime -= 1; slide = false;}
    if (scenenum === 0){homescene(); bigscore += score; score = 0;}
    if (scenenum === -1 && deathtime <= 0)
    {scenex = 0; 
    sceney = -120; scenenum = 1; 
    deathtime = 100; x = 120; 
    y = 240; rtime = 0; slashx = -83; slashy = 150; score = 0;}
    if (scenenum === 1 || scenenum === -1){
        if (scene === 1){level1();}
        if (scene === 2){level2();}
        if (scene === 3){level3();}
        runninjarun(162,127);
    }
    
    if (scenenum === 1 && rtime >= 50 && stopscene === false){scenex -= 2;}
    goldro ++;
    if (sceney <= -600){scenenum = -1;}
};




