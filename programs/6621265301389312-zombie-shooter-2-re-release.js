//if you would like to add a gun spin off this program delete normal code make the graphics and approximate damage and let me know you WILL get credit for this


















//no 100x100 glitch
size(400,400,P2D);
//scene
var scene = 0;
//don't
var money = 0;
//trust me no
var score = 0;
//make the text go right spot
textAlign(CENTER,CENTER);
//object cause KWC reasons
var keys = {};
//key pressed
keyPressed = function(){
    keys[keyCode] = true;
};//key released
keyReleased = function(){
    keys[keyCode] = false;
};
//no rounding!
smooth();
//vars for next stuff
var clicking = false;
var click = false;
//pressed mouse
function mousePressed(){
    clicking = true;
}
//released mouse
function mouseReleased(){
    clicking = false;
    click = true;
}
//you have not lost yet...
var lose = false;
//arrays for object calling
var bullets = [];
var enemies = [];
var obst = [];
//causes health increase for enemies
var difficulty = 0;

//vars for begining animation
var button1x = -80;
var button2x = 400;
var titleY = -50;
//vars for the transition
var i1;
var i2;
var splitter = false;
var move = false;
var x1 = 0;
var y1 = 0;
var x2 = 0;
var y2 = 0;
var rotation1 = 0;
var rotation2 = 0;
var down = false;
var transitioner = false;
var scener = 0;
var Ttimer = 0;
//gun stuffs and no don't even think about it
var guns = [
    
    {//pistol 0
        reload: 15,
        vel: 5,
        dmg: 15,
        num: 1,
        acc: 0.2,
        ammo: 15,
        rld: 30,
        owned: true
    },
    {//tommy 1
        reload: 5,
        vel: 10,
        dmg: 10,
        num: 1,
        acc: 0.2,
        ammo: 50,
        rld: 80,
        owned: false
    },{//mossberg shotgun 2
        reload: 20,
        vel: 10,
        dmg: 3,
        num: 25,
        acc: 0.5,
        ammo: 2,
        rld: 40,
        owned: false
    },{//PKM (LMG) 3
        reload: 5,
        vel: 15,
        dmg: 15,
        num: 1,
        acc: 0.2,
        ammo: 100,
        rld: 100,
        owned: false
    
    },
    {//AWM (sniper) 4
        reload: 40,
        vel: 15,
        dmg: 200,
        num: 1,
        acc: 0.001,
        ammo: 10,
        rld: 60,
        owned: false
    },{//origin 12 combat shotgun 5
        reload: 20,
        vel: 10,
        dmg: 10,
        num: 30,
        acc: 0.25,
        ammo: 12,
        rld: 60,
        owned: false,
    },{//HDR 6
        reload: 15,
        vel: 15,
        dmg: 250,
        num: 1,
        acc: 0.001,
        ammo: 10,
        rld: 40,
        owned: false
    },{
        reload: 50,
        vel: 25,
        dmg: 50,
        num: 1,
        acc: 0,
        ammo: 3,
        rld: 100,
        owned: false
},
    ];
//base player function up here because reasons involving buttons
function player(x,y){
    this.x = x;
    this.y = y;
    this.gun = 0;
    this.h = 100;
    this.radi = 10;
    this.timer = 0;
    this.volley = 0;
    this.ex = 174;
    this.oammo = guns[this.gun].ammo;
    this.bolt = false;
    this.eyefill = color(0, 0, 0);
    this.reg = 0;
}
//player object calling
var player1 = new player(200,200);
//buttons
function button(x,y,end,txt){
    var i = intersect(x,y,x+80,y+40,mouseX,mouseY,mouseX,mouseY);
    fill(255, 0, 0);
    rect(x,y,80,30);
    fill(0);
    textSize(14);
    text(txt,x+40,y+15);
    
    if(i && click === true){
        if(end === 0){
        player1.h = 100;
        player1.x = 200;
        player1.y = 200;
        enemies = [];
        bullets = [];
        player1.gun = 0;
        money = 0;
        button1x = -80;
        button2x = 400;
        titleY = -50;
        }
        scener = end;
        transitioner = true;
    }
}

function sbutton(x,y,gun,txt,cost){
    fill(255, 0, 0);
    rect(x,y,80,30);
    fill(0);
    text(txt,x+40,y+15);
    fill(255, 0, 0);

    var i = intersect(mouseX,mouseY,mouseX,mouseY,x,y,x+80,y+30);
    if(i){
        if(click === true && money >= cost && guns[gun].owned === false){
        player1.gun = gun;
        money -= cost;

        player1.oammo = guns[player1.gun].ammo;
        guns[player1.gun].owned = true;
        
        }
        else if (money < cost){
            fill(255, 0, 0);
            text('you are too poor it costs '+ cost,x+55,y+40);

        }
        else if (click === true && guns[gun].owned === true){
            player1.gun = gun;
        }
        
    }
    else if(guns[gun].owned === false){
        text('cost '+cost,x+30,y+41);
    }
    if(guns[gun].owned  === true){

        if(player1.gun === gun){
            text('equipped',x+40,y+40);
        }
        else{
            text('bought',x+40,y+40);    
        }
    }

}

//collision function
function cc(thing1,thing2){
    var dx = thing2.x-thing1.x;
    var dy = thing2.y-thing1.y;
    var d = sqrt(dx*dx+dy*dy);
    dx /= d;
    dy /= d;
    var di = dist(thing1.x,thing1.y,thing2.x,thing2.y);

    var a = thing1.radi+thing2.radi;

    if(di < a){
        var ad = a-di;
        thing1.x -= dx*ad;
        thing1.y -= dy*ad;

    }

}



var transition = function(scenenum){
    if(rotation1 === 0){
        splitter = true;
    }
    if(splitter === true){
        i2 = get(200,0,400,400);
        i1 = get(0,0,200,400);
        move = true;

        splitter = false;
    }

    if(move === true){
        Ttimer ++;
        if (Ttimer < 30){
            y1 -= 5;
            y2 -= 5;
        }
        scene = scenenum;
        translate(x1,y1+400);
        rotate (rotation1);
        image(i1,0,-400);
        resetMatrix();
        
        translate(x2+400,y2+400);
        rotate(rotation2);
        image(i2,-200,-400);

        if(rotation1 > -90){

        
        rotation1 -= 3;
        x1 -= 2;
        y1 -= 2;
        rotation2 += 3;
        x2 += 2;
        y2 -= 2;
        }
        else{
            splitter = false;
            rotation1 = 0;
            i2 = 0;
            i1 = 0;
            x1 = 0;
            y1 = 0;
            x2 = 0;
            y2 = 0;
            rotation1 = 0;
            rotation2 = 0;
            transitioner = false;
            scener = 0;
            Ttimer = 0;
        }
        resetMatrix();
    }
};


function bullet(x,y,dx,dy){
    var speed = random(0.9 * guns[player1.gun].vel, 1.1 * guns[player1.gun].vel);
    var ro = random(-guns[player1.gun].acc/2, guns[player1.gun].acc/2); // random othog length
    var dx = mouseX - 200;
    var dy = mouseY - 200;
    var d = sqrt(dx*dx + dy*dy);
    dx /= d;
    dy /= d;
    this.x = x+dx*30;
    this.y = y+dy*30;
    this.a = atan2(mouseY-200,mouseX-200);
    this.as = this.a/180;
    this.random = random(-guns[player1.gun].acc,guns[player1.gun].acc)*this.as;
    this.dx = speed * (dx + ro*dy);
    this.dy = speed * (dy - ro*dx);
    this.d = sqrt(this.dx*this.dx+this.dy*this.dy);

    this.dist = 0;

}

function enemy(x,y,trgt){
    this.x = x;
    this.y = y;
    this.dx = 0;
    this.dy = 0;
    this.d = 0;
    this.trgt = trgt;
    this.a = 0;
    this.h = random(50,150+difficulty);
    this.radi = 10;
    this.prevX = 0;
    this.prevY = 0;
    this.rTimer = 0;
    this.collide = false;
    this. age = 0;
    
    this.speed = difficulty/2+3;
}

function pobs(x,y,radi){
    this.x = x;
    this.y = y;
    this.radi = radi;
}

player.prototype.draw = function() {
    pushMatrix();
    translate(200,200);
    rotate(this.a+90);
    translate(-200,-200);
    fill(255, 132, 0);
    ellipse(200,200,20,20);
    fill(255);
    ellipse(196,197,5,5);
    ellipse(204,197,5,5);
    noStroke();
    fill(20);
    ellipse(196,196.5,2.5,2.5);
    
    fill(this.eyefill);
    ellipse(204,196.5,2.5,2.5);
    


    strokeWeight(4);
    translate(0,5);
    strokeWeight(1);
    //different gun sprites
    switch(this.gun){
        case 0://pistol
            fill(255, 132, 0);
            ellipse(197,183,4,5);
            ellipse(203,183,4,5);
            fill(0);
            rect(198,175,3,10);
        break;
        case 1://tommy
            fill(255, 132, 0);
            ellipse(197,175,4,5);
            ellipse(204,183,4,5);
            fill(0);
            rect(198,165,4,20);
            rect(188,179,11,5);
        break;
        case 2://mossberg
            fill(255, 132, 0);
            ellipse(196,this.ex,4,5);
            ellipse(204,183,4,5);
            fill(0);
            rect(197,162,5,23);
            fill(138, 138, 138);
            noStroke();
            rect(199.5,161,1,24);
            strokeWeight(1);
            stroke(0);
        break;
        case 3://PKM
            fill(0);
            rect(198,144,3,42);
            rect(197,160,5,25);
            rect(196.5,164,6,15);
            rect(193,166,5,8);
            fill(255, 234, 0);
            strokeWeight(0.3);
            rect(193,168,2,5);
            rect(196,168,2,5);
            rect(190,168,2,5);


            fill(255, 153, 0);
            ellipse(196,177,4,5);
            ellipse(204,182,4,5);
        break;
        case 4://AWM
            fill(255, 153, 0);
            ellipse(196,185,4,5);
            ellipse(204,this.ex,4,5);
            fill(0);
            rect(198,156,3,20);
            rect(197,170,5,14);
            rect(200,this.ex-1.5,5,1);
            
        break;
        case 5://origin 12 shotgun
            fill(255, 153, 0);
            ellipse(204,183,4,5);
            ellipse(194,171,4,5);
            fill(0);
            rect(197.5,164,5,22);
            rect(192,170,10,3);
            rect(198.5,162,3,10);
        break;
        case 6:
            fill(255, 153, 0);
            ellipse(196,185,4,5);
            ellipse(203,176,4,5);
            fill(0);
            rect(198,156,3,20);
            rect(197,170,5,14);
            rect(196,176,4,1);            
            
            
        break;
        case 7:
            fill(61, 0, 61);
            rect(205,173,3,10);
            fill(255, 132, 0);
            ellipse(207,182,4,5);
        break;


    }

    //different health looks
    switch(this.h){
       
        case 90:
            pushMatrix();
            stroke(255, 0, 0);
            strokeWeight(1);
            translate(0,-5);
            line(200,200,202,202);
            popMatrix();

        break;
        case 80:
            pushMatrix();
            stroke(255, 0, 0);
            strokeWeight(1);
            translate(0,0);
            triangle(200,200,202,202,200,199);
            popMatrix();
        break;
        case 70:
            pushMatrix();
            stroke(255, 0, 0);
            strokeWeight(1);
            translate(0,0);
            triangle(200,200,202,202,200,199);
            popMatrix();
            this.eyefill = color(148, 148, 148);
        break;
        case 60:
            pushMatrix();
            stroke(255, 0, 0);
            strokeWeight(1);
            translate(0,0);
            triangle(200,200,202,202,200,199);
            popMatrix();
            this.eyefill = color(148, 148, 148);
        break;
        case 50:
            pushMatrix();
            stroke(255, 0, 0);
            strokeWeight(1);
            translate(0,0);
            triangle(200,200,202,202,200,199);
            popMatrix();
            this.eyefill = color(148, 148, 148);
        break;
        case 40:
            pushMatrix();
            stroke(255, 0, 0);
            strokeWeight(1);
            translate(0,0);
            triangle(200,203,202,202,200,199);
            line(206,190,201,193);
            popMatrix();
            this.eyefill = color(148, 148, 148);
        
        
        break;
        case 30:
            pushMatrix();
            stroke(255, 0, 0);
            strokeWeight(1);
            translate(0,0);
            triangle(200,203,202,202,200,199);
            line(206,190,201,193);
            popMatrix();
            this.eyefill = color(148, 148, 148);
        
        
        break;
        case 20:
            pushMatrix();
            stroke(255, 0, 0);
            strokeWeight(1);
            translate(0,0);
            triangle(200,203,202,202,200,199);
            line(206,190,201,193);
            fill(245, 245, 245);
            quad(200,192,204,200,195,200,195,197);
            popMatrix();
            this.eyefill = color(148, 148, 148); 
        break;
        case 10:
            pushMatrix();
            stroke(255, 0, 0);
            strokeWeight(1);
            translate(0,0);
            triangle(200,203,202,202,200,199);
            line(206,190,201,193);
            fill(240, 240, 240);
            quad(200,192,204,200,195,200,195,197);
            popMatrix();
            this.eyefill = color(148, 148, 148);     
            
            
        break;
      
    }
    stroke(0);
    strokeWeight(0.5);
    fill(0, 255, 0);
    rect(200-this.h/4,220,this.h/2,5);
    fill(255, 111, 0);
    rect(200-guns[this.gun].ammo*25/this.oammo,210,guns[this.gun].ammo*50/this.oammo,5);
    strokeWeight(1);
    popMatrix();
    
};
player.prototype.update = function(){
    //movement
    if(keys[87]){
        this.y -= 5;
    }
    if(keys[83]){
        this.y += 5;
    }
    if(keys[65]){
        this.x -= 5;
    }
    if(keys[68]){
        this.x += 5;
    }
    //shooting the gun
    if(clicking === true && this.timer > guns[this.gun].reload && guns[this.gun].ammo > 0){
        //shoots all the bullets
        for(var i = 0; i < guns[this.gun].num; i ++){
        bullets.push(new bullet(this.x,this.y,mouseX-200,mouseY-200));
        this.volley ++;
        
        }
        //if the gun is a certain type activate animation!
        if(this.gun === 4 || this.gun === 2){
            this.bolt = true;
        }
        //decreases ammo
        guns[this.gun].ammo --;
        //resets timer
        this.timer = 0;

    }
    //runs animation
    if(this.bolt === true){
        if(this.ex < 180){
            this. ex += 0.7;
        }
        else{this.bolt = false;}
    }
    //more
    else{
        if(this.ex > 175){
            this. ex -= 0.7;
        }
        
    }
    //reloads
    if(guns[this.gun].ammo === 0){
        if(this.timer > guns[this.gun].rld){
            guns[this.gun].ammo = this.oammo;
        }
    }
    //resets volley so the for loop runs again
    this.volley = 0;
    //increases timer
    this.timer ++;
    //affects enemy things that can not be affected inside enemy functions
    for(var i = enemies.length-1; i >=0; i --){
        //checks player distance
        var d = dist(this.x,this.y,enemies[i].x,enemies[i].y);
        //ow
        if(d < 20){
            this.h -= 10;
            enemies.splice(i,1);
            score ++;
            //skippy frame since remvey thing (just an extra contingency)
            continue;
        }
        if(enemies[i].age > 1000){
            enemies.splice(i,1);
        }
        //checks health if low enough DIE
        if(enemies[i].h <= 0){
            money += 10;
            enemies.splice(i,1);
        }
    }
    //bullet!
    for(var i = bullets.length-1; i >= 0; i --){
        //bullet no escapey!
        if(bullets[i].x > 2000){
            bullets.splice(i,1);
        }
        else if (bullets[i].x < -2000){ 
            bullets.splice(i,1);
        }
        else if (bullets[i].y > 2000){
            bullets.splice(i,1);
        }
        else if (bullets[i].y < -2000){
            bullets.splice(i,1);
        }
    }
    //checks player health
    if(this.h <= 0){
        lose = true;
    }
    //player no escapey
    if(this.x > 1990){
        this.x -= 5;
    }
    if(this.x < -1990){
        this.x += 5;
    }
    if(this.y > 1990){
        this.y -= 5;
    }
    if(this.y < -1990){
        this.y += 5;
    }
    //roatey!
    this.a = atan2(mouseY-200,mouseX-200);
    //you died :(
    if(this.h === 0){
        scene = 5;
    }
    if(this.h < 100){
        this.reg += 0.05;
        if(this.reg >= 10){
            this.h += 10;
            this.reg = 0;
        }

    }


};

bullet.prototype.draw = function() {
    pushMatrix();
    fill(255, 234, 0);
    translate(this.x,this.y);
    rotate(this.a);
    ellipse(0,0,10,5);
    popMatrix();
};
bullet.prototype.update = function(){

    
    this.x += this.dx;
    this.y += this.dy;
    
    this.a = atan2(this.dy,this.dx);

};

enemy.prototype.draw = function() {
    pushMatrix();
    fill(0, 145, 0);
    translate(this.x,this.y);
    rotate(this.a);
    ellipse(0,0,20,20);
    ellipse(10,9,5,5);
    ellipse(10,-9,5,5);
    fill(0);
    ellipse(1,-3,7,3);
    ellipse(1,3,7,3);
    popMatrix();
};
enemy.prototype.update = function(){
    this.dx = this.trgt.x-this.x;
    this.dy = this.trgt.y-this.y;
    this.d = sqrt(this.dx*this.dx+this.dy*this.dy);
    this.dx /= this.d;
    this.dy /= this.d;
    this.x += this.dx*this.speed;
    this.y += this.dy*this.speed;
    this.age += 0.5;
    for(var i = obst.length-1; i >= 0; i --){
        cc(this,obst[i]);
    }
    for(var i = bullets.length-1; i >=0; i --){
        var d = dist(this.x,this.y,bullets[i].x,bullets[i].y);
        
        if(d < 10){
            this.h -= guns[player1.gun].dmg;
            bullets.splice(i,1);
        }
    }
    this.a = atan2(this.dy,this.dx);
};

pobs.prototype.draw = function() {
    pushMatrix();
    translate(this.x,this.y);
    fill(0, 0, 0);
    ellipse(0,0,this.radi*2,this.radi*2);
    popMatrix();
};
pobs.prototype.update = function(){
    cc(player1,this);
    for(var i = 0; i < enemies.length; i ++){

    }
    for(var i = bullets.length-1; i >= 0; i --){
        this.dist = dist(this.x,this.y,bullets[i].x,bullets[i].y);
        if(this.dist < this.radi+5){
            bullets.splice(i,1);
        }

    }
};
var next = 0;
var timer = 0;
for(var i = 0; i < 400; i ++){
    obst.push(new pobs(random(-2000,2000),random(-2000,2000),random(40)));
}

draw = function() {
    if(scene === 0){
        colorMode(HSB);
        background(next, 255, 255);
        next ++;
        if(next > 255){
            next = 0;
        }
        colorMode(RGB);
        textSize(30);
        text('zombie shooter 2',200,titleY);
        button(button1x,120,1,'play');
        button(button2x,180,2,'how');
        button(button1x,240,3,'leaderboard');
        if(button1x < 160){
            button1x += 10;
            button2x -= 10;

        }
        else if (titleY < 80){
            titleY += 10;
        }
    }
    
    
    if(scene === 1){
    timer ++;
    difficulty += 0.0001;

    if(timer > 60){
        enemies.push(new enemy(random(-2000,2000),random(-2000,2000),player1));
        timer = 0;
    }
    background(0, 0, 0);

    pushMatrix();
    translate(-player1.x+200,-player1.y+200);
    fill(130, 130, 130);
    rect(-2000,-2000,4000,4000);
    for(var i = enemies.length-1; i>= 0; i --){
        enemies[i].draw();
        enemies[i].update();
    }
    for(var i = bullets.length-1; i >= 0; i --){
        bullets[i].draw();
        bullets[i].update();
    }

    popMatrix();

    pushMatrix();

    player1.draw();

    translate(-player1.x+200,-player1.y+200);
    for(var i = obst.length-1; i >= 0 ; i --){
        obst[i].draw();
    }
    player1.update();
    for(var i = obst.length-1; i >= 0; i --){

        obst[i].update();
    }
    popMatrix();
    button(160,10,4,'shop');
    } 
    
    if(scene === 2){
        background(0);
        textSize(20);
        fill(255, 255, 0);
        text('move with WASD your goal it too survive you are a death row inmate who was sent to a facility for testing a new weapon they give you money to buy new weapons the more zombies you kill the biggest issue with the zombies is that they quickly die however the scientists are constantly working on the formula making them stronger they cannot fix the age issue for some reason though spin off proof required for leaderboard',1,-33,380,380);
        button(160,350,0,'back');
    }
    
    if(scene === 3){
        background(0, 0, 0);
        fill(255, 255, 0);
        textSize(25);
        text('1.TMH : 157\n2.\n3.\n4.\n5.\n6.\n7.\n8.\n9.\n10.\n',-121,-16,380,380);
        button(160,350,0,'back');
    }
    
    if(scene === 4){

        
        background(0);
        textSize(22);
        text('weird\n\nshotguns\n\nLMGs\n\nsnipers',50,135);
        button(160,350,1,'back');
        sbutton(100,50,1,'tommy',100);
        sbutton(100,100,2,'mossberg',300);
        sbutton(99,150,3,'PKM',350);
        sbutton(100,200,4,'AWM',500);
        sbutton(200,100,5,'origin 12',1000);
        sbutton(200,200,6,'HDR',1000);
        sbutton(200,50,7,'trilogy',300);
        fill(255, 0, 0);
        fill(255, 255, 0);
        textSize(20);
        text('money! '+money,239,30);
    }
    
    if(scene === 5){
        colorMode(HSB);
        background(next,255,255);
        next++;
        if(next > 255){
            next = 0;
        }
        textSize(30);
        fill(255, 255, 255);
        text('you lost at least you got a score of '+ score,10,10,380,380);
        colorMode(RGB);
        button(160,350,0,'back');
    }
    click = false;
    if(guns[player1.gun].owned !== true){
                throw{message: 'I worked so hard helping the lich king debug this program and you wanna just go ahead and cheat! well I guess I will not let you! this program means a lot to me! leave it alone!'};
    }
    if(transitioner === true){
        transition(scener);
    }
};

if(player1.gun !== 0){
    throw{message: 'I worked so hard helping the lich king debug this program and you wanna just go ahead and cheat! well I guess I will not let you! this program means a lot to me! leave it alone!'};
}

if(money !== 0){
    throw{message: 'I worked so hard helping the lich king debug this program and you wanna just go ahead and cheat! well I guess I will not let you! this program means a lot to me! leave it alone!'};
}

for(var i = 1; i < guns.length; i ++){
    if(guns[i].owned !== false){
                throw{message: 'I worked so hard helping the lich king debug this program and you wanna just go ahead and cheat! well I guess I will not let you! this program means a lot to me! leave it alone!'};
    }
    

}
if(score !== 0){
    throw{message: 'I worked so hard helping the lich king debug this program and you wanna just go ahead and cheat! well I guess I will not let you! this program means a lot to me! leave it alone!'};  
    
    
}





