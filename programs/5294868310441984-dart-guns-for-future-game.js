/**
    
    Here's some Dart Guns for my future game.
    
    Each of them have names with meaning behind them. XP
    
    Each one of them have changable: barrels, handle grips, stocks, optics and magazines (for the QB-M30 and JR-5 only).
    
    Out of these three Dart Guns, please tell me your favorite in the T&T below.
    
**/

var Likes = [9, 3, 4];

rectMode(CENTER);

var Dart = function (x, y, r, s) {
    pushMatrix();
        translate(x, y);
        rotate(r);
        scale(s);
        
        // Body
        noStroke();
        fill(0, 0, 150);
        rect(0, 0, 20, 4);
        
        // Tip
        fill(255, 150, 0);
        rect(-11, 0, 2, 4, 10, 0, 0, 10);
        
    popMatrix();
};

function Barrel (x, y, c, type) {
    pushMatrix();
        translate(x, y);
        
        switch (type) {
            case "thin": {
                
                /** Orange **/
                fill(255, 120, 0);
                beginShape();
                vertex(-152, -7);
                vertex(-160, -7);
                vertex(-165, -10);
                vertex(-187, -10);
                vertex(-187, 6);
                vertex(-165, 6);
                vertex(-160, 3);
                vertex(-152, 3);
                endShape();
                
                fill(0, 50);
                rect(-180, -2, 5, 10);
                rect(-172, -2, 5, 10);
                
                /** White **/
                fill(255);
                rect(-102, -2, 100, 10);
                
                beginShape();
                vertex(-14, -20);
                vertex(-37, -20);
                vertex(-25, 8);
                vertex(1, 10);
                vertex(7, 20);
                vertex(16, 20);
                endShape();
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(-35, -16);
                vertex(-71, -16);
                vertex(-69, -6);
                vertex(-58, -6);
                vertex(-52, 3);
                vertex(-27, 3);
                endShape();
                
                } break;
            case "ranger": {
                
                /** Orange **/
                fill(255, 120, 0);
                beginShape();
                vertex(-109, -7);
                vertex(-120, -7);
                vertex(-126, -13);
                vertex(-133, -13);
                vertex(-133, -7);
                vertex(-139, -7);
                vertex(-139, 3);
                vertex(-133, 3);
                vertex(-133, 5);
                vertex(-109, 5);
                endShape();
                
                // Above ridge
                for (var i = 0; i < 7; i++) {
                    rect(-103 + i * 9, -15, 5, 5);
                }
                
                // Under ridge
                for (var i = 0; i < 5; i++) {
                    rect(-83 + i * 9, 5, 5, 5);
                }
                
                fill(0, 50);
                quad(-130, -10, -124, 3, -118, 3, -127, -10);
                
                /** White **/
                fill(255);
                beginShape();
                vertex(-14, -20);
                vertex(-37, -20);
                vertex(-42, -14);
                vertex(-110, -14);
                vertex(-110, 8);
                vertex(-90, 8);
                vertex(-90, 5);
                vertex(-42, 5);
                vertex(-37, 8);
                vertex(1, 10);
                vertex(7, 20);
                vertex(16, 20);
                endShape();
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(-13, -20);
                vertex(-37, -20);
                vertex(-42, -14);
                vertex(1, 10);
                vertex(7, 20);
                vertex(17, 20);
                endShape();
                
                beginShape();
                vertex(-110, -14);
                vertex(-110, 8);
                vertex(-90, 8);
                vertex(-90, 5);
                vertex(-100, 0);
                vertex(-105, -14);
                endShape();
                
                /** Orange **/
                fill(255, 120, 0);
                for (var i = 0; i < 3; i++) {
                    quad(-96 + i * 20, -10, -83 + i * 20, -10, -62 + i * 20, 2, -75 + i * 20, 2);
                }
                
                } break;
            case "short": {
                
                /** Orange **/
                fill(255, 120, 0);
                beginShape();
                vertex(-50, -10);
                vertex(-65, -10);
                vertex(-65, -7);
                vertex(-62, -5);
                vertex(-62, 0);
                vertex(-65, 2);
                vertex(-65, 5);
                vertex(-50, 5);
                endShape();
                
                for (var i = 0; i < 4; i++) {
                    rect(-45 + i * 9, 10, 5, 5);
                }
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(-13, -20);
                vertex(-50, -20);
                vertex(-50, 10);
                vertex(1, 10);
                vertex(7, 20);
                vertex(17, 20);
                endShape();
                
                /** Orange **/
                fill(255, 120, 0);
                quad(-47, -12, -47, 7, -18, 7, -35, -12);
                quad(-21, -12, -4, 7, -15, 7, -32, -12);
                
                } break;
        }
        
    popMatrix();
}
function Stock (x, y, c, type) {
    pushMatrix();
        translate(x, y);
        
        switch (type) {
            case "double-bar": {
                
                /** Orange **/
                fill(255, 120, 0);
                rect(74, -9, 150, 8);
                rect(109, 4, 80, 6);
                
                /** White **/
                fill(255);
                quad(54, -16, 74, -16, 74, 9, 65, 9);
                beginShape();
                vertex(140, -16);
                vertex(160, -16);
                vertex(170, -7);
                vertex(170, 26);
                vertex(156, 26);
                vertex(152, 12);
                vertex(141, 9);
                endShape();
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(154, -16);
                vertex(160, -16);
                vertex(170, -7);
                vertex(170, 26);
                vertex(166, 26);
                vertex(166, -6);
                endShape();
                rect(71, -4, 6, 25);
                
                } break;
            case "sturdy": {
                
                /** Orange **/
                fill(255, 120, 0);
                rect(40, -9, 90, 6);
                quad(80, 8, 70, 8, 96, 40, 96, 30);
                
                /** White **/
                fill(255);
                beginShape();
                vertex(-2, -3);
                vertex(60, -3);
                vertex(80, -13);
                vertex(110, -13);
                vertex(120, -2);
                vertex(120, 25);
                vertex(110, 40);
                vertex(95, 40);
                vertex(95, 8);
                vertex(-7, 8);
                endShape();
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(60, -3);
                vertex(80, -13);
                vertex(110, -13);
                vertex(120, -2);
                vertex(120, 25);
                vertex(114, 35);
                vertex(105, 25);
                vertex(105, 7);
                vertex(95, -3);
                endShape();
                
                } break;
            case "short": {
                
                /** Bar **/
                fill(255, 120, 0);
                rect(27, -2, 30, 4);
                
                /** White **/
                fill(255);
                beginShape();
                vertex(-5, -13);
                vertex(41, -13);
                vertex(41, -7);
                vertex(12, -7);
                vertex(12, 2);
                vertex(-7, 9);
                endShape();
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(15, -13);
                vertex(25, -13);
                vertex(56, -23);
                vertex(65, -23);
                vertex(70, -19);
                vertex(70, -13);
                vertex(60, -8);
                vertex(55, 17);
                vertex(50, 20);
                vertex(45, 20);
                vertex(40, 15);
                vertex(40, -9);
                vertex(20, -9);
                endShape();
                
                /** Orange **/
                fill(255, 120, 0);
                beginShape();
                vertex(70, -19);
                vertex(70, -13);
                vertex(60, -8);
                vertex(55, 17);
                vertex(50, 20);
                vertex(56, -10);
                endShape();
                quad(55, -21, 66, -21, 51, -14, 30, -13);
                
                } break;
        }
        
    popMatrix();
}
function Optic (x, y, c, type) {
    pushMatrix();
        translate(x, y);
        
        switch (type) {
            case "simple": {
                
                fill(255, 120, 0);
                beginShape();
                vertex(-17, 0);
                vertex(10, 0);
                vertex(4, -4);
                vertex(-8, -4);
                vertex(-8, -8);
                vertex(-12, -11);
                endShape();
                
                } break;
            case "ranger": {
                
                /** Orange **/
                fill(255, 120, 0);
                rect(-3, -2, 26, 3);
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(-16, -3);
                vertex(-16, -4);
                vertex(0, -8);
                vertex(3, -17);
                vertex(10, -17);
                vertex(10, -8);
                vertex(10, -4);
                vertex(10, -3);
                endShape();
                
                } break;
            case "scope-1x": {
                
                /** Orange **/
                fill(255, 120, 0);
                rect(-3, -2, 26, 3);
                
                /** White **/
                fill(255);
                beginShape();
                vertex(-16, -3);
                vertex(-16, -4);
                vertex(0, -8);
                vertex(0, -17);
                vertex(10, -17);
                vertex(10, -8);
                vertex(10, -4);
                vertex(10, -3);
                endShape();
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(-20, -22);
                vertex(-5, -22);
                vertex(0, -18);
                vertex(0, -8);
                vertex(-25, -8);
                endShape();
                beginShape();
                vertex(25, -8);
                vertex(25, -20);
                vertex(16, -20);
                vertex(10, -17);
                vertex(10, -8);
                endShape();
                
                /** Orange **/
                fill(255, 120, 0);
                ellipse(5, -12, 7, 7);
                rect(5, -18, 7, 2);
                rect(26, -14, 4, 12);
                quad(-17, -22, -20, -22, -27, -8, -24, -8);
                
                } break;
        }
        
    popMatrix();
}
function Grip (x, y, c, type) {
    pushMatrix();
        translate(x, y);
        
        switch (type) {
            case "simple": {
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(31, -6);
                vertex(58, 35);
                vertex(56, 46);
                vertex(42, 54);
                vertex(35, 51);
                vertex(35, 45);
                vertex(17, 15);
                vertex(17, 7);
                vertex(-6, -3);
                endShape();
                
                /** Orange **/
                fill(255, 120, 0);
                quad(17, 14, 9, 9, 7, 2, 17, 7);
                beginShape();
                vertex(33, 2);
                vertex(55, 36);
                vertex(54, 44);
                vertex(46, 48);
                vertex(38, 43);
                vertex(22, 17);
                vertex(22, 7);
                endShape();
                
                } break;
            case "gripper": {
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(31, -6);
                vertex(58, 35);
                vertex(56, 46);
                vertex(42, 54);
                vertex(35, 51);
                vertex(35, 45);
                vertex(31, 42);
                vertex(30, 36);
                vertex(25, 33);
                vertex(24, 27);
                vertex(19, 23);
                vertex(17, 15);
                vertex(17, 7);
                vertex(-6, -3);
                endShape();
                
                /** Orange **/
                fill(255, 120, 0);
                quad(17, 14, 9, 9, 7, 2, 17, 7);
                quad(39, 11, 21, 15, 21, 6, 33, 3);
                beginShape();
                vertex(40, 13);
                vertex(55, 36);
                vertex(54, 44);
                vertex(46, 48);
                vertex(38, 43);
                vertex(22, 17);
                endShape();
                
                } break;
            case "smooth": {
                
                /** Gun color **/
                fill(c);
                beginShape();
                vertex(31, -6);
                vertex(58, 35);
                vertex(56, 46);
                vertex(42, 54);
                vertex(35, 51);
                vertex(35, 45);
                vertex(31, 42);
                vertex(30, 36);
                vertex(25, 33);
                vertex(24, 27);
                vertex(19, 23);
                vertex(17, 15);
                vertex(17, 7);
                vertex(-6, -3);
                endShape();
                
                /** Orange **/
                fill(255, 120, 0);
                quad(17, 14, 9, 9, 7, 2, 17, 7);
                pushMatrix();
                    translate(36, 23);
                    rotate(-30);
                    
                    ellipse(0, 0, 16, 40);
                    
                popMatrix();
                
                } break;
        }
        
    popMatrix();
}
function Underbarrel (x, y, c, type) {
    pushMatrix();
        translate(x, y);
        
        switch (type) {
            case "angled": {
                
                /** Orange **/
                fill(255, 120, 0);
                rect(0, 2, 36, 4);
                
                /** White **/
                fill(255);
                beginShape();
                vertex(-18, 4);
                vertex(-18, 6);
                vertex(-16, 8);
                vertex(12, 8);
                vertex(12, 15);
                vertex(-4, 8);
                vertex(-13, 8);
                vertex(12, 20);
                vertex(15, 20);
                vertex(17, 18);
                vertex(17, 4);
                endShape();
                
                } break;
            case "hand-grip": {
                
                /** Orange **/
                fill(255, 120, 0);
                rect(0, 2, 30, 4);
                
                /** Gun color **/
                fill(c);
                arc(0, 4, 30, 12, 0, 180);
                
                /** White **/
                fill(255);
                arc(0, 36, 10, 55, -179, 0);
                
                fill(0, 50);
                for (var i = 0; i < 3; i++) {
                    ellipse(0, 16 + i * 7, 6 + (1 * i), 3);
                }
                
                /** Orange **/
                fill(255, 120, 0);
                ellipse(0, 36, 10, 3);
                ellipse(0, 10, 10, 4);
                
                } break;
        }
        
    popMatrix();
}
function Mag (x, y, c, type) {
    pushMatrix();
        translate(x, y);
        
        switch (type) {
            case "curved": {
                
                /** Orange **/
                noFill();
                stroke(255, 120, 0);
                strokeWeight(30);
                arc(-45, 0, 75, 150, 0, 70);
                
                stroke(0, 90);
                strokeWeight(26);
                arc(-45, 0, 75, 150, 0, 70);
                
                // Darts
                for (var i = 0; i < 10; i++) {
                    pushMatrix();
                        translate(-60, -31);
                        rotate(0 + (3.3 * i));
                        
                        Dart(53 + (167 * sin(i * -4.9) * -0.2), 34 + (3.8 * i));
                        
                    popMatrix();
                }
                
                noFill();
                stroke(255, 120, 0);
                strokeWeight(7);
                arc(-45, 0, 75, 150, 0, 70);
                
                /** Gun color **/
                pushMatrix();
                    translate(-34, 72);
                    rotate(50);
                    
                    noStroke();
                    fill(c);
                    rect(0, 2, 30, 15, 0, 0, 10, 10);
                    
                    fill(255);
                    rect(0, -7, 30, 3);
                    
                popMatrix();
                
                } break;
            case "long": {
                
                /** Orange **/
                fill(255, 120, 0);
                rect(-8, 45, 30, 80);
                
                fill(0, 90);
                rect(-8, 45, 26, 80);
                
                // Darts
                for (var i = 0; i < 10; i++) {
                    
                    Dart(-7, 8 + (7.7 * i));
                    
                }
                
                fill(255, 120, 0);
                rect(-8, 45, 7, 80);
                
                /** Gun color **/
                noStroke();
                fill(c);
                rect(-8, 91, 30, 15, 0, 0, 10, 10);
                
                fill(255);
                rect(-8, 83, 30, 3);
                
            } break;
            case "40b": {
                
                // Darts
                for (var i = 0; i < 8; i++) {
                    
                    Dart(-5, -22 + (6.3 * i));
                    
                }
                
                /** White **/
                fill(255);
                rect(0, 0, 25, 50);
                
                fill(0, 20);
                for (var i = 0; i < 8; i++) {
                    rect(-7, -22 + i * 6.3, 10, 4);
                    arc(-2, -22 + i * 6.3, 6, 4, -90, 90);
                }
                
                /** Orange **/
                fill(255, 120, 0);
                rect(10, 0, 3, 50);
                
                } break;
        }
        
    popMatrix();
}

var DartGun = function (x, y, r, s, c, gun, attach) {
    pushMatrix();
        translate(x, y);
        scale(s[0], s[1]);
        rotate(r);
        
        switch (gun) {
            case "QB-M30": {
                
                strokeCap(SQUARE);
                
                // Magazine {
                    
                    Mag(0, 20, c, attach[0]);
                    
                // }
                
                noStroke();
                
                // Stock {
                    
                    Stock(60, 0, c, attach[1]);
                    
                // }
                
                // Handle {
                    
                    Grip(20, 20, c, attach[2]);
                    
                // }
                
                // Body {
                    
                    /** Barrel **/
                    fill(255, 120, 0);
                    rect(-38, 15, 18, 6, 10, 0, 0, 10);
                    rect(-53, -2, 20, 10);
                    
                    /** White **/
                    fill(255);
                    beginShape();
                    vertex(-60, -20);
                    vertex(-30, 20);
                    vertex(48, 20);
                    vertex(56, 3);
                    vertex(79, 3);
                    vertex(50, -20);
                    endShape();
                    
                    /** Gun color **/
                    fill(c);
                    beginShape();
                    vertex(-52, -23);
                    vertex(42, -23);
                    vertex(51, -7);
                    vertex(90, -7);
                    vertex(80, 4);
                    vertex(35, 4);
                    vertex(44, 23);
                    vertex(16, 23);
                    vertex(0, -10);
                    vertex(-31, -10);
                    endShape();
                    
                    fill(0, 80);
                    for (var i = 0; i < 3; i++) {
                        
                        quad(8 + i * 12, -18, 16 + i * 12, -4, 21 + i * 12, -4, 13 + i * 12, -18);
                        
                    }
                    
                    /** Orange **/
                    fill(255, 120, 0);
                    quad(0, -10, -27, -10, -17, 0, 5, 0);
                    
                    Optic(-30, -23, c, attach[3]);
                    
                // }
                
                // Barrel {
                    
                    Barrel(-45, 0, c, attach[4]);
                    
                // }
                
                // Underbarrel {
                    
                    Underbarrel(attach[4] === "short" ? -80 : (attach[4] === "ranger" ? -104 : 0), attach[4] === "short" ? 15 : (attach[4] === "ranger" ? 10 : 0), c, attach[5]);
                    
                // }
                
                } break;
            case "JR-5": {
                
                strokeCap(SQUARE);
                
                // Magazine {
                    
                    Mag(-15, 20, c, attach[0]);
                    
                // }
                
                noStroke();
                
                // Stock {
                    
                    Stock(75, 13, c, attach[1]);
                    
                // }
                
                // Handle {
                    
                    Grip(41, 23, c, attach[2]);
                    
                // }
                
                // Body {
                    
                    /** Barrel **/
                    fill(255, 120, 0);
                    rect(-38, 19, 18, 6, 10, 0, 0, 10);
                    rect(-70, -2, 20, 10);
                    
                    /** Gun color **/
                    fill(c);
                    beginShape();
                    vertex(-75, -15);
                    vertex(15, -15);
                    vertex(50, 0);
                    vertex(85, 0);
                    vertex(75, 20);
                    vertex(35, 20);
                    vertex(15, 10);
                    vertex(0, 10);
                    vertex(-8, 25);
                    vertex(-37, 25);
                    vertex(-40, 10);
                    vertex(-60, 10);
                    endShape();
                    
                    Optic(0, -15, c, attach[3]);
                    
                    /** White **/
                    fill(255);
                    beginShape();
                    vertex(-40, -15);
                    vertex(15, -15);
                    vertex(50, 0);
                    vertex(35, 0);
                    vertex(15, -8);
                    vertex(-30, -8);
                    endShape();
                    
                    /** Orange **/
                    fill(255, 120, 0);
                    quad(-26, -5, 14, -5, 31, 2, -14, 2);
                    
                // }
                
                // Barrel {
                    
                    Barrel(-44, 5, c, attach[4]);
                    
                // }
                
                // Underbarrel {
                    
                    Underbarrel(attach[4] === "short" ? -80 : (attach[4] === "ranger" ? -104 : 0), attach[4] === "short" ? 15 : (attach[4] === "ranger" ? 10 : 0), c, attach[5]);
                    
                // }
                
                } break;
            case "MM-13": {
                
                strokeCap(SQUARE);
                
                noStroke();
                
                // Stock {
                    
                    Stock(50, 13, c, attach[1]);
                    
                // }
                
                // Handle {
                    
                    Grip(17, 28, c, attach[2]);
                    
                // }
                
                // Body {
                    
                    /** Barrel **/
                    fill(255, 120, 0);
                    rect(-23, 20, 65, 6, 10, 0, 0, 10);
                    rect(-65, 4, 15, 10);
                    
                    /** Gun color **/
                    fill(c);
                    beginShape();
                    vertex(-65, -15);
                    vertex(15, -15);
                    vertex(50, 0);
                    vertex(48, 25);
                    vertex(10, 25);
                    vertex(10, -5);
                    vertex(-25, -5);
                    vertex(-25, 25);
                    vertex(-37, 25);
                    vertex(-50, 15);
                    vertex(-60, 15);
                    endShape();
                    
                    Optic(0, -15, c, attach[3]);
                    
                    /** Orange **/
                    fill(255, 120, 0);
                    beginShape();
                    vertex(-44, -4);
                    vertex(-28, -4);
                    vertex(-28, 21);
                    vertex(-36, 21);
                    vertex(-44, 7);
                    endShape();
                    quad(22, -8, 47, 2, 45, 22, 42, 6);
                    
                // }
                
                // Magazine {
                    
                    Mag(-6, 23, c, attach[0]);
                    
                // }
                
                // Barrel {
                    
                    Barrel(-52, 5, c, attach[4]);
                    
                // }
                
                // Underbarrel {
                    
                    Underbarrel(attach[4] === "short" ? -80 : (attach[4] === "ranger" ? -109 : 0), attach[4] === "short" ? 15 : (attach[4] === "ranger" ? 10 : 0), c, attach[5]);
                    
                // }
                
                } break;
        }
        
    popMatrix();
};

var Infos = [[180, 140, "The QB-M30 is an average Dart Gun with good accuracy and range. It's pretty light with a 16-Dart magazine."], [160, 340, "Although it is small, the MM-13 has pretty good rate of fire and damage. The accuracy is great, but the range is okay and the reload time is pretty bad."], [140, 540, "JR-5 is a great Dart Gun for close to medium range with really good damage. It has a 18-Dart magazine and slow rate of fire."]];

function Info (x, y, i) {
    
    // These are for positioning the info circle
    this.x = x;
    this.y = y;
    
    // This is for the size of the circle
    this.s = 20;
    
    // This is for the info about the gun
    this.i = i;
    
    // This is for if you're over the circle or not
    this.mouseOver = null;
    
}
Info.prototype.draw = function () {
    
    fill(200);
    stroke(0);
    strokeWeight(2);
    ellipse(this.x, this.y, this.s, this.s);
    
    fill(0);
    textAlign(CENTER, CENTER);
    textFont(createFont("monospace Bold"), this.s / 1.5);
    text("i", this.x, this.y);
    
    if (this.mouseOver) {
        
        // Info box
        rectMode(CORNER);
        fill(230, 230);
        stroke(0);
        strokeWeight(2);
        rect(this.x, this.y - 100, 300, 100, 10, 10, 10, 0);
        rectMode(CENTER);
        
        fill(0);
        textAlign(CORNER);
        textFont(createFont("monospace"), this.s / 2);
        text(this.i, this.x + 4, this.y - 92, 285, 100);
        
    }
    
    this.mouseOver = dist(mouseX, mouseY, this.x, this.y) <= this.s / 2;
    
};

var info = [];
for (var i = 0; i < Infos.length; i++) {
    info.push(new Info(Infos[i][0], Infos[i][1], Infos[i][2]));
}

draw = function () {
    
    background(100);
    
    // The blue dart gun
    DartGun(300, 80, 0, [1, 1], color(0, 0, 200), "QB-M30", ["curved", "double-bar", "simple", "simple", "thin", ""]);
    
    // The green dart gun
    DartGun(300, 250, 0, [1, 1], color(0, 200, 0), "MM-13", ["40b", "short", "smooth", "scope-1x", "short", "hand-grip"]);
    
    // The red dart gun
    DartGun(300, 450, 0, [1, 1], color(200, 0, 0), "JR-5", ["long", "sturdy", "gripper", "ranger", "ranger", "angled"]);
    
    // Dart gun names
    fill(0);
    textAlign(CORNER, CENTER);
    textFont(createFont("monospace Bold"), 30);
    text("QB-M30", 50, 140);
    text("MM-13", 50, 340);
    text("JR-5", 50, 540);
    
    // Likes
    fill(0);
    textAlign(CORNER, CENTER);
    textFont(createFont("monospace Bold"), 20);
    text("Likes · " + Likes[0], 450, 140);
    text("Likes · " + Likes[1], 450, 340);
    text("Likes · " + Likes[2], 450, 540);
    
    // The info circles
    for (var i = 0; i < Infos.length; i++) {
        info[i].draw();
    }
    
};

