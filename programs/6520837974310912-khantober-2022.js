/**
 * Challenging you to...
 * Khantober 2022: 31 Days of Smashing Programming!
 * Chester Banks
 * 
 * Khantober starts on October 1st, you have until then to join! To join, just comment below in the T&T!
 * 
 * What is Khantober?
    + Khantober is a challenge, not a competition. If you accept the challenge of Khantober, you will:
    + Try to make a quality program every week of October.
    + You will be placed on a day of the week (tell me if you have a preference). On that day, you will release your weekly program.
    + You can post your weekly program on (only) your day's Sharing Thread.
    + You can subscribe to the Featured Programs thread, where I will post my favorite programs during this month!
    + Your name will be put on the Challengers section for all to see!
    
 * Hope you join, see you then!
*/

// List of challengers
var CHALLENGERS = 'Electric Dolphin, Captain Longtreader, Cubic Coding, Digital, Liam K., Mojo1000, PK, CodeXRed, Daniel, Gray Wolf, Bronte, Doglover, Astro, Ducky Momo, VVhite Tiger, YokieBob, Sonicx180, Fer Fer, Red Arrow, SirArthur09, DaCodingDude, Doctor137, Lemon Games, Dominic R., NICØ, Qwerty, NL, Magma, Birdwatcher14, Fork, Mills, WoodlandWolf, Triumvirate Software, TMH, Sushii-coder, SP, Fluffy, ski, Colorful Feather, Caige, MJW55, VanadiumDev, Polar, Paperwad, siknsiknsiknsikn, Cedar, MiNi_MeGuLiTe, Linux, Cheesecake Programming, JS, Vortex, Crystal, Programming King, StormDragon, Darth Pastry, LC12, The Chicken Lord, Noah H, LeaferStudios, PandaProgram, CowboysFan232, Annabanana07, Canada Goose, AMADEO, The No-Sock Guy, CodeSplash, FifthStateOfMatter, pixel imperfect, HSstudent16, Virtuosa, Ibraheem Ahmed, Petal, HobbesProgrammer, Ze Red Barron, Aussie Audra, WinstonWinner000, Ahsoka Tano, TheChickKing, TMC, AcousticTypewriter911, PT, TEXAN7, kiaantolia, Multiverse, Flare, sakura haruno, Dusk, Unreal Games, Bel, S.M.V., Ultimate, xacer, TDJ, MrCode, møetoslow'.split(', ').sort();
var challengersX = 0;

// Settings
textFont(createFont('Futura'));
textAlign(CENTER, CENTER);
rectMode(CENTER);

// Mouse object
var mouse = {
    state: 'default',
    clicked: false,
};

// Scene variable
var scene = 'Menu';

// Transition
var trans = {
    next: '',
    x: 350,
    active: false,
    takingSnapshot: true,
    snapshots: [],

    run: function(){
        mouse.state = 'wait';
        
        // take a screenshot with get() in one frame using the trans.takingSnapshot boolean
        if(trans.takingSnapshot){
            trans.snapshots[0] = get(0, 0, width / 2, height);
            trans.snapshots[1] = get(width / 2, 0, width / 2, height);
            trans.takingSnapshot = false;
        }
        
        image(trans.snapshots[0], -350 + trans.x, 0);
        image(trans.snapshots[1], 650 - trans.x, 0);
        trans.x /= 1.1;
        
        if(trans.x < 40){
            trans.x = 350;
            trans.takingSnapshot = true;
            trans.active = false;
        }
        
        scene = trans.next;
    },
};

// Color scheme
var colors = [
    color(68, 227, 78),
    color(255, 85, 82),
    color(227, 216, 68),
    color(86, 215, 247),
];

// Title graphic
var two = function(x, y){
    pushMatrix();
    translate(x, y);
    beginShape();
    vertex(16, -11);
    bezierVertex(16, -1, 2, -4, 4, -14);
    bezierVertex(5, -40, 45, -37, 47, -20);
    bezierVertex(51, -4, 34, 13, 27, 21);
    bezierVertex(22, 29, 39, 23, 43, 24);
    bezierVertex(49, 22, 55, 34, 45, 35);
    bezierVertex(42, 36, -7, 43, 10, 23);
    bezierVertex(40, -1, 40, -28, 21, -22);
    bezierVertex(16, -20, 17, -15, 16, -11);
    endShape(CLOSE);
    popMatrix();
};
var title = function(x, y){
    pushMatrix();
    translate(x, y);
    scale(2.0);
    rectMode(CENTER);
    
    pushMatrix();
    translate(2, 2);
    noStroke();
    
    fill(68, 227, 78);
    two(0, 0);
    fill(255, 85, 82);
    two(53, 0);
    fill(227, 216, 68);
    two(-108, 0);
    
    fill(86, 215, 247);
    beginShape();
    vertex(-31, -34);
    bezierVertex(-7, -35, -5, -16, -3, 1);
    bezierVertex(-4, 9, -3, 36, -27, 37);
    bezierVertex(-47, 38, -49, 23, -51, 1);
    bezierVertex(-50, -26, -42, -33, -31, -34);
    endShape();
    
    fill(255);
    beginShape();
    vertex(-30, -17);
    bezierVertex(-14, -20, -13, 21,-27, 20);
    bezierVertex(-42, 21, -38, -18, -30, -17);
    endShape();
    popMatrix();
    
    noFill();
    stroke(0, 0, 0);
    strokeWeight(0.8);
    
    two(0, 0);
    two(53, 0);
    two(-108, 0);
    
    beginShape();
    vertex(-31, -34);
    bezierVertex(-7, -35, -5, -16, -3, 1);
    bezierVertex(-4, 9, -3, 36, -27, 37);
    bezierVertex(-47, 38, -49, 23, -51, 1);
    bezierVertex(-50, -26, -42, -33, -31, -34);
    endShape();
    
    beginShape();
    vertex(-30, -17);
    bezierVertex(-14, -20, -13, 21,-27, 20);
    bezierVertex(-42, 21, -38, -18, -30, -17);
    endShape();
    popMatrix();
};

// Leaf graphic - I coded my own so I could do any color
var leaf = function(x, y, xSz, ySz, rot, color){
    pushMatrix();
    translate(x, y);
    rotate(rot);
    scale(xSz, ySz);
    fill(color);
    beginShape();
    vertex(-124, 120);
    bezierVertex(-179, -23, -54, -139, 117, -152);
    bezierVertex(142, -16, 61, 160, -102, 138);
    bezierVertex(-91, 120, 106, -134, -124, 120);
    endShape();
    popMatrix();
};

// Falling leaf constructor/prototype/array
var Leaf = function(x, y, sz){
    this.x = x || random(width);
    this.y = y ||random(-50, -100);
    this.rot = random(360);
    this.xSz = sz || random(0.05, 0.3);
    this.ySz = this.xSz;
    
    this.possibleColors = colors;
    this.color = this.possibleColors[floor(random(this.possibleColors.length))];
    
    this.follow = {trans: 0};
};
Leaf.prototype.draw = function() {
    noStroke();
    leaf(this.follow.x, this.follow.y, this.follow.xSz, this.follow.ySz, this.follow.rot, color(red(this.color), green(this.color), blue(this.color), this.follow.trans));
    
    leaf(this.x, this.y, this.xSz, this.ySz, this.rot, this.color);
    stroke(0, 0, 0);
    strokeWeight(4);
    leaf(this.x + 3, this.y + 3, this.xSz, this.ySz, this.rot, this.color);
    
    this.xSz = sin(this.x + frameCount) * 0.2;
    this.rot += this.xSz * 20;
    this.y += this.ySz * 30;
    
    this.follow.trans /= 1.1;
    if(this.follow.trans < 5){
        this.follow.x = this.x;
        this.follow.y = this.y;
        this.follow.xSz = this.xSz;
        this.follow.ySz = this.ySz;
        this.follow.rot = this.rot;
        this.follow.trans = 255;
    }
};
var Leaves = [];

// Text spacing functions
String.prototype.spaceOut = function(space){
    var arr = this.split("");
    var newString = "";
    
    for(var i = 0; i < arr.length; i++){
        newString += arr[i];
        if(i < arr.length - 1){
            if(arr[i] !== '\n' && arr[i + 1] !== '\n'){
                for(var j = 0; j < (space || 1); j ++){
                    newString += " ";
                }
            }
        }
    }
    
    return newString;
};
var spaceText = function(txt, x, y, space){
    pushMatrix();
    translate(x + textWidth("H") - (textWidth("H") + (space * (txt.length-1)) / 2), y);
    for(var i = 0; i < txt.length; i ++){
        fill(colors[i % colors.length]);
        text(txt[i], 0, 0);
        translate(space, 0);
    }
    popMatrix();
};

// Buttons
var Button = function(txt, x, y, nxt){
    this.txt = txt;
    this.x = x;
    this.y = y;
    this.sz = 22;
    this.nxt = nxt;
    
    this.space = 25;
};
Button.prototype.draw = function() {
    pushMatrix();
    translate(this.x, this.y);
    textSize(this.sz);
    fill(255);
    if(mouseY > this.y - 20 && mouseY < this.y + 20 && mouseX > this.x - ((textWidth("H") / 2) + (this.space * (this.txt.length-1)) / 2) && 
        mouseX < this.x + ((textWidth("H") / 2) + (this.space * (this.txt.length-1)) / 2)){
        mouse.state = 'pointer';
        this.space += (40 - this.space) / 2;
        this.sz += (28 - this.sz) / 2;
        if(mouse.clicked){
            trans.active = true;
            trans.next = this.nxt;
        }
    } else {
        this.space += (25 - this.space) / 2;
        this.sz += (22 - this.sz) / 2;
    }
    spaceText(this.txt, 0, 0, this.space);
    
    popMatrix();
};
var Buttons = {
    about: new Button("ABOUT", 300, 475, "About"),
    challengers: new Button("CHALLENGERS", 300, 525, "Challengers"),
    back: new Button("BACK TO MENU", 300, 550, "Menu")
};

// Menu
var Menu = function(){
    this.y = 800;
    this.y2 = 70;
    this.xSc = 2;
    this.r = 600;
    this.buttonsY = 200;
    this.snapshot = false;
};
Menu.prototype.draw = function() {
    if(keyIsPressed && key.toString() === 'a'){
        this.snapshot = true;
    }
    
    pushMatrix();
    translate(300, 230 + this.y + this.y2);
    scale(1 - this.xSc, 1.0);
    rotate(this.r);
    
    if(this.snapshot){
        translate(0, 70);
        scale(1.2);
        rotate(15);
    }
    
    fill(255, 255, 255, 100);
    stroke(0, 0, 0);
    strokeWeight(1);
    rect(0, 3, 476, 250, 50);
    rect(0, 3, 455, 240, 50);
    fill(255, 255, 255);
    rect(0, 127, 331, 32, 30);
    rect(0, -123, 249, 43, 30);
    title(3, 0);
    textSize(24);
    fill(26, 26, 26);
    text('K H A N T O B E R', 0, -123);
    textSize(15);
    text('31 DAYS OF SMASHING PROGRAMMING', 0, 128);
    popMatrix();
    
    if(!this.snapshot){
        pushMatrix();
        translate(0, this.buttonsY);
        Buttons.about.draw();
        Buttons.challengers.draw();
        popMatrix();
    }
    
    this.y /= 1.1;
    this.xSc /= 1.03;
    this.r /= 1.1;
    
    if(this.y < 5){
        this.y2 /= 1.1;
        this.buttonsY /= 1.1;
    }
};
var menu = new Menu();

draw = function() {
    // Background
    background(255);
    if(frameCount % 5 === 0){
        Leaves.push(new Leaf());
    }
    for(var i = Leaves.length - 1; i >= 0; i --){
        Leaves[i].draw();
        if(Leaves[i].y > 700){
            Leaves.splice(i, 1);
        }
    }
    
    // Draw the scenes
    if(scene === 'Menu'){
        menu.draw();
    }
    if(scene === 'About'){
        fill(46, 46, 46);
        textSize(55);
        text('ABOUT', 300, 70);
        textSize(18);
        text('+ Khantober is a challenge, not a competition. If you accept the challenge of Khantober, you will:\n\n+ Try to make a quality program every week of October.\n\n+ You will be placed on a day of the week (tell me if you have a preference). On that day, you will release your weekly program.\n\n+ You can subscribe to the Featured Programs - I will be picking my favorite Khantober programs and posting them there for all to see!\n\n+ Your name will be put on the Challengers section for all to see!', 50, 50, 500, 500);
        
        Buttons.back.draw();
    }
    if(scene === 'Challengers'){
        textSize(30);
        fill(0);
        text('C H A L L E N G E R S', 300, 53);
        
        textAlign(LEFT, TOP);
        textSize(13);
        pushMatrix();
        translate(challengersX, 0);
        for(var i = 0; i < CHALLENGERS.length; i++){
            pushMatrix();
            fill(colors[i % colors.length]);
            translate(floor(i / 21) * 178, -440 * floor(i / 21));
            text((i + 1) + ' ✦ ' + CHALLENGERS[i], 40, 81 + i * 21);
            popMatrix();
        }
        popMatrix();
        textAlign(CENTER, CENTER);
        
        noStroke();
        if(challengersX > -(floor(CHALLENGERS.length / 21) * 140)){
            rectMode(CORNER);
            fill(0, 0, 0, 20);
            rect(560, 0, 40, 600);
            fill(255);
            textSize(30);
            text('>', 583, 300);
        }
        
        if(challengersX < -5){
            fill(0, 0, 0, 20);
            rect(0, 0, 40, 600);
            fill(255);
            textSize(30);
            text('<', 17, 300);
        }
        
        if(mouseX > 560 && challengersX > -(floor(CHALLENGERS.length / 21) * 140)){
            challengersX -= 5;
        }
        if(mouseX < 40 && challengersX < 0){
            challengersX += 5;
        }
        
        fill(255);
        textSize(20);
        //text('None yet!', 300, 300);
        
        Buttons.back.draw();
    }
    
    // Set cursor
    cursor(mouse.state);
    
    // Run transition if it is active
    if(trans.active){
        trans.run();
    }
    
    // Reset mouse properties
    mouse.clicked = false;
    mouse.state = 'default';
};

// Check for the mouse click
mouseClicked = function(){
    mouse.clicked = true;
};
