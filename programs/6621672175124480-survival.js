/**

The Game of SURVIVAL

Noah H. 2020

"Compete against everyone, every individual for themselves, in The Game of SURVIVAL"

sub here: https://www.khanacademy.org/computer-programming/sub-page/5122788012556288

Leaderboard will be updated infrequently as I am going inactive

**/
size(600, 600, 2);
// wasd to move and mouse to aim and shoot. Number keys: 1, 2, 3, 4, 5, 6, 7, 8, 9 to switch inventory spaces

// Make a nicce font
textFont(createFont('Avenir Bold'));
textAlign(CENTER, CENTER);

var

leads = [
    {
        name: "Anonymous...",
        score: "740",
    },
    {
        name: "Timothy",
        score: "550",
    },
    {
        name: "Awesome100",
        score: "520",
    },
    {
        name: "ColdStrike",
        score: "470",
    },
    {
        name: "The Viper programmer",
        score: "410",
    },
    {
        name: "Tsunamon",
        score: "360",
    },
    {
        name: "Gian Decena",
        score: "260",
    },
    {
        name: "Noah H.",
        score: "230",
    }
],

// The boundary size
boundary = {
    w: 1000,
    h: 1000
},

// Is the mouse clicking?
click = false,

// A nice button function
button = function(x, y, w, h, shape, txt, colour, func){
    fill(colour);
    
    var s = w;
    
    var s2 = w;
    
    switch(shape){
        case "circle":
            
            if(dist(mouseX, mouseY, x, y) < w/2 + 0.5){
                s = lerp(s, s2+100, 0.1);
                
                if(click){
                    func();
                }
            }
            
            noFill();
            stroke(colour);
            strokeWeight(20);
            textSize(46);
            stroke(colour);
            ellipse(x, y, s, s);
            fill(colour);
            text(txt, x, y);
            noFill();
            break;
    }
},

// Points
points = 0,

// Ammo limit
ammoLim = 20,

// The scene we're on
scene = 'menu',

// Graphics -={

// A quick function for all the different gun graphics
gun = function(x, y, t){
    switch(t){
        case "tranq":
            stroke(0, 100, 0);
            strokeWeight(5);
            fill(0);
            rect(x+10, y+3, 30, 2);
            rect(x+24, y+0, 40, 8);
            stroke(0);
            rect(x+68, y+3, 30, 2);
            break;
            case "blaster":
                stroke(100);
                strokeWeight(5);
                fill(255);
                rect(x+10, y+0, 16, 9);
                stroke(230);
                rect(x+26, y+-2, 31, 13);
                fill(150);
                stroke(100);
                rect(x+62, y+3, 35, 4);
                fill(255);
                stroke(230);
                rect(x+74, y+1, 14, 8);
                break;
                case "assault":
                    stroke(0);
                    strokeWeight(5);
                    fill(64);
                    rect(x+10, y+3, 30, 2);
                    rect(x+24, y+0, 40, 8);
                    stroke(0);
                    rect(x+68, y+3, 30, 2);
                    break;
                    case "rifle":
                        fill(160, 100, 50);
                        stroke(140, 80, 30);
                        rect(x+10, y, 30, 7);
                        fill(150);
                        stroke(100);
                        rect(x+40, y+1,30, 5);
                        rect(x+74, y+3,18, 1);
                        break;
                        case "machine":
                            fill(150);
                            stroke(100);
                            rect(x+32, y+1,30, 5);
                            rect(x+10, y+3,83, 1);
                            rect(x+32, y,8, 8);
                            rect(x+71, y-5,0.1, 15);
                            break;
    }
},

// Same thing but for bullets
bullet = function(x, y, r, t){
    pushMatrix();
    translate(x, y);
    rotate(r);
    
    switch(t){
        case "tranq":
            noStroke();
            fill(200, 0, 0);
            rect(-10, 0, 5, 8);
            
            fill(200);
            rect(-6, 1, 20,6);
            
            triangle(10,3, 32, 4, 10,6);
            break;
            case "blaster":
                fill(0, 200, 255);
                ellipse(0, 5, 30, 30);
                stroke(0, 200, 255);
                strokeWeight(10);
                line(0, -4, -19, -2);
                line(0, 14, -19, 12);
                line(0, 5, -27, 5);
                noStroke();
                fill(0, 150, 255);
                ellipse(0, 5, 20, 20);
                triangle(-3, -5, -20, 3, -3, 15);
                fill(0, 100, 255);
                ellipse(0, 5, 10, 10);
                break;
                case "assault":
                    stroke(255, 200, 0);
                    strokeWeight(5);
                    line(8, 3, -50, 3);
                    strokeWeight(8);
                    line(8, 3, -20, 3);
                    strokeWeight(3);
                    stroke(255, 150, 0);
                    line(8, 3, -20, 3);
                    noStroke();
                    fill(255, 100, 0);
                    ellipse(8, 3, 5, 5);
                    break;
                    case "rifle":
                    stroke(255, 200, 0);
                    strokeWeight(5);
                    line(8, 3, -50, 3);
                    strokeWeight(8);
                    line(8, 3, -20, 3);
                    strokeWeight(3);
                    stroke(255, 150, 0);
                    line(8, 3, -20, 3);
                    noStroke();
                    fill(255, 100, 0);
                    ellipse(8, 3, 5, 5);
                    break;
                    case "machine":
                    stroke(255, 200, 3);
                    strokeWeight(5);
                    line(8, 3, -50, 3);
                    strokeWeight(8);
                    line(8, 3, -20, 3);
                    strokeWeight(3);
                    stroke(255, 150, 3);
                    line(8, 3, -20, 3);
                    noStroke();
                    fill(255, 100, 0);
                    ellipse(8, 3, 5, 5);
                    break;
    }
    popMatrix();
},

// Ammo clip graphics
clip = function(x, y){
    noStroke();
    fill(64);
    rect(x, y+6, 20, 13);
    fill(255, 200, 0);
    for(var i = 0;i < 4;i++){
        fill(255-i*20, 200-i*20, 0);
        rect(x+i*5, y, 5, 6);
        fill(255-i*20, 150-i*20, 0);
        arc(x+5/2+i*5, y+3, 5, 16, -180, 0);
    }
},

//}

// Implement Keys -={
keys = {},

keyPressed = function(){
    keys[keyCode] = true;
    keys[key.toString()] = true;
},

keyReleased = function(){
    keys[keyCode] = false;
    keys[key.toString()] = false;
},

//}

// Camera starting position
cam = {
    x:0,
    y:0
},

guns = ["rifle", "tranq", "assault", "machine", "blaster"],

selected = 0,

// Arrays for the bullets, other players & ammo clips -={
bullets = [],

players = [],

clips = [{x:300, y:200, t:'c',life:200}],

//}

// The player object: x, y, health, guns, etc...
p = {
    x:300,
    y:300,
    life:100,
    rsp:5,
    shoot:0,
    guns:["blaster"],
    ammo:ammoLim,
    currg:0,
    pre:{
        x:0,
        y:0
    },
    move:function(){
        this.pre.x = this.x;
        this.pre.y = this.y;
        
        if(keys.w){
            this.y -= 3;
        }
        if(keys.s){
            this.y += 3;
        }
        if(keys.a){
            this.x -= 3;
        }
        if(keys.d){
            this.x += 3;
        }
    },
    draw:function(){
        var a = atan2((mouseY-cam.y) - this.y, (mouseX-cam.x) - this.x);
        var d = dist(mouseX-cam.x, mouseY-cam.y, this.x, this.y);
        
        var g = this.guns[this.currg];
        
        var dmge = 0;
        
        var bs = 0;
        
        pushMatrix();
        translate(this.x, this.y);
        rotate(a);
        
        fill(255, 200, 150);
        stroke(230, 175, 125);
        strokeWeight(5);
        ellipse(0, 0, 50, 50);
        
        gun(0, 10, g);
        
        switch(g){
            case "tranq":
                bs = 10;
                dmge = 5;
                this.rsp = 5;
                break;
                case "blaster":
                this.rsp = 2;
                dmge = 20;
                bs = 10;
                break;
                case "rifle":
                bs = 20;
                dmge = 10;
                this.rsp = 3;
                break;
                case "machine":
                bs = 20;
                dmge = 3;
                this.rsp = 12;
                break;
                case "assault":
                bs = 20;
                dmge = 8;
                this.rsp = 8;
                break;
        }
        
        if(mouseIsPressed && this.ammo > 0 && this.shoot === 100 && this.guns[selected] !== undefined){
            bullets.push({x:this.x+cos(a+5)*100, y:this.y + sin(a+5)*100, a: a, type:g, s:bs, damage: dmge});
            this.shoot = 0;
            this.ammo--;
        }
        
        stroke(0);
        strokeWeight(1);
        
        noFill();
        
        arc(d, 0, 20, 80, -40, 40);
        arc(d-23, 0, 20, 80, -25, 25);
        
        line(d-23, 0, d+20, 0);
        
        ellipse(d+10, 0, 8, 8);
        ellipse(d-13, 0, 5, 5);
        
        popMatrix();
        
        for(var i = 0;i <= 9;i++){
            if(keys[i] && (key.toString() === '1' || key.toString() === '2' || key.toString() === '3' || key.toString() === '4' || key.toString() === '5' || key.toString() === '6' || key.toString() === '7' || key.toString() === '8' || key.toString() === '9')){
                this.currg = (i-1);
                selected = i-1;
            }
        }
        
        this.life += 0.1;
        this.life = constrain(this.life, 0, 100);
    }
},

// Block function with collisions built-in
block = function(x, y, w, h){
    fill(150);
    strokeWeight(5);
    stroke(100);
    rect(x, y, w, h, 10);
    line(x+3, y+3, x+w-3, y+h-3);
    line(x+3, y+h-3, x+w-3, y+3);
    
    if(p.x + 25 > x && p.x - 25 < x + w && p.y + 25 > y && p.y - 25 < y + h){
        if(p.pre.x + 25 <= x){
            p.x = x-25;
        }
        
        if(p.pre.x - 25 >= x+w){
            p.x = x+w+25;
        }
        
        if(p.pre.y + 25 <= y){
            p.y = y-25;
        }
        
        if(p.pre.y - 25 >= y+h){
            p.y = y+h+25;
        }
    }
    
    for(var i = 0;i < bullets.length;i++){
        if(bullets[i].x > x && bullets[i].y > y && bullets[i].x < x + w && bullets[i].y < y + h){
            bullets.splice(i, 1);
            continue;
        }
    }
    
    for(var i = 0;i < players.length;i++){
        var l = players[i];
        
        if(l.x + 25 > x && l.x - 25 < x + w && l.y + 25 > y && l.y - 25 < y + h){
        if(l.pre.x + 25 <= x){
            l.x = x-25;
        }
        
        if(l.pre.x - 25 >= x+w){
            l.x = x+w+25;
        }
        
        if(l.pre.y + 25 <= y){
            l.y = y-25;
        }
        
        if(l.pre.y - 25 >= y+h){
            l.y = y+h+25;
        }
    }
    }
},

reset = function(){
    clips = [];
    selected = 0;
    players = [];
    bullets = [];
    p.x=300;
    p.y=300;
    p.life=100;
    p.rsp=5;
    p.shoot=0;
    p.guns=["blaster"];
    p.ammo=ammoLim;
    p.currg=0;
    p.pre={
        x:0,
        y:0
    };
},

// The Game
game = function() {
    background(200, 180, 150);
    
    // Make camera move with the player
    cam.x = lerp(cam.x, (width/2-p.x) + (width/2-mouseX)/2, 0.1);
    cam.y = lerp(cam.y, (height/2-p.y) + (height/2-mouseY)/2, 0.1);
    
    // Allow the player to move (wasd)
    p.move();
    
    if(frameCount % 500 === 0){
        players.push({x:random(0, 400), y:random(0, 400), a:0, ca: 0, g:guns[floor(random(0, guns.length))], rsp: 0, bs: 0, shoot:0, life: 100, d: 0, pre:{x:0,y:0}, check:function(){
            for(var i = 0;i < players.length;i++){
                if(players[i] !== this){
                    if(dist(players[i].x, players[i].y, this.x, this.y) < 300){
                        this.ca = atan2(players[i].y-this.y, players[i].x-this.x);
                        if(dist(players[i].x, players[i].y, this.x, this.y) > 150){
                            this.pre.x = this.x;
                            this.pre.y = this.y;
                            this.x += cos(this.a);
                            this.y += sin(this.a);
                        }
                    }
                }
            }
            
            if(dist(p.x, p.y, this.x, this.y) < 300){
                this.ca = atan2(p.y-this.y, p.x-this.x);
                
                if(dist(p.x, p.y, this.x, this.y) > 150){
                    this.x += cos(this.a);
                    this.y += sin(this.a);
                }
            }
            
            if(this.ca > this.a){
                this.a += 3;
            }
            
            if(this.ca < this.a){
                this.a -= 3;
            }
            
            switch(this.g){
                case "tranq":
                    this.bs = 10;
                    this.d = 5;
                    this.rsp = 5;
                    break;
                    case "blaster":
                    this.d = 20;
                    this.rsp = 2;
                    this.bs = 10;
                    break;
                    case "rifle":
                    this.bs = 20;
                    this.d = 10;
                    this.rsp = 3;
                    break;
                    case "machine":
                    this.bs = 20;
                    this.rsp = 12;
                    this.d = 3;
                    break;
                    case "assault":
                    this.bs = 20;
                    this.rsp = 4;
                    this.d = 8;
                    break;
            }
            
            if(this.shoot === 100){
                bullets.push({x:this.x+cos(this.a+5)*100, y:this.y + sin(this.a+5)*100, a: this.a, type:this.g, s:this.bs, damage:this.d});
                this.shoot = 0;
            }
            
            this.shoot += this.rsp;
            this.shoot = constrain(this.shoot, 0, 100);
            
            for(var i = 0;i < bullets.length;i++){
                if(dist(bullets[i].x, bullets[i].y, this.x, this.y) < 27.5){
                    this.life -= bullets[i].damage;
                    bullets.splice(i, 1);
                    continue;
                }
            }
        }
        });
    }
    
    pushMatrix();
    // Move everything by the camera's position
    translate(cam.x, cam.y);
    // Draw all bullets
    for(var i = 0;i < bullets.length;i++){
        var b = bullets[i];
        bullet(b.x, b.y, b.a, b.type);
        
        b.x += cos(b.a)*b.s;
        b.y += sin(b.a)*b.s;
        
        if(dist(p.x, p.y, b.x, b.y) < 27.5){
            p.life -= b.damage;
            bullets.splice(i, 1);
            continue;
        }
    }
    
    // A block for testing
    
    block(207, 25, 150, 150);
    block(300, 350, 100, 150);
    block(500, 500, 200, 180);
    block(-50, -100, 150, 200);
    block(-50, 400, 150, 98);
    block(10, 556, 179, 145);
    block(496, -160, 40, 236);
    block(741, -160, 40, 236);
    block(496, -160, 284, 40);
    block(643, 37, 138, 40);
    
    // Draw the ammo clips
    for(var i = 0;i < clips.length;i++){
        if(clips[i].t === 'c'){
            clip(clips[i].x, clips[i].y);
        }else if(clips[i].t === 'g'){
            gun(clips[i].x, clips[i].y, clips[i].gt);
        }
        
        if(p.x + 25 > clips[i].x && p.y + 25 > clips[i].y && p.x-25 < clips[i].x+20 && p.y - 25 < clips[i].y+20){
            
            if(clips[i].t === 'c' && p.ammo < ammoLim){
                p.ammo = ammoLim;
                clips.splice(i,1);
                continue;
            }else if(clips[i].t === 'g'){
                p.guns[selected] = clips[i].gt;
                clips.splice(i,1);
                continue;
            }
        }
        
        clips[i].life-=1;
        
        if(clips[i].life <= 0){
            clips.splice(i,1);
            continue;
        }
    }
    
    for(var i = 0;i<players.length;i++){
        var l = players[i];
        
        l.check();
        
        pushMatrix();
        translate(l.x, l.y);
        rotate(l.a);
        fill(255, 0, 0);
        stroke(200, 0, 0);
        ellipse(0, 0, 50, 50);
        
        gun(0, 10, l.g);
        popMatrix();
        
        noStroke();
        fill(255, 0, 0);
        rect(l.x-20, l.y - 38, 40, 5);
        fill(0, 255, 0);
        rect(l.x-l.life/5, l.y - 38, l.life/2.5, 5);
        
        if(l.life <= 0){
            clips.push({x:l.x, y:l.y, t:'c',life:200}, {x: l.x+50, y: l.y+30, t:'g', gt: l.g, life:200});
            points += 10;
            players.splice(i, 1);
            continue;
        }
    }
    
    // Draw our player
    p.draw();
    
    for(var i = 0;i < 500;i++){
        noFill();
        stroke(0,i/5);
        strokeWeight(20);
        rect((width/2)-(boundary.w+i*5)/2, (height/2)-(boundary.h+i*5)/2, boundary.w+i*5, boundary.h+i*5);
    }
    strokeWeight(5);
    
    popMatrix();
    
    fill(100, 200);
    noStroke();
    rect(0, height-70, width, height);
    
    for(var i = 0;i < 9;i++){
        if(selected ===i){
            stroke(255);
        }else {
            noStroke();
        }
        
        fill(200, 200);
        rect(10+i*65, height-65, 60, 60, 10);
        pushMatrix();
        translate(40+i*65, height-36);
        scale(0.6);
        rotate(-38);
        
        gun(-50, 0, p.guns[i]);
        
        popMatrix();
    }
    
    p.x = constrain(p.x, width/2-boundary.w/2, width/2+boundary.w/2);
    p.y = constrain(p.y, height/2-boundary.h/2, height/2+boundary.h/2);
    
    // Life bar and such -={
    noStroke();
    fill(200, 200);
    quad(0, 0, 225, 0, 160, 30, 0, 30);
    fill(255, 0, 0, 100);
    quad(0, 5, p.life*2, 5, p.life*2-40, 24, 0, 24);
    fill(180, 200);
    quad(0, 30, 225, 30, 160, 60, 0, 60);
    fill(0, 255, 255, 100);
    quad(0, 35, p.shoot*2, 35, p.shoot*2-40, 54, 0, 54);
    fill(160, 200);
    quad(0, 60, 225, 60, 160, 90, 0, 90);
    fill(0, 255, 0, 100);
    quad(0, 65, p.ammo*10, 65, p.ammo*10-40, 84, 0, 84);
    
    p.shoot += p.rsp;
    
    p.shoot = constrain(p.shoot, 0, 100);
    p.ammo = constrain(p.ammo, 0, ammoLim);
    
    //}
    
    if(p.life < 20){
        for(var i = 0;i < 100;i++){
            stroke(255, 0, 0, 255-i*7);
            strokeWeight(1);
            noFill();
            rect(i*1.5, i*1.5, width-i*3, height-i*3);
        }
    }
    
    if(p.life <= 0){
        scene = 'lose';
    }
},
// Leaderboard
lead = function(){
    background(200, 180, 150);
    fill(255);
    textSize(59);
    text("LEADERBOARD", 300, 51);
    textSize(30);
    for(var i = 0;i < leads.length;i++){
        text("\u25C8 " + leads[i].name + " ---- " + leads[i].score, 300, 131 + i *40);
    }
    fill(255);
    textSize(20);
    text("\u25C8 Click To Return \u25C8", 300, 580);
    
    if(click){
        scene = 'menu';
    }
},
// How
how = function(){
    background(200, 180, 150);
    fill(255);
    textSize(101);
    text("HELP", 300, 51);
    textSize(30);
    text("Use W, A, S, and D to move,\nand the mouse to shoot.\nDefeat other players,\ncollect guns & ammo,\nand mot important......\nSURVIVE", 300, 300);
    fill(255);
    textSize(20);
    text("\u25C8 Click To Continue \u25C8", 300, 580);
    
    if(click){
        reset();
        scene = 'game';
    }
},
// Lose screen
lose = function(){
    background(200, 180, 150);
    fill(255);
    textSize(101);
    text("YOU DIED", 300, 51);
    textSize(70);
    text("You got\n\n\n\npoints", 300, 320);
    textSize(211);
    text(points, 300, 320);
    fill(255);
    textSize(20);
    text("\u25C8 Click To Return To Menu \u25C8", 300, 580);
    
    if(click){
        scene = 'menu';
    }
},
// The Menu
menu = function(){
    background(200, 180, 150);
    fill(255);
    textSize(68);
    text("THE GAME OF", 300, 225);
    textSize(100);
    text("SURVIVAL", 300, 300);
    stroke(255);
    noFill();
    strokeWeight(5);
    rect(40, 180, 515, 180);
    strokeWeight(20);
    rect(20, 160, 555, 220);
    
    noStroke();
    fill(255);
    rect(0, 0, width, 40);
    fill(200, 180, 150);
    textSize(20);
    text("\u25C8 By Noah H. \u25C8", 300, 20);
    button(150, 500, 150, 0, "circle", "Lead", color(255, 255, 255), function(){
        scene = 'lead';
    });
    button(450, 500, 150, 0, "circle", "Play", color(255, 255, 255), function(){
        scene = 'how';
    });
    
    fill(255, 100+cos(frameCount*2)*100);
    textSize(20);
    text('"Compete against everyone,\nevery individual for themselves, in....."', 300, 90+sin(frameCount)*10);
},

draw = function() {
    background(255);
    if(scene === 'game'){
        game();
    }else if(scene === 'menu'){
        menu();
    }else if(scene === 'lead'){
        lead();
    }else if(scene === 'how'){
        how();
    }else if(scene === 'lose'){
        lose();
    }
    
    click = false;
},

mouseClicked = function(){
    click = true;
};
