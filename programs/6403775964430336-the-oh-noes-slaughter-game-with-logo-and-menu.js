/**
TELL ME YOUR SCORE IN THE COMMENTS!
**/
var maxLiveZeds = 30;
var gems = 5;
var t = 0;
var lose = false;
var notSized = false;
var menu1 = true;
var menu2 = false;
var scores = false;
var lSize = 1;
var lAngle = 0.1;
var playBtn = {
    x: 620, 
    y: 190, 
    w: 180,
    h: 60
};
var scoresBtn = {
    x: 580, 
    y: 270, 
    w: 230,
    h: 60
};

var hScorers = [
    ["Middleforest20", 304], 
    ['Fierce_Fire(Bio)', 267], 
    ['Shafqat91', 125], 
    ["Dragon Studios", 56], 
    ["AlexGGames", 37],
    ['Spider_:D', 30], 
    ['oh hello', 27], 
    ['The Multiverse Hero [TMH]', 22], 
    ['Peril14 [online]', 20], 
    ['GhostCat', 17]];

var mouseOn = function(btn){
    if (mouseX > btn.x &&
        mouseX < btn.x+btn.w &&
        mouseY > btn.y &&
        mouseY < btn.y+btn.h)
    {
        return true;
    } else {
        return false;
    }
};



var logoScene = function(x, y){
    background(0);
    fill(255, 100, 0);
    textSize(20);
    textAlign(CENTER, CENTER);
    text("BY", width/2, height/2 - 30);
    textSize(60);
    fill(255, 50, 0, frameCount);
    text("TURAMBAR", width/2, height/2 + 30);
};


var menuScene = function(){
    textAlign(LEFT, BASELINE);
    background(120, 120, 120);
    fill(255, 0, 0);
    textSize(53);
    text("the", 200, 50);
    pushMatrix();
        translate(307, 68);
        rotate(9);
        fill(0);
        ellipse(0, 0, 50, 104);
    image(getImage("creatures/OhNoes-Happy"), -19, -16, 40, 40);
    
        noFill();
        stroke(255, 0, 0);
        strokeWeight(15);
        ellipse(0, 0, 50, 104);
    popMatrix();
    fill(255, 0, 0);
    noStroke();
    beginShape();
        vertex(348, 20);
        vertex(361, 25);
        vertex(358, 80);
        vertex(382, 81);
        
        vertex(380, 89);
        
        vertex(357, 93);
        vertex(352, 131);
        vertex(343, 136);
    endShape();
    quad(385, 18, 400, 15, 376, 127, 370, 130);
    quad(425, 85, 400, 86, 394, 97, 413, 96);
    beginShape();
        vertex(453, 20);
        vertex(469, 15);
        vertex(476, 117);
        vertex(495, 15);
        vertex(517, 8);
        vertex(473, 149);
        vertex(471, 149);
        vertex(459, 40);
        vertex(452, 117);
        vertex(432, 136);
    endShape();
    
    pushMatrix();
        translate(542, 86);
        rotate(9);
        fill(0);
        ellipse(0, 0, 50, 77);
    image(getImage("creatures/OhNoes-Hmm"), -21, -16, 40, 40);
    
        noFill();
        stroke(255, 0, 0);
        strokeWeight(15);
        ellipse(0, 0, 50, 79);
    popMatrix();
    noStroke();
    fill(255, 0, 0);
    beginShape();
        vertex(600, 31);
        vertex(658, 29);
        vertex(681, 40);
        vertex(614, 50);
        vertex(607, 83);
        vertex(673, 79);
        vertex(671, 99);
        vertex(617, 101);
        vertex(608, 127);
        vertex(663, 127);
        vertex(680, 139);
        vertex(578, 139);
    endShape();
    noFill();
    stroke(255, 0, 0);
    strokeWeight(12);
    arc(746, 67, 80, 64, 125, 299);
    arc(731, 118, 80, 47, -90, 152);
    fill(0);
    textSize(52);
    text("GAME", 367, 310);
    textSize(53);
    text("GAME", 367, 310);
    textSize(54);
    text("GAME", 367, 310);
    textSize(55);
    text("GAME", 367, 310);
    textSize(52);
    fill(122, 90, 34);
    stroke(68, 102, 46);
    pushMatrix();
        translate(330, 180);
        rotate(-12);
        rect(-106, -8, 339, 100, 20);
        fill(0);
        text("SLAUGHTER", -97, 69);
    popMatrix();
    
    if (mouseOn(playBtn)) {
        stroke(125+(sin(frameCount*9)*125), 125+(sin(frameCount+456789)*125), 125+(cos(frameCount)*125));
    } else {
        noStroke();
    }
    
    
    quad(playBtn.x+30, playBtn.y, playBtn.x+playBtn.w, playBtn.y, playBtn.x+playBtn.w, playBtn.y+playBtn.h, playBtn.x, playBtn.y+playBtn.h);
    
    if (mouseOn(scoresBtn)) {
        stroke(125+(sin(frameCount*9)*125), 125+(sin(9*(frameCount+456789))*125), 125+(cos(frameCount)*125));
    } else {
        noStroke();
    }
    
    quad(scoresBtn.x+30, scoresBtn.y, scoresBtn.x+scoresBtn.w, scoresBtn.y, scoresBtn.x+scoresBtn.w, scoresBtn.y+scoresBtn.h, scoresBtn.x, scoresBtn.y+scoresBtn.h);
    fill(125+(sin(frameCount)*125), 125+(sin(frameCount+456789)*125), 125+(cos(frameCount)*125));
    textSize(30);
    text("PLAY", 684, 232);
    fill(125+(cos(frameCount)*125), 125+(sin(frameCount+456789)*125), 125+(cos(frameCount)*125));
    text("SCORES", 644, 309);
    
    
    for (var i = 43; i < 200; i+=22){
        for (var j = 0; j < 10-i/20; j++){
            image(getImage("creatures/OhNoes"), -164 + (sin(i+frameCount)*100) + random(359-i, i), i, i, i);
        }
    }
    fill(255, 0, 0);
    textSize(25);
    text('second edition', 313, 364);
};
var scoresScene = function(){
    textAlign(LEFT, BASELINE);
    background(0);
    textSize(50);
    fill(0, 21, 255);
    text("HIGH SCORES:", 218, 50);
    textSize(20);
    for (var i = 0; i < constrain(hScorers.length, 0, 10); i++) {
    fill(17, 255, 0);
        var c = 39;
        if (i === 0) {
            image(getImage("creatures/OhNoes"), 20, i*c + 80, 40, 40);
        } else if (i === 1) {
            image(getImage("creatures/OhNoes-Hmm"), 20, i*c + 80, 40, 40);
        } else {
            image(getImage("creatures/OhNoes-Happy"), 20, i*c + 80, 40, 40);
        }
        text(hScorers[i][0], 100, i*40 + 100);
        fill(255, 255, 0);
        text(hScorers[i][1], 380, i*40 + 100);
        
    }
    fill(255, 0, 0);
    if (mouseY > 350) {
        stroke(255);
    } else {
        noStroke();
    }
    rect(0, 350, width, 80);
    textSize(40);
    pushMatrix();
        scale(5, 1);
        fill(0);
        text('BACK', 26, 390);
    popMatrix();
    fill(255, 0, 0);
    textSize(18);
    text('I will be checking the t&t every now and then to update the high scores.', 500, 100, 200, 200);
};


var s = function(){
    for (var j = 0; j < height; j+=1){
        for (var i = 0; i < width/2; i+=1){
            var bw = floor(random(0,2));
            noStroke();
            if (bw === 0){fill(0, 0, 0);}
            if (bw === 1){fill(255, 255, 255);}
            rect(i*2, j*2, 2, 2);
            frameRate(0);
        }
    }
};

var noes = function(x, y, w, h, health){
    this.x = x; this.y = y;
    this.w = w; this.h = h;
    this.health = health;
    this.draw = function() {
        noStroke();
        
        image(getImage("creatures/OhNoes"), this.x - this.w/2, this.y - this.h/2, this.w, this.h);
    };
    this.update = function(){
        this.draw();
        this.x+=constrain(frameCount/1000, 1, 20);
    };
    
};

var noeses = [];
var guns = [];


var gun = function(x, y, w, h, life, type){
    this.x = x; this.y = y;
    this.w = w; this.h = h;
    this.life = life;
    this.type = type;
    this.radiusSpeed = -1;
    this.radius = 0;
    this.draw = function(){
        if (this.type === 'pulse'){
        fill(255, 230, 0);
        noStroke();
        ellipse(this.x, this.y, this.w, this.h);
        strokeWeight(1);
        noStroke();
        fill(255, 253, 140, 150);
        ellipse(this.x, this.y, this.radius*2, this.radius*2);
        }
        else if (this.type === 'mine'){
            fill(0);
            ellipse(this.x, this.y, this.w, this.h);
        }
    };
    this.update = function(){
        this.life--;
        this.draw();
        if (this.type === 'pulse'){
        this.radius += this.radiusSpeed;
        this.radius += this.radiusSpeed;
        
        if (this.radius < 2){
            this.radiusSpeed = 1;
        }
        else if (this.radius > 100){
            this.radiusSpeed = -1;
        }
        }
        for (var i in noeses){
            if (this.type === 'pulse'){
            if (dist(noeses[i].x, noeses[i].y, this.x, this.y) < this.radius + 15){
                noeses.splice(i, 1);
                gems+=1/t;
            }
            }
            
            else if (this.type === 'mine'){
                if (this.life < 151){
                    if (dist(noeses[i].x, noeses[i].y, this.x, this.y) < 150){
                        noeses.splice(i, 1);
                        gems +=((2/noeses.length) * 4)/t+1;
                    }
                    noStroke();
                    fill(255, 0, 0, 190);
                    ellipse(this.x, this.y, 300, 300);
                }
            
        }
        }
        
        
        
    };
};
if (width !== 800){
    s();
    println('add\n/?width=800\nto the end of the URL');
}
draw = function() {
    if (menu1){
        menuScene();
    }
    else if (scores) {
        scoresScene();
    }
    if (!menu1 && !scores && !menu2 && width === 800){
    background(0, 255, 217);
    if (!lose){
    for (var i = 0; i < height; i += 30){
        pushMatrix();
        translate(width - 20, i);
        scale(-1, 1);
        image(getImage("creatures/Winston"), 0, 0, 30, 30);
        popMatrix();
    }
    t+=0.02;
    if (noeses.length < maxLiveZeds){
        noeses.push(new noes(random(-200, 20), random(30, height-30), 30, 30, random(10, 20)));
    }
    for (var i in noeses){
        noeses[i].update();
        if (noeses[i].x > width){
            lose = true;
        }
    }
    for (var i in guns){
        guns[i].update();
        if (guns[i].life < 1 && guns[i].type === 'pulse'){
            guns.splice(i, 1);
        }
        else if (guns[i].life < 150 && guns[i].type === 'mine'){
            guns.splice(i, 1);
        }
    }
    }
    image(getImage("cute/GemBlue"),20, 0, 50, 80);
    fill(0);
    textSize(30);
    text(': ' + floor(gems), 81, 6);
    textSize(20);
    text('COSTS:', width *50/69, 16);
    textSize(12);
    text('pulses: 3 gems\nmines: 1 gem', width*50/69, 50);
    text('SCORE: ' + floor(t), 20, 85);
    
    if (lose){
        background(255, 0, 0);
        fill(0);
        textSize(width/13);
        text('Your final score is:', width/5, height/14.1);
        text(floor(t), width/2.2, height/3.0);
    }
    if (notSized){
        s();
        lose = false;
    }
    
    }
    else if (menu2){
        textSize(width/18);
        background(255, 0, 0);
        fill(0);
        text('THE OH-NOES SLAUGHTER GAME!', width*0.03, 30);
        textSize(18);
        textAlign(CENTER, CENTER);
        text('The object of this game is to defend the poor innocent Winstons at the right\nof the screen from the Vicious Oh-Noes marauders that come from the left side. You start\nthe game with 5 gems. Pulse towers are placed by left-clicking on the desired location,\n and they cost 2 gems. Pulses destroy all Oh-Noeses within their range, but they have a\nlimited lifespan before they disintigrate. Mines are placed by right-clicking, and they cost 1\ngem. They explode with a huge blast radius at a randomly predetermined time. If an Oh-Noes\nreaches the right edge of the screen, then you lose. Killing Oh-Noeses gives you gems, but as\nthe time goes on you gain fewer and fewer from their destruction.\nSurvive as long as you can!\nCLICK TO PLAY!', width*0.5, height/2);
        
    }
    textAlign(LEFT, TOP);
    fill(0, 0, 0);
    textSize(13);
    if (!menu1 && !menu2 && !lose && !scores){
        text('LEFT CLICK TO PLACE PULSES!                     RIGHT CLICK TO PLACE MINES!', 155, 344);
    }
    if (frameCount-60 < 200){
        if (frameCount-60 > 100 && frameCount-60 < 150) {
            lSize-=0.02;
        } else if (frameCount-60 > 150) {
            lSize *= 1.2;
            lAngle *= 2;
        }
        logoScene(200, 0);
    }
};


mouseClicked = function(){
    if (!lose){
        if (menu2){
            menu2 = false;
        }
        else if (menu1 && frameCount > 260) {
            if (mouseOn(scoresBtn)){
                menu1 = false;
                scores = true;
            } else if (mouseOn(playBtn)) {
                menu1 = false;
                menu2 = true;
            }
        }
        else if (scores) {
            if (mouseY > 350) {
                scores = false;
                menu1 = true;
            }
        }
        else if (!menu1 && !scores) {
            
            if (mouseButton === LEFT && gems >= 3){
                gems -= 3;
                guns.push(new gun(mouseX, mouseY, 30, 30, random(100, 1000), 'pulse'));
            }
            else if (mouseButton === RIGHT && gems >= 1){
                gems -= 1;
                guns.push(new gun(mouseX, mouseY, 30, 30, random(100, 1000), 'mine'));
            }
        }
    }
    
};
