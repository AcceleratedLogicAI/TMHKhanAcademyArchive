//version 1.0 

//added walls
//added floor
//added tv stand and tv
//added couch
//added rug
//added table
//added tile
//added refrigerator
//added coutertop
//added sink
//added stove
//added table
//added chairs
//added bed
//added dreser
//added collisions

//version 2.0 

//will add doors,food bar, and water bar!






//to see the collisions, change var showCollisions = 0; to var showCollisions = 1;//

var water = 120;
var food = 120;

var noiseScale = 0.04;
var noiseVal = 0;

var rock = function () {
    background(255, 0, 255);
    for(var y = 0; y < 60; y++) {
        for(var x = 0; x < 60; x++) {
            noiseDetail(8, 0.65);
            noiseVal = noise(
                (x) * noiseScale,
                (y) * noiseScale
            );
            stroke(noiseVal * 190, noiseVal * 190, noiseVal * 190);
            point(x, y);
        }
    }
    return get(0, 0, 60, 60);
};
rock = rock();



var keys = [];
keyPressed = function () {
    keys[keyCode] = true;
};
keyReleased = function () {
    keys[keyCode] = false;
};

var character = function (x, y) {
    this.x = x;
    this.y = y;
};
character.prototype.move = function () {
    if(keyIsPressed) {
        if(keys[87]) {
            this.y -= 1;
        }
        if(keys[83]) {
            this.y += 1;
        }
        if(keys[65]) {
            this.x -= 1;
        }
        if(keys[68]) {
            this.x += 1;
        }
    }

};
var c = new character(200, 200);


var showCollisions = 1;
var collision = function (x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
};
collision.prototype.collide = function () {
    if(c.x + 30 >= this.x & c.x + 30 <= this.x + 1 & c.y + 30 >= this.y + 1 & c.y <= this.y + this.h - 1){
        c.x = this.x - 30;
    }
    if(c.x <= this.x + this.w & c.x >= this.x + this.w - 1 & c.y + 30 >= this.y + 1 & c.y <= this.y + this.h - 1){
        c.x = this.x + this.w;
    }
    if(c.y + 30 >= this.y & c.y + 30 <= this.y + 1 & c.x + 30 >= this.x + 1 & c.x <= this.x + this.w - 1){
        c.y = this.y - 30;
    }
    if(c.y <= this.y + this.h & c.y >= this.y + this.h - 1 & c.x + 30 >= this.x + 1 & c.x <= this.x + this.w - 1){
        c.y = this.y + this.h;
    }
};
collision.prototype.draw = function () {
    stroke(255, 0, 0, 150);
    strokeWeight(4);
    noFill();
    rect(this.x, this.y, this.w, this.h);
};
var col = [
    new collision(164, 185, 55, 69),
    new collision(-7, -6, 18, 460),
    new collision(389, -6, 18, 460),
    new collision(-24, -12, 448, 21),
    new collision(-3, 390, 479, 34),
    new collision(73,184,41,75),
    new collision(11,180,31,86),
    new collision(279,8,56,52),
     new collision(344,9,45,187),
    new collision(209,8,44,157),
        new collision(254,8,22,46),
    new collision(255,240,83,83),
    new collision(370,258,6,43),
     new collision(274,355,43,2),
     new collision(15,13,132,58),
    new collision(12,77,34,51),
    new collision(12,131,70,10),
    new collision(200,9,12,132),
    new collision(126,131,89,11),
    
    
    ];

draw = function() {
    background(255, 169, 94);
    
    c.move();
    
    noStroke();
    
    // Walls
    fill(181, 100, 0);
    rect(-7, -6, 18, 460);
    rect(389, -6, 18, 460);
    rect(-24, -12, 448, 21);
    rect(-3, 390, 479, 34);
    
    // tile
    
    fill(0, 0, 0);
    rect(243,9,146,185);
     fill(219, 117, 0);
    rect(243,9,23,62);
    rect(267,39,23,62);
    rect(243,72,23,62);
    rect(267,102,23,49);
    rect(267,9,23,29);
    rect(291,9,23,62);
    rect(243,135,23,59);
    rect(291,135,23,59);
    rect(291,72,23,62);
    rect(315,39,23,62);
    rect(339,72,23,62);
    rect(315,102,23,49);
    rect(315,9,23,29);
    rect(339,9,23,62);
    rect(339,135,23,59);
    rect(267,152,23,42);
    rect(315,152,23,42);
    rect(363,102,23,49);
    rect(363,9,23,29);
    rect(363,39,23,62);
    rect(339,135,23,59);
    rect(363,152,23,42);
    
    fill(255, 255, 255);
    
    rect(279,11,56,50,12);
    rect(279,11,56,17);
    fill(0, 0, 0);
    ellipse(288,63,3,5);
    
    
    // Table
     fill(181, 100, 0);
    rect(164,185,55,69);
    
    
  
    noStroke();
    
  //tv
    fill(112, 112, 112);
    rect(173,202,31,34);
    fill(0, 0, 0);
    rect(172,204,2,23);
    ellipse(173,231,2,2);
    
    //rug
    fill(255, 0, 0);
    ellipse(92,222,55,96);
    
    //table
   fill(186, 87, 0);
   rect(72,184,41,75);

   fill(201, 0, 0);
   rect(77,197,29,45);
  fill(0, 166, 255);
  rect(11,180,31,86);
  
  fill(0, 138, 184);
 rect(10,180,9,87); 
  rect(16,254,19,13); 
  rect(16,180,19,13); 
  
image(rock,209,9,44,156);
  image(rock,253,9,22,45);
  image(rock,345,8,45,186);
  fill(102, 102, 102);
  rect(215,79,35,48,45);
  fill(179, 179, 179);
  rect(208,100,24,7,45);
  fill(64, 64, 64);
  ellipse(239,105,11,10);
  
  fill(102, 102, 102);
  rect(349,83,42,57);
  fill(64, 64, 64);
  ellipse(361,128,19,19);
    ellipse(361,97,19,19);
  ellipse(379,112,17,17);
  rect(353,110,13,6,34);
    fill(173, 95, 0);
    rect(255,240,83,83);
   
     rect(342,258,35,43);
    rect(273,329,43,29);
    
    rect(11,132,199,9);
    rect(200,8,9,127);
    fill(255, 169, 94);
    rect(80,120,45,45);
    fill(209, 111, 0);
    rect(13,79,32,48);
       //walls//
    rect(200,8,9,127);
    fill(255, 169, 94);
    rect(80,120,45,45);
    fill(209, 111, 0);
    rect(13,79,32,48);
    //bed//
    
    
    rect(138,13,7,59);
    rect(16,13,7,59);
    fill(255, 0, 0);
    rect(63,16,75,51);
    fill(255, 255, 255);
    rect(23,17,40,49);
    fill(222, 222, 222);
    rect(28,22,24,40,7);
    
    
    water -= 0.001;
    food -= 0.001;
    water = constrain(water, 0, 120);
    food = constrain(food, 0, 120);
    
    image(getImage("cute/WoodBlock"),0,-15,400,50);
    text("water", 9, 7, 34, 34);
    text("food",188, 7, 34, 34);
    fill(255, 255, 255);
    
    rect(50, 3, 120, 17);
    rect(230, 3, 120, 17);
        fill(255, 0, 0);
rect(230,3,31,17);
        
rect(50,3,31,17);
    
    fill(0, 0, 0);
    noStroke();
    rect(50, 3, water, 17);
    rect(230, 3, food, 17);
    
    ///Keep everything above this code ^ ^ ^
    noStroke();
    fill(0, 0, 0, 40);
    ellipse(c.x + 15, c.y + 25, 30, 15);
    image(getImage("avatars/aqualine-tree"),c.x - 15, c.y - 35, 60, 65);
    
    for(var a = 0; a < col.length; a++){
        var x = col[a];
        x.collide();
        if(showCollisions){
        x.draw();
        }
    }
    
};
