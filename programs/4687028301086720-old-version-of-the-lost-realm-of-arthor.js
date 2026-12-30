/*
Date started: Jan 24 2020
Date finished: Apr 12 2022

This program was inspired by several things, including:

The Secret World, by Green Ghost,
Rusty Rotating Cogs, by KWC.

Also influenced by:

Donkey Kong Country Returns,
Pitfall: The Mayan Adventure.

If you have any questions please feel free to ask.
*/

// Paste your save code here and hit restart.
var saveCode = "";
// Make sure the closing quotation mark is right after the last letter; sometimes you can accidentally copy/paste a line break as well.

// Please note: the save code does not store your photos from the photo album; they are saved when you restart the program but reloading the page will cause them to be lost forever. If you want to keep any, right click on an image and select "save image as..." from the dropdown.

/*
    "
    chars 0-5: key string
    chars 6-37: levels 0-16 locked and/or completed
    chars 38-48: runes collected
    chars 49-51: tutorial finished, boomerang unlocked, crown found
    chars 52-54: quantities of items purchased
    chars 55-end: player's gold
    "
*/ 

// stops Oh Noes from causing problems during loading {
var setTimeout = function(){
    this[["KAInfiniteLoopSetTimeout"]](10000);
};
setTimeout();

/*
// Credit to Daniel (@dkareh)
(function(){
    return this;
})().LoopProtector.prototype.leave = function() {};
*/
// }

// global variables {

// which scene we are in
var scene = "Load";

// for keystroke handling
var keys = [], pressed = false, released = false;
keyPressed = function(){
    keys[keyCode] = true;
    pressed = keyCode;
};
keyReleased = function(){
    keys[keyCode] = false;
    released = keyCode;
};

// for scene transitions
var trans = {
    active: false,
    size: 0,
    nxt: null
};
var changeScene = function(){
    if(trans.active){
        noStroke();
        
        if(trans.size < 255){
            fill(0, trans.size);
        }
        
        else if(trans.size < 550){
            fill(0, 550-trans.size);
            scene = trans.nxt;
        }
        
        else{
            noFill();
            trans.active = false;
            trans.size = 0;
        }
        
        trans.size += 10;
        
        rect(0, 0, width, height);
    }
};

// for resetting a level
var resetLevel = false;

// for decreasing lag on slow computers (you can also change this in "options")
var delag = delag || false;

// image for pausing the game
var gameImg;

// cogs array
var cogs = [];

// items
var freeze, heartBoost, goldenCog;

// frame rate--60 is a little fast for some computers
var FPS = 30;

// save code printing
var getSaveCode = function(){};

// for the inventory
var inventX = 0, inventS = 50;

// variables for menu animations
var anim = {
    arthor: -2000,
    arthorSpeed: 0,
    
    shake: 0,
    shakeSpeed: 0,
    
    falls: {
        foam: [],
        waves: []
    },
    
    moneyFlash: 0,
    
    infoIndex: 0,
    
    albumTimer: true,
    albumT: 255
};

// loading
var loadIndex = 0;
var loaded = false;
// }

// levels array
var levels = levels || [];

// positions of paths in the map scene {
// coordinates for drawing the beziers for the paths
var pathPos = pathPos || [
    [[150, 80, 150, 120, 100, 110, 100, 150], 0],
    [[100, 150, 100, 180, 170, 180, 170, 210], 0],
    [[170, 210, 130, 210, 90, 210, 90, 250], 0],
    [[170, 210, 170, 260, 200, 250, 200, 300], 0],
    [[200, 300, 200, 340, 180, 350, 120, 350], 0],
    [[200, 300, 240, 300, 240, 250, 280, 250], 0],
    [[280, 250, 280, 290, 340, 290, 340, 330], 0],
    [[280, 250, 280, 210, 330, 210, 330, 170], 0],
    [[330, 170, 330, 130, 280, 130, 280, 90], 0],
    [[330, 170, 370, 170, 370, 120, 410, 120], 0],
    [[410, 120, 410, 80, 460, 80, 460, 40], 0],
    [[410, 120, 460, 115, 510, 120, 510, 150], 0],
    [[510, 150, 510, 190, 460, 190, 460, 230], 0],
    [[460, 230, 460, 265, 520, 265, 520, 300], 0],
    [[520, 300, 520, 320, 500, 350, 450, 350], 0]
];

// draw a portion of a bezier curve
var bez = function(start, end, points){
    // Returns number of possible commitees of r from n, or "n choose r". For more information, go here:
    // https://en.wikipedia.org/wiki/Binomial_coefficient
    var choose = function(n, r){
        var num = 1; // numerator
        var den = 1; // denomiator
        
        for(var i = 0; i < r; i++){
            num *= n-i;
        }
        
        for(i = 2; i <= r; i++){
            den *= i;
        }
        
        return num/den;
    };
    
    // returns a particular point on the curve
    var getPoint = function(t){
        // returns the n-degree term in the polynomial for the point on the curve
        var getTerm = function(n){
            return choose((points.length)/2-1, n)*pow((1-t), (points.length)/2-1-n)*pow(t, n);
        };
        
        // set x and y to zero
        var x = 0, y = 0;
        
        // go through all the terms in the polynomial and add them to x and y one by one
        for(var i = 0; i < points.length; i += 2){
            var x1 = points[i];
            var y1 = points[i+1];
            
            x += getTerm(i/2, t)*x1;
            y += getTerm(i/2, t)*y1;
        }
        
        // we're all set!
        return {x: x, y: y};
    };
    
    // draw all the points
    for(var t = start; t <= end; t += 0.001){
        var p = getPoint(t);
        
        var x = p.x;
        var y = p.y;
        
        point(x, y);
    }
};
// }

// homemade font
var myText = function(message, x, y, s, c){
    if(typeof message === "string"){
        message = message.toLowerCase();
    }
    
    var tx = 0, ty = 0;
    
    var drawChar = function(char, x, y){
        pushMatrix();
        translate(x, y);
        scale(s/50);
        
        // I don't recommend doing this yourself; it's a LOT of work. You're welcome to use mine if you want, although I would appreciate it if you gave credit.
        switch(char){
            case "a":{
                noStroke();
                fill(c);
                quad(0, 0, 30, -50, 40, -50, 10, 0);
                quad(30, -50, 40, -50, 50, 0, 40, 0);
                quad(15, -25, 45, -25, 47, -15, 12, -15);
                
                tx += 60*s/50;
            }break;
            case "b":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                
                stroke(c);
                noFill();
                strokeWeight(10);
                bezier(15, -45, 40, -45, 35, -25, 11, -25);
                bezier(11, -25, 39, -25, 35, -5, 10, -5);
                strokeWeight(1);
                noStroke();
                
                tx += 40*s/50;
            }break;
            case "c":{
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(35, -8, -15, 10, 5, -60, 35, -40);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "d":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(15, -45, 50, -45, 50, -5, 8, -5);
                
                strokeWeight(1);
                
                tx += 50*s/50;
            }break;
            case "e":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                quad(10, -50, 40, -50, 38, -40, 8, -40);
                quad(6, -30, 30, -30, 28, -20, 4, -20);
                quad(2, -10, 32, -10, 30, 0, 0, 0);
                
                tx += 40*s/50;
            }break;
            case "f":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                quad(10, -50, 40, -50, 38, -40, 8, -40);
                quad(6, -30, 30, -30, 28, -20, 4, -20);
                
                tx += 40*s/50;
            }break;
            case "g":{
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(40, -20, 10, 30, -20, -50, 40, -45);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                noStroke();
                fill(c);
                quad(46, -28, 44, -18, 20, -18, 22, -28);
                
                tx += 50*s/50;
            }break;
            case "h":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                quad(30, 0, 40, -50, 50, -50, 40, 0);
                quad(6, -30, 46, -30, 44, -20, 4, -20);
                
                tx += 50*s/50;
            }break;
            case "i":{
                noStroke();
                fill(c);
                quad(10, -50, 40, -50, 38, -40, 8, -40);
                quad(20, -50, 30, -50, 20, 0, 10, 0);
                quad(0, 0, 2, -10, 32, -10, 30, 0);
                
                tx += 40*s/50;
            }break;
            case "j":{
                noStroke();
                fill(c);
                quad(10, -50, 40, -50, 38, -40, 8, -40);
                
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(25, -50, 25, -25, 15, 15, 2, -15);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "k":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                quad(5, -25, 37, -50, 50, -50, 15, -22);
                quad(5, -25, 27, 0, 40, 0, 15, -28);
                
                tx += 50*s/50;
            }break;
            case "l":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                quad(0, 0, 2, -10, 32, -10, 30, 0);
                
                tx += 40*s/50;
            }break;
            case "m":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                quad(10, -50, 20, 0, 30, 0, 20, -50);
                quad(20, 0, 30, 0, 60, -50, 50, -50);
                quad(40, 0, 50, -50, 60, -50, 50, 0);
                
                tx += 60*s/50;
            }break;
            case "n":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                quad(10, -50, 20, 0, 30, 0, 20, -50);
                quad(20, 0, 30, -50, 40, -50, 30, 0);
                
                tx += 40*s/50;
            }break;
            case "o":{
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(30, -45, 10, -50, 0, 0, 20, -5);
                bezier(25, -45, 55, -50, 40, 0, 15, -5);
                
                strokeWeight(1);
                
                tx += 50*s/50;
            }break;
            case "p":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                
                stroke(c);
                noFill();
                strokeWeight(10);
                
                bezier(15, -45, 40, -45, 35, -25, 11, -20);
                
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "q":{
                noStroke();
                fill(c);
                quad(20, -20, 30, -20, 40, 0, 30, 0);
                
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(30, -45, 10, -50, 0, 0, 20, -5);
                bezier(25, -45, 55, -50, 40, 0, 15, -5);
                
                strokeWeight(1);
                
                tx += 50*s/50;
            }break;
            case "r":{
                noStroke();
                fill(c);
                quad(0, 0, 10, -50, 20, -50, 10, 0);
                
                stroke(c);
                noFill();
                strokeWeight(10);
                
                bezier(15, -45, 40, -45, 35, -25, 11, -20);
                
                strokeWeight(1);
                
                noStroke();
                fill(c);
                quad(5, -25, 16, -25, 35, 0, 24, 0);
                
                tx += 40*s/50;
            }break;
            case "s":{
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(40, -40, 20, -55, 0, -35, 20, -25);
                bezier(20, -25, 40, -15, 20, 10, 0, -10);
                point(20, -25);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "t":{
                noStroke();
                fill(c);
                quad(10, -50, 40, -50, 38, -40, 8, -40);
                quad(20, -50, 30, -50, 20, 0, 10, 0);
                
                tx += 40*s/50;
            }break;
            case "u":{
                noStroke();
                fill(c);
                quad(10, -50, 5, -25, 15, -25, 20, -50);
                quad(40, -50, 35, -25, 45, -25, 50, -50);
                
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(10, -25, 5, 4, 35, 4, 40, -25);
                
                strokeWeight(1);
                
                tx += 50*s/50;
            }break;
            case "v":{
                noStroke();
                fill(c);
                rect(10, -50, 10, 50);
                quad(10, 0, 40, -50, 50, -50, 20, 0);
                
                tx += 50*s/50;
            }break;
            case "w":{
                noStroke();
                fill(c);
                rect(10, -50, 10, 50);
                quad(10, 0, 30, -50, 40, -50, 20, 0);
                rect(30, -50, 10, 50);
                quad(30, 0, 50, -50, 60, -50, 40, 0);
                
                tx += 50*s/50;
            }break;
            case "x":{
                noStroke();
                fill(c);
                quad(0, 0, 40, -50, 50, -50, 10, 0);
                quad(10, -50, 20, -50, 40, 0, 30, 0);
                
                tx += 50*s/50;
            }break;
            case "y":{
                noStroke();
                fill(c);
                quad(10, -50, 20, -50, 25, -25, 15, -25);
                quad(25, -25, 15, -25, 30, -50, 40, -50);
                quad(15, -25, 25, -25, 20, 0, 10, 0);
                
                tx += 40*s/50;
            }break;
            case "z":{
                noStroke();
                fill(c);
                quad(0, 0, 2, -10, 42, -10, 40, 0);
                quad(10, -50, 50, -50, 48, -40, 8, -40);
                quad(2, -10, 15, -10, 48, -40, 35, -40);
                
                tx += 50*s/50;
            }break;
            
            case " ":{
                tx += 35*s/50;
            }break;
            case "\n":{
                tx = 0;
                ty += 100*s/50;
            }break;
            
            case "1":{
                noStroke();
                fill(c);
                quad(0, 0, 2, -10, 32, -10, 30, 0);
                quad(12, -10, 22, -10, 30, -50, 20, -50);
                triangle(20, -50, 7, -35, 18, -35);
                
                tx += 40*s/50;
            }break;
            case "2":{
                noStroke();
                fill(c);
                quad(0, 0, 30, 0, 32, -10, 2, -10);
                
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(4, -5, 40, -25, 40, -60, 13, -40);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "3":{
                noStroke();
                fill(c);
                quad(10, -50, 40, -50, 38, -40, 8, -40);
                quad(4, -20, 6, -30, 40, -50, 38, -40);
                quad(6, -30, 16, -30, 14, -20, 4, -20);
                
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(7, -25, 40, -30, 35, 0, 0, -5);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "4":{
                noStroke();
                fill(c);
                quad(20, 0, 30, 0, 40, -50, 30, -50);
                quad(30, -50, 4, -22, 2, -10, 28, -38);
                quad(4, -20, 2, -10, 42, -10, 44, -20);
                
                tx += 50*s/50;
            }break;
            case "5":{
                noStroke();
                fill(c);
                quad(10, -50, 40, -50, 38, -40, 8, -40);
                quad(8, -40, 18, -40, 14, -20, 4, -20);
                
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(7, -25, 40, -30, 35, 0, 0, -5);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "6":{
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(35, -45, 10, -50, 0, 0, 20, -5);
                bezier(15, -5, 40, 0, 30, -40, 10, -20);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "7":{
                noStroke();
                fill(c);
                quad(10, -50, 40, -50, 38, -40, 8, -40);
                quad(28, -40, 38, -40, 10, 0, 0, 0);
                
                tx += 40*s/50;
            }break;
            case "8":{
                strokeWeight(10);
                stroke(c);
                noFill();
                
                ellipse(18, -15, 23, 23);
                ellipse(21, -37, 17, 17);
                
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "9":{
                noStroke();
                fill(c);
                quad(23, -22, 33, -22, 15, 0, 5, 0);
                
                strokeWeight(10);
                stroke(c);
                noFill();
                
                ellipse(18, -32, 25, 25);
                
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "0":{
                noStroke();
                fill(c);
                quad(19, -20, 29, -20, 31, -30, 21, -30);
                
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(30, -45, 10, -50, 0, 0, 20, -5);
                bezier(25, -45, 55, -50, 40, 0, 15, -5);
                
                strokeWeight(1);
                
                tx += 50*s/50;
            }break;
            
            case ":":{
                noStroke();
                fill(c);
                quad(0, 0, 2, -10, 12, -10, 10, 0);
                quad(5, -25, 7, -35, 17, -35, 15, -25);
                
                tx += 20*s/50;
            }break;
            case "+":{
                noStroke();
                fill(c);
                quad(4, -20, 6, -30, 36, -30, 34, -20);
                quad(12, -10, 22, -10, 28, -40, 18, -40);
                
                tx += 40*s/50;
            }break;
            case "-":{
                noStroke();
                fill(c);
                quad(4, -20, 6, -30, 36, -30, 34, -20);
                
                tx += 40*s/50;
            }break;
            case "*":{
                noStroke();
                fill(c);
                quad(2, -10, 12, -10, 38, -40, 28, -40);
                quad(22, -10, 32, -10, 18, -40, 8, -40);
                
                tx += 40*s/50;
            }break;
            case "/":{
                noStroke();
                fill(c);
                
                quad(0, 0, 30, -50, 40, -50, 10, 0);
                
                tx += 50*s/50;
            }break;
            case ".":{
                noStroke();
                fill(c);
                quad(0, 0, 2, -10, 12, -10, 10, 0);
                
                tx += 20*s/50;
            }break;
            case ",":{
                noStroke();
                fill(c);
                quad(0, 0, 2, -10, 12, -10, 10, 0);
                triangle(2, 10, 4, 0, 10, 0);
                
                tx += 20*s/50;
            }break;
            case "\"":{
                noStroke();
                fill(c);
                quad(8, -40, 18, -40, 16, -30, 6, -30);
                triangle(16, -50, 14, -40, 8, -40);
                
                quad(23, -40, 33, -40, 31, -30, 21, -30);
                triangle(31, -50, 29, -40, 23, -40);
                
                tx += 30*s/50;
            }break;
            case "'":{
                noStroke();
                fill(c);
                quad(10, -50, 20, -50, 18, -40, 8, -40);
                triangle(10, -30, 12, -40, 18, -40);
                
                tx += 15*s/50;
            }break;
            case "!":{
                noStroke();
                fill(c);
                quad(0, 0, 2, -10, 12, -10, 10, 0);
                quad(6, -20, 12, -20, 20, -50, 10, -50);
                
                tx += 20*s/50;
            }break;
            case "?":{
                noStroke();
                fill(c);
                quad(10, 0, 12, -10, 22, -10, 20, 0);
                
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(18, -15, 18, -35, 50, -50, 10, -45);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                tx += 40*s/50;
            }break;
            case "$":{
                strokeCap(SQUARE);
                strokeWeight(10);
                stroke(c);
                noFill();
                
                bezier(40, -40, 20, -55, 0, -35, 20, -25);
                bezier(20, -25, 40, -15, 20, 10, 0, -10);
                point(20, -25);
                
                strokeCap(ROUND);
                strokeWeight(1);
                
                noStroke();
                fill(c);
                quad(10, 0, 20, -50, 30, -50, 20, 0);
                
                tx += 40*s/50;
            }break;
            case "%":{
                noStroke();
                fill(c);
                
                quad(0, 0, 40, -50, 50, -50, 10, 0);
                
                strokeWeight(8);
                stroke(c);
                noFill();
                
                ellipse(15, -40, 12, 12);
                ellipse(35, -10, 12, 12);
                
                strokeWeight(1);
                
                tx += 50*s/50;
            }break;
        }
        
        popMatrix();
    };
    
    fill(c);
    for(var i = 0; i < message.length; i++){
        var char = message[i];
        
        drawChar(char, x+tx, y+ty, s);
    }
    
    return tx-10*s/50;
};

// credit to KWC for using this as a replacement for "new"
var newObj = function(obj, a, b, c, d, e, f){
    var newInst = Object.create(obj.prototype);
    obj.call(newInst, a, b, c, d, e, f);
    return newInst;
};

// sparkle effects {
var Sparkle = function(x, y){
    this.x = x;
    this.y = y;
    
    this.init = function(){
        this.on = true;
        
        this.array = [];
        for(var i = 0; i < 3; i++){
            this.array.push({
                on: true,
                s: 0,
                rs: round(random(-10, 10)),
                ss: round(random(5, 25))/100
            });
        }
        
        this.array[0].x = -15;
        this.array[0].y = -5;
        this.array[0].r = 45;
        
        this.array[1].x = 15;
        this.array[1].y = -10;
        this.array[1].r = 0;
        
        this.array[2].x = 5;
        this.array[2].y = 5;
        this.array[2].r = 0;
    };
    
    this.init();
    
    this.spark = function(x, y, r, s){
        pushMatrix();
        translate(x, y);
        rotate(r);
        scale(s);
        
        noStroke();
        fill(255, 255, 150);
        beginShape();
        
        vertex(0, -10);
        bezierVertex(0, 0, 0, 0, -10, 0);
        bezierVertex(0, 0, 0, 0, 0, 10);
        bezierVertex(0, 0, 0, 0, 10, 0);
        bezierVertex(0, 0, 0, 0, 0, -10);
        
        endShape();
        
        popMatrix();
    };
};
Sparkle.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    scale(this.s);
    
    for(var i = 0; i < this.array.length; i++){
        var obj = this.array[i];
        
        if(obj.on){
            this.spark(obj.x, obj.y, obj.r, obj.s);
        }
    }
    
    popMatrix();
};
Sparkle.prototype.update = function(){
    var sum = 0;
    
    for(var i = 0; i < this.array.length; i++){
        var obj = this.array[i];
        
        if(obj.on){
            obj.s += obj.ss;
            if(obj.s >= 1){
                obj.ss *= -1;
            }
            
            if(obj.s <= 0){
                obj.on = false;
            }
            
            obj.r += obj.rs;
            obj.r %= 360;
        }
        
        else{
            sum++;
        }
    }
    
    if(sum === this.array.length){
        this.on = false;
    }
};
Sparkle.prototype.display = function(){
    this.update();
    this.draw();
};

var sparkles = [];
var addSparkle = function(x, y){
    var found = false;
    
    for(var i = 0; i < sparkles.length; i++){
        if(!sparkles[i].on){
            sparkles[i].x = x;
            sparkles[i].y = y;
            sparkles[i].init();
            
            found = true;
            break;
        }
    }
    
    if(!found){
        sparkles.push(newObj(Sparkle, x, y));
    }
};
// }

// items for shop {
freeze = {
    name: "Freeze",
    desc: "allows you to freeze nearby enemies",
    cost: 50,
    qty: 0,
    icon: function(x, y, animate){
        if(animate === undefined || delag){
            animate = true;
        }
        
        pushMatrix();
        translate(x, y);
        
        if(animate){
            if(this.particles.length < 50){
                this.particles.push({
                    x: round(random(-18, 18)),
                    y: round(random(-18, 18)),
                    
                    speed: {
                        x: random(-2, 2),
                        y: random(-0.5, -3),
                        s: random(0.1, 0.5)
                    },
                    
                    s: 0,
                    c: lerpColor(color(0, 123, 255), color(255), random()),
                    t: 255
                });
                
                this.particles.push({
                    x: round(random(-18, 18)),
                    y: round(random(-18, 18)),
                    
                    speed: {
                        x: random(-2, 2),
                        y: random(-0.5, -3),
                        s: random(0.1, 0.5)
                    },
                    
                    s: 0,
                    c: lerpColor(color(0, 123, 255), color(255), random()),
                    t: 255
                });
            }
            
            noStroke();
            
            for(var i = 0; i < this.particles.length; i++){
                var part = this.particles[i];
                
                part.x += part.speed.x;
                part.y += part.speed.y;
                part.s += part.speed.s;
                
                part.t -= 15;
                if(part.t <= 0){
                    part.x = round(random(-18, 18));
                    part.y = round(random(-18, 18));
                    
                    part.speed = {
                        x: random(-2, 2),
                        y: random(-0.5, -3),
                        s: random(0.1, 0.5)
                    };
                        
                    part.s = 0;
                    part.c = lerpColor(color(0, 123, 255), color(255), random());
                    part.t = 255;
                }
                
                fill(part.c, part.t);
                ellipse(part.x, part.y, part.s, part.s);
            }
        }
        
        strokeWeight(3);
        stroke(0, 183, 255);
        
        line(0, -20, 0, 20);
        line(-10*sqrt(3), -10, 10*sqrt(3), 10);
        line(-10*sqrt(3), 10, 10*sqrt(3), -10);
        
        line(0, -8, 4*sqrt(3), -4);
        line(4*sqrt(3), -4, 4*sqrt(3), 4);
        line(0, 8, 4*sqrt(3), 4);
        line(-4*sqrt(3), 4, 0, 8);
        line(-4*sqrt(3), -4, -4*sqrt(3), 4);
        line(0, -8, -4*sqrt(3), -4);
        
        line(0, -14, -3*sqrt(3), -17);
        line(0, -14, 3*sqrt(3), -17);
        
        line(7*sqrt(3), -7, 7*sqrt(3), -13);
        line(7*sqrt(3), -7, 10*sqrt(3), -4);
        
        line(7*sqrt(3), 7, 7*sqrt(3), 13);
        line(7*sqrt(3), 7, 10*sqrt(3), 4);
        
        line(0, 14, -3*sqrt(3), 17);
        line(0, 14, 3*sqrt(3), 17);
        
        line(-7*sqrt(3), -7, -7*sqrt(3), -13);
        line(-7*sqrt(3), -7, -10*sqrt(3), -4);
        
        line(-7*sqrt(3), 7, -7*sqrt(3), 13);
        line(-7*sqrt(3), 7, -10*sqrt(3), 4);
        
        strokeWeight(1);
        
        popMatrix();
    },
    
    uses: 3,
    particles: [],
    rad: 0,
    t: 255,
    trans: 0,
    timer: 0,
    display: function(){
        if(dist(mouseX, mouseY, 575, 475) < 20 && this.timer === 0){
            cursor(HAND);
            
            if(this.uses > 0 && this.rad === 0){
                var that = this;
                
                mouseClicked = function(){
                    that.rad += 20;
                    that.uses--;
                    that.timer = 300;
                };
            }
        }
        
        if(this.rad > 0 && this.t > 0){
            this.rad += 75;
            this.t -= 15;
        }
        
        fill(0, 183, 255, this.t);
        ellipse(575, 475, this.rad, this.rad);
        
        if(this.t <= 0){
            this.rad = 0;
            this.t = 255;
        }
        
        if(this.timer > 0){
            this.timer--;
        }
    }
};
heartBoost = {
    name: "Heart Boost",
    desc: "adds an extra heart to your health meter",
    cost: 75,
    qty: 0,
    icon: function(x, y){
        pushMatrix();
        translate(x, y);
        scale(1.5);
        translate(-22, -27);
        
        noStroke();
        
        if(this.filled){
            fill(219, 0, 0);
        }
        
        else{
            fill(80, 0, 0);
        }
        
        ellipse(15, 23, 15, 15);
        ellipse(30, 23, 15, 15);
        
        triangle(8, 27, 37, 27, 22, 42);
        
        rect(15, 22, 15, 5);
        
        popMatrix();
        
        fill(250);
        rect(x-2.5, y-7.5, 5, 15);
        rect(x-7.5, y-2.5, 15, 5);
    },
    
    filled: true
};
goldenCog = {
    name: "Golden Cog",
    desc: "allows you to finish tricky levels without finding all the cogs",
    cost: 150,
    qty: 0,
    icon: function(x, y, animate, r, spin){
        r = r || 0;
        
        if(spin === undefined){
            spin = true;
        }
        
        if(animate === undefined){
            animate = true;
        }
        
        pushMatrix();
        translate(x, y);
        rotate(r);
        
        if(spin){
            scale(this.s, 1);
        }
        
        strokeWeight(10);
        stroke(200, 200, 0);
        noFill();
        ellipse(0, 0, 19, 19);
        
        strokeWeight(3);
        stroke(120, 120, 0);
        ellipse(0, 0, 11, 11);
        
        noStroke();
        fill(120, 120, 0);
        for(var i = 0; i < 360; i += 24){
            pushMatrix();
            rotate(i);
            
            arc(0, -12, 5, 10, 180, 360);
            
            popMatrix();
        }
        
        popMatrix();
        
        strokeWeight(3);
        stroke(120, 120, 0);
        noFill();
        ellipse(x, y, spin ? this.s*25 : 25, 25);
        
        strokeWeight(1);
        
        if(animate){
            if(spin){
                this.s -= this.sSpeed;
                if(this.s  <= -1){
                    this.s = 1;
                }
            }
            
            if(this.sparks.length < 2){
                this.sparks.push({
                    x: random(-10*this.s, 10*this.s),
                    y: random(-10, 10),
                    
                    r: random(90),
                    s: 0,
                    
                    rSpeed: random(-5, 5),
                    sSpeed: random(0.01, 0.2)
                });
            }
            
            for(var i = 0; i < this.sparks.length; i++){
                var spark = this.sparks[i];
                
                spark.r += spark.rSpeed;
                spark.s += spark.sSpeed;
                
                if(spark.s >= 1.2){
                    spark.s *= -1;
                }
                
                if(spark.s <= 0){
                    spark.x = random(-10*this.s, 10*this.s);
                    spark.y = random(-10, 10);
                    
                    spark.r = random(90);
                    spark.s = 0;
                    
                    spark.rSpeed = random(-5, 5);
                    spark.sSpeed = random(0.01, 0.2);
                }
                
                this.drawSpark(x+spark.x, y+spark.y, spark.r, spark.s);
            }
        }
    },
    
    s: 1,
    sSpeed: 0.05,
    drawSpark: function(x, y, r, s){
        pushMatrix();
        translate(x, y);
        rotate(r);
        scale(s);
        
        noStroke();
        fill(255, 255, 150);
        beginShape();
        
        vertex(0, -10);
        bezierVertex(0, 0, 0, 0, 10, 0);
        bezierVertex(0, 0, 0, 0, 0, 10);
        bezierVertex(0, 0, 0, 0, -10, 0);
        bezierVertex(0, 0, 0, 0, 0, -10);
        
        endShape();
        
        popMatrix();
    },
    sparks: []
};

var items = [freeze, heartBoost, goldenCog];
// }

// functions for calculating the color of frozen animals (they turn slightly blue) {
var freezeFill = function(r, g, b, a, f){
    if(f && (freeze.timer > 30 || freeze.timer%10 < 3)){
        fill(lerpColor(color(r, g, b, a), color(0, 150, 255, a), 0.6));
    }
    
    else{
        fill(r, g, b, a);
    }
};
var freezeStroke = function(r, g, b, a, f){
    if(f && (freeze.timer > 30 || freeze.timer%10 < 3)){
        stroke(lerpColor(color(r, g, b, a), color(0, 150, 255, a), 0.6));
    }
    
    else{
        stroke(r, g, b, a);
    }
};
// }

// player prototype {
var Player = function(x, y){
    // type something
    
    // cartesian coordinates
    this.x = x;
    this.y = y;
    
    // coordinates from previous frame
    this.px = x;
    this.py = y;
    
    // velocity vector
    this.speed = {
        x: 0,
        y: 0
    };
    
    // level index
    this.curLevel = 0;
    
    // which way the player is facing
    this.directn = 1;
    
    // for leaning forward
    this.tr = 0;
    this.headR = 0;
    
    // translation variables for crouching/running/pushing
    this.tx = 0;
    this.ty = 0;
    this.tys = 0;
    
    // what the player is doing
    this.top = "stand";
    this.bottom = "stand";
    this.face = "smile";
    
    // actions that can only be true when the player is standing still
    this.crouch = 0;
    this.stomp = false;
    this.attack = false;
    
    // an action that can only be true when the player is walking
    this.push = false;
    
    // timer for how long the player has not been moving
    this.idleTimer = 0;
    
    // idle actions
    this.lookUp = false;
    this.selfie = false;
    this.toss = false;
    
    // collectables
    this.hearts = 3;
    this.$ = 0;
    this.cogs = 0;
    this.keys = 0;
    this.item = null;
    
    this.keyX = 0;
    
    // number of jumps without hitting the ground
    this.jumps = 0;
    
    // for when the player flashes after losing a heart
    this.flash = 0;
    this.fTimer = 0;
    
    // for when the player dies
    this.startPos = {
        x: x,
        y: y
    };
    
    // for limb rotation
    this.arm1 = 5;
    this.hand1 = -55;
    this.arm2 = 25;
    this.hand2 = -50;
    
    this.leg1 = -20;
    this.foot1 = 20;
    this.leg2 = 0;
    this.foot2 = 30;
    
    this.armSpeed = 0;
    this.legSpeed1 = 0;
    this.legSpeed2 = 0;
    
    // collision variables
    this.up = true;
    this.down = true;
    this.left = true;
    this.right = true;
    
    // reset the player's action
    this.resetAction = function(){
        this.arm1 = 5;
        this.hand1 = -55;
        this.arm2 = 25;
        this.hand2 = -50;
        
        this.leg1 = -20;
        this.foot1 = 20;
        this.leg2 = 0;
        this.foot2 = 30;
        
        this.armSpeed = 0;
        this.legSpeed1 = 0;
        this.legSpeed2 = 0;
        
        this.ty = 0;
        
        this.headR = 0;
    };
    
    this.boomerang = {
        x: 0,
        y: 0,
        r: 0,
        
        px: 0,
        py: 0,
        
        speed: {
            x: 50,
            y: 5,
        },
        
        t: 255,
        
        directn: 1,
        throw: false,
        fall: false,
        
        timer: 0,
        
        locked: true,
        
        sparks: [],
        
        bounce: function(){
            this.fall = true;
            
            this.speed.x *= -0.5;
            this.speed.y *= -0.3;
        },
        update: function(player){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = height/2-levels[player.curLevel].y;
            
            this.px = this.x;
            this.py = this.y;
            
            if(this.throw){
                if(this.fall || this.toss){this.r += 10;}
                else{this.r += 30;}
                
                this.r %= 360;
                
                if(this.toss){
                    this.x += this.speed.x;
                    this.y += this.speed.y;
                    
                    this.speed.y += 2;
                    
                    if(sq(this.x-player.x)+sq(this.y-player.y+108) < 900){
                        this.toss = false;
                        this.bounce();
                    }
                }
                
                else if(this.fall){
                    this.x += this.speed.x;
                    this.y += this.speed.y;
                    
                    this.speed.y += 2;
                    
                    if(this.speed.x > 0){this.speed.x -= 0.5;}
                    if(this.speed.x < 0){this.speed.x += 0.5;}
                    if(abs(this.speed.x) < 0.5){this.speed.x = 0;}
                    
                    this.t -= 15;
                    
                    if(this.t <= -250){
                        this.t = 255;
                        this.throw = false;
                        this.fall = false;
                        this.timer = 0;
                        
                        if(player.toss){
                            player.toss = false;
                            player.armSpeed = 0;
                        }
                    }
                }
                
                else{
                    this.x += this.speed.x;
                    this.speed.x -= 2*this.directn;
                    
                    this.y += this.speed.y;
                    
                    if(this.speed.x*this.directn > 0){
                        this.speed.y -= 2;
                    }
                    
                    else if(this.speed.x*this.directn < 0){
                        this.speed.y += 2;
                    }
                }
                
                var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
                var ty = height/2-levels[player.curLevel].y;
                
                if(abs(this.x-player.x) <= 20 && this.speed.x*this.directn < 0 && this.y > player.y-120 && this.y < player.y && !this.fall && !this.toss){
                    this.throw = false;
                    this.fall = false;
                }
                
                if((this.x+tx < -50 || this.x+tx > width+50 || this.y+ty < -50 || this.y+ty > height+50) && this.t === 255){
                    this.timer++;
                }
                
                else{
                    this.timer = 0;
                }
                
                if(this.timer > 30){
                    this.throw = false;
                    this.fall = false;
                    this.timer = 0;
                    
                    if(player.toss){
                        player.toss = false;
                        player.armSpeed = 0;
                    }
                }
            }
            
            else{
                this.x = this.px = player.x-50*player.directn;
                this.y = this.py = player.y-85;
                this.r = 0;
                
                this.speed = {x: 40*player.directn, y: 20};
                
                this.directn = player.directn;
            }
        },
        draw: function(x, y, r){
            pushMatrix();
            translate(x, y);
            rotate(r);
            
            noStroke();
            fill(173, 122, 78, this.t);
            beginShape();
            
            vertex(-5, 8);
            bezierVertex(-5, 25, 5, 25, 5, 8);
            bezierVertex(5, 5, 5, 5, 8, 5);
            bezierVertex(25, 5, 25, -5, 8, -5);
            bezierVertex(-2, -5, -5, -2, -5, 8);
            
            endShape();
            
            fill(196, 39, 0, this.t);
            bezier(-5, 12, -5, 25, 5, 25, 5, 12);
            bezier(12, 5, 25, 5, 25, -5, 12, -5);
            
            fill(200, 200, 0, this.t);
            rect(-5, 8, 10, 2);
            rect(8, -5, 2, 10);
            
            popMatrix();
        },
        collide: function(x, y, w, h){
            if(this.y > y && this.y < y+h){
                if(this.x >= x && this.px < x){
                    this.bounce();
                }
                
                if(this.x <= x+w && this.px > x+w){
                    this.bounce();
                }
            }
            
            if(this.x > x && this.x < x+w){
                if(this.y <= y+h && this.py > y+h){
                    this.bounce();
                }
            }
        }
    };
    
    for(var i = 0; i < 5; i++){
        this.boomerang.sparks.push({
            x: round(random(-15, 15)),
            y: round(random(-15, 15)),
            
            s: 0,
            t: 255
        });
    }
};
Player.prototype.draw = function(){
    if(this.fTimer < this.flash/2 || !this.fTimer){
        pushMatrix();
        translate(this.x, this.y);
        scale(this.directn, 1);
        scale(0.8);
        translate(this.tx, this.ty);
            noStroke();
            
            pushMatrix();
            translate(0, -65);
            rotate(this.tr);
            translate(0, 65);
            
            // the left arm {
            strokeWeight(10);
            stroke(0, 89, 242);
            
            pushMatrix();
            translate(-2, -108);
            rotate(this.arm2);
                
                line(0, 0, 0, 30);
                
                pushMatrix();
                translate(0, 30);
                rotate(this.hand2);
                    
                    line(0, 0, 0, 25);
                    
                    strokeWeight(1);
                    noStroke();
                    
                    fill(186, 165, 112);
                    ellipse(0, 28, 12, 12);
                    
                popMatrix();
                
            popMatrix();
            // }
            
            popMatrix();
            
            // the left leg {
            pushMatrix();
            translate(0, -65);
            rotate(this.leg2);
                
                fill(60);
                ellipse(0, 0, 25, 25);
                
                beginShape();
                
                vertex(12, 0);
                vertex(7, 30);
                vertex(-5, 30);
                bezierVertex(-12, 10, -12, 10, -12, 0);
                
                endShape();
                
                ellipse(1, 30, 12, 12);
                
                pushMatrix();
                translate(1, 30);
                rotate(this.foot2);
                    
                    rect(-6, 0, 12, 30);
                    
                    fill(84, 42, 0);
                    quad(-8, 15, 8, 10, 6, 37, -6, 37);
                    ellipse(4, 37, 20, 5);
                    
                popMatrix();
                
            popMatrix();
            // }
            
            // the right leg {
            pushMatrix();
            translate(0, -65);
            rotate(this.leg1);
                
                fill(80);
                ellipse(0, 0, 25, 25);
                
                beginShape();
                
                vertex(12, 0);
                vertex(12, 30);
                vertex(0, 30);
                bezierVertex(-12, 10, -12, 10, -12, 0);
                
                endShape();
                
                ellipse(6, 30, 12, 12);
                
                pushMatrix();
                translate(6, 30);
                rotate(this.foot1);
                    
                    rect(-6, 0, 12, 30);
                    
                    fill(97, 50, 0);
                    quad(-8, 15, 8, 10, 6, 37, -6, 37);
                    ellipse(4, 37, 20, 5);
                    
                popMatrix();
                
            popMatrix();
            // }
            
            pushMatrix();
            translate(0, -65);
            rotate(this.tr);
            translate(0, 65);
            
            // the torso {
            fill(87, 72, 49);
            ellipse(-15, -95, 30, 50);
            
            fill(0, 50, 155);
            beginShape();
            
            vertex(0, -125);
            bezierVertex(-20, -125, -15, -65, -10, -70);
            vertex(10, -70);
            bezierVertex(15, -65, 15, -125, 0, -125);
            
            endShape();
            
            fill(99, 46, 0);
            rect(-13, -70, 25, 5);
            
            strokeWeight(4);
            stroke(87, 72, 49);
            noFill();
            bezier(-10, -118, 20, -115, -5, -65, -15, -75);
            
            strokeWeight(1);
            noStroke();
            
            // }
            
            // the head {
            pushMatrix();
            translate(0, -120);
            rotate(this.headR);
            translate(0, 120);
            
            fill(186, 165, 112);
            ellipse(0, -135, 25, 30);
            ellipse(13, -132, 3, 3);
            
            fill(97, 61, 0);
            beginShape();
            
            vertex(-13, -125);
            bezierVertex(-15, -143, -9, -159, 15, -145);
            bezierVertex(5, -145, -10, -130, -13, -125);
            
            endShape();
            
            switch(this.face){
                case "smile": {
                    fill(0);
                    ellipse(8, -136, 2, 2);
                    
                    stroke(0);
                    noFill();
                    arc(8, -132, 15, 15, 90, 120);
                } break;
                
                case "yay": {
                    stroke(0);
                    noFill();
                    bezier(6, -136, 8, -138, 8, -138, 10, -136);
                    arc(8, -132, 17, 15, 90, 130);
                } break;
                
                case "ouch": {
                    stroke(0);
                    fill(255);
                    ellipse(8, -136, 3, 3);
                    
                    noStroke();
                    bezier(11, -127, 5, -127, 5, -127, 4, -125);
                    line(4, -124, 9, -124);
                } break;
                
                case "yikes": {
                    fill(255);
                    ellipse(8, -136, 5, 5);
                    
                    fill(0);
                    ellipse(8, -136, 2, 2);
                    
                    noStroke();
                    fill(255);
                    bezier(11, -127, 5, -127, 5, -127, 4, -125);
                } break;
                
                case "push": {
                    stroke(0);
                    line(5, -138, 8, -136);
                    line(5, -134, 8, -136);
                    
                    line(8, -126, 4, -126);
                } break;
            }
            
            noStroke();
            
            popMatrix();
            // }
            
            // the right arm {
            strokeWeight(10);
            stroke(0, 100, 255);
            
            pushMatrix();
            translate(-2, -108);
            rotate(this.arm1);
                
                line(0, 0, 0, 30);
                
                pushMatrix();
                translate(0, 30);
                rotate(this.hand1);
                    
                    line(0, 0, 0, 25);
                    
                    strokeWeight(1);
                    noStroke();
                    
                    if(!this.boomerang.locked && !this.boomerang.throw && !(this.selfie && abs(this.armSpeed) >= 10)){
                        this.boomerang.draw(10, 28, 90);
                    }
                    
                    if(this.selfie && abs(this.armSpeed) >= 10){
                        pushMatrix();
                        translate(0, 28);
                        rotate(200+this.hand1);
                        
                        fill(50);
                        rect(-2, -25, 4, 25);
                        
                        if(this.armSpeed === -50 || this.armSpeed === -55){
                            stroke(50);
                            
                            line(-5, -18, -12, -22);
                            line(-5, -15, -15, -15);
                            line(-5, -12, -12, -6);
                            
                            noStroke();
                        }
                        
                        popMatrix();
                    }
                    
                    fill(186, 165, 112);
                    ellipse(0, 28, 12, 12);
                    
                popMatrix();
                
            popMatrix();
            // }
            
            popMatrix();
            
        popMatrix();
    }
    
    if(!this.boomerang.locked && this.boomerang.throw){
        this.boomerang.draw(this.boomerang.x, this.boomerang.y, this.boomerang.r);
    }
    
    // if(this.jumpCoin.t > 0){
    //     this.jumpCoin.draw();
    // }
};
Player.prototype.update = function(){
    this.face = "smile";
    this.top = "stand";
    this.bottom = "stand";
    
    // losing a heart
    if(this.flash > 7){
        this.top = "ouch";
        this.bottom = "ouch";
        this.face = "ouch";
    }
    
    // jumping/falling
    if(this.down && !this.climb){
        this.top = "jump";
        this.bottom = "jump";
    }
    
    // crouching
    else if(!keys[LEFT] && !keys[RIGHT] || !keys[65] && !keys[68] && !this.climb && !this.swing){
        if(keys[DOWN] || keys[83]){
            this.top = "crouch";
            this.bottom = "crouch";
        }
    }
    
    // climbing vertically
    if(this.climb === "vert"){
        this.top = "hang";
        this.bottom = "hang";
        
        if(keys[UP] || keys[87] || keys[DOWN] || keys[83]){
            this.top = "climb-vert";
            this.bottom = "climb";
        }
    }
    
    // climbing horizontally
    else if(this.climb === "horz"){
        this.top = "hang";
        this.bottom = "hang";
        
        if(keys[LEFT] || keys[65] || keys[RIGHT] || keys[68]){
            this.top = "climb-horz";
            this.bottom = "climb";
        }
    }
    
    // moving left
    if(keys[LEFT] || keys[65]){
        this.directn = -1;
        
        if(this.bottom === "jump"){
            this.top = "jump";
            this.bottom = "leap";
        }
        
        else if(this.push){
            this.face = "push";
            this.top = "push";
            this.bottom = "push";
        }
        
        else if(this.bottom === "crouch"){
            this.top = "walk";
            this.bottom = "walk";
        }
        
        else if(this.climb === "vert"){
            this.top = "climb-horz";
            this.bottom = "climb";
        }
        
        else if(this.bottom === "stand"){
            this.top = "walk";
            this.bottom = "walk";
        }
    }
    
    // moving right
    if(keys[RIGHT] || keys[68]){
        this.directn = 1;
        
        if(this.bottom === "jump"){
            this.top = "jump";
            this.bottom = "leap";
        }
        
        else if(this.push){
            this.face = "push";
            this.top = "push";
            this.bottom = "push";
        }
        
        else if(this.bottom === "crouch"){
            this.top = "walk";
            this.bottom = "walk";
        }
        
        else if(this.climb === "vert"){
            this.top = "climb-horz";
            this.bottom = "climb";
        }
        
        else if(this.bottom === "stand"){
            this.top = "walk";
            this.bottom = "walk";
        }
    }
    
    // swinging on a vine
    if(this.swing){
        this.top = "swing";
        this.bottom = "swing";
    }
    
    // throwing the boomerang
    if(this.attack){
        this.top = "throw";
    }
    
    if(!this.boomerang.locked){
        this.boomerang.update(this);
    }
    
    // the player's top half
    switch(this.top){
        // includes idle animations
        case "stand":{
            /* The code here isn't very pleasant. I'm pretty much just messing around with this.armSpeed and this.legSpeed and assigning different parts the idle action to different values. */
            if(this.selfie){
                if(this.armSpeed === 0){
                    this.armSpeed = 5;
                    this.arm1 = 10;
                }
                
                else if(this.armSpeed === 5){
                    this.hand1 += this.armSpeed;
                    
                    if(this.hand1 >= -30){
                        this.armSpeed = -10;
                    }
                }
                
                else if(this.armSpeed === -10){
                    if(this.arm1 > -60){
                        this.arm1 += this.armSpeed;
                        this.hand1 += this.armSpeed/2;
                    }
                    
                    else{
                        this.face = "yay";
                        this.armSpeed--;
                    }
                }
                
                else if(this.armSpeed === 10){
                    this.arm1 += this.armSpeed;
                    this.hand1 += this.armSpeed/2;
                    
                    if(this.arm1 >= 20){
                        this.selfie = false;
                        this.armSpeed = 0;
                    }
                }
                
                else{
                    this.face = "yay";
                    this.armSpeed--;
                    
                    if(this.armSpeed < -80){
                        this.armSpeed = 10;
                    }
                }
            }
            
            else if(this.lookUp){
                if(this.armSpeed === 0){
                    this.armSpeed = -1;
                }
                
                else if(this.armSpeed < 0){
                    if(this.headR > -30){
                        this.headR -= 5;
                        this.tr--;
                    }
                    
                    this.armSpeed--;
                    
                    if(this.armSpeed < -50){
                        this.armSpeed = 0;
                        this.lookUp = false;
                    }
                }
            }
            
            else if(this.toss){
                if(this.armSpeed === 0){
                    if(this.arm1 > -45){
                        this.arm1 -= 20;
                    }
                    
                    else{
                        this.armSpeed = 1;
                    }
                }
                
                else{
                    if(this.arm1 < 5){
                        this.arm1 += 10;
                    }
                    
                    if(!this.boomerang.throw){
                        this.boomerang.throw = true;
                        this.boomerang.toss = true;
                        
                        this.boomerang.x = this.x+40*this.directn;
                        this.boomerang.y = this.y-80;
                        
                        
                        this.boomerang.speed.x = -2*this.directn;
                        this.boomerang.speed.y = -20;
                    }
                    
                    if(this.boomerang.fall){
                        this.face = "yikes";
                    }
                    
                    else{
                        this.headR += this.boomerang.speed.y/3;
                    }
                }
            }
            
            // the normal standing pose
            else{
                this.arm1 = 5;
                this.hand1 = -55;
                this.arm2 = 25;
                this.hand2 = -50;
                
                this.armSpeed = 0;
                
                if(this.headR < 0){
                    this.headR += 5;
                }
                
                if(abs(this.headR) < 5){
                    this.headR = 0;
                }
            
                if(this.tr > 0){
                    this.tr -= 5;
                }
                
                else if(this.tr < 0){
                    this.tr = 0;
                }
            }
            
            
            if(this.idleTimer === 300){
                this.lookUp = true;
            }
            
            if(this.idleTimer === 900){
                this.selfie = true;
            }
            
            if(this.idleTimer === 1200){
                this.lookUp = true;
                
                if(this.boomerang.locked){
                    this.idleTimer = 0;
                }
            }
            
            if(this.idleTimer === 1800){
                this.toss = true;
                this.idleTimer = 0;
            }
        }break;
        
        case "walk":{
            if(this.tr > 10){
                this.tr = 10;
            }
            
            if(this.tr < 10){
                this.tr += 2;
            }
            
            if(this.armSpeed === 0){
                this.armSpeed = -3;
                this.arm1 = 5;
                this.hand1 = -55;
                this.arm2 = 25;
                this.hand2 = -50;
            }
            
            this.arm1 += this.armSpeed;
            this.arm2 -= this.armSpeed;
            if(this.arm1 >= 30 || this.arm1 <= -15){
                this.armSpeed *= -1;
            }
            
            if(this.armSpeed < 0){
                if(this.hand1 > -75){
                    this.hand1 -= 5;
                }
                
                if(this.hand2 < -50){
                    this.hand2 += 5;
                }
            }
            
            else if(this.armSpeed > 0){
                if(this.hand1 < -55){
                    this.hand1 += 5;
                }
                
                if(this.hand2 > -70){
                    this.hand2 -= 5;
                }
            }
        }break;
        
        case "jump":{
            this.arm1 = 20;
            this.hand1 = -100;
            
            this.arm2 = 10;
            this.hand2 = -120;
            
            this.tx = 0;
            this.ty = 0;
            
            this.ty = 0;
            
            if(this.tr < 0){
                this.tr += 5;
            }
            
            if(this.tr > 10){
                this.tr -= 5;
            }
            
            this.armSpeed = 0;
        }break;
        
        case "crouch":{
            if(this.tr < 30){
                this.tr += 5;
                this.arm1 -= 3;
            }
            
            if(this.headR > -18){
                this.headR -= 3;
            }
        }break;
        
        case "push":{
            if(this.tr < 30){
                this.tr += 5;
            }
            
            this.arm1 = -60;
            this.hand1 = -50;
            this.arm2 = -70;
            this.hand2 = -60;
            
            if(this.tx > -30){
                this.tx -= 10;
            }
        }break;
        
        case "ouch":{
            this.arm1 = -30;
            this.hand1 = -65;
            
            this.tx = 0;
            this.ty = 0;
            this.tr = -10;
            
            this.armSpeed = 0;
        }break;
        
        case "swing":{
            this.tr = round(this.swing*this.directn/2);
            
            this.arm1 = round(-140+this.swing*this.directn/2);
            this.hand1 = -75;
            this.arm2 = round(-110+this.swing*this.directn/2);
            this.hand2 = -100;
        }break;
        
        case "hang":{
            this.tr = -30;
            
            this.arm1 = -90;
            this.hand1 = -60;
            
            this.arm2 = -85;
            this.hand2 = -80;
        }break;
        
        case "climb-horz":{
            if(!this.armSpeed){
                this.tr = -30;
                
                this.arm1 = -90;
                this.hand1 = -60;
                
                this.arm2 = -85;
                this.hand2 = -80;
                
                this.armSpeed = 2;
            }
            
            this.arm1 += this.armSpeed;
            this.hand1 += this.armSpeed/2;
            
            this.arm2 -= this.armSpeed;
            this.hand2 -= this.armSpeed/1;
            
            this.tr += this.armSpeed/2;
            if(this.arm1 <= -106 || this.arm1 >= -74){
                this.armSpeed *= -1;
            }
        }break;
        
        case "climb-vert":{
            if(!this.armSpeed || abs(this.armSpeed) === 3){
                this.tr = -30;
                
                this.arm1 = -90;
                this.hand1 = -60;
                
                this.arm2 = -85;
                this.hand2 = -80;
                
                this.armSpeed = 2;
            }
            
            this.arm1 += this.armSpeed;
            this.hand1 -= this.armSpeed*2;
            
            this.arm2 -= this.armSpeed;
            this.hand2 += this.armSpeed*2;
            
            this.tr -= this.armSpeed/5;
            
            if(this.arm1 >= -75 || this.arm1 <= -105){
                this.armSpeed *= -1;
            }
        }break;
        
        case "hit":{
            if(this.armSpeed === 0){
                this.arm1 = 5;
                this.hand1 = -55;
                
                this.tr = 0;
                
                this.armSpeed = -20;
            }
            
            this.arm1 += this.armSpeed;
            this.hand1 += this.armSpeed/10;
            
            this.tr += this.armSpeed/10;
            
            if(this.arm1 <= -95){
                this.armSpeed = 25;
            }
            
            if(this.arm1 >= 5){
                this.armSpeed = 0;
                this.attack = false;
            }
        }break;
        
        case "throw":{
            if(this.armSpeed !== -30 && this.armSpeed !== 70){
                this.arm1 = 5;
                this.hand1 = -55;
                
                if(!this.climb){
                    this.arm2 = 25;
                    this.hand2 = -50;
                    
                    this.tr = 0;
                }
                
                this.armSpeed = -30;
            }
            
            this.arm1 += this.armSpeed;
            this.hand1 -= this.armSpeed*0.5;
            
            if(!this.climb){
                this.tr += this.armSpeed/10;
                this.arm2 -= this.armSpeed/10;
                this.hand2 += this.armSpeed/10;
            }
            
            if(this.arm1 <= -275){
                this.armSpeed = 70;
                this.boomerang.throw = true;
            }
            
            if(this.arm1 >= 5){
                this.arm1 = 5;
                this.hand1 = -55;
                
                if(!this.climb){
                    this.arm2 = 25;
                    this.hand2 = -50;
                    
                    this.tr = 0;
                }
                
                this.armSpeed = 0;
                
                this.attack = false;
            }
        }break;
    }
    
    if(this.top !== "push"){
        if(this.tx < 0){
            this.tx += 5;
        }
    }
    
    // the player's bottom half
    switch(this.bottom){
        case "stand":{
            this.legSpeed1 = 0;
            this.legSpeed2 = 0;
            
            this.tys = 0;
            if(this.ty < 0){
                this.ty = 0;
            }
            
            else if(this.ty > 0){
                this.ty -= 5;
                
                this.leg1 += 10;
                this.foot1 -= 10;
                
                this.foot2 -= 10;
            }
            
            else{
                this.leg1 = -20;
                this.foot1 = 20;
                this.leg2 = 0;
                this.foot2 = 30;
            }
        }break;
        
        case "walk":{
            if(abs(this.legSpeed1) !== 6){
                this.resetAction();
                
                this.legSpeed1 = 6;
                this.legSpeed2 = -6;
            }
            
            this.leg1 += this.legSpeed1;
            if(this.leg1 >= 40 || this.leg1 <= -50){
                this.legSpeed1 *= -1;
            }
            
            if(this.legSpeed1 > 0){
                if(this.foot1 > 20){
                    this.foot1 -= 10;
                }
            }
            
            else if(this.legSpeed1 < 0){
                if(this.foot1 < 70){
                    this.foot1 += 10;
                }
            }
            
            this.leg2 += this.legSpeed2;
            if(this.leg2 >= 30 || this.leg2 <= -60){
                this.legSpeed2 *= -1;
            }
            
            if(this.legSpeed2 > 0){
                if(this.foot2 > 20){
                    this.foot2 -= 10;
                }
            }
            
            else if(this.legSpeed2 < 0){
                if(this.foot2 < 90){
                    this.foot2 += 10;
                }
            }
            
            // v0, x, t, a
            // x = v0*t+a*sq(t)/2
            
            // 0 = v0*15+1/3*sq(15)/2  =>
            // 0 = v0*15+37.5          =>
            // -37.5 = v0*15           =>
            // v0 = -2.5
            
            if(this.ty > 0){
                this.ty = 0;
            }
            
            if(this.ty === 0){
                this.tys = -2.5;
            }
            
            this.tys += 0.33;
            this.ty += this.tys;
            
            if(this.ty%1 === 0.34){
                this.ty -= 0.01;
            }
            
            if(this.ty%1 === 0.66){
                this.ty += 0.01;
            }
        }break;
        
        case "jump":{
            this.leg1 = 0;
            this.foot1 = 20;
            
            this.leg2 = -30;
            this.foot2 = 100;
            
            this.legSpeed1 = 0;
            this.legSpeed2 = 0;
            // this.armSpeed = 0;
        }break;
        
        case "leap":{
            this.leg1 = -35;
            this.foot1 = 80;
            
            this.leg2 = 20;
            this.foot2 = 50;
            
            this.legSpeed1 = 0;
            this.legSpeed2 = 0;
            // this.armSpeed = 0;
            
            if(this.tr < 10){
                this.tr += 2;
            }
        }break;
        
        case "crouch":{
            if(this.ty === 0 || this.legSpeed1 !== 0){
                this.resetAction();
            }
            
            if(this.ty < 30){
                this.ty += 5;
                
                this.leg1 -= 10;
                this.foot1 += 11;
                
                // this.leg2 -= 2;
                this.foot2 += 10;
            }
            
            if(this.crouch < 30){
                this.crouch += 5;
            }
            
            this.legSpeed1 = 0;
            this.legSpeed2 = 0;
        }break;
        
        case "push":{
            if(abs(this.legSpeed1) !== 3){
                this.resetAction();
                
                this.legSpeed1 = 3;
                this.legSpeed2 = -3;
            }
            
            this.leg1 += this.legSpeed1;
            if(this.leg1 >= 30 || this.leg1 <= -40){
                this.legSpeed1 *= -1;
            }
            
            if(this.legSpeed1 > 0){
                if(this.foot1 > 20){
                    this.foot1 -= 10;
                }
            }
            
            else if(this.legSpeed1 < 0){
                if(this.foot1 < 60){
                    this.foot1 += 10;
                }
            }
            
            this.leg2 += this.legSpeed2;
            if(this.leg2 >= 20 || this.leg2 <= -50){
                this.legSpeed2 *= -1;
            }
            
            if(this.legSpeed2 > 0){
                if(this.foot2 > 20){
                    this.foot2 -= 10;
                }
            }
            
            else if(this.legSpeed2 < 0){
                if(this.foot2 < 80){
                    this.foot2 += 10;
                }
            }
        }break;
        
        case "ouch":{
            this.leg1 = -45;
            this.foot1 = 40;
            this.leg2 = 0;
            this.foot2 = 10;
            
            this.legSpeed1 = 0;
            this.legSpeed2 = 0;
        }break;
        
        case "swing":{
            
            this.leg1 = (this.swing-60*this.directn)*0.4*this.directn;
            this.foot1 = 20-(this.swing-60*this.directn)/2*this.directn;
            this.leg2 = -30-(this.swing-60*this.directn)*0.25*this.directn;
            this.foot2 = 100+(this.swing-60*this.directn)/2*this.directn;
            
            this.tx = round(-75*sin(this.swing)*this.directn);
            this.ty = round(-50+50*cos(this.swing));
        }break;
        
        case "hang":{
            this.leg1 = -20;
            this.foot1 = 30;
            
            this.leg2 = 0;
            this.foot2 = 30;
        }break;
        
        case "climb":{
            if(!this.legSpeed1 || abs(this.legSpeed1) === 6){
                this.leg1 = -20;
                this.foot1 = 30;
                
                this.leg2 = 0;
                this.foot2 = 30;
                
                this.legSpeed1 = 0.5;
                this.legSpeed2 = 0.5;
            }
            
            if(this.leg1 <= -24 || this.leg1 >= -16){
                this.legSpeed1 *= -1;
                this.legSpeed2 *= -1;
            }
            
            this.leg1 += this.legSpeed1;
            this.foot1 += this.legSpeed1;
            
            this.leg2 += this.legSpeed2;
            this.foot2 += this.legSpeed2;
        }break;
    }
    
    if(this.bottom !== "crouch"){
        if(this.crouch > 0){
            this.crouch -= 5;
        }
    }
    
    // for idle animations
    if(this.top === "stand"){
        this.idleTimer++;
    }
    
    // reset idleTimer whenever the player moves
    else if(this.idleTimer > 0 && this.top !== "stand"){
        this.idleTimer = 0;
        
        this.tr = 0;
        this.resetAction();
        
        this.lookUp = false;
        this.selfie = false;
        this.toss = false;
    }
    
    // reset collision variables
    this.up = true;
    this.down = true;
    this.left = true;
    this.right = true;
    
    this.push = false;
    this.swing = false;
    this.climb = false;
    
    if(this.flash > 0){
        if(this.fTimer === 0){
            this.flash--;
            this.fTimer = this.flash;
        }
        
        else{
            this.fTimer--;
        }
    }
};
Player.prototype.move = function(){
    this.px = this.x;
    this.py = this.y;
    
    // movement in x-direction
    this.speed.x = 0;
    
    if(keys[LEFT] || keys[65]){
        if(this.left && !this.swing){
            if(this.push){
                this.speed.x = -3;
            }
            
            else if(this.climb === "horz"){
                this.speed.x = -3;
            }
            
            else{
                this.speed.x = -10;
            }
        }
    }
    
    if(keys[RIGHT] || keys[68]){
        if(this.right && !this.swing){
            if(this.push){
                this.speed.x = 3;
            }
            
            else if(this.climb === "horz"){
                this.speed.x = 3;
            }
            
            else{
                this.speed.x = 10;
            }
        }
    }
    
    this.x += this.speed.x;
    
    if(!this.down || this.swing || this.climb){
        this.speed.y = 0;
    }
    
    else{
        this.speed.y += 2;
    }
    
    // climbing
    if(this.climb === "vert"){
        if(keys[UP] || keys[87]){
            if(this.up){
                this.speed.y = -3;
            }
        }
        
        if(keys[DOWN] || keys[83]){
            this.speed.y = 3;
        }
        
        if(this.speed.x !== 0){
            if(keys[UP] || keys[87] || keys[SHIFT]){
                this.speed.y = -20;
            }
        }
    }
    
    // movement in y-direction
    if(keys[UP] || keys[87] || keys[SHIFT]){
        if(!this.down && !this.climb){
            this.speed.y = -25;
        }
    }
    
    if(this.swing){
        if(keys[UP] || keys[87] || keys[SHIFT]){
            this.speed.y = -25;
        }
    }
    
    if(!this.up && this.speed.y < 0){
        this.speed.y = 0;
    }
    
    this.y += this.speed.y;
    
    // keep x and y values as integers
    if(!this.swing){
        if(this.x%1 !== 0 || this.y%1 !== 0){
            this.x = round(this.x);
            this.y = round(this.y);
        }
    }
    
    // throwing the boomerang
    if(pressed === 32 && !this.boomerang.locked && !this.boomerang.throw && !this.push && !this.swing){
        this.attack = true;
    }
};
Player.prototype.showStats = function(){
    // freeze and golden cog items
    if(this.item === freeze || this.item === goldenCog){
        if(this.item === freeze){
            this.item.display();
        }
        
        if(this.item === goldenCog || freeze.timer === 0){
            this.item.icon(575, 475);
            
            if(this.item === freeze){
                noStroke();
                fill(220);
                rect(556.25, 481.25, 15, 15, 5);
                
                myText((freeze.uses === 3 ? "3" : freeze.uses === 2 ? "2" : freeze.uses === 1 ? "1" : "0"), 560, 495, 10, 0);
            }
        }
        
        else{
            var str = ceil(freeze.timer/30)+" ";
            myText(str, 540+(str === "10 " ? 0 : 20), 490, 30, 0);
        }
    }
    
    // display hearts
    var heartX = 0;
    
    noStroke();
    fill(173, 98, 0);
    quad(0, 10, 120+heartX, 10, 130+heartX, 30, 0, 30);
    quad(0, 30, 130+heartX, 30, 120+heartX, 50, 0, 50);
    
    for(var i = 0; i < 40; i++){
        stroke(0, i*3);
        line(0, i+10, 130-abs(20-i)/2+heartX, i+10);
    }
    
    if(this.item === heartBoost){
        this.item.icon(155, 25);
        
        if(this.item.filled && this.hearts < 3 && this.hearts > 0){
            this.hearts++;
            this.item.filled = false;
        }
    }
    
    noStroke();
    for(var i = 0; i < 3; i++){
        fill(80, 0, 0);
        ellipse(15+i*40, 23, 15, 15);
        ellipse(30+i*40, 23, 15, 15);
        
        triangle(8+i*40, 27, 37+i*40, 27, 22+i*40, 42);
        
        rect(15+i*40, 22, 15, 5);
        
        if(this.hearts > i){
            fill(219, 0, 0);
            ellipse(15+i*40, 23, 15, 15);
            ellipse(30+i*40, 23, 15, 15);
            
            triangle(8+i*40, 27, 37+i*40, 27, 22+i*40, 42);
            
            rect(15+i*40, 22, 15, 5);
        }
    }
    
    // display coins
    fill(173, 98, 0);
    quad(0, 60, 95, 60, 105, 75, 0, 75);
    quad(0, 75, 105, 75, 95, 90, 0, 90);
    
    for(var i = 0; i < 30; i++){
        stroke(0, i*3);
        line(0, i+60, 105-abs(15-i)*2/3, i+60);
    }
    
    strokeWeight(3);
    stroke(189, 158, 0);
    noFill();
    ellipse(15, 75, 17, 17);
    quad(7, 75, 15, 67, 23, 75, 15, 84);
    
    strokeWeight(1);
    stroke(150, 125, 2);
    quad(9, 75, 15, 69, 21, 75, 15, 81);
    
    strokeWeight(3);
    ellipse(15, 75, 22, 22);
    
    strokeWeight(1);
    
    myText(": "+this.$, 30, 82, 15, 0);
    
    // display cogs
    noStroke();
    fill(173, 98, 0);
    quad(width, 10, width-105, 10, width-115, 30, width, 30);
    quad(width, 30, width-115, 30, width-105, 50, width, 50);
    for(var i = 0; i < 40; i++){
        stroke(0, i*3);
        line(width, i+10, width-115+abs(20-i)/2, i+10);
    }
    
    strokeWeight(10);
    stroke(145, 82, 14);
    noFill();
    ellipse(width-85, 30, 18, 18);
    
    strokeWeight(3);
    stroke(84, 24, 0);
    ellipse(width-85, 30, 11, 11);
    
    noStroke();
    fill(84, 24, 0);
    for(var r = 0; r < 360; r += 24){
        pushMatrix();
        translate(width-85, 30);
        rotate(r);
        
        arc(0, -12, 5, 10, 180, 360);
        
        popMatrix();
    }
    
    strokeWeight(3);
    stroke(84, 24, 0);
    noFill();
    ellipse(width-85, 30, 25, 25);
    
    strokeWeight(1);
    
    myText(": "+this.cogs+"/"+"3", width-65, 37, 15, 0);
    
    // display keys
    if(this.keys > 0){
        if(this.keyX > -90){
            this.keyX -= 10;
        }
    }
    
    else if(this.keyX < 0){
        this.keyX += 10;
    }
    
    pushMatrix();
    translate(90+this.keyX, 0);
    
    noStroke();
    fill(173, 98, 0);
    quad(width, 60, width-80, 60, width-90, 75, width, 75);
    quad(width, 75, width-90, 75, width-80, 90, width, 90);
    
    for(var i = 0; i < 30; i++){
        stroke(0, i*3);
        line(width, i+60, width-90+abs(15-i)*2/3, i+60);
    }
    
    pushMatrix();
    translate(width-75, 70);
    rotate(15);
    scale(0.7);
    
    strokeWeight(3);
    stroke(173, 149, 41);
    noFill();
    
    quad(-7, 0, 0, -7, 7, 0, 0, 7);
    ellipse(0, 0, 15, 15);
    
    strokeWeight(2);
    stroke(145, 122, 38);
    
    ellipse(0, 0, 17, 17);
    
    strokeWeight(3);
    
    line(38, 0, 38, 5);
    arc(38, 10, 10, 10, 225, 315);
    
    ellipse(-10, 0, 1, 1);
    
    strokeWeight(4);
    stroke(173, 149, 41);
    
    line(10, 0, 45, 0);
    
    strokeWeight(3);
    stroke(145, 122, 38);
    
    line(10, -4, 10, 4);
    line(12, -2, 12, 2);
    
    strokeWeight(1);
    
    popMatrix();
    
    popMatrix();
    
    myText(": "+this.keys, width+55+this.keyX, 82, 15, 0);
};

var player = player || newObj(Player, 300, 300);
player.item = null;
// }

// for the tutorial
var tIndex = tIndex || 0, mIndex = 0;
var tutorial = function(){
    var txt = [
        "OK, to get started, use the arrow keys or\nWASD to move around. You can use up or shift\nto jump. Make sure to pick up anything that\nmight be useful, and avoid things like spikes\nthat might hurt you. Press the spacebar to\ncontinue.",
        "This looks like fun! Jump up to the vine to\ngrab onto it, and don't forget to jump off\nagain at the other side.",
        "And here's the exit. It looks like we need 3\ncogs to open it. You didn't find enough? You\ncan either keep looking or walk forward\nslightly for a hint.",
        "Go back to the vine and use it to jump up\nonto the lowest tree branch. Then climb the\ntree as high as you can. If you've done\nthat, check behind anything that could be\nconcealing something.",
        "",
        "Nice work! It looks like you have this figured\nout. Onward!"
    ];
    var pos = [200, 2950, 4850, 4900, 5100, 4850];
    
    if(player.x >= pos[tIndex]){
        if(mIndex < 255){
            mIndex += 20;
        }
        
        myText(txt[tIndex], 10, 120, 15, color(0, mIndex));
        
        player.left = false;
        player.right = false;
        player.up = false;
        player.top = "stand";
        player.bottom = "stand";
        
        if(released === 32){
            tIndex++;
            mIndex = 0;
        }
    }
    
    if(player.cogs === 3){
        if(tIndex >= 2 && tIndex <= 4){
            tIndex = 5;
        }
    }
};

// button prototype {
var Btn = function(m, x, y, w, h, n){
    this.x = x;
    this.y = y;
    
    this.w = w;
    this.h = h;
    
    this.m = m;
    this.nxt = n;
    
    this.c = 0;
};
Btn.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    fill(173, 98, 0);
    quad(-this.w/2-this.c, 0, -this.w/2+10-this.c, -this.h/2, this.w/2-10+this.c, -this.h/2, this.w/2+this.c, 0);
    quad(-this.w/2-this.c, 0, -this.w/2-this.c+10, this.h/2, this.w/2+this.c-10, this.h/2, this.w/2+this.c, 0);
    
    for(var i = 0; i <= this.h/2; i++){
        stroke(0, i*5);
        line(-this.w/2-this.c+i*20/this.h, i, this.w/2+this.c-i*20/this.h, i);
    }
    
    var w = myText(this.m, 0, 0, 15, color(0, 0.5));
    myText(this.m, -w/2, 7.5, 15, this.c*15);
    
    popMatrix();
};
Btn.prototype.update = function(){
    if(mouseX > this.x-this.w/2 && mouseX < this.x+this.w/2 && mouseY > this.y-this.h/2 && mouseY < this.y+this.h/2){
        cursor(HAND);
        
        if(this.c < 15){
            this.c += 2;
        }
        
        var n = this.nxt;
        
        mouseClicked = function(){
            if(typeof n === "string"){
                if(!trans.active){
                    trans.active = true;
                    trans.nxt = n;
                }
                
                else{
                    if(trans.size > 255){
                        trans.size = 550-trans.size;
                    }
                    
                    trans.nxt = n;
                }
            }
            
            else{
                n();
            }
        };
    }
    
    else if(this.c > 0){
        this.c -= 2;
    }
};
Btn.prototype.display = function(){
    this.update();
    this.draw();
};
// }

// buttons {
var fnc = function(){
    if(player.item){
        player.item.qty++;
        player.item = null;
    }
    
    scene = "Map";
};

var btn1 = newObj(Btn, "Start Game", 300, 360, 180, 40, "Map");
var btn2 = newObj(Btn, "Info", 300, 430, 180, 40, "Inst");
var btn3 = newObj(Btn, "Store", width/2, height-65, 160, 40, "Store");
var btn4 = newObj(Btn, "Menu", 3*width/4, height-30, 180, 40, "Menu");

var btn5 = newObj(Btn, "Pause", 45, height-40, 120, 40, function(){scene = "Pause"; gameImg = get();});
var btn6 = newObj(Btn, "Resume", width/2, height/2-70, 180, 40, function(){scene = "Game"; btn6.c = 0;});
var btn7 = newObj(Btn, "Quit", width/2, height/2, 180, 40, function(){trans.active = true; trans.nxt = "Map"; player.item = null;});

var btn8 = newObj(Btn, "Back", 150, 40, 180, 40, "Map");
var btn9 = newObj(Btn, "Back", 180, height-30, 180, 40, "Menu");

var btn10 = newObj(Btn, "Play", 300, 180, 180, 40, "Game");
var btn11 = newObj(Btn, "Inventory", 300, 250, 180, 40, function(){inventS = -35;});
var btn12 = newObj(Btn, "Exit", 300, 320, 180, 40, fnc);
var btn13 = newObj(Btn, "Back", 930, 350, 180, 40, function(){inventS = 35;});

var btn14 = newObj(Btn, "Previous", 150, 470, 180, 40, function(){anim.infoIndex--;});
var btn15 = newObj(Btn, "Next", 450, 470, 180, 40, function(){anim.infoIndex++;});

var btn16 = newObj(Btn, "Back", 110, height-35, 160, 40, "Menu");
var btn17 = newObj(Btn, "More", width-110, height-35, 160, 40, "More");

var btn18 = newObj(Btn, "Photo Album", width/2, height/2-150, 200, 40, "Album");
var btn19 = newObj(Btn, "About Game", width/2, height/2-50, 200, 40, "About"); // not used
var btn20 = newObj(Btn, "Back", width/2, height/2+50, 200, 40, "Map");

var btn21 = newObj(Btn, "Back", width/2, height-30, 180, 40, "More");

var btn22 = newObj(Btn, "Options", width/2, height/2-50, 200, 40, "Sett");

var btn23 = newObj(
    Btn, "Tutorial: ON", 200, 50, 220, 40,
    function(){
        if(tIndex < 6){
            tIndex = 6;
        }
        
        else{
            tIndex = 0;
        }
    }
);

var btn24 = newObj(
    Btn, "Print Save Code", 200, 140, 220, 40,
    function(){
        println("Copy the save string below and past it between the quotation marks on line 18:");
        println(getSaveCode());
    }
);

var btn25 = newObj(
    Btn, "Delag: OFF", 200, 230, 220, 40,
    function(){
        delag = !delag;
    }
);

var btn26 = newObj(Btn, "Back", 200, 320, 220, 40, "More");

var btn27 = newObj(Btn, "Continue", width/2, height-40, 200, 40, "Map");
// }

// runes {
var runeImgs = [
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(15, 10, 15, 30);
        line(25, 15, 25, 30);
        line(15, 10, 25, 15);
        line(15, 15, 25, 20);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        noFill();
        
        line(15, 10, 15, 30);
        bezier(15, 20, 25, 20, 25, 15, 25, 10);
        bezier(15, 20, 25, 20, 25, 25, 25, 30);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(20, 10, 20, 30);
        line(20, 10, 15, 15);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(20, 10, 25, 30);
        line(20, 10, 15, 30);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        noFill();
        
        line(15, 10, 15, 30);
        bezier(15, 20, 25, 20, 25, 15, 25, 10);
        bezier(15, 20, 25, 20, 25, 25, 25, 30);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(15, 10, 15, 30);
        line(15, 10, 20, 15);
        line(20, 15, 25, 10);
        line(15, 15, 20, 20);
        line(20, 20, 25, 15);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(15, 10, 15, 30);
        line(25, 15, 25, 30);
        line(15, 10, 25, 15);
        line(15, 15, 25, 20);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(20, 10, 20, 30);
        line(20, 10, 15, 15);
        line(20, 10, 25, 15);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(20, 10, 20, 30);
        line(20, 10, 15, 15);
        line(20, 10, 25, 15);
        
        strokeWeight(1);stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(20, 20, 20, 30);
        line(20, 10, 15, 15);
        line(20, 10, 25, 15);
        line(15, 15, 20, 20);
        line(25, 15, 20, 20);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(15, 10, 15, 30);
        line(25, 10, 25, 30);
        line(15, 18, 25, 22);
        
        strokeWeight(1);
    },
    function(){
        stroke(0);
        fill(128, 93, 51);
        beginShape();
        
        vertex(0, 5);
        vertex(0, 33);
        vertex(5, 35);
        vertex(10, 40);
        vertex(30, 40);
        vertex(35, 35);
        vertex(35, 25);
        vertex(40, 20);
        vertex(40, 5);
        vertex(35, 0);
        vertex(5, 0);
        
        endShape(CLOSE);
        
        noStroke();
        fill(0, 50);
        beginShape();
        
        vertex(5, 0);
        vertex(4, 10);
        vertex(5, 15);
        vertex(3, 25);
        vertex(4, 30);
        vertex(7, 35);
        vertex(15, 37);
        vertex(20, 35);
        vertex(30, 36);
        vertex(35, 35);
        vertex(34, 27);
        vertex(35, 20);
        vertex(40, 20);
        
        vertex(35, 25);
        vertex(30, 40);
        vertex(10, 40);
        vertex(5, 35);
        vertex(0, 33);
        vertex(0, 5);
        
        endShape();
        
        strokeWeight(2);
        stroke(0);
        
        line(20, 10, 20, 30);
        line(20, 10, 15, 15);
        line(20, 10, 25, 15);
        
        strokeWeight(1);
    }
];

var runes = runes || (function(){
    runes = runes || [];
    
    for(var i = 0; i < runeImgs.length; i++){
        runes[i] = {image: runeImgs[i], found: false};
    }
    
    return runes;
})();

var Rune = function(x, y, i){
    // original coordinates
    this.posX = x;
    this.posY = y;
    
    // coordinates
    this.x = x;
    this.y = y;
    
    // index for the image to display
    this.i = i;
    
    // size
    this.s = 1;
    
    // the speed at which it disappears
    this.speed = 0;
    
    // transparency
    this.t = 255;
    
    // if the player has picked it up yet
    this.found = false;
    
    // sparks that fly off when it's collected
    this.sparks = (function(){
        var array = [];
        
        for(var i = 0; i < 5; i++){
            
        }
        
        return array;
    })();
    this.drawSpark = function(x, y, r){
        
    };
};
Rune.prototype.draw = function(){
    if(!runes[this.i].found){
        pushMatrix();
        translate(this.x, this.y+5*sin(frameCount*5));
        scale(this.s);
        
        runes[this.i].image(0, 0);
        
        popMatrix();
    }
};
Rune.prototype.update = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    
    if(player.x > this.x-20 && player.x < this.x+60 && player.y > this.y && player.y < this.y+160 && !this.found){
        this.found = true;
        this.speed = 30;
    }
    
    if(this.found && !runes[this.i].found){
        if(this.speed >= 0){
            this.speed -= 5;
            
            this.x += this.speed;
            this.y -= 10;
            
            this.s -= 0.05;
        }
        
        else{
            this.x = lerp(this.x, player.x, 0.3);
            this.y = lerp(this.y, player.y-60, 0.3);
            
            this.s -= 0.05;
            
            if(sq(this.x-player.x)+sq(this.y-player.y+60) <= 25 || this.s <= 0){
                this.x = player.x;
                this.y = player.y-60;
                
                this.s = 0;
                this.t = 0;
            }
        }
        
        if(levels[player.curLevel].completed && this.found && trans.active && trans.nxt === "Map"){
            runes[this.i].found = true;
        }
    }
};
Rune.prototype.display = function(){
    this.update();
    this.draw();
};

var allRunesFound = function(){
    for(var i = 0; i < runes.length; i++){
        if(!runes[i].found){
            return false;
        }
    }
    
    return true;
};
// }

// the king's crown {
var crown = crown || {
    found: false
};

var Crown = function(x, y){
    this.x = x;
    this.y = y;
    
    this.s = 1;
    this.t = 255;
    
    this.found = false;
    
    this.part = [];
};
Crown.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    if(this.part.length < 50 && !this.found && !delag){
        this.part.push({
            d: 20,
            r: round(random(0, 360)),
            s: 10,
            t: 255
        });
    }
    strokeWeight(3);
    
    for(var i = 0; i < this.part.length; i++){
        var part = this.part[i];
        
        part.d += 2;
        part.s -= 0.5;
        part.t -= 15;
        
        if(part.s <= 0){
            this.part.splice(i, 1);
        }
        
        stroke(255, 255, 200, part.t);
        line(part.d*sin(part.r), part.d*cos(part.r), (part.d-part.s)*sin(part.r), (part.d-part.s)*cos(part.r));
    }
    
    strokeWeight(1);
    
    scale(this.s);
    
    noStroke();
    fill(200, 200, 0, this.t);
    beginShape();
    
    vertex(-15, 5);
    bezierVertex(-15, -5, -20, -10, -25, -15);
    bezierVertex(-20, -20, -10, -15, -7, -5);
    bezierVertex(-7, -10, -7, -15, 0, -25);
    
    bezierVertex(7, -15, 7, -10, 7, -5);
    bezierVertex(10, -15, 20, -20, 25, -15);
    bezierVertex(20, -10, 15, -5, 15, 5);
    bezierVertex(5, 10, -5, 10, -15, 5);
    
    endShape();
    
    strokeWeight(3);
    stroke(150, 150, 0, this.t);
    noFill();
    
    bezier(15, 5, 5, 10, -5, 10, -15, 5);
    point(-24, -16);
    point(24, -16);
    
    strokeWeight(1);
    
    noStroke();
    fill(0, 110, 0, this.t);
    ellipse(0, 0, 10, 10);
    
    quad(-2, -25, 0, -27, 2, -25, 0, -20);
    
    fill(200, 200, 0, this.t);
    quad(-3, 0, 0, -3, 3, 0, 0, 3);
    
    popMatrix();
};
Crown.prototype.update = function(){
    if(!this.found && player.x > this.x-40 && player.x < this.x+40 && player.y > this.y-25 && player.y < this.y+120){
        this.found = true;
        crown.found = true;
    }
    
    if(this.found){
        if(this.t > 0){
            this.t -= 25;
            this.s += 0.1;
        }
        
        else if(this.t < 0){
            this.t = 0;
        }
    }
};

crown.image = newObj(Crown, 0, 0);
// }

// jungle graphics {
var jungleImgs = [
    {
        x: 100,
        y: 120,
        w: 200,
        h: 120,
        draw: function(){
            noStroke();
            
            // the middle leaf
            fill(0, 80, 0);
            beginShape();
            
            vertex(-35, -120);
            bezierVertex(-25, -100, -55, -30, -2, -25);
            bezierVertex(40, -50, -20, -100, -35, -120);
            
            endShape();
            
            fill(0, 200, 50);
            beginShape();
            
            vertex(-4, 0);
            bezierVertex(-4, -20, -10, -60, -30, -110);
            bezierVertex(-5, -60, 4, -20, 4, 0);
            
            endShape();
            
            // the right leaf
            fill(0, 100, 0);
            beginShape();
            
            vertex(100, -92);
            bezierVertex(75, -90, 55, -10, 3, -20);
            bezierVertex(-10, -120, 90, -90, 100, -92);
            
            endShape();
            
            fill(0, 200, 50);
            beginShape();
            
            vertex(-4, 0);
            bezierVertex(-4, -20, 35, -105, 90, -90);
            bezierVertex(35, -100, 2, -10, 4, 0);
            
            endShape();
            
            // the left leaf
            fill(0, 100, 0);
            beginShape();
            
            vertex(-90, -60);
            bezierVertex(-70, -60, -60, 10, -10, -15);
            bezierVertex(-10, -75, -75, -60, -90, -60);
            
            endShape();
            
            fill(0, 200, 50);
            beginShape();
            
            vertex(-4, 0);
            bezierVertex(-40, -60, -80, -55, -80, -60);
            bezierVertex(-60, -58, -26, -45, 4, 0);
            
            endShape();
        }
    }, // drawPlant1()
    {
        x: 60,
        y: 80,
        w: 120,
        h: 80,
        
        draw: function(){
            noStroke();
            fill(0, 135, 0);
            beginShape();
            
            vertex(-12, 0);
            bezierVertex(-12, -5, -30, -20, -50, -15);
            bezierVertex(-30, -30, -10, -10, -4, 0);
            
            vertex(-12, 0);
            bezierVertex(-12, -10, -30, -40, -60, -60);
            bezierVertex(-25, -50, -4, -10, -4, 0);
            
            vertex(-6, 0);
            bezierVertex(-10, -15, -10, -60, -30, -70);
            bezierVertex(-5, -60, 0, -20, 0, 0);
            
            vertex(-2, 0);
            bezierVertex(-2, -20, -5, -40, 20, -80);
            bezierVertex(2, -30, 6, -20, 6, 0);
            
            
            vertex(4, 0);
            bezierVertex(4, -10, 7, -30, 45, -35);
            bezierVertex(20, -25, 10, -10, 8, 0);
            
            vertex(6, 0);
            bezierVertex(6, -10, 20, -20, 40, -5);
            bezierVertex(25, -13, 15, -10, 10, 0);
            
            endShape();
        }
    }, // drawPlant2()
    {
        x: 60,
        y: 70,
        w: 120,
        h: 70,
        
        draw: function(){
            var l2 = function(x, y, r, s){
                pushMatrix();
                translate(x, y);
                rotate(r);
                scale(s);
                
                bezier(0, 0, -5, 0, -2, -10, 0, -20);
                bezier(0, 0, 5, 0, 2, -10, 0, -20);
                
                popMatrix();
            };
            
            // back right leaf
            noStroke();
            fill(0, 120, 0);
            beginShape();
            vertex(-2, 0);
            bezierVertex(0, -30, 30, -50, 50, -50);
            bezierVertex(30, -48, 4, -30, 2, 0);
            endShape();
            
            stroke(0, 120, 0);
            l2(4, -15, 96, 1.1);
            l2(4, -15, -40, 1.1);
            
            l2(9, -23, 98, 1);
            l2(9, -23, -38, 1);
            
            l2(14, -30, 100, 0.9);
            l2(14, -30, -36, 0.9);
            
            l2(19, -36, 102, 0.8);
            l2(19, -36, -34, 0.8);
            
            l2(24, -41, 104, 0.7);
            l2(24, -41, -32, 0.7);
            
            l2(29, -44, 106, 0.6);
            l2(29, -44, -30, 0.6);
            
            l2(34, -46, 108, 0.5);
            l2(34, -46, -28, 0.5);
            
            l2(38, -48, 110, 0.4);
            l2(38, -48, -24, 0.4);
            
            l2(42, -49, 112, 0.3);
            l2(42, -49, -22, 0.3);
            
            l2(45, -50, 114, 0.2);
            l2(45, -50, -20, 0.2);
            l2(45, -50, 72, 0.2);
            
            // front left leaf
            noStroke();
            fill(0, 150, 0);
            beginShape();
            vertex(-2, 0);
            bezierVertex(-10, -20, -40, -40, -50, -40);
            bezierVertex(-40, -42, -10, -20, 2, -0);
            endShape();
            
            stroke(0, 150, 0);
            l2(-12, -15, -123, 1);
            l2(-12, -15, 20, 1);
            
            l2(-17, -21, -125, 0.9);
            l2(-17, -21, 18, 0.9);
            
            l2(-23, -26, -127, 0.8);
            l2(-23, -26, 16, 0.8);
            
            l2(-29, -30, -129, 0.7);
            l2(-29, -30, 14, 0.7);
            
            l2(-33, -34, -131, 0.6);
            l2(-33, -34, 12, 0.6);
            
            l2(-38, -36, -133, 0.5);
            l2(-38, -36, 10, 0.5);
            
            l2(-42, -38, -135, 0.4);
            l2(-42, -38, 8, 0.4);
            
            l2(-46, -40, -137, 0.3);
            l2(-46, -40, 6, 0.3);
            l2(-46, -40, -86, 0.3);
        }
    }, // drawPlant3()
    {
        x: 150,
        y: 250,
        w: 300,
        h: 260,
        
        draw: function(){
            var leaf = function(x, y, r, s){
                pushMatrix();
                translate(x, y);
                rotate(r);
                scale(s);
                
                beginShape();
                
                vertex(0, 0);
                bezierVertex(-5, 0, -10, -10, -16, -20);
                vertex(-10, -15);
                vertex(-18, -30);
                vertex(-12, -25);
                vertex(-20, -44);
                vertex(-15, -40);
                vertex(-20, -60);
                vertex(-15, -55);
                vertex(-17, -70);
                vertex(-13, -65);
                vertex(-15, -80);
                vertex(-10, -75);
                vertex(-12, -90);
                vertex(-8, -85);
                vertex(-7, -98);
                vertex(-4, -95);
                vertex(0, -105);
                
                vertex(4, -95);
                vertex(7, -98);
                vertex(8, -85);
                vertex(12, -90);
                vertex(10, -75);
                vertex(15, -80);
                vertex(13, -65);
                vertex(17, -70);
                vertex(15, -55);
                vertex(20, -60);
                vertex(15, -40);
                vertex(20, -44);
                vertex(12, -25);
                vertex(18, -30);
                vertex(10, -15);
                vertex(16, -20);
                bezierVertex(10, -10, 5, 0, 0, 0);
                
                endShape();
                
                popMatrix();
            };
            
            noStroke();
            fill(0, 140, 0);
            leaf(0, 0, 0, 1.4);
            
            fill(0, 125, 0);
            leaf(0, 0, -15, 1.2);
            leaf(0, 0, 25, 1.2);
            
            fill(0, 105, 0);
            leaf(0, 0, -55, 0.8);
            leaf(0, 0, 30, 0.9);
            
            fill(0, 115, 0);
            leaf(0, 0, -35, 1);
            leaf(0, 0, 50, 0.9);
        }
    }, // drawPlant4()
    {
        x: 100,
        y: 150,
        w: 200,
        h: 150,
        
        draw: function(){
            var l = function(x, y, r, s){
                pushMatrix();
                translate(x, y);
                rotate(r);
                scale(s);
                
                bezier(0, 0, -3, -10, -3, -20, 0, -30);
                bezier(0, 0, 3, -10, 3, -20, 0, -30);
                
                popMatrix();
            };
            var leaf = function(x, y, r, s){
                pushMatrix();
                translate(x, y);
                rotate(r);
                scale(s);
                
                l(0, 0, -100, 0.4);
                l(0, 0, -80, 0.45);
                l(0, 0, -60, 0.575);
                l(0, 0, -40, 0.7);
                l(0, 0, -20, 0.85);
                l(0, 0, 0, 1);
                l(0, 0, 20, 0.85);
                l(0, 0, 40, 0.7);
                l(0, 0, 60, 0.575);
                l(0, 0, 80, 0.45);
                l(0, 0, 100, 0.4);
                
                popMatrix();
            };
            
            noStroke();
            
            // the stems
            fill(99, 99, 0);
            beginShape();
            
            vertex(-5, 0);
            bezierVertex(-5, -15, -15, -20, -40, -20);
            bezierVertex(-15, -25, 0, -15, 4, 0);
            
            vertex(-4, 0);
            bezierVertex(-5, -25, -40, -50, -60, -50);
            bezierVertex(-30, -53, 0, -20, 4, 0);
            
            vertex(-4, 0);
            bezierVertex(-5, -50, -15, -65, -30, -90);
            bezierVertex(-10, -65, 0, -50, 4, 0);
            
            vertex(-4, 0);
            bezierVertex(5, -50, 15, -65, 30, -80);
            bezierVertex(20, -65, 5, -40, 4, 0);
            
            vertex(-4, 0);
            bezierVertex(5, -25, 20, -50, 50, -60);
            bezierVertex(35, -55, 3, -20, 4, 0);
            
            vertex(-4, 0);
            bezierVertex(5, -15, 15, -25, 40, -25);
            bezierVertex(15, -20, 10, -15, 5, 0);
            
            endShape();
            
            // the leaves
            fill(0, 110, 2);
            leaf(-40, -35, -120, 1.2);
            leaf(-35, -55, -45, 1.8);
            leaf(0, -65, 15, 1.9);
            leaf(30, -35, 80, 1.4);
            
            fill(10, 120, 0);
            leaf(-15, -30, -45, 1.6);
            leaf(7, -33, 30, 1.6);
            
            leaf(-25, -21, -95, 1);
            leaf(-40, -47, -80, 1.4);
            leaf(-15, -67, -35, 1.6);
            leaf(16, -60, 37, 1.6);
            leaf(31, -50, 60, 1.4);
            leaf(28, -24, 85, 1);
        }
    }, // drawPlant5()
    {
        x: 70,
        y: 120,
        w: 140,
        h: 120,
        
        draw: function(){
            var leaf = function(x, y, r, s){
                pushMatrix();
                translate(x, y);
                rotate(r);
                scale(s, abs(s));
                
                beginShape();
                
                vertex(0, -10);
                bezierVertex(-10, -10, -40, -5, -40, 20);
                bezierVertex(-40, 15, -30, 5, 0, 0);
                bezierVertex(7, -3, 7, -7, 0, -10);
                
                endShape();
                
                popMatrix();
            };
            
            noStroke();
            fill(150, 85, 0);
            bezier(0, 0, -30, 5, -30, -80, 0, -100);
            bezier(-1, 0, 20, 0, 15, -80, -1, -100);
            
            stroke(130, 61, 0);
            noFill();
            bezier(-13, -10, -8, -6, 0, -6, 7, -10);
            bezier(-15, -20, -8, -16, 0, -16, 8, -20);
            bezier(-17, -30, -8, -26, 0, -26, 9, -30);
            bezier(-19, -40, -8, -36, 0, -36, 10, -40);
            bezier(-19, -50, -8, -46, 0, -46, 10, -50);
            bezier(-17, -60, -8, -56, 0, -56, 9, -60);
            bezier(-15, -70, -8, -66, 0, -66, 8, -70);
            bezier(-13, -80, -8, -76, 0, -76, 7, -80);
            
            translate(-5, -95);
            rotate(-10);
            scale(1.2, 1);
            
            noStroke();
            fill(0, 110, 0);
            leaf(0, 0, 30, 0.8);
            leaf(0, 3, -20, -0.8);
            leaf(0, 7, 10, 1.2);
            leaf(0, 10, 0, -1.1);
            leaf(-5, 15, -15, 1.3);
            leaf(0, 20, 20, -1.3);
            leaf(0, 20, -46, 0.8);
        }
    }, // drawPlant6()
    {
        x: 35,
        y: 100,
        w: 70,
        h: 100,
        
        draw: function(){
            stroke(117, 51, 0);
            noFill();
            bezier(0, -1, 0, -20, -5, -30, -25, -55);
            bezier(0, -1, 0, -20, 0, -50, -10, -80);
            bezier(0, -1, 0, -20, 5, -25, 25, -40);
            
            noStroke();
            fill(75, 102, 0);
            beginShape();
            
            vertex(-4, 0);
            bezierVertex(-4, -15, -15, -40, -35, -25);
            bezierVertex(-15, -45, 0, -20, 0, 0);
            
            vertex(-2, 0);
            bezierVertex(-2, -20, -5, -40, -15, -60);
            bezierVertex(0, -40, 2, -20, 2, 0);
            
            vertex(-2, 0);
            bezierVertex(-2, -20, 0, -40, 20, -65);
            bezierVertex(5, -40, 4, -20, 4, 0);
            
            vertex(0, 0);
            bezierVertex(0, -15, 15, -32, 25, -20);
            bezierVertex(15, -22, 5, -15, 4, 0);
            
            endShape();
            
            fill(117, 51, 0);
            
            pushMatrix();
            rotate(-34);
            ellipse(10, -60, 5, 15);
            popMatrix();
            
            pushMatrix();
            rotate(-15);
            ellipse(11, -80, 5, 15);
            popMatrix();
            
            pushMatrix();
            rotate(50);
            ellipse(-15, -45, 5, 15);
            popMatrix();
        }
    }, // drawPlant7()
    {
        x: 30,
        y: 20,
        w: 60,
        h: 40,
        
        draw: function(){
            noStroke();
            
            fill(0, 133, 58);
            beginShape();
            vertex(-5, 0);
            bezierVertex(-20, 0, -8, -10, -10, -20);
            bezierVertex(-8, -10, 5, -5, -5, 0);
            endShape();
            
            beginShape();
            
            vertex(0, 0);
            bezierVertex(-5, -10, 10, -10, 10, -15);
            bezierVertex(9, -8, 15, 5, 0, 0);
            
            endShape();
            
            fill(0, 153, 71);
            beginShape();
            vertex(-5, 0);
            bezierVertex(-15, -15, -20, 5, -30, 5);
            bezierVertex(-20, 5, -10, 10, -5, 0);
            endShape();
            
            beginShape();
            vertex(5, 0);
            bezierVertex(20, -10, 15, 5, 25, 10);
            bezierVertex(15, 5, 5, 15, 5, 0);
            endShape();
            
            fill(0, 176, 79);
            beginShape();
            vertex(0, -5);
            bezierVertex(-20, 0, 0, 10, -5, 20);
            bezierVertex(0, 5, 15, 5, 0, -5);
            endShape();
        }
    }, // drawPlant8()
    
    {
        x: 50,
        y: 100,
        w: 100,
        h: 100,
        
        draw: function(){
            noStroke();
            fill(150);
            beginShape();
            
            vertex(0, 0);
            vertex(-30, -5);
            vertex(-40, -15);
            vertex(-50, -40);
            vertex(-40, -65);
            vertex(-10, -80);
            vertex(25, -65);
            vertex(35, -50);
            vertex(35, -20);
            vertex(30, -10);
            
            endShape();
            
            fill(0, 20);
            beginShape();
            
            vertex(0, 0);
            vertex(-30, -5);
            vertex(-40, -15);
            vertex(-50, -40);
            vertex(-40, -65);
            vertex(-10, -80);
            
            vertex(-20, -60);
            vertex(-25, -40);
            vertex(-15, -20);
            vertex(5, -10);
            vertex(35, -10);
            
            endShape();
            
            beginShape();
            
            vertex(0, 0);
            vertex(-30, -5);
            vertex(-40, -15);
            vertex(-50, -40);
            vertex(-40, -65);
            vertex(-10, -80);
            
            vertex(-36, -60);
            vertex(-42, -40);
            vertex(-34, -20);
            vertex(-22, -10);
            
            endShape();
            
            pushMatrix();
            translate(15, -50);
            rotate(-30);
            fill(255, 20);
            ellipse(0, 0, 10, 20);
            popMatrix();
        }
    }, // drawRock()
    
    {
        x: 20,
        y: 20,
        w: 240,
        h: 140,
        
        draw: function(){
            noStroke();
            
            for(var i = 0; i < 200; i++){
                var r = round(random(0, 360));
                var d = random(1);
                var s = floor(random(10, 40));
                
                fill(255, floor(random(0, 150)));
                // fill(255);
                ellipse(100+d*100*cos(r), 50+d*50*sin(r), s, s);
            }
            
            filter(BLUR, 1);
        }
    }, // drawCloud1()
    {
        x: 20,
        y: 20,
        w: 190,
        h: 140,
        
        draw: function(){
            noStroke();
            
            for(var i = 0; i < 200; i++){
                var r = round(random(0, 360));
                var d = random(1);
                var s = floor(random(10, 40));
                
                fill(255, floor(random(0, 150)));
                // fill(255);
                ellipse(75+d*75*cos(r), 50+d*50*sin(r), s, s);
            }
            
            filter(BLUR, 1);
        }
    }, // drawCloud2()
    {
        x: 20,
        y: 20,
        w: 140,
        h: 140,
        
        draw: function(){
            noStroke();
            
            for(var i = 0; i < 200; i++){
                var r = round(random(0, 360));
                var d = random(1);
                var s = floor(random(10, 40));
                
                fill(255, floor(random(0, 150)));
                // fill(255);
                ellipse(50+d*50*cos(r), 50+d*50*sin(r), s, s);
            }
            
            filter(BLUR, 1);
        }
    }, // drawCloud3()
    
    {
        x: 150,
        y: 50,
        w: 300,
        h: 210,
        draw: function(){
            var leaf = function(x, y, r, l){
                pushMatrix();
                translate(x, y);
                rotate(r);
                scale(l/100, abs(l/100));
                
                noStroke();
                
                beginShape();
                
                vertex(0, 3);
                bezierVertex(15, -15, -50, -35, -100, 20);
                vertex(-80, 15);
                vertex(-75, 8);
                vertex(-75, 14);
                vertex(-55, 10);
                vertex(-50, 0);
                vertex(-50, 8);
                vertex(-30, 5);
                vertex(-27, -3);
                vertex(-25, 5);
                
                endShape();
                
                popMatrix();
            };
            
            fill(0, 160, 0);
            leaf(-5, 15, -8, 100);
            leaf(-5, 15, -10, -120);
            
            fill(0, 170, 0);
            leaf(0, 20, -35, 140);
            leaf(-5, 15, 5, -130);
            leaf(-10, 10, 45, -120);
            
            fill(0, 180, 0);
            leaf(0, 20, -60, 140);
            leaf(0, 20, 25, -150);
        }
    }, // drawPalmTop()
    {
        x: 150,
        y: 50,
        w: 300,
        h: 150,
        draw: function(){
            var leaf = function(x, y, r, s){
                pushMatrix();
                translate(x, y);
                rotate(r);
                scale(s, abs(s));
                
                beginShape();
                
                vertex(0, 0);
                bezierVertex(-50, -10, -130, -10, -150, 40);
                bezierVertex(-130, 20, -50, 20, 0, 30);
                bezierVertex(20, 33, 20, 5, 0, 0);
                
                endShape();
                
                popMatrix();
            };
            
            pushMatrix();
            translate(0, -10);
            rotate(-4);
            
            noStroke();
            fill(0, 120, 0);
            leaf(0, 0, 7, -1);
            leaf(0, 0, 0, 1);
            
            leaf(0, 0, 20, -0.9);
            leaf(0, 0, -19, 0.9);
            
            leaf(0, 0, 35, -0.7);
            leaf(0, 0, -28, 0.7);
            
            leaf(0, 5, 43, -0.5);
            leaf(0, 5, -49, 0.5);
            
            leaf(0, 5, 70, -0.5);
            
            popMatrix();
        }
    } // drawTreeTop()
];

var drawPlant1 = drawPlant1 || null;
var drawPlant2 = drawPlant2 || null;
var drawPlant3 = drawPlant3 || null;
var drawPlant4 = drawPlant4 || null;
var drawPlant5 = drawPlant5 || null;
var drawPlant6 = drawPlant6 || null;
var drawPlant7 = drawPlant7 || null;
var drawPlant8 = drawPlant8 || null;
var drawPalmTop = drawPalmTop || null;
var drawPalm = function(x, y, h, c, clr){
    if(!c){
        c = 0;
    }
    
    var trunkPiece = function(x, y, r, s){
        pushMatrix();
        translate(x, y);
        rotate(r);
        scale(s, 1);
        
        stroke(128, 85, 0);
        fill(153, 82, 0);
        
        if(clr){
            noStroke();
            fill(clr);
        }
        
        beginShape();
        
        vertex(-10, 0);
        bezierVertex(-15, 0, -10, -25, -5, -25);
        vertex(5, -25);
        bezierVertex(10, -25, 15, 0, 10, 0);
        
        endShape(CLOSE);
        
        popMatrix();
    };
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -200 && x+tx < width+200){
        if(y+ty > 0 && y+ty < height+25*h+50){
            pushMatrix();
            translate(x, y);
            
            var xPos = 0, yPos = 0;
            for(var i = 0; i < h; i++){
                trunkPiece(xPos, yPos, c*i, 1+0.05*(h-i));
                
                xPos += 20*sin(c*i);
                yPos -= 20*cos(c*i);
            }
            
            drawPalmTop(xPos+10*sin(c*i), yPos-10*cos(c*i), c*i, 0.8+(h-10)*0.05, clr);
            
            popMatrix();
        }
    }
};
var drawTreeTrunk = function(x, y, s, l){
    if(!s){
        s = 1;
    }
    
    if(!l){
        l = 1;
    }
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -60*abs(s) && x+tx < width+60*abs(s)){
        if(y+ty > 0 && y+ty < height+500*l*abs(s)){
            for(var i = 0; i < l; i++){
                pushMatrix();
                translate(x, y-i*500*s);
                scale(s, abs(s));
                
                noStroke();
                fill(122, 57, 0);
                beginShape();
                
                vertex(-50, 0);
                vertex(-55, -20);
                vertex(-55, -30);
                vertex(-50, -40);
                vertex(-45, -70);
                vertex(-55, -90);
                vertex(-50, -110);
                vertex(-45, -115);
                vertex(-45, -140);
                vertex(-50, -150);
                vertex(-45, -180);
                vertex(-55, -210);
                vertex(-50, -220);
                vertex(-45, -250);
                vertex(-50, -255);
                vertex(-55, -265);
                vertex(-50, -275);
                vertex(-45, -300);
                vertex(-50, -305);
                vertex(-45, -315);
                vertex(-50, -340);
                vertex(-55, -350);
                vertex(-55, -365);
                vertex(-50, -370);
                vertex(-45, -390);
                vertex(-55, -420);
                vertex(-50, -435);
                vertex(-45, -440);
                vertex(-50, -460);
                vertex(-45, -480);
                vertex(-55, -495);
                vertex(-50, -500);
                
                vertex(0, -500);
                vertex(50, -500);
                
                vertex(55, -480);
                vertex(55, -470);
                vertex(50, -460);
                vertex(45, -430);
                vertex(55, -410);
                vertex(50, -390);
                vertex(45, -385);
                vertex(45, -360);
                vertex(50, -350);
                vertex(45, -320);
                vertex(55, -290);
                vertex(50, -280);
                vertex(45, -250);
                vertex(50, -245);
                vertex(55, -235);
                vertex(50, -225);
                vertex(45, -200);
                vertex(50, -195);
                vertex(45, -185);
                vertex(50, -160);
                vertex(55, -150);
                vertex(55, -135);
                vertex(50, -130);
                vertex(45, -110);
                vertex(55, -80);
                vertex(50, -65);
                vertex(45, -60);
                vertex(50, -40);
                vertex(45, -20);
                vertex(55, -5);
                vertex(50, 0);
                vertex(0, 0);
                
                endShape();
                
                fill(0, 50);
                beginShape();
                
                vertex(-50, 0);
                vertex(-55, -20);
                vertex(-55, -30);
                vertex(-50, -40);
                vertex(-45, -70);
                vertex(-55, -90);
                vertex(-50, -110);
                vertex(-45, -115);
                vertex(-45, -140);
                vertex(-50, -150);
                vertex(-45, -180);
                vertex(-55, -210);
                vertex(-50, -220);
                vertex(-45, -250);
                vertex(-50, -255);
                vertex(-55, -265);
                vertex(-50, -275);
                vertex(-45, -300);
                vertex(-50, -305);
                vertex(-45, -315);
                vertex(-50, -340);
                vertex(-55, -350);
                vertex(-55, -365);
                vertex(-50, -370);
                vertex(-45, -390);
                vertex(-55, -420);
                vertex(-50, -435);
                vertex(-45, -440);
                vertex(-50, -460);
                vertex(-45, -480);
                vertex(-55, -495);
                vertex(-50, -500);
                
                vertex(-10, -500);
                vertex(-20, -470);
                vertex(-20, -440);
                vertex(-30, -420);
                vertex(-25, -390);
                vertex(-30, -360);
                vertex(-20, -330);
                vertex(-15, -300);
                vertex(-15, -270);
                vertex(-25, -240);
                vertex(-30, -220);
                vertex(-20, -190);
                vertex(-20, -160);
                vertex(-15, -130);
                vertex(-25, -100);
                vertex(-15, -80);
                vertex(-25, -50);
                vertex(-22, -20);
                vertex(-10, 0);
                
                endShape();
                
                noStroke();
                fill(0, 20);
                ellipse(-25, -20, 20, 20);
                ellipse(20, -30, 40, 40);
                ellipse(10, -50, 20, 20);
                ellipse(-10, -80, 30, 30);
                ellipse(20, -100, 20, 20);
                ellipse(-15, -130, 35, 35);
                ellipse(10, -155, 50, 50);
                ellipse(-25, -190, 15, 15);
                ellipse(0, -220, 30, 30);
                ellipse(-25, -250, 20, 20);
                ellipse(15, -265, 40, 40);
                ellipse(-20, -290, 30, 30);
                ellipse(-15, -320, 40, 40);
                ellipse(25, -315, 15, 15);
                ellipse(-5, -340, 20, 20);
                ellipse(-25, -370, 30, 30);
                ellipse(25, -365, 30, 30);
                ellipse(10, -420, 40, 40);
                ellipse(-25, -410, 20, 20);
                ellipse(30, -450, 20, 20);
                ellipse(-20, -450, 20, 20);
                ellipse(15, -480, 30, 30);
                ellipse(-25, -480, 15, 15);
                
                popMatrix();
            }
        }
    }
};
var drawTreeBranch = function(x, y, w, h){
    if(!w){
        w = 150;
    }
    
    if(!h){
        h = w/3;
    }
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -abs(w) && x+tx < width+abs(w)){
        if(y+ty > -25*abs(h/50) && y+ty < height+50*abs(h/50)){
            pushMatrix();
            translate(x, y);
            scale(w/150, abs(h/50));
            
            noStroke();
            fill(122, 57, 0);
            beginShape();
            
            vertex(-10, 25);
            vertex(0, 20);
            vertex(30, 20);
            vertex(60, 10);
            vertex(65, 10);
            vertex(70, 5);
            vertex(90, -5);
            vertex(110, -20);
            vertex(135, -30);
            vertex(160, -50);
            
            vertex(140, -50);
            vertex(123, -38);
            vertex(100, -30);
            vertex(80, -25);
            vertex(50, -10);
            vertex(25, -5);
            vertex(0, -10);
            vertex(-10, -15);
            
            endShape();
            
            noStroke();
            fill(0, 50);
            beginShape();
            
            if(w < 0){
                vertex(0, -10);
                vertex(-10, -15);
                vertex(-10, 25);
            }
            
            vertex(0, 20);
            vertex(30, 20);
            vertex(60, 10);
            vertex(65, 10);
            vertex(70, 5);
            vertex(90, -5);
            vertex(110, -20);
            vertex(135, -30);
            vertex(160, -50);
            
            vertex(150, -50);
            vertex(130, -35);
            vertex(100, -25);
            vertex(75, -10);
            vertex(60, 0);
            vertex(30, 5);
            
            endShape();
            
            popMatrix();
        }
    }
};
var drawTreeBranch2 = function(x, y, w, h){
    if(!w){
        w = 50;
    }
    
    if(!h){
        h = w*2;
    }
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -130*abs(w/50) && x+tx < width+130*abs(w/50)){
        if(y+50+ty > 0 && y-50+ty < height+abs(h)){
            pushMatrix();
            translate(x, y);
            scale(w/50, abs(h/100));
            translate(-150, 50);
            
            noStroke();
            
            fill(122, 57, 0);
            beginShape();
            
            vertex(160, -50);
            vertex(140, -50);
            vertex(145, -60);
            vertex(150, -75);
            vertex(155, -85);
            vertex(160, -90);
            vertex(165, -100);
            vertex(175, -110);
            vertex(180, -120);
            vertex(180, -125);
            vertex(185, -140);
            vertex(190, -150);
            
            vertex(210, -150);
            vertex(205, -145);
            vertex(200, -135);
            vertex(200, -130);
            vertex(195, -125);
            vertex(190, -110);
            vertex(185, -105);
            vertex(180, -95);
            vertex(180, -85);
            vertex(175, -80);
            vertex(170, -70);
            vertex(165, -65);
            
            endShape();
            
            fill(0, 50);
            beginShape();
            
            vertex(150, -50);
            vertex(155, -60);
            vertex(160, -65);
            vertex(165, -75);
            vertex(170, -90);
            vertex(175, -95);
            vertex(175, -100);
            vertex(180, -110);
            vertex(185, -115);
            vertex(190, -125);
            vertex(195, -140);
            vertex(200, -150);
            
            if(w < 0){
                vertex(210, -150);
                vertex(205, -145);
                vertex(200, -135);
                vertex(200, -130);
                vertex(195, -125);
                vertex(190, -110);
                vertex(185, -105);
                vertex(180, -95);
                vertex(180, -85);
                vertex(175, -80);
                vertex(170, -70);
                vertex(165, -65);
                vertex(160, -50);
            }
            
            else{
                vertex(190, -150);
                vertex(185, -140);
                vertex(180, -125);
                vertex(180, -120);
                vertex(175, -110);
                vertex(165, -100);
                vertex(160, -90);
                vertex(155, -85);
                vertex(150, -75);
                vertex(145, -60);
                vertex(140, -50);
                vertex(160, -50);
            }
            
            endShape();
            
            popMatrix();
        }
    }
};
var drawBigTree = function(x, y, l, s){
    if(!s){
        s = 1;
    }
    
    if(!l){
        l = 1;
    }
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -120*abs(s) && x+tx < width+120*abs(s)){
        if(y+ty > 0 && y+ty < height+600*l*abs(s)){
            for(var i = 0; i < l; i++){
                pushMatrix();
                translate(x, y-600*i*abs(s));
                scale(s, abs(s));
                
                noStroke();
                fill(80, 133, 103);
                triangle(0, -150, 5, -100, 10, -150);
                triangle(10, -140, 15, -110, 20, -140);
                triangle(-40, -120, -35, -70, -30, -120);
                
                triangle(10, -250, 15, -220, 20, -250);
                triangle(20, -250, 25, -200, 30, -250);
                
                triangle(-20, -470, -15, -410, -10, -470);
                triangle(10, -460, 15, -400, 20, -460);
                
                fill(0, 30);
                triangle(0, -150, 5, -100, 5, -150);
                triangle(10, -140, 15, -110, 15, -140);
                triangle(-40, -120, -35, -70, -35, -120);
                
                triangle(10, -250, 15, -220, 15, -250);
                triangle(20, -250, 25, -200, 25, -250);
                
                triangle(-20, -470, -15, -410, -15, -470);
                triangle(10, -460, 15, -400, 15, -460);
                
                fill(122, 57, 0);
                beginShape();
                
                vertex(-100, 0);
                vertex(-90, -20);
                vertex(-80, -30);
                vertex(-70, -50);
                vertex(-80, -60);
                vertex(-90, -80);
                vertex(-80, -100);
                vertex(-70, -110);
                vertex(-80, -120);
                vertex(-100, -130);
                vertex(-110, -150);
                vertex(-115, -170);
                vertex(-100, -190);
                vertex(-90, -210);
                vertex(-70, -230);
                vertex(-80, -240);
                vertex(-90, -260);
                vertex(-80, -270);
                vertex(-80, -290);
                vertex(-90, -300);
                vertex(-100, -320);
                vertex(-90, -340);
                vertex(-100, -350);
                vertex(-110, -370);
                vertex(-120, -380);
                vertex(-110, -400);
                vertex(-100, -410);
                vertex(-90, -430);
                vertex(-80, -440);
                vertex(-90, -460);
                vertex(-90, -480);
                vertex(-80, -490);
                vertex(-90, -510);
                vertex(-100, -520);
                vertex(-90, -540);
                vertex(-100, -560);
                vertex(-110, -570);
                vertex(-110, -580);
                vertex(-100, -600);
                
                vertex(100, -600);
                vertex(90, -580);
                vertex(80, -570);
                vertex(70, -550);
                vertex(80, -540);
                vertex(90, -520);
                vertex(80, -500);
                vertex(70, -490);
                vertex(80, -480);
                vertex(100, -470);
                vertex(110, -450);
                vertex(115, -430);
                vertex(100, -410);
                vertex(90, -390);
                vertex(70, -370);
                vertex(80, -360);
                vertex(90, -340);
                vertex(80, -330);
                vertex(80, -310);
                vertex(90, -300);
                vertex(100, -280);
                vertex(90, -260);
                vertex(100, -250);
                vertex(110, -230);
                vertex(120, -220);
                vertex(110, -200);
                vertex(100, -190);
                vertex(90, -170);
                vertex(80, -160);
                vertex(90, -140);
                vertex(90, -120);
                vertex(80, -110);
                vertex(90, -90);
                vertex(100, -80);
                vertex(90, -60);
                vertex(100, -40);
                vertex(110, -30);
                vertex(110, -20);
                vertex(100, 0);
                
                vertex(0, 0);
                vertex(0, -20);
                vertex(20, -30);
                vertex(10, -40);
                vertex(20, -60);
                vertex(30, -70);
                vertex(40, -90);
                vertex(30, -110);
                vertex(20, -120);
                vertex(10, -140);
                vertex(0, -150);
                
                vertex(30, -180);
                vertex(40, -180);
                vertex(40, -190);
                vertex(50, -200);
                vertex(60, -220);
                vertex(50, -230);
                vertex(30, -240);
                vertex(20, -250);
                vertex(0, -240);
                
                vertex(0, -380);
                vertex(10, -380);
                vertex(20, -400);
                vertex(30, -410);
                vertex(30, -420);
                vertex(20, -440);
                vertex(0, -450);
                
                vertex(-10, -460);
                vertex(-30, -450);
                vertex(-20, -440);
                vertex(-30, -420);
                vertex(-20, -410);
                vertex(-10, -390);
                vertex(0, -380);
                
                vertex(0, -240);
                vertex(-10, -230);
                vertex(0, -210);
                vertex(10, -210);
                vertex(20, -200);
                vertex(20, -190);
                vertex(30, -180);
                
                vertex(0, -150);
                vertex(-30, -140);
                vertex(-40, -130);
                vertex(-30, -120);
                vertex(-50, -100);
                vertex(-40, -80);
                vertex(-40, -60);
                vertex(-30, -40);
                vertex(-10, -30);
                vertex(0, -20);
                vertex(0, 0);
                
                endShape();
                
                fill(0, 50);
                beginShape();
                
                vertex(-100, 0);
                vertex(-90, -20);
                vertex(-80, -30);
                vertex(-70, -50);
                vertex(-80, -60);
                vertex(-90, -80);
                vertex(-80, -100);
                vertex(-70, -110);
                vertex(-80, -120);
                vertex(-100, -130);
                vertex(-110, -150);
                vertex(-115, -170);
                vertex(-100, -190);
                vertex(-90, -210);
                vertex(-70, -230);
                vertex(-80, -240);
                vertex(-90, -260);
                vertex(-80, -270);
                vertex(-80, -290);
                vertex(-90, -300);
                vertex(-100, -320);
                vertex(-90, -340);
                vertex(-100, -350);
                vertex(-110, -370);
                vertex(-120, -380);
                vertex(-110, -400);
                vertex(-100, -410);
                vertex(-90, -430);
                vertex(-80, -440);
                vertex(-90, -460);
                vertex(-90, -480);
                vertex(-80, -490);
                vertex(-90, -510);
                vertex(-100, -520);
                vertex(-90, -540);
                vertex(-100, -560);
                vertex(-110, -570);
                vertex(-110, -580);
                vertex(-100, -600);
                
                vertex(-20, -600);
                vertex(-10, -590);
                vertex(-20, -570);
                vertex(-10, -560);
                vertex(-20, -540);
                vertex(-30, -530);
                vertex(-20, -520);
                vertex(-10, -500);
                vertex(0, -490);
                vertex(-10, -470);
                
                vertex(-10, -460);
                vertex(-30, -450);
                vertex(-20, -440);
                vertex(-30, -420);
                vertex(-20, -410);
                vertex(-10, -390);
                vertex(0, -380);
                
                vertex(-10, -370);
                vertex(-20, -350);
                vertex(-10, -340);
                vertex(-20, -320);
                vertex(-30, -310);
                vertex(-20, -300);
                vertex(0, -290);
                vertex(10, -280);
                vertex(20, -260);
                vertex(20, -250);
                
                vertex(0, -240);
                vertex(-10, -230);
                vertex(0, -210);
                vertex(10, -210);
                vertex(20, -200);
                vertex(20, -190);
                vertex(30, -180);
                
                vertex(20, -160);
                vertex(0, -150);
                
                vertex(0, -150);
                vertex(-30, -140);
                vertex(-40, -130);
                vertex(-30, -120);
                vertex(-50, -100);
                vertex(-40, -80);
                vertex(-40, -60);
                vertex(-30, -40);
                vertex(-10, -30);
                vertex(0, -20);
                
                vertex(0, -10);
                vertex(-20, 0);
                
                endShape();
                
                fill(0, 20);
                ellipse(-50, -40, 20, 20);
                ellipse(-40, -20, 30, 30);
                ellipse(-70, -15, 20, 20);
                ellipse(-60, -80, 30, 30);
                ellipse(-60, -130, 20, 20);
                ellipse(-70, -150, 40, 40);
                ellipse(-40, -160, 30, 30);
                ellipse(-60, -200, 40, 40);
                ellipse(0, -180, 20, 20);
                ellipse(-50, -250, 30, 30);
                ellipse(-30, -260, 40, 40);
                ellipse(-10, -300, 35, 35);
                ellipse(-70, -320, 20, 20);
                ellipse(-40, -330, 30, 30);
                ellipse(-60, -380, 50, 50);
                ellipse(-80, -400, 20, 20);
                ellipse(-60, -430, 30, 30);
                ellipse(-50, -480, 40, 40);
                ellipse(-20, -480, 25, 25);
                ellipse(-60, -500, 30, 30);
                ellipse(-40, -540, 35, 35);
                ellipse(-70, -560, 20, 20);
                ellipse(-40, -580, 25, 25);
                
                ellipse(30, -15, 20, 20);
                ellipse(60, -30, 40, 40);
                ellipse(90, -15, 20, 20);
                ellipse(40, -50, 30, 30);
                ellipse(60, -90, 30, 30);
                ellipse(40, -120, 20, 20);
                ellipse(70, -130, 25, 25);
                ellipse(40, -150, 35, 35);
                ellipse(70, -190, 30, 30);
                ellipse(90, -210, 20, 20);
                ellipse(70, -250, 30, 30);
                ellipse(20, -270, 25, 25);
                ellipse(50, -290, 30, 30);
                ellipse(20, -340, 40, 40);
                ellipse(0, -360, 20, 20);
                ellipse(50, -380, 30, 30);
                ellipse(80, -410, 25, 25);
                ellipse(50, -430, 35, 35);
                ellipse(80, -450, 20, 20);
                ellipse(20, -460, 30, 30);
                ellipse(60, -470, 25, 25);
                ellipse(10, -510, 50, 50);
                ellipse(30, -500, 20, 20);
                ellipse(60, -520, 25, 25);
                ellipse(0, -550, 20, 20);
                ellipse(40, -550, 30, 30);
                ellipse(10, -570, 40, 40);
                ellipse(60, -580, 20, 20);
                
                popMatrix();
            }
        }
    }
};
var drawBigTreeBack = function(x, y, l, s){
    if(!s){
        s = 1;
    }
    
    if(!l){
        l = 1;
    }
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -120*abs(s) && x+tx < width+120*abs(s)){
        if(y+ty > 0 && y+ty < height+600*l*abs(s)){
            for(var i = 0; i < l; i++){
                pushMatrix();
                translate(x, y-600*i*abs(s));
                scale(s, abs(s));
                
                noStroke();
                fill(71, 33, 0);
                beginShape();
                
                vertex(-100, 0);
                vertex(-90, -20);
                vertex(-80, -30);
                vertex(-70, -50);
                vertex(-80, -60);
                vertex(-90, -80);
                vertex(-80, -100);
                vertex(-70, -110);
                vertex(-80, -120);
                vertex(-100, -130);
                vertex(-110, -150);
                vertex(-115, -170);
                vertex(-100, -190);
                vertex(-90, -210);
                vertex(-70, -230);
                vertex(-80, -240);
                vertex(-90, -260);
                vertex(-80, -270);
                vertex(-80, -290);
                vertex(-90, -300);
                vertex(-100, -320);
                vertex(-90, -340);
                vertex(-100, -350);
                vertex(-110, -370);
                vertex(-120, -380);
                vertex(-110, -400);
                vertex(-100, -410);
                vertex(-90, -430);
                vertex(-80, -440);
                vertex(-90, -460);
                vertex(-90, -480);
                vertex(-80, -490);
                vertex(-90, -510);
                vertex(-100, -520);
                vertex(-90, -540);
                vertex(-100, -560);
                vertex(-110, -570);
                vertex(-110, -580);
                vertex(-100, -600);
                
                vertex(100, -600);
                vertex(90, -580);
                vertex(80, -570);
                vertex(70, -550);
                vertex(80, -540);
                vertex(90, -520);
                vertex(80, -500);
                vertex(70, -490);
                vertex(80, -480);
                vertex(100, -470);
                vertex(110, -450);
                vertex(115, -430);
                vertex(100, -410);
                vertex(90, -390);
                vertex(70, -370);
                vertex(80, -360);
                vertex(90, -340);
                vertex(80, -330);
                vertex(80, -310);
                vertex(90, -300);
                vertex(100, -280);
                vertex(90, -260);
                vertex(100, -250);
                vertex(110, -230);
                vertex(120, -220);
                vertex(110, -200);
                vertex(100, -190);
                vertex(90, -170);
                vertex(80, -160);
                vertex(90, -140);
                vertex(90, -120);
                vertex(80, -110);
                vertex(90, -90);
                vertex(100, -80);
                vertex(90, -60);
                vertex(100, -40);
                vertex(110, -30);
                vertex(110, -20);
                vertex(100, 0);
                
                endShape();
                
                popMatrix();
            }
        }
    }
};
var drawTreeRoots = function(x, y, s){
    if(!s){
        s = 1;
    }
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -175*abs(s) && x+tx < width+175*abs(s)){
        if(y+ty > -200*abs(s) && y+ty < height+10*abs(s)){
            pushMatrix();
            translate(x, y);
            scale(s, abs(s));
            
            noStroke();
            fill(122, 57, 0);
            beginShape();
            
            vertex(100, 0);
            vertex(110, -10);
            vertex(130, 0);
            vertex(140, 10);
            vertex(160, 20);
            
            vertex(140, 25);
            vertex(120, 20);
            vertex(110, 30);
            vertex(120, 50);
            vertex(130, 60);
            vertex(140, 80);
            vertex(140, 90);
            vertex(150, 110);
            
            vertex(130, 100);
            vertex(120, 80);
            vertex(110, 70);
            vertex(90, 60);
            vertex(80, 50);
            vertex(70, 80);
            vertex(80, 90);
            vertex(70, 100);
            vertex(80, 120);
            vertex(90, 150);
            vertex(100, 170);
            
            vertex(80, 160);
            vertex(70, 150);
            vertex(65, 130);
            vertex(50, 110);
            vertex(40, 100);
            vertex(30, 80);
            vertex(20, 50);
            vertex(10, 70);
            vertex(0, 80);
            vertex(-10, 100);
            vertex(0, 120);
            vertex(-10, 130);
            vertex(0, 150);
            vertex(5, 160);
            vertex(0, 180);
            vertex(-10, 200);
            
            vertex(-15, 180);
            vertex(-20, 170);
            vertex(-25, 150);
            vertex(-30, 140);
            vertex(-20, 120);
            vertex(-30, 110);
            vertex(-50, 120);
            vertex(-60, 140);
            vertex(-80, 150);
            
            vertex(-70, 130);
            vertex(-70, 120);
            vertex(-60, 100);
            vertex(-50, 90);
            vertex(-30, 80);
            vertex(-20, 60);
            vertex(-30, 50);
            vertex(-50, 60);
            vertex(-60, 60);
            vertex(-80, 70);
            vertex(-90, 80);
            vertex(-100, 100);
            vertex(-110, 110);
            vertex(-130, 120);
            
            vertex(-120, 100);
            vertex(-105, 85);
            vertex(-100, 70);
            vertex(-90, 60);
            vertex(-80, 40);
            vertex(-110, 50);
            vertex(-120, 60);
            vertex(-140, 70);
            
            vertex(-130, 50);
            vertex(-120, 40);
            vertex(-110, 20);
            vertex(-130, 10);
            vertex(-140, 5);
            vertex(-160, 10);
            vertex(-170, 30);
            
            vertex(-175, 5);
            vertex(-170, 0);
            vertex(-140, -10);
            vertex(-115, 0);
            vertex(-100, 0);
            
            endShape();
            
            fill(0, 50);
            beginShape();
            
            vertex(-20, 0);
            vertex(-30, 20);
            vertex(-40, 30);
            vertex(-60, 40);
            vertex(-70, 50);
            vertex(-80, 55);
            vertex(-90, 70);
            vertex(-100, 80);
            vertex(-105, 100);
            vertex(-130, 120);
            
            vertex(-120, 100);
            vertex(-105, 85);
            vertex(-100, 70);
            vertex(-90, 60);
            vertex(-80, 40);
            vertex(-110, 50);
            vertex(-120, 60);
            vertex(-140, 70);
            
            vertex(-130, 50);
            vertex(-120, 40);
            vertex(-110, 20);
            vertex(-130, 10);
            vertex(-140, 5);
            vertex(-160, 10);
            vertex(-170, 30);
            
            vertex(-165, 5);
            vertex(-160, 0);
            vertex(-140, -5);
            vertex(-115, 0);
            vertex(-100, 0);
            
            endShape();
            
            beginShape();
            
            vertex(-10, 200);
            
            vertex(-15, 180);
            vertex(-20, 170);
            vertex(-25, 150);
            vertex(-30, 140);
            vertex(-20, 120);
            
            vertex(-30, 110);
            vertex(-50, 120);
            vertex(-60, 140);
            vertex(-80, 150);
            
            vertex(-70, 130);
            vertex(-70, 120);
            vertex(-60, 100);
            vertex(-50, 90);
            vertex(-30, 80);
            vertex(-20, 60);
            
            vertex(-30, 50);
            vertex(-10, 60);
            
            vertex(-10, 70);
            vertex(-20, 90);
            vertex(-15, 100);
            vertex(-10, 110);
            vertex(-15, 130);
            vertex(-20, 140);
            vertex(-15, 150);
            vertex(-10, 165);
            vertex(-5, 170);
            
            endShape();
            
            beginShape();
            
            vertex(100, 170);
            vertex(80, 160);
            vertex(70, 150);
            vertex(65, 130);
            vertex(50, 110);
            vertex(40, 100);
            vertex(30, 80);
            vertex(20, 50);
            
            vertex(40, 60);
            vertex(50, 70);
            vertex(55, 90);
            vertex(60, 100);
            vertex(65, 120);
            vertex(75, 130);
            vertex(80, 140);
            vertex(90, 150);
            
            endShape();
            
            beginShape();
            
            vertex(150, 110);
            vertex(130, 100);
            vertex(120, 80);
            vertex(110, 70);
            vertex(90, 60);
            vertex(80, 50);
            
            vertex(100, 60);
            vertex(125, 70);
            vertex(135, 90);
            
            endShape();
            
            beginShape();
            
            vertex(110, 30);
            vertex(120, 20);
            vertex(140, 25);
            vertex(160, 20);
            vertex(140, 20);
            vertex(120, 10);
            vertex(110, 20);
            
            endShape();
            
            fill(0, 30);
            ellipse(-90, 15, 20, 20);
            ellipse(-60, 20, 30, 30);
            ellipse(-20, 20, 20, 20);
            ellipse(-40, 40, 15, 15);
            ellipse(0, 30, 40, 40);
            ellipse(30, 20, 30, 30);
            ellipse(50, 50, 25, 25);
            ellipse(70, 30, 30, 30);
            ellipse(90, 20, 20, 20);
            
            popMatrix();
        }
    }
};
var drawTreeTop = drawTreeTop || null;
var drawIvy = function(x, y, l, s, type){
    if(!type){
        type = "coil";
    }
    
    var leaf = function(x, y, r){
        pushMatrix();
        translate(x, y);
        rotate(r);
        
        fill(53, 117, 0);
        bezier(0, 0, 10, -5, 0, -10, 0, -15);
        bezier(0, 0, -10, -5, 0, -10, 0, -15);
        
        popMatrix();
    };
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -abs(s)-10 && x+tx < width+abs(s)+10){
        if(y+ty > -5 && y+ty < height+l*50+10){
            pushMatrix();
            translate(x, y);
            
            if(type === "line"){
                rotate(s);
                
                
            }
            
            else if(type === "coil"){
                l--;
                
                scale(s/80, 1);
                
                strokeWeight(3);
                
                for(var i = 0; i < l; i++){
                    stroke(97, 117, 17);
                    noFill();
                    bezier(40, -i*50, 10, -i*50, -10, -i*50, -40, -30-i*50);
                    
                    noStroke();
                    leaf(15, -i*50, 25);
                    leaf(-20, -15-i*50, 220);
                }
                
                stroke(97, 117, 17);
                noFill();
                bezier(40, -l*50, 10, -l*50, -20, -30-l*50, -65, -15-l*50);
                noStroke();
                leaf(5, -10-l*50, 190);
                leaf(-25, -16-l*50, 320);
                leaf(-65, -15-l*50, -80);
                leaf(-65, -15-l*50, -170);
                
                strokeWeight(1);
            }
            
            popMatrix();
        }
    }
};
var drawRock = drawRock || null;
var drawRockPile = function(x, y, w, h){
    if(!w){
        w = 1400;
    }
    
    if(!h){
        h = 500;
    }
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -abs(w) && x+tx < width && y+ty > 0 && y+ty < height+h){
        pushMatrix();
        translate(x, y);
        scale(w/1400, h/500);
        
        noStroke();
        fill(130);
        beginShape();
        
        vertex(0, 0);
        bezierVertex(0, -10, 20, -30, 80, -30);
        bezierVertex(90, -30, 90, -80, 100, -80);
        bezierVertex(140, -80, 110, -140, 120, -140);
        bezierVertex(140, -140, 180, -140, 175, -150);
        bezierVertex(180, -150, 160, -190, 170, -190);
        bezierVertex(210, -190, 240, -250, 250, -250);
        bezierVertex(310, -230, 300, -300, 310, -300);
        bezierVertex(340, -300, 360, -300, 340, -340);
        bezierVertex(330, -350, 350, -350, 380, -350);
        bezierVertex(390, -370, 370, -390, 380, -410);
        bezierVertex(400, -410, 450, -410, 440, -430);
        bezierVertex(440, -450, 430, -470, 440, -480);
        bezierVertex(460, -480, 460, -500, 470, -500);
        
        vertex(500, -500);
        vertex(500, 0);
        
        endShape();
        
        beginShape();
        
        vertex(1400, 0);
        bezierVertex(1390, 0, 1400, -30, 1390, -30);
        bezierVertex(1370, -30, 1370, -70, 1360, -70);
        bezierVertex(1330, -70, 1320, -70, 1320, -90);
        bezierVertex(1330, -120, 1320, -120, 1300, -120);
        bezierVertex(1250, -120, 1270, -160, 1270, -160);
        bezierVertex(1270, -170, 1260, -170, 1240, -170);
        bezierVertex(1230, -170, 1240, -190, 1230, -190);
        bezierVertex(1200, -190, 1180, -190, 1180, -200);
        bezierVertex(1180, -220, 1190, -240, 1180, -250);
        bezierVertex(1140, -250, 1140, -300, 1130, -300);
        bezierVertex(1080, -300, 1110, -340, 1100, -340);
        bezierVertex(1100, -350, 1050, -350, 1050, -360);
        bezierVertex(1050, -380, 1050, -400, 1040, -400);
        bezierVertex(1000, -400, 1000, -430, 990, -430);
        vertex(950, -430);
        bezierVertex(940, -450, 960, -460, 950, -480);
        bezierVertex(930, -480, 910, -480, 910, -500);
        vertex(800, -500);
        vertex(800, 0);
        
        endShape();
        
        rect(500, -500, 300, 500);
        
        stroke(120);
        noFill();
        
        bezier(100, -40, 200, -60, 300, -20, 400, -40);
        bezier(200, -100, 350, -120, 500, -120, 650, -100);
        bezier(230, -180, 280, -190, 330, -190, 380, -180);
        bezier(280, -220, 480, -200, 680, -240, 880, -220);
        bezier(500, -50, 600, -30, 700, -30, 800, -50);
        bezier(450, -300, 550, -320, 650, -320, 750, -300);
        bezier(460, -400, 540, -380, 620, -420, 700, -400);
        bezier(700, -150, 800, -130, 900, -130, 1000, -150);
        bezier(950, -80, 1050, -100, 1150, -60, 1250, -80);
        bezier(800, -350, 880, -330, 960, -330, 1040, -350);
        bezier(750, -450, 800, -470, 850, -430, 900, -450);
        bezier(950, -250, 1000, -270, 1050, -270, 1100, -250);
        bezier(500, -460, 550, -440, 600, -440, 650, -460);
        
        popMatrix();
    }
};
var drawCloud1 = drawCloud1 || null;
var drawCloud2 = drawCloud2 || null;
var drawCloud3 = drawCloud3 || null;

var Leaf = function(x, y){
    this.posX = x;
    this.posY = y;
    
    this.x = x;
    this.y = y;
    
    this.s = round(random(4, 8));
    
    this.r = 0;
    this.rs = round(random(-8, 8));
};
Leaf.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    
    noStroke();
    fill(0, 120, 0);
    beginShape();
    
    vertex(-10, -10);
    bezierVertex(-10, 0, -2, 8, 10, 5);
    bezierVertex(4, 7, 4, -10, -10, -10);
    
    endShape();
    
    popMatrix();
};
Leaf.prototype.update = function(){
    this.y += this.s;
    this.r += this.rs;
    
    if(this.y > levels[player.curLevel].h+150){
        this.y = this.posY;
        this.s = round(random(4, 8));
        this.r = 0;
        this.rs = round(random(-8, 8));
    }
};
Leaf.prototype.display = function(){
    this.update();
    this.draw();
};

var Drop = function(x, y, h){
    this.posX = x;
    this.posY = y;
    
    this.x = x;
    this.y = y;
    
    this.h = h;
    
    this.s = 1;
    this.speed = 0;
    
    this.fall = false;
    
    this.drops = [];
    
    for(var i = 0; i < 15; i++){
        this.drops.push({
            x: 0,
            y: 0,
            
            speed: {
                x: round(random(-8, 8)),
                y: -round(random(5, 10))
            },
            
            s: round(random(2, 6)),
            
            on: true
        });
    }
};
Drop.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    scale(this.s);
    
    noStroke();
    fill(0, 119, 255);
    bezier(0, -10, -15, 10, 15, 10, 0, -10);
    
    popMatrix();
    
    pushMatrix();
    translate(this.posX, this.posY+this.h);
    
    if(!this.fall){
        for(var i = 0; i < this.drops.length; i++){
            var drop = this.drops[i];
            
            if(drop.on){
                drop.speed.y += 2;
                
                drop.x += drop.speed.x;
                drop.y += drop.speed.y;
                
                ellipse(drop.x, drop.y, drop.s, drop.s);
            }
            
            if(drop.y >= 0){
                drop.on = false;
                
                drop.x = 0;
                drop.y = 0;
                
                drop.speed = {
                    x: round(random(-8, 8)),
                    y: -round(random(5, 10))
                };
                
                drop.s = round(random(2, 6));
            }
        }
    }
    
    popMatrix();
};
Drop.prototype.update = function(){
    if(this.fall){
        this.speed += 2;
        this.y += this.speed;
        
        if(this.y >= this.posY+this.h){
            this.y = this.posY;
            this.s = 0;
            this.speed = 0;
            this.fall = false;
        }
    }
    
    else{
        this.s += 0.01;
        
        if(this.s >= 1){
            this.fall = true;
            
            for(var i = 0; i < this.drops.length; i++){
                this.drops[i].on = true;
            }
        }
    }
};
Drop.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.posX+tx > -10 && this.posX+tx < width+10){
        if(this.posY+ty > -this.h-10 && this.posY+ty < height+10){
            this.update();
            this.draw();
        }
    }
};

var DrawVine = function(x, y, l){
    this.x = x;
    this.y = y;
    this.l = floor(l.length/2) || l;
    
    this.branches = l.length ? l : [];
    
    if(!this.branches.length){
        for(var i = 0; i < l*2+1; i++){
            this.branches.push(floor(random(4)));
        }
    }
};
DrawVine.prototype.draw = function(){
    var leaf = function(x, y, r){
        pushMatrix();
        translate(x, y);
        rotate(r);
        
        noStroke();
        fill(0, 120, 0);
        bezier(0, 0, -10, -10, -10, 10, 0, 20);
        rect(0, 0, 1, 20);
        
        fill(0, 130, 0);
        bezier(0, 0, 10, -10, 10, 10, 0, 20);
        
        popMatrix();
    };
    var flower = function(x, y){
        pushMatrix();
        translate(x, y);
        
        noStroke();
        fill(200, 50, 50);
        
        for(var r = 0; r < 360; r += 30){
            pushMatrix();
            rotate(r);
            
            ellipse(0, -10, 5, 20);
            
            popMatrix();
        }
        
        fill(200, 200, 0);
        ellipse(0, 0, 8, 8);
        
        popMatrix();
    };
    var branches = [
        function(x, y, s){
            pushMatrix();
            translate(x, y);
            scale(s, 1);
            
            strokeWeight(5);
            stroke(90, 120, 0);
            noFill();
            
            bezier(30, 0, 30, -40, 90, -20, 100, -80);
            bezier(80, -44, 110, -50, 130, -50, 150, -30);
            
            strokeWeight(1);
            
            leaf(80, -45, -20);
            leaf(145, -30, -5);
            leaf(150, -35, -30);
            leaf(140, -40, 35);
            leaf(110, -75, -35);
            leaf(90, -75, 40);
            flower(100, -80);
            
            popMatrix();
        },
        function(x, y, s){
            pushMatrix();
            translate(x, y);
            scale(s, 1);
            
            strokeWeight(5);
            stroke(90, 120, 0);
            noFill();
            
            bezier(30, 0, 40, -40, 50, -50, 80, -40);
            
            strokeWeight(1);
            
            flower(80, -40);
            flower(50, -30);
            
            popMatrix();
        },
        function(x, y, s){
            pushMatrix();
            translate(x, y);
            scale(s, 1);
            
            strokeWeight(5);
            stroke(90, 120, 0);
            noFill();
            
            bezier(30, 0, 30, -50, 120, -20, 150, -100);
            bezier(107, -50, 150, -40, 250, -80, 280, -150);
            bezier(190, -66, 200, -75, 240, -55, 290, -70);
            bezier(262, -120, 265, -130, 280, -120, 300, -140);
            
            strokeWeight(1);
            
            leaf(135, -80, 30);
            leaf(140, -75, 0);
            leaf(150, -95, -10);
            leaf(190, -65, 10);
            leaf(200, -70, -25);
            leaf(275, -150, 40);
            leaf(280, -150, -15);
            leaf(275, -130, 30);
            leaf(285, -130, 5);
            leaf(300, -140, -20);
            leaf(270, -70, 40);
            leaf(280, -70, 15);
            leaf(290, -70, -20);
            
            flower(150, -105);
            flower(285, -80);
            
            popMatrix();
        },
        function(x, y, s){
            pushMatrix();
            translate(x, y);
            scale(s, 1);
            
            strokeWeight(5);
            stroke(90, 120, 0);
            noFill();
            
            bezier(30, 0, 30, -50, 100, -50, 100, -100);
            bezier(100, -100, 100, -150, 130, -150, 150, -130);
            bezier(100, -100, 100, -130, 80, -170, 100, -180);
            bezier(91, -165, 90, -180, 80, -200, 70, -210);
            
            strokeWeight(1);
            
            leaf(95, -100, 30);
            leaf(105, -100, -20);
            leaf(70, -210, 40);
            leaf(75, -200, 25);
            leaf(80, -195, 0);
            leaf(75, -215, -20);
            
            flower(100, -180);
            flower(150, -130);
            flower(130, -140);
            
            popMatrix();
        }
    ];
    
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    fill(90, 120, 0);
    beginShape();
    
    vertex(-10, 0);
    bezierVertex(0, 0, -3, -5, -2.5, -10);
    vertex(2.5, -10);
    bezierVertex(3, -5, 0, 0, 10, 0);
    
    endShape();
    
    strokeWeight(5);
    stroke(90, 120, 0);
    noFill();
    
    bezier(0, -10, 0, -30, -30, -30, -30, -100);
    
    bezier(
        -30, -100-200*this.l,
        -30, -150-200*this.l,
        0, -150-200*this.l,
        20, -130-200*this.l
    );
    
    leaf(15, -130-200*this.l, 20);
    leaf(25, -130-200*this.l, -30);
    
    for(var i = 0; i < this.l; i++){
        pushMatrix();
        translate(0, -100-i*200);
        
        strokeWeight(5);
        stroke(90, 120, 0);
        noFill();
        
        bezier(-30, 0, -30, -50, 30, -50, 30, -100);
        bezier(30, -100, 30, -150, -30, -150, -30, -200);
        
        strokeWeight(1);
        
        leaf(-30, 0, 30);
        leaf(25, -100, 20);
        leaf(35, -100, -35);
        
        popMatrix();
    }
    
    strokeWeight(1);
    
    for(var i = 0; i < this.branches.length; i++){
        branches[this.branches[i]](0, -100-i*100, (i%2 === 0) ? -1 : 1);
    }
    
    popMatrix();
};

var ForestBackground = function(x, y, w, s){
    this.x = x;
    this.y = y;
    this.w = w+width;
    this.s = s;
    
    if(!s){
        this.s = 1;
    }
    
    this.trees = [[], [], []];
    
    for(var i = 0; i <= ceil(this.w/800)*800; i += 800*this.s){
        this.trees[0].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(18, 24))*this.s/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
    
    for(var i = 200; i <= ceil(this.w/400)*400; i += 400*this.s){
        this.trees[1].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(12, 18))*this.s/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
    
    for(var i = 100; i <= ceil(this.w/200)*200; i += 200*this.s){
        this.trees[2].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(6, 12))*this.s/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
};
ForestBackground.prototype.draw = function(){
    var tree1 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        translate(0, -200);
        
        fill(c1);
        beginShape();
        
        vertex(-50, 200);
        bezierVertex(-35, 50, -35, -150, -50, -300);
        bezierVertex(-50, -350, -180, -300, -180, -380);
        vertex(-150, -380);
        bezierVertex(-150, -350, -50, -350, -50, -350);
        bezierVertex(-50, -360, -60, -370, -60, -380);
        vertex(60, -380);
        bezierVertex(50, -300, 50, -300, 100, -300);
        bezierVertex(150, -300, 200, -330, 200, -350);
        bezierVertex(170, -350, 150, -370, 150, -380);
        vertex(170, -380);
        bezierVertex(180, -360, 210, -360, 230, -380);
        vertex(250, -380);
        bezierVertex(210, -360, 210, -260, 60, -250);
        bezierVertex(50, 50, 50, -100, 60, 200);
        
        endShape();
        
        fill(c2);
        ellipse(-165, -390, 200, 60);
        ellipse(-10, -430, 400, 120);
        ellipse(200, -400, 180, 50);
        ellipse(60, -380, 170, 60);
        
        popMatrix();
    };
    var tree2 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        
        fill(c1);
        beginShape();
        
        vertex(-50, 0);
        bezierVertex(-40, -70, -40, -130, -50, -200);
        bezierVertex(-60, -230, -170, -200, -170, -250);
        vertex(-140, -250);
        bezierVertex(-140, -230, -50, -230, -50, -250);
        bezierVertex(-40, -350, -40, -400, -50, -500);
        bezierVertex(-50, -530, -150, -520, -150, -600);
        vertex(-130, -600);
        bezierVertex(-129, -540, -45, -540, -50, -555);
        vertex(-50, -600);
        vertex(50, -600);
        bezierVertex(45, -550, 45, -500, 50, -450);
        bezierVertex(50, -440, 150, -450, 150, -550);
        bezierVertex(120, -550, 100, -570, 100, -600);
        vertex(120, -600);
        bezierVertex(115, -550, 185, -550, 200, -600);
        vertex(220, -600);
        bezierVertex(220, -580, 190, -550, 170, -550);
        bezierVertex(170, -440, 50, -410, 50, -390);
        bezierVertex(40, -250, 40, -150, 50, 0);
        
        endShape();
        
        fill(c2);
        ellipse(-150, -270, 200, 50);
        ellipse(-180, -250, 100, 30);
        ellipse(-150, -630, 250, 80);
        ellipse(0, -590, 250, 50);
        ellipse(30, -660, 400, 100);
        ellipse(160, -620, 250, 60);
        
        popMatrix();
    };
    var tree3 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        
        fill(c1);
        beginShape();
        
        vertex(-50, 0);
        bezierVertex(-40, -50, -40, -100, -50, -150);
        bezierVertex(-60, -175, -60, -175, -50, -200);
        bezierVertex(-40, -250, -40, -300, -50, -350);
        bezierVertex(-50, -360, -150, -350, -150, -400);
        vertex(-130, -400);
        bezierVertex(-130, -370, -50, -370, -50, -380);
        bezierVertex(-40, -460, -40, -500, -50, -550);
        bezierVertex(-50, -560, -200, -550, -200, -600);
        vertex(-180, -600);
        bezierVertex(-180, -570, -50, -580, -50, -590);
        vertex(-50, -600);
        vertex(50, -600);
        bezierVertex(40, -550, 40, -500, 50, -450);
        bezierVertex(50, -440, 170, -460, 180, -600);
        vertex(200, -600);
        bezierVertex(190, -460, 50, -410, 50, -400);
        bezierVertex(40, -350, 40, -250, 50, -200);
        bezierVertex(50, -190, 180, -200, 180, -230);
        vertex(200, -230);
        bezierVertex(200, -180, 50, -160, 50, -150);
        bezierVertex(40, -100, 40, -50, 50, 0);
        
        endShape();
        
        fill(c2);
        ellipse(-140, -420, 150, 50);
        ellipse(-130, -400, 100, 30);
        ellipse(-200, -620, 200, 50);
        ellipse(-10, -650, 400, 100);
        ellipse(20, -600, 200, 50);
        ellipse(160, -620, 250, 60);
        ellipse(200, -250, 200, 50);
        ellipse(180, -230, 120, 40);
        
        popMatrix();
    };
    
    background(168, 152, 181);
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    var c1 = color(102, 60, 26);
    var c2 = color(0, 107, 14);
    
    c1 = c2 = color(142, 128, 153);
    
    for(var i = 0; i < this.trees[2].length; i++){
        var tree = this.trees[2][i];
        
        if((tree.x+tx)*0.6*this.s > -500*abs(tree.s) && (tree.x+tx)*0.6*this.s < width+500*abs(tree.s)){
            if(tree.t === 0){
                tree1(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 1){
                tree2(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 2){
                tree3(tree.x, tree.y, tree.s, c1, c2);
            }
        }
    }
    
    c1 = color(79, 50, 26);
    c2 = color(5, 87, 16);
    
    c1 = c2 = color(120, 107, 128);
    
    for(var i = 0; i < this.trees[1].length; i++){
        var tree = this.trees[1][i];
        
        if((tree.x+tx)*0.6 > -300*abs(tree.s) && (tree.x+tx)*0.6 < width+300*abs(tree.s)){
            if(tree.t === 0){
                tree1(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 1){
                tree2(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 2){
                tree3(tree.x, tree.y, tree.s, c1, c2);
            }
        }
    }
    
    c1 = color(66, 45, 28);
    c2 = color(12, 64, 19);
    
    c1 = c2 = color(100, 93, 105);
    
    for(var i = 0; i < this.trees[0].length; i++){
        var tree = this.trees[0][i];
        
        if((tree.x+tx)*0.6 > -300*abs(tree.s) && (tree.x+tx)*0.6 < width+300*abs(tree.s)){
            if(tree.t === 0){
                tree1(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 1){
                tree2(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 2){
                tree3(tree.x, tree.y, tree.s, c1, c2);
            }
        }
    }
    
    popMatrix();
};

var DarkForestBackground = function(x, y, w, s){
    this.x = x;
    this.y = y;
    this.w = w+width;
    this.s = s;
    
    if(!s){
        this.s = 1;
    }
    
    this.trees = [[], [], []];
    
    for(var i = 0; i <= ceil(this.w/800)*800; i += 800*this.s){
        this.trees[0].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(18, 24))*this.s/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
    
    for(var i = 200; i <= ceil(this.w/400)*400; i += 400*this.s){
        this.trees[1].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(12, 18))*this.s/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
    
    for(var i = 100; i <= ceil(this.w/200)*200; i += 200*this.s){
        this.trees[2].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(6, 12))*this.s/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
};
DarkForestBackground.prototype.draw = function(){
    var tree1 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        translate(0, -200);
        
        fill(c1);
        beginShape();
        
        vertex(-50, 200);
        bezierVertex(-35, 50, -35, -150, -50, -300);
        bezierVertex(-50, -350, -180, -300, -180, -380);
        vertex(-150, -380);
        bezierVertex(-150, -350, -50, -350, -50, -350);
        bezierVertex(-50, -360, -60, -370, -60, -380);
        vertex(60, -380);
        bezierVertex(50, -300, 50, -300, 100, -300);
        bezierVertex(150, -300, 200, -330, 200, -350);
        bezierVertex(170, -350, 150, -370, 150, -380);
        vertex(170, -380);
        bezierVertex(180, -360, 210, -360, 230, -380);
        vertex(250, -380);
        bezierVertex(210, -360, 210, -260, 60, -250);
        bezierVertex(50, 50, 50, -100, 60, 200);
        
        endShape();
        
        fill(c2);
        ellipse(-165, -390, 200, 60);
        ellipse(-10, -430, 400, 120);
        ellipse(200, -400, 180, 50);
        ellipse(60, -380, 170, 60);
        
        popMatrix();
    };
    var tree2 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        
        fill(c1);
        beginShape();
        
        vertex(-50, 0);
        bezierVertex(-40, -70, -40, -130, -50, -200);
        bezierVertex(-60, -230, -170, -200, -170, -250);
        vertex(-140, -250);
        bezierVertex(-140, -230, -50, -230, -50, -250);
        bezierVertex(-40, -350, -40, -400, -50, -500);
        bezierVertex(-50, -530, -150, -520, -150, -600);
        vertex(-130, -600);
        bezierVertex(-129, -540, -45, -540, -50, -555);
        vertex(-50, -600);
        vertex(50, -600);
        bezierVertex(45, -550, 45, -500, 50, -450);
        bezierVertex(50, -440, 150, -450, 150, -550);
        bezierVertex(120, -550, 100, -570, 100, -600);
        vertex(120, -600);
        bezierVertex(115, -550, 185, -550, 200, -600);
        vertex(220, -600);
        bezierVertex(220, -580, 190, -550, 170, -550);
        bezierVertex(170, -440, 50, -410, 50, -390);
        bezierVertex(40, -250, 40, -150, 50, 0);
        
        endShape();
        
        fill(c2);
        ellipse(-150, -270, 200, 50);
        ellipse(-180, -250, 100, 30);
        ellipse(-150, -630, 250, 80);
        ellipse(0, -590, 250, 50);
        ellipse(30, -660, 400, 100);
        ellipse(160, -620, 250, 60);
        
        popMatrix();
    };
    var tree3 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        
        fill(c1);
        beginShape();
        
        vertex(-50, 0);
        bezierVertex(-40, -50, -40, -100, -50, -150);
        bezierVertex(-60, -175, -60, -175, -50, -200);
        bezierVertex(-40, -250, -40, -300, -50, -350);
        bezierVertex(-50, -360, -150, -350, -150, -400);
        vertex(-130, -400);
        bezierVertex(-130, -370, -50, -370, -50, -380);
        bezierVertex(-40, -460, -40, -500, -50, -550);
        bezierVertex(-50, -560, -200, -550, -200, -600);
        vertex(-180, -600);
        bezierVertex(-180, -570, -50, -580, -50, -590);
        vertex(-50, -600);
        vertex(50, -600);
        bezierVertex(40, -550, 40, -500, 50, -450);
        bezierVertex(50, -440, 170, -460, 180, -600);
        vertex(200, -600);
        bezierVertex(190, -460, 50, -410, 50, -400);
        bezierVertex(40, -350, 40, -250, 50, -200);
        bezierVertex(50, -190, 180, -200, 180, -230);
        vertex(200, -230);
        bezierVertex(200, -180, 50, -160, 50, -150);
        bezierVertex(40, -100, 40, -50, 50, 0);
        
        endShape();
        
        fill(c2);
        ellipse(-140, -420, 150, 50);
        ellipse(-130, -400, 100, 30);
        ellipse(-200, -620, 200, 50);
        ellipse(-10, -650, 400, 100);
        ellipse(20, -600, 200, 50);
        ellipse(160, -620, 250, 60);
        ellipse(200, -250, 200, 50);
        ellipse(180, -230, 120, 40);
        
        popMatrix();
    };
    
    background(119, 119, 194);
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    var c1, c2;
    c1 = c2 = color(97, 97, 176);
    
    for(var i = 0; i < this.trees[2].length; i++){
        var tree = this.trees[2][i];
        
        if((tree.x+tx)*0.6*this.s > -300*abs(tree.s) && (tree.x+tx)*0.6*this.s < width+300*abs(tree.s)){
            if(tree.t === 0){
                tree1(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 1){
                tree2(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 2){
                tree3(tree.x, tree.y, tree.s, c1, c2);
            }
        }
    }
    
    c1 = c2 = color(80, 80, 156);
    
    for(var i = 0; i < this.trees[1].length; i++){
        var tree = this.trees[1][i];
        
        if((tree.x+tx)*0.6 > -300*abs(tree.s) && (tree.x+tx)*0.6 < width+300*abs(tree.s)){
            if(tree.t === 0){
                tree1(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 1){
                tree2(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 2){
                tree3(tree.x, tree.y, tree.s, c1, c2);
            }
        }
    }
    
    c1 = c2 = color(60, 60, 130);
    
    for(var i = 0; i < this.trees[0].length; i++){
        var tree = this.trees[0][i];
        
        if((tree.x+tx)*0.6 > -300*abs(tree.s) && (tree.x+tx)*0.6 < width+300*abs(tree.s)){
            if(tree.t === 0){
                tree1(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 1){
                tree2(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 2){
                tree3(tree.x, tree.y, tree.s, c1, c2);
            }
        }
    }
    
    popMatrix();
};

var GreenForestBackground = function(x, y, w, s){
    this.x = x;
    this.y = y;
    this.w = w+width;
    this.s = s;
    
    if(!s){
        this.s = 1;
    }
    
    this.trees = [[], [], []];
    
    for(var i = 0; i <= ceil(this.w/800)*800; i += 800*this.s){
        this.trees[0].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(18, 24))*this.s/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
    
    for(var i = 200; i <= ceil(this.w/400)*400; i += 400*this.s){
        this.trees[1].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(12, 18))*this.s/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
    
    for(var i = 100; i <= ceil(this.w/200)*200; i += 200*this.s){
        this.trees[2].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(6, 12))*this.s/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
};
GreenForestBackground.prototype.draw = function(){
    var tree1 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        translate(0, -200);
        
        fill(c1);
        beginShape();
        
        vertex(-50, 200);
        bezierVertex(-35, 50, -35, -150, -50, -300);
        bezierVertex(-50, -350, -180, -300, -180, -380);
        vertex(-150, -380);
        bezierVertex(-150, -350, -50, -350, -50, -350);
        bezierVertex(-50, -360, -60, -370, -60, -380);
        vertex(60, -380);
        bezierVertex(50, -300, 50, -300, 100, -300);
        bezierVertex(150, -300, 200, -330, 200, -350);
        bezierVertex(170, -350, 150, -370, 150, -380);
        vertex(170, -380);
        bezierVertex(180, -360, 210, -360, 230, -380);
        vertex(250, -380);
        bezierVertex(210, -360, 210, -260, 60, -250);
        bezierVertex(50, 50, 50, -100, 60, 200);
        
        endShape();
        
        fill(c2);
        ellipse(-165, -390, 200, 60);
        ellipse(-10, -430, 400, 120);
        ellipse(200, -400, 180, 50);
        ellipse(60, -380, 170, 60);
        
        popMatrix();
    };
    var tree2 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        
        fill(c1);
        beginShape();
        
        vertex(-50, 0);
        bezierVertex(-40, -70, -40, -130, -50, -200);
        bezierVertex(-60, -230, -170, -200, -170, -250);
        vertex(-140, -250);
        bezierVertex(-140, -230, -50, -230, -50, -250);
        bezierVertex(-40, -350, -40, -400, -50, -500);
        bezierVertex(-50, -530, -150, -520, -150, -600);
        vertex(-130, -600);
        bezierVertex(-129, -540, -45, -540, -50, -555);
        vertex(-50, -600);
        vertex(50, -600);
        bezierVertex(45, -550, 45, -500, 50, -450);
        bezierVertex(50, -440, 150, -450, 150, -550);
        bezierVertex(120, -550, 100, -570, 100, -600);
        vertex(120, -600);
        bezierVertex(115, -550, 185, -550, 200, -600);
        vertex(220, -600);
        bezierVertex(220, -580, 190, -550, 170, -550);
        bezierVertex(170, -440, 50, -410, 50, -390);
        bezierVertex(40, -250, 40, -150, 50, 0);
        
        endShape();
        
        fill(c2);
        ellipse(-150, -270, 200, 50);
        ellipse(-180, -250, 100, 30);
        ellipse(-150, -630, 250, 80);
        ellipse(0, -590, 250, 50);
        ellipse(30, -660, 400, 100);
        ellipse(160, -620, 250, 60);
        
        popMatrix();
    };
    var tree3 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        
        fill(c1);
        beginShape();
        
        vertex(-50, 0);
        bezierVertex(-40, -50, -40, -100, -50, -150);
        bezierVertex(-60, -175, -60, -175, -50, -200);
        bezierVertex(-40, -250, -40, -300, -50, -350);
        bezierVertex(-50, -360, -150, -350, -150, -400);
        vertex(-130, -400);
        bezierVertex(-130, -370, -50, -370, -50, -380);
        bezierVertex(-40, -460, -40, -500, -50, -550);
        bezierVertex(-50, -560, -200, -550, -200, -600);
        vertex(-180, -600);
        bezierVertex(-180, -570, -50, -580, -50, -590);
        vertex(-50, -600);
        vertex(50, -600);
        bezierVertex(40, -550, 40, -500, 50, -450);
        bezierVertex(50, -440, 170, -460, 180, -600);
        vertex(200, -600);
        bezierVertex(190, -460, 50, -410, 50, -400);
        bezierVertex(40, -350, 40, -250, 50, -200);
        bezierVertex(50, -190, 180, -200, 180, -230);
        vertex(200, -230);
        bezierVertex(200, -180, 50, -160, 50, -150);
        bezierVertex(40, -100, 40, -50, 50, 0);
        
        endShape();
        
        fill(c2);
        ellipse(-140, -420, 150, 50);
        ellipse(-130, -400, 100, 30);
        ellipse(-200, -620, 200, 50);
        ellipse(-10, -650, 400, 100);
        ellipse(20, -600, 200, 50);
        ellipse(160, -620, 250, 60);
        ellipse(200, -250, 200, 50);
        ellipse(180, -230, 120, 40);
        
        popMatrix();
    };
    
    background(104, 199, 153);
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    
    var c1, c2;
    c1 = c2 = color(84, 176, 139);
    
    for(var i = 0; i < this.trees[2].length; i++){
        var tree = this.trees[2][i];
        
        if((tree.x+tx)*0.6*this.s > -500*abs(tree.s) && (tree.x+tx)*0.6*this.s < width+500*abs(tree.s)){
            if(tree.t === 0){
                tree1(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 1){
                tree2(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 2){
                tree3(tree.x, tree.y, tree.s, c1, c2);
            }
        }
    }
    
    c1 = c2 = color(63, 150, 124);
    
    for(var i = 0; i < this.trees[1].length; i++){
        var tree = this.trees[1][i];
        
        if((tree.x+tx)*0.6 > -300*abs(tree.s) && (tree.x+tx)*0.6 < width+300*abs(tree.s)){
            if(tree.t === 0){
                tree1(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 1){
                tree2(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 2){
                tree3(tree.x, tree.y, tree.s, c1, c2);
            }
        }
    }
    
    c1 = c2 = color(44, 122, 108);
    
    for(var i = 0; i < this.trees[0].length; i++){
        var tree = this.trees[0][i];
        
        if((tree.x+tx)*0.6 > -300*abs(tree.s) && (tree.x+tx)*0.6 < width+300*abs(tree.s)){
            if(tree.t === 0){
                tree1(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 1){
                tree2(tree.x, tree.y, tree.s, c1, c2);
            }
            
            else if(tree.t === 2){
                tree3(tree.x, tree.y, tree.s, c1, c2);
            }
        }
    }
    
    popMatrix();
};

var ForestForeground = function(x, y, w){
    this.x = x;
    this.y = y;
    this.w = w;
    
    this.plants = [];
    for(var i = 0; i <= this.w; i += 200){
        this.plants.push({
            x: i,
            s: random(0.8, 1.2)*(round(random(0, 1))-0.5)*2,
            t: floor(random(1, 8))
        });
        
        while(i > 0 && this.plants[this.plants.length-1].t === this.plants[this.plants.length-2].t){
            this.plants[this.plants.length-1].t = floor(random(1, 8));
        }
    }
};
ForestForeground.prototype.draw = function(){
    for(var i = 0; i < this.plants.length; i++){
        var plant = this.plants[i];
        
        switch(plant.t){
            case 1:
                drawPlant1(this.x+plant.x, this.y+70, plant.s);
            break;
            
            case 2:
                drawPlant2(this.x+plant.x, this.y+20, plant.s);
            break;
            
            case 3:
                drawPlant3(this.x+plant.x, this.y+70, plant.s*2);
            break;
            
            case 4:
                drawPlant4(this.x+plant.x, this.y+70, plant.s);
            break;
            
            case 5:
                drawPlant5(this.x+plant.x, this.y+70, plant.s);
            break;
            
            case 6:
                drawPlant6(this.x+plant.x, this.y+70, plant.s);
            break;
            
            case 7:
                drawPalmTop(this.x+plant.x, this.y+50, 180, plant.s);
            break;
        }
    }
};

var SkyBackground = function(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    this.clouds = [];
    
    for(var i = 0; i < w*h/300000; i++){
        this.clouds.push({
            x: round(random(w)),
            y: round(random(h)),
            w: round(random(6, 14))/10*(round(random(1))-0.5)*2,
            h: round(random(6, 14))/10*(round(random(1))-0.5)*2,
            t: floor(random(3))
        });
    }
};
SkyBackground.prototype.draw = function(){
    background(69, 218, 255);
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    pushMatrix();
    translate(this.x, this.y);
    scale(1.7);
    
    for(var i = 0; i < this.clouds.length; i++){
        var cloud = this.clouds[i];
        
        
        if(cloud.t === 0){
            drawCloud1(cloud.x, -cloud.y, 1, 1);
        }
        
        else if(cloud.t === 1){
            drawCloud2(cloud.x, -cloud.y, 1, 1);
        }
        
        else{
            drawCloud3(cloud.x, -cloud.y, 1, 1);
        }
    }
    
    drawCloud1(600, -600, 1, 1);
    
    popMatrix();
};

var SwampBackground = function(x, y, w){
    this.x = x;
    this.y = y;
    this.w = w;
    
    this.reeds = [[], [], []];
    this.ripples = [];
    
    for(var i = 0; i <= this.w; i += 600){
        this.reeds[0].push({
            x: i+round(random(-100, 100)),
            y: -300+round(random(-100, 100)),
            s: round(random(16, 20))/10*(round(random(0, 1))-0.5)*2
        });
    }
    
    for(var i = 100; i <= this.w; i += 400){
        this.reeds[1].push({
            x: i+round(random(-60, 60)),
            y: -540+round(random(-60, 60)),
            s: round(random(10, 16))/10*(round(random(0, 1))-0.5)*2
        });
    }
    
    for(var i = 0; i <= this.w; i += 200){
        this.reeds[2].push({
            x: i+round(random(-40, 40)),
            y: -700+round(random(-40, 40)),
            s: round(random(4, 7))/10*(round(random(0, 1))-0.5)*2
        });
    }
    
    for(var i = 20; i < 500; i *= 1.5){
        this.ripples.push([]);
        
        for(var j = 0; j < this.w; j += i*random(1, 3)){
            this.ripples[this.ripples.length-1].push({
                x: round(j),
                y: round(i),
                s: round(random(i*0.5, i*0.8))
            });
        }
    }
    
    this.clouds = [];
    for(var i = 0; i < this.w/100; i++){
        this.clouds.push({
            x: round(random(this.w)),
            y: round(random(-600)),
            t: floor(random(3))
        });
    }
};
SwampBackground.prototype.draw = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    pushMatrix();
    translate(this.x, this.y);
    
    background(168, 152, 181);
    background(86, 205, 252);
    noStroke();
    
    for(var i = 0; i < this.clouds.length; i++){
        var cloud = this.clouds[i];
        
        if(cloud.t === 0){
            drawCloud1(cloud.x, cloud.y-900, 0.6, 0.6);
        }
        
        else if(cloud.t === 1){
            drawCloud2(cloud.x, cloud.y-900, 0.6, 0.6);
        }
        
        else{
            drawCloud3(cloud.x, cloud.y-900, 0.6, 0.6);
        }
    }
    
    fill(0, 168, 224);
    rect(-tx, -800, width*5/3, 800);
    
    strokeWeight(3);
    stroke(150, 100);
    for(var i = 0; i < this.ripples.length; i++){
        for(var j = 0; j < this.ripples[i].length; j++){
            var r = this.ripples[i][j];
            
            line(r.x, r.y-800, r.x+r.s, r.y-800);
        }
    }
    strokeWeight(1);
    
    for(var i = 0; i < this.reeds.length; i++){
        for(var j = 0; j < this.reeds[i].length; j++){
            var reed = this.reeds[i][j];
            
            if((this.x+reed.x+tx)*0.6 > -50 && (this.x+reed.x+tx)*0.6 < width+50){
                drawPlant7(reed.x, reed.y, reed.s);
            }
        }
    }
    
    fill(0, 30);
    rect(-tx, -ty-height*5/3-200, width*5/3, height*5/3+100);
    
    popMatrix();
};

var Water = function(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    this.n  = [];
};
Water.prototype.draw = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    
    var start = -tx-this.x;
    if(start < 0){
        start = 0;
    }
    
    var end = -tx-this.x+width;
    if(end > this.w){
        end = this.w;
    }
    
    noStroke();
    fill(50, 120, 255, 150);
    beginShape();
    
    vertex(this.x+start, this.y+this.h);
    vertex(this.x+start, this.y);
    
    for(var i = start; i < end; i++){
        vertex(this.x+i, this.y-this.n[i]);
    }
    
    vertex(this.x+end, this.y);
    vertex(this.x+end, this.y+this.h);
    
    endShape();
};
Water.prototype.update = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    
    var start = -tx-this.x;
    if(start < 0){
        start = 0;
    }
    
    var end = -tx-this.x+width;
    if(end > this.w){
        end = this.w;
    }
    
    for(var i = start; i < end; i++){
        this.n[i] = noise(i/50, frameCount/30)*30;
    }
};
Water.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -this.w && this.x+tx < width){
        if(this.y+ty > -this.h && this.y+ty < height+50){
            this.update();
            this.draw();
        }
    }
};
// }

// waterfall prototype {
var Waterfall = function(x, y, w, h){
    this.x = x; // x-coordinate
    this.y = y; // y-coordinate
    this.w = w; // width
    this.h = h; // height
    
    // arrays for animation particles
    this.foam = [];
    this.drops = [];
    this.waves = [];
    
    // oscillation variables
    this.r = 0;
    this.s = 1;
    
    // initiate
    this.init();
};
Waterfall.prototype.init = function(){
    for(var i = 0; i < 100; i++){
        this.foam.push({
            x: random(0, this.w), // x-coordinate
            y: this.h, // y-coordinate
            
            r: random(-20, 20), // angle of movement
            speed: random(2, 5), // speed
            
            s: random(2, 7), // size
            t: 200, // transparency
            
            timer: floor(i/2) // when the next one comes on
        });
    }
    
    for(var i = 0; i < 50; i++){
        this.drops.push({
            x: random(0, this.w), // x-coordinate
            y: 0, // y-coordinate
            
            s: random(2, 5), // size
            xs: random(-2, 2), // x-speed
            ys: 5, // y-speed
            
            timer: i // when the next one comes on
        });
    }
    
    for(var i = 0; i < 5*this.h/500; i++){
        this.waves.push({
            x: random(10, this.w-10), // x-coordinate
            y: -40, // y-coordinate
            
            t: 0, // transparency
            
            timer: i*13 // when the next one comes on
        });
    }
};
Waterfall.prototype.draw = function(){
    noStroke();
    
    pushMatrix();
    translate(this.x, this.y);
    
    // main sheet of water {
    fill(50, 120, 255, 100);
    // fill(0, 171, 194, 100);
    beginShape();
    
    vertex(0, 0);
    bezierVertex(
        this.r, this.h/3,
        this.r, 2*this.h/3,
        0, this.h
    );
    
    vertex(this.w, this.h);
    bezierVertex(
        this.w-this.r, 2*this.h/3,
        this.w-this.r, this.h/3,
        this.w, 0
    );
    
    endShape();
    // }
    
    if(!delag){
        // waves {
        for(var i = 0; i < this.waves.length; i++){
            var wave = this.waves[i];
            
            if(wave.timer <= 0){
                fill(255, wave.t);
                bezier(
                    wave.x, wave.y-40,
                    wave.x-10, wave.y-10,
                    wave.x-10, wave.y+10,
                    wave.x, wave.y+40
                );
                bezier(
                    wave.x, wave.y-40,
                    wave.x+10, wave.y-10,
                    wave.x+10, wave.y+10,
                    wave.x, wave.y+40
                );
            }
        }
        // }
        
        //*
        // droplets {
        for(var i = 0; i < this.drops.length; i++){
            var drop = this.drops[i];
            
            if(drop.timer <= 0){
                fill(0, 100, 255, 80);
                ellipse(drop.x, drop.y, drop.s, drop.s);
            }
        }
        // }
        //*/
        
        // foam {
        for(var i = 0; i < this.foam.length; i++){
            var foam = this.foam[i];
            
            if(foam.timer <= 0){
                fill(255, foam.t);
                ellipse(foam.x, foam.y, foam.s, foam.s);
            }
        }
        // }
    }
    
    popMatrix();
};
Waterfall.prototype.update = function(){
    this.r += this.s;
    if(abs(this.r) > 5){
        this.s *= -1;
    }
    
    // waves {
    for(var i = 0; i < this.waves.length; i++){
        var wave = this.waves[i];
        
        if(wave.timer <= 0){
            wave.y += 10;
            
            if(wave.t < 50){
                wave.t += 5;
            }
            
            if(wave.y >= this.h+40){
                wave.x = random(10, this.w-10);
                wave.y = -40;
                wave.t = 0;
            }
        }
        
        else{
            wave.timer--;
        }
    }
    // }
    
    //*
    // droplets {
    for(var i = 0; i < this.drops.length; i++){
        var drop = this.drops[i];
        
        if(drop.timer <= 0){
            drop.ys += 0.5;
            
            drop.x += drop.xs;
            drop.y += drop.ys;
            
            drop.s += 0.1;
            
            if(drop.y >= this.h){
                drop.x = random(0, this.w);
                drop.y = 0;
                drop.s = random(2, 5);
                drop.xs = random(-2, 2);
                drop.ys = 5;
            }
        }
        
        else{
            drop.timer--;
        }
    }
    // }
    //*/
    
    // foam {
    for(var i = 0; i < this.foam.length; i++){
        var foam = this.foam[i];
        
        if(foam.timer <= 0){
            foam.x += foam.speed*sin(foam.r);
            foam.y -= foam.speed*cos(foam.r);
            
            foam.s += 0.5;
            foam.t -= 5;
            
            if(foam.t <= 0){
                foam.x = random(0, this.w);
                foam.y = this.h;
                
                foam.s = random(2, 7);
                foam.speed = random(2, 5);
                foam.r = random(-20, 20);
                foam.t = 200;
            }
        }
        
        else{
            foam.timer--;
        }
    }
    // }
};
Waterfall.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -this.w-50 && this.x+tx < width+this.w+50){
        if(this.y+ty > -this.h && this.y+ty < height+50){
            this.update();
            this.draw();
        }
    }
};
// }

// ruins graphics {
var drawPillar = function(x, y, h){
    pushMatrix();
    translate(x, y);
    
    noStroke();
    fill(219, 205, 123);
    quad(0, 0, 80, 0, 80, -h, 0, -h);
    
    fill(0, 20);
    rect(3, 50-h, 3, h-100, 3);
    rect(10, 50-h, 3, h-100, 3);
    rect(18, 50-h, 3, h-100, 3);
    rect(28, 50-h, 3, h-100, 3);
    rect(39, 50-h, 3, h-100, 3);
    rect(50, 50-h, 3, h-100, 3);
    rect(60, 50-h, 3, h-100, 3);
    rect(68, 50-h, 3, h-100, 3);
    rect(75, 50-h, 3, h-100, 3);
    
    // the top
    fill(180);
    rect(0, -h, 80, 45);
    
    for(var i = 0; i < 80; i++){
        fill(0, 80-i);
        rect(i, -h, 1, h);
    }
    
    fill(150);
    rect(-20, -h, 120, 10, 10);
    ellipse(-5, 25-h, 30, 30);
    ellipse(85, 25-h, 30, 30);
    
    // the base
    fill(150);
    rect(-20, -30, 120, 30, 10);
    
    fill(120);
    rect(-10, -45, 100, 15, 5);
    
    popMatrix();
};
var drawTempleTop = function(x, y, w){
    pushMatrix();
    translate(x, y);
    
    noStroke();
    fill(138, 128, 87);
    beginShape();
    
    vertex(-40, 0);
    vertex(-40, -30);
    vertex(240, -120);
    vertex(w-240, -120);
    vertex(w+40, -30);
    vertex(w+40, 0);
    
    endShape();
    
    fill(196, 183, 111);
    beginShape();
    
    vertex(-25, -30);
    vertex(240, -115);
    vertex(w-240, -115);
    vertex(w+25, -30);
    
    endShape();
    
    rect(-35, -25, w+70, 20);
    
    popMatrix();
};

var templeImgs = [
    {
        x: 0,
        y: 0,
        w: 100,
        h: 100,
        draw: function(){
            noStroke();
            
            fill(82, 66, 38);
            rect(0, 0, 100, 100);
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(6, 1);
            vertex(41, 1);
            vertex(46, 6);
            vertex(56, 61);
            vertex(41, 76);
            vertex(6, 71);
            vertex(1, 66);
            vertex(1, 6);
            
            endShape();
            
            fill(105, 79, 40);
            beginShape();
            
            vertex(54, 1);
            vertex(49, 6);
            vertex(59, 61);
            vertex(69, 61);
            vertex(99, 6);
            vertex(94, 1);
            
            endShape();
            
            fill(117, 93, 57);
            beginShape();
            
            vertex(99, 9);
            vertex(70, 63);
            vertex(57, 63);
            vertex(42, 79);
            vertex(51, 99);
            vertex(94, 99);
            vertex(99, 94);
            
            endShape();
            
            fill(107, 81, 45);
            beginShape();
            
            vertex(1, 78);
            vertex(6, 73);
            vertex(39, 78);
            vertex(46, 94);
            vertex(41, 99);
            vertex(6, 99);
            vertex(1, 94);
            
            endShape();
        }
    }, // templePlatform()
    {
        x: 0,
        y: 200,
        w: 200,
        h: 200,
        draw: function(){
            noStroke();
            
            fill(82, 66, 38);
            beginShape();
            
            vertex(0, 0);
            vertex(200, 0);
            vertex(200, -100);
            
            vertex(155, -130);
            vertex(150, -115);
            vertex(155, -110);
            vertex(145, -95);
            vertex(140, -90);
            vertex(145, -75);
            vertex(140, -60);
            vertex(120, -50);
            vertex(105, -55);
            vertex(100, -65);
            vertex(90, -70);
            vertex(85, -85);
            vertex(90, -95);
            vertex(85, -110);
            vertex(80, -115);
            vertex(85, -125);
            vertex(80, -130);
            vertex(85, -140);
            vertex(95, -145);
            vertex(100, -150);
            vertex(120, -155);
            vertex(130, -160);
            vertex(135, -155);
            vertex(145, -150);
            vertex(155, -130);
            
            vertex(200, -100);
            vertex(200, -200);
            
            vertex(10, -200);
            vertex(5, -195);
            vertex(0, -180);
            vertex(10, -165);
            vertex(5, -160);
            vertex(0, -145);
            vertex(5, -135);
            vertex(5, -130);
            vertex(10, -120);
            vertex(5, -115);
            vertex(0, -100);
            vertex(-2, -95);
            vertex(0, -90);
            vertex(5, -80);
            vertex(10, -75);
            vertex(5, -65);
            vertex(0, -60);
            vertex(5, -50);
            vertex(0, -35);
            vertex(5, -30);
            vertex(10, -20);
            vertex(5, -15);
            vertex(0, -5);
            vertex(5, 0);
            
            endShape();
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(194, -199);
            vertex(199, -194);
            vertex(199, -141);
            vertex(194, -136);
            vertex(170, -131);
            vertex(165, -126);
            vertex(155, -131); //1
            vertex(146, -150); //2
            vertex(151, -165);
            vertex(156, -170);
            vertex(161, -180);
            vertex(156, -194);
            vertex(161, -199);
            
            endShape();
            
            fill(110, 83, 42);
            beginShape();
            
            vertex(149, -199);
            vertex(154, -194);
            vertex(159, -180);
            vertex(154, -170);
            vertex(149, -165);
            vertex(144, -150); //2
            vertex(135, -155); //3
            vertex(130, -160); //4
            vertex(120, -155); //5
            vertex(101, -150); //6
            vertex(96, -160);
            vertex(91, -165);
            vertex(96, -180);
            vertex(101, -185);
            vertex(96, -194);
            vertex(101, -199);
            
            endShape();
            
            fill(110, 86, 50);
            beginShape();
            
            vertex(89, -199);
            vertex(94, -194);
            vertex(99, -185);
            vertex(94, -180);
            vertex(89, -165);
            vertex(94, -160);
            vertex(99, -150); //6
            vertex(95, -145); //7
            vertex(85, -140); //8
            vertex(80, -131); //9
            vertex(60, -136);
            vertex(56, -141);
            vertex(61, -155);
            vertex(56, -165);
            vertex(51, -170);
            vertex(46, -194);
            vertex(51, -199);
            
            endShape();
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(39, -199);
            vertex(44, -194);
            vertex(49, -170);
            vertex(54, -165);
            vertex(59, -155);
            vertex(54, -141);
            vertex(40, -136);
            vertex(20, -141);
            vertex(15, -136);
            vertex(0, -146); //\\6
            vertex(5, -160); //\\5
            vertex(10, -165); //\\4
            vertex(0, -180); //\\3
            vertex(5, -194); //\\2
            vertex(10, -199); //\\1
            
            endShape();
            
            fill(110, 82, 41);
            beginShape();
            
            vertex(0, -144); //\\6
            vertex(15, -134);
            vertex(20, -139);
            vertex(40, -134);
            vertex(54, -139);
            vertex(59, -134);
            vertex(64, -125);
            vertex(59, -110);
            vertex(44, -100);
            vertex(39, -91);
            vertex(20, -86);
            vertex(10, -91);
            vertex(0, -101); //\\11
            vertex(5, -115); //\\10
            vertex(10, -120); //\\9
            vertex(5, -130); //\\8
            vertex(5, -135); //\\7
            
            endShape();
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(61, -134);
            vertex(66, -125);
            vertex(61, -110);
            vertex(46, -100);
            vertex(41, -89);
            vertex(50, -86);
            vertex(65, -91);
            vertex(75, -81);
            vertex(85, -86); //15
            vertex(90, -95); //14
            vertex(85, -110); //13
            vertex(80, -115); //12
            vertex(85, -125); //11
            vertex(80, -130); //10
            
            endShape();
            
            fill(110, 86, 50);
            beginShape();
            
            vertex(0, -99); //\\11
            vertex(10, -89);
            vertex(20, -84);
            vertex(39, -89);
            vertex(50, -84);
            vertex(65, -89);
            vertex(74, -79);
            vertex(69, -65);
            vertex(60, -55);
            vertex(44, -51);
            vertex(25, -56);
            vertex(20, -54);
            vertex(5, -51); //\\18
            vertex(0, -60); //\\17
            vertex(5, -65); //\\16
            vertex(10, -75); //\\15
            vertex(5, -80); //\\14
            vertex(0, -90); //\\13
            vertex(-2, -95); //\\12
            
            endShape();
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(5, -49); //\\18
            vertex(0, -35); //\\19
            vertex(5, -30); //\\20
            vertex(10, -20); //\\21
            vertex(5, -15); //\\22
            vertex(0, -4); //\\23
            vertex(5, -1); //\\24
            vertex(74, -1);
            vertex(79, -6);
            vertex(74, -20);
            vertex(64, -25);
            vertex(59, -35);
            vertex(49, -45);
            vertex(44, -49);
            vertex(25, -54);
            vertex(5, -49);
            
            endShape();
            
            fill(110, 82, 40);
            beginShape();
            
            vertex(46, -49);
            vertex(60, -54);
            vertex(71, -65);
            vertex(76, -79);
            vertex(85, -84); //15
            vertex(90, -70); //16
            vertex(100, -65); //17
            vertex(105, -55); //18
            vertex(119, -50); //19
            vertex(114, -41);
            vertex(105, -36);
            vertex(85, -31);
            vertex(76, -21);
            vertex(65, -26);
            vertex(60, -36);
            
            endShape();
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(121, -50); //19
            vertex(116, -41);
            vertex(125, -36);
            vertex(140, -31);
            vertex(154, -36);
            vertex(159, -45);
            vertex(164, -50);
            vertex(159, -65);
            vertex(164, -74);
            vertex(159, -79);
            vertex(145, -74); //21
            vertex(140, -60); //20
            
            endShape();
            
            fill(112, 88, 51);
            beginShape();
            
            vertex(86, -1);
            vertex(81, -6);
            vertex(76, -19);
            vertex(85, -29);
            vertex(105, -34);
            vertex(115, -39);
            vertex(125, -34);
            vertex(140, -29);
            vertex(154, -34);
            vertex(159, -24);
            vertex(164, -20);
            vertex(169, -6);
            vertex(164, -1);
            
            endShape();
            
            fill(110, 82, 41);
            beginShape();
            
            vertex(176, -1);
            vertex(171, -6);
            vertex(166, -20);
            vertex(161, -25);
            vertex(156, -35);
            vertex(161, -45);
            vertex(166, -50);
            vertex(161, -65);
            vertex(166, -74);
            vertex(175, -79);
            vertex(194, -84);
            vertex(199, -79);
            vertex(199, -6);
            vertex(194, -1);
            
            endShape();
            
            fill(110, 86, 50);
            beginShape();
            
            vertex(199, -91);
            vertex(194, -86);
            vertex(175, -81);
            vertex(165, -76);
            vertex(160, -81);
            vertex(145, -76); //20
            vertex(140, -90); //21
            vertex(145, -95); //22
            vertex(155, -110); //23
            vertex(150, -115); //24
            vertex(155, -129); //25
            vertex(165, -124);
            vertex(170, -129);
            vertex(194, -134);
            vertex(199, -129);
            
            endShape();
        }
    }, // drawTempleChamber()
];

var drawTemplePillar = function(x, y, l, s){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -120 && x+tx < width && y+ty > 0 && y+ty < height+720*l){
        
        var block = function(x, y, r){
            pushMatrix();
            translate(x+50, y+50);
            rotate(r);
            translate(-50, -50);
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(6, 1);
            vertex(41, 1);
            vertex(46, 6);
            vertex(56, 61);
            vertex(41, 76);
            vertex(6, 71);
            vertex(1, 66);
            vertex(1, 6);
            
            endShape();
            
            fill(105, 79, 40);
            beginShape();
            
            vertex(54, 1);
            vertex(49, 6);
            vertex(59, 61);
            vertex(69, 61);
            vertex(99, 6);
            vertex(94, 1);
            
            endShape();
            
            fill(117, 93, 57);
            beginShape();
            
            vertex(99, 9);
            vertex(70, 63);
            vertex(57, 63);
            vertex(42, 79);
            vertex(51, 99);
            vertex(94, 99);
            vertex(99, 94);
            
            endShape();
            
            fill(107, 81, 45);
            beginShape();
            
            vertex(1, 78);
            vertex(6, 73);
            vertex(39, 78);
            vertex(46, 94);
            vertex(41, 99);
            vertex(6, 99);
            vertex(1, 94);
            
            endShape();
            
            popMatrix();
        };
        
        if(!s){
            s = 120;
        }
        
        if(!l){
            l = 1;
        }
        
        for(var i = 0; i < l; i++){
            pushMatrix();
            translate(x, y-i*720);
            scale(s/100);
            
            noStroke();
            fill(82, 66, 38);
            beginShape();
            
            vertex(0, 0);
            vertex(0, -600);
            vertex(100, -600);
            vertex(100, 0);
            
            vertex(55, -230);
            vertex(75, -250);
            vertex(80, -260);
            vertex(95, -280);
            vertex(80, -300);
            vertex(75, -305);
            vertex(70, -320);
            vertex(80, -340);
            vertex(55, -330);
            vertex(50, -325);
            vertex(35, -330);
            vertex(40, -315);
            vertex(45, -310);
            vertex(40, -295);
            vertex(45, -285);
            vertex(40, -280);
            vertex(35, -255);
            vertex(40, -250);
            vertex(55, -230);
            vertex(100, 0);
            
            endShape();
            
            block(0, -100);
            block(0, -200, 90);
            block(0, -450, -90);
            block(0, -550, 180);
            
            fill(112, 87, 51);
            beginShape();
            
            vertex(1, -206);
            vertex(6, -201);
            vertex(54, -201);
            vertex(59, -206);
            vertex(54, -230);
            vertex(50, -235);
            vertex(40, -250);
            vertex(35, -254);
            vertex(6, -264);
            vertex(1, -259);
            
            endShape();
            
            fill(110, 82, 40);
            beginShape();
            
            vertex(99, -206);
            vertex(94, -201);
            vertex(66, -201);
            vertex(61, -206);
            vertex(56, -230);
            vertex(75, -250);
            vertex(80, -260);
            vertex(94, -279);
            vertex(99, -274);
            
            endShape();
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(1, -271);
            vertex(6, -266);
            vertex(35, -256);
            vertex(40, -280);
            vertex(45, -285);
            vertex(40, -294);
            vertex(30, -299);
            vertex(6, -319);
            vertex(1, -314);
            
            endShape();
            
            fill(128, 100, 59);
            beginShape();
            
            vertex(99, -286);
            vertex(94, -281);
            vertex(80, -300);
            vertex(75, -305);
            vertex(70, -320);
            vertex(81, -340);
            vertex(94, -349);
            vertex(99, -344);
            
            endShape();
            
            fill(112, 84, 43);
            beginShape();
            
            vertex(1, -344);
            vertex(1, -326);
            vertex(6, -321);
            vertex(30, -301);
            vertex(40, -296);
            vertex(45, -310);
            vertex(40, -315);
            vertex(34, -330);
            vertex(24, -344);
            vertex(19, -349);
            vertex(6, -349);
            
            endShape();
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(31, -349);
            vertex(26, -344);
            vertex(36, -330);
            vertex(50, -325);
            vertex(55, -330);
            vertex(79, -340);
            vertex(84, -344);
            vertex(79, -349);
            
            endShape();
            
            fill(122, 93, 49);
            beginShape();
            
            vertex(1, -594);
            vertex(1, -556);
            vertex(6, -551);
            vertex(69, -551);
            vertex(74, -556);
            vertex(69, -580);
            vertex(64, -590);
            vertex(59, -594);
            vertex(54, -599);
            vertex(6, -599);
            
            endShape();
            
            fill(110, 83, 42);
            beginShape();
            
            vertex(66, -599);
            vertex(61, -594);
            vertex(66, -590);
            vertex(71, -580);
            vertex(76, -556);
            vertex(79, -551);
            vertex(94, -551);
            vertex(99, -556);
            vertex(99, -594);
            vertex(94, -599);
            
            endShape();
            
            popMatrix();
        }
    }
};

var drawTempleChamber = drawTempleChamber || function(x, y, s){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(x+tx > -200*abs(s) && x+tx < width && y+ty > 0 && y+ty < height+200*abs(s)){
        
        if(!s){
            s = 1;
        }
        
        pushMatrix();
        translate(x+100, y-100);
        scale(s, abs(s));
        translate(-100, 100);
        
        noStroke();
        
        fill(82, 66, 38);
        beginShape();
        
        vertex(0, 0);
        vertex(200, 0);
        vertex(200, -100);
        
        vertex(155, -130);
        vertex(150, -115);
        vertex(155, -110);
        vertex(145, -95);
        vertex(140, -90);
        vertex(145, -75);
        vertex(140, -60);
        vertex(120, -50);
        vertex(105, -55);
        vertex(100, -65);
        vertex(90, -70);
        vertex(85, -85);
        vertex(90, -95);
        vertex(85, -110);
        vertex(80, -115);
        vertex(85, -125);
        vertex(80, -130);
        vertex(85, -140);
        vertex(95, -145);
        vertex(100, -150);
        vertex(120, -155);
        vertex(130, -160);
        vertex(135, -155);
        vertex(145, -150);
        vertex(155, -130);
        
        vertex(200, -100);
        vertex(200, -200);
        
        vertex(10, -200);
        vertex(5, -195);
        vertex(0, -180);
        vertex(10, -165);
        vertex(5, -160);
        vertex(0, -145);
        vertex(5, -135);
        vertex(5, -130);
        vertex(10, -120);
        vertex(5, -115);
        vertex(0, -100);
        vertex(-2, -95);
        vertex(0, -90);
        vertex(5, -80);
        vertex(10, -75);
        vertex(5, -65);
        vertex(0, -60);
        vertex(5, -50);
        vertex(0, -35);
        vertex(5, -30);
        vertex(10, -20);
        vertex(5, -15);
        vertex(0, -5);
        vertex(5, 0);
        
        endShape();
        
        fill(122, 93, 49);
        beginShape();
        
        vertex(194, -199);
        vertex(199, -194);
        vertex(199, -141);
        vertex(194, -136);
        vertex(170, -131);
        vertex(165, -126);
        vertex(155, -131); //1
        vertex(146, -150); //2
        vertex(151, -165);
        vertex(156, -170);
        vertex(161, -180);
        vertex(156, -194);
        vertex(161, -199);
        
        endShape();
        
        fill(110, 83, 42);
        beginShape();
        
        vertex(149, -199);
        vertex(154, -194);
        vertex(159, -180);
        vertex(154, -170);
        vertex(149, -165);
        vertex(144, -150); //2
        vertex(135, -155); //3
        vertex(130, -160); //4
        vertex(120, -155); //5
        vertex(101, -150); //6
        vertex(96, -160);
        vertex(91, -165);
        vertex(96, -180);
        vertex(101, -185);
        vertex(96, -194);
        vertex(101, -199);
        
        endShape();
        
        fill(110, 86, 50);
        beginShape();
        
        vertex(89, -199);
        vertex(94, -194);
        vertex(99, -185);
        vertex(94, -180);
        vertex(89, -165);
        vertex(94, -160);
        vertex(99, -150); //6
        vertex(95, -145); //7
        vertex(85, -140); //8
        vertex(80, -131); //9
        vertex(60, -136);
        vertex(56, -141);
        vertex(61, -155);
        vertex(56, -165);
        vertex(51, -170);
        vertex(46, -194);
        vertex(51, -199);
        
        endShape();
        
        fill(122, 93, 49);
        beginShape();
        
        vertex(39, -199);
        vertex(44, -194);
        vertex(49, -170);
        vertex(54, -165);
        vertex(59, -155);
        vertex(54, -141);
        vertex(40, -136);
        vertex(20, -141);
        vertex(15, -136);
        vertex(0, -146); //\\6
        vertex(5, -160); //\\5
        vertex(10, -165); //\\4
        vertex(0, -180); //\\3
        vertex(5, -194); //\\2
        vertex(10, -199); //\\1
        
        endShape();
        
        fill(110, 82, 41);
        beginShape();
        
        vertex(0, -144); //\\6
        vertex(15, -134);
        vertex(20, -139);
        vertex(40, -134);
        vertex(54, -139);
        vertex(59, -134);
        vertex(64, -125);
        vertex(59, -110);
        vertex(44, -100);
        vertex(39, -91);
        vertex(20, -86);
        vertex(10, -91);
        vertex(0, -101); //\\11
        vertex(5, -115); //\\10
        vertex(10, -120); //\\9
        vertex(5, -130); //\\8
        vertex(5, -135); //\\7
        
        endShape();
        
        fill(122, 93, 49);
        beginShape();
        
        vertex(61, -134);
        vertex(66, -125);
        vertex(61, -110);
        vertex(46, -100);
        vertex(41, -89);
        vertex(50, -86);
        vertex(65, -91);
        vertex(75, -81);
        vertex(85, -86); //15
        vertex(90, -95); //14
        vertex(85, -110); //13
        vertex(80, -115); //12
        vertex(85, -125); //11
        vertex(80, -130); //10
        
        endShape();
        
        fill(110, 86, 50);
        beginShape();
        
        vertex(0, -99); //\\11
        vertex(10, -89);
        vertex(20, -84);
        vertex(39, -89);
        vertex(50, -84);
        vertex(65, -89);
        vertex(74, -79);
        vertex(69, -65);
        vertex(60, -55);
        vertex(44, -51);
        vertex(25, -56);
        vertex(20, -54);
        vertex(5, -51); //\\18
        vertex(0, -60); //\\17
        vertex(5, -65); //\\16
        vertex(10, -75); //\\15
        vertex(5, -80); //\\14
        vertex(0, -90); //\\13
        vertex(-2, -95); //\\12
        
        endShape();
        
        fill(122, 93, 49);
        beginShape();
        
        vertex(5, -49); //\\18
        vertex(0, -35); //\\19
        vertex(5, -30); //\\20
        vertex(10, -20); //\\21
        vertex(5, -15); //\\22
        vertex(0, -4); //\\23
        vertex(5, -1); //\\24
        vertex(74, -1);
        vertex(79, -6);
        vertex(74, -20);
        vertex(64, -25);
        vertex(59, -35);
        vertex(49, -45);
        vertex(44, -49);
        vertex(25, -54);
        vertex(5, -49);
        
        endShape();
        
        fill(110, 82, 40);
        beginShape();
        
        vertex(46, -49);
        vertex(60, -54);
        vertex(71, -65);
        vertex(76, -79);
        vertex(85, -84); //15
        vertex(90, -70); //16
        vertex(100, -65); //17
        vertex(105, -55); //18
        vertex(119, -50); //19
        vertex(114, -41);
        vertex(105, -36);
        vertex(85, -31);
        vertex(76, -21);
        vertex(65, -26);
        vertex(60, -36);
        
        endShape();
        
        fill(122, 93, 49);
        beginShape();
        
        vertex(121, -50); //19
        vertex(116, -41);
        vertex(125, -36);
        vertex(140, -31);
        vertex(154, -36);
        vertex(159, -45);
        vertex(164, -50);
        vertex(159, -65);
        vertex(164, -74);
        vertex(159, -79);
        vertex(145, -74); //21
        vertex(140, -60); //20
        
        endShape();
        
        fill(112, 88, 51);
        beginShape();
        
        vertex(86, -1);
        vertex(81, -6);
        vertex(76, -19);
        vertex(85, -29);
        vertex(105, -34);
        vertex(115, -39);
        vertex(125, -34);
        vertex(140, -29);
        vertex(154, -34);
        vertex(159, -24);
        vertex(164, -20);
        vertex(169, -6);
        vertex(164, -1);
        
        endShape();
        
        fill(110, 82, 41);
        beginShape();
        
        vertex(176, -1);
        vertex(171, -6);
        vertex(166, -20);
        vertex(161, -25);
        vertex(156, -35);
        vertex(161, -45);
        vertex(166, -50);
        vertex(161, -65);
        vertex(166, -74);
        vertex(175, -79);
        vertex(194, -84);
        vertex(199, -79);
        vertex(199, -6);
        vertex(194, -1);
        
        endShape();
        
        fill(110, 86, 50);
        beginShape();
        
        vertex(199, -91);
        vertex(194, -86);
        vertex(175, -81);
        vertex(165, -76);
        vertex(160, -81);
        vertex(145, -76); //20
        vertex(140, -90); //21
        vertex(145, -95); //22
        vertex(155, -110); //23
        vertex(150, -115); //24
        vertex(155, -129); //25
        vertex(165, -124);
        vertex(170, -129);
        vertex(194, -134);
        vertex(199, -129);
        
        endShape();
        
        popMatrix();
    }
};
// }

// cave graphics {
// stalactite
var drawSTite = function(x, y, s, c){
    if(!s){
        s = 1;
    }
    
    if(!c){
        c = 1;
    }
    
    noStroke();
    switch(c){
        case 1:
            fill(128, 93, 45);
        break;
        
        case 2:
            fill(102, 71, 28);
        break;
        
        case 3:
            fill(79, 52, 16);
        break;
    }
    
    pushMatrix();
    translate(x, y);
    scale(s);
    
    beginShape();
    
    vertex(-25, 0);
    bezierVertex(-20, 0, -5, 80, -3, 100);
    bezierVertex(-1, 110, 1, 110, 3, 100);
    bezierVertex(5, 80, 20, 0, 25, 0);
    
    endShape();
    
    popMatrix();
};

// stalagmite
var drawSMite = function(x, y, s, c){
    if(!s){
        s = 1;
    }
    
    if(!c){
        c = 1;
    }
    
    noStroke();
    switch(c){
        case 1:
            fill(128, 93, 45);
        break;
        
        case 2:
            fill(102, 71, 28);
        break;
        
        case 3:
            fill(79, 52, 16);
        break;
    }
    
    pushMatrix();
    translate(x, y);
    scale(s);
    
    beginShape();
    
    vertex(-25, 0);
    bezierVertex(-20, 0, -5, -80, -3, -100);
    bezierVertex(-1, -110, 1, -110, 3, -100);
    bezierVertex(5, -80, 20, 0, 25, 0);
    
    endShape();
    
    popMatrix();
};

// pillar
var drawCavePillar = function(x, y, w, h, c){
    if(!w){
        w = 50;
    }
    
    if(!h){
        h = w*4;
    }
    
    if(!c){
        c = 1;
    }
    
    noStroke();
    switch(c){
        case 1:
            fill(128, 93, 45);
        break;
        
        case 2:
            fill(102, 71, 28);
        break;
        
        case 3:
            fill(79, 52, 16);
        break;
    }
    
    pushMatrix();
    translate(x, y);
    scale(w/50, h/200);
    
    beginShape();
    
    vertex(-25, 0);
    bezierVertex(-5, 80, -5, 120, -25, 200);
    vertex(25, 200);
    bezierVertex(5, 120, 5, 80, 25, 0);
    
    endShape();
    
    popMatrix();
};

// image for cave background
var caveSection;
var caveBlock = function(x, y, w, h){
    pushMatrix();
    translate(x, y);
    scale(w/width, h/height);
    
    var rocks = [[], [], []];
    
    for(var i = 25; i < 600; i += 40){
        rocks[0].push({
            x: i,
            t: constrain(floor(random(1.01))+1, 1, i+1),
            s1: floor(random(7, 14))/10,
            s2: floor(random(7, 14))/10
        });
    }
    
    for(var i = 20; i < 600; i += 30){
        rocks[1].push({
            x: i,
            t: constrain(floor(random(1.05))+1, 1, i+1),
            s1: floor(random(6, 12))/10,
            s2: floor(random(6, 12))/10
        });
    }
    
    for(var i = 15; i < 600; i += 20){
        rocks[2].push({
            x: i,
            t: 1,
            s1: floor(random(4, 10))/10,
            s2: floor(random(4, 10))/10
        });
    }
    
    
    fill(50);
    rect(0, 0, width, height);
    
    for(var i = 1; i < rocks[0].length; i++){
        var r = rocks[0][i];
        
        if(r.t === 1){
            drawSTite(r.x, 80, r.s1, 3);
            drawSMite(r.x, 420, r.s2, 3);
        }
        
        else{
            drawCavePillar(r.x, 80, r.s1*100, 480, 3);
        }
    }
    
    rect(0, 0, 600, 80);
    rect(0, 420, 600, 80);
    
    for(var i = 0; i < rocks[1].length; i++){
        var r = rocks[1][i];
        
        if(r.t === 1){
            drawSTite(r.x, 40, r.s1, 2);
            drawSMite(r.x, 460, r.s2, 2);
        }
        
        else{
            drawCavePillar(r.x, 40, r.s1*100, 640, 2);
        }
    }
    
    rect(0, 0, 600, 40);
    rect(0, 460, 600, 40);
    
    for(var i = 0; i < rocks[2].length; i++){
        var r = rocks[2][i];
        
        if(r.t === 1){
            drawSTite(r.x, 0, r.s1, 1);
            drawSMite(r.x, 500, r.s2, 1);
        }
        
        else{
            drawCavePillar(r.x, 0, r.s1*100, 800, 1);
        }
    }
    
    popMatrix();
};

// cave background constructor
var CaveBackground = function(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w+500;
    this.h = h;
    
    this.rocks = [];
    
    this.rocks[0] = [];
    for(var i = 25; i < 575; i += 40){
        this.rocks[0].push({
            x: i,
            t: constrain(floor(random(1.01))+1, 1, i+1),
            s1: floor(random(7, 14))/10,
            s2: floor(random(7, 14))/10
        });
    }
    
    this.rocks[1] = [];
    for(var i = 20; i < 580; i += 30){
        this.rocks[1].push({
            x: i,
            t: constrain(floor(random(1.05))+1, 1, i+1),
            s1: floor(random(6, 12))/10,
            s2: floor(random(6, 12))/10
        });
    }
    
    this.rocks[2] = [];
    for(var i = 15; i < 585; i += 20){
        this.rocks[2].push({
            x: i,
            t: 1,
            s1: floor(random(4, 10))/10,
            s2: floor(random(4, 10))/10
        });
    }
    
    this.trees = [[], [], []];
    
    for(var i = 0; i <= ceil(w/800)*800; i += 800){
        this.trees[0].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(18, 24))/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
    
    for(var i = 200; i <= ceil(w/400)*400; i += 400){
        this.trees[1].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(12, 18))/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
    
    for(var i = 100; i <= ceil(w/200)*200; i += 200){
        this.trees[2].push({
            x: i+round(random(-20, 20)),
            y: 0,
            s: round(random(6, 12))/10*(round(random(0, 1))-0.5)*2,
            t: floor(random(3))
        });
    }
};
CaveBackground.prototype.draw = function(){
    var tree1 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        translate(0, -200);
        
        fill(c1);
        beginShape();
        
        vertex(-50, 200);
        bezierVertex(-35, 50, -35, -150, -50, -300);
        bezierVertex(-50, -350, -180, -300, -180, -380);
        vertex(-150, -380);
        bezierVertex(-150, -350, -50, -350, -50, -350);
        bezierVertex(-50, -360, -60, -370, -60, -380);
        vertex(60, -380);
        bezierVertex(50, -300, 50, -300, 100, -300);
        bezierVertex(150, -300, 200, -330, 200, -350);
        bezierVertex(170, -350, 150, -370, 150, -380);
        vertex(170, -380);
        bezierVertex(180, -360, 210, -360, 230, -380);
        vertex(250, -380);
        bezierVertex(210, -360, 210, -260, 60, -250);
        bezierVertex(50, 50, 50, -100, 60, 200);
        
        endShape();
        
        fill(c2);
        ellipse(-165, -390, 200, 60);
        ellipse(-10, -430, 400, 120);
        ellipse(200, -400, 180, 50);
        ellipse(60, -380, 170, 60);
        
        popMatrix();
    };
    var tree2 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        
        fill(c1);
        beginShape();
        
        vertex(-50, 0);
        bezierVertex(-40, -70, -40, -130, -50, -200);
        bezierVertex(-60, -230, -170, -200, -170, -250);
        vertex(-140, -250);
        bezierVertex(-140, -230, -50, -230, -50, -250);
        bezierVertex(-40, -350, -40, -400, -50, -500);
        bezierVertex(-50, -530, -150, -520, -150, -600);
        vertex(-130, -600);
        bezierVertex(-129, -540, -45, -540, -50, -555);
        vertex(-50, -600);
        vertex(50, -600);
        bezierVertex(45, -550, 45, -500, 50, -450);
        bezierVertex(50, -440, 150, -450, 150, -550);
        bezierVertex(120, -550, 100, -570, 100, -600);
        vertex(120, -600);
        bezierVertex(115, -550, 185, -550, 200, -600);
        vertex(220, -600);
        bezierVertex(220, -580, 190, -550, 170, -550);
        bezierVertex(170, -440, 50, -410, 50, -390);
        bezierVertex(40, -250, 40, -150, 50, 0);
        
        endShape();
        
        fill(c2);
        ellipse(-150, -270, 200, 50);
        ellipse(-180, -250, 100, 30);
        ellipse(-150, -630, 250, 80);
        ellipse(0, -590, 250, 50);
        ellipse(30, -660, 400, 100);
        ellipse(160, -620, 250, 60);
        
        popMatrix();
    };
    var tree3 = function(x, y, s, c1, c2){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        
        fill(c1);
        beginShape();
        
        vertex(-50, 0);
        bezierVertex(-40, -50, -40, -100, -50, -150);
        bezierVertex(-60, -175, -60, -175, -50, -200);
        bezierVertex(-40, -250, -40, -300, -50, -350);
        bezierVertex(-50, -360, -150, -350, -150, -400);
        vertex(-130, -400);
        bezierVertex(-130, -370, -50, -370, -50, -380);
        bezierVertex(-40, -460, -40, -500, -50, -550);
        bezierVertex(-50, -560, -200, -550, -200, -600);
        vertex(-180, -600);
        bezierVertex(-180, -570, -50, -580, -50, -590);
        vertex(-50, -600);
        vertex(50, -600);
        bezierVertex(40, -550, 40, -500, 50, -450);
        bezierVertex(50, -440, 170, -460, 180, -600);
        vertex(200, -600);
        bezierVertex(190, -460, 50, -410, 50, -400);
        bezierVertex(40, -350, 40, -250, 50, -200);
        bezierVertex(50, -190, 180, -200, 180, -230);
        vertex(200, -230);
        bezierVertex(200, -180, 50, -160, 50, -150);
        bezierVertex(40, -100, 40, -50, 50, 0);
        
        endShape();
        
        fill(c2);
        ellipse(-140, -420, 150, 50);
        ellipse(-130, -400, 100, 30);
        ellipse(-200, -620, 200, 50);
        ellipse(-10, -650, 400, 100);
        ellipse(20, -600, 200, 50);
        ellipse(160, -620, 250, 60);
        ellipse(200, -250, 200, 50);
        ellipse(180, -230, 120, 40);
        
        popMatrix();
    };
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    background(50);
    
    if(!this.section){
        this.section = caveSection;
    }
    
    pushMatrix();
    translate(this.x, this.y-200);
    
    pushMatrix();
    translate(0, 750);
    scale(1.5);
    
    var start = floor((-tx-this.x-500)*2.5/600)*600;
    var end = start+1800;
    
    for(var x = 0; x < this.w; x += 600){
        if(x+tx*0.6 > -width && x+tx*0.6 < 2*width){
            for(var i = 0; i < this.rocks.length; i++){
                drawSTite(x, 0, 1.2+0.3*i, 3-i);
                rect(x, -(80-40*i), 600, 40*(2-i));
                
                for(var j = 0; j < this.rocks[i].length; j++){
                    var r = this.rocks[i][j];
                    
                    drawSMite(r.x+x, -(80-40*i), r.s1, 3-i);
                }
            }
        }
    }
    
    popMatrix();
    
    for(var i = 0; i < this.w; i += 900){
        for(var j = 750; j < this.h; j += 750){
            fill(128, 93, 45);
            rect(i, j-1, 900, 2);
            
            this.section(i, j, 900, 750);
            drawSTite(i, j, 1.8, 1);
            drawSMite(i, j, 1.8, 1);
        }
    }
    
    fill(50, 120);
    rect(-tx-this.x, constrain(-ty-this.y, -100, Infinity)+200, width*1.7, height*1.7);
    
    noStroke();
    if((this.y+ty)*0.6 > -200){
        translate(0, 400);
        
        fill(168, 152, 181);
        rect(-tx-this.x, constrain(-ty-this.y-200, -Infinity, -height*1.7), width*1.7, height*1.7);
        
        var c1 = color(102, 60, 26);
        var c2 = color(0, 107, 14);
        
        c1 = c2 = color(142, 128, 153);
        
        for(var i = 0; i < this.trees[2].length; i++){
            var tree = this.trees[2][i];
            
            if((tree.x+tx)*0.6 > -300*abs(tree.s) && (tree.x+tx)*0.6 < width+300*abs(tree.s)){
                if(tree.t === 0){
                    tree1(tree.x, tree.y, tree.s, c1, c2);
                }
                
                else if(tree.t === 1){
                    tree2(tree.x, tree.y, tree.s, c1, c2);
                }
                
                else if(tree.t === 2){
                    tree3(tree.x, tree.y, tree.s, c1, c2);
                }
            }
        }
        
        c1 = color(79, 50, 26);
        c2 = color(5, 87, 16);
        
        c1 = c2 = color(120, 107, 128);
        
        for(var i = 0; i < this.trees[1].length; i++){
            var tree = this.trees[1][i];
            
            if((tree.x+tx)*0.6 > -300*abs(tree.s) && (tree.x+tx)*0.6 < width+300*abs(tree.s)){
                if(tree.t === 0){
                    tree1(tree.x, tree.y, tree.s, c1, c2);
                }
                
                else if(tree.t === 1){
                    tree2(tree.x, tree.y, tree.s, c1, c2);
                }
                
                else if(tree.t === 2){
                    tree3(tree.x, tree.y, tree.s, c1, c2);
                }
            }
        }
        
        c1 = color(66, 45, 28);
        c2 = color(12, 64, 19);
        
        c1 = c2 = color(100, 93, 105);
        
        for(var i = 0; i < this.trees[0].length; i++){
            var tree = this.trees[0][i];
            
            if((tree.x+tx)*0.6 > -300*abs(tree.s) && (tree.x+tx)*0.6 < width+300*abs(tree.s)){
                if(tree.t === 0){
                    tree1(tree.x, tree.y, tree.s, c1, c2);
                }
                
                else if(tree.t === 1){
                    tree2(tree.x, tree.y, tree.s, c1, c2);
                }
                
                else if(tree.t === 2){
                    tree3(tree.x, tree.y, tree.s, c1, c2);
                }
            }
        }
        
        for(var i = 0; i < 255; i += 2){
            fill(50, 255-i);
            rect(-tx-this.x, -i/2, width*1.7, 2);
        }
    }
    
    popMatrix();
};
// }

// interactive objects (platforms, coins, etc.) {
var templeBlock = templeBlock || function(){
    noStroke();
    
    fill(82, 66, 38);
    rect(0, 0, 100, 100);
    
    fill(122, 93, 49);
    beginShape();
    
    vertex(6, 1);
    vertex(41, 1);
    vertex(46, 6);
    vertex(56, 61);
    vertex(41, 76);
    vertex(6, 71);
    vertex(1, 66);
    vertex(1, 6);
    
    endShape();
    
    fill(105, 79, 40);
    beginShape();
    
    vertex(54, 1);
    vertex(49, 6);
    vertex(59, 61);
    vertex(69, 61);
    vertex(99, 6);
    vertex(94, 1);
    
    endShape();
    
    fill(117, 93, 57);
    beginShape();
    
    vertex(99, 9);
    vertex(70, 63);
    vertex(57, 63);
    vertex(42, 79);
    vertex(51, 99);
    vertex(94, 99);
    vertex(99, 94);
    
    endShape();
    
    fill(107, 81, 45);
    beginShape();
    
    vertex(1, 78);
    vertex(6, 73);
    vertex(39, 78);
    vertex(46, 94);
    vertex(41, 99);
    vertex(6, 99);
    vertex(1, 94);
    
    endShape();
};

var rocks = [], rockDust = function(){
    for(var i = 0; i < rocks.length; i++){
        var rock = rocks[i];
        
        for(var j = 0; j < rock.dust.length; j++){
            var dust = rock.dust[j];
            
            fill(112, 97, 82, dust.t);
            ellipse(dust.x, dust.y, dust.s, dust.s);
        }
    }
};
var Rock = function(x, y, s){
    this.posX = x;
    this.posY = y-10;
    
    this.x = x;
    this.y = y-10;
    this.s = s;
    
    if(!s){
        this.s = 200;
    }
    
    this.px = x;
    this.py = y-10;
    
    this.speed = {
        x: 0,
        y: 0
    };
    
    this.left = true;
    this.right = true;
    this.down = true;
    
    rocks.push(this);
    
    this.dust = [];
};
Rock.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    scale(this.s/200, abs(this.s/200));
    
    noStroke();
    fill(160);
    beginShape();
    
    vertex(0, 0);
    vertex(-45, -4);
    vertex(-70, -12);
    vertex(-85, -30);
    vertex(-90, -50);
    vertex(-100, -70);
    vertex(-105, -90);
    vertex(-100, -100);
    vertex(-90, -130);
    vertex(-70, -155);
    vertex(-40, -170);
    vertex(-5, -175);
    vertex(5, -175);
    vertex(40, -165);
    vertex(70, -150);
    vertex(80, -140);
    vertex(80, -130);
    vertex(85, -120);
    vertex(95, -110);
    vertex(100, -100);
    vertex(105, -80);
    vertex(100, -70);
    vertex(90, -55);
    vertex(85, -40);
    vertex(70, -25);
    vertex(60, -20);
    vertex(55, -10);
    vertex(35, -4);
    
    endShape();
    
    fill(0, 10);
    beginShape();
    
    vertex(35, -4);
    vertex(0, 0);
    vertex(-45, -4);
    vertex(-70, -12);
    vertex(-85, -30);
    vertex(-90, -50);
    vertex(-100, -70);
    vertex(-105, -90);
    vertex(-100, -100);
    vertex(-90, -130);
    vertex(-70, -155);
    vertex(-40, -170);
    vertex(-5, -175);
    vertex(5, -175);
    
    vertex(0, -170);
    vertex(-30, -160);
    vertex(-50, -150);
    vertex(-65, -130);
    vertex(-75, -100);
    vertex(-80, -90);
    vertex(-70, -70);
    vertex(-65, -40);
    vertex(-55, -25);
    vertex(-45, -20);
    vertex(-10, -10);
    
    endShape();
    
    beginShape();
    
    vertex(55, -10);
    vertex(35, -4);
    vertex(0, 0);
    vertex(-45, -4);
    vertex(-70, -12);
    vertex(-85, -30);
    vertex(-90, -50);
    vertex(-100, -70);
    vertex(-105, -90);
    vertex(-100, -100);
    vertex(-90, -130);
    vertex(-70, -155);
    vertex(-40, -170);
    vertex(-5, -175);
    vertex(5, -175);
    vertex(40, -165);
    
    vertex(0, -160);
    vertex(-25, -145);
    vertex(-45, -125);
    vertex(-50, -100);
    vertex(-55, -95);
    vertex(-50, -80);
    vertex(-45, -55);
    vertex(-35, -40);
    vertex(-20, -30);
    vertex(0, -20);
    vertex(15, -15);
    
    endShape();
    
    rotate(-30);
    fill(255, 30);
    ellipse(100, -100, 10, 20);
    ellipse(75, -70, 15, 30);
    ellipse(105, -50, 12, 24);
    
    popMatrix();
    
    // for(var i = 0; i < this.dust.length; i++){
    //     var dust = this.dust[i];
        
    //     fill(112, 97, 82, dust.t);
    //     ellipse(dust.x, dust.y, dust.s, dust.s);
    // }
};
Rock.prototype.update = function(){
    this.px = this.x;
    this.py = this.y;
    
    this.speed.x = 0;
    
    // interactions with the player
    if(player.y > this.y-this.s*0.6 && player.y < this.y+30){
        if(player.x > this.x-this.s/2 && player.px <= this.px-this.s/2){
            player.x = this.x-this.s/2;
        }
        
        if(player.x === this.x-this.s/2){
            if(player.y > this.y-this.s/2 && player.y <= this.y+50){
                if(player.directn === 1){
                    player.push = true;
                    this.speed.x = 3;
                    
                    if(!this.right){
                        player.right = false;
                    }
                }
            }
            
            else{
                player.right = false;
            }
        }
        
        if(player.x < this.x+this.s/2 && player.px >= this.px+this.s/2){
            player.x = this.x+this.s/2;
        }
        
        if(player.x === this.x+this.s/2){
            if(player.y > this.y-this.s/2 && player.y <= this.y+50){
                if(player.directn === -1){
                    player.push = true;
                    this.speed.x = -3;
                    
                    if(!this.left){
                        player.left = false;
                    }
                }
            }
            
            else{
                player.left = false;
            }
        }
    }
    
    if(player.x > this.x-this.s/2 && player.x < this.x+this.s/2){
        if(player.y > this.y-this.s*0.6 && player.py < this.y-this.s*0.6){
            player.y = this.y-this.s*0.6;
        }
        
        if(player.y === this.y-this.s*0.6){
            player.down = false;
        }
        
        if(player.x > this.x-this.s*0.4 && player.x < this.x+this.s*0.4){
            if(player.y > this.y-this.s*0.8 && player.py < this.y-this.s*0.8 || player.y > this.y-this.s*0.8 && player.y <= this.y-this.s*0.6){
                player.y = this.y-this.s*0.8;
            }
            
            if(player.y === this.y-this.s*0.8){
                player.down = false;
            }
        }
    }
    
    if(this.speed.x < 0 && !this.left || this.speed.x > 0 && !this.right){
        this.speed.x = 0;
    }
    
    this.x += this.speed.x;
    
    if(this.down){
        this.speed.y += 2;
    }
    
    else{
        this.speed.y = 0;
    }
    
    this.y += this.speed.y;
    
    this.left = true;
    this.right = true;
    this.down = true;
    
    // dust that comes up when Carl pushes it
    if(!delag){
        if(this.speed.x !== 0){
            if(this.dust.length < 90){
                // add a dust particle
                this.dust.push({
                    x: this.x+floor(random(-50, 50)),
                    y: this.y,
                    speed: {
                        x: random(-1, 1),
                        y: random(1, 3)
                    },
                    s: 0,
                    t: 255
                });
                
                // and again
                this.dust.push({
                    x: this.x+floor(random(-50, 50)),
                    y: this.y,
                    speed: {
                        x: random(-1, 1),
                        y: random(1, 3)
                    },
                    s: 0,
                    t: 255
                });
                
            }
            
            else{
                var d = false;
                for(var i = 0; i < this.dust.length; i++){
                    if(this.dust[i].t === 0){
                        this.dust[i] = {
                            x: this.x+floor(random(-50, 50)),
                            y: this.y,
                            speed: {
                                x: random(-1, 1),
                                y: random(1, 3)
                            },
                            s: 0,
                            t: 255
                        };
                        
                        if(d){
                            break;
                        }
                        
                        else{
                            d = true;
                        }
                    }
                }
            }
        }
        
        for(var i = 0; i < this.dust.length; i++){
            var dust = this.dust[i];
            
            if(dust.t === 0){
                this.dust.splice(i, 1);
                continue;
            }
            
            dust.s += 0.5;
            dust.t -= 5;
            
            dust.x += dust.speed.x;
            dust.y -= dust.speed.y;
        }
    }
    
    // collisions with other rocks
    for(var i = 0; i < rocks.length; i++){
        var rock = rocks[i];
        
        if(rock === this){
            continue;
        }
        
        if(this.y > rock.y-rock.s*2/3 && this.y < rock.y+this.s*2/3){
            if(this.x+this.s/2 > rock.x-rock.s/2+10 && this.px+this.s/2 < rock.px-rock.s/2+10){
                this.x = rock.x-rock.s/2-this.s/2+10;
            }
            
            if(this.x === rock.x-rock.s/2-this.s/2+10){
                this.right = false;
            }
            
            if(this.x-this.s/2 < rock.x+rock.s/2-10 && this.px-this.s/2 > rock.px+rock.s/2-10){
                this.x = rock.x+rock.s/2+this.s/2-10;
            }
            
            if(this.x === rock.x+rock.s/2+this.s/2-10){
                this.left = false;
            }
        }
        
        if(this.x+this.s/2 > rock.x-rock.s/2 && this.x-this.s/2 < rock.x+rock.s/2){
            // if(this.y-this.py <= 0 || rock.down){
                if(rock.y > this.py-this.s*2/3 && rock.py <= this.py-this.s*2/3){
                    rock.y = this.py-this.s*2/3;
                }
                
                if(rock.y === this.py-this.s*2/3){
                    rock.down = false;
                    rock.x += this.speed.x;
                    rock.y = this.y-this.s*2/3;
                }
            // }
        }
    }
};
Rock.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update();
    
    if(this.x+tx > -this.s/2-10 && this.x+tx < width+this.s/2+10){
        if(this.y+ty > 0 && this.y+ty < height+this.s){
            this.draw();
        }
    }
    
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        
        this.px = this.posX;
        this.py = this.posY;
    }
};

var Vine = function(x, y, l){
    this.x = x;
    this.y = y;
    this.l = abs(l);
    
    this.r = 0;
    this.rs = 5*l/abs(l);
};
Vine.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    var x = -this.l*sin(this.r);
    var y = this.l*cos(this.r);
    
    strokeWeight(5);
    noFill();
    
    stroke(0, 145, 29);
    bezier(0, 0, x/5, y/3, x/2, 3*y/4, x, y);
    
    strokeWeight(1);
    
    stroke(0, 189, 35);
    bezier(-1, 0, x/5-1, y/3, x/2-1, 3*y/4, x-1, y);
    
    
    popMatrix();
};
Vine.prototype.update = function(){
    
    this.r += this.rs;
    
    if(this.r < 0){
        this.rs += 0.2;
    }
    
    else if(this.r > 0){
        this.rs -= 0.2;
    }
    
    var x = -this.l*sin(this.r);
    var y = this.l*cos(this.r);
    
    if(this.x+x > player.x-50 && this.x+x < player.x+50 && this.y+y > player.y-140 && this.y+y < player.y-60){
        if(!keys[UP]/* && !keys[LEFT] && !keys[RIGHT]*/ && !keys[87]/* && !keys[65] && !keys[68]*/ && !keys[SHIFT] && !keys[DOWN] && !keys[83]){
            if(this.rs < 0 && player.left || this.rs > 0 && player.right){
                player.x = this.x+x;
            }
            
            if(this.r/this.rs < 0 && player.down || this.r/this.rs > 0 && player.up && player.down){
                player.y = this.y+y+120;
            }
            
            player.swing = this.r;
        }
        
        else{
            player.tx = 0;
            player.ty = 0;
        }
    }
};
Vine.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update();
    
    if(this.x+tx > -this.l && this.x+tx < width+this.l){
        if(this.y+ty > -this.l-10 && this.y+ty < height+10){
            this.draw();
        }
    }
};

var Rope = function(x, y, l, t){
    this.x = x;
    this.y = y;
    this.l = l;
    this.t = t;
    
    if(!t){
        this.t = "vert";
    }
    
    this.leaves = (function(){
        var leaves = [];
        
        for(var i = 0; i < l; i++){
            leaves.push(round(random(-30, 30)));
        }
        
        return leaves;
    })();
};
Rope.prototype.draw = function(){
    var leaf = function(x, y, r){
        pushMatrix();
        translate(x, y);
        rotate(r);
        
        fill(53, 117, 0);
        bezier(0, 0, 10, -5, 0, -10, 0, -15);
        bezier(0, 0, -10, -5, 0, -10, 0, -15);
        
        popMatrix();
    };
    
    pushMatrix();
    translate(this.x, this.y);
    
    if(this.t === "rope"){
        strokeWeight(5);
        stroke(130, 80, 34);
        
        line(0, 0, 0, this.l*50);
        
        strokeWeight(1);
        
        fill(130, 80, 34);
        ellipse(0, this.l*50-15, 10, 10);
        
        if(!delag){
            stroke(0);
            noStroke();
            for(var i = 0; i < this.l*50; i += 5){
                pushMatrix();
                translate(0, i);
                rotate(-30);
                
                ellipse(0, 0, 8, 5);
                
                popMatrix();
            }
        }
    }
    
    else if(this.t === "horz"){
        strokeWeight(5);
        noFill();
        
        for(var i = 0; i < this.l; i++){
            var x = i*50;
            
            if(i%2 === 0){
                stroke(93, 128, 17);
                bezier(x, -5, x+20, -5, x+30, 5, x+50, 5);
            }
        }
        
        stroke(97, 117, 17);
        line(0, 0, this.l*50, 0);
        
        for(var i = 0; i < this.l; i++){
            var x = i*50;
            
            if(i%2 === 1){
                stroke(93, 128, 17);
                bezier(x, 5, x+20, 5, x+30, -5, x+50, -5);
            }
            
            noStroke();
            leaf(x, (i%2-0.5)*10, 180+this.leaves[i]*2);
        }
    }
    
    else{
        for(var i = 0; i < this.l*50; i += 50){
            if(i%100 === 0){
                strokeWeight(5);
                stroke(97, 117, 17);
                noFill();
                
                bezier(0, i, 3, i+10, 3, i+40, 0, i+50);
                
                noStroke();
                leaf(5, i+25, 140+this.leaves[i/50]);
            }
            
            else{
                strokeWeight(5);
                stroke(97, 117, 17);
                noFill();
                
                bezier(0, i, -3, i+10, -3, i+40, 0, i+50);
                
                noStroke();
                leaf(-5, i+25, 220+this.leaves[i/50]*2);
            }
        }
        
    }
    
    strokeWeight(1);
    
    popMatrix();
};
Rope.prototype.update = function(){
    if(this.t === "horz"){
        if(player.x > this.x-20 && player.x < this.x+this.l*50+20){
            if(player.y > this.y+115 && player.py < this.y+115 || player.y < this.y+115 && player.py > this.y+115){
                player.y = this.y+115;
            }
            
            if(player.down && !keys[UP] && !keys[87] && !keys[DOWN] && !keys[83]){
                if(player.y === this.y+115){
                    player.climb = "horz";
                }
            }
        }
    }
    
    else{
        if(player.y >= this.y+120 && player.y < this.y+this.l*50+120){
            if(player.down && !keys[LEFT] && !keys[65] && !keys[RIGHT] && !keys[68]){
                if(player.x > this.x-15 && player.x < this.x+15){
                    player.x = this.x;
                }
                
                if(player.x === this.x){
                    player.x = this.x;
                    player.climb = "vert";
                }
            }
        }
    }
};
Rope.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.t === "horz"){
        if(this.x+tx > -this.l*50-5 && this.x+tx < width+5){
            if(this.y+ty > -20 && this.y+ty < height+20){
                this.update();
                this.draw();
            }
        }
    }
    
    else{
        if(this.x+tx > -20 && this.x+tx < width+20){
            if(this.y+ty > -this.l*50-5 && this.y+ty < height+5){
                this.update();
                this.draw();
            }
        }
    }
};

var FlyTrap = function(x, y, s, t){
    this.x = x;
    this.y = y;
    this.s = s;
    
    if(t){
        this.t = newObj(t, x-s/abs(s)*20, y-20);
    }
    
    this.speedY = 20;
    
    this.open = 0;
};
FlyTrap.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    scale(this.s, abs(this.s));
    translate(0, -10);
    
    pushMatrix(); {
    rotate(-40);
        
        noStroke();
        
        rotate(-this.open);
        
        fill(101, 179, 0);
        bezier(0, 0, -15, -20, -10, -40, 0, -60);
        
        fill(199, 77, 77);
        bezier(0, 0, 5, -20, 5, -40, -1, -59);
        
        stroke(199, 77, 77);
        line(-1, -54, 1, -65);
        line(0, -54, 4, -64);
        line(1, -54, 5, -59);
        noStroke();
        
        rotate(2*this.open);
        
        fill(111, 196, 0);
        bezier(0, 0, 20, -20, 25, -40, 5, -60);
        bezier(0, 0, 0, -20, 0, -40, 6, -59);
        
        stroke(111, 196, 0);
        line(5, -58, 1, -65);
        line(5, -56, -2, -63);
        line(5, -56, -2, -58);
        noStroke();
        
        rotate(90-this.open);
        
        fill(111, 196, 0);
        bezier(0, 0, -10, -10, -10, -20, 0, -30);
        
        fill(101, 179, 0);
        bezier(0, 0, 5, -10, 5, -20, 0, -30);
        
        stroke(101, 179, 0);
        line(0, -29, -1, -32);
        
        stroke(111, 196, 0);
        line(0, -29, 3, -32);
        noStroke();
        
    } popMatrix();
    
    translate(-5, 0);
    scale(-1, 1);
    
    fill(24, 112, 0);
    beginShape();
    vertex(0, 0);
    bezierVertex(-20, -30, -25, 10, -60, 15);
    bezierVertex(-10, 10, 0, 25, 0, 0);
    endShape();
    
    beginShape();
    vertex(0, 0);
    bezierVertex(10, -5, 15, 10, 30, 15);
    bezierVertex(15, 15, -10, 25, 0, 0);
    endShape();
    
    fill(36, 153, 0);
    beginShape();
    
    vertex(0, 0);
    bezierVertex(15, 20, 0, 10, -10, 40);
    bezierVertex(0, 10, -25, 10, 0, 0);
    
    endShape();
    
    popMatrix();
};
FlyTrap.prototype.update = function(){
    if(player.boomerang.throw && dist(player.boomerang.x, player.boomerang.y, this.x, this.y-abs(this.s)*30) < abs(this.s)*30+10 && !player.boomerang.fall){
        if(!this.open){
            this.open++;
        }
    }
    
    if(this.open > 0){
        if(this.open < 15){
            this.open += 2;
        }
    }
    
    if(this.open > 0 && this.t){
        if(this.speedY > -10){
            this.speedY -= 2;
            
            this.t.x -= 6*this.s/abs(this.s);
            this.t.y -= this.speedY;
            
            this.t.draw();
        }
        
        else{
            this.t.display();
        }
    }
};
FlyTrap.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update();
    
    if(this.x+tx > -50*abs(this.s) && this.x+tx < width+50*abs(this.s)){
        if(this.y+ty > -20*abs(this.s) && this.y+ty < height+80*abs(this.s)){
            this.draw();
        }
    }
    
    if(resetLevel){
        this.open = 0;
        this.speedY = 20;
        
        if(this.t){
            this.t.display();
        }
    }
};

var Chest = function(x, y, s, t){
    this.x = x;
    this.y = y;
    
    this.s = s;
    
    if(!s){
        this.s = 1;
    }
    
    this.array = [];
    if(t){
        for(var i = 0; i < t.length; i++){
            this.array.push({
                speed: {
                    x: round(random(4, 18))*this.s,
                    y: round(random(18, 28))
                },
                
                t: newObj(t[i], x, y-20, t[i] === Rune ? t[i+1]  : null)
            });
            
            if(t[i] === Rune){
                i++;
            }
        }
    }
    
    this.open = 0;
};
Chest.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    scale(this.s, abs(this.s));
    
    // the inside
    stroke(89, 28, 0);
    fill(138, 48, 0);
    quad(-50, -35, 0, -30, 25, -35, -25, -40);
    line(-25, -40, -25, -10);
    
    // the lid
    quad(
        -25, -40,
        25, -35,
        25-26*cos(this.open-10), -35-26*sin(this.open-10),
        -25-26*cos(this.open-10), -40-26*sin(this.open-10)
    );
    
    pushMatrix(); // {
    translate(-25, -40);
    rotate(this.open);
    
    stroke(89, 28, 0);
    line(-25, 5, 0, 0);
    bezier(-25, 5, -20, -10, -5, -15, 0, 0);
    
    popMatrix(); // }
    
    line(-25, -40, 25, -35);
    
    if(this.open < 80){
        noStroke();
        quad(
            -25-26*cos(this.open-10), -40-26*sin(this.open-10),
            -25-15*cos(this.open+40), -40-15*sin(this.open+40),
            25-15*cos(this.open+40), -35-15*sin(this.open+40),
            25-26*cos(this.open-10), -35-26*sin(this.open-10)
        );
    }
    
    pushMatrix(); // {
    translate(25, -35);
    rotate(this.open);
    
    stroke(89, 28, 0);
    line(-25, 5, 0, 0);
    bezier(-25, 5, -20, -10, -5, -15, 0, 0);
    
    popMatrix(); // }
    
    popMatrix();
    
    // the treasure
    if(this.open){
        for(var i = 0; i < this.array.length; i++){
            var item = this.array[i];
            
            item.t.draw();
        }
    }
    
    // the outside
    pushMatrix();
    translate(this.x, this.y);
    scale(this.s, abs(this.s));
    
    stroke(89, 28, 0);
    fill(138, 48, 0);
    quad(0, 0, 25, -10, 25, -35, 0, -30);
    quad(0, 0, -50, -10, -50, -35, 0, -30);
    
    noStroke();
    fill(184, 184, 6);
    quad(-20, -31, -30, -32, -30, -20, -20, -19);
    
    stroke(0);
    fill(0);
    ellipse(-25, -27, 2, 2);
    triangle(-25, -27, -26, -22, -24, -22);
    
    popMatrix();
};
Chest.prototype.update = function(){
    if(this.open && this.open < 120){
        this.open += 5;
    }
    
    if(this.open){
        if(this.open > 30){
            for(var i = 0; i < this.array.length; i++){
                var item = this.array[i];
                
                if(item.speed.y > -10){
                    item.speed.y -= 2;
                    
                    item.t.x -= item.speed.x;
                    item.t.y -= item.speed.y;
                }
                
                else{
                    item.t.update();
                }
            }
        }
    }
    
    else{
        if(player.x > this.x-70 && player.x < this.x+70 && player.y > this.y-30 && player.y < this.y+100){
            this.open += 5;
        }
    }
    
};
Chest.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update();
    
    if(this.x+tx > -504 && this.x+tx < width+504){
        if(this.y+ty > 0 && this.y+ty < height+50){
            this.draw();
        }
    }
};

var ButterflyBush = function(x, y, s){
    this.x = x;
    this.y = y;
    this.s = s;
    
    if(!s){
        this.s = 1;
    }
    
    this.f = false;
    
    this.b = [];
    for(var i = 0; i < abs(floor(8*this.s)); i++){
        this.b.push({
            x: -50*abs(this.s)+i*15,
            y: round(random(-10, -60*abs(this.s))),
            r: round(random(-40, 40)),
            
            d: 0,
            s: round(random(6, 10)),
            
            close: 1,
            cSpeed: random(0.5, 0.7)
        });
    }
};
ButterflyBush.prototype.draw = function(){
    var leaf = function(x, y, r, s){
        pushMatrix();
        translate(x, y);
        rotate(r);
        scale(s, abs(s));
        
        beginShape();
        
        vertex(0, -10);
        bezierVertex(-10, -10, -40, -5, -40, 20);
        bezierVertex(-40, 15, -30, 5, 0, 0);
        bezierVertex(7, -3, 7, -7, 0, -10);
        
        endShape();
        
        popMatrix();
    };
    var butterfly = function(x, y, r, s){
        pushMatrix();
        translate(x, y);
        rotate(r);
        scale(s, 1);
        // scale(1.2);
        
        strokeWeight(1.5);
        stroke(0);
        fill(255, 150, 0);
        
        beginShape();
        
        vertex(0, 0);
        bezierVertex(-5, -2, -10, 0, -2, 5);
        bezierVertex(-5, 5, -3, 12, 0, 8);
        
        bezierVertex(3, 12, 5, 5, 2, 5);
        bezierVertex(10, 0, 5, -2, 0, 0);
        
        endShape();
        
        strokeWeight(1);
        
        line(0, 0, 0, 8);
        
        popMatrix();
        
        noStroke();
        fill(0);
        ellipse(x, y-1, 3, 4);
    };
    
    pushMatrix();
    translate(this.x, this.y);
    scale(this.s*1.3, abs(this.s));
    scale(1.5);
    translate(0, -30);
    
    noStroke();
    fill(0, 120, 0);
    leaf(-24, 12, -10, 0.6);
    leaf(16, 18, 10, -0.6);
    leaf(-20, 27, -30, 0.6);
    
    leaf(0, 0, 30, 0.8);
    leaf(0, 3, -20, -0.8);
    leaf(0, 7, 10, 1.2);
    leaf(0, 10, 0, -1.1);
    leaf(-5, 15, -15, 1.3);
    leaf(0, 20, 20, -1.3);
    leaf(0, 20, -35, 1.2);
    leaf(0, 20, 50, -1.1);
    leaf(5, 25, -40, 0.9);
    leaf(-5, 25, 60, -0.8);
    
    popMatrix();
    
    for(var i = 0; i < this.b.length; i++){
        var b = this.b[i];
        
        butterfly(this.x+b.x, this.y+b.y, b.r, b.close);
    }
};
ButterflyBush.prototype.update = function(){
    if(player.x > this.x-100*abs(this.s) && player.x < this.x+100*abs(this.s) && player.y > this.y-50 && player.y < this.y+120){
        this.f = true;
    }
    
    for(var i = 0; i < this.b.length; i++){
        var b = this.b[i];
        
        if(this.f){
            if(b.d === 0){
                b.r += 45*player.directn;
            }
            
            if(b.close >= 1 || b.close <= 0.1){
                b.cSpeed *= -1;
            }
            b.close += b.cSpeed;
            
            b.d += b.s;
            
            b.x += b.s*sin(b.r)+random(-2, 2);
            b.y -= b.s*cos(b.r)+random(-2, 2);
        }
        
        else{
            
        }
    }
};
ButterflyBush.prototype.display = function(){
    this.update();
    this.draw();
};

var TreeTop = function(x, y, s){
    this.x = x;
    this.y = y;
    this.s = s;
    
    if(!this.s){
        this.s = 300;
    }
    
    this.land = false;
    
    this.leaf = newObj(Leaf, this.x+round(random(-this.s/2+50, this.s/2-50)), this.y+10);
};
TreeTop.prototype.draw = function(){
    this.leaf.update();
    
    if(this.leaf.y === this.leaf.posY){
        this.leaf.x = this.x+round(random(-abs(this.s)/2+50, abs(this.s)/2-50));
    }
    
    this.leaf.draw();
    
    drawTreeTop(this.x, this.y, this.s);
};
TreeTop.prototype.update = function(){
    this.land = false;
    
    if(player.x > this.x-abs(this.s*0.4) && player.x < this.x+abs(this.s*0.4)){
        if(player.y > this.y && player.py < this.y && player.speed.y > 0){
            player.y = this.y;
        }
        
        if(player.y === this.y && player.speed.y >= 0){
            player.down = false;
            this.land = true;
        }
    }
};
TreeTop.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -abs(this.s)/2 && this.x+tx < width+abs(this.s)/2){
        if(this.y+ty < height+abs(this.s)/4){
            this.update();
            this.draw();
        }
    }
};

var RuinsPlatform = function(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    this.land = false;
};
RuinsPlatform.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    stroke(130, 98, 50);
    fill(219, 205, 123);
    rect(0, 0, this.w*50, this.h*50);
    
    for(var i = 0; i < this.w; i++){
        for(var j = 0; j < this.h; j++){
            rect(i*50, j*50, 50, 25);
            line(i*50+25, j*50+26, i*50+25, j*50+50);
        }
    }
    
    popMatrix();
};
RuinsPlatform.prototype.update = function(){
    this.land = false;
    
    if(player.x > this.x-20 && player.x < this.x+this.w*50+20){
        if(player.y > this.y && player.py <= this.y){
            player.y = this.y;
        }
        
        if(player.y === this.y){
            player.down = false;
            this.land = true;
        }
        
        if(player.y < this.y+this.h*50+120 && player.py > this.y+this.h*50+120){
            player.y = this.y+this.h*50+120;
        }
        
        if(player.y === this.y+this.h*50+120){
            player.up = false;
        }
    }
    
    if(player.y > this.y && player.y < this.y+this.h*50+120){
        if(player.x > this.x-20 && player.px < this.x-20){
            player.x = this.x-20;
        }
        
        if(player.x === this.x-20){
            player.right = false;
        }
        
        if(player.x < this.x+this.w*50+20 && player.px > this.x+this.w*50+20){
            player.x = this.x+this.w*50+20;
        }
        
        if(player.x === this.x+this.w*50+20){
            player.left = false;
        }
    }
    
    for(var i = 0; i < rocks.length; i++){
        var rock = rocks[i];
        
        if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+this.w*50+rock.s/4+10){
            if(rock.y > this.y && rock.py < this.y){
                rock.y = this.y;
            }
            
            if(rock.y === this.y){
                rock.down = false;
            }
        }
        
        if(rock.y > this.y && rock.y < this.y+this.h*50+rock.s*0.875){
            if(rock.x > this.x-rock.s/2 && rock.px < this.x-rock.s/2){
                rock.x = this.x-rock.s/2;
            }
            
            if(rock.x > this.x-rock.s/4-10 && rock.px < this.x-rock.s/4-10){
                rock.x = this.x-rock.s/4-10;
            }
            
            if(rock.x === this.x-rock.s/2 || rock.x === this.x-rock.s/4-10){
                rock.right = false;
            }
            
            if(rock.x < this.x+this.w*50+rock.s/2 && rock.px > this.x+this.w*50+rock.s/2){
                rock.x = this.x+this.w*50+rock.s/2;
            }
            
            if(rock.x < this.x+this.w*50+rock.s/4+10 && rock.px > this.x+this.w*50+rock.s/4+10){
                rock.x = this.x+this.w*50+rock.s/4+10;
            }
            
            if(rock.x === this.x+this.w*50+rock.s/2 || rock.x === this.x+this.w*50+rock.s/4+10){
                rock.left = false;
            }
        }
    }
    
    player.boomerang.collide(this.x, this.y, this.w*50, this.h*50);
};
RuinsPlatform.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update();
    
    if(this.x+tx > -this.w*50 && this.x+tx < width){
        if(this.y+ty > -this.h*50 && this.y+ty < height){
            this.draw();
        }
    }
};

var TemplePlatform = function(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    this.land = false;
    
    this.array = [];
    
    for(var i = 0; i < this.w; i++){
        this.array.push([]);
        
        for(var j = 0; j < this.h; j++){
            this.array[i].push(floor(random(4)));
        }
    }
};
TemplePlatform.prototype.draw = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(!this.block){
        this.block = templeBlock;
    }
    
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    
    // fill(82, 66, 38);
    // rect(0, 0, 100*this.w, 100*this.h);
    
    for(var i = 0; i < this.w; i++){
        for(var j = 0; j < this.h; j++){
            if(this.x+tx+i*100 > -100 && this.x+tx+i*100 < width){
                if(this.y+ty+j*100 > -100 && this.y+ty+j*100 < height){
                    this.block(i*100, j*100, this.array[i][j]*90);
                }
            }
        }
    }
    
    popMatrix();
};
TemplePlatform.prototype.update = function(){
    this.land = false;
    
    if(player.x > this.x-20 && player.x < this.x+this.w*100+20){
        if(player.y > this.y && player.py <= this.y){
            player.y = this.y;
        }
        
        if(player.y === this.y){
            player.down = false;
            this.land = true;
        }
        
        if(player.y < this.y+this.h*100+120 && player.py > this.y+this.h*100+120){
            player.y = this.y+this.h*100+120;
        }
        
        if(player.y === this.y+this.h*100+120){
            player.up = false;
        }
    }
    
    if(player.y > this.y && player.y < this.y+this.h*100+120){
        if(player.x > this.x-20 && player.px < this.x-20){
            player.x = this.x-20;
        }
        
        if(player.x === this.x-20){
            player.right = false;
        }
        
        if(player.x < this.x+this.w*100+20 && player.px > this.x+this.w*100+20){
            player.x = this.x+this.w*100+20;
        }
        
        if(player.x === this.x+this.w*100+20){
            player.left = false;
        }
    }
    
    for(var i = 0; i < rocks.length; i++){
        var rock = rocks[i];
        
        if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+this.w*100+rock.s/4+10){
            if(rock.y > this.y && rock.py < this.y){
                rock.y = this.y;
            }
            
            if(rock.y === this.y){
                rock.down = false;
            }
        }
        
        if(rock.y > this.y && rock.y < this.y+this.h*100+rock.s*0.8){
            if(rock.x > this.x-rock.s/2 && rock.px < this.x-rock.s/2){
                rock.x = this.x-rock.s/2;
            }
            
            if(rock.x === this.x-rock.s/2){
                rock.right = false;
            }
            
            if(rock.x < this.x+this.w*100+rock.s/2 && rock.px > this.x+this.w*100+rock.s/2){
                rock.x = this.x+this.w*100+rock.s/2;
            }
            
            if(rock.x === this.x+this.w*100+rock.s/2){
                rock.left = false;
            }
        }
    }
    
    player.boomerang.collide(this.x, this.y, this.w*100, this.h*100);
};
TemplePlatform.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update();
    
    if(this.x+tx > -this.w*100 && this.x+tx < width){
        if(this.y+ty > -this.h*100 && this.y+ty < height){
            this.draw();
        }
    }
};

var Grass = function(x, y, w, obj){
    this.x = x;
    this.y = y;
    this.w = w;
    
    this.posX = x;
    this.posY = y;
    
    this.px = x;
    this.py = y;
    
    this.s = 0;
    
    this.obj = obj;
    
    this.targ = 0;
    
    if(!obj){
        this.obj = {
            type: "straight",
            directn: "horz",
            dist: 0
        };
    }
    
    this.dir = this.obj.dist/abs(this.obj.dist);
    
    /*
    
    {
        type: "oscil" or "straight"
        directn: "horz" or "vert"
        dist: number in px
    }
    
    */
};
Grass.prototype.draw = function(){
    var dirt = function(x, y){
        pushMatrix();
        translate(x, y+10);
        
        noStroke();
        fill(107, 68, 21);
        beginShape();
        
        vertex(0, 0);
        vertex(0, 30);
        vertex(30, 50);
        vertex(55, 40);
        vertex(80, 45);
        vertex(100, 40);
        vertex(105, 50);
        vertex(110, 40);
        vertex(140, 50);
        vertex(160, 40);
        vertex(180, 45);
        vertex(190, 35);
        vertex(195, 45);
        vertex(200, 35);
        vertex(203, 25);
        vertex(200, 0);
        
        endShape();
        
        fill(0, 30);
        beginShape();
        
        vertex(0, 27);
        vertex(0, 30);
        vertex(30, 50);
        vertex(55, 40);
        vertex(80, 45);
        vertex(100, 40);
        vertex(105, 50);
        vertex(110, 40);
        vertex(140, 50);
        vertex(160, 40);
        vertex(180, 45);
        vertex(190, 35);
        vertex(195, 45);
        vertex(200, 35);
        vertex(203, 25);
        
        vertex(175, 35);
        vertex(160, 30);
        vertex(145, 40);
        vertex(110, 30);
        vertex(100, 35);
        vertex(80, 40);
        vertex(55, 30);
        vertex(30, 40);
        // vertex(5, 25);
        // vertex(0, 0);
        
        endShape();
        
        popMatrix();
    };
    var grass = function(x, y){
        pushMatrix();
        translate(x, y);
        
        fill(0, 160, 0);
        beginShape();
        
        vertex(0, 0);
        vertex(0, 20);
        vertex(0, 30);
        
        vertex(5, 20);
        vertex(10, 35);
        vertex(15, 25);
        vertex(25, 40);
        vertex(30, 30);
        vertex(35, 35);
        vertex(40, 20);
        vertex(45, 25);
        vertex(50, 35);
        vertex(55, 20);
        vertex(60, 30);
        vertex(65, 25);
        vertex(70, 35);
        vertex(72, 25);
        vertex(75, 20);
        vertex(80, 30);
        vertex(85, 25);
        vertex(90, 35);
        vertex(95, 20);
        vertex(100, 25);
        vertex(105, 20);
        vertex(110, 35);
        vertex(115, 25);
        vertex(120, 30);
        vertex(125, 20);
        vertex(130, 25);
        vertex(135, 35);
        vertex(140, 25);
        vertex(145, 30);
        vertex(150, 20);
        vertex(155, 25);
        vertex(160, 20);
        vertex(165, 30);
        vertex(170, 20);
        vertex(175, 35);
        vertex(180, 30);
        vertex(185, 20);
        vertex(190, 30);
        vertex(195, 25);
        vertex(200, 30);
        
        vertex(200, 20);
        vertex(200, 0);
        
        endShape();
        
        popMatrix();
    };
    
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    fill(107, 68, 21);
    triangle(0, 0, -3, 20, 0, 30);
    
    for(var i = 0; i < this.w; i++){
        dirt(i*200, -10);
        grass(i*200, -10);
    }
    
    fill(0, 160, 0);
    beginShape();
    vertex(0, -10);
    bezierVertex(-5, -10, -15, 0, -7, 25);
    bezierVertex(-5, 0, 0, 5, 0, 15);
    endShape();
    
    beginShape();
    vertex(this.w*200, -10);
    bezierVertex(
        this.w*200+5, -10,
        this.w*200+15, 0,
        this.w*200+8, 25
    );
    bezierVertex(
        this.w*200+5,
        0, this.w*200, 5,
        this.w*200, 15
    );
    endShape();
    
    popMatrix();
};
Grass.prototype.update = function(p){
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        
        this.s = 0;
        this.targ = 0;
        this.dir = this.obj.dist/abs(this.obj.dist);
    }
    
    if(this.obj.type === "straight"){
        if(this.obj.directn === "horz"){
            if(p){
                this.targ = this.posX+this.obj.dist;
            }
            
            else{
                this.targ = this.posX;
            }
            
            this.s = 0;
            
            if(this.x < this.targ){
                this.s = 10;
            }
            
            else if(this.x > this.targ){
                this.s = -10;
            }
            
            for(var i = 0; i < rocks.length; i++){
                var rock = rocks[i];
                
                if(rock.left && this.s <= 0 || rock.right && this.x >= 0){
                    if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+this.w*200+rock.s/4+10){
                        if(rock.y > this.y && rock.py < this.y){
                            rock.y = this.y;
                        }
                        
                        if(rock.y === this.y){
                            rock.down = false;
                            rock.x += this.s;
                        }
                    }
                }
            }
            
            if(player.x > this.x-20 && player.x < this.x+this.w*200+20){
                if(player.y > this.y && player.py < this.y){
                    player.y = this.y;
                }
                
                if(player.y === this.y){
                    player.down = false;
                    
                    if(player.right && this.s >= 0 || player.left && this.s <= 0){
                        player.x += this.s;
                    }
                }
            }
            
            this.px = this.x;
            this.x += this.s;
        }
        
        else if(this.obj.directn === "vert"){
            if(p){
                this.targ = this.posY+this.obj.dist;
            }
            
            else{
                this.targ = this.posY;
            }
            
            this.s = 0;
            
            if(this.y < this.targ){
                this.s = 10;
            }
            
            else if(this.y > this.targ){
                this.s = -10;
            }
            
            for(var i = 0; i < rocks.length; i++){
                var rock = rocks[i];
                
                if(rock.down || this.s <= 0){
                    if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+this.w*200+rock.s/4+10){
                        if(rock.y > this.y && rock.py < this.py){
                            rock.y = this.y;
                        }
                        
                        if(rock.y === this.y){
                            rock.down = false;
                            rock.y += this.s;
                        }
                    }
                }
            }
            
            if(player.x > this.x-20 && player.x < this.x+this.w*200+20){
                if(player.y > this.y && player.py < this.py){
                    player.y = this.y;
                }
                
                if(player.y === this.y){
                    if(player.up && this.s < 0 || player.down && this.x > 0){
                        player.y += this.s;
                    }
                    
                    player.down = false;
                }
            }
            
            this.py = this.y;
            this.y += this.s;
        }
    }
    
    else if(this.obj.type === "oscil"){
        var n = this.obj.dist/abs(this.obj.dist);
        
        if(this.obj.directn === "horz"){
            if(p){
                if(abs(this.obj.dist)-abs(this.x-this.posX) < sq(this.s)/2 && this.dir === n){
                    this.dir = -n;
                }
                
                if(abs(this.x-this.posX) < sq(this.s)/2 && this.dir === -n){
                    this.dir = n;
                }
                
                if(this.s < 10*this.dir){
                    this.s++;
                }
                
                else if(this.s > 10*this.dir){
                    this.s--;
                }
            }
            
            else{
                if(abs(this.s) <= 1){
                    this.s = 0;
                }
                
                else{
                    this.s -= this.s/abs(this.s);
                }
            }
            
            this.px = this.x;
            this.x += this.s;
            
            this.x = constrain(
                this.x,
                this.obj.dist > 0 ? this.posX : this.posX+this.obj.dist,
                this.obj.dist > 0 ? this.posX+this.obj.dist : this.posX
            );
            
            if(player.x > this.x-20 && player.x < this.x+this.w*200+20){
                if(player.y > this.y && player.py < this.y){
                    player.y = this.y;
                }
                
                if(player.y === this.y){
                    player.down = false;
                    player.x += this.s;
                }
            }
            
            for(var i = 0; i < rocks.length; i++){
                var rock = rocks[i];
                
                if(rock.left && this.s <= 0 || rock.right && this.x >= 0){
                    if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+this.w*200+rock.s/4+10){
                        if(rock.y > this.y && rock.py < this.y){
                            rock.y = this.y;
                        }
                        
                        if(rock.y === this.y){
                            rock.down = false;
                            rock.x += this.s;
                        }
                    }
                }
            }
        }
        
        else if(this.obj.directn === "vert"){
            if(p){
                if(abs(this.obj.dist)-abs(this.y-this.posY) < sq(this.s)/2 && this.dir === n){
                    this.dir = -n;
                }
                
                if(abs(this.y-this.posY) < sq(this.s)/2 && this.dir === -n){
                    this.dir = n;
                }
                
                if(this.s < 10*this.dir){
                    this.s++;
                }
                
                else if(this.s > 10*this.dir){
                    this.s--;
                }
            }
            
            else{
                if(abs(this.s) <= 1){
                    this.s = 0;
                }
                
                else{
                    this.s -= this.s/abs(this.s);
                }
            }
            
            if(player.x > this.x-20 && player.x < this.x+this.w*200+20){
                if(player.y > this.y && player.py < this.py){
                    player.y = this.y;
                }
                
                if(player.y === this.y){
                    player.down = false;
                    player.y += this.s;
                }
            }
            
            for(var i = 0; i < rocks.length; i++){
                var rock = rocks[i];
                
                if(rock.down || this.s <= 0){
                    if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+this.w*200+rock.s/4+10){
                        if(rock.y > this.y && rock.py < this.py || rock.y > this.y && rock.y < this.y+20){
                            rock.y = this.y;
                        }
                        
                        if(rock.y === this.y){
                            rock.y += this.s;
                            rock.down = false;
                        }
                    }
                }
            }
            
            this.py = this.y;
            this.y += this.s;
            
            this.y = constrain(
                this.y,
                this.obj.dist > 0 ? this.posY : this.posY+this.obj.dist,
                this.obj.dist > 0 ? this.posY+this.obj.dist : this.posY
            );
        }
    }
};
Grass.prototype.display = function(p){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update(p);
    
    if(this.x+tx > -this.w*200*1.2 && this.x+tx < width){
        if(this.y+ty > -50 && this.y+ty < height+50*1.2){
            this.draw();
        }
    }
};

var WoodPlatform = function(x, y, obj){
    this.x = x;
    this.y = y;
    
    this.posX = x;
    this.posY = y;
    
    this.px = x;
    this.py = y;
    
    this.s = 0;
    
    this.obj = obj;
    
    this.targ = 0;
    
    if(!obj){
        this.obj = {
            type: "straight",
            directn: "horz",
            dist: 0
        };
    }
    
    this.dir = this.obj.dist/abs(this.obj.dist);
};
WoodPlatform.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    fill(125, 79, 0);
    rect(0, 0, 200, 20);
    
    fill(0, 50);
    beginShape();
    
    vertex(0, 0);
    vertex(200, 0);
    
    bezierVertex(165, 8, 135, 8, 100, 3);
    bezierVertex(65, 8, 35, 8, 0, 0);
    
    vertex(0, 5);
    bezierVertex(35, 10, 85, 8, 90, 8);
    bezierVertex(100, 11, 100, 11, 110, 8);
    bezierVertex(135, 10, 185, 8, 200, 6);
    
    vertex(200, 14);
    bezierVertex(185, 12, 135, 12, 110, 14);
    bezierVertex(90, 14, 80, 12, 50, 12);
    vertex(0, 12);
    
    vertex(0, 15);
    bezierVertex(35, 18, 85, 14, 100, 16);
    vertex(140, 16);
    bezierVertex(150, 18, 150, 18, 160, 16);
    vertex(200, 17);
    
    vertex(200, 20);
    vertex(0, 20);
    
    endShape();
    
    ellipse(100, 6.5, 12, 4);
    ellipse(150, 15, 10, 3);
    
    popMatrix();
};
WoodPlatform.prototype.update = function(p){
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        
        this.px = this.posX;
        this.py = this.posY;
        
        this.s = 0;
        this.targ = 0;
        this.dir = this.obj.dist/abs(this.obj.dist);
    }
    
    if(this.obj.type === "straight"){
        if(this.obj.directn === "horz"){
            if(p){
                this.targ = this.posX+this.obj.dist;
            }
            
            else{
                this.targ = this.posX;
            }
            
            this.s = 0;
            
            if(this.x < this.targ){
                this.s = 10;
            }
            
            else if(this.x > this.targ){
                this.s = -10;
            }
            
            for(var i = 0; i < rocks.length; i++){
                var rock = rocks[i];
                
                if(rock.left && this.s <= 0 || rock.right && this.x >= 0){
                    if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+200+rock.s/4+10){
                        if(rock.y > this.y && rock.py < this.y){
                            rock.y = this.y;
                        }
                        
                        if(rock.y === this.y){
                            rock.down = false;
                            rock.x += this.s;
                        }
                    }
                }
            }
            
            if(player.x > this.x-20 && player.x < this.x+200+20){
                if(player.y > this.y && player.py < this.y){
                    player.y = this.y;
                }
                
                if(player.y === this.y){
                    player.down = false;
                    
                    if(player.right && this.s >= 0 || player.left && this.s <= 0){
                        player.x += this.s;
                    }
                }
                
                if(player.y < this.y+140 && player.py > this.py+140){
                    player.y = this.y+140;
                }
                
                if(player.y === this.y+140){
                    player.up = false;
                }
            }
            
            if(player.y > this.y && player.y < this.y+140){
                if(player.x > this.x-20 && player.px < this.px-20){
                    player.x = this.x-20;
                }
                
                if(player.x === this.x-20){
                    player.right = false;
                }
                
                if(player.x < this.x+220 && player.px > this.px+220){
                    player.x = this.x+220;
                }
                
                if(player.x === this.x+220){
                    player.left = false;
                }
            }
            
            this.px = this.x;
            this.x += this.s;
        }
        
        else if(this.obj.directn === "vert"){
            if(p){
                this.targ = this.posY+this.obj.dist;
            }
            
            else{
                this.targ = this.posY;
            }
            
            this.s = 0;
            
            if(this.y < this.targ){
                this.s = 10;
            }
            
            else if(this.y > this.targ){
                this.s = -10;
            }
            
            for(var i = 0; i < rocks.length; i++){
                var rock = rocks[i];
                
                if(rock.down || this.s <= 0){
                    if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+200+rock.s/4+10){
                        if(rock.y > this.y && rock.py < this.py){
                            rock.y = this.y;
                        }
                        
                        if(rock.y === this.y){
                            rock.down = false;
                            rock.y += this.s;
                        }
                    }
                }
            }
            
            if(player.x > this.x-20 && player.x < this.x+200+20){
                if(player.y > this.y && player.py < this.py){
                    player.y = this.y;
                }
                
                if(player.y === this.y){
                    if(player.up && this.s < 0 || player.down && this.x > 0){
                        player.y += this.s;
                    }
                    
                    player.down = false;
                }
                
                if(player.y < this.y+140 && player.py > this.py+140){
                    player.y = this.y+140;
                }
                
                if(player.y === this.y+140){
                    player.up = false;
                }
            }
            
            if(player.y > this.y && player.y < this.y+140){
                if(player.x > this.x-20 && player.px < this.px-20){
                    player.x = this.x-20;
                }
                
                if(player.x === this.x-20){
                    player.right = false;
                }
                
                if(player.x < this.x+220 && player.px > this.px+220){
                    player.x = this.x+220;
                }
                
                if(player.x === this.x+220){
                    player.left = false;
                }
            }
            
            this.py = this.y;
            this.y += this.s;
        }
    }
    
    else if(this.obj.type === "oscil"){
        var n = this.obj.dist/abs(this.obj.dist);
        
        if(this.obj.directn === "horz"){
            if(p){
                if(abs(this.obj.dist)-abs(this.x-this.posX) < sq(this.s)/2 && this.dir === n){
                    this.dir = -n;
                }
                
                if(abs(this.x-this.posX) < sq(this.s)/2 && this.dir === -n){
                    this.dir = n;
                }
                
                if(this.s < 10*this.dir){
                    this.s++;
                }
                
                else if(this.s > 10*this.dir){
                    this.s--;
                }
            }
            
            else{
                if(abs(this.s) <= 1){
                    this.s = 0;
                }
                
                else{
                    this.s -= this.s/abs(this.s);
                }
            }
            
            this.px = this.x;
            this.x += this.s;
            
            this.x = constrain(
                this.x,
                this.obj.dist > 0 ? this.posX : this.posX+this.obj.dist,
                this.obj.dist > 0 ? this.posX+this.obj.dist : this.posX
            );
            
            if(player.x > this.x-20 && player.x < this.x+200+20){
                if(player.y > this.y && player.py < this.y){
                    player.y = this.y;
                }
                
                if(player.y === this.y){
                    player.down = false;
                    player.x += this.s;
                }
                
                if(player.y < this.y+140 && player.py > this.py+140){
                    player.y = this.y+140;
                }
                
                if(player.y === this.y+140){
                    player.up = false;
                }
            }
            
            if(player.y > this.y && player.y < this.y+140){
                if(player.x > this.x-20 && player.px < this.px-20){
                    player.x = this.x-20;
                }
                
                if(player.x === this.x-20){
                    player.right = false;
                }
                
                if(player.x < this.x+220 && player.px > this.px+220){
                    player.x = this.x+220;
                }
                
                if(player.x === this.x+220){
                    player.left = false;
                }
            }
            
            for(var i = 0; i < rocks.length; i++){
                var rock = rocks[i];
                
                if(rock.left && this.s <= 0 || rock.right && this.x >= 0){
                    if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+200+rock.s/4+10){
                        if(rock.y > this.y && rock.py < this.y){
                            rock.y = this.y;
                        }
                        
                        if(rock.y === this.y){
                            rock.down = false;
                            rock.x += this.s;
                        }
                    }
                }
            }
        }
        
        else if(this.obj.directn === "vert"){
            if(p){
                if(abs(this.obj.dist)-abs(this.y-this.posY) < sq(this.s)/2 && this.dir === n){
                    this.dir = -n;
                }
                
                if(abs(this.y-this.posY) < sq(this.s)/2 && this.dir === -n){
                    this.dir = n;
                }
                
                if(this.s < 10*this.dir){
                    this.s++;
                }
                
                else if(this.s > 10*this.dir){
                    this.s--;
                }
            }
            
            else{
                if(abs(this.s) <= 1){
                    this.s = 0;
                }
                
                else{
                    this.s -= this.s/abs(this.s);
                }
            }
            
            if(player.x > this.x-20 && player.x < this.x+200+20){
                if(player.y > this.y && player.py <= this.py){
                    player.y = this.y;
                }
                
                if(player.y === this.y){
                    player.down = false;
                    player.y += this.s;
                }
                
                if(player.y < this.y+140 && player.py > this.py+140){
                    player.y = this.y+140;
                }
                
                if(player.y === this.y+140){
                    player.up = false;
                }
            }
            
            if(player.y > this.y && player.y < this.y+140){
                if(player.x > this.x-20 && player.px < this.px-20){
                    player.x = this.x-20;
                }
                
                if(player.x === this.x-20){
                    player.right = false;
                }
                
                if(player.x < this.x+220 && player.px > this.px+220){
                    player.x = this.x+220;
                }
                
                if(player.x === this.x+220){
                    player.left = false;
                }
            }
            
            for(var i = 0; i < rocks.length; i++){
                var rock = rocks[i];
                
                if(rock.down || this.s <= 0){
                    if(rock.x > this.x-rock.s/4-10 && rock.x < this.x+200+rock.s/4+10){
                        if(rock.y > this.y && rock.py < this.py || rock.y > this.y && rock.y < this.y+20){
                            rock.y = this.y;
                        }
                        
                        if(rock.y === this.y){
                            rock.down = false;
                            rock.y += this.s;
                        }
                    }
                }
            }
            
            this.py = this.y;
            this.y += this.s;
            
            this.y = constrain(
                this.y,
                this.obj.dist > 0 ? this.posY : this.posY+this.obj.dist,
                this.obj.dist > 0 ? this.posY+this.obj.dist : this.posY
            );
        }
    }
    
    player.boomerang.collide(this.x, this.y, 200, 20);
};
WoodPlatform.prototype.display = function(p){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update(p);
    
    if(this.x+tx > -200*1.2 && this.x+tx < width){
        if(this.y+ty > -50 && this.y+ty < height+50*1.2){
            this.draw();
        }
    }
};

var FloatingPlatform = function(x, y, s, xFunc, yFunc){
    this.posX = x;
    this.posY = y;
    
    this.x = x+xFunc(0);
    this.y = y+yFunc(0);
    
    this.px = this.x;
    this.py = this.y;
    
    this.xFunc = xFunc;
    this.yFunc = yFunc;
    
    this.s = round(s/50)*50;
    
    this.t = 0;
    this.speed = 0;
};
FloatingPlatform.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    
    for(var i = -this.s/2; i < this.s/2; i += 50){
        fill(130, 61, 0);
        beginShape();
        
        vertex(i-5, 5);
        vertex(i-5, 15);
        vertex(i, 25);
        vertex(i+20, 40);
        vertex(i+40, 25);
        vertex(i+45, 35);
        vertex(i+50, 25);
        vertex(i+55, 15);
        vertex(i+55, 5);
        
        endShape();
        
        fill(0, 50);
        beginShape();
        
        vertex(i-5, 15);
        vertex(i, 25);
        vertex(i+20, 40);
        vertex(i+40, 25);
        vertex(i+45, 35);
        vertex(i+50, 25);
        vertex(i+55, 15);
        
        vertex(i+45, 15);
        vertex(i+40, 20);
        vertex(i+20, 30);
        vertex(i, 20);
        
        endShape();
    }
    
    fill(168, 112, 43);
    quad(
        -this.s/2-5, 5,
        -this.s/2+5, -5,
        this.s/2-5, -5,
        this.s/2+5, 5
    );
    
    popMatrix();
};
FloatingPlatform.prototype.update = function(p){
    if(p === undefined){
        p = true;
        this.speed = 1;
    }
    
    if(player.x > this.x-this.s/2-20 && player.x < this.x+this.s/2+20 && player.x > this.px-this.s/2-20 && player.x < this.px+this.s/2+20 && player.speed.y >= 0){
        if(player.y > this.y && player.py < this.py){
            player.y = this.y;
        }
        
        if(player.y === this.y){
            player.down = false;
            
            player.x += round(this.posX+this.xFunc(this.t))-this.x;
            // player.y += this.posY+this.yFunc(this.t)-this.y;
            player.y = round(this.posY+this.yFunc(this.t));
        }
    }
    
    this.px = this.x;
    this.py = this.y;
    
    this.x = round(this.posX+this.xFunc(this.t));
    this.y = round(this.posY+this.yFunc(this.t));
    
    if(p){
        if(this.speed < 1){
            this.speed += 0.1;
        }
    }
    
    else if(this.speed > 0){
        this.speed -= 0.1;
    }
    
    this.speed = constrain(this.speed, 0, 1);
    this.speed = round(this.speed*10)/10;
    
    this.t += this.speed;
};
FloatingPlatform.prototype.display = function(p){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update(p);
    
    if(this.x+tx > -this.s/2-10 && this.x+tx < width+this.s/2+10){
        if(this.y+ty > -50 && this.y+ty < height+10){
            this.draw();
        }
    }
    
    if(resetLevel){
        this.t = 0;
    }
};

var FallBlock = function(x, y){
    this.x = x;
    this.y = y;
    
    this.land = false;
    
    this.init = function(){
        this.t = 255;
        
        this.fall = 0;
        this.dust = [];
        
        for(var i = 0; i < 30; i++){
            this.dust.push({
                x: round(random(0, 100)),
                y: round(random(0, 60)),
                
                speed: {
                    x: round(random(-2, 2)),
                    y: round(random(-2, 1))
                },
                
                s: 0,
                t: 200,
                
                tSpeed: round(random(5, 10))
            });
        }
        
        this.pieces = [
            {
                x: 0,
                y: 0,
                r: 0,
                
                ySpeed: 0,
                rSpeed: 2,
                
                t: 255
            },
            {
                x: 100,
                y: 0,
                r: 0,
                
                ySpeed: 0,
                rSpeed: -3,
                
                t: 255
            },
            {
                x: 50,
                y: 25,
                
                ySpeed: 3,
                rSpeed: -2,
                
                t: 255
            },
            {
                x: 35,
                y: 40,
                r: 0,
                
                ySpeed: 6,
                rSpeed: 5,
                
                t: 255
            },
            {
                x: 70,
                y: 40,
                r: 0,
                
                ySpeed: 6,
                rSpeed: -4,
                
                t: 255
            }
        ];
    };
    this.init();
};
FallBlock.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    stroke(82, 66, 38);
    
    pushMatrix();
    translate(this.pieces[0].x, this.pieces[0].y);
    rotate(this.pieces[0].r);
    
    fill(122, 93, 49, this.pieces[0].t);
    beginShape();
    
    vertex(5, 0);
    vertex(0, 5);
    vertex(0, 25);
    vertex(5, 30);
    vertex(20, 35);
    vertex(25, 30);
    vertex(35, 25);
    vertex(40, 15);
    vertex(50, 10);
    vertex(55, 5);
    vertex(50, 0);
    
    endShape(CLOSE);
    
    popMatrix();
    
    pushMatrix();
    translate(this.pieces[1].x, this.pieces[1].y);
    rotate(this.pieces[1].r);
    
    fill(110, 82, 40, this.pieces[1].t);
    beginShape();
    
    vertex(-5, 0);
    vertex(-40, 0);
    vertex(-45, 5);
    vertex(-35, 10);
    vertex(-30, 15);
    vertex(-35, 25);
    vertex(-30, 30);
    vertex(-20, 35);
    vertex(-5, 30);
    vertex(0, 25);
    vertex(0, 5);
    
    endShape(CLOSE);
    
    popMatrix();
    
    pushMatrix();
    translate(this.pieces[2].x, this.pieces[2].y);
    rotate(this.pieces[2].r);
    translate(0, -25);
    
    fill(110, 86, 50, this.pieces[2].t);
    beginShape();
    
    vertex(5, 5);
    vertex(0, 10);
    vertex(-10, 15);
    vertex(-15, 25);
    vertex(-10, 30);
    vertex(-5, 40);
    vertex(5, 45);
    vertex(10, 40);
    vertex(15, 25);
    vertex(20, 15);
    vertex(15, 10);
    vertex(5, 5);
    
    endShape(CLOSE);
    
    popMatrix();
    
    pushMatrix();
    translate(this.pieces[3].x, this.pieces[3].y);
    rotate(this.pieces[3].r);
    
    fill(110, 82, 40, this.pieces[3].t);
    beginShape();
    
    vertex(0, -15);
    vertex(-10, -10);
    vertex(-15, -5);
    vertex(-10, 5);
    vertex(-5, 10);
    vertex(5, 5);
    vertex(10, 0);
    vertex(5, -10);
    
    endShape(CLOSE);
    
    popMatrix();
    
    pushMatrix();
    translate(this.pieces[4].x, this.pieces[4].y);
    rotate(this.pieces[4].r);
    
    fill(122, 93, 49, this.pieces[4].t);
    beginShape();
    
    vertex(-5, -15);
    vertex(-10, 0);
    vertex(-5, 5);
    vertex(5, 10);
    vertex(15, 0);
    vertex(10, -5);
    vertex(0, -10);
    
    endShape(CLOSE);
    
    popMatrix();
    
    popMatrix();
};
FallBlock.prototype.update = function(){
    this.land = false;
    
    if(this.fall < 10){
        if(this.fall > 0){
            this.fall++;
        }
        
        if(player.x > this.x-20 && player.x < this.x+120){
            if(player.y > this.y && player.py < this.y){
                player.y = this.y;
            }
            
            if(player.y === this.y){
                player.down = false;
                this.land = true;
                
                if(this.fall === 0){
                    this.fall++;
                }
            }
            
            if(player.y < this.y+165 && player.py > this.y+165){
                player.y = this.y+165;
            }
            
            if(player.y === this.y+165){
                player.up = false;
            }
        }
        
        if(player.y > this.y && player.y < this.y+165){
            if(player.x > this.x-20 && player.px < this.x-20){
                player.x = this.x-20;
            }
            
            if(player.x === this.x-20){
                player.right = false;
            }
            
            if(player.x < this.x+120 && player.px > this.x+120){
                player.x = this.x+120;
            }
            
            if(player.x === this.x+120){
                player.left = false;
            }
        }
    }
    
    else{
        for(var i = 0; i < this.pieces.length; i++){
            var piece = this.pieces[i];
            
            piece.y += piece.ySpeed;
            piece.ySpeed += 2;
            
            piece.r += piece.rSpeed;
            
            piece.t -= 5;
        }
        
        if(!delag){
            for(var i = 0; i < this.dust.length; i++){
                var dust = this.dust[i];
                
                dust.x += dust.speed.x;
                dust.y += dust.speed.y;
                
                dust.s++;
                dust.t -= dust.tSpeed;
                
                noStroke();
                fill(145, 103, 71, dust.t);
                ellipse(dust.x+this.x, dust.y+this.y, dust.s, dust.s);
            }
        }
    }
    
    player.boomerang.collide(this.x, this.y, 100, 40);
};
FallBlock.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -100 && this.x+tx < width && this.y+ty > -80 && this.y+ty < height || this.fall === 10 && this.pieces[0].t > 0){
        this.update();
        this.draw();
    }
    
    else if(this.fall > 0){
        this.init();
    }
    
    if(resetLevel){
        this.init();
    }
};

var Ground = function(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    this.land = false;
};
Ground.prototype.draw = function(){
    var h = this.h;
    
    var dirt = function(x, y){
        pushMatrix();
        translate(x, y);
        scale(1, h/100);
        
        fill(0, 30);
        beginShape();
        
        vertex(10, 0);
        bezierVertex(10, -40, 30, -60, 30, -80);
        bezierVertex(35, -60, 20, -20, 25, 0);
        
        vertex(50, 0);
        bezierVertex(60, -5, 60, -15, 60, -20);
        vertex(65, -25);
        vertex(70, -50);
        bezierVertex(75, -30, 75, -20, 70, 0);
        
        vertex(125, 0);
        bezierVertex(130, -10, 130, -20, 120, -40);
        bezierVertex(140, -20, 140, -10, 135, 0);
        
        vertex(160, 0);
        bezierVertex(170, -20, 160, -50, 150, -70);
        bezierVertex(170, -50, 170, -10, 190, 0);
        
        endShape();
        
        beginShape();
        
        vertex(50, -100);
        bezierVertex(60, -90, 60, -80, 50, -50);
        bezierVertex(70, -80, 70, -90, 70, -100);
        
        vertex(80, -100);
        bezierVertex(80, -70, 100, -30, 100, 0);
        vertex(110, 0);
        bezierVertex(105, -30, 105, -30, 100, -40);
        bezierVertex(90, -60, 130, -70, 140, -100);
        vertex(135, -100);
        bezierVertex(110, -70, 110, -70, 95, -60);
        bezierVertex(90, -80, 90, -90, 90, -100);
        
        vertex(170, -100);
        bezierVertex(170, -80, 175, -60, 185, -50);
        bezierVertex(180, -60, 180, -80, 180, -100);
        
        endShape();
        
        popMatrix();
    };
    var grass = function(x, y){
        pushMatrix();
        translate(x, y);
        
        fill(0, 160, 0);
        beginShape();
        
        vertex(0, 0);
        vertex(0, 20);
        vertex(0, 30);
        
        vertex(5, 20);
        vertex(10, 35);
        vertex(15, 25);
        vertex(20, 40);
        vertex(25, 30);
        vertex(30, 35);
        vertex(35, 30);
        vertex(40, 20);
        vertex(45, 25);
        vertex(50, 35);
        vertex(55, 20);
        vertex(60, 30);
        vertex(65, 25);
        vertex(70, 35);
        vertex(72, 25);
        vertex(75, 20);
        vertex(80, 30);
        vertex(85, 25);
        vertex(90, 35);
        vertex(95, 20);
        vertex(100, 25);
        vertex(105, 20);
        vertex(110, 35);
        vertex(115, 25);
        vertex(120, 30);
        vertex(125, 20);
        vertex(130, 25);
        vertex(135, 35);
        vertex(140, 25);
        vertex(145, 30);
        vertex(150, 20);
        vertex(155, 25);
        vertex(160, 20);
        vertex(165, 30);
        vertex(170, 20);
        vertex(175, 35);
        vertex(180, 30);
        vertex(185, 20);
        vertex(190, 30);
        vertex(195, 25);
        vertex(200, 30);
        
        vertex(200, 20);
        vertex(200, 0);
        
        endShape();
        
        popMatrix();
    };
    
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    fill(107, 68, 21);
    beginShape();
    
    vertex(10, 0);
    bezierVertex(
        10, this.h/2,
        0, this.h*3/4,
        0, this.h
    );
    vertex(this.w*200, this.h);
    bezierVertex(
        this.w*200, this.h*3/4,
        this.w*200-10, this.h/2,
        this.w*200-10, 0
    );
    
    endShape();
    
    fill(0, 160, 0);
    beginShape();
    vertex(0, -10);
    bezierVertex(-5, -10, -15, 0, -7, 25);
    bezierVertex(-5, 0, 0, 5, 0, 15);
    endShape();
    
    beginShape();
    vertex(this.w*200, -10);
    bezierVertex(
        this.w*200+5, -10,
        this.w*200+15, 0,
        this.w*200+8, 25
    );
    bezierVertex(
        this.w*200+5,
        0, this.w*200, 5,
        this.w*200, 15
    );
    endShape();
    
    for(var i = 0; i < this.w; i++){
        dirt(i*200, this.h);
        grass(i*200, -10);
    }
    
    /*
    fill(0, 30);
    beginShape();
    
    vertex(0, -10);
    bezierVertex(-5, -10, -15, 0, -7, 25);
    bezierVertex(-10, 0, 0, 0, 0, 0);
    vertex(this.w*200, 0);
    bezierVertex(
        this.w*200, 0,
        this.w*200+10, 0,
        this.w*200+8, 25
    );
    bezierVertex(
        this.w*200+15, 0,
        this.w*200+5, -10,
        this.w*200, -10
    );
    
    endShape();
    //*/
    
    popMatrix();
};
Ground.prototype.update = function(){
    this.land = false;
    
    if(player.x > this.x-30 && player.x < this.x+this.w*200+30){
        if(player.y > this.y && player.py < this.y){
            player.y = this.y;
        }
        
        if(player.y === this.y){
            player.down = false;
            this.land = true;
        }
        
        /* // I didn't end up wanting the player to be able to hit his head on the bottoms of these.
        if(player.y < this.y+this.h+120 && player.py > this.y+this.h+120){
            player.y = this.y+this.h+120;
        }
        
        if(player.y === this.y+this.h+120){
            player.up = false;
        }
        */
    }
    
    if(player.y > this.y && player.y < this.y+this.h+120){
        if(player.x > this.x-20 && player.px < this.x-20){
            player.x = this.x-20;
        }
        
        if(player.x === this.x-20){
            player.right = false;
        }
        
        if(player.x < this.x+this.w*200+20 && player.px > this.x+this.w*200+20){
            player.x = this.x+this.w*200+20;
        }
        
        if(player.x === this.x+this.w*200+20){
            player.left = false;
        }
    }
    
    for(var i = 0; i < rocks.length; i++){
        var rock = rocks[i];
        
        if(rock.x > this.x-rock.s*0.4-10 && rock.x < this.x+this.w*200+rock.s*0.4+10){
            if(rock.y > this.y && rock.py < this.y || rock.y > this.y && rock.y < this.y+20){
                rock.y = this.y;
            }
            
            if(rock.y === this.y){
                rock.down = false;
            }
        }
        
        if(rock.y > this.y && rock.y < this.y+this.h+rock.s*0.875){
            if(rock.x > this.x-rock.s/2+10 && rock.px < this.x-rock.s/2+10){
                rock.x = this.x-rock.s/2+10;
            }
            
            if(rock.x === this.x-rock.s/2+10){
                rock.right = false;
            }
            
            if(rock.x < this.x+this.w*200+rock.s/2-10 && rock.px > this.x+this.w*200+rock.s/2-10){
                rock.x = this.x+this.w*200+rock.s/2-10;
            }
            
            if(rock.x === this.x+this.w*200+rock.s/2-10){
                rock.left = false;
            }
        }
    }
};
Ground.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update();
    if(this.x+tx > -this.w*200-150 && this.x+tx < width+150){
        if(this.y+ty > -this.h && this.y+ty < height+300){
            this.draw();
        }
    }
};

var Dirt = function(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    this.land = false;
    
    this.dirt = [];
    
    for(var i = 0; i < this.w; i++){
        this.dirt.push([]);
        
        for(var j = 0; j < this.h; j++){
            this.dirt[i] = floor(random(4));
        }
    }
};
Dirt.prototype.draw = function(){
    var dirt = function(x, y, r){
        pushMatrix();
        translate(x+100, y+100);
        rotate(r);
        translate(-100, -100);
        
        fill(0, 20);
        ellipse(25, 25, 40, 40);
        ellipse(50, 40, 30, 30);
        ellipse(80, 30, 15, 15);
        ellipse(110, 35, 30, 30);
        ellipse(140, 50, 20, 20);
        ellipse(150, 25, 30, 30);
        ellipse(185, 15, 25, 25);
        ellipse(170, 60, 35, 35);
        ellipse(180, 80, 15, 15);
        ellipse(160, 95, 30, 30);
        ellipse(185, 110, 15, 15);
        ellipse(170, 140, 40, 40);
        ellipse(185, 175, 25, 25);
        ellipse(150, 180, 35, 35);
        ellipse(130, 170, 20, 20);
        ellipse(105, 180, 30, 30);
        ellipse(65, 175, 40, 40);
        ellipse(50, 190, 20, 20);
        ellipse(20, 180, 30, 30);
        ellipse(25, 150, 20, 20);
        ellipse(44, 140, 35, 35);
        ellipse(30, 105, 30, 30);
        ellipse(10, 85, 15, 15);
        ellipse(20, 60, 25, 25);
        ellipse(55, 80, 35, 35);
        ellipse(85, 60, 25, 25);
        ellipse(100, 80, 35, 35);
        ellipse(135, 74, 20, 20);
        ellipse(125, 110, 35, 35);
        ellipse(130, 135, 30, 30);
        ellipse(100, 150, 20, 20);
        ellipse(80, 120, 40, 40);
        ellipse(60, 10, 20, 20);
        ellipse(95, 15, 20, 20);
        ellipse(125, 12, 20, 20);
        ellipse(190, 140, 20, 20);
        ellipse(195, 40, 15, 15);
        ellipse(5, 190, 20, 20);
        ellipse(12, 127, 20, 20);
        
        popMatrix();
    };
    
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    
    fill(107, 68, 21);
    
    for(var i = 0; i < this.h*200; i += 200){
        beginShape();
        vertex(0, i);
        vertex(-10, i);
        bezierVertex(-10, i+40, 0, i+60, 0, i+100);
        bezierVertex(0, i+140, -10, i+160, -10, i+200);
        vertex(0, i+200);
        endShape();
        
        beginShape();
        vertex(this.w*200, i);
        vertex(this.w*200+10, i);
        bezierVertex(this.w*200+10, i+40, this.w*200, i+60, this.w*200, i+100);
        bezierVertex(this.w*200, i+140, this.w*200+10, i+160, this.w*200+10, i+200);
        vertex(this.w*200, i+200);
        endShape();
    }
    
    arc(0, 0, 20, 20, 180, 270);
    arc(this.w*200, 0, 20, 20, 270, 360);
    arc(this.w*200, this.h*200, 20, 20, 0, 90);
    arc(0, this.h*200, 20, 20, 90, 180);
    
    for(var i = 0; i < this.w*200; i += 200){
        fill(107, 68, 21);
        beginShape();
        vertex(i, 0);
        vertex(i, -10);
        bezierVertex(i+40, -10, i+60, 0, i+100, 0);
        bezierVertex(i+140, 0, i+160, -10, i+200, -10);
        vertex(i+200, 0);
        endShape();
        
        beginShape();
        vertex(i, this.h*200);
        vertex(i, this.h*200+10);
        bezierVertex(i+40, this.h*200+10, i+60, this.h*200, i+100, this.h*200);
        bezierVertex(i+140, this.h*200, i+160, this.h*200+10, i+200, this.h*200+10);
        vertex(i+200, this.h*200);
        endShape();
        
        for(var j = 0; j < this.h*200; j += 200){
            fill(107, 68, 21);
            rect(i, j, 200, 200);
        }
    }
    
    for(var i = 0; i < this.w; i++){
        for(var j = 0; j < this.h; j++){
            dirt(i*200, j*200, this.dirt[i][j]*90);
        }
    }
    
    popMatrix();
};
Dirt.prototype.update = function(){
    this.land = false;
    
    if(player.x > this.x-20 && player.x < this.x+this.w*200+20){
        if(player.y > this.y && player.py < this.y){
            player.y = this.y;
        }
        
        if(player.y === this.y){
            player.down = false;
            this.land = true;
        }
        
        if(player.y-120 < this.y+this.h*200 && player.py-120 > this.y+this.h*200){
            player.y = this.y+this.h*200+120;
        }
        
        if(player.y === this.y+this.h*200+120){
            player.up = false;
        }
    }
    
    if(player.y > this.y && player.y < this.y+this.h*200+120){
        if(player.x > this.x-20 && player.px < this.x-20){
            player.x = this.x-20;
        }
        
        if(player.x === this.x-20){
            player.right = false;
        }
        
        if(player.x < this.x+this.w*200+20 && player.px > this.x+this.w*200+20){
            player.x = this.x+this.w*200+20;
        }
        
        if(player.x === this.x+this.w*200+20){
            player.left = false;
        }
    }
    
    player.boomerang.collide(this.x, this.y, 200*this.w, 200*this.h);
};
Dirt.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -this.w*200-10 && this.x+tx < width+10){
        if(this.y+ty > -this.h*200-10 && this.y+ty < height+10){
            this.update();
            this.draw();
        }
    }
};

var Mushroom = function(x, y, b, t){
    this.x = x;
    this.y = y;
    
    this.b = b || 50;
    
    this.t = t || 0;
    
    this.ty = 0;
    this.tyS = 20;
};
Mushroom.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    
    if(this.t === 0){
        fill(204, 204, 137);
        beginShape();
        
        vertex(10, -40);
        bezierVertex(10, -25, 20, -10, 20, 0);
        bezierVertex(10, 5, -10, 5, -20, 0);
        bezierVertex(-20, -10, -10, -25, -10, -40);
        
        endShape();
        
        fill(0, 30);
        beginShape();
        
        vertex(-5, -40);
        bezierVertex(-5, -25, -10, -10, -10, 3);
        bezierVertex(-15, 3, -20, 2, -20, 0);
        bezierVertex(-20, -10, -10, -25, -10, -40);
        
        endShape();
    }
    
    else if(this.t === 1){
        fill(204, 204, 137);
        beginShape();
        
        vertex(-10, -40);
        bezierVertex(-10, 10, 25, 10, 30, -10);
        bezierVertex(30, -30, 10, -30, 10, -40);
        
        endShape();
        
        fill(0, 30);
        beginShape();
        
        vertex(-10, -40);
        bezierVertex(-10, 10, 25, 10, 30, -10);
        bezierVertex(35, -10, -5, 10, -5, -40);
        
        endShape();
    }
    
    fill(204, 90, 70);
    arc(0, -50, 200, 20+this.ty, 0, 180);
    arc(0, -50, 200, 60-this.ty, 180, 360);
    
    fill(0, 30);
    beginShape();
    
    vertex(-20, -79+this.ty/2);
    bezierVertex(-55, -79+this.ty/2, -100, -66+this.ty/3, -100, -50);
    bezierVertex(-90, -39+this.ty/2, 0, -40+0.6*this.ty, 50, -41+0.4*this.ty);
    bezierVertex(-70, -45, -100, -60, -20, -79+this.ty/2);
    
    endShape();
    
    translate(0, this.ty/2);
    rotate(10);
    
    fill(255, 30);
    ellipse(25, -75, 15, 7);
    
    popMatrix();
};
Mushroom.prototype.update = function(){
    if(this.ty > 0){
        this.ty += this.tyS;
    }
    
    else{
        this.tyS = abs(this.tyS);
    }
    
    if(this.ty >= 40){
        this.tyS *= -1;
        // noLoop();
    }
    
    if(player.x > this.x-120 && player.x < this.x+120){
        if(player.y > this.y-70 && player.py < this.y-70){
            player.y = this.y-70;
        }
        
        if(player.y === this.y-70){
            this.ty += this.tyS;
            player.speed.y = -this.b;
        }
    }
};
Mushroom.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -100 && this.x+tx < width+100){
        if(this.y+ty > -5 && this.y+ty < height+80){
            this.update();
            this.draw();
        }
    }
};

var Coin = function(x, y){
    this.x = x;
    this.y = y;
    
    this.posX = x;
    this.posY = y;
    
    this.s = 1;
    
    this.sSpeed = 0.1;
    
    this.t = 255;
    this.ySpeed = 0;
    this.found = false;
    
    this.sparkle = newObj(Sparkle, x, y-20);
};
Coin.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    scale(this.s, 1);
    
    strokeWeight(5);
    stroke(189, 158, 0, this.t);
    noFill();
    ellipse(0, 0, 22, 22);
    quad(-10, 0, 0, -10, 10, 0, 0, 10);
    
    strokeWeight(1);
    stroke(150, 125, 2, this.t);
    quad(-7, 0, 0, -7, 7, 0, 0, 7);
    
    popMatrix();
    
    strokeWeight(3);
    ellipse(this.x, this.y, 24*this.s, 24);
    
    strokeWeight(1);
    
    this.s -= this.sSpeed;
    if(this.s  <= -1){
        this.s = 1;
    }
    
    if(this.found){
        // this.sprakle.display();
    }
};
Coin.prototype.update = function(){
    if(!this.found ){
        if(player.x+20 > this.x-10 && player.x-20 < this.x+10 && player.y > this.y-10 && player.y-120 < this.y+10){
            this.found = true;
            this.ySpeed = -20;
            this.sSpeed = 0.5;
            player.$++;
        }
    }
    
    if(this.found && this.t > 0){
        this.ySpeed += 2;
        this.y += this.ySpeed;
        this.t -= 10;
    }
};
Coin.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -15 && this.x+tx < width+15){
        if(this.y+ty > -115 && this.y+ty < height+115){
            this.update();
            this.draw();
        }
    }
    
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        
        this.sSpeed = 0.1;
        this.t = 255;
        
        this.found = false;
        
        this.sparkle.init();
    }
};

var Cog = function(x, y){
    cogs.push(this);
    
    this.x = x;
    this.y = y;
    
    this.posX = x;
    this.posY = y;
    
    this.s = 1;
    this.r = 0;
    
    this.sSpeed = 0.05;
    
    this.t = 255;
    this.ySpeed = 0;
    this.found = false;
    
    this.sparkle = newObj(Sparkle, x, y-20);
};
Cog.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    scale(this.s, 1);
    
    strokeWeight(10);
    stroke(145, 82, 14, this.t);
    noFill();
    ellipse(0, 0, 19, 19);
    
    strokeWeight(3);
    stroke(84, 24, 0, this.t);
    ellipse(0, 0, 11, 11);
    
    noStroke();
    fill(84, 24, 0, this.t);
    for(var r = 0; r < 360; r += 24){
        pushMatrix();
        rotate(r);
        
        arc(0, -12, 5, 10, 180, 360);
        
        popMatrix();
    }
    
    popMatrix();
    
    strokeWeight(3);
    stroke(84, 24, 0, this.t);
    noFill();
    ellipse(this.x, this.y, this.s*25, 25);
    
    strokeWeight(1);
    
    this.s -= this.sSpeed;
    if(this.s  <= -1){
        this.s = 1;
    }
    
    if(this.found){
        // this.sparkle.display();
    }
};
Cog.prototype.update = function(){
    if(!this.found){
        if(player.x+20 > this.x-10 && player.x-20 < this.x+10 && player.y > this.y-10 && player.y-120 < this.y+10){
            this.found = true;
            this.ySpeed = -20;
            this.sSpeed = 0.25;
            player.cogs++;
        }
    }
    
    if(this.found && this.t > 0){
        this.ySpeed += 2;
        this.y += this.ySpeed;
        this.t -= 10;
    }
};
Cog.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -25 && this.x+tx < width+25){
        if(this.y+ty > -125 && this.y+ty < height+125){
            this.update();
            this.draw();
        }
    }
    
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        
        this.t = 255;
        this.ySpeed = 0;
        this.sSpeed = 0.05;
        
        this.found = false;
        
        this.sparkle.init();
    }
};

var Heart = function(x, y){
    this.posX = x;
    this.posY = y;
    
    this.x = x;
    this.y = y;
    
    this.r = 0;
    this.rSpeed = 0.05;
    
    this.s = 1;
    
    this.t = 255;
    this.found = false;
};
Heart.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    scale(this.s+constrain(this.r, 0, 0.2));
    
    noStroke();
    fill(200, 0, 0, this.t);
    arc(-10, -10, 20, 20, 180, 360);
    
    beginShape();
    
    vertex(-20, -10);
    bezierVertex(-20, 0, -6, 15, 0, 15);
    bezierVertex(0, 15, 0, 0, 0, -10);
    
    endShape();
    
    arc(10, -10, 20, 20, 180, 360);
    
    beginShape();
    
    vertex(20, -10);
    bezierVertex(20, 0, 6, 15, 0, 15);
    bezierVertex(0, 15, 0, 0, 0, -10);
    
    endShape();
    
    if(this.s === 1){
        stroke(200, 0, 0, this.t);
        line(-20, -10, 20, -10);
    }
    
    popMatrix();
    
    if(!this.found){
        this.r += this.rSpeed;
        if(this.r >= 0.2 || this.r <= -0.5){
            this.rSpeed *= -1;
        }
    }
};
Heart.prototype.update = function(){
    if(player.x > this.x-40 && player.x < this.x+40 && player.y > this.y-20 && player.y < this.y+135 && !this.found && !trans.active){
        this.found = true;
        
        if(player.hearts < 3){
            player.hearts++;
        }
        
        else if(player.item === heartBoost && !heartBoost.filled){
            heartBoost.filled = true;
        }
    }
    
    if(this.found){
        if(this.t > 0){
            this.s += 0.5;
            this.t -= 30;
        }
    }
};
Heart.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -20 && this.x+tx < width+20){
        if(this.y+ty > -20 && this.y+ty < height+20){
            this.update();
            this.draw();
        }
    }
    
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        
        this.s = 1;
        this.t = 255;
        
        this.found = false;
    }
};

var Key = function(x, y){
    this.x = x;
    this.y = y;
    
    this.t = 255;
    
    this.ty = 0;
    this.ys = 0.5;
    
    this.found = false;
};
Key.prototype.draw = function(){
    this.ty += this.ys;
    
    if(this.ty > 0){
        this.ys -= 0.025;
    }
    
    else if(this.ty < 0){
        this.ys += 0.025;
    }
    
    pushMatrix();
    translate(this.x, this.y+this.ty);
    rotate(15);
    scale(0.8);
    
    strokeWeight(3);
    stroke(158, 139, 46, this.t);
    noFill();
    
    quad(-7, 0, 0, -7, 7, 0, 0, 7);
    ellipse(0, 0, 15, 15);
    
    strokeWeight(2);
    stroke(135, 117, 39, this.t);
    
    ellipse(0, 0, 17, 17);
    
    strokeWeight(3);
    
    line(48, 0, 48, 5);
    arc(48, 10, 10, 10, 225, 315);
    
    ellipse(-10, 0, 1, 1);
    
    strokeWeight(4);
    stroke(158, 139, 46, this.t);
    
    line(10, 0, 55, 0);
    
    strokeWeight(3);
    stroke(135, 117, 39, this.t);
    
    line(10, -4, 10, 4);
    line(12, -2, 12, 2);
    
    strokeWeight(1);
    
    popMatrix();
};
Key.prototype.update = function(){
    if(!this.found){
        if(player.x > this.x-30 && player.x < this.x+60 && player.y > this.y && player.y < this.y+120){
            this.found = true;
            player.keys++;
            addSparkle(this.x+20, this.y+5);
        }
    }
    
    else{
        if(this.t > 0){
            this.t -= 25;
        }
    }
};
Key.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = width/2-levels[player.curLevel].y;
    
    if(this.x+tx > -45 && this.x+tx < width+10){
        if(this.y+ty > -65 && this.y+ty < height+60){
            this.update();
            this.draw();
        }
    }
    
    if(resetLevel){
        this.t = 255;
        this.found = false;
    }
};

var Spike = function(x, y, w){
    this.x = x;
    this.y = y;
    this.w = w;
    this.py = 0;
    
    this.land = false;
};
Spike.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    stroke(130, 98, 50);
    fill(219, 205, 123);
    
    for(var i = 0; i < 200*this.w; i += 50){
        rect(i, -25, 50, 25);
    }
    
    noStroke();
    fill(150);
    rect(0, -40, this.w*200, 15);
    
    fill(120);
    for(var i = 25; i < 200*this.w; i += 25){
        ellipse(i, -30, 10, 5);
        triangle(i-5, -30, i+5, -30, i, -30-this.py);
    }
    
    fill(140);
    for(var i = 12.5; i < 200*this.w; i += 25){
        ellipse(i, -35, 10, 5);
        triangle(i-5, -35, i+5, -35, i, -35-this.py);
    }
    
    popMatrix();
};
Spike.prototype.update = function(p){
    this.land = false;
    
    if(p){
        if(this.py < 20){
            this.py++;
        }
    }
    
    else if(this.py > 0){
        this.py--;
    }
    
    if(player.x > this.x-20 && player.x < this.x+this.w*200+20){
        if(player.y > this.y-30 && player.py < this.y-30){
            player.y = this.y-30;
        }
        
        if(player.y === this.y-30){
            player.down = false;
            this.land = true;
            
            if(!player.flash && p){
                player.flash = 10;
                player.hearts--;
            }
        }
    }
    
    for(var i = 0; i < rocks.length; i++){
        var rock = rocks[i];
        
        if(rock.x > this.x-rock.s*0.4 && rock.x < this.x+200*this.w+rock.s*0.4+10){
            if(rock.y > this.y-30 && rock.py < this.y-30){
                rock.y = this.y-30;
            }
            
            if(rock.y === this.y-30){
                rock.down = false;
            }
        }
        
        if(rock.y > this.y && rock.y < this.y+35+rock.s*0.875){
            if(rock.x > this.x-rock.s/2 && rock.px < this.x-rock.s/2){
                rock.x = this.x-rock.s/2;
            }
            
            if(rock.x === this.x-rock.s/2){
                rock.right = false;
            }
            
            if(rock.x < this.x+200*this.w+rock.s/2 && rock.px > this.x+200*this.w+rock.s/2){
                rock.x = this.x+200*this.w+rock.s/2;
            }
            
            if(rock.x === this.x+200*this.w+rock.s/2){
                rock.left = false;
            }
        }
    }
    
    player.boomerang.collide(this.x, this.y, 200, 30);
};
Spike.prototype.display = function(p){
    if(p === undefined){
        p = true;
    }
    
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update(p);
    
    if(this.x+tx > -this.w*200*1.2 && this.x+tx < width){
        if(this.y+ty > 0 && this.y+ty < height+50*1.2){
            this.draw();
        }
    }
};

var Button = function(x, y){
    this.x = x;
    this.y = y;
    
    this.press = false;
    this.py = 0;
    
    this.land = false;
};
Button.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    stroke(38, 20, 0);
    fill(110, 57, 0);
    quad(40, 30, 60, 30, 55, 60, 45, 60);
    quad(140, 30, 160, 30, 155, 60, 145, 60);
    
    for(var i = 0; i < 30; i++){
        stroke(0, 100-i*3);
        line(45-i/11, 60-i, 55+i/11, 60-i);
        line(145-i/11, 60-i, 155+i/11, 60-i);
    }
    
    stroke(130, 98, 50);
    fill(219, 205, 123);
    rect(0, 5, 200, 25);
    rect(25, 5, 50, 25);
    rect(75, 5, 50, 25);
    rect(125, 5, 50, 25);
    
    stroke(130, 98, 50);
    fill(189, 176, 100);
    quad(0, 5, 1, -10, 199, -10, 200, 5);
    
    translate(0, -1);
    fill(219, 205, 123);
    rect(50, -17+this.py, 100, 15-this.py);
    arc(100, -2, 100, 10, 0, 180);
    
    fill(189, 176, 100);
    ellipse(100, -17+this.py, 100, 10);
    
    fill(219, 205, 123);
    quad(100, -19+this.py, 115, -17+this.py, 100, -15+this.py, 85, -17+this.py);
    
    popMatrix();
};
Button.prototype.update = function(){
    this.land = false;
    this.press = false;
    
    if(player.x > this.x-20 && player.x < this.x+220){
        if(player.y > this.y && player.py < this.y){
            player.y = this.y;
        }
        
        if(player.y === this.y){
            player.down = false;
            this.land = true;
        }
        
        if(player.y < this.y+155 && player.py > this.y+155){
            player.y = this.y+155;
        }
        
        if(player.y === this.y+155){
            player.up = false;
        }
    }
    
    if(player.y > this.y && player.y < this.y+155){
        if(player.x > this.x-20 && player.px < this.x-20){
            player.x = this.x-20;
        }
        
        if(player.x === this.x-20){
            player.right = false;
        }
        
        if(player.x < this.x+220 && player.px > this.x+220){
            player.x = this.x+220;
        }
        
        if(player.x === this.x+220){
            player.left = false;
        }
    }
    
    if(player.x > this.x+30 && player.x < this.x+170){
        if(player.y > this.y-15+this.py && player.py < this.y-15+this.py || player.y > this.y-15+this.py && player.y < this.y+50){
            player.y = this.y-15+this.py;
        }
        
        if(player.y === this.y-15+this.py){
            player.down = false;
            this.land = true;
            this.press = true;
            
            if(this.py < 15){
                player.y++;
            }
        }
    }
    
    for(var i = 0; i < rocks.length; i++){
        var rock = rocks[i];
        
        if(rock.x > this.x-rock.s*0.4 && rock.x < this.x+200+rock.s*0.4+10){
            if(rock.y > this.y && rock.py < this.y){
                rock.y = this.y;
            }
            
            if(rock.y === this.y){
                rock.down = false;
            }
            
            if(rock.x > this.x-50+rock.s/4 && rock.x < this.x+250-rock.s/4 && rock.y === this.y){
                this.press = true;
            }
        }
        
        if(rock.y > this.y && rock.y < this.y+35+rock.s*0.875){
            if(rock.x > this.x-rock.s/2 && rock.px < this.x-rock.s/2){
                rock.x = this.x-rock.s/2;
            }
            
            if(rock.x === this.x-rock.s/2){
                rock.right = false;
            }
            
            if(rock.x < this.x+200+rock.s/2 && rock.px > this.x+200+rock.s/2){
                rock.x = this.x+200+rock.s/2;
            }
            
            if(rock.x === this.x+200+rock.s/2){
                rock.left = false;
            }
        }
    }
    
    if(this.press){
        if(this.py < 15){
            this.py++;
        }
    }
    
    else if(this.py > 0){
        this.py--;
    }
    
    player.boomerang.collide(this.x, this.y, 200, 30);
};
Button.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update();
    
    if(this.x+tx > -350 && this.x+tx < width+150){
        if(this.y+ty > -50 && this.y+ty < height+350){
            this.draw();
        }
    }
    
    if(resetLevel){
        this.press = false;
        this.py = 0;
    }
};

var Door = function(x, y, d){
    this.x = x;
    this.y = y;
    this.d = d;
    
    if(!d){
        this.d = 1;
    }
    
    this.open = 0;
};
Door.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    scale(this.d, 1);
    
    strokeWeight(3);
    
    stroke(130);
    line(10, -200, 10, -90-(this.open-100)*0.95);
    
    stroke(140);
    line(5, -205, 5, -90-(this.open-100)*0.975);
    
    stroke(150);
    line(0, -210, 0, 10-this.open);
    
    if(this.open < 50){
        line(0, -150-this.open, 10, -100-(this.open+50)*0.95);
    }
    
    if(this.open < 100){
        line(0, -100-this.open, 10, -100-(this.open)*0.95);
    }
    
    line(0, -50-this.open, 10, -100-(this.open-50)*0.95);
    
    strokeWeight(1);
    
    noStroke();
    
    fill(130);
    triangle(
        9, -90-(this.open-100)*0.95,
        11, -90-(this.open-100)*0.95,
        10, 5-90-(this.open-100)*0.95
    );
    
    fill(140);
    triangle(
        4, -90-(this.open-100)*0.975,
        6, -90-(this.open-100)*0.975,
        5, 5-90-(this.open-100)*0.975
    );
    
    fill(150);
    triangle(-1, 10-this.open, 1, 10-this.open, 0, 15-this.open);
    
    popMatrix();
};
Door.prototype.update = function(){
    var left = this.x+constrain(this.d, -1, 0)*10;
    var right = this.x+constrain(this.d, 0, 1)*10;
    
    if(this.open > 0){
        if(this.open < 150){
            this.open += 5;
        }
    }
    
    else{
        if(player.y > this.y-300 && player.y < this.y+120){
            if(player.x === left-20 || player.x === right+20){
                if(player.keys > 0){
                    player.keys--;
                    this.open += 5;
                    addSparkle(this.x+this.d*5, this.y-50);
                }
            }
        }
    }
    
    if(player.y > this.y-200 && player.y < this.y+120-this.open){
        
        if(player.x > left-20 && player.px < left-20){
            player.x = left-20;
        }
        
        if(player.x === left-20){
            player.right = false;
        }
        
        if(player.x < right+20 && player.px > right+20){
            player.x = right+20;
        }
        
        if(player.x === right+20){
            player.left = false;
        }
    }
    
    for(var i = 0; i < rocks.length; i++){
        var rock = rocks[i];
        
        if(rock.y > this.y-200 && rock.y < this.y+rock.s*0.75-this.open){
            if(rock.x > left-rock.s/2 && rock.px < left-rock.s/2){
                rock.x = left-rock.s/2;
            }
            
            if(rock.x === left-rock.s/2){
                rock.right = false;
            }
            
            if(rock.x < right+rock.s/2 && rock.px > right+rock.s/2){
                rock.x = right+rock.s/2;
            }
            
            if(rock.x === right+rock.s/2){
                rock.left = false;
            }
        }
    }
    
    player.boomerang.collide(this.x, this.y-300, 0, 310-this.open);
};
Door.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = width/2-levels[player.curLevel].y;
    
    if(this.x+tx > -15 && this.x+tx < width+15){
        if(this.y+ty > -15 && this.y+ty < height+315){
            this.update();
            this.draw();
        }
    }
    
    if(resetLevel){
        this.open = 0;
    }
};

var TrapDoor = function(x, y){
    this.x = x;
    this.y = y;
    
    this.open = 0;
    
    this.land = false;
};
TrapDoor.prototype.draw = function(){
    var pattern = function(x, y){
        pushMatrix();
        translate(x, y);
        
        fill(0, 50);
        beginShape();
        
        vertex(0, -10);
        bezierVertex(20, -10, 20, -8, 40, -8);
        bezierVertex(50, -8, 50, -10, 60, -10);
        bezierVertex(70, -8, 90, -8, 100, -10);
        
        vertex(100, -4);
        bezierVertex(90, -4, 80, -6, 70, -6);
        bezierVertex(50, -6, 30, -6, 0, -4);
        
        vertex(0, -0);
        bezierVertex(20, -2, 30, -2, 40, -2);
        bezierVertex(45, 2, 55, 2, 60, -2);
        bezierVertex(60, -2, 80, -2, 100, 0);
        
        vertex(100, 4);
        bezierVertex(80, 2, 70, 2, 50, 4);
        bezierVertex(30, 2, 20, 2, 0, 4);
        
        vertex(0, 6);
        bezierVertex(30, 8, 70, 8, 100, 6);
        
        vertex(100, 10);
        bezierVertex(80, 8, 70, 8, 50, 10);
        bezierVertex(30, 8, 20, 8, 0, 10);
        
        endShape();
        
        ellipse(50, -2, 8, 3);
        
        arc(0, 0, 20, 20, 90, 270);
        
        popMatrix();
    };
    
    pushMatrix();
    translate(this.x, this.y);
    
    noStroke();
    
    fill(125, 79, 0);
    ellipse(0, 10, 20, 20);
    ellipse(200, 10, 20, 20);
    
    pushMatrix();
    translate(0, 10);
    rotate(this.open);
    
    fill(125, 79, 0);
    rect(0, -10, 100, 20);
    pattern(0, 0);
    
    popMatrix();
    
    pushMatrix();
    translate(200, 10);
    rotate(-this.open);
    
    fill(125, 79, 0);
    rect(-100, -10, 100, 20);
    
    scale(-1, 1);
    pattern(0, 0);
    
    popMatrix();
    
    popMatrix();
};
TrapDoor.prototype.update = function(p){
    this.land = false;
    
    if(p){
        if(this.open < 90){
            this.open += 10;
        }
    }
    
    else{
        if(this.open > 0){
            this.open -= 10;
        }
        
        if(player.x > this.x-20 && player.x < this.x+220){
            if(player.y > this.y && player.py < this.y){
                player.y = this.y;
            }
            
            if(player.y === this.y){
                player.down = false;
                this.land = true;
            }
            
            if(player.y < this.y+140 && player.py > this.y+140){
                player.y = this.y+140;
            }
            
            if(player.y === this.y+140){
                player.up = false;
            }
        }
        
        for(var i = 0; i < rocks.length; i++){
            var rock = rocks[i];
            
            if(rock.x > this.x-rock.s/4 && rock.x < this.x+200+rock.s/4){
                if(rock.y > this.y && rock.py < this.y){
                    rock.y = this.y;
                }
                
                if(rock.y === this.y){
                    rock.down = false;
                }
            }
        }
    }
};
TrapDoor.prototype.display = function(p){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = width/2-levels[player.curLevel].y;
    
    this.update(p);
    
    if(this.x+tx > -210 && this.x+tx < width+10){
        if(this.y+ty > -20 && this.y+ty < height+50){
            this.draw();
        }
    }
};

var Move = function(obj, x, y){
    this.obj = obj;
    
    this.posX = obj.x;
    this.posY = obj.y;
    
    this.deltaX = x;
    this.deltaY = y;
    
    this.angle = atan2(y, x);
    this.delta = sqrt(sq(x)+sq(y));
    
    this.dist = 0;
    this.speed = 0;
};
Move.prototype.draw = function(){
    this.obj.draw();
};
Move.prototype.update = function(p){
    if(this.delta >= 80){
        if(p){
            if(this.dist < this.delta-40){
                if(this.speed < 20){
                    this.speed += 4;
                }
            }
            
            else if(this.speed > 0){
                this.speed -= 4;
            }
        }
        
        else{
            if(this.dist > 40){
                if(this.speed > -20){
                    this.speed -= 4;
                }
            }
            
            else if(this.speed < 0){
                this.speed += 4;
            }
        }
    }
    
    else{
        if(p){
            if(this.dist < this.delta/2){
                this.speed += 4;
            }
            
            else if(this.speed > 0){
                this.speed -= 4;
            }
        }
        
        else{
            if(this.dist > this.delta/2){
                this.speed -= 4;
            }
            
            else if(this.speed < 0){
                this.speed += 4;
            }
        }
    }
    
    this.obj.x += round(this.speed*cos(this.angle));
    this.obj.y += round(this.speed*sin(this.angle));
    
    this.dist = sqrt(sq(this.obj.x-this.posX)+sq(this.obj.y-this.posY));
    
    if(this.obj.land){
        player.x += round(this.speed*cos(this.angle));
        player.y += round(this.speed*sin(this.angle));
    }
    
    if(resetLevel){
        this.obj.x = this.posX;
        this.obj.y = this.posY;
    }
    
    this.obj.update();
};
Move.prototype.display = function(p){
    this.update(p);
    this.draw();
};

var Wheel = function(x, y, r, s, speed){
    if(r === undefined){
        r = 0;
    }
    
    if(s === undefined){
        s = 200;
    }
    
    if(speed === undefined){
        speed = 2;
    }
    
    this.x = x;
    this.y = y;
    this.r = r;
    this.s = s;
    this.speed = speed;
};
Wheel.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    
    noStroke();
    fill(97, 73, 0);
    
    for(var i = 0; i < 360; i += 360/round(12*this.s/200)){
        pushMatrix();
        rotate(i);
        
        quad(90*this.s/200-5, -14, 90*this.s/200+20, -10, 90*this.s/200+20, 10, 90*this.s/200-5, 14);
        
        popMatrix();
    }
    
    scale(this.s/215);
    
    noStroke();
    
    fill(97, 73, 0);
    quad(0, -50, 50, 0, 0, 50, -50, 0);
    
    fill(110, 83, 0);
    rect(-80, -11, 160, 22);
    rect(-11, -80, 22, 160);
    
    beginShape();
    
    for(var i = 0; i < 360; i += 30){
        vertex(100*cos(i), 100*sin(i));
    }
    
    vertex(100, 0);
    
    for(; i > 0; i -= 30){
        vertex(75*cos(i), 75*sin(i));
    }
    
    vertex(75, 0);
    
    endShape();
    
    fill(150);
    quad(0, -10, 10, 0, 0, 10, -10, 0);
    
    popMatrix();
};
Wheel.prototype.update = function(){
    this.r += this.speed;
    this.r = (this.r+360)%360;
};
Wheel.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    this.update();
    
    if(this.x+tx > -this.s/2-30 && this.x+tx < width+this.s/2+30){
        if(this.y+ty > -this.s/2-30 && this.y+ty < height+this.s/2+30){
            this.draw();
        }
    }
};

var Leaves = function(x, y, r, s){
    // I only made this using OOP so that it would be easier to manipulate using the Move() function. I could have set it as one of the many drawPlantX()s
    
    this.x = x;
    this.y = y;
    this.r = r;
    this.s = s;
};
Leaves.prototype.update = function(){};
Leaves.prototype.draw = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -100*abs(this.s) && this.x+tx < width+100*abs(this.s)){
        if(this.y+ty > -200*abs(this.s) && this.y+ty < height+200*abs(this.s)){
        var leaf = function(x, y, r, s){
            pushMatrix();
            translate(x, y);
            rotate(r);
            scale(s);
            
            stroke(0, 80, 0, 100);
            beginShape();
            
            vertex(0, 0);
            bezierVertex(-15, 0, -35, -20, -35, -35);
            
            vertex(-25, -37);
            vertex(-36, -40);
            
            bezierVertex(-38, -50, -38, -60, -36, -70);
            
            vertex(-25, -72);
            vertex(-35, -75);
            
            bezierVertex(-35, -90, -10, -110, 0, -120);
            
            bezierVertex(10, -110, 35, -90, 35, -75);
            
            vertex(25, -72);
            vertex(36, -70);
            
            bezierVertex(38, -60, 38, -50, 36, -40);
            
            vertex(25, -37);
            vertex(35, -35);
            
            bezierVertex(35, -20, 15, 0, 0, 0);
            
            endShape();
            
            // line(0, -10, 0, -100);
            
            // line(-10, -20, -25, -25);
            // line(10, -20, 25, -25);
            
            // line(-10, -40, -30, -55);
            // line(10, -40, 30, -55);
            
            // line(-10, -65, -20, -85);
            // line(10, -65, 20, -85);
            
            popMatrix();
        };
        
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        scale(this.s, abs(this.s));
        
        fill(0, 90, 0);
        leaf(0, 0, 180, 1);
        
        // fill(0, 95, 0);
        fill(0, 110, 0);
        leaf(0, 0, 140, 0.9);
        
        fill(0, 100, 0);
        leaf(0, 0, 230, 0.9);
        
        // fill(0, 100, 0);
        fill(0, 90, 0);
        leaf(0, -5, 110, 0.7);
        
        fill(0, 110, 0);
        leaf(-5, -5, 250, 0.8);
        
        fill(0, 100, 0);
        leaf(0, -30, 200, 0.6);
        
        popMatrix();
        }
    }
};
    
var Boomerang = function(x, y){
    this.x = x;
    this.y = y;
    
    this.found = false;
    this.t = 0;
    
    this.message = true;
};
Boomerang.prototype.draw = function(){
    if(!this.found){
        player.boomerang.draw(this.x, this.y, 45);
    }
    
    else if(this.message){
        if(this.t < 255){
            this.t += 10;
        }
        
        myText("Congratulations, you found a\nboomerang! Press the spacebar\nto throw it. You can use it to\n      kill weak enemies.", this.x-180, this.y-100, 15, color(0, this.t));
    }
};
Boomerang.prototype.update = function(){
    if(resetLevel){
        this.message = false;
    }
    
    if(player.x > this.x-40 && player.x < this.x+40 && player.y > this.y-10 &&  player.y < this.y+130 && !this.found){
        this.found = true;
        player.boomerang.locked = false;
    }
    
    if(!player.boomerang.locked){
        this.found = true;
    }
};
Boomerang.prototype.display = function(){
    this.update();
    this.draw();
};

var Bird = function(x, y, r){
    this.r = r-90;
    
    this.directn = r > 0 ? 1 : -1;
    
    this.posX = x+62.5*this.directn;
    this.posY = y-125;
    
    this.x = this.posX;
    this.y = this.posY;
    
    this.headR = 0;
    this.bodyR = -40;
    
    this.fly = false;
    
    this.wingS = 0.6;
};
Bird.prototype.draw = function(){
    var wing = function(x, y, s){
        pushMatrix();
        translate(x, y);
        scale(1, s);
        
        fill(80);
        beginShape();
        
        vertex(0, 0);
        bezierVertex(-5, -7, -6, -13, 0, -20);
        bezierVertex(0, -25, -5, -40, -25, -55);
        bezierVertex(-20, -25, -30, -25, -25, 0);
        
        endShape();
        
        popMatrix();
    };
    
    pushMatrix();
    translate(this.x, this.y);
    scale(this.directn, 1);
    
    noStroke();
    
    // the head
    pushMatrix();
    rotate(this.headR);
    
    fill(204, 65, 0);
    ellipse(0, 0, 16, 16);
    
    fill(30);
    quad(8, -2, 6, 1, 8, 2, 15, 0);
    
    fill(0);
    ellipse(2, -2, 2, 2);
    
    popMatrix();
    
    // the body
    pushMatrix();
    rotate(this.bodyR+30);
    translate(-3, 3);
    
    fill(80);
    quad(-35, 30, -45, 50, -40, 45, -30, 30);
    
    fill(204, 65, 0);
    bezier(-40, 40, -10, -35, 35, 10, -40, 40);
    
    // the wing
    if(!this.fly){
        fill(80);
        bezier(-40, 30, -10, -30, 20, 15, -40, 30);
    }
    
    else{
        rotate(-30);
        
        wing(-9, 4, 1.2*sin(50*frameCount));
    }
    
    popMatrix();
    
    popMatrix();
    
    // the stick
    pushMatrix();
    translate(this.posX, this.posY);
    scale(this.directn*1.25, 1.25);
    
    noStroke();
    fill(125, 96, 0);
    beginShape();
    
    vertex(0, 25);
    vertex(-20, 30);
    vertex(-35, 40);
    vertex(-37, 37);
    vertex(-40, 39);
    vertex(-40, 45);
    vertex(-45, 60);
    vertex(-50, 65);
    vertex(-55, 90);
    vertex(-60, 100);
    
    vertex(-40, 100);
    vertex(-45, 90);
    vertex(-45, 80);
    vertex(-40, 65);
    vertex(-35, 50);
    vertex(-30, 45);
    vertex(-20, 35);
    
    endShape();
    
    popMatrix();
};
Bird.prototype.update = function(p){
    if(p && !this.fly){
        this.fly = true;    
    }
    
    if(this.fly){
        if(this.bodyR < this.r){
            this.bodyR += 10;
        }
        
        this.headR = this.r;
        
        this.x += 40*cos(this.r);
        this.y += 40*sin(this.r);
    }
};
Bird.prototype.display = function(p){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = width/2-levels[player.curLevel].y;
    
    this.update(p);
    this.draw();
};

var Tortoise = function(x, y, d){
    if(!d){
        d = 200;
    }
    
    this.posX = x;
    this.posY = y;
    
    this.x = x;
    this.y = y;
    
    this.directn = -1;
    
    this.d = d;
    
    this.spin = false;
    this.snap = false;
    
    this.l = 0;
    this.ls = -0.5;
    
    this.l1 = 0;
    this.l2 = -2;
    
    this.frozen = false;
};
Tortoise.prototype.draw = function(){
    noStroke();
    
    pushMatrix();
    translate(this.x, this.y);
    scale(1.5);
    translate(-this.x, -this.y);
    
    freezeFill(0, 138, 37, 255, this.frozen);
    ellipse(this.x+35*this.directn, this.y-20, 15, 15);
    
    pushMatrix();
    translate(this.x, this.y);
    scale(this.directn, 1);
    
    // front left leg
    freezeFill(0, 102, 54, 255, this.frozen);
    beginShape();
    vertex(15, -15);
    bezierVertex(15, -10, 20-this.l/2, -5, 20-this.l, this.l2);
    vertex(10-this.l, this.l2);
    bezierVertex(10-this.l/2, -5, 5, -10, 5, -15);
    endShape();
    
    // back left leg
    beginShape();
    vertex(-15, -15);
    bezierVertex(-13, -10, -22+this.l/2, -5, -20+this.l, this.l1);
    vertex(-10+this.l, this.l1);
    bezierVertex(-12+this.l/2, -5, -5, -10, -5, -15);
    endShape();
    
    freezeFill(0, 138, 37, 255, this.frozen);
    arc(38, -20, 9, 18, 0, 70);
    
    // neck
    beginShape();
    vertex(30, -25);
    bezierVertex(20, -15, 15, -20, 10, -20);
    vertex(10, -10);
    bezierVertex(15, -10, 20, -5, 32, -15);
    endShape();
    
    // tail
    beginShape();
    vertex(-15, -20);
    bezierVertex(-25, -10, -30, -10, -35, -12);
    bezierVertex(-30, -5, -15, -5, -15, -15);
    endShape();
    
    // front right leg
    beginShape();
    vertex(15, -15);
    bezierVertex(15, -10, 20+this.l/2, -5, 20+this.l, this.l1);
    vertex(10+this.l, this.l1);
    bezierVertex(10+this.l/2, -5, 5, -10, 5, -15);
    endShape();
    
    // back right leg
    beginShape();
    vertex(-15, -15);
    bezierVertex(-13, -10, -22-this.l/2, -5, -20-this.l, this.l2);
    vertex(-10-this.l, this.l2);
    bezierVertex(-12-this.l/2, -5, -5, -10, -5, -15);
    endShape();
    
    freezeFill(0, 0, 0, 255, this.frozen);
    ellipse(38, -22, 3, 2);
    
    popMatrix();
    
    freezeFill(148, 104, 0, 255, this.frozen);
    arc(this.x, this.y-26, 56, 40, 45, 136);
    arc(this.x, this.y-15, 40, 40, 171, 370);
    triangle(this.x, this.y-16, this.x-20, this.y-12, this.x+20, this.y-12);
    
    popMatrix();
};
Tortoise.prototype.update = function(){
    if(freeze.rad > 300){
        this.frozen = true;
    }
    
    if(freeze.timer <= 0){
        this.frozen = false;
    }
    
    if(!this.frozen){
        this.l += this.ls;
        if(this.l <= -8 || this.l >= 5){
            this.ls *= -1;
        }
        
        if(this.ls > 0){
            if(this.l1 > -2){
                this.l1--;
                this.l2++;
            }
        }
        
        else if(this.l1 < 0){
            this.l1++;
            this.l2--;
        }
    }
    
    if(!this.frozen){
        if(this.spin === 0){
            this.x += this.directn;
            if(abs(this.x-this.posX) >= this.d){
                this.spin = -this.directn;
            }
        }
        
        else{
            this.directn += this.spin*0.33;
            
            if(abs(this.directn) >= 1){
                this.directn /= abs(this.directn);
                this.spin = 0;
            }
        }
    }
    
    if(player.x > this.x-30 && player.x < this.x+30){
        if(player.y > this.y-50 && player.py < this.y-50){
            player.y = this.y-50;
        }
        
        if(player.y === this.y-50){
            player.down = false;
            
            if(!this.frozen){
                player.x += this.directn;
            }
        }
    }
    
    if(!this.frozen){
        if(player.x > this.x-70 && player.x < this.x+70){
            if(player.y > this.y-30 && player.y < this.y+120){
                if(!player.flash){
                    player.flash = 10;
                    player.hearts--;
                }
            }
        }
    }
};
Tortoise.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = width/2-levels[player.curLevel].y;
    
    if(this.posX+tx > -60-this.d && this.posX+tx < width+60+this.d){
        if(this.posY+ty > 0 && this.posY+ty < height+100){
            this.update();
            this.draw();
        }
    }
    
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        this.directn = -1;
    }
};

var Owl = function(x, y, obj){
    this.x = x;
    this.y = y;
    
    this.px = x;
    this.py = y;
    
    this.posX = x;
    this.posY = y;
    
    if(!obj){
        obj = {
            dist: 0,
            directn: "horz"
        };
    }
    
    this.dist = obj.dist;
    this.directn = obj.directn;
    
    if(this.dist === undefined){
        this.dist = 0;
    }
    
    this.s = 2*this.dist/abs(this.dist);
    
    this.wingW = 1;
    this.wingR = -15;
    this.wingS = -1;
    
    this.dead = false;
    this.t = 255;
    
    this.frozen = false;
    
    this.dust = [];
    for(var i = 0; i < 15; i++){
        var r = floor(random(0, 360));
        var d = floor(random(0, 20));
        
        this.dust.push({
            x: d*cos(r),
            y: d*sin(r),
            r: r,
            s: 0,
            
            sSpeed: round(random(2, 5)),
            t: 255,
            
            on: false
        });
    }
};
Owl.prototype.draw = function(){
    if(freeze.rad > 300){
        this.frozen = true;
    }
    
    if(freeze.timer <= 0){
        this.frozen = false;
    }
    
    var t = this.t;
    var that = this;
    
    var wing = function(x, y, w, h, r){
        pushMatrix();
        translate(x, y);
        scale(w, h);
        rotate(r);
        
        noStroke();
        
        freezeFill(201, 168, 135, t, that.frozen);
        beginShape();
        
        vertex(0, 0);
        bezierVertex(-5, 0, -5, 0, -10, 3);
        vertex(-30, -10);
        bezierVertex(-40, -10, -60, -10, -80, 10);
        bezierVertex(-40, 25, -10, 15, 0, 10);
        
        endShape();
        
        strokeWeight(3);
        freezeStroke(179, 135, 91, t, that.frozen);
        noFill();
        
        beginShape();
        
        vertex(0, 0);
        bezierVertex(-5, 0, -5, 0, -10, 3);
        vertex(-30, -10);
        bezierVertex(-40, -10, -60, -10, -80, 10);
        
        endShape();
        
        strokeWeight(1);
        noStroke();
        
        popMatrix();
    };
    
    var detX = 0, detY = 0;
    if(this.dist !== 0 && !this.dead){
        if(this.directn === "horz"){
            detX = this.s;
        }
        
        else{
            detY = this.s;
        }
    }
    
    pushMatrix();
    translate(this.x, this.y+this.wingR/20);
    
    wing(-10, 15, this.wingW, 1, this.wingR);
    wing(10, 15, -this.wingW, 1, this.wingR);
    
    
    freezeFill(173, 124, 73, this.t, this.frozen);
    arc(0, 10, 32, 22, 180, 360);
    arc(0, 9, 32, 25, 0, 180);
    bezier(-10, 15, -40, 50, 40, 50, 10, 15);
    
    freezeStroke(255, 170, 0, this.t, this.frozen);
    strokeWeight(3);
    
    line(-11, 37, -12, 41);
    line(-8, 38, -9, 43);
    line(-5, 38, -6, 43);
    
    line(11, 37, 12, 41);
    line(8, 38, 9, 43);
    line(5, 38, 6, 43);
    
    strokeWeight(1);
    noStroke();
    
    translate(detX/2, detY/2);
    
    freezeFill(200, 200, 0, this.t, this.frozen);
    ellipse(-6, 8, 7, 7);
    ellipse(6, 8, 7, 7);
    
    freezeFill(0, 0, 0, this.t, this.frozen);
    ellipse(-6+detX/2, 8+detY/2, 3, 3);
    ellipse(6+detX/2, 8+detY/2, 3, 3);
    
    freezeFill(255, 170, 0, this.t, this.frozen);
    arc(-3, 8, 12, 15, 0, 60);
    arc(3, 8, 12, 15, 120, 180);
    
    freezeFill(112, 71, 0, this.t, this.frozen);
    beginShape();
    
    vertex(-18, 0);
    bezierVertex(-10, 0, -5, 0, 0, 4);
    bezierVertex(5, 0, 10, 0, 18, 0);
    bezierVertex(10, 2, 5, 4, 0, 10);
    bezierVertex(-5, 4, -10, 2, -18, 0);
    
    endShape();
    
    popMatrix();
    
    if(!this.dead && !this.frozen){
        this.wingR += this.wingS*10;
        if(this.wingR >= 40 || this.wingR <= -30){
            this.wingS *= -1;
        }
        
        if(this.wingS < 0){
            if(this.wingW < 1){
                this.wingW += 0.2;
            }
        }
        
        else if(this.wingS > 0){
            if(this.wingW > 0.5){
                this.wingW -= 0.2;
            }
        }
    }
};
Owl.prototype.update = function(){
    this.px = this.x;
    this.py = this.y;
    
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        this.dead = false;
        
        this.s = 2*this.dist/abs(this.dist);
        this.t = 255;
    
        this.wingW = 1;
        this.wingR = -15;
        this.wingS = -1;
    }
    
    if(!this.dead){
        if(this.directn === "horz" && !this.frozen){
            this.x += this.s;
            if(abs(this.x-this.posX) >= abs(this.dist) || abs(this.x-this.posX) <= 0){
                this.s *= -1;
            }
        }
        
        else if(this.directn === "vert" && !this.frozen){
            this.y += this.s;
            if(abs(this.y-this.posY) >= abs(this.dist) || abs(this.y-this.posY) <= 0){
                this.s *= -1;
            }
        }
        
        if(player.x > this.x-40 && player.x < this.x+40){
            if(player.y >= this.y && player.py < this.py && player.down){
                player.y = this.y;
                player.speed.y = -25;
                // player.jumps++;
                this.dead = true;
                this.s = -12;
            }
            
            else if(!this.frozen && player.y > this.y && player.y+player.crouch < this.y+160){
                if(!player.flash){
                    player.flash = 10;
                    player.hearts--;
                }
            }
        }
        
        if(dist(player.boomerang.x, player.boomerang.y, this.x, this.y+20) < 30 && player.boomerang.throw && !player.boomerang.fall){
            this.s = -12;
            this.dead = true;
        }
    }
    
    else{
        if(this.t > 0){
            this.s += 2;
            this.y += this.s;
            this.t -= 15;
        }
        
        if(!delag){
            for(var i = 0; i < this.dust.length; i++){
                var dust = this.dust[i];
                
                if(!dust.on){
                    dust.x += this.x;
                    dust.y += this.y+20;
                    dust.on = true;
                }
                
                if(dust.t > 0){
                    dust.x += 2*cos(dust.r);
                    dust.y += 2*sin(dust.r);
                    
                    dust.t -= 15;
                    dust.s += dust.sSpeed;
                    
                    noStroke();
                    fill(150, dust.t);
                    ellipse(dust.x, dust.y, dust.s, dust.s);
                }
            }
        }
    }
};
Owl.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = width/2-levels[player.curLevel].y;
    
    this.update();
    
    var d = this.dist;
    if(!d){
        d = 0;
    }
    
    if(this.x+tx > -100-abs(d) && this.x+tx < width+100+abs(d)){
        if(this.y+ty > -70-abs(d) && this.y+ty < height+40+abs(d)){
            this.draw();
        }
    }
};

var Dragonfly = function(x, y, speed){
    this.posX = x;
    this.posY = y;
    
    this.x = x;
    this.y = y;
    
    this.speed = speed;
    
    if(speed === undefined){
        this.speed = 3;
    }
    
    this.ty = 0;
    this.s = 1;
    
    this.directn = -1;
    this.dead = false;
    this.t = 255;
    
    this.frozen = false;
    
    this.dust = [];
    this.initDust = function(){
        for(var i = 0; i < 15; i++){
            var r = floor(random(0, 360));
            var d = floor(random(0, 20));
            
            this.dust[i] = {
                x: d*cos(r),
                y: d*sin(r),
                r: r,
                s: 0,
                
                sSpeed: round(random(2, 5)),
                t: 255,
                
                on: false
            };
        }
    };
    
    this.initDust();
};
Dragonfly.prototype.draw = function(){
    if(freeze.rad > 300){
        this.frozen = true;
    }
    
    if(freeze.timer <= 0){
        this.frozen = false;
    }
    
    var t = this.t;
    var that = this;
    
    var wing = function(x, y, r, s){
        pushMatrix();
        translate(x, y);
        rotate(r);
        scale(s, abs(s));
        
        noStroke();
        freezeFill(255, 255, 255, 50*t/255, that.frozen);
        beginShape();
        
        vertex(0, 0);
        bezierVertex(5, -25, 5, -50, 0, -75);
        bezierVertex(-5, -90, 10, -95, 15, -80);
        bezierVertex(20, -50, 10, -25, 5, 0);
        
        endShape();
        
        popMatrix();
    };
    
    pushMatrix();
    translate(this.x, this.y+this.ty);
    scale(0.75);
    scale(-this.directn, 1);
    
    if(frameCount%2 === 0 && !this.dead && !this.frozen){
        wing(10, 0, -50, -1);
        wing(13, 3, -70, -0.9);
        wing(16, 6, -90, -0.8);
    }
    
    if(frameCount%2 === 1 || this.dead || this.frozen){
        wing(10, 0, -60, -1);
        wing(13, 3, -80, -0.9);
        wing(16, 6, -100, -0.8);
    }
    
    noStroke();
    freezeFill(50, 0, 0, this.t, this.frozen);
    ellipse(-6, -4, 9, 12);
    
    strokeWeight(8);
    freezeStroke(0, 133, 194, this.t, this.frozen);
    noFill();
    
    bezier(0, -6, 40, 20, 40, 50, 40, 60);
    
    strokeWeight(1);
    noStroke();
    
    freezeFill(0, 138, 16, this.t, this.frozen);
    ellipse(10, 5, 15, 10);
    
    freezeFill(0, 133, 194, this.t, this.frozen);
    ellipse(0, 0, 20, 20);
    
    freezeFill(50, 50, 50, this.t, this.frozen);
    ellipse(3, -4, 9, 12);
    
    if(frameCount%2 === 0 && !this.dead && !this.frozen){
        wing(10, 0, 50, 1);
        wing(13, 3, 70, 0.9);
        wing(16, 6, 90, 0.8);
    }
    
    if(frameCount%2 === 1 || this.dead || this.frozen){
        wing(10, 0, 60, 1);
        wing(13, 3, 80, 0.9);
        wing(16, 6, 100, 0.8);
    }
    
    popMatrix();
    
    if(!this.dead && !this.frozen){
        this.ty += this.s;
        if(this.ty >= 10 || this.ty <= -10){
            this.s *= -1;
        }
    }
};
Dragonfly.prototype.update = function(){
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        this.dead = false;
        
        this.ty = 0;
        this.s = 1;
        this.directn = -1;
        this.t = 255;
        
        this.initDust();
    }
    
    if(!this.dead){
        if(!this.frozen){
            var opp = this.y-player.y+60;
            var adj = this.x-player.x;
            var angle = atan2(opp, adj);
            
            if(player.x > this.x){
                this.directn = 1;
            }
            
            if(player.x < this.x){
                this.directn = -1;
            }
            
            if(abs(this.x-player.x) < 5){
                this.x = player.x;
            }
            
            else{
                this.x -= this.speed*cos(angle);
            }
            
            if(abs(this.y-player.y+60) < 5){
                this.y = player.y-60;
            }
            
            else{
                this.y -= this.speed*sin(angle);
            }
            
            if(this.x > player.x-40+player.crouch && this.x < player.x+40){
                if(this.y > player.y-150 && this.y < player.y+20){
                    if(!player.flash){
                        player.flash = 10;
                        player.hearts--;
                    }
                }
            }
        }
        
        if(dist(player.boomerang.x, player.boomerang.y, this.x, this.y) <= 30 && player.boomerang.throw && !player.boomerang.fall){
            this.dead = true;
            this.s = -12;
        }
    }
    
    else{
        if(this.t > 0){
            this.s += 2;
            this.y += this.s;
            this.t -= 15;
        }
        
        if(!this.delag){
            for(var i = 0; i < this.dust.length; i++){
                var dust = this.dust[i];
                
                if(!dust.on){
                    dust.x += this.x;
                    dust.y += this.y+20;
                    dust.on = true;
                }
                
                if(dust.t > 0){
                    dust.x += 2*cos(dust.r);
                    dust.y += 2*sin(dust.r);
                    
                    dust.t -= 15;
                    dust.s += dust.sSpeed;
                    
                    noStroke();
                    fill(150, dust.t);
                    ellipse(dust.x, dust.y, dust.s, dust.s);
                }
            }
        }
    }
};
Dragonfly.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -150 && this.x+tx < width+150 && this.y+ty > -150 && this.y+ty < height+150){
        if(this.x+tx > -50 && this.x+tx < width+50){
            this.update();
        }
        
        this.draw();
    }
    
    if(/*this.x+tx < -500 || this.x+tx > width+500 || this.y+ty < -500 || this.y+ty > height+500 || */resetLevel){
        if(!this.dead || resetLevel){
            this.x = this.posX;
            this.y = this.posY;
            
            this.ty = 0;
            this.s = 1;
            
            this.directn = -1;
            
            this.t = 255;
            
            this.dead = false;
            
            this.initDust();
        }
    }
};

var Turtle = function(x, y, d){
    if(d === undefined){
        d = 200;
    }
    
    this.posX = x;
    this.posY = y;
    
    this.x = x;
    this.y = y;
    
    this.directn = -1;
    
    this.d = d;
    
    this.flipperR = 0;
    this.flipperH = 1;
    this.flipperS = 0.5;
    
    this.spin = false;
    this.snap = false;
    
    this.frozen = false;
};
Turtle.prototype.draw = function(){
    if(freeze.rad > 300){
        this.frozen = true;
    }
    
    if(freeze.timer <= 0){
        this.frozen = false;
    }
    
    var flipper = function(x, y, r, s){
        pushMatrix();
        translate(x, y);
        rotate(r);
        scale(1, s);
        
        beginShape();
        vertex(0, 0);
        bezierVertex(0, 4, -5, 17, -25, 27);
        bezierVertex(-15, 17, -10, 7, -10, 0);
        bezierVertex(-10, -5, -10, -10, 0, -10);
        endShape();
        
        popMatrix();
    };
    
    noStroke();
    
    pushMatrix();
    translate(this.x, this.y);
    scale(1.5);
    translate(-this.x, -this.y);
    
    freezeFill(60, 163, 0, 255, this.frozen);
    ellipse(this.x+35*this.directn, this.y-20, 15, 15);
    
    pushMatrix();
    translate(this.x, this.y);
    scale(this.directn, 1);
    
    // front left flipper
    freezeFill(0, 102, 54, 255, this.frozen);
    flipper(18, -12, this.flipperR-20, this.flipperH*0.8);
    
    // back left flipper
    beginShape();
    vertex(-17, -12);
    bezierVertex(-17, -5, -15, -5, -20-this.flipperR/3, 3);
    bezierVertex(-12, 0, -10, -3, -5, -12);
    endShape();
    
    freezeFill(60, 163, 0, 255, this.frozen);
    arc(38, -20, 9, 18, 0, 70);
    
    // neck
    beginShape();
    vertex(30, -25);
    bezierVertex(20, -15, 15, -20, 10, -20);
    vertex(10, -10);
    bezierVertex(15, -10, 20, -5, 32, -15);
    endShape();
    
    // tail
    beginShape();
    vertex(-15, -20);
    bezierVertex(-25, -10, -30, -10, -35, -12);
    bezierVertex(-30, -5, -15, -5, -15, -15);
    endShape();
    
    // front right flipper
    flipper(15, -12, this.flipperR, this.flipperH);
    
    // back right flipper
    beginShape();
    vertex(-20, -12);
    bezierVertex(-20, -5, -20, -5, -25-this.flipperR/3, 0);
    bezierVertex(-20, 0, -15, -5, -5, -12);
    endShape();
    
    freezeFill(0, 0, 0, 255, this.frozen);
    ellipse(38, -22, 3, 2);
    
    popMatrix();
    
    freezeFill(148, 104, 0, 255, this.frozen);
    arc(this.x, this.y-26, 56, 40, 45, 136);
    // arc(this.x, this.y-15, 40, 30, 171, 370);
    bezier(this.x-20, this.y-12, this.x-20+this.directn*5, this.y-30, this.x+15+this.directn*5, this.y-40, this.x+20, this.y-12);
    triangle(this.x, this.y-16, this.x-20, this.y-12, this.x+20, this.y-12);
    
    popMatrix();
    
    if(!this.frozen){
        this.flipperR += this.flipperS;
        if(this.flipperR >= 10 || this.flipperR <= 0){
            this.flipperS *= -1;
        }
    }
};
Turtle.prototype.update = function(){
    if(!this.frozen){
        if(this.d > 0){
            if(this.spin === 0){
                this.x += this.directn*3;
                if(abs(this.x-this.posX) >= this.d){
                    this.spin = -this.directn;
                }
            }
            
            else{
                this.directn += this.spin*0.33;
                
                if(abs(this.directn) >= 1){
                    this.directn /= abs(this.directn);
                    this.spin = 0;
                }
            }
        }
    }
    
    if(player.x > this.x-50 && player.x < this.x+50){
        if(player.y > this.y-40 && player.py < this.y-40){
            player.y = this.y-40;
        }
        
        if(player.y === this.y-40){
            player.down = false;
            
            if(!this.frozen){
                player.x += 3*this.directn;
            }
            
        }
        
        if(!this.frozen && player.y > this.y-40 && player.y < this.y+120){
            if(!player.flash){
                player.flash = 10;
                player.hearts--;
            }
        }
    }
};
Turtle.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.y+ty > -50 && this.y+ty < height+50){
        if(this.x+tx > -60-this.d && this.x+tx < width+60+this.d){
            this.update();
            
            if(this.x+tx > -60 && this.x+tx < width+60){
                this.draw();
            }
        }
    }
};

var Croc = function(x, y, s){
    this.x = x;
    this.y = y;
    this.s = s;
    
    if(!s){
        this.s = 1;
    }
    
    this.timer = 0;
    
    this.open = 0;
    this.openS = 8;
};
Croc.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    scale(this.s, abs(this.s));
    
    noStroke();
    
    fill(95, 112, 0);
    beginShape();
    
    vertex(0, 5);
    bezierVertex(10, -5, 20, -10, 30, -10);
    bezierVertex(35, -10, 37, -5, 40, 0);
    bezierVertex(55, 5, 70, 5, 90, 5);
    bezierVertex(95, 15, 20, 10, 20, 30);
    
    endShape();
    
    pushMatrix();
    translate(37, -5);
    rotate(-this.open);
    translate(-37, 5);
    
    fill(179, 154, 124);
    ellipse(80, 4, 3, 10);
    ellipse(60, 5, 3, 10);
    ellipse(50, 5, 3, 10);
    
    fill(95, 112, 0);
    beginShape();
    
    vertex(37, -5);
    bezierVertex(60, 0, 70, 0, 90, -5);
    bezierVertex(95, -10, 100, 0, 90, 5);
    bezierVertex(80, 7, 70, 7, 60, 5);
    bezierVertex(50, 3, 40, 3, 30, 5);
    
    endShape();
    
    fill(50);
    ellipse(92, -2, 2, 2);
    
    popMatrix();
    
    fill(95, 112, 0);
    beginShape();
    
    vertex(1, 4);
    bezierVertex(-30, 40, -50, 100, -50, 120);
    bezierVertex(-30, 100, 10, 80, 20, 29);
    
    endShape();
    
    fill(179, 154, 124);
    arc(55, 4, 2.5, 8, 180, 360);
    arc(77, 7, 2.5, 8, 180, 360);
    
    fill(200, 200, 80);
    bezier(34, -3, 20, -1, 24, -13, 34, -3);
    
    fill(50);
    ellipse(29, -5, 2, 2);
    
    popMatrix();
};
Croc.prototype.update = function(){
    var start = constrain(this.s*120, -200, 0);
    var end = constrain(this.s*120, 0, 200);
    
    if(player.x > this.x+start && player.x < this.x+end){
        if(player.y > this.y && player.py < this.y){
            player.y = this.y;
        }
        
        if(player.y === this.y){
            player.down = false;
            
            if(this.timer < 10){
                this.timer++;
            }
            
            else{
                if(!player.flash){
                    player.flash = 10;
                    player.hearts--;
                    
                    player.down = true;
                    player.speed.y = -25;
                    
                    this.open += 10;
                }
            }
        }
    }
    
    if(this.open > 0){
        this.open += this.openS;
        if(this.open >= 50){
            this.openS = -12;
        }
        
        if(this.open <= 0){
            this.open = 0;
            this.openS = 8;
            this.timer = 0;
        }
    }
    
    if(player.down){
        this.timer = 0;
    }
};
Croc.prototype.display = function(){
    this.update();
    this.draw();
};

var Hummingbird = function(x, y){
    this.x = x;
    this.y = y;
    
    this.posX = x;
    this.posY = y;
    
    this.r = 0;
    
    this.t = 255;
    
    this.action = "fly";
    
    this.timer = 80;
    
    this.directn = -1;
    
    this.speed = {
        x: 0,
        y: 0
    };
    
    this.dist = 0;
    
    this.wingR = 30;
    this.wingS = 30;
    
    this.dead = false;
    
    this.ty = 0;
    this.tys = -12;
    
    this.frozen = false;
    
    this.dust = [];
    this.initDust = function(){
        for(var i = 0; i < 15; i++){
            var r = floor(random(0, 360));
            var d = floor(random(0, 20));
            
            this.dust[i] = {
                x: d*cos(r),
                y: d*sin(r),
                r: r,
                s: 0,
                
                sSpeed: round(random(2, 5)),
                t: 255,
                
                on: false
            };
        }
    };
    
    this.initDust();
};
Hummingbird.prototype.draw = function(){
    if(freeze.rad > 300){
        this.frozen = true;
    }
    
    if(freeze.timer <= 0){
        this.frozen = false;
    }
    
    pushMatrix();
    translate(this.x, this.y+this.ty);
    rotate(this.r);
    scale(1, -this.directn);
    scale(0.5);
    
    noStroke();
    
    freezeFill(0, 135, 36, this.t, this.frozen);
    beginShape();
    
    vertex(-10, -20);
    bezierVertex(10, -20, 40, 25, 40, 30);
    bezierVertex(45, 40, 55, 50, 65, 55);
    bezierVertex(65, 60, 65, 65, 55, 70);
    bezierVertex(40, 50, 40, 50, 25, 40);
    bezierVertex(-15, 20, -25, 10, -30, 0);
    bezierVertex(-30, -5, -30, -15, -40, -20);
    vertex(-40, -25);
    bezierVertex(-40, -25, -35, -27, -35, -30);
    bezierVertex(-25, -40, -5, -35, 0, -15);
    
    endShape();
    
    freezeFill(20, 20, 20, this.t, this.frozen);
    quad(-40, -20, -100, -22, -40, -25, -35, -22);
    
    freezeFill(255, 50, 0, this.t, this.frozen);
    ellipse(-25, -25, 7, 7);
    
    freezeFill(0, 0, 0, this.t, this.frozen);
    ellipse(-25, -25, 4, 4);
    
    freezeFill(220, 220, 220, this.t, this.frozen);
    beginShape();
    
    vertex(-30, 0);
    bezierVertex(-30, -5, -30, -15, -40, -20);
    bezierVertex(-30, -20, -20, -15, -15, -5);
    bezierVertex(-15, 0, -20, 5, -30, 0);
    
    endShape();
    
    rotate(this.wingR);
    
    freezeFill(14, 112, 40, 100*this.t/255, this.frozen);
    bezier(0, -100, -50, 50, 50, 50, 0, -100);
    
    rotate(-this.wingS);
    
    bezier(0, -100, -50, 50, 50, 50, 0, -100);
    
    popMatrix();
    
    if(!this.dead && !this.frozen){
        this.wingR += this.wingS;
        if(this.wingR <= 30 || this.wingR >= 90){
            this.wingS *= -1;
        }
    }
};
Hummingbird.prototype.update = function(){
    if(!this.dead){
        if(!this.frozen){
            if(this.action === "fly"){
                this.speed.y = 0;
                
                if(this.speed.x === 0){
                    this.speed.x = -5;
                    this.r = 0;
                }
                
                if(this.x >= this.posX+200 || this.x <= this.posX-200){
                    this.speed.x *= -1;
                    this.r = this.speed.x/abs(this.speed.x)*90+90;
                }
                
                this.timer++;
                
                if(this.timer >= 120){
                    this.action = "hover";
                    this.timer = 0;
                }
            }
            
            else if(this.action === "hover"){
                this.speed.x = 0;
                this.speed.y = 0;
                
                if(player.x > this.x){
                    this.r = 180;
                }
                
                else{
                    this.r = 0;
                }
                
                this.timer++;
                
                if(this.timer >= 18){
                    this.action = "dive";
                    this.r = atan2(this.y-player.y+120, this.x-player.x);
                    this.dist = dist(this.x, this.y, player.x, player.y-60);
                }
            }
            
            else if(this.action === "dive"){
                this.speed.x = round(-50*cos(this.r));
                this.speed.y = round(-50*sin(this.r));
                
                if(dist(this.x, this.y, this.posX, this.posY) > this.dist){
                    this.action = "back";
                }
            }
            
            else if(this.action === "back"){
                if(this.x < this.posX){
                    if(this.speed.x < 5){
                        this.speed.x += 5;
                        this.r = 180;
                    }
                }
                
                else if(this.x > this.posX){
                    if(this.speed.x > -5){
                        this.speed.x -= 5;
                        this.r = 0;
                    }
                }
                
                if(abs(this.x-this.posX) < 10){
                    this.x = this.posX;
                    this.speed.x = 0;
                }
                
                if(this.y < this.posY){
                    if(this.speed.y < 10){
                        this.speed.y += 5;
                    }
                }
                
                else if(this.y > this.posY){
                    if(this.speed.y > -10){
                        this.speed.y -= 5;
                    }
                }
                
                if(abs(this.y-this.posY) < 10){
                    this.y = this.posY;
                    this.speed.y = 0;
                }
                
                if(this.x === this.posX && this.y === this.posY){
                    this.action = "fly";
                    this.timer = 0;
                }
            }
            
            this.x += this.speed.x;
            this.y += this.speed.y;
            
        }
        
        this.r = (this.r+360)%360;
        if(this.r > 90 && this.r < 270){
            this.directn = 1;
        }
        
        else{
            this.directn = -1;
        }
        
        if(player.x > this.x-40 && player.x < this.x+40 && player.y >= this.y-30 && player.py < this.y-30){
            player.y = this.y-30;
            player.speed.y = -25;
            this.dead = true;
        }
        
        else if(player.x > this.x-60 && player.x < this.x+60 && player.y > this.y-30+player.crouch && player.y < this.y+150 && player.flash === 0 && !this.frozen){
            player.flash = 10;
            player.hearts--;
        }
        
        if(dist(player.boomerang.x, player.boomerang.y, this.x, this.y) < 60 && player.boomerang.throw && !player.boomerang.fall){
            this.dead = true;
        }
    }
    
    else{
        if(this.t > 0){
            this.t -= 15;
            this.ty += this.tys;
            this.tys += 2;
        }
        
        if(!this.delag){
            for(var i = 0; i < this.dust.length; i++){
                var dust = this.dust[i];
                
                if(!dust.on){
                    dust.x += this.x;
                    dust.y += this.y+20;
                    dust.on = true;
                }
                
                if(dust.t > 0){
                    dust.x += 2*cos(dust.r);
                    dust.y += 2*sin(dust.r);
                    
                    dust.t -= 15;
                    dust.s += dust.sSpeed;
                    
                    noStroke();
                    fill(150, dust.t);
                    ellipse(dust.x, dust.y, dust.s, dust.s);
                }
            }
        }
        
        if(resetLevel){
            this.dead = false;
            
            this.x = this.posX;
            this.y = this.posY;
            
            this.r = 0;
            
            this.t = 255;
            
            this.action = "fly";
            
            this.timer = 80;
            
            this.directn = -1;
            
            this.speed = {
                x: 0,
                y: 0
            };
            
            this.dist = 0;
            
            this.wingR = 30;
            this.wingS = 30;
            
            this.dead = false;
            
            this.ty = 0;
            this.tys = -12;
            
            this.frozen = false;
            
            this.initDust();
        }
    }
};
Hummingbird.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -50 && this.x+tx < width+50 && this.y+ty > -50 && this.y+ty < height+100 || this.x !== this.posX || this.y !== this.posY || this.action !== "fly"){
        this.update();
        this.draw();
    }
    
    else if(!this.dead){
        this.x = this.posX;
        this.y = this.posY;
        
        this.r = 0;
        
        this.action = "fly";
        
        this.timer = 80;
        
        this.speed = {x: 0, y: 0};
        
        this.dist = 0;
        
        this.t = 255;
        this.dead = false;
        this.initDust();
        
        this.ty = 0;
        this.tys = -12;
    }
    
    if(resetLevel){
        this.x = this.posX;
        this.y = this.posY;
        
        this.r = 0;
        
        this.action = "fly";
        
        this.timer = 80;
        
        this.speed = {x: 0, y: 0};
        
        this.dist = 0;
        
        this.t = 255;
        this.dead = false;
        this.initDust();
        
        this.ty = 0;
        this.tys = -12;
    }
};

var Snail = function(x, y, r){
    this.x = x;
    this.y = y;
    
    this.r = r ? r*90 : 0;
    
    this.hide = false;
    
    this.timer = 0;
    
    this.pod = 120;
    this.shell = 0;
    this.shellSpeed = 0;
    
    this.frozen = false;
};
Snail.prototype.draw = function(){
    if(freeze.rad > 300){
        this.frozen = true;
    }
    
    if(freeze.timer <= 0){
        this.frozen = false;
    }
    
    pushMatrix();
    translate(this.x, this.y);
    rotate(this.r);
    
    if(this.r === 270){
        scale(-1, 1);
    }
    
    pushMatrix();
    scale(this.pod/120, (this.pod/120+1)/2);
    
    // the pseudopod
    noStroke();
    freezeFill(140, 118, 94, 255, this.frozen);
    beginShape();
    
    vertex(-30, -15);
    bezierVertex(-30, -15, -60, -10, -70, -10);
    bezierVertex(-75, -10, -75, 0, -70, 0);
    bezierVertex(-30, 10, 10, 10, 50, 0);
    
    endShape();
    
    // the eye stalks
    pushMatrix();
    translate(-72, -8);
    
    if(!this.frozen){
        rotate(-50+10*sin(frameCount));
    }
    
    else{
        rotate(-50);
    }
    scale(1, this.pod/120);
    
    ellipse(0, 0, 5, 5);
    quad(-2, 0, -1, -20, 1, -20, 2, 0);
    ellipse(0, -20, 4, 4);
    
    popMatrix();
    
    pushMatrix();
    translate(-72, -8);
    
    if(!this.frozen){
        rotate(-20-10*sin(frameCount));
    }
    
    else{
        rotate(-20);
    }
    scale(1, this.pod/120);
    
    ellipse(0, 0, 5, 5);
    quad(-2, 0, -1, -20, 1, -20, 2, 0);
    ellipse(0, -20, 4, 4);
    
    popMatrix();
    
    popMatrix();
    
    // the shell
    pushMatrix();
    translate(0, this.shell);
    
    if(!this.hide && !this.frozen){
        rotate(5*sin(frameCount));
    }
    
    freezeStroke(122, 63, 0, 255, this.frozen);
    freezeFill(171, 103, 0, 255, this.frozen);
    ellipse(5, -20, 10, 10);
    
    bezier(0, -10, -10, -5, -30, -5, -40, -10);
    arc(0, -10, 80, 80, 180, 270);
    arc(-1, -24, 62, 52, 270, 360);
    arc(5, -25, 50, 50, 0, 90);
    arc(5, -15, 40, 30, 90, 180);
    arc(0, -15, 30, 40, 180, 270);
    arc(0, -20, 30, 30, 270, 360);
    arc(5, -20, 20, 20, 0, 90);
    arc(5, -17.5, 15, 15, 90, 180);
    ellipse(0, -17.5, 6, 6);
    
    popMatrix();
    
    popMatrix();
};
Snail.prototype.update = function(){
    if(player.boomerang.throw && dist(player.boomerang.x, player.boomerang.y, this.x, this.y+(this.r === 180 ? 20 : -20)) < 50 && !this.frozen){
        this.hide = true;
    }
    
    if(this.hide){
        if(this.shell < 10){
            this.shellSpeed = 1;
            this.pod -= 12;
        }
        
        else{
            this.shellSpeed = 0;
        }
        
        if(!this.frozen){
            this.timer++;
        }
        
        if(this.timer > 60){
            this.hide = false;
            this.timer = 0;
        }
    }
    
    else{
        if(this.shell > 0){
            this.shellSpeed = -1;
            this.pod += 12;
        }
        
        else{
            this.shellSpeed = 0;
        }
    }
    
    if(this.r === 0){
        if(player.x > this.x-50 && player.x < this.x+40){
            if(player.y > this.y-45+this.shell && player.py <= this.y-45+this.shell){
                player.y = this.y-45+this.shell;
            }
            
            if(player.y === this.y-45+this.shell){
                player.down = false;
                player.y += this.shellSpeed;
            }
        }
        
        if(player.y > this.y-45+this.shell && player.y <= this.y){
            if(player.x > this.x-50 && player.px < this.x-50){
                player.x = this.x-50;
            }
            
            if(player.x === this.x-50){
                player.right = false;
            }
            
            if(player.x < this.x+40 && player.px > this.x+40){
                player.x = this.x+40;
            }
            
            if(player.x === this.x+40){
                player.left = false;
            }
        }
        
        if(!this.hide && !this.frozen){
            if(player.x > this.x-90 && player.x < this.x+70 && player.y > this.y-20 && player.y <= this.y && player.flash === 0){
                player.flash = 10;
                player.hearts--;
            }
        }
    }
    
    else if(this.r === 90){
        if(player.x > this.x && player.x < this.x+60-this.shell){
            if(player.y > this.y-30 && player.py < this.y-30){
                player.y = this.y-30;
            }
            
            if(player.y === this.y-30){
                player.down = false;
            }
            
            if(player.y < this.y+150 && player.py > this.y+150){
                player.y = this.y+150;
            }
            
            if(player.y === this.y+150){
                player.up = false;
            }
        }
        
        if(player.y > this.y-30 && player.y < this.y+150){
            if(player.x < this.x+60-this.shell && player.px > this.x+60+this.shell){
                player.x = this.x+60-this.shell;
            }
            
            if(player.x === this.x+60-this.shell){
                player.left = false;
                player.x -= this.shellSpeed;
            }
        }
        
        if(player.x > this.x-20 && player.x < this.x+30 && player.y > this.y-70 && player.y < this.y+170 && player.flash === 0 && !this.hide && !this.frozen){
            player.flash = 10;
            player.hearts--;
        }
    }
    
    else if(this.r === 180){
        if(player.x > this.x-40 && player.x < this.x+50){
            if(player.y < this.y+165-this.shell && player.py >= this.y+165-this.shell){
                player.y = this.y+165-this.shell;
            }
            
            if(player.y === this.y+165-this.shell){
                player.up = false;
                player.y -= this.shellSpeed;
            }
        }
        
        if(player.y < this.y+165-this.shell && player.y >= this.y){
            if(player.x > this.x-40 && player.px < this.x-40){
                player.x = this.x-40;
            }
            
            if(player.x === this.x-40){
                player.right = false;
            }
            
            if(player.x < this.x+50 && player.px > this.x+50){
                player.x = this.x+50;
            }
            
            if(player.x === this.x+50){
                player.left = false;
            }
        }
        
        if(!this.hide){
            if(player.x > this.x-70 && player.x < this.x+90 && player.y >= this.y && player.y < this.y+140 && player.flash === 0 && !this.frozen){
                player.flash = 10;
                player.hearts--;
            }
        }
    }
    
    else if(this.r === 270){
        if(player.x < this.x && player.x > this.x-60+this.shell){
            if(player.y > this.y-30 && player.py < this.y-30){
                player.y = this.y-30;
            }
            
            if(player.y === this.y-30){
                player.down = false;
            }
            
            if(player.y < this.y+150 && player.py > this.y+150){
                player.y = this.y+150;
            }
            
            if(player.y === this.y+150){
                player.up = false;
            }
        }
        
        if(player.y > this.y-30 && player.y < this.y+150){
            if(player.x > this.x-60+this.shell && player.px < this.x-60+this.shell){
                player.x = this.x-60+this.shell;
            }
            
            if(player.x === this.x-60+this.shell){
                player.right = false;
                player.x += this.shellSpeed;
            }
        }
        
        if(!this.hide){
            if(player.x > this.x-30 && player.x < this.x+20 && player.y > this.y-70 && player.y < this.y+170 && player.flash === 0 && !this.frozen){
                player.flash = 10;
                player.hearts--;
            }
        }
    }
    
    if(!this.frozen){
        this.shell += this.shellSpeed;
    }
};
Snail.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > -100 && this.x+tx < width+100){
        if(this.y+ty > -100 && this.y+ty < height+100){
            this.update();
            this.draw();
        }
    }
};

var Ape = function(x, y){
    // absolute position
    this.posX = x;
    this.posY = y;
    
    // position coordinates
    this.x = x;
    this.y = y;
    
    // position from previous frame
    this.px = x;
    this.py = y;
    
    // velocity
    this.speed = {
        x: 0,
        y: 0
    };
    
    // what it's doing
    this.action = "jump";
    
    // the order of it's actions
    this.actIndex = -1;
    this.actions = ["beat", "run", "beat", "run", "beat", "run", "beat", "jump"];
    
    // for timing actions
    this.timer = 0;
    
    // which direction it's facing
    this.directn = -1;
    
    // whether or not it's on the ground
    this.down = true;
    
    // how much health it has left
    this.health = 50;
    
    // how many hits it's taken from the boomerang
    this.hits = 0;
    
    // reaction to when it's hit with a boomerang
    this.ouch = 0;
    
    // for flashing after it's been knocked out
    this.flash = 0;
    this.fTimer = 0;
    
    // limb rotation
    this.leg1 = 35;
    this.foot1 = -50;
    this.leg2 = 0;
    this.foot2 = -50;
    
    this.arm1 = -20;
    this.hand1 = 40;
    this.arm2 = 10;
    this.hand2 = 20;
    
    this.armSpeed1 = 0;
    this.armSpeed2 = 0;
    this.legSpeed1 = 0;
    this.legSpeed2 = 0;
    
    this.tr = 0;
    this.headR = 0;
    this.ty = 0;
    
    this.init = function(){
        this.x = this.posX;
        this.y = this.posY;
        
        this.health = 50;
        this.hits = 0;
        
        this.action = "jump";
        this.actIndex = -1;
        
        this.timer = 0;
        
        this.directn = -1;
        this.down = true;
        
        this.actions[3] = "run";
    };
};
Ape.prototype.draw = function(){
    if(this.fTimer < this.flash/2 || !this.fTimer){
        pushMatrix();
        translate(this.x, this.y+this.ty);
        scale(-this.directn, 1);
        
        stroke(0);
        noFill();
        
        noStroke();
        fill(191, 123, 27);
        
        pushMatrix();
        translate(45, -45);
        rotate(this.tr);
        
        // the right arm {
            pushMatrix();
            translate(-50, -35);
            rotate(this.arm2);
            
            fill(194, 114, 10);
            ellipse(0, 0, 5, 5);
            ellipse(0, 20, 35, 60);
            
            pushMatrix();
            translate(0, 40);
            rotate(this.hand2);
            
            ellipse(0, 0, 5, 5);
            
            fill(194, 114, 10);
            ellipse(0, 15, 20, 50);
            
            fill(196, 184, 125);
            arc(0, 38, 15, 15, 0, 180);
            arc(0, 38, 15, 12, 180, 360);
            
            popMatrix();
            
            popMatrix();
        // }
        
        // the right leg {
            pushMatrix();
            rotate(this.leg2);
            
            fill(194, 114, 10);
            ellipse(0, 0, 5, 5);
            ellipse(0, 10, 15, 30);
            
            pushMatrix();
            translate(0, 20);
            rotate(this.foot2);
            
            ellipse(0, 0, 5, 5);
            
            fill(196, 184, 125);
            ellipse(-5, 22, 20, 8);
            
            fill(194, 114, 10);
            ellipse(0, 10, 15, 30);
            
            popMatrix();
            
            popMatrix();
        // }
        
        // the torso {
            fill(201, 128, 26);
            // ellipse(-45, -30, 50, 50);
            // ellipse(-5, -5, 30, 30);
            
            beginShape();
            
            vertex(-65, -40);
            bezierVertex(-50, -65, -25, -45, -20, -35);
            bezierVertex(-15, -20, 5, -30, 10, 0);
            bezierVertex(10, 15, 0, 25, -25, 5);
            bezierVertex(-40, 0, -65, 5, -75, -40);
            
            endShape();
        // }
        
        // the head {
            pushMatrix();
            translate(-65, -35);
            rotate(this.headR);
            
            ellipse(0, 0, 5, 5);
            
            fill(201, 128, 26);
            ellipse(-10, 0, 30, 40);
            
            fill(196, 184, 125);
            arc(-22, 5, 20, 20, 90, 270);
            arc(-22, 5, 15, 20, -90, 90);
            ellipse(-20, -5, 7, 7);
            
            fill(0);
            
            if(this.action === "stun"){
                stroke(0);
                line(-21, -6, -21, -2);
                line(-23, -4, -19, -4);
                noStroke();
                
                fill(230, 230, 0);
                for(var i = 0; i < 360; i += 120){
                    pushMatrix();
                    translate(-12+20*cos(frameCount*10+i), -15+10*sin(frameCount*10+i));
                    rotate(frameCount*52+i/2);
                    
                    triangle(0, -2, 1.6, 1, -1.6, 1);
                    
                    popMatrix();
                }
            }
            
            else if(this.ouch){
                fill(0);
                ellipse(-21, -5, 2, 2);
                
                fill(209, 214, 77);
                beginShape();
                
                vertex(-25, -20);
                bezierVertex(-25, -18, -30, -15, -35, -15);
                bezierVertex(-35, -12, -35, -7, -40, -5);
                bezierVertex(-37, -2, -35, 2, -36, 5);
                bezierVertex(-36, -5, -35, -7, -25, -20);
                
                endShape();
                
                this.ouch--;
            }
            
            else{
                ellipse(-21, -5, 2, 2);
            }
            
            if(this.action === "beat"){
                fill(0);
                ellipse(-25, 10, 2, 4);
            }
            
            else{
                stroke(0);
                line(-27, 13, -23, 12);
                noStroke();
            }
            
            popMatrix();
        // }
        
        // the left leg {
            pushMatrix();
            rotate(this.leg1);
            
            fill(217, 134, 17);
            ellipse(0, 0, 5, 5);
            ellipse(0, 10, 15, 30);
            
            pushMatrix();
            translate(0, 20);
            rotate(this.foot1);
            
            ellipse(0, 0, 5, 5);
            
            fill(217, 134, 17);
            ellipse(0, 10, 15, 30);
            
            fill(196, 184, 125);
            ellipse(-5, 22, 20, 8);
            
            popMatrix();
            
            popMatrix();
        // }
        
        // the left arm {
            pushMatrix();
            translate(-50, -35);
            rotate(this.arm1);
            
            fill(217, 134, 17);
            ellipse(0, 0, 5, 5);
            ellipse(0, 20, 35, 60);
            
            pushMatrix();
            translate(0, 40);
            rotate(this.hand1);
            
            ellipse(0, 0, 5, 5);
            
            fill(217, 134, 17);
            ellipse(0, 15, 20, 50);
            
            fill(196, 184, 125);
            arc(0, 38, 15, 15, 0, 180);
            arc(0, 38, 15, 12, 180, 360);
            
            popMatrix();
            
            popMatrix();
        // }
        
        popMatrix();
        
        line(-100, 0, 100, 0);
        
        popMatrix();
    }
};
Ape.prototype.update = function(){
    switch(this.action){
        case "stand":{
            this.ty = 0;
            
            this.leg1 = 35;
            this.foot1 = -50;
            this.leg2 = 0;
            this.foot2 = -50;
            
            if(this.arm1 > -20){this.arm1 -= 10;}
            else{this.arm1 = -20;}
            
            if(this.hand1 < 40){this.hand1 += 5;}
            else{this.hand1 = 40;}
            
            if(this.arm2 > 10){this.arm2 -= 10;}
            else{this.arm2 = 10;}
            
            if(this.hand2 < 20){this.hand2 += 5;}
            else{this.hand2 = 20;}
            
            this.armSpeed1 = 0;
            this.armSpeed2 = 0;
            this.legSpeed1 = 0;
            this.legSpeed2 = 0;
            
            if(this.tr > 0){this.tr -= 5;}
            else if(this.tr < 0){this.tr += 5;}
            if(abs(this.tr) < 5){this.tr = 0;}
            
            if(this.headR > 0){this.headR -= 5;}
            else if(this.headR < 0){this.headR += 5;}
            if(abs(this.headR) < 5){this.headR = 0;}
        }break;
        
        case "run":{
            if(!this.armSpeed1){
                this.armSpeed1 = 5;
                this.armSpeed2 = -5;
                this.legSpeed1 = -7;
                this.legSpeed2 = 7;
            }
            
            this.arm1 += this.armSpeed1;
            if(this.arm1 >= 10 || this.arm1 <= -40){
                this.armSpeed1 *= -1;
            }
            
            this.arm2 += this.armSpeed2;
            if(this.arm2 >= 10 || this.arm2 <= -40){
                this.armSpeed2 *= -1;
            }
            
            if(this.armSpeed1 > 0){
                if(this.hand1 < 60){
                    this.hand1 += 10;
                }
            }
            
            else if(this.armSpeed1 < 0){
                if(this.hand1 > 30){
                    this.hand1 -= 10;
                }
            }
            
            if(this.armSpeed2 > 0){
                if(this.hand2 < 50){
                    this.hand2 += 10;
                }
            }
            
            else if(this.armSpeed2 < 0){
                if(this.hand2 > 30){
                    this.hand2 -= 10;
                }
            }
            
            this.leg1 += this.legSpeed1;
            if(this.leg1 >= 35 || this.leg1 <= -25){
                this.legSpeed1 *= -1;
            }
            
            this.leg2 += this.legSpeed2;
            if(this.leg2 >= 35 || this.leg2 <= -25){
                this.legSpeed2 *= -1;
            }
            
            if(this.legSpeed1 < 0){
                if(this.foot1 < -50){
                    this.foot1 += 10;
                }
            }
            
            else if(this.legSpeed1 > 0){
                if(this.foot1 > -100){
                    this.foot1 -= 10;
                }
            }
            
            if(this.legSpeed2 < 0){
                if(this.foot2 < -50){
                    this.foot2 += 10;
                }
            }
            
            else if(this.legSpeed2 > 0){
                if(this.foot2 > -100){
                    this.foot2 -= 10;
                }
            }
        }break;
        
        case "beat":{
            if(!this.tr){
                this.armSpeed1 = 15;
                this.armSpeed2 = -15;
            }
            
            if(this.tr < 20){
                this.tr += 5;
                
                this.leg1 -= 5;
                this.leg2 -= 5;
                
                this.arm1 -= 5;
                
                this.arm2 -= 10;
                this.hand2 += 25;
            }
            
            else{
                this.hand1 += this.armSpeed1;
                this.arm1 -= this.armSpeed1/10;
                if(this.hand1 >= 150 || this.hand1 <= 40){
                    this.armSpeed1 *= -1;
                }
                
                this.hand2 += this.armSpeed2;
                this.arm2 -= this.armSpeed2/10;
                if(this.hand2 >= 150 || this.hand2 <= 40){
                    this.armSpeed2 *= -1;
                }
            }
        }break;
        
        case "jump":{
            if(this.tr < 20){
                this.tr += 4;
                this.headR -= 6;
                
                this.leg1 -= 4;
                this.leg2 -= 4;
            }
            
            if(this.headR > 0){this.headR -= 5;}
            else if(this.headR < 0){this.headR += 5;}
            if(abs(this.headR) < 5){this.headR = 0;}
            
            this.foot1 = -70;
            this.foot2 = -70;
            
            this.arm1 = -40;
            this.hand1 = 50;
            this.arm2 = -10;
            this.hand2 = 40;
        }break;
        
        case "pound":{
            if(this.tr > -10){
                this.tr -= 5;
                
                this.leg1 += 5;
                this.leg2 += 5;
                
                this.arm1 += 2.5;
                this.arm2 += 2.5;
            }
            
            this.headR = -20;
            
            this.foot1 = -70;
            this.foot2 = -70;
            
            this.arm1 = -40;
            this.hand1 = 50;
            this.arm2 = -10;
            this.hand2 = 40;
        }break;
        
        case "leap":{
            if(this.speed.y < 0){
                if(this.headR > 0){this.headR -= 5;}
                else if(this.headR < 0){this.headR += 5;}
                if(abs(this.headR) < 5){this.headR = 0;}
                
                this.leg1 = 15;
                this.foot1 = -70;
                this.leg2 = -20;
                this.foot2 = -70;
                
                this.arm1 = -40;
                this.hand1 = 50;
                this.arm2 = -10;
                this.hand2 = 40;
                
                this.tr = 20;
                this.headR = -30;
            }
            
            else{
                if(this.tr > -10){
                    this.tr -= 5;
                    
                    this.leg1 += 5;
                    this.leg2 += 5;
                    
                    this.arm1 += 2.5;
                    this.arm2 += 2.5;
                }
                
                this.headR = -20;
                
                this.foot1 = -70;
                this.foot2 = -70;
                
                this.arm1 = -40;
                this.hand1 = 50;
                this.arm2 = -10;
                this.hand2 = 40;
            }
        }break;
        
        case "stun":{
            if(this.tr === 0){
                this.ty = 0;
                
                this.leg1 = 35;
                this.foot1 = -50;
                this.leg2 = 0;
                this.foot2 = -50;
                
                this.arm1 = -20;
                this.hand1 = 40;
                this.arm2 = 10;
                this.hand2 = 20;
            }
            
            if(this.tr > -20){
                this.tr -= 4;
                
                this.arm1 += 14;
                this.hand1 += 4;
                
                this.arm2 += 10;
                this.hand2 += 6;
                
                this.leg1 -= 11;
                this.leg2 -= 8;
                
                this.ty += 6;
            }
        }break;
    }
    
    if(this.flash > 0){
        if(this.fTimer === 0){
            this.flash--;
            this.fTimer = this.flash;
        }
        
        else{
            this.fTimer--;
        }
    }
};
Ape.prototype.move = function(){
    if(this.y > 500){
        this.y = 500;
    }
    
    if(this.y === 500){
        if(this.action === "pound"){
            this.speed.y = -15;
        }
        
        else{
            this.down = false;
        }
    }
    
    if(this.action === "leap" && this.y === 500){
        if(this.speed.y === 0){
            this.speed.x = 16*this.directn;
            this.speed.y = -25;
            this.down = true;
        }
        
        else if(this.speed.y > 0){
            this.directn *= -1;
        }
    }
    
    if(this.action === "jump" && this.speed.y === 0){
        this.speed.y = -25;
        this.down = true;
    }
    
    if(this.down){
        this.speed.y += 2;
    }
    
    else{
        this.speed.y = 0;
        
        if(this.action === "jump" || this.action === "leap"){
            this.action = "stand";
        }
    }
    
    if(this.speed.y > 0 && this.speed.y < 3){
        if(this.action === "jump"){
            this.action = "pound";
        }
        
        else if(this.action === "pound"){
            this.action = "jump";
        }
    }
    
    this.y += this.speed.y;
    
    if(this.action === "stand"){
        if(this.health > 0){
            this.x = constrain(this.x, this.posX-410, this.posX+10);
        }
        
        if(this.timer < 20){
            this.timer++;
        }
        
        else{
            this.timer = 0;
            
            this.actIndex++;
            
            if(this.actIndex >= this.actions.length){
                this.actIndex = 0;
            }
            
            this.action = this.actions[this.actIndex];
        }
        
        if(this.speed.x < 0){this.speed.x += 2;}
        else if(this.speed.x > 0){this.speed.x -= 2;}
        if(abs(this.speed.x) < 2){this.speed.x = 0;}
    }
    
    else if(this.action === "beat"){
        if(this.timer < 30){
            this.timer++;
        }
        
        else{
            this.timer = 0;
            this.action = "stand";
        }
    }
    
    else if(this.action === "run"){
        if(this.directn === -1){
            if(this.x > this.posX-380){
                if(this.speed.x > -10){
                    this.speed.x -= 2;
                }
            }
            
            else{
                this.directn = 1;
                this.action = "stand";
            }
        }
        
        else if(this.directn === 1){
            if(this.x < this.posX-20 || this.health <= 0){
                if(this.speed.x < 10){
                    this.speed.x += 2;
                }
            }
            
            else{
                this.directn = -1;
                this.action = "stand";
            }
        }
    }
    
    else if(this.action === "stun"){
        if(this.speed.x > 0){this.speed.x -= 2;}
        else if(this.speed.x < 0){this.speed.x += 2;}
        
        if(this.timer < 90){
            this.timer++;
        }
        
        if(this.timer >= 90 && !this.flash || this.flash > 0 && this.flash <= 4){
            this.timer = 0;
            this.action = "stand";
            
            if(this.actIndex%2 === 0){
                this.actIndex--;
            }
        }
    }
    
    this.x += this.speed.x;
    
    var headX = this.x-(45-85*cos(this.tr+25))*this.directn;
    var headY = this.y-45-85*sin(this.tr+25);
    
    if(player.x > this.x-70 && player.x < this.x+70 && player.y > this.y-80 && player.y < this.y+120-player.crouch && !player.flash && this.action !== "stun"){
        player.flash = 10;
        player.hearts--;
    }
    
    if(this.action === "stun" && player.x > this.x-70 && player.x < this.x+70 && !this.flash){
        if(player.y > this.y-30 && player.py < this.y-30){
            player.y = this.y-30;
        }
        
        if(player.y === this.y-30){
            player.speed.y = -20;
            this.health -= 10;
            
            this.flash = 8;
            
            if(this.health === 40){
                this.actions[3] = "leap";
            }
        }
    }
    
    if(dist(player.boomerang.x, player.boomerang.y, headX, headY) < 20 && player.boomerang.throw && !player.boomerang.fall){
        player.boomerang.bounce();
        
        if(this.hits === 2){
            this.action = "stun";
            this.tr = 0;
            
            this.hits = 0;
            
            this.speed.y = constrain(this.speed.y, 0, Infinity);
        }
        
        else if(this.action !== "stun"){
            this.hits++;
            this.ouch = 5;
        }
    }
    
    if(this.health <= 0 && this.action !== "stun"){
        if(this.timer < 20){
            this.action = "stand";
            this.timer++;
        }
        
        else if(this.x < this.posX+980){
            this.action = "run";
            this.directn = 1;
        }
        
        else{
            this.action = "stand";
            
            if(this.speed.x > 0){
                this.speed.x -= 2;
            }
        }
    }
};
Ape.prototype.display = function(){
    this.move();
    this.update();
    this.draw();
};

var Exit = function(x, y){
    this.x = x;
    this.y = y;
    
    this.open = 0;
    
    this.cogs = [
        newObj(Cog, -31, -170),
        newObj(Cog, -60, -185),
        newObj(Cog, -89, -170)
    ];
};
Exit.prototype.draw = function(){
    pushMatrix();
    translate(this.x, this.y);
    
    stroke(130, 98, 50);
    fill(196, 183, 111);
    rect(-110, -160, 100, 160);
    
    if(!delag){
        noStroke();
        fill(0, 20);
        for(var i = -20; i < 79; i += 2){
            var h = constrain(-i/2, -60, 0)+120-i/2;
            
            rect(-100+i/2, -120+i/2, 80-i, h);
            arc(-60, -120+i/2, 80-i, 80-i, 181, 360);
        }
    }
    
    else{
        fill(0);
        rect(-100, -120, 80, 120);
        arc(-60, -120, 80, 80, 181, 360);
    }
    
    strokeWeight(4);
    stroke(100);
    line(-30, -160, -30, -10-this.open);
    line(-60, -160, -60, -10-this.open);
    line(-90, -160, -90, -10-this.open);
    
    for(var i = -30; i > -160+this.open; i -= 30){
        line(-10, i-this.open, -110, i-this.open);
    }
    
    strokeWeight(1);
    
    noStroke();
    fill(100);
    triangle(
        -28, -10-this.open,
        -32, -10-this.open,
        -30, -5-this.open
    );
    triangle(
        -58, -10-this.open,
        -62, -10-this.open,
        -60, -5-this.open
    );
    
    triangle(
        -88, -10-this.open,
        -92, -10-this.open,
        -90, -5-this.open
    );
    
    stroke(130, 98, 50);
    fill(196, 183, 111);
    beginShape();
    
    vertex(0, 0);
    vertex(-20, 0);
    vertex(-20, -120);
    
    bezierVertex(-25, -170, -95, -170, -100, -120);
    vertex(-100, 0);
    vertex(-120, 0);
    vertex(-120, -160);
    
    bezierVertex(-110, -230, -10, -230, 0, -160);
    
    endShape(CLOSE);
    
    noStroke();
    fill(0, 100);
    ellipse(-31, -170, 30, 30);
    ellipse(-60, -185, 30, 30);
    ellipse(-89, -170, 30, 30);
    
    popMatrix();
    
    if(this.cogs[0].on){
        this.cogs[0].draw();
    }
    
    if(this.cogs[1].on){
        this.cogs[1].draw();
    }
    
    if(this.cogs[2].on){
        if(player.cogs === 2 && player.item === goldenCog){
            player.item.icon(this.cogs[2].x, this.cogs[2].y, true, this.cogs[2].r, false);
        }
        
        else{
            this.cogs[2].draw();
        }
    }
};
Exit.prototype.update = function(){
    this.cogs[0].s = 1;
    this.cogs[1].s = 1;
    this.cogs[2].s = 1;
    
    if(this.open > 0 && this.open < 130){
        this.open += 3;
        
        this.cogs[0].r += 3;
        this.cogs[1].r -= 3;
        this.cogs[2].r += 3;
    }
    
    if(player.x > this.x-100 && player.x < this.x-20 && player.y > this.y-200 && player.y <= this.y && this.open >= 130){
        levels[player.curLevel].completed = true;
        
        if(player.curLevel < 15 && levels[player.curLevel].nxt){
            for(var i = 0; i < levels[player.curLevel].nxt.length; i++){
                var n = levels[player.curLevel].nxt[i];
                
                levels[n].locked = false;
            }
        }
        
        trans.active = true;
        trans.nxt = "Map";
        
        if(player.curLevel === 15 && crown.found){
            trans.nxt = "Crown";
        }
        
        player.left = false;
        player.right = false;
        
        if(trans.size >= 250){
            // player.curLevel++;
            // levels[player.curLevel].init();
            
            player.item = null;
        }
    }
    
    if(player.cogs >= 1){
        if(player.x > this.x-140 && player.x < this.x+20 && player.y > this.y-100 && player.y <= this.y){
            if(!this.cogs[0].on){
                this.cogs[0].on = true;
                this.cogs[0].x = player.x-player.x%10;
                this.cogs[0].y = player.y-player.y%10-60;
                this.cogs[0].stx = player.x-player.x%10;
                this.cogs[0].sty = player.y-player.y%10-60;
            }
        }
        
        if(this.cogs[0].on){
            if(dist(this.cogs[0].x, this.cogs[0].y, this.x-31, this.y-170) > 10){
                this.cogs[0].x += (this.x-31-this.cogs[0].stx)/10;
                this.cogs[0].y += (this.y-170-this.cogs[0].sty)/10;
                
                this.cogs[0].x = round(this.cogs[0].x);
                this.cogs[0].y = round(this.cogs[0].y);
            }
            
            else{
                this.cogs[0].x = this.x-31;
                this.cogs[0].y = this.y-170;
                
                if(!this.cogs[1].on && player.cogs >= 2){
                    this.cogs[1].on = true;
                    this.cogs[1].x = player.x-player.x%10;
                    this.cogs[1].y = player.y-player.y%10-60;
                    this.cogs[1].stx = player.x-player.x%10;
                    this.cogs[1].sty = player.y-player.y%10-60;
                }
            }
            
            if(this.cogs[1].on && dist(this.cogs[1].x, this.cogs[1].y, this.x-60, this.y-185) > 10){
                this.cogs[1].x += (this.x-60-this.cogs[1].stx)/10;
                this.cogs[1].y += (this.y-185-this.cogs[1].sty)/10;
                
                this.cogs[1].x = round(this.cogs[1].x);
                this.cogs[1].y = round(this.cogs[1].y);
            }
            
            else{
                this.cogs[1].x = this.x-60;
                this.cogs[1].y = this.y-185;
                
                if(this.cogs[1].on && !this.cogs[2].on && (player.cogs >= 3 || player.cogs === 2 && player.item === goldenCog)){
                    this.cogs[2].on = true;
                    this.cogs[2].x = player.x-player.x%10;
                    this.cogs[2].y = player.y-player.y%10-60;
                    
                    this.cogs[2].stx = player.x-player.x%10;
                    this.cogs[2].sty = player.y-player.y%10-60;
                }
            }
            
            if(this.cogs[2].on && dist(this.cogs[2].x, this.cogs[2].y, this.x-89, this.y-170) > 10){
                this.cogs[2].x += (this.x-89-this.cogs[2].stx)/10;
                this.cogs[2].y += (this.y-170-this.cogs[2].sty)/10;
                
                this.cogs[2].x = round(this.cogs[2].x);
                this.cogs[2].y = round(this.cogs[2].y);
            }
            
            else{
                this.cogs[2].x = this.x-89;
                this.cogs[2].y = this.y-170;
                
                if(this.cogs[2].on && this.open === 0){
                    this.open += 3;
                }
            }
        }
    }
};
Exit.prototype.display = function(){
    var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
    var ty = height/2-levels[player.curLevel].y;
    
    if(this.x+tx > 0 && this.x+tx < width+120 && this.y+ty > 0 && this.y+ty < height+200){
        this.update();
        this.draw();
    }
    
    if(resetLevel){
        this.open = 0;
        
        this.cogs = [
            newObj(Cog, -31, -170),
            newObj(Cog, -60, -185),
            newObj(Cog, -89, -170)
        ];
    }
};
// }

// define some objects for menu graphics {
anim.bird = newObj(Bird, 0, 530, 80);
anim.w1 = newObj(Waterfall, 400, 0, 180, height+100);
anim.w2 = newObj(Wheel, 300, height+20, 0, 250, 1.8);
anim.w3 = newObj(Wheel, 640, height+20, 0, 450, -1);
// }

// the photo album {
var blankImg = blankImg || false;
var blankPhoto = function(){
    noStroke();
    fill(50);
    rect(0, 0, width, height);
    
    var tw = myText("???", 300, 250, 20, 50)/2;
    
    myText("???", 300-tw, 260, 20, 255);
};

var photos = photos || [[], [], [], [], [], [], [], [], [], [], [], [], [], [], [], []];
var photoIndex = 0, photoLevel = 0;
var flashBulb = 0;
var capturePhoto = false;

var takePhotos = function(){
    switch(player.curLevel){
        case 0:{
            if(!photos[0].length){
                if(player.face === "ouch" && player.fTimer < player.flash/2){
                    // photos[0][0] = get();
                    capturePhoto = true;
                }
                
                else if(player.x > 2300 && player.x < 2400 && player.y < 450){
                    // photos[0][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 1:{
            if(!photos[1].length){
                if(player.x > 5100 && player.x < 5400 && player.y === 500 && player.top === "push"){
                    // photos[1][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 2:{
            if(!photos[2].length){
                if(player.x > 2550 && player.x < 2750 && player.speed.y < 0 && player.speed.y > -15){
                    // photos[2][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 3:{
            if(!photos[3].length){
                if(player.x > 500 && player.x < 520 && player.y > 1000 && player.y <= 1200){
                    // photos[3][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 4:{
            if(!photos[4].length){
                if(player.x > 3860 && player.x < 3880){
                    // photos[4][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 5:{
            if(!photos[5].length){
                if(abs(player.boomerang.speed.x) < 10 || player.x > 9350){
                    // photos[5][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 6:{
            if(!photos[6].length){
                if(player.x === 3500 && player.y < -230){
                    // photos[6][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 7: break;
        
        case 8:{
            if(!photos[8].length){
                if(player.x > 2680 && player.x < 2700 && player.y > 1100 && player.y <= 1300){
                    // photos[8][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 9:{
            if(!photos[9].length){
                if(player.x > 1240 && player.x < 1260){
                    // photos[9][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 10:{
            if(!photos[10].length){
                if(player.y > 1250 && player.x > 1650 && player.x < 1700){
                    // photos[10][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 11:{
            if(!photos[11].length){
                if(player.y > 500 && player.x <= 4480 && player.x > 4400){
                    // photos[11][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 12: break;
        
        case 13:{
            if(!photos[13].length){
                if(player.y >= 400 && player.x >= 1900 && player.x < 1950){
                    photos[13][0] = get();
                }
                
                if(player.x >= 8440){
                    // photos[13][0] = get();
                    capturePhoto = true;
                }
            }
        }break;
        
        case 14: break;
        
        case 15:{
            if(player.x > 6450 && !photos[15].length){
                photos[15][0] = get();
            }
        }break;
        
        case 16: break;
    }
    
    if(released === ENTER){
        capturePhoto = true;
        flashBulb = 255;
    }
    
    if(capturePhoto){
        photos[player.curLevel].push(get());
        capturePhoto = false;
    }
    
    if(flashBulb > 0){
        flashBulb -= 30;
    }
    
    else if(flashBulb < 0){
        flashBulb = 0;
    }
    
    noStroke();
    fill(255, flashBulb);
    rect(0, 0, width, height);
};
// }

// pictures of Carl for the info scene (don't occur in the game itself, so no need to reduce lag by preloading them)
var carlImg1 = function(){
    pushMatrix();
    translate(width/2, 200);
    
    // the neck
    stroke(110, 99, 72);
    fill(186, 165, 112);
    
    beginShape();
    
    vertex(-10, -60);
    vertex(-8, -65);
    vertex(8, -65);
    vertex(10, -60);
    bezierVertex(0, -55, 0, -55, -10, -60);
    
    endShape();
    
    // the head
    ellipse(0, -80, 30, 35);
    
    // the nose
    arc(0, -78, 5, 5, 30, 150);
    
    // the mouth
    stroke(0);
    arc(0, -75, 12, 10, 45, 135);
    
    // the eyes
    noStroke();
    fill(0);
    ellipse(-6, -80, 2, 2);
    ellipse(6, -80, 2, 2);
    
    // the hair
    noStroke();
    fill(97, 61, 0);
    beginShape();
    
    vertex(-15, -83);
    bezierVertex(-15, -102, 10, -102, 16, -87);
    bezierVertex(0, -90, 0, -88, 5, -85);
    bezierVertex(-5, -88, -10, -88, -15, -83);
    
    endShape();
    
    // the hand
    var finger = function(x, y, w, h, r){
        pushMatrix();
        translate(x, y);
        rotate(r);
        
        noStroke();
        fill(186, 165, 112);
        
        ellipse(0, -h/2, w, h);
        
        popMatrix();
    };
    
    fill(186, 165, 112);
    beginShape();
    
    vertex(-45, -50);
    bezierVertex(-45, -58, -49, -58, -52, -60);
    vertex(-59, -53);
    vertex(-55, -45);
    
    endShape();
    
    finger(-46, -52, 3, 10, 5);
    finger(-49, -56, 3, 12, -10);
    finger(-52, -55, 3, 14, -17);
    finger(-54, -53, 3, 13, -25);
    finger(-56, -51, 3, 10, -30);
    
    // the shirt
    stroke(0);
    fill(0, 50, 155);
    beginShape();
    
    vertex(-25, 0);
    vertex(-25, -30);
    vertex(-35, -10);
    bezierVertex(-40, -5, -40, -5, -45, -10);
    vertex(-55, -45);
    vertex(-45, -50);
    vertex(-38, -30);
    vertex(-30, -50);
    bezierVertex(-25, -60, -15, -60, -10, -60);
    bezierVertex(0, -55, 0, -55, 10, -60);
    bezierVertex(15, -60, 25, -60, 30, -50);
    vertex(35, -20);
    vertex(30, 0);
    
    endShape();
    
    line(18, 0, 22, -20);
    line(22, -20, 17, -40);
    
    strokeWeight(3);
    stroke(255);
    line(-80, 0, 80, 0);
    
    strokeWeight(1);
    
    popMatrix();
};
var carlImg2 = function(){
    pushMatrix();
    translate(width/2, 200);
    
    // the neck
    stroke(110, 99, 72);
    fill(186, 165, 112);
    
    beginShape();
    
    vertex(-10, -60);
    vertex(-8, -65);
    vertex(8, -65);
    vertex(10, -60);
    bezierVertex(0, -55, 0, -55, -10, -60);
    
    endShape();
    
    // the head
    ellipse(0, -80, 30, 35);
    
    // the nose
    arc(3, -75, 5, 5, -90, 90);
    
    // the mouth
    fill(0);
    ellipse(3, -68, 3, 4);
    
    // the eyes
    noStroke();
    fill(0);
    ellipse(-3, -80, 2, 2);
    ellipse(9, -80, 2, 2);
    
    // the hair
    noStroke();
    fill(97, 61, 0);
    beginShape();
    
    vertex(-15, -75);
    bezierVertex(-19, -105, 10, -102, 20, -87);
    bezierVertex(5, -90, 5, -88, 10, -85);
    bezierVertex(0, -88, -10, -88, -15, -75);
    
    endShape();
    
    // the shirt
    stroke(0);
    fill(0, 50, 155);
    beginShape();
    
    vertex(-20, 0);
    vertex(-35, -20);
    vertex(-30, -50);
    bezierVertex(-25, -60, -15, -60, -10, -60);
    bezierVertex(0, -55, 0, -55, 10, -60);
    bezierVertex(15, -60, 25, -60, 30, -50);
    vertex(35, -20);
    vertex(30, 0);
    
    endShape();
    
    line(-6, 0, -21, -20);
    line(-22, -20, -18, -40);
    
    line(18, 0, 22, -20);
    line(22, -20, 17, -40);
    
    // the book
    noStroke();
    fill(255, 255, 220);
    beginShape();
    
    vertex(5, -49);
    bezierVertex(25, -50, 35, -50, 34, -45);
    bezierVertex(35, -50, 45, -55, 57, -56);
    vertex(40, -45);
    bezierVertex(33, -42, 33, -42, 30, -44);
    vertex(5, -49);
    
    endShape();
    
    stroke(74, 39, 0);
    fill(130, 80, 0);
    beginShape();
    
    vertex(-10, 0);
    vertex(0, -50);
    vertex(30, -44);
    vertex(21, 0);
    
    vertex(30, -44);
    bezierVertex(33, -42, 33, -42, 40, -45);
    vertex(31, 0);
    
    vertex(40, -45);
    vertex(60, -60);
    vertex(48, 0);
    
    endShape();
    
    strokeWeight(3);
    stroke(255);
    line(-80, 0, 80, 0);
    
    strokeWeight(1);
    
    popMatrix();
};
var carlImg3 = function(){
    pushMatrix();
    translate(width/2, 200);
    
    // the neck
    stroke(110, 99, 72);
    fill(186, 165, 112);
    
    beginShape();
    
    vertex(-10, -60);
    vertex(-8, -65);
    vertex(8, -65);
    vertex(10, -60);
    bezierVertex(0, -55, 0, -55, -10, -60);
    
    endShape();
    
    // the head
    ellipse(0, -80, 30, 35);
    
    // the nose
    arc(0, -78, 5, 5, 30, 150);
    
    // the mouth
    fill(0);
    ellipse(0, -70, 3, 4);
    
    // the eyes
    noStroke();
    fill(0);
    ellipse(-6, -80, 2, 2);
    ellipse(6, -80, 2, 2);
    
    // the hair
    noStroke();
    fill(97, 61, 0);
    beginShape();
    
    vertex(-15, -83);
    bezierVertex(-15, -102, 10, -102, 16, -87);
    bezierVertex(0, -90, 0, -88, 5, -85);
    bezierVertex(-5, -88, -10, -88, -15, -83);
    
    endShape();
    
    // the hands
    fill(186, 165, 112);
    beginShape();
    
    vertex(-55, -45);
    bezierVertex(-60, -45, -70, -50, -70, -55);
    bezierVertex(-69, -57, -68, -57, -67, -55);
    bezierVertex(-60, -50, -55, -50, -50, -50);
    bezierVertex(-52, -50, -55, -52, -55, -55);
    bezierVertex(-44, -50, -50, -55, -44, -48);
    
    endShape();
    
    beginShape();
    
    vertex(55, -45);
    bezierVertex(60, -45, 70, -50, 70, -55);
    bezierVertex(69, -57, 68, -57, 67, -55);
    bezierVertex(60, -50, 55, -50, 50, -50);
    bezierVertex(52, -50, 55, -52, 55, -55);
    bezierVertex(44, -50, 50, -55, 44, -48);
    
    endShape();
    
    // the shirt
    stroke(0);
    fill(0, 50, 155);
    beginShape();
    
    vertex(-22, 0);
    vertex(-22, -33);
    vertex(-35, -10);
    bezierVertex(-40, -5, -40, -5, -45, -10);
    vertex(-55, -45);
    vertex(-44, -48);
    vertex(-38, -30);
    vertex(-30, -50);
    bezierVertex(-25, -60, -15, -60, -10, -60);
    bezierVertex(0, -55, 0, -55, 10, -60);
    bezierVertex(15, -60, 25, -60, 30, -50);
    vertex(38, -30);
    vertex(44, -48);
    vertex(55, -45);
    vertex(45, -10);
    bezierVertex(40, -5, 40, -5, 35, -10);
    vertex(22, -33);
    vertex(22, 0);
    
    endShape();
    
    strokeWeight(3);
    stroke(255);
    line(-80, 0, 80, 0);
    
    strokeWeight(1);
    
    popMatrix();

};

// the fancy text
var arthor = arthor || null;
var noises = []; // noise produces lag, so is made in four sections for masking rather than one
var arthorImg = function(){
    var A = function(x, y, s){
        pushMatrix();
        translate(x+25, y);
        scale(s || 1);
        
        noStroke();
        beginShape();
        
        vertex(-40, -35);
        vertex(-40, -5);
        vertex(-45, 0);
        
        vertex(-72, 0);
        vertex(-70, -5);
        vertex(-70, -25);
        
        vertex(-65, -28);
        vertex(-70, -30);
        
        vertex(-70, -60);
        vertex(-65, -58);
        vertex(-68, -65);
        vertex(-66, -73);
        vertex(-70, -70);
        
        vertex(-70, -90);
        vertex(-65, -95);
        vertex(-65, -115);
        vertex(-60, -130);
        vertex(-45, -140);
        vertex(0, -140);
        vertex(0, -135);
        vertex(15, -130);
        vertex(20, -125);
        
        vertex(20, -65);
        vertex(14, -66);
        vertex(19, -60);
        vertex(15, -54);
        vertex(20, -55);
        
        vertex(20, -5);
        vertex(15, 0);
        
        vertex(-5, 0);
        vertex(-10, -5);
        
        vertex(-10, -35);
        vertex(-15, -40);
        vertex(-35, -40);
        vertex(-40, -35);
        
        vertex(-38, -65);
        vertex(-15, -65);
        vertex(-10, -70);
        vertex(-10, -85);
        vertex(-6, -88);
        vertex(-10, -90);
        vertex(-10, -105);
        vertex(-15, -110);
        vertex(-35, -110);
        vertex(-40, -105);
        
        vertex(-40, -67);
        vertex(-42, -63);
        vertex(-38, -65);
        
        endShape();
        
        popMatrix();
    };
    var R = function(x, y, s){
        pushMatrix();
        translate(x, y);
        scale(s || 1);
        
        noStroke();
        beginShape();
        
        vertex(-44, 0);
        vertex(-45, -5);
        
        vertex(-45, -20);
        vertex(-42, -23);
        vertex(-45, -25);
        
        vertex(-45, -55);
        vertex(-40, -60);
        vertex(-40, -90);
        vertex(-45, -95);
        
        vertex(-45, -130);
        vertex(-40, -135);
        vertex(-25, -140);
        
        vertex(15, -140);
        vertex(20, -135);
        vertex(35, -130);
        vertex(45, -105);
        vertex(35, -80);
        vertex(30, -75);
        vertex(20, -65);
        vertex(10, -60);
        
        vertex(5, -80);
        vertex(15, -95);
        vertex(15, -105);
        vertex(10, -120);
        vertex(-10, -120);
        vertex(-15, -115);
        
        vertex(-15, -105);
        vertex(-18, -102);
        vertex(-15, -100);
        
        vertex(-15, -85);
        vertex(-10, -80);
        vertex(5, -80);
        
        vertex(10, -60);
        vertex(30, -45);
        vertex(35, -35);
        vertex(40, -30);
        vertex(45, -5);
        vertex(40, 0);
        
        vertex(10, 0);
        vertex(15, -5);
        vertex(10, -25);
        vertex(-10, -35);
        vertex(-15, -30);
        vertex(-15, -5);
        vertex(-12, 0);
        
        endShape();
        
        popMatrix();
    };
    var T = function(x, y, s){
        pushMatrix();
        translate(x, y);
        scale(s || 1);
        
        noStroke();
        beginShape();
        
        vertex(-20, 0);
        vertex(-15, -5);
        
        vertex(-15, -40);
        vertex(-12, -38);
        vertex(-14, -45);
        vertex(-11, -53);
        vertex(-15, -50);
        
        vertex(-12, -80);
        
        vertex(-15, -110);
        vertex(-20, -115);
        vertex(-45, -115);
        vertex(-50, -110);
        vertex(-55, -115);
        vertex(-55, -135);
        vertex(-50, -140);
        
        vertex(-35, -136);
        vertex(-20, -140);
        
        vertex(15, -140);
        vertex(17, -135);
        vertex(20, -140);
        
        vertex(45, -140);
        vertex(50, -130);
        vertex(50, -115);
        vertex(45, -110);
        vertex(20, -110);
        vertex(13, -113);
        vertex(15, -105);
        
        vertex(15, -90);
        vertex(12, -85);
        vertex(12, -60);
        vertex(15, -50);
        
        vertex(15, -20);
        vertex(10, -17);
        vertex(15, -15);
        
        vertex(15, -5);
        vertex(20, 0);
        
        endShape();
        
        popMatrix();
    };
    var H = function(x, y, s){
        pushMatrix();
        translate(x, y);
        scale(s || 1);
        
        noStroke();
        beginShape();
        
        vertex(-15, -5);
        vertex(-20, 0);
        vertex(-40, 0);
        vertex(-45, -5);
        
        vertex(-45, -30);
        vertex(-40, -32);
        vertex(-45, -35);
        
        vertex(-45, -65);
        vertex(-40, -70);
        vertex(-45, -80);
        
        vertex(-45, -115);
        vertex(-40, -117);
        
        vertex(-45, -120);
        vertex(-40, -135);
        vertex(-35, -140);
        vertex(-20, -140);
        vertex(-20, -135);
        vertex(-15, -130);
        
        vertex(-15, -88);
        vertex(-18, -87);
        vertex(-15, -85);
        vertex(-15, -80);
        vertex(-12, -85);
        
        vertex(10, -85);
        vertex(15, -90);
        
        vertex(15, -110);
        vertex(20, -113);
        vertex(15, -115);
        
        vertex(15, -135);
        vertex(25, -140);
        vertex(40, -140);
        vertex(45, -135);
        
        vertex(45, -105);
        vertex(42, -100);
        vertex(42, -80);
        vertex(45, -70);
        
        vertex(45, -40);
        vertex(40, -42);
        vertex(44, -35);
        vertex(41, -29);
        vertex(45, -30);
        
        vertex(45, -5);
        vertex(48, 0);
        vertex(17, 0);
        vertex(15, -5);
        
        vertex(15, -50);
        vertex(10, -55);
        
        vertex(-10, -55);
        vertex(-15, -50);
        
        vertex(-15, -30);
        vertex(-20, -28);
        vertex(-15, -25);
        
        endShape();
        
        popMatrix();
    };
    var O = function(x, y, s){
        pushMatrix();
        translate(x, y);
        scale(s || 1);
        
        noStroke();
        beginShape();
        
        vertex(0, 0);
        
        vertex(-10, 0);
        vertex(-30, -5);
        vertex(-40, -15);
        vertex(-45, -25);
        
        vertex(-45, -50);
        vertex(-40, -52);
        vertex(-45, -55);
        
        vertex(-45, -80);
        vertex(-42, -85);
        vertex(-39, -95);
        vertex(-40, -110);
        vertex(-35, -120);
        vertex(-30, -125);
        vertex(-25, -135);
        vertex(-20, -140);
        
        vertex(0, -140);
        vertex(-1, -135);
        vertex(4, -140);
        vertex(11, -135);
        vertex(9, -140);
        
        vertex(25, -140);
        vertex(30, -135);
        vertex(40, -130);
        vertex(45, -125);
        
        vertex(45, -105);
        vertex(40, -85);
        vertex(45, -60);
        
        vertex(45, -40);
        vertex(40, -38);
        vertex(45, -35);
        
        vertex(45, -20);
        vertex(40, -18);
        vertex(35, -10);
        vertex(25, -5);
        vertex(20, 0);
        
        vertex(0, 0);
        vertex(0, -30);
        
        vertex(2, -25);
        vertex(5, -30);
        
        vertex(10, -30);
        vertex(15, -35);
        
        vertex(17, -70);
        vertex(22, -69);
        vertex(18, -75);
        vertex(23, -82);
        vertex(17, -80);
        
        vertex(15, -105);
        vertex(10, -110);
        
        vertex(-13, -110);
        vertex(-18, -113);
        vertex(-15, -107);
        
        vertex(-17, -65);
        
        vertex(-15, -35);
        vertex(-10, -30);
        
        vertex(0, -30);
        
        endShape();
        
        popMatrix();
    };
    
    stroke(0);
    fill(0);
    rect(0, 0, 600, 150);
    
    fill(255);
    
    A(50, 150);
    R(150, 150);
    T(250, 150);
    H(350, 150);
    O(450, 150);
    R(550, 150);
    
    // 128, 93, 51
    
    /*
    noStroke();
    fill(204, 118, 53);
    fill(199, 125, 40);
    rect(0, 160, 600, 150);
    
    for(var i = 0; i < 600; i++){
        for(var j = 0; j < 150; j++){
            var n = noise(i/100, j/100);
            
            stroke(lerpColor(color(128, 93, 51), color(0), n));
            point(i, j+160);
        }
    }
    
    var img1 = get(0, 0, 600, 150);
    var img2 = get(0, 160, 600, 150);
    img2.mask(img1);
    
    image(img2, 0, 320);
    */
};

// the map
var drawMap = drawMap || null;
var mapImg = function(){
    var drawTree = function(x, y, s, t){
        pushMatrix();
        translate(x, y);
        scale(s, abs(s));
        
        switch(t){
            case 1:{
                fill(122, 59, 0);
                beginShape();
                
                vertex(-4, 0);
                bezierVertex(-2, -10, -2, -15, -2, -20);
                vertex(2, -20);
                bezierVertex(2, -15, 2, -10, 4, 0);
                bezierVertex(1, 2, -1, 2, -4, 0);
                
                endShape();
                
                fill(0, 160, 0);
                ellipse(0, -20, 20, 8);
                ellipse(-8, -19, 10, 5);
                ellipse(3, -16, 18, 5);
                ellipse(6, -19, 15, 5);
            }break;
            
            case 2:{
                fill(122, 59, 0);
                beginShape();
                
                vertex(-4, 0);
                bezierVertex(-2, -10, -2, -15, -2, -20);
                vertex(2, -20);
                bezierVertex(2, -15, 2, -10, 4, 0);
                bezierVertex(1, 2, -1, 2, -4, 0);
                
                endShape();
                
                fill(0, 145, 0);
                ellipse(-5, -10, 10, 4);
                ellipse(0, -18, 18, 4);
                ellipse(-8, -20, 10, 4);
                ellipse(2, -21, 20, 6);
                ellipse(-3, -23, 15, 5);
            }break;
            
            case 3:{
                fill(122, 59, 0);
                beginShape();
                
                vertex(-4, 0);
                bezierVertex(-2, -10, -2, -15, -2, -20);
                vertex(2, -20);
                bezierVertex(2, -15, 2, -10, 4, 0);
                bezierVertex(1, 2, -1, 2, -4, 0);
                
                endShape();
                
                fill(0, 130, 0);
                ellipse(-4, -8, 10, 4);
                ellipse(4, -6, 10, 4);
                ellipse(-6, -19, 15, 6);
                ellipse(6, -21, 15, 6);
                ellipse(-2, -23, 15, 5);
                ellipse(3, -18, 10, 4);
            }break;
            
            case 4:{
                fill(122, 59, 0);
                beginShape();
                
                vertex(-3, 0);
                bezierVertex(-1, -10, -1, -15, -1, -20);
                vertex(1, -20);
                bezierVertex(1, -15, 1, -10, 3, 0);
                bezierVertex(1, 2, -1, 2, -3, 0);
                
                endShape();
                
                fill(0, 105, 0);
                beginShape();
                
                vertex(0, -25);
                bezierVertex(0, -24, -2, -19, -4, -19);
                vertex(-2, -19);
                bezierVertex(-1, -18, -3, -13, -6, -13);
                vertex(-3, -13);
                bezierVertex(-2, -12, -4, -7, -8, -7);
                
                bezierVertex(-3, -5, 3, -5, 8, -7);
                bezierVertex(4, -7, 2, -12, 3, -13);
                vertex(6, -13);
                bezierVertex(3, -13, 1, -18, 2, -19);
                vertex(4, -19);
                bezierVertex(2, -19, 0, -24, 0, -25);
                
                endShape();
            }break;
            
            case 5:{
                fill(122, 59, 0);
                beginShape();
                
                vertex(-3, 0);
                bezierVertex(-1, -10, -1, -15, -1, -20);
                vertex(1, -20);
                bezierVertex(1, -15, 1, -10, 3, 0);
                bezierVertex(1, 2, -1, 2, -3, 0);
                
                endShape();
                
                fill(0, 90, 0);
                beginShape();
                
                vertex(0, -25);
                bezierVertex(0, -24, -2, -19, -4, -19);
                vertex(-2, -19);
                bezierVertex(-1, -18, -3, -13, -6, -13);
                vertex(-3, -13);
                bezierVertex(-2, -12, -4, -7, -8, -7);
                
                bezierVertex(-3, -5, 3, -5, 8, -7);
                bezierVertex(4, -7, 2, -12, 3, -13);
                vertex(6, -13);
                bezierVertex(3, -13, 1, -18, 2, -19);
                vertex(4, -19);
                bezierVertex(2, -19, 0, -24, 0, -25);
                
                endShape();
            }break;
        }
        
        popMatrix();
    };
    var drawBaobab = function(x, y){
        pushMatrix();
        translate(x, y);
        
        
        noStroke();
        fill(143, 98, 0);
        beginShape();
        
        vertex(3, -30);
        bezierVertex(15, 10, -15, 10, -3, -30);
        bezierVertex(-5, -30, -10, -30, -15, -35);
        vertex(-11, -35);
        bezierVertex(-10, -30, 10, -30, 11, -35);
        vertex(15, -35);
        bezierVertex(10, -30, 5, -30, 3, -30);
        
        endShape();
        
        stroke(104, 125, 9);
        line(-16, -35, -16, -26);
        line(13, -34, 13, -15);
        
        noStroke();
        fill(0, 130, 0);
        ellipse(-14, -35, 10, 4);
        ellipse(-5, -40, 20, 8);
        ellipse(-5, -35, 14, 6);
        ellipse(7, -37, 17, 7);
        ellipse(15, -35, 10, 4);
        ellipse(5, -42, 14, 6);
        ellipse(-5, -20, 10, 4);
        
        popMatrix();
    };
    
    var drawTemple = function(x, y, s){
        pushMatrix();
        translate(x, y);
        scale(s*0.075);
        
        drawPillar(-240, 0, 300);
        drawPillar(-40, 0, 300);
        drawPillar(160, 0, 300);
        drawTempleTop(-265, -300, 540);
        
        popMatrix();
    };
    var pillar = function(x, y, s){
        pushMatrix();
        translate(x, y);
        scale(s*0.075);
        
        drawPillar(-40, 0, 350);
        
        popMatrix();
    };
    var drawHouse1 = function(x, y, s, b){
        pushMatrix();
        translate(x, y);
        scale(s*0.05, abs(s)*0.05);
        
        stroke(82, 66, 38);
        fill(179, 164, 88);
        
        beginShape();
        
        vertex(100, -180);
        vertex(100, 0);
        vertex(-100, 0);
        vertex(-100, -180);
        vertex(0, -280);
        
        if(b){
            vertex(20, -260);
            vertex(30, -240);
            vertex(40, -230);
            vertex(30, -210);
            vertex(50, -210);
            vertex(60, -190);
            vertex(100, -180);
        }
        
        endShape(CLOSE);
        
        popMatrix();
    };
    var drawHouse2 = function(x, y, s, b){
        pushMatrix();
        translate(x, y);
        scale(s*0.05, abs(s)*0.05);
        
        stroke(82, 66, 38);
        fill(156, 141, 69);
        
        beginShape();
        
        vertex(150, -100);
        vertex(150, 0);
        vertex(-150, 0);
        vertex(-150, -100);
        vertex(0, -150);
        
        if(b){
            vertex(10, -130);
            vertex(20, -120);
            vertex(30, -110);
            vertex(50, -120);
            vertex(60, -110);
            vertex(70, -90);
            vertex(80, -80);
            vertex(100, -90);
            vertex(110, -100);
            vertex(120, -90);
            vertex(140, -80);
        }
        
        endShape(CLOSE);
        
        popMatrix();
    };
    var drawDome = function(x, y, s, b){
        pushMatrix();
        translate(x, y);
        scale(s*0.05, abs(s)*0.05);
        
        stroke(82, 66, 38);
        fill(166, 148, 76);
        
        rect(-100, -150, 200, 150);
        arc(0, -148, 200, 200, 181, 270);
        
        if(b){
            beginShape();
            
            vertex(0, -250);
            vertex(10, -230);
            vertex(0, -210);
            vertex(10, -200);
            vertex(20, -190);
            vertex(10, -180);
            vertex(0, -170);
            vertex(10, -160);
            vertex(0, -150);
            
            endShape();
            
            beginShape();
            
            vertex(0, -148);
            vertex(20, -160);
            vertex(30, -170);
            vertex(50, -160);
            vertex(70, -170);
            vertex(80, -180);
            vertex(90, -165);
            vertex(100, -148);
            
            endShape();
        }
        
        else{
            arc(0, -148, 200, 200, 270, 360);
        }
        
        popMatrix();
    };
    
    var drawZiggurat = function(x, y){
        pushMatrix();
        translate(x, y);
        
        drawTemple(0, -25, 1);
        
        strokeWeight(0.05);
        stroke(82, 66, 38);
        
        fill(148, 133, 67);
        quad(-25, -25, -50, -2, 50, -2, 25, -25);
        
        fill(166, 148, 76);
        for(var i = 0; i < 25; i += 5){
            rect(-25-i, i-25, 50+i*2, 5);
        }
        
        fill(163, 145, 74);
        rect(-10, -25, 20, 27);
        
        fill(148, 133, 67);
        rect(-10, -25, 5, 27);
        rect(5, -25, 5, 27);
        
        strokeWeight(1);
        
        popMatrix();
    };
    
    var drawMountain = function(x, y, s, c){
        pushMatrix();
        translate(x, y);
        scale(s || 1);
        
        noStroke();
        fill(c || 150);
        beginShape();
        
        vertex(20, 0);
        bezierVertex(10, -10, 5, -20, 0, -30);
        bezierVertex(-5, -20, -10, -10, -20, 0);
        bezierVertex(-15, 5, -10, 5, -5, 5);
        bezierVertex(5, 5, 10, 5, 20, 0);
        
        endShape();
        
        fill(220);
        beginShape();
        
        vertex(0, -30);
        vertex(-5, -20);
        bezierVertex(-2, -18, 2, -18, 5, -20);
        
        endShape();
        
        fill(0, 10);
        beginShape();
        
        vertex(0, -30);
        bezierVertex(-5, -20, -10, -10, -20, 0);
        bezierVertex(-15, 5, -10, 5, -5, 5);
        bezierVertex(0, -5, 0, -20, 0, -30);
        
        endShape();
        
        popMatrix();
    };
    
    // trees {
    noStroke();
    
    drawTree(60, 95, 1, 2);
    drawTree(90, 90, -1, 3);
    drawTree(120, 90, 1, 1);
    
    drawTree(45, 105, 1.1, 3);
    drawTree(80, 100, -1, 1);
    drawTree(105, 95, -0.9, 2);
    
    drawTree(35, 115, -1, 1);
    drawTree(65, 110, 1, 2);
    drawTree(95, 105, 1.1, 4);
    
    drawTree(55, 120, -1, 3);
    drawTree(80, 120, 1.1, 1);
    
    drawTree(35, 130, -1, 2);
    drawTree(65, 130, 1.1, 4);
    drawTree(90, 130, 0.9, 2);
    
    drawTree(25, 140, 1, 3);
    drawTree(55, 140, -1, 1);
    drawTree(75, 145, -1, 3);
    
    drawTree(40, 150, 1, 2);
    drawTree(65, 155, 1, 4);
    
    drawTree(30, 160, 1, 1);
    drawTree(60, 160, -1, 3);
    
    /*
    drawTree(45, 170, 1, 2);
    drawTree(75, 170, -1, 1);
    
    drawTree(40, 185, 1, 3);
    drawTree(65, 185, -1, 2);
    drawTree(90, 180, -1, 3);
    
    drawTree(30, 195, 1, 2);
    drawTree(60, 195, -1, 1);
    drawTree(85, 185, 1.1, 5);
    drawTree(95, 195, 1.2, 4);
    drawTree(110, 200, -1, 3);
    drawTree(125, 205, 0.9, 2);
    
    drawTree(40, 205, -1, 3);
    drawTree(70, 205, 1, 2);
    drawTree(100, 210, 1, 1);
    
    drawTree(30, 220, -1, 1);
    drawTree(60, 215, 1.1, 5);
    drawTree(80, 220, 1, 3);
    
    drawTree(45, 230, 1, 2);
    drawTree(70, 230, 1, 4);
    */ // unused trees
    
    drawTree(180, 90, 1, 2);
    drawTree(210, 90, -1, 3);
    
    drawTree(190, 100, 1, 1);
    
    drawTree(170, 110, 1, 3);
    drawTree(200, 110, -1, 2);
    
    drawTree(180, 125, 1.1, 4);
    drawTree(195, 120, 1, 5);
    
    drawTree(155, 130, -1, 1);
    drawTree(180, 135, 1, 2);
    drawTree(165, 145, -1, 3);
    
    
    drawTree(60, 330, 1, 1);
    drawTree(50, 335, 1.1, 5);
    drawTree(75, 340, -1, 2);
    
    drawTree(40, 340, 1, 3);
    drawTree(60, 345, -1, 1);
    drawTree(80, 345, 1.2, 5);
    drawTree(95, 350, 1.1, 4);
    
    drawTree(30, 350, 1, 2);
    drawTree(50, 350, 1.1, 5);
    drawTree(70, 355, -1, 3);
    
    drawTree(40, 355, 0.95, 1);
    drawTree(55, 360, 1.2, 4);
    drawTree(85, 360, 1, 1);
    
    drawTree(30, 365, 1, 3);
    drawTree(55, 370, -1, 1);
    drawTree(75, 365, 1.2, 5);
    
    drawTree(40, 375, 1.1, 4);
    drawTree(70, 375, -1, 2);
    drawTree(95, 375, 1, 1);
    
    drawTree(80, 385, 1.2, 4);
    drawTree(100, 380, 1.1, 5);
    drawTree(120, 380, 0.9, 3);
    
    
    drawTree(550, 120, 1.2, 4);
    
    drawTree(545, 130, 1, 1);
    drawTree(570, 130, -1, 3);
    
    drawTree(535, 140, 1, 2);
    drawTree(555, 140, 1.2, 4);
    drawTree(575, 140, -1, 2);
    drawTree(600, 145, -1, 3);
    
    drawTree(550, 150, 1, 3);
    drawTree(580, 150, 1, 1);
    
    drawTree(540, 160, -1, 1);
    drawTree(565, 160, -1, 2);
    
    drawTree(550, 170, -1, 3);
    drawTree(575, 165, 1, 1);
    drawTree(595, 165, 1.2, 5);
    
    drawTree(555, 180, -1, 2);
    drawTree(585, 175, 1, 3);
    drawTree(580, 185, -1, 1);
    
    drawTree(545, 190, -1, 3);
    drawTree(570, 190, 1.2, 4);
    drawTree(590, 190, 1.1, 5);
    
    drawTree(530, 195, 1.1, 5);
    drawTree(555, 200, 1, 2);
    drawTree(580, 200, 1, 1);
    
    drawTree(540, 205, -1, 1);
    drawTree(565, 210, -1, 3);
    drawTree(590, 210, -1, 2);
    
    drawTree(525, 220, 1, 3);
    drawTree(550, 220, 1, 2);
    drawTree(575, 220, 1, 1);
    
    drawTree(495, 230, -1, 2);
    drawTree(515, 230, 1.1, 5);
    drawTree(535, 230, 1, 1);
    drawTree(560, 230, -1, 3);
    drawTree(580, 230, 1, 4);
    
    drawTree(515, 240, 1, 3);
    drawTree(535, 240, 1.1, 4);
    drawTree(550, 240, 1.2, 5);
    
    drawTree(510, 250, -1, 1);
    drawTree(535, 250, -1, 2);
    drawTree(560, 250, 1, 3);
    drawTree(585, 245, 1, 1);
    
    drawTree(520, 260, -1, 3);
    drawTree(545, 260, 1, 1);
    drawTree(565, 255, 1.2, 4);
    
    drawTree(530, 270, 1, 2);
    
    
    drawBaobab(360, 330);
    // }
    
    // ruins {
    drawTemple(305, 165, 0.7);
    drawHouse1(303, 170, 1, true);
    drawHouse2(310, 172, 1);
    
    drawHouse2(350, 180, 1, true);
    drawDome(345, 185, 1);
    
    pillar(340, 155, 1);
    drawHouse1(347, 155, 1);
    drawDome(340, 160, -1, true);
    
    
    drawHouse1(425, 140, 1);
    drawHouse2(415, 145, 1.5, true);
    
    
    drawDome(490, 160, 1, true);
    pillar(480, 165, 1);
    drawHouse2(480, 165, 1.2);
    
    
    drawZiggurat(570, 320);
    // }
    
    // mountains {
    drawMountain(30, 235, 1.2, 135);
    drawMountain(10, 245, 1.3, 140);
    drawMountain(50, 245, 1, 145);
    drawMountain(60, 250, 0.7, 160);
    drawMountain(30, 255, 1.2);
    
    drawMountain(490, 30);
    drawMountain(535, 30, 1.1);
    drawMountain(570, 30, 0.9);
    drawMountain(510, 40, 1.2, 160);
    drawMountain(550, 35, 0.8, 170);
    // }
};

// the thumbnail image
var drawThumbnail = drawThumbnail || null;
var thumbnailImg = function(){
    pushMatrix();
    scale(1, 5/6);
    
    // this is to make sure everything is drawn
    levels[player.curLevel].x = 300;
    
    background(255);
    
    // the background
    pushMatrix();
    translate(0, 400);
    scale(0.3);
    
    newObj(GreenForestBackground, 0, 0, 1800).draw();
    
    popMatrix();
    
    // the water
    noStroke();
    fill(92, 167, 204);
    rect(0, 400, 600, 200);
    
    for(var i = 0; i < 1000; i++){
        var s = random(5, 15);
        
        fill(lerpColor(color(92, 167, 204), color(random(150, 255)), random(0.25, 0.75)), random(30));
        ellipse(random(600), random(400, 600), s*3, s);
    }
    
    // water lilies
    fill(0, 150, 0);
    arc(400, 550, 50, 15, 40, 380);
    arc(360, 530, 40, 12, 120, 460);
    arc(330, 560, 60, 18, 310, 655);
    
    for(var i = 30; i <= 150; i += 20){
        pushMatrix();
        translate(400, 550);
        rotate(i);
        
        fill(217, 139, 153);
        
        if((i-30)%40){
            scale(0.8);
            
            fill(181, 106, 120);
        }
        
        bezier(-1, 0, -8, 4, -12, 4, -20, 0);
        bezier(1, 0, -8, -4, -12, -4, -20, 0);
        
        popMatrix();
    }
    
    // the opposite bank
    for(var i = 0; i < 20; i++){
        pushMatrix();
        translate(0, 40-i);
        
        fill(lerpColor(color(105, 49, 0), color(107, 156, 0), i/20));
        beginShape();
        
        vertex(0, 400);
        vertex(0, 450);
        bezierVertex(80, 450, 80, 420, 160, 420);
        bezierVertex(190, 420, 190, 440, 210, 440);
        bezierVertex(230, 440, 230, 410, 270, 410);
        bezierVertex(290, 410, 290, 430, 350, 430);
        bezierVertex(420, 430, 420, 450, 490, 450);
        bezierVertex(550, 450, 550, 480, 600, 480);
        vertex(600, 350);
        
        bezierVertex(450, 300, 400, 340, 350, 340);
        bezierVertex(300, 340, 200, 280, 0, 330);
        
        endShape();
        
        popMatrix();
    }
    
    // the palm trees
    pushMatrix();
    // translate(300, 380);
    scale(0.6);
    
    drawPalm(200, 620, 13, 1.7);
    drawPalm(520, 650, 15, -1.3);
    drawPalm(720, 680, 14, 1.5);
    
    popMatrix();
    
    // the first layer of foliage
    drawPlant4(520, 420, -0.9);
    drawPlant5(300, 410, 0.8);
    drawPlant1(370, 420, 0.6);
    drawPlant3(450, 440, -1.5);
    drawPlant6(180, 410, 0.7);
    drawPlant3(220, 420, 1);
    drawPlant6(110, 420, -0.7);
    drawPlant5(40, 440, -1);
    drawPlant8(380, 430, -1.2);
    drawPlant8(150, 420, 1);
    
    // the second layer of foliage
    drawRock(195, 490, 0.8);
    drawPlant7(215, 490, -0.9);
    drawPlant2(350, 480, -0.8);
    drawPlant7(500, 510, 1.2);
    
    // the last layer of foliage
    drawPillar(30, 650, 450);
    drawIvy(70, 500, 5, -80);
    drawPlant4(60, 620, 1.3);
    drawPlant1(250, 620, -1);
    drawPlant3(150, 620, 2.1);
    drawTreeTrunk(580, 600, 1.1, 2);
    drawTreeBranch(520, 50, -250);
    newObj(RuinsPlatform, 540, 560, 2, 1).draw();
    drawPlant2(520, 610, 1.2);
    
    popMatrix();
};

// the menu image
var menu = menu || null;
var menuImg = function(){
    pushMatrix();
    translate(300, 250);
    scale(9/10);
    translate(-300, -250);
    
    pushMatrix();
    translate(0, 400);
    scale(0.5);
    
    newObj(ForestBackground, 0, 0, width).draw();
    
    popMatrix();
    
    newObj(Ground, -100, 300, width/200+1, 230).draw();
    
    
    drawPlant4(20, 530, 1.3);
    drawPlant2(250, 530, 1.3);
    drawPlant1(120, 550, 1.1);
    drawPlant5(590, 550, 1.2);
    drawPlant1(480, 540, -0.8);
    drawPlant3(360, 550, 2.2);
    
    popMatrix();
};

// the tomb image
var drawTomb;
var tombImg = function(){
    /*
    levels[player.curLevel].x = 300;
    
    // the background
    newObj(TemplePlatform, -50, -50, 7, 6).draw();
    
    noStroke();
    fill(0, 120);
    rect(0, 0, width, height);
    */
    
    // the coffin {
    pushMatrix();
    translate(-115, -250);
    
    fill(110, 61, 0);
    rect(125, 300, 350, 100);
    
    strokeWeight(4);
    stroke(66, 34, 0);
    fill(66, 34, 0);
    
    bezier(115, 300, 200, 285, 400, 285, 485, 300);
    line(115, 300, 485, 300);
    line(123, 310, 477, 310);
    line(123, 373, 477, 373);
    line(123, 380, 477, 380);
    
    // runes on the coffin
    strokeWeight(2);
    noFill();
    
    line(135, 330, 135, 350);
    line(135, 330, 145, 335);
    line(135, 335, 145, 340);
    line(145, 335, 145, 350);
    
    line(165, 330, 165, 350);
    bezier(165, 340, 175, 340, 175, 335, 175, 330);
    bezier(165, 340, 175, 340, 175, 345, 175, 351);
    
    line(200, 330, 200, 350);
    line(200, 330, 195, 335);
    
    line(230, 330, 225, 350);
    line(230, 330, 235, 350);
    
    line(255, 330, 255, 350);
    bezier(255, 340, 265, 340, 265, 335, 265, 330);
    bezier(255, 340, 265, 340, 265, 345, 265, 351);
    
    ellipse(285, 340, 4, 4);
    
    line(305, 330, 305, 350);
    line(305, 330, 310, 335);
    line(310, 335, 315, 330);
    line(305, 335, 310, 340);
    line(310, 340, 315, 335);
    
    line(335, 330, 335, 350);
    line(335, 330, 345, 335);
    line(335, 335, 345, 340);
    line(345, 335, 345, 350);
    
    line(370, 330, 370, 350);
    line(365, 335, 370, 330);
    line(370, 330, 375, 335);
    
    line(400, 330, 395, 335);
    line(400, 330, 405, 335);
    line(395, 335, 400, 340);
    line(405, 335, 400, 340);
    line(400, 340, 400, 350);
    
    line(425, 330, 425, 350);
    line(435, 330, 435, 350);
    line(425, 338, 435, 342);
    
    line(460, 330, 460, 350);
    line(460, 330, 455, 335);
    line(460, 330, 465, 335);
    
    strokeWeight(1);
    
    fill(79, 43, 0);
    rect(110, 385, 380, 15);
    
    popMatrix();
    
    // }
    
    // noLoop();
};

// functions to set up graphics during loading
var loadFuncs = [
    function(img, xOff, yOff, w, h){
        drawPlant1 = function(x, y, s){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = width/2-levels[player.curLevel].y;
            
            if(x+tx > -abs(s)*(w-xOff) && x+tx < width+abs(s)*xOff){
                if(y+ty > -abs(s)*(h-yOff) && y+ty < height+abs(s)*yOff*2){
                    if(!s){
                        s = 1;
                    }
                    
                    pushMatrix();
                    translate(x, y);
                    scale(s, abs(s));
                    
                    image(img, -xOff, -yOff, w, h);
                    
                    popMatrix();
                }
            }
        };
    },
    function(img, xOff, yOff, w, h){
        drawPlant2 = function(x, y, s){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = width/2-levels[player.curLevel].y;
            
            if(x+tx > -abs(s)*(w-xOff) && x+tx < width+abs(s)*xOff){
                if(y+ty > -abs(s)*(h-yOff) && y+ty < height+abs(s)*yOff*2){
                    if(!s){
                        s = 1;
                    }
                    
                    pushMatrix();
                    translate(x, y);
                    scale(s, abs(s));
                    
                    image(img, -xOff, -yOff, w, h);
                    
                    popMatrix();
                }
            }
        };
    },
    function(img, xOff, yOff, w, h){
        drawPlant3 = function(x, y, s){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = width/2-levels[player.curLevel].y;
            
            if(x+tx > -abs(s)*(w-xOff) && x+tx < width+abs(s)*xOff){
                if(y+ty > -abs(s)*(h-yOff) && y+ty < height+abs(s)*yOff*2){
                    if(!s){
                        s = 1;
                    }
                    
                    pushMatrix();
                    translate(x, y);
                    scale(s, abs(s));
                    
                    image(img, -xOff, -yOff, w, h);
                    
                    popMatrix();
                }
            }
        };
    },
    function(img, xOff, yOff, w, h){
        drawPlant4 = function(x, y, s){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = width/2-levels[player.curLevel].y;
            
            if(x+tx > -abs(s)*(w-xOff) && x+tx < width+abs(s)*xOff){
                if(y+ty > -abs(s)*(h-yOff) && y+ty < height+abs(s)*yOff*2){
                    if(!s){
                        s = 1;
                    }
                    
                    pushMatrix();
                    translate(x, y);
                    scale(s, abs(s));
                    
                    image(img, -xOff, -yOff, w, h);
                    
                    popMatrix();
                }
            }
        };
    },
    function(img, xOff, yOff, w, h){
        drawPlant5 = function(x, y, s){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = width/2-levels[player.curLevel].y;
            
            if(x+tx > -abs(s)*(w-xOff) && x+tx < width+abs(s)*xOff){
                if(y+ty > -abs(s)*(h-yOff) && y+ty < height+abs(s)*yOff*2){
                    if(!s){
                        s = 1;
                    }
                    
                    pushMatrix();
                    translate(x, y);
                    scale(s, abs(s));
                    
                    image(img, -xOff, -yOff, w, h);
                    
                    popMatrix();
                }
            }
        };
    },
    function(img, xOff, yOff, w, h){
        drawPlant6 = function(x, y, s){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = width/2-levels[player.curLevel].y;
            
            if(x+tx > -abs(s)*(w-xOff) && x+tx < width+abs(s)*xOff){
                if(y+ty > -abs(s)*(h-yOff) && y+ty < height+abs(s)*yOff*2){
                    if(!s){
                        s = 1;
                    }
                    
                    pushMatrix();
                    translate(x, y);
                    scale(s, abs(s));
                    
                    image(img, -xOff, -yOff, w, h);
                    
                    popMatrix();
                }
            }
        };
    },
    function(img, xOff, yOff, w, h){
        drawPlant7 = function(x, y, s){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = width/2-levels[player.curLevel].y;
            
            // if(x+tx > -abs(s)*(w-xOff) && x+tx < width+abs(s)*xOff){
                // if(y+ty > -abs(s)*(h-yOff) && y+ty < height+abs(s)*yOff*2){
                    if(!s){
                        s = 1;
                    }
                    
                    pushMatrix();
                    translate(x, y);
                    scale(s, abs(s));
                    
                    image(img, -xOff, -yOff, w, h);
                    
                    popMatrix();
                // }
            // }
        };
    },
    function(img, xOff, yOff, w, h){
        drawPlant8 = function(x, y, s){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = width/2-levels[player.curLevel].y;
            
            if(x+tx > -abs(s)*(w-xOff) && x+tx < width+abs(s)*xOff){
                if(y+ty > -abs(s)*(h-yOff) && y+ty < height+abs(s)*yOff*2){
                    if(!s){
                        s = 1;
                    }
                    
                    pushMatrix();
                    translate(x, y);
                    scale(s, abs(s));
                    
                    image(img, -xOff, -yOff, w, h);
                    
                    popMatrix();
                }
            }
        };
    },
    function(img, xOff, yOff, w, h){
        drawRock = function(x, y, s){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = width/2-levels[player.curLevel].y;
            
            if(x+tx > -abs(s)*(w-xOff) && x+tx < width+abs(s)*xOff){
                if(y+ty > -abs(s)*(h-yOff) && y+ty < height+abs(s)*yOff*2){
                    if(!s){
                        s = 1;
                    }
                    
                    pushMatrix();
                    translate(x, y);
                    scale(s, abs(s));
                    
                    image(img, -xOff, -yOff, w, h);
                    
                    popMatrix();
                }
            }
        };
    },
    function(img, xOff, yOff, w, h){
        drawCloud1 = function(x, y, wth, hgt){
            pushMatrix();
            translate(x+w/2, y+h/2);
            scale(wth, hgt);
            translate(-w/2, -h/2);
            
            image(img, xOff, yOff, w, h);
            
            popMatrix();
        };
    },
    function(img, xOff, yOff, w, h){
        drawCloud2 = function(x, y, wth, hgt){
            pushMatrix();
            translate(x+w/2, y+h/2);
            scale(wth, hgt);
            translate(-w/2, -h/2);
            
            image(img, xOff, yOff, w, h);
            
            popMatrix();
        };
    },
    function(img, xOff, yOff, w, h){
        drawCloud3 = function(x, y, wth, hgt){
            pushMatrix();
            translate(x+w/2, y+h/2);
            scale(wth, hgt);
            translate(-w/2, -h/2);
            
            image(img, xOff, yOff, w, h);
            
            popMatrix();
        };
    },
    function(img, xOff, yOff, w, h){
        drawPalmTop = function(x, y, r, s){
            if(!s){
                s = 1;
            }
            
            pushMatrix();
            translate(x, y-15);
            scale(s, abs(s));
            rotate(r+10);
            
            image(img, -xOff, -yOff, w, h);
            
            popMatrix();
        };
    },
    function(img, xOff, yOff, w, h){
        drawTreeTop = function(x, y, s){
            if(!s){
                s = 300;
            }
            
            pushMatrix();
            translate(x, y);
            scale(s/300, (1+abs(s)/300)/2);
            
            image(img, -xOff, -yOff, w, h);
            
            popMatrix();
        };
    },
    
    function(img){
        caveSection = function(x, y, w, h){
            image(img, x, y, w, h);
        };
    },
    
    function(img){
        templeBlock = function(x, y, r){
            pushMatrix();
            translate(x+50, y+50);
            rotate(r);
            translate(-50, -50);
            
            image(img, 0, 0, 100, 100);
            
            popMatrix();
        };
    },
    function(img, xOff, yOff, w, h){
        drawTempleChamber = function(x, y, r, s){
            if(!s){
                s = 1;
            }
            
            pushMatrix();
            translate(x+100*abs(s), y+100*abs(s));
            rotate(r);
            scale(s, abs(s));
            translate(-100, -300);
            
            image(img, xOff, yOff, w, h);
            
            popMatrix();
        };
    },
    
    function(img){
        runes[0].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[1].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[2].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[3].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[4].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[5].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[6].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[7].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[8].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[9].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    function(img){
        runes[10].image = function(x, y, s){
            image(img, x, y, s, s);
        };
    },
    
    function(){},
    function(){},
    function(){},
    function(){},
    function(){},
    function(img){
        arthor = function(x, y, s){
            pushMatrix();
            translate(x, y);
            scale(s || 1);
            
            image(img, -300, -150);
            
            popMatrix();
        };
    },
    function(img){
        menu = function(){
            pushMatrix();
            translate(300, 250);
            scale(10/9);
            
            image(img, -300, -250);
            
            popMatrix();
        };
    },
    function(img){
        drawMap = function(){
            image(img, 0, 0);
        };
    },
    function(img){
        drawTomb = function(x, y){
            image(img, x, y-350);
        };
    },
    function(img){
        blankImg = img;
    },
    function(img){
        drawThumbnail = function(){
            image(img, 0, 0);
        };
    }
];

// level prototype {
var z0; // background
var z1; // stuff drawn just beneath the player
var z2; // stuff drawn just on top of the player
var z3; // foreground

// level constructor and renderer
var Level = function(x, y, w, h, n){
    this.posX = x;
    this.posY = y;
    
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    this.distX = 0;
    
    this.nxt = n;
    
    this.completed = false;
    this.locked = true;
};
Level.prototype.render = function(){
    if(player.y >= this.h+400){
        player.hearts = 0;
        player.y = this.h+400;
    }
    
    if(player.y === this.h+400){
        player.down = false;
    }
    
    if(player.x <= 0){
        player.left = false;
    }
    
    if(player.x >= this.w){
        player.right = false;
    }
    
    if(keys[82]){
        player.hearts = 0;
    }
    
    if(player.hearts <= 0){
        trans.active = true;
        trans.nxt = "Game";
        
        if(trans.size === 250){
            player.x = player.startPos.x;
            player.y = player.startPos.y;
            
            this.x = player.startPos.x;
            this.y = player.startPos.y;
            
            if(player.x < width/2){
                this.distX = 0;
            }
            
            else{
                this.distX = 80;
            }
            
            player.directn = 1;
            
            player.hearts = 3;
            player.cogs = 0;
            player.keys = 0;
            
            heartBoost.filled = true;
            
            resetLevel = true;
        }
    }
    
    player.move();
    
    if(player.x < width/2){
        this.x = width/2;
    }
    
    else if(player.x > this.w-width/2){
        this.x = this.w-width/2;
    }
    
    else{
        this.x = player.x;
    }
    
    if(player.directn === 1){
        if(this.distX < 80 && player.x > width/2-80){
            this.distX += 8;
        }
    }
    
    else if(player.directn === -1){
        if(this.distX > -80 && player.x < this.w-width/2+80){
            this.distX -= 8;
        }
    }
    
    if(this.x > this.w-width/2-this.distX){
        this.distX = this.w-this.x-width/2;
    }
    
    if(this.x < width/2-this.distX){
        this.distX = width/2-this.x;
    }
    
    if(player.y-60 > this.h-height/2){
        this.y = this.h-height/2;
    }
    
    else{
        this.y = player.y-60;
    }
    
    player.update();
    
    // z0 {
    pushMatrix();
    scale(0.6);
    translate(width/2-this.x-this.distX, height/2-this.y);
    z0();
    popMatrix();
    // }
    
    // z1 and z2 {
    pushMatrix();
    translate(width/2-this.x-this.distX, height/2-this.y);
    z1();
    player.draw();
    rockDust();
    z2();
    
    // sparkles
    for(var i = 0; i < sparkles.length; i++){
        if(sparkles[i].on){
            sparkles[i].display();
        }
    }
    
    popMatrix();
    // }
    
    // z3 {
    pushMatrix();
    scale(1.2);
    translate(width/2-this.x-this.distX, height/2-this.y);
    z3();
    popMatrix();
    // }
    
    // tutorial
    if(player.curLevel === 0){
        tutorial();
    }
    
    // taking photos
    takePhotos();
    
    // player stats
    player.showStats();
    
    resetLevel = false;
};
Level.prototype.start = function(){
    this.x = this.posX;
    this.y = this.posY;
    
    if(this.x < width/2){
        this.distX = 0;
    }
    else{
        this.distX = 80;
    }
    
    player.x = this.x;
    player.y = this.y;
    
    player.px = player.x;
    player.py = player.y;
    
    player.directn = 1;
    player.startPos = {x: this.x, y: this.y};
    
    player.hearts = 3;
    player.cogs = 0;
    player.keys = 0;
    rocks = [];
    cogs = [];
};
// }

// level building {
var names = ["Tutorial", "The Three Trials", "Owl Mania", "Dark Cavern", "Dragonfly Marsh", "Twilight Valley", "Treetop Runway", "Baobab Bound", "The Lost City", "Wonky Waterway", "Lost Labyrinth", "Dungeons of Arthor", "Hummingbird March", "Snail Slope", "Copan Temple", "Hidden Level"];

if(!levels.length){
    levels[0] = newObj(Level, 200, 250, 5000, 600, [1]);
    levels[0].init = function(){
        this.start();
        
        var bg1 = newObj(ForestBackground, 0, 1000, 5000);
        
        var g2 = newObj(Ground, -150, 300, 1, 200);
        var g3 = newObj(Ground, 900, 350, 2, 150);
        var g1 = newObj(Ground, -50, 500, 9, 200);
        var g4 = newObj(Ground, 2000, 500, 1, 200);
        var g5 = newObj(Ground, 2450, 500, 3, 200);
        var g6 = newObj(Ground, 3850, 500, 7, 200);
        
        var cog1 = newObj(Cog, 650, 350);
        var cog2 = newObj(Cog, 2700, 350);
        var cog3 = newObj(Cog, 3450, -100);
        
        var c1 = newObj(Coin, 1450, 200);
        var c2 = newObj(Coin, 1500, 200);
        var c3 = newObj(Coin, 1550, 200);
        
        var c4 = newObj(Coin, 4215, 300);
        var c5 = newObj(Coin, 4400, 300);
        var c6 = newObj(Coin, 4585, 300);
        
        var c7 = newObj(Coin, 3400, -100);
        var c8 = newObj(Coin, 3500, -100);
        
        var s1 = newObj(Spike, 1700, 600, 4);
        
        var t1 = newObj(TreeTop, 2400, 140, 300);
        var t2 = newObj(TreeTop, 2640, -50, -250);
        
        var t3 = newObj(TreeTop, 3025, 250, 300);
        var t4 = newObj(TreeTop, 3250, 100, -250);
        var t5 = newObj(TreeTop, 3450, -15, 300);
        
        var v1 = newObj(Vine, 3450, 0, 500);
        
        var p1 = newObj(RuinsPlatform, 4100, 450, 12, 1);
        
        var exit = newObj(Exit, 5000, 500);
        
        z0 = function(){
            background(255);
            
            bg1.draw();
        };
        
        z1 = function(){
            s1.display();
            
            g2.display();
            g3.display();
            g1.display();
            g4.display();
            g5.display();
            g6.display();
            
            // drawPalm(160, 500, 13, 1.0);
            // drawPalm(450, 500, 16, -1.5);
            drawPlant5(160, 500);
            drawPlant4(450, 500);
            
            drawPlant4(4650, 490, 1);
            
            drawTreeTrunk(3250, 600);
            drawTreeTrunk(3250, 101);
            drawTreeTrunk(3250, -398);
            drawTreeBranch(3200, 325, -200);
            drawTreeBranch(3300, 50, 200);
            
            // tutorial();
            
            t3.display();
            
            v1.display();
            
            exit.display();
        };
        
        z2 = function(){
            cog1.display();
            cog2.display();
            c1.display();
            c2.display();
            c3.display();
            
            drawRock(1740, 605, 1);
            drawPlant3(1700, 600);
            
            drawPlant2(2170, 600, -1);
            drawPlant3(2120, 600, 1.4);
            drawPlant1(2000, 600, -0.6);
            drawPlant4(2070, 600, -0.9);
            
            drawPlant3(2460, 600, -1);
            t4.display();
            t5.display();
            
            c7.display();
            c8.display();
            cog3.display();
            
            p1.display();
            
            c4.display();
            c5.display();
            c6.display();
            
            drawPillar(4175, 450, 370);
            drawPillar(4360, 450, 370);
            drawPillar(4545, 450, 370);
            
            drawPlant2(4350, 500, 1);
            
            drawIvy(4400, 330, 4, -80, "coil");
            
            drawTempleTop(4150, 80, 500);
        };
        
        z3 = function(){
            drawPlant2(110, 520, -1);
            drawPlant1(50, 520, 0.7);
            drawPlant3(190, 520, -2);
            
            drawPlant2(500, 520, 1);
            drawPlant3(545, 520, 1.4);
            drawPlant1(410, 520, -1);
            
            drawPillar(650, 530, 400);
            drawPillar(850, 530, 400);
            drawPillar(1050, 530, 400);
            
            drawIvy(690, 380, 4, 80, "coil");
            
            drawPlant1(1650, 520, 0.9);
            
            drawPlant4(1250, 520);
            
            drawTreeTrunk(2600, 520);
            drawTreeTrunk(2600, 21);
            drawTreeBranch(2550, 200, -200);
            
            t1.draw();
            t2.draw();
            
            drawPlant1(2600, 550);
            
            drawRock(4120, 530, 0.7);
            drawPlant2(4000, 520, -1);
            drawPlant1(4050, 520, -0.8);
            
            drawPlant5(4400, 520, -1);
            drawPlant3(4250, 520);
        };
    };
    levels[0].locked = false;
    
    levels[1] = newObj(Level, 200, 250, 8500, 600, [2]);
    levels[1].init = function(){
        this.start();
        
        var bg1 = newObj(ForestBackground, 0, 1000, this.w);
        
        var cog1 = newObj(Cog, 4200, -250);
        var cog2 = newObj(Cog, 6150, -300);
        var cog3 = newObj(Cog, 8050, -120);
        
        var g1 = newObj(Ground, -50, 500, 4, 200);
        var g2 = newObj(Ground, 550, 350, 2, 250);
        var g3 = newObj(Ground, 1250, 350, 1, 250);
        var g4 = newObj(Ground, 1400, 500, 3, 200);
        var g5 = newObj(Ground, 2550, 500, 4, 200);
        var g6 = newObj(Ground, 3600, 500, 10, 200);
        var g7 = newObj(Ground, 4350, 300, 1, 300);
        var g8 = newObj(Ground, 5850, 500, 14, 200);
        
        var s1 = newObj(Spike, 2200, 600, 2);
        
        var b1 = newObj(Button, 750, 325);
        var b2 = newObj(Button, 2000, 570);
        var b3 = newObj(Button, 3050, 500);
        var b4 = newObj(Button, 5250, 500);
        var b5 = newObj(Button, 7100, 175);
        
        var b1Pressed = false;
        
        var p1 = newObj(Grass, 1000, 550, 1, {directn: "vert", dist: -200, type: "straight"});
        var p2 = newObj(Grass, 3375, 500, 1, {directn: "vert", dist: -150, type: "straight"});
        var p3 = newObj(Grass, 5200, 200, 2);
        var p4 = newObj(Grass, 5625, 500, 1, {directn: "vert", dist: -500, type: "oscil"});
        var p6 = newObj(RuinsPlatform, 5850, -150, 12, 1);
        var p7 = newObj(RuinsPlatform, 5550, 550, 7, 1);
        var p8 = newObj(RuinsPlatform, 5850, 450, 12, 1);
        var p9 = newObj(RuinsPlatform, 7100, 200, 4, 1);
        var p10 = newObj(Grass, 7325, 510, 1, {directn: "vert", dist: -300, type: "oscil"});
        
        var t1 = newObj(TreeTop, 3700, 200, 300);
        var t2 = newObj(TreeTop, 3950, 50, -300);
        var t3 = newObj(TreeTop, 4200, -100, 300);
        var t4 = newObj(TreeTop, 7700, -100, 300);
        var t5 = newObj(TreeTop, 8050, 0, -350);
        var t6 = newObj(TreeTop, 5050, 50, 300);
        var t7 = newObj(TreeTop, 4800, -200, -300);
        var t8 = newObj(TreeTop, 2450, 0, 300);
        var t9 = newObj(TreeTop, 3050, -50, -300);
        
        var r1 = newObj(Rock, 1700, 500);
        var r2 = newObj(Rock, 4200, 500);
        var r3 = newObj(Rock, 5350, 200);
        var r4 = newObj(Rock, 6850, 500);
        
        var f1 = newObj(FlyTrap, 2800, 520, -1.5);
        
        var c1 = newObj(Coin, 1300, 150);
        var c2 = newObj(Coin, 1350, 150);
        var c3 = newObj(Coin, 1400, 150);
        
        var c4 = newObj(Coin, 2300, 300);
        var c5 = newObj(Coin, 2350, 300);
        var c6 = newObj(Coin, 2400, 300);
        
        var c7 = newObj(Coin, 3700, 50);
        var c8 = newObj(Coin, 3950, -100);
        
        var c9 = newObj(Coin, 6050, -300);
        var c10 = newObj(Coin, 6250, -300);
        
        var c11 = newObj(Coin, 7650, -300);
        var c12 = newObj(Coin, 7700, -300);
        var c13 = newObj(Coin, 7750, -300);
        
        var exit = newObj(Exit, 8500, 500);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            drawRock(30, 500, 0.7);
            
            b2.display();
            s1.display(!b2.press);
            
            drawTreeTrunk(3950, 500);
            drawTreeTrunk(3950, 0);
            drawTreeTrunk(3950, -500);
            
            drawTreeBranch(3900, 280, -200);
            drawTreeBranch(4000, -20, 200);
            
            drawPlant2(3930, 500);
            
            p7.display();
            
            // p10.draw();
            
            drawTreeTrunk(7950, 500);
            drawTreeTrunk(7950, 0);
            drawTreeTrunk(7950, -500);
            
            drawTreeBranch(7900, -20, -200);
            drawTreeBranch(8000, 50, 100);
            
            g1.display();
            g2.display();
            g3.display();
            g4.display();
            g5.display();
            g7.display(); // this is on purpose!
            g6.display();
            g8.display();
            
            p10.display(b5.press);
            
            b1.display();
            
            if(b1.press){
                b1Pressed = true;
            }
            
            p1.display(b1Pressed);
            r1.display();
            
            b3.display();
            p2.display(b3.press);
            r2.display();
            
            cog1.display();
            
            drawPlant4(4500, 500, -1);
            drawPlant1(4400, 500, -0.7);
            
            p3.display();
            b4.display();
            p4.display(b4.press);
            r3.display();
            
            cog2.display();
            
            r4.display();
            b5.display();
            
            cog3.display();
            
            exit.display();
            
            if(resetLevel){
                b1Pressed = false;
            }
        };
        
        z2 = function(){
            c1.display();
            c2.display();
            c3.display();
            
            c4.display();
            c5.display();
            c6.display();
            
            c7.display();
            c8.display();
            
            c9.display();
            c10.display();
            
            c11.display();
            c12.display();
            c13.display();
            
            drawPlant2(2000, 600, -0.5);
            
            drawRock(1500, 610);
            drawPlant2(1650, 600, -1);
            drawRock(1800, 610, 0.6);
            drawPlant3(1900, 600, -1.4);
            
            drawPlant5(2580, 600, -1);
            
            drawPlant3(3300, 600, -2);
            drawPlant1(3600, 600, -1);
            
            t1.display();
            t2.display();
            t3.display();
            
            p8.display();
            drawPillar(5920, 450, 550);
            drawPillar(6120, 450, 550);
            drawPillar(6320, 450, 550);
            p6.display();
            
            drawPlant3(5550, 600, 1.4);
            drawPlant1(5900, 600, -0.7);
            
            p9.display();
            
            t4.display();
            t5.display();
        };
        
        z3 = function(){
            drawPlant2(150, 550, -1.5);
            drawPlant3(80, 550, 1.8);
            
            drawPlant5(630, 550, 1.7);
            drawPlant4(450, 550);
            drawPlant1(800, 550, 1.2);
            
            drawPlant4(1350, 550, -1.3);
            drawPlant3(1500, 550, -1.7);
            drawPlant2(1750, 550, 1.2);
            drawPlant1(1650, 550, 1.0);
            drawPlant1(1820, 550, -0.7);
            
            f1.draw();
            
            drawTreeBranch(2700, 100, -300, 100);
            drawTreeBranch(2800, 50, 300, 100);
            drawTreeTrunk(2750, 520, 1.2, 2);
            drawPlant4(2650, 550);
            drawPlant1(2760, 550, 0.7);
            t8.draw();
            t9.draw();
            
            drawRock(2950, 540, 0.8);
            
            drawPlant5(3100, 540, 1);
            
            drawPlant6(3800, 620, 1.4);
            drawPlant6(3900, 620, -1.3);
            drawPlant6(4000, 610, 1.4);
            drawPlant6(4100, 620, -1.2);
            drawPlant6(4200, 610, 1.3);
            drawPlant6(4300, 620, -1.2);
            drawPlant6(4400, 620, 1.3);
            drawPlant6(4500, 600, -1.4);
            drawPlant6(4600, 610, 1.2);
            
            drawTreeTrunk(4800, 520);
            drawTreeTrunk(4800, 20);
            drawTreeBranch(4850, 120, 200);
            t6.draw();
            t7.draw();
            
            drawPlant6(4700, 620, -1.4);
            drawPlant6(4900, 620, 1.3);
            drawPlant6(5000, 620, -1.2);
            
            drawPlant5(6400, 550, -1);
            drawPlant1(6580, 580, -1);
            drawPlant2(6780, 530, -1);
            drawPlant6(6700, 580, 1);
            drawPlant3(6900, 580, -2);
            drawPlant4(7050, 580, 0.8);
            drawPlant6(7180, 640, -1.5);
            drawPalmTop(7320, 560, 180, -0.7);
            drawPlant3(7500, 580, 2);
            drawPlant5(7660, 580);
            drawPlant1(7800, 580, -1);
            drawPlant2(7900, 530);
            drawPlant4(8000, 580, -0.9);
            drawPalmTop(8100, 560, 180, 0.7);
            drawPlant6(8250, 580, 1.2);
            drawPlant5(8400, 580, -1.4);
        };
    };
    
    levels[2] = newObj(Level, 400, 250, 8000, 600, [3, 4]);
    levels[2].init = function(){
        this.start();
        this.distX = 80;
        
        var bg1 = newObj(ForestBackground, 0, 1000, this.w);
        
        var bg2 = newObj(ForestForeground, 2850, 520, 2400);
        var bg3 = newObj(ForestForeground, 5950, 520, 2000);
        
        var cog1 = newObj(Cog, 1050, -150);
        var cog2 = newObj(Cog, 3800, -100);
        var cog3 = newObj(Cog, 7050, -250);
        
        var h1 = newObj(Heart, 4100, -50);
        
        var c1 = newObj(Chest, 100, 500, -1, [Coin, Coin, Coin, Coin, Coin]);
        
        var c2 = newObj(Coin, 1250, 0);
        
        var c3 = newObj(Coin, 3900, 400);
        var c4 = newObj(Coin, 3950, 400);
        var c5 = newObj(Coin, 4000, 400);
        
        var c6 = newObj(Coin, 7850, 400);
        var c7 = newObj(Coin, 7900, 400);
        var c8 = newObj(Coin, 7950, 400);
        
        var c9 = newObj(Coin, 7350, -300);
        var c10 = newObj(Coin, 7400, -300);
        var c11 = newObj(Coin, 7450, -300);
        
        var g1 = newObj(Ground, -50, 500, 4, 150);
        var g2 = newObj(Ground, 2850, 500, 12, 150);
        var g3 = newObj(Ground, 4200, 300, 1, 300);
        var g4 = newObj(Ground, 5950, 500, 11, 150);
        
        var t1 = newObj(TreeTop, 1050, 0, 300);
        var t2 = newObj(TreeTop, 1250, 150, -250);
        var t3 = newObj(TreeTop, 1500, 250, 300);
        var t4 = newObj(TreeTop, 1800, 200, -300);
        var t5 = newObj(TreeTop, 2100, 300, 400);
        
        var t6 = newObj(TreeTop, 3800, 70, 300);
        var t7 = newObj(TreeTop, 4080, 100, -300);
        
        var t8 = newObj(TreeTop, 7050, -50, 300);
        var t9 = newObj(TreeTop, 7400, -150, -400);
        var t10 = newObj(TreeTop, 7750, -250, 300);
        
        var v1 = newObj(Vine, 1050, 0, 450);
        
        var e1 = newObj(Owl, 2150, 200, {dist: 0});
        
        var e2 = newObj(Owl, 2400, 350, {dist: 0});
        var e3 = newObj(Owl, 2550, 350, {dist: 0});
        var e4 = newObj(Owl, 2700, 350, {dist: 0});
        
        var e5 = newObj(Owl, 3400, 200, {directn: "horz", dist: 400});
        var e6 = newObj(Owl, 3800, 100, {directn: "horz", dist: -400});
        
        var e7 = newObj(Owl, 4700, 440, {directn: "vert", dist: -300});
        var e8 = newObj(Owl, 4900, 140, {directn: "vert", dist: 300});
        var e9 = newObj(Owl, 5100, 440, {directn: "vert", dist: -300});
        
        var e10 = newObj(Owl, 5350, 400, {directn: "horz", dist: 200});
        var e11 = newObj(Owl, 5650, 400, {directn: "horz", dist: 200});
        
        var e12 = newObj(Owl, 7300, 400, {directn: "vert", dist: -200});
        
        var e13 = newObj(Owl, 6750, 50, {directn: "horz", dist: 200});
        
        var r1 = newObj(Rock, 3200, 500);
        var r2 = newObj(Rock, 7550, 300);
        
        var p1 = newObj(RuinsPlatform, 5200, 550, 16, 1);
        var p2 = newObj(RuinsPlatform, 5325, 200, 11, 3);
        
        var p3 = newObj(Grass, 6200, 200, 1, {directn: "horz", dist: 300, type: "straight"});
        
        var p4 = newObj(Grass, 7400, 300, 2);
        
        var b1 = newObj(Button, 6700, 500);
        
        var exit = newObj(Exit, 7850, -250);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            drawTreeTrunk(3900, 600, 1, 3);
            drawTreeBranch(3950, 160, 180);
            
            drawTreeTrunk(7350, 500, 1.5, 3);
            drawTreeBranch(7275, 25, -200);
            drawTreeBranch(7425, -125, 300);
            
            drawPlant4(6500, 500, 1.1);
            drawPlant1(6580, 500, 0.9);
            
            g1.display();
            g3.display();
            g2.display();
            g4.display();
            
            c1.display();
            
            drawTreeTrunk(1050, 600, 1, 3);
            v1.display();
            
            drawTreeTrunk(1725, 600, 1.5, 3);
            drawTreeBranch(1650, 300, -400);
            drawTreeBranch(1800, 425, 325);
            
            e1.display();
            
            e2.display();
            e3.display();
            e4.display();
            
            r1.display();
            
            e5.display();
            // e6.display();
            
            h1.display();
            
            e7.display();
            e8.display();
            e9.display();
            
            drawPillar(5350, 600, 250);
            drawPillar(5565, 600, 250);
            drawPillar(5770, 600, 250);
            
            e10.display();
            e11.display();
            
            b1.display();
            p3.display(b1.press);
            e13.display();
            e12.display();
            p4.display();
            r2.display();
            
            exit.display();
        };
        
        z2 = function(){
            drawPalmTop(-10, 330, -30, -0.8);
            drawPalmTop(20, 300, 10);
            drawPlant1(30, 500, 0.8);
            drawPlant3(80, 600, 2);
            drawPlant4(220, 600, 1.2);
            
            drawPlant3(740, 600, 1.2);
            
            t1.display();
            t2.display();
            t3.display();
            t4.display();
            t5.display();
            
            c2.display();
            
            cog1.display();
            
            c3.display();
            c4.display();
            c5.display();
            
            t6.display();
            t7.display();
            
            cog2.display();
            
            drawPlant2(4360, 500, 1.1);
            drawPlant5(4250, 500, -1.2);
            
            p1.display();
            p2.display();
            
            t8.display();
            t9.display();
            t10.display();
            
            drawTempleTop(5355, 200, 490);
            
            cog3.display();
            
            c6.display();
            c7.display();
            c8.display();
            
            c9.display();
            c10.display();
            c11.display();
        };
        
        z3 = function(){
            bg2.draw();
            bg3.draw();
        };
    };
    
    levels[3] = newObj(Level, 200, 250, 2200, 1900);
    levels[3].init = function(){
        this.start();
        
        var spikeRow = function(x, y, w){
            pushMatrix();
            translate(x, y);
            
            for(var i = 25; i < w; i += 25){
                drawSMite(i, 0, 0.5, 2);
            }
            
            for(var i = 12.5; i < w; i += 25){
                drawSMite(i, 0, 0.3, 1);
            }
            
            if(player.x > x-20 && player.x < x+w+20 && player.y === y){
                player.speed.y = -25;
                player.down = true;
                player.hearts = 0;
                player.flash = 10;
            }
            
            popMatrix();
        };
        var Raft = function(x, y){
            this.posX = x;
            this.posY = y;
            
            this.x = x;
            this.y = y;
            
            this.s = -5;
            
            this.land = false;
        };
        Raft.prototype.draw = function(){
            pushMatrix();
            translate(this.x-50, this.y+10);
            
            fill(125, 79, 0);
            rect(0, -10, 100, 20);
            
            fill(0, 50);
            beginShape();
            
            vertex(0, -10);
            bezierVertex(20, -10, 20, -8, 40, -8);
            bezierVertex(50, -8, 50, -10, 60, -10);
            bezierVertex(70, -8, 90, -8, 100, -10);
            
            vertex(100, -4);
            bezierVertex(90, -4, 80, -6, 70, -6);
            bezierVertex(50, -6, 30, -6, 0, -4);
            
            vertex(0, -0);
            bezierVertex(20, -2, 30, -2, 40, -2);
            bezierVertex(45, 2, 55, 2, 60, -2);
            bezierVertex(60, -2, 80, -2, 100, 0);
            
            vertex(100, 4);
            bezierVertex(80, 2, 70, 2, 50, 4);
            bezierVertex(30, 2, 20, 2, 0, 4);
            
            vertex(0, 6);
            bezierVertex(30, 8, 70, 8, 100, 6);
            
            vertex(100, 10);
            bezierVertex(80, 8, 70, 8, 50, 10);
            bezierVertex(30, 8, 20, 8, 0, 10);
            
            endShape();
            
            ellipse(50, -2, 8, 3);
            
            popMatrix();
        };
        Raft.prototype.update = function(){
            this.land = false;
            
            if(this.x < this.posX-150 || this.x > this.posX+150){
                this.s *= -1;
            }
            
            this.x += this.s;
            
            if(player.x > this.x-70 && player.x < this.x+70){
                if(player.y > this.y && player.py < this.y){
                    player.y = this.y;
                }
                
                if(player.y === this.y){
                    player.down = false;
                    player.x += this.s;
                    
                    // this.land = true;
                }
            }
            
            if(this.land){
                if(this.y < this.posY+6){
                    this.y++;
                    player.y++;
                }
            }
            
            else{
                if(this.y > this.posY){
                    this.y--;
                }
            }
        };
        Raft.prototype.display = function(){
            var tx = width/2-levels[player.curLevel].x-levels[player.curLevel].distX;
            var ty = height/2-levels[player.curLevel].y;
            
            if(this.x+tx > -50 && this.x+tx < width+50){
                if(this.y+ty > -20 && this.y+ty < height){
                    this.update();
                    this.draw();
                }
            }
        };
        
        var bg1 = newObj(CaveBackground, 0, 500, 2200, 1800);
        
        var drop1 = newObj(Drop, 100, 600, 200);
        var drop2 = newObj(Drop, 1100, 600, 200);
        var drop3 = newObj(Drop, 100, 1000, 600);
        var drop4 = newObj(Drop, 400, 1400, 200);
        var drop5 = newObj(Drop, 1700, 1600, 220);
        var drop6 = newObj(Drop, 1900, 1600, 220);
        
        var r1 = newObj(Rope, 900, 600, 11, "rope");
        var r2 = newObj(Rope, 1300, 200, 11, "rope");
        var r3 = newObj(Rope, 1300, 1000, 15, "rope");
        var r4 = newObj(Rope, 1700, 600, 11, "rope");
        var r5 = newObj(Rope, 2100, 200, 11, "rope");
        var r6 = newObj(Rope, 2100, 1000, 7, "rope");
        
        var g1 = newObj(Ground, -200, 350, 3, 200);
        var g2 = newObj(Dirt, 600, 200, 3, 2);
        var g3 = newObj(Dirt, 0, 800, 4, 1);
        var g4 = newObj(Dirt, 1000, 800, 3, 1);
        var g5 = newObj(Dirt, 1400, 1000, 1, 1);
        var g6 = newObj(Dirt, 800, 1200, 2, 1);
        var g7 = newObj(Dirt, 1000, 1400, 1, 1);
        var g8 = newObj(Dirt, 200, 1200, 1, 1);
        var g9 = newObj(Dirt, 0, 1600, 4, 1);
        var g10 = newObj(Dirt, 0, 1800, 8, 1);
        var g11 = newObj(Dirt, 1400, 1400, 1, 1);
        var g12 = newObj(Dirt, 2000, 1800, 2, 1);
        var g13 = newObj(Dirt, 1800, 1400, 3, 1);
        var g14 = newObj(Dirt, 2200, 1400, 1, 1);
        var g15 = newObj(Dirt, 1400, 400, 2, 1);
        var g16 = newObj(Dirt, 1800, 0, 1, 3);
        var g17 = newObj(Dirt, 2000, 0, 1, 1);
        var g18 = newObj(Dirt, 2200, 0, 1, 10);
        var g19 = newObj(Dirt, 1800, 800, 2, 1);
        var g20 = newObj(Dirt, 1800, 1000, 1, 1);
        var g21 = newObj(Dirt, 800, 0, 3, 1);
        var g22 = newObj(Dirt, -200, 600, 1, 6);
        
        var p1 = newObj(FallBlock, 475, 1200);
        var p2 = newObj(FallBlock, 625, 1200);
        var p3 = newObj(RuinsPlatform, 400, 1360, 8, 1);
        var p4 = newObj(FallBlock, 1650, 1400);
        var p5 = newObj(RuinsPlatform, 1600, 1560, 4, 1);
        
        var w1 = newObj(Water, 1600, 1830, 400, 150);
        
        var e1 = newObj(Turtle, 1800, 1850, 150);
        var raft = newObj(Raft, 1800, 1810);
        
        var c1 = newObj(Chest, 50, 810, -1, [Coin, Coin, Coin, Coin, Coin, Rune, 0]);
        
        var c2 = newObj(Coin, 1300, 250);
        var c3 = newObj(Coin, 1300, 300);
        var c4 = newObj(Coin, 1300, 350);
        var c5 = newObj(Coin, 2100, 250);
        var c6 = newObj(Coin, 2050, 300);
        var c7 = newObj(Coin, 2150, 300);
        var c8 = newObj(Coin, 2100, 350);
        var c9 = newObj(Coin, 2100, 1150);
        var c10 = newObj(Coin, 2100, 1250);
        var c11 = newObj(Coin, 1750, 1650);
        var c12 = newObj(Coin, 1850, 1650);
        var c13 = newObj(Coin, 1950, 1650);
        
        var cog1 = newObj(Cog, 940, 1450);
        var cog2 = newObj(Cog, 2100, 1650);
        var cog3 = newObj(Cog, 2100, 1050);
        
        var exit = newObj(Exit, 1750, 400);
        
        z0 = function(){
            background(255);
            bg1.draw();
        };
        
        z1 = function(){
            c1.display();
            
            g1.display();
            
            g6.display();
            g4.display();
            g10.display();
            g13.display();
            g19.display();
            
            exit.display();
            
            r1.display();
            r2.display();
            r3.display();
            r4.display();
            r5.display();
            r6.display();
            
            drawSTite(320, 600, 1, 1);
            drawSTite(270, 600, 0.4, 3);
            drawSMite(260, 800, 0.7, 1);
            drawSTite(220, 600, 0.7, 3);
            drawSTite(30, 600, 0.5, 2);
            
            raft.update();
        };
        
        z2 = function(){
            raft.draw();
            
            w1.display();
            
            c2.display();
            c3.display();
            c4.display();
            c4.display();
            c5.display();
            c6.display();
            c7.display();
            c8.display();
            c9.display();
            c10.display();
            c11.display();
            c12.display();
            c13.display();
            
            cog1.display();
            cog2.display();
            cog3.display();
            
            drop1.display();
            drop2.display();
            drop3.display();
            drop4.display();
            drop5.display();
            drop6.display();
            
            drawCavePillar(290, 600, 40, 200, 2);
            drawCavePillar(350, 600, 60, 200, 2);
            drawSTite(250, 600, 0.9, 2);
            
            p1.display();
            p2.display();
            p3.display();
            p4.display();
            p5.display();
            
            noStroke();
            fill(0, 80);
            rect(400, 1360, 400, 50);
            rect(1600, 1560, 200, 50);
            
            spikeRow(400, 1360, 400);
            spikeRow(1600, 1560, 200);
            
            g2.display();
            g3.display();
            g4.display();
            g5.display();
            g6.display();
            g7.display();
            g8.display();
            g9.display();
            g10.display();
            g11.display();
            g12.display();
            g13.display();
            g14.display();
            g15.display();
            g16.display();
            g17.display();
            g18.display();
            g19.display();
            g20.display();
            g21.display();
            g22.display();
            
            // the ceiling of the secret chamber {
            noStroke();
            fill(107, 68, 21);
            beginShape();
            
            vertex(0, 550);
            vertex(0, 610);
            bezierVertex(40, 610, 60, 600, 100, 600);
            bezierVertex(140, 600, 160, 610, 200, 610);
            bezierVertex(240, 610, 260, 600, 300, 600);
            bezierVertex(340, 600, 360, 610, 400, 610);
            vertex(405, 600);
            bezierVertex(405, 585, 400, 565, 400, 550);
            
            endShape();
            
            arc(400, 600, 10, 20, 0, 90);
            
            fill(0, 30);
            beginShape();
            
            vertex(390, 550);
            bezierVertex(395, 560, 395, 570, 395, 580);
            bezierVertex(395, 570, 380, 560, 375, 550);
            bezierVertex(370, 560, 365, 570, 365, 595);
            bezierVertex(355, 560, 360, 555, 360, 550);
            
            vertex(335, 550);
            bezierVertex(325, 570, 325, 580, 325, 590);
            bezierVertex(320, 575, 320, 565, 325, 550);
            
            vertex(310, 550);
            bezierVertex(310, 565, 305, 570, 300, 580);
            bezierVertex(295, 570, 300, 560, 300, 550);
            
            vertex(270, 550);
            bezierVertex(270, 570, 280, 580, 270, 595);
            bezierVertex(270, 580, 260, 570, 260, 560);
            bezierVertex(250, 570, 245, 575, 245, 580);
            bezierVertex(240, 570, 240, 560, 250, 550);
            
            vertex(225, 550);
            bezierVertex(225, 560, 225, 570, 215, 590);
            bezierVertex(215, 570, 210, 560, 210, 550);
            
            vertex(190, 550);
            bezierVertex(195, 560, 195, 570, 195, 580);
            bezierVertex(195, 570, 180, 560, 175, 550);
            bezierVertex(170, 560, 165, 570, 165, 595);
            bezierVertex(155, 560, 160, 555, 160, 550);
            
            vertex(135, 550);
            bezierVertex(125, 570, 125, 580, 125, 590);
            bezierVertex(120, 575, 120, 565, 125, 550);
            
            vertex(110, 550);
            bezierVertex(110, 565, 105, 570, 100, 580);
            bezierVertex(95, 570, 100, 560, 100, 550);
            
            vertex(70, 550);
            bezierVertex(70, 570, 80, 580, 70, 595);
            bezierVertex(70, 580, 60, 570, 60, 560);
            bezierVertex(50, 570, 45, 575, 45, 580);
            bezierVertex(40, 570, 40, 560, 50, 550);
            
            vertex(25, 550);
            bezierVertex(25, 560, 25, 570, 15, 590);
            bezierVertex(15, 570, 10, 560, 10, 550);
            
            endShape();
            
            if(player.x < 420){
                if(player.y-120 < 600 && player.py-120 > 600){
                    player.y = 720;
                }
                
                if(player.y === 720){
                    player.up = false;
                }
            }
            
            if(player.y >= 670 && player.y < 720){
                if(player.x < 420 && player.px > 420){
                    player.x = 420;
                }
                
                if(player.x === 420){
                    player.left = false;
                }
            }
            // }
        };
        
        z3 = function(){};
    };
    
    levels[4] = newObj(Level, 200, 250, 9800, 650, [5, 6]);
    levels[4].init = function(){
        this.start();
        
        var bg1 = newObj(SwampBackground, 0, 1000, this.w);
        
        var g1 = newObj(Ground, -50, 500, 2, 150);
        var g2 = newObj(Ground, 750, 500, 7, 150);
        var g3 = newObj(Ground, 1600, 350, 1, 150);
        var g4 = newObj(Ground, 2650, 500, 1, 150);
        var g5 = newObj(Ground, 3500, 500, 5, 150);
        var g6 = newObj(Ground, 4800, 500, 10, 150);
        var g7 = newObj(Ground, 5600, 300, 1, 200);
        var g8 = newObj(Ground, 7500, 500, 12, 150);
        var g9 = newObj(Ground, 8900, 300, 1, 200);
        
        var w1 = newObj(Water, 0, 600, this.w, 50);
        
        var w2 = newObj(Waterfall, 4525, -800, 250, 1500);
        
        var e1 = newObj(Owl, 450, 350, {directn: "vert", dist: 100});
        var e2 = newObj(Owl, 650, 450, {directn: "vert", dist: -100});
        
        var e3 = newObj(Dragonfly, 1500, 350, 0);
        
        var e4 = newObj(Turtle, 2400, 610);
        
        var e5 = newObj(Turtle, 3000, 610, 100);
        var e6 = newObj(Turtle, 3350, 610, 100);
        
        var e7 = newObj(Dragonfly, 6900, 300);
        
        var e8 = newObj(Turtle, 7150, 610, 300);
        
        var e9 = newObj(Dragonfly, 7500, 300);
        
        var e10 = newObj(Dragonfly, 9600, 300);
        var e11 = newObj(Dragonfly, 9700, 200);
        
        var p1 = newObj(RuinsPlatform, 4475, 500, 7, 3);
        var p2 = newObj(Grass, 4400, 500, 1, {directn: "vert", type: "oscil", dist: -150});
        var p3 = newObj(Grass, 4350, 100, 1);
        var p4 = newObj(Grass, 4550, -50, 1);
        var p5 = newObj(Grass, 5500, 100, 2, {directn: "horz", type: "straight", dist: -400});
        
        var p6 = newObj(RuinsPlatform, 7600, 200, 4, 1);
        var p7 = newObj(Grass, 7850, 500, 1, {directn: "vert", type: "oscil", dist: -150});
        var p8 = newObj(Grass, 8350, 500, 1, {directn: "vert", type: "straight", dist: -150});
        var p9 = newObj(RuinsPlatform, 8600, 200, 4, 1);
        var p10 = newObj(Grass, 7750, 50, 1);
        
        var b1 = newObj(Button, 4700, 250);
        var b2 = newObj(Button, 5300, 500);
        
        var b3 = newObj(Button, 8100, 500);
        
        var r1 = newObj(Rock, 4700, -50);
        var r2 = newObj(Rock, 7850, 50);
        
        var c1 = newObj(Chest, 1200, 500, 1, [Boomerang]);
        if(!player.boomerang.locked){
            c1.open = 30;
        }
        
        var c2 = newObj(Coin, 1850, 200);
        var c3 = newObj(Coin, 1900, 200);
        var c4 = newObj(Coin, 1950, 200);
        
        var c5 = newObj(Coin, 3050, 300);
        var c6 = newObj(Coin, 3250, 300);
        
        var c7 = newObj(Coin, 5900, 150);
        var c8 = newObj(Coin, 5950, 150);
        var c9 = newObj(Coin, 6000, 150);
        
        var cog1 = newObj(Cog, 3550, 350);
        var cog2 = newObj(Cog, 5400, 0);
        var cog3 = newObj(Cog, 8700, 50);
        
        var h1 = newObj(Heart, 4650, -350);
        var h2 = newObj(Heart, 9200, 150);
        
        var exit = newObj(Exit, 9800, 500);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            drawPlant2(20, 500, 1);
            
            drawRockPile(3600, 500, 3000, 1300);
            
            drawPalm(150, 500, 15, 1.2);
            
            drawPalm(3700, 500, 15, 1.2);
            drawPalm(4400, 500, 15, 1.2);
            
            drawPalm(6000, 500, 13, 1.2);
            drawPalm(6400, 500, 16, -1.1);
            
            p2.display(b2.press);
            p1.display();
            
            g1.display();
            g3.display();
            g2.display();
            g4.display();
            g5.display();
            g7.display();
            g6.display();
            g9.display();
            g8.display();
            
            c1.display();
            
            b1.display();
            b2.display();
            b3.display();
            
            p3.display();
            p4.display();
            p5.display(b1.press);
            
            p7.display(b3.press);
            p8.display(b3.press);
            p10.display();
            
            r1.display();
            r2.display();
            
            exit.display();
        };
        
        z2 = function(){
            e1.display();
            e2.display();
            
            e3.display();
            
            e4.display();
            
            e5.display();
            e6.display();
            
            e7.display();
            
            e8.display();
            
            e9.display();
            
            e10.display();
            e11.display();
            
            c2.display();
            c3.display();
            c4.display();
            
            c5.display();
            c6.display();
            
            drawPlant4(1750, 500, -0.9);
            drawPlant2(1650, 500, 1.2);
            
            drawPlant1(2150, 650, 0.8);
            
            drawPlant5(2700, 650, 1);
            drawPlant3(2800, 650, 1.5);
            
            cog1.display();
            
            drawPalm(4150, 650, 21, -1.1);
            drawPlant7(3950, 650, -1.8);
            drawPlant1(3850, 650, -1.2);
            drawPlant3(4100, 650, 2.2);
            drawPalm(5050, 670, 20, -1.1);
            
            h1.display();
            
            w2.display();
            
            cog2.display();
            
            c7.display();
            c8.display();
            c9.display();
            
            drawPlant1(4475, 650, 1);
            drawPlant3(4825, 650, 2);
            
            drawPlant6(5650, 500);
            drawPlant2(5750, 500, -1.2);
            
            drawPlant3(6800, 650, 1.6);
            
            drawPlant1(7500, 650, 0.8);
            
            p6.display();
            p9.display();
            
            cog3.display();
            
            drawPlant7(8950, 500, 1.8);
            drawPlant2(9050, 500, -1.2);
            
            h2.display();
            
            w1.display();
        };
        
        z3 = function(){
            
        };
    };
    
    levels[5] = newObj(Level, 400, 250, 9500, 900);
    levels[5].init = function(){
        this.start();
        
        var bg1 = newObj(DarkForestBackground, 0, 1300, this.w);
        
        var bg2 = newObj(ForestForeground, 1300, 920, 3200);
        var bg3 = newObj(ForestForeground, 5000, 900, 4500);
        
        var v1 = newObj(Rope, 200, -250, 12);
        var v2 = newObj(Rope, 4500, 0, 10);
        
        var m1 = newObj(Mushroom, 8960, 800);
        
        var g1 = newObj(Ground, -100, 500, 7, 400);
        var g2 = newObj(Ground, 1200, 800, 8, 150);
        var g3 = newObj(Ground, 3000, 800, 3, 150);
        var g4 = newObj(Ground, 4200, 800, 1, 150);
        var g5 = newObj(Ground, 5000, 800, 9, 150);
        var g6 = newObj(Ground, 6900, 600, 1, 300);
        var g7 = newObj(Ground, 6950, 800, 3, 150);
        var g8 = newObj(Ground, 8600, 800, 5, 150);
        
        var p1 = newObj(TreeTop, 200, -250, 350);
        var p2 = newObj(TreeTop, 0, 50, -300);
        var p3 = newObj(TreeTop, 4550, 650, 300);
        var p4 = newObj(TreeTop, 4850, 700, -300);
        var p5 = newObj(TreeTop, 4550, 0, 300);
        var p6 = newObj(TreeTop, 4700, 200, -300);
        var p7 = newObj(TreeTop, 5000, 300, 300);
        var p8 = newObj(TreeTop, 4750, -100, -250);
        var p9 = newObj(TreeTop, 5050, -50, 300);
        var p10 = newObj(Grass, 5200, 300, 1, {type: "oscil", directn: "vert", dist: -300});
        var p11 = newObj(RuinsPlatform, 5450, 300, 4, 1);
        var p12 = newObj(RuinsPlatform, 5450, 750, 8, 1);
        var p13 = newObj(TreeTop, 9000, 300, 300);
        var p14 = newObj(TreeTop, 8850, 350, -250);
        var p15 = newObj(TreeTop, 9150, 350, -250);
        
        var b1 = newObj(Button, 5250, 800);
        
        var s1 = newObj(Spike, 2700, 900, 8);
        
        var r1 = newObj(Rock, 5550, 300);
        
        var c0 = newObj(Chest, 20, 50, -1, [Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Rune, 1]);
        var c1 = newObj(Chest, 50, 500, -1, [Coin, Coin, Coin, Coin, Coin, Cog]);
        
        var c2 = newObj(Coin, 1950, 600);
        var c3 = newObj(Coin, 2000, 600);
        var c4 = newObj(Coin, 2050, 600);
        var c5 = newObj(Coin, 3200, 600);
        var c6 = newObj(Coin, 3250, 600);
        var c7 = newObj(Coin, 3300, 600);
        var c8 = newObj(Coin, 5525, 500);
        var c9 = newObj(Coin, 5550, 500);
        var c10 = newObj(Coin, 5575, 500);
        var c11 = newObj(Coin, 7200, 450);
        var c12 = newObj(Coin, 7250, 450);
        var c13 = newObj(Coin, 7300, 450);
        var c14 = newObj(Coin, 8850, 250);
        var c15 = newObj(Coin, 9150, 250);
        
        var e1 = newObj(Tortoise, 800, 500, 200);
        var e2 = newObj(Tortoise, 1800, 800, 200);
        var e3 = newObj(Tortoise, 2400, 800, 200);
        var e4 = newObj(Tortoise, 3900, 870, 200);
        var e5 = newObj(Tortoise, 6600, 800, 150);
        var e6 = newObj(Dragonfly, 7700, 500);
        var e7 = newObj(Owl, 7650, 650, {directn: "vert", dist: 150});
        var e8 = newObj(Owl, 7850, 800, {directn: "vert", dist: -150});
        var e9 = newObj(Owl, 8050, 650, {directn: "vert", dist: 150});
        var e10 = newObj(Owl, 8250, 800, {directn: "vert", dist: -150});
        var e11 = newObj(Owl, 8450, 650, {directn: "vert", dist: 150});
        var e12 = newObj(Dragonfly, 9000, 500);
        
        var cog2 = newObj(Cog, 4550, -120);
        var cog3 = newObj(Cog, 9000, 200);
        
        var exit = newObj(Exit, this.w, 800);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            drawTreeTrunk(4700, 900, 1.2, 3);
            drawTreeBranch(4650, 730, -180, 80);
            drawTreeBranch(4750, 780, 180, 80);
            drawTreeBranch(4750, 400, 250, 100);
            drawTreeBranch(4650, 80, -180, 80);
            drawTreeBranch(4750, 100, 300, 150);
            
            drawPlant4(80, 500, 1);
            
            s1.display();
            
            g1.display();
            g2.display();
            g3.display();
            g4.display();
            g5.display();
            g6.display();
            g7.display();
            g8.display();
            
            exit.display();
            
            b1.display();
            
            p10.display(b1.press);
            
            m1.display();
            
            r1.display();
            
            v1.display();
            v2.display();
            
            c0.display();
            c1.display();
            
            if(resetLevel && c1.open){
                c1.open = 0;
                c1.array = [{
                    speed: {
                        x: -round(random(4, 18)),
                        y: round(random(18, 28))
                    },
                    
                    t: newObj(Cog, 50, 480)
                }];
            }
        };
        
        z2 = function(){
            c8.display();
            c9.display();
            c10.display();
            
            drawPillar(5510, 750, 400);
            drawIvy(5550, 650, 5, 80, "coil");
            
            drawTreeBranch2(-80, 200, 100, 150);
            
            p2.display();
            p3.display();
            p4.display();
            p5.display();
            p6.display();
            p7.display();
            p8.display();
            p9.display();
            p11.display();
            p12.display();
            
            e1.display();
            e2.display();
            e3.display();
            e4.display();
            e5.display();
            e6.display();
            e7.display();
            e8.display();
            e9.display();
            e10.display();
            e11.display();
            e12.display();
            
            c2.display();
            c3.display();
            c4.display();
            c5.display();
            c6.display();
            c7.display();
            c11.display();
            c12.display();
            c13.display();
            c14.display();
            c15.display();
            
            cog2.display();
            cog3.display();
            
            drawTreeBranch(8950, 450, -150, 100);
            drawTreeBranch(9050, 450, 150, 100);
            drawTreeTrunk(9000, 910, 1.2);
            
            drawPlant4(8900, 900, -1.6);
            
            p13.display();
            p14.display();
            p15.display();
            
            drawPalmTop(-20, 350, -20, -0.8);
            drawPalmTop(-20, 300, -10, 1);
            bg2.draw();
            bg3.draw();
        };
        
        var that = this;
        z3 = function(){
            drawTreeTrunk(200, 630, 1.2, 2);
            p1.draw();
            
            drawPalm(100, 820, 13, -1);
            drawPalm(500, 820, 14, -1.2);
            drawPalm(250, 820, 16, 1.5);
            drawPalm(700, 820, 14, 0.8);
            drawPalm(600, 820, 11, 1);
            drawPalm(1100, 820, 20, 2.0);
            drawPalm(1000, 820, 14, 1.2);
            drawPalm(900, 820, 13, -1.5);
            drawPalm(1200, 820, 13, -1.5);
            drawPalm(1300, 820, 10, 1.2);
            drawPalm(1550, 920, 10, 1.3);
            drawPalm(1450, 920, 12, -1.2);
            drawPalm(1700, 920, 12, -1.3);
            drawPalm(1850, 920, 9, -1.5);
            drawPalm(1950, 920, 14, 1.2);
            drawPalm(2150, 920, 12, -1.2);
            drawPalm(2300, 920, 11, 1.5);
            drawPalm(2450, 920, 12, 1.5);
            drawPalm(2650, 920, 9, -1.5);
            drawPalm(2800, 920, 13, -1.5);
            drawPalm(3000, 920, 12, -1.2);
            drawPalm(2850, 920, 10, 1.2);
            drawPalm(2750, 1000, 11, -1.5);
            drawPalm(2900, 1000, 11, 1.7);
            drawPalm(3100, 920, 10, 1.5);
            drawPalm(3300, 920, 8, -1.7);
            
            drawPlant4(1000, 820, 1.3);
            drawPlant5(1150, 820, 1.1);
            
            drawPalm(6100, 920, 8, -2);
            drawPalm(6200, 920, 10, 1.5);
            drawPalm(6400, 920, 13, -1.7);
            drawPalm(6500, 920, 12, 1.5);
            drawPalm(6700, 920, 12, -1.7);
            drawPalm(6950, 920, 12, -1.5);
            drawPalm(6780, 950, 11, 1.4);
            drawPalm(7100, 920, 10, 1.7);
            drawPalm(7250, 950, 10, 2);
            
            pushMatrix();
            translate(that.x+that.distX-width/2, that.y-height/2);
            scale(0.8333);
            
            fill(39, 39, 112, 100);
            rect(0, 0, width, height);
            
            popMatrix();
        };
    };
    
    levels[6] = newObj(Level, 400, 250, 3800, 600, [7, 8]);
    levels[6].init = function(){
        this.start();
        
        var bg1 = newObj(ForestBackground, 0, 1000, this.w+200, 1.4);
        
        var g1 = newObj(Ground, 200, 500, 2, 150);
        var g2 = newObj(Ground, 2300, 450, 8, 150);
        
        var m1 = newObj(Mushroom, 100, 600);
        
        var p1 = newObj(RuinsPlatform, -10, -1150, 1, 1);
        
        var f1 = newObj(FlyTrap, 3380, 450, 1.2, Heart);
        
        var v1 = newObj(Vine, 1300, -800, 400);
        var v2 = newObj(Rope, 700, -1200, 16);
        var v3 = newObj(Rope, 50, -1175, 13, "horz");
        var v4 = newObj(Rope, 2900, -1400, 17);
        var v5 = newObj(Rope, 3500, -1200, 32);
        
        var t1 = newObj(TreeTop, 150, 0, 250);
        var t2 = newObj(TreeTop, 450, -100, -300);
        var t3 = newObj(TreeTop, 800, 350, 400);
        var t4 = newObj(TreeTop, 1200, 250, -400);
        var t5 = newObj(TreeTop, 900, 100, 300);
        var t6 = newObj(TreeTop, 1570, -200, 300);
        var t7 = newObj(TreeTop, 1650, -350, -200);
        var t8 = newObj(TreeTop, 900, -350, 300);
        var t9 = newObj(TreeTop, 500, -900, 250);
        var t10 = newObj(TreeTop, 700, -1200, -300);
        var t11 = newObj(TreeTop, 950, -900, 300);
        var t12 = newObj(TreeTop, 1300, -800, -300);
        var t13 = newObj(TreeTop, 1700, -800, 300);
        var t14 = newObj(TreeTop, 2000, -900, -300);
        var t15 = newObj(TreeTop, 2300, -1000, 300);
        var t16 = newObj(TreeTop, 2650, -1100, -400);
        var t17 = newObj(TreeTop, 2950, -1400, -250);
        var t18 = newObj(TreeTop, 2700, -500, 300);
        var t19 = newObj(TreeTop, 2400, -350, -250);
        var t20 = newObj(TreeTop, 2650, -200, 250);
        var t21 = newObj(TreeTop, 2350, -50, -300);
        var t22 = newObj(TreeTop, 2100, 0, 250);
        var t23 = newObj(TreeTop, 1850, -100, -300);
        var t24 = newObj(TreeTop, 2650, 100, 250);
        var t25 = newObj(TreeTop, 2400, 250, -250);
        var t26 = newObj(TreeTop, 2550, 350, 150);
        var t27 = newObj(TreeTop, 3500, -1000, 400);
        var t28 = newObj(TreeTop, 3800, -1100, -400);
        var t29 = newObj(TreeTop, 3480, -1200, 150);
        
        var e1 = newObj(Owl, 1150, 0, {dist: 0});
        var e2 = newObj(Owl, 1300, -100, {dist: 0});
        var e3 = newObj(Owl, 2650, -1250, {directn: "vert", dist: -100});
        
        var e4 = newObj(Dragonfly, 1300, -1000);
        var e5 = newObj(Dragonfly, 1700, -1000);
        var e6 = newObj(Dragonfly, 2150, -1200);
        var e7 = newObj(Dragonfly, 2200, -100);
        var e8 = newObj(Dragonfly, 3700, 200);
        
        var cog1 = newObj(Cog, 100, -1100);
        var cog2 = newObj(Cog, 2650, -1425);
        var cog3 = newObj(Cog, 2800, 300);
        
        var c1 = newObj(Chest, 450, -100, 1, [Coin, Coin, Coin, Coin, Coin, Rune, 2]);
        // var c1 = newObj(Coin, 400, -150);
        // var c2 = newObj(Coin, 450, -150);
        // var c3 = newObj(Coin, 500, -150);
        // var c4 = newObj(Coin, 425, -200);
        // var c5 = newObj(Coin, 475, -200);
        // var c6 = newObj(Coin, 450, -250);
        var c7 = newObj(Coin, 500, -1100);
        var c8 = newObj(Coin, 300, -1100);
        var c9 = newObj(Coin, 2950, -1000);
        var c10 = newObj(Coin, 2950, -800);
        var c11 = newObj(Coin, 2950, -600);
        var c12 = newObj(Coin, 3470, 350);
        var c13 = newObj(Coin, 3500, -200);
        var c14 = newObj(Coin, 3480, -350);
        var c15 = newObj(Coin, 3500, -750);
        
        var h1 = newObj(Heart, 2650, -1200);
        
        var exit = newObj(Exit, this.w, -1100);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            p1.display();
            
            drawTreeTrunk(0, 600, 1, 5);
            drawTreeTrunk(600, 600, 1.2, 5);
            drawTreeTrunk(1600, 600, 1.3, 5);
            drawTreeTrunk(2500, 500, 1.1, 5);
            
            drawTreeBranch(50, 50, 150);
            drawTreeBranch(540, -50, -150);
            drawTreeBranch(660, 420, 200);
            drawTreeBranch(1530, 380, -350);
            drawTreeBranch(670, 200, 250);
            drawTreeBranch(660, -250, 250);
            drawTreeBranch(670, -800, 300);
            drawTreeBranch(1530, -720, -250);
            drawTreeBranch(1680, -780, 350);
            drawTreeBranch(2450, -920, -200);
            drawTreeBranch(2550, -1020, 200);
            drawTreeBranch(3380, -1250, -400);
            drawTreeBranch(2560, -440, 200);
            drawTreeBranch(2450, -300, -120);
            drawTreeBranch(2550, -150, 150);
            drawTreeBranch(2450, 0, -150);
            drawTreeBranch(2550, 150, 150);
            drawTreeBranch(2450, 120, -350);
            drawTreeBranch(1680, -30, 200);
            
            c1.display();
            
            m1.display();
            
            g1.display();
            g2.display();
            
            e1.display();
            e2.display();
            
            v1.display();
            
            v2.display();
            v3.display();
            
            e3.display();
            
            v4.display();
            
            drawBigTreeBack(3500, 445, 2, 1.2);
            drawTreeTrunk(3430, -1000, 1.2, 2);
            drawTreeBranch(3500, -1000, 300);
            
            f1.display();
            
            v5.display();
            
            exit.display();
        };
        
        z2 = function(){
            drawPlant5(60, 610, 1.1);
            drawPlant1(150, 620, 1.4);
            
            // c1.display();
            // c2.display();
            // c3.display();
            // c4.display();
            // c5.display();
            // c6.display();
            
            c7.display();
            c8.display();
            
            c9.display();
            c10.display();
            c11.display();
            
            c12.display();
            c13.display();
            c14.display();
            c15.display();
            
            e4.display();
            e5.display();
            e6.display();
            e7.display();
            e8.display();
            
            t1.display();
            t2.display();
            
            t3.display();
            t4.display();
            t5.display();
            
            t6.display();
            t7.display();
            
            t8.display();
            
            t9.display();
            t10.display();
            
            cog1.display();
            
            t11.display();
            t12.display();
            t13.display();
            t14.display();
            t15.display();
            t16.display();
            
            h1.display();
            
            t17.display();
            
            t18.display();
            
            cog2.display();
            
            t19.display();
            t20.display();
            t21.display();
            
            t22.display();
            t23.display();
            
            t24.display();
            t25.display();
            t26.display();
            
            cog3.display();
            
            drawBigTree(3500, 445, 2, 1.2);
            drawTreeRoots(3500, 445, 1.2);
            
            t27.display();
            t28.display();
            t29.display();
        };
        
        z3 = function(){
            drawRock(2300, 540, 1.1);
            drawPlant3(2550, 530, 2.2);
            drawPlant1(2400, 530, -1.2);
            drawPlant2(2800, 520, -1.4);
            drawPlant4(2700, 530, 1.2);
            drawPlant1(3050, 530, 0.9);
            drawPlant5(2900, 530, -1.1);
            drawPlant3(3400, 530, -2.5);
            drawPlant6(3180, 550, 1.2);
            drawPlant6(3250, 600, -1.5);
            drawPlant5(3600, 530, 1.3);
        };
    };
    
    levels[7] = newObj(Level, 200, 0, 3550, 350);
    levels[7].init = function(){
        this.start();
        
        var bg1 = newObj(SkyBackground, 0, 0, this.w, 2500);
        var bg2 = newObj(ForestForeground, 0, 250, 1600);
        var bg3 = newObj(ForestForeground, 1800, 250, 400);
        
        var g1 = newObj(Ground, -200, 250, 9, 200);
        var g2 = newObj(Ground, 1550, 150, 4, 250);
        
        var v1 = newObj(Vine, 1250, -1250, 450);
        var v2 = newObj(Rope, 1800, -1050, 22);
        var v3 = newObj(Rope, 1900, -1190, 22, "horz");
        var v4 = newObj(Rope, 1050, -2100, 16);
        var v5 = newObj(Rope, 1800, -2300, 18);
        
        var p1 = newObj(TreeTop, 150, 250, 400);
        var p2 = newObj(TreeTop, 550, 300, -300);
        var p3 = newObj(TreeTop, 900, 100, 300);
        var p4 = newObj(TreeTop, 1200, -400, -300);
        var p5 = newObj(TreeTop, 900, -500, 300);
        var p6 = newObj(TreeTop, 750, -650, -200);
        var p7 = newObj(TreeTop, 850, -750, 150);
        var p8 = newObj(TreeTop, 1750, -750, 500);
        var p9 = newObj(TreeTop, 1800, -1050, -150);
        var p10 = newObj(TreeTop, 2200, -500, -500);
        var p11 = newObj(TreeTop, 2500, -850, 300);
        var p12 = newObj(TreeTop, 2850, -950, -350);
        var p13 = newObj(TreeTop, 3000, -1200, 300);
        var p14 = newObj(TreeTop, 1900, -1200, 150);
        var p15 = newObj(TreeTop, 1650, -1300, -350);
        var p16 = newObj(TreeTop, 1250, -1250, 300);
        var p17 = newObj(TreeTop, 1250, -1750, -300);
        var p18 = newObj(TreeTop, 1900, -1750, 300);
        var p19 = newObj(TreeTop, 2200, -1650, -250);
        var p20 = newObj(TreeTop, 2500, -1550, 300);
        var p21 = newObj(TreeTop, 2800, -1450, -300);
        var p22 = newObj(TreeTop, 2200, -1900, -300);
        var p23 = newObj(TreeTop, 2500, -2050, 300);
        var p24 = newObj(TreeTop, 2200, -2200, -350);
        var p25 = newObj(TreeTop, 1800, -2300, 350);
        var p26 = newObj(TreeTop, 1400, -2200, -350);
        var p27 = newObj(TreeTop, 1050, -2100, 300);
        var p28 = newObj(TreeTop, 3500, -1100, -300);
        
        var e1 = newObj(Dragonfly, 700, 0);
        var e2 = newObj(Dragonfly, 1000, 0);
        var e3 = newObj(Dragonfly, 350, -850);
        var e4 = newObj(Dragonfly, 650, -1600);
        var e5 = newObj(Dragonfly, 650, -2100);
        var e6 = newObj(Dragonfly, 3400, -1400);
        var e7 = newObj(Dragonfly, 2900, -2250);
        
        var m1 = newObj(Mushroom, 1250, 250);
        var m2 = newObj(Mushroom, 2450, 350, 45);
        var m3 = newObj(Mushroom, 2350, -500, 35);
        
        var c0 = newObj(Chest, 3500, -1100, 1, [Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Rune, 3]);
        var c1 = newObj(Coin, 2100, 50);
        var c2 = newObj(Coin, 2200, 50);
        var c3 = newObj(Coin, 2300, 50);
        var c4 = newObj(Coin, 2750, -1150);
        var c5 = newObj(Coin, 2550, -1150);
        var c6 = newObj(Coin, 2350, -1150);
        var c7 = newObj(Coin, 2150, -1150);
        var c8 = newObj(Coin, 2200, -1700);
        var c9 = newObj(Coin, 2500, -1600);
        var c10 = newObj(Coin, 2800, -1500);
        
        var cog1 = newObj(Cog, 2450, -300);
        var cog2 = newObj(Cog, 3000, -1250);
        var cog3 = newObj(Cog, 1250, -1800);
        
        var exit = newObj(Exit, 1110, -2100);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            // branches {
            drawTreeBranch(1700, -225, -500);
            drawTreeBranch(1235, -380, -320);
            drawTreeBranch2(870, -500, -100, 150);
            drawTreeBranch2(780, -650, 80, 100);
            
            drawTreeBranch(1850, -350, 400);
            drawTreeBranch(2530, -830, 350, 95);
            drawTreeBranch(1850, -620, 700);
            drawTreeBranch2(2880, -925, 120, 270);
            drawTreeBranch2(3000, -1180, -150, 250);
            
            drawTreeBranch(1700, -1100, -450, 150);
            drawTreeBranch(1700, -1600, -450, 150);
            drawTreeBranch2(1250, -1750, -180, -350);
            
            drawTreeBranch(1900, -1500, 350, 150);
            drawTreeBranch(1900, -1350, 650, 200);
            
            drawTreeBranch(1950, -1825, 550, 225);
            drawTreeBranch(1900, -2100, 300, 100);
            drawTreeBranch(1700, -2045, -300, 150);
            
            drawTreeBranch2(1825, -2150, -120, 150);
            drawTreeBranch2(1775, -2150, 120, 150);
            
            // the top of the trunk
            noStroke();
            fill(122, 57, 0);
            beginShape();
            
            vertex(1950, -1650);
            vertex(1940, -1680);
            vertex(1930, -1690);
            vertex(1920, -1710);
            vertex(1915, -1750);
            vertex(1915, -1890);
            vertex(1900, -1910);
            vertex(1880, -1950);
            vertex(1870, -1970);
            vertex(1880, -1990);
            vertex(1870, -2020);
            vertex(1880, -2050);
            vertex(1880, -2130);
            vertex(1870, -2140);
            vertex(1850, -2150);
            
            vertex(1750, -2150);
            vertex(1740, -2130);
            vertex(1750, -2120);
            vertex(1740, -2100);
            vertex(1720, -2090);
            vertex(1720, -1970);
            vertex(1710, -1950);
            vertex(1700, -1940);
            vertex(1690, -1920);
            vertex(1700, -1900);
            vertex(1690, -1880);
            vertex(1680, -1850);
            vertex(1690, -1830);
            vertex(1680, -1820);
            vertex(1670, -1800);
            vertex(1660, -1790);
            vertex(1670, -1770);
            vertex(1680, -1750);
            vertex(1670, -1730);
            vertex(1670, -1710);
            vertex(1660, -1690);
            vertex(1670, -1680);
            vertex(1660, -1670);
            vertex(1650, -1650);
            
            endShape();
            
            fill(0, 50);
            beginShape();
            
            vertex(1770, -1650);
            vertex(1760, -1680);
            vertex(1770, -1700);
            vertex(1780, -1710);
            vertex(1790, -1730);
            vertex(1800, -1760);
            vertex(1790, -1780);
            vertex(1800, -1810);
            vertex(1790, -1830);
            vertex(1800, -1840);
            vertex(1790, -1860);
            vertex(1780, -1870);
            vertex(1770, -1890);
            vertex(1780, -1910);
            vertex(1770, -1930);
            vertex(1760, -1940);
            vertex(1770, -1960);
            vertex(1780, -1970);
            vertex(1790, -1990);
            vertex(1780, -2010);
            vertex(1770, -2040);
            vertex(1780, -2050);
            vertex(1770, -2070);
            vertex(1780, -2090);
            vertex(1780, -2100);
            vertex(1790, -2120);
            vertex(1810, -2130);
            vertex(1800, -2150);
            
            vertex(1750, -2150);
            vertex(1740, -2130);
            vertex(1750, -2120);
            vertex(1740, -2100);
            vertex(1720, -2090);
            vertex(1720, -1970);
            vertex(1710, -1950);
            vertex(1700, -1940);
            vertex(1690, -1920);
            vertex(1700, -1900);
            vertex(1690, -1880);
            vertex(1680, -1850);
            vertex(1690, -1830);
            vertex(1680, -1820);
            vertex(1670, -1800);
            vertex(1660, -1790);
            vertex(1670, -1770);
            vertex(1680, -1750);
            vertex(1670, -1730);
            vertex(1670, -1710);
            vertex(1660, -1690);
            vertex(1670, -1680);
            vertex(1660, -1670);
            vertex(1650, -1650);
            
            endShape();
            
            fill(0, 20);
            ellipse(1700, -1680, 40, 40);
            ellipse(1770, -1670, 30, 30);
            ellipse(1820, -1690, 50, 50);
            ellipse(1880, -1670, 40, 40);
            ellipse(1750, -1720, 50, 50);
            ellipse(1720, -1780, 30, 30);
            ellipse(1780, -1790, 40, 40);
            ellipse(1840, -1790, 50, 50);
            ellipse(1900, -1800, 30, 30);
            ellipse(1740, -1840, 40, 40);
            ellipse(1800, -1860, 50, 50);
            ellipse(1850, -1860, 30, 30);
            ellipse(1890, -1840, 40, 40);
            ellipse(1750, -1880, 30, 30);
            ellipse(1730, -1900, 40, 40);
            ellipse(1780, -1920, 50, 50);
            ellipse(1830, -1910, 40, 40);
            ellipse(1870, -1890, 30, 30);
            ellipse(1750, -1970, 50, 50);
            ellipse(1810, -1960, 40, 40);
            ellipse(1850, -1960, 30, 30);
            ellipse(1730, -2030, 40, 40);
            ellipse(1780, -2030, 50, 50);
            ellipse(1840, -2020, 40, 40);
            ellipse(1760, -2080, 30, 30);
            ellipse(1810, -2080, 50, 50);
            ellipse(1860, -2080, 40, 40);
            ellipse(1770, -2130, 30, 30);
            ellipse(1830, -2115, 40, 40);
            // }
            
            exit.display();
            
            c0.display();
            
            drawPalm(400, 250, 12, -1.5);
            
            drawBigTreeBack(1800, 150, 2, 1.5);
            drawBigTree(1800, -750, 1, 1.5);
            
            drawTreeTrunk(3550, 350, 1.1, 4);
            
            g2.display();
            g1.display();
            
            v1.display();
            v2.display();
            v3.display();
            v4.display();
            v5.display();
            
            m1.display();
            m2.display();
            m3.display();
        };
        
        z2 = function(){
            c1.display();
            c2.display();
            c3.display();
            c4.display();
            c5.display();
            c6.display();
            c7.display();
            c8.display();
            c9.display();
            c10.display();
            
            cog1.display();
            cog2.display();
            cog3.display();
            
            e1.display();
            e2.display();
            e3.display();
            e4.display();
            e5.display();
            e6.display();
            e7.display();
            
            // p1.display();
            // p2.display();
            // p3.display();
            
            p4.display();
            p5.display();
            p6.display();
            p7.display();
            p9.display();
            p10.display();
            p11.display();
            p12.display();
            p13.display();
            p14.display();
            p15.display();
            p16.display();
            p17.display();
            p18.display();
            p19.display();
            p20.display();
            p21.display();
            p22.display();
            p23.display();
            p24.display();
            p25.display();
            p26.display();
            p27.display();
            p28.display();
            
            drawBigTree(1800, 150, 1, 1.5);
            drawTreeRoots(1800, 150, 1.5);
            
            p8.display();
        };
        
        z3 = function(){
            drawPalm(0, 300, 16, 1.3);
            
            bg2.draw();
            bg3.draw();
            
            drawPlant5(2470, 320, -1.5);
            drawPlant1(2350, 300, -1.5);
            
            if(!photos[7].length){
                if(
                    e1.t < 150 ||
                    e2.t < 150 ||
                    e3.t < 150 ||
                    e4.t < 150 ||
                    e5.t < 150 ||
                    e6.t < 150 ||
                    e7.t < 150
                ){
                    capturePhoto = true;
                }
            }
        };
    };
    
    levels[8] = newObj(Level, 200, 250, 3500, 1800, [9, 10]);
    levels[8].init = function(){
        this.start();
        
        var bg1 = newObj(ForestBackground, 0, 1050, this.w);
        
        var bg2 = [];
        for(var i = 0; i < this.w; i += 200){
            for(var j = 700; j < 1800; j += 200){
                bg2.push(newObj(TemplePlatform, i, j, 2, 2));
            }
        }
        
        var bg3 = newObj(ForestForeground, 2100, 1800, 1200);
        
        var p1 = newObj(TemplePlatform, 0, 500, 3, 3);
        var p2 = newObj(RuinsPlatform, 300, 700, 12, 2);
        var p3 = newObj(RuinsPlatform, 700, 650, 4, 1);
        var p4 = newObj(TemplePlatform, 1300, 700, 2, 5);
        var p5 = newObj(RuinsPlatform, 1100, 650, 12, 3);
        var p6 = newObj(TemplePlatform, 1700, -100, 2, 9);
        var p7 = newObj(RuinsPlatform, 500, 1100, 16, 2);
        var p8 = newObj(TemplePlatform, 0, 800, 2, 1);
        var p9 = newObj(TemplePlatform, 0, 1100, 2, 2);
        var p10 = newObj(RuinsPlatform, 200, 1500, 6, 1);
        var p11 = newObj(TemplePlatform, 0, 1500, 2, 3);
        var p12 = newObj(RuinsPlatform, 200, 1750, 6, 1);
        var p13 = newObj(TemplePlatform, 800, 1500, 9, 4);
        var p14 = newObj(RuinsPlatform, 0, 90, 4, 1);
        var p15 = newObj(FallBlock, 400, 120);
        var p16 = newObj(FallBlock, 700, 150);
        var p17 = newObj(TemplePlatform, 1000, 180, 3, 1);
        var p18 = newObj(TemplePlatform, 1300, -200, 6, 1);
        var p19 = newObj(TemplePlatform, 1700, 1400, 1, 4);
        var p20 = newObj(TemplePlatform, 1800, 1300, 3, 5);
        var p21 = newObj(RuinsPlatform, 2300, 1400, 12, 2);
        var p22 = newObj(RuinsPlatform, 2100, 1750, 28, 1);
        var p23 = newObj(TemplePlatform, 2600, 1300, 2, 1);
        var p24 = newObj(TemplePlatform, 2300, 1000, 9, 1);
        var p25 = newObj(TemplePlatform, 3100, 1100, 1, 5);
        var p26 = newObj(TemplePlatform, 3300, 1300, 1, 1);
        var p27 = newObj(TemplePlatform, 3200, 1200, 2, 1);
        var p28 = newObj(TemplePlatform, 2500, 700, 1, 3);
        var p29 = newObj(TemplePlatform, 2200, 900, 3, 1);
        var p30 = newObj(RuinsPlatform, 2300, 600, 12, 2);
        var p31 = newObj(TemplePlatform, 2800, 100, 7, 3);
        var p32 = newObj(TemplePlatform, 3100, 400, 4, 4);
        var p33 = newObj(TemplePlatform, 3400, 800, 1, 10);
        
        var v1 = newObj(Rope, 1360, -100, 13, "rope");
        var v2 = newObj(Rope, 430, 750, 13, "rope");
        var v3 = newObj(Rope, 3300, 600, 22, "rope");
        var v4 = newObj(Rope, 3000, 400, 11, "rope");
        
        var b1 = newObj(Button, 500, 670);
        
        var s1 = newObj(Spike, 500, 1800, 2);
        
        var r1 = newObj(Rock, 1550, 650);
        var r2 = newObj(Rock, 1150, 1100);
        
        var k1 = newObj(Key, 70, 1000);
        var k2 = newObj(Key, 2850, 1300);
        var k3 = newObj(Key, 1950, 700);
        
        var d1 = newObj(TrapDoor, 900, 650);
        var d2 = newObj(Door, 180, 1500);
        var d3 = newObj(Door, 3150, 1750, -1);
        var d4 = newObj(Door, 2850, 600);
        
        var c1 = newObj(Coin, 50, 50);
        var c2 = newObj(Coin, 75, 0);
        var c3 = newObj(Coin, 125, 0);
        var c4 = newObj(Coin, 150, 50);
        var c5 = newObj(Coin, 50, 1400);
        var c6 = newObj(Coin, 150, 1400);
        var c7 = newObj(Chest, 250, 1760, -1, [Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Rune, 4]);
        var c8 = newObj(Coin, 2400, 1200);
        var c9 = newObj(Coin, 2600, 1200);
        var c10 = newObj(Coin, 2700, 1200);
        var c11 = newObj(Coin, 2850, 800);
        var c12 = newObj(Coin, 2600, 800);
        var c13 = newObj(Coin, 2400, 800);
        
        var cog1 = newObj(Cog, 100, 50);
        var cog2 = newObj(Cog, 100, 1350);
        var cog3 = newObj(Cog, 2500, 1200);
        
        var f1 = newObj(FlyTrap, 50, 500, -1, Coin);
        var f2 = newObj(FlyTrap, 1700, 650, 1.2);
        var f3 = newObj(FlyTrap, 2450, 1750, 1.3, Coin);
        var f4 = newObj(FlyTrap, 2475, 1750, -1);
        var f5 = newObj(FlyTrap, 2600, 1750, 2, Dragonfly);
        var f6 = newObj(FlyTrap, 2700, 1750, -1.2, Coin);
        
        var exit = newObj(Exit, 2500, 600);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            for(var i = 0; i < bg2.length; i++){
                bg2[i].draw();
            }
            
            noStroke();
            fill(0, 80);
            rect(0, 700, 3500, 1100);
            
            drawPlant1(50, 500);
            drawPlant2(310, 700, 0.4);
            drawPlant3(1300, 650, -1.5);
            drawPlant1(1290, 1100, 0.8);
            drawPlant3(200, 1500, 0.5);
            drawPlant2(20, 1500, 0.8);
            
            b1.display();
            p9.display();
            p22.display();
            p24.display();
            
            drawPlant4(1050, 1510, 1);
            drawPlant5(1120, 1510, -0.8);
            
            drawPlant6(1310, 1600, 1.2);
            drawPlant6(1410, 1600, -1.4);
            drawPlant6(1510, 1600, 1.1);
            
            drawPlant2(1750, 1400, 0.6);
            drawPlant1(1910, 1310, -0.7);
            drawPlant3(1990, 1310, 1.3);
            
            exit.display();
            
            f1.display();
            f2.display();
            f3.display();
            f4.display();
            f5.display();
            f6.display();
            
            v1.display();
            v2.display();
            v3.display();
            v4.display();
            
            s1.display();
            
            r1.display();
            r2.display();
            
            c7.display();
        };
        
        z2 = function(){
            d1.display(b1.press);
            d2.display();
            d3.display();
            d4.display();
            
            k1.display();
            k2.display();
            k3.display();
            
            c1.display();
            c2.display();
            c3.display();
            c4.display();
            c5.display();
            c6.display();
            c8.display();
            c9.display();
            c10.display();
            c11.display();
            c12.display();
            c13.display();
            
            cog1.display();
            cog2.display();
            cog3.display();
            
            p1.display();
            p2.display();
            
            drawTemplePillar(1300, 900, 1);
            
            p4.display();
            p3.display();
            p5.display();
            p6.display();
            
            drawTempleChamber(0, 900, 0, -1);
            
            p7.display();
            p8.display();
            p9.display();
            p10.display();
            p11.display();
            p12.display();
            
            p13.display();
            p14.display();
            p15.display();
            p16.display();
            p17.display();
            p18.display();
            
            p19.display();
            p20.display();
            p21.display();
            p22.display();
            
            drawTempleChamber(2300, 1100, 0, 1.5);
            drawTempleChamber(2600, 1100, 0, -1);
            p23.display();
            
            p24.display();
            p25.display();
            
            drawTempleChamber(3200, 1400, -90);
            drawTempleChamber(3200, 1300, 0, 0.5);
            p26.draw();
            p27.draw();
            drawTempleChamber(3200, 1000, 90);
            
            drawTempleChamber(2600, 700, 0, -1.5);
            p28.draw();
            p29.display();
            drawTempleChamber(2300, 700, 0);
            
            p30.display();
            p31.display();
            p32.display();
            p33.display();
            
            drawIvy(1360, 450, 4, -120, "coil");
            drawPlant4(50, 1800, 1);
            drawPlant3(250, 1850, 2.2);
            drawPlant1(450, 1850, 1.2); 
            drawPalmTop(650, 1850, 180, 0.8);
            
            bg3.draw();
        };
        
        z3 = function(){
            drawPlant6(1200, 1700, -1.3);
            drawPlant6(1300, 1700, 1.1);
            drawPlant6(1400, 1700, -1.4);
            drawPlant6(1500, 1700, 1.2);
            
            drawPalm(1800, 1750, 15, -2);
            drawPalm(1950, 1750, 17, 1.5);
        };
    };
    
    levels[9] = newObj(Level, 200, 250, 5500, 600);
    levels[9].init = function(){
        this.start();
        
        var bg1 = newObj(ForestBackground, 0, 1000, this.w, 1.6);
        
        var bg2 = newObj(function(){
            this.p1 = newObj(TemplePlatform, 1400, 400, 1, 1);
            this.p2 = newObj(TemplePlatform, 1500, 300, 1, 2);
            this.p3 = newObj(TemplePlatform, 1600, 0, 13, 6);
            this.p4 = newObj(TemplePlatform, 2900, 400, 1, 1);
            this.p5 = newObj(TemplePlatform, 2900, 0, 2, 3);
            this.p6 = newObj(TemplePlatform, 3700, 200, 4, 3);
            this.p8 = newObj(TemplePlatform, 1500, -100, 16, 1);
            this.p9 = newObj(TemplePlatform, 1400, -300, 5, 2);
            this.p10 = newObj(TemplePlatform, 1100, -900, 29, 6);
            this.p11 = newObj(TemplePlatform, 1900, -300, 1, 1);
            this.p12 = newObj(TemplePlatform, 2100, -200, 1, 1);
            this.p13 = newObj(TemplePlatform, 2300, -300, 8, 2);
            this.p14 = newObj(TemplePlatform, 3600, -300, 1, 1);
            this.p15 = newObj(TemplePlatform, 3700, -300, 17, 2);
            this.p16 = newObj(TemplePlatform, 3800, -100, 3, 3);
            this.p17 = newObj(TemplePlatform, 1400, -1200, 7, 3);
            this.p18 = newObj(TemplePlatform, 2100, -2000, 16, 10);
            this.p19 = newObj(TemplePlatform, 2300, -1000, 8, 1);
            this.p20 = newObj(TemplePlatform, 3200, -1000, 1, 1);
            this.p21 = newObj(TemplePlatform, 3400, -1000, 4, 1);
            this.p22 = newObj(TemplePlatform, 4000, -400, 1, 1);
            this.p23 = newObj(TemplePlatform, 4600, -400, 1, 1);
            this.p24 = newObj(TemplePlatform, 4700, -700, 8, 4);
            this.p25 = newObj(TemplePlatform, 4200, -100, 11, 1);
            this.p26 = newObj(TemplePlatform, 4200, 0, 3, 1);
            this.p27 = newObj(TemplePlatform, 4200, 100, 4, 1);
            this.p28 = newObj(TemplePlatform, 4750, 0, 5, 1);
            this.p29 = newObj(TemplePlatform, 5000, 100, 2, 1);
            this.p30 = newObj(TemplePlatform, 4200, 200, 13, 1);
            this.p31 = newObj(TemplePlatform, 4200, 300, 3, 1);
            this.p32 = newObj(TemplePlatform, 4200, 400, 4, 2);
            this.p33 = newObj(TemplePlatform, 4700, 300, 1, 3);
            this.p34 = newObj(TemplePlatform, 4800, 300, 1, 1);
            
            this.display = function(){
                this.p1.draw();
                this.p2.draw();
                this.p3.draw();
                this.p4.draw();
                this.p5.draw();
                this.p6.draw();
                this.p8.draw();
                this.p9.draw();
                this.p10.draw();
                this.p11.draw();
                this.p12.draw();
                this.p13.draw();
                this.p14.draw();
                this.p15.draw();
                this.p16.draw();
                this.p17.draw();
                this.p18.draw();
                this.p19.draw();
                this.p20.draw();
                this.p21.draw();
                this.p22.draw();
                this.p23.draw();
                this.p24.draw();
                this.p25.draw();
                this.p26.draw();
                this.p27.draw();
                this.p28.draw();
                this.p29.draw();
                this.p30.draw();
                this.p31.draw();
                this.p32.draw();
                this.p33.draw();
                this.p34.draw();
            };
        });
        
        var bg3 = newObj(ForestForeground, 2600, 500, 500);
        var bg4 = newObj(ForestForeground, 4300, 500, 1200);
        
        var drop1 = newObj(Drop, 3850, 250, 250);
        var drop2 = newObj(Drop, 4000, 250, 250);
        var drop3 = newObj(Drop, 4050, -100, 300);
        var drop4 = newObj(Drop, 2350, -550, 460);
        var drop5 = newObj(Drop, 2100, -550, 460);
        var drop6 = newObj(Drop, 1900, -550, 460);
        
        var g1 = newObj(Ground, -100, 500, 9, 150);
        var g2 = newObj(Ground, 400, 350, 3, 150);
        var g3 = newObj(Ground, 1950, 500, 1, 150);
        var g4 = newObj(Ground, 2600, 500, 3, 150);
        var g5 = newObj(Ground, 3450, 500, 3, 150);
        
        var r1 = newObj(Rock, 1250, -410);
        var r2 = newObj(Rock, 2800, -710, 150);
        var r3 = newObj(Rock, 3150, -1160);
        
        var v1 = newObj(Rope, 5350, -550, 14);
        
        var d1 = newObj(TrapDoor, 2500, -570);
        
        var w1 = newObj(Wheel, 1200, 500, 0, 100, 4);
        var w2 = newObj(Wheel, 1350, 500, 15, 200, -2);
        var w3 = newObj(Wheel, 1580, 600, 0, 300);
        var w4 = newObj(Wheel, 1400, -300, 0, 200, 0);
        var w5 = newObj(Wheel, 2000, -90, 0, 100, -4);
        var w6 = newObj(Wheel, 2125, -185, -8);
        var w7 = newObj(Wheel, 2417, -185, -5, 400, -1);
        var w8 = newObj(Wheel, 2100, -900);
        var w9 = newObj(Wheel, 2260, -900, 25, 100, -4);
        var w10 = newObj(Wheel, 3050, -950, 15, 200, 0);
        var w11 = newObj(Wheel, 3250, -950, 0, 200, 0);
        var w12 = newObj(Wheel, 3450, -950, 15, 200, 0);
        var w13 = newObj(Wheel, 4050, -350, 0, 200, 0);
        var w14 = newObj(Wheel, 3990, -500, 0, 100, 0);
        var w15 = newObj(Wheel, 4200, -290, 30, 100, 0);
        var w16 = newObj(Wheel, 4550, 200, 0, 400, 1);
        var w17 = newObj(Wheel, 4780, 100, 35, 100, -4);
        var w18 = newObj(Wheel, 4890, 100, 0, 100, 4);
        var w19 = newObj(Wheel, 4750, 480, -2, 300, -1.33333);
        var w20 = newObj(Wheel, 4950, 550, -15, 100, 4);
        
        var water1 = newObj(Waterfall, 1700, 0, 250, 600);
        var water2 = newObj(Waterfall, 2150, 0, 150, 600);
        var water3 = newObj(Waterfall, 2400, 0, 200, 600);
        var water4 = newObj(Water, 1650, -75, 1150, 75);
        var water5 = newObj(Waterfall, 2150, -600, 150, 1200);
        var water6 = newObj(Water, 1900, -660, 400, 60);
        var water7 = newObj(Water, 3150, -675, 350, 75);
        var water8 = newObj(Waterfall, 3150, -1800, 150, 1200);
        var water9 = newObj(Water, 4000, -225, 1200, 75);
        var water10 = newObj(Waterfall, 4600, -950, 200, 800);
        var water11 = newObj(Waterfall, 4400, -150, 200, 400);
        var water12 = newObj(Waterfall, 4800, -150, 200, 400);
        var water13 = newObj(Water, 4200, 175, 900, 75);
        var water14 = newObj(Waterfall, 4200, 250, 200, 300);
        var water15 = newObj(Water, 4200, 475, 500, 75);
        
        var b1 = newObj(Button, 3600, 500);
        var b2 = newObj(Button, 3800, 170);
        var b3 = newObj(Button, 1450, -130);
        var b4 = newObj(Button, 2300, -680);
        var b5 = newObj(Button, 2900, -630);
        var b6 = newObj(Button, 3750, -280);
        
        var p1 = newObj(RuinsPlatform, 2300, 500, 2, 2);
        var p2 = newObj(Grass, 3225, 500, 1, {type: "oscil", directn: "vert", dist: -150});
        var p3 = newObj(RuinsPlatform, 3550, 200, 11, 1);
        var p4 = newObj(WoodPlatform, 2950, 0, {type: "oscil", directn: "vert", dist: 200});
        var p5 = newObj(RuinsPlatform, 2800, -100, 1, 4);
        var p6 = newObj(RuinsPlatform, 2850, 50, 1, 1);
        var p7 = newObj(RuinsPlatform, 2600, 0, 4, 1);
        var p8 = newObj(RuinsPlatform, 2300, 0, 2, 1);
        var p9 = newObj(RuinsPlatform, 1950, 0, 4, 1);
        var p10 = newObj(RuinsPlatform, 1650, 0, 1, 1);
        var p11 = newObj(RuinsPlatform, 1600, -100, 1, 4);
        var p12 = newObj(RuinsPlatform, 1450, -100, 3, 1);
        var p13 = newObj(WoodPlatform, 1625, -600, {type: "oscil", directn: "vert", dist: 350});
        var p14 = newObj(RuinsPlatform, 850, -400, 12, 1);
        var p15 = newObj(RuinsPlatform, 450, -400, 4, 1);
        var p16 = newObj(RuinsPlatform, 2300, -650, 4, 2);
        var p17 = newObj(RuinsPlatform, 1850, -600, 6, 1);
        var p18 = newObj(RuinsPlatform, 1850, -700, 1, 2);
        var p19 = newObj(RuinsPlatform, 2700, -700, 4, 2);
        var p20 = newObj(RuinsPlatform, 2700, -600, 16, 1);
        var p21 = newObj(RuinsPlatform, 3100, -700, 1, 2);
        var p22 = newObj(WoodPlatform, 2500, -400, {type: "straight", directn: "horz", dist: 1050});
        var p23 = newObj(RuinsPlatform, 3500, -700, 1, 3);
        var p24 = newObj(RuinsPlatform, 3750, -250, 4, 1);
        var p25 = newObj(RuinsPlatform, 3350, -850, 2, 1);
        var p26 = newObj(RuinsPlatform, 3550, -1000, 1, 1);
        var p27 = newObj(RuinsPlatform, 3100, -1150, 8, 1);
        var p28 = newObj(RuinsPlatform, 3950, -300, 1, 4);
        var p29 = newObj(RuinsPlatform, 4000, -150, 8, 1);
        var p30 = newObj(WoodPlatform, 4000, -350, {type: "oscil", directn: "horz", dist: 1000});
        var p31 = newObj(RuinsPlatform, 4600, -150, 4, 1);
        var p32 = newObj(RuinsPlatform, 5000, -150, 5, 1);
        var p33 = newObj(RuinsPlatform, 5200, -250, 1, 2);
        var p34 = newObj(RuinsPlatform, 4400, 250, 14, 1);
        var p35 = newObj(RuinsPlatform, 5100, 200, 8, 2);
        var p36 = newObj(RuinsPlatform, 5100, 150, 1, 1);
        var p37 = newObj(RuinsPlatform, 4100, -100, 2, 14);
        var p38 = newObj(RuinsPlatform, 4200, 550, 26, 1);
        var p39 = newObj(RuinsPlatform, 4700, 450, 1, 2);
        var p40 = newObj(RuinsPlatform, 5300, -600, 4, 1);
        var p41 = newObj(WoodPlatform, 1600, -1000, {type: "oscil", directn: "vert", dist: 200});
        var p42 = newObj(RuinsPlatform, 1350, -1050, 4, 1);
        
        
        var s1 = newObj(Spike, 4000, -125, 2);
        var s2 = newObj(Spike, 4600, -125, 1);
        var s3 = newObj(Spike, 5000, -125, 1);
        
        var c0 = newObj(Chest, 1400, -1040, -1, [Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Rune, 5]);
        var c1 = newObj(Coin, 1150, 200);
        var c2 = newObj(Coin, 1200, 200);
        var c3 = newObj(Coin, 1250, 200);
        var c4 = newObj(Coin, 3950, 400);
        var c5 = newObj(Coin, 4000, 400);
        var c6 = newObj(Coin, 4050, 400);
        var c7 = newObj(Coin, 500, -500);
        var c8 = newObj(Coin, 600, -500);
        var c9 = newObj(Coin, 4850, 0);
        var c10 = newObj(Coin, 4900, 0);
        var c11 = newObj(Coin, 4950, 0);
        
        var cog1 = newObj(Cog, 550, -500);
        var cog2 = newObj(Cog, 4700, -550);
        var cog3 = newObj(Cog, 4300, 0);
        
        var exit = newObj(Exit, this.w, 550);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            drawPalm(100, 500, 15, 2);
            drawPalm(500, 500, 25, -1);
            drawPalm(1000, 500, 15, 2);
            drawPlant5(5100, 600, -1.2);
            drawPlant3(5300, 600, 3);
            
            w1.display();
            w2.display();
            
            w4.display();
            w4.speed = p13.s/2;
            
            w5.display();
            w6.display();
            w7.display();
            w8.display();
            w9.display();
            
            w10.display();
            w11.display();
            w12.display();
            w10.speed = p22.s/2;
            w11.speed = -p22.s/2;
            w12.speed = p22.s/2;
            
            w13.display();
            w14.display();
            w15.display();
            w13.speed = p30.s/2;
            w14.speed = -p30.s;
            w15.speed = -p30.s;
            
            w16.display();
            w17.display();
            w18.display();
            w19.display();
            w20.display();
            
            bg2.display();
            
            drawPlant2(4075, 200, 1.5);
            drawPlant3(4025, 200, -1.5);
            
            exit.display();
            
            c0.display();
            
            water1.display();
            // water2.display();
            water3.display();
            water5.display();
            water8.display();
            water10.display();
            water11.display();
            water12.display();
            water14.display();
            
            g2.display();
            g1.display();
            g3.display();
            g4.display();
            g5.display();
            
            p2.display(b1.press);
            
            s1.display();
            s2.display();
            s3.display();
            
            b1.display();
            b2.display();
            b3.display();
            b4.display();
            b5.display();
            b6.display();
            
            p13.update(b3.press);
            p22.update(b5.press);
            p30.update(b6.press);
            p35.update();
            p41.update(b5.press);
            
            v1.display();
            
            r1.display();
            r2.display();
            r3.display();
        };
        
        z2 = function(){
            drop1.display();
            drop2.display();
            drop3.display();
            drop4.display();
            drop5.display();
            drop6.display();
            
            drawPlant3(2000, 610, -1.3);
            drawPlant1(2100, 610, 0.9);
            
            d1.display(b4.press);
            
            p1.display();
            p3.display();
            p4.display(b2.press);
            p5.display();
            p6.display();
            p7.display();
            p8.display();
            p9.display();
            p10.display();
            p11.display();
            p12.display();
            p13.draw();
            p14.display();
            p15.display();
            p16.display();
            p17.display();
            p18.display();
            p19.display();
            p20.display();
            p21.display();
            p22.draw();
            p23.display();
            p24.display();
            p25.display();
            p26.display();
            p27.display();
            p28.display();
            p29.display();
            p30.draw();
            p31.display();
            p32.display();
            p33.display();
            p34.display();
            p35.display();
            p36.display();
            p37.display();
            p38.display();
            p39.display();
            p40.display();
            p41.draw();
            p42.display();
            
            drawPlant2(2320, 600, 1);
            drawPlant2(2380, 600, -1.3);
            drawPlant1(3850, 610, 1.2);
            drawPlant4(4050, 610, 1.5);
            
            c1.display();
            c2.display();
            c3.display();
            c4.display();
            c5.display();
            c6.display();
            c7.display();
            c8.display();
            c9.display();
            c10.display();
            c11.display();
            
            cog1.display();
            cog2.display();
            cog3.display();
            
            w3.display();
            
            water4.display();
            water6.display();
            water7.display();
            water9.display();
            water13.display();
            water15.display();
        };
        
        z3 = function(){
            drawPlant4(120, 530, -1.2);
            
            drawPillar(450, 530, 450);
            drawPillar(650, 530, 450);
            drawPillar(850, 530, 450);
            
            bg3.draw();
            bg4.draw();
        };
    };
    
    levels[10] = newObj(Level, 500, 800, 5700, 1500, [11, 12]);
    levels[10].init = function(){
        this.start();
        
        var bg1 = newObj(ForestBackground, 0, 1180, this.w);
        var bg2 = newObj(TemplePlatform, 0, 800, 30, 7);
        
        var bg3 = newObj(ForestForeground, 0, 1500, 2200);
        
        var g1 = newObj(Ground, 2700, 600, 16, 250);
        var g2 = newObj(Ground, 5100, 400, 1, 200);
        
        var c1 = newObj(Chest, 50, 210, -1, [Coin, Coin, Coin, Coin, Coin]);
        var c2 = newObj(Chest, 2150, 1460, 1, [Coin, Coin, Coin, Coin, Coin]);
        var c3 = newObj(Coin, 850, 500);
        var c4 = newObj(Coin, 900, 500);
        var c5 = newObj(Coin, 950, 500);
        var c6 = newObj(Chest, 1350, 210, -1, [Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Rune, 6]);
        
        var cog1 = newObj(Cog, 250, 900);
        var cog2 = newObj(Cog, 2250, 100);
        var cog3 = newObj(Cog, 5250, 300);
        
        var k1 = newObj(Key, 600, 100);
        var k2 = newObj(Key, 1100, 100);
        var k3 = newObj(Key, 1300, 350);
        var k4 = newObj(Key, 300, 700);
        
        var f1 = newObj(FlyTrap, 4300, 600, 1.5, Heart);
        var f2 = newObj(FlyTrap, 4400, 600, -1.2, Dragonfly);
        
        var v1 = newObj(Rope, 700, 300, 15, "rope");
        var v2 = newObj(Rope, 400, -100, 13, "rope");
        var v3 = newObj(Rope, 900, 1000, 6, "rope");
        var v4 = newObj(Rope, 250, 1050, 5, "rope");
        var v5 = newObj(Rope, 100, 850, 4, "rope");
        var v6 = newObj(Rope, 2500, -100, 10, "rope");
        var v7 = newObj(Rope, 1700, -100, 8, "rope");
        var v8 = newObj(Rope, 2950, -50, 11);
        
        var b1 = newObj(Button, 0, 1490);
        var b2 = newObj(Button, 1800, 1170);
        var b3 = newObj(Button, 2000, 1170);
        var b4 = newObj(Button, 2200, 1170);
        
        var d1 = newObj(Door, 400, 1450, 1);
        var d2 = newObj(TrapDoor, 150, 1200);
        var d3 = newObj(Door, 1550, 1200, -1);
        var d4 = newObj(Door, 2750, 200, -1);
        var d5 = newObj(Door, 1550, 200, 1);
        
        var r1 = newObj(Rock, 1300, 1200, 180);
        var r2 = newObj(Rock, 2450, 1150, 180);
        
        var m1 = newObj(Mushroom, 1700, 600);
        
        var e1 = newObj(Hummingbird, 4400, 50);
        var e2 = newObj(Hummingbird, 5050, 450);
        
        var p1 = newObj(RuinsPlatform, 200, 1000, 8, 1);
        var p2 = newObj(TemplePlatform, 350, 650, 1, 6);
        var p3 = newObj(RuinsPlatform, 200, 600, 8, 1);
        var p4 = newObj(TemplePlatform, -50, 200, 4, 1);
        var p5 = newObj(TemplePlatform, 450, 200, 3, 1);
        var p6 = newObj(RuinsPlatform, 0, 800, 7, 1);
        var p7 = newObj(RuinsPlatform, 0, 700, 2, 2);
        var p8 = newObj(RuinsPlatform, 800, 600, 13, 1);
        var p9 = newObj(RuinsPlatform, 1000, 200, 4, 4);
        var p10 = newObj(TemplePlatform, 800, 650, 2, 4);
        var p11 = newObj(RuinsPlatform, 450, 1200, 7, 1);
        var p12 = newObj(RuinsPlatform, 200, 1450, 48, 1);
        var p13 = newObj(RuinsPlatform, 0, 1200, 3, 1);
        var p14 = newObj(RuinsPlatform, 200, 1000, 3, 1);
        var p15 = newObj(RuinsPlatform, 1000, 1200, 8, 1);
        var p16 = newObj(RuinsPlatform, 1500, 1200, 22, 1);
        var p17 = newObj(TemplePlatform, 1000, 650, 6, 2);
        var p18 = newObj(TemplePlatform, 1500, 850, 1, 2);
        var p19 = newObj(TemplePlatform, 2200, 1250, 4, 2);
        var p20 = newObj(RuinsPlatform, 2400, 1150, 4, 1);
        var p21 = newObj(WoodPlatform, 1780, 900, {type: "oscil", directn: "vert", dist: -150});
        var p22 = newObj(WoodPlatform, 2000, 900, {type: "straight", directn: "vert", dist: -250});
        var p23 = newObj(WoodPlatform, 2220, 900, {type: "oscil", directn: "vert", dist: -350});
        var p24 = newObj(RuinsPlatform, 2400, 450, 4, 1);
        var p25 = newObj(RuinsPlatform, 2100, 200, 6, 1);
        var p26 = newObj(RuinsPlatform, 2600, 200, 4, 1);
        var p27 = newObj(TemplePlatform, 2600, 250, 2, 13);
        var p28 = newObj(TemplePlatform, 1400, 250, 2, 4);
        var p29 = newObj(TemplePlatform, 1200, -100, 1, 3);
        var p30 = newObj(RuinsPlatform, 1200, 200, 8, 1);
        var p31 = newObj(RuinsPlatform, 1400, 250, 1, 8);
        var p32 = newObj(RuinsPlatform, 1600, 400, 4, 1);
        var p33 = newObj(TemplePlatform, 0, -300, 28, 2);
        var p34 = newObj(TreeTop, 2950, -50, 300);
        var p35 = newObj(TreeTop, 3700, 450, -300);
        var p36 = newObj(TreeTop, 3950, 300, 300);
        var p37 = newObj(TreeTop, 4300, 250, -400);
        var p38 = newObj(TreeTop, 4700, 350, 400);
        var p39 = newObj(TemplePlatform, 2700, -100, 1, 1);
        var p40 = newObj(TemplePlatform, 1500, -100, 1, 1);
        
        var exit = newObj(Exit, this.w, 600);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            bg2.draw();
            
            fill(0, 80);
            rect(0, 800, 2600, 700);
            
            drawTreeTrunk(3900, 600, 1, 3);
            drawTreeBranch(3850, 530, -200, 80);
            
            drawTreeBranch(4450, 350, -200, 100);
            drawTreeBranch(4550, 400, 150, 50);
            drawTreeTrunk(4500, 600, 1.2, 2);
            
            g2.display();
            g1.display();
            
            b1.display();
            b2.display();
            b3.display();
            b4.display();
            
            drawPlant3(480, 1000, 1);
            
            drawPlant4(300, 210, -1.3);
            drawPlant3(150, 200, -1.8);
            drawPlant1(500, 200, 1.2);
            
            drawPlant2(1150, 200, 1);
            
            drawPlant5(300, 600, 1.2);
            
            drawPlant3(300, 800, -1.5);
            drawPlant2(250, 800, -0.8);
            
            drawPlant1(1350, 600, -0.8);
            
            drawPlant4(1700, 1460, 1.3);
            drawPlant1(1800, 1450, 1.2);
            drawPlant3(1620, 1450, -1.8);
            drawPlant2(1950, 1450, 1.2);
            
            exit.display();
            
            f1.display();
            f2.display();
            
            c1.display();
            c2.display();
            c6.display();
            
            d1.display();
            d3.display();
            d4.display();
            d5.display();
            
            p3.update();
            p21.update(b4.press);
            p22.update(b2.press && !b3.press || b3.press && !b2.press);
            p23.update(b2.press);
            p24.update();
            p32.update();
            
            r1.display();
            r2.display();
            
            v1.display();
            v2.display();
            v3.display();
            v4.display();
            v5.display();
            v6.display();
            v7.display();
            v8.display();
        };
        
        z2 = function(){
            drawTemplePillar(350, 800, 1, 100);
            
            c3.display();
            c4.display();
            c5.display();
            
            cog1.display();
            cog2.display();
            cog3.display();
            
            k1.display();
            k2.display();
            k3.display();
            k4.display();
            
            d2.display(b1.press);
            
            drawTreeBranch(3250, 50, -300, 100);
            drawTreeTrunk(3300, 850, 1.5, 2);
            
            p1.display();
            p2.display();
            p3.display();
            p4.display();
            p5.display();
            p6.display();
            p7.display();
            p8.display();
            p9.display();
            p10.display();
            p11.display();
            p12.display();
            p13.display();
            p14.display();
            p15.display();
            p16.display();
            p17.display();
            p18.display();
            p19.display();
            p20.display();
            p21.draw();
            p22.draw();
            p23.draw();
            p24.display();
            p25.display();
            p26.display();
            p27.display();
            p28.display();
            p29.display();
            p30.display();
            // p31.display();
            p32.display();
            p33.display();
            p34.display();
            p35.display();
            p36.display();
            p37.display();
            p38.display();
            p39.display();
            p40.display();
            
            e1.display();
            e2.display();
            
            drawTempleChamber(1000, 400, 0, -1);
            
            bg3.draw();
        };
        
        z3 = function(){
            // drawPalm(2800, 900, 12, -2);
            drawPalm(3000, 900, 14, 1.5);
            drawPalm(3300, 900, 15, -0.5);
            drawPalm(3500, 900, 11, -2);
            drawPalm(3700, 900, 12, 1.6);
            drawPalm(4000, 900, 14, -1.5);
            drawPalm(4200, 900, 13, 1.8);
            drawPalm(4500, 900, 15, -1.5);
            drawPalm(4700, 900, 12, 0);
            drawPalm(4900, 900, 13, 1.5);
            drawPalm(5200, 900, 12, -2);
            drawPalm(5400, 900, 10, 2);
            drawPalm(5700, 900, 15, -1.8);
            
            if(!photos[10].length){
                if(e1.t < 150 || player.face === "ouch" && player.fTimer < player.flash/2){
                    capturePhoto = true;
                }
            }
        };
    };
    
    levels[11] = newObj(Level, 200, 0, 5700, 700);
    levels[11].init = function(){
        this.start();
        
        var spikeRow = function(x, y, w){
            pushMatrix();
            translate(x, y);
            
            for(var i = 25; i < w; i += 25){
                drawSTite(i, 0, 0.5, 2);
            }
            
            for(var i = 12.5; i < w; i += 25){
                drawSTite(i, 0, 0.3, 1);
            }
            
            if(player.x > x-20 && player.x < x+w+20 && player.y > y && player.y < y+170){
                player.hearts = 0;
                player.flash = 10;
            }
            
            popMatrix();
        };
        
        var bg1 = newObj(CaveBackground, 0, -250, this.w, 1000);
        
        var g1 = newObj(Ground, 300, -200, 6, 150);
        var g2 = newObj(Ground, 1700, -200, 12, 150);
        var g3 = newObj(Ground, 4300, -200, 1, 150);
        var g4 = newObj(Ground, 4700, -200, 4, 150);
        var g5 = newObj(Ground, 5100, -200, 1, 150);
        
        var p1 = newObj(RuinsPlatform, 300, -50, 24, 1);
        var p2 = newObj(RuinsPlatform, 1700, -50, 48, 1);
        var p3 = newObj(RuinsPlatform, 4300, -50, 4, 1);
        var p4 = newObj(RuinsPlatform, 4700, -50, 16, 1);
        
        var p5 = newObj(RuinsPlatform, 0, 300, 6, 1);
        var p6 = newObj(WoodPlatform, 900, 310, {type: "oscil", directn: "horz", dist: -600});
        var p7 = newObj(RuinsPlatform, 1100, 350, 4, 7);
        var p8 = newObj(RuinsPlatform, 1700, 450, 4, 1);
        var p9 = newObj(WoodPlatform, 1500, 680, {type: "oscil", directn: "vert", dist: -600});
        var p10 = newObj(RuinsPlatform, 1700, 650, 4, 1);
        var p11 = newObj(WoodPlatform, 1900, 655, {type: "oscil", directn: "vert", dist: -550});
        var p12 = newObj(RuinsPlatform, 2100, 450, 4, 1);
        var p13 = newObj(RuinsPlatform, 1900, 675, 4, 1);
        var p14 = newObj(RuinsPlatform, 2100, 650, 6, 1);
        var p15 = newObj(RuinsPlatform, 2100, 200, 8, 1);
        var p16 = newObj(FallBlock, 2500, 350);
        var p17 = newObj(FallBlock, 2800, 500);
        var p18 = newObj(FallBlock, 3100, 450);
        var p19 = newObj(FallBlock, 3200, 350);
        var p20 = newObj(FallBlock, 3300, 200);
        var p21 = newObj(FallBlock, 3500, 350);
        var p22 = newObj(FallBlock, 3700, 200);
        var p23 = newObj(RuinsPlatform, 3900, 300, 4, 1);
        var p24 = newObj(WoodPlatform, 4100, 0, {type: "oscil", directn: "vert", dist: 400});
        var p25 = newObj(WoodPlatform, 4500, 0, {type: "oscil", directn: "vert", dist: 450});
        var p26 = newObj(WoodPlatform, 4700, 600, {type: "oscil", directn: "horz", dist: -600});
        var p27 = newObj(RuinsPlatform, 5100, 300, 4, 1);
        var p28 = newObj(RuinsPlatform, 4300, 350, 4, 1);
        var p29 = newObj(RuinsPlatform, 4900, 500, 4, 1);
        var p30 = newObj(RuinsPlatform, 5500, 600, 4, 2);
        var p31 = newObj(RuinsPlatform, 4100, 680, 28, 1);
        var p32 = newObj(RuinsPlatform, 0, 650, 8, 1);
        
        var b1 = newObj(Button, 1100, 320);
        var b2 = newObj(Button, 1300, 670);
        var b3 = newObj(Button, 2100, 420);
        var b4 = newObj(Button, 3900, 670);
        var b5 = newObj(Button, 4300, 320);
        var b6 = newObj(Button, 4900, 470);
        
        var r1 = newObj(Rock, 1200, 270, 180);
        var r2 = newObj(Rock, 2200, 550, 150);
        var r3 = newObj(Rock, 4620, 0, 150);
        
        var v1 = newObj(Rope, 5400, 0, 12, "rope");
        
        var m1 = newObj(Mushroom, 5600, 750, 61);
        
        var c1 = newObj(Coin, 1600, -100);
        var c2 = newObj(Coin, 1600, -150);
        var c3 = newObj(Coin, 2150, 100);
        var c4 = newObj(Coin, 2250, 100);
        var c5 = newObj(Coin, 4200, -100);
        var c6 = newObj(Coin, 4200, -150);
        var c7 = newObj(Chest, 50, 660, -1, [Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Rune, 7]);
        
        var cog1 = newObj(Cog, 1600, -200);
        var cog2 = newObj(Cog, 2200, 100);
        var cog3 = newObj(Cog, 4200, -200);
        
        var exit = newObj(Exit, 5450, -200);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            g1.display();
            g2.display();
            g3.display();
            g4.display();
            g5.display();
            
            p1.display();
            p2.display();
            p3.display();
            p4.display();
            
            spikeRow(300, 0, 1200);
            spikeRow(1700, 0, 800);
            
            exit.display();
            
            b1.display();
            b2.display();
            b3.display();
            b4.display();
            b5.display();
            b6.display();
            
            p6.update(b1.press);
            p9.update(b2.press);
            p11.update(b3.press);
            p24.update(b4.press);
            p25.update(b5.press);
            p26.update(b6.press);
            p31.update();
            
            c7.display();
            
            m1.display();
            
            r1.display();
            // r2.display();
            r3.display();
            
            v1.display();
        };
        
        z2 = function(){
            c1.display();
            c2.display();
            c3.display();
            c4.display();
            c5.display();
            c6.display();
            
            cog1.display();
            cog2.display();
            cog3.display();
            
            p5.display();
            p6.draw();
            p7.display();
            p8.display();
            p9.draw();
            p10.display();
            p11.draw();
            p12.display();
            p13.display();
            p14.display();
            p15.display();
            p16.display();
            p17.display();
            p18.display();
            p19.display();
            p20.display();
            p21.display();
            p22.display();
            p23.display();
            p24.draw();
            p25.draw();
            p26.draw();
            p27.display();
            p28.display();
            p29.display();
            p30.draw();
            p31.display();
            p32.display();
        };
        
        z3 = function(){
            
        };
    };
    
    levels[12] = newObj(Level, 200, 250, 15000, 600, [13]);
    levels[12].init = function(){
        this.start();
        
        var bg1 = newObj(ForestBackground, 0, 1000, this.w);
        
        var bg2 = newObj(function(){
            var p1 = newObj(TemplePlatform, 1700, 300, 1, 3);
            var p2 = newObj(TemplePlatform, 1800, 100, 1, 5);
            var p3 = newObj(TemplePlatform, 1900, -100, 2, 7);
            var p4 = newObj(TemplePlatform, 2100, -200, 1, 8);
            var p5 = newObj(TemplePlatform, 2200, -400, 1, 10);
            var p6 = newObj(TemplePlatform, 2300, -500, 2, 11);
            var p7 = newObj(TemplePlatform, 2500, -400, 3, 10);
            var p8 = newObj(TemplePlatform, 2800, -300, 2, 9);
            var p9 = newObj(TemplePlatform, 3000, -400, 3, 10);
            var p10 = newObj(TemplePlatform, 3300, -300, 1, 9);
            var p11 = newObj(TemplePlatform, 3400, -100, 1, 7);
            var p12 = newObj(TemplePlatform, 3500, 100, 1, 5);
            var p13 = newObj(TemplePlatform, 3600, 200, 3, 4);
            var p14 = newObj(TemplePlatform, 3900, 100, 3, 5);
            var p15 = newObj(TemplePlatform, 4200, 0, 2, 6);
            var p16 = newObj(TemplePlatform, 4400, -100, 1, 7);
            var p17 = newObj(TemplePlatform, 4500, -300, 1, 9);
            var p18 = newObj(TemplePlatform, 4600, -500, 1, 11);
            var p19 = newObj(TemplePlatform, 4700, -700, 17, 13);
            var p20 = newObj(TemplePlatform, 6400, -600, 2, 12);
            var p21 = newObj(TemplePlatform, 6600, -400, 2, 10);
            var p22 = newObj(TemplePlatform, 6800, -300, 1, 9);
            var p23 = newObj(TemplePlatform, 6900, -200, 1, 8);
            var p24 = newObj(TemplePlatform, 7000, 100, 10, 5);
            var p25 = newObj(TemplePlatform, 8000, 0, 1, 6);
            var p26 = newObj(TemplePlatform, 8100, -200, 1, 8);
            var p27 = newObj(TemplePlatform, 8200, -400, 4, 10);
            var p28 = newObj(TemplePlatform, 8600, -300, 2, 9);
            var p29 = newObj(TemplePlatform, 8800, -100, 1, 7);
            var p30 = newObj(TemplePlatform, 8900, 100, 1, 5);
            var p31 = newObj(TemplePlatform, 9000, 200, 1, 4);
            var p32 = newObj(TemplePlatform, 9100, 400, 1, 2);
            var p33 = newObj(TemplePlatform, 9700, 400, 2, 2);
            var p34 = newObj(TemplePlatform, 9900, 300, 1, 3);
            var p35 = newObj(TemplePlatform, 10000, 200, 2, 4);
            var p36 = newObj(TemplePlatform, 10200, 100, 1, 5);
            var p37 = newObj(TemplePlatform, 10300, -100, 1, 7);
            var p38 = newObj(TemplePlatform, 10400, -200, 4, 8);
            var p39 = newObj(TemplePlatform, 10700, -100, 3, 7);
            var p40 = newObj(TemplePlatform, 11000, 0, 1, 6);
            var p41 = newObj(TemplePlatform, 11100, 100, 1, 5);
            var p42 = newObj(TemplePlatform, 11200, 300, 1, 3);
            var p43 = newObj(TemplePlatform, 11300, 400, 4, 2);
            var p44 = newObj(TemplePlatform, 11700, 300, 2, 3);
            var p45 = newObj(TemplePlatform, 11900, 200, 1, 4);
            var p46 = newObj(TemplePlatform, 12000, 100, 2, 5);
            var p47 = newObj(TemplePlatform, 12200, 200, 2, 4);
            var p48 = newObj(TemplePlatform, 12400, 0, 1, 6);
            var p49 = newObj(TemplePlatform, 12500, -100, 4, 7);
            var p50 = newObj(TemplePlatform, 12900, 0, 2, 6);
            var p51 = newObj(TemplePlatform, 13100, 200, 1, 4);
            var p52 = newObj(TemplePlatform, 14200, 400, 1, 2);
            var p53 = newObj(TemplePlatform, 14300, 300, 2, 3);
            var p54 = newObj(TemplePlatform, 14500, 200, 1, 4);
            var p55 = newObj(TemplePlatform, 14600, 0, 1, 6);
            var p56 = newObj(TemplePlatform, 14700, -100, 8, 7);
            
            this.draw = function(){
                p1.draw();
                p2.draw();
                p3.draw();
                p4.draw();
                p5.draw();
                p6.draw();
                p7.draw();
                p8.draw();
                p9.draw();
                p10.draw();
                p11.draw();
                p12.draw();
                p13.draw();
                p14.draw();
                p15.draw();
                p16.draw();
                p17.draw();
                p18.draw();
                p19.draw();
                p20.draw();
                p21.draw();
                p22.draw();
                p23.draw();
                p24.draw();
                p25.draw();
                p26.draw();
                p27.draw();
                p28.draw();
                p29.draw();
                p30.draw();
                p31.draw();
                p32.draw();
                p33.draw();
                p34.draw();
                p35.draw();
                p36.draw();
                p37.draw();
                p38.draw();
                p39.draw();
                p40.draw();
                p41.draw();
                p42.draw();
                p43.draw();
                p44.draw();
                p45.draw();
                p46.draw();
                p47.draw();
                p48.draw();
                p49.draw();
                p50.draw();
                p51.draw();
                p52.draw();
                p53.draw();
                p54.draw();
                p55.draw();
                p56.draw();
            };
        });
        
        var bg3 = newObj(ForestForeground, 0, 520, 4200);
        var bg4 = newObj(ForestForeground, 8800, 520, 6200);
        
        var flr1 = newObj(DrawVine, 2900, 600, [2, 2, 1, 0, 3, 3, 0]);
        var flr2 = newObj(DrawVine, 3400, 600, [3, 0, 1, 2, 2, 3]);
        var flr3 = newObj(DrawVine, 8500, 600, [3, 0, 2, 2, 1, 0, 2, 3, 0, 1, 1]);
        var flr4 = newObj(DrawVine, 10500, 600, [0, 2, 2, 0, 3, 1, 3]);
        
        var g1 = newObj(Ground, -200, 500, 14, 150);
        var g2 = newObj(Ground, 2800, 500, 1, 150);
        var g3 = newObj(Ground, 3200, 500, 5, 150);
        var g4 = newObj(Ground, 5500, 500, 4, 150);
        var g5 = newObj(Ground, 8800, 500, 5, 150);
        var g6 = newObj(Ground, 11600, 500, 2, 150);
        var g7 = newObj(Ground, 12200, 500, 3, 150);
        var g8 = newObj(Ground, 13050, 500, 10, 150);
        var g9 = newObj(Ground, 13900, 300, 1, 200);
        
        var m1 = newObj(Mushroom, 3950, 300, 55);
        
        var v1 = newObj(Rope, 5750, -450, 14);
        var v2 = newObj(Vine, 7000, -650, 500);
        var v3 = newObj(Vine, 7950, -750, -500);
        var v4 = newObj(Rope, 9000, -350, 15);
        var v5 = newObj(Rope, 9300, -600, 20);
        
        var w1 = newObj(Waterfall, 4650, -700, 200, 1300);
        
        var d1 = newObj(TrapDoor, 12000, 500);
        
        var p1 = newObj(RuinsPlatform, 400, 450, 12, 1);
        var p2 = newObj(RuinsPlatform, 1800, 350, 4, 1);
        var p3 = newObj(RuinsPlatform, 2000, 250, 8, 1);
        var p4 = newObj(Grass, 1650, 100, 1);
        var p5 = newObj(Grass, 1800, -50, 1);
        var p6 = newObj(Grass, 2550, 100, 1);
        var p7 = newObj(Grass, 2400, -50, 1);
        var p8 = newObj(Grass, 2400, 350, 1, {type: "straight", directn: "horz", dist: 600});
        var p9 = newObj(Grass, 3400, 350, 1, {type: "oscil", directn: "vert", dist: -300});
        var p10 = newObj(TreeTop, 3700, 0, 300);
        var p11 = newObj(TreeTop, 3950, 300, -200);
        var p12 = newObj(TreeTop, 4000, -100, -300);
        var p13 = newObj(TreeTop, 4000, -400, 300);
        var p14 = newObj(TreeTop, 3700, -500, -300);
        var p15 = newObj(RuinsPlatform, 4250, 50, 4, 1);
        var p16 = newObj(RuinsPlatform, 4500, -50, 4, 1);
        var p17 = newObj(RuinsPlatform, 4750, 50, 4, 1);
        var p18 = newObj(RuinsPlatform, 5000, -50, 4, 1);
        var p19 = newObj(RuinsPlatform, 5300, -50, 4, 1);
        var p20 = newObj(WoodPlatform, 5525, -350, {type: "oscil", directn: "vert", dist: 750});
        var p21 = newObj(RuinsPlatform, 6150, 350, 9, 1);
        var p22 = newObj(RuinsPlatform, 5300, -500, 4, 1);
        var p23 = newObj(WoodPlatform, 5750, 300, {type: "oscil", directn: "horz", dist: 250});
        var p24 = newObj(RuinsPlatform, 5700, -500, 2, 1);
        var p25 = newObj(RuinsPlatform, 6200, 300, 8, 1);
        var p26 = newObj(RuinsPlatform, 6200, 250, 4, 1);
        var p27 = newObj(RuinsPlatform, 5800, -350, 4, 1);
        var p28 = newObj(RuinsPlatform, 6200, -300, 4, 1);
        var p29 = newObj(RuinsPlatform, 6400, -150, 4, 1);
        var p30 = newObj(RuinsPlatform, 8250, -100, 4, 1);
        var p31 = newObj(TreeTop, 7000, -650, 400);
        var p32 = newObj(TreeTop, 7950, -750, 400);
        var p33 = newObj(RuinsPlatform, 8450, 50, 4, 1);
        var p34 = newObj(RuinsPlatform, 8650, 200, 4, 1);
        var p35 = newObj(TreeTop, 9000, -350, 300);
        var p36 = newObj(TreeTop, 9300, -400, -400);
        var p37 = newObj(TreeTop, 9600, -300, 300);
        var p38 = newObj(TreeTop, 9300, -600, 200);
        var p39 = newObj(Grass, 12825, 500, 1, {type: "oscil", directn: "vert", dist: -350});
        var p40 = newObj(WoodPlatform, 12000, 150, {type: "oscil", directn: "vert", dist: 360});
        var p41 = newObj(TreeTop, 13200, 100, 300);
        var p42  = newObj(TreeTop, 13500, 0, -300);
        var p43 = newObj(TreeTop, 13800, 150, 300);
        
        var b1 = newObj(Button, 2000, 220);
        var b2 = newObj(Button, 2200, 220);
        var b3 = newObj(Button, 3200, 500);
        var b4 = newObj(Button, 5300, -80);
        var b5 = newObj(Button, 6400, 270);
        var b6 = newObj(Button, 12250, 500);
        var b7 = newObj(Button, 12550, 500);
        
        var r1 = newObj(Rock, 1900, -50, 180);
        var r2 = newObj(Rock, 2500, -50, 180);
        var r3 = newObj(Rock, 6300, 250, 180);
        var r4 = newObj(Rock, 11900, 500);
        
        var s1 = newObj(Spike, 9700, 600, 10);
        
        var e1 = newObj(Hummingbird, 1300, 250);
        var e2 = newObj(Hummingbird, 4000, -700);
        var e3 = newObj(Dragonfly, 4850, -150);
        var e4 = newObj(Dragonfly, 5100, -150);
        var e5 = newObj(Dragonfly, 6600, -300);
        var e6 = newObj(Dragonfly, 9150, 50);
        var e7 = newObj(Hummingbird, 9800, -500);
        var e8 = newObj(Tortoise, 10300, 570, 400);
        var e9 = newObj(Tortoise, 11150, 570, 300);
        var e10 = newObj(Dragonfly, 10300, 300);
        var e11 = newObj(Hummingbird, 11150, 300);
        var e12 = newObj(Hummingbird, 14500, 300);
        var e13 = newObj(Hummingbird, 14700, 200);
        var e14 = newObj(Hummingbird, 14800, 200);
        
        var c1 = newObj(Coin, 450, 250);
        var c2 = newObj(Coin, 700, 250);
        var c3 = newObj(Coin, 950, 250);
        var c4 = newObj(Coin, 3950, -450);
        var c5 = newObj(Coin, 4000, -450);
        var c6 = newObj(Coin, 4050, -450);
        var c7 = newObj(Coin, 13200, 50);
        var c8 = newObj(Coin, 13500, -50);
        var c9 = newObj(Coin, 13800, 100);
        var c10 = newObj(Chest, 4100, 500, 1, [Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Heart, Rune, 8]);
        
        var cog1 = newObj(Cog, 3700, -600);
        var cog2 = newObj(Cog, 5400, -550);
        var cog3 = newObj(Cog, 9600, -400);
        
        var h1 = newObj(Heart, 4600, -150);
        var h2 = newObj(Heart, 9000, -450);
        var h3 = newObj(Heart, 14250, 150);
        
        var f1 = newObj(FlyTrap, 1700, 500, 1, Coin);
        var f2 = newObj(FlyTrap, 10350, 600, 1.2, Coin);
        var f3 = newObj(FlyTrap, 10450, 600, -1.5, Dragonfly);
        
        var exit = newObj(Exit, this.w, 500);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            bg2.draw();
            
            // flr1.draw();
            // flr2.draw();
            // flr3.draw();
            // flr4.draw();
            
            drawPlant4(50, 520, 1);
            drawPlant5(400, 520, -1);
            drawPlant1(600, 500, 0.8);
            drawPlant3(825, 500, -2.2);
            drawPlant2(1000, 490, 1);
            
            drawTreeBranch(3900, -50, 150, 50);
            drawTreeBranch(3900, -350, 150, 50);
            drawBigTreeBack(3800, 500, 3, 1.2);
            drawBigTree(3800, 500, 3, 1.2);
            
            drawTreeBranch(7440, -500, -440, 150);
            drawTreeBranch(7560, -600, 390, 150);
            drawTreeTrunk(7500, 600, 1.2, 3);
            
            drawTreeTrunk(9300, -400);
            
            drawTreeBranch(13400, 200, -250, 100);
            drawTreeBranch(13500, 250, 250, 100);
            drawTreeTrunk(13450, 500, 1, 2);
            
            s1.display();
            
            // d1.display(b6.press);
            
            g1.display();
            g2.display();
            g3.display();
            g4.display();
            g5.display();
            g6.display();
            g7.display();
            g9.display();
            g8.display();
            
            p4.display();
            p5.display();
            p6.display();
            p7.display();
            p8.display(b1.press && b2.press);
            p9.display(b3.press);
            p39.display(b7.press);
            p40.update(b7.press);
            
            b1.display();
            b2.display();
            b3.display();
            b4.display();
            b5.display();
            b6.display();
            b7.display();
            
            p20.update(b4.press);
            p23.update(b5.press);
            
            exit.display();
            
            c10.display();
            
            v1.display();
            v2.display();
            v3.display();
            v4.display();
            v5.display();
            
            m1.display();
            
            r1.display();
            r2.display();
            r3.display();
            r4.display();
        };
        
        z2 = function(){
            c1.display();
            c2.display();
            c3.display();
            c4.display();
            c5.display();
            c6.display();
            c7.display();
            c8.display();
            c9.display();
            
            cog1.display();
            cog2.display();
            cog3.display();
            
            h1.display();
            h2.display();
            h3.display();
            
            drawTreeBranch(9250, -250, -250, 100);
            drawTreeBranch(9350, -200, 250, 100);
            drawTreeTrunk(9300, 600, 1, 2);
            
            p1.display();
            p2.display();
            p3.display();
            p10.display();
            p11.display();
            p12.display();
            p13.display();
            p14.display();
            p15.display();
            p16.display();
            p17.display();
            p18.display();
            p19.display();
            p20.draw();
            p21.display();
            p22.display();
            p23.draw();
            p24.display();
            p25.display();
            p26.display();
            p27.display();
            p28.display();
            p29.display();
            p30.display();
            p31.display();
            p32.display();
            p33.display();
            p34.display();
            p35.display();
            p36.display();
            p37.display();
            p38.display();
            p40.draw();
            p41.display();
            p42.display();
            p43.display();
            
            
            e1.display();
            e2.display();
            e3.display();
            e4.display();
            e5.display();
            e6.display();
            e7.display();
            e8.display();
            e9.display();
            e10.display();
            e11.display();
            e12.display();
            e13.display();
            e14.display();
            
            f1.display();
            f2.display();
            f3.display();
            
            w1.display();
            
            drawPillar(430, 450, 350);
            drawPillar(660, 450, 350);
            drawPillar(890, 450, 350);
            drawTempleTop(430, 100, 540);
        };
        
        z3 = function(){
            bg3.draw();
            bg4.draw();
            
            if(!photos[12].length){
                if(e8.x < 10070){
                    capturePhoto = true;
                }
            }
        };
    };
    
    levels[13] = newObj(Level, 200, 250, 20000, 600, [14]);
    levels[13].init = function(){
        this.start();
        
        var bg1 = newObj(ForestBackground, 0, 1000, this.w);
        
        var bg2 = newObj(function(){
            var plats = [
                newObj(TemplePlatform, 1300, 400, 1, 2),
                newObj(TemplePlatform, 1400, 300, 2, 3),
                newObj(TemplePlatform, 1600, 200, 1, 4),
                newObj(TemplePlatform, 1700, 0, 1, 6),
                newObj(TemplePlatform, 1800, -100, 1, 7),
                newObj(TemplePlatform, 1900, -300, 1, 9),
                newObj(TemplePlatform, 2000, -400, 4, 10),
                newObj(TemplePlatform, 2400, -300, 4, 9),
                newObj(TemplePlatform, 2800, -200, 4, 8),
                newObj(TemplePlatform, 3200, -400, 1, 10),
                newObj(TemplePlatform, 3300, -500, 4, 11),
                newObj(TemplePlatform, 3700, -600, 1, 12),
                newObj(TemplePlatform, 3800, -800, 1, 14),
                newObj(TemplePlatform, 3900, -1000, 11, 16),
                newObj(TemplePlatform, 5000, -800, 1, 14),
                newObj(TemplePlatform, 5100, -600, 2, 12),
                newObj(TemplePlatform, 5300, -500, 2, 11),
                newObj(TemplePlatform, 5500, -300, 5, 9),
                newObj(TemplePlatform, 6000, -400, 2, 10),
                newObj(TemplePlatform, 6200, -200, 2, 8),
                newObj(TemplePlatform, 6400, -100, 1, 7),
                newObj(TemplePlatform, 6500, 100, 2, 5),
                newObj(TemplePlatform, 6700, 200, 5, 4),
                newObj(TemplePlatform, 7200, 100, 4, 5),
                newObj(TemplePlatform, 7600, 200, 1, 4),
                newObj(TemplePlatform, 7700, 300, 5, 3),
                newObj(TemplePlatform, 8200, 200, 2, 4),
                newObj(TemplePlatform, 8400, 100, 3, 5),
                newObj(TemplePlatform, 8700, 200, 1, 4),
                newObj(TemplePlatform, 8800, 300, 2, 3),
                newObj(TemplePlatform, 9000, 400, 2, 2),
                newObj(TemplePlatform, 9300, 0, 4, 5),
                newObj(TemplePlatform, 9700, 0, 1, 2),
                newObj(TemplePlatform, 10500, 400, 1, 2),
                newObj(TemplePlatform, 10600, 300, 2, 3),
                newObj(TemplePlatform, 10800, 200, 1, 4),
                newObj(TemplePlatform, 10900, 0, 4, 6),
                newObj(TemplePlatform, 11300, -200, 2, 8),
                newObj(TemplePlatform, 11500, -300, 2, 9),
                newObj(TemplePlatform, 11700, -400, 6, 10),
                newObj(TemplePlatform, 12300, -500, 3, 11),
                newObj(TemplePlatform, 12600, -600, 15, 12),
                newObj(TemplePlatform, 14100, -500, 1, 11),
                newObj(TemplePlatform, 14200, -400, 2, 10),
                newObj(TemplePlatform, 14400, -300, 1, 9),
                newObj(TemplePlatform, 14500, -200, 3, 8),
                newObj(TemplePlatform, 14800, -100, 4, 7),
                newObj(TemplePlatform, 15200, -200, 3, 8),
                newObj(TemplePlatform, 15500, -300, 2, 9),
                newObj(TemplePlatform, 15700, -400, 5, 10),
                newObj(TemplePlatform, 16200, -300, 1, 9),
                newObj(TemplePlatform, 16300, -100, 1, 7),
                newObj(TemplePlatform, 16400, 0, 4, 6),
                newObj(TemplePlatform, 16800, -100, 2, 7),
                newObj(TemplePlatform, 17000, -200, 2, 8),
                newObj(TemplePlatform, 17200, -300, 3, 9),
                newObj(TemplePlatform, 17500, -200, 2, 8),
                newObj(TemplePlatform, 17700, -300, 1, 9),
                newObj(TemplePlatform, 17800, -400, 3, 10),
                newObj(TemplePlatform, 18100, -300, 3, 9),
                newObj(TemplePlatform, 18400, -200, 2, 8),
                newObj(TemplePlatform, 18600, -100, 1, 7),
                newObj(TemplePlatform, 18700, 100, 1, 5),
                newObj(TemplePlatform, 18800, 200, 2, 4),
                newObj(TemplePlatform, 19000, 300, 2, 3),
                newObj(TemplePlatform, 19200, 400, 1, 2)
            ];
        
            var flr1 = newObj(DrawVine, 2300, 600, 3);
            var flr2 = newObj(DrawVine, 3000, 600, [0, 1, 2, 3, 0, 2, 1]);
            
            this.draw = function(){
                for(var i = 0; i < plats.length; i++){
                    var plat = plats[i];
                    plat.draw();
                }
                
                // flr1.draw();
                // flr2.draw();
                
                noStroke();
                fill(0, 80);
                
                for(var i = 0; i < plats.length; i++){
                    var plat = plats[i];
                    rect(plat.x, plat.y, plat.w*100, plat.h*100);
                }
            };
        });
        
        var g1 = newObj(Ground, -100, 300, 1, 200);
        var g2 = newObj(Ground, -200, 500, 20, 150);
        var g3 = newObj(Ground, 7600, 500, 15, 150);
        var g4 = newObj(Ground, 8900, 300, 1, 200);
        var g5 = newObj(Ground, 10800, 500, 1, 150);
        var g6 = newObj(Ground, 11200, 500, 2, 150);
        var g7 = newObj(Ground, 11500, 400, 4, 200);
        var g8 = newObj(Ground, 14200, 500, 2, 150);
        var g9 = newObj(Ground, 18900, 500, 6, 150);
        
        var s1 = newObj(Spike, 2300, 50, 1);
        var s2 = newObj(Spike, 10500, 600, 4);
        var s3 = newObj(Spike, 11750, 175, 1);
        
        var d1 = newObj(Door, 9350, 490, -1);
        
        var v1 = newObj(Rope, 900, -500, 12);
        
        var w1 = newObj(Waterfall, 4050, -1000, 200, 1600);
        var w2 = newObj(Waterfall, 4400, -1000, 150, 1600);
        var w3 = newObj(Waterfall, 4650, -1000, 250, 1600);
        var w4 = newObj(Waterfall, 12700, -600, 250, 1200);
        var w5 = newObj(Waterfall, 13150, -600, 150, 1200);
        var w6 = newObj(Waterfall, 13400, -600, 100, 1200);
        var w7 = newObj(Waterfall, 13650, -600, 200, 1200);
        
        var f1 = newObj(FlyTrap, 3650, 500, 1.2, Heart);
        var f2 = newObj(FlyTrap, 7650, 500, -1.5, Dragonfly);
        var f3 = newObj(FlyTrap, 7800, 500, 1.2, Heart);
        
        var m1 = newObj(Mushroom, 1900, 500, 38);
        var m2 = newObj(Mushroom, 2100, 200, 38, 1);
        var m3 = newObj(Mushroom, 1750, 250, 38, 1);
        var m4 = newObj(Mushroom, 2650, 200, 38, 1);
        var m5 = newObj(Mushroom, 3000, 500, 38);
        var m6 = newObj(Mushroom, 2950, 0, 38, 1);
        var m7 = newObj(Mushroom, 3300, 300, 38, 1);
        var m8 = newObj(Mushroom, 3400, -200, 38, 1);
        var m9 = newObj(Mushroom, 14220, 500, 35);
        var m10 = newObj(Mushroom, 15700, 300, 38, 1);
        var m11 = newObj(Mushroom, 16000, 100, 38, 1);
        var m12 = newObj(Mushroom, 16300, 200, 38, 1);
        var m13 = newObj(Mushroom, 16600, 300, 38, 1);
        var m14 = newObj(Mushroom, 17600, 250, 38, 1);
        var m15 = newObj(Mushroom, 17900, 50, 38, 1);
        var m16 = newObj(Mushroom, 18300, 150, 38, 1);
        
        var p1 = newObj(TreeTop, 1100, 150, -300);
        var p2 = newObj(TreeTop, 1350, 50, 300);
        var p3 = newObj(TreeTop, 1100, -350, 300);
        var p4 = newObj(TreeTop, 900, -500, -300);
        var p5 = newObj(RuinsPlatform, 3800, -450, 4, 1);
        var p6 = newObj(FloatingPlatform, 4300, -150, 150, function(t){return 250*cos(t);}, function(t){return 250*sin(t);});
        var p7 = newObj(FloatingPlatform, 4300, -150, 150, function(t){return 250*sin(t);}, function(t){return -250*cos(t);});
        var p8 = newObj(FloatingPlatform, 4300, -150, 150, function(t){return -250*cos(t);}, function(t){return -250*sin(t);});
        var p9 = newObj(FloatingPlatform, 4300, -150, 150, function(t){return -250*sin(t);}, function(t){return 250*cos(t);});
        var p10 = newObj(FloatingPlatform, 4800, -150, 100, function(t){return 0;}, function(t){return 250*cos(3*t);});
        var p11 = newObj(FloatingPlatform, 5200, 100, 150, function(t){return 200*sin(4*t);}, function(t){return 300*cos(2*t);});
        var p12 = newObj(FloatingPlatform, 5200, 100, 100, function(t){return 200*sin(4*(t+30));}, function(t){return 300*cos(2*(t+30));});
        var p13 = newObj(FloatingPlatform, 5200, 100, 100, function(t){return 200*sin(4*(t+60));}, function(t){return 300*cos(2*(t+60));});
        var p14 = newObj(RuinsPlatform, 5600, 400, 4, 1);
        var p15 = newObj(FallBlock, 5900, 300);
        var p16 = newObj(FallBlock, 6200, 300);
        var p17 = newObj(FallBlock, 6400, 150);
        var p18 = newObj(FallBlock, 6600, 300);
        var p19 = newObj(FallBlock, 6800, 400);
        var p20 = newObj(FallBlock, 7000, 300);
        var p21 = newObj(RuinsPlatform, 7200, 200, 4, 1);
        var p22 = newObj(TreeTop, 7700, 100, 300);
        var p23 = newObj(TreeTop, 8000, 200, -300);
        var p24 = newObj(TreeTop, 8200, 350, 300);
        var p25 = newObj(TemplePlatform, 9300, 0, 2, 3);
        var p26 = newObj(TemplePlatform, 9500, 200, 1, 1);
        var p27 = newObj(TemplePlatform, 9600, 200, 1, 3);
        var p28 = newObj(TemplePlatform, 9400, -100, 5, 1);
        var p29 = newObj(TemplePlatform, 9100, 400, 1, 1);
        var p30 = newObj(TreeTop, 8900, -100, 300);
        var p31 = newObj(TreeTop, 8600, -200, -300);
        var p32 = newObj(TreeTop, 8300, -300, 300);
        var p33 = newObj(TreeTop, 7900, -250, -300);
        var p34 = newObj(TreeTop, 7600, -350, 300);
        var p35 = newObj(TreeTop, 10100, 0, -300);
        var p36 = newObj(TreeTop, 10300, 150, 300);
        var p37 = newObj(TreeTop, 10150, 300, -200);
        var p38 = newObj(TemplePlatform, 10500, -100, 10, 3);
        var p39 = newObj(RuinsPlatform, 11750, 150, 4, 5);
        var p40 = newObj(TreeTop, 11850, 0, 300);
        var p41 = newObj(TreeTop, 12200, -100, -300);
        var p42 = newObj(FloatingPlatform, 12800, 100, 100, function(t){return 300*cos(t*2);}, function(t){return 200*sin(t*4);});
        var p43 = newObj(FloatingPlatform, 12800, 100, 100, function(t){return 300*cos((t+30)*2);}, function(t){return 200*sin((t+30)*4);});
        var p44 = newObj(FloatingPlatform, 12800, 100, 100, function(t){return 300*cos((t+60)*2);}, function(t){return 200*sin((t+60)*4);});
        var p45 = newObj(FloatingPlatform, 13600, 100, 100, function(t){return -300*cos(t*2);}, function(t){return 200*sin(t*4);});
        var p46 = newObj(FloatingPlatform, 13600, 100, 100, function(t){return -300*cos((t+30)*2);}, function(t){return 200*sin((t+30)*4);});
        var p47 = newObj(FloatingPlatform, 13600, 100, 100, function(t){return -300*cos((t+60)*2);}, function(t){return 200*sin((t+60)*4);});
        var p48 = newObj(TreeTop, 14200, 200, 300);
        var p49 = newObj(TreeTop, 14500, 150, -300);
        var p50 = newObj(FloatingPlatform, 15100, 100, 100, function(t){return 300*cos(t*2);}, function(t){return 200*sin(t*4);});
        var p51 = newObj(FloatingPlatform, 15100, 100, 100, function(t){return 300*cos((t+30)*2);}, function(t){return 200*sin((t+30)*4);});
        var p52 = newObj(FloatingPlatform, 15100, 100, 100, function(t){return 300*cos((t+60)*2);}, function(t){return 200*sin((t+60)*4);});
        var p53 = newObj(FloatingPlatform, 17100, 250, 100, function(t){return 250*cos(t*2);}, function(t){return 250*sin(t*2);});
        var p54 = newObj(FloatingPlatform, 17100, 250, 100, function(t){return 250*cos(t*2+90);}, function(t){return 250*sin(t*2+90);});
        var p55 = newObj(FloatingPlatform, 17100, 250, 100, function(t){return 250*cos(t*2+180);}, function(t){return 250*sin(t*2+180);});
        var p56 = newObj(FloatingPlatform, 17100, 250, 100, function(t){return 250*cos(t*2-90);}, function(t){return 250*sin(t*2-90);});
        var p57 = newObj(TreeTop, 18700, 50, 300);
        var p58 = newObj(TreeTop, 18950, 200, -250);
        var p59 = newObj(TreeTop, 19150, 350, 250);
        var p60 = newObj(TreeTop, 19500, 0, 300);
        
        var e1 = newObj(Snail, 650, 500);
        var e2 = newObj(Hummingbird, 3000, -200);
        var e3 = newObj(Dragonfly, 6050, 100);
        var e4 = newObj(Hummingbird, 6900, 50);
        var e5 = newObj(Dragonfly, 7500, -100);
        var e6 = newObj(Snail, 8700, 500);
        var e7 = newObj(Snail, 9300, 180, 3);
        var e8 = newObj(Snail, 9700, 380, 1);
        var e9 = newObj(Hummingbird, 9200, -150);
        var e10 = newObj(Snail, 10800, 200, 2);
        var e11 = newObj(Snail, 11200, 200, 2);
        var e12 = newObj(Snail, 11750, 310, 3);
        var e13 = newObj(Snail, 11500, 160, 1);
        var e14 = newObj(Dragonfly, 14500, 0);
        var e15 = newObj(Hummingbird, 17900, -150);
        var e16 = newObj(Snail, 19450, 310, 3);
        var e17 = newObj(Snail, 19550, 160, 1);
        
        var c1 = newObj(Coin, 600, 200);
        var c2 = newObj(Coin, 650, 200);
        var c3 = newObj(Coin, 700, 200);
        var c4 = newObj(Coin, 1950, -200);
        var c5 = newObj(Coin, 3000, 50);
        var c6 = newObj(Coin, 3300, -50);
        var c7 = newObj(Chest, 850, -500, -1, [Heart, Coin, Coin, Coin, Coin]);
        var c8 = newObj(Coin, 0, 0);
        var c9 = newObj(Chest, 9550, 500, 1, [Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Rune, 9]);
        var c10 = newObj(Coin, 0, 0);
        var c11 = newObj(Coin, 0, 0);
        var c12 = newObj(Coin, 0, 0);
        var c13 = newObj(Coin, 0, 0);
        var c14 = newObj(Coin, 0, 0);
        var c15 = newObj(Chest, 14550, 500, 1, [Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Coin, Rune, 10]);
        var c16 = newObj(Chest, 19950, 500, 1, [Coin, Coin, Coin, Coin, Coin]);
        
        var h1 = newObj(Heart, 0, 0);
        var h2 = newObj(Heart, 7700, 0);
        var h3 = newObj(Heart, 9450, 350);
        
        var k1 = newObj(Key, 7600, -450);
        
        var cog1 = newObj(Cog, 2400, -250);
        var cog2 = newObj(Cog, 9600, 50);
        var cog3 = newObj(Cog, 0, 0);
        
        var exit = newObj(Exit, 19610, 0);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            if(!c8.found){
                c8.x = p12.x;
                c8.y = p12.y-50;
            }
            
            if(!h1.found){
                h1.x = p13.x;
                h1.y = p13.y-50;
            }
            
            if(!c10.found){
                c10.x = p42.x;
                c10.y = p42.y-50;
            }
            
            if(!c11.found){
                c11.x = p43.x;
                c11.y = p43.y-50;
            }
            
            if(!cog3.found){
                cog3.x = p44.x;
                cog3.y = p44.y-50;
            }
            
            if(!c12.found){
                c12.x = p45.x;
                c12.y = p45.y-50;
            }
            
            if(!c13.found){
                c13.x = p46.x;
                c13.y = p46.y-50;
            }
            
            if(!c14.found){
                c14.x = p47.x;
                c14.y = p47.y-50;
            }
            
            drawPlant4(950, 520, 1.5);
            drawPlant5(1200, 520, -1.2);
            drawTreeBranch(1050, -400, -150, 100);
            drawTreeBranch(1150, 150, 200, 100);
            drawTreeTrunk(1100, 500, 1.1, 3);
            drawPlant4(1400, 450, 1);
            drawPlant2(1350, 450, 1);
            
            bg2.draw();
            
            drawTreeBranch(7850, 150, -200, 50);
            drawTreeBranch(7950, 450, 250, 100);
            drawTreeBranch(7850, -250, -250, 100);
            drawTreeTrunk(7900, 500, 1.1, 3);
            
            drawTreeBranch(8650, 0, 250, 100);
            drawTreeBranch(8550, -200, -250, 100);
            drawTreeTrunk(8600, 500, 1.2, 3);
            
            drawTreeTrunk(10200, 500, 1.2, 3);
            
            drawPlant3(9720, 500, 1.1);
            drawPlant4(10150, 500, 1);
            
            drawPillar(10610, 700, 500);
            drawPillar(10960, 700, 500);
            drawPillar(11310, 700, 500);
            
            drawTreeBranch(12000, 50, -150, 50);
            drawTreeBranch(12100, -50, 150, 50);
            drawTreeTrunk(12050, 400, 1.1, 3);
            
            drawTreeBranch(14250, 250, -100, 50);
            drawTreeBranch(14350, 250, 200, 100);
            drawTreeTrunk(14300, 500, 1, 3);
            
            drawTreeBranch(18900, 150, -200, 100);
            drawTreeBranch(19000, 400, 150, 50);
            drawTreeTrunk(18950, 500, 1, 3);
            
            drawTreeTrunk(19500, 500, 1.2, 2);
            
            s1.display();
            s2.display();
            s3.display();
            
            g1.display();
            g2.display();
            g4.display();
            g3.display();
            g5.display();
            g7.display();
            g6.display();
            g8.display();
            g9.display();
            
            p6.display();
            p7.display();
            p8.display();
            p9.display();
            p10.display();
            p11.display();
            p12.display();
            p13.display();
            p42.display();
            p43.display();
            p44.display();
            p45.display();
            p46.display();
            p47.display();
            p50.display();
            p51.display();
            p52.display();
            p53.display();
            p54.display();
            p55.display();
            p56.display();
            
            exit.display();
            
            d1.display();
            
            m1.display();
            m2.display();
            m3.display();
            m4.display();
            m5.display();
            m6.display();
            m7.display();
            m8.display();
            m9.display();
            m10.display();
            m11.display();
            m12.display();
            m13.display();
            m14.display();
            m15.display();
            m16.display();
            
            c7.display();
            c9.display();
            c15.display();
            c16.display();
            
            v1.display();
        };
        
        z2 = function(){
            c1.display();
            c2.display();
            c3.display();
            c4.display();
            c5.display();
            c6.display();
            c8.display();
            c10.display();
            c11.display();
            c12.display();
            c13.display();
            c14.display();
            
            h1.display();
            h2.display();
            h3.display();
            
            k1.display();
            
            cog1.display();
            cog2.display();
            cog3.display();
            
            p1.display();
            p2.display();
            p3.display();
            p4.display();
            p5.display();
            p14.display();
            p15.display();
            p16.display();
            p17.display();
            p18.display();
            p19.display();
            p20.display();
            p21.display();
            p22.display();
            p23.display();
            p24.display();
            p25.display();
            p26.display();
            p27.display();
            p28.display();
            p29.display();
            p30.display();
            p31.display();
            p32.display();
            p33.display();
            p34.display();
            p35.display();
            p36.display();
            p37.display();
            p38.display();
            p39.display();
            p40.display();
            p41.display();
            p48.display();
            p49.display();
            p57.display();
            p58.display();
            p59.display();
            p60.display();
            
            e1.display();
            e2.display();
            e3.display();
            e4.display();
            e5.display();
            e6.display();
            e7.display();
            e8.display();
            e9.display();
            e10.display();
            e11.display();
            e12.display();
            e13.display();
            e14.display();
            e15.display();
            e16.display();
            e17.display();
            
            f1.display();
            f2.display();
            f3.display();
            
            w1.display();
            w2.display();
            w3.display();
            w4.display();
            w5.display();
            w6.display();
            w7.display();
        };
        
        z3 = function(){
            drawPlant5(160, 540, 1);
            drawPlant4(50, 550, -1.2);
            drawPalm(300, 650, 13, 1.2);
            drawPlant4(500, 550, 0.8);
            drawPlant1(800, 530, 1.2);
            drawPlant6(1050, 600, 1);
            drawPlant2(950, 530, 1.5);
            drawPlant1(650, 550, -1);
            drawPalm(1150, 600, 15, -1.2);
            drawPlant3(1300, 540, 2.1);
            drawPlant6(1150, 600, -1.3);
            drawPalm(1450, 600, 13, 1.5);
            drawPlant6(1400, 600, 1.2);
            drawPlant3(1880, 560, 2);
            drawPillar(1700, 600, 300);
            drawIvy(1740, 550, 4, -80);
            drawPlant1(1630, 550, 1.1);
            drawPlant6(1500, 600, -1.1);
            drawPlant3(2250, 550, -1.8);
            drawRock(2180, 550, 0.8);
            drawPalm(2350, 600, 12, -1.5);
            drawPalm(2500, 600, 15, 1.2);
            drawPlant2(2400, 550, 1.5);
            drawPlant1(2650, 550, -1.3);
            drawPlant2(2550, 550, -1.2);
            drawPlant4(2800, 550, 1.3);
            drawPlant6(2950, 600, 1);
            drawPalm(3100, 600, 13, 0.5);
            drawPlant6(3050, 600, -1.2);
            drawPlant5(3300, 550, 0.9);
            drawPlant6(3150, 600, 1.1);
            drawPalm(3400, 600, 12, 1.8);
            drawPlant3(3450, 550, -1.8);
            drawPlant6(3250, 600, -0.9);
            drawPalm(3700, 600, 15, -1.5);
            drawPlant2(3700, 550, -1.3);
            drawPlant3(3600, 550, 1.5);
            
            drawRock(7600, 550, 1);
            drawPlant3(7700, 550, -1.8);
            drawPalm(7900, 600, 12, -1.5);
            drawPlant1(7850, 550, 0.8);
            drawPalm(8050, 600, 14, 1);
            drawPlant6(8000, 620, -1.3);
            drawPlant6(8100, 620, 1.5);
            drawPlant6(8200, 620, -1.1);
            drawPlant4(8600, 600, -1.2);
            drawPlant3(8450, 550, 1.8);
            drawPlant6(8300, 620, 1.4);
            drawPalm(8900, 600, 15, -1.3);
            drawPlant1(8850, 550, -1);
            drawPlant5(8750, 580, -1);
            drawPalm(9050, 600, 12, 1.6);
            drawPlant1(9000, 550, 0.8);
            drawPlant2(9250, 550, 1.2);
            drawPlant1(9150, 550, -0.9);
            drawPlant2(9350, 550, -1.4);
            drawPlant3(9450, 550, 1);
            drawPlant4(9600, 550, -1.2);
            drawPlant4(9700, 550, 0.8);
            drawPlant2(9800, 550, -1.2);
            drawPlant1(10050, 550, 0.8);
            drawPlant1(9900, 550, -1);
            drawPlant6(10200, 600, 1);
            drawPlant6(10300, 600, -1.3);
            drawPlant6(10400, 570, 0.8);
            drawPlant6(10500, 600, -1.1);
            drawPlant6(10600, 600, 0.9);
            drawPlant6(10700, 600, -1);
            drawPlant1(10800, 550, 0.9);
            drawPlant6(10700, 600, 1.1);
            drawPlant6(10900, 600, -1.2);
            drawPlant6(11000, 600, 1);
            drawPlant6(11100, 600, -1.1);
            drawPlant3(11350, 600, -2);
            drawPalm(11200, 700, 15, 1.2);
            drawPlant6(11200, 600, 0.9);
            drawPalm(11450, 700, 12, -1.2);
            drawPalm(11650, 700, 13, 1.5);
            drawPalm(11900, 700, 15, -1.1);
            drawPalm(12100, 700, 12, 1.5);
            drawPlant1(18950, 550, 1.1);
            drawPlant1(19150, 550, -0.8);
            drawPlant3(19050, 550, 2);
            drawPlant4(19250, 550, 1.2);
            drawPlant5(19450, 550, 0.8);
            drawPlant3(19350, 550, -1.5);
            drawPalm(19550, 600, 15, -1.2);
            drawPalm(19700, 600, 12, 1.5);
            drawPlant1(19500, 550, 0.8);
            drawPlant6(19600, 600, 1);
            drawPlant6(19700, 600, -1.2);
            drawPlant6(19800, 600, 0.9);
            drawPlant1(19850, 550, -0.9);
            
            pushMatrix();
            translate(1850, 600);
            rotate(60);
            drawPillar(0, 0, 300);
            popMatrix();
        };
    };
    
    levels[14] = newObj(Level, 200, 250, 4800, 600, [15]);
    levels[14].init = function(){
        this.start();
        
        // transparency of "congratulations" etc. text
        var textT = 0;
        
        // whether or not the player has reached the end
        var completed = false;
        
        // timer for scene transition
        var timer = 0;
        
        var boss = newObj(Ape, 4000, 0);
        
        var b1 = newObj(Move, newObj(Button, 3500, -30), 0, 600);
        
        var timer = 0;
        var blocks = (function(){
            blocks = [];
            
            for(var i = 0; i < 13; i++){
                var x = 3500+i*100;
                var y = i < 4 ? 0 : -300;
                
                blocks[i] = newObj(TemplePlatform, x, y, 1, 5);
                
                blocks[i].speed = 0;
            }
            
            return blocks;
        })();
        var updateBlocks = function(){
            if(timer > 0 && timer < 30){
                timer++;
            }
            
            if(b1.obj.press && !timer){
                timer++;
            }
            
            for(var i = 0; i < blocks.length; i++){
                if(timer === 1 && blocks[i].y !== 500){
                    blocks[i].speed = ceil(random(10));
                }
                
                if(timer > 0 && timer < 30 && blocks[i].y !== 500){
                    if(i < 4){
                        if(blocks[i].y < 0){
                            blocks[i].speed += 10;
                        }
                        
                        else if(blocks[i].y > 0){
                            blocks[i].speed -= 10;
                        }
                    }
                    
                    else{
                        if(blocks[i].y < -300){
                            blocks[i].speed += 10;
                        }
                        
                        else if(blocks[i].y > -300){
                            blocks[i].speed -= 10;
                        }
                    }
                }
                
                else if(timer >= 30){
                    if(i < 6){
                        if(blocks[i].y < 500){
                            blocks[i].speed += 2;
                        }
                        
                        else if(blocks[i].y > 500){
                            blocks[i].speed = 0;
                            blocks[i].y = 500;
                        }
                    }
                    
                    else{
                        if(boss.health > 0){
                            if(blocks[i].y < 100){
                                blocks[i].speed += 2;
                            }
                            
                            else if(blocks[i].y > 100){
                                blocks[i].speed = 0;
                                blocks[i].y = 100;
                            }
                        }
                        
                        else{
                            if(timer === 30){
                                blocks[i].speed = ceil(random(10));
                                timer = 31;
                            }
                            
                            if(blocks[i].y < 500){
                                blocks[i].speed += 2;
                            }
                            
                            else if(blocks[i].y > 500){
                                blocks[i].speed = 0;
                                blocks[i].y = 500;
                            }
                        }
                    }
                }
                
                if(i > 1 && boss.directn === 1 || i < 4 && boss.directn === -1){
                    if(blocks[i].y === 500 && blocks[i-boss.directn] .speed === -4 && boss.actIndex >= 0){
                        blocks[i].speed = -10;
                    }
                }
                
                if(blocks[i].land && blocks[i].speed !== 0 && player.y > 250){
                    player.speed.y = -14;
                    
                    if(player.flash === 0){
                        player.hearts--;
                        player.flash = 10;
                    }
                }
                
                // if(blocks[i].y !== 500){
                    blocks[i].y += blocks[i].speed;
                // }
                
                blocks[i].update();
            }
            
            if(boss.action === "pound" && boss.y === 500){
                if(boss.x < 3800){
                    blocks[0].speed = -10;
                    blocks[1].speed = -10;
                }
                
                else{
                    blocks[4].speed = -10;
                    blocks[5].speed = -10;
                }
            }
        };
        
        var bg1 = newObj(ForestBackground, 0, 1000, this.w+width);
        var bg2 = newObj(ForestForeground, 0, 500, 2000);
        
        var g1 = newObj(Ground, -150, 300, 1, 200);
        var g2 = newObj(Ground, -200, 500, 15, 150);
        
        var p1 = newObj(RuinsPlatform, 600, 450, 12, 1);
        var p2 = newObj(RuinsPlatform, 1600, 450, 26, 1);
        var p3 = newObj(RuinsPlatform, 1650, 400, 26, 1);
        var p4 = newObj(RuinsPlatform, 1700, 350, 26, 1);
        var p5 = newObj(RuinsPlatform, 1750, 300, 26, 1);
        var p6 = newObj(RuinsPlatform, 1800, 250, 26, 1);
        var p7 = newObj(RuinsPlatform, 1850, 200, 26, 1);
        var p8 = newObj(RuinsPlatform, 1900, 150, 26, 1);
        var p9 = newObj(RuinsPlatform, 1950, 100, 26, 1);
        var p10 = newObj(RuinsPlatform, 2000, 50, 26, 1);
        var p11 = newObj(RuinsPlatform, 2050, 0, 26, 1);
        var p12 = newObj(TemplePlatform, 2150, 100, 1, 1);
        var p13 = newObj(TemplePlatform, 2250, 250, 1, 1);
        var p14 = newObj(TemplePlatform, 2350, 0, 1, 1);
        var p15 = newObj(TemplePlatform, 2500, 150, 2, 1);
        var p16 = newObj(TemplePlatform, 2600, 50, 1, 1);
        var p17 = newObj(TemplePlatform, 2800, 150, 1, 1);
        var p18 = newObj(TemplePlatform, 2900, 250, 1, 1);
        var p19 = newObj(TemplePlatform, 3000, 0, 5, 1);
        var p20 = newObj(TemplePlatform, 3200, 100, 3, 5);
        var p21 = newObj(TemplePlatform, 3300, 200, 2, 4);
        var p22 = newObj(TemplePlatform, 3100, 100, 1, 5);
        var p23 = newObj(TemplePlatform, 4200, 400, 1, 1);
        var p24 = newObj(TemplePlatform, 4300, 200, 2, 3);
        var p25 = newObj(TemplePlatform, 4500, 100, 300, 4);
        
        z0 = function(){
            bg1.draw();
        };
        
        z1 = function(){
            pushMatrix();
            translate(4200, 100);
            
            popMatrix();
            
            g1.display();
            g2.display();
            
            drawPlant4(630, 500, 1.1);
            drawPlant2(820, 450, -0.9);
            drawPlant3(950, 450, -1.6);
            drawPlant5(1200, 500, 0.8);
            
            drawPlant4(1690, 500, -1.3);
            
            b1.display(timer === 30 || boss.health <= 0);
            
            drawTomb(4350, 700);
            
            updateBlocks();
            
            if(player.x > 3500 && player.y > 250){
                boss.display();
            }
            
            if(resetLevel){
                boss.init();
            }
        };
        
        z2 = function(){
            p1.display();
            p2.display();
            p3.display();
            p4.display();
            p5.display();
            p6.display();
            p7.display();
            p8.display();
            p9.display();
            p10.display();
            p11.display();
            p12.draw();
            p13.draw();
            p14.draw();
            p15.draw();
            p16.draw();
            p17.draw();
            p18.draw();
            p19.display();
            p21.display();
            p22.draw();
            
            drawPlant2(1720, 500, 1);
            drawPlant1(1920, 500, 0.7);
            drawPlant1(1820, 500, -0.9);
            drawPlant5(2140, 500, 0.7);
            drawPlant3(2040, 500, 1.6);
            
            drawPillar(630, 450, 350);
            drawPillar(860, 450, 350);
            drawPillar(1090, 450, 350);
            drawTempleTop(630, 100, 540);
            
            drawPillar(2230, 0, 450);
            drawPillar(2460, 0, 450);
            drawPillar(2690, 0, 450);
            drawTempleTop(2230, -450, 540);
            drawIvy(2270, -100, 5, 80);
            
            p20.display();
            
            for(var i = 0; i < blocks.length; i++){
                blocks[i].draw();
            }
            
            if(player.x > 4450){
                levels[player.curLevel].completed = true;
                levels[player.curLevel+1].locked = false;
                completed = true;
            }
            
            if(completed){
                if(textT < 255){
                    textT += 20;
                }
                
                var tw = myText("Congratulations!", 4500, 200, 30, color(0, 1))/2;
                myText("Congratulations!", 4500-tw, 200, 30, color(0, textT));
                
                tw = myText("You have found the tomb of the last", 4500, 240, 15, color(0, 1))/2;
                myText("You have found the tomb of the last\n             king of Arthor!", 4500-tw, 240, 15, color(0, textT));
                
                if(timer < 120){
                    timer++;
                }
                
                else{
                    if(!photos[14].length){
                        capturePhoto = true;
                    }
                    
                    trans.active = true;
                    trans.nxt = "Map";
                }
            }
        };
        
        z3 = function(){
            if(player.x > 3500 && player.y > 0){
                player.startPos = {x: 3600, y: 250};
                
                if(resetLevel){
                    b1.obj.y = 600;
                }
            }
            
            drawPalm(1780, 550, 13, -1.6);
            drawPalm(1900, 550, 15, 1.2);
            drawPalm(2100, 500, 15, -1.1);
            drawPalm(2350, 500, 17, -1.1);
            
            bg2.draw();
            
            drawPalm(3240, 550, 15, -1.2);
            drawPalm(3400, 550, 12, 1.5);
            drawPalm(4300, 550, 14, -1.4);
            drawPalm(4750, 550, 10, -1.6);
            drawPalmTop(4750, 300, 30, 0.6);
            
            drawPlant5(3340, 550, -1);
            drawPlant6(3240, 600, -1.1);
            drawPlant6(3160, 600, 1.3);
            drawPlant1(3450, 550, -0.8);
            drawPlant2(3660, 550, -1.2);
            drawPlant3(3570, 550, -1.8);
            drawPlant6(3900, 600, 1.3);
            drawPlant6(3980, 600, -1.1);
            drawPlant6(4230, 600, 1.2);
            drawPlant6(4310, 600, -1);
            drawPlant6(4410, 600, 1.3);
            drawPlant6(4510, 600, -1.1);
            drawPlant1(3780, 550, 1.1);
            drawPlant4(4100, 550, -1.2);
            drawPlant4(4700, 550, 1);
            drawPlant1(4610, 550, 0.8);
        };
    };
    
    levels[15] = newObj(Level, 200, 250, 20000, 600);
    levels[15].init = function(){
        this.start();
        
        var that = this;
        
        var bg1 = newObj(GreenForestBackground, 0, 1000, this.w, 1.6);
        var bg2 = newObj(ForestForeground, 900, 750, 800);
        var bg3 = newObj(ForestForeground, 3200, 1100, 1300);
        var bg4 = newObj(ForestForeground, 7200, 500, 1400);
        
        var bg5 = newObj(function(){
            this.platforms = [
                // first set
                newObj(TemplePlatform, 10350, 450, 15, 1),
                
                newObj(TemplePlatform, 10450, 350, 5, 1),
                newObj(TemplePlatform, 11050, 350, 9, 1),
                
                newObj(TemplePlatform, 10550, 250, 5, 1),
                newObj(TemplePlatform, 11150, 250, 3, 1),
                newObj(TemplePlatform, 11650, 250, 4, 1),
                
                newObj(TemplePlatform, 10450, 150, 2, 1),
                newObj(TemplePlatform, 10750, 150, 3, 1),
                newObj(TemplePlatform, 11150, 150, 8, 1),
                
                newObj(TemplePlatform, 10350, 50, 9, 1),
                newObj(TemplePlatform, 11350, 50, 5, 1),
                
                newObj(TemplePlatform, 10450, -50, 4, 1),
                newObj(TemplePlatform, 11050, -50, 3, 1),
                newObj(TemplePlatform, 11450, -50, 5, 1),
                
                newObj(TemplePlatform, 10450, -150, 5, 1),
                newObj(TemplePlatform, 11150, -150, 9, 1),
                
                newObj(TemplePlatform, 10450, -250, 15, 1),
                
                newObj(TemplePlatform, 10450, -350, 9, 1),
                newObj(TemplePlatform, 11550, -350, 1, 1),
                newObj(TemplePlatform, 11750, -350, 2, 1),
                
                newObj(TemplePlatform, 10450, -450, 15, 1),
                
                newObj(TemplePlatform, 10450, -550, 1, 1),
                newObj(TemplePlatform, 10650, -550, 2, 1),
                newObj(TemplePlatform, 10950, -550, 10, 1),
                
                newObj(TemplePlatform, 10450, -650, 15, 1),
                
                newObj(TemplePlatform, 10450, -750, 7, 1),
                newObj(TemplePlatform, 11250, -750, 7, 1),
                
                newObj(TemplePlatform, 10450, -850, 9, 1),
                newObj(TemplePlatform, 11450, -850, 5, 1),
                
                newObj(TemplePlatform, 10450, -950, 8, 1),
                newObj(TemplePlatform, 11450, -950, 5, 1),
                
                newObj(TemplePlatform, 10450, -1150, 15, 2),
                
                // second set
                newObj(TemplePlatform, 11950, 550, 34, 1),
                
                newObj(TemplePlatform, 12150, 450, 34, 1),
                
                newObj(TemplePlatform, 12150, 350, 34, 1),
                
                newObj(TemplePlatform, 12050, 250, 35, 1),
                
                newObj(TemplePlatform, 11950, 150, 36, 1),
                
                newObj(TemplePlatform, 11950, 50, 36, 1),
                
                newObj(TemplePlatform, 11950, -50, 5, 1),
                newObj(TemplePlatform, 12650, -50, 29, 1),
                
                newObj(TemplePlatform, 11950, -150, 6, 1),
                newObj(TemplePlatform, 12750, -150, 28, 1),
                
                newObj(TemplePlatform, 11950, -250, 36, 1),
                
                newObj(TemplePlatform, 11950, -350, 23, 1),
                newObj(TemplePlatform, 14650, -350, 9, 1),
                
                newObj(TemplePlatform, 11950, -450, 25, 1),
                newObj(TemplePlatform, 14550, -450, 10, 1),
                
                newObj(TemplePlatform, 11950, -550, 3, 1),
                newObj(TemplePlatform, 12750, -550, 5, 1),
                newObj(TemplePlatform, 13650, -550, 16, 1),
                
                newObj(TemplePlatform, 11950, -650, 2, 1),
                newObj(TemplePlatform, 12950, -650, 2, 1),
                newObj(TemplePlatform, 13650, -650, 18, 1),
                
                newObj(TemplePlatform, 13750, -750, 5, 1),
                newObj(TemplePlatform, 13950, -750, 16, 1),
                
                newObj(TemplePlatform, 14150, -850, 12, 1),
                
                newObj(TemplePlatform, 14250, -950, 11, 1),
                
                // third set
                newObj(TemplePlatform, 16650, 450, 34, 1),
                
                newObj(TemplePlatform, 16750, 350, 5, 1),
                newObj(TemplePlatform, 17450, 350, 26, 1),
                
                newObj(TemplePlatform, 16850, 150, 5, 2),
                newObj(TemplePlatform, 17550, 150, 25, 2),
                
                newObj(TemplePlatform, 16950, 50, 10, 1),
                newObj(TemplePlatform, 18150, 50, 19, 1),
                
                newObj(TemplePlatform, 16950, -50, 8, 1),
                newObj(TemplePlatform, 18350, -50, 17, 1),
                
                newObj(TemplePlatform, 16950, -150, 7, 1),
                newObj(TemplePlatform, 18750, -150, 13, 1),
                
                newObj(TemplePlatform, 18750, -250, 7, 1),
                newObj(TemplePlatform, 19650, -250, 4, 1),
                
                newObj(TemplePlatform, 17050, -350, 4, 2),
                newObj(TemplePlatform, 18850, -350, 7, 1),
                newObj(TemplePlatform, 19750, -350, 3, 1),
                
                newObj(TemplePlatform, 16950, -450, 2, 1),
                newObj(TemplePlatform, 17350, -450, 2, 1),
                newObj(TemplePlatform, 18950, -450, 11, 1),
                
                newObj(TemplePlatform, 16950, -550, 2, 1),
                newObj(TemplePlatform, 17250, -550, 3, 1),
                newObj(TemplePlatform, 19050, -550, 10, 1),
                
                newObj(TemplePlatform, 16950, -650, 7, 1),
                newObj(TemplePlatform, 19050, -650, 10, 1),
                
                newObj(TemplePlatform, 16850, -750, 12, 1),
                newObj(TemplePlatform, 19050, -750, 5, 1),
                
                newObj(TemplePlatform, 16850, -850, 1, 1),
                newObj(TemplePlatform, 17050, -850, 6, 1),
                newObj(TemplePlatform, 19050, -850, 2, 1),
                newObj(TemplePlatform, 19350, -850, 2, 1),
                
                newObj(TemplePlatform, 16750, -950, 7, 1),
                newObj(TemplePlatform, 18950, -950, 5, 1),
                
                newObj(TemplePlatform, 16650, -1050, 5, 1),
                newObj(TemplePlatform, 17250, -1050, 3, 1),
                newObj(TemplePlatform, 18850, -1050, 6, 1),
                
                newObj(TemplePlatform, 16650, -1150, 6, 1),
                newObj(TemplePlatform, 17350, -1150, 3, 1),
                newObj(TemplePlatform, 18750, -1150, 9, 1),
                
                newObj(TemplePlatform, 16350, -1250, 13, 1),
                newObj(TemplePlatform, 18550, -1250, 5, 1),
                newObj(TemplePlatform, 19250, -1250, 8, 1),
                
                newObj(TemplePlatform, 16550, -1350, 4, 1),
                newObj(TemplePlatform, 18550, -1350, 15, 1),
                
                newObj(TemplePlatform, 16750, -1450, 3, 1),
                newObj(TemplePlatform, 18550, -1450, 5, 1),
                newObj(TemplePlatform, 19150, -1450, 9, 1),
                
                newObj(TemplePlatform, 18450, -1550, 16, 1),
                
                newObj(TemplePlatform, 18850, -1650, 7, 1),
                
                newObj(TemplePlatform, 18950, -1750, 4, 1)
            ];
            
            this.trees = [];
            for(var i = 12300; i < 14800; i += 200){
                this.trees.push(newObj(TreeTop, i, -1500));
            }
            
            this.draw = function(){
                if(player.x > 9950){
                    for(var i = 0; i < this.platforms.length; i++){
                        this.platforms[i].draw();
                        fill(0, 80);
                        rect(this.platforms[i].x, this.platforms[i].y, this.platforms[i].w*100, this.platforms[i].h*100);
                    }
                }
                
                if(player.x > 11600 && player.x < 14400){
                    for(var i = 0; i < this.trees.length; i++){
                        this.trees[i].draw();
                    }
                }
            };
        });
        
        var bg6 = newObj(ForestForeground, 10150, 500, 10000);
        
        var g1 = newObj(Ground, -200, 500, 6, 150);
        var g2 = newObj(Ground, 1200, 400, 1, 200);
        var g3 = newObj(Ground, 1600, 500, 7, 150);
        var g4 = newObj(Ground, 3200, 325, 6, 175);
        var g5 = newObj(Ground, 4800, 500, 8, 150);
        var g6 = newObj(Ground, 5100, 350, 2, 150);
        var g7 = newObj(Ground, 10100, 500, 16, 150);
        var g8 = newObj(Ground, 14300, 500, 6, 150);
        
        var f1 = newObj(FlyTrap, 1900, 500, 1, Coin);
        var f2 = newObj(FlyTrap, 2000, 500, -1.1, Dragonfly);
        var f3 = newObj(FlyTrap, 11000, -900, 1.2, Cog);
        var f4 = newObj(FlyTrap, 10900, -900, -0.9, Dragonfly);
        var f5 = newObj(FlyTrap, 10800, -900, 1.1, Key);
        var f6 = newObj(FlyTrap, 10520, 0, -0.9, Coin);
        var f7 = newObj(FlyTrap, 10880, -300, 1);
        var f8 = newObj(FlyTrap, 11020, -300, -1.3, Dragonfly);
        var f9 = newObj(FlyTrap, 11200, -100, 0.9);
        var f10 = newObj(FlyTrap, 11000, 200, 1.2, Dragonfly);
        var f11 = newObj(FlyTrap, 11490, 200, 1, Coin);
        var f12 = newObj(FlyTrap, 11740, -200, -0.9);
        var f13 = newObj(FlyTrap, 11980, -200, 1.2, Heart);
        var f14 = newObj(FlyTrap, 11490, -650, 1.2, Hummingbird);
        var f15 = newObj(FlyTrap, 11870, 500, 1.2, Coin);
        var f16 = newObj(FlyTrap, 11310, -100, -1.3, Coin);
        
        var s1 = newObj(Spike, 900, 600, 2);
        var s2 = newObj(Spike, 19050, -525, 1);
        var s3 = newObj(Spike, 19500, -525, 3);
        
        var l1 = newObj(Leaves, 450, 450, -10, 1.1);
        var l2 = newObj(Move, newObj(Leaves, 1050, 520, 10, 1.1), -100, 0);
        var l3 = newObj(Move, newObj(Leaves, 1150, 490, -5, 1.3), 100, 0);
        var l4 = newObj(Leaves, 400, 20, 15, -1.1);
        var l5 = newObj(Move, newObj(Leaves, 1600, 520, 15, 1.5), 150, 0);
        var l6 = newObj(Leaves, 2250, 450, -15, 1.2);
        var l7 = newObj(Leaves, 5640, 0, -15, 1.2);
        var l8 = newObj(Move, newObj(Leaves, 15500, 360, 20, -1.4), 0, 200);
        
        var p1 = newObj(TreeTop, 950, 50);
        var p2 = newObj(TreeTop, 700, 0, -300);
        var p3 = newObj(RuinsPlatform, 950, 600, 9, 1);
        var p4 = newObj(RuinsPlatform, 800, 650, 8, 4);
        var p5 = newObj(RuinsPlatform, 1200, 800, 16, 1);
        var p6 = newObj(RuinsPlatform, 1500, 650, 10, 3);
        var p7 = newObj(TemplePlatform, 1200, 600, 4, 2);
        var p8 = newObj(TreeTop, 950, -50, -300);
        var p9 = newObj(TreeTop, 1550, -50, 300);
        var p10 = newObj(TreeTop, 750, -50, -300);
        var p11 = newObj(TreeTop, 2350, 0, 350);
        var p12 = newObj(TreeTop, 2350, -200, -150);
        
        var p13 = newObj(TemplePlatform, 2500, 650, 5, 1);
        var p14 = newObj(TemplePlatform, 2000, 650, 5, 6);
        var p15 = newObj(TemplePlatform, 2800, 750, 2, 2);
        var p16 = newObj(TemplePlatform, 2500, 1100, 10, 1);
        var p17 = newObj(TemplePlatform, 2500, 550, 24, 11);
        var p18 = newObj(TemplePlatform, 3700, 1100, 8, 1);
        
        var p19 = newObj(WoodPlatform, 3500, 1150, {directn: "vert", type: "oscil", dist: -400});
        var p20 = newObj(Grass, 3750, 800, 1, {directn: "vert", type: "oscil", dist: 600});
        var p21 = newObj(WoodPlatform, 4400, 950, {directn: "vert", type: "straight", dist: -550});
        
        var p22 = newObj(RuinsPlatform, 3200, 500, 24, 1);
        var p23 = newObj(TemplePlatform, 4800, 650, 5, 6);
        
        var p24 = newObj(TemplePlatform, 3900, -75, 1, 4);
        var p25 = newObj(TemplePlatform, 4000, -75, 3, 1);
        var p26 = newObj(TemplePlatform, 4200, 25, 1, 1);
        
        var p27 = newObj(TreeTop, 4800, 50, 300);
        var p28 = newObj(TreeTop, 5200, -50, -300);
        var p29 = newObj(TreeTop, 5250, -100, 300);
        
        var p30 = newObj(WoodPlatform, 5900, 300);
        var p31 = newObj(WoodPlatform, 6100, 100, {type: "straight", directn: "vert", dist: -200});
        var p32 = newObj(TemplePlatform, 6300, -100, 1, 4);
        var p33 = newObj(WoodPlatform, 6400, -100, {type: "straight", directn: "vert", dist: 180});
        var p34 = newObj(TemplePlatform, 6600, 0, 2, 1);
        var p35 = newObj(TemplePlatform, 6600, 300, 4, 3);
        var p36 = newObj(RuinsPlatform, 6600, 250, 8, 1);
        var p37 = newObj(TemplePlatform, 7000, 400, 1, 2);
        var p38 = newObj(RuinsPlatform, 7000, 350, 2, 1);
        var p39 = newObj(WoodPlatform, 6800, -400, {type: "straight", directn: "vert", dist: 200});
        
        var p40 = newObj(TemplePlatform, 7100, 500, 18, 1);
        var p41 = newObj(RuinsPlatform, 7100, 450, 8, 1);
        var p42 = newObj(RuinsPlatform, 7700, 450, 8, 1);
        var p43 = newObj(RuinsPlatform, 8300, 450, 8, 1);
        
        var p44 = newObj(WoodPlatform, 7300, 250);
        var p45 = newObj(WoodPlatform, 7500, 50, {type: "straight", directn: "vert", dist: -200});
        var p46 = newObj(RuinsPlatform, 7700, -150, 4, 2);
        var p47 = newObj(WoodPlatform, 7900, 250);
        var p48 = newObj(WoodPlatform, 8100, 450, {type: "straight", directn: "vert", dist: -200});
        var p49 = newObj(WoodPlatform, 8100, 250, {type: "straight", directn: "vert", dist: -200});
        var p50 = newObj(RuinsPlatform, 7850, 170, 1, 2);
        var p51 = newObj(WoodPlatform, 8900, -150);
        var p52 = newObj(WoodPlatform, 8300, 250);
        var p53 = newObj(WoodPlatform, 8500, 50, {type: "straight", directn: "horz", dist: 200});
        var p54 = newObj(WoodPlatform, 8100, -150, {type: "straight", directn: "horz", dist: 200});
        var p55 = newObj(WoodPlatform, 7700, -350, {type: "straight", directn: "horz", dist: 200});
        var p56 = newObj(WoodPlatform, 8900, 250);
        
        var p57 = newObj(TemplePlatform, 8300, 600, 6, 2);
        var p58 = newObj(TemplePlatform, 8300, 800, 4, 5);
        var p59 = newObj(TemplePlatform, 8700, 1200, 6, 1);
        var p60 = newObj(TemplePlatform, 9300, 800, 4, 5);
        var p61 = newObj(TemplePlatform, 9100, 200, 10, 6);
        var p62 = newObj(TemplePlatform, 8650, 550, 7, 7);
        var p63 = newObj(WoodPlatform, 8900, 1000);
        var p64 = newObj(WoodPlatform, 8600, 1100);
        var p65 = newObj(WoodPlatform, 9200, 1100);
        
        var p66 = newObj(TemplePlatform, 10100, 300, 1, 3);
        var p67 = newObj(TemplePlatform, 10200, 400, 1, 2);
        
        var p68 = newObj(TemplePlatform, 10900, 200, 2, 1);
        var p69 = newObj(TemplePlatform, 11300, 200, 5, 1);
        var p70 = newObj(TemplePlatform, 11500, 0, 1, 2);
        var p71 = newObj(TemplePlatform, 11000, -100, 4, 1);
        var p72 = newObj(TemplePlatform, 10800, -300, 3, 2);
        var p73 = newObj(TemplePlatform, 10400, -1300, 1, 14);
        var p74 = newObj(TemplePlatform, 11200, -300, 1, 2);
        var p75 = newObj(TemplePlatform, 11600, -300, 1, 1);
        var p76 = newObj(TemplePlatform, 11700, -200, 1, 2);
        var p77 = newObj(TemplePlatform, 10500, 0, 1, 1);
        var p78 = newObj(TemplePlatform, 11900, -200, 1, 5);
        var p79 = newObj(TemplePlatform, 11800, -500, 3, 1);
        var p80 = newObj(TemplePlatform, 12000, -400, 1, 4);
        var p81 = newObj(TemplePlatform, 10900, -600, 1, 3);
        var p82 = newObj(TemplePlatform, 10700, -600, 2, 1);
        var p83 = newObj(TemplePlatform, 10700, -900, 1, 3);
        var p84 = newObj(TemplePlatform, 11100, -600, 5, 1);
        var p85 = newObj(TemplePlatform, 10800, -900, 3, 1);
        var p86 = newObj(TemplePlatform, 10500, -1300, 5, 2);
        var p87 = newObj(TemplePlatform, 11000, -1200, 11, 3);
        var p88 = newObj(TemplePlatform, 11600, -900, 5, 4);
        
        var p89 = newObj(FallBlock, 10800, 100);
        var p90 = newObj(FallBlock, 10600, 50);
        var p91 = newObj(FallBlock, 10700, -150);
        var p92 = newObj(FallBlock, 10500, -300);
        
        var p93 = newObj(RuinsPlatform, 11100, -650, 10, 1);
        
        var p94 = newObj(FloatingPlatform, 12500, 100, 100, function(t){return 200*sin(4*t);}, function(t){return 300*cos(2*t);});
        var p95 = newObj(FloatingPlatform, 12500, 100, 100, function(t){return 200*sin(4*(t+60));}, function(t){return 300*cos(2*(t+60));});
        var p96 = newObj(FloatingPlatform, 12500, 100, 100, function(t){return 200*sin(4*(t+120));}, function(t){return 300*cos(2*(t+120));});
        
        var p97 = newObj(RuinsPlatform, 12800, -50, 8, 1);
        
        var p98 = newObj(FloatingPlatform, 13200, -300, 100, function(t){return 400*cos(2*(t-30));}, function(t){return 150*sin(4*(t-30));});
        var p99 = newObj(FloatingPlatform, 13200, -300, 100, function(t){return 400*cos(2*(t));}, function(t){return 150*sin(4*(t));});
        var p100 = newObj(FloatingPlatform, 13200, -300, 100, function(t){return 400*cos(2*(t+30));}, function(t){return 150*sin(4*(t+30));});
        
        var p101 = newObj(RuinsPlatform, 13750, -500, 4, 1);
        var p102 = newObj(RuinsPlatform, 13950, -700, 4, 1);
        var p103 = newObj(RuinsPlatform, 13950, -300, 4, 1);
        
        var getPlatFuncs = function(n){
            return {
                x: function(t){
                    t = (t+40*n)%360;
                    
                    if(t < 160){
                        return -5*t;
                    }
                    
                    else{
                        return -800;
                    }
                },
                y: function(t){
                    t = (t+40*n)%360;
                    
                    if(t < 160){
                        return 0;
                    }
                    
                    else{
                        return (t-160)*5;
                    }
                }
            };
        };
        
        var p104 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(0).x,
            getPlatFuncs(0).y
        );
        var p105 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(1).x,
            getPlatFuncs(1).y
        );
        var p106 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(2).x,
            getPlatFuncs(2).y
        );
        var p107 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(3).x,
            getPlatFuncs(3).y
        );
        var p108 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(4).x,
            getPlatFuncs(4).y
        );
        var p109 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(5).x,
            getPlatFuncs(5).y
        );
        var p110 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(6).x,
            getPlatFuncs(6).y
        );
        var p111 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(7).x,
            getPlatFuncs(7).y
        );
        var p112 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(8).x,
            getPlatFuncs(8).y
        );
        var p113 = newObj(
            FloatingPlatform,
            15050, -300, 100,
            getPlatFuncs(9).x,
            getPlatFuncs(9).y
        );
        
        var p113 = newObj(Grass, 14600, 300, 5);
        var p114 = newObj(TemplePlatform, 15000, -300, 2, 4);
        var p115 = newObj(RuinsPlatform, 15000, -350, 4, 1);
        var p116 = newObj(RuinsPlatform, 14900, -650, 6, 2);
        var p117 = newObj(RuinsPlatform, 15200, -1000, 8, 3);
        var p118 = newObj(TemplePlatform, 15400, -900, 2, 6);
        var p119 = newObj(TemplePlatform, 15400, -100, 2, 1);
        var p120 = newObj(TemplePlatform, 15500, 0, 1, 6);
        var p121 = newObj(RuinsPlatform, 14900, -700, 1, 1);
        
        var p122 = newObj(TreeTop, 13520, -600, 300);
        var p123 = newObj(TreeTop, 13700, -920, -300);
        
        var p124 = newObj(TreeTop, 12850, -800, 250);
        var p125 = newObj(TreeTop, 12250, -850, -250);
        
        var p126 = newObj(TemplePlatform, 15600, 500, 2, 1);
        var p127 = newObj(TemplePlatform, 16000, 500, 50, 1); // <--
        var p128 = newObj(Grass, 16000, 400, 1, {type: "oscil", directn: "vert", dist: -1700});
        var p129 = newObj(RuinsPlatform, 16500, 400, 2, 1);
        var p130 = newObj(RuinsPlatform, 16600, -150, 1, 3);
        var p131 = newObj(RuinsPlatform, 16900, -50, 9, 1);
        var p132 = newObj(RuinsPlatform, 17300, -150, 1, 1);
        var p133 = newObj(Grass, 16675, -150, 1, {type: "oscil", directn: "vert", dist: 600});
        var p134 = newObj(RuinsPlatform, 15800, 550, 4, 1);
        var p135 = newObj(WoodPlatform, 17800, 450, {type: "oscil", directn: "vert", dist: -1100});
        var p136 = newObj(RuinsPlatform, 18050, 400, 12, 2);
        var p137 = newObj(RuinsPlatform, 18250, 350, 8, 1);
        var p138 = newObj(RuinsPlatform, 16900, -750, 1, 2);
        var p139 = newObj(RuinsPlatform, 16900, -650, 4, 1);
        var p140 = newObj(RuinsPlatform, 17200, -650, 12, 1);
        var p141 = newObj(RuinsPlatform, 16350, 450, 5, 1); // <--
        var p142 = newObj(RuinsPlatform, 18000, -750, 1, 3);
        var p143 = newObj(RuinsPlatform, 18450, -650, 2, 1);
        var p144 = newObj(RuinsPlatform, 18500, -750, 1, 2);
        var p145 = newObj(RuinsPlatform, 16300, -1250, 1, 2);
        var p146 = newObj(RuinsPlatform, 16300, -1150, 22, 1);
        var p147 = newObj(RuinsPlatform, 17600, -1250, 1, 3);
        var p148 = newObj(RuinsPlatform, 18700, -150, 1, 3);
        var p149 = newObj(RuinsPlatform, 18200, -50, 11, 1);
        var p150 = newObj(RuinsPlatform, 19000, -50, 12, 1);
        var p151 = newObj(TemplePlatform, 19600, -150, 1, 3);
        var p152 = newObj(TemplePlatform, 19050, 400, 10, 1);
        var p153 = newObj(RuinsPlatform, 19050, 350, 4, 1);
        var p154 = newObj(RuinsPlatform, 19450, 350, 9, 1);
        var p155 = newObj(Grass, 18775, 400, 1, {type: "oscil", directn: "vert", dist: -550});
        var p156 = newObj(RuinsPlatform, 19000, -650, 1, 2);
        var p157 = newObj(RuinsPlatform, 19000, -550, 5, 1);
        var p158 = newObj(RuinsPlatform, 19500, -550, 10, 1);
        var p159 = newObj(RuinsPlatform, 19950, -650, 1, 2);
        var p160 = newObj(Grass, 19275, -150, 1, {type: "oscil", directn: "vert", dist: -500});
        var p161 = newObj(TemplePlatform, 19900, -300, 1, 8);
        
        var p162 = newObj(FallBlock, 19100, -750);
        var p163 = newObj(FallBlock, 19000, -900);
        var p164 = newObj(FallBlock, 19150, -1050);
        var p165 = newObj(FallBlock, 19400, -1150);
        var p166 = newObj(FallBlock, 19700, -1050);
        var p167 = newObj(FallBlock, 19800, -1150);
        var p168 = newObj(FallBlock, 19900, -1300);
        var p169 = newObj(FallBlock, 19700, -1400);
        
        var p170 = newObj(RuinsPlatform, 18600, -1500, 20, 1);
        var p171 = newObj(RuinsPlatform, 18450, -1600, 1, 3);
        var p172 = newObj(RuinsPlatform, 19950, -1600, 1, 3);
        
        var p173 = newObj(RuinsPlatform, 19000, -100, 4, 1); // <--
        var p174 = newObj(RuinsPlatform, 17100, -100, 5, 1); // <--
        
        var d1 = newObj(Door, 4250, 315, 1);
        var d2 = newObj(Door, 8200, 450, -1);
        var d3 = newObj(TrapDoor, 10500, -700);
        var d4 = newObj(Door, 11950, 490, -1);
        var d5 = newObj(Door, 15050, -350, -1);
        var d6 = newObj(Door, 15450, -100, -1);
        var d7 = newObj(Door, 19650, 350, -1);
        
        var b1 = newObj(Button, 3750, 1070);
        var b2 = newObj(Button, 3950, 1070);
        var b3 = newObj(Button, 4150, 1070);
        var b4 = newObj(Button, 6400, 570);
        var b5 = newObj(Button, 7500, 470);
        var b6 = newObj(Button, 8700, 470);
        var b7 = newObj(Button, 10800, -630);
        var b8 = newObj(Button, 13200, 200);
        var b9 = newObj(Button, 14600, 300);
        var b10 = newObj(Button, 15800, 520);
        var b11 = newObj(Button, 17100, -105);
        var b12 = newObj(Button, 18050, 370);
        var b13 = newObj(Button, 19000, -105);
        var b14 = newObj(Button, 19250, 370);
        
        var e1 = newObj(Hummingbird, 2000, 200);
        var e2 = newObj(Hummingbird, 2700, -300);
        var e3 = newObj(Hummingbird, 5500, 100);
        var e4 = newObj(Hummingbird, 5600, 200);
        
        var e5 = newObj(Dragonfly, 8750, 850);
        var e6 = newObj(Dragonfly, 9250, 850);
        var e7 = newObj(Hummingbird, 8850, 1050);
        var e8 = newObj(Hummingbird, 9000, 1150);
        var e9 = newObj(Hummingbird, 9150, 1050);
        
        var e10 = newObj(Tortoise, 9700, 200, 300);
        var e11 = newObj(Dragonfly, 9800, -100);
        var e12 = newObj(Dragonfly, 9700, -200);
        var e13 = newObj(Dragonfly, 9200, -200);
        
        var v1 = newObj(Rope, 2350, -200, 12);
        var v2 = newObj(Rope, 6200, 100, 4, "rope");
        var v3 = newObj(Rope, 6500, -100, 4, "rope");
        var v4 = newObj(Rope, 6900, -400, 6, "rope");
        var v5 = newObj(Rope, 7600, 50, 4, "rope");
        var v6 = newObj(Rope, 8600, 60, 4, "rope");
        var v7 = newObj(Rope, 8200, -140, 3, "rope");
        var v8 = newObj(Rope, 7800, -340, 3, "rope");
        var v9 = newObj(Rope, 9000, 100, 11);
        var v10 = newObj(Rope, 9000, -140, 4, "rope");
        
        var v11 = newObj(Rope, 11200, 0, 7, "rope");
        var v12 = newObj(Rope, 11650, -200, 5, "rope");
        var v13 = newObj(Rope, 11850, -400, 15, "rope");
        var v14 = newObj(Rope, 11000, -450, 16, "horz");
        var v15 = newObj(Rope, 11050, -800, 8);
        var v16 = newObj(Rope, 10600, -1100, 13, "rope");
        
        var v17 = newObj(Rope, 14050, -650, 4, "rope");
        var v18 = newObj(Rope, 15300, -900, 19, "rope");
        
        var v19 = newObj(Rope, 19800, -500, 14);
        
        var w1 = newObj(Waterfall, 16650, -50, 250, 550);
        var w2 = newObj(Waterfall, 17100, -650, 100, 560);
        var w3 = newObj(Waterfall, 17800, -650, 200, 1150);
        var w4 = newObj(Waterfall, 18300, -650, 150, 600);
        var w5 = newObj(Waterfall, 17400, -1150, 200, 500);
        var w6 = newObj(Waterfall, 18750, -50, 250, 550);
        var w7 = newObj(Waterfall, 19250, -550, 250, 500);
        var w8 = newObj(Waterfall, 19600, -1500, 350, 950);
        var w9 = newObj(Waterfall, 18500, -1500, 100, 1850);
        
        var w10 = newObj(Water, 16600, 420, 1450, 80);
        var w11 = newObj(Water, 16650, -130, 650, 80);
        var w12 = newObj(Water, 16950, -730, 1050, 80);
        var w13 = newObj(Water, 16350, -1230, 1250, 80);
        var w14 = newObj(Water, 18650, 400, 400, 100);
        var w15 = newObj(Water, 18750, -130, 850, 80);
        var w16 = newObj(Water, 19050, -630, 900, 80);
        var w17 = newObj(Water, 18500, -1580, 1450, 80);
        
        var r1 = newObj(Rock, 2650, 1080, 180);
        var r2 = newObj(Rock, 3850, 1050, 180);
        var r3 = newObj(Rock, 6000, 300, 180);
        var r4 = newObj(Rock, 7400, 250, 180);
        var r5 = newObj(Rock, 7990, 250, 180);
        var r6 = newObj(Rock, 11400, -650, 160);
        var r7 = newObj(Rock, 13100, -50);
        var r8 = newObj(Rock, 15050, -650);
        var r9 = newObj(Rock, 17000, -50);
        var r10 = newObj(Rock, 18350, 350, 180);
        var r11 = newObj(Rock, 19150, 350);
        
        var c1 = newObj(Chest, 1250, 810, -1, [Coin, Coin, Coin, Coin, Coin, Heart]);
        var c2 = newObj(Coin, 4050, 200);
        var c3 = newObj(Coin, 4150, 200);
        
        var c4 = newObj(Coin, 6150, 50);
        var c5 = newObj(Coin, 6200, 0);
        var c6 = newObj(Coin, 6250, 50);
        
        var c7 = newObj(Coin, 6450, -150);
        var c8 = newObj(Coin, 6500, -200);
        var c9 = newObj(Coin, 6550, -150);
        
        var c10 = newObj(Chest, 15450, 500, 1, [Coin, Coin, Coin, Coin, Coin, Heart]);
        
        var c11 = newObj(Chest, 18850, -1490, -1, [Crown]);
        
        var cog1 = newObj(Cog, 4100, 200);
        var cog2 = newObj(Cog, 7600, -250);
        
        var k1 = newObj(Key, 2450, -100);
        var k2 = newObj(Key, 9000, 1100);
        k2.show = false;
        var k3 = newObj(Key, 13500, -700);
        var k4 = newObj(Key, 14350, 100);
        var k5 = newObj(Key, 17500, -1400);
        
        var h1 = newObj(Heart, 9000, 900);
        
        var bb1 = newObj(ButterflyBush, 900, 500, 1);
        
        var exit = newObj(Exit, 19235, -1500);
        
        // this makes the block move in the flytrap maze towards the end
        var slideyBlock = function(){
            if(player.x >= 10900 && player.x < 11800 && (player.y <= -650 && player.y > -850 || player.x < 11000 && player.y <= -630)){
                if(p84.x > 11000){
                    p84.x = lerp(p84.x, 11000, 0.25);
                    
                    if(p84.x-11000 < 10){
                        p84.x = 11000;
                    }
                }
                
                if(p93.x > 11000){
                    p93.x = lerp(p93.x, 11000, 0.25);
                    
                    if(p93.x-11000 < 10){
                        p93.x = 11000;
                    }
                }
            }
            
            else if(player.y > -350){
                if(p84.x < 11100){
                    p84.x = lerp(p84.x, 11100, 0.25);
                    
                    if(11100-p84.x < 10){
                        p84.x = 11100;
                    }
                }
                
                if(p93.x < 11100){
                    p93.x = lerp(p93.x, 11100, 0.25);
                    
                    if(11100-p93.x < 10){
                        p93.x = 11100;
                    }
                }
            }
            
            if(resetLevel){
                p84.x = p93.x = 11100;
            }
            
            f14.x = p93.x+390;
        };
        
        z0 = function(){
            bg1.draw();
            
            slideyBlock();
            
            if(player.x > 1200 && player.x < 1800){
                if(player.y > 600){
                    if(that.h < 850){
                        that.h += 50;
                    }
                }
                
                else{
                    if(that.h > 600){
                        that.h -= 25;
                    }
                }
            }
            
            else if(player.x > 2500 && player.x < 4900){
                if(player.y > 550){
                    if(that.h < 1200){
                        that.h += 50;
                    }
                }
                
                else{
                    if(that.h > 600){
                        that.h -= 25;
                    }
                }
            }
            
            else if(player.x > 8700 && player.x < 9300){
                if(player.y > 550){
                    if(that.h < 1300){
                        that.h += 50;
                    }
                }
                
                else{
                    if(that.h > 600){
                        that.h -= 25;
                    }
                }
            }
            
            else{
                if(that.h > 600){
                    that.h -= 25;
                }
            }
            
            if(resetLevel){
                that.h = 600;
                k2.show = false;
                v9.y = 100;
                
                k2.found = false;
                k2.t = 255;
            }
        };
        
        z1 = function(){
            drawTreeBranch(1150, 50, -200, -100);
            drawTreeBranch(1250, 80, 300, -120);
            
            drawTreeTrunk(700, 500, 1.1, 2);
            drawTreeTrunk(1200, 600, 1.2, 2);
            
            drawTreeTrunk(2350, 0, 1.2, 1);
            
            drawTreeBranch(4950, 100, -150, 50);
            drawTreeBranch(5050, 0, 150, 50);
            drawTreeTrunk(5000, 500, 1, 2);
            
            drawTreeTrunk(5600, 500, 1, 2);
            l7.draw();
            
            drawPlant3(6400, 600, 1.6);
            drawPlant1(6580, 580, -0.7);
            
            drawPlant5(7120, 480, 1.4);
            drawPlant6(7250, 500, 1);
            
            drawPlant3(8100, 500, -1.1);
            
            drawTreeBranch(13600, -550, -120, 50);
            drawTreeTrunk(13650, -400, 1.3, 3);
            
            drawTreeBranch(12600, -700, 250);
            drawTreeBranch(12500, -750, -250);
            drawTreeTrunk(12550, 500, 1.1, 3);
            drawIvy(12550, 50, 13, -110);
            p124.draw();
            p125.draw();
            
            drawPlant5(12160, 500, -1);
            
            p2.draw();
            p8.draw();
            p9.draw();
            
            p27.draw();
            p28.draw();
            
            p7.draw();
            fill(0, 30);
            rect(p7.x, p7.y, p7.w*100, p7.h*100);
            
            p17.draw();
            fill(0, 80);
            rect(p17.x, p17.y, p17.w*100, p17.h*100);
            
            p62.draw();
            fill(0, 80);
            rect(p62.x, p62.y, p62.w*100, p62.h*100);
            
            bg5.draw();
            
            drawPlant1(12880, -50, 0.7);
            drawPlant5(13070, -50, -0.8);
            
            drawPlant2(13830, -500, 1);
            drawPlant3(14080, -700, 0.9);
            
            /*
            w1.display();
            w2.display();
            w3.display();
            // w4.display(); not used
            w5.display();
            w6.display();
            w7.display();
            w8.display();
            w9.display();
            */
            
            s1.display();
            
            g1.display();
            g2.display();
            g3.display();
            g4.display();
            g6.display();
            g5.display();
            g7.display();
            g8.display();
            
            p22.draw();
            fill(0, 50);
            rect(p22.x, p22.y, p22.w*50, p22.h*50);
            
            p19.update(b2.press);
            p20.display(b3.press);
            p21.update(!b1.press);
            
            p30.update();
            
            p31.update(b4.press);
            v2.y = p31.y+10;
            if(!c4.found){c4.y = p31.y-50;}
            if(!c5.found){c5.y = p31.y-100;}
            if(!c6.found){c6.y = p31.y-50;}
            
            p33.update(b4.press);
            v3.y = p33.y+10;
            if(!c7.found){c7.y = p33.y-50;}
            if(!c8.found){c8.y = p33.y-100;}
            if(!c9.found){c9.y = p33.y-50;}
            
            p39.update(b5.press);
            v4.y = p39.y+10;
            
            p45.update(b5.press);
            v5.y = p45.y+10;
            
            p48.update(b5.press);
            p49.update(b5.press);
            d2.y = p48.y+10;
            
            p53.update(b6.press);
            v6.x = p53.x+100;
            
            p54.update(b6.press);
            v7.x = p54.x+100;
            
            p55.update(b6.press);
            v8.x = p55.x+100;
            
            p94.display();
            p95.display();
            p96.display();
            p98.display(b8.press);
            p99.display(b8.press);
            p100.display(b8.press);
            p104.display(b9.press);
            p105.display(b9.press);
            p106.display(b9.press);
            p107.display(b9.press);
            p108.display(b9.press);
            p109.display(b9.press);
            p110.display(b9.press);
            p111.display(b9.press);
            p112.display(b9.press);
            
            p113.display();
            
            p128.display(b10.press);
            p133.display(b11.press);
            
            p135.update(b12.press);
            p155.display(b14.press);
            p160.display(b13.press);
            
            s2.display();
            s3.display();
            
            exit.display();
            
            b1.display();
            b2.display();
            b3.display();
            b4.display();
            b5.display();
            b6.display();
            b7.display();
            b8.display();
            b9.display();
            b10.display();
            b11.display();
            b12.display();
            b13.display();
            b14.display();
            
            c1.display();
            c10.display();
            c11.display();
            
            v1.display();
            v2.display();
            v3.display();
            v4.display();
            v5.display();
            v6.display();
            v7.display();
            v8.display();
            
            if(k2.found){
                v9.display();
            }
            
            v10.display();
            
            v11.display();
            v12.display();
            v13.display();
            v14.display();
            v15.display();
            v16.display();
            
            v17.display();
            v18.display();
            
            v19.display();
            
            d1.display();
            d2.display();
            d4.display();
            d5.display();
            d6.display();
            d7.display();
            
            r1.display();
            r2.display();
            r3.display();
            r4.display();
            r5.display();
            r6.display();
            r7.display();
            r8.display();
            r9.display();
            r10.display();
            r11.display();
            
            e10.display();
        };
        
        z2 = function(){
            e1.display();
            e2.display();
            e3.display();
            e4.display();
            
            e5.display();
            e6.display();
            e7.display();
            e8.display();
            e9.display();
            
            e11.display();
            e12.display();
            e13.display();
            
            h1.display();
            
            k1.display();
            
            if(e5.dead && e6.dead && e7.dead && e8.dead && e9.dead){
                if(!k2.show){
                    addSparkle(k2.x, k2.y);
                    k2.show = true;
                }
                
                k2.display();
                
                if(v9.y < 260){
                    v9.y += 5;
                }
            }
            
            k3.display();
            k4.display();
            k5.display();
            
            cog1.display();
            cog2.display();
            
            c2.display();
            c3.display();
            
            c4.display();
            c5.display();
            c6.display();
            c7.display();
            c8.display();
            c9.display();
            
            f1.display();
            f2.display();
            f3.display();
            f4.display();
            f5.display();
            f6.display();
            f7.display();
            f8.display();
            f9.display();
            f10.display();
            f11.display();
            f12.display();
            f13.display();
            f14.display();
            f15.display();
            f16.display();
            
            drawTreeTrunk(2350, 600, 1.2, 1);
            
            w1.display();
            w2.display();
            w3.display();
            // w4.display(); not used
            w5.display();
            w6.display();
            w7.display();
            w8.display();
            w9.display();
            
            w10.display();
            w11.display();
            w12.display();
            w13.display();
            w14.display();
            w15.display();
            w16.display();
            w17.display();
            
            d3.display(b7.press);
            
            p3.display();
            p4.display();
            p5.display();
            p6.display();
            p11.display();
            p12.display();
            
            p13.display();
            p14.display();
            p15.display();
            p16.display();
            p18.display();
            p23.display();
            
            p24.display();
            p25.display();
            p26.display();
            
            p19.draw();
            p21.draw();
            
            p30.draw();
            p31.draw();
            p32.display();
            p33.draw();
            p34.display();
            p35.display();
            p36.display();
            p37.display();
            p38.display();
            p39.draw();
            
            p40.display();
            p41.display();
            p42.display();
            p43.display();
            
            p44.display();
            p45.draw();
            p46.display();
            p47.display();
            p48.draw();
            p49.draw();
            p50.display();
            p51.display();
            p52.display();
            p53.draw();
            p54.draw();
            p55.draw();
            p56.display();
            
            /**/
            p63.display();
            p64.display();
            p65.display();
            /**/
            
            p57.display();
            p58.display();
            p59.display();
            p60.display();
            p61.display();
            
            p66.display();
            p67.display();
            
            p68.display();
            p69.display();
            p70.display();
            p71.display();
            p72.display();
            p73.display();
            p74.display();
            p75.display();
            p76.display();
            p77.display();
            p78.display();
            p79.display();
            p80.display();
            p81.display();
            p82.display();
            p83.display();
            p84.display(player.x > 10800 && player.x < 11600 && player.y <= -640);
            p85.display();
            p86.display();
            p87.display();
            
            p88.display();
            p89.display();
            p90.display();
            p91.display();
            p92.display();
            
            p93.display(player.x > 10800 && player.x < 11600 && player.y <= -640);
            
            p97.display();
            p101.display();
            p102.display();
            p103.display();
            
            p114.display();
            p115.display();
            p116.display();
            p117.display();
            p118.display();
            p119.display();
            p120.display();
            p121.display();
            
            p122.display();
            p123.display();
            
            p126.display();
            
            p127.display();
            p129.display();
            p130.display();
            p131.display();
            p132.display();
            p134.display();
            p135.draw();
            p136.display();
            p137.display();
            p138.display();
            p139.display();
            p140.display();
            p141.display(); // <--
            p142.display();
            // p143.display(); not used
            // p144.display(); not used
            p145.display();
            p146.display();
            p147.display();
            p148.display();
            // p149.display(); not used
            p150.display();
            p151.display();
            p152.display();
            p153.display();
            p154.display();
            p156.display();
            p157.display();
            p158.display();
            p159.display();
            p161.display();
            
            p162.display();
            p163.display();
            p164.display();
            p165.display();
            p166.display();
            p167.display();
            p168.display();
            p169.display();
            
            p170.display();
            p171.display();
            p172.display();
            
            p173.display(); //
            p174.display(); //
            
            l2.display(player.x > 1000 && player.x < 1200 && player.y > 500);
            l3.display(player.x > 1000 && player.x < 1200 && player.y > 500);
            
            l5.display(player.x > 1200 && player.x < 1600 && player.y > 500);
            l8.display(player.x > 15350 && player.x < 15550 && player.y > 300);
            
            drawPlant4(3000, 1150, 1.5);
            
            drawIvy(3950, 300, 4, -100);
            drawPlant1(3990, 325, 1);
            drawPlant3(4150, 325, 1);
            
            drawPlant8(8725, 530, 1.3, -30);
            drawPlant8(8775, 690, -1.5, 30);
            drawPlant8(9125, 450, 1.4, -20);
            drawPlant8(9200, 525, 1.6, -40);
            drawPlant8(9150, 775, 1.3, 20);
            drawPlant8(9150, 250, 1.3, 30);
            drawPlant8(9300, 290, -1.2, -10);
        };
        
        z3 = function(){
            drawTreeBranch(850, 100, 150, 50);
            
            drawTreeTrunk(400, 520, 1.2, 2);
            drawTreeTrunk(800, 520, 1.1, 2);
            
            drawTreeTrunk(1900, 800, 1.1, 3);
            
            drawIvy(400, 320, 3, 120);
            
            bb1.display();
            
            drawPlant4(20, 520, 1.3);
            drawPlant4(240, 550, -0.9);
            drawPlant1(120, 550, -1.1);
            drawPlant2(320, 550, 1.2);
            
            drawPlant4(670, 540, 1.2);
            drawPlant1(550, 540, 1.2);
            
            drawPalm(900, 800, 14, -1.2);
            drawPalm(1000, 800, 14, 1.3);
            drawPalm(1400, 800, 17, -1.1);
            drawPalm(1700, 800, 16, 1.2);
            
            l6.draw();
            drawPlant5(2100, 530, 1.1);
            drawPlant1(1950, 530, 1.2);
            drawPlant6(2050, 600, 1.3);
            drawPlant6(2150, 600, -1.1);
            drawPlant4(2500, 530, -1.2);
            drawPlant1(2400, 530, -1);
            drawPlant5(2700, 530, -1.2);
            drawPlant3(2600, 540, 2.2);
            drawPlant4(2800, 530, -1.1);
            
            drawPalm(2250, 1200, 15, 1.1);
            drawPalm(2500, 1200, 12, -1.2);
            drawPalm(2650, 1200, 13, 1.3);
            drawPalm(2900, 1200, 14, -1.2);
            
            drawPlant6(2200, 1200, -1.1);
            drawPlant6(2300, 1200, 1.4);
            drawPlant6(2400, 1200, -1.1);
            drawPlant6(2500, 1200, 1.3);
            drawPlant6(2600, 1200, -1.2);
            drawPlant6(2700, 1200, 1.4);
            drawPlant6(2800, 1200, -1.3);
            drawPlant6(2900, 1200, 1.5);
            drawPlant6(3000, 1200, -1.4);
            drawPlant6(3100, 1200, 1.2);
            
            drawTreeTrunk(5250, 550, 1, 2);
            p29.draw();
            
            drawPalm(5050, 550, 12, -1.9);
            drawPalm(5400, 550, 15, 1.8);
            
            drawPlant2(5500, 550, 1.2);
            drawPlant5(5800, 550, 1.3);
            drawPlant4(5650, 530, -1.2);
            drawRock(6050, 540, 0.8);
            drawPlant3(5950, 530, 2);
            drawPlant1(6250, 530, -1);
            
            drawPalm(6650, 550, 13, -1.8);
            drawPalm(6800, 550, 13, 2.1);
            drawPalm(7050, 550, 11, -0.9);
            
            drawPlant1(7350, 550, 1);
            drawPalm(7200, 600, 10, 1.8);
            drawPlant4(7500, 550, 1.1);
            drawPlant5(7600, 550, 1);
            
            drawPlant6(7750, 570, 1);
            drawPlant6(7800, 570, -0.7);
            drawPlant6(7850, 570, 0.9);
            drawPlant6(7900, 570, -0.8);
            drawPlant6(7950, 570, 1.1);
            drawPlant6(8000, 570, -0.9);
            drawPlant6(8050, 570, 0.8);
            drawPlant6(8150, 570, 1); // <--
            drawPlant6(8100, 570, -0.7); // <--
            drawPlant6(8200, 570, -0.8);
            drawPlant6(8350, 570, -1.1); // <--
            drawPlant6(8300, 570, 0.9); // <--
            drawPlant6(8400, 570, 0.8);
            
            drawPlant1(8550, 570, -1);
            
            drawPalm(8450, 1250, 13, 1.2);
            drawPalm(9450, 1250, 15, -1.4);
            
            drawPlant2(8500, 1225, 1.3);
            drawPlant5(8600, 1250, -1.1);
            drawPlant4(8900, 1250, -1);
            drawPlant1(8800, 1250, 1);
            drawPlant3(8700, 1250, 2);
            drawPlant5(9000, 1250, 0.9);
            drawPlant3(9100, 1250, 1.9);
            drawPlant2(9200, 1230, 1.1);
            drawPlant6(9300, 1280, 1);
            drawPlant4(9400, 1250, 0.9);
            
            drawPillar(9450, 350, 300);
            drawPalm(9350, 450, 15, -1.5);
            drawPalm(9500, 450, 17, 0.9);
            drawPalm(9800, 450, 18, -1.7);
            drawPalm(9900, 450, 16, 1.5);
            
            drawPlant1(9900, 530, 1.2);
            drawPalm(10100, 550, 12, 1.5);
            
            l1.draw();
            l4.draw();
            
            p1.draw();
            p10.draw();
            
            bg2.draw();
            bg3.draw();
            // bg4.draw();
            bg6.draw();
            
            drawPalm(15150, 600, 11, -1.8);
            drawPalm(15250, 650, 14, 2.0);
            drawPalm(15050, 650, 10, -2.6);
        };
    };
}

// assign names to levels
(function(){
    for(var i = 0; i < levels.length; i++){
        levels[i].name = names[i];
    }
})();
// }

// for save code encoding {
// converts decimal numbers to base-36 and vice versa
var base36 = function(num){
    var chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    
    if(typeof num === "number"){
        if(num === 0){
            return "0";
        }
        
        var power = floor(log(num)/log(36));
        
        var string = "";
        for(var i = power; i >= 0; i--){
            string += chars[(num-(num%pow(36, i)))/pow(36, i)];
            
            num -= num-(num%pow(36, i));
        }
        
        return string;
    }
    
    else if(typeof num === "string"){
        var ans = 0;
        
        for(var i = 0; i < num.length; i++){
            ans += chars.indexOf(num[i])*pow(36, num.length-i-1);
        }
        
        return ans;
    }
};

// adds two base-36 numbers together
var add36 = function(num1, num2, dgt){
    var num1 = base36(num1);
    var num2 = base36(num2);
    
    num1 += num2;
    
    if(!dgt){num1 %= 36;}
    
    return base36(num1);
};

// subracts one base-36 number from another
var subtract36 = function(num1, num2, dgt){
    if(num2 === num1){return 0;}
    
    var num1 = base36(num1);
    var num2 = base36(num2);
    
    if(!dgt){num1 += 36;}
    
    num1 -= num2;
    
    if(!dgt){num1 %= 36;}
    
    return base36(num1);
};

getSaveCode = function(){
    // get a random 6-digit code in base 36
    var code = base36(floor(random(pow(36, 5), pow(36, 6))));
    
    // an empty string
    var string1 = "";
    
    // levels 0-16 locked and/or completed
    for(var i = 0; i < levels.length; i++){
        if(levels[i].locked){
            string1 += "1";
        }
        
        else{
            string1 += "0";
        }
        
        if(levels[i].completed){
            string1 += "1";
        }
        
        else{
            string1 += "0";
        }
    }
    
    // runes collected
    for(var i = 0; i < runes.length; i++){
        if(runes[i].found){
            string1 += "1";
        }
        
        else{
            string1 += "0";
        }
    }
    
    // tutorial finished, boomerang unlocked, crown found
    string1 += base36(tIndex);
    string1 += (player.boomerang.locked ? "0" : "1");
    string1 += (crown.found ? "1" : "0");
    
    // quantities of items purchased
    for(var i = 0; i < items.length; i++){
        var item = items[i];
        
        string1 += "|";
        string1 += base36(item.qty);
    }
    
    // player's gold
    string1 += "|";
    string1 += base36(player.$);
    
    // two more empty strings
    var string2 = "", string3;
    
    string2 += code;
    
    // Loop through string1, adding the encoded version of each character in it to string2.
    for(var i = 0; i < string1.length; i++){
        var char = string1[i];
        
        if(char === "|"){
            string3 = string1.slice(i+1, string1.length).split("|");
            break;
        }
        
        string2 += add36(char, code[i%code.length]);
    }
    
    // Loop through string3, adding the encoded version of each character in it to string2.
    for(var i = 0; i < string3.length; i++){
        string2 += "|";
        string2 += add36(string3[i], code[i%code.length], true);
    }
    
    
    // Submit coded string.
    return string2;
};
// }

// for save code decoding {
var decode = (function(){
    // ignore all this if there is no save code
    if(!saveCode){
        return false;
    }
    
    // separate the code from the actual data
    var code = saveCode.slice(0, 6);
    var data = saveCode.slice(6, saveCode.length);
    
    var string1 = "", string2;
    
    for(var i = 0; i < data.length; i++){
        var char = data[i];
        
        if(char === "|"){
            string2 = data.slice(i+1, data.length).split("|");
            break;
        }
        
        string1 += base36(subtract36(char, code[i%code.length]));
    }
    
    for(var i = 0; i < string2.length; i++){
        var char = string2[i];
        
        string1 += "|";
        string1 += base36(subtract36(char, code[i%code.length], true));
    }
    
    return string1;
})();
// }

// for save code executing {
/*
    "
    chars 0-5: key string
    chars 6-37: levels 0-16 locked and/or completed
    chars 38-48: runes collected
    chars 49-51: tutorial finished, boomerang unlocked, autoSave on
    chars 52-54: quantities of items purchased
    chars 55-end: player's gold
    "
*/ 

(function(){
    // how many levels the user has completed
    var levelsCompleted = 0;
    
    // how many levels the user has completed based on the save code
    var scLevelsCompleted = 0;
    
    if(saveCode){
        for(var i = 0; i < levels.length; i++){
            if(levels[i].completed){
                levelsCompleted++;
            }
        }
        
        for(var i = 0; i <= 30; i += 2){
            if(decode[i+1] === "1"){
                scLevelsCompleted++;
            }
        }
    }
    
    if(saveCode && scLevelsCompleted >= levelsCompleted){
        var stringToNumber = function(string){
            var num = 0;
            for(var i = string.length-1; i >= 0; i--){
                num += (string.charCodeAt(i)-48)*pow(10, string.length-1-i);
            }
            
            return num;
        };
        
        for(var i = 0; i <= 30; i += 2){
            levels[i/2].locked = (decode[i] !== "0");
            levels[i/2].completed = (decode[i+1] === "1");
            
            if(i > 0){
                pathPos[i/2-1][1] = (decode[i] === "0" ? 1 : 0);
            }
        }
        
        for(var i = 32; i <= 42; i++){
            runes[i-32].found = (decode[i] === "1");
        }
        
        tIndex = base36(decode[43]);
        player.boomerang.locked = (decode[44] !== "1");
        crown.found = (decode[45] === "1");
        
        for(var i = 0; i < 3; i++){
            items[i].qty = stringToNumber(decode.slice(47, decode.length).split("|")[i]);
        }
        
        player.$ = stringToNumber(decode.split("|")[decode.split("|").length-1]);
    }
})();
// }

// level buttons {
var buttons = [];

var LevelButton = function(x, y, i){
    this.x = x;
    this.y = y;
    this.i = i;
    
    this.sparks = [];
    
    this.drawSpark = function(x, y, r, s){
        pushMatrix();
        translate(x, y);
        rotate(r);
        scale(s);
        
        noStroke();
        fill(255, 255, 150);
        beginShape();
        
        vertex(0, -10);
        bezierVertex(0, 0, 0, 0, 10, 0);
        bezierVertex(0, 0, 0, 0, 0, 10);
        bezierVertex(0, 0, 0, 0, -10, 0);
        bezierVertex(0, 0, 0, 0, 0, -10);
        
        endShape();
        
        popMatrix();
    };
};
LevelButton.prototype.draw = function(){
    noStroke();
    if(this.i > 0 && pathPos[this.i-1][1] !== 1){
        fill(120);
    }
    
    else if(levels[this.i].completed){
        fill(0, 72, 255);
    }
    
    else{
        fill(200, 0, 0);
    }
    
    arc(this.x, this.y-1, 20, 8, 0, 180);
    arc(this.x, this.y-1, 20, 10, 180, 360);
    
    fill(255, 100);
    ellipse(this.x+4, this.y-3, 6, 3);
    
    if((this.i === 0 || pathPos[this.i-1][1] === 1) && !levels[this.i].completed){
        if(this.sparks.length < 3){
            this.sparks.push({
                x: round(random(-10, 10)),
                y: round(random(-8, 4)),
                
                r: round(random(0, 90)),
                
                s: 0,
                
                rSpeed: round(random(-5, 5)),
                sSpeed: random(0.01, 0.20)
            });
        }
        
        for(var i = 0; i < this.sparks.length; i++){
            var spark = this.sparks[i];
            
            spark.s += spark.sSpeed;
            if(spark.s >= 1){
                spark.sSpeed *= -1;
            }
            
            spark.r += spark.rSpeed;
            
            if(spark.s <= 0){
                spark.x = round(random(-10, 10));
                spark.y = round(random(-8, 4));
                
                spark.r = round(random(0, 90));
                
                spark.s = 0;
                
                spark.rSpeed = round(random(-5, 5));
                spark.sSpeed = random(0.05, 0.15);
            }
            
            this.drawSpark(this.x+spark.x, this.y+spark.y, spark.r, spark.s);
        }
    }
};
LevelButton.prototype.update = function(){
    if((this.i === 0 || pathPos[this.i-1][1] === 1) && dist(this.x, this.y, mouseX, mouseY) < 15){
        cursor(HAND);
        
        var t = this;
        
        mouseClicked = function(){
            player.curLevel = t.i;
            
            levels[t.i].init();
            
            gameImg = get();
            scene = "Inv";
            
            btn10.c = 0;
            btn13.c = 0;
        };
    }
};
LevelButton.prototype.display = function(){
    this.update();
    this.draw();
};

(function(){
    var pos = [150, 80, 100, 150, 170, 210, 90, 250, 200, 300, 120, 350, 280, 250, 340, 330, 330, 170, 280, 90, 410, 120, 460, 40, 510, 150, 460, 230, 520, 300, 450, 350];
    
    for(var i = 0; i < pos.length/2; i++){
        buttons.push(newObj(LevelButton, pos[i*2], pos[i*2+1], i));
    }
})();
// }

// displays the current scene
var drawScene = function(){
    switch(scene){
        case "Load":{
            // transparent background
            background(0, 0);
            
            // load jungleImgs (mostly plants)
            if(loadIndex < jungleImgs.length){
                var img = jungleImgs[loadIndex];
                
                pushMatrix();
                scale(2);
                translate(img.x, img.y);
                img.draw();
                popMatrix();
                
                var capture = get(0, 0, img.w*2, img.h*2);
                
                loadFuncs[loadIndex](capture, img.x, img.y, img.w, img.h);
            }
            
            // load background for cave levels
            else if(loadIndex < jungleImgs.length+1){
                caveBlock(0, 0, width, height);
                
                var capture = get(0, 0, 600, 500);
                
                loadFuncs[loadIndex](capture);
            }
            
            // load templeImgs
            else if(loadIndex < jungleImgs.length+templeImgs.length+1){
                var img = templeImgs[loadIndex-jungleImgs.length-1];
                
                pushMatrix();
                scale(2);
                translate(img.x, img.y);
                img.draw();
                popMatrix();
                
                var capture = get(0, 0, img.w*2, img.h*2);
                
                loadFuncs[loadIndex](capture, img.x, img.y, img.w, img.h);
            }
            
            // load runeImgs (rune stones)
            else if(loadIndex < jungleImgs.length+templeImgs.length+runeImgs.length+1){
                
                runeImgs[loadIndex-jungleImgs.length-templeImgs.length-1]();
                
                var capture = get(0, 0, 40, 40);
                
                loadFuncs[loadIndex](capture);
            }
            
            // load fancy text for the menu
            else if(loadIndex < jungleImgs.length+templeImgs.length+runeImgs.length+7){
                var idx = loadIndex-(jungleImgs.length+templeImgs.length+runeImgs.length+1);
                
                noStroke();
                fill(204, 118, 53);
                fill(199, 125, 40);
                rect(0, 160, 600, 150);
                
                for(var i = 0; i < idx; i++){
                    image(noises[i], i*100, 160);
                }
                
                for(var i = idx*100; i < idx*100+100; i++){
                    for(var j = 0; j < 150; j++){
                        var n = noise(i/100, j/100);
                        
                        stroke(lerpColor(color(128, 93, 51), color(0), n));
                        point(i, j+160);
                    }
                }
                
                noises[idx] = get(idx*100, 160, 100, 150);
                
                if(idx === 5){
                    arthorImg();
                    
                    var img1 = get(0, 0, 600, 150);
                    var img2 = get(0, 160, 600, 150);
                    img2.mask(img1);
                    
                    image(img2, 0, 320);
                    
                    var capture = get(0, 320, 600, 150);
                    
                    loadFuncs[loadIndex](capture);
                }
            }
            
            // load background for menu
            else if(loadIndex < jungleImgs.length+templeImgs.length+runeImgs.length+8){
                menuImg();
                
                var capture = get();
                
                loadFuncs[loadIndex](capture);
            }
            
            // load background for map
            else if(loadIndex < jungleImgs.length+templeImgs.length+runeImgs.length+9){
                mapImg();
                
                var capture = get();
                
                loadFuncs[loadIndex](capture);
            }
            
            // load tomb
            else if(loadIndex < jungleImgs.length+templeImgs.length+runeImgs.length+10){
                tombImg();
                
                var capture = get(0, 0, 380, 150);
                
                loadFuncs[loadIndex](capture);
            }
            
            // load blank photo
            else if(loadIndex < jungleImgs.length+templeImgs.length+runeImgs.length+11){
                blankPhoto();
                
                var capture = get();
                
                loadFuncs[loadIndex](capture);
            }
            
            // load the thumbnail image and start transition
            else{
                thumbnailImg();
                
                var capture = get();
                
                loadFuncs[loadFuncs.length-1](capture);
                
                trans.active = true;
                trans.nxt = "Menu"; /****************/
                
                loaded = true;
            }
            
            // increment the image index
            if(!loaded){
                loadIndex++;
            }
            
            // draw the background and text
            background(50);
            
            var string = "Loading: "+round(100*loadIndex/(jungleImgs.length+templeImgs.length+runeImgs.length+11))+"%";
            
            var txtWidth = myText(string, width/2, height/2, 20, color(0, 0.5));
            
            myText(string, width/2-txtWidth/2, height/2-10, 20, 255);
            
            noStroke();
            fill(50, 120, 0);
            rect(width/2-150, height/2+10, round(300*loadIndex/(jungleImgs.length+templeImgs.length+runeImgs.length+11)), 20, 10);
            
            fill(0, 30);
            for(var i = 0; i < round(300*loadIndex/(jungleImgs.length+templeImgs.length+runeImgs.length+11))-5; i += 10){
                rect(width/2-150+i+frameCount%10, height/2+10, 5, 20);
            }
            
            noFill();
            strokeWeight(3);
            stroke(255);
            
            rect(width/2-150, height/2+10, 300, 20, 10);
            
            strokeWeight(1);
            noStroke();
        }break;
        
        case "Menu":{
            if(released === 83){
                println("Copy the save string below and past it between the quotation marks on line 18:");
                println(getSaveCode());
            }
            
            // shake
            pushMatrix();
            translate(0, anim.shake);
            
            // draw the background
            background(255);
            menu();
            
            // draw the cool text
            arthor(300, anim.arthor);
            
            // draw the buttons
            btn1.display();
            btn2.display();
            
            // shake
            if(anim.arthor < 300){
                anim.arthorSpeed += 2;
                anim.arthor += anim.arthorSpeed;
                
                if(anim.arthor >= 300){
                    anim.shakeSpeed = 20;
                }
            }
            
            else{
                anim.arthor = 300;
            }
            
            if(anim.shakeSpeed !== 0){
                if(anim.shake === 0){
                    anim.shake = anim.shakeSpeed;
                }
                
                else{
                    anim.shake = 0;
                    anim.shakeSpeed = -anim.shakeSpeed+4*anim.shakeSpeed/abs(anim.shakeSpeed);
                }
            }
            
            // draw the bird
            anim.bird.display(anim.arthor === 300);
            
            // draw the vines
            strokeWeight(5);
            stroke(115, 84, 0);
            noFill();
            
            ellipse(-40, -40, 400, 250);
            ellipse(300, -60, 350, 180);
            ellipse(580, -40, 450, 210);
            
            // more text
            myText("The  Lost  Realm  of", 92.5, constrain(anim.arthor+1200, -Infinity, 80), 25, 0);
            
            popMatrix();
            
            // start Carl's intro from the beginning
            if(anim.infoIndex){
                anim.infoIndex = 0;
            }
            
            // test scene
            if(released === ENTER){
                trans.active = true;
                trans.nxt = "Test";
                
                player.x = 150;
                player.y = 250;
                
                levels[player.curLevel].x = 300;
                levels[player.curLevel].y = 250;
                levels[player.curLevel].distX = 0;
                
                anim.boss = newObj(Ape, 500, 0);
            }
        }break;
        
        case "Inst":{
            // draw the background
            background(40);
            
            // draw the player
            /*
            player.x = 300;
            player.y = 180;
            
            player.top = "stand";
            player.bottom = "stand";
            
            player.down = false;
            
            if(trans.size === 255){
                player.update();
            }
            
            player.draw();
            //*/
            
            // Carl's introduction
            switch(anim.infoIndex){
                case 0:
                    carlImg1();
                    
                    myText("\"Hi! My name's Carl, and I'm an explorer who enjoys\nnothing more than discovering ancient civilizations\nfrom hundreds of years ago. I've heard about the\nruins of the ancient realm of Arthor lost somewhere\ndeep in the jungle, and I was wondering if you would\nlike to join me on my next adventure, rediscovering\nthe treasures that have been lost in the past.''", 50, 250, 12, 255);
                break;
                
                case 1:
                    carlImg2();
                    
                    myText("\"According to legend, the last king of Arthor died\nwithout an heir. When rich nobles of the kingdom\ntried to take the throne instead, they discovered\nthat the crown, the symbol of the kingship, had\ndisappeared. Thinking that it might have been\nburied with the dead king, the nobles broke into\nthe king's tomb, only to find that he wasn't there.''", 50, 250, 12, 255);
                break;
                
                case 2:
                    carlImg3();
                    
                    myText("\"To this day, no one knows where the king was\nburied. The nobles were not able to win the people's\nallegiance without the crown, and the kingdom\nfell apart. But I think that together we could\nsucceed where everyone else has failed, and find\nthe king's tomb. And who knows, maybe the lost\ncrown is buried there with him. Are you up\nfor the challenge?''", 50, 250, 12, 255);
                break;
            }
            
            if(released === RIGHT && anim.infoIndex < 2){
                anim.infoIndex++;
            }
            
            else if(released === LEFT && anim.infoIndex > 0){
                anim.infoIndex--;
            }
            
            // buttons
            if(anim.infoIndex > 0){
                btn14.display();
            }
            
            if(anim.infoIndex < 2){
                btn15.display();
                btn4.c = btn15.c;
            }
            
            else{
                btn4.display();
                btn15.c = btn4.c;
            }
        }break;
        
        case "Store":{
            // draw the background
            background(212, 208, 127);
            
            menu();
            
            fill(0, 20);
            rect(0, 0, width, height);
            
            // draw the items
            var onClick;
            for(var i = 0; i < items.length; i++){
                var item = items[i];
                
                item.icon(150+150*i, 180);
                
                var tw = myText(item.name, 150+150*i, 230, 10, color(0, 1))/2;
                myText(item.name, 150+150*i-tw, 230, 10, 0);
                
                tw = myText("$"+item.cost, 150+150*i, 245, 10, color(0, 1))/2;
                myText("$"+item.cost, 150+150*i-tw, 245, 10, 0);
                
                if(mouseX > 80+150*i && mouseX < 220+150*i && mouseY > 130 && mouseY < 280){
                    cursor(HAND);
                    
                    noStroke();
                    fill(0, 50);
                    rect(80+i*150, 130, 140, 150, 10);
                    
                    onClick = item;
                    
                    tw = myText(item.desc, 300, 350, 10, color(0, 1))/2;
                    myText(item.desc, 300-tw, 350, 10, 0);
                }
            }
            
            // clicking on the items
            if(onClick){
                mouseClicked = function(){
                    if(player.$ >= onClick.cost){
                        onClick.qty++;
                        player.$ -= onClick.cost;
                    }
                    
                    else{
                        anim.moneyFlash = 36;
                    }
                };
            }
            
            // draw inventory
            noStroke();
            fill(173, 98, 0);
            quad(195, 390, 405, 390, 415, 425, 185, 425);
            quad(195, 460, 405, 460, 415, 425, 185, 425);
            
            for(var i = 0; i < 35; i++){
                stroke(0, i*3);
                line(185+i*10/35, 425+i, 414-i*10/35, 425+i);
            }
            
            noStroke();
            
            for(var i = 0; i < items.length; i++){
                var item = items[i];
                
                noStroke();
                
                if(item.qty > 0){
                    fill(220);
                }
                
                else{
                    fill(105, 51, 0);
                }
                
                rect(205+i*70, 400, 50, 50, 10);
                
                if(item.qty > 0){
                    item.icon(230+i*70, 425, false, 0, false);
                    
                    if(item.qty > 1){
                        myText(item.qty+"", 245+i*70-(item.qty > 9 ? 10 : 0), 445, 10, 0);
                    }
                }
            }
            
            // back button
            btn8.display();
            
            // display coins
            fill(173, 98, 0);
            quad(360, 40, 370, 20, 530, 20, 540, 40);
            quad(360, 40, 370, 60, 530, 60, 540, 40);
            
            for(var i = 0; i < 20; i++){
                stroke(0, i*5);
                line(360+i/2, i+40, 540-i/2, i+40);
            }
            
            var tw = myText("  : "+player.$, 450, 47.5, 15, color(0, 1))/2;
            myText("  : "+player.$, 450-tw, 47.5, 15, anim.moneyFlash%12 < 6 ? 0 : color(255, 20, 20));
            
            pushMatrix();
            translate(442-tw, -35);
            
            strokeWeight(3);
            stroke(189, 158, 0);
            noFill();
            ellipse(15, 75, 17, 17);
            quad(7, 75, 15, 67, 23, 75, 15, 84);
            
            strokeWeight(1);
            stroke(150, 125, 2);
            quad(9, 75, 15, 69, 21, 75, 15, 81);
            
            strokeWeight(3);
            ellipse(15, 75, 22, 22);
            
            strokeWeight(1);
            
            popMatrix();
            
            // flashy text when you try to buy something but don't have enough money
            if(anim.moneyFlash > 0){
                anim.moneyFlash--;
            }
        }break;
        
        case "Map":{
            if(released === 83){
                println("Copy the save string below and past it between the quotation marks on line 18:");
                println(getSaveCode());
            }
            
            // draw the background
            background(212, 208, 127);
            
            // draw the coastline {
            var coastline = function(x, y){
                pushMatrix();
                translate(x, y);
                
                beginShape();
                
                vertex(230, 340);
                bezierVertex(240, 350, 320, 380, 410, 380);
                bezierVertex(420, 390, 510, 420, 600, 420);
                
                vertex(600, 500);
                vertex(0, 500);
                vertex(0, 420);
                
                bezierVertex(180, 420, 220, 360, 230, 340);
                
                endShape();
                
                popMatrix();
            };
            
            strokeWeight(10);
            
            for(var i = 0; i < 40; i += 2){
                stroke(0, 160, 0, i*6);
                fill(0, 160, 0, i*6);
                coastline(0, i-15);
            }
            
            stroke(0, 145, 255);
            fill(0, 145, 255);
            coastline(0, 7);
            strokeWeight(1);
            // }
            
            // draw the river {
            strokeWeight(10);
            stroke(0, 145, 255);
            noFill();
            
            beginShape();
            vertex(280, 0);
            bezierVertex(280, 10, 292, 20, 290, 30);
            bezierVertex(290, 40, 280, 60, 265, 65);
            
            endShape();
            
            beginShape();
            
            vertex(260, 90);
            bezierVertex(230, 100, 220, 120, 220, 130);
            bezierVertex(220, 150, 240, 170, 240, 190);
            bezierVertex(240, 220, 215, 240, 215, 270);
            bezierVertex(215, 300, 230, 320, 230, 345);
            
            endShape();
            
            strokeWeight(1);
            
            // waterfall
            noStroke();
            fill(0, 145, 255);
            beginShape();
            
            vertex(261, 62);
            bezierVertex(255, 65, 255, 70, 254+sin(frameCount*10), 90);
            vertex(264+sin(frameCount*10), 92);
            bezierVertex(265, 72, 265, 67, 271, 64);
            
            endShape();
            
            if(anim.falls.foam.length < 20){
                anim.falls.foam.push({
                    x: round(random(-6, 4)),
                    y: 0,
                    s: 0,
                    t: 255,
                    
                    speed: {
                        x: random(-0.2, 0.2),
                        y: random(0.1, 0.5)
                    }
                });
            }
            
            for(var i = 0; i < anim.falls.foam.length; i++){
                var foam = anim.falls.foam[i];
                
                foam.x += foam.speed.x;
                foam.y -= foam.speed.y;
                
                foam.s += 0.2;
                foam.t -= 15;
                
                fill(255, foam.t);
                ellipse(260+foam.x, 91+foam.y, foam.s, foam.s);
                
                if(foam.t <= 0){
                    foam.x = round(random(-6, 4));
                    foam.y = 0;
                    
                    foam.s = 0;
                    foam.t = 255;
                }
            }
            
            if(anim.falls.waves.length < 5 && frameCount%2 === 0){
                anim.falls.waves.push({
                    x: random(-5, 4),
                    y: -20,
                    
                    speed: 1
                });
            }
            
            stroke(255, 50);
            for(var i = 0; i < anim.falls.waves.length; i++){
                var wave = anim.falls.waves[i];
                
                wave.speed += 0.2;
                wave.y += wave.speed;
                
                if(wave.y >= -3){
                    wave.x = random(-5, 4);
                    wave.y = -20;
                    wave.speed = 0;
                }
                
                line(260+wave.x, 91+wave.y, 260+wave.x, 94+wave.y);
            }
            
            // }
            
            // draw the paths
            for(var i = 0; i < pathPos.length; i++){
                if(levels[i+1].locked){
                    continue;
                }
                
                if(pathPos[i][1] < 1){
                    strokeWeight(5);
                    stroke(168, 121, 61);
                    bez(0, pathPos[i][1], pathPos[i][0]);
                    
                    strokeWeight(2.5);
                    stroke(191, 173, 100);
                    bez(0, pathPos[i][1], pathPos[i][0]);
                    
                    if(!trans.active){
                        pathPos[i][1] += 0.02;
                    }
                }
                
                else if(pathPos[i][1] >= 1){
                    noFill();
                    
                    strokeWeight(6);
                    stroke(168, 121, 61);
                    bezier(
                        pathPos[i][0][0], pathPos[i][0][1],
                        pathPos[i][0][2], pathPos[i][0][3],
                        pathPos[i][0][4], pathPos[i][0][5],
                        pathPos[i][0][6], pathPos[i][0][7]
                    );
                    
                    strokeWeight(3);
                    stroke(191, 173, 100);
                    bezier(
                        pathPos[i][0][0], pathPos[i][0][1],
                        pathPos[i][0][2], pathPos[i][0][3],
                        pathPos[i][0][4], pathPos[i][0][5],
                        pathPos[i][0][6], pathPos[i][0][7]
                    );
                }
                
                if(pathPos[i][1] > 1){
                    pathPos[i][1] = 1;
                }
                
                noStroke();
            }
            
            strokeWeight(1);
            
            // draw the buttons
            for(var i = 0; i < (levels[14].completed ? levels.length : 15); i++){
                buttons[i].display();
            }
            
            // draw the map
            drawMap();
            
            // back and store buttons
            btn16.display();
            btn3.display();
            btn17.display();
            
            // scene transition into the photo album
            if(released === ENTER){
                trans.active = true;
                trans.nxt = "Album";
            }
            
            // stops a couple of buttons from being weird
            btn7.c = 0;
            btn12.c = 0;
            
            // reset item attributes
            freeze.uses = 3;
            heartBoost.filled = true;
            
            // reset album animation variables
            anim.albumT = 60;
            anim.albumTimer = 90;
        }break;
        
        case "Inv":{
            // draw the background
            image(gameImg, 0, 0);
            
            noStroke();
            fill(0, 120);
            rect(0, 0, width, height);
            
            // clicking on the background returns the user to the map
            mouseClicked = function(){
                scene = "Map";
                inventX = 0;
                inventS = 0;
                
                if(player.item){
                    player.item.qty++;
                    player.item = null;
                }
            };
            
            // level name
            var tw = myText("Level "+(player.curLevel+1)+" - "+names[player.curLevel], 300, 57.5, 15, color(0, 1))/2;
            
            noStroke();
            fill(173, 98, 0);
            quad(300-tw-20, 50, 300-tw-10, 30, 300+tw+10, 30, 300+tw+20, 50);
            quad(300-tw-20, 50, 300-tw-10, 70, 300+tw+10, 70, 300+tw+20, 50);
            
            for(var i = 0; i < 20; i++){
                stroke(0, i*5);
                line(300-tw-20+i/2, 50+i, 300+tw+20-i/2, 50+i);
            }
            
            myText("Level "+(player.curLevel+1)+" - "+names[player.curLevel], 300-tw, 57.5, 15, 0);
            
            // update button positions
            btn10.x = 300+inventX;
            btn11.x = 300+inventX;
            btn12.x = 300+inventX;
            btn13.x = 930+inventX;
            
            if(player.curLevel === 15 && allRunesFound()){
                btn10.y = 220;
                btn11.y = 290;
                btn12.y = 360;
            }
            
            else{
                btn10.y = 180;
                btn11.y = 250;
                btn12.y = 320;
            }
            
            // draw the buttons
            btn12.display();
            
            if(player.curLevel !== 15 || allRunesFound()){
                btn10.display();
                btn11.display();
                btn13.display();
            }
            
            // if this is the hidden level, draw the runes
            if(player.curLevel === 15){
                noStroke();
                fill(173, 98, 0);
                quad(inventX+50, 140, inventX+60, 110, inventX+540, 110, inventX+550, 140);
                quad(inventX+50, 140, inventX+60, 170, inventX+540, 170, inventX+550, 140);
                
                for(var i = 0; i < 30; i++){
                    stroke(0, i*5);
                    line(inventX+50+i/3, 140+i, inventX+550-i/3, 140+i);
                }
                
                noStroke();
                for(var i = 0; i < runes.length; i++){
                    var x = inventX+60+i*40+(i > 4 ? 40 : 0);
                    
                    fill(105, 51, 0);
                    beginShape();
                    
                    vertex(x, 125);
                    vertex(x, 153);
                    vertex(x+5, 155);
                    vertex(x+10, 160);
                    vertex(x+30, 160);
                    vertex(x+35, 155);
                    vertex(x+35, 145);
                    vertex(x+40, 140);
                    vertex(x+40, 125);
                    vertex(x+35, 120);
                    vertex(x+5, 120);
                    
                    endShape(CLOSE);
                    
                    if(runes[i].found){
                        runes[i].image(x, 120);
                    }
                }
                
                fill(0);
                ellipse(inventX+280, 140, 6, 6);
            }
            
            // inventory section
            pushMatrix();
            translate(630+inventX, 0);
            
            noStroke();
            fill(173, 98, 0);
            quad(265, 110, 335, 110, 345, 145, 255, 145);
            quad(265, 180, 335, 180, 345, 145, 255, 145);
            quad(195, 210, 405, 210, 415, 245, 185, 245);
            quad(195, 280, 405, 280, 415, 245, 185, 245);
            
            for(var i = 0; i < 35; i++){
                stroke(0, i*3);
                line(255+i*10/35, 145+i, 345-i*10/35, 145+i);
                line(185+i*10/35, 245+i, 414-i*10/35, 245+i);
            }
            
            // draw items
            var onClick;
            for(var i = 0; i < items.length; i++){
                var item = items[i];
                
                noStroke();
                
                if(item.qty > 0){
                    fill(220);
                }
                
                else{
                    fill(105, 51, 0);
                }
                
                rect(205+i*70, 220, 50, 50, 10);
                
                if(item.qty > 0){
                    item.icon(230+i*70, 245, false, 0, false);
                    
                    if(item.qty > 1){
                        myText(item.qty+"", 245+i*70-(item.qty > 9 ? 10 : 0), 265, 10, 0);
                    }
                }
                
                if(inventX === -630 && mouseX > 205+i*70 && mouseX < 255+i*70 && mouseY > 220 && mouseY < 270 && item.qty > 0){
                    cursor(HAND);
                    onClick = item;
                }
            }
            
            // clicking on items
            if(onClick){
                mouseClicked = function(){
                    if(player.item === onClick){
                        player.item = null;
                        onClick.qty++;
                    }
                    
                    else{
                        if(player.item){
                            player.item.qty++;
                        }
                        
                        player.item = onClick;
                        onClick.qty--;
                    }
                };
            }
            
            // removing an item
            noStroke();
            if(player.item){
                fill(220);
            }
            
            else{
                fill(105, 51, 0);
            }
            
            rect(275, 120, 50, 50, 10);
            
            if(player.item){
                player.item.icon(300, 145, false, 0, false);
            }
            
            if(inventX === -630 && mouseX > 275 && mouseX < 325 && mouseY > 120 && mouseY < 170 && player.item){
                cursor(HAND);
                mouseClicked = function(){
                    player.item.qty++;
                    player.item = null;
                };
            }
            
            popMatrix();
            
            // transitions into and out of inventory
            if(inventX > -630 && inventS < 0){
                inventX += inventS;
                inventS--;
            }
            
            else if(inventX < 0 && inventS > 0){
                inventX += inventS;
                inventS++;
            }
            
            if(inventX !== 0 && this.inventX !== -630){
                mouseClicked = function(){};
            }
            
        }break;
        
        case "Game":{
            // render the level
            levels[player.curLevel].render();
            
            // draw the pause button
            btn5.display();
        }break;
        
        case "Pause":{
            // draw the background
            image(gameImg, 0, 0);
            
            noStroke();
            fill(0, 80);
            rect(0, 0, width, height);
            
            // draw the buttons
            btn6.display();
            btn7.display();
        }break;
        
        case "Album":{
            mouseMoved = function(){
                anim.albumTimer = 90;
            };
            
            if(anim.albumTimer > 0){
                anim.albumTimer--;
                
                if(anim.albumT < 60){
                    anim.albumT += 10;
                }
            }
            
            else{
                if(anim.albumT > 0){
                    anim.albumT -= 10;
                }
            }
            
            noStroke();
            
            // the photo
            var photo = photos[photoLevel][photoIndex] || blankImg;
            
            image(photo, 0, 0);
            
            // level name
            var string = "Level "+(photoLevel+1)+" - "+(levels[photoLevel].locked ? "???" : names[photoLevel]);
            var tw = myText(string, 300, 47.5, 15, color(0, 1))/2;
            
            noStroke();
            fill(173, 98, 0);
            quad(300-tw-20, -20+anim.albumT, 300-tw-10, -40+anim.albumT, 300+tw+10, -40+anim.albumT, 300+tw+20, -20+anim.albumT);
            quad(300-tw-20, -20+anim.albumT, 300-tw-10, anim.albumT, 300+tw+10, anim.albumT, 300+tw+20, -20+anim.albumT);
            
            for(var i = 0; i < 20; i++){
                stroke(0, i*5);
                line(300-tw-20+i/2, -20+anim.albumT+i, 300+tw+20-i/2, -20+anim.albumT+i);
            }
            
            myText(string, 300-tw, -12.5+anim.albumT, 15, 0);
            
            noStroke();
            
            // previous and next buttons
            if(photoLevel > 0 || photoIndex > 0){
                // previous button
                if(mouseX > 25 && mouseX < 50 && mouseY > 275-mouseX && mouseY < 225+mouseX){
                    fill(255, 180*anim.albumT/60);
                    
                    if(anim.albumT){
                        cursor(HAND);
                        
                        mouseClicked = function(){
                            anim.albumTimer = 90;
                            
                            if(photoIndex > 0){
                                photoIndex--;
                            }
                            
                            else{
                                photoLevel--;
                                photoIndex = constrain(photos[photoLevel].length-1, 0, Infinity);
                            }
                        };
                    }
                }
                
                else{
                    fill(255, 100*anim.albumT/60);
                }
                
                triangle(25, 250, 50, 225, 50, 275);
            }
            
            // next button
            if(photoLevel < photos.length-1 || photoIndex < photos[photoLevel].length-1){
                if(mouseX > 550 && mouseX < 575 && mouseY > -325+mouseX && mouseY < 825-mouseX){
                    fill(255, 180*anim.albumT/60);
                    
                    if(anim.albumT){
                        cursor(HAND);
                        
                        mouseClicked = function(){
                            anim.albumTimer = 90;
                            
                            if(photoIndex < photos[photoLevel].length-1){
                                photoIndex++;
                            }
                            
                            else{
                                photoLevel++;
                                photoIndex = 0;
                            }
                        };
                    }
                }
                
                else{
                    fill(255, 100*anim.albumT/60);
                }
                
                triangle(575, 250, 550, 225, 550, 275);
            }
            
            // deleting an unwanted photo
            if(released === BACKSPACE && keys[SHIFT]){
                var keep1 = photos[photoLevel].slice(0, photoIndex);
                var keep2 = photos[photoLevel].slice(photoIndex+1, photos[photoLevel].length);
                
                photos[photoLevel] = keep1.concat(keep2);
            }
            
            // back to map
            if(released === ENTER){
                trans.active = true;
                trans.nxt = "Map";
            }
            
            // back to more
            btn21.y = height+30-anim.albumT;
            btn21.display();
        }break;
        
        case "Thumb":{
            // I didn't end up using this scene, but if you want to see it then go the the main menu and type the word "thumbnail."
            
            // draw the background
            drawThumbnail();
            
            // draw the text
            pushMatrix();
            scale(1, 5/6);
            
            // myText("The  Lost  Realm  of", 92.5, 80, 25, 0);
            // arthor(300, 250);
            
            popMatrix();
        }break;
        
        case "More":{
            // background
            drawThumbnail();
            
            // make the background slightly less bright
            noStroke();
            fill(0, 100);
            rect(0, 0, width, height);
            
            // buttons
            btn18.display();
            // btn19.display();
            btn20.display();
            btn22.display();
            
            // reset album animation variables
            anim.albumT = 60;
            anim.albumTimer = 90;
            mouseMoved = function(){};
        }break;
        
        case "Sett":{
            // background
            caveSection();
            
            // make the background a bit darker
            noStroke();
            fill(0, 100);
            rect(0, 0, width, height);
            
            // set player coordinates to make sure the graphics are drawn properly
            player.x = player.y = 300;
            levels[player.curLevel].x = 300;
            levels[player.curLevel].y = 300;
            levels[player.curLevel].distX = 0;
            
            // draw the cogs and waterfall
            anim.w2.display();
            anim.w3.display();
            
            anim.w1.display();
            
            // draw the buttons
            btn23.display();
            btn23.m = "Tutorial: "+(tIndex < 6 ? "ON" : "OFF");
            
            btn24.display();
            
            btn25.display();
            btn25.m = "Delag: "+(delag ? "ON" : "OFF");
            
            btn26.display();
        }break;
        
        case "Crown":{
            drawThumbnail();
            
            noStroke();
            fill(0, 160);
            rect(0, 0, width, height);
            
            var tw = myText("Congratulations!", width/2, 200, 30, color(0, 1))/2;
            myText("Congratulations!", width/2-tw, 80, 30, 200);
            
            tw = myText("You have found the lost crown of Arthor!", width/2, 240, 15, color(0, 1))/2;
            myText("You have found the lost crown of Arthor!", width/2-tw, 120, 15, 200);
            
            pushMatrix();
            translate(width/2, 300);
            scale(1.5);
            
            crown.image.draw();
            
            popMatrix();
            
            btn27.display();
            
            takePhotos();
        }break;
        
        case "Test":{
            // if I want to test an image/unit
            background(255);
            
            
            myText("Boss Test", 200, 100, 30, 0);
            
            anim.boss.display();
            
            player.move();
            player.update();
            player.draw();
            
            if(player.y > height && player.py < height){
                player.y = height;
            }
            
            if(player.y === height){
                player.down = false;
            }
            
            player.showStats();
            
            if(released === ENTER || anim.boss.x > 800){
                trans.active = true;
                trans.nxt = "Menu";
            }
            
        }break;
    }
};

// for accessing the thumbnail
var thumbnail = "";
keyTyped = function(){
    if(scene === "Menu" || scene === "Thumb"){
        thumbnail += key.toString();
        
        var string1 = "thumbnail";
        var string2 = "secrettunnel";
        
        if(string1.indexOf(thumbnail) !== 0 && string2.indexOf(thumbnail) !== 0){
            thumbnail = "";
        }
        
        if(thumbnail === "thumbnail"){
            trans.active = true;
            trans.nxt = scene === "Menu" ? "Thumb" : "Menu";
            thumbnail = "";
        }
    }
};

// set the frame rate
frameRate(FPS);

// puts everything together
draw = function(){
    FPS = this.__frameRate;
    
    if(mouseClicked){mouseClicked = function(){};}
    if(mouseOut){mouseOut = function(){};}
    
    cursor(ARROW);
    
    drawScene();
    changeScene();
    
    if(pressed){
        pressed = false;
    }
    
    if(released){
        released = false;
    }
};

// set player coordinates to ensure drawing comes out properly during loading
(function(){
    player.x = player.y = 300;
    levels[player.curLevel].x = 300;
    levels[player.curLevel].y = 300;
    levels[player.curLevel].distX = 0;
})();

// makes images copiable
enableContextMenu();

