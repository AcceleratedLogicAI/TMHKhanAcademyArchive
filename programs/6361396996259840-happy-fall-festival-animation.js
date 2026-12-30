/** 
 Just started doing this thing, and it actually worked out pretty well! Started getting back into the Undertale fandom again, lol. 
 
 Anyway, Happy Fall Festival ya'll!
**/






var currentScene = 3;


frameRate(2);

var drawScene1 = function() {
    currentScene = 1;
background(0, 0, 0);
fill(255, 255, 255);
stroke(255, 255, 255);
line(464, 90, 190, 419);
line(348, 433, 215, -20);
line(440, 248, -1, 360);
line(326, 276, 322, 262);
line(322, 263, 296, 255);
line(297, 256, 275, 289);
line(274, 290, 287, 302);
line(286, 301, 311, 304);
line(310, 304, 349, 271);
line(348, 272, 340, 237);
line(341, 238, 286, 223);
line(287, 223, 237, 299);
line(236, 299, 259, 335);
line(259, 335, 323, 344);
line(322, 344, 380, 264);
line(381, 263, 373, 198);
line(373, 198, 273, 175);
line(272, 176, 202, 309);
line(202, 308, 224, 378);
line(224, 377, 333, 384);
line(335, 385, 538, 172);
line(428, 94, 174, -82);
line(100, -67, 100, 126);

var x = 100;
var y = 100;

ellipse(x, y+29, 17, 13);
line(x+14, y+17, x+4, y+25);
line(x-14, y+17, x-5, y+25);
line(x+14, y+17, x+20, y+25);
line(x-14, y+17, x-21, y+25);
line(x+13, y+27, x+4, y+33);
line(x-13, y+27, x-4, y+33);
line(x+13, y+27, x+16, y+38);
line(x-13, y+27, x-17, y+37);
};

var drawScene2 = function() {
    currentScene = 2;
background(0, 0, 0);
fill(255, 255, 255);
stroke(255, 255, 255);
line(464, 90, 190, 419);
line(348, 433, 215, -20);
line(440, 248, -1, 360);
line(326, 276, 322, 262);
line(322, 263, 296, 255);
line(297, 256, 275, 289);
line(274, 290, 287, 302);
line(286, 301, 311, 304);
line(310, 304, 349, 271);
line(348, 272, 340, 237);
line(341, 238, 286, 223);
line(287, 223, 237, 299);
line(236, 299, 259, 335);
line(259, 335, 323, 344);
line(322, 344, 380, 264);
line(381, 263, 373, 198);
line(373, 198, 273, 175);
line(272, 176, 202, 309);
line(202, 308, 224, 378);
line(224, 377, 333, 384);
line(335, 385, 538, 172);
line(428, 94, 174, -82);
line(100, -53, 100, 90);

var x = 100;
var y = 59;


ellipse(x, y+29, 17, 13);
line(x+14, y+17, x+4, y+25);
line(x-14, y+17, x-5, y+25);
line(x+14, y+17, x+20, y+25);
line(x-14, y+17, x-21, y+25);
line(x+13, y+27, x+4, y+33);
line(x-13, y+27, x-4, y+33);
line(x+13, y+27, x+16, y+38);
line(x-13, y+27, x-17, y+37);
};

var drawScene3 = function() {
    currentScene = 3;
background(0, 0, 0);
fill(255, 255, 255);
stroke(255, 255, 255);
line(464, 90, 190, 419);
line(348, 433, 215, -20);
line(440, 248, -1, 360);
line(326, 276, 322, 262);
line(322, 263, 296, 255);
line(297, 256, 275, 289);
line(274, 290, 287, 302);
line(286, 301, 311, 304);
line(310, 304, 349, 271);
line(348, 272, 340, 237);
line(341, 238, 286, 223);
line(287, 223, 237, 299);
line(236, 299, 259, 335);
line(259, 335, 323, 344);
line(322, 344, 380, 264);
line(381, 263, 373, 198);
line(373, 198, 273, 175);
line(272, 176, 202, 309);
line(202, 308, 224, 378);
line(224, 377, 333, 384);
line(335, 385, 538, 172);
line(428, 94, 174, -82);
line(100, -67, 100, 188);

var x = 100;
var y = 164;

ellipse(x, y+29, 17, 13);
line(x+14, y+17, x+4, y+25);
line(x-14, y+17, x-5, y+25);
line(x+14, y+17, x+20, y+25);
line(x-14, y+17, x-21, y+25);
line(x+13, y+27, x+4, y+33);
line(x-13, y+27, x-4, y+33);
line(x+13, y+27, x+16, y+38);
line(x-13, y+27, x-17, y+37);
};

draw = function() {
    if (currentScene === 1) {
        drawScene2();
    }
    
    else if (currentScene === 2) {
        drawScene3();
    }
    
    else if (currentScene === 3) {
        drawScene1();
    }
};
