/**
* @SUBSCRIBE TO ME HERE: goo.gl/aRAZv8
*           
* @NOTICE This is my very first game. 
*         Created on 7/19/2017 
*         Finished on 7/21/2017
*         Personal Best: 141
* 
*         WOW! 2nd on the HOTLIST!!?? Thanks for the support... I hope I can finally get           1000 Kelvin. Also, I might make a sequel to this that will include                      improvements and additions to what this game has.
* 
* @Credits: Chester Banks' game tutorials
* 
* @TODO: Make another game
*       
* @Finished: Game
*/

var Highscores = [
    ['StellarAudentes', 147],
    
    ['𝓡𝔢𝔡𝔄𝔯𝔯𝔯𝔬𝔴', 140],
    
    ['Kendra Sorenson', 119],
    
    ['🌹💎ℰνєя💎🌹', 166],
    
    ['Yellow jacket studios', 158],
    
    ['GryffindorLab', 128],
    
    ['KasCode™', 100],
    
    ['Moonlight', 92],
    
    ['David Coleman', 121],
    
    ['sophiechen71115', 127],
    
    ['Deepinder Mann', 123],
    
    ['Thēphāntømprøgrāmmēr', 197],
    
    ['Photonic Symmetry', 152],
    
    ['Austin W.', 130],
    
    ['🏹FιяєNιηנα🐎', 165],
    
    ['THE BOOK GENIUS AND WRITER', 135],
    
    ['CyberProgramer', 129],
    
    ['Hip-Pearl.06', 201],
    
    ['GeniusKidUSA', 115],
    
    ['TBD', 0],
    
    ['TBD', 0],
    
    ['TBD', 0],
    
    ['TBD', 0],
    
    ['TBD', 0],
    
    ['TBD', 0],
    ];

var score = 0;
var highscore = 0;

{var textsize = 25, topScore = 0, orderedScores = Highscores;
var sorter = function() {
    for (var a = 1; a < orderedScores.length; a++) 
    {
        if (orderedScores[a][1] > orderedScores[a - 1][1]) 
        {
            var saveScore = orderedScores[a];
            orderedScores[a] = orderedScores[a - 1];
            orderedScores[a - 1] = saveScore;
        }
    }
};}//Highscores variables

var system = {
    scene: 'logo',
};

var mouse = {
    clicked: false,
    overButton: false,
};

mouseReleased = function(){ mouse.clicked = true; };

var Button = function(x, y, size, txt, nxt){
    this.x = x;
    this.y = y;
    this.size = size;
    textAlign(CENTER,CENTER);
    if(dist(mouseX,mouseY,x,y) < size/2) {
        mouse.overButton = true;
        stroke(28, 28, 28);
        strokeWeight(3);
        noFill();
        ellipse(x, y, size + 5, size + 5);
        fill(163, 163, 163, 50);
        ellipse(x, y, size + 5, size + 5);
        fill(28);
        textSize(size/4);
        text(txt,x,y);
        if(mouse.clicked){
            system.scene = nxt;
            mouse.clicked = false;
        }} 
        else {
        stroke(28, 28, 28);
        strokeWeight(3);
        noFill();
        ellipse(x,y,size,size);
        fill(28);
        textSize(size/4.5);
        text(txt,x,y);
        
    }
    if (mouse.overButton){cursor(HAND);}
    //else if(!mouse.overButton){cursor(ARROW);}
};

var textY = 150;  

var keys = [];

keyPressed = function(){
    keys[keyCode] = true;
};

keyReleased = function(){
    keys[keyCode] = false;
};

{var opacity = -100;

var speed = 15;

var timer = 0;

var x = 25;
var y = -500;}//Logo Variables

var logo = function(x, y, s) {
    pushMatrix();
    translate(x,y);
    scale(s/10);
    noStroke();
    fill(255, 255, 255);
    strokeCap(SQUARE);
    noFill();
    stroke(255, 255, 255);
    strokeWeight(20);
    //R
    arc(95,145,40,40,270,450);
    noStroke();
    fill(255, 255, 255);
    quad(95,135, 95,115, 35,115, 58,135);
    triangle(72,155, 95,175, 95,155);
    quad(113,200, 88,200, 35,155, 60,155);
    //E
    rect(145,120,80,15);
    rect(145,150,80,15);
    rect(145,180,80,15);
    //B
    noFill();
    stroke(255, 255, 255);
    strokeWeight(20);
    arc(297,140,30,30,270,450);
    arc(297,175,40,30,270,450);
    noStroke();
    fill(255, 255, 255);
    quad(297,135, 297,115, 235,115, 259,135);
    rect(258,145,40,25);
    triangle(245,155, 259,171, 259,144);
    quad(298,200, 297,180, 259,180, 235,200);
    //O
    noFill();
    stroke(255, 255, 255);
    strokeWeight(20);
    ellipse(380,159,70,70);
    //R
    arc(490,145,40,40,270,450);
    noStroke();
    fill(255, 255, 255);
    quad(490,135, 490,115, 430,115, 455,135);
    triangle(467,155, 490,175, 490,155);
    quad(505,200, 480,200, 430,155, 455,155);
    //N
    quad(570,200, 550,200, 550,140, 570,140);
    quad(580,135, 580,115, 560,115, 530,134);
    quad(620,220, 620,180, 580,115, 570,134);
    quad(640,200, 620,220, 620,110, 640,110);
    
    popMatrix();
};

var menu_background = function() {
    for(var i = 0; i < 50; i++){
        fill(200 + i);
        noStroke();
        ellipse(200, 250, 650-i*10, 650-i*10);
}

    return get(0, 0, 400, 400);
};

var menu_screen = function() {
    menu_background();
    
    textSize(50);
    fill(0, 0, 0, 80);
    text("Dodged", 202, 102);
    fill(28, 28, 28);
    text("Dodged", 200, 100);
    
    beginShape();
    vertex(110,60);
    vertex(75,60);
    vertex(75,145);
    vertex(110,145);
    vertex(110,140);
    vertex(80,140);
    vertex(80,65);
    vertex(110,65);
    endShape();
    
    beginShape();
    vertex(290,60);
    vertex(325,60);
    vertex(325,145);
    vertex(290,145);
    vertex(290,140);
    vertex(320,140);
    vertex(320,65);
    vertex(290,65);
    endShape();
    
    Button(100, 250, 50, "How", 'how');
    Button(200, 250, 75, "Play", 'play');
    Button(300, 250, 50, "Scores", 'scores');
    
};

var how_screen = function() {
    menu_background();
    
    textSize(50);
    fill(0, 0, 0, 80);
    text("How", 202, 77);
    fill(28, 28, 28);
    text("How", 200, 75);
    
    textSize(20);
    text("Dodged is a simple dodging game where\nyou want to survive the longest without\nbeing hit by any spikes. Beware: spikes\n will fall faster the longer you live.\nUse the arrow keys to navigate\n throughout the game.", 200, 200);
    
    Button(50, 350, 50, "Back", 'menu');
    
};

var scores_screen = function() {
    menu_background();
    
    sorter();
    
    textSize(20);
    for (var a = topScore; a < 25; a++) {
        fill(28, 28, 28);
        text("" + (a + 1) + ". " + orderedScores[a][0] + "  -  " + orderedScores[a][1], 200, textY + a * 1.2  * textsize);
                }
    
    noStroke();
    fill(222, 222, 222);
    rect(0, 0, 400, 115);

    textSize(50);
    fill(0, 0, 0, 80);
    text("Highscores", 202, 47);
    fill(28, 28, 28);
    text("Highscores", 200, 45);
    
    textSize(15);
    text("Scroll with arrow keys", 200, 90);
    
    Button(50, 350, 50, "Back", 'menu');
    
    //Up scroll
    if(keys[UP] && textY < 150){
    
    textY += 6;
    }
    //Down scroll
    if(keys[DOWN] && textY > -350){
    
    textY -= 6;
    }

};

var Player = function(){
    this.x = 200;
    this.y = 360;
    this.sz = 45;
    this.direction = 'center';
    this.jumping = false;
    
    this.xvel = 0;
    this.yvel = 0;
    this.speed = 5;
};

Player.prototype.draw = function() {
    noStroke();

    if(keys[RIGHT]) {
        this.xvel += 5;
        this.direction = 'right';
    }
    if(keys[LEFT]) {
        this.xvel -= 5;
        this.direction = 'left';
    }
    if(!keys[LEFT] && !keys[RIGHT]){
        this.xvel /= 1.3;
        this.direction = 'center';
    }
    if ((keys[UP]) && !this.jumping) {
        this.yvel -= 10;
        this.direction = 'up';
        this.jumping = true;
    }
    
    if (this.direction === 'center') {
        fill(28, 28, 28);
        rectMode(CENTER);
        (rect)(this.x, this.y, this.sz - 5, this.sz - 5, 5, 5, 5, 5);
        fill(255, 255, 255);
        rect(this.x - 5, this.y, 5, 15);
        rect(this.x + 5, this.y, 5, 15);
    }
    else if (this.direction === 'left') {
        fill(28, 28, 28);
        rectMode(CENTER);
        (rect)(this.x, this.y, this.sz - 5, this.sz - 5, 5, 0, 5, 0);
        fill(255, 255, 255);
        rect(this.x - 10, this.y, 5, 15);
        rect(this.x, this.y, 5, 15);
    }
    else if (this.direction === 'right') {
        fill(28, 28, 28);
        rectMode(CENTER);
        (rect)(this.x, this.y, this.sz - 5, this.sz - 5, 0, 5, 0, 5);
        fill(255, 255, 255);
        rect(this.x, this.y, 5, 15);
        rect(this.x + 10, this.y, 5, 15);
    }
    else if (this.direction === 'up') {
        fill(28, 28, 28);
        rectMode(CENTER);
        (rect)(this.x, this.y, this.sz - 5, this.sz - 5, 5, 5, 5, 5);
        fill(255, 255, 255);
        rect(this.x - 5, this.y - 5, 5, 15);
        rect(this.x + 5, this.y - 5, 5, 15);
    }
    
    rectMode(LEFT);
    
    if(this.xvel > this.speed) {
        this.xvel = this.speed;
    }
    if(this.xvel < -this.speed) {
        this.xvel = -this.speed;
    }
    
    this.jumping = true;
    this.y += this.yvel;
    this.yvel += 0.5;
    this.x += this.xvel;
    
    if (this.y >= 360 && this.yvel > 0) {
        this.jumping = false;
        this.yvel = 0;
        this.y = 360;
    }
    
    this.x = constrain(this.x, (this.sz / 2), width - (this.sz / 2));
    
};

var player = new Player();

var spikes = [];

var spike = function(){
    this.x = random(width); 
    this.y = -50; 
    this.sz = 32;
};

var rot = 10;
var speed = 3;

spike.prototype.draw = function() {
    
    for(var i = 0; i < 5; i++){
    pushMatrix();
    translate(this.x, this.y);
    rotate(i*575 - rot);
    fill(255, 255, 255);
    stroke(28, 28, 28);
    strokeWeight(2);
    triangle(6, 4, -6, 4, -1, 17);
    popMatrix();
}
    fill(28, 28, 28);
    ellipse(this.x, this.y, 15, 15);
    
    noFill();
    noStroke();
    ellipse(this.x, this.y, this.sz, this.sz);
    
    rot--;
    
    if(frameCount % 30 === 0){ 
            speed = speed + 0.01;
    }
    
    this.y += speed; 
    
};

var collide = function(obj1, obj2){
        
    if(dist(obj1.x, obj1.y, obj2.x, obj2.y) <= (obj1.sz / 2) + (obj2.sz / 2)){
        return true; 
            }
};

draw = function() {
    background(255, 255, 255);
    cursor(ARROW);
    
    if(system.scene === 'logo') {
        background(36, 36, 36);
        
        logo(x, y + 100, 5);
    
        textFont(createFont("Trebuchet MS"));
        
        fill(255, 255, 255, opacity);
        textSize(15);
        textAlign(CENTER);
        text("G r a p h i c s R e b o r n", 200, 250);
        
        textSize(11);
        fill(255, 255, 255, opacity - 100);
        text("P r e s e n t s . . .", 200, 285);
        
        y  =  y / 1.1;
        
           if (timer >= 450){
                system.scene = 'menu';   
           }
        timer++;
        opacity++;
    }
    if(system.scene === 'menu') {
        menu_screen();  
        score = 0;
        speed = 3;
        player = new Player();
        for(var i = 0; i < 50; i++){
        spikes.splice(i, 1);
        }
    }
    if(system.scene === 'how') {
        how_screen(); 
        score = score;
    }
    if(system.scene === 'scores') {
        scores_screen();
        score = score;
    }
    if(system.scene === 'play') {
        
        menu_background();
        player.draw(0, 0, width / 2, 10);
    
        if(frameCount % 30 === 0){ 
            spikes.push(new spike());
    }
    
        for(var i in spikes){
            spikes[i].draw(); 
            if(spikes[i].y > 600){ 
                spikes.splice(i, 1);
        }
        
        if(collide(player, spikes[i])){
            
            system.scene = 'death';   

        }
    }
        
        noStroke();
        fill(255, 255, 255, 100);
        rect(0, 0, 400, 60);
        Button(360, 30, 40, "Quit", 'menu');
        textSize(20);
        textAlign(LEFT);
        text("Score: " + score, 20, 35);
        
        noStroke();
        fill(125, 125, 125);
        rect(0, 380, 400, 20);
        fill(82, 82, 82);
        rect(0, 380, 400, 5);
        
        if(frameCount % 40 === 0){
            score++;
        }
        
    }
    
    if(system.scene === 'death') {
        menu_background();
        fill(28, 28, 28);
        textAlign(CENTER,CENTER);
        textSize(100);
        text("DEATH", 200, 200);
        filter(BLUR, 2);
        
        fill(247, 247, 247);
        stroke(28, 28, 28);
        ellipse(150, 300, 40, 40);
        fill(28, 28, 28);
        textSize(10);
        text("Retry", 150, 300);
        
        if (mouseX >= 130 && mouseX <= 170 && mouseY >= 280 && mouseY <= 320){
            cursor(HAND);
            fill(235, 235, 235);
            stroke(28, 28, 28);
            ellipse(150, 300, 45, 45);
            fill(28, 28, 28);
            textSize(10.5);
            text("Retry", 150, 300);
            
            if (mouse.clicked){
                    mouse.clicked = false;
                    system.scene = 'play';
                    score = 0;
                    speed = 3;
            }
            
        }
        
        Button(250, 300, 40, "Menu", 'menu');
        
        if(score > highscore){
            highscore = score;
        }
        
        player = new Player();
        
        for(var i in spikes){
                spikes.splice(i, 1);
        }
        
        textSize(50);
        text("Score: " + score, 200, 75);
        textSize(30);
        text("Best: " + highscore, 200, 120);
        
        textSize(18);
        text("Spin-off as proof to get onto the Highscores list", 200, 365);

    }
    
    mouse.clicked = false;
    mouse.overButton = false;
    
};