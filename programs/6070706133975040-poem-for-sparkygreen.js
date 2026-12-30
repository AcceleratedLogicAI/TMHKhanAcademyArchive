/**
    
    This is to (hopefully) make my friend SparkyGreen feel better.
    
    This is also my very first time writing poetry,
    so any feedback is welcome.
    
    @SparkyGreen
    There was more I wanted to add, but couldn't make it sound right. XP
    
**/

// Code {

// Makes the images aligned to the center of the image
imageMode(CENTER);
var showPoem = false;

/** Gradient Function **/
function gradient (x, y, w, h, clr) {
    /** This gradient function was made by Ace Rogers (@AmericanGuard) **/
    
    noStroke();
    rectMode(CORNER);
    for (var i = 0; i < h; i++) {
        fill(lerpColor(clr[0], clr[1], i / h));
        rect(x, y + i, w, 1);
    }
}

/** Fire Particle Function **/
function Fire (x, y) {
    /** This fire particle function was made by Ace Rogers (@AmericanGuard) **/
    
    // These are for the positions
    this.x = x;
    this.y = y;
    
    // This is for the size of the fire
    this.size = random(25, 50);
    
    // This is for the speed of the fire
    this.speed = random(8, 16);
    
    // This is for the color of the fire
    this.colors = {r: 0, g: 255, b: 0, t: 150};
    
    // All the functions
    Fire.prototype.display = function () {
        
        noStroke();
        fill(this.colors.r, this.colors.g, this.colors.b, this.colors.t);
        ellipse(this.x, this.y, this.size, this.size);
        
    };
    Fire.prototype.move = function () {
        
        // This makes it go up
        this.y -= this.speed;
        
        // Makes it change from the green fire to the gray smoke
        if (this.y <= 500 && this.colors.g > 150) {
            this.colors.r += 10;
            this.colors.g -= 10;
            this.colors.b += 10;
        }
        
        // Makes the transparentness thicker and then disappear
        if (this.y <= 500 && this.colors.g > 150) {
            this.colors.t += 10;
        } else if (this.y < 350) {
            this.colors.t -= 10;
        }
        
        // This resets everything once the transparentness is gone
        if (this.colors.t <= 0) {
            this.x = random(0, width); // Resets the x
            this.y = height + random(50, 400); // Resets the y
            this.size = random(25, 50); // Resets the size
            this.speed = random(8, 16); // Resets the speed
            this.colors.r = 0; // Resets the red
            this.colors.g = 255; // Resets the green
            this.colors.b = 0; // Resets the blue
            this.colors.t = 150; // Resets the transparentness
        }
        
    };
    Fire.prototype.run = function () {
        this.display();
        this.move();
    };
}

var fire = []; // Fire array
for (var i = 0; i < 1200; i++) {
    fire.push(new Fire(random(0, width), height + random(50, 400)));
} // Creates the fire

/** Lightsaber **/
function Lightsaber (x, y, s, r) {
    pushMatrix();
        translate(x, y);
        scale(s);
        rotate(r);
        
        rectMode(CENTER);
        
        for (var i = 0; i < 50; i++) {
            pushMatrix();
                translate(0, -180);
                scale(1 - (0.03 * i), 1 - (0.005 * i));
                
                fill(0 + (10 * i), 255, 0 + (10 * i), 20 + (5 * i));
                rect(0, 0 + (0.5 * i), 12, 300, 40);
                
            popMatrix();
        } // Lightsaber
        
        fill(100);
        rect(0, 0, 10, 60); // Handle
        
        fill(150);
        rect(0, -33, 14, 8); // Top
        rect(0, -26, 14, 3); // Top under bar
        rect(0, 33, 12, 8, 0, 0, 5, 5); // Bottom
        
        for (var i = 0; i < 6; i++) {
            fill(30);
            ellipse(0, i * 5, 14, 8);
        } // Handle grip
        
        for (var i = 0; i < 3; i++) {
            fill(0, 255, 0);
            ellipse(-1, -9 - (5 * i), 2 + (0.5 * i), 2 + (0.5 * i));
            fill(0, 255, 0, 50);
            ellipse(-1, -9 - (5 * i), 6 + (1 * i), 6 + (1 * i));
        } // Three green lights
        
    popMatrix();
}

/** Typing Text function **/
function Typing (msg, x, y, size, font, clr, speed, fontStyle, typeOut, outline, outlineClr) {
    /** This typing text function was made by Ace Rogers (@AmericanGuard) **/
    
    // This is for what your message will be
    this.msg = msg;
    
    // These are for the position of the text
    this.x = x;
    this.y = y;
    
    // This is for the text size
    this.size = size;
    
    // This is for the text font
    this.font = font;
    
    // This is for the text color
    this.clr = clr;
    
    // This is for the typing speed
    this.speed = speed;
    
    // This is for the different effects
    this.fontStyle = fontStyle;
    // Styles: normal, glitch, shadow, outline
    
    // This is for if you want it to already typed out or not
    this.typeOut = typeOut;
    
    // This is for how think the outline is
    this.outline = outline;
    
    // This is for the color of the outline
    this.outlineClr = outlineClr;
    
    // This is for how many letters it's typed so far
    this.textLength = 0;
    
    // This makes your font be able to display as text (some of this code I learned how to use from looking at Victor.L and Evan S programs)
    this.customFont = function (txt, x, y, s, c) {
        var newX = x,
            newY = y,
            newS = s;
        
        for (var i = 0; i < txt.length; i++) {
            pushMatrix();
                translate(newX, newY);
                scale(s);
                
                // You design your font here and you can add new symbols/characters or take some away
                switch (txt.charAt(i)) {
                    case "A": {
                        
                        
                        
                        } break;
                    case "B": {
                        
                        
                        
                        } break;
                    case "C": {
                        
                        
                        
                        } break;
                    case "D": {
                        
                        
                        
                        } break;
                    case "E": {
                        
                        
                        
                        } break;
                    case "F": {
                        
                        
                        
                        } break;
                    case "G": {
                        
                        
                        
                        } break;
                    case "H": {
                        
                        
                        
                        } break;
                    case "I": {
                        
                        
                        
                        } break;
                    case "J": {
                        
                        
                        
                        } break;
                    case "K": {
                        
                        
                        
                        } break;
                    case "L": {
                        
                        
                        
                        } break;
                    case "M": {
                        
                        
                        
                        } break;
                    case "N": {
                        
                        
                        
                        } break;
                    case "O": {
                        
                        
                        
                        } break;
                    case "P": {
                        
                        
                        
                        } break;
                    case "Q": {
                        
                        
                        
                        } break;
                    case "R": {
                        
                        
                        
                        } break;
                    case "S": {
                        
                        
                        
                        } break;
                    case "T": {
                        
                        
                        
                        } break;
                    case "U": {
                        
                        
                        
                        } break;
                    case "V": {
                        
                        
                        
                        } break;
                    case "W": {
                        
                        
                        
                        } break;
                    case "X": {
                        
                        
                        
                        } break;
                    case "Y": {
                        
                        
                        
                        } break;
                    case "Z": {
                        
                        
                        
                        } break;
                    case "a": {
                        
                        
                        
                        } break;
                    case "b": {
                        
                        
                        
                        } break;
                    case "c": {
                        
                        
                        
                        } break;
                    case "d": {
                        
                        
                        
                        } break;
                    case "e": {
                        
                        
                        
                        } break;
                    case "f": {
                        
                        
                        
                        } break;
                    case "g": {
                        
                        
                        
                        } break;
                    case "h": {
                        
                        
                        
                        } break;
                    case "i": {
                        
                        
                        
                        } break;
                    case "j": {
                        
                        
                        
                        } break;
                    case "k": {
                        
                        
                        
                        } break;
                    case "l": {
                        
                        
                        
                        } break;
                    case "m": {
                        
                        
                        
                        } break;
                    case "n": {
                        
                        
                        
                        } break;
                    case "o": {
                        
                        
                        
                        } break;
                    case "p": {
                        
                        
                        
                        } break;
                    case "q": {
                        
                        
                        
                        } break;
                    case "r": {
                        
                        
                        
                        } break;
                    case "s": {
                        
                        
                        
                        } break;
                    case "t": {
                        
                        
                        
                        } break;
                    case "u": {
                        
                        
                        
                        } break;
                    case "v": {
                        
                        
                        
                        } break;
                    case "w": {
                        
                        
                        
                        } break;
                    case "x": {
                        
                        
                        
                        } break;
                    case "y": {
                        
                        
                        
                        } break;
                    case "z": {
                        
                        
                        
                        } break;
                    case "0": {
                        
                        
                        
                        } break;
                    case "1": {
                        
                        
                        
                        } break;
                    case "2": {
                        
                        
                        
                        } break;
                    case "3": {
                        
                        
                        
                        } break;
                    case "4": {
                        
                        
                        
                        } break;
                    case "5": {
                        
                        
                        
                        } break;
                    case "6": {
                        
                        
                        
                        } break;
                    case "7": {
                        
                        
                        
                        } break;
                    case "8": {
                        
                        
                        
                        } break;
                    case "9": {
                        
                        
                        
                        } break;
                    case ",": {
                        
                        
                        
                        } break;
                    case ".": {
                        
                        
                        
                        } break;
                    case "\"": {
                        
                        
                        
                        } break;
                    case "!": {
                        
                        
                        
                        } break;
                    case "?": {
                        
                        
                        
                        } break;
                    case "(": {
                        
                        
                        
                        } break;
                    case ")": {
                        
                        
                        
                        } break;
                    case "-": {
                        
                        
                        
                        } break;
                    case "'": {
                        
                        
                        
                        } break;
                    case ":": {
                        
                        
                        
                        } break;
                    case ";": {
                        
                        
                        
                        } break;
                    case "\n": {
                        newX = x - newS * 40;
                        newY += newS * 70;
                    } break;
                }
                
                // This is for the spacing of certain characters if once longer/shorter than other. (examples: m, w, :, *, etc)
                if (txt.charAt(i) === "") {
                    newX += newS * 10;
                } else {
                    newX += newS * 10;
                }
                
            popMatrix();
        }
    };
    
    // This is for displaying the text
    Typing.prototype.display = function () {
        
        smooth();
        
        textAlign(CORNER, CORNER);
        textFont(createFont(this.font), this.size);
        switch (this.fontStyle) {
            case "normal":
                
                // The text
                fill(this.clr);
                text(this.msg.substring(0, this.textLength), this.x, this.y);
                
                break;
            case "shadow":
                
                // The text's shadow
                fill(0, 100);
                text(this.msg.substring(0, this.textLength), this.x + this.size / 5, this.y + this.size / 5);
                
                // The text
                fill(this.clr);
                text(this.msg.substring(0, this.textLength), this.x, this.y);
                
                break;
            case "glitch":
                
                // Left text
                fill(this.clr[0]);
                text(this.msg.substring(0, this.textLength), this.x - floor(random(-this.size / 15, this.size / 15)) * floor(random(0, this.size / 6)), this.y + floor(random(-this.size / 15, this.size / 15)) * floor(random(0, this.size / 6)));
                
                // Right text
                fill(this.clr[1]);
                text(this.msg.substring(0, this.textLength), this.x + floor(random(-this.size / 15, this.size / 15)) * floor(random(0, this.size / 6)), this.y - floor(random(-this.size / 15, this.size / 15)) * floor(random(0, this.size / 6)));
                
                // Center text
                fill(this.clr[2]);
                text(this.msg.substring(0, this.textLength), this.x + floor(random(-this.size / 15, this.size / 15)) * floor(random(0, this.size / 6)), this.y + floor(random(-this.size / 15, this.size / 15)) * floor(random(0, this.size / 6)));
                
                // Front text
                fill(this.clr[3]);
                text(this.msg.substring(0, this.textLength), this.x, this.y);
                
                break;
            case "custom":
                
                // Put your custom text here
                this.customFont(this.msg.substring(0, this.textLength), this.x, this.y, this.size, this.clr, this.outlineClr, this.outline);
                
                break;
            case "outline":
                
                // The text's outline
                for (var i = 0; i < 360; i++) {
                    fill(this.outlineClr);
                    text(this.msg.substring(0, this.textLength), this.x + sin(i * this.outline) * this.outline, this.y + cos(i * this.outline) * this.outline);
                }
                
                // The text
                fill(this.clr);
                text(this.msg.substring(0, this.textLength), this.x, this.y);
                
                break;
        }
        
        // This makes it type out
        if ((this.textLength < this.msg.length) && this.typeOut === true) {
            this.textLength += this.speed;
        } else if (this.typeOut === false) {
            this.textLength = this.msg.length;
        }
        
    };
    
    // Credit to Daniel T (@dkareh)
    (function(){return this;})().LoopProtector.prototype.leave = function(){};
    
    /** Version 1.1.6 **/
}

var poem = new Typing("You are a kind girl SparkyGreen, I doubt you are ever mean.\nI'm glad I got to know you.\nSo don't feel down, it'll only make me frown.\nI'll be your friend, until the end.\nI know it might be hard to bare, just know that I'll always care.\nI'm sure you'll find happiness, even though you feel this sadness.\nBe hopeful, not dreadful.\nI know you'll do great things someday, please don't drown in the sea today.\nIt will get better, you just wait and see!", 15, 30, 16, "cursive Italic", color(0, 0, 0), 0.5, "normal", true);

/** Draw Function **/
draw = function () {
    
    background(0);
    
    // The gradient
    gradient(0, 0, width, height, [color(0, 255, 0), color(0, 0, 0)]);
    
    // Runs the fire
    for (var i = 0; i < fire.length; i++) {
        fire[i].run();
    }
    
    // SparkyGreen's avatar
    image(getImage("avatars/starky-sapling"), 300, 450, 250, 250);
    
    // Left ligthsaber
    Lightsaber(257, 525, 1, -32);
    // Right lightsaber
    Lightsaber(325, 519, 1, 32);
    
    // Displays the poem
    if (!showPoem) {
        poem.display();
    }
    
    // SparkyGreen text
    fill(0);
    textAlign(CENTER, CENTER);
    textFont(createFont("monospace Bold"), 80);
    text("SparkyGreen!", 300, 540);
};

// }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                
// Hey! Get out of here! XP {
mouseClicked = function () {showPoem = true;};
draw = function () {
    if (showPoem) {
        background(0);
        fill(0, 255, 0);
        textAlign(CENTER, CENTER);
        textFont(createFont("arial black"), 25);
        text("You found the easter egg!\nUnless you looked through the code. :P\n\nPost '#SparkIsGreat' in the T&T if\nyou found this.", 300, 300);
    } else {
        background(0);
        
        // The gradient
        gradient(0, 0, width, height, [color(0, 255, 0), color(0, 0, 0)]);
        
        // Runs the fire
        for (var i = 0; i < fire.length; i++) {
            fire[i].run();
        }
        
        // SparkyGreen's avatar
        image(getImage("avatars/starky-sapling"), 300, 450, 250, 250);
        
        // Left ligthsaber
        Lightsaber(257, 525, 1, -32);
        // Right lightsaber
        Lightsaber(325, 519, 1, 32);
        
        // Displays the poem
        if (!showPoem) {
            poem.display();
        }
        
        // SparkyGreen text
        fill(0);
        textAlign(CENTER, CENTER);
        textFont(createFont("monospace Bold"), 80);
        text("SparkyGreen!", 300, 540);
    }
};
// }
