/**
        
                Contest: Elements
                
         I have completed 100% of Khan Academy's 
        'Intro to JS' and have been programming 
                    for 6 years.
    
          I would prefer to be placed in the
                    [Intermediate]
                       bracket
                       
    
    
    
    Yeah, a non BTC game, woohoo!
    (I was NOT that motivated to make this but atleast I'll give it like updates)
    
    I think this is a solid game that'll get updates like once a week, I do need suggestions though, because this is also a one-time thing, no sequel until I graduate HS
    
    -- Carbonland! --
    
    Ver: 1.0.0
    
    Next Update: Thursday!
    
    Yes, this id based of an irl event, I still have a crush on that same girl to this day but what happen was that everyone was given a element paper that had small bits of every element in 3rd core (science), I was looking at her (I sat at the back and she was in-front of me) and I spilled by water on the paper and I imagined every one of the elements screaming because of the water spilling everywhere (this was during BTC1's development so there were no plans)
    
     
**/

frameRate(60);
smooth();
size(600, 600, P2D);

var keys = {};
var scene = "Menu";

var keyPressed = function() {
    keys[keyCode] = true;
};
var keyReleased = function() {
    keys[keyCode] = false;
};

var transparency = 0;

var Collision = function(obj1, obj2) {
    return obj1.x < obj2.x + obj2.w && obj1.x + obj1.w > obj2.x &&
        obj1.y < obj2.y + obj2.h && obj1.y + obj1.h > obj2.y;
};

/** Blueys code**/
var Circle = function(x, y, w, h, Inputs, col) {
    // x and y and other vars
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.Inputs = Inputs;
    this.col = col;

    // acceleration
    this.velx = 0;
    this.vely = 0;
    this.speed = 7;
    this.accelment = 0.30;

    // jump
    this.jumping = false;
    this.jumpnum = 8.9;
    this.gravity = 0.3;

    // mischellaneous
    this.hearts = 20;
    this.dead = false;
    this.count = 0;
    this.name = ["Bluey"];
    this.end = false;
};
Circle.prototype.update = function(blocks) {
    if (!this.dead) {
        if (keys[this.Inputs.LEFT]) {
            this.velx -= this.accelment;
        }
        if (keys[this.Inputs.RIGHT]) {
            this.velx += this.accelment;
        }
        var velxSign = Math.sign(this.velx);
        var velxAbs = Math.abs(this.velx);
        if (!keys[this.Inputs.LEFT] && !keys[this.Inputs.RIGHT]) {
            if(velxAbs < this.accelment){
                velxAbs = 0;
            }
            else{
                velxAbs -= this.accelment;
            }
        }
        
        if(velxAbs > this.speed){
            velxAbs = this.speed;
        }
        this.velx = velxSign * velxAbs;
        this.x += this.velx;
        this.collide(blocks, this.velx, 0);
        
        
        if (keys[this.Inputs.UP] && !this.jumping) {
            this.vely = -this.jumpnum;
            this.jumping = true;
        }
        if(keys[32] && !this.jumping){
            this.vely = -this.jumpnum;
            this.jumping = true;
        }
        this.vely += this.gravity;
        if(!this.jumping){
            this.vely = 0;
        }
        this.y += this.vely;
        this.jumping = true;
        this.collide(blocks, 0, this.vely);
        
        
        if (this.hearts < 0) {
            this.dead = true;
        }
    }
};
Circle.prototype.collide = function(obj, velx, vely) {
    for (var u = 0; u < obj.length; u++) {
        if (Collision(this, obj[u])) {
            if (vely > 0) {
                this.vely = 0;
                this.jumping = false;
                this.y = obj[u].y - this.h;
            }
            if (vely < 0) {
                this.vely = 0;
                this.jumping = true;
                this.y = obj[u].y + obj[u].h;
            }
            if (velx < 0) {
                this.velx = 0;
                this.x = obj[u].x + obj[u].w;
            }
            if (velx > 0) {
                this.velx = 0;
                this.x = obj[u].x - this.w;
            }

        }
    }
};
Circle.prototype.draw = function() {
    
    fill(3, 37, 138);
    rect(this.x, this.y, this.w, this.h, 5);
    
    fill(255);
    textSize(30);
    text("C", this.x+10, this.y+30);
    
    
    
};
Circle.prototype.HUD = function(w, h) {
    noStroke();
    hue(red);
    fill(255, 0, 0);
    ellipse(0, 0, w, h / 12);

    fill(255, 0, 0);
    textAlign(LEFT, LEFT);
    textSize(((w + h) / 3) / 20);
    text("Healthbar: " + this.hearts, 14, h / 12 - 10);

};

// stores carbon in an array (to lazy to change the thingy to carbon

var circles = [];
circles.add = function(x, y, w, h, Inputs, col) {
    this.push(new Circle(x, y, w, h, Inputs, col));
};
circles.apply = function(blocks) {
    for (var i = 0; i < this.length; i++) {
        this[i].update(blocks);
        this[i].draw();
        this[i].HUD();

    }
};

/** Blocks **/
var Block = function(x, y, w, h, r, col) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.r = 10;
    this.col = color(69, 69, 69);
    this.namevalue = "1s4f5k3y2t8y8t9r56k68o";
};

Block.prototype.draw = function() {
    noStroke();
    fill(this.col);
    rect(this.x, this.y, this.w, this.h);
    fill(255);
     fill(255);
    textSize(30);
    text("SI", this.x+5, this.y+30);
    
    
};

// apply blocks in a special 
var blocks = [];
blocks.add = function(x, y, w, h, r, col) {
    this.push(new Block(x, y, w, h, r, col));
};
blocks.apply = function() {
    for (var i = 0; i < this.length; i++) {
        this[i].draw();
    }
};

/** --Spike Constructor-- **/
//{
var Spike = function(x,y,w,h){
this.x = x
;
this.y = y
;
this.w = w
;
this.h = h
;
this.redness = color(255, 0, 0);
this.namevalue = "7ynb2mcdpoapqpjs2d.upd();";

};
//}

/** --Spike Design-- **/
//{
Spike.prototype.update = function(){
  for(var i = 0; i < circles.length; i++){
   if(Collision(this,circles[i])&&!circles[i].dead){
    circles[i].vely=-circles[i].jumpnum;
    circles[i].hearts-=5;
    
   }
  }
};
Spike.prototype.draw= function() {
    
    
    
    
    fill(81, 82, 79, this.p);
    triangle(this.x,this.y+this.h,this.x+this.w,this.y+this.h,this.x+this.w/2,this.y+sin(frameCount*2%100)*this.h/6);
     fill(255);
    textSize(30);
    text("Ba", this.x+5, this.y+40);
    
};

var spikes = [];
spikes.add =function(x,y,w,h){
this.push(new Spike(x,y,w,h));
};
spikes.apply = function(){
   for(var i = 0; i < this.length; i ++){
     this[i].update(circles);
     this[i].draw();
   }
};
//}

var HotBlock = function(x,y,w,h){
this.x = x
;
this.y = y
;
this.w = w
;
this.h = h
;
this.noiseV=random(2,1);
this.f = 0;
this.namevalue = "1mce8u8wji100kapqpjs.upd()";

};

/** --Lava Design-- **/
//{
HotBlock.prototype.draw= function() {
    
    
    
    this.f++;
    strokeWeight(1);
    stroke(1+noise((abs(sin(this.f))), this.noiseV)*255, 0, 0);
    fill(1+noise((abs(sin(this.f))), this.noiseV)*255, 0, 0);
    rect(this.x, this.y, this.w, this.h, 1);
     fill(255);
    textSize(30);
    text("Fe", this.x+5, this.y+30);
    
    };    
    
    
HotBlock.prototype.update = function(){
    for(var i = 0; i < circles.length; i++){
     if(Collision(this,circles[i])&&!circles[i].dead){
         fill(255, 0, 0);
    rect(0, 0, width, height);
      circles[i].hearts-=4;
      textSize(50);
      fill(255, 0, 0);
      textFont(createFont("Noto Sans"));
      text("YOWWW!", 200, 200);
      circles[i].vely=-circles[i].jumpnum;
     }
    }
};

var hotblocks = [];
hotblocks.add = function(x,y,w,h){
  this.push(new HotBlock(x,y,w,h));
};
hotblocks.apply = function(){
    for(var i=0; i<this.length; i++){
      this[i].draw();
      this[i].update();
    }
};
//}

/** Goal Block**/
var Goal = function(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;

    // If you complete the level
    this.complete = false;
};
Goal.prototype.update = function(circles) {
    for (var i = 0; i < circles.length; i++) {
        if(!this.complete){
            if (Collision(this, circles[i])) {
                transparency += 4;
            }
            else {
                transparency = max(transparency - 4, 0);
            }
        }
        if (transparency > 255) {
            this.complete = true;
        }
    }
};
Goal.prototype.draw = function() {
    fill(0, 179, 255, 100);
    rect(this.x, this.y, this.w, this.h);
};
var goals = [];
goals.add = function(x, y, w, h) {
    this.push(new Goal(x, y, w, h));
};
goals.apply = function(circles) {
    for (var i = 0; i < this.length; i++) {
        this[i].update(circles);
        this[i].draw();
    }
};
// stuff and level code
var RAMDATA = "98264246936410864813yu32uy0rhdu3hj2ru38i38u-0apply();";
var VRAM = [circles, blocks, goals, spikes, hotblocks];
VRAM.remove = function() {
    for (var t = 0; t < VRAM.length; t++) {
        for (var j = 0; j < VRAM[t].length; j++) {
            VRAM[t].splice(j, VRAM[t].length);
        }
    }
};

// Yes I'm using the BTC-Bitmap framework
var Levels = function() {
    this.levels = [
        /** level 1 **/
        [
            "00000000000000000000",
            "00000000000000s00000",
            "00000000000000000000",
            "01111110000001110000",
            "00000000000000000000",
            "0000T000020000000000",
            "11111111111mm1111111",
        ],
        /** Level 2 **/
        [
            "00000000000000000000",
            "0000000T000000000000",
            "00000011100000000000",
            "00000000000000011000",
            "01100000000000000000",
            "00000000111000000000",
            "00s00000000000000000",
            "11110000000000000000",
        ],
        /** Level 3 **/
        [
            "0000000000000000000",
            "0000000000000000000",
            "000000000s000000000",
            "0000000000000000000",
            "1000000000000000000",
            "1000000000000000000",
            "11T0000000002220000",
            "111mmm1111111111111",

        ],
        [
        "0000000000000000000",
        "0000000000000000000",
        "0000000000000000000",
        "0000000000000000000",
        "0000000000000000000",
        "0000000000000000000",
        "0000000000000000000",
        "000000000s000000000",
        "0000000000000000000",
        "1000000000000000000",
        "1000000000000000000",
        "11T0000000002220000",
        "111mmm1111111111111",
        "1111111111111111111",
        "1111111111111111111",
        ],
        [
        "0000000000000000000",
        "0000010000000000000",
        "0000101110000000s00",
        "0000010000000001110",
        "0000000000000000000",
        "0000000000000000000",
        "0000000000000000000",
        "0000000000000000000",
        "T000000000000000000",
        "1111111111110000000",
        "1100110000010000000",
        "110011000001222222",
        "1111111111111111111",
        "1111111111111111111",
        "1111111111111111111",
        ],
        [
            "111111111111111",
            "100000000000001",
            "100000111111101",
            "100000000001001",
            "100001000001001",
            "100001000001021",
            "100011000001011",
            "110011000001011",
            "110001000001001",
            "100001000001001",
            "101001000001001",
            "101001000u01001",
            "100011000001001",
            "1s0011mmmmm10T1",
            "111111111111111",
        ],
        [
            "111111111111111",
            "1000mmm10000011",
            "1000mm1000000s1",
            "1mmmm1000000111",
            "1mmm10000000101",
            "1mm100000000101",
            "111000000011111",
            "1000000011mm101",
            "10000011mm00101",
            "100111mm00001a1",
            "100100000u00101",
            "100000000000111",
            "100000000000111",
            "1020000022200T1",
            "111111111111111",
        ],
        [
            "111111111111111",
            "10000fff0000001",
            "10000fff0000001",
            "10000fff0000001",
            "100001f10000001",
            "100000f00000001",
            "100000000000001",
            "100001f10000001",
            "10000fff0000001",
            "10000fff0000001",
            "10001fff0000001",
            "10000fff0000001",
            "11000fff0000001",
            "1s001fff00000T1",
            "111111111111111",
        ],
        [
            "111111111111111",
            "1mmmmmmmmmmmmm1",
            "100000000000001",
            "100000000000001",
            "100000000000001",
            "100000000000001",
            "1000000000000T1",
            "100000000001111",
            "100000000000001",
            "100000000011001",
            "100000000000001",
            "100000011100001",
            "100000000000001",
            "1s0011100000001",
            "1111mmmmmmmmmm1",
        ],
        [
            "111111111111111",
            "100000000000001",
            "100000000000001",
            "1000000s0000001",
            "100000110000u01",
            "100000100000001",
            "100000101100001",
            "100000100100001",
            "100000100101001",
            "100000000100001",
            "100011000000001",
            "100211000000001",
            "111100000000001",
            "1000000000000T1",
            "1mmmmmmmmmmmm11",
        ],
        [
        
        ],
        [
        
        ],
        [
        
        ],
        [
        
        ],
        [
        
        ],

    ];
    this.deaths = 0;
    this.size = 0;
    this.level = 0;
    this.levelexpan = [0, 0];
    
    this.loadToVram();
};
Levels.prototype.loadToVram = function() {
    VRAM.remove();
    for (var c = 0; c < this.levels[this.level].length; c++) {
        for (var r = 0; r < this.levels[this.level][c].length; r++) {
            var p = this.levels[this.level][c][r];
            if (p === "s") {
                circles.add(r * 40, c * 40, 40, 40, {LEFT: LEFT, RIGHT: RIGHT, UP: UP, DOWN: DOWN}, color(0, 17, 255));
            }
            if (p === "1") {
                blocks.add(r * 40, c * 40, 40, 40, color(0, 255, 4));
            }
            if (p === "2") {
                spikes.add(r * 40, c * 40, 40, 40);
            }
            if(p === "m"){
                hotblocks.add(r * 40, c * 40, 40, 40);
            }
            if(p === "f"){
                hotblocks.add(r * 40, c * 40, 40, 40);
            }
            if (p === "T") {
                goals.add(r * 40, c * 40, 40, 40);
            }
            this.levelexpan[0] = this.levels[this.level][c].length * 20;

        }
    }
};
Levels.prototype.apply = function() {
    this.levelexpan = this.size;

    circles.apply(blocks, spikes, hotblocks);
    blocks.apply();
    goals.apply(circles);
    spikes.apply(circles);
    hotblocks.apply(circles);

    if (this.level >= this.levels[0].length + 12) {
        this.level = 0;
        this.loadToVram();
        scene = "Menu";
    }
    for (var i = 0; i < goals.length; i++) {
        if (goals[i].complete) {
            this.level++;
            this.loadToVram();
            
            
        }
    }

    // dont die bluey!
    for (var i = 0; i < circles.length; i++) {
        if (circles[i].x < 0) {
            circles[i].x = 0;
        }
        if (circles[i].x + circles[i].w > this.size[0]) {
            circles[i].x = this.size[0] - circles[i].w;
        }
        if(circles[i].y > height){
            circles[i].dead = true;
        }
        if (circles[i].y > this.size[1] || keys[81]) {
            circles[i].dead = true;
            this.loadToVram();
            this.deaths++;
            break;
        }
        
        
    }
    
    for(var i = 0; i < circles.length; i++){
            if(circles[i].dead){
             this.loadToVram();
              
             
            }
    }
    noStroke();
    fill(0, transparency);
    rect(0, 0, width, height);
};

var levels = new Levels();

var Button = (function () {
    // You need a button function and your arguments
    function Button (x, y, w, h, tsize, txt, clr, to) {
        
        // Now to make it so you can use the arguments, you have to write 'this.' then the argument's name then " = " then the name again.
        
        // For the positions
        this.x = x;
        this.y = y;
        
        // For the width and height
        this.w = w;
        this.h = h;
        this.addw = 100;
        // color for stuff
        this.arr = color(0, 176, 255);
        this.tclr = color(255, 255, 255);
        
        
        // For the text
        this.txt = txt;
        this.tsize = tsize;
        
        // For the color
        this.clr = clr;
        this.opac = 0;
        
        
        this.to = to;
        
        // If your mouse is over the button or not
        this.mouseOver = false;
        
        // If you can click the button or not
        this.canClick = false;
        
        
        
    }
    
    // Now for the other functions
    Button.prototype = {
        hover: function () {
            return (this.mouseOver = mouseX >= this.x - (this.w + this.addw) / 2 && mouseX <= this.x + (this.w + this.addw) / 2 && mouseY >= this.y - this.h / 2 && mouseY <= this.y + this.h / 2);
        },
        click: function () {
            if (this.hover() && mouseIsPressed && this.canClick) {
                scene = this.to;
                
                this.canClick = false;
            }
            if (!mouseIsPressed) {
                this.canClick = true;
                
            }
        },
        
        // Now to design the button
        display: function () {
        
    
            // Align the rect to the center, otherwise the mouse collision won't work
            rectMode(CENTER);
            stroke(this.arr);
        fill(this.clr);
        rect(this.x, this.y, this.w + this.addw, this.h);
        fill(this.tclr);
    textSize(this.tsize);
    textFont(createFont("Kristen ITC"));
    textAlign(CENTER, CENTER);
    text(this.txt, this.x, this.y);
            
            
            
            
        },
        
        // Now for just a simple function for changing the cursor
        cursor: function () {
            if (this.hover()) {
                cursor("pointer");
                this.addw = lerp(this.w, 50, 0.2);
                this.arr = color(255, 136, 0);
                this.tclr = color(96, 71, 255);
                }else{
                    this.addw = lerp(this.w, 0, 0.2);
                    this.arr = color(0, 176, 255);
                    this.tclr = color(255, 255, 255);
                }
            
        },
        
        // Now time to run all the functions together to make it easier to call all the functions
        run: function () {
            this.display();
            this.cursor();
            this.click();
        }
    };
    
    // Now to return the button. If you don't do this, you can't access anything inside here
    return Button;
})();// Credit To Ace Rogers for the button code (also used in BTC2

var Play = new Button(300, 450, 100, 50, 40, "Play!", color(0, 0, 255), "play");
var Story = new Button(300, 500, 100, 50, 40, "Story", color(0, 0, 255), "bstory");
var How = new Button(300, 550, 100, 50, 40, "How", color(0, 0, 255), "how");
var Back3 = new Button(400, 560, 100, 50, 40, "Back", color(0, 0, 255), "Menu");

// Constant types used to identify an element's group
var elementTypes = {
    ALKALI_METAL: "ALKALI_METAL",
    ALKALINE_EARTH_METAL: "ALKALINE_EARTH_METAL",
    TRANSITION_METAL: "TRANSITION_METAL",
    POST_TRANSITION_METAL: "POST_TRANSITION_METAL",
    METALLOID: "METALLOID",
    REACTIVE_NONMETAL: "REACTIVE_NONMETAL",
    NOBLE_GAS: "NOBLE_GAS",
    LANTHANIDE: "LANTHANIDE",
    ACTINIDE: "ACTINIDE",
    UNKNOWN: "UNKNOWN"
};

// Colors for each group of elements
var colors = {
    alkaliMetals: color(197, 244, 250),
    alkalineEarthMetals: color(250, 197, 197),
    transitionMetals: color(224, 197, 250),
    postTransitionMetals: color(197, 250, 218),
    metalloids: color(250, 225, 197),
    reactiveNonmetals: color(197, 205, 250),
    nobleGases: color(250, 197, 215),
    lanthanides: color(250, 245, 197),
    actinides: color(239, 197, 250),
    unknown: color(219, 219, 219)
};

// Data from the periodic table
var elements = [
    {symbol: "H", atomicNumber: 1, fullName: "Hydrogen", row: 1, col: 1, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "He", atomicNumber: 2, fullName: "Helium", row: 1, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Li", atomicNumber: 3, fullName: "Lithium", row: 2, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Be", atomicNumber: 4, fullName: "Beryllium", row: 2, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "B", atomicNumber: 5, fullName: "Boron", row: 2, col: 13, type: elementTypes.METALLOID},
    {symbol: "C", atomicNumber: 6, fullName: "Carbon", row: 2, col: 14, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "N", atomicNumber: 7, fullName: "Nitrogen", row: 2, col: 15, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "O", atomicNumber: 8, fullName: "Oxygen", row: 2, col: 16, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "F", atomicNumber: 9, fullName: "Fluorine", row: 2, col: 17, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Ne", atomicNumber: 10, fullName: "Neon", row: 2, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Na", atomicNumber: 11, fullName: "Sodium", row: 3, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Mg", atomicNumber: 12, fullName: "Magnesium", row: 3, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "Al", atomicNumber: 13, fullName: "Aluminum", row: 3, col: 13, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Si", atomicNumber: 14, fullName: "Silicon", row: 3, col: 14, type: elementTypes.METALLOID},
    {symbol: "P", atomicNumber: 15, fullName: "Phosphorus", row: 3, col: 15, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "S", atomicNumber: 16, fullName: "Sulfur", row: 3, col: 16, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Cl", atomicNumber: 17, fullName: "Chlorine", row: 3, col: 17, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Ar", atomicNumber: 18, fullName: "Argon", row: 3, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "K", atomicNumber: 19, fullName: "Potassium", row: 4, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Ca", atomicNumber: 20, fullName: "Calcium", row: 4, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "Sc", atomicNumber: 21, fullName: "Scandium", row: 4, col: 3, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ti", atomicNumber: 22, fullName: "Titanium", row: 4, col: 4, type: elementTypes.TRANSITION_METAL},
    {symbol: "V", atomicNumber: 23, fullName: "Vanadium", row: 4, col: 5, type: elementTypes.TRANSITION_METAL},
    {symbol: "Cr", atomicNumber: 24, fullName: "Chromium", row: 4, col: 6, type: elementTypes.TRANSITION_METAL},
    {symbol: "Mn", atomicNumber: 25, fullName: "Manganese", row: 4, col: 7, type: elementTypes.TRANSITION_METAL},
    {symbol: "Fe", atomicNumber: 26, fullName: "Iron", row: 4, col: 8, type: elementTypes.TRANSITION_METAL},
    {symbol: "Co", atomicNumber: 27, fullName: "Cobalt", row: 4, col: 9, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ni", atomicNumber: 28, fullName: "Nickel", row: 4, col: 10, type: elementTypes.TRANSITION_METAL},
    {symbol: "Cu", atomicNumber: 29, fullName: "Copper", row: 4, col: 11, type: elementTypes.TRANSITION_METAL},
    {symbol: "Zn", atomicNumber: 30, fullName: "Zinc", row: 4, col: 12, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ga", atomicNumber: 31, fullName: "Gallium", row: 4, col: 13, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Ge", atomicNumber: 32, fullName: "Germanium", row: 4, col: 14, type: elementTypes.METALLOID},
    {symbol: "As", atomicNumber: 33, fullName: "Arsenic", row: 4, col: 15, type: elementTypes.METALLOID},
    {symbol: "Se", atomicNumber: 34, fullName: "Selenium", row: 4, col: 16, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Br", atomicNumber: 35, fullName: "Bromine", row: 4, col: 17, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Kr", atomicNumber: 36, fullName: "Krypton", row: 4, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Rb", atomicNumber: 37, fullName: "Rubidium", row: 5, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Sr", atomicNumber: 38, fullName: "Strontium", row: 5, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "Y", atomicNumber: 39, fullName: "Yttrium", row: 5, col: 3, type: elementTypes.TRANSITION_METAL},
    {symbol: "Zr", atomicNumber: 40, fullName: "Zirconium", row: 5, col: 4, type: elementTypes.TRANSITION_METAL},
    {symbol: "Nb", atomicNumber: 41, fullName: "Niobium", row: 5, col: 5, type: elementTypes.TRANSITION_METAL},
    {symbol: "Mo", atomicNumber: 42, fullName: "Molybdenum", row: 5, col: 6, type: elementTypes.TRANSITION_METAL},
    {symbol: "Tc", atomicNumber: 43, fullName: "Technetium", row: 5, col: 7, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ru", atomicNumber: 44, fullName: "Ruthenium", row: 5, col: 8, type: elementTypes.TRANSITION_METAL},
    {symbol: "Rh", atomicNumber: 45, fullName: "Rhodium", row: 5, col: 9, type: elementTypes.TRANSITION_METAL},
    {symbol: "Pd", atomicNumber: 46, fullName: "Palladium", row: 5, col: 10, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ag", atomicNumber: 47, fullName: "Silver", row: 5, col: 11, type: elementTypes.TRANSITION_METAL},
    {symbol: "Cd", atomicNumber: 48, fullName: "Cadmium", row: 5, col: 12, type: elementTypes.TRANSITION_METAL},
    {symbol: "In", atomicNumber: 49, fullName: "Indium", row: 5, col: 13, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Sn", atomicNumber: 50, fullName: "Tin", row: 5, col: 14, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Sb", atomicNumber: 51, fullName: "Antimony", row: 5, col: 15, type: elementTypes.METALLOID},
    {symbol: "Te", atomicNumber: 52, fullName: "Tellurium", row: 5, col: 16, type: elementTypes.METALLOID},
    {symbol: "I", atomicNumber: 53, fullName: "Iodine", row: 5, col: 17, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Xe", atomicNumber: 54, fullName: "Xenon", row: 5, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Cs", atomicNumber: 55, fullName: "Cesium", row: 6, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Ba", atomicNumber: 56, fullName: "Barium", row: 6, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "La", atomicNumber: 57, fullName: "Lanthanum", row: 6, col: 3, type: elementTypes.LANTHANIDE},
    {symbol: "Ce", atomicNumber: 58, fullName: "Cerium", row: 8, col: 4, type: elementTypes.LANTHANIDE},
    {symbol: "Pr", atomicNumber: 59, fullName: "Praseodymium", row: 8, col: 5, type: elementTypes.LANTHANIDE},
    {symbol: "Nd", atomicNumber: 60, fullName: "Neodymium", row: 8, col: 6, type: elementTypes.LANTHANIDE},
    {symbol: "Pm", atomicNumber: 61, fullName: "Promethium", row: 8, col: 7, type: elementTypes.LANTHANIDE},
    {symbol: "Sm", atomicNumber: 62, fullName: "Samarium", row: 8, col: 8, type: elementTypes.LANTHANIDE},
    {symbol: "Eu", atomicNumber: 63, fullName: "Europium", row: 8, col: 9, type: elementTypes.LANTHANIDE},
    {symbol: "Gd", atomicNumber: 64, fullName: "Gadolinium", row: 8, col: 10, type: elementTypes.LANTHANIDE},
    {symbol: "Tb", atomicNumber: 65, fullName: "Terbium", row: 8, col: 11, type: elementTypes.LANTHANIDE},
    {symbol: "Dy", atomicNumber: 66, fullName: "Dysprosium", row: 8, col: 12, type: elementTypes.LANTHANIDE},
    {symbol: "Ho", atomicNumber: 67, fullName: "Holmium", row: 8, col: 13, type: elementTypes.LANTHANIDE},
    {symbol: "Er", atomicNumber: 68, fullName: "Erbium", row: 8, col: 14, type: elementTypes.LANTHANIDE},
    {symbol: "Tm", atomicNumber: 69, fullName: "Thulium", row: 8, col: 15, type: elementTypes.LANTHANIDE},
    {symbol: "Yb", atomicNumber: 70, fullName: "Ytterbium", row: 8, col: 16, type: elementTypes.LANTHANIDE},
    {symbol: "Lu", atomicNumber: 71, fullName: "Lutetium", row: 8, col: 17, type: elementTypes.LANTHANIDE},
    {symbol: "Hf", atomicNumber: 72, fullName: "Hafnium", row: 6, col: 4, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ta", atomicNumber: 73, fullName: "Tantalum", row: 6, col: 5, type: elementTypes.TRANSITION_METAL},
    {symbol: "W", atomicNumber: 74, fullName: "Tungsten", row: 6, col: 6, type: elementTypes.TRANSITION_METAL},
    {symbol: "Re", atomicNumber: 75, fullName: "Rhenium", row: 6, col: 7, type: elementTypes.TRANSITION_METAL},
    {symbol: "Os", atomicNumber: 76, fullName: "Osmium", row: 6, col: 8, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ir", atomicNumber: 77, fullName: "Iridium", row: 6, col: 9, type: elementTypes.TRANSITION_METAL},
    {symbol: "Pt", atomicNumber: 78, fullName: "Platinum", row: 6, col: 10, type: elementTypes.TRANSITION_METAL},
    {symbol: "Au", atomicNumber: 79, fullName: "Gold", row: 6, col: 11, type: elementTypes.TRANSITION_METAL},
    {symbol: "Hg", atomicNumber: 80, fullName: "Mercury", row: 6, col: 12, type: elementTypes.TRANSITION_METAL},
    {symbol: "Tl", atomicNumber: 81, fullName: "Thallium", row: 6, col: 13, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Pb", atomicNumber: 82, fullName: "Lead", row: 6, col: 14, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Bi", atomicNumber: 83, fullName: "Bismuth", row: 6, col: 15, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Po", atomicNumber: 84, fullName: "Polonium", row: 6, col: 16, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "At", atomicNumber: 85, fullName: "Astatine", row: 6, col: 17, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Rn", atomicNumber: 86, fullName: "Radon", row: 6, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Fr", atomicNumber: 87, fullName: "Francium", row: 7, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Ra", atomicNumber: 88, fullName: "Radium", row: 7, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "Ac", atomicNumber: 89, fullName: "Actinium", row: 7, col: 3, type: elementTypes.ACTINIDE},
    {symbol: "Th", atomicNumber: 90, fullName: "Thorium", row: 9, col: 4, type: elementTypes.ACTINIDE},
    {symbol: "Pa", atomicNumber: 91, fullName: "Protactinium", row: 9, col: 5, type: elementTypes.ACTINIDE},
    {symbol: "U", atomicNumber: 92, fullName: "Uranium", row: 9, col: 6, type: elementTypes.ACTINIDE},
    {symbol: "Np", atomicNumber: 93, fullName: "Neptunium", row: 9, col: 7, type: elementTypes.ACTINIDE},
    {symbol: "Pu", atomicNumber: 94, fullName: "Plutonium", row: 9, col: 8, type: elementTypes.ACTINIDE},
    {symbol: "Am", atomicNumber: 95, fullName: "Americium", row: 9, col: 9, type: elementTypes.ACTINIDE},
    {symbol: "Cm", atomicNumber: 96, fullName: "Curium", row: 9, col: 10, type: elementTypes.ACTINIDE},
    {symbol: "Bk", atomicNumber: 97, fullName: "Berkelium", row: 9, col: 11, type: elementTypes.ACTINIDE},
    {symbol: "Cf", atomicNumber: 98, fullName: "Californium", row: 9, col: 12, type: elementTypes.ACTINIDE},
    {symbol: "Es", atomicNumber: 99, fullName: "Einsteinium", row: 9, col: 13, type: elementTypes.ACTINIDE},
    {symbol: "Fm", atomicNumber: 100, fullName: "Fermium", row: 9, col: 14, type: elementTypes.ACTINIDE},
    {symbol: "Md", atomicNumber: 101, fullName: "Mendelevium", row: 9, col: 15, type: elementTypes.ACTINIDE},
    {symbol: "No", atomicNumber: 102, fullName: "Nobelium", row: 9, col: 16, type: elementTypes.ACTINIDE},
    {symbol: "Lr", atomicNumber: 103, fullName: "Lawrencium", row: 9, col: 17, type: elementTypes.ACTINIDE},
    {symbol: "Rf", atomicNumber: 104, fullName: "Rutherfordium", row: 7, col: 4, type: elementTypes.TRANSITION_METAL},
    {symbol: "Db", atomicNumber: 105, fullName: "Dubnium", row: 7, col: 5, type: elementTypes.TRANSITION_METAL},
    {symbol: "Sg", atomicNumber: 106, fullName: "Seaborgium", row: 7, col: 6, type: elementTypes.TRANSITION_METAL},
    {symbol: "Bh", atomicNumber: 107, fullName: "Bohrium", row: 7, col: 7, type: elementTypes.TRANSITION_METAL},
    {symbol: "Hs", atomicNumber: 108, fullName: "Hassium", row: 7, col: 8, type: elementTypes.TRANSITION_METAL},
    {symbol: "Mt", atomicNumber: 109, fullName: "Meitnerium", row: 7, col: 9, type: elementTypes.UNKNOWN},
    {symbol: "Ds", atomicNumber: 110, fullName: "Darmstadtium", row: 7, col: 10, type: elementTypes.UNKNOWN},
    {symbol: "Rg", atomicNumber: 111, fullName: "Roentgenium", row: 7, col: 11, type: elementTypes.UNKNOWN},
    {symbol: "Cn", atomicNumber: 112, fullName: "Copernicium", row: 7, col: 12, type: elementTypes.UNKNOWN},
    {symbol: "Nh", atomicNumber: 113, fullName: "Nihonium", row: 7, col: 13, type: elementTypes.UNKNOWN},
    {symbol: "Fl", atomicNumber: 114, fullName: "Flerovium", row: 7, col: 14, type: elementTypes.UNKNOWN},
    {symbol: "Mc", atomicNumber: 115, fullName: "Moscovium", row: 7, col: 15, type: elementTypes.UNKNOWN},
    {symbol: "Lv", atomicNumber: 116, fullName: "Livermorium", row: 7, col: 16, type: elementTypes.UNKNOWN},
    {symbol: "Ts", atomicNumber: 117, fullName: "Tennessine", row: 7, col: 17, type: elementTypes.UNKNOWN},
    {symbol: "Og", atomicNumber: 118, fullName: "Oganesson", row: 7, col: 18, type: elementTypes.UNKNOWN}
];

// Returns the color for a specific element type
function getColorForElementType(elementType) {
    switch (elementType) {
        case elementTypes.ALKALI_METAL:
            return colors.alkaliMetals;
        case elementTypes.ALKALINE_EARTH_METAL:
            return colors.alkalineEarthMetals;
        case elementTypes.TRANSITION_METAL:
            return colors.transitionMetals;
        case elementTypes.POST_TRANSITION_METAL:
            return colors.postTransitionMetals;
        case elementTypes.METALLOID:
            return colors.metalloids;
        case elementTypes.REACTIVE_NONMETAL:
            return colors.reactiveNonmetals;
        case elementTypes.NOBLE_GAS:
            return colors.nobleGases;
        case elementTypes.LANTHANIDE:
            return colors.lanthanides;
        case elementTypes.ACTINIDE:
            return colors.actinides;
        case elementTypes.UNKNOWN:
            return colors.unknown;
        default:
            return color(255, 255, 255);
    }
}

// Draw a single element's square
function drawElement(x, y, symbol, atomicNumber, fullName, color){
    fill(color);
    stroke(0);
    rect(x, y, 60, 60, 10);

    // Atomic number (above the symbol)
    fill(0);
    textSize(12);
    text(atomicNumber, x, y - 20);

    // Element symbol
    textSize(16);
    text(symbol, x, y);

    // Element full name (below the symbol)
    textSize(10);
    text(fullName, x, y + 20);
}

// Draw the entire periodic table
function drawTable(x, y, spacing, scaleInput){
    pushMatrix();
    translate(x, y);
    scale(scaleInput);
    rectMode(CENTER);
ellipseMode(CENTER);
textAlign(CENTER, CENTER);

    for (var i = 0; i < elements.length; i++){
        var element = elements[i];
        var x = (element.col - 1) * spacing;
        var y = (element.row - 1) * spacing;

        drawElement(x, y, element.symbol, element.atomicNumber, element.fullName, getColorForElementType(element.type));
    }
    
    popMatrix();
}
noStroke();
 background(250, 248, 233);
 fill(255);
 rect(0, 0, width, 50);
    drawTable(35, 245, 70, 0.45);
    
    rectMode(CORNER);
    textAlign(CORNER, CORNER);
    ellipseMode(CORNER);
    
    fill(0);
    textSize(20);
    text("Name:     Roman", 20, 90);
    text("Date:     10/3/23", 20, 120);
    text("Core:     3", 20, 150);
    filter(BLUR, 0.4);
var BG = get(); // Background

draw = function() {
    cursor("default");
   image(BG, 0, 0);
    
    
    switch (scene) {
        case "Menu":
            fill(0, 0, 0, 100);
            rect(0, 0, 600, 600);
            textSize(40);
            textAlign(CENTER, CENTER);
            fill(255, 255, 255);
            text("arbon         and!", 340, 40);
            
            noStroke();
            fill(0, 0, 150);
            rect(100, 0, 100, 100);
            fill(204, 204, 204);
            rect(310, 0, 90, 90);
            textSize(100);
            fill(255);
            text("C", 150, 50);
            text("L", 360, 40);
            
            
            Play.run();
            Story.run();
            How.run();
            textAlign(CORNER, CORNER);
            rectMode(CORNER);
            
            break;

        case "play":
            textAlign(CORNER, CORNER);
            levels.apply();
            break;
        case "how":
        fill(0, 0, 0, 100);
        rect(0, 0, width, height);
        textSize(40);
            fill(255, 255, 255);
            text("arbon         and!", 200, 80);
            
            noStroke();
            fill(0, 0, 150);
            rect(100, 0, 100, 100);
            fill(204, 204, 204);
            rect(310, 0, 90, 90);
            textSize(100);
            fill(255);
            text("C", 110, 90);
            text("L", 330, 80);
        textSize(20);
        fill(255);
        text("Use the arrow keys to control Carbon! Use spacebar to\n alternatively jump across stuff, pass 20 levels to finish \n the game and get Carbon back to safety!", 60, 300);
        Back3.run();
        rectMode(CORNER);
        textAlign(CORNER, CORNER);
        break;
        case "bstory":
            fill(0, 0, 0, 100);
        rect(0, 0, width, height);
        textSize(40);
            fill(255, 255, 255);
            text("arbon         and!", 200, 80);
            
            noStroke();
            fill(0, 0, 150);
            rect(100, 0, 100, 100);
            fill(204, 204, 204);
            rect(310, 0, 90, 90);
            textSize(100);
            fill(255);
            text("C", 110, 90);
            text("L", 330, 80);
        textSize(20);
        fill(255);
        text("Carbon lives on the C element, It contains his home but\n the other elements bullied him for being useless! One day\n the person who has the paper containing the elements,\nspills water on the paper becuase he kept looking at his crush\n instead of paying attention in class destroying their homes \nand some of them (except Hydrogen and Oxygen) Carbon \nleaves his house but has to watch out for other dangerous\n Elements! pass the 10-ish level to save Carbon!", 60, 200);
        Back3.run();
        rectMode(CORNER);
        textAlign(CORNER, CORNER);
        
        
        break;
    }

};
