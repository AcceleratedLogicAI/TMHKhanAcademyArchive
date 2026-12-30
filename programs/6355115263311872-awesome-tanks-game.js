/**
 * Exactly 3500 lines :D
 * 
 * I am proud to present:
 *                   __   _   ____              __
 *   /\  \        / |    (   (    )   /\  /\   |
 *  /__\  \  /\  /  |-    \  |    |  /  \/  \  |-
 * /    \  \/  \/   |__   _) (____) /        \ |__
 * 
 * ______                  _
 *   |    /\   |\  | |  / (   
 *   |   /__\  | \ | |<    \
 *   |  /    \ |  \| |  \  _)
 * 
 *  
 * This is my biggest project so far, and it has taken a
 * while to make. I appreciate that you took the time to 
 * look at this game. I hope that you enjoy it!
 * 
 * 
 * To see the instructions click on the "How" button.
 * 
 * 
 *❗❗❗❗IF YOU STAY ON THIS TAB FOR A REALLY LONG TIME, 
 *THE GAME MIGHT GET LAGGY❗❗❗❗
 * 
 * 
 * CREDITS
 * {
 * credit to @WESTYMETZY for lots of help with the
 * bullets, better vision impediment, and just advice in
 * general. @WESTYMETZY also inspired me to make this
 * program in the first place.
 * 
 * I also used Troy Cook's curveVertex drawing tool for
 * some turret graphics. Here is the program: https://www.khanacademy.org/cs/curvevertexxy/4922655547326464  
 * 
 * I got the idea for my pathfinding algorithm from one of
 * Liam K's projects. See the program here: https://www.khanacademy.org/computer-programming/tanks/6341123318431744
 * 
 * Finally, I got my "RoundToNearest" function from
 * stackoverflow.com
 * }
**/
 
//The Code!!!
//Enter at your own risk(Many lines of almost completely uncommented and messy code).
//Pro tip: if you open this, and everything inside of it is open, hit ctrl+alt+0 to close everything
//{

//making sure the screen size is right
if(width!== 600 || height!== 600){
    println("your screen is the wrong size. Go here to fix it: https://www.khanacademy.org/computer-programming/awesome-tanks-wip/5638873978945536?width=600&height=600");
}

//loop protector
(function(){return this;})().LoopProtector.prototype.leave=function(){};

function whatNewDoes() {
    var obj = Object.create(this.prototype);
    this.apply(obj, arguments);
    return obj;
}
Object.constructor.prototype.new = whatNewDoes;

(function(PVector) {
    /*
     * Khan Academy leaks objects.  Here is a PVector "patch" that
     * can mitigate PVector leaks iff the programmer invokes
     *      PVector.new()
     * instead of "new PVector()".
     */
    
    /* Reimplement the get method to call PVector.new(). */
    function get() {
        return PVector.new(this.x, this.y, this.z);
    }
    PVector.prototype.get = get;
    
    /* Reimplement the cross method to call PVector.new(). */
    function cross(v) {
        var ax = this.x, ay = this.y, az = this.z;
        return PVector.new(ay*v.z - az*v.y, az*v.x - ax*v.z, ax*v.y - ay*v.x);
    }
    PVector.prototype.cross = cross;
    
    /*
     * Rewrite static function to invoke PVector.new().  Why the
     * static method was not robotically generated is a mystery.
     */
    function sub(v1, v2) {
        return PVector.new(v1.x - v2.x, v1.y - v2.y, v1.z - v2.z);
    }
    PVector.sub = sub;
    
    /* Rewrite static function to invoke PVector.new(). */
    PVector.fromAngle = function(angle, v) {
        v = v || PVector.new();
        v.x = cos(angle);
        v.y = sin(angle);
        return v;
    };
    
    /* Rewrite static function to invoke PVector.new(). */
    PVector.random3D = function(v) {
        var angle = Math.random() * TWO_PI;
        var vz = Math.random() * 2 - 1;
        var mult = Math.sqrt(1 - vz * vz);
        var vx = mult * Math.cos(angle);
        var vy = mult * Math.sin(angle);
        if (! v) {
            v = PVector.new(vx, vy, vz);
        } else {
            v.set(vx, vy, vz);
        }
        return v;
    };
    
    /* Rewrite static function to invoke PVector.new(). */
    PVector.lerp = function(v1, v2, amt) {
        var retval = PVector.new(v1.x, v1.y, v1.z);
        retval.lerp(v2, amt);
        return retval;
    };
    
    /* Let also fix a real bug in Processing.js PVectors... */
    PVector.angleBetween = function(a, b) {
        var cosine = a.dot(b) / (a.mag() * b.mag());
        return acos(constrain(cosine, -1, 1));
    };

})(PVector);  /* Patches PVector leaks... */
 
//images
//{
var imgs = {
    BlockImg: function(){
        fill(122, 122, 122);
        stroke(0, 0, 0);
        strokeWeight(1);
        rect(0,0,40,40);
        fill(176, 176, 176);
        noStroke();
        beginShape();
        vertex(5,10);
        vertex(6,4);
        vertex(8,10);
        vertex(10,5);
        vertex(15,7);
        vertex(20,7);
        vertex(25,5);
        vertex(35,10);
        endShape(CLOSE);
        beginShape();
        vertex(34,12);
        vertex(37,15);
        vertex(38,16);
        vertex(35,18);
        vertex(36,23);
        vertex(37,28);
        vertex(34,35);
        vertex(34,36);
        endShape(CLOSE);
        beginShape();
        vertex(34,32);
        vertex(30,36);
        vertex(25,33);
        vertex(23,35);
        vertex(18,37);
        vertex(13,33);
        vertex(7,36);
        vertex(5,33);
        endShape(CLOSE);
        beginShape();
        vertex(5,32);
        vertex(2,30);
        vertex(4,26);
        vertex(3,20);
        vertex(6,15);
        vertex(4,12);
        endShape(CLOSE);
        rect(5,10,30,23);
        fill(120, 120, 120);
        ellipse(16,18,1,1);
        ellipse(31,11,3,3);
        ellipse(23,30,2,2);
        ellipse(12,26,3,2);
        ellipse(27,20,2,1);
    },
    FragImg: function(){
        fill(186, 163, 93);
        noStroke();
        triangle(0,0,20,20,0,40);
        triangle(40,0,20,20,40,40);
        fill(194, 175, 116);
        triangle(0,0,20,20,40,0);
        triangle(0,40,20,20,40,40);
        fill(224, 205, 152);
        rect(7,7,25,25);
        stroke(0, 0, 0);
        strokeWeight(1);
        line(0,0,0,40);
        line(0,0,40,0);
        line(40,0,40,40);
        line(40,40,0,40);
    },
    HoleImg: function(){
    pushMatrix();
    fill(61, 43, 1);
    translate(9,-10);
    noStroke();
    beginShape();
    vertex(-5,22);
    vertex(-4,17);
    vertex(0,14);
    vertex(4,16);
    vertex(4,19);
    vertex(4,17);
    vertex(8,10);
    vertex(12,16);
    vertex(14,12);
    vertex(16,12);
    vertex(17,11);
    vertex(19,16);
    vertex(25,14);
    vertex(27,18);
    vertex(34,19);
    vertex(37,25);
    vertex(36,29);
    vertex(33,32);
    vertex(37,38);
    vertex(34,39);
    vertex(29,42);
    vertex(33,47);
    vertex(34,49);
    vertex(32,50);
    vertex(27,50);
    vertex(24,56);
    vertex(23,56);
    vertex(21,56);
    vertex(20,54);
    vertex(18,50);
    vertex(13,53);
    vertex(10,51);
    vertex(6,54);
    vertex(3,56);
    vertex(2,55);
    vertex(1,54);
    vertex(-2,49);
    vertex(-5,47);
    vertex(-7,45);
    vertex(-5,43);
    vertex(-4,40);
    vertex(-4,39);
    vertex(-4,38);
    vertex(-5,37);
    vertex(-8,35);
    vertex(-4,32);
    vertex(-9,28);
    endShape();
    fill(112, 85, 2);
    translate(5,-4);
    scale(1.2);
    beginShape();
    vertex(1,27);
    vertex(8,21);
    vertex(16,22);
    vertex(17,24);
    vertex(20,27);
    vertex(18,30);
    vertex(15,35);
    vertex(5,34);
    endShape();
    popMatrix();
    },
    RocksImg: function(){
        fill(232, 229, 174);
        rect(-1,-1,41,41);
        pushMatrix();
        translate(3,-3);
        fill(176, 176, 176);
        beginShape();
        vertex(37,5);
        vertex(8,8);
        vertex(3,22);
        curveVertex(9,24);
        curveVertex(9,24);
        curveVertex(15,20);
        endShape(CLOSE);
        fill(150, 150, 150);
        scale(0.6);
        translate(5,10);
        beginShape();
        vertex(37,5);
        vertex(8,8);
        vertex(3,22);
        curveVertex(9,24);
        curveVertex(9,24);
        curveVertex(15,20);
        endShape(CLOSE);
        popMatrix();
        pushMatrix();
        fill(176, 176, 176);
        beginShape();
        vertex(27,20);
        vertex(25,28);
        curveVertex(30,22);
        curveVertex(35,28);
        vertex(33,33);
        endShape(CLOSE);
        fill(128, 128, 128);
        beginShape();
        vertex(32,25);
        vertex(27,26);
        vertex(32,31);
        endShape(CLOSE);
        popMatrix();
    },
    SpawnImg: function(){
    fill(55, 107, 55);
    rectMode(LEFT);
    stroke(0, 0, 0);
    strokeWeight(1.5);
    rect(0,0,40,40,5);
    fill(103, 150, 102);
    noStroke();
    rect(40/6,40/9,10,40/1.2);
    rect(40/1.75,40/9,10,40/1.2);
    fill(54, 82, 53);
    ellipse(20,20,40/1.75,40/1.75);
    stroke(177, 194, 177);
    ellipse(20,20,40/3,40/3);
    },
    CrateImg: function(){
        stroke(0, 0, 0);
        strokeWeight(1);
        fill(199, 123, 42);
        rect(0,0,40,40,5);
        rect(0,10,40,10);
        rect(0,20,40,10);
        fill(194, 141, 27);
        rect(8,0,5,40);
        rect(27,0,5,40);
    },
    FireImg1: function(){
            noStroke();
            fill(255, 0, 0);
            beginShape();
            vertex(18, 33);
            vertex(16, 32);
            vertex(12, 37);
            vertex(3, 26);
            vertex(3, 14);
            vertex(4, 10);
            vertex(9, 9);
            vertex(3, 7);
            vertex(7, 3);
            vertex(14, 6);
            vertex(25, 4);
            vertex(36, 10);
            vertex(39,35);
            vertex(31, 38);
            vertex(27, 34);
            vertex(23, 38);
            endShape(CLOSE);
    },
    FireImg2: function(){
            fill(255, 162, 0);
            beginShape();
            vertex(16, 23);
            vertex(16, 29);
            vertex(4, 24);
            vertex(12, 18);
            vertex(6, 15);
            vertex(17, 10);
            vertex(28, 12);
            vertex(34, 11);
            vertex(33, 32);
            vertex(22, 31);
            vertex(31, 13);
            vertex(29, 12);
            vertex(31, 24);
            vertex(28, 28);
            vertex(27, 34);
            vertex(24, 29);
            endShape(CLOSE);
    }
};

imgs.BlockImg();
var blockimg = get(0,0,40,40);

imgs.FragImg();
var fragimg = get(0,0,41,41);

background(255, 0, 0,0);
pushMatrix();
translate(50,50);
scale(2,2);
imgs.HoleImg();
popMatrix();
var holeimg = get(50,50,97,97);

imgs.RocksImg();
var rocksimg = get(0,0,40,40);

background(232, 229, 174,0);
imgs.SpawnImg();
var spawnimg = get(0,0,42,42);

background(255, 0, 0,0);
imgs.CrateImg();
var crateimg = get(0,0,41,41);

background(255, 0, 0,0);
imgs.FireImg1();
var fireimg1 = get(0,0,41,41);

background(255, 0, 0,0);
imgs.FireImg2();
var fireimg2 = get(0,0,41,41);
//}

//user input
//{
var keys = [];

var clicked = false;

keyPressed = function(){
   keys[keyCode] = true; 
};

keyReleased = function(){
    keys[keyCode] = false;
};

mousePressed = function(){
    clicked = true;
};

mouseReleased = function(){
    clicked = false;
};
//}

//player setup vars
//{
var playerGuns = ["normal"];//NO CHEATING!!!!

var gunIndex = 0;
//}

//Scenes and level trackers
//{
var lastScene = 0;

var Scene = -6;//NO CHEATING!!
//}

//loading and intro stuff
//{
var rockX = width/1.3;
var rotamount = 0;
var loadamount = 0;
var Load = function(){
    background(255);
    loadamount+= random(-1,5);
    rectMode(CENTER);
    noFill();
    rect(width/2,height/5,210,30,90);
    rectMode(LEFT);
    rect(width/2-100,height/5-10,loadamount*0.4,20,90);
    textAlign(CENTER,CENTER);
    textSize(20);
    fill(0, 0, 0);
    text("LOADING",width/2,height/5+40);
    if(loadamount <= 500){
        noFill();
        rotamount+=20;
        rockX-=3;
        strokeWeight(2);
        stroke(0, 0, 0);
        line(width/5,height/1.125,width/1.2,height/1.125);
        rectMode(CENTER);
        rect(width/2,(height/1.125)-11,80,20,90);
        ellipse((width/2)-28,(height/1.125)-11,20,20);
        ellipse((width/2),(height/1.125)-11,20,20);
        ellipse((width/2)+29,(height/1.125)-11,20,20);
        strokeWeight(2.5);
        if(rockX > width/2+40 || rockX < width/2-40){
            arc(rockX,(height/1.125)-2,10,7,180,360);
        }
        if(rockX < width/5+6){
            rockX = width/1.2;
        }
        strokeWeight(1);
        
        //lines in the wheels
        //{
        pushMatrix();
        translate((width/2)-28,(height/1.125)-11);
        rotate(rotamount);
        line(-10,0,10,0);
        popMatrix();
        pushMatrix();
        translate((width/2),(height/1.125)-11);
        rotate(rotamount);
        line(-10,0,10,0);
        popMatrix();
        pushMatrix();
        translate((width/2)+28,(height/1.125)-11);
        rotate(rotamount);
        line(-10,0,10,0);
        popMatrix();
        //}
        strokeWeight(2);
        pushMatrix();
        translate(-30,-52);
        scale(1.1);
        quad((width/2)-30,(height/1.125)-22,width/2-24,height/1.125-43,width/2+10,height/1.125-43,width/2+30,height/1.125-22);
        pushMatrix();
        translate(102,248);
        scale(0.65,0.5);
        quad((width/2)-30,(height/1.125)-22,width/2-24,height/1.125-43,width/2+10,height/1.125-43,width/2+28,height/1.125-22);
        popMatrix();
        triangle(313,492,325,503,325,492);
        popMatrix();
        rect(336,495,15,8);
        rect(347,495,5,12);
    }
    if(loadamount > 500){
        Scene++;
    }
};

var Logo = function(x,y,s){
    this.transparency = 255;
    
    this.transparency2 = 0;
    
    this.textTransp = 0;
    
    this.textTransp2 = 0;

    this.time = 0;
    
    this.changeTimer = 0;

    this.draw = function() {
        pushMatrix();
        translate(x,y);
        scale(s);
        ellipseMode(CENTER);
        noFill();
        strokeWeight(0.2);
        //{
        beginShape();
        vertex(-40,0);
        vertex(40,0);
        endShape();
        beginShape();
        vertex(-40,-10);
        vertex(40,-10);
        endShape();
        beginShape();
        vertex(-40,10);
        vertex(40,10);
        endShape();
        beginShape();
        vertex(-35,-18);
        vertex(35,-18);
        endShape();
        beginShape();
        vertex(-35,18);
        vertex(35,18);
        endShape();
        beginShape();
        vertex(-33,-24);
        vertex(33,-24);
        endShape();
        beginShape();
        vertex(-33,24);
        vertex(33,24);
        endShape();
        beginShape();
        vertex(-29,29);
        vertex(29,29);
        endShape();
        beginShape();
        vertex(-29,-29);
        vertex(29,-29);
        endShape();
        beginShape();
        vertex(-24,-33);
        vertex(24,-33);
        endShape();
        beginShape();
        vertex(-24,33);
        vertex(24,33);
        endShape();
        beginShape();
        vertex(-20,-36);
        vertex(20,-36);
        endShape();
        beginShape();
        vertex(-20,36);
        vertex(20,36);
        endShape();
        //}
        //{
        beginShape();
        vertex(0,-40);
        vertex(0,40);
        endShape();
        beginShape();
        curveVertex(80,-40);
        curveVertex(0,-40);
        curveVertex(0,40);
        curveVertex(80,40);
        endShape();
        beginShape();
        curveVertex(-80,-40);
        curveVertex(0,-40);
        curveVertex(0,40);
        curveVertex(-80,40);
        endShape();
        beginShape();
        curveVertex(-170,-40);
        curveVertex(0,-40);
        curveVertex(0,40);
        curveVertex(-170,40);
        endShape();
        beginShape();
        curveVertex(170,-40);
        curveVertex(0,-40);
        curveVertex(0,40);
        curveVertex(170,40);
        endShape();
        beginShape();
        curveVertex(260,-40);
        curveVertex(0,-40);
        curveVertex(0,40);
        curveVertex(260,40);
        endShape();
        beginShape();
        curveVertex(-260,-40);
        curveVertex(0,-40);
        curveVertex(0,40);
        curveVertex(-260,40);
        endShape();
        //}
        //{
        stroke(47, 105, 38);
        strokeWeight(1);
        beginShape();
        curveVertex(-9,-29);
        curveVertex(-31,-20);
        curveVertex(-35,-10);
        curveVertex(-33,0);
        curveVertex(-32,0);
        endShape();
        beginShape();
        curveVertex(11,76);
        curveVertex(-19,14);
        curveVertex(-33,0);
        curveVertex(-44,-56);
        endShape();
        beginShape();
        curveVertex(11,14);
        curveVertex(-19,14);
        curveVertex(-16,29);
        curveVertex(19,56);
        endShape();
        beginShape();
        curveVertex(-20,14);
        curveVertex(-16,28);
        curveVertex(-10,38);
        curveVertex(20,56);
        endShape();
        beginShape();
        curveVertex(-20,14);
        curveVertex(-16,28);
        curveVertex(-10,38);
        curveVertex(20,56);
        endShape();
        beginShape();
        curveVertex(-20,14);
        curveVertex(-8,28);
        curveVertex(-9,38);
        curveVertex(-20,56);
        endShape();
        beginShape();
        curveVertex(-20,14);
        curveVertex(-3,19);
        curveVertex(-8,28);
        curveVertex(-20,56);
        endShape();
        beginShape();
        curveVertex(-20,14);
        curveVertex(-19,11);
        curveVertex(-3,18);
        curveVertex(-20,56);
        endShape();
        beginShape();
        curveVertex(7,14);
        curveVertex(-23,6);
        curveVertex(-17,11);
        curveVertex(7,40);
        endShape();
        noFill();
        beginShape();
        curveVertex(-6,64);
        curveVertex(-17,4);
        curveVertex(-24,6);
        curveVertex(-8,18);
        endShape();
        beginShape();
        curveVertex(-22,-43);
        curveVertex(-18,-3);
        curveVertex(-16,5);
        curveVertex(-31,18);
        endShape();
        beginShape();
        curveVertex(6,-38);
        curveVertex(-10,-12);
        curveVertex(-18,-3);
        curveVertex(-33,94);
        endShape();
        beginShape();
        curveVertex(6,84);
        curveVertex(-10,-13);
        curveVertex(-17,-18);
        curveVertex(-33,-50);
        endShape();
        beginShape();
        curveVertex(6,18);
        curveVertex(-17,-18);
        curveVertex(-14,-25);
        curveVertex(-42,9);
        endShape();
        beginShape();
        curveVertex(-64,-17);
        curveVertex(-13,-27);
        curveVertex(-7,-32);
        curveVertex(15,-17);
        endShape();
        beginShape();
        curveVertex(-64,-63);
        curveVertex(-3,-38);
        curveVertex(-9,-33);
        curveVertex(-44,-49);
        endShape();
        beginShape();
        curveVertex(-39,28);
        curveVertex(-32,-20);
        curveVertex(-21,-26);
        curveVertex(-88,-20);
        endShape();
        beginShape();
        curveVertex(-39,28);
        curveVertex(-17,-27);
        curveVertex(-4,-40);
        curveVertex(-88,-20);
        endShape();
        ellipse(-22,-31,3,5);
        beginShape();
        curveVertex(81,-40);
        curveVertex(17,-6);
        curveVertex(18,10);
        curveVertex(75,15);
        endShape();
        beginShape();
        curveVertex(-32,-40);
        curveVertex(19,10);
        curveVertex(26,26);
        curveVertex(75,15);
        endShape();
        beginShape();
        curveVertex(-1,-40);
        curveVertex(31,2);
        curveVertex(26,26);
        curveVertex(36,15);
        endShape();
        beginShape();
        curveVertex(-1,-40);
        curveVertex(26,-5);
        curveVertex(31,3);
        curveVertex(36,15);
        endShape();
        beginShape();
        curveVertex(-59,-40);
        curveVertex(18,-7);
        curveVertex(27,-3);
        curveVertex(45,20);
        endShape();
        beginShape();
        curveVertex(-1,-40);
        curveVertex(28,-5);
        curveVertex(33,3);
        curveVertex(36,15);
        endShape();
        beginShape();
        curveVertex(-1,-40);
        curveVertex(38,-5);
        curveVertex(33,3);
        curveVertex(36,15);
        endShape();
        beginShape();
        curveVertex(-1,-53);
        curveVertex(21,-34);
        curveVertex(35,3);
        curveVertex(-62,65);
        endShape();
        beginShape();
        curveVertex(40,-37);
        curveVertex(17,-23);
        curveVertex(19,-36);
        curveVertex(83,-70);
        endShape();
        beginShape();
        curveVertex(26,-37);
        curveVertex(12,-10);
        curveVertex(15,-22);
        curveVertex(94,-14);
        endShape();
        beginShape();
        curveVertex(26,-37);
        curveVertex(13,-10);
        curveVertex(20,-17);
        curveVertex(62,-14);
        endShape();
        beginShape();
        curveVertex(30,-37);
        curveVertex(28,-4);
        curveVertex(20,-17);
        curveVertex(9,-14);
        endShape();
        ellipse(34,15,2,5);
        ellipse(8,-34,2,3);
        ellipse(8,-22,2,2);
        ///}
        stroke(70, 91, 117);
        strokeWeight(2);
        ellipse(0,0,80,80);
        popMatrix();
    };
};

Logo.prototype.animate = function(){
    if(Scene === -5){
    this.time++;
    if(this.time > 10){
        background(46, 46, 46);
        this.draw();
        rectMode(LEFT);
        fill(0, 0, 0,this.transparency);
        rect(-1,-1,width+2,height+2);
        this.transparency-=1;
        if(this.transparency < 0){
            this.transparency = 0;
        }
        if(this.time > 300){
            fill(70, 91, 117,this.textTransp);
            textAlign(CENTER,CENTER);
            textSize(50);
            text("Global Coding",310,370);
            this.textTransp+=5;
            if(this.textTransp > 255){
                this.textTransp = 255;
            }
            if(this.time > 370){
                fill(47, 105, 38,this.textTransp2);
                textSize(50);
                text("Presents...",310,420);
                this.textTransp2+=5;
                if(this.textTransp2 > 255){
                    this.textTransp2 = 255;
                }
                if(this.time > 550){
                    fill(0, 0, 0,this.transparency2);
                    rect(-1,-1,width+2,height+2);
                    this.transparency2++;
                    if(this.transparency2 > 255){
                        this.transparency2 = 255;
                        Scene++;
                    }
                }
            }
        }
    }
    }
};

var logo = new Logo(300,200,3);
//}

//for the level setup
var enemyNum = 0;

//camera object
var cam = {
    x: 0,
    y: 0,
    lag: 12,
};

//buttons
//{
//button constructor
var Button = function(config){
    this.x = config.x;
    this.y = config.y;
    this.currentscene = config.currentscene;
    this.width = config.width;
    this.height = config.height;
    this.label = config.label;
    this.onClick = config.onClick;
    this.origWidth = config.width;
    this.origHeight = config.height;
};

//draw the button
Button.prototype.create = function(){
    if(this.isMouseInside()&&Scene===this.currentscene){
        cursor('pointer');
        while((this.width - this.origWidth) < 11){
            this.width+=0.3;
            this.height+=0.3;
        }
        if((this.width -this.origWidth) >= 11){
            this.width = this.origWidth+10;
            this.height =  this.origHeight+10;
        }
    }
    if(!this.isMouseInside()){
        this.width = this.origWidth;
        this.height = this.origHeight;
    }
    fill(255, 200, 0);
    rectMode(CENTER);
    strokeWeight(5);
    stroke(173, 0, 0);
    rect(this.x,this.y,this.width,this.height,20);
    strokeWeight(12);
    stroke(168, 154, 125,90);
    line(this.x-this.width/2.5,this.y-this.height/2.5,this.x+this.width/2.5,this.y+this.height/2.5);
    strokeWeight(8);
    line(this.x-this.width/2,this.y-this.height/5,this.x+this.width/4,this.y+this.height/2);
    strokeWeight(6);
    line(this.x-this.width/4,this.y-this.height/2,this.x+this.width/2,this.y+this.height/4);
    fill(99, 71, 0);
    textSize(this.width/this.label.length);
    textAlign(CENTER,CENTER);
    text(this.label,this.x,this.y);
};

//checking to see if your mouse is in it
Button.prototype.isMouseInside = function(){
    return mouseX>this.x-this.width/2&&
           mouseX<(this.x+this.width/2)&&
           mouseY>this.y-this.height/2&&
           mouseY<(this.y+this.height/2);
};

//what to do if clicked
Button.prototype.handleMouseClick = function(){
    if(this.isMouseInside() && this.currentscene === Scene){
        this.onClick();
    }
};
//}

//for the gun graphics
/* Created with https://www.khanacademy.org/cs/curvevertexxy/4922655547326464 by Troy Cook */
var RicochetGunDrawing = function(){
    pushMatrix();
    pushStyle();
    beginShape();
    curveVertex(-86,-15); curveVertex(-80,-70); curveVertex(-31,-70); curveVertex(-9,-39); curveVertex(22,-17); curveVertex(-7,7); curveVertex(-31,40); curveVertex(-79,37); curveVertex(-86,-15); curveVertex(-80,-70); curveVertex(-31,-70); /**/
    endShape();
    popStyle();
    popMatrix();
};

//level maps
var Levels = [
    /*
        blocks
        {
            b = normal block
            f = breakable block
            e = explosive
            p = crate(power up)
        }
        
        P = player spawn point(required)
   
        turrets     
        {
            n = normal turret
            m = shotgun turret
            r = ricochet turret
            c = cannon turret
            l = flamethrower turret
        }
        
        s = spawner
        
        tanks
        {
            N = normal tank
            S = shotgun tank
            R = ricochet tank
            C = cannon tank
            F = flamethrower tank
            B = boss tank
        }
    */
    [
        "bbbbbbbbbbbb",
        "b....s....pb",
        "b....e.....b",
        "b..........b",
        "b..........b",
        "b...e......b",
        "b.p..b.....b",
        "b.......S..b",
        "bfffffbbbbfb",
        "b..........b",
        "b..........b",
        "b..........b",
        "b...bbbb...b",
        "b....N.....b",
        "b..........b",
        "b....P.....b",
        "bbbbbbbbbbbb",
    ],//1 ✔
    [
        "bbbbbbbbbbbbbbbbbbbbbb",
        "bP..b.......b........b",
        "b...........b........b",
        "bbbbb................b",
        "b......n.............b",
        "b.p...bbb............b",
        "b...........b........b",
        "b...........bR.......b",
        "bbbbbbbb....b........b",
        "b....................b",
        "b.......b............b",
        "be......b............b",
        "bs......b............b",
        "bbbbbbbbbbbbbbbbbbbbbb",
    ],//2 ✔
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "b..........................f................sb",
        "b..........................f...............e.b",
        "b..........................b...S............pb",
        "b..........................bbbbbbbbbbbbbbbbbbb",
        "b............................................b",
        "b.....b......................................b",
        "bP....b............S.........................b",
        "b.....b...................p..................b",
        "b........................fbbbbbbbbbbbbbbbbbbbb",
        "b........................f...................b",
        "b........................f...C...............b",
        "b........................f...................b",
        "b........................f...................b",
        "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    ],//3 ✔
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "b..................s....................b",
        "b.......................................b",
        "b.....b.......R...................b.....b",
        "b.....b...........................b.....b",
        "b.....b.......p...................b.....b",
        "bfffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffffb",
        "bp......................................b",
        "b.......................................b",
        "b.........b...................b.........b",
        "b.........b...................b.........b",
        "b........Sb...................bm........b",
        "b..e......b...................b.........b",
        "bs........b.......P...........b.........b",
        "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    ],//4 ✔
    [
        "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "b...................................b",
        "b.................C.................b",
        "bffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "b..b................................b",
        "b..b..............R.................b",
        "b..bffbbbbbbbbbbbbbbbbbbbbbbbbbbbb..b",
        "b..b..b..........................b..b",
        "b..b..b...........R..............b..b",
        "b..b..bffbbbbbbbbbbbbbbbbbbbbbb..b..b",
        "b..b..b..b....................b..b..b",
        "b..b..b..b........S...........b..b..b",
        "b..b..b..bffbbbbbbbbbbbbbbbb..b..b..b",
        "b..b..b..b..b.....N........b..b..b..b",
        "b..b..b..b..b..............b..b..b..b",
        "b..b..b..b..bffbbbbbbbbbb..b..b..b..b",
        "b..b..b..b..b..b........b..b..b..b..b",
        "b..b..b..b..b..b..P.....b..b..b..b..b",
        "b..b..b..b..b..bbbbbbbffb..b..b..b..b",
        "b..b..b..b..b...........b..b..b..b..b",
        "b..b..b..b..b.....N.....b..b..b..b..b",
        "b..b..b..bp.bbbbbbbbbbbbbffb..b..b..b",
        "b..b..b..b........N........b..b..b..b",
        "b..b..b..b.................b..b..b..b",
        "b..b..bppbbbbbbbbbbbbbbbbbbbffb..b..b",
        "b..b..b...........S...........b..b..b",
        "b..b..b.......................b..b..b",
        "b..bp.bbbbbbbbbbbbbbbbbbbbbbbbbffb..b",
        "b..b..............R..............b..b",
        "b..b.............................b..b",
        "bppbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbffb",
        "b.................F.................b",
        "b...................................b",
        "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    ],//5 ✔
    [
//sorry about the terrible indentation, but I needed to make sure that the lines didn't overflow too much.
"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
"b.................bS.........f.......S.....b.............sb",
"b.................b..........f.............b..............b",
"b...........N.....b..........f.............b..............b",
"bP................f..........b.............b..............b",
"b.................f..........b.............b.c............b",
"b.................f..........b.............b..............b",
"b.................b..........b.............f..............b",
"b.................b..........b.............f..............b",
"b.................bR........pb........C....f..............b",
"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    ],//6 ✔
    [
"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
"b..................f..............S......b............R...........f...................pb.....................f...............r............................................b",
"b..................f.....................b........................f..........C.........b.....................f...............................m............................b",
"bP..............N..b.....................b........................b....................b...........F.........b...............................................n............b",
"b..................b.....................f................R.......b...........C........f.....................b............................................................b",
"b...........N......b..............S......f.......................pb....................f.........F...........b....................l.......................................b",
"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    ],//7 ✔
    [
        "bbbbbbbbbbbbbbbbbbbbbb",
        "b.........B..........b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b.....bbbbbbbbbb.....b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b.........P..........b",
        "bbbbbbbbbbbbbbbbbbbbbb",
    ],//8 ✔
    [
        "bbbbbbbbbbbbbbbbbbbbbb",
        "b.........B..........b",
        "b.S..................b",
        "b....................b",
        "b..............C.....b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b.........P..........b",
        "bbbbbbbbbbbbbbbbbbbbbb",
    ],//9 ✔ 
    [
        "bbbbbbbbbbbbbbbbbbbbbb",
        "b.........B....B.....b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "b....................b",
        "bP...................b",
        "bbbbbbbbbbbbbbbbbbbbbb",
    ],//10 ✔
];

//setting up the bullet arrays
var turretBullets = [];
var bullets = [];

//collisions
var rectRect = function(x1,y1,w1,h1,x2,y2,w2,h2){
    return(x1 + w1 > x2 && x1 < x2 + w2 && y1 + h1 > y2 && y1 < y2 + h2);
};

//bullets
//{
var fireball = function(x,y) {
    fill(209, 0, 0);
    ellipse(x,y,15,15);
    fill(255, 121, 0);
    ellipse(x,y,10,10);
    fill(219, 219, 9);
    ellipse(x,y,5,5);
};

var Bullet = function(dir, start, damage, col, type){
    this.position = PVector.new(start.x,start.y);
    this.damage = damage;
    this.col = col;//color
    this.type = type;
    this.w = 6;
    this.h = 6;
    this.dir = dir;//direction
    this.velocity = PVector.new(3.75, 0);
    this.velocity.rotate(dir);//making the velocity be the way to the target
    this.bounceNum = 0;
    this.time = 180;
    this.off = false;
};

Bullet.prototype.run = function(){
    this.position.add(this.velocity);
    noStroke();
    fill(this.col);
    pushMatrix();
    translate(this.position.x, this.position.y);
    if(this.type === "normal"||this.type === "ricochet"){
        ellipse(0, 0, this.w, this.h);
    }
    if(this.type === "flamethrower"){
        fireball(0,0);
    }
    popMatrix();
};

Bullet.prototype.hit = function(obj){
    if(rectRect(this.position.x,this.position.y,this.w,this.h,obj.position.x,obj.position.y,obj.width,obj.height)){
        if(obj.health > 0){
            obj.healthOn = true;
            obj.healthTime = 240;
            if(this.type === "normal"){
                obj.health-=this.damage;
                this.off = true;
            }
            if(this.type === "ricochet"){
                if (this.bounceNum < 5) {
                    obj.health -= this.damage;
                    var overlapX = Math.min(this.position.x + this.w, obj.position.x + obj.width) - Math.max(this.position.x, obj.position.x);
                    var overlapY = Math.min(this.position.y + this.h, obj.position.y + obj.height) - Math.max(this.position.y, obj.position.y);
                    if (overlapX < overlapY) {
                        if (this.position.x < obj.position.x) {
                            this.position.x = obj.position.x - this.w;
                        } 
                        else {
                            this.position.x = obj.position.x + obj.width;
                        }
                        this.velocity.x *= -1;
        
                    } 
                    else {
                        if (this.position.y < obj.position.y) {
                            this.position.y = obj.position.y - this.h;
                        } else {
                            this.position.y = obj.position.y + obj.height;
                        }
                        this.velocity.y *= -1; // Flip Y velocity
                    }
                    
                    this.bounceNum++;
                }
                if(this.bounceNum >= 5){
                    this.off = true;
                }
            }
            if(this.type === "flamethrower"){
                obj.fireTime = 180;
                obj.onFire = true;
                obj.health -= this.damage;
                this.off = true;
            }
        }
    }
};
//}

//player
//{
var Player = function(x,y){
    this.position = PVector.new(x,y);
    this.width = 39;
    this.height = 39;
    this.type = playerGuns[gunIndex];
    this.speed = 2;
    this.health = 100;
    this.damage = 5;
    this.time = 0;
    this.healthOn = false;
    this.money = 0;
    this.onFire = false;
    this.fireTime = 180;
};

Player.prototype.draw = function() {
    if(this.health < 0){
        this.health = 0;
    }
    imageMode(CORNER);
    this.type = playerGuns[gunIndex];
    rectMode(LEFT);
    //body
    fill(73, 135, 70);
    stroke(0, 0, 0);
    strokeWeight(2);
    rect(this.position.x,this.position.y,this.width,this.height,5);
    noStroke();
    fill(74, 122, 73,120);
    ellipse(this.position.x+this.width/2,this.position.y+this.height/2,this.width,this.height);
    
    //box in the middle
    if(this.type === "normal"){
        stroke(0, 0, 0,130);
        strokeWeight(1.9);
        fill(83, 133, 80);
        rect(this.position.x+this.width/6,this.position.y+this.height/6,this.width/1.5,this.height/1.5,7);
    }
    
    //gun
    stroke(87, 84, 84);
    strokeWeight(7);
    this.distX = mouseX-width/2;
    this.distY = mouseY-width/2;
    this.angle = atan2(this.distY,this.distX);
    pushMatrix();
    translate(this.position.x+20,this.position.y+20);
    rotate(this.angle);
    if(this.type === "normal"){
        rect(0,0,20,2,4);
    }
    if(this.type === "shotgun"){
        stroke(0, 0, 0,130);
        strokeWeight(1.9);
        fill(74, 122, 73,170);
        rectMode(CENTER);
        rect(0,0,this.width/1.3,this.height/1.5,7);
        rectMode(LEFT);
        stroke(87, 84, 84);
        strokeWeight(5);
        rect(0,0,17,3,4);
    }
    if(this.type === "ricochet"){
        translate(10,5);
        scale(0.27);
        strokeWeight(9);
        RicochetGunDrawing();
    }
    if(this.type === "cannon"){
        strokeWeight(2);
        ellipse(0,0,28,28);
        ellipse(-5,5,2,2);
        ellipse(-5,-5,2,2);
        strokeWeight(5);
        rect(0,0,23,2,4);
    }
    if(this.type === "flamethrower"){
        strokeWeight(2);
        rectMode(CENTER);
        rect(0,-8,35,15,90);
        rect(0,8,35,15,90);
        strokeWeight(5);
        rectMode(LEFT);
        rect(5,0,23,2,4);
    }
    popMatrix();
    fill(255, 0, 0);
    noStroke();
    rect(this.position.x,this.position.y-15,this.width,6,5);
    fill(0, 255, 0);
    rect(this.position.x,this.position.y-15,this.health*4/10,6,5);
    if(this.onFire === true){
            this.fireTime--;
            if(this.fireTime >= 0){
                this.health-=0.073;
            }
            if(this.fireTime < 0){
                this.onFire = false;
            }
            imageMode(CENTER);
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg1,0,0,41,41);
            popMatrix();
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg2,0,0,41,41);
            popMatrix();
        }
};

Player.prototype.move = function(){
    if(keys[LEFT] || keys[65]){
        this.position.x -= this.speed;
    }
    if(keys[RIGHT] || keys[68]){
        this.position.x += this.speed;
    }
    if(keys[UP] || keys[87]){
        this.position.y -=this.speed;
    }
    if(keys[DOWN] || keys[83]){
        this.position.y +=this.speed;
    }
};

Player.prototype.collide = function(array){
    for(var i = 0; i < array.length; i++){
        if(array[i].checkCollision(this)){
            if(this.position.x <= array[i].position.x + array[i].width && this.position.x > array[i].position.x+array[i].width-4.5){
                this.position.x = array[i].position.x+array[i].width;
            }
            else if(this.position.x >= array[i].position.x - this.width&& this.position.x < array[i].position.x-this.width+4.5){
                this.position.x = array[i].position.x-this.width;
            }
            else if(this.position.y >= array[i].position.y - this.height&&this.position.y < array[i].position.y-this.height+4.5){
                this.position.y = array[i].position.y-this.height;
            }
            else if(this.position.y <= array[i].position.y + array[i].height&&this.position.y > array[i].position.y+array[i].height-4.5){
                this.position.y = array[i].position.y+array[i].height;
            }
        }
    }
};

Player.prototype.shoot = function(){
    var dx = mouseX-width/2;
    var dy = mouseY-width/2;
    var theTarg = atan2(dy,dx);
    if(this.type === "normal"){
        this.time--;
        if(this.time < 0){
            bullets.push(Bullet.new(theTarg+random(-3,3),PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),3,color(0, 0, 0),"normal"));
            this.time = 10;
        }
    }
    if(this.type === "cannon"){
        this.time--;
        if(this.time < 0){
            bullets.push(Bullet.new(theTarg,PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),75,color(0, 0, 0),"normal"));
            this.time = 130;
        }
    }
    if(this.type === "shotgun"){
        this.time--;
        if(this.time < 0){
            for(var i = 0; i < 7; i++){
                bullets.push(Bullet.new(theTarg+random(-15,15),PVector.new(this.position.x+this.width/2+random(-12,12),this.position.y+this.height/2),5,color(0, 0, 0),"normal"));
            }
            this.time = 55;
        }
    }
    if(this.type === "ricochet"){
        this.time--;
        if(this.time < 0){
            bullets.push(Bullet.new(theTarg+random(-3,3),PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),5,color(0, 0, 0),"ricochet"));
            this.time = 25;
        }
    }
    if(this.type === "flamethrower"){
        this.time--;
        if(this.time < 0){
            bullets.push(Bullet.new(theTarg+random(-3,3),PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),2,color(0, 0, 0),"flamethrower"));
            this.time = 20;
        }
    }
};

Player.prototype.checkCollision = function(obj){
    return(rectRect(this.position.x,this.position.y,this.width,this.height,obj.position.x,obj.position.y,obj.width,obj.height));
};

var player = Player.new(300,200);

cam.x = player.position.x;
cam.y = player.position.y;
//}

//blocks
//{

var Block = function(x,y,type){
    this.position = PVector.new(x,y);
    this.velocity = PVector.new(0,0);
    this.width = 40;
    this.height = 40;
    this.type = type;
    this.health = 50;
    this.healthOn = false;
    this.onFire = false;
    this.fireTime = 180;
    this.healthTime = 240;
};

Block.prototype.draw = function() {
    imageMode(CORNER);
    rectMode(LEFT);
    this.position.add(this.velocity);
    this.velocity.set(0,0);
    if(this.type === "normal"){
        image(blockimg,this.position.x,this.position.y,this.width,this.height);
    }
    if(this.type === "fragile"){
        image(fragimg,this.position.x,this.position.y,this.width,this.height);
        if(this.healthOn === true){
            this.healthTime--;
            if(this.healthTime <= 0){
                this.healthOn = false;
            }
            fill(255, 0, 0);
            noStroke();
            rect(this.position.x,this.position.y-10,this.width,6,5);
            fill(0, 255, 0);
            rect(this.position.x,this.position.y-10,this.health*8/10,6,5);
        }
        if(this.onFire === true){
            this.fireTime--;
            if(this.fireTime >= 0){
                this.health-=0.1;
            }
            if(this.fireTime < 0){
                this.onFire = false;
            }
            imageMode(CENTER);
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg1,0,0,41,41);
            popMatrix();
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg2,0,0,41,41);
            popMatrix();
        }
    }
};

Block.prototype.fixHealth = function(){
    if(this.type==="normal"){
        this.health = 100;
    }
};

Block.prototype.checkCollision = function(obj){
    return(rectRect(this.position.x,this.position.y,this.width,this.height,obj.position.x,obj.position.y,obj.width,obj.height));
};
//}

//turrets
//{
var Turret = function(x,y,type){
    this.position = PVector.new(x,y);
    this.velocity = PVector.new(0,0);
    this.type = type;
    this.width = 40;
    this.height = 40;
    this.health = 75;
    this.time = 0;
    this.healthOn = false;
    this.onFire = false;
    this.fireTime = 180;
};

Turret.prototype.draw = function(obj) {
    imageMode(CORNER);
    rectMode(LEFT);
    var distx = obj.position.x - this.position.x;
    var disty = obj.position.y - this.position.y;
    var faceAngle = atan2(disty,distx);
    this.position.add(this.velocity);
    this.velocity.set(0,0);
    if(this.health > 0){
        fill(194, 160, 74);
        stroke(87, 84, 84);
        strokeWeight(2);
        rect(this.position.x,this.position.y,this.width,this.height,5);
        fill(237, 175, 43);
        //box in the middle
        if(this.type === "normal"){
            strokeWeight(1.9);
            rect(this.position.x+this.width/6,this.position.y+this.height/6,this.width/1.5,this.height/1.5,7);
        }
        pushMatrix();
        translate(this.position.x+this.width/2,this.position.y+this.height/2);
        rotate(faceAngle);
        rectMode(LEFT);
        strokeWeight(7);
        if(this.type === "normal"){
            rect(0,0,20,2,4);
        }
        if(this.type === "shotgun"){
        stroke(0, 0, 0,130);
        strokeWeight(1.9);
        rectMode(CENTER);
        rect(0,0,this.width/1.3,this.height/1.5,7);
        rectMode(LEFT);
        stroke(87, 84, 84);
        strokeWeight(5);
        rect(0,0,17,3,4);
    }
        if(this.type === "ricochet"){
        translate(10,5);
        scale(0.27);
        strokeWeight(9);
        RicochetGunDrawing();
    }
        if(this.type === "cannon"){
        strokeWeight(2);
        ellipse(0,0,28,28);
        ellipse(-5,5,2,2);
        ellipse(-5,-5,2,2);
        strokeWeight(5);
        rect(0,0,23,2,4);
    }
        if(this.type === "flamethrower"){
        strokeWeight(2);
        rectMode(CENTER);
        rect(0,-8,35,15,90);
        rect(0,8,35,15,90);
        strokeWeight(5);
        rectMode(LEFT);
        rect(5,0,23,2,4);
    }
        popMatrix();
        fill(255, 0, 0);
        noStroke();
        rectMode(LEFT);
        rect(this.position.x,this.position.y-14,this.width,6,5);
        fill(0, 255, 0);
        rect(this.position.x,this.position.y-14,this.health*8/15,6,5);
        if(this.onFire === true){
            this.fireTime--;
            if(this.fireTime >= 0){
                this.health-=0.1;
            }
            if(this.fireTime < 0){
                this.onFire = false;
            }
            imageMode(CENTER);
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg1,0,0,41,41);
            popMatrix();
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg2,0,0,41,41);
            popMatrix();
        }
    }
    if(this.health <= 0){
        noFill();
    }
};

Turret.prototype.checkCollision = function(obj){
    return(rectRect(this.position.x,this.position.y,this.width,this.height,obj.position.x,obj.position.y,obj.width,obj.height));
};

Turret.prototype.shoot = function(obj){
    if(this.health > 0 && obj.health > 0){
        if(this.position.x+this.width > obj.position.x - 500 && this.position.x < obj.position.x+obj.width+500&&this.position.y+this.height > obj.position.y - 500 && this.position.y < obj.position.y+obj.height+500){
            var dy = obj.position.y - this.position.y;
            var dx = obj.position.x - this.position.x;
            var shootAngle = atan2(dy,dx);
            if(this.type === "normal"){
                this.time--;
                if(this.time <= 0){
                    turretBullets.push(Bullet.new(shootAngle,PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),7,color(255,0,0),"normal"));
                    this.time = 30;
                }
            }
            if(this.type === "cannon"){
            this.time--;
            if(this.time < 0){
                turretBullets.push(Bullet.new(shootAngle, PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),20,color(255, 0, 0),"normal"));
                this.time = 130;
            }
        }
            if(this.type === "shotgun"){
            this.time--;
            if(this.time < 0){
                for(var i = 0; i < 7; i++){
                    turretBullets.push(Bullet.new(shootAngle+random(-15,15),PVector.new(this.position.x+this.width/2+random(-12,12),this.position.y+this.height/2),2,color(255, 0, 0),"normal"));
                }
                this.time = 55;
            }
        }
            if(this.type === "ricochet"){
            this.time--;
            if(this.time < 0){
                turretBullets.push(Bullet.new(shootAngle+random(-3,3),PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),5,color(255, 0, 0),"ricochet"));
                this.time = 25;
            }
        }
            if(this.type === "flamethrower"){
            this.time--;
            if(this.time < 0){
                turretBullets.push(Bullet.new(shootAngle+random(-3,3),PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),1,color(0, 0, 0),"flamethrower"));
                this.time = 20;
            }
        }
        }
    }   
};
//}

//setting up the tanks array
var tanks = [];

//used for pathfinding
var pathFinds;

//I got this from stackoverflow.com
var roundToNearest = function(nearest, number) {
    return round(number/nearest) * nearest; 
};

// Helper function to get surrounding blocks in pathFinds
var getBlocks = function(x, y) {
    
    return [pathFinds[y][x+1], pathFinds[y][x-1], pathFinds[y+1][x], pathFinds[y-1][x]];
    
};

// Helper function to get pathFind indicies from position
var pToSq = function(posX, posY) {
    var sq = {x: 0, y:0};
    sq.x = (roundToNearest(40, posX))/40;
    sq.y = (roundToNearest(40, posY))/40;
    return sq;
};

// Helper function to check if a tank is in a square
var squareIsClear = function(sq,id) {
    var allClear = true;
    for(var i = 0; i < tanks.length; i++) {
        if(tanks[i].path !== undefined && tanks[i].id !== id){
            if(tanks[i].path.x === sq.x && tanks[i].path.y === sq.y){
                allClear = false;
                break;
            }
        }
    }
    return allClear;  
};

//tanks
//{
var Tank = function(x,y,type,health){
    this.position = PVector.new(x,y);
    this.velocity = PVector.new(0,0);
    this.type = type;
    this.width = 39;
    this.height = 39;
    this.health = health;
    this.origHealth = health;
    this.time = 0;
    this.healthOn = false;
    this.onFire = false;
    this.fireTime = 180;
    this.spawnTime = 2100;
    this.openSpotsX = [];
    this.openSpotsY = [];
    this.speed = 1;
    this.id = 0;
    this.isTank = true;
    this.pause = false;
    this.pauseTime = 0;
    this.backUp = false;
};

Tank.prototype.draw = function(obj) {
    imageMode(CORNER);
    rectMode(LEFT);
    var distx = obj.position.x - this.position.x;
    var disty = obj.position.y - this.position.y;
    var faceAngle = atan2(disty,distx);
    this.position.add(this.velocity);
    this.velocity.set(0,0);
    if(this.health > 0){
        fill(194, 160, 74);
        stroke(87, 84, 84);
        strokeWeight(2);
        rect(this.position.x,this.position.y,this.width,this.height,5);
        fill(237, 175, 43);
        //box in the middle
        if(this.type === "normal"){
            strokeWeight(1.9);
            rect(this.position.x+this.width/6,this.position.y+this.height/6,this.width/1.5,this.height/1.5,7);
        }
        pushMatrix();
        translate(this.position.x+this.width/2,this.position.y+this.height/2);
        rotate(faceAngle);
        rectMode(LEFT);
        strokeWeight(7);
        if(this.type === "normal"){
            rect(0,0,20,2,4);
        }
        if(this.type === "shotgun"){
        stroke(0, 0, 0,130);
        strokeWeight(1.9);
        rectMode(CENTER);
        rect(0,0,this.width/1.3,this.height/1.5,7);
        rectMode(LEFT);
        stroke(87, 84, 84);
        strokeWeight(5);
        rect(0,0,17,3,4);
    }
        if(this.type === "ricochet"){
        translate(10,5);
        scale(0.27);
        strokeWeight(9);
        RicochetGunDrawing();
    }
        if(this.type === "cannon"){
        strokeWeight(2);
        ellipse(0,0,28,28);
        ellipse(-5,5,2,2);
        ellipse(-5,-5,2,2);
        strokeWeight(5);
        rect(0,0,23,2,4);
    }
        if(this.type === "flamethrower"){
        strokeWeight(2);
        rectMode(CENTER);
        rect(0,-8,35,15,90);
        rect(0,8,35,15,90);
        strokeWeight(5);
        rectMode(LEFT);
        rect(5,0,23,2,4);
    }
        if(this.type === "boss"){
            strokeWeight(2);
            ellipse(0,0,35,35);
            fill(156, 6, 6);
            rectMode(CENTER);
            noStroke();
            rect(-10,0,6,13,10);
            fill(87, 84, 84);
            rectMode(LEFT);
            rect(0,-3,30,8,40);
            triangle(35,7,24,1,35,-6);
        }
        popMatrix();
        fill(255, 0, 0);
        noStroke();
        rectMode(LEFT);
        if(this.origHealth === 75){
            rect(this.position.x,this.position.y-14,this.width,6,5);
            fill(0, 255, 0);
            rect(this.position.x,this.position.y-14,this.health*8/15,6,5);
        }
        if(this.origHealth === 1000){
            rect(this.position.x,this.position.y-14,this.width,6,5);
            fill(0, 255, 0);
            rect(this.position.x,this.position.y-14,this.health*4/100,6,5);
        }
        if(this.onFire === true){
            this.fireTime--;
            if(this.fireTime >= 0){
                this.health-=0.1;
            }
            if(this.fireTime < 0){
                this.onFire = false;
            }
            imageMode(CENTER);
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg1,0,0,41,41);
            popMatrix();
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg2,0,0,41,41);
            popMatrix();
        }
    }
    if(this.health <= 0){
        noFill();
    }
};

Tank.prototype.shoot = function(obj){
    if(this.health > 0 && obj.health > 0){
        if(this.position.x+this.width > obj.position.x - 400 && this.position.x < obj.position.x+obj.width+400&&this.position.y+this.height > obj.position.y - 400 && this.position.y < obj.position.y+obj.height+400){
            var dy = obj.position.y - this.position.y;
            var dx = obj.position.x - this.position.x;
            var shootAngle = atan2(dy,dx);
            if(this.type === "normal"){
                this.time--;
                if(this.time <= 0){
                    turretBullets.push(Bullet.new(shootAngle,PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),5,color(255,0,0),"normal"));
                    this.time = 25;
                }
            }
            if(this.type === "cannon"){
            this.time--;
            if(this.time < 0){
                turretBullets.push(Bullet.new(shootAngle, PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),20,color(255, 0, 0),"normal"));
                this.time = 130;
            }
        }
            if(this.type === "shotgun"){
            this.time--;
            if(this.time < 0){
                for(var i = 0; i < 7; i++){
                    turretBullets.push(Bullet.new(shootAngle+random(-15,15),PVector.new(this.position.x+this.width/2+random(-12,12),this.position.y+this.height/2),2,color(255, 0, 0),"normal"));
                }
                this.time = 90;
            }
        }
            if(this.type === "ricochet"){
            this.time--;
            if(this.time < 0){
                turretBullets.push(Bullet.new(shootAngle+random(-3,3),PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),3,color(255, 0, 0),"ricochet"));
                this.time = 50;
            }
        }
            if(this.type === "flamethrower"){
            this.time--;
            if(this.time < 0){
                turretBullets.push(Bullet.new(shootAngle+random(-3,3),PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),1,color(0, 0, 0),"flamethrower"));
                this.time = 30;
            }
        }
            if(this.type === "boss"){
                this.time--;
                if(this.time <= 0){
                    turretBullets.push(Bullet.new(shootAngle,PVector.new(this.position.x+this.width/2,this.position.y+this.height/2),10,color(255,0,0),"normal"));
                    this.time = 60;
                }
            }
        }
    }   
};

Tank.prototype.collide = function(array){
    for(var i = 0; i < array.length; i++){
        if(array[i].checkCollision(this)&&array[i].health > 0){
            if(this.position.x <= array[i].position.x+array[i].width && this.position.x >= array[i].position.x+array[i].width-2.5){
                this.velocity.x = 0;
                this.position.x++;
            }
            else if(this.position.x + this.width >= array[i].position.x && this.position.x + this.width <= array[i].position.x +2.5){
                this.velocity.x = 0;
                this.position.x--;
            }
            else if(this.position.y + this.height >= array[i].position.y && this.position.y + this.height <= array[i].position.y +2.5){
                this.velocity.y = 0;
                this.position.y--;
            }
            else if(this.position.y <= array[i].position.y + array[i].height && this.position.y >= array[i].position.y+array[i].height-2.5){
                this.velocity.y = 0;
                this.position.y++;
            }
        }
    }
};

Tank.prototype.checkCollision = function(obj){
    return(rectRect(this.position.x,this.position.y,this.width,this.height,obj.position.x,obj.position.y,obj.width,obj.height));
};

Tank.prototype.spawn = function(){
        this.spawnTime--;
        if(this.spawnTime <= 0){
        this.openSpotsX = [];
        this.openSpotsY = [];
        for(var i = 0; i < Levels[Scene].length; i++){
            for(var j = 0; j < Levels[Scene][i].length; j++){
                switch(Levels[Scene][i][j]){
                    case ".":
                        this.openSpotsX.push(j);
                        this.openSpotsY.push(i);
                    break;
                }
            }
        }
        var whatTank = floor(random(0,3));
        if(whatTank === 0){
            var randSpot = floor(random(0,this.openSpotsX.length));
            tanks.push(Tank.new((this.openSpotsX[randSpot])*40,(this.openSpotsY[randSpot])*40,"normal",75));
            tanks[tanks.length-1].id = tanks.length-1;
            enemyNum++;
        }
        if(whatTank === 1){
            var randSpot = floor(random(0,this.openSpotsX.length));
            tanks.push(Tank.new((this.openSpotsX[randSpot])*40,(this.openSpotsY[randSpot])*40,"shotgun",75));
            tanks[tanks.length-1].id = tanks.length-1;
            enemyNum++;
        }
        if(whatTank === 2){
            var randSpot = floor(random(0,this.openSpotsX.length));
            tanks.push(Tank.new((this.openSpotsX[randSpot])*40,(this.openSpotsY[randSpot])*40,"ricochet",75));
            tanks[tanks.length-1].id = tanks.length-1;
            enemyNum++;
        }
        this.spawnTime = 2100;
}
};
//Credit to Liam K. for the pathfinding algorithm
Tank.prototype.find = function(obj){
    var myX = this.position.x;
    var myY = this.position.y;
    
    if(myX % 40 === 0 && myY % 40 === 0){
        this.found = false;
    
        // mark the player square in pathFinds    
        var pl = pToSq(obj.position.x, obj.position.y);
        pathFinds[pl.y][pl.x].type = "player";
        pathFinds[pl.y][pl.x].checked = true;
        pathFinds[pl.y][pl.x].counter = 0;
        
        // reset counters/checked/old player square
        for(var i = 0; i < pathFinds.length; i++){
            for(var j = 0; j < pathFinds[i].length; j++){
                if(pathFinds[i][j].type === "player" && pathFinds[i][j].x !== pl.x && pathFinds[i][j].y !== pl.y){
                    pathFinds[i][j].type = "ground";
                }
                if(pathFinds[i][j].type === "ground"){
                    pathFinds[i][j].checked = false;
                    pathFinds[i][j].counter = 0;
                }
            }
        }
        
        // update counters by spreading from player
        var li = 0; // ensure stop if no path to tank
        this.open = [pathFinds[pl.y][pl.x]]; // player pos
        
        while(!this.found && this.open.length !== li){
            var cB = this.open[li];
            var sB = getBlocks(cB.x, cB.y);
            for(var i = 0; i < sB.length; i++){
                if(!sB[i].checked){
                    sB[i].counter = cB.counter+1;
                    sB[i].checked = true;
                    this.open.push(sB[i]);
                }
                if(sB[i].x === myX/40 && sB[i].y === myY/40){
                    this.found = true;
                }
            }
            li++;
        }
        
        // pick next move based on counters
        var start = pathFinds[myY/40][myX/40];
        if(this.found){
            var sB = getBlocks(start.x, start.y);
            for(var j = 0; j < sB.length; j++){
                if(sB[j].counter === start.counter-1){
                    if (squareIsClear(sB[j],this.id)) {
                        this.path = sB[j];
                        break;
                    }
                }
            }
        }
    }

};

Tank.prototype.move = function(obj){
    if(!rectRect(this.position.x,this.position.y,40,40,obj.position.x-50,obj.position.y-50,140,140)){
    if(this.found&&this.path!== undefined){
        var cp = this.position;
        var p = this.path;
        
        if(cp.x < p.x*40){
           this.position.x+= this.speed;
        }
        if(cp.x > p.x*40){
           this.position.x+= -1*this.speed;
        }
        if(cp.y < p.y*40){
           this.position.y+= this.speed;
        }
        if(cp.y > p.y*40){
           this.position.y+= -1*this.speed;
        }
    }
    }
};
//}

//spawners
//{
var Spawner = function(x,y,time){
    this.position = PVector.new(x,y);
    this.time = time;
    this.originalTime = time;
    this.width = 40;
    this.height = 40;
    this.health = 100;
    this.healthOn = false;
    this.onFire = false;
    this.fireTime = 180;
};

Spawner.prototype.draw = function() {
    imageMode(CORNER);
    image(spawnimg,this.position.x,this.position.y,40,40);
    noStroke();
    rectMode(LEFT);
    fill(255, 0, 0);
    rect(this.position.x,this.position.y-14,this.width,6,5);
    fill(0, 255, 0);
    rect(this.position.x,this.position.y-14,this.health*4/10,6,5);
    if(this.onFire === true){
            this.fireTime--;
            if(this.fireTime >= 0){
                this.health-=0.1;
            }
            if(this.fireTime < 0){
                this.onFire = false;
            }
            imageMode(CENTER);
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg1,0,0,41,41);
            popMatrix();
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg2,0,0,41,41);
            popMatrix();
        }
};

Spawner.prototype.spawn = function(){
    this.time--;
    if(this.time <= 0){
        var whatTank = floor(random(0,5));
        if(whatTank === 0){
            tanks.push(Tank.new(this.position.x,this.position.y,"normal",75));
            tanks[tanks.length-1].id = tanks.length-1;
            enemyNum++;
        }
        if(whatTank === 1){
            tanks.push(Tank.new(this.position.x,this.position.y,"shotgun",75));
            tanks[tanks.length-1].id = tanks.length-1;
            enemyNum++;
        }
        if(whatTank === 2){
            tanks.push(Tank.new(this.position.x,this.position.y,"ricochet",75));
            tanks[tanks.length-1].id = tanks.length-1;
            enemyNum++;
        }
        if(whatTank === 3){
            tanks.push(Tank.new(this.position.x,this.position.y,"cannon",75));
            tanks[tanks.length-1].id = tanks.length-1;
            enemyNum++;
        }
        if(whatTank === 4){
            tanks.push(Tank.new(this.position.x,this.position.y,"flamethrower",75));
            tanks[tanks.length-1].id = tanks.length-1;
            enemyNum++;
        }
        this.time = this.originalTime;
    }
};

Spawner.prototype.checkCollision = function(obj){
    return(rectRect(this.position.x,this.position.y,this.width,this.height,obj.position.x,obj.position.y,obj.width,obj.height));
};
//}

//setting up the explosives array
var explosives = [];

//explosives
//{
var Explosive = function(x,y){
    this.position = PVector.new(x,y);
    this.width = 40;
    this.height = 40;
    this.exploded = false;
    this.size = 0;
    this.damage = 15;
    this.health = 50;
    this.healthOn = false;
    this.dead = false;
    this.onFire = false;
    this.fireTime = 180;
    this.healthTime = 240;
    this.holeNum = 0;
};

Explosive.prototype.draw = function() {
    imageMode(CORNER);
    if(this.dead === false){
        fill(156, 86, 15);
        rectMode(LEFT);
        rect(this.position.x,this.position.y,this.width,this.height,90);
        fill(171, 95, 9);
        strokeWeight(1);
        ellipse(this.position.x+this.width/2,this.position.y+this.height/2,this.width/2,this.height/2);
        if(this.healthOn === true){
            this.healthTime--;
            if(this.healthTime <= 0){
                this.healthOn = false;
            }
            noStroke();
            rectMode(LEFT);
            fill(255, 0, 0);
            rect(this.position.x,this.position.y-14,this.width,6,5);
            fill(0, 255, 0);
            rect(this.position.x,this.position.y-14,this.health*8/10,6,5);
        }
        if(this.onFire === true){
            this.fireTime--;
            if(this.fireTime >= 0){
                this.health-=0.1;
            }
            if(this.fireTime < 0){
                this.onFire = false;
            }
            imageMode(CENTER);
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg1,0,0,41,41);
            popMatrix();
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg2,0,0,41,41);
            popMatrix();
        }
        if(this.exploded === true){
            fill(217, 197, 197,150);
            ellipse(this.position.x+this.width/2,this.position.y+this.height/2,this.size*2,this.size*2);
            this.size+=20;
            if(this.size >= 150){
                this.dead = true;
                this.size = 0;
                noStroke();
                noFill();
            }
        }
    }
};

Explosive.prototype.explode = function(obj){
    if(this.exploded === true && this.dead === false){
        if(obj.position.x > this.position.x-this.size&&obj.position.x < this.position.x+this.size&&obj.position.y > this.position.y-this.size&&obj.position.y < this.position.y+this.size){
            obj.health-=this.damage;
            obj.healthOn = true;
        }
    }
};

Explosive.prototype.checkCollision = function(obj){
    return(rectRect(this.position.x,this.position.y,this.width,this.height,obj.position.x,obj.position.y,obj.width,obj.height));
};
//}

//crates
//{
var Crate = function(x,y){
    this.position = PVector.new(x,y);
    this.width = 40;
    this.height = 40;
    this.health = 50;
    this.healthOn = false;
    this.whatPower = floor(random(0,2));
    this.opened = false;
    this.onFire = false;
    this.fireTime = 180;
    this.healthTime = 240;
    this.used = false;
};

Crate.prototype.draw = function() {
    imageMode(CORNER);
    if(this.opened === false){
        image(crateimg,this.position.x,this.position.y,40,40);
        if(this.healthOn === true){
            this.healthTime--;
            if(this.healthTime <= 0){
                this.healthOn = false;
            }
            fill(255, 0, 0);
            noStroke();
            rect(this.position.x,this.position.y-14,this.width,6,5);
            fill(0, 255, 0);
            rect(this.position.x,this.position.y-14,this.health*8/10,6,5);
        }
        if(this.onFire === true){
            this.fireTime--;
            if(this.fireTime >= 0){
                this.health-=0.1;
            }
            if(this.fireTime < 0){
                this.onFire = false;
            }
            imageMode(CENTER);
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg1,0,0,41,41);
            popMatrix();
            pushMatrix();
            translate(this.position.x+20+random(-2,2),this.position.y+20+random(-2,2));
            rotate(random(-2,2));
            image(fireimg2,0,0,41,41);
            popMatrix();
        }
    }
    if(this.opened === true){
        if(this.whatPower === 0){
            fill(255, 204, 0);
            textSize(25);
            text("$",this.position.x+this.width/2,this.position.y+this.height/2);
        }
        if(this.whatPower === 1){
            rectMode(LEFT);
            fill(204, 200, 200);
            rect(this.position.x+this.width/4,this.position.y+this.height/4,this.width/2,this.height/2);
            fill(199, 16, 16);
            rect(this.position.x+this.width/2-2,this.position.y+this.height/4+1,this.width/8,this.height/2-2);
            rect(this.position.x+this.width/4+1,this.position.y+this.height/2-3,this.width/2-2,this.height/8);
        }
    }
};

Crate.prototype.checkCollision = function(obj){
    return(rectRect(this.position.x,this.position.y,this.width,this.height,obj.position.x,obj.position.y,obj.width,obj.height));
};

Crate.prototype.powerUp = function(obj){
    if(this.opened === true){
        if(this.checkCollision(obj)){
           if(this.whatPower === 0){
               obj.money += floor(random(50,100));
               this.used = true;
           }
           if(this.whatPower === 1){
               if(obj.health > 80){
                   obj.health = 100;
               }
               if(obj.health <= 80){
                    obj.health += 20;
               }
               obj.onFire = false;
               this.used = true;
           }
        }
    }
};
//}

//vision impediment
//{
var VisionBlock = function(x,y){
    this.position = PVector.new(x,y);
    this.seeThrough = 255;
    this.width = 60;
    this.height = 60;
};

VisionBlock.prototype.draw = function(obj) {
    imageMode(CORNER);
    fill(0, 0, 0,this.seeThrough);
    ellipse(this.position.x + 20,this.position.y + 20,this.width,this.height);
    if(obj.position.x+obj.width >= this.position.x - 120 && obj.position.x <= this.position.x+this.width + 120 && obj.position.y+obj.height >= this.position.y - 120 && obj.position.y <= this.position.y+this.height + 120){
        this.seeThrough -= 30;
    }
};
//}

//ground
//{
var Ground = function(x,y){
    this.position = PVector.new(x,y);
    this.width = 40;
    this.height = 40;
    this.randNum = floor(random(0,20));
};

Ground.prototype.draw = function() {
    imageMode(CORNER);
    fill(232, 229, 174);
    rect(this.position.x,this.position.y,this.width,this.height);
    if(this.randNum === 1){
        image(rocksimg,this.position.x,this.position.y,40,40);
    }
};
//}

//holes in the ground after an enemy or barrel is destroyed
//{
var Hole = function(x,y){
    this.position = PVector.new(x,y);
};
Hole.prototype.draw = function() {
    imageMode(CORNER);
    fill(46, 37, 17);
    noStroke();
    pushMatrix();
    translate(-10,-10);
    image(holeimg,this.position.x,this.position.y,50,50);
    popMatrix();
};
//}

//object for pathfinding
//{
var PathFindObj = function(type){
    this.type = type;
    this.counter = 0;
    this.checked = false;
    this.y = 0;
    this.x = 0;
};
//}

//setting stuff up for drawing the level
//{
var blocks = [];

var turrets = [];

var spawners = [];

var holes = [];

var playerColl = [];

var crates = [];

var visionBlocks = [];

var ground = [];

var lowestBlockX;

var highestBlockX = 0;

var whichBlock = 0;

var bucketNum = 0;

var hashMap;

var won = false;

var lost = false;

var wltimer = 300;

var wlX1 = -400;

var wlX2 = 1000;
//}

//drawing the level
var DrawLevel = function(){
    if(Scene >= 0 && Scene < 10){
        blocks = [];
        won = false;
        lost = false;
        wltimer = 300;
        wlX1 = -400;
        wlX2 = 1000;
        holes = [];
        player.time = 0;
        gunIndex = 0;
        crates = [];
        explosives = [];
        pathFinds = [];
        turrets = [];
        tanks = [];
        playerColl = [];
        spawners = [];
        bullets = [];
        ground = [];
        highestBlockX = 0;
        whichBlock = 0; 
        enemyNum = 0;
        turretBullets = [];
        player.health = 100;
        player.onFire = false;
        visionBlocks = [];
        for(var i = 0; i < Levels[Scene].length; i++){
            pathFinds.push([]);
            for(var j = 0; j < Levels[Scene][i].length; j++){
                visionBlocks.push(VisionBlock.new(j*40,i*40));
                ground.push(Ground.new(j*40,i*40));
                switch(Levels[Scene][i][j]){
                    
                    //blocks(actual blocks and crates and explosives)
                    //{
                    case "p":
                        crates.push(Crate.new(j*40,i*40));
                        pathFinds[i].push(PathFindObj.new("crate"));
                        pathFinds[i][j].checked = true;
                        pathFinds[i][j].counter = 100000;
                    break;
                    case "b":
                        blocks.push(Block.new(j*40,i*40,"normal"));
                        pathFinds[i].push(PathFindObj.new("wall"));
                        pathFinds[i][j].checked = true;
                        pathFinds[i][j].counter = 100000;
                        if(whichBlock === 0){
                            lowestBlockX = blocks[0].position.x;
                        }
                        else if(blocks[whichBlock].position.x < lowestBlockX){
                            lowestBlockX = blocks[whichBlock].position.x;
                        }
                        else if(blocks[whichBlock].position.x > highestBlockX){
                            highestBlockX = blocks[whichBlock].position.x;
                        }
                        whichBlock++;
                    break;
                    case "f":
                        blocks.push(Block.new(j*40,i*40,"fragile"));
                        pathFinds[i].push(PathFindObj.new("wall"));
                        pathFinds[i][j].checked = true;
                        pathFinds[i][j].counter = 100000;
                        if(whichBlock === 0){
                            lowestBlockX = blocks[0].position.x;
                        }
                        else if(blocks[whichBlock].position.x < lowestBlockX){
                            lowestBlockX = blocks[whichBlock].position.x;
                        }
                        else if(blocks[whichBlock].position.x > highestBlockX){
                            highestBlockX = blocks[whichBlock].position.x;
                        }
                        whichBlock++;
                    break;
                    case "e":
                        explosives.push(Explosive.new(j*40,i*40));
                        pathFinds[i].push(PathFindObj.new("explosive"));
                        pathFinds[i][j].checked = true;
                        pathFinds[i][j].counter = 100000;
                    break;
                    //}
                    
                    case ".":
                        pathFinds[i].push(PathFindObj.new("ground"));
                    break;
                    
                    case "P":
                        player.position.x = j*40;
                        player.position.y = i*40;
                        pathFinds[i].push(PathFindObj.new("player"));
                    break;
                    
                    case "s":
                        spawners.push(Spawner.new(j*40,i*40,floor(random(1200,1400))));
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("ground"));
                    break;
                    
                    //tanks
                    //{
                    case "B":
                        tanks.push(Tank.new(j*40,i*40,"boss",1000));
                        tanks[tanks.length-1].id = tanks.length-1;
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("ground"));
                    break;
                    case "N":
                        tanks.push(Tank.new(j*40,i*40,"normal",75));
                        tanks[tanks.length-1].id = tanks.length-1;
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("ground"));
                    break;
                    case "S":
                        tanks.push(Tank.new(j*40,i*40,"shotgun",75));
                        tanks[tanks.length-1].id = tanks.length-1;
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("ground"));
                    break;
                    case "R":
                        tanks.push(Tank.new(j*40,i*40,"ricochet",75));
                        tanks[tanks.length-1].id = tanks.length-1;
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("ground"));
                    break;
                    case "C":
                        tanks.push(Tank.new(j*40,i*40,"cannon",75));
                        tanks[tanks.length-1].id = tanks.length-1;
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("ground"));
                    break;
                    case "F":
                        tanks.push(Tank.new(j*40,i*40,"flamethrower",75));
                        tanks[tanks.length-1].id = tanks.length-1;
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("ground"));
                    break;
                    //}
                    
                    //turrets
                    //{
                    case "n":
                        turrets.push(Turret.new(j*40,i*40,"normal"));
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("turret"));
                        pathFinds[i][j].checked = true;
                        pathFinds[i][j].counter = 100000;
                    break;
                    case "m":
                        turrets.push(Turret.new(j*40,i*40,"shotgun"));
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("turret"));
                        pathFinds[i][j].checked = true;
                        pathFinds[i][j].counter = 100000;
                    break;
                    case "r":
                        turrets.push(Turret.new(j*40,i*40,"ricochet"));
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("turret"));
                        pathFinds[i][j].checked = true;
                        pathFinds[i][j].counter = 100000;
                    break;
                    case "c":
                        turrets.push(Turret.new(j*40,i*40,"cannon"));
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("turret"));
                        pathFinds[i][j].checked = true;
                        pathFinds[i][j].counter = 100000;
                    break;
                    case "l":
                        turrets.push(Turret.new(j*40,i*40,"flamethrower"));
                        enemyNum++;
                        pathFinds[i].push(PathFindObj.new("turret"));
                        pathFinds[i][j].checked = true;
                        pathFinds[i][j].counter = 100000;
                    break;
                    
                    //}
                    
                }
                
            pathFinds[i][j].y = i;
            pathFinds[i][j].x = j;
            }
        }
        hashMap = {
            buckets: [
            ]
        };
        var range = highestBlockX - lowestBlockX;
        bucketNum = range/40;
        for(var i = 0; i < bucketNum+1; i++){
            hashMap.buckets.push([]);
        }
        for(var i = 0; i < blocks.length; i++){
            var dividingNum = range/bucketNum;
            var whichBucket = round(blocks[i].position.x/dividingNum);
            hashMap.buckets[whichBucket].push(blocks[i]);
        }
    }
};

//framerate
frameRate(70);

//buttons in game
//{
var play = Button.new({x:width/2,y:height/1.15,currentscene:-4,width:width/4,height:height/7,label:"PLAY",onClick:function(){
    Scene = 0;
    DrawLevel();
}
});

var how  = Button.new({x:width/5,y:height/1.1,currentscene:-4,width:width/5,height:height*45/400,label:"How",onClick:function(){
    Scene = -3;
}
});

var about = Button.new({x:width/1.24,y:height/1.1,currentscene:-4,width:width/5,height:height*45/400,label:"About",onClick:function(){
    Scene = -2;
}
});

var howBack = Button.new({x:width/2,y:height/1.1,currentscene:-3,width:width/5,height:height*45/400,label:"Back",onClick:function(){
    Scene = -4;
}
});

var aboutBack = Button.new({x:width/2,y:height/1.1,currentscene:-2,width:width/5,height:height*45/400,label:"Back",onClick:function(){
    Scene = -4;
}
});

var upgradesPlay = Button.new({x:width/2,y:height/1.05,currentscene:-1,width:width/5,height:height*30/400,label:"PLAY",onClick:function(){
    Scene = lastScene+1;
    DrawLevel();
}
});

var shotgunBought = false;

var ricochetBought = false;

var cannonBought = false;

var flamethrowerBought = false;

var shotgunBuy = Button.new({x:width/3,y:height/1.62,currentscene:-1,width:width/5,height:height*30/400,label:"$1000",onClick:function(){
    if(player.money >= 1000 && shotgunBought === false){
        player.money-=1000;
        playerGuns.push("shotgun");
        shotgunBought = true;
    }
}
});

var ricochetBuy = Button.new({x:width/1.5,y:height/1.62,currentscene:-1,width:width/5,height:height*30/400,label:"$1200",onClick:function(){
    if(player.money >= 1200 && ricochetBought === false){
        player.money-=1200;
        playerGuns.push("ricochet");
        ricochetBought = true;
    }
}
});

var cannonBuy = Button.new({x:width/5,y:height/1.08,currentscene:-1,width:width/5,height:height*30/400,label:"$2500",onClick:function(){
    if(player.money >= 2500 && cannonBought === false){
        player.money-=2500;
        playerGuns.push("cannon");
        cannonBought = true;
    }
}
});

var flamethrowerBuy = Button.new({x:width/1.25,y:height/1.08,currentscene:-1,width:width/5,height:height*30/400,label:"$2500",onClick:function(){
    if(player.money >= 2500 && flamethrowerBought === false){
        player.money-=2500;
        playerGuns.push("flamethrower");
        flamethrowerBought = true;
    }
}
});
//}

//more user imput, but it had to be here
mouseClicked = function(){
    play.handleMouseClick();
    how.handleMouseClick();
    howBack.handleMouseClick();
    about.handleMouseClick();
    aboutBack.handleMouseClick();
    upgradesPlay.handleMouseClick();
    if(shotgunBought === false){
        shotgunBuy.handleMouseClick();
    }
    if(ricochetBought === false){
        ricochetBuy.handleMouseClick();
    }
    if(cannonBought === false){
        cannonBuy.handleMouseClick();
    }
    if(flamethrowerBought === false){
        flamethrowerBuy.handleMouseClick();
    }
};

//stuff for interactions in the game
//{
var ThePlayerArray = [];

var otherTanks = [];

for(var i = 0; i < 1; i++){
    ThePlayerArray.push(player);
}
//}

draw = function() {
    //reseting the cursor for stuff in the buttons
    cursor('');
    
    //loading
    if(Scene === -6){
        Load();
    }
    
    //intro
    if(Scene === -5){
        logo.animate();
    }
    
    //title screen
    if(Scene === -4){
        background(117, 181, 112);
        var font = createFont("cursive");
        textFont(font,width*45/400);
        pushMatrix();
        translate(width/2,height*62/400);
        rotate(-8);
        textAlign(CENTER,CENTER);
        fill(255, 200, 0);
        text("AWESOME",0,0);
        fill(110, 86, 0);
        textSize(width*44/400);
        text("AWESOME",0,0);
        popMatrix();
        pushMatrix();
        translate(width/2,height*71/400);
        rotate(-4.6);
        fill(255, 200, 0);
        textSize(width*45/400);
        text("TANKS",0,height*46/400);
        fill(130, 0, 0);
        textSize(width*43/400);
        text("TANKS",0,height*46/400);
        popMatrix();
        play.create();
        how.create();
        about.create();
        pushMatrix();
        scale(1.3);
        translate(-73,-31);
        noStroke();
        fill(58, 145, 58);
        quad(200,300,240,240,320,240,387,300);
        fill(33, 117, 33);
        triangle(332,248,381,248,381,291);
        rectMode(LEFT);
        fill(60, 140, 60);
        rect(381,254,42,30);
        fill(8, 112, 8);
        rect(421,249,18,40);
        fill(60, 138, 60);
        rect(174,305,253,61,90);
        fill(81, 130, 81,160);
        stroke(55, 97, 55);
        rect(184,315,233,41,90);
        fill(68, 102, 65);
        noStroke();
        ellipseMode(CENTER);
        ellipse(210,336,35,35);
        ellipse(267,336,35,35);
        ellipse(332,336,35,35);
        ellipse(392,336,35,35);
        popMatrix();
        pushMatrix();
        fill(33, 117, 33,100);
        scale(0.65);
        translate(106,189);
        quad(200,300,240,240,380,240,450,300);
        popMatrix();
    }
    
    //how screen
    if(Scene === -3){
        background(117, 181, 112);
        textSize(width*45/400);
        fill(255, 200, 0);
        text("HOW",width/2,height/7);
        fill(110, 86, 0);
        textSize(width*43/400);
        text("HOW",width/2,height/7);
        fill(130, 0, 0);
        textSize(width*12/400);
        text("Arrow keys or WASD to move. Aim with the\nmouse and click to shoot. Health is shown as\n a line above the object. If you destroy an enemy\nthen you will get money. There will also be tan blocks,\ncrates, and red barrels in a level. The tan\nblocks are breakable, the crates give you health or\nmoney, and the red barrels are explosive. To beat a level, \ndestroy all enemies. After you beat a level, you will go to\n the upgrades page. If you have enough money\n you can buy different guns and upgrades. If you have\nmore than one gun you can use 1-5 to switch\nweapons. When you are playing the game\nthe section at the bottom will show\n you your weapons, health, and money.\nEnjoy!",width/2,height/2+5);
       howBack.create(); 
    }
    
    //about screen
    if(Scene === -2){
        background(117, 181, 112);
        textSize(width*45/400);
        fill(255, 200, 0);
        text("ABOUT",width/2,height/7);
        fill(130, 0, 0);
        textSize(width*43/400);
        text("ABOUT",width/2,height/7);
        fill(110, 86, 0);
        textSize(width*15/400);
        text("I am an intermediate coder who has \nbeen coding for about 9 months at the time \nof this message. This is my first major game.\nI hope you enjoy it because it took\n a lot of off and on development to make.",width/2,height/2);
        aboutBack.create(); 
    }
    
    //upgrades screen
    if(Scene === -1){
        var font = createFont("cursive");
        textAlign(CENTER,CENTER);
        background(117, 181, 112);
        textFont(font,width*25/400);
        textSize(width*25/400);
        strokeWeight(5);
        fill(255, 200, 0);
        text("UPGRADES",width/2,height/20);
        fill(130, 0, 0);
        textSize(width*24/400);
        text("UPGRADES",width/2,height/20);
        rectMode(CENTER);
        stroke(255, 200, 0);
        rect(300,100,337,70,90);
        fill(255, 200, 0);
        textSize(width*20/400);
        text("$"+player.money,300,100);
        upgradesPlay.create();
        textSize(30);
        fill(110, 86, 0);
        text("Shotgun",200,200);
        textSize(14);
        text("Shoots lots\nof bullets at\nthe same time.\nMedium\n reload time.",200,270);
        textSize(width*20/400);
        text("Ricochet",400,200);
        textSize(14);
        text("Bounces off objects.\nIt can bounce\nfive times.\nOkay damage.\nSmall reload\ntime.",400,277);
        textSize(width*20/400);
        text("Flamethrower",480,425);
        textSize(14);
        text("Sets enemies on fire\nwhich does damage\nuntil it goes out.",480,471);
        textSize(width*20/400);
        text("Cannon",120,425);
        textSize(14);
        text("Great damage.\nLong reload time.\nVery accurate.",120,471);
        noFill();
        rectMode(CENTER);
        stroke(0, 0, 0,60);
        strokeWeight(2);
        rect(200,260,140,164);
        rect(400,260,150,166);
        rect(120,465,140,113);
        rect(480,465,206,113);
        if(shotgunBought === false){
            shotgunBuy.create();
        }
        if(ricochetBought === false){
            ricochetBuy.create();
        }
        if(cannonBought === false){
            cannonBuy.create();
        }
        if(flamethrowerBought === false){
            flamethrowerBuy.create();
        }
    }
    
    //the game!
    if(Scene >= 0 && Scene < 10){
        
        playerColl = [];
        
        //1
        if(keys[49]){
            gunIndex = 0;
            player.time = 20;
        }
        
        //2
        if(keys[50]){
            if(playerGuns.length >= 2){
                gunIndex = 1;
                player.time = 20;
            }
        }
        
        //3
        if(keys[51]){
            if(playerGuns.length >= 3){
                gunIndex = 2;
                player.time = 20;
            }
        }
        
        //4
        if(keys[52]){
            if(playerGuns.length >= 4){
                gunIndex = 3;
                player.time = 20;
            }
        }
        
        //5
        if(keys[53]){
            if(playerGuns.length >= 5){
                gunIndex = 4;
                player.time = 20;
            }
        }
        
        background(0, 0, 0);
        
        pushMatrix();
        
        noStroke();
        
        translate(round(-cam.x + width/2), round(-cam.y + height/2));
        rectMode(LEFT);
        
        cam.x += (player.position.x -cam.x)/cam.lag;
        
        cam.y += (player.position.y - cam.y)/cam.lag;
        
        for(var i = 0; i < ground.length; i++){
            var g = ground[i];
            if( (g.position.x + 40 -cam.x+width/2) >= 0 && (g.position.x - cam.x+width/2) <= 600  &&  (g.position.y + 40 - cam.y+height/2)>=0&&(g.position.y-cam.y+height/2)<=600){
                ground[i].draw();
            }

        }
        
        for(var i = 0; i < holes.length; i++){
            var g = holes[i];
            if( (g.position.x + 40 -cam.x+width/2) >= 0 && (g.position.x - cam.x+width/2) <= 600  &&  (g.position.y + 40 - cam.y+height/2)>=0&&(g.position.y-cam.y+height/2)<=600){
                holes[i].draw();
            }
        }
        
        for(var i = 0; i < explosives.length; i++){
            var g = explosives[i];
            if( (g.position.x + 40 -cam.x+width/2) >= 0 && (g.position.x - cam.x+width/2) <= 600  &&  (g.position.y + 40 - cam.y+height/2)>=0&&(g.position.y-cam.y+height/2)<=600){
                explosives[i].draw();
                playerColl.push(g);
            }
            if(explosives[i].health <= 0){
                pathFinds[explosives[i].position.y/40][explosives[i].position.x/40].type = "ground";
                explosives[i].exploded = true;
                if(explosives[i].holeNum === 0){
                holes.push(Hole.new(explosives[i].position.x,explosives[i].position.y));
                explosives[i].holeNum++;
                }
            }
            for(var j = 0; j < blocks.length; j++){
                explosives[i].explode(blocks[j]);
            }
            for(var k = 0; k < turrets.length; k++){
                explosives[i].explode(turrets[k]);
            }
            for(var l = 0; l < tanks.length; l++){
                explosives[i].explode(tanks[l]);
            }
            for(var p = 0; p < spawners.length; p++){
                explosives[i].explode(spawners[p]);
            }
            for(var a = 0; a < crates.length; a++){
                explosives[i].explode(crates[a]);
            }
            if(!won && !lost){
                explosives[i].explode(player);
            }
            if(explosives[i].dead === true){
                explosives.splice(i,1);
            }
        }
        
        for(var i = 0; i < blocks.length; i++){
            blocks[i].fixHealth();
            var g = blocks[i];
            if( (g.position.x + 40 -cam.x+width/2) >= 0 && (g.position.x - cam.x+width/2) <= 600  &&  (g.position.y + 40 - cam.y+height/2)>=0&&(g.position.y-cam.y+height/2)<=600){
                blocks[i].draw();
                playerColl.push(g);
            }
            if(blocks[i].health <= 0){
                pathFinds[blocks[i].position.y/40][blocks[i].position.x/40].type = "ground";
                blocks.splice(i,1);
            }
        }
        
        for(var i = 0; i < crates.length; i++){
            var g = crates[i];
            if( (g.position.x + 40 -cam.x+width/2) >= 0 && (g.position.x - cam.x+width/2) <= 600  &&  (g.position.y + 40 - cam.y+height/2)>=0&&(g.position.y-cam.y+height/2)<=600){
                crates[i].draw();
                playerColl.push(g);
            }
            crates[i].powerUp(player);
            if(crates[i].health <= 0){
                pathFinds[crates[i].position.y/40][crates[i].position.x/40].type = "ground";
                crates[i].opened = true;
            }
            if(crates[i].used === true){
                crates.splice(i,1);
            }
        }
        
        for(var i = bullets.length-1; i >= 0; i--){
            bullets[i].run();
            var theRange = highestBlockX-lowestBlockX;
            var thedividingNum = theRange/bucketNum;
            var whichBucket2 = round(bullets[i].position.x/thedividingNum);
            for(var j = 0; j < hashMap.buckets[whichBucket2].length; j++){
                bullets[i].hit(hashMap.buckets[whichBucket2][j]);
            }
            if(whichBucket2 !== 0 && whichBucket2 !== bucketNum){
                for(var g = 0; g < hashMap.buckets[whichBucket2-1].length; g++){
                   bullets[i].hit(hashMap.buckets[whichBucket2-1][g]); 
                }
                for(var f = 0; f < hashMap.buckets[whichBucket2+1].length; f++){
                   bullets[i].hit(hashMap.buckets[whichBucket2+1][f]); 
                }
            }
            if(whichBucket2 === 0){
                for(var z = 0; z < hashMap.buckets[whichBucket2+1].length; z++){
                   bullets[i].hit(hashMap.buckets[whichBucket2+1][z]); 
                }
            }
            if(whichBucket2 === bucketNum){
                for(var y = 0; y < hashMap.buckets[whichBucket2-1].length; y++){
                   bullets[i].hit(hashMap.buckets[whichBucket2-1][y]); 
                }
            }
            for(var k = 0; k < turrets.length; k++){
                bullets[i].hit(turrets[k]);
            }
            for(var l = 0; l < tanks.length; l++){
                bullets[i].hit(tanks[l]);
            }
            for(var p = 0; p < spawners.length; p++){
                bullets[i].hit(spawners[p]);
            }
            for(var s = 0; s < explosives.length; s++){
                bullets[i].hit(explosives[s]);
            }
            for(var a = 0; a < crates.length; a++){
                bullets[i].hit(crates[a]);
            }
            if(bullets[i].off === true){
                bullets.splice(i,1);
            }
        }
        
        for(var i = turretBullets.length-1; i >= 0; i--){
            turretBullets[i].run();
            if(!won && !lost){
                turretBullets[i].hit(player);
            }
            var theRange2 = highestBlockX-lowestBlockX;
            var thedividingNum2 = theRange2/bucketNum;
            var whichBucket3 = round(turretBullets[i].position.x/thedividingNum2);
            for(var j = 0; j < hashMap.buckets[whichBucket3].length; j++){
                turretBullets[i].hit(hashMap.buckets[whichBucket3][j]);
            }
            if(whichBucket3 !== 0 && whichBucket3 !== bucketNum){
                for(var g = 0; g < hashMap.buckets[whichBucket3-1].length; g++){
                   turretBullets[i].hit(hashMap.buckets[whichBucket3-1][g]); 
                }
                for(var f = 0; f < hashMap.buckets[whichBucket3+1].length; f++){
                   turretBullets[i].hit(hashMap.buckets[whichBucket3+1][f]); 
                }
            }
            if(whichBucket3 === 0){
                for(var z = 0; z < hashMap.buckets[whichBucket3+1].length; z++){
                   turretBullets[i].hit(hashMap.buckets[whichBucket3+1][z]); 
                }
            }
            if(whichBucket3 === bucketNum){
                for(var y = 0; y < hashMap.buckets[whichBucket3-1].length; y++){
                   turretBullets[i].hit(hashMap.buckets[whichBucket3-1][y]); 
                }
            }
            for(var s = 0; s < explosives.length; s++){
                turretBullets[i].hit(explosives[s]);
            }
            for(var a = 0; a < crates.length; a++){
                turretBullets[i].hit(crates[a]);
            }
            if(turretBullets[i].off === true){
                turretBullets.splice(i,1);
            }
        }
        
        for(var i = 0; i < spawners.length; i++){
            var g = spawners[i];
            if( (g.position.x + 40 -cam.x+width/2) >= 0 && (g.position.x - cam.x+width/2) <= 600  &&  (g.position.y + 40 - cam.y+height/2)>=0&&(g.position.y-cam.y+height/2)<=600){
                spawners[i].draw();
                playerColl.push(g);
            }
            spawners[i].spawn();
            if(spawners[i].health <= 0){
                holes.push(Hole.new(spawners[i].position.x,spawners[i].position.y));
                spawners.splice(i,1);
                player.money += floor(random(50,100));
                enemyNum--;
            }
        }
        
        for(var i = 0; i < turrets.length; i++){
            var g = turrets[i];
            if( (g.position.x + 40 -cam.x+width/2) >= 0 && (g.position.x - cam.x+width/2) <= 600  &&  (g.position.y + 40 - cam.y+height/2)>=0&&(g.position.y-cam.y+height/2)<=600){
                turrets[i].draw(player);
                playerColl.push(g);
            }
            if(!won && !lost){
                turrets[i].shoot(player);
            }
            if(turrets[i].health <= 0){
                pathFinds[turrets[i].position.y/40][turrets[i].position.x/40].type = "ground";
                holes.push(Hole.new(turrets[i].position.x,turrets[i].position.y));
                turrets.splice(i,1);
                player.money += floor(random(50,100));
                enemyNum--;
            }
        }
        
        for(var i = 0; i < tanks.length; i++){
            otherTanks = [];
            if(!won && !lost){
                tanks[i].shoot(player);
            }
            var g = tanks[i];
            if( (g.position.x + 40 -cam.x+width/2) >= 0 && (g.position.x - cam.x+width/2) <= 600  &&  (g.position.y + 40 - cam.y+height/2)>=0&&(g.position.y-cam.y+height/2)<=600){
                tanks[i].draw(player);
                playerColl.push(g);
            }
            tanks[i].find(player);
            tanks[i].move(player);
            tanks[i].collide(blocks);
            tanks[i].collide(turrets);
            tanks[i].collide(explosives);
            tanks[i].collide(ThePlayerArray);
            tanks[i].collide(crates);
            if(tanks[i].type === "boss"){
                tanks[i].spawn();
            }
            for(var j = 0; j < tanks.length; j++){
                if(i !== j){
                    otherTanks.push(tanks[j]);
                }
            }
            tanks[i].collide(otherTanks);
            if(tanks[i].health <= 0){
                holes.push(Hole.new(tanks[i].position.x,tanks[i].position.y));
                tanks.splice(i,1);
                player.money += floor(random(50,100));
                enemyNum--;
            }
        }
        
        if(enemyNum <= 0 && Scene !== 9){
            lastScene = Scene;
            won = true;
        }
        
        else if(enemyNum <= 0 && Scene === 9){
            Scene = 10;
        }
        
        else if(player.health <= 0){
            lastScene = Scene-1;
            lost = true;
        }
        
        player.collide(playerColl);
        
        if(!won && !lost){
            player.move();
        }
        
        player.draw();
        
        for(var i = 0; i < visionBlocks.length; i++){
            visionBlocks[i].draw(player);
            if(visionBlocks[i].seeThrough === 0){
                visionBlocks.splice(i,1);
            }
        }
        
        if(clicked && !won && !lost){
            player.shoot();
        }
        
        popMatrix();
        
        strokeWeight(10);
        
        textSize(20);
        
        stroke(64, 115, 66,220);
        
        fill(97, 156, 92);
        
        rect(4,536,width-4,60,10);
        
        textAlign(LEFT,LEFT);
        
        fill(196, 180, 37);
        
        text("$"+player.money,30,575);
        
        text("Health: "+player.health.toFixed(0),126,575);
        
        for(var i = 0; i < 5; i++){
            textSize(12);
            textAlign(CENTER,CENTER);
            fill(196, 180, 37);
            text(i+1,300+i*65,548);
            rectMode(CENTER);
            strokeWeight(2);
            stroke(64, 115, 66,220);
            fill(196, 180, 37,70);
            rect(300+i*65,575,60,34);
            switch(gunIndex){
                case 0:
                    noFill();
                    strokeWeight(5);
                    stroke(196, 180, 37);
                    rectMode(CENTER);
                    rect(300,575,60,34);
                break;
                case 1:
                    noFill();
                    strokeWeight(5);
                    stroke(196, 180, 37);
                    rectMode(CENTER);
                    rect(365,575,60,34);
                break;
                case 2:
                    noFill();
                    strokeWeight(5);
                    stroke(196, 180, 37);
                    rectMode(CENTER);
                    rect(430,575,60,34);
                break;
                case 3:
                    noFill();
                    strokeWeight(5);
                    stroke(196, 180, 37);
                    rectMode(CENTER);
                    rect(495,575,60,34);
                break;
                case 4:
                    noFill();
                    strokeWeight(5);
                    stroke(196, 180, 37);
                    rectMode(CENTER);
                    rect(560,575,60,34);
                break;
            }
            if(playerGuns.length >= i){
                switch(playerGuns[i]){
                    case "normal":
                        textSize(16);
                    break;
                    case "shotgun":
                        textSize(14);
                    break;
                    case "ricochet":
                        textSize(14);
                    break;
                    case "cannon":
                        textSize(16);
                    break;
                    case "flamethrower":
                        textSize(9);
                    break;
                }
                textAlign(CENTER,CENTER);
                fill(196, 180, 37);
                text(playerGuns[i],300+i*65,575);
            }
        }
        
        if(won){
            fill(76, 135, 78,100);
            noStroke();
            rect(300,300,width,height);
            rectMode(CENTER);
            fill(47, 84, 48);
            rect(wlX1,100,300,80,90);
            rect(wlX2,310,300,300,90);
            fill(196, 180, 37);
            textSize(35);
            text("Level Complete!",wlX1,100);
            textSize(20);
            text("You Have $"+player.money+" Dollars",wlX2,240);
            if(wlX1 <= 290){
                wlX1+=10;
            }
            if(wlX2 >= 310){
                wlX2-=10;
            }
            wltimer--;
            if(wltimer <= 0){
                Scene = -1;
            }
        }
        if(lost){
            fill(76, 135, 78,100);
            noStroke();
            rect(300,300,width,height);
            rectMode(CENTER);
            fill(47, 84, 48);
            rect(wlX1,100,300,80,90);
            rect(wlX2,310,300,300,90);
            fill(196, 180, 37);
            textSize(35);
            text("Level Failed",wlX1,100);
            textSize(20);
            text("You Have "+player.money+" Dollars",wlX2,240);
            if(wlX1 <= 290){
                wlX1+=10;
            }
            if(wlX2 >= 310){
                wlX2-=10;
            }
            wltimer--;
            if(wltimer <= 0){
                Scene = -1;
            }
        }
        fill(64, 115, 66);
        
        rectMode(LEFT);
        
        noStroke();
        
        rect(0,0,20,20);
        
        textSize(14);
        
        fill(196, 180, 37);
        
        text(round(this.__frameRate),10,7);
    }
    
    //win screen
    if(Scene === 10){
        background(117, 181, 112);
        var font = createFont("cursive");
        textFont(font,width*45/400);
        pushMatrix();
        translate(width/2,height*62/400);
        rotate(3);
        textAlign(CENTER,CENTER);
        fill(255, 200, 0);
        text("YOU",0,0);
        fill(110, 86, 0);
        textSize(width*43/400);
        text("YOU",0,0);
        popMatrix();
        pushMatrix();
        translate(width/2,height*71/400);
        rotate(-4.6);
        fill(255, 200, 0);
        textSize(width*45/400);
        text("WIN!",0,height*46/400);
        fill(130, 0, 0);
        textSize(width*43/400);
        text("WIN!",0,height*46/400);
        popMatrix();
        textSize(30);
        fill(255, 200, 0);
        text("Nice job soldier!\nCelebration is in order!",300,500);
        pushMatrix();
        scale(1.3);
        translate(-73,-31);
        noStroke();
        fill(58, 145, 58);
        quad(200,300,240,240,320,240,387,300);
        fill(33, 117, 33);
        triangle(332,248,381,248,381,291);
        rectMode(LEFT);
        fill(60, 140, 60);
        rect(381,254,42,30);
        fill(8, 112, 8);
        rect(421,249,18,40);
        fill(60, 138, 60);
        rect(174,305,253,61,90);
        fill(81, 130, 81,160);
        strokeWeight(5);
        stroke(55, 97, 55);
        rect(184,315,233,41,90);
        fill(68, 102, 65);
        noStroke();
        ellipseMode(CENTER);
        ellipse(210,336,35,35);
        ellipse(267,336,35,35);
        ellipse(332,336,35,35);
        ellipse(392,336,35,35);
        popMatrix();
        pushMatrix();
        fill(33, 117, 33,100);
        scale(0.65);
        translate(106,189);
        quad(200,300,240,240,380,240,450,300);
        popMatrix(); 
        
    }
};
//}
