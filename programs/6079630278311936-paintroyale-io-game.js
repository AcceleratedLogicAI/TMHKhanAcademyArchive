/**
    Created by Washington (c)2024
    
    @About
        Started: September 2023.
        Released: April 16, 2024.
        8k+ lines of code.
        
        Possibly the best 2d battle royale on KA.
        Only BR in which you can build on KA.
    
    @How
        WASD or arrow keys to move.
        Click to use or attack.
        Number keys 1-6 to switch inventory slots.
        R to rotate when building.
        Punch trees to get wood.
        
    @Credits
        -Vortex for loading base
        
        -TheCodingSpeedster,Vortex, Obi Khan Kenobi, KayKayP, J3SS1E, BlueberryPancakez, Artic Fox, Primosaur, aRandomDog213, Ace Rogers, GalaxyRanger, EnderGamer, Vuong Vo, Talia, Tom Ayto, Akshunbrunshun, PugsForever2  
        For the skins.
        
        
    @Subscribe
        Subscribe to be notified when I release a new program!
        https://www.khanacademy.org/computer-programming/i/5031822993702912



**/


smooth();

/** Setup **/

var scene = "load";

var debugin = !true;

var cam = {
    x: 0,
    y: 0,
    follow: function(x,y){
        this.x = lerp(this.x,x-width/2,1);
        this.y = lerp(this.y,y-height/2,1);
    },
    isInView: function(ox,oy,ow,oh){
        return ox + ow > this.x &&
                ox - ow*2 < this.x + width &&
                oy + oh*2 > this.y &&
                oy - oh*2 < this.y + height;
    },
};

var clicked = false;
mouseClicked = function() {
    clicked = true;
};

var keys = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};

var f = createFont("Trebuchet MS");
textFont(f);
textAlign(CENTER,CENTER);

var circcirc = function(x1,y1,s1,x2,y2,s2) {
    var d = dist(x1,y1,x2,y2);
    return d <= s1/2 + s2/2;
};
var rectrect = function(x1,y1,w1,h1,x2,y2,w2,h2) {
    return x1 + w1 > x2 &&
            x1 < x2 + w2 &&
            y1 + h1 > y2 &&
            y1 < y2 + h2;
};

//shop vars
var kiwis = 0;
var stars = 0;
var equiped = 0;
var shopStats = [
    {
        name: "Basic",
        id: 0,
        cost: 0,
        bought: true,
    },
    {
        name: "Avatar",
        id: 3,
        cost: 50,
        bought: false,
    },
    {
        name: "Teddy",
        id: 2,
        cost: 100,
        bought: false,
    },
    {
        name: "Blue Boi",
        id: 23,
        cost: 150,
        bought: false,
    },
    {
        name: "Cyclops",
        id: 22,
        cost: 175,
        bought: false,
    },
    
    {
        name: "Elf Knight",
        id: 6,
        cost: 200,
        bought: false,
    },
    {
        name: "Borealis",
        id: 7,
        cost: 250,
        bought: false,
    },
    {
        name: "Triclops",
        id: 25,
        cost: 275,
        bought: false,
    },
    {
        name: "Blobby",
        id: 24,
        cost: 300,
        bought: false,
    },
    {
        name: "Bug",
        id: 12,
        cost: 325,
        bought: false,
    },
    
    {
        name: "Dice Man",
        id: 19,
        cost: 350,
        bought: false,
    },
    {
        name: "Black Cat",
        id: 9,
        cost: 400,
        bought: false,
    },
    {
        name: "Pumpkin",
        id: 20,
        cost: 450,
        bought: false,
    },
    {
        name: "Typhoon",
        id: 18,
        cost: 475,
        bought: false,
    },
    {
        name: "Elf Princess",
        id: 11,
        cost: 500,
        bought: false,
    },
    
    {
        name: "Pokeball",
        id: 10,
        cost: 550,
        bought: false,
    },
    {
        name: "Spartan",
        id: 14,
        cost: 600,
        bought: false,
    },
    {
        name: "Captain Rex",
        id: 5,
        cost: 650,
        bought: false,
    },
    {
        name: "Blue Tron",
        id: 16,
        cost: 700,
        bought: false,
    },
    {
        name: "Orange Tron",
        id: 17,
        cost: 700,
        bought: false,
    },
    
    {
        name: "Lavender",
        id: 30,
        cost: 700,
        bought: false,
    },
    {
        name: "Aurram the Amber",
        id: 27,
        cost: 700,
        bought: false,
    },
    {
        name: "Death Knight",
        id: 4,
        cost: 800,
        bought: false,
    },
    {
        name: "The Mandalorian",
        id: 8,
        cost: 850,
        bought: false,
    },
    {
        name: "Robot",
        id: 13,
        cost: 900,
        bought: false,
    },
    
    {
        name: "Iron Panther",
        id: 15,
        cost: 1000,
        bought: false,
    },
    {
        name: "Piceratops",
        id: 26,
        cost: 1100,
        bought: false,
    },
    {
        name: "Crypt Keeper",
        id: 28,
        cost: 1200,
        bought: false,
    },
    {
        name: "Ender Knight",
        id: 21,
        cost: 1400,
        bought: false,
    },
    {
        name: "Steve",
        id: 1,
        cost: -1,
        bought: false,
    },
    {
        name: "Creeper",
        id: 29,
        cost: -1,
        bought: false,
    },
];
var current = shopStats[0];

//rewards vars
var questStats = [
    {
        xp: 100,
        amount: 100,
        type: "coins",
        claimed: false,
    },
    {
        xp: 200,
        amount: 150,
        type: "coins",
        claimed: false,
    },
    {
        xp: 300,
        id: 29,
        type: "skin",
        claimed: false,
    },
    {
        xp: 400,
        amount: 200,
        type: "coins",
        claimed: false,
    },
    {
        xp: 500,
        amount: 250,
        type: "coins",
        claimed: false,
    },
    {
        xp: 600,
        id: 1,
        type: "skin",
        claimed: false,
    },
];

var imgs = {
    
    
    skin0: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 54,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 27);
        
            strokeWeight(1);
            stroke(1);
            fill(247, 200, 89);
            
            //head
            ellipse(0,0,50,50);    
            
            popMatrix();
            
        },
        
    },
    skin0Hand: {
        
        //the width and height (including the stroke)
        w: 16,
        h: 16,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(8, 8);
            
            strokeWeight(1);
            stroke(1);
            fill(247, 200, 89);
            
            //hand
            ellipse(0, 0, 15, 15);            
            
            popMatrix();
            
        },
        
    },
    skin1: {
    
        //in the skin you will put its width and height
        w: 60,
        h: 60,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(30, 31);
        
            strokeWeight(1);
            stroke(1);
            fill(247, 200, 89);
            
            //head
            fill(247, 200, 89);
            rect(-25,-25,50,50);
            
            //eyes
            //noStroke();
            fill(255);
            rect(6,0,10,5);
            rect(-16,0,10,5);
            fill(0, 255, 38);
            rect(6,0,5,5);
            rect(-11,0,5,5);
            
            //beard
            fill(128, 103, 46);
            rect(-10,12,20,5);
            rect(-10,12,5,10);
            rect(5,12,5,10);
            
            //helmet
            fill(0, 221, 255);
            beginShape();
            vertex(-28,-30);
            vertex(28,-30);
            vertex(28,5);
            vertex(20,5);
            vertex(20,-7);
            vertex(5,-7);
            vertex(5,5);
            vertex(-5,5);
            vertex(-5,-7);
            vertex(-20,-7);
            vertex(-20,5);
            vertex(-28,5);
            endShape(CLOSE);
            
            popMatrix();
            
        },
        
    },
    skin1Hand: {
        
        //the width and height (including the stroke)
        w: 17,
        h: 42,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(0, 20);
            
            strokeWeight(1);
            stroke(1);
                   
            fill(247, 200, 89);
            rect(0,0,15,20);
            
            
            fill(0, 0, 255);
            rect(0,-20,15,20);            
            
            popMatrix();
            
        },
        
    },
    skin2: {
    
        //in the skin you will put its width and height
        w: 66,
        h: 66,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(33, 33);
        
            strokeWeight(1);
            stroke(0);
            fill(145, 119, 58);
            
            //ears
            ellipse(20,-20,20,20);
            ellipse(-20,-20,20,20);
            
            noStroke();
            fill(176, 137, 92);
            ellipse(17,-17,17,17);
            ellipse(-17,-17,17,17);
            
            //head
            strokeWeight(1);
            stroke(0);
            fill(145, 119, 58);
            ellipse(0,0,50,50);
            
            //mouth
            fill(176, 137, 92);
            ellipse(0,8,20,20);
            
            fill(0);
            ellipse(0,6,7,5);
            
            //eyes
            ellipse(10,-7,5,5);
            ellipse(-10,-7,5,5);
            
            popMatrix();
            
        },
        
    },
    skin2Hand: {
        
        //the width and height (including the stroke)
        w: 17,
        h: 17,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(8, 8);
            
            strokeWeight(1);
            stroke(1);
                   
            //hands
            fill(145, 119, 58);
            ellipse(0,0,15,15);
            ellipse(0,0,15,15);          
            
            popMatrix();
            
        },
        
    },
    skin3: {
        w: 52,
        h: 52,
        
        d: function(){
            pushMatrix();
            translate(26,26);
            
            strokeWeight(1);
            stroke(1);
            fill(247, 200, 89);
            
            //head
            ellipse(0,0,50,50);
            
            //arrow
            fill(39, 199, 207);
            noStroke();
            rect(-7,-23,14,21);
            triangle(-14,-2,14,-2,0,10);
            ellipse(0,-23,14,3);
            
            popMatrix();
        }
    },
    skin4: {
    
        //in the skin you will put its width and height
        w: 52,
        h: 60,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(26, 30);
        
            noStroke();

            //head
            fill(51, 51, 51);
            ellipse(0, 0, 40, 50);
        
            //helmet
            fill(105, 87, 105);
            
            beginShape();
            
            vertex(6, 28);
            vertex(10, 3);
            vertex(18, 1);
            vertex(18, -6);
            vertex(5, -6);
            vertex(2, 8);
            vertex(0, 9);    
            vertex(0, -29);
            vertex(21, -26);
            vertex(25, -20);
            vertex(24, 21);
            
            endShape();
            
            beginShape();
            
            vertex(-6, 28);
            vertex(-10, 3);
            vertex(-18, 1);
            vertex(-18, -6);
            vertex(-5, -6);
            vertex(-2, 8);
            vertex(0, 9);    
            vertex(0, -29);
            vertex(-21, -26);
            vertex(-25, -20);
            vertex(-24, 21);
            
            endShape();
        
            stroke(0, 145, 255);
            strokeWeight(2);
            
            line(-11, -2, -8, -1);
            line(11, -2, 8, -1);
            
            noStroke();
            fill(156, 202, 255, 12);
            
            for (var i = 0; i < 12; i ++) {
                
                ellipse(-9, -2, i, i);
                ellipse(9, -2, i, i);
                
            }  
            
            popMatrix();
            
        },
        
    },
    skin4Hand: {
        
        //the width and height (including the stroke)
        w: 16,
        h: 16,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(8, 8);
            
            noStroke();
            
            fill(51, 51, 51);    
            ellipse(0, 0, 14, 14);          
            
            popMatrix();
            
        },
        
    },
    skin5: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 58,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 27);
            
             strokeWeight(1);
                stroke(1);
                pushMatrix();
                rotate(-53);
                fill(176, 176, 176);
                ellipse(-7,22,27,15);
                popMatrix();
                pushMatrix();
                rotate(53);
                fill(176, 176, 176);
                ellipse(6,22,27,15);
                popMatrix();
                fill(255, 255, 255);
                ellipse(0,0,50,50);
                fill(0, 0, 0);
                stroke(13, 0, 255);
                rect(-3,4,5,20);
                triangle(17,2,2,9,2,4.5);
                triangle(-18,2,-3,9,2,5.0);
               stroke(0, 0, 0);
               fill(0, 0, 0);
                rect(-2,5,2.5,19);
                rect(-2,5,3.7,2);
                   fill(255, 255, 255);
                rect(-3,-27,5,20);
            
                
                
            noFill();
            stroke(0, 36, 237);
            triangle(10,-8,5,-7,4,2);
            stroke(255, 255, 255);
            fill(255, 255, 255);
            rect(4,-12,6,5);
            
            noFill();
            stroke(0, 36, 237);
            triangle(-12,-8,-6,-7,-4,2);
            stroke(255, 255, 255);
            fill(255, 255, 255);
            rect(-13,-12,6,5);
            
            popMatrix();
            
        },
        
    },
    skin6: {
        w: 170,
        h: 130,
        
        d: function() {
            pushMatrix();
            translate(85,65);
            
            stroke(0, 0, 0);
            fill(240,208,145);
        
            //hat
            fill(75,167,63);
            beginShape();
            vertex(-26, -13);
            bezierVertex(-11, -54, 31, -14, 41, -61);
            bezierVertex(82, -36, 41, 45, -22, -12);
            endShape();
            noFill();
            arc(26, -3, 59, 68, -104, -47);
        
            //head
            noStroke();
            fill(240,208,145);
            ellipse(0,0,50,50);
            
            //eyes
            noStroke();
            fill(255, 255, 255);
            arc(-10, 3, 13, 10, 0, 360);
            arc(7, 3, 13, 10, 0, 360);
            fill(0, 0, 0);
            arc(-10, 4, 6, 8, 0, 360);
            arc(7, 4, 6, 8, 0, 360);
            
            //nose
            fill(194, 164, 105);
            triangle(0, 11, -4, 11, -2, 8);
            
            //mouth
            noFill();
            stroke(0, 0, 0);
            arc(-1, 16, 15, 4, -19, 180);
            
            //hair
            fill(252,230,7);
            stroke(207, 177, 67);
            beginShape();
            vertex(-27, -12);
            vertex(-19, -21);
            vertex(-12, -24);
            vertex(-1, -25);
            vertex(13, -22);
            vertex(22, -12);
            vertex(25, 1);
            vertex(29, 27);
            vertex(19, -2);
            vertex(9, -7);
            vertex(-11, 4);
            vertex(-9, -5);
            vertex(-24, 6);
            vertex(-20, 15);
            vertex(-25, 16);
            endShape(CLOSE);
            
            popMatrix();
        }
    },
    skin7: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 54,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 27);
            
            //Body
                strokeWeight(3);
                stroke(0, 242, 255);
                fill(0, 0, 0);
                ellipse(0,0,50,50);
                //Eyes
                
                fill(0, 255, 4);
                
                stroke(30, 0, 255);
                //Left
                ellipse(-10,3,7,7);
                //Right
                ellipse(10,3,7,7);
            
            popMatrix();
            
        },
        
    },
    skin7Hand: {
        
        //the width and height (including the stroke)
        w: 20,
        h: 20,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(10, 10);
            
            strokeWeight(3);
            //Right
                fill(0, 0, 0);
                stroke(255, 0, 0);
                ellipse(0,0,15,15);
                fill(255, 0, 0);
                ellipse(0,0,5,5);         
            
            popMatrix();
            
        },
        
    },
    skin7Handl: {
        
        //the width and height (including the stroke)
        w: 20,
        h: 20,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(10, 10);
            
            strokeWeight(3);
            //Hands
                //Left
                fill(0, 0, 0);
                stroke(26, 255, 0);
                ellipse(0,0,15,15);
                fill(0, 255, 251);
                ellipse(0,0,5,5);      
            
            popMatrix();
            
        },
        
    },
    skin8: {
    
        //in the skin you will put its width and height
        w: 62,
        h: 75,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(31, 35);
            
            strokeWeight(1);
    stroke(1);
    fill(181, 181, 181);
    
    //head
    arc(0, -14, 50, 40, 180, 360);
    beginShape();
        vertex(-5, -34);
        vertex(-3, -36);
        vertex(3, -36);
        vertex(5, -34);
        vertex(5, -17);
        vertex(-5, -17);
        vertex(-5, -34);
    endShape();
    rect(-3, -37, 5, 16);
    beginShape();
    translate(0, 8);
        vertex(-25, -24);
        vertex(-25, 6);
        vertex(-5, 10);
        vertex(-2, 9);
        vertex(2, 9);
        vertex(5, 10);
        vertex(25, 6);
        vertex(25, -24);
    endShape();
    beginShape();
        vertex(-25, -26);
        vertex(-28, -25);
        vertex(-28, -18);
        vertex(-25, -18);
        vertex(-27, -18);
        vertex(-27, -14);
        vertex(-25, -14);
    endShape();
    beginShape();
        vertex(25, -26);
        vertex(28, -25);
        vertex(28, -18);
        vertex(25, -18);
        vertex(27, -18);
        vertex(27, -14);
        vertex(25, -14);
    endShape();
    fill(0, 0, 0);
    rect(-25, -25, 47, 10);
    rect(-5, -15, 8, 23);
    fill(102, 102, 102);
    rect(-25, -15, 17, 20);
    rect(24, -15, -18, 20);
    fill(230, 230, 230);
    beginShape();
        vertex(-25, -25);
        vertex(-25, -15);
        bezierVertex(-25, -15, -10, -10, -5, 10);
        vertex(-2, 9);
        vertex(-4,-14);
        vertex(-23,-18);
        vertex(-23,-23);
        bezierVertex(-23, -23, 0, -22, 23, -23);
        vertex(23, -23);
        vertex(23, -18);
        vertex(4, -14);
        vertex(2, 9);
        vertex(5, 10);
        bezierVertex(5, 10, 10, -10, 25, -15);
        vertex(25, -25);
        bezierVertex(25, -25, 0, -26, -25, -25);
    endShape();
    beginShape();
        vertex(-20, -4);
        bezierVertex(-20, -4, -15, -5, -5, 10);
        vertex(-25, 6);
        vertex(-20, -4);
    endShape();
    beginShape();
        vertex(20, -4);
        bezierVertex(20, -4, 15, -5, 5, 10);
        vertex(25, 6);
        vertex(20, -4);
    endShape();
    fill(179, 179, 179);
    triangle(-25, -15, -25, 6, -20, -4);
    triangle(25, -15, 25, 6, 20, -4);
    
    //effects
    noStroke();
    fill(99, 99, 99, 120);
    beginShape();
        vertex(-5, -40);
        vertex(-8, -35);
        vertex(-8, -26);
        vertex(-5, -26);
    endShape();
            
            popMatrix();
            
        },
        
    },
    skin9: {
    
        //in the skin you will put its width and height
        w: 64,
        h: 64,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(32, 32);
            
            //head
                fill(0, 0, 0);
                noStroke();
                ellipse(0, 0, 50, 50);
                
                //left ear
                noStroke();
                fill(0, 0, 0);
                triangle(-22, -33, -24, -7, -7, -18);
                
                //right ear
                triangle(22, -33, 24, -7, 7, -18);
                
                //outline
                noFill();
                stroke(255, 255, 255);
                strokeWeight(2);
                arc(0, 0, 50, 50, -25, 197);
                line(-24, -7, -22, -33);
                line(-22, -33, -10, -23);
                arc(0, 0, 50, 50, 248, 296);
                line(24, -7, 22, -33);
                line(22, -33, 10, -23);
                
                //eyes
                noStroke();
                fill(242, 255, 0);
                ellipse(10, 0, 10, 10);
                ellipse(-10, 0, 10, 10);
                
                //nose
                fill(250, 190, 225);
                ellipse(0, 5, 9, 8);
                
                //mouth
                stroke(255, 255, 255);
                strokeWeight(2);
                line(0, 12, 5, 17);
                line(0, 12, -5, 17);
            
            popMatrix();
            
        },
        
    },
    skin10: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 54,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 27);
            
                            //head
                noStroke();
                
                
                fill(255, 0, 0);
                ellipse(0,0,50,50);
                
                
                
                fill(255);
                arc(0,0,51,51,0,179);
                
                fill(0, 0, 0);
                rect(-26,-3,52,7,50);
                
                fill(0, 0, 0);
                ellipse(0,0,20,20);
                fill(242, 242, 242);
                ellipse(0,0,10,10);
            
            popMatrix();
            
        },
        
    },
    skin10Hand: {
        
        //the width and height (including the stroke)
        w: 16,
        h: 16,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(8, 8);
            
             //hands
            fill(255, 0, 0);
            ellipse(0,0,15,15);
            
                
            fill(242, 242, 242);
            arc(0,0,16,16,0,180);
                
                
            fill(0, 0, 0);
            rect(0-8,0-2,16,4,22);
            ellipse(0,0,10,10);
                
                
            fill(242, 242, 242);
            ellipse(0,0,5,5);
                      
            
            popMatrix();
            
        },
        
    },
    skin11: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 54,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 27);
            
            stroke(0, 0, 0);
                fill(240,208,145);
            
            
            
                //head
                noStroke();
                fill(245, 220, 174);
                ellipse(0,0,50,50);
                
                //eyes
                noStroke();
                fill(255, 255, 255);
                arc(-10, 3, 13, 10, 0, 360);
                arc(7, 3, 13, 10, 0, 360);
                fill(0, 0, 0);
                arc(-10, 4, 6, 8, 0, 360);
                arc(7, 4, 6, 8, 0, 360);
                noFill();
                stroke(0, 0, 0);
                arc(7, 3, 13, 9, 180, 360);
                arc(-10, 3, 13, 9, 180, 360);
                arc(14, 2, 5, 2, -18, 99);
                arc(13, 0, 5, 2, -18, 99);
                arc(-18, 2, 5, 2, 71, 183);
                arc(-17, 0, 5, 2, 71, 183);
                
                //nose
                noStroke();
                fill(194, 164, 105);
                triangle(1, 11, -3, 11, -1, 8);
                
                //mouth
                noFill();
                stroke(0, 0, 0);
                arc(-1, 16, 11, 4, 0, 180);
                
                //ears
                stroke(194, 164, 105);
                fill(245, 220, 174);
                triangle(-34, -11, -30, 2, -24, -3);
                triangle(29, -11, 25, 2, 19, -3);
                
                //hair
                fill(227, 215, 109);
                stroke(214, 195, 124);
                beginShape();
                vertex(-27, -12);
                vertex(-19, -21);
                vertex(-12, -24);
                vertex(-1, -25);
                vertex(13, -22);
                vertex(22, -12);
                vertex(25, 1);
                vertex(29, 21);
                vertex(18, 21);
                vertex(18, -1);
                vertex(16, -4);
                vertex(14, -6);
                vertex(4, -13);
                vertex(-3, -14);
                vertex(-15, -10);
                vertex(-21, -2);
                vertex(-20, 20);
                vertex(-29, 21);
                vertex(-30, -1);
                vertex(-27, -12);
                endShape(CLOSE);
                line(-2, -25, -3, -14);
                
                //crown
                fill(232, 202, 49);
                stroke(143, 124, 30);
                beginShape();
                vertex(-25, -14);
                vertex(-23, -19);
                vertex(-18, -16);
                vertex(-17, -12);
                vertex(-21, -15);
                vertex(-25, -10);
                vertex(-25, -14);
                endShape();
                fill(201, 152, 47);
                beginShape();
                vertex(-20, -9);
                vertex(-21, -14);
                vertex(-16, -11);
                vertex(-20, -9);
                endShape();
                //nextChain
                fill(232, 202, 49);
                beginShape();
                vertex(-17, -12);
                vertex(-15, -17);
                vertex(-10, -14);
                vertex(-9, -10);
                vertex(-13, -13);
                vertex(-17, -8);
                vertex(-17, -12);
                endShape();
                fill(201, 152, 47);
                beginShape();
                vertex(-12, -7);
                vertex(-13, -12);
                vertex(-8, -9);
                vertex(-12, -7);
                endShape();
                //nextChain
                fill(232, 202, 49);
                beginShape();
                vertex(21, -14);
                vertex(19, -19);
                vertex(14, -16);
                vertex(13, -12);
                vertex(17, -15);
                vertex(21, -10);
                vertex(21, -14);
                endShape();
                fill(201, 152, 47);
                beginShape();
                vertex(16, -9);
                vertex(17, -14);
                vertex(12, -11);
                vertex(16, -9);
                endShape();
                //nextChain
                fill(232, 202, 49);
                beginShape();
                vertex(13, -12);
                vertex(11, -17);
                vertex(6, -14);
                vertex(5, -10);
                vertex(9, -13);
                vertex(13, -8);
                vertex(13, -12);
                endShape();
                fill(201, 152, 47);
                beginShape();
                vertex(8, -7);
                vertex(9, -12);
                vertex(4, -9);
                vertex(8, -7);
                endShape();
                //Jewel
                fill(232, 202, 49);
                quad(-9, -11, -2, -18, 5, -11, -2, -3);
                fill(237, 19, 110);
                quad(-6, -11, -2, -15, 2, -11, -2, -6);
            
            popMatrix();
            
        },
        
    },
    skin12: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 54,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 27);
            
            //Bug skin, by anneliese
                strokeWeight(1);
                stroke(1);
                fill(199, 134, 69);
                //head
                ellipse(0,0,50,50);
                //eyes
                fill(0, 0, 0);
                ellipse(15, 0, 10, 20);
                ellipse(-15, 0, 10, 20);
                
                //antennae
                line(-10, -20, -20, -31);
                line(-30, -27, -20, -31);
                line(10, -20, 20, -31);
                line(30, -27, 20, -31);
                //jaws
                noFill();
                stroke(122, 41, 0);
                strokeWeight(2);
                arc(-5, 21, 10, 20, 90, 212);
                arc(5, 21, 10, 20, 325, 447);
                strokeWeight(1);
            
            popMatrix();
            
        },
        
    },
    skin13: {
        w: 54,
        h: 66,
        
        
        d: function(){
            pushMatrix();
            translate(27,33);
            
            strokeWeight(1);
                stroke(1);
                //head
                fill(200, 200, 200);
                fill(247, 200, 89);
                arc(0, 0, 50, 50, 60, 120);
                noStroke();
                rect(-15, -10, 30, 30);
                strokeWeight(1);
                stroke(1);
                fill(222, 222, 222);
                beginShape();
                vertex(-8, 30);
                vertex(-15, 20);
                vertex(-21, 10);
                vertex(-21, -10);
                vertex(-15, -25);
                vertex(-5, -30);
                vertex(5, -30);
                vertex(15, -25);
                vertex(21, -10);
                vertex(21, 10);
                vertex(15, 20);
                vertex(8, 30);
                vertex(8, 0);
                vertex(10, 0);
                vertex(13, -3);
                vertex(13, -9);
                vertex(3, -3);
                vertex(0, 5);
                vertex(-3, -3);
                vertex(-13, -9);
                vertex(-13, -3);
                vertex(-10, 0);
                vertex(-8, 0);
                endShape(CLOSE);
            
            popMatrix();
        },
    },
    skin13Hand: {
        
        //the width and height (including the stroke)
        w: 24,
        h: 40,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(12, 20);
            
            stroke(0);
            strokeWeight(1);
            //hands
                fill(166, 159, 166);
                quad(0 + 2, 0 + 5, 0 - 5, 0 + 5, 0 - 10, 0 - 13, 0 + 5, 0 - 20);
                line(0 - 2.5, 0 - 8, 0 + 3, 0 - 5);
                line(0 - 2.5, 0 - 8, 0 - 7, 0 - 3);
                fill(201, 193, 201);
                beginShape();
                vertex(0, 0 + 5);
                vertex(0 + 7, 0 + 2);
                vertex(0 + 2, 0 - 3);
                vertex(0 - 5.5, 0 - 0.5);
                endShape(CLOSE);
                beginShape();
                vertex(0 - 5.5 , 0 - 0.5);
                vertex(0 - 7, 0 + 7);
                vertex(0 - 3.5, 0 + 8.5);
                vertex(0 + 2, 0 - 3);
                endShape(CLOSE);
                beginShape();
                vertex(0 + 7, 0 + 1.5);
                vertex(0 - 7, 0 + 7);
                vertex(0 - 5, 0 + 11);
                vertex(0 + 6, 0 + 8);
                endShape(CLOSE);
                fill(237, 237, 237);
                ellipse(0, 0 + 5, 5, 5);         
            
            popMatrix();
            
        },
        
    },
    skin13Handl: {
        
        //the width and height (including the stroke)
        w: 24,
        h: 40,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(12, 20);
            stroke(0);
            strokeWeight(1);
            
            fill(166, 159, 166);
                quad(0 - 2, 0 + 5, 0 + 5, 0 + 5, 0 + 10, 0 - 13, 0 - 5, 0 - 20);
                line(0 + 2.5, 0 - 8, 0 - 3, 0 - 5);
                line(0 + 2.5, 0 - 8, 0 + 7, 0 - 3);
                fill(201, 193, 201);
                beginShape();
                vertex(0, 0 + 5);
                vertex(0 - 7, 0 + 2);
                vertex(0 - 2, 0 - 3);
                vertex(0 + 5.5, 0 - 0.5);
                endShape(CLOSE);
                beginShape();
                vertex(0 + 5.5 , 0 - 0.5);
                vertex(0 + 7, 0 + 7);
                vertex(0 + 3.5, 0 + 8.5);
                vertex(0 - 2, 0 - 3);
                endShape(CLOSE);
                beginShape();
                vertex(0 - 7, 0 + 1.5);
                vertex(0 + 7, 0 + 7);
                vertex(0 + 5, 0 + 11);
                vertex(0 - 6, 0 + 8);
                endShape(CLOSE);
                fill(237, 237, 237);
                ellipse(0, 0 + 5, 5, 5);         
            
            popMatrix();
            
        },
        
    },
    skin15: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 54,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 27);
            
            strokeWeight(1);
                stroke(1);
                fill(247, 200, 89);
                // Head
                ellipse(0, 0, 50, 50);
                
                
                fill(255);
                // Left eye
                pushMatrix();
                    translate(-11, 6);
                    rotate(25);
                    
                    ellipse(0, 0, 7, 3);
                    
                popMatrix();
                
                // Right eye
                pushMatrix();
                    translate(11, 6);
                    rotate(-25);
                    
                    ellipse(0, 0, 7, 3);
                    
                popMatrix();
                
                // Black parts of eye
                noStroke();
                fill(0);
                ellipse(-11, 6, 1.5, 4); // Left inner eye
                ellipse(11, 6, 1.5, 4); // Right inner eye
                
                // Mouth
                stroke(0);
                strokeWeight(1);
                beginShape();
                vertex(-6, 17);
                vertex(-3, 16);
                vertex(0, 17);
                vertex(3, 16);
                vertex(6, 17);
                endShape();
                
                // Helm
                fill(50, 70, 70);
                stroke(0);
                strokeWeight(1);
                beginShape();
                vertex(-4, 7);
                vertex(-8, -3);
                vertex(-17, 0);
                vertex(-17, 8);
                vertex(-10, 16);
                vertex(-10, 25);
                vertex(-22, 15);
                vertex(-26, 0);
                vertex(-26, -29);
                vertex(-16, -22);
                vertex(0, -26);
                vertex(16, -22);
                vertex(26, -29);
                vertex(26, 0);
                vertex(22, 15);
                vertex(10, 25);
                vertex(10, 16);
                vertex(17, 8);
                vertex(17, 0);
                vertex(8, -3);
                vertex(4, 7);
                endShape(CLOSE);
                
                noFill();
                
                // Panther left side of head
                beginShape();
                vertex(-8.2, -3.4);
                vertex(-15, -8);
                vertex(-16, -22);
                endShape();
                
                // Panther right side of head
                beginShape();
                vertex(8.2, -3.4);
                vertex(15, -8);
                vertex(16, -22);
                endShape();
                
                // Left eye
                stroke(30, 50, 50);
                strokeWeight(1);
                triangle(-12, -10, -12.5, -15, -7, -7);
                
                // Right eye
                triangle(12, -10, 12.5, -15, 7, -7);
                
                // Left ear
                triangle(-24, -19, -24, -25, -18, -21);
                
                // Right ear
                triangle(24, -19, 24, -25, 18, -21);
                
                // Design on head
                beginShape();
                vertex(-12, -23);
                vertex(-4, -8);
                vertex(-4, -5);
                vertex(-7, -2);
                endShape();
                
                beginShape();
                vertex(12, -23);
                vertex(4, -8);
                vertex(4, -5);
                vertex(7, -2);
                endShape();
                
                line(0, -10, -8, -24);
                line(0, -10, 8, -24);
                
                // Design on left cheek guard
                line(-12, 16, -12, 21);
                line(-21, 13, -12, 21);
                
                beginShape();
                vertex(-24, -16);
                vertex(-24, 0);
                vertex(-21, 10);
                vertex(-14, 16);
                endShape();
                
                beginShape();
                vertex(-21, -17);
                vertex(-21.5, 0);
                vertex(-19, 7);
                endShape();
                
                // Design on right cheek guard
                line(12, 16, 12, 21);
                line(21, 13, 12, 21);
                
                beginShape();
                vertex(24, -16);
                vertex(24, 0);
                vertex(21, 10);
                vertex(14, 16);
                endShape();
                
                beginShape();
                vertex(21, -17);
                vertex(21.5, 0);
                vertex(19, 7);
                endShape();
                
                line(0, 3, 0, 6);
                
                // Nose
                noStroke();
                fill(30, 50, 50);
                triangle(-3, 0, 0, 3, 3, 0);
            
            popMatrix();
            
        },
        
    },
    skin15Hand: {
        
        //the width and height (including the stroke)
        w: 16,
        h: 16,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(8, 8);
            
            // Hands
                stroke(0);
                strokeWeight(1);
                fill(247, 200, 89);
                ellipse(0, 0, 15, 15);
                
                
                // Gloves
                noStroke();
                fill(50, 70, 70);
                arc(0, 0, 14.2, 14.2, -179, 0); // Right
                
                
                
                
                // Right glove design
                beginShape();
                vertex(0 - 3, 0 - 6);
                vertex(0 - 2, 0 - 4);
                vertex(0 + 2, 0 - 4);
                vertex(0 + 3, 0 - 6);
                endShape();
                
                noStroke();
                fill(170);
                
                
                // Right claws
                for (var i = 0; i < 3; i++) {
                    
                    arc(0 - 4 + i * 4, 0, 3, 5, -179, 0);
                    triangle(0 - 5.5 + i * 4, 0, 0 - 4 + i * 4, 0 + 5, 0 - 2.5 + i * 4, 0);
                    
                }         
            
            popMatrix();
            
        },
        
    },
    skin16: {
    
        //in the skin you will put its width and height
        w: 60,
        h: 60,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(30, 30);
            
            //disc
                noStroke();
                fill(30, 30, 30);
                ellipse(-20,-25.5,10,10);
                rect(-20,-31,40,10);
                ellipse(20,-25.5,10,10);
                
                stroke(0, 208, 255);
                strokeWeight(4);
                line(-23, -25.5, 23, -25.5);
                
                //head
                noStroke();
                fill(50, 50, 50);
                ellipse(0,0,50,50);
                
                noFill();
                stroke(0, 208, 255);
                strokeWeight(1);
                arc(-23, 0, 10, 15,-90,90);
                arc(23, 0, 10, 15,90,270);
                beginShape();
                vertex(-7,-25);
                vertex(0,-26);
                vertex(7,-25);
                vertex(13,-4);
                vertex(13,0);
                vertex(12,2);
                vertex(0,12);
                vertex(-12,2);
                vertex(-13,0);
                vertex(-13,-4);
                endShape(CLOSE);
                
                
                
                //eyes
                stroke(0, 208, 255);
                strokeWeight(4);
                line(-14, 10, -6, 14);
                line(14, 10, 6, 14);
            
            popMatrix();
            
        },
        
    },
    skin16Hand: {
        
        //the width and height (including the stroke)
        w: 20,
        h: 20,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(10, 10);
            
            //hands
                noStroke();
                fill(30, 30, 30);
                ellipse(0,0,20,20);
                ellipse(0,0,20,20);
                
                stroke(0, 208, 255);
                strokeWeight(2);
                arc(0, 0, 16, 16,180,330);
                arc(0, 0, 16, 16,200,360);         
            
            popMatrix();
            
        },
        
    },
    skin17: {
    
        //in the skin you will put its width and height
        w: 60,
        h: 60,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(30, 30);
            
            //disc
                noStroke();
                fill(30, 30, 30);
                ellipse(-20,-25.5,10,10);
                rect(-20,-31,40,10);
                ellipse(20,-25.5,10,10);
                
                stroke(255, 115, 0);
                strokeWeight(4);
                line(-23, -25.5, 23, -25.5);
                
                //head
                noStroke();
                fill(50, 50, 50);
                ellipse(0,0,50,50);
                
                noFill();
                stroke(255, 115, 0);
                strokeWeight(1);
                arc(-23, 0, 10, 15,-90,90);
                arc(23, 0, 10, 15,90,270);
                beginShape();
                vertex(-7,-25);
                vertex(0,-26);
                vertex(7,-25);
                vertex(13,-4);
                vertex(13,0);
                vertex(12,2);
                vertex(0,12);
                vertex(-12,2);
                vertex(-13,0);
                vertex(-13,-4);
                endShape(CLOSE);
                
                //eyes
                stroke(255, 115, 0);
                strokeWeight(4);
                line(-14, 10, -6, 14);
                line(14, 10, 6, 14);
            
            popMatrix();
            
        },
        
    },
    skin17Hand: {
        
        //the width and height (including the stroke)
        w: 20,
        h: 20,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(10, 10);
            
            //hands
                noStroke();
                fill(30, 30, 30);
                ellipse(0,0,20,20);
                ellipse(0,0,20,20);
                
                stroke(255, 115, 0);
                strokeWeight(2);
                arc(0, 0, 16, 16,180,330);
                arc(0, 0, 16, 16,200,360);       
            
            popMatrix();
            
        },
        
    },
    skin18: {
    
        //in the skin you will put its width and height
        w: 70,
        h: 80,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(35, 40);
            
            pushStyle();
                stroke(0);
                strokeWeight(1);
                fill(0);
            
                //Character
                
            
                //Head
                
                
                rectMode(CENTER);
                ellipse(0,0,50,50);
                    
                
                
                
                
                //Barrel
                
                rect(-33,5,7,15);
                
                
                
                
                //Tanks
                
                stroke(28, 28, 28);
                fill(0);
                ellipse(12,-25,25,25);
                ellipse(-12,-25,25,25);
                
                
                //Pipe
                
                noFill();
                stroke(0);
                strokeWeight(5);
                arc(0,0,65,65,175,225);
                
            
                
                popStyle();
            
            popMatrix();
            
        },
        
    },
    skin19: {
    
        //in the skin you will put its width and height
        w: 70,
        h: 70,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(35, 35);
            
            //Head
            noStroke();
            fill(214,214, 214);
            rect(-30,-30,60,60,30);
            fill(255, 0, 0);
            stroke(0, 0, 0);
            strokeWeight(2);
            ellipse(12,12,15,15);
            stroke(255, 0, 0);
            fill(0, 0, 0);
            ellipse(-12,-12,15,15);
            strokeWeight(2);
            stroke(255, 0, 0);
            noFill();
            
            arc(-10,5,20,25,56,181);
            
            popMatrix();
            
        },
        
    },
    skin19Hand: {
        
        //the width and height (including the stroke)
        w: 24,
        h: 24,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(12, 12);
            
            strokeWeight(2);
            stroke(255, 0, 0);
            fill(214,214, 214);
            rect(-10,-10,20,20,25);
            noStroke();
            fill(0, 0, 0);
            ellipse(-4,-4,5,5);
            fill(255, 0, 0);
            ellipse(4,4,5,5);         
            
            popMatrix();
            
        },
        
    },
    skin19Handl: {
        
        //the width and height (including the stroke)
        w: 24,
        h: 24,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(12, 12);
            
            strokeWeight(2);
            stroke(0, 0, 0);
            fill(214,214,214);
            rect(-10,-10,20,20,25);
            noStroke();
            fill(255, 0, 0);
            fill(0, 0, 0);
            ellipse(-4,-4,5,5);
            fill(255, 0, 0);
            ellipse(4,-4,5,5);
            fill(0, 0, 0);
            ellipse(4,4,5,5);
            fill(255, 0, 0);
            ellipse(-4,4,5,5);         
            
            popMatrix();
            
        },
        
    },
    skin20: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 54,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 27);
        
            strokeWeight(2);
                stroke(128, 94, 60);
                fill(255, 162, 0);
                //head
                ellipse(0,0,50,50);
                //lines
                stroke(204, 126, 47);
                line(0, 0, 25, 0);
                line(0, 0, 2, 25);
                line(0, 0, 2, -25);
                line(0, 0, -24, 3);
                line(0, 0, -23, -10);
                //eyes
                fill(0, 0, 0);
                triangle(-9, 13, -4, 22, -16, 21);
                triangle(9, 13, 4, 22, 16, 21);
                
            
                //stem
                fill(43, 158, 58);
                stroke(1);
                strokeWeight(1);
                ellipse(0, -3, 10, 9);
                ellipse(0, -5, 10, 7);
            
            popMatrix();
            
        },
        
    },
    skin22: {
    
        //in the skin you will put its width and height
        w: 66,
        h: 66,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(33, 33);
        
            noStroke();
            fill(207, 0, 0);
                //head
                ellipse(0,0,50,50);
                fill(255, 255, 255);
                ellipse(0,-5,30,30);
                fill(0, 0, 0);
                triangle(-13,-16,15,-16,-13,-26);
                ellipse(0,0,10,10);
                arc(0,18,20,10,180,360); 
            
            popMatrix();
            
        },
        
    },
    skin23: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 54,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 27);
        
            noStroke();
            fill(89, 238, 255);
            //head
            ellipse(0,0,50,50);
            fill(0, 221, 255);
            ellipse(0,-2,40,40);
            fill(255, 255, 255);
            ellipse(-8,0,10,10);
            ellipse(8,0,10,10);
            fill(0, 0, 0);
            ellipse(-8,0,5,5);
            ellipse(8,0,5,5);
            
            popMatrix();
            
        },
        
    },
    skin24: {
    
        //in the skin you will put its width and height
        w: 66,
        h: 66,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(33, 33);
        
            noStroke();
            //head
            fill(0, 255, 30);
            ellipse(-2,-10,20,30);
            ellipse(10,-5,20,16);
            ellipse(2,8,30,20);
            ellipse(-17,1,16,20);
            fill(89, 255, 136,100);
            ellipse(-2,-16,0+30,0+40);
            ellipse(20,-5,0+30,0+26);
            ellipse(2,13,0+40,0+30);
            ellipse(-22,1,0+20,0+30);
            fill(209, 255, 214);
            ellipse(-8,-5,10,10);
            ellipse(8,0,10,10);
            fill(0, 0, 0);
            ellipse(-8,-5,5,5);
            ellipse(8,0,5,5);
            
            popMatrix();
            
        },
        
    },
    skin25: {
    
        //in the skin you will put its width and height
        w: 54,
        h: 76,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(27, 38);
        
            fill(234, 255, 0);
            //head
            ellipse(0,0,50,50);
            ellipse(0,-2,40,40);
            fill(255, 255, 255);
            ellipse(-8,0,10,10);
            ellipse(8,0,10,10);
            ellipse(0,-10,10,10);
            fill(0, 0, 0);
            ellipse(-8,0,5,5);
            ellipse(8,0,5,5);
            ellipse(0,-9,5,5);
            stroke(255, 166, 0);
            line(-5,12,5,12);
            noStroke();  
            //antenna
            fill(255,255,0);
            pushMatrix();
            translate(11,-16);
            rotate(25);
            rect(0,-1,4,-13);
            ellipse(2,-16,10,4);
            popMatrix();
            pushMatrix();
            translate(-11,-16);
            rotate(-25);
            rect(0,-1,4,-13);
            ellipse(2,-16,10,4);
            popMatrix();
            
            popMatrix();
            
        },
        
    },
    skin26: {
    
        //in the skin you will put its width and height
        w: 170,
        h: 150,
        
        //the function for the graphic
        d: function() {
            
            
            pushMatrix();
            translate(85, 75);
        
            //wings {
    
    //Left Wing
    //{
    //Position Left Wing
    pushMatrix();
    translate(-138, -109);
    scale(0.55, 0.5);
    noStroke();
    
    //Wing Outlne {
    pushMatrix();
    beginShape();
    strokeWeight(1);
    stroke(1);
    vertex(101,181);
    fill(181, 0, 0);
    bezierVertex(115,189,118,190,133,192);
    bezierVertex(140,196,147,200,153,206);
    bezierVertex(155,210,157,212,158,213);
    bezierVertex(160,213,161,211,166,210);
    bezierVertex(172,210,178,210,186,213);
    bezierVertex(188,215,191,216,196,212);
    bezierVertex(200,210,203,208,209,206);
    bezierVertex(212,202,214,198,215,195);
    bezierVertex(215,191,218,188,218,184);
    bezierVertex(215,184,208,184,202,183);
    endShape();
    //}
    
    //Smoothener {   
    pushMatrix();
    noStroke();
    fill(181, 0, 0);
    ellipse(146, 183, 60, 15.4);
    rotate(13);
    stroke(181, 0, 0);
    strokeWeight(2);
    line(217, 139, 196, 136);
    popMatrix();
    //}
    
    //Wing Edge {
    fill(224, 0, 0);
    beginShape();
    stroke(1);
    vertex(101,187);
    bezierVertex(109,187,112,181,127,178);
    bezierVertex(137,176,151,176,160,176);
    bezierVertex(169,178,180,183,190,186);
    bezierVertex(219,195,198,180,207,186);
    bezierVertex(197,182,187,178,180,176);
    bezierVertex(170,172,164,170,153,169);
    bezierVertex(144,169,135,170,126,171);
    bezierVertex(120,173,112,176,103,181);
    bezierVertex(101,183,101,185,101,185);
    endShape();
    popMatrix();
    //}
    
    //Wing Shadowing {
    pushMatrix();
    beginShape();
    fill(122, 0, 0);
    vertex(192,216);
    bezierVertex(192,216,197,211,202,208);
    bezierVertex(208,206,211,203,213,197);
    bezierVertex(213,192,205,191,195,189);
    bezierVertex(184,184,190,191,190,196);
    bezierVertex(191,203,190,208,190,211);
    bezierVertex(188,213,184,207,179,206);
    bezierVertex(172,206,166,206,166,199);
    bezierVertex(166,195,163,199,160,205);
    bezierVertex(158,209,157,211,158,212);
    bezierVertex(161,213,162,211,174,211);
    bezierVertex(181,213,187,215,191,216);
    endShape();
    popMatrix();
    strokeWeight(2);
    rotate(27);
    stroke(181, 0, 0);
    rect(268, 70, 12, 1, 10);
    popMatrix();
    //}
    //}
    
    //Right Wing
    //{
    //Position Right Wing
    pushMatrix();
    translate(138, -109);
    scale(-0.55, 0.5);
    noStroke();
    
    //Wing Outlne
    //{
    pushMatrix();
    beginShape();
    strokeWeight(1);
    stroke(1);
    vertex(101,181);
    fill(181, 0, 0);
    bezierVertex(115,189,118,190,133,192);
    bezierVertex(140,196,147,200,153,206);
    bezierVertex(155,210,157,212,158,213);
    bezierVertex(160,213,161,211,166,210);
    bezierVertex(172,210,178,210,186,213);
    bezierVertex(188,215,191,216,196,212);
    bezierVertex(200,210,203,208,209,206);
    bezierVertex(212,202,214,198,215,195);
    bezierVertex(215,191,218,188,218,184);
    bezierVertex(215,184,208,184,202,183);
    endShape();
    
    //Smoothener {   
    pushMatrix();
    noStroke();
    fill(181, 0, 0);
    ellipse(146, 183, 60, 15.4);
    rotate(13);
    stroke(181, 0, 0);
    strokeWeight(2);
    line(217, 139, 196, 136);
    popMatrix();
    //}
    
    //Wing Edge {
    fill(224, 0, 0);
    beginShape();
    stroke(1);
    vertex(101,187);
    bezierVertex(109,187,112,181,127,178);
    bezierVertex(137,176,151,176,160,176);
    bezierVertex(169,178,180,183,190,186);
    bezierVertex(219,195,198,180,207,186);
    bezierVertex(197,182,187,178,180,176);
    bezierVertex(170,172,164,170,153,169);
    bezierVertex(144,169,135,170,126,171);
    bezierVertex(120,173,112,176,103,181);
    bezierVertex(101,183,101,185,101,185);
    endShape();
    popMatrix();
    //}
    
    //Wing Shadowing {
    pushMatrix();
    beginShape();
    fill(122, 0, 0);
    vertex(192,216);
    bezierVertex(192,216,197,211,202,208);
    bezierVertex(208,206,211,203,213,197);
    bezierVertex(213,192,205,191,195,189);
    bezierVertex(184,184,190,191,190,196);
    bezierVertex(191,203,190,208,190,211);
    bezierVertex(188,213,184,207,179,206);
    bezierVertex(172,206,166,206,166,199);
    bezierVertex(166,195,163,199,160,205);
    bezierVertex(158,209,157,211,158,212);
    bezierVertex(161,213,162,211,174,211);
    bezierVertex(181,213,187,215,191,216);
    endShape();
    popMatrix();
    strokeWeight(2);
    rotate(27);
    stroke(181, 0, 0);
    rect(268, 70, 12, 1, 10);
    popMatrix();
    //}
    //}
    
    //}
    
    //}
    
            //Tail {
    pushMatrix();
    strokeWeight(2);
    translate(-23,-148);
    scale(0.4);
    fill(217, 0, 0);
    stroke(0, 0, 0);
    beginShape();
    vertex(22,316);
    bezierVertex(22,316,41,275,54,167);
    bezierVertex(54,167,71,262,91,311);
    endShape();
    noStroke();
    fill(184, 0, 0);
    quad(79, 277, 89, 310, 25, 310, 35, 277);
    arc(57, 278, 43, 44, -180, 0);
    popMatrix();
    //}

            //Skin {
    stroke(1);
    strokeWeight(1);
    fill(245, 71, 71);
    //}
    
            //head {
    ellipse(0,0,50,50);
    //}
    
            //Mask {
    //Mask Settings
    translate(0, 15);
    scale(1);
    
    //Crest {
    //Crest Settings
    pushMatrix();
    stroke(0);
    translate(-79, -72);
    scale(0.4);
    
    //Center Crest {
    pushMatrix();
    noStroke();
    
    stroke(0, 0, 0);
    strokeWeight(3);
    ellipse(197, 121, 109, 100);
    popMatrix();
    //}
    
    //Right Crest {
    pushMatrix();
    translate(-64, 18);
    fill(227, 63, 63);
    scale(2.5);
    beginShape();
    vertex(111,34);
    vertex(128,11);
    vertex(135,11);
    vertex(130,32);
    vertex(141,34);
    vertex(143,39);
    vertex(142,42);
    vertex(133,50);
    vertex(135,55);
    vertex(140,60);
    vertex(140,63);
    vertex(140,66);
    vertex(134,66);
    endShape();
    popMatrix(); //}
    
    //Left Crest {
    pushMatrix();
    translate(459, 18);
    fill(227, 63, 63);
    scale(-2.5, 2.5);
    beginShape();
    vertex(111,34);
    vertex(128,11);
    vertex(135,11);
    vertex(130,32);
    vertex(141,34);
    vertex(143,39);
    vertex(142,42);
    vertex(133,50);
    vertex(135,55);
    vertex(140,60);
    vertex(140,63);
    vertex(140,66);
    vertex(134,66);
    endShape();
    popMatrix();
    //}
    
    //Crest Detailing {
        stroke(0);
        strokeWeight(3);
        triangle(196, 7, 227, 83, 168, 83);
        
        noStroke();
        ellipse(197, 87, 72, 23);
        
        stroke(227, 63, 63);
        strokeWeight(5);
        line(126, 179, 143, 162);
        line(270, 179, 253, 162);
        
        stroke(0);
        strokeWeight(2);
        line(125, 183, 147, 162);
        line(270, 183, 248, 162);
    //}

    popMatrix();
    //}
    
    //Mask Head {
    //Mask Head Settings
    pushMatrix();
    translate(115, 230);
    scale(1.0);
    
    //Outline and Coloring //{
    pushMatrix(); 
    translate(-115, -231);
    strokeWeight(1);
    stroke(0, 0, 0);
    fill(245, 71, 71);
    ellipse(0, -12, 48, 48);
    rect(-19, -11, 37, 22);
    ellipse(0, 16, 40, 26);
    noStroke();
    pushMatrix();
    fill(245, 71, 71);
    arc(0, -12, 50, 50, -198, 19);
    triangle(-0.5, -61, -10, -35, 10, -35);
    //Top Right {
    pushMatrix();
    beginShape();
    stroke(245, 71, 71);
    line(24, -50, 12, -32);
    line(24, -50, 26, -50);
    line(27, -50, 19, -23);
    line(21, -25, 13, -33);
    strokeWeight(4);
    line(25, -48, 15, -32);
    strokeWeight(5);
    line(23, -43, 18, -28);
    endShape();
    popMatrix();
    //}
    //Top Left {
    pushMatrix();
    scale(-1, 1);
    beginShape();
    stroke(245, 71, 71);
    line(24, -50, 12, -32);
    line(24, -50, 26, -50);
    line(27, -50, 19, -23);
    line(21, -25, 13, -33);
    strokeWeight(4);
    line(25, -48, 15, -32);
    strokeWeight(5);
    line(23, -43, 18, -28);
    endShape();
    popMatrix();
    //}
    //Center Right {
    pushMatrix();
    beginShape();
    stroke(245, 71, 71);
    line(35, -27, 15, -32);
    line(35, -26, 36, -25);
    line(36, -25, 22, -13);
    line(21, -25, 13, -33);
    strokeWeight(4);
    line(34, -26, 15, -30);
    noStroke();
    triangle(36, -24, 19, -29, 22, -14);
    endShape();
    popMatrix();
    //}
    //Center Left {
    pushMatrix();
    scale(-1, 1);
    beginShape();
    stroke(245, 71, 71);
    line(35, -27, 15, -32);
    line(35, -26, 36, -25);
    line(36, -25, 22, -13);
    line(21, -25, 13, -33);
    strokeWeight(4);
    line(34, -26, 15, -30);
    noStroke();
    triangle(36, -24, 19, -29, 22, -14);
    endShape();
    popMatrix();
    //}
    //Bottom Right {
    pushMatrix();
    beginShape();
    stroke(245, 71, 71);
    line(28, -8, 17, -32);
    line(33, -3, 28, -8);
    line(33, -3, 33, -1);
    line(30, -1, 33, -1);
    line(19, -10, 30, -1);
    strokeWeight(3.5);
    line(32, -2, 15, -17);
    line(28, -6, 19, -20);
    endShape();
    popMatrix();
    //}
    //Bottom Left {
    pushMatrix();
    scale(-1, 1);
    beginShape();
    stroke(245, 71, 71);
    line(28, -8, 17, -32);
    line(33, -3, 28, -8);
    line(33, -3, 33, -1);
    line(30, -1, 33, -1);
    line(19, -10, 30, -1);
    strokeWeight(3.5);
    line(32, -2, 15, -17);
    line(28, -6, 19, -20);
    endShape();
    popMatrix();
    //}
    popMatrix();
    stroke(0);
    //Beak {
    pushMatrix();
    fill(201, 58, 58);
    translate(-53, 28);
    rotate(-134);
    arc(-31, 31, 24, 9, -180, 0);
    rotate(-95);
    arc(-40, -48, 24, 9, -180, 0);
    popMatrix();
    //}
    //Beak Tip {
    pushMatrix();
    fill(245, 71, 71);
    translate(-61, -60);
    scale(0.4, 0.5);
    strokeWeight(3);
    beginShape();
    vertex(105,162);
    bezierVertex(114,171,131,169,154,201);
    
    //{
    pushMatrix();
    scale(-1, 1);
    bezierVertex(155,202,164,183,199,163);
    popMatrix();
    //}
    endShape();
    popMatrix(); //}
    noStroke();
    ellipse(0, -11, 45, 45);
    rect(-18, -11, 36, 32);
    fill(0);
    ellipse(-8, 24, 3, 5);
    ellipse(9, 24, 3, 5);
    popMatrix();//}
    
    popMatrix();
    //}
    
    //Eyes {
    //Eye Settings
    pushMatrix();
    translate(0, 0);
    
    pushMatrix();//Right Eye {
    fill(0, 0, 0);
    translate(-68, -50);
    scale(0.9);
    beginShape();
    vertex(83,55);
    bezierVertex(83,55,86,56,90,55);
    bezierVertex(93,52,94,50,93,48);
    bezierVertex(91,47,87,48,83,52);    
    bezierVertex(83,54,85,55,87,55);
    endShape();
    popMatrix();//}
    pushMatrix();//Left Eye {
    translate(68, -50);
    scale(-0.9, 0.9);
    beginShape();
    vertex(83,55);
    bezierVertex(83,55,86,56,90,55);
    bezierVertex(93,52,94,50,93,48);
    bezierVertex(91,47,87,48,83,52);    
    bezierVertex(83,54,85,55,87,55);
    endShape();
    popMatrix();//}
    pushMatrix();//Right Pupil {
    translate(-15, 5);
    fill(255, 255, 255);
    rotate(26);
    ellipse(0, -10, 4, 2.0);
    popMatrix();//}
    pushMatrix();//Left Pupil {
    translate(15, 5);
    rotate(-26);
    ellipse(0, -10, 4, 2.0);
    popMatrix();//}
    popMatrix();//}
    //}
            
            popMatrix();
            
        },
        
    },
    skin26Hand: {
        
        //the width and height (including the stroke)
        w: 24,
        h: 24,
        
        //the function for it
        d: function() {
            
            pushMatrix();
            translate(12, 12);
            
            pushMatrix();
    translate(0, -3);
    pushMatrix();
    stroke(0, 0, 0);
    strokeWeight(1.5);
    fill(255, 79, 79);
    
    ellipse(0,0,15,15);
    noStroke();
    
    ellipse(0,0,14.5,14.5);
    popMatrix();
    
    //Left Claw {
    pushMatrix();
    fill(227, 48, 48);
    scale(1);
    translate(2.7, 7.5);
    
    for (var i = 0; i < 1; i++) {
        pushMatrix();
        strokeWeight(0.36);
        stroke(0);
        translate(-3.3, -4.8);
            arc(0 - 4 + i * 4, 0 - 0.3, 3.9, 4, -180, 0);
            triangle(0 - 5.9 + i * 4, 0, 0 - 4.0 + i * 4, 0 + 5.5, 0 - 2.1 + i * 4, 0);
            noStroke();
            ellipse(0 - 4 + i * 4, 0 - 0.3 + i * 4, 3.4, 3.4); 
        popMatrix();
        
        pushMatrix();
        stroke(0);
        strokeWeight(0.36);
        translate(1.4, -4.8);
            arc(0 - 4 + i * 4, 0 - 0.3, 3.9, 4, -180, 0);
            triangle(0 - 5.9 + i * 4, 0, 0 - 4.0 + i * 4, 0 + 5.5, 0 - 2.1 + i * 4, 0);
            noStroke();
            ellipse(0 - 4 + i * 4, 0 - 0.3 + i * 4, 3.4, 3.4); 
        popMatrix();
        
        pushMatrix();
        stroke(0);
        strokeWeight(0.36);
        translate(6.1, -4.8);
            arc(0 - 4 + i * 4, 0 - 0.3, 3.9, 4, -180, 0);
            triangle(0 - 5.9 + i * 4, 0, 0 - 4.0 + i * 4, 0 + 5.5, 0 - 2.1 + i * 4, 0);
            noStroke();
            ellipse(0 - 4 + i * 4, 0 - 0.3 + i * 4, 3.4, 3.4); 
        popMatrix();
            
            
    }
    
    popMatrix();
    //}        
            
            popMatrix();
            
        },
        
    },
    skin27: {
        w: 80,
        h: 80,
        
        d: function() {
            pushMatrix();
            translate(40,40);
            
            //core
    
            strokeWeight(4);
            stroke(255, 234, 0);
            fill(255, 239, 92);
            triangle(-2,-33,-34,4,-2,38);    
            triangle(2,-33,34,2,2,38); 
            noStroke();
            fill(255, 195, 54);
            triangle(-5,5,-20,-5,-5,-5);
            triangle(5,5,20,-5,5,-5);
            
            //shine
            fill(255, 255, 140);
            rect(-27,-8,1,1,-11);
            rect(29,5,1,1,-11);
            rect(5,-19,1,1,-11);
                    
            popMatrix();
        }
    },
    skin28: {
        w: 160,
        h: 160,
        
        d: function() {
            pushMatrix();
            translate(80,150);
            
            pushStyle();    
  noStroke();
  rectMode(CENTER);
  smooth();
  
  //Complete Head
  beginShape();
  
  //Shadow Behind Hood
  fill(0, 0, 0);
  ellipse(1, -73, 44, 43);
  
  //Head
  fill(97, 50, 42);
  ellipse(1, -78, 40, 48);
  
  //Fire gem on Forehead
  fill(255, 0, 0);
  quad(-5, -98,
       7, -96,
       -2, -89,
       -11, -94);
       
  //Glowing Effect on Fire Gem
  fill(255, 94, 94, 7);
  for(var i = 0; i < 59; i += 1.7) {
   
    ellipse(-2, -94, i, i);
      
  }
  
  //Water Gem
  fill(0, 81, 255);
  quad(-40, -112,
        -34, -133,
        -28, -113,
        -35, -99);
         
  fill(140, 178, 255);
  quad(-36, -114,
       -34, -123,
       -31, -113,
       -35, -107);
        
  //Glowing Effect on Water Gem
  fill(0, 21, 255, 7);
  for(var i = 0; i < 42; i += 1.7){
      
      ellipse(-34, -115, i, i);   
    
  }
  
  //Nature Gem
  fill(75, 204, 0);
  quad(24, -116,
       34, -129,
       37, -113,
       34, -100);
        
  fill(100, 255, 92);
  quad(34, -111,
       33, -123,
       29, -115,
       33, -106);
       
  //Glowing Effect on Nature Gem
  fill(47, 255, 0, 7);
  for(var i = 0; i < 42; i += 1.7){
    
    ellipse(31, -115, i, i);
      
  }
  
  //Glowing Effect on Eyes
  fill(255, 219, 59);
  ellipse(-8, -79, 5, 6);
  ellipse(5, -79, 5, 6);
  
  fill(255, 20);
  for(var i = 0; i < 12; i++){
      
    ellipse(-8, -79, i, i);  
    ellipse(5, -79, i, i);
    
  }
  
  endShape();
  
  //Hood
  fill(107, 105, 107);
  beginShape();
    vertex(20, -54);
    vertex(31, -60);
    vertex(22, -82);
    vertex(14, -107);
    vertex(5, -109);
    vertex(0, -109);
    vertex(-9, -104);
    vertex(-19, -95);
    vertex(-25, -73);
    vertex(-25, -59);
    vertex(-20, -70);
    vertex(-15, -91);
    vertex(-5, -95);
    vertex(3, -95);
    vertex(5, -93);
    vertex(15, -71);
    vertex(19, -54);
  endShape();
  popStyle();  
                    
            popMatrix();
        }
    },
    skin29: {
        w: 80,
        h: 80,
        
        d: function() {
            pushMatrix();
            translate(40,40);
            
            noStroke();
  rectMode(CENTER);
  smooth();
  
  //Head
  beginShape();  
  
  //Main Head
  fill(2, 148, 2);
  rect(0, 0, 44, 44);
  
  //Eyes
  fill(0, 0, 0);
  rect(-10, -5, 10, 10);
  rect(10, -5, 10, 10);
  
  //Mouth
  rect(0, 0, 12, 7);
  rect(0, 7, 20, 7);
  rect(-6, 12, 7, 10);
  rect(6, 12, 7, 10);
  
  endShape();
  rectMode(CORNER);
                    
            popMatrix();
        }
    },
    
    ak47: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(0,0,255);
            
            //center
            rect(-15,-2,30,5);
            
            //barrel at end
            rect(15,0,15,3);
            
            //butt
            quad(-15,-2,-15,3,-40,10,-40,-2);
            
            //handle
            pushMatrix();
            translate(-17,8);
            rotate(-45);
            
            rect(0,0,15,4);
            
            popMatrix();
            
            //mag
            noFill();
            stroke(0,0,255);
            strokeCap(SQUARE);
            strokeWeight(6);
            arc(11,0,20,20,90,180);
            
            
            popMatrix();
            
        },
        
    
    },
    mac10: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(0,0,255);
            
            //center
            rect(-20,-9,40,8);
            
            //mag/handle
            rect(-13,-9,11,30);
            
            //barrel
            rect(20,-7,5,4);
            
            //butt
            stroke(0, 0, 255);
            strokeWeight(2);
            strokeCap(SQUARE);
            line(-20,-3,-25,-3);
            line(-25,-3,-25,-15);
            line(-25,-15,-5,-9);
            
            //trigger
            noFill();
            ellipse(0,0,10,10);
            
            
            popMatrix();
            
        },
        
    
    },
    vector: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(0,0,255);
            
            //center
            rect(-8,-12,30,11);
            
            //barrel
            rect(22,-7,4,4);
            
            //handle
            rect(-6,-1,6,11);
            
            //connection to butt
            rect(-11,-9,3,5);
            
            //mag
            noFill();
            stroke(0,0,255);
            strokeCap(SQUARE);
            strokeWeight(6);
            
            arc(17,-1,20,30,121,180);
            
            //butt
            strokeWeight(3);
            line(-12,0,-12,-11);
            line(-12,-10,-30,-10);
            line(-30,-11,-30,6);
            line(-30,6,-12,0);
            
            popMatrix();
            
        },
        
    
    },
    m316: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(0,0,255);
            
            //center
            rect(-15,-3,25,7);
            
            //butt
            quad(-15,-2,-15,3,-40,10,-40,-2);
            
            //barrel
            quad(10,-4,10,5,30,3,30,-2);
            rect(30,-1,5,3);
            
            //handle
            pushMatrix();
            translate(-14,0);
            rotate(15);
            rect(0,0,4,15);
            
            popMatrix();
            
            //top
            stroke(0,0,255);
            strokeWeight(3);
            line(-15,0,-10,-7);
            line(-10,-7,5,-7);
            strokeWeight(2);
            line(5,-7,2,0);
            
            strokeCap(SQUARE);
            strokeWeight(7);
            noFill();
            arc(14,3,30,50,143,180);
            
            
            popMatrix();
            
        },
        
    
    },
    
    wp22: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(255,0,0);
            
            //center
            rect(-30,-5,20,11);
            
            //handle
            pushMatrix();
            translate(-30,-4);
            rotate(25);
            rect(0,0,10,20);
            
            popMatrix();
            
            //barrels
            rect(-10,-4,50,4);
            rect(-10,1,40,4);
            
            rect(6,0,15,6);
            
            //trigger
            noFill();
            stroke(255, 0, 0);
            strokeWeight(1);
            ellipse(-23,5,10,10);
            
            
            popMatrix();
            
        },
        
    
    },
    sar12: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(255,0,0);
            
            //center/barrel
            rect(-8,-3,45,6);
            rect(-13,3,42,3);
            
            rect(34,-6,3,3);
            
            //butt
            quad(-8,-3,-30,0,-30,16,-8,3);
            
            //trigger
            stroke(255, 0, 0);
            strokeWeight(2);
            noFill();
            ellipse(-3,5,10,10);
            
            
            popMatrix();
            
        },
        
    
    },
    ww5: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(255,0,0);
            
            //center
            rect(-15,-2,47,3);
            
            rect(-15,2,40,3);
            
            rect(0,0,20,6);
            
            //butt
            quad(-15,-2,-15,5,-40,15,-40,1);
            
            //trigger
            noFill();
            stroke(255, 0, 0);
            strokeWeight(2);
            ellipse(-15,5,7,7);
            
            popMatrix();
            
        },
        
    
    },
    
    beagle50: {
        
        w: 60,
        h: 60,
        
        
        d: function() {
            
            pushMatrix();
            translate(30, 30);
            rotate(-45);
            
            noStroke();
            fill(255, 88, 5);
            
            //center
            rect(-15,-2,30,5);
            rect(12,-4,3,2);
            
            //handle
            noFill();
            stroke(255, 88, 5);
            strokeCap(SQUARE);
            strokeWeight(6);
            arc(-15,11,15,20,180,270);
            
            //trigger
            strokeWeight(2);
            ellipse(-15,4,7,7);
            
            popMatrix();
            
        },
        
    
    },
    sws: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(255, 88, 5);
            
            //center/butt
            rect(-25,-2,61,4);
            rect(-35,-2,10,15);
            rect(-16,0,5,12);
            rect(-25,8,12,5);
            
            ellipse(27,0,7,7);
            
            //scope
            rect(-15,-8,30,3);
            rect(-16,-10,3,6);
            rect(12,-10,3,6);
            rect(-8,-8,3,9);
            rect(5,-8,3,9);
            
            //trigger
            stroke(255, 88, 5);
            strokeWeight(2);
            noFill();
            
            ellipse(-20,5,9,9);
            ellipse(-9,5,6,6);
            
            popMatrix();
            
        },
        
    
    },
    s25: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(255, 88, 5);
            
            //center
            rect(-15,-2,50,4);
            quad(-15,2,-15,6,12,4,12,1);
            
            //butt
            quad(-15,-2,-40,0,-40,15,-15,6);
            
            //scope
            rect(-15,-8,30,3);
            rect(-16,-10,3,6);
            rect(12,-10,3,6);
            rect(-8,-8,3,9);
            rect(5,-8,3,9);
            
            //trigger
            noFill();
            strokeWeight(2);
            stroke(255, 88, 5);
            ellipse(-15,7,7,7);
            
            popMatrix();
            
        },
        
    
    },
    
    rocketlauncher: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(255, 0, 225);
            
            //center
            rect(-30,-5,60,10);
            quad(30,-5,30,5,40,7,40,-7);
            
            //things on top of barrel
            ellipse(0,-5,5,5);
            ellipse(-20,-5,5,5);
            ellipse(20,-5,5,5);
            ellipse(-30,0,5,10);
            
            //handles
            rect(-10,0,5,20);
            rect(10,0,5,25);
            
            
            popMatrix();
            
        },
        
    
    },
    flamethrower: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(255, 0, 225);
            
            //center
            rect(-20,-2,40,5);
            
            ellipse(20,0,10,12);
            rect(20,-6,20,12);
            
            //tank
            rect(-40,-6,20,13,50);
            
            //handles
            pushMatrix();
            translate(-10,0);
            rotate(25);
            rect(0,0,5,15);
            
            popMatrix();
            
            rect(5,0,5,15);
            
            
            popMatrix();
            
        },
        
    
    },
    grappler: {
        
        w: 80,
        h: 80,
        
        
        d: function() {
            
            pushMatrix();
            translate(40, 40);
            rotate(-45);
            
            noStroke();
            fill(255, 0, 225);
            
            //center
            rect(-15,-7,30,14);
            ellipse(-15,0,10,14);
            
            //handle
            pushMatrix();
            translate(-18,2);
            rotate(30);
            
            rect(0,0,10,15);
            
            popMatrix();
            
            //hook
            ellipse(21,0,12,12);
            
            stroke(255,0,225);
            strokeWeight(5);
            strokeCap(SQUARE);
            noFill();
            arc(12,0,20,30,-90,90);
            
    popMatrix();   
            
        },
        
    
    },
    
    rocket: {
        w: 60,
        h: 110,
        d: function(){
            pushMatrix();
            translate(30,55);
            
            noStroke();
            
            //fire
            fill(255, 102, 0);
            triangle(-15,25,15,25,0,60);
            
            fill(250, 141, 68);
            triangle(-10,25,10,25,0,50);
            
            //main body
            fill(255);
            rect(-15,-25,30,50);
            
            //nose
            fill(255, 0, 0);
            arc(0,-25,30,40,180,360);
            
            //fins
            arc(-15,20,30,40,135,270);
            arc(15,20,30,40,270,405);
            rect(-3,0,6,35,50);
            
            //exaust
            rect(-15,23,30,6,50);
            
            popMatrix();
        },
    },
    
    medkit: {
        w: 80,
        h: 50,
        d: function() {
            noStroke();
            fill(255);
            rect(0,0,80,50,10);
            
            //cross
            fill(255, 0, 0);
            rect(35,10,10,30);
            rect(25,20,30,10);
        }
    },
    bandage: {
        w: 40,
        h: 40,
        d: function() {
            pushMatrix();
            translate(5,0);
            
            stroke(0);
            strokeWeight(1);
            fill(255);
            
            rect(12,7,15,20);
            
            rect(2,10,20,20);
            ellipse(12.5,10,20,5);
            arc(12,30,20,7,0,180);
            
            popMatrix();
        }
    },
    pill: {
        w: 50,
        h: 20,
        d: function() {
            noStroke();
    
            fill(255, 0, 0);
            rect(10,0,15,20);
            ellipse(10,10,20,20);
            
            fill(0, 0, 255);
            rect(25,0,15,20);
            ellipse(40,10,20,20);
        }
    },
    soda: {
        w: 45,
        h: 45,
        d: function() {
            pushMatrix();
            translate(30,-5);
            rotate(45);
            
            stroke(0);
            strokeWeight(1);
            
            
            fill(13, 142, 189);
            rect(5,10,20,30);
            arc(15.5,40,20,7,0,180);
            
            fill(191, 191, 191);
            ellipse(15.5,10,20,5);
            
            popMatrix();
        }
    },
    
    crate1: {
        w: 72,
        h: 72,
        d: function() {
            strokeWeight(2);
            stroke(0);
            
            fill(145, 71, 32);
            rect(1,1,70,70);
            
            fill(153, 131, 58);
            rect(11,11,10,50);
            rect(21,11,10,50);
            rect(31,11,10,50);
            rect(41,11,10,50);
            rect(51,11,10,50);
        }
    },
    crate2: {
        w: 72,
        h: 72,
        d: function() {
            strokeWeight(2);
            stroke(0);
            
            fill(176, 176, 176);
            rect(1,1,70,70);
            
            fill(153, 131, 58);
            rect(11,11,10,50);
            rect(21,11,10,50);
            rect(31,11,10,50);
            rect(41,11,10,50);
            rect(51,11,10,50);
        }
    },
    crate3: {
        w: 72,
        h: 72,
        d: function() {
            strokeWeight(2);
            stroke(0);
            
            fill(212, 205, 2);
            rect(1,1,70,70);
            
            fill(153, 131, 58);
            rect(11,11,10,50);
            rect(21,11,10,50);
            rect(31,11,10,50);
            rect(41,11,10,50);
            rect(51,11,10,50);
        }
    },
    
    title: {
        w: 400,
        h: 150,
        d: function() {
            
            //background
            noStroke();
            
            
            
            
            
            
            fill(255, 255, 0,100);
            for(var i = 0;i < 30;i++){
                ellipse(random(25,365),random(25,115),70,70);
            }
            
            
            
            //text
            pushStyle();
            fill(122, 122, 122);
            textFont(createFont("Arial Black"),35);
            text("PAINTROYALE.IO",200,75);
            popStyle();
            
        }
    },
    
    coin: {
        w: 50,
        h: 50,
        d: function() {
            fill(240, 184, 29);
            stroke(0, 0, 255);
            strokeWeight(1);

            ellipse(25, 25, 45, 45);

            fill(252, 236, 5);
            ellipse(25, 25, 35, 35);

            fill(240, 184, 29);
            textSize(40);
            text("¢", 25, 21);
        }
    },
    
    star: {
        w: 50,
        h: 50,
        d: function() {
            strokeWeight(1);
            stroke(0);
            
            fill(255);
            rect(0,0,49,49);
            
            fill(0);
            textFont(createFont("Arial Black"),20);
            text("XP",25,25);
            
        },
    },
    
};
imageMode(CENTER);
//Wow 3.3k lines just for graphics

var stormS = 15000;
var stormT = 2100;
var aStormT = 28;//the time we gonna display

var players = [],
obstacles = [],
bullets = [],
items = [],
crates = [];


//particles
var parts = [];
var createParts = function(x,y,s,col,amt){
    for(var i = 0;i < amt;i++){
        parts.push({
            x: x,
            y: y,
            xvel: random(-s,s),
            yvel: random(-s,s),
            
            col: col,
            op: 255,
        });
    }
};
var partsRun = function(){
    for(var i = 0;i < parts.length;i++){
        var p = parts[i];
        
         noStroke();
         fill(p.col,p.op);
         ellipse(p.x,p.y,10,10);
         
         
         p.x += p.xvel;
         p.y += p.yvel;
         
         
         
         p.op -=3;
         
         if(p.op <= 0){
             parts.splice(i,1);
         }
         
    }
};

var description = function(x,y,w,h,title,desc) {
    
    //box
    noStroke();
    fill(0,0,0,150);
    rect(x,y,w,h,20);
    
    //text
    fill(255);
    textSize(20);
    text(title,x+w/2,y+10);
    
    textSize(15);
    text(desc,x+w/2,y+h/2+10);
    
    
};

var mouseOn = function(x,y,w,h) {
    return mouseX > x && mouseX < x+w &&
            mouseY > y && mouseY < y+h;
};

//buttons
var Button = function(x,y,w,h,col,label,func,radius) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    this.rad = radius;
    
    this.col = col || color(255, 0, 0);
    
    this.label = label;
    
    this.func = func;
    
    this.op = 0;
    
    this.over = function() {
        return mouseX > this.x &&
                mouseX < this.x + this.w &&
                mouseY > this.y &&
                mouseY < this.y + this.h;
    };
    
    this.run = function() {
        fill(this.col);
        
        
        rect(this.x,this.y,this.w,this.h,this.rad);
        
        pushStyle();
            textAlign(CENTER,CENTER);
            textSize(this.w*0.20);
            fill(0);
            text(this.label,this.x+this.w/2,this.y+this.h/2);
        popStyle();
        
        fill(0,0,0,this.op);
            rect(this.x,this.y,this.w,this.h,this.rad);
        
        if(this.over()){
            cursor(HAND);
            this.op = lerp(this.op,100,0.06);
            if(clicked){
                this.func();
            }
        }
        
        else{
            this.op = lerp(this.op,0,0.06);
        }
    };
    
    
};
var buttons;

//transition
var trans = {
    running: false,
    to: null,
    speed: 10,
    oppacity: 0,
    
};
trans.run = function(){
        if(trans.running){
            fill(0,0,0,trans.oppacity);
            noStroke();
            rect(0,0,600,600);
            
            
            trans.oppacity += trans.speed;
            if(trans.oppacity >= 255){
                scene = trans.to;
                trans.speed = - trans.speed;
            }
            if(trans.oppacity < 0){
                trans.running = false; 
                trans.oppacity = 0;
                trans.speed = -trans.speed;
            }
            
            
        }
};
var transTo = function(to) {
    trans.to = to;
    trans.running = true;
    trans.run();
};

//arena stuff
var arena = function() {
    
    
    for(var i = 0;i < 20;i++){
        for(var j = 0;j < 20;j++){
            stroke(0);
            strokeWeight(1);
            fill(106, 217, 3);
            rect(i*300,j*300,300,300);
        }
    }
    
    
};

var storm = function() {
    
    //drawing
    noFill();
    stroke(54, 49, 204,150);
    strokeWeight(6000);
    
    ellipse(3000,3000,stormS,stormS);
    
    if(stormS > 6500){
        //moving
        if(aStormT > 0){
            aStormT -= 1/60;
    }
        
        stormT--;
        if(stormT <= 450 && stormS > 6000){
            stormS-=5;
    }
        if(stormT < 0){
            stormT = 2100;
            aStormT = 28;
    }
    }
    
    //damaging
    for(var i = 0;i < players.length;i++){
        var p = players[i];
        var d = dist(p.x,p.y,3000,3000);
        
        if(d > stormS/2-3000){
            if(p.sdi <= 0){
                p.damage(10);
                p.sdi = 150;
            }
        }
        
    }
    
    
};

var mImg;
var minimap = function(x,y) {
    
    //background
    stroke(255);
    strokeWeight(3);
    fill(106, 217, 3);
    rect(x,y,150,150);
    
    
    noStroke();
    //obstacles
    for(var i = 0;i < obstacles.length;i++){
        var o = obstacles[i];
        if(o.t === "tree"){
            fill(10, 125, 21);
            ellipse(x+o.x/40,y+o.y/40,5,5);
        }
        if(o.t === "tree2"){
            fill(133, 92, 31);
            ellipse(x+o.x/40,y+o.y/40,5,5);
        }
        if(o.t === "tree3"){
            fill(222, 77, 208);
            ellipse(x+o.x/40,y+o.y/40,5,5);
        }
        if(o.t === "statue"){
            fill(99, 99, 99);
            rect(x+o.x/40,y+o.y/40,5,5);
        }
    }
    
    //player
    stroke(255);
    strokeWeight(2);
    fill(255,0,0);
    ellipse(x+players[0].x/40,y+players[0].y/40,7,7);
    
    //storm
    if(stormS !== 15000){
        stroke(0);
        strokeWeight(2);
        noFill();
        ellipse(x+75,y+75,stormS/40-150,stormS/40-150);
    }  
    
    mImg = get(x-1,y-1,153,153);
    
};


/** Constructors **/


var skins = function(x,y,r,s,hr,hl,id){
    
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    switch(id){
        case 0:
            //{ 
            //head
            image(imgs.skin0,0,0,55,55);
            
            //hands
            image(imgs.skin0Hand,hr.x,hr.y,16,16);
            image(imgs.skin0Hand,hl.x,hl.y,16,16);
            
            //}
        break;    
        case 1:
            //{
            
            //hands
            image(imgs.skin1Hand,hr.x+8,hr.y,20,50);
            image(imgs.skin1Hand,hl.x-8,hl.y,20,50);
            
            //head
            image(imgs.skin1,0,0,60,60);
            
            //}
        break;   
        case 2:
            //{ 
            
            //head
            image(imgs.skin2,0,0,60,60);
            
            //hands
            image(imgs.skin2Hand,hr.x,hr.y,16,16);
            image(imgs.skin2Hand,hl.x,hl.y,16,16);
            
            //}
        break; 
        case 3:
            //{ 
            
            //head
            image(imgs.skin3,0,0);
            
            //hands
            image(imgs.skin0Hand,hr.x,hr.y,16,16);
            image(imgs.skin0Hand,hl.x,hl.y,16,16);
            
            //}
        break;
        case 4:
            //{
            //head
            image(imgs.skin4,0,0);
            
            //hands
            image(imgs.skin4Hand,hr.x,hr.y+10);
            image(imgs.skin4Hand,hl.x,hl.y+10);
            
            //}
        break;   
        case 5:
            //{
               
               //head
               image(imgs.skin5,0,0);
            
                fill(23, 23, 23);
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
            //}
        break; 
        case 6:
            //{
                //head
                image(imgs.skin6,0,0);
            
                //hands
                fill(240,208,145);
                noStroke();
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
            //}
        break;    
        case 7:
            //{
                
                //head
                image(imgs.skin7,0,0,55,55);
                  
                //hands
                image(imgs.skin7Hand,hr.x,hr.y,20,20);
                image(imgs.skin7Handl,hl.x,hl.y,20,20);
                
                
                
                
            //}
        break;    
        case 8:
            //{
                //head
                image(imgs.skin8,0,0,55,75);
      
    
                
                //hands
                stroke(0);
                fill(11, 54, 89);
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
                noStroke();
            //}
        break;  
        case 9:
            //{
                
                //head
                image(imgs.skin9,0,0);
                
                stroke(255, 255, 255);
                strokeWeight(2);
                
                
                //right paw
                fill(0, 0, 0);
                ellipse(hr.x, hr.y, 15, 15);
                
                
                //left paw
                ellipse(hl.x, hl.y, 15, 15);
            //}
        break;    
        case 10:
            //{

                //head
                image(imgs.skin10,0,0);
                  
                //hands
                image(imgs.skin10Hand,hr.x,hr.y,16,16);
                image(imgs.skin10Hand,hl.x,hl.y,16,16);
                
                
            //}
        break;  
        case 11:
            //{
                
                //head
                image(imgs.skin11,0,0);
                
                
                //hands
                fill(245, 220, 174);
                noStroke();
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
            //}
        break;  
        case 12:
            //{
                //head
                image(imgs.skin12,0,0);
                
                //hands
                strokeWeight(1);
                stroke(0);
                fill(191, 130, 31);
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
            //}
        break;  
        case 13:
            //{
            
                
                
                
                fill(158, 158, 158);
                strokeWeight(3);
                stroke(1);
                var armLength = 16;
                var distR = dist(25, 0, hr.x, hr.y)/2;
                distR = (distR >= armLength) ? armLength : distR;
                var distL = dist(-25, 0, hl.x, hl.y)/2;
                distL = (distL >= armLength) ? armLength : distL;
                var armDistR = sqrt(pow(armLength, 2) - pow(distR, 2));
                var armDistL = sqrt(pow(armLength, 2) - pow(distL, 2));
                var thetaR = atan2(hr.x-25, hr.y);
                var thetaL = atan2(abs(hl.x)-25, hl.y);
                var thetaR2 = atan2((((hr.x + 25)/2) + (sin(thetaR+45) * armDistR)) - hr.x, hr.y - ((hr.y/2) + (cos(thetaR-45)*armDistR)));
                var thetaL2 = 180-atan2((((abs(hl.x) + 25)/2) + (sin(thetaL+45) * armDistL)) - abs(hl.x), hl.y - ((hl.y/2) + (cos(thetaL-45)*armDistL)));
                
                strokeWeight(1);
                beginShape();
                vertex(-25 - sin(thetaL-45)*3.5, cos(thetaL-45)*3.5);
                vertex(-25 + sin(thetaL-45)*3.5,-cos(thetaL-45)*3.5);
                vertex(((hl.x-25)/2) - (sin(thetaL+90) * armDistL) + sin(thetaL-45)*3.5, (hl.y/2) + cos(thetaL+90) * armDistL - cos(thetaL-45)*3.5);
                vertex(((hl.x-25)/2) - (sin(thetaL+90) * armDistL) - sin(thetaL-45)*3.5, (hl.y/2) + cos(thetaL+90) * armDistL + cos(thetaL-45)*3.5);
                endShape(CLOSE);
                beginShape();
                vertex(25 + sin(thetaR-45)*3.5,  cos(thetaR-45)*3.5);
                vertex(25 - sin(thetaR-45)*3.5, -cos(thetaR-45)*3.5);
                vertex(((hr.x+25)/2) - (sin(thetaR-90) * armDistR) - sin(thetaR-45)*3.5, (hr.y/2) + cos(thetaR+90) * armDistR - cos(thetaR-45)*3.5);
                vertex(((hr.x+25)/2) - (sin(thetaR-90) * armDistR) + sin(thetaR-45)*3.5, (hr.y/2) + cos(thetaR+90) * armDistR + cos(thetaR-45)*3.5);
                endShape(CLOSE);
                beginShape();
                vertex(((hl.x-25)/2) - (sin(thetaL+90) * armDistL) + sin(thetaL+45)*3.5, (hl.y/2) + cos(thetaL+90) * armDistL - cos(thetaL+45)*3.5);
                vertex(((hl.x-25)/2) - (sin(thetaL+90) * armDistL) - sin(thetaL+45)*3.5, (hl.y/2) + cos(thetaL+90) * armDistL + cos(thetaL+45)*3.5);
                vertex(hl.x - sin(thetaL+45)*3.5, hl.y + cos(thetaL+45)*3.5);
                vertex(hl.x + sin(thetaL+45)*3.5, hl.y - cos(thetaL+45)*3.5);
                endShape(CLOSE);
                beginShape();
                vertex(((hr.x+25)/2) + (sin(thetaR+90) * armDistR) - sin(thetaR+45)*3.5, (hr.y/2) + cos(thetaR+90) * armDistR - cos(thetaR+45)*3.5);
                vertex(((hr.x+25)/2) + (sin(thetaR+90) * armDistR) + sin(thetaR+45)*3.5, (hr.y/2) + cos(thetaR+90) * armDistR + cos(thetaR+45)*3.5);
                vertex(hr.x + sin(thetaR+45)*3.5, hr.y + cos(thetaR+45)*3.5);
                vertex(hr.x - sin(thetaR+45)*3.5, hr.y - cos(thetaR+45)*3.5);
                endShape(CLOSE);
                fill(199, 199, 199);
                ellipse(((hr.x+25)/2) + sin(thetaR+90) * armDistR, (hr.y/2) + cos(thetaR+90) * armDistR, 10, 10);
                ellipse(((hl.x-25)/2) + sin(thetaL-90) * armDistL, (hl.y/2) + cos(thetaL+90) * armDistL, 10, 10);
                
                
                //head
                ellipse(-25, 0, 15, 15);
                ellipse(25, 0, 15, 15);
                ellipse(0, 0, 50, 50);
                line(0, -25, 0, 25);
                for(var t = -20; t < 21; t += 5) {
                    point(-4, t);
                    point(3, t);
                }
                
                
                //hands
                translate(hr.x, hr.y);
                rotate(thetaR2);
                beginShape();
                vertex(0, - 5);
                vertex(-11, 2);
                vertex(-13, 13);
                vertex(-11, 13);
                vertex(-8, 5);
                vertex(0, 2);
                vertex(8, 5);
                vertex(11, 13);
                vertex(13, 13);
                vertex(11, 2);
                endShape(CLOSE);
                ellipse(0, 0, 10, 10);
                rotate(-thetaR2);
                translate(hl.x-hr.x,hl.y-hr.y);
                rotate(thetaL2 - 180);
                beginShape();
                vertex(0, - 5);
                vertex(-11, 2);
                vertex(-13, 13);
                vertex(-11, 13);
                vertex(-8, 5);
                vertex(0, 2);
                vertex(8, 5);
                vertex(11, 13);
                vertex(13, 13);
                vertex(11, 2);
                endShape(CLOSE);
                ellipse(0, 0, 10, 10);
                noStroke();
                
            //}
        break;  
        case 14:
            //{
                //This is the code you will change
                //head
                image(imgs.skin13,0,0);
                  
                //hands
                image(imgs.skin13Hand,hr.x,hr.y);
                image(imgs.skin13Handl,hl.x,hl.y);
                
                
                
                
                
            //}
        break;   
        case 15:
            //{
                
                //head
                image(imgs.skin15,0,0);
                
                //hand
                image(imgs.skin15Hand,hr.x,hr.y);
                image(imgs.skin15Hand,hl.x,hl.y);
                
            //}
        break;    
        case 16:
            //{
                 //head
                image(imgs.skin16,0,0);
                  
                //hands
                image(imgs.skin16Hand,hr.x,hr.y);
                image(imgs.skin16Hand,hl.x,hl.y);
            //}
        break;    
        case 17:
            //{
            
                //head
                image(imgs.skin17,0,0);
                  
                //hands
                image(imgs.skin17Hand,hr.x,hr.y);
                image(imgs.skin17Hand,hl.x,hl.y);
                
               
            //}
        break;    
        case 18:
            //{
                //head
                image(imgs.skin18,0,0);
                
                //Grate
                pushStyle();
                rectMode(CENTER);
                fill(random(200,255), random(100,150), 0);
                rect(0,14,25,10);
                fill(0);
                noStroke();
                rect(0,14,3,10);
                rect(-7,14,3,10);
                rect(7,14,3,10);
                popStyle();
            
                //Hands
                noStroke();
                fill(0);
                ellipse(hr.x,hr.y,16,16);
                
                ellipse(hl.x,hl.y,16,16);
                
                
            
                
            //}
        break; 
        case 19:
            //{
                //head
                image(imgs.skin19,0,0);
                  
                //hands
                image(imgs.skin19Hand,hr.x+5,hr.y+10);
                image(imgs.skin19Handl,hl.x-5,hl.y+10);
            //}
        break;  
        case 20:
            //{
                 //head
                image(imgs.skin20,0,0);
                
                //hands
                strokeWeight(2);
                stroke(128, 94, 60);
                fill(255, 162, 0);
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
            //}
        break;  
        case 21:
            //{
            
            textSize(20);
       
  var angle;
        var sga=["ᔑ","ʖ","ᓵ","↸","ᒷ","⎓","⊣","⍑","╎","⋮","ꖌ",",!","¡","ᑑ","∷","ᓭ","ℸ","⚍","⍊","/","|","|","⨅"];





        var enderRunes=sin(frameCount)*50;
        fill(255, 255, 255);
        textSize(6);
        
        pushMatrix();
        
        rotate(90);
        
       
    //head
    noStroke();
    fill(0, 0, 0);
    ellipse(0,0,48,48);
    stroke(252, 5, 248);
    // YOU DONT WANT TO MESS WITH THE ENDER KNIGHT NO NO NO NO NO NO NO
    //helmet
    pushMatrix();
    fill(33, 33, 33);
    rect(0,-30,-16,60);
    rect(-7,-19,-18,38);
    rect(-2,10,10,20);
    rect(-2,-30,10,21);
    noStroke();
rect(0,-29,-15,53);
    stroke(255, 0, 247);
    fill(250, 8, 246);
    textSize(10);
    rotate(-90);
    text("⍊",7,-13);
    text("⊣",-17,-13);
        
    
    for(var enderRuneGlow =0;enderRuneGlow<10;enderRuneGlow++){
        textSize(2.5+enderRuneGlow/2);
    fill(255, 82, 252,25);
    noStroke();
    ellipse(-28,enderRunes/15-25,enderRuneGlow,enderRuneGlow);
    ellipse(26,enderRunes/15-25,enderRuneGlow,enderRuneGlow);
    }
    fill(255, 0, 247);
     
   
    text("ʖ",-30,enderRunes/15-23);
 
     text("ᓭ",24.5,enderRunes/15-23);
   
    
    stroke(255, 0, 247);
rotate(90);
    fill(33,33,33);
    triangle(40,5,8,30,0,5);
    triangle(40,-5,8,-30,-2,-5);
    fill(0, 0, 0);
    noStroke();
    rect(2,0,-9,24);
    rect(2,-22,-9,22);
    stroke(255, 0, 247);
    fill(255, 0, 247);
    rect(-8,-5,-34,10);
    textSize(10);
     fill(255, enderRunes, 247);
     pushMatrix();
    rotate(109);
    text("ꖌ",-21,-6);
    rotate(128);
   text("ᒷ",-23,10);
    textSize(6.5);
   
   popMatrix();
  
   popMatrix();
  
    //never look me in the PURPLE EYES
    fill(255, 105, 248);
    rect(-5,-21,5,15);
    rect(-5,6,5,15);
    fill(255, 0, 247);
    if((r+90>-45&&r+90<45)||(r+90>315&&r+90<360)){fill(255, 0, 247);var mouse=-mouseY+width;
   rect(-5,-10-mouse/(width/(10)),5,5);
    rect(-5,15-mouse/(width/(10)),5,5);
    fill(33, 33, 33);
    rect(-7,-6,10,12);
            fill(255, 0, 247,enderRunes*2);
    
    }
    if(r+90>45&&r+90<135){
    fill(255, 0, 247);var mouse=mouseX;
   rect(-5,-12-mouse/(width/(10)),5,5);
    rect(-5,16-mouse/(width/(10)),5,5);
    fill(33, 33, 33);
            
    
    }
    if(r+90>135&&r+90<225){        
    angle-=90;fill(255, 0, 247);var mouse=mouseY;
   rect(-5,-10-mouse/(width/(10)),5,5);
    rect(-5,15-mouse/(width/(10)),5,5);
    fill(33, 33, 33);
    rect(-7,-6,10,12);
            fill(255, 0, 247,enderRunes*2);
   
    }
    if(r+90>225&&r+90<315){fill(255, 0, 247);var mouse=-mouseX+width;
   rect(-5,-10-mouse/(width/(10)),5,5);
    rect(-5,15-mouse/(width/(10)),5,5);
    fill(33, 33, 33);
    rect(-7,-6,10,12);
            fill(255, 0, 247,enderRunes*2);
    
    }
        
        fill(0, 0, 0);
        var enderBlink=(floor(random(1.001,0)));

        noStroke();
       
   rect(-5,-20,5*enderBlink,15);
    rect(-5,5,5*enderBlink,15);
   
            
                

//hands                 
pushMatrix();
rotate(-90);
        stroke(255, enderRunes, 247);
        rect(hr.x-5,hr.y,10,10);
        fill(255, enderRunes, 247);
         text(sga[round(random(0,sga.length))],hr.x+random(5,25)+-11,hr.y+random(20,-10));text(sga[round(random(0,sga.length))],hr.x+random(5,25)+-11,hr.y+random(20,-10));text(sga[round(random(0,sga.length))],hr.x+random(5,25)+-11,hr.y+random(20,-10));text(sga[round(random(0,sga.length))],hr.x+random(5,25)+-11,hr.y+random(20,-10));text(sga[round(random(0,sga.length))],hr.x+random(5,25)+-11,hr.y+random(20,-10));text(sga[round(random(0,sga.length))],hr.x+random(5,25)+-11,hr.y+random(20,-10));
       
       text(sga[round(random(0,sga.length))],hl.x+random(5,25)-11,hl.y+random(20,-10)); 
        text(sga[round(random(0,sga.length))],hl.x+random(5,25)-11,hl.y+random(20,-10));  text(sga[round(random(0,sga.length))],hl.x+random(5,25)-11,hl.y+random(20,-10));  text(sga[round(random(0,sga.length))],hl.x+random(5,25)-11,hl.y+random(20,-10));  text(sga[round(random(0,sga.length))],hl.x+random(5,25)-11,hl.y+random(20,-10));  text(sga[round(random(0,sga.length))],hl.x+random(5,25)-11,hl.y+random(20,-10)); 
         pushMatrix();
        
        text("ᓵ",hr.x,hr.y+9);
        popMatrix();
         
         fill(33, 33,33);
        rect(hl.x-5,hl.y,10,10);
        fill(255, enderRunes, 247);
        pushMatrix();
         noStroke();
        text("ᓵ",hl.x-1,hl.y+9);
        popMatrix();
        popMatrix();
        
         
   
     noStroke();
        popMatrix();
            //}
        break;    
        case 22:
            //{
                image(imgs.skin22,0,0);
                
                
                //hands
                noStroke();
                fill(168, 0, 0);
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
            //}
        break;  
        case 23:
            //{
                
                image(imgs.skin23,0,0);
                
                //hands
                noStroke();
                fill(0, 218, 247);
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
            //}
        break;  
        case 24:
            //{
                image(imgs.skin24,0,0);
                
                //hands
                noStroke();
                fill(0, 245, 74);
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
            //}
        break;  
        case 25:
            //{
                image(imgs.skin25,0,0);
            
                
                //hands
                noStroke();
                fill(225, 245, 0);
                ellipse(hr.x,hr.y,15,15);
                ellipse(hl.x,hl.y,15,15);
    
            //}
        break;  
        case 26:
            //{
            //head
            image(imgs.skin26,0,0,120,120);
            
            //hands
            image(imgs.skin26Hand,hr.x+2,hr.y);
            image(imgs.skin26Hand,hl.x-2,hl.y);
            //}
        break;    
        case 27:
            //{
                image(imgs.skin27,0,0);
            
                
    

                //hands
                stroke(255, 234, 0);
                strokeWeight(3);
                //noStroke();
                fill(255, 239, 92);
                ellipse(hr.x,hr.y,18,18);
                ellipse(hl.x,hl.y,18,18);
                noStroke();
    
    
            //}
        break; 
        case 28:
            //{
                image(imgs.skin28,0,0);
            
                
    

                //hands
                
                noStroke();
                
                fill(148, 148, 148);
                ellipse(hr.x,hr.y,14,14);
                ellipse(hl.x,hl.y,14,14);
    
    
            //}
        break; 
        case 29:
            //{
                image(imgs.skin29,0,0);
            
                
    

                //Color of hands
                  fill(2, 148, 2);
                  
                  //Hands
                  
                    noStroke();
                    rect(hr.x-10, hr.y-10, 20, 20);
                    rect(hl.x-10, hl.y-10, 20, 20);
                       
                  
    
    
            //}
        break; 
        case 30:
            //{
                noStroke();
    //head
    fill(250, 160, 236,50);
    ellipse(0,0,70,70);
    fill(250, 160, 236,150);
    ellipse(0,0,60,60);
    fill(250, 160, 236);
    ellipse(0,0,50,50);
    fill(255, 229, 251);
    ellipse(0,0,40,40);
    //eyes
    fill(255, 255, 255);
    rect(-12,-6,8,3,10);
    rect(3,-6,8,3,10);
    //hands
    fill(255, 229, 251);
    ellipse(hr.x,hr.y,15,15);
    ellipse(hl.x,hl.y,15,15);
            //}
        break; 
    }
    
    popMatrix();
};

var drawItem = function(x,y,r,s,id) {
    pushMatrix();
    translate(x,y);
    rotate(r);
    scale(s);
    
    switch(id){
        case "Shotgun Ammo":
            stroke(0);
            strokeWeight(3);
            
            fill(255, 0, 0);
            rect(-15,-15,30,30);
            
            stroke(255,255,255);
            line(-7,-7,5,-7);
            line(-7,-7,-7,5);
        break;  
        case "MG Ammo":
            stroke(0);
            strokeWeight(3);
            
            fill(0, 0, 255);
            rect(-15,-15,30,30);
            
            stroke(255,255,255);
            line(-7,-7,5,-7);
            line(-7,-7,-7,5);
        break;  
        case "Sniper Ammo":
            stroke(0);
            strokeWeight(3);
            
            fill(255, 88, 5);
            rect(-15,-15,30,30);
            
            stroke(255,255,255);
            line(-7,-7,5,-7);
            line(-7,-7,-7,5);
        break;  
        case "Special Ammo":
            stroke(0);
            strokeWeight(3);
            
            fill(255, 0, 225);
            rect(-15,-15,30,30);
            
            stroke(255,255,255);
            line(-7,-7,5,-7);
            line(-7,-7,-7,5);
        break;  
        case "Wood":
            stroke(0);
            strokeWeight(3);
            
            fill(140, 103, 11);
            rect(-20,-7,40,15);
            
            
        break;  
        case "Hands":
            stroke(0);
            strokeWeight(1);
            fill(235, 199, 82);
            
            rect(8,-2,5,13,20);
            rect(-10,-10,5,20,20);
            rect(-5,-10,5,20,20);
            rect(0,-10,5,20,20);
            rect(5,-10,5,20,20);
            rect(-2,8,15,5,20);
            
        break; 
        case "Blueprint":
            stroke(0);
            strokeWeight(1);
            fill(0,0 , 255);
            
            rect(-15,-15,30,30);
            
            stroke(255);
            noFill();
            rect(-10,-10,20,10);
            rect(-10,0,20,10);
            line(-3,-10,-3,10);
            line(3,-10,3,10);
            
        break;  
        case "AK-47":
            image(imgs.ak47,0,0,50,50);
        break;
        case "Beagle-50":
            image(imgs.beagle50,0,0,50,50);
        break;
        case "MAC-10":
            image(imgs.mac10,0,0,60,60);
        break;
        case "Vector":
            image(imgs.vector,0,0,60,60);
        break;
        case "M-316":
            image(imgs.m316,0,0,60,60);
        break;
        case "WP-22":
            image(imgs.wp22,0,0,50,50);
        break;
        case "SAR-12":
            image(imgs.sar12,0,0,60,60);
        break;
        case "WW-5":
            image(imgs.ww5,0,-3,55,55);
        break;
        case "SWS":
            image(imgs.sws,0,-3,55,55);
        break;
        case "S-25":
            image(imgs.s25,0,-3,55,55);
        break;
        case "Rocket Launcher":
            image(imgs.rocketlauncher,0,0,55,55);
        break;
        case "Flamethrower":
            image(imgs.flamethrower,0,0,55,55);
        break;
        case "Grappling Gun":
            image(imgs.grappler,0,0,55,55);
        break;
        case "Med Kit":
            image(imgs.medkit,0,0,40,25);
        break;  
        case "Bandage":
            image(imgs.bandage,0,0);
        break;   
        case "Pill":
            image(imgs.pill,0,0,40,15);
        break;   
        case "Soda":
            image(imgs.soda,0,0,35,35);
        break;   
        
    }
    
    popMatrix();
};

// menu background
var backImg;
var menuBack = function() {
    background(255, 0, 0);
    
    //background
    pushMatrix();
    translate(random(-10,-600),random(-10,-600));
    arena();
    popMatrix();
    
    //players
    for(var i = 0;i < 5;i++){
        skins(random(600),random(600),random(360),1,{x:20,y:20},{x: -20,y:20},round(random(30)));
    }
    
    //crates
    for(var i = 0;i < 2;i++){
        image(imgs.crate1,random(530),random(530));
    }
    
    //blur
    fill(255,200);
    noStroke();
    rect(0,0,600,600);
    
    backImg = get(0,0,600,600);
};

//obstacles
var Obstacle = function(x,y,w,h,type) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    
    
    this.t = type;
    
    this.chance = random(2);
    
    this.hp = 250;
    if(this.t === "tree" || this.t === "tree2" || this.t === "tree3" || this.t === "wall"){
        this.hp = 100;
    }
    
    if(this.t === "statue"){
        this.w = 200;
        this.h = 200;
    }
    
    
    this.draw = function() {
        switch(this.t) {
            case "tree":
                
                for(var i = 0;i < 10;i++){
                    noStroke();
                    fill(16, 145, 18);
                    
                    pushMatrix();
                    translate(this.x,this.y);
                    rotate(i*36);
                    ellipse(0,0,100,40);
                    popMatrix();
                }
            break;  
            case "tree2":
                
                for(var i = 0;i < 10;i++){
                    noStroke();
                    fill(150, 107, 21);
                    
                    pushMatrix();
                    translate(this.x,this.y);
                    rotate(i*36);
                    ellipse(0,0,100,40);
                    popMatrix();
                }
            break;  
            case "tree3":
                
                for(var i = 0;i < 10;i++){
                    noStroke();
                    fill(247, 123, 199);
                    
                    pushMatrix();
                    translate(this.x,this.y);
                    rotate(i*36);
                    ellipse(0,0,100,40);
                    popMatrix();
                }
            break;  
            case "statue":
                
                //{
                    noStroke();
                    fill(130, 126, 95);
                    rect(this.x,this.y,200,200);
                    
                    stroke(97, 77, 28);
                    strokeWeight(3);
                    
                    if(this.chance <= 1){
                        fill(112, 107, 69);
                        ellipse(this.x+100,this.y+100,100,100);
                        ellipse(this.x+60,this.y+50,30,30);
                        ellipse(this.x+140,this.y+50,30,30);
                    }
                    if(this.chance > 1){
                        fill(112, 107, 69);
                        ellipse(this.x+100,this.y+100,100,100);
                        ellipse(this.x+90,this.y+40,30,30);
                        ellipse(this.x+110,this.y-10,30,30);
                        
                        
                        fill(97, 91, 43);
                        rect(this.x+90,this.y-50,20,110,50);
                    }
                //}
            break;   
            case "wall":
                stroke(0);
                strokeWeight(1);
                fill(168, 133, 77);
                rect(this.x,this.y,this.w,this.h);
            break;    
        }
    };
    
    
};


//bullets
var Bullet = function(args) {
    this.x = args.x;
    this.y = args.y;
    
    this.size = args.s;
    
    this.angle = args.a;
    this.range = args.r;
    this.dmg = args.d;
    this.spd = args.spd;
    
    this.color = args.col;
    
    this.type = args.t;
    
    
    //to know whta's gong on with the bullet
    
    this.sb = args.shotBy;//so i can keep track of who shot what
    
    this.ded = false;
    
    this.collided = false;
    
    this.hit = false;
    
    this.hitObs = undefined;
    
    this.hitP = undefined;
    
    this.pColor = color(255);
    
    
    this.op = 255;//for rocket blasts
    
    this.attached = false;//for grappling hooks
    
    
    
    
    
    this.draw = function() {
        if(this.type === "rocket"){
            pushMatrix();
            translate(this.x,this.y);
            rotate(this.angle+90);
                image(imgs.rocket,0,0,35,60);
                
            popMatrix();    
        }
        
        else if(this.type === "rBlast"){
            noStroke();
            fill(173, 73, 19,this.op);
            ellipse(this.x,this.y,100,100);
            this.size = 100;
        }
        else if(this.type === "hook"){
            noStroke();
            fill(0);
            ellipse(this.x,this.y,20,20);
            
            stroke(0);
            strokeWeight(5);
            line(this.x,this.y,this.sb.x,this.sb.y);
        }
        else if(this.type === "hand"){
            noStroke();
            fill(0,0,0,0);
            ellipse(this.x,this.y,this.size,this.size);
        }
        else {
            noStroke();
            fill(this.color);
            ellipse(this.x,this.y,this.size,this.size);
        }
    };
    
    this.update = function() {
        
        //moving
        if(this.range > 0){
            this.x += cos(this.angle)*this.spd;
            this.y += sin(this.angle)*this.spd;
        }
        this.range-=this.spd;
        
        
        
        //colliding with obstacles
        for(var i = 0;i < obstacles.length;i++){
            var o = obstacles[i];
            
            if(o.t === "tree" || o.t === "tree2" || o.t ==="tree3"){
                if(circcirc(this.x,this.y,this.size,o.x,o.y,90)){
                    
                    
                    
                    this.collided = true;
                    
                    this.hitObs = o; 
                    
                    //particle color
                    if(o.t === "tree"){
                        this.pColor = color(16, 145, 18);
                    }
                    else if(o.t === "tree2"){
                        this.pColor = color(150, 107, 21);
                    }
                    else if(o.t === "tree3"){
                        this.pColor = color(247, 123, 199);
                    }
                    
                    //rocket blasts
                    if(this.type === "rBlast" && this.op === 255){
                        o.hp-=50;
                        createParts(this.x,this.y,1,this.pColor,12);
                    }
                }
            }
            
            else{
                if(rectrect(this.x-this.size/2,this.y-this.size/2,this.size,this.size,o.x,o.y,o.w,o.h)){
                    this.collided = true;
                    
                    this.hitObs = o; 
                    
                    //particle color
                    if(o.t === "statue"){
                        this.pColor = color(168, 133, 77);
                    }
                    else if(o.t === "wall"){
                        this.pColor = color(130, 126, 95);
                    }
                    
                    //rocket blasts
                    if(this.type === "rBlast" && this.op === 255){
                        createParts(this.x,this.y,1,this.pColor,12);
                        o.hp-=50;
                    }
                    
                }
            }
        }
        
        //colliding with crates
        for(var i = 0;i < crates.length;i++){
            var c = crates[i];
            
            if(rectrect(this.x-this.size/2,this.y-this.size/2,this.size,this.size,c.x,c.y,70,70)){
                this.collided = true;
                this.hitObs = c;
                this.pColor = color(153, 131, 58);
                
                
                //box opening;
                this.hitObs.dropItems();
                this.hitObs.opened = true;
                
            }
        }
        
        //colliding with players
        for(var i = 0;i < players.length;i++){
            var p = players[i];
            
            if(circcirc(this.x,this.y,this.size,p.x,p.y,50) && p !== this.sb){
                this.hit = true;
                
                this.hitP = p;
                
                //rocket blasts
                if(this.type === "rBlast" && this.op === 255){
                    p.damage(50);
                }
            }
        }
        
        
        
        //individual behavior
        if(this.type === "" || this.type === "hand"){
            
            //hitting obstacles
            if(this.collided){
                this.hitObs.hp-=this.dmg;
                    createParts(this.x,this.y,1,this.pColor,12);
                if(this.type === "hand"){
                    if(this.hitObs.t === "tree" || this.hitObs.t === "tree2" || this.hitObs.t ==="tree3"){    
                        this.sb.ammo[4]+=2;
                    }    
                }
                this.ded = true;
            }
            
            //hitting players
            if(this.hit){
                this.hitP.damage(this.dmg);
                this.ded = true;
            }
            
            //running out
            if(this.range <= 0){
                this.ded = true;
            }
        }
        
        else if(this.type === "rocket"){
            
            //hitting obstacles
            if(this.collided){
                createParts(this.x,this.y,1,this.pColor,12);
                this.type = "rBlast";
                this.range = 0;
            }
            
            //hitting players
            if(this.hit && this.hitP !== this.sb){
                this.type = "rBlast";
                this.range = 0;
            }
            
            //running out
            if(this.range <= 0){
                this.type = "rBlast";
                this.range = 0;
            }
        }
        
        else if(this.type === "rBlast"){
            this.size = 100;
            
            this.op-=3;
            if(this.op === 255){
                this.dmg = 50;
            }
            else{
                this.dmg = 0;
            }
            if(this.op <= 0){
                this.ded = true;
            }
        }
        
        else if(this.type === "hook"){
            
            //hitting obstacles
            if(this.collided){
                
                this.attached = true;
                this.range = 0;
            }
            
            //hitting players
            if(this.hit && this.hitP !== this.sb){
                this.attached = true;
                this.range = 0;
            }
            
            //running out
            if(this.range <= 0){
                this.attached = true;
                this.range = 0;
            }
            
            //pulling
            if(this.attached){
                var angle = atan2(this.y-this.sb.y,this.x-this.sb.x);
                var distp = dist(this.x,this.y,this.sb.x,this.sb.y);
                
                this.sb.x += cos(angle)*14;
                this.sb.y += sin(angle)*14;
                
                if(distp < 45){
                    this.ded = true;
                }
                if(this.x < 0 || this.x > 6000 || this.y < 0 || this.y > 6000){
                    this.ded = true;
                }
            }
        }
    };
    
    
};

//pickable items
var Item = function(x,y,type,amount) {
    this.x = x;
    this.y = y;
    
    this.t = type;
    
    this.amount = amount;
    
    this.picked = false;
    
    this.angle = random(360);
    
    this.speed = 3;
    
    this.time = 0;
    
    this.draw = function() {
        
        //circle
        stroke(255);
        strokeWeight(2);
        
        fill(255,150);
        ellipse(this.x,this.y,50,50);
        
        //item
        drawItem(this.x,this.y,0,0.8,this.t);
        
    };
    
    this.giveTo = function(p) {
        if(this.t === "Shotgun Ammo"){
            p.ammo[0] += this.amount;
            this.picked = true;
        }
        else if(this.t === "MG Ammo"){
            p.ammo[1] += this.amount;
            this.picked = true;
        }
        else if(this.t === "Sniper Ammo"){
            p.ammo[2] += this.amount;
            this.picked = true;
        }
        else if(this.t === "Special Ammo"){
            p.ammo[3] += this.amount;
            this.picked = true;
        }
        else if(this.t === "Wood"){
            p.ammo[4] += this.amount;
            this.picked = true;
        }
        
        else if(this.t === "Med Kit" ||
                this.t === "Bandage" ||
                this.t === "Pill" ||
                this.t === "Soda"){
                    
            if(p.inv[1] === "" || p.inv[1] === this.t){
                p.inv[1] = this.t;
                p.invAmts[1] += this.amount;
                this.picked = true;
            }
            else if(p.inv[2] === "" || p.inv[2] === this.t){
                p.inv[2] = this.t;
                p.invAmts[2] += this.amount;
                this.picked = true;
            }
            else if(p.inv[3] === "" || p.inv[3] === this.t){
                p.inv[3] = this.t;
                p.invAmts[3] += this.amount;
                this.picked = true;
            }
            else if(p.inv[4] === "" || p.inv[4] === this.t){
                p.inv[4] = this.t;
                p.invAmts[4] += this.amount;
                this.picked = true;
            }
                 
                    
        }
        
        else{
            if(p.inv[1] === ""){
                p.inv[1] = this.t;
                 this.picked = true;
            }
            else if(p.inv[2] === ""){
                p.inv[2] = this.t;
                 this.picked = true;
            }
            else if(p.inv[3] === ""){
                p.inv[3] = this.t;
                 this.picked = true;
            }
            else if(p.inv[4] === ""){
                p.inv[4] = this.t;
                 this.picked = true;
            }
        }
    };
    
    this.update = function() {
        //moving
        if(this.speed > 0){
            this.speed -=0.1;
        }
        this.x += cos(this.angle)*this.speed;
        this.y += sin(this.angle)*this.speed;
        
        //picking up
        for(var i = 0;i < players.length;i++){
            var p = players[i];
            if(circcirc(p.x,p.y,50,this.x,this.y,50)){
                if(!p.ai){
                    //notif
                    if(this.amount === undefined || this.amount === 0){
                        description(cam.x+100,cam.y+200,400,25,"E to pick up "+this.t);
                    }  
                    else{
                        description(cam.x+100,cam.y+200,400,25,"E to pick up "+this.t+"("+this.amount+")");
                    }
                    
                    //picking up    
                    if(keys[69]){
                        
                        this.giveTo(p);
                    }
                }
                else{
                    this.giveTo(p);
                }
            }    
        }
        
        //colliding with other items
        for(var i = 0;i < items.length;i++){
            var t = items[i];
            
            if(t !== this){
                if(circcirc(t.x,t.y,50,this.x,this.y,50)){
                    var a = atan2(t.y-this.y,t.x-this.x);
                    
                    this.x += cos(a-180)*2;
                    this.y += sin(a-180)*2;
                }
            }
        }
        
        this.time++;
        if(this.time >= 900) {
            this.picked = true;
        }
        
        //constraining
        this.x = constrain(this.x,0,6000);
        this.y = constrain(this.y,0,6000);
    };
}; 

//crates
var Crate = function(x,y) {
    this.x = x;
    this.y = y;
    
    this.t = 0;
    
    this.opened = false;
    
    //drops
    this.drop1 = undefined;
    this.drop2 = undefined;
    this.drop3 = undefined;
    
    this.ammo1 = undefined;
    this.ammo2 = undefined;
    
    this.consumable = undefined;
    this.consAmt = round(random(1,5));
    
    this.chance1 = random(0,0.51);
    this.chance2 = random(0,0.51);
    this.chance3 = random(0,0.06);
    
    this.chance4 = random(1);
    this.chance5 = random(1);
    
    this.chance6 = random(1);
    this.chance7 = random(1);
    
    this.tierChance = random(1);
    
    if(this.tierChance < 1){
        this.t = 3;
    }
    if(this.tierChance < 0.91){
        this.t = 2;
    }
    if(this.tierChance < 0.65){
        this.t = 1;
    }
    
    this.draw = function() {
        if(this.t === 1){
            image(imgs.crate1,this.x+35,this.y+35);
        }
        else if(this.t === 2){
            image(imgs.crate2,this.x+35,this.y+35);
        }
        else if(this.t === 3){
            image(imgs.crate3,this.x+35,this.y+35);
        }
    };
    
    this.handleDrops = function() {
        
            
            //main drop 1
            if(this.chance1 <= 0.07){
                this.drop1 = "WP-22";
            }
            if(this.chance1 > 0.07){
                this.drop1 = "SAR-12";
            }
            if(this.chance1 > 0.14){
                this.drop1 = "WW-5";
            }
            if(this.chance1 > 0.21){
                this.drop1 = "MAC-10";
            }
            if(this.chance1 > 0.28){
                this.drop1 = "M-316";
            }
            if(this.chance1 > 0.35){
                this.drop1 = "AK-47";
            }
            if(this.chance1 > 0.42){
                this.drop1 = "S-25";
            }
            if(this.chance1 > 0.43){
                this.drop1 = "Beagle-50";
            }
            if(this.chance1 > 0.44){
                this.drop1 = "Vector";
            }
            if(this.chance1 > 0.45){
                this.drop1 = "SWS";
            }
            if(this.chance1 > 0.46){
                this.drop1 = "Rocket Launcher";
            }
            if(this.chance1 > 0.48){
                this.drop1 = "Flamethrower";
            }
            
            //main drop 2
            if(this.chance2 <= 0.07){
                this.drop2 = "WP-22";
            }
            if(this.chance2 > 0.07){
                this.drop2 = "SAR-12";
            }
            if(this.chance2 > 0.14){
                this.drop2 = "WW-5";
            }
            if(this.chance2 > 0.21){
                this.drop2 = "MAC-10";
            }
            if(this.chance2 > 0.28){
                this.drop2 = "M-316";
            }
            if(this.chance2 > 0.35){
                this.drop2 = "AK-47";
            }
            if(this.chance2 > 0.42){
                this.drop2 = "S-25";
            }
            if(this.chance2 > 0.43){
                this.drop2 = "Beagle-50";
            }
            if(this.chance2 > 0.44){
                this.drop2 = "Vector";
            }
            if(this.chance2 > 0.45){
                this.drop2 = "SWS";
            }
            if(this.chance2 > 0.46){
                this.drop2 = "Rocket Launcher";
            }
            if(this.chance2 > 0.48){
                this.drop2 = "Flamethrower";
            }
            
            //main drop 3
            if(this.chance3 <= 0.01){
                this.drop3 = "Beagle-50";
            }
            if(this.chance3 > 0.01){
                this.drop3 = "Vector";
            }
            if(this.chance3 > 0.02){
                this.drop3 = "SWS";
            }
            if(this.chance3 > 0.03){
                this.drop3 = "Rocket Launcher";
            }
            if(this.chance3 > 0.04){
                this.drop3 = "Flamethrower";
            }
            if(this.chance3 > 0.05){
                this.drop3 = "Grappling Gun";
            }
            
            
            //ammo
            if(this.chance4 <= 0.27){
                this.ammo1 = "Shotgun Ammo";
            }
            if(this.chance4 > 0.27){
                this.ammo1 = "MG Ammo";
            }
            if(this.chance4 > 0.54){
                this.ammo1 = "Sniper Ammo";
            }
            if(this.chance4 > 0.81){
                this.ammo1 = "Special Ammo";
            }
            
            if(this.chance5 <= 0.27){
                this.ammo2 = "Shotgun Ammo";
            }
            if(this.chance5 > 0.27){
                this.ammo2 = "MG Ammo";
            }
            if(this.chance5 > 0.54){
                this.ammo2 = "Sniper Ammo";
            }
            if(this.chance5 > 0.81){
                this.ammo2 = "Special Ammo";
            }
            
            //consumable
            if(this.chance6 <= 0.27){
                this.consumable = "Bandage";
            }
            if(this.chance6 > 0.27){
                this.consumable = "Soda";
            }
            if(this.chance6 > 0.60){
                this.consumable = "Pill";
            }
            if(this.chance6 > 0.81){
                this.consumable = "Med Kit";
            }
        
    };
    
    this.handleDrops();
    
    this.dropItems = function() {
        if(this.t === 1){
            items.push(new Item(this.x+35,this.y+35,this.drop1));
            items.push(new Item(this.x+35,this.y+35,this.ammo1,40));
            items.push(new Item(this.x+35,this.y+35,this.ammo2,40));
            if(this.chance7 < 0.50){    
                items.push(new Item(this.x+35,this.y+35,this.consumable,this.consAmt));
            }    
        }
        if(this.t === 2){
            items.push(new Item(this.x+35,this.y+35,this.drop1));
            items.push(new Item(this.x+35,this.y+35,this.drop2));
            items.push(new Item(this.x+35,this.y+35,this.ammo1,50));
            items.push(new Item(this.x+35,this.y+35,this.ammo2,50));
            if(this.chance7 < 0.60){    
                items.push(new Item(this.x+35,this.y+35,this.consumable,this.consAmt));
            }    
        }
        if(this.t === 3){
            items.push(new Item(this.x+35,this.y+35,this.drop1));
            items.push(new Item(this.x+35,this.y+35,this.drop2));
            items.push(new Item(this.x+35,this.y+35,this.drop3));
            items.push(new Item(this.x+35,this.y+35,this.ammo1,60));
            items.push(new Item(this.x+35,this.y+35,this.ammo2,60));
             
            items.push(new Item(this.x+35,this.y+35,this.consumable,this.consAmt));
                
        }
    };
    
    this.update = function() {
        
        
        for(var i = 0;i < players.length;i++){
            var p = players[i];
            
            //coliding
            p.collide(this);
            
            //opening
            if(dist(p.x,p.y,this.x+35,this.y+35) < 80){
                if(!p.ai){
                    description(cam.x+200,cam.y+200,200,25,"E to open crate.");
                    if(keys[69]){
                        createParts(this.x+35,this.y+35,1.5,color(153, 131, 58),20);
                        this.dropItems();
                        this.opened = true;
                    }
                }
                else{
                    createParts(this.x+35,this.y+35,1.5,color(153, 131, 58),20);
                        this.dropItems();
                        this.opened = true;
                }
            }
        }
        
        
        
    };
};

//players
var Player = function(x,y,AI,skin) {
    this.x = x;
    this.y = y;
    this.r = 0;
    
    this.size = 1;
    
    this.prevX = 0;
    this.prevY = 0;
    
    this.ai = AI;
    
    this.skin = skin;
    
    this.speed = 4;
    
    //hands
    this.hr = {
        x: 20,
        y: 20
    };
    this.hl = {
        x: -20,
        y: 20
    };
    
    this.hp = 100;
    this.shield = 0;
    this.coolDown = 0;
    
    this.ammo = [0,0,0,0,0,20];
    
    this.inv = ["Hands","","","","","Blueprint"];
    this.invAmts = [0,0,0,0,0,0];
    this.slot = 0;
    this.si = this.inv[this.slot];
    
    this.dmgO = 0;
    
    this.sdi = 0;//storm damage interval
    
    
    this.br = 0;//building orientation
    this.brc = 0;//building oriantation change cooldown
    
    this.healT = 0;
    
    //bot/A.I. vars
    if(this.ai){
        this.mode = "idle";
        this.modeT = 0;//time in that mode
        
        this.mAngle = 0;// angle of movement
        
        this.target = {x: this.x, y:this.y};
        this.targetSwitchT = 0;//time following that target
        
        this.cP = {x:-4000,y:-4000};//closest player
        this.distCP = 10000;//distance from closest player
        
        this.cC = {x:-4000,y:-4000};//closest crate
        this.distCC = 10000;//distance from closest crate
        
        this.cI = {x:-4000,y:-4000};//closest item
        this.distCI = 10000;//distance from closest item
        
        this.pl = [
            "Flamethrower",
            "Rocket Launcher",
            "SWS",
            "Beagle-50",
            "Vector",
            "S-25",
            "WP-22",
            "MAC-10",
            "SAR-12",
            "AK-47",
            "M-316",
            "WW-5",
            "Hands",
            "",
        ];//weapon prefernce list for bots
        this.ammoL = {
            "Flamethrower": 3,
            "Rocket Launcher": 3,
            "SWS": 2,
            "Beagle-50": 2,
            "Vector": 1,
            "S-25": 2,
            "WP-22": 0,
            "MAC-10": 1,
            "SAR-12": 0,
            "AK-47": 1,
            "M-316": 1,
            "WW-5": 0,
            "": 5,
            "Hands": 5,
        };//so bots know what weapon uses what ammo
        this.bestI = "Hands";//the best item a bot has
    }
    
    this.draw = function() {
        noStroke();
        fill(255, 0,0,this.dmgO);
        ellipse(this.x,this.y,70,70);
        
        skins(this.x,this.y,this.r,this.size,this.hr,this.hl,this.skin);
        
        this.setHands();
    };
    
    this.attack = function() {
        switch(this.si) {
            case "Hands":  case "":
                //{
                if(random(100) >= 50 && this.hr.y === 20 && this.hl.y === 20){
                    bullets.push(new Bullet({
                        x: this.x,
                        y: this.y,
                        s: 50,
                        a: this.r+90,
                        r: 40,
                        d: 5,
                        spd: 10,
                        t: "hand",
                        shotBy: this
                    }));
                    this.hr.y = 40;
                }
                if(random(100) < 50 && this.hr.y === 20 && this.hl.y === 20){
                    bullets.push(new Bullet({
                        x: this.x,
                        y: this.y,
                        s: 50,
                        a: this.r+90,
                        r: 40,
                        d: 5,
                        spd: 10,
                        t: "hand",
                        shotBy: this
                    }));
                    this.hl.y = 40;
                }
                
                
               //} 
                
            break; 
            case "Blueprint":
                //{
                var x,y;
                if(!this.ai){
                    x = cam.x + mouseX;
                    y = cam.y + mouseY;
                }    
                else{
                    x = this.x+cos(this.mAngle+180)*100;
                    y = this.y+sin(this.mAngle+180)*100;
                    this.br = round(random(1));
                }
                
                if(this.coolDown < 0 && this.ammo[4] >= 5 && x > 0 && x < 6000 && y > 0 && y < 6000){
                    if(this.br === 0){
                        obstacles.push(new Obstacle(x-100,y-10,200,20,"wall"));
                    }
                    else{
                        obstacles.push(new Obstacle(x-10,y-100,20,200,"wall"));
                    }
                    this.ammo[4] -= 5;
                    this.coolDown = 30;
                }
                //}
            break; 
            case "WP-22":
                //{
                    var x = this.x+cos(this.r+90)*50;
                    var y = this.y+sin(this.r+90)*50;
                    
                    if(this.coolDown < 0 && this.ammo[0] >= 10){
                        for(var i = -5;i < 5;i++){
                            bullets.push(new Bullet({
                                x: x,
                                y: y,
                                s: 7,
                                a: this.r+90-i*3,
                                r: 280,
                                d: 10,
                                spd: 15,
                                t: "",
                                shotBy: this,
                                col: color(255,255,0)
                            }));
                        }
                        
                        this.coolDown = 20;
                        this.ammo[0]-=10;
                    }
                //}
            break;  
            case "SAR-12":
                //{
                    var x = this.x+cos(this.r+90)*50;
                    var y = this.y+sin(this.r+90)*50;
                    
                    if(this.coolDown < 0 && this.ammo[0] >= 10){
                        for(var i = -4;i < 4;i++){
                            bullets.push(new Bullet({
                                x: x,
                                y: y,
                                s: 7,
                                a: this.r+90-i*1,
                                r: 400,
                                d: 8,
                                spd: 12,
                                t: "",
                                shotBy: this,
                                col: color(255,255,0)
                            }));
                        }
                        
                        this.coolDown = 60;
                        this.ammo[0]-=8;
                    }
                //}
            break; 
            case "WW-5":
                //{
                    var x = this.x+cos(this.r+90)*50;
                    var y = this.y+sin(this.r+90)*50;
                    
                    if(this.coolDown < 0 && this.ammo[0] >= 10){
                        for(var i = -7;i < 7;i++){
                            bullets.push(new Bullet({
                                x: x,
                                y: y,
                                s: 7,
                                a: this.r+90-i*5,
                                r: 300,
                                d: 5,
                                spd: 10,
                                t: "",
                                shotBy: this,
                                col: color(255,255,0)
                            }));
                        }
                        
                        this.coolDown = 60;
                        this.ammo[0]-=14;
                    }
                //}
            break; 
            case "AK-47":
                //{
                    var x = this.x+cos(this.r+90)*70;
                    var y = this.y+sin(this.r+90)*70;
                    
                    if(this.coolDown < 0 && this.ammo[1] >= 1){
                        bullets.push(new Bullet({
                            x: x,
                            y: y,
                            s: 7,
                            a: random(this.r-3,this.r+3)+90,
                            r: 500,
                            d: 13,
                            spd: 10,
                            t: "",
                            shotBy: this,
                            col: color(255,255,0)
                        }));
                        this.coolDown = 7;
                        this.ammo[1]--;
                    }
                //}
            break;  
            case "MAC-10":
                //{
                    var x = this.x+cos(this.r+90)*50;
                    var y = this.y+sin(this.r+90)*50;
                    
                    if(this.coolDown < 0 && this.ammo[1] >= 1){
                        bullets.push(new Bullet({
                            x: x,
                            y: y,
                            s: 7,
                            a: random(this.r-10,this.r+10)+90,
                            r: 500,
                            d: 10,
                            spd: 10,
                            t: "",
                            shotBy: this,
                            col: color(255,255,0)
                        }));
                        this.coolDown = 7;
                        this.ammo[1]--;
                    }
                //}
            break; 
            case "Vector":
                //{
                    var x = this.x+cos(this.r+90)*70;
                    var y = this.y+sin(this.r+90)*70;
                    
                    if(this.coolDown < 0 && this.ammo[1] >= 1){
                        bullets.push(new Bullet({
                            x: x,
                            y: y,
                            s: 7,
                            a: random(this.r-3,this.r+3)+90,
                            r: 500,
                            d: 7,
                            spd: 10,
                            t: "",
                            shotBy: this,
                            col: color(255,255,0)
                        }));
                        this.coolDown = 3;
                        this.ammo[1]--;
                    }
                //}
            break; 
            case "M-316":
                //{
                    var x = this.x+cos(this.r+90)*70;
                    var y = this.y+sin(this.r+90)*70;
                    
                    if(this.coolDown < 0 && this.ammo[1] >= 1){
                        bullets.push(new Bullet({
                            x: x,
                            y: y,
                            s: 7,
                            a: random(this.r-2,this.r+2)+90,
                            r: 500,
                            d: 12,
                            spd: 10,
                            t: "",
                            shotBy: this,
                            col: color(255,255,0)
                        }));
                        this.coolDown = 6;
                        this.ammo[1]--;
                    }
                //}
            break;  
            case "Beagle-50":
                //{
                    var x = this.x+cos(this.r+90)*50;
                    var y = this.y+sin(this.r+90)*50;
                    
                    if(this.coolDown < 0 && this.ammo[2] >= 1){
                        bullets.push(new Bullet({
                            x: x,
                            y: y,
                            s: 7,
                            a: this.r+90,
                            r: 500,
                            d: 20,
                            spd: 15,
                            t: "",
                            shotBy: this,
                            col: color(255,255,0)
                        }));
                        this.coolDown = 30;
                        this.ammo[2]--;
                    }
                //}
            break;  
            case "SWS":
                //{
                    var x = this.x+cos(this.r+90)*50;
                    var y = this.y+sin(this.r+90)*50;
                    
                    if(this.coolDown < 0 && this.ammo[2] >= 1){
                        bullets.push(new Bullet({
                            x: x,
                            y: y,
                            s: 9,
                            a: this.r+90,
                            r: 700,
                            d: 100,
                            spd: 20,
                            t: "",
                            shotBy: this,
                            col: color(255,255,0)
                        }));
                        this.coolDown = 120;
                        this.ammo[2]--;
                    }
                //}
            break;  
            case "S-25":
                //{
                    var x = this.x+cos(this.r+90)*50;
                    var y = this.y+sin(this.r+90)*50;
                    
                    if(this.coolDown < 0 && this.ammo[2] >= 1){
                        bullets.push(new Bullet({
                            x: x,
                            y: y,
                            s: 7,
                            a: this.r+90,
                            r: 700,
                            d: 50,
                            spd: 20,
                            t: "",
                            shotBy: this,
                            col: color(255,255,0)
                        }));
                        this.coolDown = 60;
                        this.ammo[2]--;
                    }
                //}
            break; 
            case "Rocket Launcher":
                //{
                    var x = this.x+cos(this.r+90)*50;
                    var y = this.y+sin(this.r+90)*50;
                    
                    if(this.coolDown < 0 && this.ammo[3] >= 1){
                        bullets.push(new Bullet({
                            x: x,
                            y: y,
                            s: 30,
                            a: this.r+90,
                            r: 500,
                            d: 0,
                            spd: 7,
                            t: "rocket",
                            shotBy: this,
                            
                        }));
                        this.coolDown = 60;
                        this.ammo[3]--;
                    }
                //}
            break; 
            case "Flamethrower":
                //{
                    var x = this.x+cos(this.r+90)*70;
                    var y = this.y+sin(this.r+90)*70;
                    
                    if(this.coolDown < 0 && this.ammo[3] >= 1){
                        for(var i = 0;i < 4;i++){
                            bullets.push(new Bullet({
                                x: x,
                                y: y,
                                s: 12,
                                a: this.r+90+random(-20,20),
                                r: 250,
                                d: 3,
                                spd: 7,
                                t: "",
                                shotBy: this,
                                col: color(255, 136, 0)
                            }));
                        }
                        
                        this.coolDown = 5;
                        this.ammo[3]-=1;
                    }
                //}
            break;  
            case "Grappling Gun":
                //{
                    
                    
                    if(this.coolDown <= 0){
                        bullets.push(new Bullet({
                            x: this.x,
                            y: this.y,
                            s: 20,
                            a: this.r+90,
                            r: 500,
                            d: 0,
                            spd: 12,
                            t: "hook",
                            shotBy: this,
                            
                        }));
                        this.coolDown = 180;
                    }    
                    
                //}
            break; 
            case "Med Kit":
                //{
                    
                    
                    if(this.invAmts[this.slot] > 0 && this.hp < 90){
                        this.healT++;
                        this.speed = 2;
                        if(this.healT >= 180){
                            createParts(this.x,this.y,1,color(46, 133, 27),15);
                            this.heal(100);
                            this.invAmts[this.slot]--;
                            this.healT = 0;
                        }
                    }    
                    
                //}
            break; 
            case "Bandage":
                //{
                    
                    
                    if(this.invAmts[this.slot] > 0 && this.hp < 90){
                        this.healT++;
                        this.speed = 2;
                        if(this.healT >= 180){
                            createParts(this.x,this.y,1,color(46, 133, 27),15);
                            this.heal(25);
                            this.invAmts[this.slot]--;
                            this.healT = 0;
                        }
                    }    
                    
                //}
            break; 
            case "Pill":
                //{
                    
                    
                    if(this.invAmts[this.slot] > 0 && this.shield < 90){
                        this.healT++;
                        this.speed = 2;
                        if(this.healT >= 180){
                            createParts(this.x,this.y,1,color(96, 86, 245),15);
                            this.armor(50);
                            this.invAmts[this.slot]--;
                            this.healT = 0;
                        }
                    }    
                    
                //}
            break; 
            case "Soda":
                //{
                    
                    
                    if(this.invAmts[this.slot] > 0 && this.shield < 90){
                        this.healT++;
                        this.speed = 2;
                        if(this.healT >= 180){
                            createParts(this.x,this.y,1,color(96, 86, 245),15);
                            this.armor(25);
                            this.invAmts[this.slot]--;
                            this.healT = 0;
                        }
                    }    
                    
                //}
            break; 
        }
    };
    
    this.damage = function(amount) {
        this.dmgO = 150;
        if(this.shield >= amount){
            this.shield-=amount;
        }
        else if(this.shield > 0) {
            this.shield = 0;
        }
        else{
            this.hp -= amount;
        }
    };
    
    this.heal = function(amount) {
        if(this.hp > 0){
            if(amount > 100-this.hp){
                this.hp = 100;
            }
            else{
                this.hp += amount;
            }
        }    
    };
    
    this.armor = function(amount) {
        if(amount > 100-this.shield){
            this.shield = 100;
        }
        else{
            this.shield += amount;
        }
    };
    
    this.setHands = function() {
        switch(this.si) {
            case "Hands": case "":
                this.hl.x = -20;
                this.hr.x = 20;
                if(this.hl.y > 20){
                    this.hl.y-=1;
                }
                if(this.hr.y > 20){
                    this.hr.y-=1;
                }
                if(this.hl.y < 20){
                    this.hl.y+=1;
                }
                if(this.hr.y < 20){
                    this.hr.y+=1;
                }
            break; 
            case "Blueprint":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                stroke(0);
                strokeWeight(1);
                fill(0,0 , 255);
                
                rect(-20,26,40,30);
                
                stroke(255);
                noFill();
                rect(-10,30,20,10);
                rect(-10,40,20,10);
                line(-3,50,-3,30);
                line(3,50,3,30);
                
                popMatrix();
                
                this.hl.x = -20;
                this.hr.x = 20;
                this.hr.y = 25;
                this.hl.y = 25;
                //}
            break;  
            case "WP-22":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(0);
                rect(-5,20,5,40,50);
                rect(0,20,5,40,50);
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 4;
                this.hr.y = 45;
                this.hl.y = 25;
                //}
            break;
            case "SAR-12":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(0);
                rect(-4,20,8,50,50);
                rect(-6,20,12,20);
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 4;
                this.hr.y = 50;
                this.hl.y = 25;
                //}
            break;
            case "WW-5":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(0);
                rect(-4,20,8,40,0);
                
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 4;
                this.hr.y = 45;
                this.hl.y = 25;
                //}
            break;
            case "AK-47":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(0);
                rect(-4,20,8,50,50);
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 4;
                this.hr.y = 55;
                this.hl.y = 25;
                //}
            break; 
            case "MAC-10":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(0);
                rect(-4,20,8,30,50);
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 4;
                this.hr.y = 35;
                this.hl.y = 25;
                //}
            break; 
            case "Vector":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(0);
                rect(-4,20,8,40,50);
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 4;
                this.hr.y = 45;
                this.hl.y = 25;
                //}
            break; 
            case "M-316":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(117, 111, 96);
                rect(-4,20,8,50,50);
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 5;
                this.hr.y = 45;
                this.hl.y = 25;
                //}
            break; 
            case "Beagle-50":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(255, 211, 15);
                rect(-4,20,8,30,50);
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 4;
                this.hr.y = 25;
                this.hl.y = 25;
                //}
            break; 
            case "SWS":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(186, 168, 7);
                rect(-3,20,6,60,50);
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 4;
                this.hr.y = 55;
                this.hl.y = 25;
                //}
            break; 
            case "S-25":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(0);
                rect(-3,20,6,50,50);
                popMatrix();
                
                this.hl.x = -4;
                this.hr.x = 4;
                this.hr.y = 55;
                this.hl.y = 25;
                //}
            break; 
            case "Rocket Launcher":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(0);
                rect(-30,0,15,50);
                popMatrix();
                
                this.hl.x = -30;
                this.hr.x = -15;
                this.hr.y = 35;
                this.hl.y = 0;
                //}
            break; 
            case "Flamethrower":
                //{
                    pushMatrix();
                    translate(this.x,this.y);
                    rotate(this.r);
                    
                    noStroke();
                    fill(69, 69, 69);
                    rect(-4,20,8,50,20);
                    
                    ellipse(0,25,20,20);
                    
                    rect(-10,50,20,30);
                    
                    popMatrix();
                    
                    this.hl.x = -6;
                    this.hr.x = 4;
                    this.hr.y = 45;
                    this.hl.y = 25;
                //}
            break; 
            case "Grappling Gun":
                //{
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.r);
                
                noStroke();
                fill(0);
                rect(-7.5,20,15,30,50);
                
                fill(225, 0, 255);
                rect(-7.5,40,15,10);
                
                
                popMatrix();
                
                this.hl.x = -8;
                this.hr.x = 8;
                this.hr.y = 25;
                this.hl.y = 25;
                //}
            break; 
            case "Med Kit":
                //{
                    pushMatrix();
                    translate(this.x,this.y);
                    rotate(this.r);
                    
                    drawItem(0,35,0,1,"Med Kit");
                    
                    
                    popMatrix();
                    
                    this.hl.x = -20;
                    this.hr.x = 20;
                    this.hr.y = 25;
                    this.hl.y = 25;
                //}
            break;   
            case "Bandage":
                //{
                    pushMatrix();
                    translate(this.x,this.y);
                    rotate(this.r);
                    
                    drawItem(0,40,180,1,"Bandage");
                    
                    
                    popMatrix();
                    
                    this.hl.x = -15;
                    this.hr.x = 15;
                    this.hr.y = 30;
                    this.hl.y = 30;
                //}
            break;   
            case "Pill":
                //{
                    pushMatrix();
                    translate(this.x,this.y);
                    rotate(this.r);
                    
                    drawItem(0,30,0,1,"Pill");
                    
                    
                    popMatrix();
                    
                    this.hl.x = -20;
                    this.hr.x = 20;
                    this.hr.y = 25;
                    this.hl.y = 25;
                //}
            break;  
            case "Soda":
                //{
                    pushMatrix();
                    translate(this.x,this.y);
                    rotate(this.r);
                    
                    drawItem(0,30,0,1,"Soda");
                    
                    
                    popMatrix();
                    
                    this.hl.x = -15;
                    this.hr.x = 15;
                    this.hr.y = 30;
                    this.hl.y = 30;
                //}
            break;  
        }
    };
    
    this.collide = function(o) {
        if(o.t === "tree" || o.t === "tree2" || o.t === "tree3"){
            if(circcirc(this.x,this.y,50,o.x,o.y,60)){
                
                if(this.x >= o.x){
                    
                    this.x+= this.speed;
                }
                
                if(this.x < o.x){
                    
                    this.x-= this.speed;
                }
                
                if(this.y >= o.y){
                    
                    this.y+= this.speed;
                }
                
                if(this.y < o.y){
                    
                    this.y-= this.speed;
                }
            }
        }    
        else if(o.t === "statue") {
            if(rectrect(this.x-25,this.y-25,50,50,o.x,o.y,200,200)){
                
                if(this.prevY <= o.y-25){
                    
                    this.y = o.y-25;
                }
                
                else if(this.prevX <= o.x-25){
                    
                    
                    this.x = o.x-25;
                }
                
                else if(this.prevX >= o.x + 225){
                    
                    
                    this.x = o.x+225;
                }
                
                else if(this.prevY >= o.y + 225){
                    
                    
                    this.y = o.y+225;
                }
            }
        }
        else if(o.t === "wall"){
            if(rectrect(this.x-25,this.y-25,50,50,o.x,o.y,o.w,o.h)){
                if(this.prevY <= o.y-25){
                    
                    this.y = o.y-25;
                }
                
                else if(this.prevX <= o.x-25){
                    
                    
                    this.x = o.x-25;
                }
                
                else if(this.prevX >= o.x + o.w + 25){
                    
                    
                    this.x = o.x+o.w+25;
                }
                
                else if(this.prevY >= o.y + o.h + 25){
                    
                    
                    this.y = o.y+o.h+25;
                }
            }
        }
        else if(o.t === 1 || o.t === 2 || o.t === 3) {
            if(rectrect(this.x-25,this.y-25,50,50,o.x,o.y,70,70)){
                
                if(this.prevY <= o.y-25){
                    
                    this.y = o.y-25;
                }
                
                else if(this.prevX <= o.x-25){
                    
                    
                    this.x = o.x-25;
                }
                
                else if(this.prevX >= o.x + 95){
                    
                    
                    this.x = o.x+95;
                }
                
                else if(this.prevY >= o.y + 95){
                    
                    
                    this.y = o.y+95;
                }
            }
        }
    };
    
    this.aiBehave = function() {
         //rotation
            this.r = lerp(this.r,this.mAngle-90,0.06);
            
            
            //detecting closest player
            for(var i = 0;i < players.length;i++){
                var d = dist(this.x,this.y,players[i].x,players[i].y);
                this.distCP = dist(this.x,this.y,this.cP.x,this.cP.y);
                if(d < this.distCP && players[i] !== this && players[i].hp > 0){
                    this.cP = players[i];
                }
            }
            
            //detecting closest crate
            for(var i = 0;i < crates.length;i++){
                var d = dist(this.x,this.y,crates[i].x+35,crates[i].y+35);
                this.distCC = dist(this.x,this.y,this.cC.x+35,this.cC.y+35);
                if(d < this.distCC){
                    this.cC = crates[i];
                }
            }
            
            //detecting closest item
            for(var i = 0;i < items.length;i++){
                var d = dist(this.x,this.y,items[i].x,items[i].y);
                this.distCI = dist(this.x,this.y,this.cI.x,this.cI.y);
                if(d < this.distCI){
                    this.cI = items[i];
                }
            }
            
            //detecting best item in inv
            for(var i = this.pl.length;i > 0;i--){
                var it = this.pl[i];
                
                if(this.inv.indexOf(it) !== -1 && this.ammo[this.ammoL[it]] > 10){
                    this.bestI = this.inv[this.inv.indexOf(it)];
                }
            }
            
            
            //modes
            switch(this.mode){
                case "idle":
                    //{
                    
                    //moving
                    this.speed = 4;
                    this.mAngle = atan2(this.target.y-this.y,this.target.x-this.x);
                    this.x += cos(this.mAngle)*this.speed;
                    this.y += sin(this.mAngle)*this.speed;
                    this.targetSwitchT++;
                    
                    var td = dist(this.x,this.y,this.target.x,this.target.y);
                    
                    if(this.targetSwitchT >= 300 || td < 25){
                        this.target.x = random(this.x-600,this.x+600);
                        this.target.y = random(this.y-600,this.y+600);
                        this.targetSwitchT = 0;
                    }
                    
                    //using grappler
                    if(this.inv.indexOf("Grappling Gun") !== -1){
                        this.slot = this.inv.indexOf("Grappling Gun");
                        this.attack();
                    }
                    
                    //changing mode
                    if(this.hp < 40 && (this.inv.indexOf("Bandage") !== -1 || this.inv.indexOf("Med Kit") !== -1)){
                        
                        this.mode = "heal";
                            
                    }//healing
                    else if(dist(this.x,this.y,3000,3000) > stormS/2-3000){
                        this.mode = "escape";
                    }//escaping gas
                    else if(this.distCP < 400){
                        if(this.hp <= 40){
                            this.mode = "run";
                        }
                        else if(this.bestI !== "Hands" || players.length <= 3 || this.hp <= 60){
                            this.mode = "fight";
                        }
                        
                        
                    }//attacking or running from players
                    else if(this.distCI < 400){
                        if(this.inv[1] === "" ||
                            this.inv[2] === "" ||
                            this.inv[3] === "" ||
                            this.inv[4] === "" ){
                            this.mode = "pick";
                        }  
                        else if(
                            this.cI.t === "Shotgun Ammo" ||
                            this.cI.t === "MG Ammo" ||
                            this.cI.t === "Sniper Ammo" ||
                            this.cI.t === "Special Ammo" ||
                            this.cI.t === "Wood"){
                                this.mode = "pick";
                        }
                        else{
                            this.mode = "idle";
                        }
                    }//picking up
                    else if(this.distCC < 400){
                        this.mode = "loot";
                    }//looting
                    else if(this.shield < 60 && (this.inv.indexOf("Pill") !== -1 || this.inv.indexOf("Soda") !== -1)){
                        
                        this.mode = "shield";
                            
                    }//shielding
                    //}
                break; 
                case "escape":
                    //{
                    this.mAngle = atan2(this.target.y-this.y,this.target.x-this.x);
                    this.x += cos(this.mAngle)*this.speed;
                    this.y += sin(this.mAngle)*this.speed;
                    
                    this.target.x = 3000;
                    this.target.y = 3000;
                    
                    this.attack();
                    
                    //changing mode
                    if(dist(this.x,this.y,3000,3000) < stormS/2-3000){
                        this.mode = "idle";
                    }
                    //}
                break;    
                case "fight":
                    //{
                    
                    //moving
                    this.mAngle = atan2(this.cP.y-this.y,this.cP.x-this.x);
                    if(this.si === "" || this.si === "Hands"){
                        if(this.distCP > 40){
                            this.x += cos(this.mAngle)*this.speed;
                            this.y += sin(this.mAngle)*this.speed;
                        }    
                    }
                    else if(this.distCP > 250){
                        this.x += cos(this.mAngle)*this.speed;
                        this.y += sin(this.mAngle)*this.speed;
                    }
                    
                    //fighting
                    this.slot = this.inv.indexOf(this.bestI);
                    
                    if(this.distCP < 300){    
                        this.attack();
                    }
                    
                    if(this.cP.hp <= 0 || this.distCP > 400 || this.hp < 40){
                        this.cP = {x: -4000,y: -4000};
                        this.mode = "idle";
                    }
                    //}
                break; 
                case "run":
                    //{
                    this.mAngle = atan2(this.cP.y-this.y,this.cP.x-this.x)+180;
                    this.x += cos(this.mAngle)*this.speed;
                    this.y += sin(this.mAngle)*this.speed;
                    
                    this.slot = 5;
                    
                    if(this.coolDown < -100){    
                        this.attack();
                    }
                    if(this.distCP > 400){
                        this.mode = "idle";
                    }
                    //}
                break; 
                case "loot":
                    //{
                    this.mAngle = atan2(this.target.y-this.y,this.target.x-this.x);
                    this.x += cos(this.mAngle)*this.speed;
                    this.y += sin(this.mAngle)*this.speed;
                    
                    this.target.x = this.cC.x+35;
                    this.target.y = this.cC.y+35;
                    
                    if(this.cC.opened){
                        this.cC = {x: -4000,y:-4000};
                        this.mode = "idle";
                    }
                    //}
                break; 
                case "pick":
                    //{
                    this.mAngle = atan2(this.target.y-this.y,this.target.x-this.x);
                    this.x += cos(this.mAngle)*this.speed;
                    this.y += sin(this.mAngle)*this.speed;
                    
                    this.target.x = this.cI.x;
                    this.target.y = this.cI.y;
                    
                    if(this.cI.picked){
                        this.cI = {x: -4000,y:-4000};
                        this.mode = "idle";
                    }
                    //}
                break; 
                case "heal":
                    //{
                    this.mAngle = atan2(this.cP.y-this.y,this.cP.x-this.x)+180;
                    this.x += cos(this.mAngle)*this.speed;
                    this.y += sin(this.mAngle)*this.speed;
                    
                    if(this.inv.indexOf("Med Kit") !== -1){
                        this.slot = this.inv.indexOf("Med Kit");
                    }
                    else if(this.inv.indexOf("Bandage") !== -1){
                        this.slot = this.inv.indexOf("Bandage");
                    }
                    else{
                        this.mode = "idle";
                    }
                    
                    this.attack();
                    
                    if(this.hp > 80){
                        this.mode = "idle";
                    }
                    //}
                break; 
                case "shield":
                    //{
                    this.mAngle = atan2(this.target.y-this.y,this.target.x-this.x);
                    this.x += cos(this.mAngle)*this.speed;
                    this.y += sin(this.mAngle)*this.speed;
                    this.targetSwitchT++;
                    
                    var td = dist(this.x,this.y,this.target.x,this.target.y);
                    
                    if(this.targetSwitchT >= 300 || td < 25){
                        this.target.x = random(this.x-600,this.x+600);
                        this.target.y = random(this.y-600,this.y+600);
                        this.targetSwitchT = 0;
                    }
                    
                    //shielding
                    if(this.inv.indexOf("Pill") !== -1){
                        this.slot = this.inv.indexOf("Pill");
                    }
                    else if(this.inv.indexOf("Soda") !== -1){
                        this.slot = this.inv.indexOf("Soda");
                    }
                    else{
                        this.mode = "idle";
                    }
                    
                    this.attack();
                    
                    if(this.shield > 80){
                        this.mode = "idle";
                    }
                    
                    //}
                break;
            }
            
            if(this.hp <= 60){
                if(this.mode === "pick" || this.mode === "loot" || this.mode === "shield"){
                    
                }
            }
    };
    
    this.update = function() {
        this.prevX = this.x;
        this.prevY = this.y;
        
        //items
        this.si = this.inv[this.slot];
        
        for(var i = 0;i < 5;i++){
            if(this.inv[i] === "Med Kit" ||
                this.inv[i] === "Bandage" ||
                this.inv[i] === "Pill" ||
                this.inv[i] === "Soda"){
                    if(this.invAmts[i] <= 0){
                        this.invAmts[i] = 0;
                        this.inv[i] = "";
                    }
                }
        }
        
        //behaviour
        if(!this.ai){
            //rotation
            this.r = atan2(mouseY-height/2,mouseX-width/2)-90;
            
            //movement
            if(keys[UP] || keys[87]){
                
                this.y-=this.speed;
            }
            if(keys[DOWN] || keys[83]){
                
                this.y+=this.speed;
            }
            if(keys[RIGHT] || keys[68]){
                
                this.x+=this.speed;
            }
            if(keys[LEFT] || keys[65]){
                
                this.x-=this.speed;
            }
            
            
            this.brc--;
            
            //attack
            if(mouseIsPressed){
                this.attack();
            }
            else{
                this.healT = 0;
                this.speed = 4;
            }
            
               
        }
        else{
            
           this.aiBehave();
        }
        
        //collide
        for(var i = 0;i < obstacles.length;i++){
            this.collide(obstacles[i]);
        } 
        
        this.coolDown--;
        
        //damage
        this.dmgO -=5;
        this.sdi --;
        
        //dropping items when KO
        if(this.hp <= 0){
            
        }
        
        this.x = constrain(this.x,25,5975);
        this.y = constrain(this.y,25,5975);
    };
};

//inventory, ammo and hp and other ui things
var playerStats = function() {
    
    
    //inventory
    stroke(255);
    strokeWeight(2);
    
    fill(255, 255, 255,100);
    rect(525,530,50,50,10);
    rect(450,530,50,50,10);
    rect(375,530,50,50,10);
    rect(300,530,50,50,10);
    rect(225,530,50,50,10);
    rect(150,530,50,50,10);
    
    //items
    drawItem(175,555,0,1,players[0].inv[0]);
    drawItem(250,555,0,1,players[0].inv[1]);
    drawItem(325,555,0,1,players[0].inv[2]);
    drawItem(400,555,0,1,players[0].inv[3]);
    drawItem(475,555,0,1,players[0].inv[4]);
    drawItem(550,555,0,1,players[0].inv[5]);
    
    //amountts
    if(players[0].inv[1] === "Med Kit" ||
        players[0].inv[1] === "Bandage" ||
        players[0].inv[1] === "Pill" ||
        players[0].inv[1] === "Soda"){
        fill(0);
        textSize(15);
        text(players[0].invAmts[1],265,570);
    }
    if(players[0].inv[2] === "Med Kit" ||
        players[0].inv[2] === "Bandage" ||
        players[0].inv[2] === "Pill" ||
        players[0].inv[2] === "Soda"){
        fill(0);
        textSize(15);
        text(players[0].invAmts[2],340,570);
    }
    if(players[0].inv[3] === "Med Kit" ||
        players[0].inv[3] === "Bandage" ||
        players[0].inv[3] === "Pill" ||
        players[0].inv[3] === "Soda"){
        fill(0);
        textSize(15);
        text(players[0].invAmts[3],420,570);
    }
    if(players[0].inv[4] === "Med Kit" ||
        players[0].inv[4] === "Bandage" ||
        players[0].inv[4] === "Pill" ||
        players[0].inv[4] === "Soda"){
        fill(0);
        textSize(15);
        text(players[0].invAmts[4],490,570);
    }
    
    //selection
    if(players[0].slot === 0){
        stroke(0);
        noFill();
        rect(150,530,50,50,10);
    }
    else if(players[0].slot === 1){
        stroke(0);
        noFill();
        rect(225,530,50,50,10);
    }
    else if(players[0].slot === 2){
        stroke(0);
        noFill();
        rect(300,530,50,50,10);
    }
    else if(players[0].slot === 3){
        stroke(0);
        noFill();
        rect(375,530,50,50,10);
    }
    else if(players[0].slot === 4){
        stroke(0);
        noFill();
        rect(450,530,50,50,10);
    }
    else if(players[0].slot === 5){
        stroke(0);
        noFill();
        rect(525,530,50,50,10);
    }
    
    if(keys[49]){
        players[0].slot = 0;
    }
    else if(keys[50]){
        players[0].slot = 1;
    }
    else if(keys[51]){
        players[0].slot = 2;
    }
    else if(keys[52]){
        players[0].slot = 3;
    }
    else if(keys[53]){
        players[0].slot = 4;
    }
    else if(keys[54]){
        players[0].slot = 5;
    }
    
    
    
    //health
    stroke(255);
    strokeWeight(2);
    
    fill(255, 255, 255,100);
    rect(15,560,115,20,5);
    rect(15,530,115,20,5);
    
    fill(24, 135, 30);
    noStroke();
    rect(16,561,113/100*players[0].hp,18,5);
    
    fill(41, 128, 163);
    rect(16,531,113/100*players[0].shield,18,5);
    
    fill(0,0,0);
    textSize(15);
    text(players[0].hp+"/100",50,570);
    text(players[0].shield+"/100",50,540);
    
    //healing text
    if(players[0].healT > 1){
        noStroke();
        fill(0,150);
        ellipse(300,200,100,100);
                            
        noFill();
        stroke(255);
        strokeWeight(2);
        arc(300,200,100,100,0,players[0].healT*2);
                            
        fill(255);
        textSize(25);
        text(((-players[0].healT+180)/60).toFixed(1),300,180);
        textSize(12);
        text("Using "+players[0].si+"...",300,220);
    }
    
    //ammo
    stroke(255);
    strokeWeight(2);
    
    fill(255, 255, 255,100);
    rect(150,470,80,40,10);
    rect(240,470,80,40,10);
    rect(330,470,80,40,10);
    rect(420,470,80,40,10);
    rect(510,470,80,40,10);
    
    drawItem(170,490,0,0.8,"Shotgun Ammo");
    drawItem(260,490,0,0.8,"MG Ammo");
    drawItem(350,490,0,0.8,"Sniper Ammo");
    drawItem(440,490,0,0.8,"Special Ammo");
    drawItem(535,490,0,0.8,"Wood");
    
    fill(0);
    textSize(20);
    text(players[0].ammo[0],210,490);
    text(players[0].ammo[1],300,490);
    text(players[0].ammo[2],390,490);
    text(players[0].ammo[3],480,490);
    text(players[0].ammo[4],570,490);
    
    //descriptions
    
    //ammo
    if(mouseOn(150,470,80,40)){
        description(100,415,170,50,"Shotgun Ammo","Ammo for shotguns.");
    }
    if(mouseOn(240,470,80,40)){
        description(190,405,170,60,"MG Ammo","Ammo for machine\nguns.");
    }
    if(mouseOn(330,470,80,40)){
        description(280,415,170,50,"Sniper Ammo","Ammo for snipers.");
    }
    if(mouseOn(420,470,80,40)){
        description(370,400,180,65,"Special Ammo","Ammo for flamethrowers\n and rocket launchers.");
    }
    if(mouseOn(510,470,80,40)){
        description(425,415,170,50,"Wood","Used to build walls.");
    }
    
    //inventory
    if(mouseOn(150,530,50,50)){
        cursor(HAND);
        description(100,475,170,50,players[0].inv[0],"Punch things.");
        
        //selecting
        if(clicked && mouseButton === LEFT){
            players[0].slot = 0;
        }
    }
    if(mouseOn(225,530,50,50) && players[0].inv[1] !== ""){
        cursor(HAND);
        description(175,475,170,50,players[0].inv[1],"Right click to drop.");
        
        //dropping
        if(clicked && mouseButton === RIGHT){
            items.push(new Item(players[0].x,players[0].y,players[0].inv[1],players[0].invAmts[1]));
            players[0].inv[1] = "";
            players[0].invAmts[1] = 0;                    
        }
        
        //selecting
        if(clicked && mouseButton === LEFT){
            players[0].slot = 1;
        }
    }
    if(mouseOn(300,530,50,50) && players[0].inv[2] !== ""){
        cursor(HAND);
        description(250,475,170,50,players[0].inv[2],"Right click to drop.");
        
        //dropping
        if(clicked && mouseButton === RIGHT){
            items.push(new Item(players[0].x,players[0].y,players[0].inv[2],players[0].invAmts[2]));
            players[0].inv[2] = "";
            players[0].invAmts[2] = 0;                    
        }
        
        //selecting
        if(clicked && mouseButton === LEFT){
            players[0].slot = 2;
        }
    }
    if(mouseOn(375,530,50,50) && players[0].inv[3] !== ""){
        cursor(HAND);
        description(325,475,170,50,players[0].inv[3],"Right click to drop.");
        
        //dropping
        if(clicked && mouseButton === RIGHT){
            items.push(new Item(players[0].x,players[0].y,players[0].inv[3],players[0].invAmts[3]));
            players[0].inv[3] = "";
            players[0].invAmts[3] = 0;                    
        }
        
        //selecting
        if(clicked && mouseButton === LEFT){
            players[0].slot = 3;
        }
    }
    if(mouseOn(450,530,50,50) && players[0].inv[4] !== ""){
        cursor(HAND);
        description(400,475,170,50,players[0].inv[4],"Right click to drop.");
        
        //dropping
        if(clicked && mouseButton === RIGHT){
            items.push(new Item(players[0].x,players[0].y,players[0].inv[4],players[0].invAmts[4]));
            players[0].inv[4] = "";
            players[0].invAmts[4] = 0;                    
        }
        
        //selecting
        if(clicked && mouseButton === LEFT){
            players[0].slot = 4;
        }
    }
    if(mouseOn(525,530,50,50)){
        cursor(HAND);
        description(425,475,170,50,players[0].inv[5],"Build walls.");
        //selecting
        if(clicked && mouseButton === LEFT){
            players[0].slot = 5;
        }
    }
    
    
    //building
    if(players[0].si === "Blueprint"){
        
        //the example
        noStroke();
        fill(0, 0, 255,100);
        if(players[0].br === 0){
            rect(mouseX-100,mouseY-10,200,20);
        }
        else if(players[0].br === 1){
            rect(mouseX-10,mouseY-100,20,200);
        }
        
        //changing the direction
        if(keys[82] && players[0].brc <= 0){
            if(players[0].br === 0){
                players[0].br = 1;
            }
            else {
                players[0].br = 0;
            }
            players[0].brc = 20;
        }
        
    }
    
};



/** Scenes **/


var pAmt = 0;

var posSize = 0;
var kiwiAmt = 0;
var starAmt = 0;
var startKiwiAmt = 0;
var startStarAmt = 0;

var reset = function(which) {
    if(which === "game"){
        //generating players
        players = [];
        players.push(new Player(random(6000),random(6000),false,equiped));

        for(var i = 0;i < 49;i++){
            players.push(new Player(round(random(6000)),round(random(6000)),true,round(random(0,30))));
            players[i+1].ammo[4] = 100;
        }
        
        //generating obstacles
        obstacles = [];
        var oo = [
    "tree","tree2","tree3","tree","tree2","tree3","statue"
    ];//obstacle options
        for(var i = 0;i < 150;i++){
            obstacles.push(new Obstacle(random(6000),random(6000),200,200,oo[round(random(6))],0));
        }
        
        //generating crates
        crates = [];
        for(var i = 0;i < 100;i++){
            crates.push(new Crate(random(5900),random(5900)));
        }
        
        //emptying items array
        items = [];
        
        stormS = 15000;
    }
    else if(which === "matchmake"){
        pAmt = 0;
    }
    else if(which === "end"){
        posSize = 0;
        startKiwiAmt = 0;
        startStarAmt = 0;
        
        kiwiAmt = (50-players.length+1)*3;
        starAmt = (50-players.length+1)*2;
    }
};

buttons = [
    new Button(0,0,150,50,color(255),"Home",function(){
        transTo("menu");
    }),
    new Button(150,0,150,50,color(255),"How",function(){
        
        transTo("how");
    }),
    new Button(300,0,150,50,color(255),"Shop",function(){
        transTo("shop");}),
    new Button(450,0,150,50,color(255),"Rewards",function(){
        transTo("quest");}),
    new Button(200,350,200,70,color(15, 191, 41),"Battle",function(){
        reset("matchmake");
        transTo("matchmake");},15),
    new Button(400,370,150,50,color(3, 161, 24),"Buy",function(){
        if(kiwis >= current.cost){
            kiwis-=current.cost;
            current.bought = true;
        }
        },15),
    new Button(400,370,150,50,color(70, 178, 250),"Equip",function(){
        equiped = current.id;
        },15),    
    new Button(225,500,150,50,color(3, 150, 35),"Next ->",function(){
        transTo("menu");
        kiwis += kiwiAmt;
        stars += starAmt;
    },20),    
    new Button(200,400,200,70,color(15, 191, 41),"Claim!",function(){
        for(var i = 0;i < 6;i++){
            var q = questStats[i];
            if(q.xp <= stars && !q.claimed){
                
                if(q.type === "coins"){
                    kiwis+=q.amount;
                }
                else{
                    if(q.id === 29){
                        shopStats[30].bought = true;
                    }
                    else{
                        shopStats[29].bought = true;
                    }
                }
                
                q.claimed = true;
            }
            
        }
        },15),
        
];

//image loading function. credit to @Vortex
var curLoad = 0;
var load = function() {
    
    //style the text
    textFont(createFont("Trebuchet MS Bold"));
    textAlign(CENTER, CENTER);
    
    if (curLoad < Object.keys(imgs).length) {
        
        background(255, 0);
        
        //create the img variable
        var img = imgs[Object.keys(imgs)[curLoad]];
        
        //run the image as a function from imgs
        img.d();
        
        //get the object after its loaded
        imgs[Object.keys(imgs)[curLoad]] = get(0, 0, img.w, img.h);
        
        //end the snapshot
        background(0, 0, 0, 0);
        
        //add to curLoad so it loads the images
        curLoad ++;
        
        //once the imgs are loaded, change the scene
        if (curLoad === Object.keys(imgs).length) {
            menuBack();
            transTo("logo");
        
        }
        
    }
    
    //display loading screen
    
    background(255);
    
    fill(0);
    textSize(40);
    
    
    //text
    text("Loading...",300,250);
    
    textSize(15);
    text(curLoad +"/"+ Object.keys(imgs).length, 300, 350);
    
    noFill();
    stroke(0);
    strokeWeight(2);
    rect(200,375,200,30,10);
    
    noStroke();
    fill(0);
    rect(200,375,(200/Object.keys(imgs).length)*curLoad,30,10);
    
    
};


//Logo
var Logo = function() {
    
    
    this.colour = color(255, 255, 255);
    
    this.stage = 1;
    this.timer = 0;
    this.done = false;
    
    this.word = "WASHINGTON";
    this.letter = [];
    for(var i = 0;i < 10;i++){
        this.letter.push({
            x: 40*i+100,
            y: 700,
            c: this.word[i]
        });
    }//setting letters properties
    
    this.font = createFont("monospace Italic");
    
    
    this.face = function() {
        pushMatrix();
        translate(width/2+15,width/2-110);
        
        fill(this.colour);
        noStroke();
        
        //hat
        pushMatrix();
        rotate(-10);
        ellipse(0,-70,100,50);
        arc(0,0,350,160,180,360);
        popMatrix();
        
        //rest of profile
        stroke(this.colour);
        strokeWeight(5);
        strokeJoin(ROUND);
        
        beginShape();
        vertex(70,-15);
        vertex(80,23);
        vertex(70,29);
        vertex(105,70);
        vertex(100,75);
        vertex(70,75);
        vertex(75,95);
        vertex(70,100);
        vertex(75,105);
        vertex(70,110);
        vertex(80,130);
        vertex(70,140);
        vertex(30,135);
        vertex(17,160);
        vertex(30,163);
        vertex(15,205);
        vertex(-75,147);
        vertex(-87,115);
        bezierVertex(-110,60,-110,55,-85,11);
        
        endShape(CLOSE);
        
        //the tie
        pushMatrix();
        translate(-91,103);
        rotate(70);
        rect(-0,0,60,40,50);
        popMatrix();
        
        //noFill();
        beginShape();
        vertex(-106,165);
        bezierVertex(-174,140,-160,320,-240,237);
        bezierVertex(-169,298,-172,109,-119,130);
        endShape();
        
        
        popMatrix();
    };
    
    this.run = function() {
        this.face();
        
        pushStyle();
            textFont(this.font,40);
            fill(255, 0, 0);
            for(var i = 0;i < this.letter.length;i++){
                var l = this.letter[i];
                        
                text(l.c,l.x,l.y);
            }
        popStyle();    
        
        switch(this.stage) {
            case 1:
                this.colour = lerpColor(this.colour,color(255,0,0),0.01);
                if(this.colour === color(255,0,0)){
                    this.stage++;
                }
            break;   
            case 2:
                this.letter[0].y = lerp(this.letter[0].y,500,0.5);
                if(this.letter[0].y < 501){
                    this.letter[1].y = lerp(this.letter[1].y,500,0.5);
                }
                if(this.letter[1].y < 501){
                    this.letter[2].y = lerp(this.letter[2].y,500,0.5);
                }
                if(this.letter[2].y < 501){
                    this.letter[3].y = lerp(this.letter[3].y,500,0.5);
                }
                if(this.letter[3].y < 501){
                    this.letter[4].y = lerp(this.letter[4].y,500,0.5);
                }
                if(this.letter[4].y < 501){
                    this.letter[5].y = lerp(this.letter[5].y,500,0.5);
                }
                if(this.letter[5].y < 501){
                    this.letter[6].y = lerp(this.letter[6].y,500,0.5);
                }
                if(this.letter[6].y < 501){
                    this.letter[7].y = lerp(this.letter[7].y,500,0.5);
                }
                if(this.letter[7].y < 501){
                    this.letter[8].y = lerp(this.letter[8].y,500,0.5);
                }
                if(this.letter[8].y < 501){
                    this.letter[9].y = lerp(this.letter[9].y,500,0.5);
                    
                }
                if(this.letter[9].y < 501){
                    this.stage = 3;
                }
            break;  
            case 3:
               this.timer++;
               if(this.timer >= 120){
                   this.done = true;
               }
            break;    
        }
    };
    
    this.corner = function() {
        noStroke();
        fill(255);
        rect(500,515,100,85);
        
        pushMatrix();
        translate(495,504);
        scale(0.2);
        
        this.face();
        popMatrix();
        
        
        if(mouseX > 500 && mouseY > 515){
            cursor(HAND);
            if(clicked){
                println("https://www.khanacademy.org/computer-programming/winter-falcon-homepage/5620817250533376");
            }
        }
    };
}; 
var logo = new Logo();

//thumbnail
var thumb = function() {
    image(backImg,300,300);
    
    //title
    image(imgs.title,300,300,600,225);
    
    fill(3, 161, 14);
    textSize(40);
    text("8,000+ lines of code!",300,100);
};

//main menu
var menu = function() {
    image(backImg,300,300);
    
    //title
    image(imgs.title,300,100,400,160);
    
    //coins
    fill(0);
    textSize(20);
    text(kiwis,535,80);
    image(imgs.coin,580,80,25,25);
    
    //thumbanil
    if(keys[36]){
        scene = "thumb";
    }
    
    //buttons
    buttons[0].run();
    buttons[1].run();
    buttons[2].run();
    buttons[3].run();
    buttons[4].run();
};

//instructions
var how = function() {
    image(backImg,300,300);
    
    //title
    fill(0);
    textSize(40);
    text("How",300,100);
    
    textSize(20);
    text("Arrow Keys or WASD to move.\nClick to attack or use selected item.\nNum keys 1-6 to switch inventory slots.\nR to rotate building orientation.\nRight click on an item in your inventory\nto drop it.\nPunch trees to get wood.\n\nBe the last survivor to win!",300,300);
    
    
    //buttons
    buttons[0].run();
    buttons[1].run();
    buttons[2].run();
    buttons[3].run();
    
};

//shop
var shop = function() {
    image(backImg,300,300);
    
    //title
    fill(0);
    textSize(40);
    text("Shop",300,80);
    
    //coins
    fill(0);
    textSize(20);
    text(kiwis,535,80);
    image(imgs.coin,580,80,25,25);
    
    //skin select
    for(var i = 0; i < 5;i++){
        var s = shopStats[i];
        
        //background square
        if(current === s){
            stroke(0);
            strokeWeight(2);
        }
        else{
            noStroke();
        }
        fill(255);
        rect(i*62+25,150,60,60);
        
        //skin
        skins(i*62+55,180,0,0.7,{x:20,y:20},{x:-20,y:20},s.id);
        
        //lock/unlocked
        if(!s.bought){
            noStroke();
            fill(0,50);
            rect(i*62+25,150,60,60);
        }
        
        //interacting
        if(mouseOn(i*62+25,150,60,60)){
            cursor(HAND);
            if(clicked){
                current = s;
            }
        }
    }
    for(var i = 5; i < 10;i++){
        var s = shopStats[i];
        
        //background square
        if(current === s){
            stroke(0);
            strokeWeight(2);
        }
        else{
            noStroke();
        }
        fill(255);
        rect((i-5)*62+25,212,60,60);
        
        //skin
        skins((i-5)*62+55,242,0,0.7,{x:20,y:20},{x:-20,y:20},s.id);
        
        
        //lock/unlocked
        if(!s.bought){
            noStroke();
            fill(0,50);
            rect((i-5)*62+25,212,60,60);
        }
        
        //interacting
        if(mouseOn((i-5)*62+25,212,60,60)){
            cursor(HAND);
            if(clicked){
                current = s;
            }
        }
    }
    for(var i = 10; i < 15;i++){
        var s = shopStats[i];
        
        //background square
        if(current === s){
            stroke(0);
            strokeWeight(2);
        }
        else{
            noStroke();
        }
        fill(255);
        rect((i-10)*62+25,274,60,60);
        
        //skin
        skins((i-10)*62+55,304,0,0.7,{x:20,y:20},{x:-20,y:20},s.id);
        
        
        //lock/unlocked
        if(!s.bought){
            noStroke();
            fill(0,50);
            rect((i-10)*62+25,274,60,60);
        }
        
        //interacting
        if(mouseOn((i-10)*62+25,274,60,60)){
            cursor(HAND);
            if(clicked){
                current = s;
            }
        }
    }
    for(var i = 15; i < 20;i++){
        var s = shopStats[i];
        
        //background square
        if(current === s){
            stroke(0);
            strokeWeight(2);
        }
        else{
            noStroke();
        }
        fill(255);
        rect((i-15)*62+25,336,60,60);
        
        //skin
        skins((i-15)*62+55,366,0,0.7,{x:20,y:20},{x:-20,y:20},s.id);
        
        
        //lock/unlocked
        if(!s.bought){
            noStroke();
            fill(0,50);
            rect((i-15)*62+25,336,60,60);
        }
        
        //interacting
        if(mouseOn((i-15)*62+25,336,60,60)){
            cursor(HAND);
            if(clicked){
                current = s;
            }
        }
    }
    for(var i = 20; i < 25;i++){
        var s = shopStats[i];
        
        //background square
        if(current === s){
            stroke(0);
            strokeWeight(2);
        }
        else{
            noStroke();
        }
        fill(255);
        rect((i-20)*62+25,398,60,60);
        
        //skin
        skins((i-20)*62+55,428,0,0.7,{x:20,y:20},{x:-20,y:20},s.id);
        
        
        //lock/unlocked
        if(!s.bought){
            noStroke();
            fill(0,50);
            rect((i-20)*62+25,398,60,60);
        }
        
        //interacting
        if(mouseOn((i-20)*62+25,398,60,60)){
            cursor(HAND);
            if(clicked){
                current = s;
            }
        }
    }
    for(var i = 25; i < 31;i++){
        var s = shopStats[i];
        
        //background square
        if(current === s){
            stroke(0);
            strokeWeight(2);
        }
        else{
            noStroke();
        }
        fill(255);
        rect((i-25)*62+25,460,60,60);
        
        //skin
        skins((i-25)*62+55,490,0,0.7,{x:20,y:20},{x:-20,y:20},s.id);
        
        
        //lock/unlocked
        if(!s.bought){
            noStroke();
            fill(0,50);
            rect((i-25)*62+25,460,60,60);
        }
        
        //interacting
        if(mouseOn((i-25)*62+25,460,60,60)){
            cursor(HAND);
            if(clicked){
                current = s;
            }
        }
    }
    
    //buy a skin
    skins(475,200,0,2,{x:20,y:20},{x:-20,y:20},current.id);
    
    fill(0);
    textSize(30);
    text(current.name,475,300);
    
    if(!current.bought){
        if(current.cost <= kiwis){
            fill(0);
        } 
        else{
            fill(255, 0, 0);
        }
        textSize(20);
        if(current.cost !== -1){
            text(current.cost,475,350);
            image(imgs.coin,510,350,25,25);
        } 
        else{
            text("Get from Reward Path!",475,350);
        }
    }
    
    
    if(current.bought){
        buttons[6].run();
    }
    else if(current.cost !== -1){
        buttons[5].run();
    }
    
    if(current.id === equiped){
        buttons[6].label = "Equiped";
    }
    else{
         buttons[6].label = "Equip";
    }
    
    //buttons
    buttons[0].run();
    buttons[1].run();
    buttons[2].run();
    buttons[3].run();
    
    
};

//rewards / quest
var quests = function() {
    image(backImg,300,300);
    
    //title
    fill(0);
    textSize(40);
    text("Reward Path",300,80);
    
    textSize(15);
    text("Gain XP from battles to get rewards!",300,130);
    
    //xp
    fill(82, 183, 250);
    rect((498/600)*stars+20,313,70,35,20);
    fill(0);
    textSize(15);
    text(stars,(498/600)*stars+40,330);
    image(imgs.star,(498/600)*stars+70,330,25,25);
    if(stars > 600){
        stars = 600;
    }
    
    //progress line
    noStroke();
    fill(168, 168, 168);
    rect(50,295,500,10,20);
    
    fill(79, 155, 255);
    rect(51,296,(498/600)*stars,8,20);
    
    //marks
    for(var i = 0;i < 6;i++){
        var r = questStats[i];
        
        //marks
        fill(191, 191, 191);
        textSize(15);
        text(i*100+100,i*83+133,270);
        rect(i*83+133,280,2,15);
        
        //rewards
        stroke(122, 122, 122);
        strokeWeight(2);
        fill(255);
        rect(i*83+110,200,50,50);
        
        noStroke();
        
        if(r.type === "coins"){
            image(imgs.coin,i*83+135,215,20,20);
            fill(0);
            textSize(15);
            text(r.amount,i*83+135,235);
        }
        else{
            skins(i*83+135,225,0,0.5,{x: 20, y:20},{x:-20,y:20},r.id);
        }
        
        if(r.claimed){
            text("✅",i*83+155,245);
        }
    }
    
    //button functionality
    buttons[8].col = color(18, 161, 32);   
        
    
    //buttons
    
    buttons[0].run();
    buttons[1].run();
    buttons[2].run();
    buttons[3].run();
    buttons[8].run();
};

//fake match making 
var matchM = function() {
    image(backImg,300,300);
    
    fill(0);
    textSize(40);
    text("Searching for players...",300,100);
    
    textSize(20);
    text(floor(pAmt)+"/50 players found.",300,350);
    
    skins(300,250,0,1.5,{x: 20,y: 20},{x:-20,y: 20},equiped);
    
    if(pAmt < 50){
        pAmt+=0.3;
    }    
    if(pAmt >= 50){
        reset("game");
        transTo("game");
    }
};

//battle scene
var game = function() {
    minimap(0,0);
    background(0);
    
    
    cam.follow(players[0].x,players[0].y);
    
    
    
    //stuff moving with cam{
    pushMatrix();
    
    translate(-cam.x,-cam.y);
    
    
    //map
    arena();
    
    //items
    for(var i = 0;i < items.length;i++){
        if(cam.isInView(items[i].x,items[i].y,50,50)){
            items[i].draw();
            
        } 
        items[i].update();
        
        if(items[i].picked){
            items.splice(i,1);
        }
    }
    
    //players
    for(var i = 0;i < players.length;i++){
        if(cam.isInView(players[i].x,players[i].y,50,50)){    
            players[i].draw();
        }    
        players[i].update();
        if(players[i].hp <= 0){
            players[i].size-=0.05;
            if(players[i].size <= 0){
                
                //dropping items
                if(players[i].ammo[0] > 0){
                items.push(new Item(players[i].x,players[i].y,"Shotgun Ammo",players[i].ammo[0]));
            }   
                if(players[i].ammo[1] > 0){
                    items.push(new Item(players[i].x,players[i].y,"MG Ammo",players[i].ammo[1]));
            }  
                if(players[i].ammo[2] > 0){
                    items.push(new Item(players[i].x,players[i].y,"Sniper Ammo",players[i].ammo[2]));
            }   
                if(players[i].ammo[3] > 0){
                    items.push(new Item(players[i].x,players[i].y,"Special Ammo",players[i].ammo[3]));
            } 
                if(players[i].ammo[4] > 0){
                    items.push(new Item(players[i].x,players[i].y,"Wood",players[i].ammo[4]));
            } 
            
            
                if(players[i].inv[1] !== ""){
                    items.push(new Item(players[i].x,players[i].y,players[i].inv[1],players[i].invAmts[1]));
                }
                if(players[i].inv[2] !== ""){
                    items.push(new Item(players[i].x,players[i].y,players[i].inv[2],players[i].invAmts[2]));
                }
                if(players[i].inv[3] !== ""){
                    items.push(new Item(players[i].x,players[i].y,players[i].inv[3],players[i].invAmts[3]));
                }
                if(players[i].inv[4] !== ""){
                    items.push(new Item(players[i].x,players[i].y,players[i].inv[4],players[i].invAmts[4]));
                }
            
                //removing
                players.splice(i,1);
            }
        }
    }
    
    //obstacles
    for(var i = 0;i < obstacles.length;i++){
        if(cam.isInView(obstacles[i].x,obstacles[i].y,obstacles[i].w,obstacles[i].h)){
            obstacles[i].draw();
            if(obstacles[i].hp <= 0){
                obstacles.splice(i,1);
            }
        }    
    }
    
    //crates
    for(var i = 0;i < crates.length;i++){
        if(cam.isInView(crates[i].x,crates[i].y,70,70)){
            crates[i].draw();
            
        } 
        crates[i].update();
        
        if(crates[i].opened){
            crates.splice(i,1);
        }
    }
    
    //bullets
    for(var i = 0;i < bullets.length;i++){
        if(cam.isInView(bullets[i].x,bullets[i].y,bullets[i].size,bullets[i].size) || bullets[i].type === "hook"){
            bullets[i].draw();
            
        } 
        bullets[i].update();
            if(bullets[i].ded){
                bullets.splice(i,1);
            }
    }
    
    
    
    //particles
    partsRun();
    
    //storm
    storm();
    
    if(debugin){
        stroke(255, 0, 0);
        strokeWeight(1);
        line(players[0].x,players[0].y,players[0].cP.x,players[0].cP.y);
    }    
    
    popMatrix();
    //}
    
    //UI{
    
    //minimap
    image(mImg,510,85,150,150);
    
    //storm timer
    fill(255);
    textSize(15);
    if(round(aStormT) !== 0){
        text("Storm moving in: "+round(aStormT),515,182);
    } 
    else{
        text("Storm moving now",515,182);
    }
    
    //players left
    text("Players left: "+players.length,515,200);
    
    //player stuff
    playerStats();
    
    //losing or winning
    if(players[0].ai || players.length < 2){
        reset("end");
        transTo("end");
    }
    
    //}
    
};

//lose / win scene
var end = function() {
    image(backImg,300,300);
    
    //title
    fill(0);
    textSize(40);
    text("Battle Over",300,100);
    
    //player
    skins(300,250,0,2,{x: 20,y: 20},{x:-20,y: 20},equiped);
    
    
    //position
    if(players.length < 5){
        fill(2, 173, 22);
    } 
    else{
        fill(0);
    }
    textSize(posSize);
    
    pushMatrix();
    translate(230,190);
    rotate(-25);
    
    text("#"+players.length,0,0);
    
    popMatrix();
    
    //rewards
    fill(0);
    textSize(30);
    text("+"+round(startKiwiAmt),300,400);
    
    text("+"+round(startStarAmt),300,450);
    
    //coin graphics
    image(imgs.coin,350,400,25,25);
    image(imgs.star,350,450,25,25);
    
    startKiwiAmt = lerp(startKiwiAmt,kiwiAmt,0.06);
    startStarAmt = lerp(startStarAmt,starAmt,0.06);
    
    posSize = lerp(posSize,30,0.06);
    
    buttons[7].run();
};


draw = function() {
    cursor(ARROW);
    switch(scene){
        case "load":
            load();
            
        break; 
        case "logo":
            background(255);
            logo.run();
            if(logo.done){
                transTo("menu");
            }
        break; 
        case "thumb":
            thumb();
        break;    
        case "menu":
            menu();
        break; 
        case "how":
            how();
        break; 
        case "shop":
            shop();
        break; 
        case "quest":
            quests();
        break;    
        case "matchmake":
            matchM();
        break; 
        case "game":
            game();
        break;  
        case "end":
            end();
        break;    
    } 
    
    fill(0);
    textSize(12);
    text(this.__frameRate.toFixed(1)+" fps", 35, 590);
        
    
    clicked = false;
    
    trans.run();
};

