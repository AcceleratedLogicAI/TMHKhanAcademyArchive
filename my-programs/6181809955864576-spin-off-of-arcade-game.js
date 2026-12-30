/***************************************************************
        
        
                A R C A D E


INSTRUCTIONS
------------
PONG {
    Pong - 
    Use your mouse to keep the balls up.
}
PING PONG {
    Ping Pong -
    Use your mouse to avoid having the ball go to your side.
}
BREAKOUT {
    Breakout -
    Use the mouse to destroy the blocks
}
------------
Subscribe {
    https://www.khanacademy.org/computer-programming/subscribe-to-tachyon-productions/6386170973716480
}
Lucky Subber {
    This games lucky subber is CrazySnakeProgramming!
    Check out his amazing programs here :
    https://www.khanacademy.org/profile/NinjaHack3r/projects
}

Tell me if some games should be harder or prices should be higher.

***************************************************************/
//Press the save button and copy and past the code in the array to save your money, avatar, and records. Put save by making a Spin-Off
var Save = [0,'none',true,false,false,false,false,false,0,0,0];




































var scene = 'Logo';
var mouse = {
    over : false,
    click : false
};
mouseClicked = function(){
    mouse.click = true;
};
var transition = {
    x : [-300,900],
    y : [-300,900],
    speed : [10,10],
    use : false,
    newScene : '',
    wait : 0
};
var keys = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};
var Ball = function(type,c,game){
    this.x = 290;
    this.y = 290;
    this.game = game;
    this.xs = random(-4,4);
    this.ys = random(-4,4);
    this.shadSz = 20;
    this.fade = 80;
    this.type = type;
    this.c = c;
    this.timer = 0;
    this.countDown = 3;
    this.countDownF = 255;
};
Ball.prototype.draw = function() {
    if(this.type === 'normal'){
        noStroke();
        fill(0, 0, 0, this.fade);
        ellipse(this.x,580,this.shadSz+20,this.shadSz);
        noStroke();
        fill(this.c);
        ellipse(this.x+10,this.y+10,20,20);
        noFill();
        strokeWeight(2);
        stroke(255, 255, 255, 200);
        arc(this.x+10,this.y+10,15,15,-90,0);
        stroke(0, 0, 0, 50);
        arc(this.x+10,this.y+10,18,18,90,180);
        if(this.x < 0){
            this.xs = random(5,6);
            if(this.game === 'Ping Pong'){
                this.y = 0;
                transition.use = true;
                transition.newScene = 'Lose 2';
            }
        }
        if(this.x > 580){
            this.xs = random(-5,-6);
            if(this.game === 'Ping Pong'){
                this.x = 580;
                transition.use = true;
                transition.newScene = 'Lose 2';
            }
        }
        if(this.y < 40){
            this.ys = random(5,6);
            if(this.game === 'Ping Pong'){
                this.ys = random(7,8);
            }
        }
        if(this.y > 560){
            if(this.game === 'Pong'){
                this.y = 560;
                transition.use = true;
                transition.newScene = 'Lose';
            }
            if(this.game === 'Breakout'){
                this.y = 560;
                transition.use = true;
                transition.newScene = 'Lose 3';
            }
            if(this.game === 'Ping Pong'){
                this.ys  = random(-7,-8);
            }
        }
        if(this.ys < 0){
            this.shadSz -= 0.01;
            this.fade -= 0.05;
        }
        if(this.ys > 0){
            this.shadSz += 0.01;
            this.fade += 0.05;
        }
        this.shadSz = constrain(this.shadSz,0,10);
        this.fade = constrain(this.fade,60,100);
        if(this.timer > 1){
            this.countDown = 2;
        }
        if(this.timer > 2){
            this.countDown = 1;
        }
        if(this.timer > 3){
            this.timer = 3;
            this.countDown = 0;
        }
        if(this.countDown <= 0){
            this.x += this.xs;
            this.y += this.ys;
            this.countDownF -= 15;
        }
        this.timer += 0.01;
        fill(255, 255, 255, this.countDownF);
        textFont(createFont('Segoe UI Bold'),215);
        textAlign(CENTER);
        text(this.countDown,300,280);
        this.countDownF = constrain(this.countDownF,0,255);
    }
    if(this.type === 'fake'){
        noStroke();
        fill(255, 0, 0);
        ellipse(this.x+10,this.y+10,20,20);
        noFill();
        strokeWeight(2);
        stroke(255, 255, 255, 200);
        arc(this.x+10,this.y+10,15,15,-90,0);
        stroke(0, 0, 0, 50);
        arc(this.x+10,this.y+10,18,18,90,180);
        if(this.x < 60){
            this.xs = random(3,4);
        }
        if(this.x > 520){
            this.xs = random(-3,-4);
        }
        if(this.y < 60){
            this.ys = random(3,4);
        }
        if(this.y > 520){
            this.ys = random(-3,-4);
        }
        this.x += this.xs;
        this.y += this.ys;
    }
};
var Balls = {
    first : new Ball('normal',color(255, 0, 0), 'Pong'),
    second : new Ball('normal',color(0, 255, 0), 'Pong'),
    third : new Ball('normal',color(0, 0, 255), 'Pong'),
    fourth : new Ball('normal',color(255, 0, 255), 'Pong'),
    fifth : new Ball('normal',color(255, 255, 0), 'Pong'),
    ping_pong : new Ball('normal',color(0, 255, 0),'Ping Pong'),
    breakout : new Ball('normal',color(255, 0, 255),'Breakout'),
    hDisplay : new Ball('fake',color(255, 110, 0)),
};
var Player = function(x,y,game){
    this.x = x;
    this.y = y;
    this.x2 = 560;
    this.y2 = 260;
    this.score = 0;
    this.record = 0;
    this.money = Save[0];
    this.game = game;
};
var player = {
    pong : new Player(260,520,'Pong'),
    ping_pong : new Player(20,260,'Ping Pong'),
    breakout : new Player(260,520,'Breakout'),
    general : new Player(20,20,'All')
};
Player.prototype.draw = function() {
    if(this.game === 'Pong' || this.game === 'Breakout'){
        pushMatrix();
        translate(this.x+40,this.y+5);
        noStroke();
        fill(255);
        rect(-40,-5,80,10);
        fill(240);
        rect(-40,0,80,5);
        fill(0, 0, 0, 80);
        rect(-40,40,80,10);
        popMatrix();
        this.x = constrain(this.x,0,520);
        mouseX = constrain(mouseX,40,560);
        this.x = mouseX-40;
    }
    if(this.game === 'Ping Pong'){
        pushMatrix();
        translate(this.x+5,this.y+40);
        noStroke();
        fill(255);
        rect(-5,-40,10,80);
        fill(240);
        rect(-5,35,10,5);
        popMatrix();
        pushMatrix();
        translate(this.x2+5,this.y2+40);
        rotate(this.rotate);
        noStroke();
        fill(255);
        rect(-5,-40,10,80);
        fill(240);
        rect(-5,35,10,5);
        popMatrix();
        this.y = constrain(this.y,80,550);
        mouseY = constrain(mouseY,80,550);
        this.y = mouseY-40;
    }
    for(var i in Balls){
        if(Balls[i].x+20 > this.x && Balls[i].x < this.x+80 && Balls[i].y+20 > this.y && Balls[i].y < this.y+10 && this.game === 'Pong'){
            Balls[i].ys = random(-5,-6);
            this.score += 1;
            player.general.money += 1;
        }
        if(Balls[i].x+20 > this.x && Balls[i].x < this.x+80 && Balls[i].y+20 > this.y && Balls[i].y < this.y+10 && this.game === 'Breakout'){
            Balls[i].ys = random(-7,-8);
        }
        if(Balls[i].x+20 > this.x && Balls[i].x < this.x+20 && Balls[i].y+20 > this.y && Balls[i].y < this.y+80 && this.game === 'Ping Pong'){
            Balls[i].xs = random(5,8);
            this.score += 1;
            player.general.money += 1;
        }
        if(Balls.ping_pong.x > this.x2-20 && Balls.ping_pong.x < this.x2+20 && Balls.ping_pong.y+20 > this.y2 && Balls.ping_pong.y < this.y2+80 && this.game === 'Ping Pong'){
            Balls.ping_pong.xs = random(-5,-8);
        }
        if(this.game === 'Ping Pong'){
            if(Balls.ping_pong.y+20 < this.y2){
                this.y2 -= 0.97;
            }
            if(Balls.ping_pong.y > this.y2+80){
                this.y2 += 0.97;
            }
        }
    }
    if(this.score > this.record){
        this.record = this.score;
    }
};
var Block = function(x,y,strength){
    this.x = x;
    this.y = y;
    this.strength = strength;
};
Block.prototype.draw = function() {
    noStroke();
    if(this.strength > 1 && this.strength < 1.5 ){
        this.strenght = 1;
        fill(0, 255, 0);
    }else
    if(this.strength >= 1.5 && this.strength < 2){
        this.strenght = 2;
        fill(255, 255, 0);
    }else if(this.strength >= 2 && this.strength <= 3){
        this.strenght = 3;
        fill(255, 0, 0);
    }
    if(this.strength > 0 && this.strength < 1){
        this.x = -80;
        this.strength = -10;
        player.general.money += 1;
        player.breakout.score += 1;
    }
    rect(this.x,this.y,70,30,8);
    noFill();
    strokeWeight(5);
    stroke(255, 255, 255, 230);
    arc(this.x+55,this.y+12,15,15,-90,0);
    for(var i in Balls){
        if(Balls[i].x+20 > this.x && Balls[i].x < this.x && Balls[i].y+20 > this.y && Balls[i].y < this.y+30){
            Balls[i].xs = random(-7,-8);
            this.strength -= 0.25;
        }
        if(Balls[i].x > this.x && Balls[i].x < this.x+70 && Balls[i].y+20 > this.y && Balls[i].y < this.y+30){
            Balls[i].xs = random(7,8);
            this.strength -= 0.25;
        }
        if(Balls[i].x+20 > this.x && Balls[i].x < this.x+70 && Balls[i].y+20 > this.y && Balls[i].y < this.y){
            Balls[i].ys = random(-7,-8);
            this.strength -= 0.25;
        }
        if(Balls[i].x+20 > this.x && Balls[i].x < this.x+70 && Balls[i].y > this.y && Balls[i].y < this.y+30){
            Balls[i].ys = random(7,8);
            this.strength -= 0.25;
        }
    }
};
var Blocks = [
    new Block(25,65,random(1,3)),new Block(105,65,random(1,3)),new Block(185,65,random(1,3)),new Block(265,65,random(1,3)),new Block(345,65,random(1,3)),new Block(425,65,random(1,3)),new Block(505,65,random(1,3)),new Block(25,105,random(1,3)),new Block(105,105,random(1,3)),new Block(185,105,random(1,3)),new Block(265,105,random(1,3)),new Block(345,105,random(1,3)),new Block(425,105,random(1,3)),new Block(505,105,random(1,3)),new Block(25,145,random(1,3)),new Block(105,145,random(1,3)),new Block(185,145,random(1,3)),new Block(265,145,random(1,3)),new Block(345,145,random(1,3)),new Block(425,145,random(1,3)),new Block(505,145,random(1,3)),new Block(25,185,random(1,3)),new Block(105,185,random(1,3)),new Block(185,185,random(1,3)),new Block(265,185,random(1,3)),new Block(345,185,random(1,3)),new Block(425,185,random(1,3)),new Block(505,185,random(1,3)),new Block(25,225,random(1,3)),new Block(105,225,random(1,3)),new Block(185,225,random(1,3)),new Block(265,225,random(1,3)),new Block(345,225,random(1,3)),new Block(425,225,random(1,3)),new Block(505,225,random(1,3)),new Block(25,265,random(1,3)),new Block(105,265,random(1,3)),new Block(425,265,random(1,3)),new Block(505,265,random(1,3)),
];
var avatarType = Save[1];
var none = function(){
    //none
    strokeWeight(5);
    stroke(240);
    fill(10, 255, 255);
    rect(-25,-25,50,50,5);
    noStroke();
    fill(150, 255, 255);
    arc(0,20,30,30,-180,0);
    ellipse(0,-5,20,20);
};
var knight = function(){
    //knight
    pushMatrix();
    strokeWeight(5);
    stroke(240);
    fill(120, 78, 0);
    rect(-25,-25,50,50,5);
    pushMatrix();
    translate(-120,-96);
    scale(18/30);
    fill(100);
    noStroke();
    arc(200,150,50,40,-180,0);
    rect(170,150,60,40);
    strokeWeight(1);
    stroke(85);
    triangle(190,140,210,140,200,125);
    strokeWeight(2);
    fill(0);
    stroke(125);
    rect(180,160,40,7);
    strokeWeight(1);
    stroke(85);
    line(170,150,180,160);
    line(230,150,220,160);
    fill(125);
    noStroke();
    rect(170,190,60,5);
    ellipse(175,185,5,5);
    ellipse(225,185,5,5);
    popMatrix();
    popMatrix();
};
var rome = function(){
    //rome
    pushMatrix();
    strokeWeight(5);
    stroke(240);
    fill(0);
    rect(-25,-25,50,50,5);
    pushMatrix();
    translate(-40,-25);
    scale(6/30);
    noFill();
    strokeWeight(3);
    stroke(255, 255, 0);
    line(190,222,155,205);
    line(155,124,155,156);
    line(190,160,190,220);
    line(170,155,190,160);
    line(170,140,170,155);
    line(205,150,170,140);
    line(204,150,240,140);
    line(240,140,240,155);
    line(240,155,220,160);
    line(220,160,220,220);
    line(220,222,255,205);
    line(255,124,255,156);
    arc(205+1/2,123,100,70,-180,0);
    rect(198,30,15,80);
    line(200,30,202,60);
    line(205,30,206,60);
    line(210,30,209,60);
    stroke(255,255, 0);
    arc(156,180,18,49,-90,90);
    arc(256,180,18,49,-270,-90);
    popMatrix();
    popMatrix();
};
var saturn = function(){
    //saturn
    pushMatrix();
    strokeWeight(5);
    stroke(240);
    fill(0);
    rect(-25,-25,50,50,5);
    strokeWeight(02);
    stroke(255);
    point(-20,18);
    point(20,10);
    point(-10,-15);
    point(1,15);
    point(20,-12);
    pushMatrix();
    rotate(30);
    noStroke();
    fill(255, 192, 110);
    ellipse(0,0,28,29);
    noFill();
    strokeWeight(3);
    stroke(200, 255, 255, 200);
    arc(0,0,40,10,-50,230);
    arc(0,-1,40,10,-50,230);
    strokeWeight(0.5);
    stroke(255, 200, 0, 200);
    arc(0,0,40,10,-50,230);
    noStroke();
    fill(255, 192, 110);
    arc(0,0,28,29,-180,0);
    popMatrix();
    popMatrix();
};
var panther = function(){
    //panther
    pushMatrix();
    strokeWeight(5);
    stroke(240);
    fill(60);
    rect(-25,-25,50,50,5);
    pushMatrix();
    translate(-27,-23);
    scale(4/30);
    strokeWeight(1);
    stroke(0);
    fill(0);
    ellipse(200,200,230,250);
    stroke(50);
    noFill();
    arc(200,280,200,200,-140,-40);
    stroke(255);
    line(110,200,200,210);
    line(120,220,200,210);
    line(110,240,200,210);
    line(290,200,200,210);
    line(280,220,200,210);
    line(290,240,200,210);
    fill(50);
    stroke(50);
    triangle(180,200,220,200,200,230);
    fill(255);
    noStroke();
    triangle(150,260,170,260,160,275);
    triangle(230,260,250,260,240,275);
    triangle(150,300,170,300,160,285);
    triangle(230,300,250,300,240,285);
    rect(150,250,100,10);
    rect(150,300,100,10);
    pushMatrix();
    rotate(20);
    translate(-20,-100);
    arc(200,200,50,40,0,180);
    popMatrix();
    pushMatrix();
    rotate(-20);
    translate(-10,32);
    arc(200,200,50,40,0,180);
    popMatrix();
    fill(0);
    triangle(136,95,95,160,60,60);
    triangle(256,95,305,150,340,60);
    fill(50);
    triangle(127,99,98,135,71,71);
    triangle(271,99,300,135,330,70);
    popMatrix();
    popMatrix();
};
var helmet = function(){
    //helmet
    pushMatrix();
    strokeWeight(5);
    stroke(240);
    fill(0);
    rect(-25,-25,50,50,5);
    pushMatrix();
    translate(-35,-44);
    scale(6/30);
    fill(0);
    strokeWeight(1);
    stroke(50);
    quad(100,210,150,250,180,320,120,280);
    quad(150,250,220,250,200,320,180,320);
    quad(220,250,270,210,250,280,200,320);
    quad(100,170,110,190,110,218,100,210);
    quad(260,190,270,170,270,210,260,218);
    line(100,200,270,200);
    quad(100,170,270,170,260,190,110,190);
    quad(150,140,220,140,270,170,100,170);
    rect(110,190,150,10);
    noStroke();
    fill(255, 110, 0);
    rect(110,200,150,19);
    quad(110,218,260,218,220,250,150,250);
    strokeWeight(1);
    stroke(255, 110, 0);
    fill(0);
    triangle(180,320,200,320,190,250);
    triangle(150,140,220,140,188,170);
    line(188,140,188,170);
    line(100,170,188,190);
    line(270,170,188,190);
    line(110,195,260,195);
    ellipse(188,195,18,8);
    line(105,230,170,315);
    line(265,230,210,315);
    ellipse(130,262,15,20);
    ellipse(245,262,15,20);
    popMatrix();
    popMatrix();
};
var lock = function(x,y){
    pushMatrix();
    translate(x,y);
    scale(20/10);
    strokeWeight(5);
    stroke(240);
    fill(0);
    rect(105,-53,50,50,5);
    noStroke();
    fill(100);
    rect(115,-33,30,20);
    noFill();
    strokeWeight(5);
    stroke(100);
    arc(130,-30,25,28,-180,0);
    noStroke();
    fill(0);
    ellipse(130,-25,6,6);
    rect(128,-26,4,8);
    fill(255);
    popMatrix();
};
var avatarHas = [Save[2],Save[3],Save[4],Save[5],Save[6],Save[7]];
player.pong.record = Save[8];
player.ping_pong.record = Save[9];
player.breakout.record = Save[10];
var Avatar = function(x,y,s,t,showAll){
    this.x = x;
    this.y = y;
    this.s = s;
    this.t = t;
    this.showAll = showAll;
    this.cost = [0,10,30,60,80,110];
    this.has = [avatarHas[0],avatarHas[1],avatarHas[2],avatarHas[3],avatarHas[4],avatarHas[5]];
};
var AvatarSpot = {
    game : new Avatar(-5,-5,5,avatarType),
    lose : new Avatar(280,280,50,avatarType),
    shop : new Avatar(120,120,10,0,true),
    everywhere_else : new Avatar(-5,-5,5,avatarType)
};
Avatar.prototype.draw = function() {
    pushMatrix();
    translate(this.x+25,this.y+25);
    scale(this.s/10);
    if(this.showAll === true){
        pushMatrix();
        scale(20/10);
        pushMatrix();
        translate(0,0);
        none();
        popMatrix();
        pushMatrix();
        translate(80,0);
        knight();
        popMatrix();
        pushMatrix();
        translate(160,0);
        rome();
        popMatrix();
        pushMatrix();
        translate(0,80);
        saturn();
        popMatrix();
        pushMatrix();
        translate(80,80);
        panther();
        popMatrix();
        pushMatrix();
        translate(160,80);
        helmet();
        popMatrix();
        popMatrix();
        noStroke();
        fill(0, 255, 0, 80);
        if(avatarType === 'none'){
            rect(-53,-53,110,110,15);
        }
        if(avatarType === 'knight'){
            rect(105,-53,110,110,15);
        }
        if(avatarType === 'rome'){
            rect(265,-53,110,110,15);
        }
        if(avatarType === 'saturn'){
            rect(-53,105,110,110,15);
        }
        if(avatarType === 'panther'){
            rect(105,105,110,110,15);
        }
        if(avatarType === 'helmet'){
            rect(265,105,110,110,15);
        }
        fill(255);
        textFont(createFont('Avenir Bold'),15);
        textAlign(CENTER);
        if(this.has[1] === false){
            lock(-100,55);
            text('Cost : '+this.cost[1],160,42);
        }else if(this.has[1] === true){
            this.cost[1] = 0;
        }
        if(this.has[2] === false){
            lock(60,55);
            text('Cost : '+this.cost[2],320,42);
        }else if(this.has[2] === true){
            this.cost[2] = 0;
        }
        if(this.has[3] === false){
            lock(-260,215);
            text('Cost : '+this.cost[3],0,202);
        }else if(this.has[3] === true){
            this.cost[3] = 0;
        }
        if(this.has[4] === false){
            lock(-100,215);
            text('Cost : '+this.cost[4],160,202);
        }else if(this.has[4] === true){
            this.cost[4] = 0;
        }
        if(this.has[5] === false){
            lock(60,215);
            text('Cost : '+this.cost[5],320,202);
        }else if(this.has[5] === true){
            this.cost[5] = 0;
        }
    }else{
        pushMatrix();
        translate(0,0);
        if(avatarType === 'none'){
            none();
        }else
        if(avatarType === 'knight'){
            knight();
        }else
        if(avatarType === 'rome'){
            rome();
        }else
        if(avatarType === 'saturn'){
            saturn();
        }else
        if(avatarType === 'panther'){
            panther();
        }else
        if(avatarType === 'helmet'){
            helmet();
        }
        popMatrix();
    }
    if(scene === 'Shop' && mouse.click === true){
        if(mouseX > 120 && mouseX > 170 && mouseY > 120 && mouseY > 170){
            avatarType = 'none';
        }
        if(mouseX > 200 && mouseX > 250 && mouseY > 120 && mouseY > 170){
            if(AvatarSpot.shop.has[1] === true){
                avatarType = 'knight';
            }
            if(AvatarSpot.shop.cost[1] <= player.pong.money && AvatarSpot.shop.has[1] === false){
                AvatarSpot.shop.has[1] = true;
                player.pong.money -= AvatarSpot.shop.cost[1];
            }
        }
        if(mouseX > 280 && mouseX > 330 && mouseY > 120 && mouseY > 170){
            avatarType = 'rome';
            if(AvatarSpot.shop.has[2] === true){
                avatarType = 'rome';
            }
            if(AvatarSpot.shop.cost[2] <= player.pong.money && AvatarSpot.shop.has[2] === false){
                AvatarSpot.shop.has[2] = true;
                player.pong.money -= AvatarSpot.shop.cost[2];
            }
        }
        if(mouseX > 120 && mouseX > 170 && mouseY > 200 && mouseY > 250){
            avatarType = 'saturn';
            if(AvatarSpot.shop.has[3] === true){
                avatarType = 'saturn';
            }
            if(AvatarSpot.shop.cost[3] <= player.pong.money && AvatarSpot.shop.has[3] === false){
                AvatarSpot.shop.has[3] = true;
                player.pong.money -= AvatarSpot.shop.cost[3];
            }
        }
        if(mouseX > 200 && mouseX > 250 && mouseY > 200 && mouseY > 250){
            avatarType = 'panther';
            if(AvatarSpot.shop.has[4] === true){
                avatarType = 'panther';
            }
            if(AvatarSpot.shop.cost[4] <= player.pong.money && AvatarSpot.shop.has[4] === false){
                AvatarSpot.shop.has[4] = true;
                player.pong.money -= AvatarSpot.shop.cost[4];
            }
        }
        if(mouseX > 280 && mouseX > 330 && mouseY > 200 && mouseY > 250){
            avatarType = 'helmet';
            if(AvatarSpot.shop.has[5] === true){
                avatarType = 'helmet';
            }
            if(AvatarSpot.shop.cost[5] <= player.pong.money && AvatarSpot.shop.has[5] === false){
                AvatarSpot.shop.has[5] = true;
                player.pong.money -= AvatarSpot.shop.cost[5];
            }
        }
    }
    popMatrix();
};
var Button = function(x,y,size,txt,txtSize,newScene,color){
    this.x = x;
    this.y = y;
    this.size = size;
    this.txt = txt;
    this.txtSize = txtSize;
    this.newScene = newScene;
    this.color = color;
};
Button.prototype.draw = function() {
    if(dist(mouseX,mouseY,this.x,this.y) < this.size/2){
        mouse.over = true;
        fill(this.color);
        noStroke();
        ellipse(this.x,this.y,this.size+5,this.size+5);
        strokeWeight(4);
        stroke(this.color);
        stroke(0, 0, 0, 60);
        noFill();
        ellipse(this.x,this.y,this.size+2,this.size+2);
        if(mouse.click){
            if(this.txt === 'Restart' && transition.y[1] > 0){
                player.pong.score = 0;
                for(var i in Balls){
                    Balls[i].x = 290;
                    Balls[i].y = 290;
                    Balls[i].timer = 0;
                    Balls[i].countDown = 3;
                    Balls[i].countDownF = 255;
                }
                transition.use = true;
                transition.newScene = this.newScene;
                Blocks = [
    new Block(25,65,random(1,3)),new Block(105,65,random(1,3)),new Block(185,65,random(1,3)),new Block(265,65,random(1,3)),new Block(345,65,random(1,3)),new Block(425,65,random(1,3)),new Block(505,65,random(1,3)),new Block(25,105,random(1,3)),new Block(105,105,random(1,3)),new Block(185,105,random(1,3)),new Block(265,105,random(1,3)),new Block(345,105,random(1,3)),new Block(425,105,random(1,3)),new Block(505,105,random(1,3)),new Block(25,145,random(1,3)),new Block(105,145,random(1,3)),new Block(185,145,random(1,3)),new Block(265,145,random(1,3)),new Block(345,145,random(1,3)),new Block(425,145,random(1,3)),new Block(505,145,random(1,3)),new Block(25,185,random(1,3)),new Block(105,185,random(1,3)),new Block(185,185,random(1,3)),new Block(265,185,random(1,3)),new Block(345,185,random(1,3)),new Block(425,185,random(1,3)),new Block(505,185,random(1,3)),new Block(25,225,random(1,3)),new Block(105,225,random(1,3)),new Block(185,225,random(1,3)),new Block(265,225,random(1,3)),new Block(345,225,random(1,3)),new Block(425,225,random(1,3)),new Block(505,225,random(1,3)),new Block(25,265,random(1,3)),new Block(105,265,random(1,3)),new Block(425,265,random(1,3)),new Block(505,265,random(1,3)),
];
            }else
            if(this.txt === 'Save'){
                println(player.pong.money+",'"+avatarType+"',"+avatarHas[0]+","+avatarHas[1]+","+avatarHas[2]+","+avatarHas[3]+","+avatarHas[4]+","+avatarHas[5]+","+player.pong.record+","+player.ping_pong.record+","+player.breakout.record);
            }else{
                transition.use = true;
                transition.newScene = this.newScene;
            }
        }
    }else{
        fill(this.color);
        noStroke();
        ellipse(this.x,this.y,this.size,this.size);
        strokeWeight(4);
        stroke(this.color);
        stroke(0, 0, 0, 60);
        noFill();
        ellipse(this.x,this.y,this.size-2,this.size-2);
    }
    fill(this.color);
    fill(0, 0, 0, 80);
    textFont(createFont('Segoe UI Bold'),this.txtSize);
    textAlign(CENTER,CENTER);
    if(this.txt !== 'Shop' && this.txt !== 'Save'){
        text(this.txt,this.x,this.y);
    }else {
        if(this.txt === 'Shop'){
            pushMatrix();
            translate(this.x-2,this.y);
            scale(14/10);
            noStroke();
            fill(this.color);
            fill(0, 0, 0, 20);
            quad(-10,-8,20,-8,15,8,-10,8);
            ellipse(-5,10,5,5);
            ellipse(10,10,5,5);
            strokeWeight(3);
            stroke(this.color);
            stroke(0, 0, 0, 20);
            line(-10,-11,-9,-9);
            line(-15,-11,-13,-11);
            popMatrix();
        }
        if(this.txt === 'Save'){
            pushMatrix();
            translate(this.x-2,this.y);
            scale(14/10);
            strokeWeight(2);
            noFill();
            rect(-9,-10,12,3);
            rect(-9,-6,20,15);
            popMatrix();
        }
    }
};
var Buttons = {
    home : [
        new Button(100,300,120,'Pong',25,'Pong',color(0, 255, 0)),
        new Button(200,410,120,'Ping\nPong',25,'Ping Pong',color(0, 255, 0)),
        new Button(100,530,120,'Breakout',25,'Breakout',color(0, 255, 0)),
        new Button(550,550,70,'Shop',25,'Shop',color(255, 255, 0)),
        new Button(450,550,70,'Save',25,'Save',color(255, 255, 0))
    ],
    back : new Button(60,550,90,'Home',25,'Home',color(255, 0, 255)),
    restart : [
        new Button(550,550,90,'Restart',25,'Pong',color(255, 0, 0)),
        new Button(550,550,90,'Restart',25,'Ping Pong',color(255, 0, 0)),
        new Button(550,550,90,'Restart',25,'Breakout',color(255, 0, 0)),
    ]
};
var Logo = {
    fade : [0,0,0],
    symbolY : 0
};
var logo = function(x,y,s){
    background(20);
    pushMatrix();
    translate(x,y);
    scale(s/10);
    //Symbol
    {
    pushMatrix();
    translate(175,Logo.symbolY);
    scale(10/10);
    noStroke();
    fill(255, 110, 0, Logo.fade[1]);
    quad(0,0,60,0,50,4,10,4);
    quad(9,6,29,48,29,60,0,0);
    quad(51,6,31,48,31,60,60,0);
    noFill();
    strokeWeight(5);
    stroke(255, 110, 0, Logo.fade[1]);
    arc(30,22,80,80,-175,-95);
    arc(30,22,80,80,-265,-185);
    arc(30,22,80,80,-85,-5);
    arc(30,22,80,80,5,85);
    popMatrix();
    }
    //T A C H Y O N
    {
    noStroke();
    fill(255, 110, 0, Logo.fade[0]);
    //T
    pushMatrix();
    translate(0,0);
    quad(10,0,40,0,50,4,0,4);
    quad(0,6,50,6,40,10,10,10);
    quad(20,15,24,12,24,60,20,55);
    quad(30,15,26,12,26,60,30,55);
    popMatrix();
    //A
    pushMatrix();
    translate(55,0);
    quad(15,0,20,0,6,60,0,60);
    quad(30,0,35,0,50,60,44,60);
    quad(19,30,31,30,34,35,16,35);
    popMatrix();
    //C
    pushMatrix();
    translate(120,0);
    quad(0,0,50,0,40,6,10,6);
    quad(0,0,6,6,6,55,0,60);
    quad(10,55,40,55,50,60,0,60);
    popMatrix();
    //H
    pushMatrix();
    translate(180,0);
    quad(0,0,6,6,6,55,0,60);
    quad(44,6,50,0,50,60,44,55);
    quad(7,25,43,25,40,30,10,30);
    popMatrix();
    //Y
    pushMatrix();
    translate(240,0);
    quad(20,20,24,17,24,60,20,55);
    quad(30,20,26,17,26,60,30,55);
    quad(0,0,7,0,23,17,19,20);
    quad(50,0,43,0,27,17,31,20);
    popMatrix();
    //O
    pushMatrix();
    translate(300,0);
    quad(0,0,50,0,40,6,10,6);
    quad(10,55,40,55,50,60,0,60);
    quad(0,0,6,6,6,55,0,60);
    quad(44,6,50,0,50,60,44,55);
    popMatrix();
    //N
    pushMatrix();
    translate(360,0);
    quad(0,0,6,6,6,55,0,60);
    quad(44,6,50,0,50,60,44,55);
    quad(7,6,43,45,43,56,7,17);
    popMatrix();
    textFont(createFont('monospace'),25);
    textAlign(CENTER);
    text("P R O D U C T I O N S",200,90);
    fill(255, 110, 0, Logo.fade[2]);
    textSize(20);
    text("P R E S E N T S . . .",200,120);
    }
    popMatrix();
};
var draw = function() {
    if(scene === 'Logo'){
        logo(15,250,14);
        if(Logo.fade[0] > 255){
            Logo.symbolY -= 1.2;
            Logo.fade[1] += 3;
        }
        if(Logo.symbolY < -100){
            Logo.symbolY = -100;
            Logo.fade[2] += 3;
        }
        if(Logo.fade[2] > 455){
            scene = 'Home';
        }
        Logo.fade[0] += 3;
        if(mouse.click){
            scene = 'Home';
        }
    }
    if(scene === 'Home'){
        background(40);
        noStroke();
        fill(255, 0, 0);
        rect(315,50,300,10,5);
        rect(315,580,300,10,5);
        fill(255, 0, 255);
        rect(365,65,240,10,5);
        rect(365,565,240,10,5);
        fill(0, 255, 0);
        rect(405,80,200,10,5);
        rect(405,550,200,10,5);
        fill(255);
        textFont(createFont('Segoe UI Bold'),105);
        textAlign(CENTER);
        text('Arcade',200,200);
        for(var i in Buttons.home){
            Buttons.home[i].draw();
        }
    }
    if(scene === 'Shop'){
        background(40);
        noStroke();
        noStroke();
        fill(255, 0, 0);
        rect(315,50,300,10,5);
        rect(315,580,300,10,5);
        fill(255, 0, 255);
        rect(365,65,240,10,5);
        rect(365,565,240,10,5);
        fill(0, 255, 0);
        rect(405,80,200,10,5);
        rect(405,550,200,10,5);
        AvatarSpot.shop.draw();
        Buttons.back.draw();
    }
    if(scene === 'Pong'){
        background(40);
        noStroke();
        fill(255, 0, 0);
        rect(-15,50,220,5,5);
        rect(415,50,220,5,5);
        fill(255, 0, 255);
        rect(-15,60,180,5,5);
        rect(425,60,180,5,5);
        fill(0, 255, 0);
        rect(-15,70,140,5,5);
        rect(465,70,140,5,5);
        fill(0, 0, 0, 80);
        rect(0,0,600,40);
        fill(255);
        textFont(createFont('Segoe UI Bold'),15);
        textAlign(CENTER);
        text('Score :\n'+player.pong.score,180,20);
        text('Record :\n'+player.pong.record,450,20);
        text('Money :\n'+player.general.money,300,20);
        player.pong.draw();
        AvatarSpot.game.draw();
        Balls.first.draw();
        if(player.pong.score >= 10){
            Balls.second.draw();
        }
        if(player.pong.score >= 30){
            Balls.third.draw();
        }
        if(player.pong.score >= 70){
            Balls.fourth.draw();
        }
        if(player.pong.score >= 100){
            Balls.fifth.draw();
        }
    }
    if(scene === 'Ping Pong'){
        background(40);
        noStroke();
        fill(255, 0, 0);
        rect(-15,50,220,5,5);
        rect(415,50,220,5,5);
        fill(255, 0, 255);
        rect(-15,60,180,5,5);
        rect(425,60,180,5,5);
        fill(0, 255, 0);
        rect(-15,70,140,5,5);
        rect(465,70,140,5,5);
        fill(0, 0, 0, 80);
        rect(0,0,600,40);
        fill(255);
        textFont(createFont('Segoe UI Bold'),15);
        textAlign(CENTER);
        text('Score :\n'+player.ping_pong.score,180,20);
        text('Record :\n'+player.ping_pong.record,450,20);
        text('Money :\n'+player.general.money,300,20);
        player.ping_pong.draw();
        Balls.ping_pong.draw();
        AvatarSpot.game.draw();
    }
    if(scene === 'Breakout'){
        background(40);
        noStroke();
        fill(255, 0, 0);
        rect(-15,50,220,5,5);
        rect(415,50,220,5,5);
        fill(255, 0, 255);
        rect(-15,60,180,5,5);
        rect(425,60,180,5,5);
        fill(0, 255, 0);
        rect(-15,70,140,5,5);
        rect(465,70,140,5,5);
        fill(0, 0, 0, 80);
        rect(0,0,600,40);
        fill(255);
        textFont(createFont('Segoe UI Bold'),15);
        textAlign(CENTER);
        text('Score :\n'+player.breakout.score,180,20);
        text('Record :\n'+player.breakout.record,450,20);
        text('Money :\n'+player.general.money,300,20);
        player.breakout.draw();
        AvatarSpot.game.draw();
        Balls.breakout.draw();
        for(var i in Blocks){
            Blocks[i].draw();
        }
    }
    if(scene === 'Lose'){
        background(40);
        noStroke();
        fill(255, 0, 0);
        rect(5,10,590,10,5);
        fill(255, 0, 255);
        rect(20,30,560,10,5);
        fill(0, 255, 0);
        rect(35,50,520,10,5);
        AvatarSpot.lose.draw();
        fill(255);
        textFont(createFont('Segoe UI Bold'),45);
        textAlign(CENTER);
        text('Score : '+player.pong.score,300,500);
        text('Record : '+player.pong.record,300,550);
        Buttons.back.draw();
        Buttons.restart[0].draw();
    }
    if(scene === 'Lose 2'){
        background(40);
        noStroke();
        fill(255, 0, 0);
        rect(5,10,590,10,5);
        fill(255, 0, 255);
        rect(20,30,560,10,5);
        fill(0, 255, 0);
        rect(35,50,520,10,5);
        AvatarSpot.lose.draw();
        fill(255);
        textFont(createFont('Segoe UI Bold'),45);
        textAlign(CENTER);
        text('Score : '+player.ping_pong.score,300,500);
        text('Record : '+player.ping_pong.record,300,550);
        Buttons.back.draw();
        Buttons.restart[1].draw();
    }
    if(scene === 'Lose 3'){
        background(40);
        noStroke();
        fill(255, 0, 0);
        rect(5,10,590,10,5);
        fill(255, 0, 255);
        rect(20,30,560,10,5);
        fill(0, 255, 0);
        rect(35,50,520,10,5);
        AvatarSpot.lose.draw();
        fill(255);
        textFont(createFont('Segoe UI Bold'),45);
        textAlign(CENTER);
        text('Score : '+player.breakout.score,300,500);
        text('Record : '+player.breakout.record,300,550);
        Buttons.back.draw();
        Buttons.restart[2].draw();
    }
    if(scene === 'Lose' || scene === 'Lose 1' || scene === 'Lose 3'){
        if(player.pong.score >= player.pong.record && player.pong.record > 0 || player.ping_pong.score >= player.ping_pong.record && player.ping_pong.record > 0 || player.breakout.score >= player.breakout.record && player.breakout.record > 0){
            pushMatrix();
            translate(460,80);
            rotate(40);
            scale(15/10);
            strokeWeight(3);
            stroke(255, 200, 0);
            fill(255, 255, 0);
            triangle(0,50,20,50,10,20);
            triangle(20,50,40,50,30,20);
            triangle(40,50,60,50,50,20);
            rect(0,50,60,20);
            strokeWeight(4);
            stroke(255, 255, 0);
            line(4,50,56,50);
            noStroke();
            fill(0, 255, 0);
            ellipse(10,58,10,10);
            ellipse(50,58,10,10);
            fill(255, 0, 0);
            ellipse(30,58,10,10);
            popMatrix();
            }
        }
    if(scene !== 'Pong' && scene !== 'Ping Pong' && scene !== 'Breakout' && scene !== 'Logo'){
        fill(0, 0, 0, 80);
        rect(0,0,600,40);
        AvatarSpot.everywhere_else.draw();
        fill(255);
        textFont(createFont('Segoe UI Bold'),15);
        textAlign(CENTER);
        text('Money :\n'+player.general.money,300,20);
    }
    cursor('none');
    noStroke();
    fill(255);
    ellipse(mouseX,mouseY,10,10);
    pushMatrix();
    translate(555,12);
    scale(4/10);
    noStroke();
    fill(255, 110, 0);
    quad(0,0,60,0,50,4,10,4);
    quad(9,6,29,48,29,60,0,0);
    quad(51,6,31,48,31,60,60,0);
    noFill();
    strokeWeight(5);
    stroke(255, 110, 0);
    arc(30,22,80,80,-175,-95);
    arc(30,22,80,80,-265,-185);
    arc(30,22,80,80,-85,-5);
    arc(30,22,80,80,5,85);
    popMatrix();
    if(transition.use === true){
        strokeWeight(1);
        stroke(255, 0, 0);
        fill(255, 0, 0);
        triangle(transition.x[0]-7,0,transition.x[0]-7,600,transition.x[0]+292,300);
        triangle(transition.x[1]+7,0,transition.x[1]+7,600,transition.x[1]-292,300);
        triangle(0,transition.y[0],600,transition.y[0],300,transition.y[0]+300);
        triangle(0,transition.y[1],600,transition.y[1],300,transition.y[1]-300);
        if(transition.x[0] > 0){
            transition.x[0] = 0;
            transition.x[1] = 600;
            transition.y[0] += transition.speed[1];
            transition.y[1] -= transition.speed[1];
        }
        if(transition.y[0] > 0){
            transition.y[0] = 0;
            transition.y[1] = 600;
            transition.speed[1] = -10;
            scene = transition.newScene;
            Save[2] = Save[2];
        }
        if(transition.y[0] < -300){
            transition.y[0] = -300;
            transition.y[1] = 900;
            transition.speed[0] = -10;
        }
        if(transition.x[0] < -300){
            transition.x[0] = -300;
            transition.x[1] = 900;
            transition.speed[0] = 10;
            transition.speed[1] = 10;
            transition.use = false;
        }
        transition.x[0] += transition.speed[0];
        transition.x[1] -= transition.speed[0];
    }
    mouse.click = false;
    mouse.over = false;
};