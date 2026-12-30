/**
Only accepting scores higher that the current highest.
High scores requires require a spin off.
**/

noStroke();
rectMode(CENTER);
imageMode(CENTER);
textAlign(CENTER, CENTER);
textFont(createFont("Copperplate Gothic Bold"));

/**sound is recomended (unlike most programs, it actualy sounds good) but if it causes problems change this to false*/
var sound=true;

//the scene we are on
var scene="load";

//score
var score=0;

//invader colors
var colors=[color(100, 255, 0), color(0, 128, 255), color(255, 0, 0)];

//personal high score
var highScore=0;

//group spawn time 
var gsp=2000;

//group spaawn count
var gsc=0;

//all particles
var particles=[];

//all pops
var pops=[];

//ensures that you get a normal group on your first try
var first=true;

//make particle explosion
var explode=function(x, y, sp, col){
    if(particles.length < 200){
        for(var a=0; a<360; a+=20){
            var xs=sp*sin(a);
            var ys=sp*cos(a);
            particles.push({x:x, y:y, xs:xs+random(-0.5, 0.5), ys:ys+random(-0.5, 0.5), t:0, col:col});
        }
    }else{
        for(var a=0; a<360; a+=40){
            var xs=sp*sin(a);
            var ys=sp*cos(a);
            particles.push({x:x, y:y, xs:xs+random(-0.5, 0.5), ys:ys+random(-0.5, 0.5), t:0, col:col});
        }
    }
};

//do two rects collide?
var collide=function(b1, b2){
    var x1=b1.x;
    var y1=b1.y;
    var w1=b1.w/2;
    var h1=b1.h/2;
    var x2=b2.x;
    var y2=b2.y;
    var w2=b2.w/2;
    var h2=b2.h/2;
    return x1 + w1 > x2 - w2 &&
    x1 - w1 < x2 + w2 &&
    y1 + h1 > y2 - h2 &&
    y1 - h1 < y2 + h2;
};

//code for loading all images
{
//holds all images
var images={inv1:[], inv2:[], inv3:0, ufo:0, turret:0, bomb:0};

//power bit map
var powerBitMap=[
    "      1      ",
    "     111   ",
    "   1111111   ",
    "   1111111   ",
    "  111111111  ",
    " 11111111111 ",
    "  111111111  ",
    "   1111111   ",
    "   1111111   "
];

//turret bit map
var turretBitMap=[
    "   1111   ",
    "    11",
    "    11",
    "1111111111",
    "1111111111",
    "1111111111",
    "1111111111"
];

//bit maps for invader 1
var invader1BitMaps=[
    [
    "  1     1  ",
    "   1   1",
    "  1111111",
    " 11 111 11",
    "1 1111111 1",
    "1 1111111 1",
    "1 1     1 1",
    "   11 11   "
    ],
    [
    "  1     1  ",
    "1  1   1  1",
    "1 1111111 1",
    "111 111 111",
    " 111111111",
    "  1111111",
    "  1     1",
    " 1       1 "
    ]
];

//bit maps for invader 2
var invader2BitMaps=[
    [
    "   1111111   ",
    " 11111111111",
    "111  111  111",
    "1111111111111",
    "11111   11111",
    "   1111111",
    "  11     11",
    "11         11 "
    ],
    [
    "   1111111   ",
    " 11111111111",
    "111  111  111",
    "1111111111111",
    "11111   11111",
    "   1111111",
    "  11     11",
    "    11 11"
    ]
];

//bit maps for invader 3
var invader3BitMap=[
"   11   ",
"  1111",
" 111111",
"11 11 11",
"11111111",
"  1  1",
" 1 11 1",
"1 1  1 1"
];

//bit maps for UFO
var ufoBitMap=[
    "     111111     ",
    "   1111111111",
    "  111111111111",
    " 11 11 11 11 11",
    "1111111111111111",
    "  111  11  111",
    "   1        1"
];

//draws sprite from bit map and makes image
var pixelArt=function(array, colors, s){
    var w=s;
    var h=s;
    for(var y=0; y<array.length; y++){
        for(var x=0; x<array[y].length; x++){
            var c=array[y][x];
            
            if(c!==" "){
                fill(colors[c-1]);
                
                rect(x*w+(w/2), y*h+(h/2), w+0.5, h+0.5);
            }
        }
    }
    
    return get(0, 0, array[0].length*(w), array.length*(h));
};

//loading stuff
var imCount=0;

//holds code for sprites before they are images and makes them images
var preGetIms=[
    //makes invader1 images
    function(){
        images.inv1[0]=pixelArt(invader1BitMaps[0], [color(100, 255, 0)], 10);
    },
    function(){
        images.inv1[1]=pixelArt(invader1BitMaps[1], [color(100, 255, 0)], 10);
    },
    //makes invader2 images
    function(){
        images.inv2[0]=pixelArt(invader2BitMaps[0], [color(0, 128, 255)], 8);
    },
    function(){
        images.inv2[1]=pixelArt(invader2BitMaps[1], [color(0, 128, 255)], 8);
    },
    //makes invader3 image
    function(){
        images.inv3=pixelArt(invader3BitMap, [color(255, 0, 0)], 12);
    },
    //makes UFo image
    function(){
        images.ufo=pixelArt(ufoBitMap, [color(255, 0, 100)], 10);
    },
    //makes turret image
    function(){
        images.turret=pixelArt(turretBitMap, [255], 10);
    },
    //makes powerup images
    function(){
        images.bomb=pixelArt(powerBitMap, [color(100, 0, 255)], 5);
    }
];

//load images
var load=function(g){
    //clear background
    background(255, 0, 0, 0);
    //make im
    preGetIms[imCount]();
    //next im
    imCount++;
    //next scene
    if(imCount > preGetIms.length-1){
        scene="menu";
    }
    background(255);
};
}

var Logo=function(){
    this.transFade=0;
    this.transSpeed=0;
    this.draw=true;
    this.pp=[{x:random(0, 400), y:-50, t:random(10, 50), gx:34, gy:190}, {x:random(0, 400), y
    :-50, t:random(10, 50), gx:34, gy:200}, {x:random(0, 400), y:-50, t:random(10, 50), gx:34,
    gy:180}, {x:random(0, 400), y:-50, t:random(10, 50), gx:34, gy:220}, {x:random(0, 400), y:-50, t:random(10, 50), gx:34, gy:210}, {x:random(0, 400), y:-50, t:random(10, 50), gx:39, gy:190}, {x:random(0, 400), y:-50, t:random(10, 50), gx:39, gy:200}, {x:random(0, 400), y:-50, t:random(10, 50), gx:39, gy:180}, {x:random(0, 400), y:-50, t:random(10, 50), gx:39, gy:220}, {x:random(0, 400), y:-50, t:random(10, 50), gx:39, gy:210}, {x:random(0, 400), y:-50, t:random(10, 50), gx:34, gy:170}, {x:random(0, 400), y:-50, t:random(10, 50), gx:39, gy:170}, {x:random(0, 400), y:-50, t:random(10, 50), gx:34, gy:230}, {x:random(0, 400), y:-50, t:random(10, 50), gx:39, gy:230}, {x:random(0, 400), y:-50, t:random(10, 50), gx:44, gy:170}, {x:random(0, 400), y:-50, t:random(10, 50), gx:49, gy:170}, {x:random(0, 400), y:-50, t:random(10, 50), gx:54, gy:170}, {x:random(0, 400), y:-50, t:random(10, 50), gx:59, gy:170}, {x:random(0, 400), y:-50, t:random(10, 50), gx:64, gy:170}, {x:random(0, 400), y:-50, t:random(10, 50), gx:64, gy:180}, {x:random(0, 400), y:-50, t:random(10, 50), gx:64, gy:190}, {x:random(0, 400), y:-50, t:random(10, 50), gx:64, gy:200}, {x:random(0, 400), y:-50, t:random(10, 50), gx:59, gy:180}, {x:random(0, 400), y:-50, t:random(10, 50), gx:59, gy:190}, {x:random(0, 400), y:-50, t:random(10, 50), gx:59, gy:200}, {x:random(0, 400), y:-50, t:random(10, 50), gx:54, gy:200}, {x:random(0, 400), y:-50, t:random(10, 50), gx:49, gy:200}, {x:random(0, 400), y:-50, t:random(10, 50), gx:44, gy:200}];
    this.hw=0;
    this.hh=0.01;
    this.ny=500;
    this.ey=-100;
    this.eys=0;
    this.time=0;
    this.as=0;
    this.sx=500;
    this.sa=50;
    this.g=0;
    this.y=0;
    this.gx=800;
};

Logo.prototype.display=function(){
    if(mouseIsPressed){
        this.time=848;
    }
    
    
    pushMatrix();
    
    scale(width/400, height/400);
        
    rectMode(CENTER);
    
    if(this.draw){
        pushMatrix();
        
        translate(25, this.y);
        
        background(255);
        
        noStroke();
        
        fill(0, this.g, 0);
        
        for(var i=0; i<this.pp.length; i++){
            rect(this.pp[i].x-15, this.pp[i].y, 6, 10);
            if(this.time > this.pp[i].t){
                this.pp[i].x+=(this.pp[i].gx-this.pp[i].x)/10;
                this.pp[i].y+=(this.pp[i].gy-this.pp[i].y)/10;
            }
        }
        
        pushMatrix();
        
        translate(88, 200);
        scale(this.hw, this.hh);
        rect(-20, 0, 10, 70);
        rect(-5, 0, 40, 10);
        rect(10, 15, 10, 40);
        
        popMatrix();
        
        if(this.time > 60){
            if(this.hw <= 1){
                this.hw+=(sin(this.time*20)+0.5)/40;
            }
            
            if(this.hh <= 1){
                this.hh+=(sin(this.time*20)+1)/40;
            }
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 180, 10, 5);
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 185, 10, 5);
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 197, 15, 5);
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 202, 15, 5);
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 207, 15, 5);
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 212, 15, 5);
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 217, 15, 5);
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 222, 15, 5);
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 227, 15, 5);
        }
        
        if(this.time > 120+random(0, 40)){
            rect(120, 232, 15, 5);
        }
        
        pushMatrix();
        
        translate(144, this.ny+10);
        rotate(1000-(this.ny*5));
        
        rect(0, 0, 10, 50);
        rect(30, 6, 10, 40);
        rect(15, -9, 40, 10);
        
        popMatrix();
        
        pushMatrix();
        
        translate(194, this.ey+12);
        
        rect(0, 5, 10, 40);
        rect(30, 0, 10, 20);
        rect(15, -11, 40, 10);
        rect(15, 5, 40, 10);
        rect(15, 20, 40, 10);
        popMatrix();
        
        if(this.time > 160){
            this.ny+=(200-this.ny)/10;
        }
        
        if(this.time > 180){
            this.ey+=this.eys;
            this.eys+=0.2;
            if(this.ey >= 200){
                this.eys*=-0.3;
                this.ey=200;
            }
        }
        
        pushMatrix();
        
        translate(244, 212);
        
        rect(0, 3, 10, this.as-(this.as/8));
        rect(30, 5, 10, this.as);
        rect(15, -11, this.as, 10);
        rect(15, 16, this.as, 10);
        popMatrix();
        
        if(this.time > 260 && this.as < 40){
            this.as++;
        }
        
        pushMatrix();
        
        translate(this.sx, 212+this.sa*sin(this.time*5));
        
        rect(0, -1, 10, 20);
        rect(30, 9, 10, 20);
        rect(15, 4, 40, 10);
        rect(15, -11, 40, 10);
        rect(15, 20, 40, 10);
        popMatrix();
        
        if(this.time > 300){
            this.sx+=(293-this.sx)/20;
            this.sa+=(0-this.sa)/30;
        }
        popMatrix();
        
        if(this.time > 540){
            this.g+=(230-this.g)/10;
            this.y+=(-35-this.y)/5;
            this.gx+=(200-this.gx)/25;
        }
        
        textAlign(CENTER, CENTER);
        textFont(createFont("cursive"), 50);
        text(String.fromCharCode(0x24bc)+String.fromCharCode(0x24c7)+String.fromCharCode(0x24ba)+String.fromCharCode(0x24ba)+String.fromCharCode(0x24c3)+String.fromCharCode(0x24ba), this.gx, 235);
    }
    
    this.time+=2;
    
    if(this.time === 850){
        this.transSpeed=5;
    }
    if(this.transFade > 255){
        this.transSpeed=-5;
        this.draw=false;
    }
    
    fill(255, 255, 255, this.transFade);
    rect(200, 200, 400, 400);
    
    this.transFade+=this.transSpeed;
    
    popMatrix();
};

var logo=new Logo();

//basic bullet
var Bullet=function(x, y, xs, ys, type){
    //position
    this.x=x;
    this.y=y;
    //speed
    this.xs=xs;
    this.ys=ys;
    //size
    this.w=5;
    this.h=10;
    //good or bad
    this.type=type;
};

//display bullet
Bullet.prototype.display=function(){
    fill(255, 150, 0);
    pushMatrix();
    translate(this.x, this.y);
    rotate(atan2(this.ys, this.xs)+90);
    rect(0, 0, 5, 10);
    popMatrix();
};

//update bullet
Bullet.prototype.update=function(){
    this.x+=this.xs;
    this.y+=this.ys;
};

//is the bullet off of the screne?
Bullet.prototype.isOff=function(){
    if(this.x > 520 || this.x < -20 || this.y > 520 || this.y < -20){
        return true;
    }
};

//holds all bullets
var bullets=[];

//invader object
var Invader=function(x, y, xs, t, s, ys, next){
    //position
    this.x=x;
    this.y=y;
    //speed
    this.xs=xs;
    this.ys=ys || 0;
    //type
    this.type=t;
    //images
    this.ims=[];
    this.makeType=function(){
        //set image
        if(this.type===1){
            this.ims=images.inv1;
        }else if(this.type===2){
            this.ims=images.inv2;
        }else if(this.type===3){
            this.ims.push(images.inv3);
        }else{
            this.ims=images.inv1;
        }
        //size
        this.w=this.ims[0].width/s;
        this.h=this.ims[0].height/s;
    };
    //image num
    this.im=0;
    //allows for consistent downward movement
    this.startY=0;
    //which way next
    this.nextXs=0;
    if(this.x > 250){
        this.nextXs=-next;
    }else{
        this.nextXs=next;
    }
    this.makeType();
};

//dispay invader
Invader.prototype.display=function(){
    image(this.ims[this.im], this.x, this.y, this.w, this.h);
    if(frameCount % 30 === 0){
        this.im++;
        if(this.im >= this.ims.length){
            this.im=0;
        }
    }
};

//update invader
Invader.prototype.update=function(group){
    this.x+=this.xs;
    this.y+=this.ys;
    
    if(!group){
        group={};
    }
    
    if(group.down || this.x > width-this.w*0.7 || this.x < this.w*0.7){
        if(this.xs !== 0){
            this.nextXs=-this.xs;
            this.ys=abs(this.xs);
            this.xs=0;
            this.startY=this.y;
            if(this.nextXs < 0){
                this.x-=5;
            }else{
                this.x+=5;
            }
        }
        group.down=true;
    }
    
    if(this.xs===0 && this.y > this.startY + 40){
        group.down=false;
        this.ys=0;
        this.xs=this.nextXs;
    }
};

// is the invader dead
Invader.prototype.isDead=function(){
    for(var i=bullets.length-1; i>=0; i--){
        if(bullets[i].type==="good" && collide(this, bullets[i])){
            score+=round(this.w)*10;
            explode(this.x, this.y, 3, colors[this.type-1]);
            if(sound){
                playSound(getSound("retro/hit2"));
            }
            if(this.w > 40){
                explode(this.x, this.y, 2, colors[this.type-1]);
                explode(this.x, this.y, 1, colors[this.type-1]);
                pops.push({x:this.x, y:this.y, s:150, ss:0, col:colors[this.type-1]});
            }
            if(this.type > 1){
                this.type--;
                this.makeType();
                bullets.splice(i, 1);
                break;
            }else{
                bullets.splice(i, 1);
                return true;
            }
        }
    }
};

//holds all invaders
var invaders=[];

//ufos
var UFO=function(){
    this.x=-100;
    this.y=random(50, 300);
    this.w=images.ufo.width/2;
    this.h=images.ufo.height/2;
    this.health=20;
};

//display ufo
UFO.prototype.display=function(){
    image(images.ufo, this.x, this.y, this.w, this.h);
};

//update ufo
UFO.prototype.update=function(){
    if(this.x > 100 && this.x < 400 && frameCount % 100 === 0){
        invaders.push(new Invader(this.x, this.y, random() < 0.5 ? -2 : 2, 1, 4));
    }
    
    this.x+=0.5;
    for(var i=bullets.length-1; i>=0; i--){
        if(collide(this, bullets[i])){
            if(sound){
                playSound(getSound("retro/hit2"));
            }
            this.health--;
            explode(this.x, this.y, 8, color(255, 0, 100));
            bullets.splice(i, 1);
            break;
        }
    }
    if(this.health <= 0){
        score+=5000;
        pops.push({x:this.x, y:this.y, s:0, col:color(255, 0, 100)});
        return true;
    }
};

//holds all ufos
var ufos=[];

//turret
var Turret=function(x, y){
    //position
    this.x=x;
    this.y=y;
    //size
    this.w=50;
    this.h=30;
    //shooting stuff
    this.fireRate=60;
    //number of lives left
    this.lives=3;
};

//Display turret
Turret.prototype.display=function(){
    image(images.turret, this.x, this.y, this.w, this.h);
};

//shoot
Turret.prototype.shoot=function(i){
    if(frameCount % this.fireRate === 0){
        var angle=atan2(mouseY-this.y, this.x-mouseX)-90;
        var xs=7*sin(angle);
        var ys=7*cos(angle);
        
        bullets.push(new Bullet(this.x, this.y-10, xs, ys, "good"));
    }
};

//holds all turrets
var turrets=[new Turret(50, 475), new Turret(250, 475), new Turret(450, 475)];

//manages a group of invaders
var Group=function(t){
    //how many times have we sped up
    this.spedNum=0;
    //all invaders in group
    this.invaders=[];
    //moving down?
    this.down=false;
    //types of groups
    if(t===0 || first){
        for(var x=50; x<350; x+=50){
            for(var y=50; y<200; y+=40){
                if(y <= 50){
                    this.invaders.push(new Invader(x, y, 0.7, 3, 3));
                }else if(y <= 90){
                    this.invaders.push(new Invader(x, y, 0.7, 2, 3));
                }else{
                    this.invaders.push(new Invader(x, y, 0.7, 1, 3));
                }
            }
        }
    }else if(t===1){
        for(var x=200; x<351; x+=150){
            for(var y=50; y<181; y+=130){
                this.invaders.push(new Invader(x, y, 0.7, 3, 1));
            }
        }
    }else if(t===2){
        for(var y=50; y<120; y+=11){
            for(var x=50; x<150; x+=16){
                this.invaders.push(new Invader(x, y, 1, random() < 0.7 ? 1 : 2, 8));
            }
        }
    }else if(t===3){
        for(var y=50; y<85; y+=14){
            for(var x=50; x<150; x+=16){
                this.invaders.push(new Invader(x, y, 1, random() < 0.25 ? 1 : 3, 8));
            }
        }
    }
    //type
    this.type=t;
    
    first=false;
};

//runs the group
Group.prototype.run=function(){
    var hyper=random();
    if(hyper <= 0.0005){
        this.spedNum++;
    }
    
    for(var i=this.invaders.length-1; i>=0; i--){
        if(hyper < 0.0005  && this.spedNum < 3){
            this.invaders[i].xs*=2;
        }
        this.invaders[i].display();
        this.invaders[i].update(this);
        for(var j=turrets.length-1; j>=0; j--){
            if(collide(this.invaders[i], turrets[j])){
                scene="post game";
            }
        }
        if(this.invaders[i].isDead() || this.invaders[i].y > 600){
            if(this.type===1 && this.invaders[i].w > 40){
                this.invaders.push(new Invader(this.invaders[i].x-23, this.invaders[i].y-23, this.invaders[i].xs || -this.invaders[i].nextXs, 3, 3));
                this.invaders.push(new Invader(this.invaders[i].x+23, this.invaders[i].y-23, this.invaders[i].xs || -this.invaders[i].nextXs, 3, 3));
                this.invaders.push(new Invader(this.invaders[i].x+23, this.invaders[i].y+23, this.invaders[i].xs || -this.invaders[i].nextXs, 3, 3));
                this.invaders.push(new Invader(this.invaders[i].x-23, this.invaders[i].y+23, this.invaders[i].xs || -this.invaders[i].nextXs, 3, 3));
            }
            this.invaders.splice(i, 1);
            score+=500;
            break;
        }
    }
};

//ends group 
Group.prototype.die=function(){
    if(this.invaders.length===0){
        score+=10000;
        return true;
    }
};

//holds all groups
var groups=[];

//bomb object
var Bomb=function(){
    //position
    this.x=530;
    this.y=420;
    //size
    this.w=40;
    this.h=30;
    //is it dead
    this.dead=false;
};

//display bomb
Bomb.prototype.display=function(){
    image(images.bomb, this.x, this.y, this.w, this.h);
};

//update bombs
Bomb.prototype.update=function(){
    this.x+=6*sin(frameCount*5)-6;
    for(var i=bullets.length-1; i>=0; i--){
        if(collide(bullets[i], this)){
            bullets.splice(i, 1);
            this.dead=true;
            break;
        }
    }
    
    if(this.dead){
        pops.push({x:this.x, y:this.y, s:0, col:color(150, 0, 200)});
        for(var a=120; a<240; a+=2){
            bullets.push(new Bullet(this.x, this.y, 6*sin(a), 6*cos(a), "good")); 
        }
        if(sound){
            playSound(getSound("retro/boom1"));
        }
    }
};

//holds all bombs
var bombs=[];

//runs particles
var runParticles=function(p){
    for(var i=p.length-1; i>=0; i--){
        p[i].t++;
        fill(p[i].col);
        pushMatrix();
        translate(p[i].x, p[i].y);
        rotate(atan2(p[i].ys, p[i].xs)+90);
        rect(0, 0, 5, 10);
        popMatrix();
        
        p[i].x+=p[i].xs;
        p[i].y+=p[i].ys;
        
        if(p[i].t > 50){
            p.splice(i, 1);
        }
    }
};

//runs pops
var runPops=function(p){
    for(var i=p.length-1; i>=0; i--){
        if(!p[i].ss){
            if(p[i].s > 0){
                p[i].ss=-3;
            }else{
                p[i].ss=3;
            }
            if(sound){
                playSound(getSound("retro/boom2"));
            }
        }
        fill(p[i].col);
        ellipse(p[i].x+(10*sin(frameCount*65)), p[i].y+(10*sin(frameCount*50)), p[i].s, p[i].s);
        ellipse(p[i].x+(-10*sin(frameCount*60)), p[i].y+(-10*sin(frameCount*55)), p[i].s, p[i].s);
        p[i].s+=p[i].ss;
        if(p[i].s <= 0){
            p.splice(i, 1);
            break;
        }else if(p[i].s > 150){
            p.splice(i, 1);
            break;
        }
    }
};

//holds the WHOLE game
var game=function(){
    gsc++;
        
    //add everything
    if(groups.length===0 || gsc % gsp === 0){
        gsc=0;
        var g=random();
        if(g < 0.25){
            groups.push(new Group(1));
        }else if(g < 0.80){
            groups.push(new Group(0));
        }else if(g < 0.90){
            groups.push(new Group(2));
        }else{
            groups.push(new Group(3));
        }
        if(gsp > 1300){
            gsp-=50;
        }
    }
    
    //add ufos
    if(frameCount % 1000 === 0){
        ufos.push(new UFO());
    }
    
    //add bombs
    if(frameCount % 2500 === 0){
        bombs.push(new Bomb());
    }
    
    //background
    fill(0, 0, 0, 50);
    rect(250, 250, 500, 500);
    
    //run bullets
    for(var i=bullets.length-1; i>=0; i--){
        bullets[i].display();
        bullets[i].update();
        if(bullets[i].isOff()){
            bullets.splice(i, 1);
            break;
        }
    }
    
    //run turrets
    for(var i=turrets.length-1; i>=0; i--){
        turrets[i].display();
        turrets[i].shoot(i);
    }
    
    //run bombs
    for(var i=bombs.length-1; i>=0; i--){
        bombs[i].display();
        bombs[i].update();
        if(bombs[i].dead || bombs.x < -20){
            bombs.splice(i, 1);
            break;
        }
    }
    
    //run loan invaders
    for(var i=invaders.length-1; i>=0; i--){
        invaders[i].display();
        invaders[i].update();
        if(invaders[i].isDead()){
            invaders.splice(i, 1);
            if(sound){
                playSound(getSound("retro/hit2"));
            }
            break;
        }
        for(var j=turrets.length-1; j>=0; j--){
            if(collide(this.invaders[i], turrets[j])){
                scene="post game";
            }
        }
    }
    
    //run groups
    for(var i=groups.length-1; i>=0; i--){
        groups[i].run();
        if(groups[i].die()){
            groups.splice(i, 1);
            break;
        }
    }
    
    //run ufos
    for(var i=ufos.length-1; i>=0; i--){
        ufos[i].display();
        if(ufos[i].update() || ufos[i].x > 600){
            ufos.splice(i, 1);
            break;
        }
    }
    
    //run efects
    runParticles(particles);
    runPops(pops);
    
    textSize(20);
    fill(255);
    var scoreTxt=score.toString().split("");
    var finalScore="";
    for(var i=scoreTxt.length-4; i>=0; i-=3){
        scoreTxt[i]+=",";
    }
    for(var i=0; i<scoreTxt.length; i++){
        finalScore+=scoreTxt[i];
    }
    
    scoreTxt=scoreTxt.toString();
    
    text("Score : "+finalScore, 250, 20);
    
    score++;
    
    if(score > highScore){
        highScore=score;
    }
};

//makes the menu
var menu=function(){
    fill(0, 0, 0, 50);
    rect(250, 250, 500, 500);
    
    runParticles(particles);
    
    textSize(50);
    fill(255, 0, 0);
    textFont(createFont("Copperplate Gothic Light"));
    text("Space Invaders", 250, 60);
    textSize(120);
    fill(colors[0]);
    textFont(createFont("Copperplate Gothic Bold"));
    text("Chaos", 250, 150);
    
    var ims=[images.inv1[0], images.inv2[0], images.inv3, images.ufo];
    for(var i=0; i<4; i++){
        if(frameCount % 30 === 0){
            explode(64+i*120, 220, 3, colors[i] || color(255, 0, 100));
        }
        image(ims[i], 64+i*120, 220, ims[i].width/1.5, ims[i].height/1.5);
    }
    
    fill(colors[1]);
    
    textAlign(LEFT, CENTER);
    textSize(20);
    textFont(createFont("Copperplate Gothic Light"));
    text("high score :\nAnthony - 1,374,897", 30, 410);
    text("Instructions :\nHoover to shoot.\nShoot everything!", 30, 325);
    textAlign(CENTER);
    
    image(images.inv1[1], 365, 363, images.inv1[1].width*2, images.inv1[1].height*2);
    
    textSize(30);
    fill(0);
    text("Play", 365, 395);
};

//the scene after the gameSS
var postGame=function(){
    fill(0, 0, 0, 10);
    rect(250, 250, 600, 600);
    
    var scoreTxt=score.toString().split("");
    var finalScore="";
    for(var i=scoreTxt.length-4; i>=0; i-=3){
        scoreTxt[i]+=",";
    }
    for(var i=0; i<scoreTxt.length; i++){
        finalScore+=scoreTxt[i];
    }
    
    var highScoreTxt=highScore.toString().split("");
    var finalHighScore="";
    for(var i=highScoreTxt.length-4; i>=0; i-=3){
        highScoreTxt[i]+=",";
    }
    for(var i=0; i<scoreTxt.length; i++){
        finalHighScore+=highScoreTxt[i];
    }
    
    textSize(80);
    fill(255, 255, 255, 20);
    text("Game Over", 250+3*sin(frameCount * 40), 200);
    textSize(40);
    text("Score : "+finalScore, 250+3*sin(frameCount * 40), 280);
    textSize(30);
    text("Your High Score : "+finalHighScore, 250+3*sin(frameCount * 40), 320);
    textSize(20);
    text("Click to re-play.", 250, 370);
    
};

draw= function() {
    if(scene==="load"){
        load();
    }else if(scene==="menu"){
        menu();
    }else if(scene==="game"){
        game();
    }else{
        postGame();
    }
    
    if(logo.transFade > -1){
        logo.display();
    }
    
    cursor(CROSS);
};

mouseReleased=function(){
    if(scene==="menu"){
        scene="game";
        particles=[];
    }else if(scene==="post game"){
        scene="game";
        pops=[];
        particles=[];
        bombs=[];
        invaders=[];
        groups=[];
        ufos=[];
        score=0;
        first=true;
        gsc=0;
        gsp=2000;
    }
};