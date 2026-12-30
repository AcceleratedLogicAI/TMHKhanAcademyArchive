
/*
    
    for mini sprites with small palettes.
    
    this is lowkey awful architecture...
    but at least it's not outrageously
    ambitious in scope. i've iterated
    pixel editors many times, so this
    represents a balance between real
    usability, adaptability, and weight.
    6-29-2026
    
    tools and keybinds: z, x, space, s
    6-30-2026
    
    revamped cursor to indicate tools
    6-30-2026
    
*/


var colors = {
    ".": color(0, 0, 0, 0),
    "0": color(47, 122, 82),
    "1": color(77, 176, 97),
    "2": color(188, 232, 121),
};
var blank = ".";

var sprite = [];

var w = 8,
    h = 8;
    
var ps = 25;
var ox = 100,
    oy = 100;






var colorKeys = Object.keys(colors);
var brushColor = colorKeys[0];
var oldBrushColor = brushColor;

var m = {
    cursor: "default",
    click: false,
    
    cursorArt: {
        "default": function(x, y) {
            pushMatrix();
            translate(x, y);
            pushStyle();
            
            noFill();
            strokeWeight(1);
            
            stroke(0);
            ellipse(0, 0, 10, 10);
            stroke(230);
            ellipse(0, 0, 11, 11);
            
            popStyle();
            popMatrix();
        },
        "crosshair": function(x, y) {
            pushMatrix();
            translate(x, y);
            pushStyle();
            
            noFill();
            
            stroke(230);
            strokeWeight(2.6);
            line(0, -9, 0, 9);
            line(-9, 0, 9, 0);
            stroke(0);
            strokeWeight(1);
            line(0, -9, 0, 9);
            line(-9, 0, 9, 0);
            
            popStyle();
            popMatrix();
        },
        "eyedropper": function(x, y) {
            pushMatrix();
            translate(x, y);
            pushStyle();
            
            noFill();
            
            stroke(230);
            strokeWeight(2.7);
            beginShape();
            vertex(0, 0);
            vertex(4, 0);
            vertex(10, -6);
            vertex(6, -10);
            vertex(0, -4);
            endShape(CLOSE);
            
            stroke(0);
            strokeWeight(1);
            beginShape();
            vertex(0, 0);
            vertex(4, 0);
            vertex(10, -6);
            vertex(6, -10);
            vertex(0, -4);
            endShape(CLOSE);
            
            fill(0);
            stroke(230);
            beginShape();
            vertex(12, -8);
            vertex(14, -6);
            vertex(12, -4);
            vertex(4, -12);
            vertex(6, -14);
            vertex(8, -12);
            vertex(10, -15);
            vertex(13, -15);
            vertex(15, -13);
            vertex(15, -10);
            endShape(CLOSE);
            
            popStyle();
            popMatrix();
        },
        "flood": function(x, y) {
            pushMatrix();
            translate(x, y);
            pushStyle();
            
            noFill();
            
            stroke(230);
            strokeWeight(2.7);
            line(0, -9, 0, 9);
            line(-9, 0, 9, 0);
            
            // up arrow
            line(0, -9, 3, -6);
            line(0, -9, -3, -6);
            
            // right arrow
            line(6, -3, 9, 0);
            line(6, 3, 9, 0);
            
            // down arrow
            line(0, 9, 3, 6);
            line(0, 9, -3, 6);
            
            // left arrow
            line(-6, -3, -9, 0);
            line(-6, 3, -9, 0);
            stroke(0);
            strokeWeight(1);
            line(0, -9, 0, 9);
            line(-9, 0, 9, 0);
            
            
            // up arrow
            line(0, -9, 3, -6);
            line(0, -9, -3, -6);
            
            // right arrow
            line(6, -3, 9, 0);
            line(6, 3, 9, 0);
            
            // down arrow
            line(0, 9, 3, 6);
            line(0, 9, -3, 6);
            
            // left arrow
            line(-6, -3, -9, 0);
            line(-6, 3, -9, 0);
            
            popStyle();
            popMatrix();
        },
    },
    
    drawCursor: function() {
        if(this.cursorArt[this.cursor]) {
            this.cursorArt[this.cursor](mouseX, mouseY);
        } else {
            this.cursorArt.default(mouseX, mouseY);
        }
    },
    setCursor: function(type) {
        this.cursor = type;
    },
};
mouseClicked = function() {
    m.click = true;
};

var keys = [];
keyPressed = function() {
    keys[key] = true;
    keys[keyCode] = true;
    
    if(keys.s) {
        this._clearLogs();
        println("[\n    \"" + sprite.join("\",\n    \"") + "\",\n],");
    }
    
    if(keys[32]) {
        var temp = brushColor;
        brushColor = oldBrushColor;
        oldBrushColor = temp;
    }
    
    // z key for flood
        if(keys.z) {
            m.setCursor("flood");
        // x key for eyedropper
        } else if(keys.x) {
            m.setCursor("eyedropper");
        } else {
            m.setCursor("default");
        }
    
    //println(keyCode);
};
keyReleased = function() {
    delete keys[key];
    delete keys[keyCode];
    
    m.setCursor("default");
};



var actionItems = {};
function setCell(x, y, c) {
    sprite[y] = sprite[y].slice(0, x) + c + sprite[y].slice(x + 1, sprite[y].length);
}
function spreadQ(x, y, newC, oldC) {
    
        setCell(x, y, newC);
    if(y >= 0 && y < sprite[y].length && x >= 0 && x < sprite[y].length) {
        if(y > 0 && sprite[y - 1][x] === oldC)
            { spreadQ(x, y - 1, newC, oldC); }
        if(y < sprite.length - 1 && sprite[y + 1][x] === oldC)
            { spreadQ(x, y + 1, newC, oldC); }
        if(x > 0 && sprite[y][x - 1] === oldC)
            { spreadQ(x - 1, y, newC, oldC); }
        if(x < sprite[y].length - 1 && sprite[y][x + 1] === oldC)
            { spreadQ(x + 1, y, newC, oldC); }
    }
}
function cell(x, y, s, cx, cy, d) {
    
    fill(255 - d*20);
    rect(x, y, s, s);
    
    
    fill(colors[sprite[cy][cx]], alpha(colors[sprite[cy][cx]]));
    rect(x, y, s, s);
    
    
    if(mouseX >= x && mouseX < x + s && mouseY >= y && mouseY < y + s) {
        
        // z key for flood
        if(keys.z) {
            if(m.click && sprite[cy][cx] !== brushColor) {
                spreadQ(cx, cy, brushColor, sprite[cy][cx]);
            }
            
        // x key for eyedropper
        } else if(keys.x) {
            noFill();
            strokeWeight(1);
            stroke(0);
            ellipse(mouseX, mouseY, 7, 7);
            stroke(230);
            ellipse(mouseX, mouseY, 8, 8);
            noStroke();
            
            if(mouseIsPressed) {
                brushColor = sprite[cy][cx];
            }
            
        } else {
            
            fill(colors[brushColor], alpha(colors[brushColor]));
            rect(x, y, s, s);
            
            
            if(mouseIsPressed) {
                setCell(cx, cy, brushColor);
            }
        }
    }
}
function button(x, y, w, h, action, input) {
    fill(0, 20);
    if(mouseX >= x && mouseX < x + w && mouseY >= y && mouseY < y + h) {
        rect(x, y, w, h);
        if(m.click) {
            actionItems[action](input);
            //cursor("grab");
        } else {
            //cursor(HAND);
        }
    }
}
function floodSprite(c) {
    sprite = [];
    var l = "";
    for(var x = 0; x < w; x++) {
        l += c;
    }
    for(var y = 0; y < h; y++) {
        sprite.push(l);
    }
}
function outlineText(txt, x, y) {
    fill(230);
    for(var i = 0; i < 360; i += 30) {
        text(txt, x + sin(i)*1.5, y + cos(i)*1.5);
    }
    
    fill(20);
    text(txt, x, y);
}

actionItems = {
    "flood sprite": function(input) {
        floodSprite(input);
    },
    "set color": function(input) {
        if(brushColor !== input) {
            oldBrushColor = brushColor;
            brushColor = input;
        }
    },
};

if(sprite.length === 0) {
    floodSprite(blank);
}

cursor("none");
draw = function() {
    background(0, 0, 0);
    
    var buttonS = 30;
    var x = (width - (buttonS + 10)*colorKeys.length + 10)*0.5, y = 10;
    textAlign(CENTER, CENTER);
    
    for(var i in colors) {
        fill(colors[i]);
        stroke(230);
        rect(x, y, buttonS, buttonS);
        if(i === brushColor) {
            pushStyle();
            noFill();
            stroke(230);
            rect(x - 3, y - 3, buttonS + 6, buttonS + 6, 4);
            popStyle();
        }
        outlineText("'" + i + "'", x + buttonS*0.5, y + buttonS*0.5);
        button(x, y, buttonS, buttonS, "set color", i);
        x += buttonS + 10;
    }
    
    noStroke();
    for(var y = 0; y < sprite.length; y++) {
        for(var x = 0; x < sprite[y].length; x++) {
            cell(x*ps + ox, y*ps + oy, ps, x, y, (x + y) % 2);
        }
    }
    
    
    
    fill(200);
    text("z: flood       x: eyedropper       space: swap colors       s: save", 200, 387);
    
    
    m.drawCursor();
    m.click = false;
};




