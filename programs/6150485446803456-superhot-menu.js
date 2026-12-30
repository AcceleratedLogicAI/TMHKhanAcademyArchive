

// basically the game code pared down to only show the menu :) 
// I should release this next monday

// so what do you think? too much glow or image compression?
// are the fonts working for you?
// if ENTER isn't working for you, you may need to restart


// also, I've never played the actual game so don't expect too much accuracy :)



// subscribe to be the first one to see the most innovative shooter I've played in years :P
// https://www.khanacademy.org/cs/i/6272917622194176


var treb = createFont("trebuchet MS");

var mono = createFont("monaco");
textFont(mono, 20);
if(textWidth("monaco?") !== 84) {
    mono = createFont("monospace");
}


// enables sub-pixel rendering
smooth();
frameRate(60);
cursor(CROSS);

var scores = ([
    // lol I have hacks on
    ["Levi F.", random(50000)],
    ["Green Ghost", random(100000)],
    ["sxB", random(100000)],
    ["Bob Lyon", random(100000)],
    ["Someone", random(100000)],
    ["Xenon", random(100000)],
    ["Larry Serflaten", random(100000)],
    ["Loki in JS", random(100000)],
]).sort(function(a, b) { return a[1] - b[1]; });


// scene
var menu;
var menuText = "︎", keys = [], menuScroll = 2;

var cRed = color(240, 9, 44);
var cHaze = color(117, 245, 245);

var framesToTime = function(f) {
    f = (f/60).toFixed(2);
    return (f > 60 ? floor(f/60) + ":" : "") + round(f % 60) + "." + round((f % 1)*100) + "";
};
var glowText = function(t, x, y, s) {
    s = s || 4;
    fill(cHaze, 10);
    for(var i = 0; i < 360; i += 36) {
        text(t, x + sin(i)*s, y + cos(i)*s);
    }
    
    fill(250);
    text(t, x, y);
};


var menuFunc = [
    function() {
        menuText = "::ERROR\nfile not executable\n\n\nplease wait for\nthe full release";
    },
    function() {
        menuText = "::ERROR\nfile not executable";
    },
    function() {
        menuText = "          SUPER\n    ◼  ◼  ◼◼◼◼  ◼◼◼◼◼\n    ◼◼◼◼  ◼  ◼    ◼\n    ◼  ◼  ◼◼◼◼    ◼\n---------------------------\n Time moves when you move.\n\n\n     ---------------------\n    | the most innovative |\n    | shooter I've played |\n    |           in years! |\n     --------------------\\|︎";
    },
    function() {
        var s = "      FASTEST TIMES\n";
        for(var i = 0; i < scores.length; i++) {
            s += "\n" + scores[i][0] + " ";
            var t = framesToTime(scores[i][1]);
            for(var j = scores[i][0].length + 1; j < 26 - t.length; j++) {
                s += ".";
            }
            s += " " + t;
        }
        menuText = s;
    },
];

menuFunc[2]();

var menuDelag = function() {
    fill(20, 100);
    rect(0, 0, 600, 600);
    menuScroll = menuScroll < 0 ? 3 : menuScroll % 4;
    
    
    noFill();
    strokeCap(SQUARE);
    
    stroke(cHaze, 2);
    for(var i = 50; i > 3; i -= i/5) {
        strokeWeight(i);
        rect(20, 20, 560, 560);
        line(200, 20, 200, 580);
    }
    
    
    strokeWeight(3);
    stroke(240);
    rect(20, 20, 560, 560);
    line(200, 20, 200, 580);
    line(20, 220, 200, 220);
    
    
    glowText(menuText, 230, 40);
    
    noStroke();
    fill(cRed, 10);
    for(var i = 20; i < 600; i += max(i/5, 1)) {
        rect(20 - i/2, i/200 + 40 + menuScroll*40 - textDescent(), 180 + i, textAscent() + textDescent() + 20 - i/100);
    }
    fill(cRed);
    rect(23, 40 + menuScroll*40 - textDescent(), 175, textAscent() + textDescent() + 20);
    
    
    textLeading(30);
    textAlign(LEFT, TOP);
    textFont(mono, 20);
    
    textLeading(40);
    glowText("superhot.exe\ntutorial.exe\nreadme.txt\nscores.txt", 30, 40);
    
    glowText("ARROW KEYS\nOR W/S\nTO SCROLL\n\nENTER/RETURN\nTO OPEN FILE", 30, 240);
    
    
    resetMatrix();
    
    if(random() < 0.1) {
        fill(20, 30);
        rect(0, 0, 600, 600);
    }
    
    if(keys[UP] || keys[87]) {
        keys[UP] = false;
        keys[87] = false;
        
        fill(20);
        rect(0, 0, 600, 600);
        
        menuScroll--;
    }
    if(keys[DOWN] || keys[83]) {
        keys[DOWN] = false;
        keys[UP] = false;
        
        fill(20);
        rect(0, 0, 600, 600);
        
        menuScroll++;
    }
    if(keys[ENTER]) {
        
        keys[ENTER] = false;
        menuFunc[menuScroll]();
    }
    
};
menu = function() {
    var img2 = get();
    background(0, 0, 0, 0);
    scale(3.5/6);
    
    menuScroll = menuScroll < 0 ? 3 : menuScroll % 4;
    
    
    noFill();
    strokeCap(SQUARE);
    
    stroke(cHaze, 2);
    for(var i = 50; i > 3; i -= i/5) {
        strokeWeight(i);
        rect(20, 20, 560, 560);
        line(200, 20, 200, 580);
    }
    
    
    strokeWeight(3);
    stroke(240);
    rect(20, 20, 560, 560);
    line(200, 20, 200, 580);
    line(20, 220, 200, 220);
    
    
    glowText(menuText, 230, 40);
    
    noStroke();
    fill(cRed, 5);
    for(var i = 20; i < 600; i += max(i/5, 1)) {
        rect(20 - i/2, i/100 + 40 + menuScroll*40 - textDescent(), 180 + i, textAscent() + textDescent() + 20 - i/50);
    }
    fill(cRed);
    rect(23, 40 + menuScroll*40 - textDescent(), 175, textAscent() + textDescent() + 20);
    
    
    textLeading(30);
    textAlign(LEFT, TOP);
    textFont(mono, 20);
    
    textLeading(40);
    glowText("superhot.exe\ntutorial.exe\nreadme.txt\nscores.txt", 30, 40);
    
    glowText("ARROW KEYS\nOR W/S\nTO SCROLL\n\nENTER/RETURN\nTO OPEN FILE", 30, 240);
    
    
    resetMatrix();
    
    var img = random() < 0.01 ? get(random(0, 2), random(0, 2), 350 - random(0, 1), 350 - random(0, 1)) : get(0, 0, 350, 350);
    fill(20, 100);
    image(img2, 0, 0, 600, 600);
    rect(0, 0, 600, 600);
    if(random() < 0.1) {
        fill(20, 100);
        rect(0, 0, 600, 600);
    }
    
    if(keys[UP] || keys[87]) {
        keys.length = 0;
        
        fill(20);
        rect(0, 0, 600, 600);
        
        menuScroll--;
    }
    if(keys[DOWN] || keys[83]) {
        keys.length = 0;
        
        fill(20);
        rect(0, 0, 600, 600);
        
        menuScroll++;
    }
    if(keys[ENTER]) {
        
        keys.length = 0;
        menuFunc[menuScroll]();
    }
    
    
    image(img, 0, 0, 600, 600);
    
    if(this.__frameRate < 10) {
        menu = menuDelag;
        draw = menu;
        this._clearLogs();
        println("framerate: " + ~~this.__frameRate);
        println("Switched over to a less laggy version");
    }
};
draw = menu;


keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};
