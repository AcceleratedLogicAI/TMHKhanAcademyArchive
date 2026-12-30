/**Overall Variables**/
var scene = 'home'; // Game, home, or die
/** Helper things **/
var keys = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};
var clicked = true;
var pressed = true;
mousePressed = function(){
    clicked = true;
    pressed = true;
};
mouseReleased = function(){
    pressed = false;
};
var rectCollide = function(rect1, rect2) {
    return rect1.x + rect1.w > rect2.x                                     && rect1.x < rect2.x + rect2.w                                     && rect1.y + rect1.h > rect2.y                                     && rect1.y < rect2.y + rect2.h;
};
/** The tree image **/
noStroke();
background(255, 255, 255, 0);
fill(105, 77, 0);
rect(300, 300, 30, 100);
{
    fill(0, 232, 43);
    ellipse(300, 300, 40, 40);
    fill(0, 196, 36);
    ellipse(330, 300, 40, 40);
    fill(76, 230, 104);
    ellipse(307, 273, 40, 40);
    fill(47, 196, 74);
    ellipse(335, 273, 40, 40);
    fill(114, 232, 135);
    ellipse(289, 282, 40, 40);
    fill(71, 222, 99);
    ellipse(342, 289, 40, 40);
    fill(0);
    ellipse(297, 290, 10, 10);
    ellipse(338, 290, 10, 10);
}
var hqImg = get(269, 253, 93, 146);


/** The HQ's class **/
var HQ = function(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.health = 600;
    this.update = function() {
        image(hqImg, this.x, this.y, this.w, this.h);
        println(this.health);
        if(this.health <= 0) {
            println("You LOSE");
        }
    };
};
var hq = new HQ(300, 300, 100, 161);

/** lumberjacks class  **/
var lumberJacks = [];
var lumberjack = function(x, y){
    this.x = x;
    this.y = y;
    this.w = 40;
    this.h = 70;
    this.xv = 0;
    this.yv = 0;
    this.state = 'move';
    this.attackedObj = '';
    this.runAwayTime = 0;
    this.draw  = function() {
        fill(200, 0, 0);
        rect(this.x, this.y, this.w, this.h);
    };
    this.moveX = function(obj) {
        if(this.x-2+this.w<obj.x) {
            this.xv = 4;
        }
        if(this.x+2>obj.x+obj.w) {
            this.xv = -4;
        }
    };
    this.moveY = function(obj) {
        if(this.y-2+this.h<obj.y) {
            this.yv = 4;
        }
        if(this.y+2>obj.y+obj.h) {
            this.yv = -4;
        }
    };
    this.collideHQX = function(obj) {
        if(rectCollide(this, obj)) {
            this.state = 'attack';
            this.attackedObj = 'HQ';
        }
    };
    this.collideHQY = function(obj) {
        if(rectCollide(this, obj)) {
            this.state = 'attack';
            this.attackedObj = hq;
        }
    };
    this.attack = function(obj) {
        obj.health-=0.2;
        this.xv = 0;
        this.yv = 0;
    };
    this.defend = function(obj) {
        this.runAwayTime++;
        if(obj.x+obj.w < this.x-20) {
            this.xv = 3;
        }
        else if(obj.x > this.x+this.w+20) {
            this.xv = -3;
        }
        this.collideHQX();
        
        if(obj.y+obj.h < this.y-2) {
            this.yv = 3;
        }
        else if (obj.y > this.y+this.h+20) {
            this.yv = -3;
        }
        this.collideHQY();
        
        if((obj.x+obj.w < this.x-20 || obj.x > this.x+this.w+20 || obj.y+obj.h < this.y-20 || obj.y > this.y+this.h+20) && (this.runAwayTime > 150)) {
            this.state = 'move';
            this.runAwayTime = 0;
        }
        else {
            this.runAwayTime = 0;
        }
    };
    this.update = function(obj) {
        // the obj will be ^^^ player.
        this.draw();
        this.x+=this.xv;
        this.y+=this.yv;
        if(this.state === 'move') {
            this.moveX(hq);
            this.collideHQX(hq);
            this.moveY(hq);
            this.collideHQY(hq);
        }
        else if(this.state === 'attack') {
            this.attack(this.attackedObj);
        }
        else {
            this.defend(obj);
        }
        
        // obj will be player
        if(obj.x+obj.w > this.x-29 || obj.x < this.x+this.w+20 || obj.y+obj.h > this.y-20 || obj.y < this.y+this.h+20) {
            this.state = 'defend';
            println("d");
        }
    };
};
var testTest = new lumberjack(112, 10);

/** Player class **/
var Player = function(x, y) {
    this.x = x;
    this.y = y;
    this.w = 40;
    this.h = 70;
    
    this.xv = 0;
    this.yv = 0;
    
    this.draw = function() {
        fill(0, 0, 200);
        rect(this.x, this.y, this.w, this.h);
    };
    this.move = function() {
    };
    this.attacking = function() {};
    this.build = function() {};
};
var player = new Player();

draw = function() {
    if (scene === 'game'){

    background(125, 149, 255);
    hq.update();
    clicked = false;
    testTest.update(player);
        var testTest = new lumberjack(0, 10);
    }
    if (scene === 'home'){
        background(255, 0, 0);
    }
};
