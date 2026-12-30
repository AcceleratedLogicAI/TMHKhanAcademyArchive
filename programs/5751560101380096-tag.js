
var players = [];
var obstacles = [];
var bullets = [];
var powerups = [];
var cam = {
    x: 0,
    y: 0,
};
var type = 0;
var alreadyit = false;//Do you want to be it?
var result = 0;
var timer = 0;
var endtimer = 60;//How many seconds is the game?
var mapsize = 1500;
var wongame = false;
var origmap = mapsize;
var bots = 10;
var taggers = 1;
var smallmap = false;
var click = false;
var endmap = 400;
var scene = 1;
var transx = -1000;
var transpd = 0;
var nxtscne;
var img;
var reset = false;
var roundswon = 0;
var roundslost = 0;
var prevtag;
var tagback = true;
var showtimeleft = false;
var mystery = false;
var delag = false;
var tags = 0;
var shots = 0;
var traps = 0;
rectMode(CENTER);
textAlign(CENTER,CENTER);
frameRate(60);
var options = [
    ["Classic","Infection","Impostor","Freeze"],
    ["Classic","Shoot","Trap"],
    ["Is it","Flashlight"]
];
var names = ["Hello","Bot","Best Player","Winner","undefined","Tag","Achiever","Destroyer","Life-saver","Bye","I exist.","I must win!","zzzzz","Loser","Virus","You can never\nbeat me.","Leafers","Piceratops","Aqualine","Pimasour","Starky","Duskpin","Pants","Spunky Sam","Marcimus","Mr.Pink","Old Spice Man","OJ Squid","Purple Pi","Winston","Hopper","Oh noes"];
var options2 = [0,0,false,false];
var achievments = achievments||[
    ["Winner",false],
    ["Loser",false],
    ["Triple Win",false],
    ["Ten Wins",false],
    ["Virus\nSpreader",false],
    ["Vaccinated",false],
    ["Among Us",false],
    ["Invincible",false],
    ["Freezer",false],
    ["Hot Cube",false],
    ["Box\nTrap",false],
    ["Nice Try",false],
    ["Endless\nGame",false],
    ["Over\nCrowded",false],
    ["Lonely",false],
    ["First\nTag",false],
    ["Ten\nTags",false],
    ["Too much\nTags",false],
    ["Go away,\nTagger",false],
    ["Nice\nShot",false],
    ["Ten\nShots",false],
    ["Stop\nShooting",false],
    ["Destroyer\nof Players",false],
    ["Trap\nPlacer",false],
    ["Stop\nthe traps",false],
    ["Dangerous\nPlayer",false],
    ["Traps\nEverywhere",false],
    ["Game\nExpert",false],
    ["Game\nKnowledge",false],
    ["No,\nMeanie.",false],
    ["A Second\nPage !?",false],
    ["Achiever",false],
];
var confetis = [];
var compare = function(a,b){
    return a[0]-b[0];
};
var bullet = function(x,y,a,s,n){
    this.x = x;
    this.y = y;
    this.a = a;
    this.s = s;
    this.n = n;
    this.c = false;
};
bullet.prototype.draw = function() {
    if (this.s===0||floor(type/options[0].length)===1){
    fill(255);
    ellipse(this.x,this.y,6,6);
    }
    if(floor(type/options[0].length)===1){
    this.x+=cos(this.a-90)*4;
    this.y+=sin(this.a-90)*4;
    }
};
bullet.prototype.collide = function(o){
    for (var i = 0; i < o.length; i++){
        if (dist(this.x,this.y,o[i].x,o[i].y)<18&&i!==this.s&&!o[i].it&&o[this.s].it&&o[i].immune<0&&(!tagback&&prevtag!==i||tagback)){
            o[i].delay = 120;
            if (!o[i].it&&o[i].immune<=0){
                if (type%options[0].length!==3){
                    o[i].it = true;
                }
                if (type%options[0].length===2){
                    players.splice(i,1);
                }
                if (type%options[0].length===3){
                    o[i].freeze = true;
                }
                if (type%options[0].length===0){
                    o[this.s].it = false;
                }
                o[this.s].delay = 120;
            }
            if (this.s===0){
            if (floor(type/options[0].length)===1){
                shots++;
            } else if (floor(type/options[0].length)===2){
                traps++;
            }
            }
            this.x = Infinity;
            prevtag = this.s;
        }
        if (!o[i].it&&o[i].immune<=0&&(!tagback&&prevtag===i)&&dist(this.x,this.y,o[i].x,o[i].y)<18&&i!==this.s&&o[this.s].it){
            achievments[29][1] = true;
        }
    }
};
bullet.prototype.collide2 = function(o){
    for (var i = 0; i < o.length; i++){
        if (dist(this.x,this.y,o[i].x,o[i].y)<o[i].s2/2+3){
            this.c = true;
        }
    }
};
var player = function (x,y,s,p,it,name){
    this.x = x;
    this.y = y;
    this.s = s;
    this.p = p;
    this.a = 0;
    this.name = name;
    this.it = it;
    this.delay = 0;
    this.danger = false;
    this.freeze = false;
    this.collide = false;
    this.stuck = false;
    this.stuckt = 0;
    this.move = 0;
    this.timer = 0;
    this.reload = 40;
    this.immune = 0;
    this.particles = [];
    this.id = undefined;
};
player.prototype.draw = function() {
    this.move--;
    this.s+=random(-0.01,0.01);
    this.delay--;
    this.immune--;
    if (!delag){
    if (frameCount%5===0){
        this.particles.push([this.x,this.y,cos(this.a+270),sin(this.a+270),0,255]);
    }
    for (var i = 0; i < this.particles.length; i++){
        pushMatrix();
        translate(this.particles[i][0],this.particles[i][1]);
        rotate(this.particles[i][4]);
        if (this.it&&(this.id===0||!mystery)){
            fill(255, 0, 0,this.particles[i][5]);
        } else if (!this.freeze) {
            fill(255,this.particles[i][5]);
        }
        rect(0,0,6,6);
        this.particles[i][4]+=5;
        this.particles[i][5]-=5;
        if (this.particles[i][5]<0){
            this.particles.splice(i,1);
        }
        popMatrix();
    }
    }
    pushMatrix();
    translate(this.x,this.y);
    rotate(this.a);
    fill(204, 176, 120);
    ellipse(0,0,30,30);
    fill(0);
    ellipse(-6,-4,4,4);
    ellipse(6,-4,4,4);
    if (this.it&&(this.id===0||!mystery)){
        fill(255, 0, 0);
    } else if (this.freeze){
        fill(150,200,255);
    } else {
        fill(255);
    }
    textSize(20);
    rotate(-this.a);
    text(this.name,0,-30);
    popMatrix();
    if (this.p){
    this.a = atan2(mouseY-this.y-cam.y,mouseX-this.x-cam.x)+90;
    //cam.x+=constrain(cos(this.a+90)*this.s,-this.s,this.s);
    //cam.y+=constrain(sin(this.a+90)*this.s,-this.s,this.s);
    if (!this.freeze){
    this.x-=constrain(cos(this.a+90)*this.s,-this.s,this.s);
    this.y-=constrain(sin(this.a+90)*this.s,-this.s,this.s);
    }
    } else {
        if (!this.it&&!this.freeze){
            if (frameCount%30===0&&(!this.danger||this.collide)&&this.move<=0){
                this.a = random(0,360);
            }
            if (this.stuck){
                this.a+=random(-170,170);
                this.move = 60;
                this.stuckt = 0;
                this.stuck = false;
            } 
            this.x-=constrain(cos(this.a+90)*this.s,-this.s,this.s);
            this.y-=constrain(sin(this.a+90)*this.s,-this.s,this.s);
        }
    }
    if (this.stuckt>50){
        this.stuck = true;
    }
    if (this.p){
    cam.x = -this.x+200*width/400;
    cam.y = -this.y+200*height/400;
    }
    if (this.x<-mapsize/2+215){
        this.x = -mapsize/2+215;
    }
    if (this.x>mapsize/2+185){
        this.x = mapsize/2+185;
    }
    if (this.y<-mapsize/2+215){
       this.y = -mapsize/2+215; 
    }
    if(this.y>mapsize/2+185){
        this.y = mapsize/2+185;
    }
    this.timer--;
    var o = players;
    for (var i = 0; i < o.length; i++){
        if (dist(o[i].x,o[i].y,this.x,this.y)<30&&dist(o[i].x,o[i].y,this.x,this.y)>0&&!this.freeze&&!this.it){
            o[i].freeze = false;
        }
    }
};
player.prototype.tag = function(o){
    var distances = [];
    for (var i = 0; i < o.length; i++){
        if (dist(o[i].x,o[i].y,this.x,this.y)>0&&!o[i].it&&!o[i].freeze&&(!tagback&&prevtag!==i||tagback)){
            distances.push([dist(o[i].x,o[i].y,this.x,this.y),i]);
        }
    }
    if (distances.length>0){
    distances.sort(compare);
    if (!this.p&&distances[0][0]<400&&this.delay<=0){
        for (var i = 0; i < obstacles.length; i++){
            var b = obstacles[i];
            var d = dist(b.x,b.y,this.x,this.y);
            if (d<b.s2/2+70&&this.move<=0){
                if (this.x>b.x){
                    this.a+=10;
                }
                if (this.x<b.x){
                    this.a-=10;
                }
            } else {
            if (this.move<=0){
                this.a = atan2(o[distances[0][1]].y-this.y,o[distances[0][1]].x-this.x)+90;
            }
            if (this.stuck){
                this.a+=random(-170,170);
                this.move = 60;
                this.stuckt = 0;
                this.stuck = false;
            } 
            this.x-=constrain(cos(this.a+90)*this.s,-this.s,this.s)/o.length/obstacles.length;
            this.y-=constrain(sin(this.a+90)*this.s,-this.s,this.s)/o.length/obstacles.length;
            }
        }
    } else if (!this.p){
        if (frameCount%30===0&&(!this.danger||this.collide)){
                var origa = this.a;
                if (this.move<=0){
                this.a = random(0,360);
                }
                if (this.collide){
                    if (abs(origa-this.a)<50&&this.move<=0){
                        this.a = random(0,360);
                    }
                }
            }
            if (this.stuck){
                this.move = 60;
                this.stuckt = 0;
                this.a+=random(-170,170);
                this.stuck = false;
            } 
        this.x-=constrain(cos(this.a+90)*this.s,-this.s,this.s)/o.length;
        this.y-=constrain(sin(this.a+90)*this.s,-this.s,this.s)/o.length;
    }
    }
    for (var i = 0; i < o.length; i++){
        if (dist(o[i].x,o[i].y,this.x,this.y)<30&&dist(o[i].x,o[i].y,this.x,this.y)>0&&(this.delay<=0&&type%options[0].length!==3||type%options[0].length===3)){
            o[i].delay = 120;
            if (!o[i].it&&o[i].immune<=0&&floor(type/options[0].length)===0&&(!tagback&&prevtag!==i||tagback)){
                if (type%options[0].length!==3){
                    o[i].it = true;
                }
                if (type%options[0].length===2){
                    players.splice(i,1);
                }
                if (type%options[0].length===3){
                    o[i].freeze = true;
                }
                if (type%options[0].length===0){
                    this.it = false;
                }
                if (this.id===0){
                    tags++;
                }
                this.delay = 120;
                prevtag = this.id;
            }
            if (!o[i].it&&o[i].immune<=0&&floor(type/options[0].length)===0&&(!tagback&&prevtag===i)){
                achievments[29][1] = true;
            }
        }
    }
};
player.prototype.run = function(o){
    if (!this.it){
        this.danger = false;
    for (var i = 0; i < o.length; i++){
        if (dist(this.x,this.y,o[i].x,o[i].y)<80&&o[i].it){
            this.danger = true;
            if (!this.p&&this.move<=0){
            this.a = -atan2(o[i].y-this.y,o[i].x-this.x)+90;
            } 
            continue;
        }
    }
    if (this.danger&&!this.p){
    for (var i = 0; i < obstacles.length; i++){
        var b = obstacles[i];
        var d = dist(b.x,b.y,this.x,this.y);
        if (d<b.s2/2+70){
            if (this.x>b.x){
                this.a+=10;
            }
            if (this.x<b.x){
                this.a-=10;
            }
        }
    }
    for (var i = 0; i < bullets.length; i++){
        var b = bullets[i];
        var d = dist(b.x,b.y,this.x,this.y);
        if (d<b.s2/2+70){
            if (this.x>b.x){
                this.a-=constrain(d,-this.s,this.s);
            }
            if (this.x<b.x){
                this.a+=constrain(d,-this.s,this.s);
            }
        }
    }
    }
    if (!this.danger&&type%options[0].length===3&&!this.it){
    var distances = [];
    for (var i = 0; i < o.length; i++){
        if (dist(o[i].x,o[i].y,this.x,this.y)>0&&o[i].freeze&&!o[i].it){
        distances.push([dist(o[i].x,o[i].y,this.x,this.y),i]);
        }
    }
    if (distances.length>0){
    distances.sort(compare);
    if (!this.p&&distances[0][0]<400){
        for (var i = 0; i < obstacles.length; i++){
            var b = obstacles[i];
            var d = dist(b.x,b.y,this.x,this.y);
            if (d<b.s2/2+70){
                if (!this.p){
                if (this.x>b.x){
                    this.a-=constrain(d,-this.s,this.s)/o.length;
                }
                if (this.x<b.x){
                    this.a+=constrain(d,-this.s,this.s)/o.length;
                }
                }
            } else if (!this.freeze){
                if (!this.p){
                    if (this.move<=0){
            this.a = atan2(o[distances[0][1]].y-this.y,o[distances[0][1]].x-this.x)+90;
                    }
            this.x-=constrain(cos(this.a+90)*this.s,-this.s,this.s)/o.length/obstacles.length;
            this.y-=constrain(sin(this.a+90)*this.s,-this.s,this.s)/o.length/obstacles.length;
                }
            }
        }
    } else if (!this.p&&this.it&&!this.freeze){
        if (frameCount%30===0&&(!this.danger||this.collide)){
                var origa = this.a;
                if (this.move<=0){
                this.a = random(0,360);
                }
                if (this.collide){
                    if (abs(origa-this.a)<50){
                        this.a = random(0,360);
                    }
                }
            }
            if (!this.p){
        this.x-=constrain(cos(this.a+90)*this.s,-this.s,this.s)/o.length;
        this.y-=constrain(sin(this.a+90)*this.s,-this.s,this.s)/o.length;
            }
    }
    }
    }
    }
};
var obstacle = function(x,y){
    this.x = x;
    this.y = y;
    this.s2 = random(10,100);
};
obstacle.prototype.draw = function() {
    fill(255);
    ellipse(this.x,this.y,this.s2,this.s2);
};
obstacle.prototype.collide = function(o){
    if (dist(this.x,this.y,o.x,o.y)<this.s2/2+20){
        o.stuckt++;
    }
    if (dist(this.x,this.y,o.x,o.y)<this.s2/2+15){
        o.collide = true;
        o.x+=constrain(cos(o.a+90)*o.s,-o.s,o.s);
        o.y+=constrain(sin(o.a+90)*o.s,-o.s,o.s);
        o.x+=cos(o.a+90)*o.s;
        o.y+=sin(o.a+90)*o.s;
    }
};
var powerup = function(x,y,t){
    this.x = x;
    this.y = y;
    this.t = t;
    this.c = false;
};
powerup.prototype.collide = function(o) {
    for (var j = 0; j < o.length; j++){
        if (dist(this.x,this.y,o[j].x,o[j].y)<15){
            switch (this.t){
                case 0:
                    o[j].s+=0.1;
                break;
                case 1:
                    o[j].s-=0.05;
                break;
                case 2:
                    o[j].immune+=120;
            }
            this.c = true;
        }
    }
};
var confeti = function(x,y){
    this.x = x;
    this.y = y;
    this.col = color(random(0,255),255,255);
    this.t = 0;
};
confeti.prototype.draw = function() {
    this.t+=random(1,5);
    pushMatrix();
    translate(this.x,this.y);
    scale(cos(this.t),1);
    rotate(this.t/2);
    fill(this.col);
    rect(0,0,10,25);
    popMatrix();
    this.y+=2;
};
var button = function(x,y,txt,s){
    fill(255);
    ellipse(x,y,70,70);
    fill(0);
    text(txt,x,y);
    if (click&&dist(mouseX,mouseY,x*width/400,y*height/400)<40){
        if (result===1){
            roundswon++;
            var something;
            if (alreadyit){
                something = 0;
            } else {
                something = 1;
            }
            if (bots===1&&mapsize>=4000&&!smallmap){
                achievments[14][1] = true;
            }
            if (type>0){
            achievments[(type%4-1)*2+4+something][1] = true;
            }
            if (endmap<300&&mapsize>3000&&smallmap){
                achievments[10][1] = true;
            }
            if (endtimer>=200){
                achievments[12][1] = true;
            }
            if (bots===29&&origmap<800){
                achievments[13][1] = true;
            }
        }
        if (result===-1){
            roundslost++;
        }
        transx = -600;
        transpd = 10;
        mapsize = origmap;
        powerups = [];
        bullets = [];
        /*if (nxtscne!==2){
        players.push(new player(200,200,2,true,alreadyit,"Player"));
            if (alreadyit){
                taggers--;
            }
            for (var i = 0; i < bots-taggers; i++){
                players.push(new player(random(-mapsize/2+200,mapsize/2+200),random(-mapsize/2+200,mapsize/2+200),2,false,false,"Bot "+(i+1)));
            }
            for (var i = bots-taggers; i < bots; i++){
            players.push(new player(random(-mapsize/2+200,mapsize/2+200),random(-mapsize/2+200,mapsize/2+200),2,false,true,"Bot "+(i+1)));
            }
        }*/
        
timer = 0;
reset = false;
if (!wongame||scene===6){
    nxtscne = s;
} else {
    nxtscne = 6;
}
click = false;
    }
};
var idk = function(){
    mapsize = 400;
            noStroke();
            for (var i = 1; i < players.length; i++){
        players[i].draw();
        if (players[i].it){
            for (var j = 0; j < players.length; j++){
                players[i].tag(players);
            }
        }
        //if (i>0){
            for (var j =0; j < players.length; j++){
                players[i].run(players);
            }
        //
        if ((mouseIsPressed&&players[i].p||!players[i].p)&&players[i].timer<=0&&players[i].it&&floor(type/options[0].length)===1&&players[i].delay<0){
            bullets.push(new bullet(players[i].x,players[i].y,players[i].a,i,bullets.length));
            for (var j = 0; j < bullets.length; j++){
                //println(bullets[j].x+','+bullets[j].y+','+bullets[j].a);
            }
            players[i].timer = players[i].reload;
        }
    }
            for (var i = 0; i < obstacles.length; i++){
        if (dist(players[0].x,players[0].y,obstacles[i].x,obstacles[i].y)<500){
                obstacles[i].draw();
            }
        for (var j = 0; j < players.length; j++){
            if (dist(players[j].x,players[j].y,obstacles[i].x,obstacles[i].y)<65){
                obstacles[i].collide(players[j]);
            }
        }
        if ((obstacles[i].x<-mapsize/2+200-400||obstacles[i].x>mapsize/2+400||obstacles[i].y<-mapsize/2+200-400||obstacles[i].y>mapsize/2+400)&&endmap<mapsize){
            obstacles.splice(i,1);
        }
    }
            for (var i = 0; i < powerups.length; i++){
        powerups[i].collide(players);
        if (powerups[i].c){
            powerups.splice(i,1);
        }
    }
            for (var i = 0; i < bullets.length; i++){
//        if (floor(type/options[0].length)===1){
        bullets[i].draw();
        bullets[i].collide(players);
        bullets[i].collide2(obstacles);
        if (bullets[i].c||bullets[i].x<-mapsize/2+200||bullets[i].x>mapsize/2+200||bullets[i].y<-mapsize/2+200||bullets[i].y>mapsize/2+200){
            bullets.splice(i,1);
        }
    }
    fill(0,50);
    rect(200,200,400,400);
};
players.push(new player(200,200,2,true,alreadyit,"Player"));
if (alreadyit){taggers--;}
for (var i = 0; i < bots-taggers; i++){
    players.push(new player(random(-mapsize/2+200,mapsize/2+200),random(-mapsize/2+200,mapsize/2+200),2,false,false,names[~~random(0,names.length)]));
}
for (var i = bots-taggers; i < bots; i++){
players.push(new player(random(-mapsize/2+200,mapsize/2+200),random(-mapsize/2+200,mapsize/2+200),2,false,true,names[~~random(0,names.length)]));
}
for (var i = 0; i < pow(max(mapsize,endmap),2)/45000; i++){
    obstacles.push(new obstacle(random(-max(mapsize,endmap)/2+200,max(mapsize,endmap)/2+200),random(-max(mapsize,endmap)/2+200,max(mapsize,endmap)/2+200),random(-max(mapsize,endmap)/2+200,max(mapsize,endmap)/2+200),~~random(0,2)));
}
draw = function() {
    var fps = this.__frameRate;
    try {
        if (roundswon>0){
            achievments[0][1] = true;
            if (roundswon>2){
                achievments[2][1] = true;
                if (roundswon>9){
                    achievments[3][1] = true;
                    if (roundswon>29){
                        achievments[27][1] = true;
                    }
                }
            }
        }
        if (roundslost>0){
            achievments[1][1] = true;
            if (roundslost>4){
                achievments[11][1] = true;
            }    
        }
        if (tags>0){
            achievments[15][1] = true;
            if (tags>9){
                achievments[16][1] = true;
                if (tags>49){
                    achievments[17][1] = true;
                    if (tags>99){
                        achievments[18][1] = true;
                    }
                }
            }
        } 
        if (shots>0){
            achievments[19][1] = true;
            if (shots>9){
                achievments[20][1] = true;
                if (shots>49){
                    achievments[21][1] = true;
                    if (shots>99){
                        achievments[22][1] = true;
                    }
                }
            }
        } 
        if (traps>0){
            achievments[23][1] = true;
            if (traps>9){
                achievments[24][1] = true;
                if (traps>49){
                    achievments[25][1] = true;
                    if (traps>99){
                        achievments[26][1] = true;
                    }
                }
            }
        } 
        transx+=transpd;
        background(0);
        if (scene!==2){
            type = options2[0]+options2[1]*4;
        }
        if (transx>200&&(scene!==2||scene===2&&result!==0)){
            mapsize = origmap;
            if (scene!==2){
            result = 0;
            }
            //if (scene===1&&nxtscne===2){
            if (!reset){
            players = [];
            obstacles = [];
            players.push(new player(200,200,2,true,alreadyit,"Player"));
            if (alreadyit){
                taggers--;
            }
            mapsize = origmap;
            /*for (var i = 0; i < bots-taggers; i++){
                players.push(new player(random(-mapsize/2+200,mapsize/2+200),random(-mapsize/2+200,mapsize/2+200),2,false,false,"Bot "+(i+1)));
            }
            for (var i = bots-taggers; i < bots; i++){
            players.push(new player(random(-mapsize/2+200,mapsize/2+200),random(-mapsize/2+200,mapsize/2+200),2,false,true,"Bot "+(i+1)));
            }*/
            for (var i = 0; i < bots-taggers; i++){
                players.push(new player(random(-mapsize/2+200,mapsize/2+200),random(-mapsize/2+200,mapsize/2+200),2,false,false,names[~~random(0,names.length)]));
            }
            for (var i = bots-taggers; i < bots; i++){
            players.push(new player(random(-mapsize/2+200,mapsize/2+200),random(-mapsize/2+200,mapsize/2+200),2,false,true,names[~~random(0,names.length)]));
            }
            for (var i = 0; i < players.length; i++){
                players[i].id = i;
            }
            for (var i = 0; i < pow(max(mapsize,endmap),2)/45000; i++){
    obstacles.push(new obstacle(random(-max(mapsize,endmap)/2+200,max(mapsize,endmap)/2+200),random(-max(mapsize,endmap)/2+200,max(mapsize,endmap)/2+200),random(-max(mapsize,endmap)/2+200,max(mapsize,endmap)/2+200),~~random(0,2)));
}
if (alreadyit){
    taggers++;
}
            reset = true;
            }
            //}
            scene = nxtscne;
        }
        if (scene===1){
            idk();
            fill(255);
            textSize(60);
            text("Tag",200,50);
            textSize(30);
            button(130,160,"Play",2);
            button(270,160,"How",3);
            textSize(18);
            button(130,280,"Settings",4);
            textSize(12);
            button(270,280,"Achievments",5);
        }
        if (scene===2){
    if (result===0){
        if (smallmap){
            mapsize-=(origmap-endmap)/endtimer/fps;
        }
        if (frameCount%100===0){
            powerups.push(new powerup(random(-mapsize/2+200,mapsize/2+200),random(-mapsize/2+200,mapsize/2+200),~~random(0,2)));
        }
    pushMatrix();
    timer+=1/fps;
    translate(cam.x,cam.y);
    noFill();
    strokeWeight(4);
    stroke(255, 0, 0);
    quad(-mapsize/2+200,-mapsize/2+200,mapsize/2+200,-mapsize/2+200,mapsize/2+200,mapsize/2+200,-mapsize/2+200,mapsize/2+200);
    noStroke();
    for (var i = 0; i < players.length; i++){
        players[i].draw();
        if (players[i].it){
            for (var j = 0; j < players.length; j++){
                players[i].tag(players);
            }
        }
        //if (i>0){
            for (var j =0; j < players.length; j++){
                players[i].run(players);
            }
        //
        if ((mouseIsPressed&&players[i].p||!players[i].p)&&players[i].timer<=0&&players[i].it&&floor(type/options[0].length)>=1&&players[i].delay<0){
            bullets.push(new bullet(players[i].x,players[i].y,players[i].a,i,bullets.length));
            players[i].timer = players[i].reload;
        }
    }
    for (var i = 0; i < obstacles.length; i++){
        if (dist(players[0].x,players[0].y,obstacles[i].x,obstacles[i].y)<500){
                obstacles[i].draw();
            }
        for (var j = 0; j < players.length; j++){
            if (dist(players[j].x,players[j].y,obstacles[i].x,obstacles[i].y)<65){
                obstacles[i].collide(players[j]);
            }
        }
        if ((obstacles[i].x<-mapsize/2+200-400||obstacles[i].x>mapsize/2+400||obstacles[i].y<-mapsize/2+200-400||obstacles[i].y>mapsize/2+400)&&endmap<mapsize){
            obstacles.splice(i,1);
        }
    }
    for (var i = 0; i < powerups.length; i++){
        powerups[i].collide(players);
        if (powerups[i].c){
            powerups.splice(i,1);
        }
    }
    for (var i = 0; i < bullets.length; i++){
//        if (floor(type/options[0].length)===1){
        bullets[i].draw();
        bullets[i].collide(players);
        bullets[i].collide2(obstacles);
        if (bullets[i].c||bullets[i].x<-mapsize/2+200||bullets[i].x>mapsize/2+200||bullets[i].y<-mapsize/2+200||bullets[i].y>mapsize/2+200){
            bullets.splice(i,1);
        }
    }
    popMatrix(); 
    textSize(50);
    if (showtimeleft){
    var timeleft = ceil(endtimer-timer);
    var secondsleft = timeleft%60;
    if (secondsleft<10){
        secondsleft = "0"+secondsleft;
    }
    fill(0,255,0);
    if (timeleft<10&&players[0].it){
        fill(255, 0, 0);
    }
    text(floor(timeleft/60)+":"+secondsleft,200,50);
    }
    var its = 0;
    for (var i = 0; i < players.length; i++){
        if (type%options[0].length===3&&players[i].freeze){
            its++;
        } 
        if (players[i].it){
            its++;
        }
    }
    if (its===players.length&&type%options[0].length===3){
        if (alreadyit){
            result = 1;
        } else {
            result = -1;
        }
    }
    if (its===players.length&&type%options[0].length===1){
        if (alreadyit){
        result=1;
        } else if (players[0].it){
            result=-1;
        }
    }
    if ((type%options[0].length===2||type%options[0].length===3)&&alreadyit&&its===players.length){
        result = 1;
    }
    if (!alreadyit&&type%options[0].length===2&&!players[0].p){
        result=-1;
    }
    if (timer>endtimer){
        //if (!alreadyit&&!players[0].it&&type%options[0].length===1||!players[0].it&&(type%options[0].length===0||floor(type/options[0].length)===1)||type%options[0].length===2&&!alreadyit||type%options[0].length===3&&!players[0].freeze&&!alreadyit){
        if (!players[0].it&&type%options[0].length===0||!alreadyit&&!players[0].it&&type%options[0].length===1||!alreadyit&&players[0].p&&type%options[0].length===2||!alreadyit&&!players[0].freeze&&type%options[0].length===3){
            result=1;
        } else {
            result = -1;
        }
    }
    } else if (result===1){
    background(0);
    fill(255);
    textSize(50);
    text("YOU WIN\nTHIS ROUND!!!",200,150);
    textSize(10);
    text("Go get the next achievment",200,250);
    textSize(30);
    button(200,350,"Back",1);
    } else if (result===-1){
    background(0);
    fill(255);
    textSize(50);
    text("YOU LOST\nTHIS ROUND!!!",200,150);
    textSize(10);
    text("There's always next time",200,250);
    textSize(30);
    button(200,350,"Back",1);
    }
        }
        if (scene===3){
            achievments[28][1] = true;
            idk();
            fill(255);
            textSize(60);
            text("How",200,50);
            textSize(23);
            text("What you need to do is to run away from people who are it (their name is red) and if you're it, tag someone who is not it. In order to tag...\nClassic mode: Just touch\nShooting/Trap mode: hit the white circles to a player. (click)\nGet all achievments to win the game.",0,0,400,400);
            button(200,350,"Back",1);
        }
        if (scene===4){
            idk();
            fill(255);
            textSize(60);
            text("Settings",200,50);
            pushMatrix();
            translate(0,-30);
            textSize(30);
            rect(80,150,100,60);
            rect(200,150,100,60);
            rect(320,150,100,60);
            rect(80,230,100,60);
            rect(200,230,100,60);
            rect(320,230,100,60);
            rect(80,310,100,60);
            rect(200,310,100,60);
            rect(320,310,100,60);
            fill(0);
            textSize(20);
            text("Mode:\n"+options[0][options2[0]],80,150);
            text("Tagging:\n"+options[1][options2[1]],200,150);
            text("Is it:\n"+alreadyit,320,150);
            text("Players:\n"+(bots+1),80,230);
            text("Taggers:\n"+taggers,200,230);
            text("Map size:\n"+origmap,320,230);
            text("Duration:\n"+endtimer,80,310);
            text("Small Map:\n"+smallmap,200,310);
            text("Shrink End:\n"+endmap,320,310);
            text("-       +",80,240);
            text("-       +",200,240);
            text("-           +",320,240);
            text("-         +",80,320);
            text("-           +",320,320);
            popMatrix();
            if (click){
                if (mouseY>90&&mouseY<150){
                    if (mouseX>30&&mouseX<130){
                        options2[0]++;
                        if (options2[0]>options[0].length-1){
                            options2[0] = 0;
                        }
                    }
                    if (mouseX>150&&mouseX<250){
                        options2[1]++;
                        if (options2[1]>options[1].length-1){
                            options2[1] = 0;
                        }
                    }
                    if (mouseX>270&&mouseX<370){
                        if (alreadyit){
                            alreadyit = false;
                        } else {
                            alreadyit = true;
                        }
                    }
                }
                if (mouseY>200&&mouseY<230){
                    if (mouseX>30&&mouseX<80&&bots>1){
                        bots--;
                    }
                    if (mouseX>80&&mouseX<130&&bots<29){
                        bots++;
                    }
                    if (mouseX>150&&mouseX<200&&taggers>1){
                        taggers--;
                    }
                    if (mouseX>200&&mouseX<250&&taggers<bots){
                        taggers++;
                    }
                    if (mouseX>270&&mouseX<320&&origmap>400){
                        origmap-=100;
                    }
                    if (mouseX>320&&mouseX<370&&origmap<5000){
                        origmap+=100;
                    }
                }
                if (mouseY>250&&mouseY<310){
                    if (mouseX>150&&mouseX<250){
                        if (smallmap){
                            smallmap = false;
                        } else {
                            smallmap = true;
                        }
                    }
                    if (mouseY>280){
                        if (mouseX>30&&mouseX<80&&endtimer>20){
                            endtimer-=10;
                        }
                        if (mouseX>80&&mouseX<130&&endtimer<200){
                            endtimer+=10;
                        }
                        if (mouseX>270&&mouseX<320&&endmap>200){
                            endmap-=100;
                        }
                        if (mouseX>320&&mouseX<370&&endmap<5000){
                            endmap+=100;
                        }
                    }
                }
            }
            textSize(30);
            button(150,350,"Back",1);
            button(250,350,"More",8);
        }
        if (scene===5){
            idk();
            fill(255);
            textSize(60);
            text("Achievments",200,50);
            for (var i = 0; i < 4; i++){
                for (var j = 0; j < 4; j++){
                    if (achievments[(i+j*4)][1]){
                        fill(255,255,0);
                    } else {
                        fill(255);
                    }
                    rect(i*100+50,110+j*60,90,50);
                    textSize(20);
                    fill(0);
                    text(achievments[(i+j*4)][0],i*100+50,110+j*60);
                }
            }
            button(150,360,"More",9);
            button(250,360,"Back",1);
        }
        if (scene===6){
            idk();
            button(200,200,"Win",7);
        }
        if (scene===7){
            if (frameCount%10===0){
            confetis.push(new confeti(random(0,width),0));
            }
            colorMode(RGB);
            idk();
            for (var i = 0; i < confetis.length; i++){
                colorMode(HSB);
                confetis[i].draw();
            }
            textSize(50);
            fill(255);
            text("YOU WIN!!!",200,200);
        }
        if (scene===8){
            colorMode(RGB);
            idk();
            fill(255);
            textSize(60);
            text("Settings",200,50);
            pushMatrix();
            translate(0,-30);
            fill(255);
            textSize(30);
            rect(80,150,100,60);
            rect(200,150,100,60);
            rect(320,150,100,60);
            rect(80,230,100,60);
            /*rect(200,230,100,60);
            rect(320,230,100,60);
            rect(80,310,100,60);
            rect(200,310,100,60);
            rect(320,310,100,60);*/
            fill(0);
            textSize(20);
            text("Tagbacks:\n"+tagback,80,150);
            text("Show\nTime Left:\n"+showtimeleft,200,150);
            text("Mystery\nMode:\n"+mystery,320,150);
            text("Delag:\n"+delag,80,230);
            popMatrix();
            if (click){
                if (mouseY>90&&mouseY<150){
                    if (mouseX>30&&mouseX<130){
                        if (tagback){
                            tagback = false;
                        } else {
                            tagback = true;
                        }
                    }
                    if (mouseX>150&&mouseX<250){
                        if (showtimeleft){
                            showtimeleft = false;
                        } else {
                            showtimeleft = true;
                        }
                    }
                    if (mouseX>270&&mouseX<370){
                        if (mystery){
                            mystery = false;
                        } else {
                            mystery = true;
                        }
                    }
                }
                if (mouseY>200&&mouseY<230){
                    if (mouseX>30&&mouseX<130){
                        if (delag){
                            delag = false;
                        } else {
                            delag = true;
                        }
                    }
                    /*if (mouseX>150&&mouseX<250){
                        if (showtimeleft){
                            showtimeleft = false;
                        } else {
                            showtimeleft = true;
                        }
                    }
                    if (mouseX>270&&mouseX<370){
                        if (mystery){
                            mystery = false;
                        } else {
                            mystery = true;
                        }
                    }*/
                }
                /*if (mouseY>250&&mouseY<310){
                    if (mouseX>150&&mouseX<250){
                        if (smallmap){
                            smallmap = false;
                        } else {
                            smallmap = true;
                        }
                    }
                    if (mouseY>280){
                        if (mouseX>30&&mouseX<80&&endtimer>20){
                            endtimer-=10;
                        }
                        if (mouseX>80&&mouseX<130&&endtimer<200){
                            endtimer+=10;
                        }
                        if (mouseX>270&&mouseX<320&&endmap>200){
                            endmap-=100;
                        }
                        if (mouseX>320&&mouseX<370&&endmap<5000){
                            endmap+=100;
                        }
                    }
                }*/
            }
            button(200,350,"Back",1);
        }
        if (scene===9){
            achievments[30][1] = true;
            idk();
            fill(255);
            textSize(60);
            text("Achievments",200,50);
            for (var i = 0; i < 4; i++){
                for (var j = 0; j < 4; j++){
                    if (achievments[(i+j*4)+16][1]){
                        fill(255,255,0);
                    } else {
                        fill(255);
                    }
                    rect(i*100+50,110+j*60,90,50);
                    textSize(20);
                    fill(0);
                    text(achievments[(i+j*4)+16][0],i*100+50,110+j*60);
                }
            }
            button(200,360,"Back",1);
        }
        click = false;
        fill(0);
        rect(transx,200,600,400);
        var allachieved = true;
        for (var i = 0; i < achievments.length-1; i++){
            if (!achievments[i][1]){
                allachieved = false;
            }
        }
        if (allachieved){
            achievments[achievments.length-1][1] = true;
            wongame = true;
        }
    }catch(e){}
};
mouseClicked = function(){
    click = true;
};


