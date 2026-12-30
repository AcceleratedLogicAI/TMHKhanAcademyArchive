/**
 * This program is reserved specifically for the graphics of
 * Poptropica
 * 
 * @Todo:
 * Scenes
 *      Inside of diner
 *      Inside of charlies
 * 
 * @Finished:
 * Street sign
 * Main Sign
 * Background
 * Diner
 * Cinema
 * Charlies store
 * Gas station
**/

// [
var txtCharacters = {
    ' ' : function(s) {},
    '\n' : function(s) {},
    'A' : function(s) {
        pushMatrix();
        scale(s);
        beginShape();
        vertex(0.11,0.06);
        vertex(0.4,0);
        vertex(0.59,0.67);//right
        vertex(0.48,0.68);
        vertex(0.42,0.48);//
        vertex(0.38,0.35);
        vertex(0.31,0.15);
        vertex(0.21,0.17);
        vertex(0.18,0.39);
        vertex(0.38,0.35);
        vertex(0.42,0.48);//
        vertex(0.16,0.5);
        vertex(0.14,0.68);
        vertex(0.01,0.68);//left
        vertex(0.11,0.06);
        endShape();
        popMatrix();
    },
    'B' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0,0.05);
        
        vertex(0.12,0.14);
        vertex(0.12,0.31);
        bezierVertex(0.43,0.26,0.46,0.08,0.12,0.14);
        vertex(0,0.05);
        
        bezierVertex(0.39,-0.10,0.61,0.13,0.41,0.31);
        bezierVertex(0.65,0.36,0.68,0.78,0,0.70);
        
        vertex(0.14,0.59);
        bezierVertex(0.53,0.57,0.55,0.36,0.14,0.44);
        vertex(0.14,0.59);
        vertex(0,0.70);
        
        vertex(0,0.05);
        endShape();
        popMatrix();
    },
    'C' : function(s) {
            pushMatrix();
            
            scale(s);
            
            beginShape();
            vertex(0.56,0.11);
            bezierVertex(0.35,-0.10,-0.01,0.04,0.00,0.36);
            bezierVertex(0.04,0.70,0.35,0.75,0.62,0.62);
            vertex(0.60,0.52);
            bezierVertex(0.51,0.52,0.19,0.69,0.12,0.36);
            bezierVertex(0.13,0.08,0.40,0.11,0.49,0.20);
            vertex(0.56,0.11);
            endShape();
            popMatrix();
        },
    'D' : function(s) {
            pushMatrix();
            
            scale(s);
            
            beginShape();
            vertex(0,0);
            bezierVertex(0.67,-0.07,0.79,0.75,0.05,0.67);
            
            vertex(0.15,0.55);
            bezierVertex(0.53,0.58,0.54,0.17,0.13,0.11);
            vertex(0.15,0.55);
            vertex(0.05,0.67);
            
            vertex(0,0);
            endShape();
            popMatrix();
        },
    'E' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0,0.01);
        vertex(0.38,0.01);
        vertex(0.38,0.13);
        vertex(0.13,0.13);
        vertex(0.13,0.30);
        vertex(0.39,0.29);
        vertex(0.39,0.40);
        vertex(0.13,0.42);
        vertex(0.13,0.55);
        bezierVertex(0.18,0.56,0.30,0.54,0.41,0.52);
        vertex(0.43,0.63);
        bezierVertex(0.37,0.67,0.11,0.67,0,0.67);
        vertex(0,0.01);
        endShape();
        popMatrix();
    },
    'F' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0,0);
        vertex(0.38,0);
        vertex(0.38,0.11);
        vertex(0.12,0.11);
        vertex(0.13,0.31);
        vertex(0.33,0.30);
        vertex(0.34,0.41);
        vertex(0.14,0.42);
        vertex(0.16,0.60);
        vertex(0.04,0.61);
        vertex(0,0);
        endShape();
        popMatrix();
    },
    'G' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.45,0.04);
        vertex(0.41,0.13);
        bezierVertex(0.00,0.05,0.00,0.73,0.57,0.53);
        vertex(0.57,0.38);
        vertex(0.30,0.42);
        vertex(0.29,0.32);
        vertex(0.71,0.25);
        vertex(0.72,0.36);
        vertex(0.68,0.37);
        vertex(0.68,0.61);
        bezierVertex(-0.19,0.99,-0.17,-0.14,0.45,0.04);
        endShape();
        popMatrix();
    },
    'H' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.07);
        vertex(0.12,0.07);
        vertex(0.14,0.38);
        vertex(0.43,0.35);
        vertex(0.42,0.00);
        vertex(0.54,0.01);
        vertex(0.59,0.72);
        vertex(0.47,0.72);
        vertex(0.44,0.48);
        vertex(0.15,0.51);
        vertex(0.17,0.72);
        vertex(0.04,0.72);
        vertex(0.00,0.07);
        endShape();
        popMatrix();
    },
    'I' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.03);
        vertex(0.44,0.00);
        vertex(0.44,0.12);
        vertex(0.30,0.13);
        vertex(0.32,0.60);
        vertex(0.48,0.59);
        vertex(0.49,0.71);
        vertex(0.11,0.74);
        vertex(0.10,0.62);
        vertex(0.20,0.61);
        vertex(0.18,0.15);
        vertex(0.01,0.16);
        vertex(0.00,0.03);
        endShape();
        popMatrix();
    },
    'J' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.44,0.04);
        bezierVertex(0.54,0.61,0.44,0.63,0.30,0.63);
        bezierVertex(0.23,0.62,0.10,0.63,0.14,0.37);
        vertex(0.01,0.36);
        bezierVertex(-0.04,0.76,0.24,0.76,0.30,0.76);
        bezierVertex(0.75,0.76,0.58,0.23,0.56,0.00);
        vertex(0.44,0.04);
        endShape();
        popMatrix();
    },
    'K' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.09);
        vertex(0.12,0.09);
        vertex(0.15,0.42);
        vertex(0.46,0.00);
        vertex(0.56,0.06);
        vertex(0.25,0.51);
        vertex(0.64,0.62);
        vertex(0.62,0.74);
        vertex(0.18,0.62);
        vertex(0.18,0.76);
        vertex(0.04,0.76);
        vertex(0.00,0.09);
        endShape();
        popMatrix();
    },
    'L' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.00);
        vertex(0.12,0.00);
        vertex(0.12,0.56);
        bezierVertex(0.38,0.54,0.32,0.53,0.46,0.50);
        vertex(0.51,0.61);
        bezierVertex(0.40,0.66,0.16,0.69,0.00,0.69);
        vertex(0.00,0.00);
        endShape();
        popMatrix();
    },
    'M' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.17,0.06);
        vertex(0.30,0.06);
        vertex(0.42,0.47);
        vertex(0.54,0.01);
        vertex(0.65,0.01);
        vertex(0.87,0.72);
        vertex(0.75,0.77);
        vertex(0.60,0.35);
        vertex(0.48,0.69);
        vertex(0.36,0.67);
        vertex(0.23,0.32);
        vertex(0.13,0.75);
        vertex(0.00,0.74);
        vertex(0.17,0.06);
        endShape();
        popMatrix();
    },
    'N' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.00);
        vertex(0.11,0.00);
        vertex(0.40,0.45);
        vertex(0.38,0.05);
        vertex(0.49,0.03);
        vertex(0.53,0.64);
        vertex(0.42,0.67);
        vertex(0.12,0.24);
        vertex(0.17,0.62);
        vertex(0.06,0.64);
        vertex(0.00,0.00);
        endShape();
        popMatrix();
    },
    'O' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.40,0.00);
        bezierVertex(0.92,0.05,0.74,0.67,0.40,0.71);
        bezierVertex(-0.10,0.81,-0.14,0.05,0.40,0.00);
        
        vertex(0.40,0.11);
        bezierVertex(0.03,0.16,0.05,0.68,0.40,0.60);
        bezierVertex(0.68,0.51,0.70,0.14,0.40,0.11);
        vertex(0.40,0.00);
        endShape();
        popMatrix();
    },
    'P' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.00);
        bezierVertex(0.65,-0.08,0.73,0.39,0.16,0.48);
        vertex(0.17,0.66);
        vertex(0.05,0.66);
        vertex(0.00,0.00);
        
        vertex(0.12,0.12);
        vertex(0.14,0.37);
        bezierVertex(0.69,0.25,0.30,0.07,0.12,0.12);
        vertex(0.00,0.00);
        endShape();
        popMatrix();
    },
    'Q' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.40,0.01);
        bezierVertex(0.83,0.05,0.76,0.53,0.58,0.64);
        vertex(0.62,0.69);
        vertex(0.54,0.76);
        vertex(0.49,0.70);
        bezierVertex(-0.16,0.94,-0.13,0.00,0.40,0.01);
        
        vertex(0.40,0.12);
        bezierVertex(0.02,0.20,0.05,0.68,0.40,0.61);
        vertex(0.32,0.50);
        vertex(0.41,0.42);
        vertex(0.51,0.55);
        bezierVertex(0.69,0.38,0.60,0.16,0.40,0.12);
        vertex(0.40,0.01);
        endShape();
        popMatrix();
    },
    'R' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.00);
        bezierVertex(0.69,-0.08,0.67,0.34,0.35,0.46);
        vertex(0.59,0.53);
        vertex(0.57,0.64);
        vertex(0.17,0.53);
        vertex(0.18,0.65);
        vertex(0.06,0.66);
        vertex(0.00,0.00);
        
        vertex(0.13,0.12);
        vertex(0.16,0.40);
        bezierVertex(0.55,0.31,0.52,0.06,0.13,0.12);
        endShape();
        popMatrix();
    },
    'S' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.54,0.00);
        bezierVertex(0.34,-0.02,0.00,0.09,0.00,0.25);
        bezierVertex(0.00,0.51,0.37,0.40,0.35,0.42);
        bezierVertex(0.58,0.40,0.50,0.56,0.20,0.59);
        vertex(0.21,0.71);
        bezierVertex(0.31,0.71,0.60,0.65,0.61,0.45);
        bezierVertex(0.61,0.24,0.27,0.32,0.20,0.30);
        bezierVertex(0.00,0.25,0.27,0.08,0.55,0.12);
        vertex(0.54,0.00);
        endShape();
        popMatrix();
    },
    'T' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.07);
        vertex(0.49,0.01);
        vertex(0.49,0.13);
        vertex(0.32,0.15);
        vertex(0.32,0.67);
        vertex(0.19,0.67);
        vertex(0.19,0.17);
        vertex(0.00,0.19);
        vertex(0.00,0.07);
        endShape();
        popMatrix();
    },
    'U' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.06,0.00);
        vertex(0.17,0.00);
        bezierVertex(0.14,0.34,0.11,0.49,0.14,0.57);
        bezierVertex(0.14,0.62,0.50,0.62,0.50,0.57);
        bezierVertex(0.54,0.47,0.45,0.10,0.44,0.02);
        vertex(0.55,0.00);
        bezierVertex(0.70,0.58,0.69,0.75,0.34,0.74);
        bezierVertex(-0.08,0.75,-0.04,0.58,0.06,0.00);
        endShape();
        popMatrix();
    },
    'V' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.03);
        vertex(0.10,0.00);
        vertex(0.29,0.51);
        vertex(0.51,0.00);
        vertex(0.63,0.05);
        bezierVertex(0.42,0.51,0.40,0.64,0.38,0.72);
        vertex(0.26,0.74);
        bezierVertex(0.16,0.60,0.00,0.06,0.00,0.03);
        endShape();
        popMatrix();
    },
    'W' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.07);
        vertex(0.10,0.01);
        vertex(0.33,0.53);
        vertex(0.42,0.28);
        vertex(0.31,0.07);
        vertex(0.43,0.00);
        vertex(0.69,0.53);
        vertex(0.82,0.03);
        vertex(0.95,0.05);
        vertex(0.76,0.76);
        vertex(0.63,0.76);
        vertex(0.51,0.45);
        vertex(0.38,0.74);
        vertex(0.26,0.74);
        vertex(0.00,0.07);
        endShape();
        popMatrix();
    },
    'X' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.08,0.07);
        vertex(0.18,0.00);
        vertex(0.36,0.25);
        vertex(0.52,0.04);
        vertex(0.62,0.11);
        vertex(0.44,0.37);
        vertex(0.69,0.70);
        vertex(0.58,0.79);
        vertex(0.36,0.47);
        vertex(0.12,0.79);
        vertex(0.00,0.70);
        vertex(0.28,0.36);
        vertex(0.08,0.07);
        endShape();
        popMatrix();
    },
    'Y' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.00,0.10);
        vertex(0.07,0.00);
        vertex(0.35,0.21);
        vertex(0.56,0.02);
        vertex(0.64,0.10);
        vertex(0.43,0.32);
        vertex(0.43,0.81);
        vertex(0.29,0.81);
        vertex(0.29,0.32);
        vertex(0.00,0.10);
        endShape();
        popMatrix();
    },
    'Z' : function(s) {
        pushMatrix();
        
        scale(s);
        
        beginShape();
        vertex(0.04,0.05);
        vertex(0.47,0.00);
        vertex(0.51,0.10);
        vertex(0.19,0.59);
        vertex(0.57,0.59);
        vertex(0.57,0.73);
        vertex(0.07,0.73);
        vertex(0.00,0.63);
        vertex(0.33,0.14);
        vertex(0.05,0.17);
        vertex(0.04,0.05);
        endShape();
        popMatrix();
    },
    '.' : function(s) {
        pushMatrix();
        scale(s);
        beginShape();
        vertex(0.00,0.50);
        vertex(0.15,0.50);
        vertex(0.18,0.65);
        vertex(0.03,0.65);
        endShape();
        popMatrix();
    },
};
var spaceBetween = {
    ' ' : 0.50, //space
    '\n' : 0.00, //breakline
    'A' : 0.59, //A
    'B' : 0.57, //B
    'C' : 0.62, //C
    'D' : 0.56, //D
    'E' : 0.44, //E
    'F' : 0.38, //F
    'G' : 0.72, //G
    'H' : 0.59, //H
    'I' : 0.49, //I
    'J' : 0.61, //J
    'K' : 0.64, //K
    'L' : 0.51, //L
    'M' : 0.87, //M
    'N' : 0.54, //N
    'O' : 0.73, //O
    'P' : 0.54, //P
    'Q' : 0.72, //Q
    'R' : 0.59, //R
    'S' : 0.61, //S
    'T' : 0.49, //T
    'U' : 0.65, //U
    'V' : 0.63, //V
    'W' : 0.95, //W
    'X' : 0.69, //X
    'Y' : 0.64, //Y
    'Z' : 0.57, //Z
    '.' : 0.20, //.
};
var createLetter = function(c, x, y, s) {
    pushMatrix();
    translate(x, y);
    txtCharacters[c](s);
    popMatrix();
};
var fontTxt = function(txt, x, y, s, c) {
    var lineDis = 0;
    var space = 0;
    pushMatrix();
    if (c) {
        for (var i = 0; i < txt.length; i ++) {
            translate(-(s*spaceBetween[txt[i]]+2)/2,0);
        }
    }
    for (var i = 0; i < txt.length; i++) {
        if (txt[i]==='\n') {
            space = 0;
            lineDis += s*1;
        } else {
            createLetter(txt[i], x+space, y+lineDis, s);
            space += s*spaceBetween[txt[i]]+2;
        }
    }
    popMatrix();
};
// ] Custom Font --- By: Akbaba

// [
var diner = function(x, y, s1, s2) {
    
    pushMatrix();
    translate(x, y);
    scale(s1, s2);
    
    //Sign
    fill(125, 115, 100);
    stroke(45, 40, 30);
    strokeWeight(2);
    rect(-155, -105, 5, 50);
    rect(-45, -110, 5, 50);
    rect(3, -105, 5, 50);
    rect(70, -105, 5, 50);
    rect(115, -105, 5, 50);
    rect(200, -105, 5, 50);
    
    noStroke();
    fill(80, 130, 130);
    rect(-170, -124, 130, 20);
    rect(-5, -124, 80, 20);
    rect(110, -124, 95, 20);
    
    stroke(80, 130, 130);
    strokeWeight(0.2);
    fontTxt("CARROT KING DINER", -176, -128, 37);
    
    noStroke();
    fill(190, 150, 70);
    fontTxt("CARROT KING DINER", -176, -128, 37);
    
    //Roof
    stroke(30, 30, 30);
    fill(70, 110, 115);
    
    beginShape();
    
    vertex(225, -75);
    vertex(-170, -75);
    bezierVertex(-195, -75, -210, -60, -215, -35);
    vertex(225, -35);
    vertex(225, -75);
    
    endShape();
    
    //Dirty Stuff
    noStroke();
    var dirt = function(x, y, c, f1, f2, f3, f4){
       
        fill(c);
        randomSeed(4);
        
        for(var i = x; i < 13; i++){
            
            ellipse(i*30 - 175, y, 40, 20);
            ellipse(i*30 - 150, random(y + f1, y + f2), 5, 5);
            ellipse(i*33 - 195, random(y + f3, y + f4), 10, 10);
            
        }
        
        
    };
    
    dirt(0, -65, color(60, 105, 105), 10, 30, 5, 35);
    
    //Roof again
    stroke(0);
    strokeWeight(1);
    fill(80, 130, 135);
    for (var i = 0; i < 11; i ++) {
        rect(i*38-179, -77, 3, 42);
    }
    
    fill(120, 100, 50);
    rect(-225, -35, 450, 34);
    
    fill(70, 110, 115);
    rect(-230, -25, 455, 15);
    
    noStroke();
    fill(160, 130, 55);
    rect(-223, -33, 448, 7);
    
    //Walls
    fill(115, 110, 70);
    rect(-220, 0, 445, 100);
    
    fill(155, 128, 60);
    rect(-223, 95, 448, 10);
    
    fill(175, 145, 65);
    rect(-223, 95, 448, 3);
    
    fill(115, 110, 95);
    rect(-220, 105, 445, 35);
    
    dirt(-0.6, 115, color(110, 105, 90), 5, 10, 0, 20);
    
    stroke(110, 100, 85);
    for (var i = 1; i < 5; i ++) {
        line(-219, i*6+107, 224, i*6+107);
    }
    
    //Tiles
    var tiles = function(x, y, r, c) {
        
        pushMatrix();
        translate(x, y);
        
        for (var i = 0; i < r; i ++) {
        for (var e = 0; e < c; e ++) {
            
            var tx = i*22;
            var ty = e*22;
            
            stroke(170, 160, 100);
            noFill();
            rect(tx, ty, 15, 15);
            
            fill(165, 160, 110);
            triangle(tx + 15, ty, tx + 15, ty + 15, tx, ty);
            fill(145, 140, 90);
            triangle(tx, ty + 15, tx + 15, ty + 15, tx, ty);
            
        }
        }
        
        popMatrix();
        
    };
    
    tiles(-225, 6, 4, 4);
    tiles(160, 6, 3, 4);
    
    //Windows
    var win = function(x, y, s1, s2, stuff) {
        
        pushMatrix();
        translate(x, y);
        scale(s1, s2);
        
        stroke(85, 80, 70);
        fill(150, 175, 170);
        rect(0, 0, 85, 85);
        
        noStroke();
        
        if(stuff){
            fill(140, 160, 155);
            arc(0, 85, 35, 55, 270, 360);
            rect(30, 65, 15, 20);
            rect(50, 70, 10, 15);
            arc(85, 85, 15, 40, 182, 270);
        }
        
        fill(255, 255, 255, 25);
        quad(15, 0, 30, 1, 20, 85, 0, 85);
        quad(50, 0, 55, 1, 40, 85, 30, 85);
        quad(65, 0, 80, 1, 65, 85, 46, 85);
        
        strokeWeight(1);
        stroke(140, 160, 160);
        line(50, 1, 25, 50);
        line(1, 30, 35, 55);
        
        line(42, 15, 55, 20);
        line(55, 20, 60, 30);
        line(60, 30, 70, 1);
        line(35, 30, 40, 40);
        line(40, 40, 50, 45);
        line(50, 45, 60, 40);
        line(60, 40, 85, 60);
        line(35, 55, 30, 60);
        line(30, 60, 15, 50);
        line(15, 50, 10, 60);
        line(10, 60, 1, 60);
        
        line(35, 55, 45, 50);
        line(45, 50, 43, 65);
        line(43, 65, 55, 60);
        line(55, 60, 65, 70);
        
        popMatrix();
    };
    
    win(-137, 0, 1, 1.1, true);
    win(62, 0, 1, 1.1, true);
    
    var open_sign = function(x, y) {
        
        pushMatrix();
        translate(x,y);
        strokeWeight(3);
        stroke(65, 160, 190);
        noFill();
        
        //Circle thingies
        pushMatrix();
        translate(-40, -40);
        rotate(10);
        arc(-5, -5, 50, 25, 155, 295);
        arc(5, 5, 50, 25, -25, 115);
        popMatrix();
        
        //OPEN
        pushMatrix();
        translate(-70, -30);
        rotate(-5);
        fill(175, 75, 65);
        textAlign(LEFT);
        textFont(createFont("Comic Sans MS"), 22);
        text("OP  N", 0, 0);
        fill(135, 145, 135);
        text("E", 28, 0);
        popMatrix();
        
        popMatrix();
        
    };
    
    open_sign(-50, 80);
    
    var bar = function(x) {
        
        pushMatrix();
        
        translate(x, 0);
        stroke(85, 80, 65);
        fill(135, 130, 120);
        rect(0, 0, 7.5, 94);
        
        popMatrix();
        
    };
    
    bar(-140);
    bar(-53);
    bar(55);
    bar(145);
    
    //Door
    noStroke();
    fill(80, 75, 60);
    rect(-45, 0, 100, 140);
    
    stroke(66, 58, 51);
    fill(101, 93, 83);
    rect(-38, 10, 86, 129);
    
    win(-31, 20, 0.85, 1.3);
    
    noStroke();
    fill(0, 0, 0, 30);
    rect(-45, 0, 100, 30);
    
    var handle = function(x, y) {
        
        pushMatrix();
        
        translate(x, y);
        stroke(70, 65, 60);
        fill(130, 125, 105);
        rect(0, 0, 80, 8);
        
        popMatrix();
        
    };
    
    handle(-35, 70);
    handle(-35, 85);
    
    popMatrix();
};
diner(133, 76, 0.5, 0.5);
// ] Diner --- By: Crystal

// [
var cinema = function(x, y, s) {
    textAlign(CENTER,CENTER);
    textFont(createFont("Bahnschrift SemiBold"));
    
    // move canvas to correct spot
    pushMatrix();
    translate(x,y);
    scale(s);
    
    // colors to be used
    var b = color(111, 89, 57);
     
    rectMode(CENTER);
    
    // outline
    stroke(42, 41, 33);
    strokeWeight(2);
    
    // base
    fill(207, 181, 136);
    rect(0,-55,550,370,2);
    
    // sides
    fill(95, 54, 42);
    rect(-270,-59,30,395);
    rect(270,-59,30,395);
    // brick sections
    rect(205,54,100,168);
    rect(-206,54,99,168);
    rect(0,54,115,168);
    
    // stones
    fill(109, 102, 87);
    rect(0,-234,510,10);
    rect(270,-255,34,10);
    rect(-270,-255,34,10);
    
    // metal on top
    fill(92, 148, 114);
    rect(0,-45,511,40);
    fill(62, 97, 76);
    rect(0,-45,510,20);
    
    fill(187, 80, 69);
    
    // {
    
    // arrow left
    beginShape();
    vertex(-255,-200);
    vertex(-175,-140);
    vertex(-97,-200);
    vertex(-97,-150);
    vertex(-175,-90);
    vertex(-255,-150);
    endShape(CLOSE);
    
    // arrow right
    beginShape();
    vertex(255,-200);
    vertex(175,-140);
    vertex(97,-200);
    vertex(97,-150);
    vertex(175,-90);
    vertex(255,-150);
    endShape(CLOSE);
    
    // details of arrows
    fill(120, 52, 44);
    
    // left
    beginShape();
    vertex(-255,-188);
    vertex(-175,-128);
    vertex(-97,-188);
    vertex(-97,-162);
    vertex(-175,-102);
    vertex(-255,-161);
    endShape(CLOSE);
    
    // right
    beginShape();
    vertex(255,-188);
    vertex(175,-128);
    vertex(97,-188);
    vertex(97,-162);
    vertex(175,-102);
    vertex(255,-161);
    endShape(CLOSE);
    
    // } orange arrows
    
    // big metal
    fill(80, 134, 100);
    rect(0,-146,215,205);
    fill(63, 104, 79);
    rect(0,-146,195,185);
     
    // orange sections
    fill(178, 76, 58);
    rect(0,-160,150,280,75);
    fill(134, 58, 43);
    rect(0,-158,130,265,75);
     
    
    // lines b/c why not {
    stroke(150);
    strokeWeight(0.75);
    // arrows
    stroke(20);
    strokeWeight(0.5);
    //left
    line(-250,-183,-250,-157);
    line(-240,-183+6,-240,-157+6);
    line(-230,-183+13,-230,-157+13);
    line(-220,-183+21,-220,-157+21);
    line(-210,-183+28,-210,-157+29);
    line(-200,-183+36,-200,-157+37);
    line(-190,-183+45,-190,-157+41);
    line(-180,-183+51,-180,-157+49);
    line(-170,-183+51,-170,-157+49);
    line(-160,-183+45,-160,-157+41);
    line(-150,-183+36,-150,-157+33);
    line(-140,-183+28,-140,-157+26);
    line(-130,-183+21,-130,-157+19);
    line(-120,-183+13,-120,-157+14);
    line(-110,-183+6,-110,-157+4);
    //right
    line(250,-183,250,-157);
    line(240,-183+6,240,-157+6);
    line(230,-183+13,230,-157+13);
    line(220,-183+21,220,-157+21);
    line(210,-183+28,210,-157+29);
    line(200,-183+36,200,-157+37);
    line(190,-183+45,190,-157+41);
    line(180,-183+51,180,-157+49);
    line(170,-183+51,170,-157+49);
    line(160,-183+45,160,-157+41);
    line(150,-183+36,150,-157+33);
    line(140,-183+28,140,-157+26);
    line(130,-183+21,130,-157+19);
    line(120,-183+13,120,-157+14);
    line(110,-183+6,110,-157+4);
    //big orange circle rectangle thing
    for(var i = 2; i < 20; i++){
     line(-65,i*10-255,65,i*10-255);
    }
    line(-62,-245,62,-245);
    line(-60,-255,62,-255);
    line(-55,-265,55,-265);
    line(-45,-275,45,-275);
    // }
    
    stroke(0);
    strokeWeight(2);
    
    // darker background 4 the doors
    fill(69, 39, 24);
    rect(106,64,97,140);
    rect(-108,64,97,140);
    
    // frames
    fill(97, 88, 75);
     // door (right)
    rect(106,70,85,125);
     // door (left)
    rect(-108,70,85,125);
    stroke(115, 106, 93);
     // right
    rect(106,116,73,16);
     //left
    rect(-108,116,73,16);
    stroke(0);
    
    // window
    var win = function(x, y, s1, s2, stuff) {
        pushMatrix();
        translate(x, y);
        scale(s1, s2);
        
        stroke(86,81,71);
        fill(150, 173, 169);
        rect(42, 42, 85, 85);
        
        noStroke();
        if (stuff) {
            fill(137, 159, 156);
            arc(1,85,35,55,270,360);
            rect(30,65,17,20);
            rect(50,70,10,15);
            arc(84,85,14,42,180,270);
        }
        
        fill(255, 255, 255, 25);
        quad(15, 1, 30, 1, 20, 84, 0, 84);
        quad(50, 1, 55, 1, 37, 84, 31, 84);
        quad(65, 1, 80, 1, 64, 84, 46, 84);
        
        strokeWeight(1);
        stroke(139, 160, 157);
        line(50, 1, 25, 50);
        line(1, 30, 35, 55);
        
        line(42, 15, 55, 20);
        line(55, 20, 60, 30);
        line(60, 30, 70, 1);
        line(35, 30, 40, 40);
        line(40, 40, 50, 45);
        line(50, 45, 60, 40);
        line(60, 40, 85, 60);
        line(35, 55, 30, 60);
        line(30, 60, 15, 50);
        line(15, 50, 10, 60);
        line(10, 60, 1, 60);
        
        line(35, 55, 45, 50);
        line(45, 50, 43, 65);
        line(43, 65, 55, 60);
        line(55, 60, 65, 70);
        
        popMatrix();
    };
    win(75, 20, 0.78, 0.98, false);
    win(-139, 20, 0.78, 0.98, false);
    win(-57, 3, 1.34, 0.98, false);//main
    
    //window shadow
    fill(0, 50);
    rect(107,61,65,80);
    rect(-108,61,65,80);
    
    var handle = function(x, y) {
        pushMatrix();
        translate(x, y);
        stroke(67, 67, 61);
        fill(98, 88, 76);
        rect(0, 0, 75, 7, 5);
        popMatrix();
    };
    handle(-108, 60);
    handle(-108, 80);
    handle(107, 60);
    handle(107, 80);
    
    stroke(0);
    strokeWeight(2);
    
    // wooden boards
    stroke(48, 37, 20);
    fill(69, 53, 27);
    pushMatrix();
    translate(-102,48);
    rotate(5);
    rect(0,51,80,15);
    rotate(5);
    rect(-8,6,80,15);
    rotate(-20);
    rect(-6,-16,80,15);
    popMatrix();
    
    // out of business sign
    fill(155, 138, 86);
    stroke(240);
    rect(0,25,66,40,5);
    fill(194, 207, 204);
    textSize(13);
    text(" OUT OF \nBUSINESS", -0,25);
    stroke(0);
     
    // green stuff
     strokeWeight(1.6);
     fill(80,134,100);
     // left arrow
      rect(-175,-167,30,165,100);
     // right arrow
      rect(175,-167,30,165,100);
     // fill in left arrow
      fill(63, 104, 79);
      rect(-175,-167,16,150,100);
     // fill in right arrow
      rect(175,-167,16,150,100);
     // top window thing
      fill(56, 91, 68);
      rect(0,0,120,8);
     // bottom window thing
      fill(91, 152, 114);
      rect(0,90,130,8);
     // big cimema sign {
      fill(80, 134, 100);
      strokeWeight(2.5);
      beginShape();
       vertex(40,-70);
       vertex(40,-315);
       vertex(30,-315);
       vertex(30,-340);
       vertex(10,-340);
       vertex(10,-350);
       vertex(-10,-350);
       vertex(-10,-340);
       vertex(-30,-340);
       vertex(-30,-315);
       vertex(-40,-315);
       vertex(-40,-70);
      endShape(CLOSE);
      fill(63, 104, 79);
      stroke(0);
      strokeWeight(1);
      beginShape();
       vertex(30,-70);
       vertex(30,-305);
       vertex(20,-305);
       vertex(20,-330);
       vertex(2,-330);
       vertex(2,-340);
       vertex(-2,-340);
       vertex(-2,-330);
       vertex(-20,-330);
       vertex(-20,-305);
       vertex(-30,-305);
       vertex(-30,-70);
      endShape(CLOSE);
      // }
     
     // big sign text {
      // c
       noFill();
       stroke(197, 85, 64);
       strokeWeight(7);
       ellipse(1,-307,30,30);
       fill(63,104,79);
       noStroke();
       rect(9,-306,20,12);
      // i
       fill(197, 85, 64);
       stroke(197, 85, 64);
       rect(0,-267,1,25);
       rect(0,-280,25,1);
       rect(0,-250,25,1);
      // n
       rect(-10,-225,1,25);
       rect(10,-225,1,25);
       strokeWeight(7);
       line(-7,-236,9,-212);
      // e
       rect(-10,-182,1,30);
       rect(5,-197,14,1);
       rect(5,-168,14,1);
       rect(2,-182,10,1);
      // m
       rect(-15,-141,1,27);
       rect(16,-141,1,27);
       strokeWeight(7);
       line(-11,-153,0,-140);
       line(15,-153,0,-140);
      // a
       rect(0,-103,18,1,20);
       strokeWeight(7);
       line(-16,-88,0,-124);
       line(16,-88,0,-124);
      // }
       
     strokeWeight(2);
     stroke(0);
     fill(185, 79, 60);
     rect(0,-45,335,75);
     // white sign
      fill(214, 212, 197);
      rect(0,-45,315,55);
     // sign lines
      stroke(161, 160, 150);
      strokeWeight(0.75);
      line(-156,-65,156,-65);
      line(-156,-49,156,-49);
      line(-156,-36,156,-36);
      line(-156,-24,156,-24);
    
     // sign text
      fill(0);
      textSize(20);
      text("NIGHT  OF THE LIVING CARROTS\nCARROTS  OF FIRE",0,-45);

    // metal dots {
     // thing behind cinema sign
     fill(91, 152, 114);
      noStroke();
      stroke(0);
      ellipse(85,-230,10,10);
      ellipse(85,-210,10,10);
      ellipse(85,-190,10,10);
      ellipse(85,-170,10,10);
      ellipse(85,-150,10,10);
      ellipse(85,-130,10,10);
      ellipse(85,-110,10,10);
      ellipse(85,-90,10,10);
      
      ellipse(-85,-230,10,10);
      ellipse(-85,-210,10,10);
      ellipse(-85,-190,10,10);
      ellipse(-85,-170,10,10);
      ellipse(-85,-150,10,10);
      ellipse(-85,-130,10,10);
      ellipse(-85,-110,10,10);
      ellipse(-85,-90,10,10);
     // thing behind white sign
      ellipse(175,-45,10,10);
      ellipse(195,-45,10,10);
      ellipse(215,-45,10,10);
      ellipse(235,-45,10,10);
      ellipse(-175,-45,10,10);
      ellipse(-195,-45,10,10);
      ellipse(-215,-45,10,10);
      ellipse(-235,-45,10,10);
     // thing behind right arrow
      ellipse(175,-230,10,10);
      ellipse(175,-210,10,10);
      ellipse(175,-190,10,10);
      ellipse(175,-170,10,10);
      ellipse(175,-150,10,10);
      ellipse(175,-130,10,10);
      ellipse(175,-110,10,10);
     // thing behind left arrow
      ellipse(-175,-230,10,10);
      ellipse(-175,-210,10,10);
      ellipse(-175,-190,10,10);
      ellipse(-175,-170,10,10);
      ellipse(-175,-150,10,10);
      ellipse(-175,-130,10,10);
      ellipse(-175,-110,10,10);
      // }
    
    // yellow dots {
     fill(240, 199, 128);
     ellipse(0,-77,7,7);
     ellipse(20,-77,7,7);
     ellipse(40,-77,7,7);
     ellipse(60,-77,7,7);
     ellipse(80,-77,7,7);
     ellipse(100,-77,7,7);
     ellipse(120,-77,7,7);
     ellipse(140,-77,7,7);
     ellipse(161,-77,7,7);
     
     ellipse(-20,-77,7,7);
     ellipse(-40,-77,7,7);
     ellipse(-60,-77,7,7);
     ellipse(-80,-77,7,7);
     ellipse(-100,-77,7,7);
     ellipse(-120,-77,7,7);
     ellipse(-140,-77,7,7);
     ellipse(-161,-77,7,7);
     
     ellipse(0,-12,7,7);
     ellipse(20,-12,7,7);
     ellipse(40,-12,7,7);
     ellipse(60,-12,7,7);
     ellipse(80,-12,7,7);
     ellipse(100,-12,7,7);
     ellipse(120,-12,7,7);
     ellipse(140,-12,7,7);
     ellipse(161,-12,7,7);
     
     ellipse(-20,-12,7,7);
     ellipse(-40,-12,7,7);
     ellipse(-60,-12,7,7);
     ellipse(-80,-12,7,7);
     ellipse(-100,-12,7,7);
     ellipse(-120,-12,7,7);
     ellipse(-140,-12,7,7);
     ellipse(-161,-12,7,7);
     
     ellipse(163,-63,7,7);
     ellipse(163,-63,7,7);
     ellipse(163,-48,7,7);
     ellipse(163,-30,7,7);
     
     ellipse(-162,-63,7,7);
     ellipse(-162,-63,7,7);
     ellipse(-162,-48,7,7);
     ellipse(-162,-30,7,7);
     // }

    // speaker
     fill(131, 118, 103);
     ellipse(0,65,30,30);
     fill(111, 100, 86);
     ellipse(0,65,20,20);
     fill(51, 51, 51);
     rect(0,71,14,2);
     rect(0,59,14,2);
     rect(0,65,16,2);

    // broken glass
     stroke(100);
     line(83,32,121,52);
     line(116,25,109,57);
     line(76,92,125,80);
     line(83,89,132,96);
     line(83,51,136,70);
     
    // idk the things with the wood or something
     fill(b);
     stroke(0);
     strokeWeight(2);
     beginShape();
     vertex(-254,-109);
     vertex(-248,-103);
     vertex(-248,-112);
     vertex(-243,-110);
     vertex(-239,-115);
     vertex(-242,-121);
     vertex(-238,-123);
     vertex(-241,-130);
     vertex(-232,-132);
     vertex(-254,-148);
     endShape(CLOSE);
     
     beginShape();
     vertex(-109,-228);
     vertex(-136,-228);
     vertex(-130,-220);
     vertex(-137,-211);
     vertex(-126,-210);
     vertex(-134,-200);
     vertex(-124,-195);
     vertex(-123,-191);
     vertex(-113,-201);
     vertex(-109,-201);
     endShape(CLOSE);
     
     beginShape();
     vertex(109,-228);
     vertex(141,-228);
     vertex(132,-219);
     vertex(135,-212);
     vertex(135,-203);
     vertex(120,-193);
     vertex(109,-204);
     endShape(CLOSE);
     
     beginShape();
     vertex(254,-67);
     vertex(254,-103);
     vertex(245,-95);
     vertex(238,-98);
     vertex(227,-87);
     vertex(215,-86);
     vertex(225,-65);
     endShape(CLOSE);
    
    
    //Briks
    noStroke();
    fill(87, 50, 35);
    rect(-225,5,30,15);
    rect(-192,5,30,15);
    rect(-205,22,30,15);
    rect(-217,39,30,15);
    rect(225,35,30,15);
    rect(192,35,30,15);
    rect(205,52,30,15);
    rect(217,69,30,15);
    
    rectMode(CORNER);
    popMatrix();
};
cinema(235, 444, 0.4);
// ] Cinema --- By: Sunny Starlight

// [
var charlies = function(x,y,s) {
    pushMatrix();
    translate(x,y);
    scale(s);
    textAlign(CENTER,CENTER);
    
    var win = function(x, y, s1, s2, stuff) {
        pushMatrix();
        translate(x, y);
        scale(s1, s2);
        translate(-85/2,-85/2);
        stroke(86,81,71);
        fill(145,166,164);
        rect(0, 0, 85, 85);
        
        noStroke();
        if (stuff) {
            fill(137, 159, 156);
            arc(1,85,35,55,270,360);
            rect(30,65,17,20);
            rect(50,70,10,15);
            arc(84,85,14,42,180,270);
        }
        
        fill(255, 255, 255, 45);
        quad(15, 1, 30, 1, 20, 84, 0, 84);
        quad(50, 1, 55, 1, 37, 84, 31, 84);
        quad(65, 1, 80, 1, 64, 84, 46, 84);
        
        strokeWeight(1);
        stroke(129, 148, 145);
        line(50, 1, 25, 50);
        line(1, 30, 35, 55);
        
        line(42, 15, 55, 20);
        line(55, 20, 60, 30);
        line(60, 30, 70, 1);
        line(35, 30, 40, 40);
        line(40, 40, 50, 45);
        line(50, 45, 60, 40);
        line(60, 40, 85, 60);
        line(35, 55, 30, 60);
        line(30, 60, 15, 50);
        line(15, 50, 10, 60);
        line(10, 60, 1, 60);
        
        line(35, 55, 45, 50);
        line(45, 50, 43, 65);
        line(43, 65, 55, 60);
        line(55, 60, 65, 70);
        
        popMatrix();
    };
    
    //BOTTOM PART
    strokeWeight(2);
    stroke(39,38,33);
    fill(68, 98, 109);
    rect(-250,-250,500,250);//actual thing
    stroke(74, 109, 115);
    for (var i = 0; i < 8; i ++) {
        line(-248,i*28-222,248,i*28-222);
    }
    for (var i = 0; i < 5; i ++) {
        for (var e = 0; e < 5; e ++) {
            line(i*100-200,e*56-248,i*100-200,e*56-224);
        }
    }
    for (var i = 0; i < 4; i ++) {
        for (var e = 0; e < 4; e ++) {
            line(i*100-150,e*56-220,i*100-150,e*56-196);
        }
    }
    
    strokeWeight(1);
    stroke(0, 0, 0);
    fill(129,119,107);
    rect(-180,-250,360,185,1);
    win(-120, -203, 1.2, 0.9);
    win(0, -203, -1.4, -0.9);
    win(120, -203, -1.2, 0.9);
    win(-120, -115, -1.2, -0.9);
    win(120, -115, 1.2, -0.9);
    
    stroke(0, 0, 0);
    fill(78,73,93);
    rect(-60,-155,120,155);//door
    fill(47,62,70);
    rect(-48,-140,96,104);
    win(0, -88, 1, 1.1);
    stroke(39,38,33);
    fill(128,117,103);
    rect(-25,-28,50,20);
    fill(77,73,63);
    textFont(createFont("Arial Black"),15);
    text("123",0,-18);
    noStroke();
    fill(97,90,83);
    ellipse(-18,-18,6,6);
    ellipse(18,-18,6,6);
    var handle = function(x, y) {
        pushMatrix();
        translate(x, y);
        stroke(67, 67, 61);
        fill(129,119,107);
        rect(0, 0, 110, 7, 5);
        popMatrix();
    };
    handle(-55, -65);
    fill(0, 30);
    noStroke();
    rect(-250,-250,500,20);
    
    //MIDDLE PART
    strokeWeight(2);
    stroke(39,38,33);
    fill(58,85,94);
    rect(-250,-310,500,60);
    fill(156,156,139);
    rect(-255,-310,510,10);
    rect(-255,-293,50,10);
    rect(-255,-277,50,10);
    rect(205,-293,50,10);
    rect(205,-277,50,10);
    rect(-255,-260,510,10);
    textFont(createFont("Arial Black"),30);
    fill(39,38,33);
    text("CARROT SURPLUS CO.",-2,-278);
    fill(156,156,139);
    text("CARROT SURPLUS CO.",0,-280);
    
    //TOP PART
    fill(159,133,70);
    rect(-250,-450,500,140);
    
    var bar = function(x,y,r) {
        pushMatrix();
        translate(x,y);
        rotate(r);
        stroke(61, 50, 27);
        strokeWeight(1);
        fill(156,130,68);
        rect(0,0,15,140);
        fill(196,163,85);
        noStroke();
        rect(12,0,2,140);
        fill(130,109,53);
        rect(-3,0,3,140);
        popMatrix();
    };
    for (var i = 0; i < 13; i ++) {
        bar(i*40-246,-450);
    }
    
    textFont(createFont("Segoe Script Bold"),70);
    fill(0, 0, 0, 70);
    text("Charlies",-8,-374);
    fill(190,158,82);
    text("Charlies",-2,-382);
    text("Charlies",2,-382);
    text("Charlies",2,-378);
    text("Charlies",-2,-378);
    fill(36,30,14);
    text("Charlies",0,-380);
    stroke(39,38,33);
    fill(167,139,73);
    strokeWeight(1);
    rect(-250,-460,500,10);
    strokeWeight(2);
    line(-250,-310,250,-310);
    line(-250,-460,250,-460);
    line(250,-460,250,-368);
    line(-250,-460,-250,-368);
    
    popMatrix();
};
charlies(478,204,0.4);
// ] Charlies --- By: Akbaba

// [
var directionalSign = function(x, y, s, mess, messSize, dir) {
    pushMatrix();
    translate(x, y);//moves the whole thing
    scale(s);//scales the whole thing
    
    pushMatrix();
    scale(dir, 1);//flips it according to `dir`
    
    stroke(50);
    strokeWeight(2.5);
    
    fill(61, 138, 99);
    rect(-25,-25,50,15);
    quad(-24,-36,24,-36,17,-59,-17,-59);
    quad(-15,-68,15,-68,9,-254,-9,-253);
    
    fill(90, 189, 140);
    rect(-27,-10,54,10,5);
    rect(-27,-36,54,10,5);
    rect(-21,-69,42,10,5);
    rect(-17,-217,34,10,5);
    rect(-17,-254,34,10,5);
    
    fill(51, 158, 103);
    ellipse(0,-267,30,30);
    rect(-25,-236,15,10);
    
    fill(29, 161, 93);
    rect(-12,-239,24,16);
    
    fill(74, 184, 127);
    strokeWeight(3);
    pushMatrix();
    translate(0, -124);
    beginShape();
    vertex(-22,-115);
    vertex(-22,-99);
    vertex(-31,-94);
    vertex(-33,-86);
    vertex(-130,-86);
    vertex(-132,-96);
    vertex(-143,-99);
    vertex(-143,-117);
    vertex(-133,-122);
    vertex(-132,-131);
    vertex(-33,-131);
    vertex(-31,-121);
    endShape(CLOSE);
    
    fill(54, 138, 93);
    beginShape();
    vertex(-29,-113);
    vertex(-29,-102);
    vertex(-38,-97);
    vertex(-40,-92);
    vertex(-125,-92);
    vertex(-128,-101);
    vertex(-138,-103);
    vertex(-138,-113);
    vertex(-129,-116);
    vertex(-127,-125);
    vertex(-38,-125);
    vertex(-37,-119);
    endShape(CLOSE);
    popMatrix();
    
    stroke(75);
    line(-6,-201,-8,-74);
    line(6,-201,8,-74);
    line(0,-201,0,-76);
    
    fill(79, 179, 117);
    noStroke();
    ellipse(0,-271,15,15);
    
    popMatrix();
    
    fill(250);
    textFont(createFont("Bahnschrift SemiBold", messSize));
    textAlign(CENTER);
    text(mess,-81*dir,-227);
    
    popMatrix();
};
directionalSign(459, 500, 0.6, "CARROT FARM", 14, 1);
// ] Street sign --- By: Sunny Starlight

// [

/**
Credit for rounded shapes here: https://www.khanacademy.org/computer-programming/rounded-shapes/5328225744928768
**/

textAlign(CENTER);
strokeCap(SQUARE);

var CIF = createFont("arial black Bold Italic");

var RoundedShape = (function() {
    RoundedShape = function() {};
    RoundedShape.getPoints = function(x1, y1, x2, y2) {
            var h = dist(x1, y1, x2, y2);
            var mag = {
                x: (x2 - x1) / h,
                y: (y2 - y1) / h
            };
        
            return {
                x: x1,
                y: y1,
                h: h,
                mag: mag
            };
    };
    RoundedShape.draw = function(_coords, _curves) {
        var coords = [];
        for(var i = 0; i < _coords.length; i+= 2) {
            if(i === _coords.length - 2) {
                coords.push(this.getPoints(_coords[i], _coords[i+1], _coords[0], _coords[1]));
            }
            else {
                coords.push(this.getPoints(_coords[i], _coords[i+1], _coords[i+2], _coords[i+3]));
            }
        }
        var curves, nodes;
        if(_curves.length === 1) {
            curves = new Array((_coords.length/2)).fill(_curves[0]);
            nodes = new Array((_coords.length/2)).fill(_curves[0] * 0.5);
        }
        else {
            curves = new Array((_coords.length/2)).fill(0);
            nodes = new Array((_coords.length/2)).fill(0);

            for(var i = 0; i < _curves.length; i++) {
                curves[i] = _curves[i];
                nodes[i] = _curves[i] * 0.5;
            }
        }
    
        beginShape();
            vertex(coords[0].x + coords[0].mag.x * (coords[0].h * curves[0]), coords[0].y + coords[0].mag.y * (coords[0].h * curves[0]));
            for(var i = 0; i < coords.length; i++) {
                var index = (i === coords.length-1) ? 0 : i+1;
                vertex(coords[i].x + coords[i].mag.x * (coords[i].h * (1-curves[index])), coords[i].y + coords[i].mag.y * (coords[i].h * (1-curves[index])));
                bezierVertex(
                    coords[i].x + coords[i].mag.x * (coords[i].h * (1-nodes[index])), coords[i].y + coords[i].mag.y * (coords[i].h * (1-nodes[index])),
                    coords[index].x + coords[index].mag.x * (coords[index].h * nodes[index]), coords[index].y + coords[index].mag.y * (coords[index].h * nodes[index]),
                    coords[index].x + coords[index].mag.x * (coords[index].h * curves[index]), coords[index].y + coords[index].mag.y * (coords[index].h * curves[index])
                );
            }
        endShape();
    };
    return RoundedShape;
})();

var carrotlandSign = function(x, y, s, sy) {
    strokeCap(SQUARE);
    pushMatrix();
        translate(x, y);
        scale(s, sy);
        
        // legs
        var leg = function(x, y) {
            pushMatrix();
            translate(x,y);
            stroke(41, 37, 30);
            strokeWeight(3);
            
            //feet
            fill(79, 82, 74);
            rect(-18, -8, 36, 15);
            
            //left leg
            fill(115, 98, 67);
            beginShape();
                vertex(-13, -8);
                vertex(-13, -19);
                vertex(-7, -19);
                vertex(-7, -336);
                vertex(7, -336);
                vertex(7, -19);
                vertex(13, -19);
                vertex(13, -8);
            endShape();
            
            noStroke();
            fill(151, 131, 90);
            
            //left leg shade
            beginShape();
                vertex(3, -8);
                vertex(3, -19);
                vertex(3, -19);
                vertex(3, -335);
                vertex(6, -335);
                vertex(6, -19);
                vertex(12, -19);
                vertex(12, -8);
            endShape();
            
            //feet shade
            strokeWeight(3);
            
            stroke(122, 118, 111);
            line(16, -6, 16, 6);
            line(16, -5, -16, -5);
            
            stroke(90, 85, 76);
            line(-15, -4, -15, 6);
            
            //leg center shade
            strokeWeight(4);
            stroke(133, 111, 77);
            line(2, -8, 2, -335);
            popMatrix();
        };
        leg(-50,-8);
        leg(50,-8);
        
        // sign
        fill(152, 118, 52);
        stroke(41, 37, 30);
        strokeWeight(2);
        
        beginShape();
            vertex(-90, -467);
            vertex(-76, -483);
            vertex(-117, -513);//
            vertex(-67, -503);
            vertex(-72, -538);
            vertex(-31, -512);
            vertex(31, -512);
            vertex(72, -538);
            vertex(67, -503);
            vertex(117, -513);//
            vertex(76, -483);
            vertex(90, -467);
        endShape();
        
        // leaf -38
        fill(68, 88, 66);
        beginShape();
            vertex(-5, -539);
            bezierVertex(-14, -540, 1, -556, -41, -572);
            bezierVertex(-6, -582, -7, -560, -6, -562);
            vertex(0, -582);
            vertex(6, -562);
            bezierVertex(6, -560, 6, -582, 41, -572);
            bezierVertex(1, -556, 14, -540, 5, -539);
        endShape();
        
        noStroke();
        
        fill(126, 101, 48);
        rect(-55, -543, 100, 135, 74);
        
        fill(177, 113, 46);
        rect(-50, -546, 100, 135, 50);
        
        strokeWeight(1);
        stroke(143, 94, 39);
        
        line(-40, -530, 40, -530);
        line(-50, -510, 50, -510);
        line(-50, -490, 50, -490);
        
        // main part
        strokeWeight(14);
        
        stroke(41, 37, 30);
        RoundedShape.draw(
            [-129, -470, -95, -332, 95, -332, 129, -470], [0.1] 
        );
        
        stroke(177, 143, 61);
        fill(134, 111, 54);
        RoundedShape.draw(
            [-126, -467, -93, -335, 93, -335, 126, -467], [0.1] 
        );
        
        // shading on the main part
        strokeCap(ROUND);
        stroke(100, 81, 44);
        
        strokeWeight(4);
        line(-114, -459, 114, -459);
        line(86, -343, 114, -457);
        
        strokeWeight(2);
        line(-86, -343, 86, -343);
        line(-86, -343, -115, -459);
        
        // weathering spots
        pushMatrix();
        translate(-47,0);
        scale(0.91,1);
        fill(93, 74, 38);
        noStroke();
        
        arc(-73, -457, 35, 35, 0, 79);
        ellipse(-62, -443, 10, 10);
        ellipse(-58, -451, 12, 12);
        
        ellipse(-43, -454, 8, 8);
        arc(-65, -424, 15, 15, 254, 440);
        
        arc(-45, -346, 35, 35, 254, 360);
        ellipse(-30, -353, 20, 20);
        
        ellipse(-42, -372, 10, 10);
        ellipse(-30, -368, 8, 8);
        
        ellipse(-23, -411, 18, 18);
        ellipse(-17, -406, 12, 12);
        ellipse(-36, -402, 8, 8);
        
        arc(56, -343, 25, 25, 180, 360);
        arc(43, -343, 14, 17, 180, 360);
        
        ellipse(115, -363, 10, 10);
        ellipse(101, -360, 8, 8);
        
        ellipse(111, -391, 12, 12);
        
        ellipse(90, -414, 19, 19);
        ellipse(83, -407, 10, 10);
        ellipse(90, -405, 12, 12);
        
        ellipse(26, -392, 12, 12);
        ellipse(30, -385, 8, 8);
        ellipse(33, -395, 10, 10);
        ellipse(11, -403, 8, 8);
        
        ellipse(167, -451, 12, 12);
        
        arc(125, -458, 30, 30, 0, 180);
        
        ellipse(133, -443, 12, 12);
        ellipse(102, -451, 9, 9);
        
        arc(34, -458, 20, 20, 0, 180);
        
        ellipse(42, -451, 10, 10);
        ellipse(19, -451, 9, 9);
        
        arc(159, -386, 20, 20, 100, 281);
        arc(154, -375, 20, 20, 100, 281);
        
        ellipse(147, -383, 12, 12);
        ellipse(135, -395, 10, 10);
        ellipse(151, -407, 8, 8);
        popMatrix();
        
        // text
        textFont(createFont("arial black Bold Italic"));
        textAlign(CENTER, CENTER);
        textSize(47);
        
        fill(177, 113, 46);
        text("CARR  T", 0, -427);
        
        fill(99, 78, 37);
        text("O", 58, -427);
        
        textSize(40);
        
        fill(178, 144, 62);
        text("I  LAND", 0, -380);
        
        fill(94, 75, 36);
        text("S", -54, -380);
        
        textSize(53);
        
        fill(115, 80, 34);
        text("24", -1, -506);
        
        textSize(50);
        
        fill(138, 92, 37);
        text("24", 0, -507);
        
        // cracks
          // left to right
        pushMatrix();
        translate(-43,0);
        strokeWeight(1);
        stroke(121, 97, 45);
        noFill();
        
        line(-45, -491, -36, -495);
        line(-33, -489, -36, -495);
        line(-29, -491, -24, -490);
        line(-29, -491, -33, -490);
        line(-20, -496, -25, -490);
        
        arc(-13, -496, 12, 5, 0, 180);
        
          // middle
        line(26, -550, 33, -551);
        line(35, -555, 33, -551);
        line(35, -555, 43, -555);
        line(46, -562, 43, -555);
        line(46, -562, 50, -562);
        line(39, -562, 40, -555);
        line(39, -562, 41, -568);
        
        line(62, -561, 59, -557);
        line(62, -561, 59, -566);
        line(62, -575, 59, -566);
        
          // right
        line(95, -496, 99, -499);
        line(100, -493, 99, -499);
        line(100, -493, 106, -487);
        line(109, -490, 106, -487);
        line(109, -490, 116, -487);
        line(109, -490, 110, -495);
        line(117, -496, 110, -495);
        line(117, -496, 121, -508);
        popMatrix();

    popMatrix();
    strokeCap(ROUND);
};

carrotlandSign(540, 500, 0.3);

// ] Main sign --- By: BrenErso

// [
/**
Credit for rounded shapes here: https://www.khanacademy.org/computer-programming/rounded-shapes/5328225744928768
**/

rectMode(CENTER);
textAlign(CENTER);

var CIF = createFont("arial black Bold Italic");
var GT = createFont("arial black Bold");
var CS = createFont("cursive Italic");
var CS2 = createFont("arial Bold");

var RoundedShape = (function() {
    RoundedShape = function() {};
    RoundedShape.getPoints = function(x1, y1, x2, y2) {
            var h = dist(x1, y1, x2, y2);
            var mag = {
                x: (x2 - x1) / h,
                y: (y2 - y1) / h
            };
        
            return {
                x: x1,
                y: y1,
                h: h,
                mag: mag
            };
    };
    RoundedShape.draw = function(_coords, _curves) {
        var coords = [];
        for(var i = 0; i < _coords.length; i+= 2) {
            if(i === _coords.length - 2) {
                coords.push(this.getPoints(_coords[i], _coords[i+1], _coords[0], _coords[1]));
            }
            else {
                coords.push(this.getPoints(_coords[i], _coords[i+1], _coords[i+2], _coords[i+3]));
            }
        }
        var curves, nodes;
        if(_curves.length === 1) {
            curves = new Array((_coords.length/2)).fill(_curves[0]);
            nodes = new Array((_coords.length/2)).fill(_curves[0] * 0.5);
        }
        else {
            curves = new Array((_coords.length/2)).fill(0);
            nodes = new Array((_coords.length/2)).fill(0);

            for(var i = 0; i < _curves.length; i++) {
                curves[i] = _curves[i];
                nodes[i] = _curves[i] * 0.5;
            }
        }
    
        beginShape();
            vertex(coords[0].x + coords[0].mag.x * (coords[0].h * curves[0]), coords[0].y + coords[0].mag.y * (coords[0].h * curves[0]));
            for(var i = 0; i < coords.length; i++) {
                var index = (i === coords.length-1) ? 0 : i+1;
                vertex(coords[i].x + coords[i].mag.x * (coords[i].h * (1-curves[index])), coords[i].y + coords[i].mag.y * (coords[i].h * (1-curves[index])));
                bezierVertex(
                    coords[i].x + coords[i].mag.x * (coords[i].h * (1-nodes[index])), coords[i].y + coords[i].mag.y * (coords[i].h * (1-nodes[index])),
                    coords[index].x + coords[index].mag.x * (coords[index].h * nodes[index]), coords[index].y + coords[index].mag.y * (coords[index].h * nodes[index]),
                    coords[index].x + coords[index].mag.x * (coords[index].h * curves[index]), coords[index].y + coords[index].mag.y * (coords[index].h * curves[index])
                );
            }
        endShape();
    };
    return RoundedShape;
})();

// This function by Crystal
var dirt = function(x, y, c, f1, f2, f3, f4){
       
        fill(c);
        randomSeed(4);
        
        for(var i = x; i < 27; i++){
            
            ellipse(i*13 - 150, random(y + f1, y + f2), 10, 10);
            ellipse(i*15 - 195, random(y + f3, y + f4), 15, 15);
            
        }
        
        
};

var gasPump = function(x, y, s, sy) {
    textFont(GT, 6);
    
    pushMatrix();
        randomSeed(14);
    
        translate(x, y);
        scale(s, sy);
        
        stroke(46, 20, 13);
        strokeWeight(2);
        
        fill(169,74,63);
        rect(0, -80, 54, 163, 10, 10, 0, 0);
        
        noStroke();
        fill(114,52,44);
        for(var i = 0; i < 8; i++) {
            ellipse(random(-20, 21), random(-48, 2), 10, 10); 
            ellipse(random(-24, 25), random(-6, -125), 5, 5); 
            ellipse(random(-24, 25), random(-127, -159), 8, 8);   
        }
        
        fill(177,76,65);
        stroke(46,39,33);
        ellipse(0, -190, 45, 45);
        
        fill(133,111,77);
        rect(0, 0, 60, 10);
        rect(0, -145, 60, 10);
        rect(0, -165, 20, 8);
        
        fill(197,195,183);
        rect(0, -109, 40, 50, 10);
        rect(0, -69, 40, 15, 5);
        
        noStroke();
        fill(230,229,215);
        ellipse(0, -190, 35, 35);
        
        fill(119,182,175);
        bezier(0, -205, -29, -168, 30, -170, 0, -205);
        
        textSize(12);
        fill(52,83,64);
        text("GAS", 0, -186);
        
        fill(65,70,76);
        strokeWeight(1);
        stroke(43, 43, 43);
        
        for(var i = -12; i < 20; i += 8) {
            for(var v = -122; v < -80; v += 14) {
                rect(i, v, 8, 10);   
            }
        }
        
        fill(82,83,77);
        textSize(6);
        text("REGULAR", 0, -66);
        
        fill(130, 128, 123);
        text("5  1  4  2\n\n0  1  5  3\n\n5  0  3  2", 0.5, -119);
        
        
        stroke(46, 20, 13);
        strokeWeight(1);
        fill(166,73,62);
        rect(32, -59, 10, 15, 0, 10, 0, 0);
        quad(28, -77, 39, -77, 40, -83, 28, -83);
        
        noFill();
        stroke(30,32,32);
        strokeWeight(4);
        bezier(47, -76, 53, 31, 24, -9, 34, -48);
        stroke(51,49,44);
        strokeWeight(2);
        bezier(47, -76, 53, 31, 24, -9, 34, -48);
        
        noFill();
        stroke(65,62,54);
        strokeWeight(3);
        RoundedShape.draw(
            [37, -97, 32, -85, 47, -85, 45, -98],
            [0.1] 
        );
        stroke(108,102,78);
        strokeWeight(1);
        RoundedShape.draw(
            [37, -97, 32, -85, 47, -85, 45, -98],
            [0.1] 
        );
            
        pushMatrix();

            stroke(46, 20, 13);
            strokeWeight(2);
            
            fill(144,139,96);
            rect(46, -80, 5, 4);
            
            fill(144,139,96);
            rect(32, -49, 7, 4);
            rect(46, -77, 7, 4);
            
            rect(46, -83, 9, 4);
            rect(44, -97, 9, 4);
            rect(46, -90, 4, 13);
            
            quad(42, -97, 48, -97, 44, -109, 39, -109);
            quad(37, -111, 41, -111, 32, -127, 28, -127);
            
            fill(168, 124, 91);
            quad(37, -111, 41, -111, 44, -109, 39, -109);
            
        popMatrix();
        
        stroke(46, 20, 13);
        strokeWeight(1);
        
        fill(168, 124, 91);
        rect(46, -80, 5, 4);
        
        fill(189, 161, 94);
        rect(32, -49, 7, 4);
        rect(46, -77, 7, 4);
        
        noStroke();
        rect(46, -83, 9, 4);
        rect(44, -97, 9, 4);
        rect(46, -90, 4, 13);
        
        quad(42, -97, 48, -97, 44, -109, 39, -109);
        quad(37, -111, 41, -111, 32, -127, 28, -127);
        
        fill(168, 124, 91);
        quad(37, -111, 41, -111, 44, -109, 39, -109);
        
        
        
    popMatrix();
};
var gasStation = function(x, y, s, sy) {
    pushMatrix();
        translate(x, y);
        scale(s, sy);
        
        pushMatrix();
            scale(1.2, 1);
            
            // gas station
            stroke(46, 20, 13);
            strokeWeight(2);
            
            fill(99,56,44);
            rect(0, 33, 400, 50);
            
            // bricks
            fill(89,48,38);
            noStroke();
            for(var i = -217; i < 129; i += -31) {
                for(var v = 18; v < 53; v += 23) {
                    // found a neat way to stagger the bricks
                    i += 38;
                    rect(i, v, 37, 19, 5);  
                }
            }
            
            rect(183, 18, 31, 19, 5, 0, 0, 5); 
            rect(-187, 41, 29, 19, 0, 5, 5, 0); 
            
            noStroke();
            // walls
            
            fill(130,125,80);
            rect(0, -95, 400, 200);
            
            //Tiles
            var tiles = function(x, y, r, c) {
                pushMatrix();
                translate(x, y);
                for (var i = 0; i < r; i ++) {
                    for (var e = 0; e < c; e ++) {
                        var tx = i*31;
                        var ty = e*31;
                        
                        stroke(169, 161, 102);
                        noFill();
                        rect(tx+12, ty+12, 25, 25);
                        
                        fill(165, 159, 107);
                        triangle(tx + 25, ty, tx + 25, ty + 24, tx+1, ty);
                        fill(144, 137, 87);
                        triangle(tx, ty + 25, tx + 25, ty + 24, tx, ty+1);
                        
                    }
                }
                popMatrix();
            };
            tiles(-205,-188,2,6);
            tiles(116,-190,3,6);
            
            var win = function(x, y, s1, s2) {
                pushMatrix();
                translate(x, y);
                scale(s1, s2);
                
                stroke(146,179,163);
                fill(143,172,168);
                rect(42, 42, 85, 85);
                
                noStroke();
                
                fill(255, 255, 255, 35);
                quad(15, 1, 30, 1, 20, 84, 0, 84);
                quad(50, 1, 55, 1, 37, 84, 31, 84);
                quad(65, 1, 80, 1, 64, 84, 46, 84);
                
                strokeWeight(1);
                stroke(139, 160, 157);
                line(50, 1, 25, 50);
                line(1, 30, 35, 55);
                
                line(42, 15, 55, 20);
                line(55, 20, 60, 30);
                line(60, 30, 70, 1);
                line(35, 30, 40, 40);
                line(40, 40, 50, 45);
                line(50, 45, 60, 40);
                line(60, 40, 85, 60);
                line(35, 55, 30, 60);
                line(30, 60, 15, 50);
                line(15, 50, 10, 60);
                line(10, 60, 1, 60);
                
                line(35, 55, 45, 50);
                line(45, 50, 43, 65);
                line(43, 65, 55, 60);
                line(55, 60, 65, 70);
                
                popMatrix();
            };
            
            win(-136, -195, 2.8, 2.3);
            
            // closed sign
            stroke(207, 207, 207);
            strokeWeight(2);
            fill(173,148,141);
            rect(-89, -163, 80, 46, 10);
            
            noFill();
            strokeWeight(1);
            arc(-108, -166, 20, 2, 180, 360);
            arc(-108, -164, 10, 2, 180, 360);
            
            fill(207);
            textFont(CS, 12);
            text("Sorry", -107, -170);
            
            textFont(CS2, 10);
            text("We're", -74, -170);
            
            textFont(GT, 13);
            text("CLOSED", -95, -150);
            
            noStroke();
            dirt(0, 45, color(82, 47, 39), 1, -25, -36, 5);
            
            fill(57,92,70);
            rect(-139, -99, 8, 210);
            rect(0, -99, 8, 210);
            rect(106, -99, 8, 210);
            
            strokeWeight(1);
            stroke(89, 89, 89);
            
            fill(74,124,86);
            rect(0, 5, 407, 10);
            rect(0, -200, 407, 10);
            
            // roof
            fill(179,177,157);
            quad(-205, -205, -205, -225, 205, -225, 212, -205);
            quad(-205, -225, -205, -245, 205, -245, 212, -225);
            quad(-205, -245, -56, -265, 205, -265, 212, -245);
            quad(-56, -265, 71, -285, 205, -285, 212, -265);
            quad(71, -285, 205, -305, 205, -305, 212, -285);
            
            fill(65,110,75);
            quad(-213, -243, -213, -251, 212, -315, 212, -305);
            
            fill(94,160,109);
            quad(-213, -250, -213, -266, 217, -332, 217, -316);
            
            fill(197,195,183);
            ellipse(149, -249, 65, 80);
            
            noStroke();
            fill(120,183,175);
            pushMatrix();
                scale(2.3);
                translate(65, 83);
                
                bezier(0, -205, -29, -168, 30, -170, 0, -205);
            popMatrix();
            
            fill(182,79,67);
            textFont(GT, 25);
            text("GAS", 148, -240);
            
            fill(130,126,116);
            ellipse(149.5, -284, 5, 6);
            
        popMatrix();
        
        // shelves
        fill(143, 155, 161);
        
        // left
        rect(-133, -74, 50, 6);
        rect(-133, -25, 50, 6);
        rect(-117, -36, 6, 72);
        
        rect(-156, -89, 5, 27);
        rect(-133, -85, 18, 15);
        rect(-130, -45, 18, 36);
        rect(-154, -41, 8, 28);
        
        // right
        for(var i = -129; i < 0; i += 56) {
            rect(94, i, 50, 6);
        }
        
        rect(31, -43, 50, 6);
        
        rect(114, -139, 10, 15);
        rect(95, -142, 15, 24);
        rect(95, -91, 18, 32);
        rect(113, -28, 12, 15);
        rect(12, -52, 12, 15);
        rect(30, -54, 12, 24);
        rect(10, -12, 10, 24);
        rect(30, -8, 12, 13);
        
        var cracks = function(x, y, s, sy) {
            pushMatrix();
                translate(x, y);
                scale(s, sy);
                
                stroke(114, 135, 145);
                line(-150, 0, -133, -17);
                line(-112, -35, -133, -17);
                line(-158, -38, -133, -17);
                line(-112, -35, -116, -45);
                line(-112, -35, -111, -24);
                line(-121, -16, -111, -24);
                line(-121, -16, -111, -6);
                line(-114, -1, -111, -6);
                line(-101, -57, -116, -45);
                line(-116, -44, -130, -66);
                line(-100, -117, -130, -66);
                line(-110, -100, -130, -110);
                line(-130, -101, -130, -110);
                line(-130, -101, -158, -151);
                line(-158, -99, -145, -129);
                
                line(-119, -173, -113, -194);
                line(-119, -173, -99, -152);
                
                line(-35, -138, -5, -115);
                line(-35, -2, -5, -26);
                line(-35, -48, -17, -17);
                line(-35, -48, -17, -77);
                line(-5, -67, -34, -93);
            popMatrix();
            
        };
        
        cracks(0, 0);
        cracks(124, 0, 0.75, 1);
        
        // pumps
        strokeWeight(2);
        stroke(74, 52, 47);
        fill(96,95,89);
        
        rect(0, 58, 250, 20);
        
        gasPump(-68, 41, 1.2, 1.3);
        gasPump(63, 41, 1.2, 1.3);
    popMatrix();
};

gasStation(117,286, 0.3, 0.3);
// ] Gas Station --- By: BrenErso


